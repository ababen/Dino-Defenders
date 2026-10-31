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
export function question(table=0,rng=Math.random,previous=''){
 let a,b;do{a=table||1+Math.floor(rng()*12);b=1+Math.floor(rng()*12)}while(`${a}x${b}`===previous);
 const answer=a*b, choices=new Set([answer]);
 for(const n of [answer+a,answer-a,answer+b,answer+1,answer+2,answer+3])if(n>0&&choices.size<4)choices.add(n);
 return {a,b,answer,key:`${a}x${b}`,choices:[...choices].sort(()=>rng()-.5)};
}
export function fresh(){return {wave:0,hearts:10,sun:80,towers:PADS.map(()=>null),enemies:[],shots:[],running:false,spawned:0,timer:0,done:false,result:null,kills:0,correct:0,attempts:0}}
export function build(s,pad,type){if(s.done||s.towers[pad]||s.sun<TYPES[type].cost)return false;s.sun-=TYPES[type].cost;s.towers[pad]={type,level:1,cooldown:0};return true}
export function startWave(s){if(s.running||s.done||s.wave>=5)return false;s.wave++;s.running=true;s.spawned=0;s.timer=.6;return true}
export function tick(s,dt){
 if(!s.running||s.done)return null;
 s.timer-=dt;const count=4+s.wave*2;
 if(s.spawned<count&&s.timer<=0){const hp=28+s.wave*14;s.enemies.push({d:0,hp,max:hp,slow:0,x:0,y:120});s.spawned++;s.timer=1.65}
 for(const e of s.enemies){e.slow=Math.max(0,e.slow-dt);e.d+=dt*(48+s.wave*4)*(e.slow>0?.5:1);[e.x,e.y]=position(e.d)}
 s.shots=s.shots.filter(b=>(b.life-=dt)>0);
 s.towers.forEach((t,i)=>{if(!t)return;t.cooldown-=dt;if(t.cooldown>0)return;const cfg=TYPES[t.type];const target=s.enemies.filter(e=>e.hp>0&&Math.hypot(e.x-PADS[i][0],e.y-PADS[i][1])<cfg.range+(t.level-1)*25).sort((a,b)=>b.d-a.d)[0];if(!target)return;target.hp-=cfg.damage*(1+(t.level-1)*.55);if(t.type===1)target.slow=2.5;t.cooldown=cfg.rate/(1+(t.level-1)*.1);s.shots.push({from:PADS[i],to:[target.x,target.y],color:cfg.color,life:.17});});
 for(const e of s.enemies){if(e.hp<=0){s.kills++;s.sun+=3}else if(e.d>=LENGTH)s.hearts--}
 s.enemies=s.enemies.filter(e=>e.hp>0&&e.d<LENGTH);
 if(s.hearts<=0){s.hearts=0;s.done=true;s.result='retry';s.running=false;s.shots=[];return 'end'}
 if(s.spawned===count&&!s.enemies.length){s.running=false;s.shots=[];s.sun+=20;if(s.wave===5){s.done=true;s.result='win';return 'end'}return 'wave'}
 return null;
}
