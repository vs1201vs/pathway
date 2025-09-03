const express = require('express');
const app = express();
app.get('/health', (_req, res) => res.json({ ok: true }));
app.listen(5051, () => console.log('OK on 5051'));
