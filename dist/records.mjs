export const RECORDS_KEY='defenders-kids-v1';
export function blankRecords(){return {version:1,active:null,kids:[]}}
export function loadRecords(storage){try{const v=JSON.parse(storage.getItem(RECORDS_KEY));if(v?.version===1&&Array.isArray(v.kids)&&v.kids.every(k=>typeof k.id==='string'&&typeof k.name==='string'&&Array.isArray(k.answers)))return v}catch{}return blankRecords()}
export function saveRecords(storage,data){try{storage.setItem(RECORDS_KEY,JSON.stringify(data));return true}catch{return false}}
export function addKid(data,name,id){name=name.trim().slice(0,24);if(!name)return null;const kid={id,name,answers:[]};data.kids.push(kid);data.active=id;return kid}
export function recordAnswer(data,id,answer){const kid=data.kids.find(k=>k.id===id);if(!kid)return false;kid.answers.push({...answer,seconds:Math.max(0,Math.round(answer.seconds*10)/10)});return true}
export function stats(kid){const a=kid.answers,solved=a.filter(x=>x.solved),tries=a.reduce((n,x)=>n+x.attempts.length,0),right=solved.length;return {solved:right,accuracy:tries?Math.round(100*right/tries):null,average:solved.length?solved.reduce((n,x)=>n+x.seconds,0)/solved.length:null,firstTry:solved.filter(x=>x.attempts.length===1).length}}
export function activeClock(now=()=>performance.now()){let total=0,start=null;return {resume(){if(start===null)start=now()},pause(){if(start!==null){total+=now()-start;start=null}},seconds(){return (total+(start===null?0:now()-start))/1000}}}
