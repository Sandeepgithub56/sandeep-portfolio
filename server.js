const path = require('path');
const express = require('express');
const sqlite3 = require('sqlite3').verbose();

const app = express();
const PORT = process.env.PORT || 3000;

const db = new sqlite3.Database(path.join(__dirname, 'portfolio.db'));
db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS messages (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      message TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);
});

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, 'public')));

app.post('/api/messages', (req, res) => {
  const { name, email, message } = req.body;
  if (!name || !email || !message) {
    return res.status(400).json({ error: 'All fields are required.' });
  }
  db.run(
    'INSERT INTO messages (name, email, message) VALUES (?, ?, ?)',
    [String(name).trim(), String(email).trim(), String(message).trim()],
    function onInsert(err) {
      if (err) return res.status(500).json({ error: 'Database error.' });
      return res.status(201).json({ id: this.lastID, saved: true });
    }
  );
});

app.get('/api/messages', (req, res) => {
  db.all('SELECT id, name, email, message, created_at FROM messages ORDER BY id DESC', (err, rows) => {
    if (err) return res.status(500).json({ error: 'Database error.' });
    return res.json(rows);
  });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});