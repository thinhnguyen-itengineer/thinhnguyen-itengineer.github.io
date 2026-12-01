const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const seedTPos = html.indexOf('initialSeedTopics = [');
const endTPos = html.indexOf('];', seedTPos);
const topicsJson = html.substring(seedTPos + 'initialSeedTopics = '.length, endTPos + 1);
const topics = JSON.parse(topicsJson);
console.log('Topics count:', topics.length);
topics.forEach(t => console.log(`- [depth ${t.depth}] ${t.id} (parent: ${t.parent_id}) -> ${t.name}`));
