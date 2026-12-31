globalThis.NightCrown=(()=>{

'use strict';
const D={
 "heroes": [
  [
   "国王",
   "奥伦",
   "王令",
   "斩击额外获得 1 星。",
   "万军齐发",
   9,
   1,
   1,
   0,
   "城门一开，我走在最前面。"
  ],
  [
   "王子",
   "莱特",
   "破风",
   "斩击时，攻击 +2。",
   "苍穹十字斩",
   11,
   0,
   0,
   0,
   "今天就让剑替我说话。"
  ],
  [
   "公主",
   "露米",
   "祈愿",
   "聚星时，队伍回复 2 生命。",
   "群星的晚祷",
   6,
   0,
   0,
   4,
   "天上少的星，我来点亮。"
  ],
  [
   "骑士",
   "格兰",
   "盾击",
   "格挡时，攻击 +2。",
   "狮心铁壁",
   5,
   4,
   0,
   0,
   "先问问我的盾。"
  ],
  [
   "游侠",
   "芙蕾",
   "追箭",
   "上回合用过斩击，本回合攻击 +2。",
   "千羽穿林",
   9,
   2,
   0,
   0,
   "风停的时候，箭已经到了。"
  ],
  [
   "法师",
   "米洛",
   "秘能",
   "聚星额外获得 1 星。",
   "彗星坠落",
   10,
   0,
   0,
   0,
   "那不是流星，是我。"
  ]
 ],
 "acts": [
  [
   "斩击",
   "斩",
   "迅速打出高伤害。",
   4,
   0,
   0
  ],
  [
   "格挡",
   "盾",
   "为整支队伍吸收伤害。",
   1,
   4,
   1
  ],
  [
   "聚星",
   "聚",
   "蓄积星能，准备奥义。",
   2,
   0,
   2
  ],
  [
   "奥义",
   "奥",
   "发动英雄牌上的专属绝招。",
   0,
   0,
   -3
  ]
 ],
 "gear": [
  [
   "火舌剑",
   0,
   "斩击时，攻击 +2。",
   "一挥剑，连鞘都在冒烟。"
  ],
  [
   "寒潮枪",
   1,
   "格挡时，攻击 +2。",
   "第一片雪花落在枪尖。"
  ],
  [
   "雷鸣锤",
   2,
   "行动前有 3 星或更多，攻击 +2。",
   "举高一点，等雷来。"
  ],
  [
   "风语弓",
   2,
   "聚星时，攻击 +2。",
   "风会替你拉弓。"
  ],
  [
   "星愿杖",
   1,
   "奥义 +2 攻，队伍回 2 生命。",
   "星愿也有重量。"
  ],
  [
   "狮纹盾",
   0,
   "斩击时，护盾 +3。",
   "狮王从未后退。"
  ],
  [
   "夜镰",
   2,
   "队伍生命不高于半血时，攻击 +3。",
   "半夜才开刃。"
  ],
  [
   "曙光大剑",
   0,
   "格挡后的下一招攻击 +3。",
   "日出，是反击的信号。"
  ],
  [
   "潮汐书",
   1,
   "格挡额外获得 1 星。",
   "翻页时能听见海。"
  ],
  [
   "红玉指环",
   0,
   "斩击时，队伍回复 2 生命。",
   "红宝石有第二次心跳。"
  ],
  [
   "飞羽靴",
   1,
   "聚星后的下一招攻击 +2。",
   "再迈一步，就能踩到云。"
  ],
  [
   "逆时沙漏",
   2,
   "奥义结算时，返还 1 星。",
   "只借给你一秒钟。"
  ],
  [
   "青叶坠",
   1,
   "聚星时，护盾 +2。",
   "最后一片叶子还没落。"
  ],
  [
   "心之瓶",
   0,
   "格挡时，队伍回复 2 生命。",
   "每一次举盾，都添一滴。"
  ],
  [
   "天马盔",
   1,
   "格挡时，护盾 +2。",
   "额前有一片天空。"
  ],
  [
   "魔角面具",
   2,
   "行动前有 0 或 1 星，攻击 +2。",
   "它只在黑暗里微笑。"
  ],
  [
   "小王冠",
   0,
   "奥义时，攻击 +3。",
   "加冕只用一瞬间。"
  ],
  [
   "月相石",
   2,
   "聚星额外获得 1 星。",
   "装在口袋里的月亮。"
  ]
 ],
 "paths": [
  [
   "剑圣",
   "所有指令攻击 +1。"
  ],
  [
   "守护者",
   "所有指令护盾 +2。"
  ],
  [
   "星术师",
   "转职时立刻获得 2 星。奥义攻击 +3。"
  ]
 ],
 "sigils": [
  "日",
  "月",
  "影"
 ],
 "zones": [
  "风铃草原",
  "无灯古堡",
  "天穹遗迹",
  "星冠王座"
 ],
 "diff": [
  [
   "旅人",
   32
  ],
  [
   "勇者",
   23
  ],
  [
   "噩梦",
   17
  ]
 ],
 "mon": [
  [
   "许愿水团",
   12,
   [
    2,
    3,
    3,
    5,
    7
   ],
   "聚盾斩奥聚",
   0,
   "肚子里藏着谁许下的愿望？"
  ],
  [
   "橡果菇",
   13,
   [
    4,
    1,
    5,
    4,
    7
   ],
   "盾聚斩盾奥",
   1,
   "头顶一敲，橡果落满一地。"
  ],
  [
   "爆竹地精",
   11,
   [
    1,
    6,
    2,
    7,
    8
   ],
   "斩盾聚奥斩",
   0,
   "嘶嘶声响了，快躲开！"
  ],
  [
   "逐月狼",
   12,
   [
    4,
    3,
    4,
    6,
    6
   ],
   "斩聚盾斩聚",
   1,
   "它踩着你的影子追了上来。"
  ],
  [
   "老树侯爵",
   14,
   [
    2,
    2,
    3,
    4,
    6
   ],
   "盾斩奥聚盾",
   0,
   "请用年轮称呼我的爵位。"
  ],
  [
   "贪嘴宝箱",
   18,
   [
    5,
    3,
    4,
    7,
    8
   ],
   "盾聚奥斩盾",
   1,
   "别把眼前的金币当成战利品。"
  ],
  [
   "墓园弓手",
   19,
   [
    2,
    5,
    4,
    6,
    9
   ],
   "聚盾斩聚奥",
   0,
   "他在等第一百支箭落地。"
  ],
  [
   "独眼蝠",
   17,
   [
    6,
    2,
    6,
    4,
    8
   ],
   "斩聚盾奥斩",
   1,
   "那颗霓虹月亮眨了眨眼。"
  ],
  [
   "空铠守卫",
   21,
   [
    3,
    3,
    4,
    5,
    9
   ],
   "聚奥盾斩聚",
   0,
   "盔甲里还回荡着百年前的脚步。"
  ],
  [
   "烛光新娘",
   18,
   [
    3,
    6,
    5,
    7,
    9
   ],
   "盾盾奥斩聚",
   1,
   "别吹灭走廊尽头的最后一盏灯。"
  ],
  [
   "晶岩巨像",
   27,
   [
    3,
    4,
    6,
    7,
    10
   ],
   "斩聚盾奥斩",
   0,
   "山心的回声变成了拳头。"
  ],
  [
   "云海白蛇",
   25,
   [
    5,
    5,
    4,
    8,
    11
   ],
   "聚盾斩奥聚",
   1,
   "传说它一翻身，群岛就会下雨。"
  ],
  [
   "熔炉牛魔",
   24,
   [
    7,
    2,
    8,
    6,
    10
   ],
   "盾斩聚盾奥",
   0,
   "他的战锤比城门还重。"
  ],
  [
   "焰尾不死鸟",
   26,
   [
    3,
    7,
    4,
    7,
    11
   ],
   "聚奥盾聚斩",
   1,
   "倒数第三根尾羽正在燃烧。"
  ],
  [
   "时钟枭",
   25,
   [
    4,
    6,
    6,
    7,
    10
   ],
   "斩盾斩聚奥",
   0,
   "午夜的钟声足足响了十三下。"
  ],
  [
   "赤焰龙王",
   38,
   [
    5,
    8,
    4,
    8,
    7,
    12
   ],
   "盾斩聚盾奥斩",
   2,
   "龙焰 · 偶数回合若没击中破绽，每人再受 2 攻。"
  ],
  [
   "冬夜女皇",
   36,
   [
    5,
    6,
    7,
    5,
    9,
    11
   ],
   "聚盾奥斩聚盾",
   2,
   "冰封 · 第 2、4、6 回合，每人少获得 1 星，最低 0。"
  ],
  [
   "蚀日魔君",
   40,
   [
    5,
    5,
    6,
    7,
    9,
    11
   ],
   "斩盾聚奥盾斩",
   2,
   "黑日 · 每回合若无人击中破绽，队伍总攻击减少人数的 2 倍。"
  ]
 ]
};
const {heroes:H,acts:A,gear:G,paths:J,zones:Z,diff:F,mon:M,sigils:SIG}=D;
const seq=n=>Array.from({length:n},(_,i)=>i),sum=a=>a.reduce((n,v)=>n+v,0),clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
const sh=(s,a)=>{a=[...a];for(let i=a.length-1;i>0;i--){s.r=(Math.imul(s.r,1664525)+1013904223)>>>0;let j=Math.floor(s.r/4294967296*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const names=['赤队','蓝队'],who=(s,i)=>H[s.p[i].h][0],team=(s,i)=>s.v?i%2:0;
function create(c){
 const n=c.list.length,v=c.v,r=c.seed>>>0,k=v?n/2:n,max=k*(v?34:F[c.d][1]);
 let s={v,r,k,n,max,c,lv:1,hp:v?[max,max]:[max],turn:1,stage:0,boss:0,enemy:null,offer:[],hist:[],phase:'',over:null,p:c.list.map((h,i)=>({h,ai:c.ai[i],e:1,prev:-1,w:-1,a:-1,j:-1})),picks:[]};
 if(v)startTurn(s);else {s.boss=c.boss<0?sh(s,[15,16,17])[0]:c.boss;road(s)}return s
}
function road(s){
 s.phase='road';s.offer=s.stage===3?[s.boss]:sh(s,seq(5).map(i=>s.stage*5+i)).slice(0,2)
}
function route(s,m){
 if(s.phase!=='road'||!s.offer.includes(m))return false;
 s.enemy=m;s.mhp=M[m][1]*s.n;s.turn=1;s.p.forEach(p=>p.prev=-1);startTurn(s);return true
}
function startTurn(s){
 s.picks=s.p.map(()=>-1);s.phase='pick'
}
function can(s,i,x){let p=s.p[i];return Number.isInteger(x)&&x>=0&&x<4&&p.prev!==x&&(x!==3||p.e>=3)}
const match=p=>p.a>=0&&p.w>=0&&G[p.w][1]===G[p.a][1], ice=s=>s.enemy===16&&s.turn%2===0;
function vals(s,i,x){
 const p=s.p[i],h=p.h,u=H[h],pre=p.prev,star=p.e,gear=id=>p.w===id||p.a===id;
 let [atk,def,gain,heal]=x===3?u.slice(5,9):[...A[x].slice(3),0];
 if(x===0){if(h===0)gain++;if(h===1)atk+=2;if(gear(0))atk+=2;if(gear(5))def+=3;if(gear(9))heal+=2}
 if(x===1){if(h===3)atk+=2;if(gear(1))atk+=2;if(gear(8))gain++;if(gear(13))heal+=2;if(gear(14))def+=2}
 if(x===2){if(h===2)heal+=2;if(h===5)gain++;if(gear(3))atk+=2;if(gear(12))def+=2;if(gear(17))gain++}
 if(x===3){if(gear(4)){atk+=2;heal+=2}if(gear(11))gain++;if(gear(16))atk+=3;if(match(p))atk+=2;if(p.j===2)atk+=3}
 if(pre===0&&h===4)atk+=2;
 if(star>=3&&gear(2))atk+=2;
 if(star<=1&&gear(15))atk+=2;
 if(s.hp[team(s,i)]*2<=s.max&&gear(6))atk+=3;
 if(pre===1&&gear(7))atk+=3;
 if(pre===2&&gear(10))atk+=2;
 if(p.j===0)atk++;
 if(p.j===1)def+=2;
 if(ice(s))gain=Math.max(0,gain-1);
 const next=clamp(star+gain-(x===3?3:0),0,4);
 return {x,atk,def,heal,gain,next}
}
const weak=s=>'斩盾聚奥'.indexOf(M[s.enemy][3][s.turn-1]);
const wins=(a,b)=>a<3&&b<3&&(a-b+3)%3===1;
function preview(s,picks){
 const v=s.v,n=s.n,lines=picks.map((x,i)=>vals(s,i,x)),tot=s.hp.map(hp=>({atk:0,def:0,heal:0,hp,inc:0,bonus:0}));
 lines.forEach((l,i)=>{
   let t=tot[team(s,i)];
   if(v&&wins(l.x,lines[i^1].x)){l.win=true;t.bonus+=3}
   t.atk+=l.atk;t.def+=l.def;t.heal+=l.heal
 });
 let hit=false,foe=0,raw=0;
 if(v)tot.forEach((t,j)=>t.inc=tot[1-j].atk+tot[1-j].bonus);
 else{
   let t=tot[0];hit=picks.includes(weak(s));
   t.bonus=hit?Math.max(n,2):s.enemy===17?-2*n:0;
   foe=Math.max(0,s.mhp-Math.max(0,t.atk+t.bonus));
   raw=(M[s.enemy][2][s.turn-1]+(s.enemy===15&&s.turn%2===0&&!hit?2:0))*n;
   t.inc=foe?raw:0
 }
 tot.forEach(t=>{t.got=Math.min(t.heal,s.max-t.hp);t.loss=Math.max(0,t.inc-t.def);t.left=Math.max(0,t.hp+t.got-t.loss)});
 return {lines,tot,hit,foe,raw,picks:[...picks],m:s.enemy,turn:s.turn,lv:s.lv,before:s.mhp}
}
function settle(s){
 if(s.phase!=='pick'||!s.picks.every((x,i)=>can(s,i,x)))return false;
 let z=preview(s,s.picks);s.hist.push(z);
 s.p.forEach((p,i)=>{p.prev=s.picks[i];p.e=z.lines[i].next});
 s.hp=z.tot.map(t=>t.left);s.foeLast=s.mhp;
 if(!s.v)s.mhp=z.foe;
 s.phase='result';
 if(s.v){
   if(!s.hp[0]||!s.hp[1]||s.turn===8){const diff=z.tot.map(t=>t.hp+t.got-t.loss);s.over=diff[0]===diff[1]?'平局':names[+(diff[1]>diff[0])]+'夺冠'}
 }else if(!s.mhp){
   if(s.stage===3)s.over='夺回星冠';
   else{
     let rest=M[s.enemy][4]===0?4:2;z.rest=Math.min(s.max-s.hp[0],rest*s.n);s.hp[0]+=z.rest;
     z.charge=rest===2;if(z.charge)s.p.forEach(p=>p.e=Math.min(4,p.e+1))
   }
 }else if(!s.hp[0])s.over='队伍倒下';
 else if(s.turn===M[s.enemy][2].length)s.over='星门关闭';
 return true
}
function advance(s){
 if(s.phase!=='result')return;
 if(s.over){s.phase='end';return}
 const up=s.v?[2,4,6].includes(s.turn):s.mhp===0;
 if(s.v||!up)s.turn++;else s.stage++;
 if(!up){startTurn(s);return}
 s.lv++;s.phase='draft';s.order=seq(s.n);if(s.lv===3)s.order.reverse();
 s.offer=s.lv===4?[0,1,2]:sh(s,seq(9).map(i=>(s.lv-2)*9+i)).slice(0,s.n+2)
}
function draft(s,it){
 if(s.phase!=='draft'||!s.offer.includes(it))return false;
 const i=s.order.shift(),p=s.p[i];
 if(s.lv===4){p.j=it;if(it===2)p.e=Math.min(4,p.e+2)}
 else {p[s.lv===2?'w':'a']=it;s.offer=s.offer.filter(t=>t!==it)}
 if(!s.order.length){if(s.v)startTurn(s);else road(s)}
 return true
}
const options=(s,i)=>seq(4).filter(x=>can(s,i,x));
function autoPlay(s,i){
 // Each bot considers only public information. Blind to all human selections.
 const p=s.p[i],foe=s.v?i^1:-1,poss=s.v?options(s,foe):[];
 let scored=options(s,i).map(x=>{
   const v=vals(s,i,x);
   let score=v.atk+Math.min(v.def,s.v?5:M[s.enemy][2][s.turn-1])*0.85+Math.min(v.heal,s.max-s.hp[team(s,i)])+Math.min(v.gain,4-p.e)*(s.v&&s.turn===8?0:1.15);
   if(s.v){score+=sum(poss.map(y=>wins(x,y)?3:wins(y,x)?-3:0))/poss.length}
   else {if(x===weak(s))score+=s.enemy===17?4:1.6;
     if(s.mhp<=v.atk+(x===weak(s)?s.n:0))score+=9;
     if(s.turn===M[s.enemy][2].length)score=v.atk+(x===weak(s)?2:0)
   }
   return {x,z:score+Math.random()*(s.v?4.5:1.4)}
 });return scored.sort((a,b)=>b.z-a.z)[0].x
}
function itemAI(s,i){
 let p=s.p[i];
 if(s.lv===4)return (p.e<=1||match(p))?2:0;
 let score=it=>Math.random()*.9+(s.lv===3&&G[it][1]===G[p.w][1]?2:0)+([[8,2,9],[0,5,9],[3,12,17],[1,7,13,14],[5,0,15],[4,2,10,16]][p.h].includes(it)?1.2:0);
 return s.offer.map(t=>[t,score(t)]).sort((a,b)=>b[1]-a[1])[0][0]
}


const css="\n:host{display:block;isolation:isolate;--night:#161735;--p:#262953;--p2:#343a6d;--gold:#ffcf49;--pink:#ff7d93;--ash:#c1c9f6;--aqua:#75f9d2;--rim:#696daa;--blue:#81cbff;--paper:#fff7de;color-scheme:dark;--a0:url(\"./tables/crown0.webp\");--a1:url(\"./tables/crown1.webp\");--a2:url(\"./tables/crown2.webp\");--a3:url(\"./tables/crown3.webp\");--a4:url(\"./tables/crown4.webp\");--a5:url(\"./crown.webp\");}\n*{box-sizing:border-box}.surface{margin:0;background:#10102d;color:white;font:15px/1.55 \"Microsoft YaHei\",system-ui,sans-serif;background-image:radial-gradient(#303665 1.1px,transparent 1.1px),linear-gradient(#151432,#10102b);background-size:18px 18px,100% 100%;min-height:100vh}h1,h2,h3,p{margin:0 0 10px}h2{font-size:clamp(21px,3.5vw,28px);letter-spacing:1px;line-height:1.35}h3{font-size:18px}b,strong{font-weight:850}small,.mut{font-size:13px;color:var(--ash)}em{font-style:normal;color:var(--gold)}.aqua{color:var(--aqua)}.red{color:var(--pink)}.blue{color:var(--blue)}.yellow{color:var(--gold)}\nbutton,select{font:inherit;color:white;cursor:pointer;border:2px solid #0c0d26;background:#3c437a;box-shadow:inset 0 0 0 2px #646ba6,0 3px #080b23;padding:9px 14px;font-weight:800;transition:transform .12s;min-height:39px;line-height:1.4;border-radius:4px;-webkit-tap-highlight-color:transparent}button:hover:not(:disabled){filter:brightness(1.15);transform:translateY(-2px)}button:active:not(:disabled){transform:translateY(2px)}button:focus-visible,select:focus-visible{outline:3px solid var(--gold)}button:disabled{cursor:default;opacity:.49;filter:grayscale(.5)}button.pri,.selected{background:#ffcd48;color:#362044;box-shadow:inset 0 0 0 2px #ffef99, inset 0 -5px #e99c2f,0 3px #0d0b24}.pri{font-size:17px;padding:12px 23px}button.sm{font-size:13px;padding:6px 11px;min-height:34px}button.ghost{background:#252646}.row,.bar,.pile{display:flex;gap:10px;align-items:center;flex-wrap:wrap}.bar{justify-content:space-between}.pile{flex-direction:column;align-items:stretch}.flex{flex:1;min-width:0}.ctr{text-align:center}.spread{justify-content:center}.big{font-size:20px}.w{width:100%}.wrap{max-width:1060px;margin:auto;padding:10px 18px 42px}nav{margin:4px 0 17px}.brand{font-size:19px;letter-spacing:2px;display:flex;align-items:center;gap:8px;font-weight:1000;color:var(--gold);text-shadow:0 3px #833a40}.crest{display:inline-block;background:var(--gold);width:26px;height:20px;clip-path:polygon(0 15%,25% 44%,50% 0,75% 44%,100% 15%,92% 80%,8% 80%,8% 90%,92% 90%,92% 100%,8% 100%)}.mono,.over{font-family:ui-monospace,\"Courier New\",monospace;font-weight:900}.over{font-size:12px;letter-spacing:2px;color:var(--gold)}.tag{display:inline-block;font-size:12px;font-weight:bold;line-height:1.6;background:#101331;padding:2px 8px;border:1px solid #494f81;border-radius:3px}.panel{background:var(--p);border:2px solid #7177ae;box-shadow:inset 0 0 0 3px #161932,0 4px #080921;padding:16px;margin-bottom:16px;border-radius:4px}.panel h3:last-child,.panel p:last-child{margin-bottom:0}.note{padding:12px 14px;background:#171936;border-left:4px solid var(--gold);margin:10px 0}.row+.row{margin-top:9px}.grid{display:grid;gap:14px}.two{grid-template-columns:1fr 1fr}.three{grid-template-columns:repeat(3,minmax(0,1fr))}.four{grid-template-columns:repeat(4,minmax(0,1fr))}.six{grid-template-columns:repeat(6,minmax(0,1fr))}\n.art{display:block;aspect-ratio:1;overflow:hidden;position:relative;background:#11142a;image-rendering:pixelated}.art>i{display:block;position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:102%;background-repeat:no-repeat}.art.face{width:54px;flex:none;border:2px solid #11112a;box-shadow:0 0 0 1px #7a79a6}.art.ico{width:36px;flex:none;border:2px solid var(--night)}.art.portrait{width:105px;flex:none;border:3px solid var(--gold);box-shadow:0 0 0 3px #0b0f2c}.copy{font-size:14px;color:#dfe3ff}.titlebox{background:#17173a;border-radius:10px;padding:9px;border:3px solid #080b23;box-shadow:0 0 0 3px #b46b36,0 0 0 7px var(--gold),0 12px #713952;overflow:hidden;margin:14px 7px 30px}.sky{min-height:465px;display:flex;flex-direction:column;justify-content:center;align-items:flex-start;gap:8px;padding:40px 5%;background-image:linear-gradient(90deg,#101337ed,#151847b0 32%,transparent 68%),var(--a5);background-size:cover;background-position:58% 50%;image-rendering:pixelated;border:2px solid #080b24}.title{font-size:clamp(46px,7vw,78px);font-weight:1000;letter-spacing:2px;color:var(--paper);text-shadow:3px 0 #241439,-3px 0 #241439,0 -3px #241439,0 5px #b95633,0 9px #201340;line-height:1.15;margin:0 0 8px}.sky .over{letter-spacing:6px;text-shadow:2px 2px #161535;font-size:15px}.sky p{font-weight:bold;text-shadow:0 2px #161434}.menu{display:grid;gap:10px;width:min(310px,98%)}.menu button{text-align:left;font-size:17px;display:flex;justify-content:space-between;align-items:center;padding:12px 16px}.menu button span{font-size:13px;font-weight:700}.crew{background:#202248;border:2px solid #555d98;padding:7px;min-width:0;text-align:center}.crew .art{margin-bottom:6px}.crew.active{border-color:var(--gold);background:#483658}.crew:hover{border-color:var(--gold)}.crew small{display:block;font-size:12px}.crew b{font-size:16px}.slot{display:flex;align-items:center;gap:10px;text-align:left;padding:8px 10px;background:#191b3a;border:2px solid #4d5589}.slot.current{border-color:var(--gold);box-shadow:0 0 0 2px #a16136}.slot .flex{line-height:1.6}.stars{color:var(--gold);font:900 15px monospace;letter-spacing:1px}.guide h3{color:var(--gold);margin:14px 0 6px}.guide p,.guide li{font-size:14px;color:#e1e5ff}.guide ul{padding-left:23px}.guide b{color:white}hr{border:none;border-top:2px dashed #474c82;margin:14px 0}\n.route{display:flex;gap:6px;margin:0 0 14px}.route span{flex:1;background:#252653;padding:7px 2px;font-size:13px;text-align:center;color:var(--ash);font-weight:800}.route .now{background:var(--gold);color:var(--night)}.route .past{color:var(--aqua);background:#153345}.mob{display:grid;grid-template-columns:minmax(114px,26%) 1fr;align-items:center;gap:18px}.mob>.art{border:3px solid #0f1026;box-shadow:0 0 0 2px var(--pink)}.intents{display:flex;gap:6px;margin:10px 0;flex-wrap:wrap}.intent{background:#151738;border:2px solid #484d7e;padding:5px;min-width:39px;flex:1;text-align:center;line-height:1.3}.intent b{display:block;font-size:20px;color:#ffc3b8}.intent.hot{border-color:var(--gold);background:#543152}.intent.done{opacity:.4}.intent small{font-size:12px;font-weight:900}.q0{color:#ff9479}.q1{color:#8fd4ff}.q2{color:#72ebbf}.q3{color:#efadff}.hp{height:14px;background:#0e0f27;border:2px solid #0d102a;position:relative;overflow:hidden;margin:3px 0 5px}.hp i{display:block;height:100%;background:#53e69c;box-shadow:inset 0 3px #ffffff5c,inset 0 -3px #0a274943}.hp.enemy i{background:#ff6677}.hp.b i{background:#56b3ff}.hp:after{content:\"\";position:absolute;inset:0;background:repeating-linear-gradient(90deg,transparent,transparent calc(10% - 2px),#17193966 calc(10% - 2px),#17193966 10%)}\n.command{padding:10px 8px 12px;min-width:0;display:flex;flex-direction:column;align-items:center;gap:3px;background:#282c5c;line-height:1.45;box-shadow:0 3px #121129,inset 0 0 0 2px currentColor}.command .art{width:65px}.command b{font-size:19px}.command .detail{font-size:14px;color:white}.command.chosen{outline:3px solid #ffdf59;background:#49417c}.command small{font-size:12px}.bold{font-weight:850}.pairline{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:9px}.mini{padding:10px;border:1px solid #444c81;background:#181b3d}.shop{padding:0 0 12px;display:flex;flex-direction:column;align-items:stretch;gap:5px;text-align:left;background:var(--p);border:3px solid #ffc952;box-shadow:0 4px #0a0a21}.shop .art{width:100%;margin-bottom:3px}.shop>span,.shop>small,.shop>b,.shop>div:not(.art){padding:0 10px}.shop small{font-size:13px;font-weight:500;color:#e0e4ff}.shop strong{margin:0 10px 5px;align-self:flex-start}.shop b{font-size:17px}.shop .tag{padding:2px 6px}.reveal{animation:enter .28s ease-out}.cover{min-height:50vh;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px}.cover>.art{width:135px}.cover p{max-width:440px}.left{text-align:left}.versus{font-weight:1000;font-style:italic;color:var(--gold);letter-spacing:1px}.goldbox{border-color:#fec553}.logline{border-bottom:1px dashed #53588e;padding:7px 0}.flag{background:linear-gradient(90deg,#22224aee,#22224a99),var(--a5) center 44%/cover;padding:22px;border:2px solid #7d7eae;margin:0 0 16px}.result{padding:13px 15px;border:2px solid var(--aqua);background:#143343;margin:12px 0}.result.bad{border-color:var(--pink);background:#46203a}.tr{text-align:right}dialog{width:min(660px,94vw);max-height:88vh;overflow:auto;color:white;background:#262951;border:3px solid #ffdb74;padding:0;box-shadow:0 0 0 5px #100e2b}dialog::backdrop{background:#060822cd}dialog header{background:#1b1e43;position:sticky;top:0;z-index:3;padding:12px 18px;border-bottom:2px solid #474c84}dialog header h3{margin:0}.inside{padding:16px}#msg{position:fixed;bottom:25px;left:50%;transform:translateX(-50%);z-index:5;background:var(--gold);color:var(--night);padding:10px 20px;font-weight:bold;width:max-content;max-width:95vw;box-shadow:4px 4px #0f1029}\n@keyframes enter{from{opacity:0;transform:translateY(7px)}to{opacity:1;transform:none}}@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}\n@media(max-width:800px){.six{grid-template-columns:repeat(3,minmax(0,1fr))}.party{grid-template-columns:1fr 1fr}.mob{gap:13px}.sky{min-height:400px}.wrap{padding:8px 13px 32px}.panel{padding:13px}.grid{gap:10px}.art.portrait{width:82px}.brand{font-size:16px}.crew .art{max-width:170px;margin:0 auto 8px}.shopgrid{grid-template-columns:repeat(3,minmax(0,1fr))}.slot{padding:6px;gap:7px}.slot .face{width:43px}}\n@media(max-width:600px){.surface{font-size:14px}nav .row{gap:5px}nav.bar{gap:7px}.brand{letter-spacing:0}.brand .crest{width:22px;height:17px}.two:not(.keep),.stack{grid-template-columns:1fr}.sky{padding:18px 14px;min-height:487px;background-position:63% center;background-image:linear-gradient(#0d1b4ad4,transparent 49%,#12143699 72%,#131331fa),var(--a5);align-items:center;justify-content:flex-start}.sky .over{font-size:11px}.sky p{font-size:13px}.menu{margin-top:auto}.tag{font-size:11px}button.sm{font-size:12px;padding:6px 9px}.mob{grid-template-columns:80px 1fr;gap:10px}.mob .intents{margin:6px 0;gap:3px}.intent{min-width:26px;padding:4px 1px}.intent b{font-size:16px}.mob h3{font-size:16px}.mob .copy{font-size:12px}.command{padding:9px 3px;gap:4px}.command .art{width:min(54px,100%)}.command b{font-size:16px}.command .detail{font-size:12px;line-height:1.65}.command small{font-size:11px}.grid.four{gap:6px}.grid.shopgrid{grid-template-columns:1fr 1fr;gap:12px}.shop b{font-size:15px}.route span{font-size:11px}.art.portrait{width:67px}.panel{padding:11px;margin-bottom:12px}.flag{padding:13px}.row,.bar{gap:7px}.pairline .face{width:37px}.pairline .slot{padding:5px;gap:5px}.pairline .stars{font-size:11px;letter-spacing:0}.pairline .mut,.pairline small{font-size:11px}.stars{font-size:13px}.pri{font-size:16px;padding:10px 15px}.carddesc{font-size:13px}.buttons>button{flex:auto}.art.face{width:42px}.crew{padding:5px}.crew b{font-size:15px}.guide p{font-size:14px}.slot .flex small{overflow-wrap:anywhere}.cover{min-height:62vh}}\n.arena{position:relative;isolation:isolate;display:grid;grid-template-columns:1fr minmax(86px,auto) 1fr;gap:10px;align-items:center;background:linear-gradient(0deg,#171538aa,#19194540),var(--a5) center 65%/cover;border:3px solid var(--rim);box-shadow:0 4px #0c0d2c;padding:13px 14px 16px;margin-bottom:16px;overflow:hidden;min-height:155px}.arena>div{min-width:0}.arena .versus{font-size:25px;text-align:center;line-height:1.4;text-shadow:2px 2px #161331,-2px 2px #161331,0 -2px #161331}.squad{position:relative;display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:3px;animation:impact .66s steps(6) both}.squad.enemy{--idir:-1}.squad .art{width:min(75px,31%);border:2px solid var(--gold);box-shadow:0 0 0 2px #171637}.squad .art:first-child:nth-last-child(-n+2),.squad .art:nth-child(2):last-child{width:min(94px,46%)}.squad .art:only-child{width:min(115px,94%)!important}.squad.enemy .art{border-color:#ff92a9}.float{position:absolute;bottom:-6px;left:50%;transform:translateX(-50%);padding:2px 8px;background:#24132ad9;border:2px solid #fff7d3;color:#ffdd64;font-weight:1000;font-size:22px;line-height:1.16;white-space:nowrap;animation:damage .39s .32s steps(5) backwards}.arena .versus span{display:block;font-size:13px;color:white;letter-spacing:0;max-width:155px}.squad .ultimate{border-color:#fff;box-shadow:0 0 0 3px #f9b4ff,0 0 16px 5px #e641ff}.squad .float.zero{color:var(--blue)}\n@keyframes impact{0%,100%{transform:none}35%{transform:translateX(calc(10% * var(--idir,1)))}50%{filter:brightness(1.7)}68%{transform:translateX(calc(-3% * var(--idir,1)))}}@keyframes damage{0%{opacity:0}35%{transform:translate(-50%,-16px);opacity:1}100%{transform:translate(-50%,0)}}\n@media(max-width:600px){.arena{min-height:114px;gap:4px;padding:9px 4px 14px;grid-template-columns:1fr 88px 1fr}.squad .art{width:29%}.arena .versus{font-size:19px}.arena .versus span{font-size:12px}.squad .float{font-size:15px}}\n\n.surface{padding-bottom:max(42px,env(safe-area-inset-bottom));min-height:75vh} button:focus-visible{outline:2px solid #fdcc7d;outline-offset:3px} [hidden]{display:none!important} @media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}",shell="<div class=\"surface\"><main id=\"app\" class=\"wrap\"></main><dialog id=\"pop\"></dialog><div id=\"msg\" hidden></div></div>";

function mount(node,opts={}){
 const document=node.shadowRoot||node.attachShadow({mode:"open"});
 document.innerHTML='<style>'+css+'</style>'+shell;
 const abort=new AbortController();
 const listen=(type,fn)=>document.addEventListener(type,fn,{signal:abort.signal});
 const net=!!opts.online;
 let link=opts.online,remoteTick=-1;
 const own=()=>link.position;
const $=s=>document.querySelector(s),app=$('#app'),pop=$('#pop'),join=a=>a.join(''),key='scrown.rpg.1';
let memOK=true,session=net?null:loadGame(),screenNow='home',draftCfg=null,chosen=-1,handOff=true,timer,sound=true,ctx;
const btn=(id,t,c='',off=false)=>`<button data-x="${id}" class="${c}" ${off?'disabled':''}>${t}</button>`;
function loadGame(){try{const a=JSON.parse(localStorage.getItem(key));return a?.p?.filter(p=>!p.ai).length===1?a:null}catch{return null}}
function save(){if(net)return;try{localStorage.setItem(key,JSON.stringify(session));memOK=true}catch{memOK=false}}
function msg(s){const a=$('#msg');a.textContent=s;a.hidden=false;clearTimeout(timer);timer=setTimeout(()=>a.hidden=true,2100)}
function beep(type='ok'){
 if(!sound)return;
 try{ctx=ctx||new AudioContext();if(ctx.state==='suspended')ctx.resume();let t=ctx.currentTime,o=ctx.createOscillator(),g=ctx.createGain();
 let [f,e,l]=type==='hit'?[240,42,.19]:type==='item'?[480,1450,.13]:[820,580,.055];o.type='square';o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(e,t+l);g.gain.setValueAtTime(.032,t);g.gain.exponentialRampToValueAtTime(.0001,t+l);o.connect(g);g.connect(ctx.destination);o.start(t);o.stop(t+l)}catch{}
}
function popup(t,s){pop.innerHTML=`<header class="bar"><h3>${t}</h3>${btn('close','关闭 ×','sm')}</header><div class="inside">${s}</div>`;if(!pop.open)pop.showModal();pop.scrollTop=0}
function closePop(){if(pop.open)pop.close()}
const arc=(i)=>['aqua','blue','red'][i];
function art(k,n,cls=''){
 const x=n%3,y=Math.floor(n/3),w=k?1254:1536,h=k?1254:1024;
 const Y=[[0,512,1024],[0,386,791,1254],[0,418,836,1254],[0,396,784,1254],[0,396,784,1254]][k];
 const a=w/3-12,b=Y[y+1]-Y[y]-12,r=Math.max(1,a/b);
 return `<div class="art ${cls}"><i style="width:${r*102}%;aspect-ratio:${a}/${b};background-image:var(--a${k});background-size:${w*100/a}% ${h*100/b}%;background-position:${(x*w/3+6)*100/(w-a)}% ${(Y[y]+6)*100/(h-b)}%"></i></div>`
}
const monArt=(m,c)=>art(1+Math.floor(m/9),m%9,c),equipArt=(id,c)=>art(id<9?3:4,id%9,c);
const stars=e=>`<span class="stars" aria-label="${e} 星">${'★'.repeat(e)}<span style="color:#7275a1">${'☆'.repeat(4-e)}</span></span>`;
const label=(s,i)=>`<b class="${s.v?(i%2?'blue':'red'):'yellow'}">P${i+1} ${who(s,i)}</b>${s.p[i].ai?' <small>电脑</small>':''}`;
function barHP(n,v,max,c=''){return `<div class="bar"><b>${n}</b><b class="mono">${v} / ${max}</b></div><div class="hp ${c}"><i style="width:${100*clamp(v/max,0,1)}%"></i></div>`}
function hdr(active){return `<nav class="bar"><div class="brand"><i class="crest"></i>星冠远征</div><div class="row">${active?btn('party','队伍','sm')+btn('log','战报','sm'):''}${btn('rules','规则','sm')}${!net&&(active||screenNow==='setup')?btn('home','标题','sm ghost'):btn('sound',sound?'音效开':'音效关','sm ghost')}</div></nav>`}
function power(h){let a=H[h];return [a[5]+' 攻',a[6]?a[6]+' 盾':'',a[7]?'回 '+a[7]+' 星':'',a[8]?'治疗 '+a[8]:''].filter(Boolean).join(' · ')}
function bio(h){let a=H[h];return `<div class="row">${art(0,h,'portrait')}<div class="flex"><h3>${a[0]} · ${a[1]}</h3><div class="copy"><em>${a[2]}</em>　${a[3]}</div><div class="copy"><b class="q3">${a[4]}</b>　${power(h)}</div></div></div>`}
function home(){const live=session&&session.phase!=='end';
 return `<div class="titlebox"><div class="sky"><div class="over">S T A R　C R O W N</div><h1 class="title">星冠远征</h1><p>四张指令，六位英雄，夺回坠落的星冠。</p><div class="menu">
 ${live?btn('resume','▶ 继续游戏 <span>'+mode(session)+' · Lv.'+session.lv+'</span>','pri'):''}
 ${btn('setup:0','◆ 合作远征 <span>1–6 位英雄</span>',live?'':'pri')}
 ${btn('setup:1','⚔ 王座对决 <span>1v1 / 2v2 / 3v3</span>')}
 ${!live&&session?btn('resume','上局战报 <span>'+session.over+'</span>','ghost'):''}</div></div></div>
 <div class="bar"><h3>英雄图鉴 <small>　点头像查看技能</small></h3><small>单人冒险　/　可选电脑伙伴</small></div>
 <div class="grid six">${join(H.map((h,i)=>btn('bio:'+i,art(0,i)+'<b>'+h[0]+'</b><small>'+h[4]+'</small>','crew')))}</div>
 <p class="ctr mut" style="margin-top:20px">LEVEL 1 → 4　·　18 件装备　·　15 种怪兽　·　3 位首领</p>`
}
const mode=s=>s.v?'王座对决':'合作远征';
function config(v){
 draftCfg={v,d:0,boss:-1,seed:0,list:v?[1,3]:[1,2],ai:[false,true],slot:0};
}
function edit(){
 const c=draftCfg,v=c.v,n=c.list.length;
 const s={v,p:c.list.map((h,i)=>({h,ai:c.ai[i]}))};
 return `<div class="flag"><div class="over">${v?'VERSUS':'QUEST'}　/　PARTY SELECT</div><h2>${mode(s)} · 组建队伍</h2><div>${v?'相邻两人互为对手。双方暗选，同步结算。先把对方队伍生命打到 0，或第 8 回合后生命领先。':'穿越三片区域，讨伐王座上的首领。全队共用生命和本回合的护盾。'}</div></div>
 <div class="panel"><div class="row buttons"><b>${v?'阵型':'英雄数'}</b>${join((v?[2,4,6]:[1,2,3,4,5,6]).map(q=>btn('num:'+q,v?q/2+'v'+q/2:q+' 人','sm '+(n===q?'selected':''))))}</div>
 ${v?'':`<div class="row buttons"><b>难度</b>${join(F.map((a,i)=>btn('diff:'+i,a[0]+' '+a[1]+' 血/人','sm '+(c.d===i?'selected':''))))}</div>
 <div class="row buttons"><b>首领</b>${join([-1,15,16,17].map(i=>btn('boss:'+i,i<0?'随机':M[i][0],'sm '+(c.boss===i?'selected':''))))}</div>`}
 </div>
 <div class="bar"><h3>① 选席位</h3><small>可为自己和电脑更换英雄</small></div>
 <div class="grid two" style="margin:8px 0 16px">${join(c.list.map((h,i)=>`<div class="slot ${i===c.slot?'current':''}">${art(0,h,'face')}<div class="flex"><b class="${v?(i%2?'blue':'red'):'yellow'}">P${i+1} ${v?names[i%2]:''} · ${H[h][0]}</b><br>${btn('slot:'+i,i===c.slot?'选角中':'换角色','sm '+(i===c.slot?'selected':''))}</div><small>${c.ai[i]?'电脑':'自己'}</small></div>`))}</div>
 <h3>② 为 P${c.slot+1} 选英雄 <small>　选中已有角色会互换</small></h3>
 <div class="grid six">${join(H.map((a,h)=>btn('hero:'+h,art(0,h)+'<b>'+a[0]+'</b><small>'+(c.list.includes(h)?'P'+(1+c.list.indexOf(h)):'备选')+'</small>','crew '+(c.list[c.slot]===h?'active':''))))}</div>
 <div class="panel" style="margin:17px 0">${bio(c.list[c.slot])}</div>
 <div class="bar"><div class="flex mut">${c.ai.filter(x=>!x).length} 位玩家　·　${c.ai.filter(Boolean).length} 位电脑<br>电脑由原版策略独立出招。</div>${btn('begin',v?'开始对决 ▶':'出发 ▶','pri')}</div>`
}
function rulepage(){return `<div class="guide">
<h3>01　每人只有四张牌</h3>
<p>每位英雄从 1 星开始，最多 4 星。每回合打 1 张指令，不能连出相同指令。合作换怪时重置这一限制，星能保留。</p>
<p><b class="q0">斩击</b>　4 攻。<br><b class="q1">格挡</b>　1 攻、4 盾，获得 1 星。<br><b class="q2">聚星</b>　2 攻，获得 2 星。<br><b class="q3">奥义</b>　先有 3 星才能用，消耗 3 星，按英雄技能结算。</p>
<p>队友共用生命，护盾只管本回合。用回合初状态判定技能和装备，效果相加。先治疗至上限以内，再用盾抵挡敌方总攻击，扣掉溢出伤害。新获得的星能下回合才可用。</p>
<h3>02　合作远征　/　1–6 位英雄</h3>
<p>连续击败 3 只怪和 1 位首领。每区从两张怪兽牌中选一张。怪物的生命和每回合攻击都按人数放大，页面已算好。指令栏从左到右是每回合的攻击与破绽。</p>
<p><b>破绽</b>　全队至少一人出对指令，总攻击加英雄数，单人加 2。每回合只加一次。英雄先攻，击败怪兽就不挨这次反击。队伍生命归零，或打完最后一格还没击败怪物，就会失败。</p>
<p><b>战利品</b>　草药让队伍每人回 4 生命。星泉让队伍每人回 2 生命，各英雄另得 1 星。新区域生命和星能保留。首领另有特殊规则。</p>
<h3>03　王座对决　/　1v1、2v2、3v3</h3>
<p>每方生命为 34 × 本队人数。P1 与 P2、P3 与 P4、P5 与 P6 各自对位。各自锁定指令，再一起揭晓。电脑只读公开状态。</p>
<p><b>斩击克聚星，聚星克格挡，格挡克斩击。</b>每对中获胜者为本队加 3 攻。平手或任一方用奥义，无克制奖励。双方基础动作照常生效，各队合计后同时结算。</p>
<p>任一队生命归零或打完第 8 回合就结束。比较剩余生命，同时倒下也比较负数，完全相同为平局。战报保留负数计算。终局点「换边再战」，以相同英雄和装备池重赛，双方交换选装顺序。</p>
<h3>04　升级和转职</h3>
<p>合作每过一关升一级。对战在第 2、4、6 回合结束后升级。Lv.2 正序选主手，Lv.3 逆序选饰品，每次从全场人数加 2 张公共装备中各拿 1 张。两件装备同为日、月或影，奥义加 2 攻。</p>
<p>Lv.4 各自任选职业，允许重复。${J.map(a=>'<b>'+a[0]+'</b>　'+a[1]).join(' ')}</p>
<p>仅在当前浏览器允许本地存储时自动保存一局。新开局会覆盖进度。标题页可查看所有英雄。</p></div>`}
function routebar(s){
 if(s.v)return `<div class="route">${join(['开战','Lv.2 主手','Lv.3 饰品','Lv.4 转职'].map((v,j)=>`<span class="${j===s.lv-1?'now':j<s.lv-1?'past':''}">${v}</span>`))}</div>`;
 return `<div class="route">${join(Z.map((v,j)=>`<span class="${j===s.stage?'now':j<s.stage?'past':''}">${j+1} ${v}</span>`))}</div>`
}
const drop=m=>M[m][4]===0?'草药 · 每人回 4 生命':M[m][4]===1?'星泉 · 每人回 2 生命，另加 1 星':'首领 · '+M[m][5];
function monster(s,m,active){
 let a=M[m],t=active?s.turn:0;
 return `<div class="mob">${monArt(m)}<div><div class="bar"><h3>${a[0]}</h3><span class="tag red">${t?'第 '+t+' 回合':'限 '+a[2].length+' 回合'}</span></div>
 ${barHP('生命',t?s.mhp:a[1]*s.n,a[1]*s.n,'enemy')}
 <div class="intents">${join(a[2].map((v,k)=>`<div class="intent ${k+1===t?'hot':k+1<t?'done':''}"><b>${v*s.n}</b><small class="q${'斩盾聚奥'.indexOf(a[3][k])}">${a[3][k]}</small></div>`))}</div>
 <div class="mut">上排为总攻击，下排为破绽</div></div></div>
 <div class="note copy">${m<15?'<b class="aqua">'+drop(m)+'</b>　'+a[5]:'<b class="red">'+a[5]+'</b>'}</div>`
}
function equipment(p){
 return `<div class="row">${join([p.w,p.a].filter(i=>i>=0).map(i=>`<span class="tag">${G[i][0]} · ${SIG[G[i][1]]}</span>`))}${match(p)?'<b class="yellow">共鸣 +2</b>':''}${p.j>=0?'<b class="aqua">'+J[p.j][0]+'</b>':''}</div>`
}
function person(s,i){
 let p=s.p[i];return `<div class="mini">${bio(p.h)}<div class="bar" style="margin:9px 0">${label(s,i)} ${stars(p.e)}<span class="tag">上招　${p.prev<0?'无':A[p.prev][0]}</span></div>
 ${join([p.w,p.a].filter(id=>id>=0).map(id=>`<div class="row">${equipArt(id,'ico')}<div class="flex"><b>${G[id][0]} · ${SIG[G[id][1]]}</b>　${G[id][2]}</div></div>`))}
 ${match(p)?'<p class="yellow">纹章共鸣 · 奥义攻击 +2</p>':''}${p.j<0?'':'<p class="aqua">'+J[p.j][0]+'　'+J[p.j][1]+'</p>'}</div>`
}
function unit(s,i,show=false){
 const p=s.p[i],x=s.picks[i];
 return `<div class="slot">${art(0,p.h,'face')}<div class="flex">${label(s,i)}<br>${stars(p.e)}<br><small>${show&&x>=0?'已选 '+A[x][0]:p.prev<0?'可自由出招':'上招 '+A[p.prev][0]}</small></div></div>`
}
function teams(s){
 return `<div class="panel"><div class="grid two keep"><div>${barHP('赤队',s.hp[0],s.max,'enemy')}</div><div>${barHP('蓝队',s.hp[1],s.max,'b')}</div></div><div class="pile">${join(seq(s.k).map(i=>`<div class="pairline">${unit(s,2*i)}<span class="versus">VS</span>${unit(s,2*i+1)}</div>`))}</div></div>`
}
function fork(s){
 return `<div class="panel">${barHP('全队生命',s.hp[0],s.max)}<div class="bar"><b>终点　${M[s.boss][0]}</b><small>${F[s.c.d][0]}难度　·　${s.n} 位英雄</small></div></div>
 <h2>${s.stage===3?'星冠就在王座之上。':'选择一条路线'}</h2>
 <p class="mut">${s.stage===3?'首领有独特的战斗规则。':'两条路线只走一条。看好怪兽的出招顺序和战利品。'}</p>
 <div class="grid ${s.stage===3?'':'two'}">${join(s.offer.map(m=>`<div class="panel">${monster(s,m,false)}${btn('route:'+m,'挑战'+M[m][0]+' ▶','pri w')}</div>`))}</div>
 <div class="grid three party">${join(s.p.map((p,i)=>unit(s,i)))}</div>`
}
function shop(s){
 let i=s.order[0],p=s.p[i],lv=s.lv,job=lv===4;
 return `<div class="flag"><div class="over">LEVEL UP !　/　LV. 0${lv}</div><h2>${label(s,i)}　${['','','挑选主手','挑选饰品','选择进阶职业'][lv]}</h2>
 <div class="copy">${job?'职业效果立即生效。不同英雄能选相同的职业。':lv===2?'按席位顺序各挑一件。下次升级时，同纹章的饰品可让奥义多 2 攻。':'按席位倒序各挑一件。匹配主手纹章可让奥义多 2 攻。'}</div></div>
 <div class="panel">${bio(p.h)}<div class="bar" style="margin-top:10px">${equipment(p)} ${stars(p.e)}</div>
 ${s.p.filter(v=>lv===2?v.w>=0:lv===3?v.a>=0:v.j>=0).map(v=>'<small>'+H[v.h][0]+' → '+(job?J[v.j][0]:G[lv===2?v.w:v.a][0])+'　</small>').join('')}</div>
 <div class="grid ${s.offer.length===3?'three':'four'} shopgrid">${join(s.offer.map(t=>{
   const z=job?J[t]:G[t],r=!job&&p.w>=0&&G[p.w][1]===z[1];
   return btn('inspect:'+t,equipArt(job?[7,5,8][t]:t)+`<b>${z[0]}</b>${job?'':'<strong class="tag '+(r?'yellow':'blue')+'">'+SIG[z[1]]+'纹'+(r?'　可共鸣':'')+'</strong>'}<small>${z[job?1:2]}</small>`,'shop')
 }))}</div>`
}
const stat=l=>[l.atk+'攻',l.def?l.def+'盾':'',l.heal?'治疗'+l.heal:''].filter(Boolean).join(' · ');
const humanIndex=s=>net?own():s.p.findIndex((v,i)=>!v.ai&&s.picks[i]===-1);
const pass=s=>net&&s.v;
function choose(s){
 let i=humanIndex(s);

 const p=s.p[i],a=H[p.h],v=s.v;

 const top=v?teams(s):`<div class="panel">${monster(s,s.enemy,true)}${barHP('全队生命',s.hp[0],s.max)}
 <div class="bar copy"><b>本轮来袭 ${M[s.enemy][2][s.turn-1]*s.n} 攻</b><span>破绽　<b class="q${weak(s)}">${A[weak(s)][0]}</b>　全队 +${Math.max(2,s.n)} 攻</span></div>
 ${s.n>1?'<div class="row" style="margin-top:8px">'+s.p.map((q,j)=>'<span class="tag">'+who(s,j)+' · '+(s.picks[j]!==-1?A[s.picks[j]][0]:q.ai?'电脑':j===i?'选招中':'待选')+'</span>').join('')+'</div>':''}</div>`;
 if(net&&s.picks[i]>=0)return top+'<div class="panel goldbox"><b>已锁定 · '+A[s.picks[i]][0]+'</b><p class="mut">等全员出招后自动揭晓。</p></div>';
 let play=chosen>=0&&can(s,i,chosen);
 return top+`<div class="panel goldbox"><div class="bar"><div>${label(s,i)}　${stars(p.e)}</div><span class="tag">${v?'对位 · '+who(s,i^1):'上招 · '+(p.prev<0?'无':A[p.prev][0])}</span></div>
 <div class="copy" style="margin:6px 0"><em>${a[2]}</em>　${a[3]}　<b class="q3">${a[4]}</b>　${power(p.h)}</div>
 ${equipment(p)}
 <div class="grid four" style="margin:12px 0">${join(A.map((a,x)=>{
   let ok=can(s,i,x),l=vals(s,i,x);
   return btn('act:'+x,equipArt([0,5,17,4][x])+`<b>${a[0]}</b><div class="detail">${stat(l)}</div><small>${!ok?(p.prev===x?'上招冷却':'需要 3 星'):'结算后 '+l.next+' 星'}</small>`,'command q'+x+(x===chosen?' chosen':''),!ok)
 }))}</div>
 <div class="bar"><div class="flex copy">${play?'将使用 <b class="q'+chosen+'">'+(chosen===3?a[4]:A[chosen][0])+'</b>　'+stat(vals(s,i,chosen)):'选择一张指令牌，数值已含个人加成。'}</div>${btn('lock',pass(s)?'暗扣锁定':'确认出招 ▶','pri',!play)}</div>
 </div><div class="ctr mut">${v?'斩克聚，聚克盾，盾克斩。赢得对位加 3 攻，奥义没有克制。':'不会连续出同一招。击败敌人即可免去这次反击。'}</div>`
}
function report(s,z,brief=false){
 const a=z.tot[0];let t=s.v?'第 '+z.turn+' 回合':M[z.m][0]+' · 第 '+z.turn+' 回合';
 let lines=z.lines.map((l,i)=>`<div class="logline bar"><span>${label(s,i)}　<b class="q${l.x}">${l.x===3?H[s.p[i].h][4]:A[l.x][0]}</b> ${l.win?'<em>克制 +3</em>':''}</span><span>${stat(l)}　<small>余 ${l.next} 星</small></span></div>`);
 return `<div class="${brief?'mini':'panel'}"><div class="bar"><h3>${t}</h3><span class="tag">Lv.${z.lv}</span></div>
 ${join(lines)}
 ${s.v?'':`<div class="note"><b>${z.hit?'<span class="aqua">击中破绽 +'+a.bonus+' 攻</span>':a.bonus<0?'黑日 '+a.bonus+' 攻':'未中破绽'}</b>　怪兽生命 ${z.before} → ${z.foe}　${z.foe?'反击 '+z.raw:'已击败，免受反击'}</div>`}
 <div class="grid ${s.v?'two':''}" style="margin-top:10px">${z.tot.map((v,j)=>`<div class="mini"><b class="${s.v?(j?'blue':'red'):'aqua'}">${s.v?names[j]:'全队'}　${Math.max(0,v.atk+v.bonus)} 攻 · ${v.def} 盾</b><div class="copy">来袭 ${v.inc}，抵挡 ${Math.min(v.inc,v.def)}，实伤 ${v.loss}</div><b>生命　${v.hp} + ${v.got} − ${v.loss} = ${v.hp+v.got-v.loss}</b></div>`).join('')}</div>
 ${z.rest!==undefined?'<div class="aqua" style="margin-top:10px">战利品　队伍回复 '+z.rest+' 生命'+(z.charge?'，每人 +1 星（上限 4）':'')+'</div>':''}</div>`
}
function result(s){
 const z=s.hist.at(-1),up=!s.over&&(s.v?[2,4,6].includes(s.turn):!s.mhp);
 let title=s.over||(up?'升级！Lv.'+(s.lv+1):s.v?'双方亮牌':z.hit?'命中破绽！':'回合结算');
 return `${arena(s,z,title)}${report(s,z)}
 <div class="bar">${s.v?'<b>赤队 '+s.hp[0]+'　/　蓝队 '+s.hp[1]+'</b>':'<b>全队生命 '+s.hp[0]+' / '+s.max+'</b>'}${btn('next',s.over?'查看结局 ▶':up?['','领取主手','领取饰品','进阶转职'][s.lv]+' ▶':'下一回合 ▶','pri')}</div>`
}
function ending(s){let success=s.over==='夺回星冠'||s.v,mt=s.v?s.over==='平局'?'两支队伍把王冠留在了场地中央。下一轮，谁先出手？':'钟声响过王都，竞技场为新的冠军喝彩。':success?['城墙上最后一缕火熄灭了。小龙探出头，把金冠推到你们脚边。','冰雪退去，一整座城的风铃同时响了起来。','太阳从裂缝里升起，王冠上的星星一颗一颗亮了。'][s.boss-15]:s.over==='星门关闭'?'最后一格指令已经用完。下次试着把奥义留给破绽。':'最后一面盾倒下了。下次试试在重击前格挡，或选择掉落草药的路线。';
 return `<div class="flag ctr"><div class="over">${success?'STAGE CLEAR':'GAME OVER'}</div><h2>${s.over}</h2><p>${mt}</p><div class="row spread">${net?'':btn('retry','同局重试','pri')+(s.v?btn('swap','换边再战'):'')+btn('new','换一局')+btn('home','返回标题')}</div></div>
 <div class="bar"><h3>Lv.${s.lv}　·　共 ${s.hist.length} 回合</h3>${btn('log','整局战报','sm')}</div>
 <div class="grid two">${s.p.map((p,i)=>`<div class="panel"><div class="row">${art(0,p.h,'face')}<div>${label(s,i)}<div class="mut">攻击合计 ${sum(s.hist.map(z=>z.lines[i].atk))}　·　奥义 ${s.hist.filter(z=>z.lines[i].x===3).length} 次</div></div></div>${equipment(p)}</div>`).join('')}</div>`
}
function render(reset=true){
 const s=session,on=screenNow==='game';
 let inner='';
 if(on){
  inner=`<div class="bar" style="margin-bottom:10px"><b>${mode(s)}　<span class="yellow">Lv.${s.lv}</span></b><small>${!memOK?'本次未保存':s.v?'回合 '+s.turn+' / 8':F[s.c.d][0]+' · '+Z[s.stage]}</small></div>`+routebar(s)+({road:fork,pick:choose,result,draft:shop,end:ending}[s.phase])(s)
 }else inner=screenNow==='setup'?edit():home();
 app.innerHTML=hdr(on)+'<section class="'+(reset?'reveal':'')+'">'+inner+'</section>';
 if(net){
  for(const b of document.querySelectorAll('button[data-x]')){
    const op=b.dataset.x.split(':')[0];
    if((op==='route'||op==='next')&&!link.host){b.disabled=true;b.textContent=op==='route'?'等房主选路':'等房主推进'}
    if(op==='inspect'&&s.order[0]!==own())b.disabled=true
  }
 }
 if(reset)window.scrollTo(0,0)
}
function prep(){
 const s=session;
 while(s.phase==='draft'&&s.p[s.order[0]].ai)draft(s,itemAI(s,s.order[0]));
 chosen=-1;handOff=true;
 if(s.phase==='pick'&&humanIndex(s)<0&&!pass(s))autoResolve(s);
 save();render()
}
function autoResolve(s){s.p.forEach((p,i)=>{if(p.ai)s.picks[i]=autoPlay(s,i)});settle(s);beep('hit')}
function enter(c){closePop();session=create(JSON.parse(JSON.stringify(c)));screenNow='game';prep()}
function eventX(id){
 const [keyX,val]=id.split(':'),n=Number(val),s=session,c=draftCfg;
 if(keyX!=='sound')beep();
 if(net&&['lock','route','take','next'].includes(keyX)){
  if(keyX==='take')closePop();
  link.dispatch(keyX,{index:keyX==='lock'?chosen:n});return
 }
 if(net&&!['sound','close','rules','log','party','act','inspect'].includes(keyX))return;
 switch(keyX){
 case 'close':closePop();return;
 case 'sound':sound=!sound;beep();render(false);return;
 case 'rules':popup('远征手册',rulepage());return;
 case 'home':closePop();screenNow='home';chosen=-1;handOff=true;render();return;
 case 'resume':screenNow='game';prep();return;
 case 'bio':popup('英雄图鉴',bio(n)+'<div class="note">'+H[n][9]+'</div>');return;
 case 'setup':config(!!n);screenNow='setup';render();return;
 case 'slot':c.slot=n;render(false);return;
 case 'hero':{let j=c.list.indexOf(n);if(j!==-1)c.list[j]=c.list[c.slot];c.list[c.slot]=n;render(false);return}
 case 'num':while(c.list.length<n){c.list.push(seq(6).find(h=>!c.list.includes(h)));c.ai.push(true)}c.list.length=c.ai.length=n;c.slot=Math.min(c.slot,n-1);render(false);return;


 case 'diff':c.d=n;render(false);return;
 case 'boss':c.boss=n;render(false);return;
 case 'begin':if(s&&s.phase!=='end'){popup('重新开局？','<p>新游戏将替换当前进度。</p><div class="bar">'+btn('close','取消')+btn('start','确认开始','pri')+'</div>');return}
 case 'start':c.seed=Math.floor(Math.random()*4294967296);enter(c);return;
 case 'retry':enter(s.c);return;
 case 'swap':if(s.v&&s.phase==='end'){const f=a=>a.map((_,i)=>a[i^1]);enter({...s.c,list:f(s.c.list),ai:f(s.c.ai)});msg('双方已换边，装备池不变')}return;
 case 'new':draftCfg=JSON.parse(JSON.stringify(s.c));screenNow='setup';render();return;
 case 'party':popup('队伍 · Lv.'+s.lv,'<div class="pile">'+s.p.map((p,i)=>person(s,i)).join('')+'</div>');return;
 case 'log':popup('冒险记录',s.hist.length?'<div class="pile">'+s.hist.slice().reverse().map(z=>report(s,z,true)).join('')+'</div>':'还没有发生战斗。');return;
 case 'route':if(route(s,n))prep();return;

 case 'act':if(s.phase==='pick'&&humanIndex(s)>=0&&can(s,humanIndex(s),n)){chosen=n;render(false)}return;
 case 'lock':{
   let i=humanIndex(s);
   if(s.phase!=='pick'||i<0||!can(s,i,chosen)||(pass(s)&&handOff))return;
   s.picks[i]=chosen;prep();return
 }

 case 'next':advance(s);prep();return;
 case 'inspect':{
   if(s.phase!=='draft'||!s.offer.includes(n))return;
   let job=s.lv===4,a=job?J[n]:G[n],i=s.order[0];
   popup(job?'确认转职':'确认穿戴',`<div class="row">${equipArt(job?[7,5,8][n]:n,'portrait')}<div class="flex"><h3>${a[0]} ${job?'':'· '+SIG[a[1]]+'纹'}</h3><div>${a[job?1:2]}</div>${job?'':'<small>'+a[3]+'</small>'}</div></div><hr><div class="bar">${label(s,i)}${btn('take:'+n,job?'确认转职':'装备','pri')}</div>`);return
 }
 case 'take':closePop();if(draft(s,n)){beep('item');prep()}return
 }
}
listen('click',ev=>{let b=ev.target.closest('button[data-x]');if(b&&b.isConnected&&!b.disabled)eventX(b.dataset.x)});
function arena(s,z,title){
 let side=j=>{
 const total=z.tot[j],n=total?total.loss:z.before-z.foe;
 let party=s.p.map((p,i)=>team(s,i)===j?art(0,p.h,z.lines[i].x===3?'ultimate':''):'').join('');
 return `<div class="squad ${j?'enemy':''}">${party||monArt(z.m)}<b class="float ${n?'':'zero'}">${n?'−'+n:(!s.v&&z.foe===0?'无伤':'格挡')}</b></div>`;
 };
 const ult=z.lines.map((q,i)=>q.x===3?H[s.p[i].h][4]:'').filter(Boolean);
 return `<div class="arena">${side(0)}<div class="versus">${title}<span>${ult.length?ult.join(' · '):s.v?'王座对决':M[z.m][0]}</span></div>${side(1)}</div>`
}


function update(next){
 const old=link;link=next;
 const changed=remoteTick!==next.tick;
 const locked=next.s.phase==='pick'&&next.s.picks[next.position]>=0;
 const pending=session&&session.phase==='pick'&&session.picks[next.position]===-1;
 session=next.s;screenNow='game';
 if(!changed&&!(locked&&pending))return;
 if(changed){chosen=-1;closePop();if(remoteTick>=0&&session.phase==='result')beep('hit')}
 remoteTick=next.tick;
 render(changed)
}
if(net)update(opts.online);
else if(opts.resume&&session){screenNow='game';prep()}
else render();
return {update,destroy(){abort.abort();clearTimeout(timer);closePop();try{if(ctx)ctx.close()}catch{}}}

}
return {mount,engine:{D,create,route,can,settle,advance,draft,autoPlay,itemAI,seq,weak,options}}
})();
