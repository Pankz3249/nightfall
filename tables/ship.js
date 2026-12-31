globalThis.NightShip=(()=>{
'use strict';
const D={
 "cards": [
  [
   "蹭大户",
   0,
   "有人扛金炮，得 5 分",
   "否则得 1 分，翻船照算",
   "搭便船"
  ],
  [
   "摸条鱼",
   1,
   "稳拿 2 分",
   "翻船也照拿",
   "保底"
  ],
  [
   "拎钱袋",
   2,
   "靠岸得 3 分",
   "翻船得 0 分",
   "搬货"
  ],
  [
   "抱宝箱",
   3,
   "靠岸得 5 分",
   "翻船得 0 分",
   "搬货"
  ],
  [
   "扛金炮",
   4,
   "靠岸得 7 分",
   "翻船得 0 分",
   "搬货"
  ],
  [
   "拍翻船",
   3,
   "翻船得 5 分",
   "靠岸得 0 分",
   "抓拍"
  ]
 ],
 "seas": [
  [
   "河豚憋气",
   "恰好满载，全员 +2 分。",
   "总重等于限重就算满载。"
  ],
  [
   "螃蟹发薪",
   "顺利靠岸，拎钱袋的人 +3 分。",
   "翻船就没有这笔钱。"
  ],
  [
   "鹦鹉学舌",
   "和别人出同名牌的人各 +2 分。",
   "至少两张同名，每人只加一次。"
  ],
  [
   "鲨鱼开饭",
   "摸条鱼的人 +2 分。",
   "不管有没有翻船。"
  ],
  [
   "章鱼打捞",
   "翻船时，搬货的人各 +2 分。",
   "钱袋、宝箱、金炮都算货。"
  ],
  [
   "海鸥抢食",
   "唯一最轻的人 +2 分。",
   "最轻并列，谁都不加。"
  ]
 ],
 "lines": [
  [
   "你们报个数，我负责相信。",
   "就剩一点空位，谁想试试？",
   "有本事咱们一分都别浪费！"
  ],
  [
   "带钱袋的举个手，我不抢。",
   "我保证今天发的都是真钱。",
   "你看我像缺那三分的人吗？"
  ],
  [
   "我数到三，咱俩一起说。",
   "谁学我谁就是我大哥。",
   "我跟你出一样的，真的。"
  ],
  [
   "你说，鲨鱼更爱吃谁？",
   "把鱼交出来，我去跟它谈。",
   "你负责伸手，我负责数手指。"
  ],
  [
   "我有八只手，还捞不动你？",
   "放心沉，我在下面等着呢。",
   "翻了我就捞，丢了不赔！"
  ],
  [
   "谁敢说自己是全船最轻的？",
   "我连船票都没带，够轻了吧？",
   "谁跟我一样轻，我就赖上谁。"
  ]
 ],
 "caps": [
  [
   4,
   6,
   8,
   9,
   11
  ],
  [
   5,
   7,
   9,
   11,
   13
  ],
  [
   6,
   8,
   10,
   13,
   15
  ]
 ],
 "seats": [
  "珊瑚",
  "薄荷",
  "芒果",
  "海盐",
  "葡萄",
  "橘子"
 ],
 "nick": [
  "浪里白条",
  "海上老实人",
  "一袋就走",
  "海鲜大亨",
  "金炮队长",
  "随船摄影师"
 ]
}
;
const {cards:C,seas:S,caps:CAP,seats:seats,lines:lines}=D;
const seq=n=>Array.from({length:n},(_,i)=>i),sum=a=>a.reduce((u,v)=>u+v,0),weight=x=>C[x][1];
const eventOf=id=>Math.floor(id/3),limit=(n,id)=>CAP[id%3][n-2],voyages=n=>n<=3?4:3;
function dice(a){a.r=(Math.imul(1664525,a.r)+1013904223)>>>0;return a.r/4294967296}
function mix(a,list){let copy=[...list];for(let i=copy.length-1;i>0;i--){let j=Math.floor(dice(a)*(i+1));[copy[i],copy[j]]=[copy[j],copy[i]]}return copy}
function make(c){
 const n=c.players.length,a={r:c.seed>>>0},deck=mix(a,seq(18)),s={c,n,deck,r:a.r,t:0,end:voyages(n)*4,history:[],p:c.players.map((p,i)=>({...p,used:[],score:0,flag:true})),stage:''};
 openSea(s);return s
}
function idAt(s){return s.deck[s.t]}
function hand(s,i){return seq(6).filter(k=>!s.p[i].used.includes(k))}
function openSea(s){
 if(s.t%4===0)s.p.forEach(p=>{p.used=[];p.flag=true});
 s.stage='talk';s.picks=s.p.map(()=>null);s.capt=s.t%s.n
}
function order(s){return seq(s.n).map(j=>(j+s.capt)%s.n)}
function actor(s){return order(s).find(i=>!s.p[i].bot&&!s.picks[i])}
function judge(id,plays){
 let n=plays.length,e=eventOf(id),cap=limit(n,id),ws=plays.map(weight),total=sum(ws),out=total>cap,lo=Math.min(...ws);
 let points=plays.map((k,i)=>{
   let base=k===0?(plays.includes(4)?5:1):k===1?2:k===5?(out?5:0):out?0:[0,0,3,5,7][k];
   let bonus=[total===cap,!out&&k===2,plays.indexOf(k)!==plays.lastIndexOf(k),k===1,out&&k>=2&&k<=4,ws[i]===lo&&ws.indexOf(lo)===ws.lastIndexOf(lo)][e]?(e===1?3:2):0;
   return {k,base,bonus,raw:base+bonus}
 });
 return {id,e,cap,total,out,points}
}
function scoreRound(s){
 if(s.stage!=='ready'||!s.picks.every((q,i)=>q&&hand(s,i).includes(q.k)&&(!q.f||s.p[i].flag)))return false;
 const v=judge(idAt(s),s.picks.map(q=>q.k));
 v.points.forEach((q,i)=>{
   const p=s.p[i];q.f=s.picks[i].f;q.earn=q.raw*(q.f?2:1);p.score+=q.earn;q.score=p.score;
   p.used.push(q.k);if(q.f)p.flag=false
 });
 s.history.push(v);s.stage='result';return true
}
function step(s){
 if(s.stage!=='result')return false;
 if(s.t+1===s.end)s.stage='done';else{s.t++;openSea(s)}return true
}
// Each bot plans before human input, using only revealed plays, legal hands, and the current route.
function think(s,i){
 const id=idAt(s),mine=hand(s,i),all=s.p.map((p,j)=>hand(s,j));
 const trials=26,expect=mine.map(()=>0),dist=s.p.map((_,j)=>seq(6).map(x=>s.history.filter(v=>v.points[j].k===x).length));
 for(let t=0;t<trials;t++){
   let plays=all.map((set,j)=>{
     let draw=set.map(x=>1+dist[j][x]*.3+([1,1,.8,1.2,1.35,1][x])*(eventOf(id)===[5,3,1,4,4,2][x]?1:.2));
     let z=dice(s)*sum(draw);return set[draw.findIndex(w=>(z-=w)<0)]??set[0]
   });
   mine.forEach((k,j)=>{plays[i]=k;let r=judge(id,plays);let my=r.points[i].raw;
     expect[j]+=(my-(sum(r.points.map(x=>x.raw))-my)*.22/(s.n-1))/trials
   })
 }
 const a=mine.map((k,j)=>({k,value:expect[j]+dice(s)*2.9})).sort((a,b)=>b.value-a.value)[0];
 return {k:a.k,f:s.p[i].flag&&((s.t%4===3)||(a.value>5.5&&dice(s)<.72)||dice(s)<(.12+.08*(s.t%4)))}
}
function begin(s){
 if(s.stage!=='talk')return false;
 s.p.forEach((p,i)=>{if(p.bot)s.picks[i]=think(s,i)});
 s.stage=actor(s)===undefined?'ready':'pick';return true
}
function lock(s,i,k,f){
 if(s.stage!=='pick'||i!==actor(s)||!hand(s,i).includes(k)||(f&&!s.p[i].flag))return false;
 s.picks[i]={k,f:!!f};
 if(actor(s)===undefined)s.stage='ready';
 return true
}

function mount(node,opts={}){
const document=node.shadowRoot||node.attachShadow({mode:'open'});
document.innerHTML="<style>\n:host{display:block;isolation:isolate;--ink:#10243c;--cyan:#07726e;--paper:#fff9e9;--sun:#ffce3c;--berry:#c53926;--mut:#506071;--line:#10243c28;--off:#f5ebcf;--a0:url(\"./ship.webp\");--a1:url(\"./tables/ship1.webp\");--a2:url(\"./tables/ship2.webp\");--a3:url(\"./tables/ship3.webp\");}\n*{box-sizing:border-box}.surface{margin:0;color:var(--ink);background-color:#bdeee1;background-image:radial-gradient(#13757920 1px,transparent 1px),linear-gradient(#a9e8e6,#d5f2dc 80%);background-size:16px 16px,100% 100%;font:16px/1.58 \"PingFang SC\",\"Microsoft Yahei\",\"Noto Sans SC\",system-ui,sans-serif;min-height:100vh}h1,h2,h3,p{margin:0}h1,h2,h3,.heavy{font-weight:1000}h2{font-size:clamp(22px,3vw,31px);line-height:1.35}h3{font-size:19px}b{font-weight:850}strong{font-weight:1000}small,.dim{font-size:14px;color:var(--mut)}button,input,select{font:inherit;color:inherit;min-width:0}button,select{cursor:pointer}button{background:var(--paper);border:2px solid var(--ink);box-shadow:0 3px var(--ink);font-weight:850;padding:8px 16px;line-height:1.4;border-radius:13px;transition:transform .13s,box-shadow .13s,background-color .13s;touch-action:manipulation;-webkit-tap-highlight-color:transparent}button.on,button:hover:not(:disabled){background:var(--sun)}button:focus-visible,select:focus-visible,input:focus-visible{outline:3px solid #f5492a;outline-offset:2px}button:active:not(:disabled){transform:translateY(3px);box-shadow:0 0 var(--ink)}button:disabled{opacity:.55;cursor:default;box-shadow:none}button.primary{background:var(--sun);font-size:18px;padding:13px 25px;box-shadow:0 4px var(--ink);border-width:2.5px}button.primary:hover{background:#ffdf65}button.dark{background:var(--ink);color:white;border-color:var(--ink);box-shadow:0 3px #061121}button.dark:hover{color:var(--ink)}.small{font-size:14px;padding:7px 12px;box-shadow:0 2px var(--ink)}.pill{border-radius:26px}.flat{box-shadow:none;border:1px solid #10243c44;background:#fffdf2}.row,.bar,nav,.identity{display:flex;gap:12px;flex-wrap:wrap;align-items:center}.bar,nav{justify-content:space-between}.row.center,.center{justify-content:center;text-align:center}.flex{flex:1;min-width:0}.mt{margin-top:15px}.mb{margin-bottom:14px}.gap{gap:7px}.grid{display:grid;gap:14px;align-items:stretch}.g2{grid-template-columns:1fr 1fr}.g3{grid-template-columns:repeat(3,minmax(0,1fr))}.g6{grid-template-columns:repeat(6,minmax(0,1fr))}.stack{display:grid;gap:12px}.gold{color:var(--sun)}.teal{color:var(--cyan)}.red{color:var(--berry)}.mono{font:900 14px/1.4 ui-monospace,\"Courier New\",monospace;letter-spacing:1px}.big{font-size:22px}.num{font-variant-numeric:tabular-nums}.w{width:100%}\n#app{max-width:1050px;margin:0 auto;padding:15px 24px 52px}nav{margin:0 0 16px;gap:10px;min-height:48px}.logo{font-weight:1000;font-size:23px;letter-spacing:-1px;display:flex;align-items:center;gap:8px}.logo svg{height:34px;width:39px}.art{position:relative;display:block;aspect-ratio:1/1;overflow:hidden;isolation:isolate;background:#7cced9}.art i{width:101%;height:auto;position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);background-repeat:no-repeat}.badge,.tag{display:inline-flex;align-items:center;justify-content:center;font-size:13px;line-height:1.55;background:var(--ink);color:white;border-radius:25px;padding:3px 10px;font-weight:800}.tag{background:#dfefe8;color:#0a675e}.face{width:69px;border:2px solid var(--ink);flex:none;border-radius:15px}.hero,.box,.action{border:3px solid var(--ink);border-radius:23px;background:var(--paper);box-shadow:0 5px var(--ink);overflow:hidden}.box{padding:20px 22px;margin-bottom:18px}.hero{display:flex;position:relative;flex-direction:column;justify-content:center;align-items:flex-start;min-height:410px;margin-bottom:20px;background:var(--a0) center 47%/cover;padding:34px;gap:12px}.bill{padding:21px 22px 24px;border:3px solid var(--ink);border-radius:24px;background:#fff8dd;box-shadow:0px 6px var(--ink);max-width:45%;transform:rotate(-3deg)}.title{font-size:clamp(46px,6vw,72px);letter-spacing:-3px;line-height:1.2;white-space:nowrap;-webkit-text-stroke:1.8px var(--ink);color:var(--sun);text-shadow:0 4px 0 var(--ink);margin:7px -12px 18px 0}.bill p{font-size:17px;font-weight:850;line-height:1.6}.call{display:inline-block;font-size:13px;letter-spacing:1px;color:white;border-radius:7px;padding:5px 10px;background:var(--berry);font-weight:900}.btnrow{display:flex;gap:10px;flex-wrap:wrap}.btnrow>*{flex:1;min-width:fit-content}.fast{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:15px}.menu{padding:17px 18px;text-align:left;display:flex;align-items:flex-start;flex-direction:column;gap:6px;box-shadow:0 5px var(--ink);border:3px solid var(--ink);border-radius:18px}.menu span{font-size:14px;color:#314355;font-weight:600}.menu b{font-size:21px}.menu:first-child{background:var(--sun)}.menu:first-child:hover{background:#ffe078}.capt{font-size:13px;color:var(--cyan);font-weight:800}.art.smallface{width:42px;flex:none;border-radius:11px;border:1.5px solid var(--ink)}.seat{display:inline-grid;place-items:center;height:35px;min-width:35px;padding:0 5px;line-height:1;white-space:nowrap;background:var(--color);color:white;border:2px solid var(--ink);border-radius:50%;font-size:14px;font-weight:1000}.identity{flex-wrap:nowrap;gap:7px;min-width:0}.identity b{overflow-wrap:anywhere;line-height:1.25}.identity small{font-size:11px}.slot{padding:11px;display:flex;align-items:center;gap:9px;background:#f4edd7;border-radius:13px;border:1px solid var(--line)}.slot input{padding:9px 10px;background:#fffdf4;border:1.5px solid #112b4354;border-radius:9px;width:100%;flex:1}.note{display:block;background:#faebbb;color:#574520;border-radius:12px;padding:11px 15px;font-size:14px}.meter{display:flex;gap:5px;flex:1;max-width:230px}.meter i{height:9px;flex:1;border-radius:6px;background:#10243c24}.meter i.ok{background:#12766c}.meter i.current{background:var(--sun);border:1px solid var(--ink)}.topline{margin-bottom:13px}.scoreboard{display:grid;gap:8px;grid-template-columns:repeat(var(--seats),minmax(0,1fr));margin-bottom:15px}.score{padding:10px;background:#fff9e9;border:1.5px solid var(--ink);border-radius:14px}.score.me{box-shadow:0 0 0 3px #f6ac25}.score b{font-size:15px}.score strong{font-size:21px}.score .seat{height:28px;min-width:28px;font-size:12px}.score small{font-size:12px}.scene{display:flex;align-items:stretch;background:var(--paper);border-radius:20px;border:3px solid var(--ink);box-shadow:0 4px var(--ink);overflow:hidden;margin-bottom:17px}.scene>.art{min-width:180px;flex:0 0 28%;aspect-ratio:1.15}.scene>.art i{top:46%}.scene .body{padding:20px;flex:1;align-self:center}.limit{font-size:20px;background:var(--sun);font-weight:900;border:2px solid var(--ink);padding:3px 15px;border-radius:16px;white-space:nowrap}.limit strong{font-size:30px}.banner{background:var(--ink);color:white;padding:11px 16px;border-radius:13px;display:flex;gap:12px;flex-wrap:wrap;align-items:center;margin:0 0 15px}.banner b{font-size:17px}.banner small{color:#b9e2f3;font-size:14px}.banner .limit{color:var(--ink);font-size:16px}.banner .limit strong{font-size:22px}.quote{font-size:18px;font-weight:800;color:#0b635e;line-height:1.6}.action{padding:0;background:var(--paper);text-align:center;position:relative;overflow:hidden;border-radius:15px;border-width:2px;box-shadow:0 3px var(--ink);min-width:0;display:flex;flex-direction:column;align-items:stretch;line-height:1.45}.action .art{width:100%;aspect-ratio:1.22}.action .art i{top:59%}.action .barname{background:var(--ink);color:white;display:block;font-size:17px;line-height:1.2;font-weight:1000;padding:6px 2px}.action .wt{position:absolute;top:4px;left:4px;background:var(--ink);color:white;font-weight:800;font-size:12px;padding:1px 6px;border-radius:7px}.wt b{font-size:18px;color:var(--sun)}.action .txt{font-weight:800;font-size:14px;padding:8px 3px;flex:1}.action .txt span{display:block;color:var(--cyan);font-size:12px;font-weight:700}.action.sel{background:#ffdf75;outline:4px solid #fe9333;transform:translateY(-5px)}button.action:disabled{opacity:.47;filter:grayscale(.75)}.action.sel .barname{color:var(--sun)}.action .used{position:absolute;left:0;top:25%;background:#11233d;width:100%;padding:5px;color:white;font-size:14px;transform:rotate(-7deg)}.actions{gap:10px}.tag.flag{background:#fff1c0;color:var(--berry)}.flagbtn{display:flex;align-items:center;gap:10px;padding:7px 13px;text-align:left}.flagbtn .art{width:60px;flex:none;aspect-ratio:1.38;border-radius:7px}.flagbtn strong{display:block}.flagbtn small{font-weight:500;display:block;font-size:12px}.flagbtn.on{background:var(--berry);color:white}.flagbtn.on small{color:white}.cover{display:flex;flex-direction:column;min-height:420px;align-items:center;justify-content:center;gap:17px;text-align:center}.cover .seat{height:90px;min-width:90px;font-size:32px;border-width:3px;transform:rotate(-6deg)}.backs{display:flex;justify-content:center;gap:6px}.backs span{width:clamp(35px,8vw,70px);aspect-ratio:.74;background:var(--ink);display:grid;place-items:center;border-radius:9px;border:3px double white;box-shadow:0 2px var(--ink);font-size:23px;color:var(--sun);font-weight:1000;transform:rotate(5deg)}.backs span:nth-child(2n){transform:rotate(-5deg)}\n.entry{display:grid;grid-template-columns:minmax(110px,1fr) auto 90px;gap:10px;align-items:center;border-bottom:1px solid var(--line);padding:10px 0}.entry .opts{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:6px}.opts button{font-size:13px;padding:7px;box-shadow:none;min-height:40px}.outcome{display:grid;grid-template-columns:minmax(0,42%) 1fr;border-radius:21px;background:var(--paper);border:3px solid var(--ink);box-shadow:0 4px var(--ink);overflow:hidden;margin-bottom:15px}.outcome .art{aspect-ratio:1.77;align-self:stretch;width:100%;margin:auto}.outcome .body{align-self:center;padding:14px 21px}.outcome h2{font-size:clamp(26px,3.8vw,38px)}.calc{font-size:14px;color:var(--mut);font-weight:700}.sum{padding:9px 0;border-bottom:1px dashed #11253d44;display:grid;grid-template-columns:1fr 1fr 1.45fr auto;align-items:center;gap:10px}.sum:last-child{border-bottom:0}.sum .earn{font-size:24px;font-weight:1000;text-align:right;min-width:52px}.sum .amt{display:flex;align-items:center;gap:8px}.sum .amt b{white-space:nowrap}.sum .amt small{display:block;font-size:12px}.rank{display:flex;align-items:center;justify-content:space-between;gap:12px;border-bottom:1px solid var(--line);padding:12px 0}.rank:last-child{border:0}.rank>strong{font-size:23px}.hand{font-size:13px;color:#455366}.label{font-size:13px;font-weight:850;padding:0 9px;background:#dbefe8;border-radius:8px;display:inline-block;color:var(--cyan)}.log{border-bottom:1px solid var(--line);padding:10px 0}.log summary{cursor:pointer;font-weight:bold}.am{font-weight:1000;font-size:19px}.backline{display:flex;align-items:center;justify-content:space-between;gap:14px;margin-top:16px}.backline small{max-width:57%}.inside h3{color:var(--cyan);margin:16px 0 8px}.inside h3:first-child{margin-top:0}.inside p{margin:7px 0}.inside .art.face{width:55px}.guide p{font-size:15px}.guide .row{padding:6px 0;border-bottom:1px solid var(--line)}dialog{color:var(--ink);width:min(710px,95vw);border:3px solid var(--ink);border-radius:21px;padding:0;background:var(--paper);max-height:88dvh;box-shadow:0 6px var(--ink)}dialog::backdrop{background:#0c263acc}dialog header{background:var(--ink);color:var(--paper);position:sticky;top:0;padding:12px 17px;z-index:8}dialog header button{color:var(--ink)}.inside{padding:18px 20px}#toast{position:fixed;padding:12px 19px;background:var(--ink);color:white;border-radius:14px;bottom:30px;left:50%;transform:translateX(-50%);z-index:12;width:max-content;max-width:94vw}.entrance{animation:appear .21s ease-out both}.pop .art{animation:bob .44s ease-in-out}.sum{animation:appear .26s ease-out both;animation-delay:var(--t,0s)}@keyframes bob{0%,100%{transform:rotate(0)}40%{transform:rotate(-3deg)}70%{transform:rotate(2deg)}}@keyframes appear{from{opacity:0;transform:translateY(9px)}to{opacity:1;transform:none}}@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}\n@media(max-width:890px){#app{padding:13px 17px 42px}.g6{grid-template-columns:repeat(3,minmax(0,1fr))}.action .art{aspect-ratio:1.48}.action .art i{top:62%}.action .txt{font-size:14px}.scoreboard{grid-template-columns:repeat(3,minmax(0,1fr))}.scoreboard.few{grid-template-columns:repeat(2,minmax(0,1fr))}.entry{grid-template-columns:1fr auto}.entry .opts{grid-row:2;grid-column:1/-1}.hero{min-height:360px;padding:17px}.title{font-size:5.8vw}.bill{padding:14px}.bill p{font-size:15px}.box{padding:14px}.menu{padding:13px}.outcome .body{padding:12px}.scene>.art{min-width:195px}.scene .body{padding:16px}.scene>.art i{width:120%!important}}\n@media(max-width:650px){.surface{font-size:15px}#app{padding:10px 12px 36px}.logo{font-size:19px}.logo svg{width:29px}nav{min-height:40px;margin-bottom:11px}.small{font-size:13px;padding:6px 9px}.hero{min-height:350px;background-position:63% 52%;padding:10px;justify-content:flex-start}.bill{max-width:76%;padding:9px 12px 11px;border-radius:16px;border-width:2px;box-shadow:0 3px var(--ink);margin-top:7px;transform:rotate(-4deg)}.bill p{display:none}.bill .call{font-size:11px;padding:2px 6px}.title{font-size:clamp(29px,7.8vw,42px);margin:5px -9px 3px 0;letter-spacing:0;-webkit-text-stroke:1px var(--ink);text-shadow:0 2px var(--ink)}.fast,.g2{grid-template-columns:1fr;gap:11px}.menu{display:grid;grid-template-columns:112px auto;align-items:center;padding:12px;gap:8px;border-width:2px;box-shadow:0 4px var(--ink)}.menu b{font-size:17px}.menu span{font-size:13px}.row,.bar{gap:8px}.topline{font-size:14px}.meter{max-width:113px}.tag,.badge{font-size:12px;padding:3px 8px}.box,.scene,.outcome{border-width:2px;border-radius:17px}.box{padding:13px}.banner{padding:9px 12px;gap:5px 10px}.banner small{font-size:12px}.banner b{font-size:15px}.scene{display:block}.scene>.art{width:100%;height:130px;min-width:0;aspect-ratio:auto}.scene>.art i{width:102%!important;top:66%}.scene .body{padding:12px}.scene h2{font-size:23px}.limit{font-size:16px;padding:2px 12px}.limit strong{font-size:24px}.scoreboard{grid-template-columns:repeat(2,minmax(0,1fr))}.score{padding:6px 7px}.score strong{font-size:18px}.score .seat{min-width:25px;height:25px;font-size:10px}.score b{font-size:13px}.score small{font-size:11px}button.primary{padding:12px 15px;font-size:16px}.actions{gap:10px 6px}.action{border-radius:12px}.action .art{aspect-ratio:1.12}.action .art i{top:54%}.action .wt{font-size:11px;top:1px;left:1px;padding:0 4px}.wt b{font-size:15px}.action .barname{font-size:15px}.action .txt{font-size:12px;padding:6px 2px 8px;line-height:1.45}.action .txt span{font-size:11px}.quote{font-size:16px}.dim,small{font-size:13px}.outcome{display:block;position:relative}.outcome .art{max-height:168px;aspect-ratio:2.15}.outcome h2{font-size:24px}.outcome .body{padding:10px 14px}.sum{grid-template-columns:1fr 1fr 46px;gap:4px 8px;padding:10px 0}.sum .amt .art{width:31px}.sum .calc{grid-column:1/3;grid-row:2;font-size:12px}.sum .earn{grid-row:1/3;grid-column:3;min-width:40px}.sum .identity{font-size:13px}.sum .identity .seat{height:26px;min-width:26px;font-size:10px}.sum .amt{gap:5px;font-size:13px}.inside{padding:13px}.cover{min-height:370px}.backline{flex-wrap:wrap;margin-top:12px}.backline button.primary{flex:1}.backline small{max-width:100%}.opts button{font-size:12px;padding:7px 2px}.entry .opts{gap:4px}.entry .opts button{flex:1}.slot{padding:7px}.flagbtn .art{width:48px}.flagbtn{padding:5px 10px}.flagbtn small{font-size:11px}.guide p{font-size:14px}.slot input{font-size:16px}.hero+.box{font-size:14px}.rank{gap:7px}.rank .identity{font-size:14px}}@media(max-width:390px){.hero{min-height:310px}.small{font-size:12px;padding:6px 8px}#app{padding:9px 9px 35px}.navbtn{gap:4px}.box{padding:12px 9px}.flagbtn{width:100%;justify-content:center}.logo{font-size:17px}.cover{min-height:340px}}\n.flagbtn .art i{width:135%!important}.backline>.flagbtn.on:hover{background:#a22d1c}.action.sel:hover{background:#ffdc71}.scene>.art{background:var(--paper)}.small:hover:not(:disabled),.menu:hover:not(:disabled){transform:translateY(-1px)}@media(max-width:650px){.scene>.art i{top:68%}.slot input{max-width:100%}}@media(min-width:651px){.scene>.art{min-height:210px}.scene>.art i{top:50%}}@media(min-width:651px) and (max-width:755px){.scene>.art{min-width:213px}.scene .body{padding:12px}}:host{min-width:0;text-align:left;letter-spacing:normal}.surface{min-height:85vh;overflow-wrap:anywhere}button:focus-visible{outline:3px solid #e3a73c;outline-offset:3px}</style><div class=\"surface\"><main id=\"app\"></main><dialog id=\"modal\"></dialog><div hidden id=\"toast\"></div></div>";
const abort=new AbortController(),listen=(t,fn)=>document.addEventListener(t,fn,{signal:abort.signal});
let link=opts.online,net=!!link,stamp='';
const tag=l=>[l.tick,l.locked,l.tie?.axis,l.allowed.join()].join('|');
const $=s=>document.querySelector(s),app=$('#app'),win=$('#modal'),join=a=>a.join(''),SAVE='tipsyboat.v1';
let game=readGame(),view='home',cfg=null,temp=null,pick=-1,boost=false,covered=true,stored=true,tick=null,flashTimer=null,vol=true,acx;
const colors=['#B32740','#00705C','#925405','#14538E','#75278A','#B73716'];
const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;');
const B=(id,s,c='',off=false)=>`<button type="button" class="${c}" data-b="${id}" ${off?'disabled':''}>${s}</button>`;
const but=(id,t)=>B(id,t,'small pill');
function readGame(){try{let v=JSON.parse(localStorage.getItem(SAVE));return v&&v.c?.players&&v.p?.length===v.n&&(v.c.paper||v.p.filter(p=>!p.bot).length===1)?v:null}catch{return null}}
function save(){if(net)return;try{localStorage.setItem(SAVE,JSON.stringify(game));stored=true}catch{stored=false}}
function flash(s){clearTimeout(flashTimer);let a=$('#toast');a.textContent=s;a.hidden=false;flashTimer=setTimeout(()=>a.hidden=true,2300)}
function sound(type=0){
 if(!vol)return;
 try{acx=acx||new AudioContext();if(acx.state==='suspended')acx.resume();let t=acx.currentTime;
 let [f,end,d]=[[435,710,.045],[630,52,.45],[450,1620,.19],[115,62,.11]][type];
 let o=acx.createOscillator(),gain=acx.createGain();o.type='triangle';o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(end,t+d);gain.gain.setValueAtTime(.105,t);gain.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(gain);gain.connect(acx.destination);o.start();o.stop(t+d)}catch{}
}
function popup(t,body){win.innerHTML=`<header class="bar"><b>${t}</b>${but('close','关闭 ×')}</header><div class="inside">${body}</div>`;if(!win.open)win.showModal();win.scrollTop=0}
function shut(){if(win.open)win.close()}
const logo='<svg viewBox="0 0 48 42" aria-hidden="true"><g fill="none" stroke="#10243c" stroke-width="3.1" stroke-linejoin="round" stroke-linecap="round"><path d="M4 23h40l-8 12H13Z" fill="#ffcc39"/><path d="M19 22V3M19 4h22l-6 7 6 6H19z" fill="#fa5537"/><path d="M3 37q5 5 10 0q5 5 10 0q5 5 10 0q5 5 10 0"/></g></svg>';
const nav=()=>`<nav><div class="logo">${logo}这船要翻！</div><div class="row gap navbtn">${view==='play'?but('history','战报')+but('info','看牌'):but('sound',vol?'音效 开':'音效 关')}${but('help','规则')}${net?but('sound',vol?'音效 开':'音效 关'):view==='home'?'':but('home','首页')}</div></nav>`;
function art(s,i,cls=''){
 let n=s===3?2:3,m=2,x=i%n,y=Math.floor(i/n),w=s===3?1672:1536,h=s===3?941:1024,a=w/n-10,b=h/m-10;
 return `<div class="art ${cls}"><i style="width:102%;aspect-ratio:${a}/${b};background-image:var(--a${s});background-size:${w/a*100}% ${h/b*100}%;background-position:${100*(x*w/n+5)/(w-a)}% ${100*(y*h/m+5)/(h-b)}%"></i></div>`
}
const seat=i=>`<span class="seat" style="--color:${colors[i]}">P${i+1}</span>`;
const nameOf=(s,i)=>esc(s.p[i].name),person=(s,i)=>`<div class="identity">${seat(i)}<b>${nameOf(s,i)}${s.p[i].bot?' <small>电脑</small>':''}</b></div>`;
const mode=s=>net?'好友同船':s.c.paper?'纸牌记分':s.p.some(p=>p.bot)?'人机同船':'好友同船';
const people=s=>s.p.filter(p=>!p.bot).length,nowSea=s=>S[eventOf(idAt(s))];
function card(k,active=false,used=false){
 const a=C[k];return B('card:'+k,art(1,k)+`<span class="wt">重 <b>${weight(k)}</b></span><span class="barname">${a[0]}</span><div class="txt">${a[2]}<span>${a[3]}</span></div>${used?'<b class="used">本趟已出</b>':''}`,'action '+(active?'sel':''),used)
}
const ship=s=>`<span class="limit">限重 <strong>${limit(s.n,idAt(s))}</strong></span>`;
function home(){
 let live=game&&game.stage!=='done';
 return `<section class="hero"><div class="bill"><span class="call">2–6 人　·　约 20 分钟</span><h1 class="title">这船要翻！</h1><p>说好每人只带一条鱼，<br>谁往船上搬了一门金炮？</p></div></section>
 ${game?`<div class="box bar"><div><b>${live?'还在海上':'上次航行'}　·　${mode(game)}</b><div class="dim">${game.n} 人　/　第 ${game.t+1} 轮，共 ${game.end} 轮</div></div>${B('resume',live?'继续游戏 →':'查看结局','primary')}</div>`:''}
 <div class="fast">${B('setup:1','<b>和电脑玩 →</b><span>一个人也能上船，电脑补位。</span>','menu')+B('setup:2','<b>纸牌记分 →</b><span>拿实体牌玩，手机翻海况、算分。</span>','menu')}</div>
 <div class="box mt"><div class="bar mb"><h3>每人六张，每趟只出四张</h3>${but('help','一分钟学会')}</div><div class="grid g6 actions">${join(seq(6).map(k=>card(k)))}</div>
 <p class="dim mt">一起报重量，允许说谎。总重超过限重就翻船，举着相机的那位可就乐了。</p></div>`
}
function configure(m){
 cfg={n:4,paper:m===2,players:seq(6).map(i=>({name:seats[i],bot:m===1&&i>0}))}
}
function setup(){
 let n=cfg.n,paper=cfg.paper;
 return `<div class="box"><div class="bar mb"><h2>${paper?'纸牌记分':'招募船员'}</h2><span class="tag">${voyages(n)} 趟 · ${voyages(n)*4} 轮</span></div>
 <p class="dim mb">${paper?'每人拿一套实体行动牌和加倍旗。海况由手机翻，不必另抽纸质海况牌。':'你是 P1。电脑在你选牌前就已锁定行动，只能参考公开信息。'}</p>
 <div class="btnrow">${[2,3,4,5,6].map(i=>B('num:'+i,i+' 人',n===i?'on':'')).join('')}</div>
 <div class="bar mt mb"><b>给船员起个名字</b></div>
 <div class="grid g2">${join(cfg.players.slice(0,n).map((p,i)=>`<div class="slot">${seat(i)}<input id="who${i}" data-seat="${i}" maxlength="6" aria-label="船员 ${i+1} 的昵称" placeholder="${seats[i]}" value="${esc(p.name)}">${paper?'':(i?'<small>电脑</small>':'<b>我</b>')}</div>`))}</div>
 <div class="note mt">每趟 4 轮，出过的牌暂时不能再用。每人每趟还有一次「我稳了」加倍机会。</div>
 <div class="backline"><small>${paper?'只用实体行动牌，也能玩完整局。':'与好友游戏，请在大厅选择好友组局。'}</small>${B('begin','全员上船 →','primary')}</div></div>
 <div class="box"><b class="teal">试试这样开场</b><p>「我带相机，只要有人敢扛金炮，咱们就能拍到一张特别好的合影。」</p></div>`
}
function rules(){return `<div class="guide"><h3>同坐一条船，分数各自赚</h3>
 <p>2–3 人玩 4 趟，4–6 人玩 3 趟。每趟 4 轮。每位船员有相同的 6 张行动牌和 1 面加倍旗。结束时总分最高的人获胜，同分并列。</p>
 <h3>每轮出一张牌</h3>
 <p><b>① 聊海况。</b>轮流当船长，念出本轮限重和奖励。大家可以报出准备带的重量，也可以撒谎或保密。</p>
 <p><b>② 同时暗扣。</b>每人从剩下的行动牌里扣 1 张。纸牌离手锁定，所有人锁定后才一起亮牌。好友房每人使用自己的设备。</p>
 <p><b>③ 一起翻。</b>所有牌的重量加起来，超过限重就翻船，等于或小于限重都靠岸。钱袋、宝箱和金炮都算「搬货」。</p>
 <p><b>④ 算分。</b>先看行动牌本身的分数，加上这一轮的海况奖励，最后才算加倍旗。即使基础分为 0，符合条件也能拿奖励。出过的牌公开，4 轮后全数拿回。</p>
 <div class="note"><b>我稳了！</b>每趟可用 1 次，把当轮个人得分翻倍。纸牌在全员锁定后、翻牌前插旗。好友房先扣牌再插旗，单人局与行动一起锁定。旗不增加重量，不累积到下趟。</div>
 <h3>六张行动牌</h3>${join(C.map((a,i)=>`<div class="row">${art(1,i,'face')}<div class="flex"><b>${a[0]}　·　重 ${a[1]}</b><div class="dim">${a[2]}，${a[3]}。</div></div></div>`))}
 <h3>举个例子</h3><p>4 人局，限重 9，遇到「章鱼打捞」。金炮 4、宝箱 3、相机 3、蹭大户 0，合计 10，翻船！搬货的两人各被章鱼捞回 2 分。拍照者得 5 分，插旗则得 10 分。有人扛金炮，蹭大户也拿 5 分。</p>
 <h3>纸牌和存档</h3><p>用纸牌记分模式时，先看手机海况，用实体牌行动，亮牌后统一录入。浏览器允许本地存储时自动保存最近一局。电脑会在真人选牌前锁定自己的行动。</p></div>`}
function scoreboard(s,full=false){
 return `<div class="scoreboard ${s.n===2||s.n===4?'few':''}" style="--seats:${s.n}">${join(s.p.map((p,i)=>`<div class="score"><div class="bar gap">${person(s,i)}<strong>${p.score}</strong></div>
 <small class="${p.flag?'teal':''}">${p.flag?'⚑ 可加倍':'旗已用'}　${p.used.length?'已出 '+p.used.map(k=>['蹭','鱼','袋','箱','炮','拍'][k]).join(' '):'六张在手'}</small>${full?'<div class="hand">剩 '+hand(s,i).map(k=>C[k][0]).join('、')+'</div>':''}</div>`))}</div>`
}
function intro(s){
 let sea=nowSea(s),id=idAt(s);
 return `<div class="scene">${art(2,eventOf(id))}<div class="body"><div class="bar mb"><h2>${sea[0]}</h2>${ship(s)}</div>
 <h3 class="teal">${sea[1]}</h3><p class="dim">${sea[2]}</p><p class="quote mt">“${lines[eventOf(id)][id%3]}”</p></div></div>`
}
function slim(s){const a=nowSea(s);return `<div class="banner">${ship(s)}<div class="flex"><b>${a[0]}</b>　${a[1]} <small>${a[2]}</small></div></div>`}
function talk(s){
 let pref=s.c.paper?'已翻实体牌，去记分 →':people(s)===1?'选择我的牌 →':'开始暗选 →';
 return intro(s)+`<div class="box"><div class="bar mb">${person(s,s.capt)}<span class="badge">本轮船长</span></div><p>${people(s)===1?'电脑只根据已公开的出牌记录做决定。猜猜它们这轮会带多重？':'船长读出海况。每个人都可以报个重量，真话假话随你。'}</p>
 ${s.t%4===0?'<div class="note mt">新一趟开始！拿回六张行动牌和加倍旗。</div>':''}
 <div class="bar mt">${people(s)>1?B('timer','聊 25 秒','pill'):'<span class="dim">只比限重多 1 也会翻船。</span>'}${net&&!link.host?'<small>等房主开始暗选</small>':B('play',pref,'primary')}</div></div>
 ${scoreboard(s)}<div class="dim center">${s.c.paper?'等所有人扣好牌，再插旗、一起翻开。':'点击上方「看牌」可以查看全员还没出过的牌。'}</div>`
}
function turn(s){
 let i=net?link.position:actor(s),p=s.p[i];
 if(net&&s.picks[i])return locked(s);
 return slim(s)+`<div class="box"><div class="bar mb">${person(s,i)}<b>请选择 1 张牌</b></div><div class="grid g6 actions">${join(seq(6).map(k=>card(k,k===pick,p.used.includes(k))))}</div>
 <div class="backline">${net?'<small>全员锁牌后决定是否插旗。</small>':B('flag',art(3,3)+`<div><strong>${!p.flag?'本趟已用旗':boost?'已插旗 · 本轮 ×2':'我稳了！插旗 ×2'}</strong><small>${!p.flag?'下趟自动拿回':boost?'再点一下取消':'每趟一次，海况奖励也翻倍'}</small></div>`,'flagbtn '+(boost?'on':''),!p.flag)}
 ${B('lock',pick<0?'选牌后锁定':'锁定「'+C[pick][0]+'」'+(boost?' ×2':''),'primary',pick<0)}</div></div><div class="center dim">锁定后不能反悔。${net?'其他船员看不到你的选择。':'电脑已提前选好。'}</div>`
}
function manual(s){
 return slim(s)+`<div class="box"><h3>所有实体牌亮出后，再公开录入</h3><p class="dim">按每人打出的行动牌点选。用了加倍旗就同时勾上 ×2。</p>
 ${s.p.map((p,i)=>`<div class="entry">${person(s,i)}<div class="opts">${join(C.map((a,k)=>B('e:'+i+':'+k,['蹭','鱼','袋','箱','炮','拍'][k]+' '+a[1],temp[i].k===k?'on':'flat',p.used.includes(k))))}</div>
 ${B('ef:'+i,p.flag?(temp[i].f?'已押 ×2':'加倍 ×2'):'已用旗','small '+(temp[i].f?'on':''),!p.flag)}</div>`).join('')}
 <div class="backline"><small>蹭大户、摸条鱼、拎钱袋、抱宝箱、扛金炮、拍翻船。数字为重量。</small>${B('count','结算本轮 →','primary',temp.some(x=>x.k===-1))}</div></div>${scoreboard(s)}`
}
function ready(s){
 return slim(s)+`<div class="box cover"><div class="backs">${s.p.map(()=>'<span>?</span>').join('')}</div><h2>都说自己只带了一点点。</h2>
 <p>${s.n} 张牌全部锁定。<br>看看到底谁最老实。</p>${B('show','一起翻牌！','primary')}</div>`
}
const scoreExplain=(q,s)=>'基础 '+q.base+(q.bonus?' ＋ 海况 '+q.bonus:'')+(q.f?'，再 ×2':'');
function lineScore(s,v){
 return join(v.points.map((q,i)=>`<div class="sum" style="--t:${i*.055}s">${person(s,i)}<div class="amt">${art(1,q.k,'smallface')}<div><b>${C[q.k][0]}</b><small>重 ${weight(q.k)}${q.f?' · 插旗':''}</small></div></div><div class="calc">${scoreExplain(q)}　累计 ${q.score}</div><div class="earn ${q.earn?'teal':'red'}">+${q.earn}</div></div>`))
}
function tease(s,v){
 const find=test=>v.points.findIndex(test);
 let failed=find(q=>q.earn===0&&q.f),photo=find(q=>q.k===5),big=find(q=>q.k===4),hitch=find(q=>q.k===0);
 if(failed!==-1)return nameOf(s,failed)+' 刚喊完「我稳了」，零分真的很稳。';
 if(photo>=0&&v.out)return nameOf(s,photo)+' 的相机进水了，但照片卖了个好价钱。';
 if(v.out&&big>=0)return nameOf(s,big)+' 还在水里解释，金炮其实是空心的。';
 if(v.out)return '没人承认多拿了。那一定是海水太重了。';
 if(v.total===v.cap)return '满载靠岸！谁打一个喷嚏都得游回去。';
 if(hitch>=0&&big>=0)return nameOf(s,hitch)+' 没拿一件货，却抱上了金炮大户。';
 if(photo>=0)return nameOf(s,photo)+' 举了一路相机，只拍到了一片风平浪静。';
 return '居然平安靠岸。下轮要不再带点？'
}
function outcome(s){
 let v=s.history.at(-1),last=s.t+1===s.end,rest=(s.t+1)%4===0;
 return `<div class="outcome pop">${art(3,+v.out)}<div class="body"><span class="badge">${S[v.e][0]}　·　总重 ${v.total} / 限重 ${v.cap}</span>
 <h2 class="${v.out?'red':'teal'}">${v.out?'翻了！超重 '+(v.total-v.cap):v.total===v.cap?'刚刚好，满载靠岸！':'平安靠岸！'}</h2><p>${tease(s,v)}</p></div></div>
 <div class="box"><div class="bar"><b>${v.points.map(q=>weight(q.k)).join(' + ')} = ${v.total}</b><small>${S[v.e][1]}</small></div>
 ${lineScore(s,v)}
 <div class="bar mt">${s.c.paper?but('revise','更正录入'):'<small>'+(rest?'本趟结束，看看谁最会赚！':'出过的牌留在桌面。')+'</small>'}
 ${net&&!link.host?'<small>等待房主推进</small>':B('next',last?'看冠军 →':rest?'收回手牌，下一趟 →':'下一轮 →','primary')}</div></div>${scoreboard(s)}`
}
function ranking(s){return seq(s.n).sort((x,y)=>s.p[y].score-s.p[x].score)}
function finalPage(s){
 const sorted=ranking(s),top=s.p[sorted[0]].score,winners=sorted.filter(i=>s.p[i].score===top),flips=s.history.filter(r=>r.out).length;
 let moments=s.history.flatMap((v,r)=>v.points.map((q,i)=>({...q,i,r}))).sort((a,b)=>b.earn-a.earn),best=moments[0];
 return `<div class="outcome pop">${art(3,2)}<div class="body"><span class="call">${winners.length>1?'并列船王':'本局船王'} · ${top} 分</span><h2>${winners.map(i=>nameOf(s,i)).join('、')}</h2><p>共 ${s.end} 轮，平安靠岸 ${s.end-flips} 次，翻船 ${flips} 次。</p></div></div>
 <div class="box"><h3>码头分账</h3>${sorted.map(i=>{
   let qs=s.history.map(v=>v.points[i]),flag=qs.filter(q=>q.f).length,counts=seq(6).map(k=>qs.filter(q=>q.k===k).length);
   return `<div class="rank"><b>${1+s.p.filter(p=>p.score>s.p[i].score).length}</b>${person(s,i)}<div class="flex"><b class="teal">${D.nick[counts.indexOf(Math.max(...counts))]}</b><div class="dim">插旗 ${flag} 次 · 空手 ${qs.filter(q=>q.earn===0).length} 次</div></div><strong>${s.p[i].score} 分</strong></div>`
 }).join('')}<div class="note mt"><b>本局最大一单</b>　第 ${best.r+1} 轮，${nameOf(s,best.i)} 用「${C[best.k][0]}」${best.f?'并押了加倍旗，':'，'}一把拿下 ${best.earn} 分。</div>
 <div class="bar mt">${but('history','回顾整局')+(net?'':but('home','换一桌人')+B('again','再来一局！','primary'))}</div></div>`
}
function log(s){
 return s.history.length?s.history.map((v,i)=>`<details class="log"><summary>第 ${i+1} 轮 · ${S[v.e][0]}　${v.total}/${v.cap}　${v.out?'翻船':'靠岸'}</summary>${lineScore(s,v)}</details>`).reverse().join(''):'第一轮还没揭晓。'
}
function page(s){
 const heading=s.stage==='done'?'':`<div class="bar topline"><b>第 ${1+Math.floor(s.t/4)} 趟 / ${s.end/4}　·　本趟 ${s.t%4+1} / 4 轮</b><div class="meter">${seq(s.end).map(i=>'<i class="'+(i===s.t?'current':i<s.t?'ok':'')+'"></i>').join('')}</div></div>`;
 return heading+({talk,pick:turn,flags:locked,ready,result:outcome,done:finalPage,manual}[s.stage])(s)+(stored?'':'<div class="note">当前浏览器不允许保存进度，请保持本页打开。</div>')
}
function draw(reset=true){
 clearInterval(tick);tick=null;
 app.innerHTML=nav()+'<div class="'+(reset?'entrance':'')+'">'+(view==='home'?home():view==='setup'?setup():page(game))+'</div>';
 if(reset&&!net)window.scrollTo(0,0)
}
function refresh(){
 covered=true;pick=-1;boost=false;
 if(game.stage==='manual')temp=game.p.map(()=>({k:-1,f:false}));
 save();draw()
}
function start(players,paper){
 shut();game=make({players,paper,seed:Math.floor(Math.random()*4294967296)});view='play';refresh()
}
function countdown(){
 clearInterval(tick);let el=$('[data-b="timer"]');if(!el)return;
 let until=Date.now()+25000;
 const go=()=>{let time=Math.max(0,Math.ceil((until-Date.now())/1000));el.textContent=time?'还剩 '+time+' 秒':'开船啦！再计时';if(!time){clearInterval(tick);sound(2)}};go();tick=setInterval(go,200)
}
function dispatch(id){
 const [a,val,key]=id.split(':'),x=Number(val),y=Number(key),s=game;
 if(net){
  if(a==='lock')return link.dispatch('lock',{index:pick});
  if(['play','flagYes','flagNo','next'].includes(a))return link.dispatch(a);
  if(!['help','close','sound','history','info','timer','card'].includes(a))return;
 }
 if(a!=='sound'&&a!=='show')sound();
 switch(a){
 case 'sound':vol=!vol;sound(1);draw(false);break;
 case 'help':popup('一分钟学会「这船要翻！」',rules());break;
 case 'close':shut();break;
 case 'home':shut();view='home';pick=-1;covered=true;draw();break;
 case 'resume':if(s){view='play';refresh()}break;
 case 'setup':configure(x===2?2:1);view='setup';draw();break;
 case 'num':cfg.n=x;if(cfg.players.slice(0,x).every(p=>p.bot))cfg.players[0].bot=false;draw(false);break;
 case 'begin':if(s&&s.stage!=='done'){popup('替换上一局？','<p>新开一局会覆盖当前进度。</p><div class="bar mt">'+but('close','取消')+B('start','确认开局','primary')+'</div>');break}
 case 'start':start(cfg.players.slice(0,cfg.n).map((p,i)=>({name:p.name.trim().slice(0,6)||seats[i],bot:p.bot})),cfg.paper);break;
 case 'history':popup('航海记录',log(s));break;
 case 'info':popup('公开信息 · 剩余行动牌',scoreboard(s,true)+'<div class="dim">这里展示的是本轮开始时的手牌。已暗扣的选择会在全员锁定后统一公开。</div>');break;
 case 'timer':countdown();break;
 case 'play':if(s.stage!=='talk')break;if(s.c.paper)s.stage='manual';else begin(s);refresh();break;
 case 'card':
    if(view==='home'){const c=C[x];popup(c[0]+' · 重 '+weight(x),'<div class="row">'+art(1,x,'face')+'<div class="flex">'+c[2]+'，'+c[3]+'。</div></div>');break}
    if(s.stage==='pick'&&hand(s,net?link.position:actor(s)).includes(x)){pick=x;draw(false)}break;
 case 'flag':if(s.stage==='pick'&&s.p[actor(s)].flag){boost=!boost;draw(false)}break;
 case 'lock':
   if(s.stage==='pick'&&(!covered||people(s)===1)&&lock(s,actor(s),pick,boost)){
    if(people(s)===1&&s.stage==='ready'){scoreRound(s);sound(s.history.at(-1).out?1:2)}
    refresh()
   }break;
 case 'show':if(scoreRound(s)){sound(s.history.at(-1).out?1:2);refresh()}break;
 case 'next':if(step(s))refresh();break;
 case 'again':if(s.stage==='done')start(s.c.players,s.c.paper);break;
 case 'e':if(s.stage==='manual'&&hand(s,x).includes(y)){temp[x].k=y;draw(false)}break;
 case 'ef':if(s.stage==='manual'&&s.p[x].flag){temp[x].f=!temp[x].f;draw(false)}break;
 case 'count':if(s.stage==='manual'&&temp.every((m,i)=>hand(s,i).includes(m.k)&&(!m.f||s.p[i].flag))){
    s.picks=temp.map(p=>({...p}));s.stage='ready';scoreRound(s);sound(s.history.at(-1).out?1:2);refresh()
   }break;
 case 'revise':if(s.stage==='result'&&s.c.paper){
   const z=s.history.pop();s.p.forEach((p,i)=>{p.score-=z.points[i].earn;p.used.pop();if(z.points[i].f)p.flag=true});
   s.stage='manual';temp=z.points.map(q=>({k:q.k,f:q.f}));s.picks=s.p.map(()=>null);save();draw()
  }break
 }
}
listen('click',ev=>{let b=ev.target.closest('button[data-b]');if(b&&b.isConnected&&!b.disabled)dispatch(b.dataset.b)});
listen('input',ev=>{let e=ev.target;if(e.dataset.seat!==undefined&&cfg)cfg.players[Number(e.dataset.seat)].name=e.value});

function locked(s){
 const i=link.position,k=s.picks[i].k,flags=s.stage==='flags';
 return slim(s)+'<div class="box"><div class="bar mb">'+person(s,i)+'<b>已扣「'+C[k][0]+'」 · 重 '+weight(k)+'</b></div><p>'+C[k][2]+'，'+C[k][3]+'。</p>'+
 (flags&&!link.locked?'<div class="note mt">所有人都锁好了。要押上本趟唯一的加倍旗吗？海况奖励也翻倍。</div><div class="btnrow mt">'+B('flagNo','这次不插')+B('flagYes','我稳了！插旗 ×2','primary')+'</div>':
 '<div class="note mt">'+(flags?(s.picks[i].f?'已插旗 ×2':'本轮未插旗')+'，等其他人决定后一起亮牌。':'正在等其他船员扣牌。全员锁定后才可插旗。')+'</div>')+'</div>'+scoreboard(s);
}
function update(next){
 link=next;if(tag(next)===stamp)return;
 stamp=tag(next);game=next.s;view='play';pick=-1;boost=false;
 if(game.stage==='result')sound(game.history.at(-1).out?1:2);
 draw(false)
}
if(net)update(link);else if(opts.resume&&game){view='play';refresh()}else draw();
return {update,destroy(){abort.abort();shut();clearInterval(tick);clearTimeout(flashTimer);acx?.close?.()}}
}
return {mount,engine:{D,make,begin,hand,lock,actor,judge,step,scoreRound,think,idAt}};
})();
