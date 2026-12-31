/* 只读检查。使用 Node.js 运行，无需安装第三方包。 */
'use strict';
const assert=require('node:assert/strict');
const path=require('node:path');
const fs=require('node:fs');
require('./catalog.js');
const c=globalThis.NightCatalog;
const legacyNames=['雾锁山庄','红妆夜','雪夜列车','长夜无声','孤岛灯塔','鹅呢？','请保留底噪','撞爪！'];
const original=['manor','bride','train','city','tower','goose','noise','paw','tide','crown','bell','ship'];
assert.equal(c.HOME_LIMIT,5,'首页上限应为五款');
assert.deepEqual(c.entries.slice(0,original.length).map(x=>x.id),original,'已发布编号不能重排');
const checkFile=(n)=>{
  const f=path.join(__dirname,n);
  assert(fs.existsSync(f)&&fs.statSync(f).isFile()&&fs.statSync(f).size>0,'缺少文件 '+n);
};
for(const [i,b] of c.entries.entries()){
  if(i<original.length)assert.equal(b.kind,i<7||i===10?'mystery':'board','请检查既有分类 '+b.id);
  if(b.hidden)continue;
  checkFile(b.id+'.webp');
  if(b.pdf)checkFile(b.pdf);
  if(b.storyPdf)checkFile(b.storyPdf);
  if(b.local)checkFile('tables/'+b.id+'.js');
  if(b.room===false)assert(!c.hostable.includes(i),'单人游戏不应出现在建房列表');
}
const page=fs.readFileSync(path.join(__dirname,'index.html'),'utf8');
for(const ref of page.matchAll(/(?:src|href)="\.\/([^"?]+)/g))checkFile(ref[1]);
function check(rows,lists){
 const enabled=rows.map((_,i)=>i).filter(i=>!rows[i].hidden);
 assert.deepEqual(lists.latest,enabled.slice(-5).reverse(),'首页须跨分类取最新五款');
 for(const k of ['board','mystery'])assert.deepEqual(lists[k],enabled.filter(i=>rows[i].kind===k).reverse(),'分类应包含全部可见作品');
 assert.equal(lists.board.length+lists.mystery.length,enabled.length);
}
check(c.entries,c);
for(const n of [0,1,4,5,6]){const subset=c.entries.slice(0,n);check(subset,c.index(subset))}
const future=[...c.entries,{id:'__test_board__',kind:'board'},{id:'__test_case__',kind:'mystery'}];
check(future,c.index(future));
future.at(-1).hidden=true;check(future,c.index(future));
assert.throws(()=>c.index([...c.entries,c.entries[0]]),'编号必须唯一');
const js=fs.readFileSync(path.join(__dirname,'game.js'),'utf8');
for(const marker of ['NightCatalog.build(','NightCatalog.latest.map','NightCatalog.board','NightCatalog.mystery'])assert(js.includes(marker),'大厅未接入 '+marker);
console.log('目录检查通过。桌游 '+c.board.length+' 款，剧本杀 '+c.mystery.length+' 款。');
console.log('当前首页依次显示 '+c.latest.map(i=>c.entries[i].title||legacyNames[i]||c.entries[i].id).join('、'));

require('./music/player.js');
const music=globalThis.NightMusic;
for(const t of music.tracks)checkFile(t.path);
for(const b of c.entries){if(b.bgm)assert(music.tracks.some(t=>t.id===b.bgm),b.id+' 配乐缺失')}
for(const [id,theme] of Object.entries({goose:'feast',paw:'paw',ship:'ship',crown:'crown',bell:'fog',tide:'fog',noise:'fog'}))assert.equal(music.theme(c.entries.find(x=>x.id===id)),theme);
const cycle=new Set();let song='ship';
for(let i=0;i<4;i++){cycle.add(song);song=music.next(song)}
assert(!cycle.has('fog')&&cycle.size===4&&song==='ship');
console.log('配乐检查通过。原版悬疑曲和四首聚会曲均已接入。')
