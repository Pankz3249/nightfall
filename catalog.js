/*
 * 夜幕剧社的上架登记表（下一位维护者或 AI 请先读 AGENTS.md）。
 * 顺序就是首次加入顺序，由旧到新。每次上新只在 entries 末尾追加一项。
 * 旧位置同时是存档编号，禁止排序、插入、删除。更新旧游戏无需移动。
 * 首页轮播与最新卡片都读同一份 latest，永远跨分类只取最新五款。
 * 下架用 hidden:true 保留原位。目录、收藏和历史各自独立，不能套用首页限制。
 */
(function(global){
  'use strict';
  const HOME_LIMIT = 5;
  // bgm 决定自动模式的首曲。欢乐作品用四首聚会曲之一，悬疑作品用 fog。
  const entries = [
    {id:'manor',kind:'mystery'},
    {id:'bride',kind:'mystery'},
    {id:'train',kind:'mystery'},
    {id:'city',kind:'mystery'},
    {id:'tower',kind:'mystery'},
    {id:'goose',bgm:'feast',kind:'mystery'},
    {id:'noise',kind:'mystery'},
    {id:'paw',bgm:'paw',kind:'board',pdf:'./paw-print.pdf'},
    {id:'tide',bgm:'fog',kind:'board',local:true,room:false,pdf:'./tables/tide.pdf',
      title:'潮线以下',genre:'生存构筑',era:'洪水之城',level:'进阶',min:1,max:1,span:'九天九夜',
      cast:['梁铮','江茴','沈淮','宋芦'],tagline:'第九夜，海水会漫过避难所。你还欠人一个承诺。',
      intro:'带一位幸存者走过三个街区。每个清晨翻开天气和两处地点，在搜集食物、搭建营地和兑现承诺之间做选择。入夜后，你的决定会在第二天清晨带来回声。',solo:'单人冒险',saveKey:'belowtide-v123'},
    {id:'crown',bgm:'crown',kind:'board',local:true,room:true,pdf:'./tables/crown.pdf',
      title:'星冠远征',genre:'像素冒险',era:'星冠王国',level:'入门',min:1,max:6,span:'双模式',
      cast:['国王','王子','公主','骑士','游侠','法师'],tagline:'四张指令，六位英雄。结伴讨伐首领，或分队争夺王冠。',
      intro:'在合作远征里，和队友读懂怪兽的下一招，穿过草原、古堡与遗迹。也可以走进竞技场，来一场 1 对 1、2 对 2 或 3 对 3 的王座对决。暗选指令，同时亮牌，升级时挑选装备与职业。',solo:'单人 / 电脑',saveKey:'scrown.rpg.1'},
    {id:'bell',bgm:'fog',kind:'mystery',local:true,room:true,pdf:'./tables/bell.pdf',storyPdf:'./tables/bell-story.pdf',
      title:'悬京·第十三响',genre:'合作跑团',era:'悬城',level:'烧脑',min:1,max:6,span:'三卷六幕',
      cast:['裴烬','温蘅','鲁七','岑雪','燕回','顾白'],tagline:'司钟使死在密室里。他手中的六封讣告，落款都是明天。',
      intro:'悬城之上，六名旧日学徒应约而来。任选一卷，沿九座地标调查。掷骰失手时，点灯补救，还是冒着城破的风险取证？每一幕都有一场决战和一次议事。六幕之后，向钟心交出三项指认。',solo:'单人查案',saveKey:'xuanjing13.v1g'},
    {id:'ship',bgm:'ship',kind:'board',local:true,room:true,pdf:'./tables/ship.pdf',
      title:'这船要翻！',genre:'欢乐博弈',era:'海上聚会',level:'入门',min:2,max:6,span:'约20分钟',
      cast:['蹭大户','摸条鱼','拎钱袋','抱宝箱','扛金炮','拍翻船'],tagline:'说好每人只带一条鱼，谁往船上搬了一门金炮？',
      intro:'船长报出限重，船员各自暗扣一张行动牌。有人靠搬货赚分，有人巴不得拍下全员落水的一刻。每趟只有一面加倍旗，押对了连海况奖励也能翻倍。',solo:'和电脑玩',saveKey:'tipsyboat.v1'}
  ];
  function index(rows) {
    const seen=new Set();
    rows.forEach(item=>{
      if (!item.id || seen.has(item.id) || !['board','mystery'].includes(item.kind)) throw Error('登记表的编号或分类有误 '+item.id);
      seen.add(item.id)
    });
    const all=rows.map((_,i)=>i).filter(i=>!rows[i].hidden).reverse();
    const inKind=k=>all.filter(i=>rows[i].kind===k);
    return {all,latest:all.slice(0,HOME_LIMIT),board:inKind('board'),mystery:inKind('mystery'),
      hostable:all.filter(i=>rows[i].room!==false),local:all.filter(i=>rows[i].local)};
  }
  function build(original){
    const rows=entries.map((item,id)=>{
      const base=original[id];
      if ((base&&base.id!==item.id)||(!base&&!item.title)) throw Error('不存在的游戏或旧编号发生变化 '+item.id);
      return Object.freeze({...base,...item});
    });
    if (original.length>rows.length) throw Error('请在 catalog.js 登记新游戏');
    return Object.freeze(rows)
  }
  global.NightCatalog=Object.freeze({entries,build,index,HOME_LIMIT,...index(entries)});
})(globalThis);
