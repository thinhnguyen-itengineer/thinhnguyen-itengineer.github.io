const fs = require('fs');

let builder = fs.readFileSync('scratch/build_interview_qa_content.js', 'utf8');

// Replace all $\rightarrow$ or $\Rightarrow$ with → or ⇒
builder = builder.replace(/\$\\rightarrow\$/g, '→');
builder = builder.replace(/\$\\Rightarrow\$/g, '⇒');
builder = builder.replace(/\\rightarrow/g, '→');

fs.writeFileSync('scratch/build_interview_qa_content.js', builder, 'utf8');
console.log('Cleaned arrows in scratch/build_interview_qa_content.js');
