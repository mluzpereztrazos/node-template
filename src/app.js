
const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());

app.use('/api/users', require('./routes/users.routes'));

// 404 handler
app.use((req, res) => {
  res.status(404).json({ ok: false, error: 'Not Found' });
});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});