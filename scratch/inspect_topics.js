const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const seedTPos = html.indexOf('initialSeedTopics');
console.log('initialSeedTopics position:', seedTPos);

if (seedTPos !== -1) {
  console.log('Context around initialSeedTopics:');
  console.log(html.substring(seedTPos, seedTPos + 1500));
}
