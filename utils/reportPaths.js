const path = require('path');
const fs = require('fs');

const dateString = new Date().toISOString().split('T')[0];
const reportDir = path.join('reports', dateString);

if (!fs.existsSync(reportDir)) {
  fs.mkdirSync(reportDir, { recursive: true });
}

module.exports = { reportDir, dateString };