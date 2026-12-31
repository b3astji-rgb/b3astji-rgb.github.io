// 날짜와 의지치 계산. 화면과 상관없는 부분만 모았다.
(function(r){
const pad=n=>String(n).padStart(2,'0');
const key=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const num=k=>{const[y,m,d]=k.split('-').map(Number);return Math.round(Date.UTC(y,m-1,d)/864e5)};
const fromNum=n=>new Date(n*864e5).toISOString().slice(0,10);
const add=(k,n)=>fromNum(num(k)+n);
const addMonths=(k,n)=>{const[y,m,d]=k.split('-').map(Number);const t=new Date(Date.UTC(y,m-1+n,1)),last=new Date(Date.UTC(t.getUTCFullYear(),t.getUTCMonth()+1,0)).getUTCDate();return t.toISOString().slice(0,8)+pad(Math.min(d,last))};
// 3개월·6개월 목표의 마지막 날. 매일 할 것은 끝이 없다.
const end=g=>g.term?add(addMonths(g.start,g.term),-1):null;
const min=(...a)=>a.filter(Boolean).sort()[0];
const active=(g,t)=>!g.stop&&(!end(g)||t<=end(g));
// from부터 오늘까지 채웠어야 할 칸(due)과 채운 칸(done).
// 오늘과 멈춘 날은 체크했을 때만 센다. 아침에 열었다고 점수가 깎이지 않게.
function count(g,t,from){
  const a=from&&from>g.start?from:g.start,b=min(end(g),g.stop,t);
  if(a>b)return{due:0,done:0};
  let due=num(b)-num(a)+1,done=0;
  for(const d in g.checks)if(g.checks[d]&&d>=a&&d<=b)done++;
  if((b===t||b===g.stop)&&!g.checks[b])due--;
  return{due,done};
}
function will(goals,t,months){
  const from=add(addMonths(t,-months),1);let due=0,done=0;
  for(const g of goals){const c=count(g,t,from);due+=c.due;done+=c.done}
  return{due,done,pct:due?Math.round(done/due*100):null};
}
const api={key,num,add,addMonths,end,active,count,will};
if(typeof module!=='undefined')module.exports=api;else r.Core=api;
})(this);
