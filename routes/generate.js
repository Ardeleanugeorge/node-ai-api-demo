const express = require('express');
const router = express.Router();
const OpenAI = require('openai');

router.post('/', async (req, res) => {
  try {
    const { prompt } = req.body || {};
    if (!prompt) return res.status(400).json({ error: 'Missing prompt' });

    // If key missing, still return something so we can test the route
    if (!process.env.OPENAI_API_KEY) {
      return res.status(200).json({
        result: `Route OK (no OpenAI key set). Echo: ${prompt}`
      });
    }

    const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    const completion = await client.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.7
    });

    const result = completion.choices?.[0]?.message?.content || '';
    res.json({ result });
  } catch (err) {
    console.error('Generate error:', err);
    res.status(500).json({ error: 'Generation failed', details: String(err.message || err) });
  }
});

module.exports = router;
