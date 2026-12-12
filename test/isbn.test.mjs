import test from 'node:test';import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';import vm from 'node:vm';import ISBN from '../lib.js';
const a=ISBN.analyse;
test('agency example has sum 56 and check 4',()=>{const r=a('978-0-11-000222-4');assert.equal(r.sum,56);assert.equal(r.check,4);assert.equal(r.match,true);assert.equal(r.rows.length,12);});
test('payload completion and typo',()=>{assert.equal(a('978011000222').completed,'9780110002224');assert.equal(a('978011000222').match,null);assert.equal(a('9780110002225').match,false);});
test('zero remainder gives zero',()=>{const r=a('978011000220');assert.equal(r.sum,50);assert.equal(r.check,0);});
test('Arabic and Persian digits, with spaces',()=>assert.equal(a('٩٧٨ ۰۱۱ ٠٠٠٢٢٢٤').match,true));
test('both prefix options and invalid prefix',()=>{assert.match(a('979011000222').completed,/^979/);assert.throws(()=>a('123456789012'),/البادئة/);});
test('invalid length and characters',()=>{for(const s of ['','9781','97801100022244','978-01100022X'])assert.throws(()=>a(s),/12 رقمًا/);});
test('bare browser code and page wiring',()=>{const source=readFileSync(new URL('../lib.js',import.meta.url),'utf8');const c={};c.self=c;vm.runInNewContext(source,c);assert.equal(c.ISBN.analyse('9780110002224').match,true);const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');assert.match(html,/<script src="lib\.js\?v=1"/);assert.match(html,/ISBN\.analyse/);const ids=[...html.matchAll(/\sid="([^"]+)"/g)].map(m=>m[1]);assert.equal(ids.length,new Set(ids).size);});
