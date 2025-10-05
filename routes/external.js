// routes/external.js
const express = require('express');
const router = express.Router();

// GET /api/external
router.get('/', async (req, res) => {
  try {
    const r = await fetch('https://jsonplaceholder.typicode.com/todos/1');
    const data = await r.json();
    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'External call failed', details: String(err.message || err) });
  }
});

module.exports = router;
