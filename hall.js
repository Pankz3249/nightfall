// 大厅组件与联机适配。游戏内容和规则在 tables/ 中，上架顺序见 catalog.js。
"use strict";
globalThis.createNightShelf=function(React,_jsxRuntime,{de,zl,ci,Dp,ee,Me,Lm}){
const starId=de.findIndex(item=>item.id==='crown');
const {create,seq,route,can,settle,advance,draft,autoPlay,itemAI}=NightCrown.engine;
// 星冠远征好友房。和掌机模式共用同一个原版战斗内核。
const loading=['准备远征','路线选择','选择指令','本轮战报','升级选装','远征结局'];
const available=r=>seq(6).find(h=>!r.players.some(p=>p.role===h));
function initRoom(r,a){
 const size=a.size,v=a.versus,d=a.diff,boss=a.boss;
 ee(!r.practice&&typeof v==='boolean'&&Number.isInteger(size)&&size>=2&&size<=6&&(!v||size%2===0),'请选择有效的队伍人数');
 ee([0,1,2].includes(d)&&[-1,15,16,17].includes(boss)&&seq(6).includes(a.hero),'请检查英雄、难度与首领');
 r.players[0].role=a.hero;
 r.star={size,v,d,boss,tick:0,match:0};
 return r
}
function fresh(r,rematch=false,swap=false){
 const b=r.star;
 let c;
 if(rematch){
  c=JSON.parse(JSON.stringify(b.s.c));
  if(swap){
   ee(c.v,'只有王座对决可以换边');
   const reorder=a=>a.map((_,j)=>a[j^1]);
   c.list=reorder(c.list);c.ai=reorder(c.ai);r.players.forEach(p=>p.position^=1)
  }
 }else{
  const list=r.players.map((p,i)=>{p.position=i;return p.role});
  list.push(...Lm(seq(6).filter(h=>!list.includes(h))).slice(0,b.size-list.length));
  c={v:b.v,boss:b.boss,d:b.d,list,ai:list.map((_,i)=>i>=r.players.length),seed:crypto.getRandomValues(new Uint32Array(1))[0]}
 }
 b.match++;b.s=create(c);step(r)
}
function step(r){
 const b=r.star,s=b.s;
 while(s.phase==='draft'&&s.p[s.order[0]].ai)draft(s,itemAI(s,s.order[0]));
 if(s.phase==='pick')s.p.forEach((p,i)=>{if(p.ai)s.picks[i]=autoPlay(s,i)});
 r.phase={road:1,pick:2,result:3,draft:4,end:5}[s.phase];b.tick++;
 r.players.forEach(p=>p.ready=false);
}
function operate(r,a,p){
 const h=r.host===p.id,b=r.star,s=b.s,i=p.position,n=a.index;
 ee(r.phase===a.phase&&a.tick===b.tick,'进度已变化，请按新牌面操作');
 switch(a.op){
  case 'seat':
   ee(!r.phase&&seq(6).includes(n)&&!r.players.some(o=>o!==p&&o.role===n),'这位英雄已被选走');
   p.role=n;p.ready=false;break;
  case 'ready':
   ee(!h&&[0,3,5].includes(r.phase),'此时无需准备');p.ready=!p.ready;break;
  case 'start':
   ee(h&&!r.phase&&r.players.length>=2&&r.players.every(o=>p===o||o.ready),'请等待至少两位真人入场并准备');
   fresh(r);break;
  case 'route':
   ee(r.phase===1&&h&&route(s,n),'请由房主选择路线');step(r);break;
  case 'lock':
   ee(r.phase===2&&s.picks[i]===-1&&can(s,i,n),'指令不可用或已经锁定');
   s.picks[i]=n;
   if(s.picks.every(x=>x>=0)){ee(settle(s),'指令结算失败');step(r)}
   break;
  case 'next':
   ee(r.phase===3&&h,'等待房主推进');advance(s);step(r);break;
  case 'take':
   ee(r.phase===4&&s.order[0]===i&&draft(s,n),'还没轮到你或装备已被选走');step(r);break;
  case 'again':
   ee(r.phase===5&&h&&r.players.every(x=>x===p||x.ready),'等所有人同意再战');fresh(r,true,a.swap===true);break;
  default:throw new Me('未知的远征操作',400)
 }
 return true
}
function view(r,token){
 const p=r.players.find(x=>x.token===token),b=r.star,s=b.s;
 let game=null;
 if(s){
  const {r:random,c,...rest}=s;
  game={...rest,c:{d:c.d,v:c.v},picks:s.picks.map((x,j)=>s.phase==='pick'&&p.position!==j?-1:x)};
 }
 return {story:r.story,code:r.code,host:r.host,me:p.id,phase:r.phase,rev:r.rev,started:r.started,practice:false,
  players:r.players.map((x,j)=>({id:x.id,name:x.name,position:x.position??j,role:x.role,ready:x.ready,locked:s?.phase==='pick'&&s.picks[x.position]>=0,online:Date.now()-x.seen<50000})),
  star:{tick:b.tick,match:b.match,size:b.size,v:b.v,d:b.d,boss:b.boss,s:game},
  messages:r.messages.filter(m=>!m.to||m.from===p.id||m.to===p.id).slice(-30)}
}

// 两款游戏均使用站内直连。只有建房端持有完整的房间存档。
const bellId=de.findIndex(x=>x.id==='bell'),shipId=de.findIndex(x=>x.id==='ship');
const isExtra=id=>id===bellId||id===shipId;
const extraTitles=id=>id===bellId?['集结','第一幕','第二幕','第三幕','后半程','终章']:['登船','聊海况','暗扣','插旗','揭晓','分账'];
const extraAvailable=available;
function bellKeys(){
 try{const k=JSON.parse(localStorage.getItem('xuanjing13.v1l'))?.keys;return [true,!!k?.[1],!!k?.[2],!!k?.[3]]}catch{return [true,false,false,false]}
}
function extraInit(r,a){
 ee(!r.practice&&[2,3,4,5,6].includes(a.size),'请选择 2 至 6 个座位');
 const bell=r.story===bellId;
 if(bell)ee([0,1,2].includes(a.diff)&&[-1,0,1,2].includes(a.arc)&&seq(6).includes(a.hero),'请先选择角色、险度与卷目');
 const boon=bell?(a.boon??0):0,gift=bell?(a.gift??0):0;
 ee(seq(4).includes(boon)&&bellKeys()[boon]&&seq(9).includes(gift),'请选择已解锁的遗赠');
 r.players[0].role=bell?a.hero:0;
 r.extra={boon,gift,size:a.size,bell,arc:bell?a.arc:-1,diff:bell?a.diff:1,tick:0,match:0,s:null};
 return r
}
function extraStep(r){
 const b=r.extra,s=b.s;
 b.tick++;b.votes=[];b.ties=[];b.result=null;
 r.phase=b.bell?(s.phase==='end'?5:Math.min(4,s.act+1)):({talk:1,pick:2,flags:3,result:4,done:5})[s.stage];
 r.players.forEach(p=>p.ready=false)
}
function extraStart(r){
 const b=r.extra,seed=crypto.getRandomValues(new Uint32Array(1))[0];
 b.match++;
 if(b.bell){
  const a=NightBell.engine();
  a.init(r.players.map(x=>x.role),b.arc,100000000+seed%900000000,b.boon||0,b.gift||0,b.diff);b.s=a.state
 }else{
  const players=seq(b.size).map(i=>({name:r.players[i]?.name||'电脑 '+(i+1),bot:!r.players[i]}));
  b.s=NightShip.engine.make({players,paper:false,seed})
 }
 extraStep(r)
}
function inCharge(b){
 const s=b.s;
 if(!s||!b.bell)return 0;
 return s.phase==='lv'?s.levels.length:s.turn%s.team.length
}
function extraLocked(b,i){
 const s=b.s;if(!s)return false;
 if(b.bell)return !!b.votes[i];
 return s.stage==='pick'?!!s.picks[i]:s.stage==='flags'?(!s.p[i].flag||!!b.votes[i]):false
}
// 所有行动按当前阶段、席位、已选状态校验，客户端与房主共用同一张合法动作表。
function extraAllowed(r,i){
 const b=r.extra,s=b.s,lead=inCharge(b);
 if(!s||r.phase===5)return [];
 if(b.ties.length)return i===lead?b.ties[0].options.map(n=>'break.'+n):[];
 if(extraLocked(b,i))return [];
 if(!b.bell){
  if(s.stage==='pick')return ['lock'];
  if(s.stage==='flags')return ['flagYes','flagNo'];
  return r.players[i].id!==r.host?[]:s.stage==='talk'?['play']:['next']
 }
 if(s.phase==='vote')return ['vote.0','vote.1'];
 if(s.phase==='trial')return ['accuse.0','accuse.1'];
 if(i!==lead)return [];
 const a=NightBell.engine(s),moves=[];
 switch(s.phase){
  case 'intro':return ['ready'];
  case 'lv':return seq(3).filter(k=>s.attr[i][k]<3).map(k=>'grow.'+k);
  case 'map':return seq(9).filter(k=>a.valid(k)).map(k=>'enter.'+k);
  case 'event':return ['roll.0','roll.1'];
  case 'duel':return ['roll.0'];
  case 'roll':
   if(a.fixable())moves.push('resolve.1');
   if(s.arc===1&&!s.used&&s.res[0]>0&&s.roll.die<=3&&s.roll.total<s.roll.dc)moves.push('flip');
   return [...moves,'resolve.0'];
  case 'prize':
   if(a.canLearn())moves.push('prize.0');
   if(!s.roll.pass)return [...moves,'prize.3'];
   if(!s.dug)moves.push('prize.1');
   return [...moves,'prize.2'];
  case 'reveal':return ['onward'];
  case 'dig':return ['equip.-1.0','equip.0.0','equip.1.0',...(s.items.length===2?['equip.0.1','equip.1.1']:[])];
  case 'quest':return a.offers().map(k=>'claim.'+k);
  case 'threshold':return ['fight'];
  case 'duelResult':return ['nextDuel'];
  case 'after':return s.arc===0&&!s.used&&s.res[1]>=2&&s.cr>0?['anchor','forward']:['forward'];
  default:return []
 }
}
function bellMove(r,i,a){
 const b=r.extra,s=b.s,g=NightBell.engine(s),cmd=a.cmd;
 if(s.phase!=='vote'&&s.phase!=='trial'){g.play(cmd);extraStep(r);return}
 const trial=s.phase==='trial',v=Number(cmd.split('.')[1]);
 if(b.ties.length){
  const tie=b.ties.shift();b.result[tie.axis]=v
 }else{
  if(trial)ee(Array.isArray(a.marks)&&a.marks.length===3&&seq(3).every(k=>seq(6).includes(a.marks[k])),'请先完成三项指认');
  b.votes[i]=trial?[...a.marks,v]:[v];
  if(!r.players.every((_,n)=>b.votes[n]))return;
  b.result=[];
  for(const axis of trial?[0,1,2,3]:[4]){
   const col=b.votes.map(row=>row[trial?axis:0]),tally=seq(axis<3?6:2).map(n=>col.filter(x=>x===n).length);
   const options=seq(tally.length).filter(n=>tally[n]===Math.max(...tally));
   if(options.length>1)b.ties.push({axis,options});else b.result[axis]=options[0]
  }
 }
 if(b.ties.length){b.tick++;return}
 if(trial){s.marks=b.result.slice(0,3);g.play('accuse.'+b.result[3])}
 else g.play('vote.'+b.result[4]);
 extraStep(r)
}
function shipMove(r,i,a){
 const b=r.extra,s=b.s,g=NightShip.engine,cmd=a.cmd;
 if(cmd==='play'){ee(g.begin(s),'尚未开始讨论');extraStep(r);return}
 if(cmd==='next'){ee(g.step(s),'请先等本轮结算');extraStep(r);return}
 if(cmd==='lock'){
  ee(g.hand(s,i).includes(a.index),'请从剩余手牌中选择');
  s.picks[i]={k:a.index,f:false};
  if(!s.picks.every(Boolean))return;
  if(r.players.some((_,j)=>s.p[j].flag)){s.stage='flags';extraStep(r);return}
 }else{
  s.picks[i].f=cmd==='flagYes';b.votes[i]=true;
  if(!r.players.every((_,k)=>extraLocked(b,k)))return
 }
 s.stage='ready';ee(g.scoreRound(s),'请检查出牌与插旗状态');extraStep(r)
}
function extraOp(r,a,p){
 const b=r.extra,host=p.id===r.host,i=r.players.indexOf(p);
 ee(r.phase===a.phase&&b.tick===a.tick,'牌局已更新，请查看当前进度');
 switch(a.op){
  case 'seat':
   ee(!r.phase&&b.bell&&seq(6).includes(a.index)&&!r.players.some(q=>q!==p&&q.role===a.index),'该角色已被选择');p.role=a.index;p.ready=false;break;
  case 'ready':
   ee(!host&&[0,5].includes(r.phase),'此时无需准备');p.ready=!p.ready;break;
  case 'start':case 'again':
   ee(host&&r.phase===(a.op==='start'?0:5)&&r.players.length>=2&&r.players.every(q=>q===p||q.ready),'需两人入场且全员准备好');
   extraStart(r);break;
  case 'move':
   ee(extraAllowed(r,i).includes(a.cmd),'行动已锁定或尚未轮到你');
   if(b.bell)bellMove(r,i,a);else shipMove(r,i,a);break;
  default:throw new Me('未知的房间操作',400)
 }
 return true
}
function extraView(r,token){
 const i=r.players.findIndex(x=>x.token===token),p=r.players[i],b=r.extra,s=b.s;
 let game=null;
 if(s&&b.bell){
  const a=NightBell.engine(s),{seed,deck,dice,bags,trueIds,om,shop,marks,...publicData}=s;
  const submitted=s.phase==='trial'&&!!b.votes[i];
  const evidence=s.found.map((n,j)=>seq(n).map(k=>a.clue(j,k)));
  game={...publicData,om:om.slice(0,s.act+1),shop:s.phase==='dig'?shop.slice(0,2):[],evidence,submitted,
   marks:s.phase==='end'?marks:submitted?b.votes[i].slice(0,3):[-1,-1,-1]};
  if(s.phase==='end')game.trueIds=trueIds
 }else if(s){
  const {r:random,c,deck,picks,...publicData}=s;
  const publicRound=['result','done'].includes(s.stage);
  game={...publicData,c:{paper:false},deck:deck.slice(0,s.t+1),picks:picks.map((x,j)=>publicRound||i===j?x:null)}
 }
 return {story:r.story,code:r.code,host:r.host,me:p.id,phase:r.phase,rev:r.rev,started:r.started,practice:false,
  players:r.players.map((x,j)=>({id:x.id,name:x.name,role:x.role,position:j,ready:x.ready,online:Date.now()-x.seen<50000,locked:extraLocked(b,j)})),
  extra:{boon:b.boon,gift:b.gift,s:game,bell:b.bell,size:b.size,arc:b.arc,diff:b.diff,tick:b.tick,match:b.match,lead:inCharge(b),tie:b.ties?.[0]||null,allowed:extraAllowed(r,i)},
  messages:r.messages.filter(m=>!m.to||m.from===p.id||m.to===p.id).slice(-30)}
}

"use strict";


const {
  useState,
  useEffect,
  useRef
} = React;
const {
  heroes: H,
  mon: M,
  diff: F
} = NightCrown.engine.D;
const mode = b => b.v ? '王座对决' : '合作远征';
const label = t => t.kind === 'board' ? '桌游' : '剧本杀';
const GameCard = zl,
  Meta = ci,
  Fav = Dp;
const directLine = () => {
  location.hash = 'cloud=direct';
  location.reload();
};
function readLocal(i) {
  const book = de[i];
  try {
    const s = JSON.parse(localStorage.getItem(book.saveKey));
    if (!s) return null;
    if (book.id === 'bell' && s.id === 'xuanjing13.v1' && s.info && Array.isArray(s.moves)) return {
      end: s.end,
      line: s.info
    };
    if (book.id === 'ship' && s.stage && s.c?.players && s.p?.length === s.n && (s.c.paper || s.p.filter(x => !x.bot).length === 1)) return {
      end: s.stage === 'done',
      line: (s.c.paper ? '纸牌记分' : '人机同船') + ' · 第 ' + (s.t + 1) + ' / ' + s.end + ' 轮'
    };
    if (!s.phase) return null;
    if (book.id === 'tide' && s.day && s.stats) return {
      end: s.phase === 'end',
      line: '第 ' + s.day + ' 日 · ' + (s.outcome || {
        day: '白昼',
        night: '入夜',
        rest: '深夜'
      }[s.phase] || '生存手记')
    };
    if (book.id === 'crown' && s.p?.filter(p => !p.ai).length === 1) return {
      end: s.phase === 'end',
      line: mode(s) + ' · Lv.' + s.lv + (s.over ? ' · ' + s.over : '')
    };
  } catch {}
  return null;
}
function Pdf({
  book
}) {
  if (book.storyPdf) return /*#__PURE__*/(0, _jsxRuntime.jsxs)("span", {
    className: "nf-docs",
    children: [/*#__PURE__*/(0, _jsxRuntime.jsx)("a", {
      className: "nf-pdf",
      href: book.pdf,
      download: book.title + '-棋盘与卡牌.pdf',
      children: "\u68CB\u76D8\u4E0E\u5361\u724C \u2193 PDF \xB7 20 \u9875"
    }), /*#__PURE__*/(0, _jsxRuntime.jsx)("a", {
      className: "nf-pdf",
      href: book.storyPdf,
      download: book.title + '-三卷剧情书.pdf',
      children: "\u4E09\u5377\u5267\u60C5\u4E66\uFF08\u542B\u7ED3\u5C40\uFF09 \u2193 PDF \xB7 14 \u9875"
    })]
  });
  return /*#__PURE__*/(0, _jsxRuntime.jsxs)("a", {
    href: book.pdf,
    className: "nf-pdf",
    download: book.title + '-实体桌游.pdf',
    children: ["\u4E0B\u8F7D\u5B9E\u4F53", book.id === 'crown' ? '卡牌' : '桌游', "\u3000\u2193 PDF \xB7 ", book.id === 'ship' ? 9 : 12, " \u9875"]
  });
}
function LocalCtas({
  id,
  open,
  launch
}) {
  const book = de[id],
    save = readLocal(id);
  return /*#__PURE__*/(0, _jsxRuntime.jsxs)(_jsxRuntime.Fragment, {
    children: [/*#__PURE__*/(0, _jsxRuntime.jsx)("button", {
      className: "btn primary",
      onClick: () => launch(id, !!save && !save.end),
      children: save && !save.end ? '继续游戏' : book.solo
    }), book.room !== false && /*#__PURE__*/(0, _jsxRuntime.jsx)("button", {
      className: "btn outline",
      onClick: () => open('create', id),
      children: "\u597D\u53CB\u7EC4\u5C40"
    }), book.room === false && /*#__PURE__*/(0, _jsxRuntime.jsx)("button", {
      className: "btn outline",
      onClick: () => open('detail', id),
      children: "\u73A9\u6CD5\u4E0E\u6253\u5370"
    })]
  });
}
function Details({
  id,
  open,
  launch,
  liked,
  like
}) {
  const book = de[id],
    save = readLocal(id);
  return /*#__PURE__*/(0, _jsxRuntime.jsxs)(_jsxRuntime.Fragment, {
    children: [/*#__PURE__*/(0, _jsxRuntime.jsxs)("div", {
      className: "detailtop",
      children: [/*#__PURE__*/(0, _jsxRuntime.jsx)(GameCard, {
        index: id
      }), /*#__PURE__*/(0, _jsxRuntime.jsx)("span", {
        className: "shade"
      }), /*#__PURE__*/(0, _jsxRuntime.jsx)("h2", {
        children: book.title
      }), /*#__PURE__*/(0, _jsxRuntime.jsx)(Fav, {
        on: liked,
        click: like
      })]
    }), /*#__PURE__*/(0, _jsxRuntime.jsxs)("div", {
      className: "pad detail nf-detail",
      children: [/*#__PURE__*/(0, _jsxRuntime.jsx)(Meta, {
        book: book
      }), /*#__PURE__*/(0, _jsxRuntime.jsx)("p", {
        className: "storytext",
        children: book.intro
      }), /*#__PURE__*/(0, _jsxRuntime.jsx)("h4", {
        children: id === bellId ? '六名学徒' : id === shipId ? '六张行动牌' : id === starId ? '可选英雄' : '幸存者'
      }), /*#__PURE__*/(0, _jsxRuntime.jsx)("div", {
        className: "cast",
        children: book.cast.map(c => /*#__PURE__*/(0, _jsxRuntime.jsx)("span", {
          children: c
        }, c))
      }), /*#__PURE__*/(0, _jsxRuntime.jsx)("p", {
        className: "hint",
        children: id === bellId ? '可独行，也可与 2 至 6 位玩家联机。一人一角，第四幕解封第二段密卷。打印包内含案底，请按书中指引阅读。' : id === shipId ? '单人入口可与电脑对局，也能为实体牌局记分。好友房支持 2 至 6 位真人，各自暗扣，再决定是否插旗。' : id === starId ? '独自冒险可选电脑伙伴。好友房支持 2 至 6 位真人，每人使用自己的设备，空位由电脑补足。' : '仅限单人。可选难度、承诺和街区，也可以输入局号复现同一座城。'
      }), /*#__PURE__*/(0, _jsxRuntime.jsx)(Pdf, {
        book: book
      }), save && /*#__PURE__*/(0, _jsxRuntime.jsxs)("p", {
        className: "nf-save",
        children: [save.end ? '上局结算' : '本机进度', "\u3000", save.line]
      }), /*#__PURE__*/(0, _jsxRuntime.jsxs)("div", {
        className: "ctas",
        children: [save && /*#__PURE__*/(0, _jsxRuntime.jsx)("button", {
          className: "btn primary",
          onClick: () => launch(id, true),
          children: save.end ? '查看上局' : '继续游戏'
        }), /*#__PURE__*/(0, _jsxRuntime.jsx)("button", {
          className: 'btn ' + (save ? 'outline' : 'primary'),
          onClick: () => launch(id, false),
          children: save ? '进入标题' : book.solo
        }), book.room !== false && /*#__PURE__*/(0, _jsxRuntime.jsx)("button", {
          className: "btn outline",
          onClick: () => open('create', id),
          children: "\u597D\u53CB\u7EC4\u5C40"
        })]
      })]
    })]
  });
}
function Records({
  launch
}) {
  return /*#__PURE__*/(0, _jsxRuntime.jsx)(_jsxRuntime.Fragment, {
    children: NightCatalog.local.map(i => {
      const save = readLocal(i);
      return save ? /*#__PURE__*/(0, _jsxRuntime.jsxs)("div", {
        className: "record panel",
        children: [/*#__PURE__*/(0, _jsxRuntime.jsx)(GameCard, {
          index: i
        }), /*#__PURE__*/(0, _jsxRuntime.jsxs)("div", {
          children: [/*#__PURE__*/(0, _jsxRuntime.jsx)("h3", {
            children: de[i].title
          }), /*#__PURE__*/(0, _jsxRuntime.jsxs)("p", {
            children: ["\u672C\u673A\u5B58\u6863 \xB7 ", save.line]
          })]
        }), /*#__PURE__*/(0, _jsxRuntime.jsx)("button", {
          className: "btn outline small",
          onClick: () => launch(i, true),
          children: save.end ? '查看上局' : '继续游戏'
        })]
      }, i) : null;
    })
  });
}
function Surface({
  id,
  resume,
  online
}) {
  const node = useRef(null),
    game = useRef(null);
  useEffect(() => {
    const table = {
      tide: NightTide,
      crown: NightCrown,
      bell: NightBell,
      ship: NightShip
    }[de[id].id];
    game.current = table.mount(node.current, {
      resume,
      online
    });
    return () => {
      game.current?.destroy();
      game.current = null;
    };
  }, [id, resume]);
  useEffect(() => {
    if (online) game.current?.update(online);
  }, [online]);
  return /*#__PURE__*/(0, _jsxRuntime.jsx)("div", {
    className: "nf-surface",
    ref: node,
    "data-module": de[id].id
  });
}
function Local({
  r,
  open
}) {
  const book = de[r.story];
  return /*#__PURE__*/(0, _jsxRuntime.jsxs)(_jsxRuntime.Fragment, {
    children: [/*#__PURE__*/(0, _jsxRuntime.jsxs)("div", {
      className: "wrap nf-local",
      children: [/*#__PURE__*/(0, _jsxRuntime.jsxs)("span", {
        children: [label(book), "\u3000/\u3000", book.title]
      }), /*#__PURE__*/(0, _jsxRuntime.jsx)(Pdf, {
        book: book
      }), book.room !== false && /*#__PURE__*/(0, _jsxRuntime.jsx)("button", {
        className: "btn outline small",
        onClick: () => open('create', r.story),
        children: "\u597D\u53CB\u7EC4\u5C40"
      })]
    }), /*#__PURE__*/(0, _jsxRuntime.jsx)(Surface, {
      id: r.story,
      resume: r.resume
    })]
  });
}
function HeroName({
  id
}) {
  return /*#__PURE__*/(0, _jsxRuntime.jsx)("span", {
    className: "nf-face",
    style: {
      backgroundPosition: [.5, 50, 99.5][id % 3] + '% ' + (id < 3 ? 1 : 99) + '%'
    }
  });
}
function HeroPick({
  hero,
  select,
  taken = [],
  busy
}) {
  const h = H[hero];
  return /*#__PURE__*/(0, _jsxRuntime.jsxs)(_jsxRuntime.Fragment, {
    children: [/*#__PURE__*/(0, _jsxRuntime.jsx)("div", {
      className: "nf-faces",
      children: H.map((c, i) => /*#__PURE__*/(0, _jsxRuntime.jsxs)("button", {
        type: "button",
        "aria-pressed": i === hero,
        disabled: busy || taken.includes(i),
        onClick: () => select(i),
        children: [/*#__PURE__*/(0, _jsxRuntime.jsx)(HeroName, {
          id: i
        }), c[0]]
      }, i))
    }), /*#__PURE__*/(0, _jsxRuntime.jsxs)("p", {
      className: "nf-ability",
      children: [/*#__PURE__*/(0, _jsxRuntime.jsxs)("b", {
        children: [h[0], " \xB7 ", h[1]]
      }), "\u3000", h[2], "\uFF0C", h[3], /*#__PURE__*/(0, _jsxRuntime.jsx)("br", {}), "\u5965\u4E49\u300C", h[4], "\u300D\u3000", [h[5] + ' 攻', h[6] && h[6] + ' 盾', h[7] && '回 ' + h[7] + ' 星', h[8] && '治疗 ' + h[8]].filter(Boolean).join(' · ')]
    })]
  });
}
function MultiOptions({
  values,
  selected,
  title,
  pick,
  describe
}) {
  return /*#__PURE__*/(0, _jsxRuntime.jsxs)(_jsxRuntime.Fragment, {
    children: [/*#__PURE__*/(0, _jsxRuntime.jsx)("div", {
      className: "nf-label",
      children: title
    }), /*#__PURE__*/(0, _jsxRuntime.jsx)("div", {
      className: "nf-options",
      children: values.map(x => /*#__PURE__*/(0, _jsxRuntime.jsx)("button", {
        type: "button",
        "aria-pressed": selected === x,
        onClick: () => pick(x),
        children: describe(x)
      }, String(x)))
    })]
  });
}
function Setup({
  opt,
  set
}) {
  const {
    versus: v,
    size,
    hero,
    diff,
    boss
  } = opt;
  return /*#__PURE__*/(0, _jsxRuntime.jsxs)("div", {
    className: "nf-setup",
    children: [/*#__PURE__*/(0, _jsxRuntime.jsx)(MultiOptions, {
      title: "\u73A9\u6CD5",
      values: [false, true],
      selected: v,
      pick: versus => set({
        ...opt,
        versus,
        size: versus ? Math.ceil(size / 2) * 2 : size
      }),
      describe: x => x ? '王座对决' : '合作远征'
    }), /*#__PURE__*/(0, _jsxRuntime.jsx)(MultiOptions, {
      title: v ? '对决阵型' : '英雄总数',
      values: v ? [2, 4, 6] : [2, 3, 4, 5, 6],
      selected: size,
      pick: size => set({
        ...opt,
        size
      }),
      describe: x => v ? x / 2 + 'v' + x / 2 : x + ' 人'
    }), !v && /*#__PURE__*/(0, _jsxRuntime.jsxs)(_jsxRuntime.Fragment, {
      children: [/*#__PURE__*/(0, _jsxRuntime.jsx)(MultiOptions, {
        title: "\u96BE\u5EA6",
        values: [0, 1, 2],
        selected: diff,
        pick: diff => set({
          ...opt,
          diff
        }),
        describe: x => F[x][0] + ' · ' + F[x][1] + ' 血'
      }), /*#__PURE__*/(0, _jsxRuntime.jsx)(MultiOptions, {
        title: "\u6700\u7EC8\u9996\u9886",
        values: [-1, 15, 16, 17],
        selected: boss,
        pick: boss => set({
          ...opt,
          boss
        }),
        describe: x => x < 0 ? '随机' : M[x][0]
      })]
    }), /*#__PURE__*/(0, _jsxRuntime.jsx)("div", {
      className: "nf-label",
      children: "\u4F60\u7684\u82F1\u96C4"
    }), /*#__PURE__*/(0, _jsxRuntime.jsx)(HeroPick, {
      hero: hero,
      select: hero => set({
        ...opt,
        hero
      })
    }), /*#__PURE__*/(0, _jsxRuntime.jsxs)("p", {
      className: "hint",
      children: [v ? '按加入顺序，奇数席赤队、偶数席蓝队。' : '房主选路，每位玩家操控一位英雄。', "\u597D\u53CB\u623F\u81F3\u5C11\u4E24\u4EBA\uFF0C\u5F00\u5C40\u65F6\u7A7A\u4F4D\u7531\u7535\u8111\u8865\u9F50\u3002"]
    }), location.protocol === 'file:' && /*#__PURE__*/(0, _jsxRuntime.jsx)("p", {
      className: "hint",
      children: "\u8054\u673A\u9700\u8981\u4F7F\u7528\u90E8\u7F72\u540E\u7684 HTTPS \u7F51\u5740\u3002\u73B0\u5728\u53EF\u70B9\u51FB\u4E0B\u65B9\u6309\u94AE\u8FDB\u5165\u5355\u4EBA\u6A21\u5F0F\u3002"
    }), window.nfOrigin && /*#__PURE__*/(0, _jsxRuntime.jsx)("button", {
      type: "button",
      className: "btn outline small",
      onClick: directLine,
      children: "\u5207\u6362\u76F4\u8FDE\u7EBF\u8DEF\u5E76\u8FD4\u56DE\u5927\u5385"
    })]
  });
}
function Chat({
  r,
  run,
  busy
}) {
  const [text, write] = useState('');
  const last = r.messages.at(-1),
    name = m => r.players.find(p => p.id === m.from)?.name || '访客';
  return /*#__PURE__*/(0, _jsxRuntime.jsxs)("details", {
    className: "nf-chat",
    children: [/*#__PURE__*/(0, _jsxRuntime.jsxs)("summary", {
      children: ["\u961F\u4F0D\u4EA4\u6D41", last ? '　' + name(last) + ' · ' + last.text.slice(0, 22) : '　发给全桌']
    }), /*#__PURE__*/(0, _jsxRuntime.jsxs)("form", {
      onSubmit: async e => {
        e.preventDefault();
        if (text.trim() && (await run('chat', {
          text: text.trim()
        }))) write('');
      },
      children: [/*#__PURE__*/(0, _jsxRuntime.jsx)("input", {
        "aria-label": "\u5168\u684C\u6D88\u606F",
        maxLength: 200,
        placeholder: r.story === shipId ? "报个重量，真假随你…" : r.story === bellId ? "讨论证词或路线…" : "讨论路线或指令…",
        value: text,
        onChange: e => write(e.target.value)
      }), /*#__PURE__*/(0, _jsxRuntime.jsx)("button", {
        type: "submit",
        className: "btn outline small",
        disabled: busy || !text.trim(),
        children: "\u53D1\u9001"
      })]
    }), [...r.messages].reverse().map(m => /*#__PURE__*/(0, _jsxRuntime.jsxs)("p", {
      children: [/*#__PURE__*/(0, _jsxRuntime.jsx)("b", {
        children: name(m)
      }), "\u3000", m.text]
    }, m.id))]
  });
}
function Room({
  r,
  action,
  notify,
  busy,
  home
}) {
  const b = r.star,
    host = r.me === r.host,
    me = r.players.find(p => p.id === r.me),
    waiting = r.players.some(p => p.id !== r.host && !p.ready),
    s = b.s;
  const run = (op, o = {}) => action(op, {
    tick: b.tick,
    ...o
  });
  const send = (op, data) => {
    if (op === 'next' && waiting && !confirm('还有好友没点准备。现在继续？可在战报里查看结算。')) return;
    run(op, data);
  };
  async function invite() {
    const url = new URL(location.href);
    url.search = '?room=' + r.code;
    url.hash = 'cloud=direct';
    try {
      await navigator.clipboard.writeText(url.href);
      notify('已复制邀请链接');
    } catch {
      prompt('请复制邀请链接', url.href);
    }
  }
  const able = r.players.length >= 2 && !waiting;
  const state = p => !p.online ? '掉线' : r.phase === 2 ? p.locked ? '已锁定' : '选招中' : p.id === r.host ? '房主' : p.ready ? '已准备' : '';
  return /*#__PURE__*/(0, _jsxRuntime.jsxs)("div", {
    className: "nf-net",
    children: [/*#__PURE__*/(0, _jsxRuntime.jsxs)("div", {
      className: "wrap nf-box",
      children: [/*#__PURE__*/(0, _jsxRuntime.jsxs)("div", {
        className: "nf-roomtitle",
        children: [/*#__PURE__*/(0, _jsxRuntime.jsxs)("div", {
          children: [/*#__PURE__*/(0, _jsxRuntime.jsxs)("small", {
            children: ["\u661F\u51A0\u8FDC\u5F81\u3000/\u3000\u623F\u95F4 ", r.code]
          }), /*#__PURE__*/(0, _jsxRuntime.jsxs)("h2", {
            children: [mode(b), "\u3000", /*#__PURE__*/(0, _jsxRuntime.jsx)("em", {
              children: b.v ? b.size / 2 + 'v' + b.size / 2 : F[b.d][0] + ' · ' + b.size + ' 位英雄'
            })]
          })]
        }), !r.phase ? /*#__PURE__*/(0, _jsxRuntime.jsx)("button", {
          className: "btn outline small",
          onClick: invite,
          children: "\u590D\u5236\u9080\u8BF7\u94FE\u63A5"
        }) : /*#__PURE__*/(0, _jsxRuntime.jsxs)("span", {
          children: ["P", me.position + 1, " \xB7 ", H[me.role][0], "\u3000", loading[r.phase]]
        })]
      }), /*#__PURE__*/(0, _jsxRuntime.jsx)("div", {
        className: "nf-party",
        children: [...r.players].sort((a, b) => a.position - b.position).map(p => /*#__PURE__*/(0, _jsxRuntime.jsxs)("div", {
          className: p === me ? 'self' : '',
          children: [/*#__PURE__*/(0, _jsxRuntime.jsx)(HeroName, {
            id: p.role
          }), /*#__PURE__*/(0, _jsxRuntime.jsxs)("div", {
            children: [/*#__PURE__*/(0, _jsxRuntime.jsxs)("b", {
              className: b.v ? p.position % 2 ? 'blue' : 'red' : '',
              children: ["P", p.position + 1, " ", H[p.role][0], p === me ? ' · 我' : '']
            }), /*#__PURE__*/(0, _jsxRuntime.jsxs)("small", {
              children: [p.name, "\u3000", state(p)]
            })]
          }), host && !r.phase && p !== me && /*#__PURE__*/(0, _jsxRuntime.jsx)("button", {
            className: "nf-cut",
            disabled: busy,
            onClick: () => confirm('移出这位玩家？') && run('kick', {
              target: p.id
            }),
            children: "\u79FB\u51FA"
          })]
        }, p.id))
      }), r.players.some(p => !p.online) && /*#__PURE__*/(0, _jsxRuntime.jsx)("p", {
        children: "\u79BB\u7EBF\u7684\u73A9\u5BB6\u53EF\u7528\u539F\u6D4F\u89C8\u5668\u4ECE\u300C\u5BF9\u5C40\u8BB0\u5F55\u300D\u91CD\u8FDB\u3002"
      }), !r.phase ? /*#__PURE__*/(0, _jsxRuntime.jsxs)("div", {
        className: "nf-lounge",
        children: [/*#__PURE__*/(0, _jsxRuntime.jsx)(HeroPick, {
          hero: me.role,
          select: index => run('seat', {
            index
          }),
          busy: busy,
          taken: r.players.filter(p => p !== me).map(p => p.role)
        }), /*#__PURE__*/(0, _jsxRuntime.jsxs)("p", {
          children: ["\u5DF2\u5165\u5EA7 ", r.players.length, " / ", b.size, "\u3000", b.v ? '奇数席赤队，偶数席蓝队。' : '先讨论路线，由房主选定。', "\u5F00\u573A\u540E\u4E0D\u80FD\u518D\u52A0\u5165\uFF0C\u7A7A\u4F4D\u7531\u7535\u8111\u8865\u9F50\u3002\u6362\u82F1\u96C4\u540E\u9700\u91CD\u65B0\u51C6\u5907\u3002"]
        }), /*#__PURE__*/(0, _jsxRuntime.jsxs)("div", {
          className: "ctas",
          children: [host ? /*#__PURE__*/(0, _jsxRuntime.jsx)("button", {
            className: "btn primary",
            disabled: busy || !able,
            onClick: () => (r.players.length === b.size || confirm('剩余 ' + (b.size - r.players.length) + ' 席由电脑补齐，确认出发？')) && run('start'),
            children: "\u5F00\u59CB\u6E38\u620F"
          }) : /*#__PURE__*/(0, _jsxRuntime.jsx)("button", {
            className: "btn primary",
            disabled: busy,
            onClick: () => run('ready'),
            children: me.ready ? '取消准备' : '准备好了'
          }), /*#__PURE__*/(0, _jsxRuntime.jsx)("button", {
            className: "btn outline",
            disabled: busy || host && r.players.length > 1,
            onClick: () => confirm('退出房间并释放席位？') && run('leave'),
            children: "\u9000\u51FA\u623F\u95F4"
          })]
        })]
      }) : null, r.phase === 3 && /*#__PURE__*/(0, _jsxRuntime.jsx)("div", {
        className: "nf-proceed",
        children: host ? /*#__PURE__*/(0, _jsxRuntime.jsx)("span", {
          children: waiting ? '等队友查看战报，房主可在下方推进。' : '全员已准备，可推进。'
        }) : /*#__PURE__*/(0, _jsxRuntime.jsx)("button", {
          className: "btn outline small",
          disabled: busy,
          onClick: () => run('ready'),
          children: me.ready ? '取消准备' : '看完了，准备继续'
        })
      }), r.phase === 4 && /*#__PURE__*/(0, _jsxRuntime.jsx)("p", {
        children: s.order[0] === me.position ? '轮到你了，请在下方选择。' : '正在等待 P' + (s.order[0] + 1) + ' 选择。'
      }), r.phase === 5 ? /*#__PURE__*/(0, _jsxRuntime.jsxs)("div", {
        className: "nf-proceed",
        children: [host ? /*#__PURE__*/(0, _jsxRuntime.jsxs)(_jsxRuntime.Fragment, {
          children: [/*#__PURE__*/(0, _jsxRuntime.jsx)("button", {
            className: "btn primary small",
            disabled: waiting || busy,
            onClick: () => run('again'),
            children: "\u540C\u5C40\u91CD\u8BD5"
          }), b.v && /*#__PURE__*/(0, _jsxRuntime.jsx)("button", {
            className: "btn outline small",
            disabled: waiting || busy,
            onClick: () => run('again', {
              swap: true
            }),
            children: "\u6362\u8FB9\u518D\u6218"
          }), waiting && /*#__PURE__*/(0, _jsxRuntime.jsx)("span", {
            children: "\u7B49\u5F85\u597D\u53CB\u540C\u610F\u518D\u6218"
          })]
        }) : /*#__PURE__*/(0, _jsxRuntime.jsx)("button", {
          className: "btn primary small",
          disabled: busy,
          onClick: () => run('ready'),
          children: me.ready ? '取消准备' : '同意再战'
        }), /*#__PURE__*/(0, _jsxRuntime.jsx)("button", {
          className: "btn outline small",
          onClick: home,
          children: "\u56DE\u5927\u5385\u6362\u684C"
        })]
      }) : /*#__PURE__*/(0, _jsxRuntime.jsx)(Chat, {
        r,
        run,
        busy
      })]
    }), s && /*#__PURE__*/(0, _jsxRuntime.jsx)(Surface, {
      id: starId,
      online: {
        position: me.position,
        host,
        dispatch: send,
        s,
        tick: b.tick
      }
    })]
  });
}
function Links({
  go
}) {
  return /*#__PURE__*/(0, _jsxRuntime.jsxs)("div", {
    className: "nf-links",
    children: [/*#__PURE__*/(0, _jsxRuntime.jsxs)("button", {
      onClick: () => go(3),
      children: ["\u684C\u6E38 ", /*#__PURE__*/(0, _jsxRuntime.jsx)("b", {
        children: NightCatalog.board.length
      }), "\u3000\u203A"]
    }), /*#__PURE__*/(0, _jsxRuntime.jsxs)("button", {
      onClick: () => go(4),
      children: ["\u5267\u672C\u6740 ", /*#__PURE__*/(0, _jsxRuntime.jsx)("b", {
        children: NightCatalog.mystery.length
      }), "\u3000\u203A"]
    })]
  });
}
const BJ = NightBell.D,
  insight = ['初行', '标准', '险途'];
const volume = i => i < 0 ? '随机一卷' : BJ.arcs[i][0];
function BellFace({
  i
}) {
  return /*#__PURE__*/(0, _jsxRuntime.jsx)("span", {
    "aria-hidden": "true",
    className: "nf-face nf-scrollface",
    style: {
      backgroundPosition: i % 3 * 50 + '% ' + (i < 3 ? 0 : 100) + '%'
    }
  });
}
function BellPick({
  hero,
  select,
  taken = [],
  busy = false
}) {
  const h = BJ.heroes[hero];
  return /*#__PURE__*/(0, _jsxRuntime.jsxs)(_jsxRuntime.Fragment, {
    children: [/*#__PURE__*/(0, _jsxRuntime.jsx)("div", {
      className: "nf-faces",
      children: BJ.heroes.map(([name], i) => /*#__PURE__*/(0, _jsxRuntime.jsxs)("button", {
        type: "button",
        disabled: busy || taken.includes(i),
        "aria-pressed": hero === i,
        onClick: () => select(i),
        children: [/*#__PURE__*/(0, _jsxRuntime.jsx)(BellFace, {
          i: i
        }), name]
      }, i))
    }), /*#__PURE__*/(0, _jsxRuntime.jsxs)("p", {
      className: "nf-ability",
      children: [/*#__PURE__*/(0, _jsxRuntime.jsxs)("b", {
        children: [h[1], " \xB7 ", h[0]]
      }), "\u3000\u6B66 ", h[2][0], "\u3000\u5DE7 ", h[2][1], "\u3000\u5FC3 ", h[2][2], /*#__PURE__*/(0, _jsxRuntime.jsx)("br", {}), "\u300C", h[3], "\u300D"]
    })]
  });
}
function ExtraSetup({
  id,
  opt,
  set
}) {
  const bell = id === bellId,
    {
      hero,
      size,
      diff,
      arc,
      boon,
      gift
    } = opt;
  const change = v => set({
    ...opt,
    ...v
  });
  const keys = bell ? bellKeys() : [true];
  return /*#__PURE__*/(0, _jsxRuntime.jsxs)("div", {
    className: "nf-setup",
    children: [/*#__PURE__*/(0, _jsxRuntime.jsx)(MultiOptions, {
      title: bell ? '房间人数上限' : '船员总数（含电脑）',
      values: [2, 3, 4, 5, 6],
      selected: size,
      pick: size => change({
        size
      }),
      describe: x => x + ' 人'
    }), bell ? /*#__PURE__*/(0, _jsxRuntime.jsxs)(_jsxRuntime.Fragment, {
      children: [/*#__PURE__*/(0, _jsxRuntime.jsx)(MultiOptions, {
        title: "\u5F00\u7BC7",
        selected: arc,
        values: [-1, 0, 1, 2],
        pick: arc => change({
          arc
        }),
        describe: volume
      }), /*#__PURE__*/(0, _jsxRuntime.jsx)("p", {
        className: "hint",
        children: arc < 0 ? '开场时从三卷中抽取一卷。' : BJ.arcs[arc][1]
      }), /*#__PURE__*/(0, _jsxRuntime.jsx)(MultiOptions, {
        title: "\u9669\u5EA6",
        selected: diff,
        values: [0, 1, 2],
        pick: diff => change({
          diff
        }),
        describe: i => insight[i]
      }), keys.some((x, i) => i && x) && /*#__PURE__*/(0, _jsxRuntime.jsxs)(_jsxRuntime.Fragment, {
        children: [/*#__PURE__*/(0, _jsxRuntime.jsx)(MultiOptions, {
          title: "\u623F\u4E3B\u53EF\u5E26\u4E00\u9879\u5168\u961F\u9057\u8D60",
          values: seq(4).filter(i => keys[i]),
          selected: boon,
          pick: boon => change({
            boon
          }),
          describe: i => BJ.boons[i][0]
        }), boon > 0 && /*#__PURE__*/(0, _jsxRuntime.jsx)("p", {
          className: "hint",
          children: BJ.boons[boon][2]
        }), boon === 2 && /*#__PURE__*/(0, _jsxRuntime.jsx)(MultiOptions, {
          title: "\u5F00\u5C40\u5B9D\u7269",
          selected: gift,
          values: seq(9),
          pick: gift => change({
            gift
          }),
          describe: i => BJ.items[i][0]
        })]
      }), /*#__PURE__*/(0, _jsxRuntime.jsx)("div", {
        className: "nf-label",
        children: "\u4F60\u7684\u89D2\u8272"
      }), /*#__PURE__*/(0, _jsxRuntime.jsx)(BellPick, {
        hero: hero,
        select: hero => change({
          hero
        })
      }), /*#__PURE__*/(0, _jsxRuntime.jsx)("p", {
        className: "hint",
        children: "\u81F3\u5C11\u4E24\u4EBA\u5165\u573A\uFF0C\u6BCF\u4EBA\u4E00\u89D2\u3002\u6309\u5230\u573A\u987A\u5E8F\u8F6E\u6D41\u9886\u961F\uFF0C\u5404\u81EA\u5728\u81EA\u5DF1\u7684\u8BBE\u5907\u4E0A\u8BFB\u5BC6\u5377\u3001\u8BB0\u6848\u724D\u3001\u6295\u7968\u3002"
      })]
    }) : /*#__PURE__*/(0, _jsxRuntime.jsxs)("p", {
      className: "hint",
      children: ["\u81F3\u5C11\u4E24\u4F4D\u771F\u4EBA\u3002", size < 4 ? '四趟共 16 轮' : '三趟共 12 轮', "\uFF0C\u6BCF\u8D9F\u6536\u56DE\u624B\u724C\u548C\u65D7\u3002\u7A7A\u4F4D\u7531\u7535\u8111\u8865\u9F50\uFF0C\u7535\u8111\u5728\u771F\u4EBA\u51FA\u724C\u524D\u505A\u51B3\u5B9A\u3002"]
    }), location.protocol === 'file:' && /*#__PURE__*/(0, _jsxRuntime.jsx)("p", {
      className: "hint",
      children: "\u8054\u673A\u65F6\u8BF7\u4F7F\u7528\u90E8\u7F72\u540E\u7684 HTTPS \u7F51\u5740\u3002"
    }), window.nfOrigin && /*#__PURE__*/(0, _jsxRuntime.jsx)("button", {
      type: "button",
      className: "btn outline small",
      onClick: directLine,
      children: "\u5207\u6362\u76F4\u8FDE\u7EBF\u8DEF\u5E76\u8FD4\u56DE\u5927\u5385"
    })]
  });
}
function ExtraRoom({
  r,
  action,
  notify,
  busy,
  home
}) {
  const b = r.extra,
    {
      bell,
      s,
      lead,
      tie,
      allowed
    } = b,
    host = r.host === r.me,
    me = r.players.find(p => p.id === r.me),
    others = r.players.filter(p => p.id !== r.host);
  const wait = others.some(p => !p.ready),
    n = r.players.length,
    start = n >= 2 && !wait;
  const run = (op, extra = {}) => action(op, {
    tick: b.tick,
    ...extra
  });
  const invite = async () => {
    const u = new URL(location.href);
    u.search = '?room=' + r.code;
    u.hash = 'cloud=direct';
    try {
      await navigator.clipboard.writeText(u.href);
      notify('邀请链接已复制');
    } catch {
      prompt('请复制邀请链接', u.href);
    }
  };
  const ballot = bell && ['vote', 'trial'].includes(s?.phase) && !tie;
  const secret = ballot || !bell && ['pick', 'flags'].includes(s?.stage);
  const current = bell ? tie ? '裁决平票' : s?.phase === 'lv' ? '精进' : '领队' : '';
  const status = p => !p.online ? '已离线' : !r.phase || r.phase === 5 ? p.id === r.host ? '房主' : p.ready ? '已准备' : '等待准备' : secret ? p.locked ? '已锁定' : '选择中' : bell ? lead === p.position ? current : '' : p.id === r.host ? '房主' : '';
  const title = bell ? volume(s?.arc ?? b.arc) + ' · ' + insight[b.diff] : b.size + ' 人船 · ' + extraTitles(r.story)[r.phase];
  const hint = secret ? me.locked ? '已锁定，等其他人完成。' : ballot ? '请在下方独立提交选票。' : s.stage === 'pick' ? '请暗扣一张牌。' : '要用掉本趟的加倍旗吗？' : bell ? me.position === lead ? '轮到你' + (tie ? '裁定同票。' : s?.phase === 'lv' ? '升级。' : '领队。') : '等待 ' + r.players[lead].name + ' ' + current + '。' : host ? '由你推进本轮。' : '等房主推进。';
  return /*#__PURE__*/(0, _jsxRuntime.jsxs)("div", {
    className: 'nf-net nf-' + (bell ? 'ink' : 'sea'),
    children: [/*#__PURE__*/(0, _jsxRuntime.jsxs)("div", {
      className: "wrap nf-box",
      children: [/*#__PURE__*/(0, _jsxRuntime.jsxs)("div", {
        className: "nf-roomtitle",
        children: [/*#__PURE__*/(0, _jsxRuntime.jsxs)("div", {
          children: [/*#__PURE__*/(0, _jsxRuntime.jsxs)("small", {
            children: [de[r.story].title, "\u3000/\u3000\u623F\u95F4 ", r.code]
          }), /*#__PURE__*/(0, _jsxRuntime.jsx)("h2", {
            children: title
          })]
        }), !s ? /*#__PURE__*/(0, _jsxRuntime.jsx)("button", {
          className: "btn outline small",
          onClick: invite,
          children: "\u590D\u5236\u9080\u8BF7\u94FE\u63A5"
        }) : /*#__PURE__*/(0, _jsxRuntime.jsx)("span", {
          children: r.phase === 5 ? '本局结束' : hint
        })]
      }), /*#__PURE__*/(0, _jsxRuntime.jsx)("div", {
        className: "nf-party",
        children: r.players.map(p => /*#__PURE__*/(0, _jsxRuntime.jsxs)("div", {
          className: p === me ? 'self' : '',
          children: [bell && /*#__PURE__*/(0, _jsxRuntime.jsx)(BellFace, {
            i: p.role
          }), /*#__PURE__*/(0, _jsxRuntime.jsxs)("div", {
            children: [/*#__PURE__*/(0, _jsxRuntime.jsxs)("b", {
              children: ["P", p.position + 1, " ", bell ? BJ.heroes[p.role][0] : p.name, p === me ? ' · 我' : '']
            }), /*#__PURE__*/(0, _jsxRuntime.jsxs)("small", {
              children: [bell ? p.name + '　' : '', status(p)]
            })]
          }), host && !s && p !== me && /*#__PURE__*/(0, _jsxRuntime.jsx)("button", {
            className: "nf-cut",
            disabled: busy,
            onClick: () => confirm('移出这位玩家？') && run('kick', {
              target: p.id
            }),
            children: "\u79FB\u51FA"
          })]
        }, p.id))
      }), r.players.some(p => !p.online) && /*#__PURE__*/(0, _jsxRuntime.jsx)("p", {
        children: "\u79BB\u7EBF\u73A9\u5BB6\u53EF\u4ECE\u539F\u6D4F\u89C8\u5668\u7684\u300C\u5BF9\u5C40\u8BB0\u5F55\u300D\u91CD\u8FDB\u3002"
      }), !s && /*#__PURE__*/(0, _jsxRuntime.jsxs)("div", {
        className: "nf-lounge",
        children: [bell && /*#__PURE__*/(0, _jsxRuntime.jsx)(BellPick, {
          hero: me.role,
          select: index => run('seat', {
            index
          }),
          busy: busy,
          taken: r.players.filter(p => p !== me).map(p => p.role)
        }), /*#__PURE__*/(0, _jsxRuntime.jsxs)("p", {
          children: ["\u5DF2\u5165\u5EA7 ", n, " / ", b.size, "\u3000\u81F3\u5C11\u4E24\u4F4D\u771F\u4EBA\uFF0C\u5F00\u573A\u540E\u4E0D\u80FD\u52A0\u5165\u3002", bell ? '换角后需重新准备。' + (b.boon ? '全队遗赠 · ' + BJ.boons[b.boon][0] + (b.boon === 2 ? ' · ' + BJ.items[b.gift][0] : '') : '') : '空位将由电脑补齐。']
        }), /*#__PURE__*/(0, _jsxRuntime.jsxs)("div", {
          className: "ctas",
          children: [host ? /*#__PURE__*/(0, _jsxRuntime.jsx)("button", {
            className: "btn primary",
            disabled: busy || !start,
            onClick: () => (n === b.size || confirm(bell ? '以当前 ' + n + ' 人开始查案？' : '还有 ' + (b.size - n) + ' 席由电脑补齐，确认开船？')) && run('start'),
            children: bell ? '开始查案' : '全员上船'
          }) : /*#__PURE__*/(0, _jsxRuntime.jsx)("button", {
            className: "btn primary",
            disabled: busy,
            onClick: () => run('ready'),
            children: me.ready ? '取消准备' : '准备好了'
          }), /*#__PURE__*/(0, _jsxRuntime.jsx)("button", {
            className: "btn outline",
            disabled: busy || host && n > 1,
            onClick: () => confirm('退出并释放席位？') && run('leave'),
            children: "\u9000\u51FA\u623F\u95F4"
          })]
        })]
      }), r.phase === 5 ? /*#__PURE__*/(0, _jsxRuntime.jsxs)("div", {
        className: "nf-proceed",
        children: [host ? /*#__PURE__*/(0, _jsxRuntime.jsxs)(_jsxRuntime.Fragment, {
          children: [/*#__PURE__*/(0, _jsxRuntime.jsx)("button", {
            className: "btn primary small",
            disabled: busy || wait,
            onClick: () => run('again'),
            children: "\u518D\u6765\u4E00\u5C40"
          }), wait && /*#__PURE__*/(0, _jsxRuntime.jsx)("span", {
            children: "\u7B49\u5F85\u5176\u4ED6\u4EBA\u540C\u610F"
          })]
        }) : /*#__PURE__*/(0, _jsxRuntime.jsx)("button", {
          className: "btn primary small",
          disabled: busy,
          onClick: () => run('ready'),
          children: me.ready ? '取消准备' : '同意再战'
        }), /*#__PURE__*/(0, _jsxRuntime.jsx)("button", {
          className: "btn outline small",
          onClick: home,
          children: "\u56DE\u5927\u5385"
        })]
      }) : /*#__PURE__*/(0, _jsxRuntime.jsx)(Chat, {
        r,
        run,
        busy
      })]
    }), s && /*#__PURE__*/(0, _jsxRuntime.jsx)(Surface, {
      id: r.story,
      online: {
        position: me.position,
        host,
        locked: me.locked,
        allowed,
        tie,
        s,
        tick: b.tick,
        key: [r.code, r.started, b.match, me.id].join('.'),
        dispatch: (cmd, data) => run('move', {
          cmd,
          ...data
        })
      }
    }, b.match)]
  });
}

return {bellId,shipId,isExtra,extraInit,extraOp,extraView,extraAvailable,ExtraRoom,ExtraSetup,extraTitles,starId,loading,available,initRoom,operate,view,Local,Records,LocalCtas,Room,Setup,readLocal,Details,Links}
};
