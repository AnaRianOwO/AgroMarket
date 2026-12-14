
import express from 'express';
import cors from 'cors';
import crypto from 'node:crypto';
import db from './database.js';

import {
  auth,
  onlyRole,
  hashPassword,
  verifyPassword,
  createSession
} from './security.js';

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors({
  origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173'
}));

app.use(express.json({ limit: '1mb' }));

// Consultas auxiliares
function getProducts() {
  return db.prepare(`
    SELECT
      id,
      owner_id AS ownerId,
      name,
      category,
      price,
      quantity,
      unit,
      description,
      status
    FROM products
  `).all();
}

function getOrders() {
  return db.prepare(`
    SELECT
      id,
      product_id AS productId,
      product_name AS productName,
      buyer_id AS buyerId,
      buyer_name AS buyerName,
      producer_id AS producerId,
      quantity,
      unit,
      unit_price AS unitPrice,
      total,
      status,
      created_at AS createdAt,
      updated_at AS updatedAt
    FROM orders
  `).all();
}

function getProduct(id) {
  return db.prepare(`
    SELECT
      id,
      owner_id AS ownerId,
      name,
      category,
      price,
      quantity,
      unit,
      description,
      status
    FROM products
    WHERE id = ?
  `).get(id);
}

function getOrder(id) {
  return db.prepare(`
    SELECT
      id,
      product_id AS productId,
      product_name AS productName,
      buyer_id AS buyerId,
      buyer_name AS buyerName,
      producer_id AS producerId,
      quantity,
      unit,
      unit_price AS unitPrice,
      total,
      status,
      created_at AS createdAt,
      updated_at AS updatedAt
    FROM orders
    WHERE id = ?
  `).get(id);
}

