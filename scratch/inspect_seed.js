const fs = require('fs');

const html = fs.readFileSync('index.html', 'utf8');

const seedQPos = html.indexOf('initialSeedQuestions');
console.log('initialSeedQuestions position:', seedQPos);

const aiPos = html.indexOf('ai-engineering');
console.log('ai-engineering position:', aiPos);

if (seedQPos !== -1) {
  console.log('Context around initialSeedQuestions:');
  console.log(html.substring(seedQPos, seedQPos + 400));
}

if (aiPos !== -1) {
  console.log('Context around ai-engineering:');
  console.log(html.substring(aiPos - 50, aiPos + 300));
}
