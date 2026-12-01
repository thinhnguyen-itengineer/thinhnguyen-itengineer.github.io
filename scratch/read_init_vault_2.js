const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const initPos = html.indexOf('function initVaultDB');
console.log(html.substring(initPos + 1600, initPos + 3200));
