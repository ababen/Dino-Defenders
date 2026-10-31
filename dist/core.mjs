export const TYPES=[
 {name:'Leaf launcher',cost:40,damage:17,range:240,rate:.8,color:'#bfea71',desc:'Quick leaf shots at approaching dinos.'},
 {name:'Frost raptor',cost:60,damage:10,range:250,rate:1,color:'#8adcf4',desc:'Slows dinos with an icy blast.'},
 {name:'Boulder rex',cost:90,damage:40,range:310,rate:1.4,color:'#ffc268',desc:'Big boulder shots with longer range.'}
];
export const PADS=[[170,280],[460,220],[490,480],[810,370],[750,200]];
// Coordinates follow the centers of the illustrated path, in a 1000 × 667 world.
export const PATH=[[0,120],[250,120],[285,129],[315,155],[331,190],[331,230],[345,260],[380,286],[425,296],[600,296],[630,306],[651,330],[660,368],[660,400],[682,442],[720,468],[760,472],[1000,472]];
const segments=PATH.slice(1).map((p,i)=>Math.hypot(p[0]-PATH[i][0],p[1]-PATH[i][1]));
export const LENGTH=segments.reduce((a,b)=>a+b,0);
export function position(distance){for(let i=0;i<segments.length;i++){if(distance<=segments[i]){const t=distance/segments[i];return [PATH[i][0]+(PATH[i+1][0]-PATH[i][0])*t,PATH[i][1]+(PATH[i+1][1]-PATH[i][1])*t]}distance-=segments[i]}return PATH.at(-1)}
export const WAVES=16, BONUS_LIMIT=2;
export function learningWave(s){return Math.min(WAVES,s.running?s.wave:s.wave+1)}
export function chapterWave(wave){return (Math.max(1,wave)-1)%8+1}
export function operation(wave){return wave>8?'division':'multiplication'}
export function maxLevel(s){return s.evolved?5:3}
export function upgradeCost(s){return s.evolved?60:40}
export function upgrade(s,i){const t=s.towers[i],cost=upgradeCost(s);if(s.done||!t||t.level>=maxLevel(s)||s.sun<cost)return false;s.sun-=cost;t.level++;return true}
export function mathStage(wave){
 wave=chapterWave(wave);
 if(wave<=2)return {name:'Starter',tables:[1,2,3,4,5],factors:[2,3,4,5],min:1,max:5};
 if(wave<=4)return {name:'Explorer',tables:[3,4,5,6,7],factors:[3,4,5,6,7],min:3,max:8};
 if(wave<=6)return {name:'Challenger',tables:[4,6,7,8,9],factors:[4,6,7,8,9],min:4,max:12};
 return {name:'Master',tables:[6,7,8,9,10,11,12],factors:[6,7,8,9,10,11,12],min:6,max:12};
}
export function question(table=0,rng=Math.random,previous='',wave=1){
 const stage=mathStage(wave), focus=stage.tables.includes(table)?table:0;
 let a,b,key;for(let i=0;i<100;i++){a=focus||stage.factors[Math.floor(rng()*stage.factors.length)];b=stage.min+Math.floor(rng()*(stage.max-stage.min+1));key=`${a}x${b}`;if(`${operation(wave)}:${key}`!==previous)break;if(i===99){b=b===stage.max?stage.min:b+1;key=`${a}x${b}`}}
 const op=operation(wave),dividend=a*b;key=`${op}:${key}`;const answer=op==='division'?b:dividend, choices=new Set([answer]);
 for(const n of [answer+a,answer-a,answer+b,answer+1,answer+2,answer+3])if(n>0&&choices.size<4)choices.add(n);
 const options=[...choices];for(let i=options.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[options[i],options[j]]=[options[j],options[i]]}
 return {a,b,dividend,op,expression:op==='division'?`${dividend} ÷ ${a}`:`${a} × ${b}`,answer,key,choices:options};
}
export function fresh(){return {wave:0,hearts:10,sun:80,towers:PADS.map(()=>null),enemies:[],shots:[],running:false,spawned:0,timer:0,done:false,result:null,kills:0,correct:0,attempts:0,evolved:false,paidWaves:[],bonusWave:1,bonusUsed:0}}
export function bonusRemaining(s){return s.done?0:BONUS_LIMIT-(s.bonusWave===learningWave(s)?s.bonusUsed:0)}
export function awardAnswer(s,kind='bonus'){
 if(s.done)return 0;
 if(kind==='start'){const next=s.wave+1;if(s.running||next>WAVES||s.paidWaves.includes(next))return 0;s.paidWaves.push(next)}
 else {if(bonusRemaining(s)<=0)return 0;const wave=learningWave(s);if(s.bonusWave!==wave){s.bonusWave=wave;s.bonusUsed=0}s.bonusUsed++}
 s.sun+=30;s.correct++;return 30;
}
export function waveConfig(wave){return {count:4+wave*2,hp:32+13*wave+Math.round(wave*wave*1.3),speed:46+4*wave,interval:Math.max(.65,1.8-wave*.12)}}
export function build(s,pad,type){if(s.done||s.towers[pad]||s.sun<TYPES[type].cost)return false;s.sun-=TYPES[type].cost;s.towers[pad]={type,level:1,cooldown:0};return true}
export function startWave(s){if(s.running||s.done||s.wave>=WAVES)return false;s.wave++;s.running=true;s.spawned=0;s.timer=.6;return true}
export function tick(s,dt){
 if(!s.running||s.done)return null;
 s.timer-=dt;const cfg=waveConfig(s.wave),count=cfg.count;
 if(s.spawned<count&&s.timer<=0){let hp=cfg.hp,speed=cfg.speed,kind='regular';if(s.wave>=3&&s.spawned%4===2){kind='runner';hp=Math.round(hp*.65);speed*=1.4}if(s.wave>=5&&s.spawned%5===4){kind='armored';hp=Math.round(hp*1.55);speed*=.8}if((s.wave===8||s.wave===WAVES)&&s.spawned===count-1){kind='boss';hp*=3;speed*=.65}s.enemies.push({d:0,hp,max:hp,speed,kind,slow:0,x:0,y:120});s.spawned++;s.timer=cfg.interval}
 for(const e of s.enemies){e.slow=Math.max(0,e.slow-dt);e.d+=dt*e.speed*(e.slow>0?.5:1);[e.x,e.y]=position(e.d)}
 s.shots=s.shots.filter(b=>(b.life-=dt)>0);
 s.towers.forEach((t,i)=>{if(!t)return;t.recoil=Math.max(0,(t.recoil||0)-dt);t.cooldown-=dt;if(t.cooldown>0)return;const cfg=TYPES[t.type];const target=s.enemies.filter(e=>e.hp>0&&Math.hypot(e.x-PADS[i][0],e.y-PADS[i][1])<cfg.range+(t.level-1)*25).sort((a,b)=>b.d-a.d)[0];if(!target)return;target.hp-=cfg.damage*(1+(t.level-1)*.55)*(s.evolved?2.2:1);if(t.type===1)target.slow=2.5;t.recoil=.2;t.cooldown=cfg.rate/(1+(t.level-1)*.1);s.shots.push({from:PADS[i],to:[target.x,target.y],color:cfg.color,life:.17});});
 for(const e of s.enemies){if(e.hp<=0){s.kills++;s.sun+=3}else if(e.d>=LENGTH)s.hearts--}
 s.enemies=s.enemies.filter(e=>e.hp>0&&e.d<LENGTH);
 if(s.hearts<=0){s.hearts=0;s.done=true;s.result='retry';s.running=false;s.shots=[];return 'end'}
 if(s.spawned===count&&!s.enemies.length){s.running=false;s.shots=[];s.sun+=20;if(s.wave===8){s.evolved=true;s.sun+=100;s.hearts=Math.min(10,s.hearts+3);return 'chapter'}if(s.wave===WAVES){s.done=true;s.result='win';return 'end'}return 'wave'}
 return null;
}
