import assert from 'node:assert/strict';
import {fresh,build,startWave,tick,question,LENGTH,position,WAVES,mathStage,learningWave,bonusRemaining,awardAnswer,waveConfig} from './dist/core.mjs';
for(let wave=1;wave<=WAVES;wave++)for(const table of [0,...mathStage(wave).tables])for(let i=0;i<60;i++){const q=question(table,Math.random,'',wave),stage=mathStage(wave);assert(q.b>=stage.min&&q.b<=stage.max);assert(stage.tables.includes(q.a));if(table)assert.equal(q.a,table);assert.equal(q.choices.length,4);assert.equal(new Set(q.choices).size,4);assert(q.choices.includes(q.a*q.b))}
assert.equal(question(0,()=>0,'2x1',1).key,'2x2');
let s=fresh();assert.equal(bonusRemaining(s),2);assert.equal(awardAnswer(s),30);assert.equal(awardAnswer(s),30);assert.equal(awardAnswer(s),0);assert.equal(s.sun,140);assert.equal(awardAnswer(s,'start'),30);assert.equal(awardAnswer(s,'start'),0);assert.equal(bonusRemaining(s),0);assert(startWave(s));assert.equal(bonusRemaining(s),0);assert.equal(awardAnswer(s,'start'),0);assert(!startWave(s));
s.running=false;assert.equal(learningWave(s),2);assert.equal(bonusRemaining(s),2);assert.equal(awardAnswer(s),30);assert.equal(awardAnswer(s,'start'),30);assert.equal(awardAnswer(s,'start'),0);
for(let wave=2;wave<=8;wave++){const a=waveConfig(wave-1),b=waveConfig(wave);assert(b.count>a.count&&b.hp>a.hp&&b.speed>a.speed&&b.interval<a.interval)}
s=fresh();assert(build(s,0,0));assert.equal(s.sun,40);assert(!build(s,0,0));assert(!build(s,1,2));assert(build(s,1,0));startWave(s);for(let n=0;n<10000&&s.running;n++)tick(s,.05);assert.equal(s.hearts,10);assert(!s.done);
// A fully upgraded defense must be able to finish the complete campaign.
s=fresh();s.sun=1000;for(let i=0;i<5;i++){build(s,i,2);s.towers[i].level=3}let bossSeen=false;for(let wave=1;wave<=8;wave++){assert(startWave(s));for(let n=0;n<15000&&s.running;n++){tick(s,.05);if(s.enemies.some(e=>e.kind==='boss'))bossSeen=true}if(wave<8)assert(!s.done)}assert(s.done&&s.result==='win');assert(bossSeen);assert(!startWave(s));assert.equal(awardAnswer(s),0);
s=fresh();for(let w=1;w<=3&&!s.done;w++){startWave(s);for(let n=0;n<15000&&s.running;n++)tick(s,.05)}assert(s.done&&s.result==='retry');assert.equal(s.hearts,0);assert.deepEqual(position(LENGTH),[1000,472]);
console.log('PASS: staged questions; two-bonus cap across starts and cancels; one start reward per wave; escalating enemy stats; eight-wave victory and boss; loss; purchase guards.');

// A real campaign budget (two bonuses + one start answer per wave) is sufficient.
s=fresh();for(let w=1;w<=8&&!s.done;w++){awardAnswer(s);awardAnswer(s);awardAnswer(s,'start');for(let i=0;i<5;i++)if(!s.towers[i]&&s.sun>=90)build(s,i,2);for(const t of s.towers)if(t)while(t.level<3&&s.sun>=40){s.sun-=40;t.level++}startWave(s);while(s.running)tick(s,.05)}assert.equal(s.result,'win');console.log('PASS: complete victory using only the capped campaign budget.');
