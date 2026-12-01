const fs = require('fs');

const md1 = fs.readFileSync('scratch/AI_001.md', 'utf8');
const svgIdx = md1.indexOf('<svg');
console.log('Context around <svg in AI_001.md:');
console.log(md1.substring(svgIdx - 100, svgIdx + 200));