// Crear datos de demostración si la base está vacía
async function seed() {
  const count = db.prepare(
    'SELECT COUNT(*) AS total FROM users'
  ).get().total;

  if (count > 0) return;

  const producer = {
    id: crypto.randomUUID(),
    name: 'Productor Demo',
    email: 'productor@agromarket.local',
    role: 'producer',
    password: await hashPassword('Agro1234')
  };

  const buyer = {
    id: crypto.randomUUID(),
    name: 'Comprador Demo',
    email: 'comprador@agromarket.local',
    role: 'buyer',
    password: await hashPassword('Agro1234')
  };

  const insertUser = db.prepare(`
    INSERT INTO users (id, name, email, password, role)
    VALUES (@id, @name, @email, @password, @role)
  `);

  const insertProduct = db.prepare(`
    INSERT INTO products
    (id, owner_id, name, category, price, quantity, unit, description, status)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  const transaction = db.transaction(() => {
    insertUser.run(producer);
    insertUser.run(buyer);

    insertProduct.run(
      crypto.randomUUID(),
      producer.id,
      'Papa criolla',
      'Tubérculos',
      3500,
      80,
      'kg',
      'Papa criolla fresca de cosecha local.',
      'Disponible'
    );

    insertProduct.run(
      crypto.randomUUID(),
      producer.id,
      'Tomate chonto',
      'Verduras',
      4200,
      50,
      'kg',
      'Tomate seleccionado para consumo familiar.',
      'Disponible'
    );

    insertProduct.run(
      crypto.randomUUID(),
      producer.id,
      'Aguacate',
      'Frutas',
      5000,
      35,
      'kg',
      'Aguacate de productor local.',
      'Disponible'
    );
  });

  transaction();
}

await seed();

// Comprobar el funcionamiento de la API
app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    app: 'AgroMarket API',
    database: 'SQLite'
  });
});

// Consultar y buscar productos
app.get('/api/products', (req, res) => {
  const q = String(req.query.q || '').toLowerCase();
  const category = String(req.query.category || '');

  const result = getProducts()
    .filter(p => p.status === 'Disponible')
    .filter(p => !category || p.category === category)
    .filter(p =>
      !q ||
      `${p.name} ${p.description} ${p.category}`
        .toLowerCase()
        .includes(q)
    );

  res.json(result);
});

// Registrar usuarios
app.post('/api/auth/register', async (req, res) => {
  const { name, email, password, role } = req.body || {};

  if (
    !name?.trim() ||
    !email?.trim() ||
    !password ||
    password.length < 8 ||
    !['buyer', 'producer'].includes(role)
  ) {
    return res.status(400).json({
      message: 'Completa los campos. La contraseña debe tener mínimo 8 caracteres.'
    });
  }

  const normalizedEmail = email.trim().toLowerCase();

  const existingUser = db.prepare(
    'SELECT id FROM users WHERE email = ?'
  ).get(normalizedEmail);

  if (existingUser) {
    return res.status(409).json({
      message: 'Ya existe una cuenta con ese correo.'
    });
  }

  const user = {
    id: crypto.randomUUID(),
    name: name.trim(),
    email: normalizedEmail,
    role,
    password: await hashPassword(password)
  };

  db.prepare(`
    INSERT INTO users (id, name, email, password, role)
    VALUES (@id, @name, @email, @password, @role)
  `).run(user);

  const token = createSession(user);

  res.status(201).json({
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role
    }
  });
});

// Iniciar sesión
app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body || {};

  const user = db.prepare(`
    SELECT id, name, email, role, password
    FROM users
    WHERE email = ?
  `).get(String(email || '').trim().toLowerCase());

  if (!user || !(await verifyPassword(password || '', user.password))) {
    return res.status(401).json({
      message: 'Correo o contraseña incorrectos.'
    });
  }

  res.json({
    token: createSession(user),
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role
    }
  });
});

// Consultar usuario autenticado
app.get('/api/me', auth, (req, res) => {
  res.json(req.user);
});

// Crear productos
app.post('/api/products', auth, onlyRole('producer'), (req, res) => {
  const { name, category, price, quantity, unit, description } = req.body || {};

  if (
    !name?.trim() ||
    !category?.trim() ||
    !Number.isFinite(Number(price)) ||
    Number(price) <= 0 ||
    !Number.isFinite(Number(quantity)) ||
    Number(quantity) <= 0 ||
    !unit
  ) {
    return res.status(400).json({
      message: 'Revisa nombre, categoría, precio y cantidad.'
    });
  }

  const product = {
    id: crypto.randomUUID(),
    ownerId: req.user.id,
    name: name.trim(),
    category: category.trim(),
    price: Number(price),
    quantity: Number(quantity),
    unit,
    description: description || '',
    status: 'Disponible'
  };

  db.prepare(`
    INSERT INTO products
    (id, owner_id, name, category, price, quantity, unit, description, status)
    VALUES
    (@id, @ownerId, @name, @category, @price, @quantity, @unit, @description, @status)
  `).run(product);

  res.status(201).json(product);
});

// Editar productos
app.put('/api/products/:id', auth, onlyRole('producer'), (req, res) => {
  const product = getProduct(req.params.id);

  if (!product || product.ownerId !== req.user.id) {
    return res.status(404).json({
      message: 'Producto no encontrado.'
    });
  }

  const body = req.body || {};

  const updated = {
    name: body.name !== undefined ? String(body.name).trim() : product.name,
    category: body.category !== undefined ? String(body.category).trim() : product.category,
    price: Number(body.price ?? product.price),
    quantity: Number(body.quantity ?? product.quantity),
    unit: body.unit ?? product.unit,
    description: body.description ?? product.description,
    status: body.status ?? product.status
  };

  if (
    !updated.name ||
    !updated.category ||
    !Number.isFinite(updated.price) ||
    updated.price <= 0 ||
    !Number.isFinite(updated.quantity) ||
    updated.quantity < 0 ||
    !updated.unit
  ) {
    return res.status(400).json({
      message: 'Revisa los datos del producto.'
    });
  }

  db.prepare(`
    UPDATE products
    SET name = @name,
        category = @category,
        price = @price,
        quantity = @quantity,
        unit = @unit,
        description = @description,
        status = @status
    WHERE id = @id AND owner_id = @ownerId
  `).run({
    ...updated,
    id: product.id,
    ownerId: req.user.id
  });

  res.json(getProduct(product.id));
});

// Eliminar productos
app.delete('/api/products/:id', auth, onlyRole('producer'), (req, res) => {
  const product = getProduct(req.params.id);

  if (!product || product.ownerId !== req.user.id) {
    return res.status(404).json({
      message: 'Producto no encontrado.'
    });
  }

  const hasOrders = db.prepare(
    'SELECT id FROM orders WHERE product_id = ? LIMIT 1'
  ).get(product.id);

  if (hasOrders) {
    // Conservar el producto si forma parte del historial de pedidos.
    db.prepare(`
      UPDATE products
      SET status = 'Eliminado'
      WHERE id = ? AND owner_id = ?
    `).run(product.id, req.user.id);
  } else {
    db.prepare(`
      DELETE FROM products
      WHERE id = ? AND owner_id = ?
    `).run(product.id, req.user.id);
  }

  res.status(204).end();
});

// Consultar productos del productor
app.get('/api/products/mine', auth, onlyRole('producer'), (req, res) => {
  const mine = getProducts().filter(
    p => p.ownerId === req.user.id && p.status !== 'Eliminado'
  );

  res.json(mine);
});

// Crear pedidos
app.post('/api/orders', auth, onlyRole('buyer'), (req, res) => {
  const { productId, quantity } = req.body || {};
  const product = getProduct(productId);
  const qty = Number(quantity);

  if (
    !product ||
    product.status !== 'Disponible' ||
    !Number.isInteger(qty) ||
    qty < 1
  ) {
    return res.status(400).json({
      message: 'Producto o cantidad no válida.'
    });
  }

  if (qty > product.quantity) {
    return res.status(400).json({
      message: 'No hay suficiente cantidad disponible.'
    });
  }

  const order = {
    id: crypto.randomUUID(),
    productId: product.id,
    productName: product.name,
    buyerId: req.user.id,
    buyerName: req.user.name,
    producerId: product.ownerId,
    quantity: qty,
    unit: product.unit,
    unitPrice: product.price,
    total: qty * product.price,
    status: 'Pendiente',
    createdAt: new Date().toISOString()
  };

  db.prepare(`
    INSERT INTO orders (
      id, product_id, product_name, buyer_id, buyer_name,
      producer_id, quantity, unit, unit_price, total,
      status, created_at
    )
    VALUES (
      @id, @productId, @productName, @buyerId, @buyerName,
      @producerId, @quantity, @unit, @unitPrice, @total,
      @status, @createdAt
    )
  `).run(order);

  res.status(201).json(order);
});

// Consultar pedidos del comprador o productor
app.get('/api/orders/mine', auth, (req, res) => {
  const mine = getOrders().filter(order =>
    req.user.role === 'buyer'
      ? order.buyerId === req.user.id
      : order.producerId === req.user.id
  );

  res.json(mine);
});

// Aceptar o rechazar pedidos
app.patch('/api/orders/:id/status', auth, onlyRole('producer'), (req, res) => {
  const { status } = req.body || {};
  const order = getOrder(req.params.id);

  if (!order || order.producerId !== req.user.id) {
    return res.status(404).json({
      message: 'Pedido no encontrado.'
    });
  }

  if (!['Aceptado', 'Rechazado'].includes(status)) {
    return res.status(400).json({
      message: 'Estado no válido.'
    });
  }

  if (order.status !== 'Pendiente') {
    return res.status(409).json({
      message: 'Este pedido ya fue gestionado.'
    });
  }

  try {
    const transaction = db.transaction(() => {
      if (status === 'Aceptado') {
        const product = getProduct(order.productId);

        if (!product || product.quantity < order.quantity) {
          throw new Error('INVENTORY');
        }

        const newQuantity = product.quantity - order.quantity;

        db.prepare(`
          UPDATE products
          SET quantity = ?,
              status = ?
          WHERE id = ?
        `).run(
          newQuantity,
          newQuantity === 0 ? 'Agotado' : 'Disponible',
          product.id
        );
      }

      db.prepare(`
        UPDATE orders
        SET status = ?,
            updated_at = ?
        WHERE id = ?
      `).run(status, new Date().toISOString(), order.id);
    });

    transaction();

    res.json(getOrder(order.id));
  } catch (error) {
    if (error.message === 'INVENTORY') {
      return res.status(409).json({
        message: 'No hay inventario suficiente para aceptar.'
      });
    }

    throw error;
  }
});

// Manejo de errores
app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({
    message: 'Error interno del servidor.'
  });
});

app.listen(PORT, () => {
  console.log(`AgroMarket API en http://localhost:${PORT}`);
  console.log('Base de datos: SQLite');
});
