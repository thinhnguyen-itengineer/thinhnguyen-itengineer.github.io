const fs = require('fs');

const md1 = fs.readFileSync('scratch/AI_001.md', 'utf8');
const svgStart = md1.indexOf('<svg');
const svgEnd = md1.indexOf('</svg>', svgStart);
console.log('SVG length:', svgEnd - svgStart);
console.log('SVG ending snippet:');
console.log(md1.substring(svgEnd - 100, svgEnd + 50));
