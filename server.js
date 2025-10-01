const express = require('express');
const fs = require('fs');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 10000;
const DB_FILE = path.join(__dirname, 'db.json');
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'change_me';

app.use(express.json());

function readDB() {
  if (!fs.existsSync(DB_FILE)) {
    const init = { group: { name: 'VIP Group', link: '', status: 'open', members_count: 0, max_members: 50 } };
    fs.writeFileSync(DB_FILE, JSON.stringify(init, null, 2));
    return init;
  }
  return JSON.parse(fs.readFileSync(DB_FILE));
}

function writeDB(data) {
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
}

// API: get current group
app.get('/api/group', (req, res) => {
  const db = readDB();
  res.json(db.group);
});

// API: update group (simple header-based auth)
app.post('/api/group/update', (req, res) => {
  const pw = req.headers['x-admin-password'];
  if (!pw || pw !== ADMIN_PASSWORD) return res.status(401).json({ error: 'Unauthorized' });

  const db = readDB();
  const { name, link, status, members_count, max_members } = req.body;
  db.group = {
    ...db.group,
    ...(name !== undefined ? { name } : {}),
    ...(link !== undefined ? { link } : {}),
    ...(status !== undefined ? { status } : {}),
    ...(members_count !== undefined ? { members_count } : {}),
    ...(max_members !== undefined ? { max_members } : {})
  };
  writeDB(db);
  res.json({ success: true, group: db.group });
});

// Serve your static frontend
app.use(express.static(path.join(__dirname, 'public')));

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
