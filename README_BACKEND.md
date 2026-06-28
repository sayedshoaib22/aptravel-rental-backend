# AP Cargos — Enquiry Backend

Quick backend for handling website enquiries. Uses Node.js, Express and Nodemailer.

Installation

1. Copy `.env.example` to `.env` and set `EMAIL_PASS`.
2. Install dependencies and run:

```bash
npm install
npm start
```

API

- Health: `GET /api/health`
- Enquiry: `POST /api/enquiry` (JSON)

Expected JSON body:

```json
{
  "name": "Your Name",
  "phone": "+919876543210",
  "email": "you@example.com",
  "service": "Cargo",
  "message": "Details"
}
```

Frontend fetch example:

```js
fetch('https://YOUR-BACKEND-URL/api/enquiry', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(formData)
})
  .then(r => r.json())
  .then(console.log)
  .catch(console.error);
```

Environment

See `.env.example` for required env vars.
