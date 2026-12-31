const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;
const DB_PATH = process.env.DB_PATH || './shop.db';

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Database initialization
const db = new sqlite3.Database(DB_PATH, (err) => {
  if (err) console.error('Database opening error:', err);
  console.log('Connected to SQLite database.');
});

db.serialize(() => {
  // Create tickets table if not exists
  // Added customer_phone in Change Request
  db.run(`CREATE TABLE IF NOT EXISTS tickets (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    customer_name TEXT NOT NULL,
    customer_phone TEXT,
    service_type TEXT NOT NULL,
    weight REAL NOT NULL,
    price_per_kg REAL NOT NULL,
    total_price REAL NOT NULL,
    status TEXT DEFAULT 'pending',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);
});

// API Routes
app.get('/api/tickets', (req, res) => {
  db.all('SELECT * FROM tickets ORDER BY created_at DESC', [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

app.post('/api/tickets', (req, res) => {
  const { customer_name, customer_phone, service_type, weight, price_per_kg } = req.body;
  
  // BUG FIX: Corrected total_price calculation (was weight + price_per_kg in old version)
  const total_price = weight * price_per_kg;

  const query = `INSERT INTO tickets (customer_name, customer_phone, service_type, weight, price_per_kg, total_price) 
                 VALUES (?, ?, ?, ?, ?, ?)`;
  
  db.run(query, [customer_name, customer_phone, service_type, weight, price_per_kg, total_price], function(err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ id: this.lastID, total_price });
  });
});

app.patch('/api/tickets/:id', (req, res) => {
  const { status } = req.body;
  db.run('UPDATE tickets SET status = ? WHERE id = ?', [status, req.params.id], function(err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ updated: this.changes });
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});