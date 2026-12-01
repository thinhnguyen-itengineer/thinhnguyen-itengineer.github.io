const fs = require('fs');

['AI_001', 'AI_002', 'AI_003'].forEach(id => {
  const content = fs.readFileSync(`scratch/${id}.md`, 'utf8');
  const matches = content.match(/\$[^$\n]+\$/g);
  if (matches) {
    console.log(`${id} has math matches:`, matches);
  } else {
    console.log(`${id} has no math matches.`);
  }
});
