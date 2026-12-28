// Checks model-rules.json with the same function the extension uses
import { readFileSync } from 'node:fs';
const code = readFileSync('sidepanel.js', 'utf8').split('// model-rules:shared:start')[1].split('// model-rules:shared:end')[0];
const problemWith = new Function(code.slice(code.indexOf('\n')) + '\nreturn modelRulesProblem;')();
let problem;
try {
  const text = readFileSync('model-rules.json', 'utf8');
  const rules = JSON.parse(text);
  problem = problemWith(rules);
  if (!problem && text.length > 20000) problem = 'the file is over 20,000 characters';
  if (!problem && Date.parse(rules.updated) > Date.now() + 86400000) problem = 'updated is in the future';
} catch (e) { problem = e.message; }
if (problem) { console.error('model-rules.json: ' + problem); process.exit(1); }
console.log('model-rules.json is valid');
