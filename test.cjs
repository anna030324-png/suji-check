const assert = require('node:assert/strict');
const html = require('node:fs').readFileSync(__dirname+'/index.html','utf8');
const count = new Function(html.slice(html.indexOf('function count('),html.indexOf('function compare('))+'return count')();
for (const [source,target] of [
 ['２,５００円','2500엔'],['￥５００','500엔'],['１０パーセント','10%'],
 ['₩1,000','1000ウォン'],['12.5ドル','12.5달러'],['2026-12-20','2026년 12월 20일']
]) assert.deepEqual(count(source),count(target));
assert.equal(count('500円、500円').get('500엔'),2);
assert.notDeepEqual(count('10%'),count('10'));
assert.notDeepEqual(count('10円'),count('10원'));
assert.equal(count('なし').size,0);
console.log('10 checks passed');
