# Node AI API Demo

Minimal Node.js API with three features:

1. **AI Generation** – `/api/generate` (OpenAI text in → text out)  
2. **CSV Processing** – `/api/process` (upload CSV, get preview & count)  
3. **External API Proxy** – `/api/external` (calls a public API)

## Quick Start

```bash
# 1) Install
npm install

# 2) Configure
cp .env.example .env
# Edit .env and set OPENAI_API_KEY

# 3) Run
npm start
# API at http://localhost:3000
```

## Endpoints

### POST /api/generate
Body (JSON):
```json
{ "prompt": "Write 3 bullet points about sustainability." }
```
Response:
```json
{ "result": "• ...\n• ...\n• ..." }
```

### POST /api/process
Form-Data:
- `file`: CSV file

Response:
```json
{
  "totalRows": 42,
  "preview": [["col1","col2"],["a","b"],...]
}
```

### GET /api/external
No params. Returns a small JSON summary:
```json
{ "count": 1420 }
```

## Notes
- No database required.
- Clean, lightweight, and ready to extend.
- Perfect as a demo for Upwork proposals.
