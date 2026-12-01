const fs = require('fs');

['AI_002', 'AI_003'].forEach(id => {
  const content = fs.readFileSync(`scratch/${id}.md`, 'utf8');
  console.log(`=== ${id} HEAD ===`);
  console.log(content.substring(0, 500));
});
