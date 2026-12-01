const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const initPos = html.indexOf('function initVaultDB');
console.log(html.substring(initPos, initPos + 1800));
