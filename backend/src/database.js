
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import Database from 'better-sqlite3';

const here = path.dirname(fileURLToPath(import.meta.url));
const backendDir = path.resolve(here, '..');
const dataDir = path.join(backendDir, 'data');

fs.mkdirSync(dataDir, { recursive: true });

const db = new Database(path.join(dataDir, 'agromarket.db'));

db.pragma('foreign_keys = ON');
db.pragma('journal_mode = WAL');

// Crear las tablas definidas en schema.sql
const schemaPath = path.join(backendDir, 'database', 'schema.sql');
const schema = fs.readFileSync(schemaPath, 'utf8');

db.exec(schema);

// Migrar los datos JSON existentes una sola vez
const usersFile = path.join(dataDir, 'users.json');
const productsFile = path.join(dataDir, 'products.json');
const ordersFile = path.join(dataDir, 'orders.json');

function readJson(file) {
  if (!fs.existsSync(file)) return [];
  try {
    return JSON.parse(fs.readFileSync(file, 'utf8'));
  } catch {
    return [];
  }
}

const migrate = db.transaction(() => {
  const userCount = db.prepare('SELECT COUNT(*) AS total FROM users').get().total;

  if (userCount > 0) return;

  const users = readJson(usersFile);
  const products = readJson(productsFile);
  const orders = readJson(ordersFile);

  const insertUser = db.prepare(`
    INSERT OR IGNORE INTO users (id, name, email, password, role)
    VALUES (@id, @name, @email, @password, @role)
  `);

  const insertProduct = db.prepare(`
    INSERT OR IGNORE INTO products
    (id, owner_id, name, category, price, quantity, unit, description, status)
    VALUES
    (@id, @ownerId, @name, @category, @price, @quantity, @unit, @description, @status)
  `);

  const insertOrder = db.prepare(`
    INSERT OR IGNORE INTO orders
    (id, product_id, product_name, buyer_id, buyer_name,
     producer_id, quantity, unit, unit_price, total, status, created_at, updated_at)
    VALUES
    (@id, @productId, @productName, @buyerId, @buyerName,
     @producerId, @quantity, @unit, @unitPrice, @total, @status, @createdAt, @updatedAt)
  `);

  for (const user of users) {
    insertUser.run(user);
  }

  for (const product of products) {
    insertProduct.run({
      ...product,
      description: product.description || '',
      status: product.status || 'Disponible'
    });
  }

  for (const order of orders) {
    insertOrder.run({
      ...order,
      updatedAt: order.updatedAt || null
    });
  }

  console.log('Migración de datos JSON completada.');
});

migrate();

console.log('Base de datos SQLite conectada correctamente.');

export default db;
