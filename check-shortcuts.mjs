import assert from 'node:assert/strict';
import {shortcut} from './dist/shortcuts.mjs';
let count=0;
for(let a=1;a<=12;a++)for(let b=1;b<=12;b++){
 for(let split=1;split<a;split++){const m=shortcut(a,b,'split',split);assert.equal(m.parts[0]+m.parts[1],a*b);assert.equal(m.split,split);assert.equal(m.rows*b,a*b);count++}
 const single=shortcut(a,b);assert.equal(single.answer,a*b);
 if(a===1){assert.equal(single.mode,'one');assert.equal(single.parts[0],b)}
 if(a>1&&a<10){const m=shortcut(a,b,'ten');assert.equal(m.parts[0]-m.parts[1],a*b);assert.equal((m.rows-m.removed)*b,a*b);count++}
 if(a%2===0){const m=shortcut(a,b,'double');assert.equal(m.parts[0],m.parts[1]);assert.equal(m.parts.reduce((x,y)=>x+y),a*b);assert.equal(m.split*2,a);count++}
 assert.equal(shortcut(b,a).answer,a*b);
}
assert.equal(shortcut(7,8,'split',5).result,'40 + 16 = 56');
assert.equal(shortcut(7,8,'ten').result,'80 − 24 = 56');
assert.equal(shortcut(8,7,'double').result,'28 + 28 = 56');
assert.throws(()=>shortcut(0,3),RangeError);
console.log(`PASS: ${count} split, doubles, and subtraction models; one-group facts; swapped factors; worked 7 × 8 examples.`);
