const express = require('express');
const router = express.Router();
const multer = require('multer');
const { parse } = require('csv-parse');

const upload = multer({ storage: multer.memoryStorage() });

router.post('/', upload.single('file'), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'No file uploaded' });
    const csvText = req.file.buffer.toString('utf8');

    parse(csvText, { trim: true }, (err, records) => {
      if (err) return res.status(400).json({ error: 'Invalid CSV', details: String(err) });

      // curățare simplă
      const clean = records.map(row =>
        row.map(v => String(v).trim().replace(/^([a-zA-Z])\1+/, '$1')) // oo → o
      );

      const [header, ...rows] = clean;
      const asObjects = rows.map(r => Object.fromEntries(header.map((h, i) => [h, r[i]])));

      res.json({
        totalRows: clean.length,
        preview: clean.slice(0, 5),
        previewObjects: asObjects.slice(0, 5)
      });
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Processing failed', details: String(err.message || err) });
  }
});

module.exports = router;
