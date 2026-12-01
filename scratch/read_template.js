const fs = require('fs');
const content = fs.readFileSync('interview-vault/system-design/01-flash-sale-high-concurrency.html', 'utf8');
console.log('Size:', content.length);
console.log('Head (first 300 chars):');
console.log(content.substring(0, 300));
console.log('Tail (last 300 chars):');
console.log(content.substring(content.length - 300));
