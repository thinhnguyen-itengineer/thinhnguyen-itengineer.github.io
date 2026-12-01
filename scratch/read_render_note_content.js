const fs = require('fs');

const html = fs.readFileSync('index.html', 'utf8');

const rncIdx = html.indexOf('function renderNoteContent');
console.log(html.substring(rncIdx, rncIdx + 1200));
