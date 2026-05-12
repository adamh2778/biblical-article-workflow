// Local development server — serves the public/ folder at http://localhost:3000
// Not needed on Hostinger; just upload the public/ folder directly.
require('dotenv').config();
const express = require('express');
const path = require('path');

const app = express();
app.use(express.static(path.join(__dirname, 'public')));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log('\n  My Bible Life · Article Workflow');
  console.log(`  http://localhost:${PORT}\n`);
});
