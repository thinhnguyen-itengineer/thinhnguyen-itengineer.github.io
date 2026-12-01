const fs = require('fs');

let script = fs.readFileSync('scratch/apply_qa_to_html.js', 'utf8');

// Replace marked.parse(rawMarkdown) with direct innerHTML if starts with HTML, or simple render
const target = "document.getElementById('markdown-container').innerHTML = marked.parse(rawMarkdown);";
const replacement = "document.getElementById('markdown-container').innerHTML = rawMarkdown;";

if (script.includes(target)) {
  script = script.replace(target, replacement);
  fs.writeFileSync('scratch/apply_qa_to_html.js', script, 'utf8');
  console.log('Updated scratch/apply_qa_to_html.js to use direct innerHTML for standalone files');
} else {
  console.log('Target string not found in apply_qa_to_html.js');
}
