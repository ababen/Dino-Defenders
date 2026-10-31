import assert from 'node:assert/strict';
import {fresh,build,startWave,tick,question,LENGTH,position} from './dist/core.mjs';
for(let table=0;table<=12;table++)for(let i=0;i<100;i++){const q=question(table);assert(q.a>=1&&q.a<=12&&q.b>=1&&q.b<=12);if(table)assert.equal(q.a,table);assert.equal(q.choices.length,4);assert.equal(new Set(q.choices).size,4);assert(q.choices.includes(q.a*q.b));assert(q.choices.every(n=>n>0))}
let s=fresh();assert(build(s,0,0));assert.equal(s.sun,40);assert(!build(s,0,0));assert(!build(s,1,2));assert(build(s,1,0));assert.equal(s.sun,0);
assert(startWave(s));assert(!startWave(s));let events=[];for(let n=0;n<6000&&s.running;n++){const e=tick(s,.05);if(e)events.push(e)}assert(!s.running);assert.equal(s.hearts,10);assert(events.includes('wave'));assert(s.kills>0);
s=fresh();s.sun=1000;for(let i=0;i<5;i++){build(s,i,2);s.towers[i].level=3}for(let wave=1;wave<=5;wave++){assert(startWave(s));for(let n=0;n<8000&&s.running;n++)tick(s,.05)}assert(s.done);assert.equal(s.result,'win');assert.equal(s.hearts,10);
s=fresh();for(let w=1;w<=3&&!s.done;w++){startWave(s);for(let n=0;n<10000&&s.running;n++)tick(s,.05)}assert(s.done);assert.equal(s.result,'retry');assert.equal(s.hearts,0);assert.deepEqual(position(LENGTH),[1000,513]);console.log('PASS: 1,300 question cases; spending safeguards; wave completion; five-wave victory; heart-loss ending; path bounds.');
