const fs = require('fs');
const path = require('path');
const { randomUUID } = require('crypto');

const usersPath = path.join(__dirname, '../../data/users.json');

function readUsers() {
  return JSON.parse(fs.readFileSync(usersPath, 'utf-8'));
}

function writeUsers(users) {
  fs.writeFileSync(usersPath, JSON.stringify(users, null, 2));
}

const getAll = (req, res) => {
  const users = readUsers();
  return res.status(200).json({ ok: true, data: users });
};

const getById = (req, res) => {
  const users = readUsers();
  const user = users.find(u => u.userId === req.params.id);
  if (!user) {
    return res.status(404).json({ ok: false, error: 'User not found' });
  }
  return res.status(200).json({ ok: true, data: user });
};

const create = (req, res) => {
  const { name, email } = req.body || {};
  if (!name || !email) {
    return res.status(400).json({ ok: false, error: 'name and email are required' });
  }
  const users = readUsers();
  const exists = users.some(u => u.email === email);
  if (exists) {
    return res.status(409).json({ ok: false, error: 'email already exists' });
  }
  const newUser = { userId: randomUUID(), name, email };
  users.push(newUser);
  writeUsers(users);
  return res.status(201).json({ ok: true, data: newUser });
};

const update = (req, res) => {
  const { name, email } = req.body || {};
  if (!name || !email) {
    return res.status(400).json({ ok: false, error: 'name and email are required' });
  }
  const users = readUsers();
  const idx = users.findIndex(u => u.userId === req.params.id);
  if (idx === -1) {
    return res.status(404).json({ ok: false, error: 'User not found' });
  }
  const emailTaken = users.some(u => u.email === email && u.userId !== req.params.id);
  if (emailTaken) {
    return res.status(409).json({ ok: false, error: 'email already exists' });
  }
  users[idx] = { ...users[idx], name, email };
  writeUsers(users);
  return res.status(200).json({ ok: true, data: users[idx] });
};

const remove = (req, res) => {
  const users = readUsers();
  const idx = users.findIndex(u => u.userId === req.params.id);
  if (idx === -1) {
    return res.status(404).json({ ok: false, error: 'User not found' });
  }
  users.splice(idx, 1);
  writeUsers(users);
  return res.status(204).send();
};

module.exports = { getAll, getById, create, update, remove };