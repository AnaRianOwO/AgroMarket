import express from 'express';
import cors from 'cors';
import crypto from 'node:crypto';
import { readData, writeData } from './store.js';
import { auth, onlyRole, hashPassword, verifyPassword, createSession } from './security.js';

const app = express();
const PORT = process.env.PORT || 4000;
app.use(cors({ origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173' }));
app.use(express.json({ limit: '1mb' }));

let users = readData('users.json');
let products = readData('products.json');
let orders = readData('orders.json');

async function seed() {
  if (users.length || products.length) return;
  const producer = { id: crypto.randomUUID(), name: 'Productor Demo', email: 'productor@agromarket.local', role: 'producer', password: await hashPassword('Agro1234') };
  const buyer = { id: crypto.randomUUID(), name: 'Comprador Demo', email: 'comprador@agromarket.local', role: 'buyer', password: await hashPassword('Agro1234') };
  users = [producer, buyer];
  products = [
    { id: crypto.randomUUID(), ownerId: producer.id, name: 'Papa criolla', category: 'Tubérculos', price: 3500, quantity: 80, unit: 'kg', description: 'Papa criolla fresca de cosecha local.', status: 'Disponible' },
    { id: crypto.randomUUID(), ownerId: producer.id, name: 'Tomate chonto', category: 'Verduras', price: 4200, quantity: 50, unit: 'kg', description: 'Tomate seleccionado para consumo familiar.', status: 'Disponible' },
    { id: crypto.randomUUID(), ownerId: producer.id, name: 'Aguacate', category: 'Frutas', price: 5000, quantity: 35, unit: 'kg', description: 'Aguacate de productor local.', status: 'Disponible' }
  ];
  writeData('users.json', users); writeData('products.json', products);
}
await seed();

app.get('/api/health', (_req, res) => res.json({ status: 'ok', app: 'AgroMarket API' }));
app.get('/api/products', (req, res) => {
  const q = String(req.query.q || '').toLowerCase();
  const category = String(req.query.category || '');
  const result = products.filter(p => p.status === 'Disponible')
    .filter(p => !category || p.category === category)
    .filter(p => !q || `${p.name} ${p.description} ${p.category}`.toLowerCase().includes(q));
  res.json(result);
});
app.post('/api/auth/register', async (req, res) => {
  const { name, email, password, role } = req.body || {};
  if (!name?.trim() || !email?.trim() || !password || password.length < 8 || !['buyer','producer'].includes(role))
    return res.status(400).json({ message: 'Completa los campos. La contraseña debe tener mínimo 8 caracteres.' });
  if (users.some(u => u.email.toLowerCase() === email.toLowerCase()))
    return res.status(409).json({ message: 'Ya existe una cuenta con ese correo.' });
  const user = { id: crypto.randomUUID(), name: name.trim(), email: email.trim().toLowerCase(), role, password: await hashPassword(password) };
  users.push(user); writeData('users.json', users);
  const token = createSession(user);
  res.status(201).json({ token, user: { id:user.id, name:user.name, email:user.email, role:user.role } });
});
app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body || {};
  const user = users.find(u => u.email === String(email || '').toLowerCase());
  if (!user || !(await verifyPassword(password || '', user.password)))
    return res.status(401).json({ message: 'Correo o contraseña incorrectos.' });
  res.json({ token: createSession(user), user: { id:user.id, name:user.name, email:user.email, role:user.role } });
});
app.get('/api/me', auth, (req,res) => res.json(req.user));

app.post('/api/products', auth, onlyRole('producer'), (req,res) => {
  const { name, category, price, quantity, unit, description } = req.body || {};
  if (!name?.trim() || !category?.trim() || Number(price) <= 0 || Number(quantity) <= 0 || !unit)
    return res.status(400).json({ message: 'Revisa nombre, categoría, precio y cantidad.' });
  const product = { id:crypto.randomUUID(), ownerId:req.user.id, name:name.trim(), category, price:Number(price), quantity:Number(quantity), unit, description:description || '', status:'Disponible' };
  products.unshift(product); writeData('products.json', products); res.status(201).json(product);
});
app.put('/api/products/:id', auth, onlyRole('producer'), (req,res) => {
  const p = products.find(x => x.id === req.params.id && x.ownerId === req.user.id);
  if (!p) return res.status(404).json({ message:'Producto no encontrado.' });
  Object.assign(p, req.body, { id:p.id, ownerId:p.ownerId, price:Number(req.body.price ?? p.price), quantity:Number(req.body.quantity ?? p.quantity) });
  writeData('products.json', products); res.json(p);
});
app.delete('/api/products/:id', auth, onlyRole('producer'), (req,res) => {
  const before = products.length;
  products = products.filter(p => !(p.id === req.params.id && p.ownerId === req.user.id));
  if (products.length === before) return res.status(404).json({ message:'Producto no encontrado.' });
  writeData('products.json', products); res.status(204).end();
});
app.get('/api/products/mine', auth, onlyRole('producer'), (req,res) => res.json(products.filter(p => p.ownerId === req.user.id)));

app.post('/api/orders', auth, onlyRole('buyer'), (req,res) => {
  const { productId, quantity } = req.body || {};
  const p = products.find(x => x.id === productId && x.status === 'Disponible');
  const qty = Number(quantity);
  if (!p || !Number.isInteger(qty) || qty < 1) return res.status(400).json({ message:'Producto o cantidad no válida.' });
  if (qty > p.quantity) return res.status(400).json({ message:'No hay suficiente cantidad disponible.' });
  const order = { id:crypto.randomUUID(), productId:p.id, productName:p.name, buyerId:req.user.id, buyerName:req.user.name, producerId:p.ownerId, quantity:qty, unit:p.unit, unitPrice:p.price, total:qty*p.price, status:'Pendiente', createdAt:new Date().toISOString() };
  orders.unshift(order); writeData('orders.json', orders); res.status(201).json(order);
});
app.get('/api/orders/mine', auth, (req,res) => {
  const mine = orders.filter(o => req.user.role === 'buyer' ? o.buyerId === req.user.id : o.producerId === req.user.id);
  res.json(mine);
});
app.patch('/api/orders/:id/status', auth, onlyRole('producer'), (req,res) => {
  const order = orders.find(o => o.id === req.params.id && o.producerId === req.user.id);
  const { status } = req.body || {};
  if (!order) return res.status(404).json({ message:'Pedido no encontrado.' });
  if (!['Aceptado','Rechazado'].includes(status)) return res.status(400).json({ message:'Estado no válido.' });
  if (order.status !== 'Pendiente') return res.status(409).json({ message:'Este pedido ya fue gestionado.' });
  if (status === 'Aceptado') {
    const p = products.find(x => x.id === order.productId);
    if (!p || p.quantity < order.quantity) return res.status(409).json({ message:'No hay inventario suficiente para aceptar.' });
    p.quantity -= order.quantity;
    if (p.quantity === 0) p.status = 'Agotado';
    writeData('products.json', products);
  }
  order.status = status; order.updatedAt = new Date().toISOString();
  writeData('orders.json', orders); res.json(order);
});
app.use((err, _req, res, _next) => { console.error(err); res.status(500).json({ message:'Error interno del servidor.' }); });
app.listen(PORT, () => console.log(`AgroMarket API en http://localhost:${PORT}`));
