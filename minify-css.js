#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');
const { transform } = require('lightningcss');

const root = __dirname;
const input = path.resolve(root, process.argv[2] || 'classless.materia.css');
const output = path.resolve(root, process.argv[3] || 'classless.materia.min.css');

if (!fs.existsSync(input)) {
  console.error(`Input CSS not found: ${input}`);
  process.exit(1);
}

const source = fs.readFileSync(input);
let result;

try {
  result = transform({
    filename: input,
    code: source,
    minify: true
  });
} catch (error) {
  console.error(error.message || error);
  process.exit(1);
}

fs.writeFileSync(output, result.code);

const before = source.length;
const after = result.code.length;
const saved = before ? ((1 - after / before) * 100).toFixed(1) : '0.0';

console.log(`input   ${path.basename(input)}  ${before} B`);
console.log(`output  ${path.basename(output)}  ${after} B`);
console.log(`saved   ${saved}%`);
