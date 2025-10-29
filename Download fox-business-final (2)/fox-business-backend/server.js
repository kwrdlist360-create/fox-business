const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const port = process.env.PORT || 3000;

function generateProfile({ userId }) {
  const template = fs.readFileSync(path.join(__dirname, 'config', 'template.mobileconfig'), 'utf8');
  return template
    .replace(/{{PAYLOAD_IDENTIFIER}}/g, `com.foxbusiness.${userId}.webclip`)
    .replace(/{{CONFIG_ID}}/g, `com.foxbusiness.${userId}`)
    .replace(/{{DISPLAY_NAME}}/g, `Fox Business`)
    .replace(/{{APP_URL}}/g, `https://fox-business.com/user/${userId}`);
}

app.get('/', (req, res) => {
  res.send('<h2>Fox Business backend</h2><p>Use <code>/pe-app.mobileconfig?user=123</code></p>');
});

app.get('/pe-app.mobileconfig', (req, res) => {
  const userId = req.query.user || 'guest';
  const profile = generateProfile({ userId });
  res.setHeader('Content-Type', 'application/x-apple-aspen-config');
  res.send(profile);
});

app.listen(port, () => {
  console.log(`Fox Business backend running at http://localhost:${port}`);
});
