// server.js
const express = require('express');
const path = require('path');
const fs = require('fs').promises;

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// serve frontend files from /public
app.use(express.static(path.join(__dirname, 'public')));

// helper: read JSON array (returns [] on missing/error)
async function readJson(filePath) {
  try {
    const txt = await fs.readFile(filePath, 'utf8');
    return JSON.parse(txt || '[]');
  } catch {
    return [];
  }
}

// helper: write JSON (ensures folder exists)
async function writeJson(filePath, data) {
  await fs.mkdir(path.dirname(filePath), { recursive: true });
  await fs.writeFile(filePath, JSON.stringify(data, null, 2), 'utf8');
}

// POST /api/register
app.post('/api/register', async (req, res) => {
  try {
    const { name, phone, email, plan } = req.body;
    if (!name || !phone || !email || !plan) {
      return res.status(400).json({ success: false, message: 'All fields required' });
    }

    const entry = { id: Date.now(), name, phone, email, plan, createdAt: new Date().toISOString() };
    const file = path.join(__dirname, 'data', 'registrations.json');
    const arr = await readJson(file);
    arr.push(entry);
    await writeJson(file, arr);

    return res.json({ success: true, message: 'Registered successfully', entry });
  } catch (err) {
    console.error('Register error:', err);
    return res.status(500).json({ success: false, message: 'Server error' });
  }
});

// POST /api/contact
app.post('/api/contact', async (req, res) => {
  try {
    const { name, message } = req.body;
    if (!name || !message) {
      return res.status(400).json({ success: false, message: 'All fields required' });
    }

    const entry = { id: Date.now(), name, message, createdAt: new Date().toISOString() };
    const file = path.join(__dirname, 'data', 'contacts.json');
    const arr = await readJson(file);
    arr.push(entry);
    await writeJson(file, arr);

    return res.json({ success: true, message: 'Message sent', entry });
  } catch (err) {
    console.error('Contact error:', err);
    return res.status(500).json({ success: false, message: 'Server error' });
  }
});

// Dev helpers to view stored data (optional)
app.get('/api/registrations', async (req, res) => {
  const file = path.join(__dirname, 'data', 'registrations.json');
  const arr = await readJson(file);
  res.json(arr);
});
app.get('/api/contacts', async (req, res) => {
  const file = path.join(__dirname, 'data', 'contacts.json');
  const arr = await readJson(file);
  res.json(arr);
});
// Serve Admin Dashboard Page
app.get('/admin', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'admin.html'));
});

// fallback: serve index.html for any other route (SPA-friendly)
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log('Server running on http://localhost:${PORT}');
});