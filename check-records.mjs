import assert from 'node:assert/strict';
import {blankRecords,loadRecords,saveRecords,addKid,recordAnswer,stats,activeClock} from './dist/records.mjs';
let t=0;const c=activeClock(()=>t);c.resume();t=2500;c.pause();t=9000;c.resume();t=10500;c.pause();assert.equal(c.seconds(),4);
const data=blankRecords();addKid(data,' Alex ','a');addKid(data,'Sam','b');
recordAnswer(data,'a',{seconds:4.14,attempts:[{value:3},{value:4}],solved:true});
recordAnswer(data,'a',{seconds:2,attempts:[{value:9}],solved:false});
assert.deepEqual(stats(data.kids[0]),{solved:1,accuracy:33,average:4.1,firstTry:0});assert.equal(stats(data.kids[1]).solved,0);
let saved;const storage={setItem:(k,v)=>saved=v,getItem:()=>saved};assert(saveRecords(storage,data));assert.deepEqual(loadRecords(storage),data);assert.equal(saveRecords({setItem(){throw Error()}},data),false);assert.deepEqual(loadRecords({getItem:()=>'{bad'}),blankRecords());assert.equal(addKid(data,' ','c'),null);
console.log('PASS: active-only clock, separate player histories, accuracy, round-trip persistence, storage failures.');
