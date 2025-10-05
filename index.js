require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());
app.use((req, _res, next) => { console.log(req.method, req.url); next(); });


// Routes
app.use('/api/generate', require('./routes/generate'));
app.use('/api/process', require('./routes/process'));
app.use('/api/external', require('./routes/external'));
app.get('/api', (_req, res) => {
  res.json({
    status: 'OK',
    endpoints: ['GET /api/external','POST /api/generate','POST /api/process']
  });
});


const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`));
// Tiny browser tester for /api/generate
app.get('/test-generate', (_req, res) => {
  res.send(`
    <form onsubmit="event.preventDefault();
      fetch('/api/generate',{
        method:'POST',
        headers:{'Content-Type':'application/json'},
        body: JSON.stringify({prompt: document.getElementById('p').value})
      })
      .then(r=>r.json())
      .then(j=>out.textContent = JSON.stringify(j, null, 2))
      .catch(e=>out.textContent = e.toString());">
      <input id="p" value="Say hello from Node API" style="width:360px" />
      <button type="submit">Send</button>
    </form>
    <pre id="out" style="white-space:pre-wrap"></pre>
  `);
});
