/**
 * 用 Babel AST 分析实验源码，识别可复用器材/原语函数。
 * 输出：函数清单（名称、参数数、JSX/Three 调用特征）。
 */
const fs = require('fs');
const path = require('path');
const { createRequire } = require('module');
const req = createRequire('file:///D:/codeplus/ICT/package.json');
const parser = req('@babel/parser');

const SRC = 'D:/codeplus/ICT/3D/wedulab/_work/src';
const targets = process.argv.slice(2);
if (targets.length === 0) targets.push('Page-DUTBUbDR.js'); // volt

for (const fn of targets) {
  const code = fs.readFileSync(path.join(SRC, fn), 'utf8');
  const ast = parser.parse(code, { sourceType: 'module', plugins: ['jsx'] });
  const funcs = [];
  const jsxTags = {};
  let threeNew = 0;
  let canvas2d = 0;

  function walk(node) {
    if (!node || typeof node !== 'object') return;
    if (node.type === 'FunctionDeclaration' && node.id) {
      let jsxCount = 0, threeCount = 0, ctx2d = 0;
      const body = JSON.stringify(node.body);
      jsxCount = (body.match(/"type":"JSXElement"/g) || []).length;
      threeCount = (body.match(/"type":"NewExpression"/g) || []).length;
      ctx2d = (body.match(/\.(save|translate|createLinearGradient|fillRect|arc|beginPath|fillText)\(/g) || []).length;
      funcs.push({
        name: node.id.name,
        params: node.params.length,
        jsx: jsxCount,
        newExpr: threeCount,
        ctx2d,
        len: node.end - node.start,
        src: code.slice(node.start, Math.min(node.end, node.start + 120)),
      });
    }
    if (node.type === 'JSXElement' && node.openingElement && node.openingElement.name) {
      const n = node.openingElement.name;
      const tag = n.type === 'JSXIdentifier' ? n.name : (n.property && n.property.name) || '?';
      jsxTags[tag] = (jsxTags[tag] || 0) + 1;
    }
    if (node.type === 'NewExpression') threeNew++;
    if (node.type === 'CallExpression' && node.callee && node.callee.property &&
        ['save','translate','createLinearGradient','fillRect','arc','beginPath','fillText'].includes(node.callee.property.name)) canvas2d++;
    for (const k in node) {
      const v = node[k];
      if (Array.isArray(v)) v.forEach(walk);
      else if (v && typeof v === 'object' && v.type) walk(v);
    }
  }
  walk(ast.program);

  console.log('\n========== ' + fn + ' ==========');
  console.log('functions:', funcs.length, '| JSX elements:', Object.values(jsxTags).reduce((a,b)=>a+b,0), '| new expressions:', threeNew, '| canvas2d calls:', canvas2d);
  console.log('JSX tags:', JSON.stringify(jsxTags));
  console.log('\n-- top functions by JSX content (likely R3F scene pieces):');
  funcs.filter(f=>f.jsx>0).sort((a,b)=>b.jsx-a.jsx).slice(0,20).forEach(f=>{
    console.log(`  ${f.name.padEnd(14)} params=${f.params} jsx=${String(f.jsx).padStart(3)} len=${f.len} :: ${f.src.replace(/\n/g,' ').slice(0,90)}`);
  });
  console.log('\n-- functions with canvas2d drawing (likely gauges/dials):');
  funcs.filter(f=>f.ctx2d>3).sort((a,b)=>b.ctx2d-a.ctx2d).slice(0,20).forEach(f=>{
    console.log(`  ${f.name.padEnd(14)} params=${f.params} ctx2d=${String(f.ctx2d).padStart(3)} len=${f.len} :: ${f.src.replace(/\n/g,' ').slice(0,90)}`);
  });
  console.log('\n-- all function names (first 60):');
  console.log('  ' + funcs.map(f=>f.name).slice(0,60).join(', '));
}
