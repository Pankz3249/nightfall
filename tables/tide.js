globalThis.NightTide=(()=>{

'use strict';
const D={
 "districts": [
  [
   "老港",
   "潮汐表",
   "粮和燃料丰富。旧路能带回成对补给。",
   "熬鱼油",
   "粮-1 燃+2"
  ],
  [
   "白塔医院",
   "药品柜",
   "药多，能保住体力。先想好今晚吃什么。",
   "值急诊",
   "药-1 体+2 志+2"
  ],
  [
   "南线车场",
   "工棚",
   "材料充裕。建造和修船的好去处。",
   "烧废料",
   "料-1 燃+2"
  ],
  [
   "四号里",
   "灶台",
   "粮与意志充足。用建材就能搭伙吃饭。",
   "搭伙",
   "料-1 粮+2"
  ],
  [
   "北山台",
   "天线",
   "旧路补燃料和意志，还能提前听见夜里的事。",
   "守听",
   "燃+1"
  ]
 ],
 "people": [
  [
   "梁铮",
   "船厂钳工",
   "我能把它焊回去。至于还能开多远，别问我。",
   "每座设施少花 1 料。开局额外获得 1 料。"
  ],
  [
   "江茴",
   "夜班护士",
   "撤退车走的那天，我还欠人家一次换药。",
   "开局额外获得 1 药。每次选夜事 A，再回 1 体。"
  ],
  [
   "沈淮",
   "报务员",
   "他们还在重复一个地址。我曾在那里上学。",
   "清晨就能看今夜夜事。深入侦察地点再回 1 志。"
  ],
  [
   "宋芦",
   "渡船人",
   "水里那条路，我闭着眼也走了二十年。",
   "每天首个浅搜，奇数日多得 1 粮，偶数日多得 1 燃。"
  ]
 ],
 "goals": [
  [
   "最后一班船",
   "灰鲸号搁在楼顶。第九夜，水才够深。",
   "修船 3 次。每天限 1 次，每次打出 1 张手牌并付 2 料和 1 燃。",
   "船底擦过旧校门时，响了一声。你以为是下课铃。",
   "修船",
   "料-2 燃-1",
   3
  ],
  [
   "失踪者名册",
   "名字散在三处街区。找到他们最后停留的地方。",
   "每个入局街区各深入至少 2 次，且终局意志至少 5。",
   "你把名字一个个念完。杂音里，一个声音答了声「到」。",
   "",
   "",
   0
  ],
  [
   "第十只碗",
   "避难所的长桌坐了九个人。门外还在敲。",
   "夜事选 A 至少 7 次，且结算第九夜后至少剩 3 粮。",
   "那只碗放了一整夜。天亮前，终于有人把它端了起来。",
   "",
   "",
   0
  ],
  [
   "堤顶灯火",
   "船队一直在外海绕圈。岸上必须亮起一盏灯。",
   "建成至少 3 座不同设施，且结算第九夜后至少剩 3 燃。",
   "一盏、两盏、三盏。海上的灯沿着你的光靠岸。",
   "",
   "",
   0
  ],
  [
   "临时病区",
   "他们腾空了礼堂。来不及挂上医院的牌子。",
   "送诊 4 次，每天限 1 次。每次打出 1 张手牌并付 1 药和 1 粮。终局体力至少 3。",
   "你靠在门上睡着了。醒来时，最后一张病床已经空了，被子叠得很整齐。",
   "送诊",
   "药-1 粮-1",
   4
  ]
 ],
 "weather": [
  [
   "薄霜",
   1,
   "今天没有额外限制。",
   "铁栏杆上结了一层白毛。"
  ],
  [
   "浊浪",
   2,
   "每次深入额外失去 1 体。",
   "海水把碎玻璃送上三楼。"
  ],
  [
   "停电",
   1,
   "今天不能建造设施。",
   "对岸最后一栋楼也暗了。"
  ],
  [
   "冻雨",
   2,
   "今天少抽 1 张手牌。",
   "湿透的外衣站在门边，像个人。"
  ],
  [
   "回南风",
   1,
   "今天多抽 1 张手牌。",
   "风带来了一点远处面包房的气味。"
  ],
  [
   "断桥",
   1,
   "每次深入额外失去 1 志。",
   "你又得从那间教室里穿过去。"
  ],
  [
   "北风",
   2,
   "今天每次浅搜额外得 1 料。",
   "铁皮、屋瓦，全刮到了脚边。"
  ],
  [
   "串频",
   1,
   "清晨就能看今夜的夜事。",
   "收音机的杂音里有说话声。"
  ],
  [
   "海雾",
   2,
   "每天首个深入只需任意 2 张牌。",
   "街道从地图上消失了。"
  ]
 ],
 "skills": [
  [
   "拆旧锁",
   0,
   "料+2",
   "旧钥匙也能当锉刀用。"
  ],
  [
   "劈门板",
   0,
   "燃+1",
   "最后烧掉的是门牌。"
  ],
  [
   "熬稠粥",
   0,
   "燃-1 粮+2",
   "用勺子划出分界线。"
  ],
  [
   "寻干粮",
   1,
   "粮+1",
   "保质期是上一个世界的事。"
  ],
  [
   "翻急救箱",
   1,
   "药+1",
   "里面还有一卷没拆的纱布。"
  ],
  [
   "沿堤拾荒",
   1,
   "体-1 料+1 燃+1",
   "别朝下看。"
  ],
  [
   "排队领粮",
   2,
   "志-1 粮+2",
   "从凌晨排到正午。"
  ],
  [
   "换灯油",
   2,
   "料-1 燃+2",
   "只收没生锈的。"
  ],
  [
   "报个平安",
   2,
   "志+1 体+1",
   "现在说这话还不算撒谎。"
  ]
 ],
 "facilities": [
  [
   "蓄热炉",
   "料-3 燃-1",
   "原本耗 2 燃的夜晚，改耗 1 燃。"
  ],
  [
   "菌床",
   "料-3 药-1",
   "第 4 至 9 夜也只耗 1 粮。"
  ],
  [
   "绳梯",
   "料-2",
   "深入时不再要求专长，仍需两张牌。"
  ],
  [
   "干铺位",
   "料-2 粮-1",
   "夜耗后若体力为 1 至 3，回 1 体。"
  ]
 ],
 "modes": [
  [
   "微光",
   [
    6,
    6,
    4,
    4,
    2,
    2
   ]
  ],
  [
   "守夜",
   [
    5,
    5,
    2,
    2,
    1,
    1
   ]
  ],
  [
   "沉没",
   [
    4,
    4,
    1,
    1,
    0,
    1
   ]
  ]
 ],
 "places": [
  [
   "搁浅渔船",
   0,
   "粮+1",
   "粮+2 体-1",
   "粮+2",
   "船舱里装的不是鱼，是岸上送来的罐头。"
  ],
  [
   "冷库",
   1,
   "粮+2",
   "药+1 燃+1 志-1",
   "粮+1 药+1",
   "停电前，守库人拿棉被裹住了冰块。"
  ],
  [
   "断臂吊机",
   0,
   "料+1",
   "燃+2 料+1 体-1",
   "料+1 燃+1",
   "爬梯顶端，半杯茶已冻成一块。"
  ],
  [
   "轮渡售票亭",
   2,
   "燃+1",
   "粮+1 志+1",
   "粮+1 燃+1",
   "窗口挂着一块牌子，写着往返。"
  ],
  [
   "油驳",
   1,
   "燃+2",
   "燃+2 志-1",
   "燃+2",
   "油面映着一片比天还黑的云。"
  ],
  [
   "防波堤",
   2,
   "粮+1",
   "燃+1 料+1",
   "粮+1 志+1",
   "值班人把备用钥匙留在第三块砖下。"
  ],
  [
   "碎窗药房",
   1,
   "药+1",
   "药+1 粮+1",
   "药+1 志+1",
   "玻璃柜早空了。你蹲下看柜底。"
  ],
  [
   "住院部",
   2,
   "粮+1",
   "药+1 体+1",
   "粮+1 体+1",
   "床头的橘子被人掰成八瓣。"
  ],
  [
   "化验室",
   0,
   "料+1",
   "药+2 志-1",
   "药+1 料+1",
   "抽屉里还压着没寄出的结果。"
  ],
  [
   "救护车",
   0,
   "燃+1",
   "药+1 燃+1",
   "燃+1 药+1",
   "司机的手套搭在方向盘上。"
  ],
  [
   "分诊帐篷",
   2,
   "药+1",
   "粮+1 志+2",
   "药+1 体+1",
   "条凳上留着一个给家属的位置。"
  ],
  [
   "疗养温室",
   1,
   "粮+1",
   "粮+1 药+1",
   "粮+1 药+1",
   "一小丛葱长得很好。有人一直在浇。"
  ],
  [
   "旧机头",
   0,
   "料+2",
   "燃+2 体-1",
   "燃+1 料+2",
   "司机的搪瓷杯卡在刹车下面。"
  ],
  [
   "检修地沟",
   1,
   "料+1",
   "燃+1 料+2 体-1",
   "料+2",
   "油泥上印着新鲜的靴印。"
  ],
  [
   "变电站",
   0,
   "料+2",
   "燃+1 料+1 志-1",
   "料+1 志+1",
   "变压器沉默了。你第一次听见海。"
  ],
  [
   "货运车皮",
   2,
   "粮+1",
   "粮+2 料+1 志-1",
   "粮+1 料+1",
   "空麻袋下面，还有一层没动过。"
  ],
  [
   "调车室",
   2,
   "燃+1",
   "料+2",
   "燃+2",
   "道岔杆上挂着两把饭盒钥匙。"
  ],
  [
   "下行隧道",
   1,
   "燃+1",
   "粮+1 料+1",
   "燃+1 粮+1",
   "白粉笔箭头一直通向站外。"
  ],
  [
   "晾衣场",
   1,
   "料+1",
   "燃+1 志+1",
   "燃+1 志+1",
   "风把衬衣的袖子吹成招手的样子。"
  ],
  [
   "公共厨房",
   2,
   "粮+2",
   "粮+1 志+1",
   "粮+2",
   "值日表一直排到了下个月。"
  ],
  [
   "老裁缝铺",
   0,
   "料+1",
   "药+1 料+1",
   "料+1 药+1",
   "缝纫机旁压着一件做了一半的棉袄。"
  ],
  [
   "背阴楼梯",
   1,
   "燃+1",
   "粮+1 药+1",
   "粮+1 燃+1",
   "每一层都贴着同一张寻人启事。"
  ],
  [
   "天台菜园",
   0,
   "粮+1",
   "粮+2",
   "粮+1 体+1",
   "塑料桶里的土，是人从楼下背上来的。"
  ],
  [
   "工人影院",
   2,
   "燃+1",
   "粮+1 志+2",
   "志+2 粮+1",
   "片尾字幕还留在放映员的笔记里。"
  ],
  [
   "转播铁塔",
   0,
   "料+1",
   "燃+1 料+2 体-1",
   "燃+1 料+1",
   "上到第六段梯子，整座城就在脚下。"
  ],
  [
   "直播间",
   2,
   "粮+1",
   "燃+1 志+1",
   "燃+1 志+2",
   "话筒旁边有一杯凉透的茶。"
  ],
  [
   "观测穹顶",
   1,
   "燃+1",
   "药+1 料+1",
   "药+1 燃+1",
   "望远镜一直指着城外的海。"
  ],
  [
   "磁带档案库",
   1,
   "料+1",
   "燃+2 志+1",
   "燃+2",
   "这些声音比说话的人活得更久。"
  ],
  [
   "山腰缆车",
   0,
   "燃+1",
   "粮+2 料+1 体-1",
   "粮+1 料+1",
   "车厢随风往返两米。只有两米。"
  ],
  [
   "人防站",
   2,
   "粮+1",
   "药+1 粮+1",
   "粮+1 志+1",
   "有人在墙角铺好了硬纸板。"
  ]
 ],
 "events": [
  [
   "船上的老人",
   "他不肯下船，只问有没有东西能补住船底的洞。",
   "替他补漏",
   "料-1",
   "粮+2",
   "门把上挂着两尾包在报纸里的鱼。",
   "拿走他的罐头",
   "粮+2 志-1",
   "志-1",
   "潮水退了，船不在原处。"
  ],
  [
   "水上哨声",
   "救生圈后面拖着一根长绳。远处有一声短促的哨响。",
   "下水拉绳",
   "体-2",
   "燃+2 志+1",
   "落水人带来了船上的煤油。",
   "割下绳索",
   "料+2 志-1",
   "志-1",
   "昨夜的哨声钻进了梦里。"
  ],
  [
   "半张相片",
   "一个人举着半张照片。另一半，恰好贴在你门后。",
   "点灯帮他找",
   "燃-1",
   "志+2 料+1",
   "墙上多了一张拼好的全家福。",
   "烧掉相框",
   "燃+1 志-1",
   "",
   "灰里有一小块没烧透的蓝天。"
  ],
  [
   "靠窗的床",
   "病人的手指一直敲着床栏。你听出他在要水。",
   "照料病人",
   "药-1",
   "志+2 粮+1",
   "床栏上搭着家属留下的面包。",
   "拿走床边的药",
   "药+2 志-2",
   "",
   "敲击声跟着你走过整条长廊。"
  ],
  [
   "接班的人",
   "夜班护士已经站着睡着了。她的手还扶着输液架。",
   "替她值班",
   "体-1 志-1",
   "药+2",
   "桌上留着两小包分好的药。",
   "搬走备用炉",
   "燃+2 志-1",
   "体-1",
   "没人替你看手上那道口子了。"
  ],
  [
   "最后一瓶",
   "两张处方，同一瓶药。药师问你还能不能凑出一份。",
   "补足药量",
   "药-1",
   "体+2 志+1",
   "药师替你换了绷带。",
   "留给自己",
   "体+2 志-2",
   "",
   "门外的长凳空了。"
  ],
  [
   "扳手的主人",
   "女工说那把扳手是厂里最后一把合尺寸的。",
   "还她工具",
   "料-1",
   "燃+2 料+1",
   "引擎响了。她给你留了两瓶油。",
   "拆掉工具车",
   "料+3 志-2",
   "",
   "她把空工具袋折得整整齐齐。"
  ],
  [
   "泄压阀",
   "蒸汽顺着管道灌进了地下宿舍。有人在里面拍门。",
   "关掉锅炉",
   "燃-1 体-1",
   "粮+2 志+1",
   "工人送来两张裹着油纸的饼。",
   "卸走煤块",
   "燃+3 志-2",
   "体-1",
   "白雾灼伤了你的手。"
  ],
  [
   "误点的车",
   "两个人推着小车从雪里走来，车上平躺着他们的伙伴。",
   "帮忙推一程",
   "体-1",
   "料+2",
   "他们拆下小车，把轮子留给你。",
   "要一份车费",
   "粮+1 志-1",
   "",
   "他们又换了个人推车。"
  ],
  [
   "门缝里的碗",
   "门只开到够递出一只碗。屋里有人在小声背乘法表。",
   "把碗盛满",
   "粮-1",
   "志+2 药+1",
   "碗还回来时，里面有几片药。",
   "收下整袋米",
   "粮+2 志-2",
   "",
   "背书声停在了七七四十九。"
  ],
  [
   "走调的琴",
   "老人说，只要再有一点火，他就能给整层楼拉一首曲子。",
   "添一把火",
   "燃-1",
   "志+3",
   "曲子没拉完。所有人都哼起了后半段。",
   "把琴当柴",
   "燃+2 志-2",
   "",
   "你一开门，整层楼都静下来。"
  ],
  [
   "借宿",
   "走廊里的人带着两只布包。你认得衣角上的校徽。",
   "挤出床位",
   "粮-1",
   "药+1 料+1",
   "房间空了。窗户用胶布补好了。",
   "收取铺位费",
   "料+2 志-1",
   "粮+1",
   "他们依约送来了最后一份房钱。"
  ],
  [
   "未播完的信",
   "耳机里有人念到一半就哭了。备用电池只够一次重播。",
   "再播一遍",
   "燃-1",
   "粮+1 志+2",
   "听见信的人带来了干粮。",
   "取走电池",
   "燃+2 志-1",
   "志-1",
   "呼号整夜没有再响。"
  ],
  [
   "山腰的灯",
   "山下有一盏灯，一长两短。那是约好归队的暗号。",
   "点灯回应",
   "燃-1",
   "燃+1 药+1",
   "上山的人把多余的电池塞给你。",
   "卖掉灯罩",
   "料+1 粮+1 志-1",
   "",
   "山腰只剩下了星光。"
  ],
  [
   "最后的钟声",
   "钟楼的绳断了。再过一小时，下面的居民就该撤离。",
   "徒手敲钟",
   "体-1 志-1",
   "粮+1 燃+1 志+1",
   "避难所报来人数，一个不差。",
   "拆下铜件",
   "料+3 志-2",
   "志-1",
   "积水里有一只倒扣的闹钟。"
  ]
 ],
 "conditions": [
  [
   "静水期",
   "没有额外规则。",
   "海水贴着墙根，九条粉笔线还看得清。"
  ],
  [
   "围城配给",
   "第 3、6、9 夜各多耗 1 粮和 1 燃。",
   "每三天，领粮的人群就要再排一条街。"
  ],
  [
   "余震",
   "每天第一次深入额外失去 1 体，但多得 2 料。",
   "从前你听潮声。现在要听承重墙。"
  ],
  [
   "临时公约",
   "选夜事 A 额外回 1 志。选 B 额外失去 1 志。",
   "他们把你的名字也写上了。"
  ],
  [
   "短日照",
   "每天少抽 1 张手牌。每天第一次深入只需 1 张任意牌。",
   "到正午，太阳就又落到了堤坝后面。"
  ],
  [
   "地下集市",
   "每天可用 1 张牌和 1 药换 2 粮、1 燃。所有设施多花 1 料。",
   "药片成了硬通货。"
  ],
  [
   "坏血病",
   "第 2、4、6、8 夜各耗 1 药，少 1 药失去 2 体。服药额外回 1 志。",
   "你摸了摸牙龈，手指上全是血。"
  ],
  [
   "大撤退",
   "每天多抽 1 张手牌。浅搜不再可用。",
   "人越多，留在明处的东西就越少。"
  ],
  [
   "封港令",
   "行动牌堆用尽时，洗回弃牌前先失去 1 志。每次深入额外获得 1 燃。",
   "每回穿过哨所，你都要编一个新名字。"
  ]
 ]
};
const {districts:Z,people:P,goals:G,weather:W,skills:S,facilities:B,places:L,events:E,conditions:C,modes:M}=D;
const K='体志粮燃药料', tags=['手艺','侦察','交涉'], full=['体力','意志','口粮','燃料','药品','材料'];
const seq=n=>Array.from({length:n},(_,i)=>i), sum=a=>a.reduce((s,x)=>x+s,0), cap=(v,i)=>Math.max(0,Math.min(v,i<2?6:9999));
const effects=(...codes)=>{let a=[0,0,0,0,0,0];for(const s of codes)if(s){if(Array.isArray(s)){a=a.map((x,i)=>x+s[i]);continue}for(const t of s.matchAll(/([体志粮燃药料])([+-]\d+)/g))a[K.indexOf(t[1])]+=Number(t[2])}return a};
const fmt=a=>a.map((x,i)=>x?K[i]+(x>0?'+':'')+x:'').filter(Boolean).join(' ')||'无变化';
function rand(g){g.r=(Math.imul(1664525,g.r)+1013904223)>>>0;return g.r/4294967296}
function mix(g,a){for(let j=a.length-1;j>0;j--){let i=Math.floor(rand(g)*(j+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function config(seed){
 let k={r:seed>>>0};return {seed:seed>>>0,person:mix(k,seq(4))[0],goal:mix(k,seq(5))[0],cond:mix(k,seq(9))[0],zones:mix(k,seq(5)).slice(0,3).sort(),level:1}
}
const card=i=>i<9?S[i]:[L[i-9][0],L[i-9][1],L[i-9][4],L[i-9][5]];
const district=i=>Math.floor(i/6), evtzone=i=>Math.floor(i/3);
function init(c){
 const g={...c,r:(c.seed^0x5a04f37a)>>>0,day:0,phase:'day',stats:[...M[c.level][1]],fac:[],extra:0,deep:Array(5).fill(0),good:0,bad:0,route:[],journal:[],discard:[],hand:[],memory:null};
 if(c.person===0)g.stats[5]++;if(c.person===1)g.stats[4]++;
 g.weather=mix(g,seq(9));g.ev=mix(g,c.zones.flatMap(z=>seq(3).map(i=>3*z+i)));g.places=mix(g,c.zones.flatMap(z=>seq(6).map(i=>z*6+i)));g.deck=mix(g,seq(9));
 dawn(g);return g
}
function log(g,note){g.journal.push([g.day,note])}
function lose(g,source){g.phase='end';g.outcome=g.stats[0]<=0?'体力耗尽':'意志崩溃';g.cause=source}
function valid(g,a){return a.every((x,i)=>i<2||x+g.stats[i]>=0)}
function apply(g,a,label){
 if(!valid(g,a))throw Error('缺少物资');
 let diff=a.map((x,i)=>cap(g.stats[i]+x,i)-g.stats[i]);
 g.stats=g.stats.map((x,i)=>x+diff[i]);log(g,label+'　'+fmt(diff));
 if(g.stats[0]===0||g.stats[1]===0)lose(g,label)
}
function dawn(g){
 g.day++;g.phase='day';g.w=g.weather[g.day-1];g.e=g.ev[g.day-1];g.sites=g.places.slice(2*g.day-2,2*g.day);g.searched=[false,false];g.used=[];g.took=0;g.scanned=0;g.seen=g.w===7||g.person===2;g.news='';
 if(g.memory){let m=g.memory;g.memory=null;g.news=m[0]+' '+m[1];apply(g,effects(m[1]),'回声 · '+m[0]);if(g.phase==='end')return}
 let n=3+(g.w===3?-1:g.w===4?1:0)+(g.cond===4?-1:g.cond===7?1:0);
 for(let i=0;i<n;i++){
   if(!g.deck.length){
     if(g.cond===8){apply(g,effects('志-1'),'封港令 · 洗牌');if(g.phase==='end')return}
     g.deck=mix(g,g.discard);g.discard=[]
   }
   g.hand.push(g.deck.pop())
 }
 log(g,W[g.w][0]+'　'+g.sites.map(i=>L[i][0]).join(' / '))
}
function needs(g){
 const extra=+(g.cond===1&&g.day%3===0);
 return [1+Number(g.day>=4&&!g.fac.includes(1))+extra,(g.fac.includes(0)?1:W[g.w][1]) +extra+Number(g.level>0&&g.day>=(g.level===2?3:7)),Number(g.cond===6&&g.day%2===0)]
}
function requirements(g){
 const f=g.stats;
 switch(g.goal){
 case 0:return [['修船',g.extra,3]];
 case 1:return [...g.zones.map(z=>[Z[z][0],g.deep[z],2]),['意志',f[1],5]];
 case 2:return [['援手',g.good,7],['余粮',f[2],3]];
 case 3:return [['设施',g.fac.length,3],['余燃',f[3],3]];
 case 4:return [['送诊',g.extra,4],['体力',f[0],3]]
 }
}
const success=g=>requirements(g).every(([,v,n])=>v>=n);
function actions(g){
 if(g.phase!=='day')return [];
 let a=[];
 function add(id,title,eff,opts={}){
  const o={id,title,eff,need:1,tag:-1,why:'',detail:'',...opts};
  if(!o.why&&!valid(g,eff))o.why='物资不足';
  if(!o.why&&g.hand.length<o.need)o.why='手牌不足';
  if(!o.why&&o.tag>=0&&!g.hand.some(i=>card(i)[1]===o.tag))o.why='缺'+tags[o.tag]+'牌';
  a.push(o)
 }
 for(let j=0;j<2;j++){
  const i=g.sites[j],l=L[i];if(g.searched[j])continue;
  add('s'+j,'浅搜 · '+l[0],effects(l[2],g.w===6&&'料+1',g.person===3&&!g.scanned&&(g.day%2?'粮+1':'燃+1')),{why:g.cond===7?'大撤退禁浅搜':'',slot:j,kind:'quick',detail:'取走补给，地点移出本局。'});
  const short=g.cond===4&&!g.took,free=short||g.fac.includes(2)||(g.w===8&&!g.took);
  add('d'+j,'深入 · '+l[0],effects(l[2],l[3],g.w===1&&'体-1',g.w===5&&'志-1',g.cond===2&&!g.took&&'体-1 料+2',g.cond===8&&'燃+1',g.person===2&&l[1]===1&&'志+1'),{slot:j,kind:'deep',need:short?1:2,tag:free?-1:l[1],detail:'已含浅搜收益。把此地加入弃牌堆，以后可打出旧路获得 '+l[4]+'。'})
 }
 g.hand.forEach(i=>add('h'+i,card(i)[0],effects(card(i)[2]),{fixed:i,kind:'use',detail:card(i)[3]}));
 const goal=G[g.goal];
 if(goal[4]&&g.extra<goal[6])add('p',goal[4],effects(goal[5]),{why:g.used.includes('p')?'今天已完成':'',detail:'每天限一次。'+goal[2]});
 add('r','休整',effects('志+2'));add('m','服药',effects('药-1 体+3',g.cond===6&&'志+1'));
 for(const z of g.zones)add('z'+z,Z[z][3],effects(Z[z][4]),{why:g.used.includes('z'+z)?'今天已用':'',detail:Z[z][0]+' · 每天限一次。'+(z===4?'预看今夜夜事。':'')});
 if(g.cond===5)add('x','地下交易',effects('药-1 粮+2 燃+1'),{why:g.used.includes('x')?'今天已用':'',detail:'每天限一次。'});
 B.forEach(([name,cost,t],i)=>add('b'+i,name,effects(cost,g.person===0&&'料+1',g.cond===5&&'料-1'),{detail:t,why:g.fac.includes(i)?'已建成':g.w===2?'停电禁止建造':''}));
 return a
}
function allowed(g,a,pay){
 return !!a&&!a.why&&pay.length===a.need&&new Set(pay).size===pay.length&&pay.every(i=>g.hand.includes(i))&&(a.fixed===undefined||pay.includes(a.fixed))&&(a.tag<0||pay.some(i=>card(i)[1]===a.tag))
}
function act(g,id,pay){
 const a=actions(g).find(t=>t.id===id);
 if(!allowed(g,a,pay))throw Error('无法支付');
 g.hand=g.hand.filter(i=>!pay.includes(i));g.discard.push(...pay);g.used.push(id);
 if(a.slot!==undefined){
   g.searched[a.slot]=true;
   if(a.kind==='deep'){
     const i=g.sites[a.slot];g.deep[district(i)]++;g.took++;g.discard.push(9+i);g.route.push(i)
   }else g.scanned++;
 }
 if(id==='p')g.extra++;
 if(id==='z4')g.seen=true;
 if(id.startsWith('b'))g.fac.push(+id[1]);
 apply(g,a.eff,a.title)
}
function dusk(g){if(g.phase!=='day')return;g.discard.push(...g.hand);g.hand=[];g.phase='night';g.seen=true}
function options(g){
 const t=E[g.e];return [
  {name:t[2],eff:effects(t[3],g.person===1&&'体+1',g.cond===3&&'志+1'),mem:[t[5],t[4]]},
  {name:t[6],eff:effects(t[7],g.cond===3&&'志-1'),mem:[t[9],t[8]]},
  {name:'关门，不回应',eff:effects('志-1'),mem:null}
 ]
}
function bill(g){
 const n=needs(g),a=g.stats.slice(2,5).map((v,i)=>Math.min(v,n[i]));
 return [-2*(n[0]-a[0]+n[2]-a[2]),-2*(n[1]-a[1]),-a[0],-a[1],-a[2],0]
}
function decide(g,i){
 if(g.phase!=='night')return;
 const o=options(g)[i];
 if(!valid(g,o.eff))return;
 g.memory=o.mem;g.good+=+(i===0);g.bad+=+(i===1);
 apply(g,o.eff,E[g.e][0]+' · '+o.name);if(g.phase==='end')return;
 apply(g,bill(g),'过夜消耗');if(g.phase==='end')return;
 if(g.fac.includes(3)&&g.stats[0]<=3)apply(g,effects('体+1'),'干铺位');
 if(g.day===9){g.phase='end';g.outcome=success(g)?'兑现承诺':'仅仅活着';return}
 g.phase='rest'
}
function ending(g){
 if(g.outcome==='体力耗尽')return '你坐下来，打算只歇一会儿。水声慢慢盖住了墙上的钟响。';
 if(g.outcome==='意志崩溃')return '收音机仍在叫你的名字。这一次，你没有起身。';
 if(g.outcome==='仅仅活着')return ['水已经够深了。船却还在漏。','名单里缺了一行，电台便断了。','长桌上少了一个人的那份。','船队从岸边经过，没有看到信号。','礼堂的牌子，终究没能挂上去。'][g.goal];
 return G[g.goal][3]+(g.good>=6?' 门外留下许多双脚印，全都朝你这边来。':g.bad>=5?' 你回头看，没有一个邻居朝你挥手。':' 你在墙上划去第九道线。')
}



const css="\n:host{display:block;isolation:isolate;color-scheme:dark;--bg:#111415;--card:#1c2021;--f:#ebe8df;--mut:#b5b7b1;--line:#414543;--amber:#ffad6d;--rust:#d57746;--safe:#9ccbc0;--danger:#ff9378;--mono:\"Courier New\",monospace;--serif:\"Noto Serif SC\",\"Noto Serif CJK SC\",\"Songti SC\",STSong,serif;--a0:url(\"./tables/tide0.webp\");--a1:url(\"./tables/tide1.webp\");--a2:url(\"./tables/tide2.webp\");--a3:url(\"./tables/tide3.webp\");--a4:url(\"./tables/tide4.webp\");--a5:url(\"./tables/tide5.webp\");--a6:url(\"./tide.webp\");--a7:url(\"./tables/tide7.webp\");}\n*{box-sizing:border-box}.surface{margin:0;background:var(--bg);color:var(--f);font:15px/1.58 \"PingFang SC\",\"Microsoft Yahei\",\"Noto Sans CJK SC\",system-ui,sans-serif}.surface:after{content:\"\";position:fixed;inset:0;pointer-events:none;opacity:.045;background:repeating-linear-gradient(172deg,transparent 0 4px,#8888 4px 5px);z-index:8}\nh1,h2,h3,p,ol{margin:0}h1,h2,h3{font-family:var(--serif);line-height:1.35;letter-spacing:.045em;font-weight:900}\nbutton,input,select{font:inherit;color:inherit;border:1px solid var(--line);border-radius:2px;background:#242829;padding:9px 14px;max-width:100%}\nbutton{cursor:pointer;touch-action:manipulation;transition:background .18s,color .18s,border .18s;font-weight:650}\nbutton:disabled{cursor:default;opacity:.48}\nbutton:focus-visible,select:focus-visible,input:focus-visible{outline:2px solid #ffbd83;outline-offset:3px}\nbutton:hover:enabled{background:#33393a;border-color:#858685}\n.primary{background:var(--amber);border-color:var(--amber);color:#1a1915;font-weight:850}.primary:hover:enabled{background:#ffca97;border-color:#ffca97}\n.flat{background:transparent;border-color:transparent;color:var(--mut);padding:6px 9px}\n.ghost{border:1px solid #d38a57;color:var(--amber);background:#a4501a12}\n.small{font-size:13px;padding:6px 10px}\nsmall,.subtle{font-size:13px;color:var(--mut);font-weight:450}\nsvg{width:1.2em;height:1.2em;vertical-align:-.215em;flex-shrink:0}\n.eyebrow,.micro,.num{font-family:var(--mono);font-weight:700;letter-spacing:.12em;font-variant-numeric:tabular-nums}.eyebrow{font-size:12px;color:var(--amber)}.micro{font-size:11px;color:var(--mut)}\n.row,.bar,nav,.brand,.btns,.attr,.forecast,.choiceLine{display:flex;gap:10px;align-items:center}.btns{flex-wrap:wrap}.bar,nav,.choiceLine{justify-content:space-between}\n.fill{flex:1;min-width:0}.gold,.loss{color:var(--amber)}.bad{color:var(--danger)}.good{color:var(--safe)}.quiet{color:var(--mut)}.mt{margin-top:14px}.gap{margin-top:23px}\n.wrap{max-width:1280px;margin:auto;padding:0 36px 38px}\nnav{min-height:66px;border-bottom:1px solid var(--line);margin:0 0 19px}\n.brand{border:none;font:900 20px var(--serif);letter-spacing:.12em;background:none;padding:0}.brand svg{font-size:24px;color:var(--amber)}\n.land{position:relative;isolation:isolate;min-height:100svh;display:flex;flex-direction:column;overflow:hidden;background:#101213}\n.land:before,.land:after{content:\"\";position:absolute;inset:0;z-index:-1}\n.land:before{background:var(--a6) center 55%/cover no-repeat}\n.land:after{background:linear-gradient(90deg,#0a0c0df5 0%,#0e1011d6 30%,#12151630 66%,transparent),linear-gradient(0deg,#0e1011f5 0%,transparent 40%,transparent 78%,#0a0d0e90)}\n.cover,.splashfoot,.splashnav{margin:0 auto;width:min(86%,1310px)}\n.splashnav{padding:30px 0;color:var(--f)}.splashnav svg{font-size:25px;color:var(--amber)}.splashnav button,.cover .mutebtn{border-color:#ffffff63;color:var(--f);background:#111415a1}\n.cover{flex:1;display:flex;flex-direction:column;align-items:flex-start;justify-content:center;padding:48px 0 70px}\n.cover h1{font-size:clamp(66px,8.15vw,125px);margin:14px 0 20px;letter-spacing:.074em;line-height:1.22;text-shadow:0 2px 12px #0008;-webkit-text-stroke:.7px}\n.cover p{font:600 clamp(16px,1.42vw,21px)/1.9 var(--serif);max-width:550px;text-shadow:0 2px 6px #000;color:#e5e4dc}\n.cover .btns{margin-top:38px;gap:12px}.cover button{padding:14px 24px;font-size:16px;letter-spacing:.06em}\n.splashfoot{padding:20px 0 28px;border-top:1px solid #ffffff33;color:#d0cfc8;font-size:13px}.slash{width:34px;height:12px;display:inline-block;vertical-align:middle;background:repeating-linear-gradient(112deg,var(--rust) 0 3px,transparent 3px 6px)}\n.info{padding:18px 20px;background:var(--card);border:1px solid var(--line)}\n.setup-head{margin:26px 0 19px}.setup-head h2{font-size:30px}\n.settings{display:grid;grid-template-columns:1.04fr 1fr;gap:17px}\n.settings select{display:block;width:100%;margin:8px 0 12px;font-size:17px;font-weight:700}\n.setting{position:relative}.setting .art{aspect-ratio:2.9}.setting .info{border-top:0;min-height:164px}.setting h2{font-size:22px}\n.zonegrid{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:10px;margin-top:12px}\n.zone{padding:0;text-align:left;background:#1c2021}.zone .art{aspect-ratio:2.2;opacity:.65}.zone.on,.pay.on{border-color:var(--amber);box-shadow:0 0 0 1px var(--amber);background:#2c2824}\n.zone.on .art{opacity:1}.zone.on b{color:var(--amber)}.zone .copy{padding:10px}.zone small{display:block}\n.art{display:block;background-repeat:no-repeat;position:relative;overflow:hidden;background-color:#393b3c}\n.art>i{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);background-repeat:no-repeat;width:100%;height:auto}\n.art.big>i{width:auto;height:100%}\n.grid{display:grid;grid-template-columns:minmax(235px,27%) minmax(0,1fr);gap:22px}\n.aside{display:flex;flex-direction:column;gap:12px}.aside .info{padding:15px 16px}\n.charbox .art{aspect-ratio:2.2}.charbox h2,.headline{font-size:21px;margin:4px 0 8px}\n.quote{font-family:var(--serif);color:#cfcdc4;line-height:1.7;font-weight:600}\n.progress{margin-top:12px;display:flex;gap:6px;flex-wrap:wrap}.progress span{padding:3px 6px;font-size:12px;border:1px solid var(--line);background:#141819}.progress .good{border-color:#58877d}\n.meters{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));border:1px solid var(--line);margin-bottom:18px;background:#1b1f20}\n.attr{padding:13px 16px;gap:9px;border-right:1px solid var(--line)}\n.attr:nth-child(6){border-right:0}.attr>svg{font-size:20px;color:#c0c3b9}.attr b{margin-left:auto;font:700 24px var(--mono);white-space:nowrap}.attr b small{font-size:12px}\n.attr.low svg,.attr.low b{color:var(--danger)}.attr span{font-size:14px;white-space:nowrap}\n.clock{border-left:3px solid var(--amber);padding-left:12px;gap:13px}.clock strong{font:700 27px/1 var(--mono)}\n.dots{display:flex;gap:5px}.dots i{height:12px;width:4px;background:#474c4b;transform:skew(-13deg)}.dots i.bright{background:var(--amber)}\n.forecast{justify-content:space-between;margin-bottom:14px;gap:10px;flex-wrap:wrap}.forecast h2{font-size:20px}.forecast strong{font-size:15px}.forecast .cost{color:var(--amber)}\n.sites{display:grid;grid-template-columns:1fr 1fr;gap:14px}.site{background:var(--card);border:1px solid #4a4e4b;position:relative;min-width:0}\n.site.done{filter:grayscale(.8);opacity:.58}.site>.art{aspect-ratio:2.4}\n.site>.art:after,.setting>.art:after,.charbox>.art:after{content:\"\";position:absolute;inset:0;background:linear-gradient(transparent 47%,#0b1011bd);pointer-events:none}\n.label{position:absolute;top:12px;left:13px;background:#111516e8;padding:3px 8px;font-size:12px;color:#e7ded3;border-left:2px solid var(--amber)}\n.sitebody{padding:11px 14px 14px}.sitebody h3{font-size:21px}.sitebody .quote{font-size:13px;margin:5px 0 10px;min-height:44px}\n.tag{display:inline-block;padding:2px 6px;font-size:12px;font-weight:700;border:1px solid currentColor;white-space:nowrap}.t0{color:#ebbe84}.t1{color:#99c6ce}.t2{color:#ccacc7}\n.actionline{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:3px 9px;text-align:left;padding:8px 10px;border-color:#535653;width:100%;font-size:14px;margin-top:6px;background:#25292a}\n.actionline.strong{background:#342a23;border-color:#805e45}\n.loot{display:inline-flex;gap:6px;flex-wrap:wrap;align-items:center;font-size:14px;font-weight:700}.loot span{white-space:nowrap}\n.rem{font-size:12px;color:var(--mut);margin-top:8px;display:flex;gap:6px;align-items:center;flex-wrap:wrap}.rem .loot{font-size:12px}\n.hand{display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:9px;margin:11px 0 16px}\n.hand button,.pay{position:relative;overflow:hidden;text-align:left;min-width:0;background:#222727;padding:12px 13px;border-top:2px solid currentColor}\n.hand button b,.pay b{display:block;color:var(--f);font-size:16px;margin:7px 0 3px}.hand .bar small,.pay .bar small{font-size:11px}\n.hand button:after{position:absolute;content:\"\";width:26px;height:5px;right:10px;top:10px;background:repeating-linear-gradient(120deg,currentColor 0 2px,transparent 2px 5px);opacity:.6}\n.hand button .bar{justify-content:flex-start}.hand .loot{font-size:13px}.subheading{font-size:17px;display:flex;align-items:center;gap:8px}\n.utility{display:flex;gap:8px;align-items:stretch;flex-wrap:wrap}.utility button{flex:1;min-width:80px;padding:10px 7px}.utility .primary{flex:1.1}\n.history{margin-top:14px;color:#cdd1c9;font-size:13px;border:1px solid var(--line);border-left:2px solid var(--rust);padding:10px 13px;background:#1b1e1f}\n.nightcard{display:grid;grid-template-columns:1fr 1.27fr;min-height:375px;border:1px solid var(--line);background:var(--card)}.nightcard .art{min-height:300px}.nightcopy{padding:22px}.nightcopy h2{margin:7px 0 14px;font-size:28px}\n.nightbtn,.item{display:block;width:100%;text-align:left;padding:11px 13px;margin-top:9px}.item small,.nightbtn small{display:block;margin-top:5px}.nightbtn .loot{margin:5px 0 0}.nightbtn .subtle{font-size:12px}\n.paper{max-width:810px;margin:22px auto 0}.paper .hero{background:linear-gradient(0deg,#101416,transparent),var(--a6) 50% 54%/cover;height:clamp(180px,30vh,325px)}\n.paper .info{padding:25px}.paper h2{font-size:30px;margin:8px 0 17px}.paper .quote{font-size:17px}\n.journal{padding:8px 0 8px 13px;border-left:1px solid #855c41}.journal p{font-size:14px;line-height:1.8}.journal .eyebrow{margin-top:12px}\ndialog{color:var(--f);max-height:90svh;width:min(94vw,570px);background:#1c2021;border:1px solid #696962;padding:0;box-shadow:0 30px 100px #000c;margin:auto}\ndialog::backdrop{background:#070b0cd9}dialog header{position:sticky;top:0;z-index:3;background:#1c2021;padding:15px 20px;border-bottom:1px solid var(--line)}dialog h2{font-size:21px}\ndialog .x{padding:2px 9px;font-size:21px;line-height:1.4}.inner{padding:18px 20px 24px}.inner h3{font-size:16px;margin:17px 0 6px;color:var(--amber)}\n.inner p{margin:7px 0;font-size:14px;color:#d4d5ce}.inner .actionline{padding:12px 13px}.inner .primary{padding:11px 16px}.inner .item{padding:10px 12px}.inner .foot{margin-top:16px;text-align:right}.inner input{width:100%;font-family:var(--mono)}\n.payment{display:grid;grid-template-columns:1fr 1fr;gap:9px;margin:15px 0}.payment .pay{padding:10px}.pay b{font-size:14px}.payment .pay.on{color:var(--amber)}.newspaper{background:#232727;border:1px solid var(--line);padding:14px;margin:13px 0}.newspaper b{color:var(--amber)}\n#toast{position:fixed;bottom:20px;left:50%;z-index:9;transform:translateX(-50%);box-shadow:0 6px 18px #0006;padding:10px 18px;background:#f4e9d4;color:#222;max-width:96vw;width:max-content;pointer-events:none;font-size:14px}\n.setupbar{display:flex;justify-content:space-between;flex-wrap:wrap;gap:10px;margin-top:18px}\n.mobileonly{display:none}\n@media(min-width:1500px){.wrap{max-width:1410px}.site>.art{aspect-ratio:2.18}.hand button{padding:16px}.sitebody .quote{min-height:25px}}\n@media(max-width:1040px){.wrap{padding:0 20px 25px}.grid{grid-template-columns:225px minmax(0,1fr);gap:13px}.attr{padding:10px 9px;gap:6px}.attr>svg{font-size:17px}.sitebody{padding:10px}.sitebody .quote{min-height:44px}.hand{grid-template-columns:repeat(auto-fit,minmax(128px,1fr))}.forecast{align-items:flex-start}.actionline{font-size:13px}.loot{font-size:13px}.nightcard{display:block}.nightcard .art{aspect-ratio:2.5;min-height:0}}\n@media(max-width:800px){\n.wrap{padding:0 14px 22px}nav{min-height:56px;margin-bottom:12px}.brand{font-size:17px;gap:6px}.brand svg{font-size:19px}.grid{display:block}.aside{display:none}.mobileonly{display:flex}.zonegrid{grid-template-columns:repeat(3,1fr)}.settings{gap:10px}.info{padding:12px 14px}.settings .info{min-height:0}.forecast{margin-bottom:10px}.meters{margin-bottom:10px}.attr{padding:8px}.attr>svg{display:none}\n.splashnav{padding:21px 0}.cover,.splashfoot,.splashnav{width:89%}.land:before{background-position:70% 50%}.land:after{background:linear-gradient(0deg,#0e1011 0%,#0e1011e6 24%,#12151620 75%,#0a0d0e40)}.cover{justify-content:flex-end;padding:170px 0 37px}.cover h1{margin:10px 0 12px;font-size:clamp(49px,12vw,83px)}.cover p{font-size:16px}.cover .btns{margin-top:25px}.cover button{padding:12px 19px}.splashfoot{padding:14px 0 22px}.splashfoot .micro{display:none}.site>.art{aspect-ratio:2}.mobile-summary{margin:0 0 13px;display:flex;justify-content:space-between;gap:7px}.mobile-summary button{padding:6px 9px;font-size:13px;text-align:left}.mobile-summary small{font-size:11px}\n}\n@media(max-width:600px){\n.surface{font-size:14px}.wrap{padding:0 11px 24px}.navtools{gap:2px}nav .flat{font-size:13px;padding:6px}.splashnav .eyebrow{font-size:11px}\n.settings{grid-template-columns:1fr}.setting .art{aspect-ratio:3.6}.zonegrid{grid-template-columns:repeat(2,1fr)}.zone .copy{padding:8px}.zone .art{aspect-ratio:2.7}\n.setup-head h2{font-size:22px}.setup-head{margin:16px 0 10px}\n.meters{grid-template-columns:repeat(3,minmax(0,1fr))}.attr{padding:6px 7px}.attr>svg{display:block;font-size:14px}.attr:nth-child(-n+3){border-bottom:1px solid var(--line)}.attr:nth-child(3){border-right:0}.attr span{font-size:12px}.attr b{font-size:19px}.attr b small{font-size:11px}\n.sites{gap:8px}.site>.art{aspect-ratio:1.6}.sitebody{padding:8px}.sitebody h3{font-size:16px}.sitebody .quote{font-size:12px;margin:6px 0 8px;line-height:1.55;min-height:39px}.sitebody .tag{font-size:10px;padding:1px 4px}.label{top:7px;left:7px;font-size:11px;padding:2px 6px}\n.sitebody>.bar{gap:2px}.sitebody .actionline{display:block;padding:6px 7px;line-height:1.5}.sitebody .actionline>span,.actionline>small{display:flex}.sitebody .loot{font-size:12px;gap:4px}.sitebody .rem,.rem .loot{font-size:11px;gap:3px}\n.hand{grid-template-columns:repeat(auto-fit,minmax(97px,1fr));gap:6px;margin-bottom:10px}.hand button{padding:7px 6px}.hand button b{font-size:14px}.hand button:after{display:none}.hand .bar small{font-size:10px}.hand .bar{gap:3px}.hand .loot{font-size:11px;gap:4px}.hand .tag{font-size:10px;padding:0 4px}\n.utility button{font-size:13px;min-width:65px;padding:10px 3px}.utility{gap:5px}.gap{margin-top:15px}.mt{margin-top:10px}.brand{letter-spacing:0;font-size:16px}.clock{gap:6px;padding-left:8px}.clock strong{font-size:20px}.dots{gap:3px}.dots i{height:10px;width:3px}.forecast h2{font-size:16px}\n.forecast .subtle{font-size:12px}.forecast .cost{font-size:13px}.nightcopy{padding:15px}.nightcopy h2{font-size:23px}.inner{padding:14px}.pay{font-size:13px}.paper .info{padding:16px}\n}\n@media(max-width:374px){.attr>svg{display:none}.dots{display:none}.navtools .flat{padding:4px}.sitebody{padding:6px}.sitebody .quote{min-height:57px}.cover button{font-size:14px;padding:11px 15px}}\n@media(prefers-reduced-motion:no-preference){.land:before{animation:show .8s ease-out}.site,.nightcard,.paper,dialog[open]{animation:show .22s ease-out}@keyframes show{from{opacity:.4;transform:translateY(3px)}to{opacity:1;transform:none}}}\n.hand .handart{aspect-ratio:4;max-height:74px;margin:-12px -13px 10px}.hand button:after{display:none}@media(max-width:600px){.hand .handart{margin:-7px -6px 6px;aspect-ratio:2.8}}@media(min-width:1500px){.hand .handart{margin:-16px -16px 10px}}@media(max-width:1040px){.nightcard .art.big>i{width:100%;height:auto}}@media(min-width:801px){.mobile-summary.mobileonly{display:none}}\n.surface{padding-bottom:max(42px,env(safe-area-inset-bottom));min-height:75vh} button:focus-visible{outline:2px solid #fdcc7d;outline-offset:3px} [hidden]{display:none!important} @media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}",shell="<div class=\"surface\"><main id=\"app\"></main><dialog id=\"pop\"></dialog><div id=\"toast\" hidden></div></div>";

function mount(node,opts={}){
 const document=node.shadowRoot||node.attachShadow({mode:"open"});
 document.innerHTML='<style>'+css+'</style>'+shell;
 const abort=new AbortController();
 const listen=(type,fn)=>document.addEventListener(type,fn,{signal:abort.signal});
 const net=!!opts.online;
 let link=opts.online,remoteTick=-1;
 const own=()=>link.position;
const $=s=>document.querySelector(s),app=$('#app'),pop=$('#pop');
const symbols=[
'M12 21S3 15 3 8a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 7-9 13-9 13 M6 11h3l2-3 2 6 2-3h3',
'M12 22V10M6 22h12M5 15a9 9 0 1 1 14 0M10 7l2-4 2 4','M4 21L18 7M8 17Q2 15 4 10Q9 10 8 17M12 13Q6 10 9 6Q14 7 12 13M13 13Q17 11 20 15Q15 19 13 13M9 17Q13 16 16 19Q11 23 9 17M16 9Q14 4 21 3Q21 9 16 9',
'M13 2C13 8 22 10 19 17C17 23 6 23 5 16C4 11 8 9 8 6L10 11Q14 8 13 2ZM12 21Q8 18 12 13Q17 17 12 21',
'M9 3H15V9H21V15H15V21H9V15H3V9H9Z','M12 2L22 7V17L12 22 2 17V7ZM2 7L12 12 22 7M12 12V22M7 5L17 10',
'M2 17Q5 14 8 17T14 17T20 17H22M2 21Q5 18 8 21T14 21T20 21H22M5 13L11 3H14L19 13M9 9H16',
'M3 12H21M14 5L21 12L14 19','M2 12Q12 0 22 12Q12 24 2 12ZM15 12A3 3 0 1 1 9 12A3 3 0 1 1 15 12'
];
const svg=i=>`<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"><path d="${symbols[i]}"/></svg>`;
const pad=n=>String(n).padStart(2,'0'),join=a=>a.join(''), btn=(id,str,cls='',disabled=false)=>`<button data-do="${id}" class="${cls}" ${disabled?'disabled':''}>${str}</button>`;
function art(sheet,n,cls=''){
 const y=Math.floor(n/3),x=n%3;
 const w=[1254,1254,1254,1536,1199,1536,1536,1254][sheet],h=[1254,1254,1254,1024,1312,1024,1024,1254][sheet];
 const X=sheet===5?[[0,529,1037,1536],[0,443,1006,1536],[0,519,998,1536]][y]:sheet===4?[0,399,797,1199]:[0,w/3,w*2/3,w];
 const Y=sheet===5?[0,363,658,1024]:sheet===4?[0,420,855,1312]:[0,h/3,h*2/3,h];
 const bw=X[x+1]-X[x]-16,bh=Y[y+1]-Y[y]-16;
 return `<div class="art ${cls}"><i style="aspect-ratio:${bw}/${bh};background-image:var(--a${sheet});background-size:${100*w/bw}% ${100*h/bh}%;background-position:${100*(X[x]+8)/(w-bw)}% ${100*(Y[y]+8)/(h-bh)}%"></i></div>`
}
const loot=a=>`<span class="loot">${join((typeof a==='string'?effects(a):a).map((v,i)=>!v?'':`<span class="${v<0?'loss':'good'}">${K[i]}${v>0?'+':''}${v}</span>`))||'—'}</span>`;
const tag=n=>`<span class="tag t${n}">${tags[n]}</span>`;
const storeKey='belowtide-v123';
function read(){try{return JSON.parse(localStorage.getItem(storeKey))}catch{return null}}
let g=read(),cfg=null,view='',pending=null,paid=[],old=null,toastTimer,canSave=true;
function write(){try{localStorage.setItem(storeKey,JSON.stringify(g));canSave=true}catch{canSave=false}}
function toast(s){const el=$('#toast');clearTimeout(toastTimer);el.textContent=s;el.hidden=false;toastTimer=setTimeout(()=>el.hidden=true,2400)}
function modal(title,body,reset=true){
 let prev=pop.scrollTop;pop.innerHTML=`<header class="bar"><h2>${title}</h2><button class="x" aria-label="关闭" data-do="close">×</button></header><div class="inner">${body}</div>`;
 if(!pop.open)pop.showModal();pop.scrollTop=reset?0:prev
}
const shut=()=>{if(pop.open)pop.close()};
function go(s,reset=true){shut();view=s;app.innerHTML=s==='home'?landing():s==='set'?settings():play();if(reset)window.scrollTo(0,0)}
const newSeed=()=>Math.floor(Math.random()*4294967296);
const copyCfg=({seed,person,goal,zones,cond,level})=>({seed,person,goal,zones:[...zones],cond,level});
const serial=a=>[a.seed,a.person,a.goal,a.cond,a.zones.join(''),a.level].join('-');
function parseCode(str){
 let [seed,p,v,c,z,l,...more]=str.trim().split('-');
 if(!more.length&&/^\d{1,10}$/.test(seed)&&+seed<=4294967295&&/^[0-3]$/.test(p)&&/^[0-4]$/.test(v)&&/^[0-8]$/.test(c)&&/^[0-4]{3}$/.test(z)&&new Set(z).size===3&&/^[0-2]$/.test(l))return {seed:+seed,person:+p,goal:+v,cond:+c,zones:[...z].map(Number),level:+l};
 return null
}
function start(c){g=init(copyCfg(c));old=null;write();go('game');if(!canSave)toast('浏览器未允许本地存档，请保持页面开启。')}
function landing(){
 const active=g&&g.phase!=='end';
 return `<div class="land"><div class="splashnav bar"><span class="row">${svg(6)}<b class="eyebrow">FLOODLINE　/　09</b></span>${btn('rules','生存手册','small')}</div><section class="cover"><div class="row"><i class="slash"></i><b class="eyebrow">独行者档案　·　单人生存牌局</b></div><h1>潮线以下</h1><p>决堤后的第九夜，海水会漫过避难所。<br>在那之前，你还有一件答应过别人的事。</p>
 <div class="btns">${active?btn('resume','继续第 '+g.day+' 日　'+svg(7),'primary'):btn('quick','随机开局　'+svg(7),'primary')}${btn('setup',active?'另开一局':'自选牌局','mutebtn')}${g&&g.phase==='end'?btn('resume','上局结局','mutebtn'):''}</div>
 ${active?`<div class="mt">${P[g.person][0]}　/　${G[g.goal][0]}　/　${M[g.level][0]}</div>`:''}</section><div class="splashfoot bar"><span>九天九夜　 /　 牌组构筑　 /　 物资管理</span><span class="micro">N° 01　　THE NINTH TIDE</span></div></div>`
}
const nav=active=>`<nav><button class="brand" data-do="home">${svg(6)}潮线以下</button>${active?`<div class="row clock"><strong>${pad(g.day)}</strong><div><div class="micro">${({day:'白昼',night:'入夜',rest:'深夜',end:'终局'})[g.phase]} / 09</div><div class="dots">${join(seq(9).map(i=>`<i class="${i<g.day?'bright':''}"></i>`))}</div></div></div>`:''}<div class="row navtools">${active?btn('journal','手记','flat'):btn('home','返回','flat')}${btn('rules','手册','flat')}${active?btn('menu','菜单','flat'):''}</div></nav>`;
const cases=[
 ['试航 · 钳工修船','37019-0-0-0-023-0','老港 / 南线车场 / 四号里。把来之不易的燃料投进船舱，还是先给避难所生火？'],
 ['守约 · 九份晚餐','42003-1-2-3-134-1','白塔医院 / 四号里 / 北山台。临时公约下，要至少七次伸手帮人，还得在最后一晚留够口粮。'],
 ['追踪 · 空城寻人','46987-2-1-7-024-1','老港 / 南线车场 / 北山台。大撤退禁止浅搜，手中却多一张牌。设法跑遍三区，并守住意志。'],
 ['绝境 · 病区孤灯','74043-3-4-6-013-2','老港 / 白塔医院 / 四号里。沉没难度叠加坏血病。每一份药都可能是你或病人的最后一份。']
];
function settings(){
 const {person:p,goal:t,zones:z,cond:c,level:d}=cfg;
 const sel=(id,arr)=>`<select aria-label="${({person:'幸存者',goal:'承诺',cond:'城况',level:'难度'})[id]}" data-key="${id}">${join(arr.map((a,i)=>`<option value="${i}" ${i===cfg[id]?'selected':''}>${a[0]}${id==='person'?'　/　'+a[1]:''}</option>`))}</select>`;
 return `<div class="wrap">${nav(false)}<div class="setup-head bar"><h2>重组牌局</h2><div class="btns">${btn('import','输入局号','small')}${btn('reroll','全部重抽','small ghost')}</div></div><div class="btns" style="margin:0 0 14px"><span class="subtle">推荐局</span>${join(cases.map((a,i)=>btn('case:'+i,a[0],'small '+(a[1]===serial(cfg)?'ghost':''))))}</div>${cases.some(a=>a[1]===serial(cfg))?'<p class="quote" style="margin-bottom:16px">'+cases.find(a=>a[1]===serial(cfg))[2]+'</p>':''}<div class="settings">
 <div class="setting">${art(5,p)}<div class="info"><b class="eyebrow">01　幸存者</b>${sel('person',P)}<p>${P[p][3]}</p><p class="quote mt">“${P[p][2]}”</p></div></div>
 <div class="setting">${art(5,t+4)}<div class="info"><b class="eyebrow">02　你的承诺</b>${sel('goal',G)}<p>${G[t][2]}</p><p class="quote mt">${G[t][1]}</p></div></div>
 <div class="info"><b class="eyebrow">03　整局城况</b>${sel('cond',C)}<p>${C[c][1]}</p></div>
 <div class="info"><b class="eyebrow">04　生存难度</b>${sel('level',M)}<p>${join(M[d][1].map((v,i)=>K[i]+v+'　'))}</p><small>${['不额外耗燃料','第 7 夜起每夜多耗 1 燃','第 3 夜起每夜多耗 1 燃'][d]}，另计角色补给。</small></div></div>
 <div class="bar gap"><b class="eyebrow">05　街区　${z.length} / 3</b><small>点选或取消，凑齐三个街区</small></div>
 <div class="zonegrid">${join(Z.map((a,i)=>btn('zone:'+i,art(i,0)+`<div class="copy"><b>${z.includes(i)?'✓ ':''}${a[0]}</b><small>${a[2]}</small></div>`,'zone '+(z.includes(i)?'on':''))))}</div>
 <div class="setupbar"><div><small>局号　${serial(cfg)}</small><br>${btn('shuffle','保留配置，重洗牌序','flat small')}</div>${btn('begin','进城　'+svg(7),'primary',z.length!==3)}</div></div>`
}
function supplies(){
 return `<div class="meters">${join(g.stats.map((v,i)=>`<div class="attr ${v<(i<2?3:needs(g)[i-2]||0)?'low':''}">${svg(i)}<span>${full[i]}</span><b>${v}${i<2?'<small>/6</small>':''}</b></div>`))}</div>`
}
const progress=()=>`<div class="progress">${join(requirements(g).map(([k,v,n])=>`<span class="${v>=n?'good':''}">${k} ${v}/${n}</span>`))}</div>`;
function notes(){
 let p=P[g.person],t=G[g.goal],c=C[g.cond];
 return `<div class="charbox">${art(5,g.person)}<div class="info"><h2 class="headline">${p[0]} <small> / ${p[1]}</small></h2><div class="subtle">${p[3]}</div></div></div>
 <div class="info"><b class="eyebrow">承诺　/　过完第九夜</b><h2 class="headline">${t[0]}</h2><div class="subtle">${t[2]}</div>${progress()}</div>
 <div class="info"><div class="bar"><b>${c[0]}</b><span class="micro">城况 / ${M[g.level][0]}</span></div><div class="subtle mt">${c[1]}</div><hr style="border:0;border-top:1px solid #414543"><div class="subtle">${g.zones.map(z=>Z[z][0]).join('　·　')}</div><div class="subtle">${g.fac.map(i=>B[i][0]).join(' / ')||'没有已建成的设施'}</div></div>`
}
const price=a=>a.need+' 张'+(a.tag>=0?' · 含'+tags[a.tag]:'');
function rowBtn(a,txt,cls=''){
 return btn('act:'+a.id,`<span>${txt} <small>${a.why||price(a)}</small></span>${loot(a.eff)}`,'actionline '+cls,!!a.why)
}
function site(j,acts){
 const i=g.sites[j],l=L[i],z=district(i),q=acts.find(a=>a.id==='s'+j),d=acts.find(a=>a.id==='d'+j);
 return `<article class="site ${g.searched[j]?'done':''}">${art(z,i%6)}<div class="label">${Z[z][0]}　/　${pad(i+1)}</div><div class="sitebody"><div class="bar"><h3>${l[0]}</h3>${tag(l[1])}</div>
 <p class="quote">${l[5]}</p>${q?rowBtn(q,'浅搜')+rowBtn(d,'深入','strong'):`<div class="subtle">${g.route.includes(i)?'已深入 · 旧路加入弃牌堆':'已浅搜 · 此地已清空'}</div>`}
 <div class="rem">旧路　${loot(l[4])}</div></div></article>`
}
function handCard(i,isPay=false){
 const c=card(i),bad=!valid(g,effects(c[2])),chosen=paid.includes(i);
 return btn((isPay?'pay:':'act:h')+i,`${isPay?'':(i<9?art(7,i,'handart'):art(district(i-9),(i-9)%6,'handart'))}<span class="bar">${tag(c[1])}<small>${isPay?(chosen?'已选':'可选'):i>=9?'旧路':'行动'}</small></span><b>${c[0]}</b>${loot(c[2])}${!isPay&&bad?'<small> 物资不足</small>':''}`,(isPay?'pay ':'')+'t'+c[1]+(isPay&&chosen?' on':''),!isPay&&bad)
}
const costText=()=>needs(g).map((n,i)=>n?K[i+2]+' × '+n:'').filter(Boolean).join('　');
function forecast(){
 return `<div class="forecast"><div><h2>${W[g.w][0]} <small> / 第 ${g.day} 日</small></h2><div class="subtle">${W[g.w][2]}</div></div>${btn('cost','今夜　'+costText(),'small cost')}</div>`
}
function daytime(){
 let acts=actions(g),job=acts.find(x=>x.id==='p');
 return `${forecast()}<div class="sites">${site(0,acts)}${site(1,acts)}</div>
 <div class="bar mt"><h3 class="subheading">手牌　${g.hand.length} <small>打出效果，或交作行动费</small></h3>${btn('deck','牌堆 '+g.deck.length+' / 弃 '+g.discard.length,'flat small')}</div>
 <div class="hand">${join(g.hand.map(i=>handCard(i)))||'<small>手牌已用完，准备入夜。</small>'}</div>
 <div class="utility">${btn('camp','营地与建造','ghost')}${job?btn('act:p',job.title+' '+g.extra+'/'+G[g.goal][6],'',!!job.why):''}${g.seen?btn('peek',svg(8)+' 夜事',''):''}${btn('undo','撤回','',!old)}${btn('dusk','入夜 '+svg(7),'primary')}</div>
 ${g.news?`<div class="history"><b class="gold">昨夜回声</b>　${g.news}</div>`:''}<div class="history">${g.journal.at(-1)[1]}</div>`
}
function nightCard(peek=false){
 const e=E[g.e],z=evtzone(g.e);
 const choices=join(options(g).map((o,i)=>{
   let ok=valid(g,o.eff),fatal=g.stats.slice(0,2).some((v,k)=>v+o.eff[k]<=0);
   return btn('night:'+i,`<div>${'ABC'[i]}　${o.name}　${!ok?'（物资不足）':fatal?'（致命）':''}</div>${loot(o.eff)}${o.mem&&o.mem[1]&&g.day<9?'<small>明晨　'+o.mem[1]+'</small>':''}`,'nightbtn',!ok||peek)
 }));
 const txt=`<div class="eyebrow">${Z[z][0]} / 第 ${g.day} 夜</div><h2>${e[0]}</h2><p class="quote">${e[1]}</p>${choices}`;
 return peek?txt:`${forecast()}<div class="nightcard">${art(z,6+g.e%3,'big')}<div class="nightcopy">${txt}</div></div><div class="history">先处理夜事，再自动扣除物资。点选后可确认损耗。</div>`
}
function play(){
 let end=g.phase==='end',rest=g.phase==='rest';
 let h=`<div class="wrap">${nav(true)}${supplies()}`;
 if(!rest&&!end)return h+`<div class="mobile-summary mobileonly"><button data-do="notes">${P[g.person][0]} · ${G[g.goal][0]} <small>查看目标</small></button>${btn('notes',C[g.cond][0],'small')}</div><div class="grid"><aside class="aside">${notes()}</aside><section>${g.phase==='night'?nightCard():daytime()}</section></div></div>`;
 return h+`<section class="paper"><div class="hero"></div><div class="info"><b class="eyebrow">${P[g.person][0]}　/　第 ${g.day} 夜　/　${G[g.goal][0]}</b><h2>${end?g.outcome:'撑过了这一夜'}</h2><p class="quote">${end?ending(g):W[g.w][3]}</p>${progress()}
 ${end?`<p class="mt">${G[g.goal][2]}</p><p class="subtle mt">${g.cause?'最后一笔　'+g.cause+'<br>':''}深入 ${g.route.length} 处　·　援手 ${g.good} 次　·　设施 ${g.fac.length} 座<br>局号　${serial(g)}</p>`:''}
 <div class="history">${g.journal.filter(x=>x[0]===g.day).slice(-4).map(x=>x[1]).join('<br>')}</div><div class="btns gap">${end?btn('quick','全新一局','primary')+btn('retry','重试原局')+btn('remix','更改配置'):btn('dawn','迎接第 '+(g.day+1)+' 日　'+svg(7),'primary')}${btn('journal','查阅手记')}</div></div></section></div>`
}
function camp(){
 const all=actions(g);
 let is=a=>/^(m|r|z[0-4]|x|p)$/.test(a.id);
 modal('避难所',`<p>每项交 1 张任意手牌，打出的牌不会另外生效。街区行动各限每天一次。现有物资如下。</p><div class="subtle">${g.stats.map((v,i)=>K[i]+' '+v).join('　')}</div>${join(all.filter(is).map(a=>rowBtn(a,a.title+(a.id==='z4'?'＋预看夜事':''))))}<h3>建造　/　永久生效</h3>${join(all.filter(a=>a.id.startsWith('b')).map(a=>btn('act:'+a.id,`<span class="bar">${a.title}　${a.why} ${loot(a.eff)}</span><small>${a.detail}</small>`,'item',!!a.why)))}`)
}
function choose(id){
 pending=actions(g).find(a=>a.id===id);if(!pending||pending.why)return;
 const a=pending;
 paid=a.fixed!==undefined?[a.fixed]:a.tag>=0?[g.hand.find(i=>card(i)[1]===a.tag)]:[];
 if(a.fixed===undefined&&g.hand.length===a.need)paid=[...g.hand];
 confirmPay()
}
function confirmPay(reset=true){
 const a=pending,dead=a.eff.some((v,i)=>i<2&&v+g.stats[i]<=0),isPay=a.fixed===undefined;
 modal(a.title,`<p>${a.detail}</p><div class="newspaper"><div class="bar"><strong>行动合计</strong>${loot(a.eff)}</div><p>${dead?'这一步会让本局立即结束。':a.eff.map((v,i)=>v?full[i]+' '+g.stats[i]+' → '+cap(g.stats[i]+v,i):'').filter(Boolean).join('　')}</p></div>
 ${isPay?`<b>选择 ${price(a)}　<span class="gold">${paid.length}/${a.need}</span></b><p>交出的牌不会触发自身效果。点已选牌可取消。</p><div class="payment">${join(g.hand.map(i=>handCard(i,true)))}</div>`:'<p>打出这张手牌，它将进入你的弃牌堆。</p>'}
 <div class="bar mt">${btn('close','取消')}${btn('commit',dead?'确认承担后果':'确认行动　'+svg(7),'primary',!allowed(g,a,paid))}</div>`,reset)
}
function endDay(){
 let v=bill(g);
 let t=v[0]<0||v[1]<0?'若夜事未补足缺口，将额外损失 '+fmt([v[0],v[1],0,0,0,0])+'。':'目前足够过夜。';
 modal('结束白昼',`<p>${g.hand.length?'剩下的 '+g.hand.length+' 张牌将直接弃掉。':''}翻开夜事后不能再回到营地。</p><div class="newspaper"><b>今夜所需　${costText()}</b><p>${t}</p></div><div class="bar">${btn('close','再看看')}${btn('dark','入夜','primary')}</div>`)
}
function predict(i){
 const o=options(g)[i];if(!valid(g,o.eff))return;
 const test=JSON.parse(JSON.stringify(g));decide(test,i);
 modal(o.name,`<p>${E[g.e][1]}</p><p>现在　${loot(o.eff)}</p><p>过夜　${costText()}</p><div class="newspaper"><b>${test.cause?'你将无法熬过这一夜':'结算后'}</b><p>${test.stats.map((s,j)=>full[j]+' '+s).join('　')}</p></div>${o.mem&&o.mem[1]&&g.day<9?'<p>明晨回声　'+loot(o.mem[1])+'</p>':''}<div class="bar">${btn('close','再想想')}${btn('accept:'+i,'确定选择','primary')}</div>`)
}
function rules(){
 modal('生存手册',`<p>你是海堤内最后一座避难所的值守者。活过第九夜，并兑现你的承诺，才算完整胜利。体力或意志一旦归零，本局立即结束。两者上限均为 6。</p>
 <h3>01　白昼 · 用手牌买时间</h3><p>每天翻出天气、2 个地点，通常抽 3 张行动牌。点手牌能直接使用牌面效果，也能把它交给地点或营地当费用，二者只能选一个。当天次数没有用完也可入夜，余牌全弃。</p>
 <h3>02　浅搜、深入与旧路</h3><p>每处地点只能选一次。浅搜交任意 1 张。深入交 2 张，至少 1 张与地点专长相同。按钮显示合计收入，已含浅搜、角色与环境影响。</p><p>深入的地点变成旧路，加入你的弃牌堆。抽牌堆用尽再抽时，洗回弃牌。旧路抽到手后，可直接打出旧路效果，也能交作行动费。浅搜或错过的地点永不再来。</p>
 <h3>03　营地 · 不要忘了任务</h3><p>每项交 1 张牌。可休整、服药、建造、用街区能力。任务若需要修船或送诊，每天只能推进一次。注意查看角色能力、城况及天气，它们会改变费用和收益。</p>
 <h3>04　入夜 · 先回应，再付账</h3><p>选 A 算援手，B 为另一条路，C 关门减 1 志。回声到明晨才生效，第九夜后没有回声。费用不足时每少 1 粮扣 2 体，每少 1 燃扣 2 志。坏血病缺 1 药再扣 2 体。</p>
 <p>头三夜每夜 1 粮，此后每夜 2 粮。燃料看天气，守夜从第 7 夜、沉没从第 3 夜起额外耗 1 燃。城况可再加消耗。点击「今夜」核对具体数字。</p>
 <h3>05　局号与重玩</h3><p>局号记录牌序种子、角色、目标、城况、街区与难度。相同局号能重试，牌组仍会因你的决定而改变。进度保存在本机当前浏览器，不支持跨设备同步。清除浏览器数据可能丢失进度。</p><div class="foot">${btn('close','合上手册','primary')}</div>`)
}
function journal(){
 let day=0;modal('九夜手记',`<p>局号　${serial(g)}<br>援手 ${g.good}　/　深入 ${g.route.length}　/　建造 ${g.fac.length}</p><div class="journal">${join(g.journal.map(([d,v])=>{let x=day!==d?`<h3>第 ${d} 日</h3>`:'';day=d;return x+'<p>'+v+'</p>'}))}</div>`);pop.scrollTop=pop.scrollHeight
}
function menu(){
 modal('本局档案',`<p>局号　${serial(g)}</p><p>${canSave?'本机进度已自动保存。':'当前浏览器未开放存档，请不要关闭页面。'}</p>${notes()}<div class="btns gap">${btn('home','回到标题')+btn('remix','重组牌局')+btn('close','继续','primary')}</div>`)
}
function perform(id){
 const [code,arg]=id.split(':'),n=Number(arg);
 if(code==='close')shut();
 if(code==='home')go('home');
 if(code==='resume'&&g)go('game');
 if(code==='quick')start(config(newSeed()));
 if(code==='retry')start(g);
 if(code==='setup'||code==='remix'){cfg=code==='remix'?copyCfg(g):config(newSeed());go('set')}
 if(code==='case'){cfg=parseCode(cases[n][1]);go('set',false)}
 if(code==='shuffle'){cfg.seed=newSeed();go('set',false)}
 if(code==='reroll'){cfg=config(newSeed());go('set',false)}
 if(code==='import')modal('输入局号',`<p>从手记里抄下完整局号，包含连字符。</p><input id="code" aria-label="局号" placeholder="29045-0-1-4-013-1"><p id="err"></p><div class="foot">${btn('load','读取配置','primary')}</div>`);
 if(code==='load'){let a=parseCode($('#code').value);if(a){cfg=a;go('set')}else $('#err').textContent='局号格式不正确，请检查。'}
 if(code==='zone'){
  if(cfg.zones.includes(n))cfg.zones=cfg.zones.filter(i=>i!==n);
  else if(cfg.zones.length>=3){toast('先取消一个已选街区，再选择新街区。');return}
  else cfg.zones.push(n);cfg.zones.sort();go('set',false)
 }
 if(code==='begin'&&cfg.zones.length===3){
   if(g&&g.phase!=='end')modal('开启新一局？',`<p>新局将覆盖当前第 ${g.day} 天的进度。</p><div class="bar">${btn('close','取消')}${btn('replace','确认开局','primary')}</div>`);else start(cfg)
 }
 if(code==='replace')start(cfg);
 if(code==='rules')rules();
 if(!g)return;
 if(code==='menu')menu();
 if(code==='journal')journal();
 if(code==='notes')modal('值守档案',notes());
 if(code==='cost')modal('夜间账单',`<div class="newspaper"><b>今晚需要　${costText()}</b><p>当前物资　粮 ${g.stats[2]}　燃 ${g.stats[3]}　药 ${g.stats[4]}</p></div><p>天气基础耗燃 ${W[g.w][1]}。第四夜起每晚耗 2 粮。额外费用和设施减免已计入总数。</p><p>每少一粮或一药失去 2 体，每少一燃失去 2 志。先选夜事，再扣物资。</p><h3>${C[g.cond][0]}</h3><p>${C[g.cond][1]}</p><p>${['微光没有额外夜耗。','守夜从第 7 夜起每晚多耗 1 燃。','沉没从第 3 夜起每晚多耗 1 燃。'][g.level]}</p>`);
 if(code==='deck')modal('个人牌组',`<p>抽牌堆还剩 ${g.deck.length} 张。下列牌面按专长归类，顺序保密。</p>${[g.deck,g.discard].map((set,j)=>'<h3>'+['抽牌堆','弃牌堆'][j]+'</h3>'+([...set].sort((x,y)=>card(x)[1]-card(y)[1]).map(i=>`<p>${tag(card(i)[1])}　${card(i)[0]}　${loot(card(i)[2])}</p>`).join('')||'空')).join('')}`);
 if(code==='camp')camp();
 if(code==='peek'&&g.seen)modal('提前听到的消息',nightCard(true));
 if(code==='act')choose(arg);
 if(code==='pay'){if(paid.includes(n))paid=paid.filter(i=>i!==n);else{if(paid.length>=pending.need)paid.shift();paid.push(n)}confirmPay(false)}
 if(code==='commit'&&allowed(g,pending,paid)){
   old=JSON.stringify(g);act(g,pending.id,paid);write();go('game',g.phase==='end');
   if(g.phase==='day')toast(g.journal.at(-1)[1])
 }
 if(code==='undo'&&old){g=JSON.parse(old);old=null;write();go('game',false)}
 if(code==='dusk')endDay();
 if(code==='dark'){dusk(g);old=null;write();go('game')}
 if(code==='night')predict(n);
 if(code==='accept'){decide(g,n);write();go('game')}
 if(code==='dawn'&&g.phase==='rest'){dawn(g);write();go('game')}
}
listen('click',e=>{const b=e.target.closest('button[data-do]');if(b&&!b.disabled)perform(b.dataset.do)});
listen('change',e=>{const k=e.target.dataset.key;if(k){cfg[k]=+e.target.value;go('set',false)}});

go(opts.resume&&g?'game':'home');
return {destroy(){abort.abort();clearTimeout(toastTimer);shut()}}

}
return {mount,engine:{init,config,actions,dawn,decide,dusk,act,options,success}}
})();
