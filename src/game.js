const $=sel=>document.querySelector(sel);
const app=$('#app'), bar=$('#bar'), modal=$('#modal');
const paths={
 book:'M12 6Q6 2 2 5V20Q6 17 12 21Q18 17 22 20V5Q18 2 12 6V21',
 map:'M2 5L9 2L15 5L22 2V19L15 22L9 19L2 22ZM9 2V19M15 5V22',
 music:'M9 17V5L21 2V14M9 17A3.5 3.5 0 1 1 2 17A3.5 3.5 0 1 1 9 17M21 14A3.5 3.5 0 1 1 14 14A3.5 3.5 0 1 1 21 14',
 mute:'M9 17V13M9 7V5L21 2V14Q21 17 18 17M9 17A3.5 3.5 0 1 1 2 17A3.5 3.5 0 1 1 9 17M2 2L22 22',
 next:'M4 12H20M13 5L20 12L13 19',
 prev:'M20 12H4M11 5L4 12L11 19',
 redo:'M3 10A9 9 0 1 1 6 19M3 4V10H9',
 check:'M4 12L10 18L21 6',
 cross:'M5 5L19 19M5 19L19 5',
 chev:'M9 5L16 12L9 19',
 down:'M12 3V16M6 10L12 16L18 10M3 16V21H21V16',
 heart:'M12 21S2 15 2 8A5.5 5.5 0 0 1 12 5A5.5 5.5 0 0 1 22 8Q22 14 12 21Z',
 mail:'M4 4H20Q22 4 22 6V18Q22 20 20 20H4Q2 20 2 18V6Q2 4 4 4M3 6L12 13L21 6',
 pin:'M12 22S4 14 4 10A8 8 0 0 1 20 10Q20 14 12 22ZM15 10A3 3 0 1 1 9 10A3 3 0 1 1 15 10',
 album:'M5 2H19Q21 2 21 4V20Q21 22 19 22H5Q3 22 3 20V4Q3 2 5 2ZM7 2V22M10 7H18V14H10ZM11 11L13 9L17 14',
 help:'M22 12A10 10 0 1 1 2 12A10 10 0 1 1 22 12M9 9A3 3 0 1 1 14 11Q12 12 12 14M12 17h.01',
 play:'M5 4Q5 1 8 3L21 11Q23 12 21 13L8 21Q5 23 5 20Z',
 edit:'M4 16L16 4Q18 2 20 4Q22 6 20 8L8 20L3 21ZM14 6L18 10',
 star:'M12 2L15 8.5L22 9.5L17 14.5L18 22L12 18L6 22L7 14.5L2 9.5L9 8.5Z',
 bulb:'M9 21H15M9 18C9 14 5 14 5 9A7 7 0 1 1 19 9C19 14 15 14 15 18Z',
 sun:'M17 12A5 5 0 1 1 7 12A5 5 0 1 1 17 12M12 1V3M12 21V23M1 12H3M21 12H23M4 4L5 5M19 19L20 20M4 20L5 19M19 5L20 4',
 cafe:'M3 6H17V12Q17 19 10 19H9Q3 19 3 12ZM17 7H20Q23 7 22 11Q21 14 17 14M2 22H20M7 1V3M12 1V3',
 train:'M5 17V6Q5 2 9 2H15Q19 2 19 6V17H5M6 6H18M5 12H19M8 17L4 22M16 17L20 22M7 20H17M8 14V14.5M16 14V14.5',
 search:'M18 10A8 8 0 1 1 2 10A8 8 0 1 1 18 10M16 16L22 22',
 sparkle:'M10 4Q11 12 19 13Q11 14 10 22Q9 14 1 13Q9 12 10 4ZM19 1V7M16 4H22',
 home:'M2 11L12 2L22 11M5 9V21H10V15H14V21H19V9'
};
// STAMPS
const ico=name=>'<svg class="ico" aria-hidden="true" viewBox="0 0 24 24" fill="'+(name==='play'?'currentColor':'none')+'" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[name]+'"/></svg>';
const logo='<svg viewBox="0 0 55 43" aria-hidden="true"><g transform="rotate(-9 30 21)"><path d="M3 14H13M0 21H9M4 28H11" stroke="white" stroke-width="2.5" stroke-linecap="round"/><rect x="14" y="7" width="39" height="29" rx="4" fill="white"/><path d="M15 10L33 24L51 10" fill="none" stroke="#569ed6" stroke-width="2"/><path d="M33 30C15 17 30 14 33 20C37 14 51 18 33 30Z" fill="#ff6b72" stroke="white" stroke-width="1.5"/></g></svg>';
const btn=(act,label,cls='',attrs='')=>'<button type="button" class="'+cls+'" data-do="'+act+'" '+attrs+'>'+label+'</button>';
const pad=i=>String(i).padStart(2,'0');
const placeMap={'咖啡馆':'cafe','海边':'shore','书店':'book','夜市':'night','车站':'station'};
const placeNames={'咖啡馆':'白帆咖啡馆','海边':'晴屿海岸','书店':'风铃书店','夜市':'灯火夜市','车站':'南湾车站'};
const pic=x=>x.id===27?'finale':placeMap[x.place];
const mix=n=>{const a=Array.from({length:n},(_,i)=>i);for(let i=n-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const key='qingyu-post-v1';
let db={record:{},active:null,notes:{},music:false}, local=true;
try{let stored=JSON.parse(localStorage.getItem(key));if(stored?.record&&stored.notes)db=stored}catch{local=false}
let playing=false,current=1,bg='',notifyTimer;
let round=db.active;
const lesson=()=>lessons[current-1];
const total=()=>Object.keys(db.record).length;
const stars=()=>Object.values(db.record).filter(r=>r.star).length;
const left=()=>lessons.find(x=>!db.record[x.id])?.id;
const nextId=()=>lessons.slice(current).find(x=>!db.record[x.id])?.id||left();
function save(){
  db.active=round;
  try{localStorage.setItem(key,JSON.stringify(db));local=true}catch{local=false}
}
function toast(t){
  const el=$('#toast');el.textContent=t;el.className='show';
  clearTimeout(notifyTimer);notifyTimer=setTimeout(()=>el.className='',2600)
}
function scenery(name){
  if(bg===name)return;
  bg=name;const img=new Image();img.alt='';img.onload=()=>{
    if(name!==bg)return;
    const box=$('#scenery');box.appendChild(img);
    setTimeout(()=>{if(img.isConnected)while(img.previousSibling)img.previousSibling.remove()},700);
  };img.src=art[name];
}
function breeze(){
  for(let i=0;i<30;i++){
    const b=document.createElement('i'),rng=Math.random;
    b.style.cssText='--x:'+(-20+100*rng())+'%;--y:'+(10+105*rng())+'%;--d:'+(2+5*rng())+'px;--lag:'+(-16*rng())+'s;--t:'+(9+13*rng())+'s';$('#breeze').append(b);
  }
}
function updateBar(){
  const title=playing?btn('home',ico('home')+'<span>回到首页</span>','glass back','aria-label="回到首页"'):'<div class="brand" style="display:flex;align-items:center">'+logo+'晴屿邮局</div>';
  bar.innerHTML=title+'<nav aria-label="游戏菜单">'+(playing?btn('map',ico('map')+'<span>章节选择</span>','glass navicon','aria-label="章节选择"'):'')+
    btn('album',ico('album')+'<span>邮票册</span>'+(total()?'<b>'+total()+'/27</b>':''),'glass navicon','aria-label="邮票册"')+
    btn('book',ico('book')+'<span>课程手册</span>','glass navicon','aria-label="课程手册"')+
    btn('music',ico(db.music?'music':'mute'),'glass circle'+(db.music?' on':''),'title="'+(db.music?'关闭音乐':'开启音乐')+'" aria-label="'+(db.music?'关闭音乐':'开启音乐')+'" aria-pressed="'+db.music+'"')+'</nav>';
}
function home(){
  playing=false;document.body.className='home';scenery('cover');updateBar();
  const started=round||total(),finished=!round&&total()===27;
  app.innerHTML='<div class="intro"><div class="titles"><h1>'+$('#logo').innerHTML+'</h1><div class="tagline">27 封信，练习好好说喜欢</div></div>'+
    '<div class="startbuttons">'+btn('start',ico('play')+(finished?'夏日尾声':started?'继续故事':'开始故事'),'primary')+btn('map',ico('map')+'章节选择','secondary')+'</div></div>'+
    '<div class="foot"><span>'+ico('pin')+'晴屿 · 盛夏'+(started&&!finished?'<i></i>第 '+pad(round?.id||left())+' 封':'')+'</span>'+btn('help',ico('help')+'玩法说明')+'</div>';
  window.scrollTo(0,0);
}
// An original eight-bar loop, synthesized locally after an explicit gesture.
let audio,master,meter=0,timer=0,when=0;
const melody=[76,0,79,81,0,79,76,74,72,0,76,79,0,0,0,0,74,0,76,79,81,0,79,76,74,0,71,0,72,0,0,0,76,0,79,83,84,0,83,79,81,0,79,76,0,0,72,0,74,0,76,72,71,0,69,0,67,0,72,0,0,0,0,0];
const chords=[[48,55,64,67],[45,52,60,64],[41,48,57,60],[43,50,59,62],[48,55,64,67],[45,52,60,64],[41,48,57,60],[43,50,55,62]];
function bell(note,start,gain,len){
  const osc=audio.createOscillator(),g=audio.createGain();
  osc.frequency.value=440*2**((note-69)/12);osc.type='sine';g.gain.setValueAtTime(0,start);
  g.gain.linearRampToValueAtTime(gain,start+.03);g.gain.exponentialRampToValueAtTime(.0001,start+len);
  osc.connect(g);g.connect(master);osc.start(start);osc.stop(start+len+.04);
}
function schedule(){
  if(when<audio.currentTime)when=audio.currentTime+.04;
  while(when<audio.currentTime+.6){
    if(melody[meter])bell(melody[meter],when,.052,1.8);
    if(!(meter%2))bell(chords[Math.floor(meter/8)][(meter%8)/2],when,.061,2.6);
    when+=.385;meter=(meter+1)%64;
  }
}
function music(){
  try{
    if(!audio){audio=new(window.AudioContext||window.webkitAudioContext)();master=audio.createGain();master.connect(audio.destination)}
    clearInterval(timer);
    if(db.music){audio.resume();master.gain.setTargetAtTime(1,audio.currentTime,.07);schedule();timer=setInterval(schedule,300)}
    else master.gain.setTargetAtTime(0,audio.currentTime,.055);
  }catch{db.music=false;toast('当前浏览器不支持音乐播放')}
}
function chime(){
  if(db.music&&audio)[72,76,79,84].forEach((n,i)=>bell(n,audio.currentTime+.12*i,.11,1.3));
}
document.addEventListener('visibilitychange',()=>{if(!audio||!db.music)return;if(document.hidden)audio.suspend();else audio.resume()});
function begin(id,resume=false){
  hide();
  current=Number(id);playing=true;document.body.className='story';
  if(!resume||!round||round.id!==current){
    const kind=lesson().kind;
    const order=mix(kind==='facts'?4:kind==='puzzles'?3:2);
    if(kind==='puzzles'&&order.join('')==='012')order.reverse();
    round={id:current,stage:'story',main:mix(3),extra:order,review:mix(2),selected:[]};
  }
  scenery(pic(lesson()));updateBar();draw();
}
const nextButton=(text,act)=>btn(act,text+ico('next'),'primary');
const retryButton=(act,text='重新选择')=>btn(act,ico('redo')+text,'soft');
const actions=(a,b)=>'<div class="actions">'+a+b+'</div>';
const callout=(label,body,mode='')=>'<div class="callout '+mode+'"><b>'+label+'</b><p>'+body+'</p></div>';
const pick=(a,i,text)=>btn(a,'<i>'+('ABC'[i])+'</i><span>'+text+'</span>'+ico('chev'),'choice');
function draw(same=false){
  const x=lesson(),r=round,o=x.options[r.pick],t=x.kind==='replies'?x.task[r.pick]:x.task;
  const quiz=x.quiz, facts=x.kind==='facts', assemble=x.kind==='puzzles';
  const stage=r.stage, label=facts?'找出事实':assemble?'拼句明信片':'故事续写';
  let title='',inside='',index=0;
  if(stage==='story'){
    title=x.scene;
    inside='<p class="situation">'+x.intro+'</p><div class="line"><b>'+ (x.speaker==='你'?'心声':'林夏')+'</b><p>'+x.line+'</p></div>'+
      '<div class="caption">你会怎么做？</div><div class="choices">'+r.main.map((v,i)=>pick('choose:'+v,i,x.options[v][0])).join('')+'</div>';
  }else if(stage==='result'){
    title=x.scene;
    inside='<div class="recall"><b>你的选择</b>'+o[0]+'</div><p class="storyline">'+o[1]+'</p>'+
      callout(ico(r.pick===0?'sparkle':'bulb')+(r.pick===0?'这一步很合适':r.pick===1?'换个角度想想':'还有别的做法'),o[2]+(r.pick===0?'':'<br><strong>试试看</strong>　'+x.options[0][0]),r.pick===0?'good':'warm')+
      actions(retryButton('again'),nextButton(label,'extra'));
  }else if(stage==='task'||stage==='explain'){
    index=1;title=label;
    const reply=x.kind==='replies';
    inside='<p class="situation">'+t[0]+'</p>';
    if(stage==='task'){
      if(reply)inside+='<div class="caption">接下来，你会怎么回应？</div><div class="choices">'+r.extra.map((v,i)=>pick('reply:'+v,i,t[v+1])).join('')+'</div>';
      else{
        const selected=r.selected;
        inside+='<div class="caption">'+(facts?'选出两条能确定的事实':'依次点击，拼好这条消息')+'<em>'+selected.length+' / '+(facts?2:3)+'</em></div>';
        if(assemble)inside+='<div class="draft">'+(selected.map(v=>t[v+1]).join('')||'从下面的短句里，选一个开头…')+'</div>';
        inside+='<div class="choices compact '+(facts?'facts':'')+'">'+r.extra.map((v,i)=>{
          const checked=selected.indexOf(v);
          return btn('tile:'+v,'<i>'+(checked<0?(facts?'':'+'):facts?ico('check'):checked+1)+'</i><span>'+t[v+1]+'</span>','choice'+(checked>-1?' picked':''),'aria-pressed="'+(checked>-1)+'"');
        }).join('')+'</div>';
        inside+=actions(retryButton('clear','清空'),btn('submit',facts?'核对事实':'寄出消息'+ico('mail'),'primary',selected.length!==(facts?2:3)?'disabled':''));
      }
    }else{
      if(reply)inside+='<div class="recall"><b>你</b>'+t[r.reply+1]+'</div>';
      if(!reply&&!r.extraOK)inside+='<div class="recall"><b>刚才选了</b>'+r.selected.map(v=>t[v+1]).join(facts?'、':'')+'</div>';
      const feedback=reply?t[r.reply+3]+(r.extraOK?'':'<br><strong>可以这样接</strong>　'+t[1]):(facts?t[1]+'、'+t[2]+'。':t.slice(1,4).join(''))+'<br>'+t[t.length-1];
      inside+=callout(ico(r.extraOK?'check':'bulb')+(reply?'故事回响':r.extraOK?'答对了':facts?'能确定的是':'试试这个顺序'),feedback,r.extraOK?'good':'warm')+
        actions(retryButton('extra','再试一次'),nextButton('换个场景','quiz'));
    }
  }else if(stage==='quiz'){
    index=2;title='换个场景';
    inside='<p class="situation question">'+quiz[0]+'</p><div class="choices">'+r.review.map((v,i)=>pick('answer:'+v,i,quiz[v+1])).join('')+'</div>';
  }else if(stage==='done'){
    index=3;title='来信已收藏';
    const shining=db.record[x.id]?.star;
    inside='<div class="collect">'+stamp(x,true,shining)+'<div><b>'+x.scene+'</b><p>'+x.key+'</p></div></div>'+
      callout(ico(r.answer===0?'check':'bulb')+(r.answer===0?'回答正确':'推荐回答 '+btn('quiz','再答一次','textbtn redoquiz')),' <strong>'+quiz[1]+'</strong><br>'+quiz[3],r.answer===0?'good':'warm')+
      '<div class="miniactions">'+btn('read:'+current,ico('book')+'读本课')+btn('journal:'+current,ico('edit')+'写笔记')+btn('again',ico('redo')+'重玩')+'</div>'+
      actions('<span class="number">'+ico('album')+' 已收集 '+total()+' / 27</span>',nextButton(total()===27?'夏日尾声':'下一封信','next'));
  }
  const top='<div class="sup"><span>'+ico('mail')+'第 '+pad(current)+' 封<i></i>'+parts[x.part][0]+'</span><span>'+ico('pin')+(x.id===27?'露天放映场':placeNames[x.place])+'</span></div>';
  const steps=['情境','互动','练习','收信'].map((a,i)=>'<span class="'+(i===index?'now':i<index?'past':'')+'">'+a+'</span>').join('');
  const contents=top+'<div class="heading"><h1 tabindex="-1">'+title+'</h1><div class="rail">'+steps+'</div></div>'+inside;
  if(same&&$('.paper')){
    const prev=document.activeElement?.dataset.do;
    $('.paper').innerHTML=contents;
    if(prev)app.querySelector('[data-do="'+prev+'"]')?.focus({preventScroll:true});
  }else{
    app.innerHTML='<div class="stage"><section class="paper">'+contents+'</section></div>';
    app.querySelector('h1').focus({preventScroll:true});window.scrollTo(0,0)
  }
  save();
}
function step(s){round.stage=s;draw()}
function claim(n){
  const r=round;r.answer=n;
  const star=r.pick===0&&r.extraOK&&n===0;
  db.record[current]={star:!!(star||db.record[current]?.star),plays:1+(db.record[current]?.plays||0)};
  step('done');updateBar();chime();
}
function stamp(x,earned,star){
  const name=pic(x);
  return '<div class="stamp '+name+(earned?'':' empty')+'"><div><b>'+pad(x.id)+'</b>'+ico(motifs[x.id-1])+'<small>晴 屿</small>'+(star?'<em>'+ico('star')+'</em>':'')+'</div></div>';
}
function ending(){
  hide();playing=true;document.body.className='story';scenery('finale');round=null;save();updateBar();
  app.innerHTML='<div class="stage"><section class="paper finale"><div class="sup"><span>'+ico('heart')+'晴屿邮局 · 最后一封信</span><span>27 / 27</span></div>'+
    '<h1>写给夏天的你</h1><p>银幕渐渐暗下去，身旁的人纷纷起身。林夏把一张折好的纸递给你。打开一看，是一只系着领带、刚刚下班的海鸥。</p><p>纸的背面有一行小字。</p><p class="quote">“谢谢你来过晴屿。下次有想说的话，记得用自己的声音说。”</p>'+
    '<p>你收齐了 27 枚邮票，其中 '+stars()+' 枚带星。想带走哪一句话，送给以后的自己？</p>'+
    actions(btn('album','翻看邮票册','soft'),nextButton('写张明信片','postcard'))+'</section></div>';
  window.scrollTo(0,0);
}
function hide(){if(modal.open)modal.close()}

function popup(title,content,mode=''){

  modal.className=mode;
  modal.innerHTML='<div class="modal-header"><h2 id="modalTitle">'+title+'</h2>'+btn('close',ico('cross'),'close','aria-label="关闭"')+'</div><div id="sheet">'+content+'</div>';
  if(!modal.open)modal.showModal();
  $('#sheet').scrollTop=0;
  modal.querySelector('.close').focus({preventScroll:true});
}
function overview(mode,part){
  if(part===undefined)part=lessons[(playing?current:round?.id||left()||1)-1].part;

  const chapter=parts[part],map=mode==='map',book=mode==='book',album=mode==='album';
  const set=lessons.filter(x=>x.part===part);
  const tabs='<div class="tabs">'+parts.map((p,i)=>btn(mode+':'+i,p[0]+' <small>'+lessons.filter(x=>x.part===i&&db.record[x.id]).length+'/'+(p[4]-p[3]+1)+'</small>',part===i?'selected':'','aria-pressed="'+(i===part)+'"')).join('')+'</div>';
  let s=tabs;
  if(album){
    s+='<div class="progress"><b>已收集 '+total()+' / 27</b><span>'+ico('star')+' '+stars()+' 枚星标</span></div><div class="meter"><div style="width:'+total()/27*100+'%"></div></div><p class="desc">点亮邮票后可以查看本课笔记，或重玩赢取星标。</p>';
    s+='<div class="albumgrid">'+set.map(x=>btn((db.record[x.id]?'journal:':'begin:')+x.id,stamp(x,!!db.record[x.id],db.record[x.id]?.star)+'<span>'+x.scene+'</span>','','aria-label="第 '+x.id+' 封 '+x.scene+(db.record[x.id]?' 笔记':' 开始')+'"')).join('')+'</div>';
    s+='<div class="noteTools">'+btn('notes',ico('down')+'导出学习笔记','textbtn')+(total()===27?btn('postcard',ico('mail')+'毕业明信片','textbtn'):'')+'</div>';
  }else{
    s+='<p class="desc">'+(map?'每封信都是独立的故事，可以从任意一封开始。':chapter[2])+'</p>';
    if(book)s+='<div class="filter">'+ico('search')+'<input type="search" placeholder="搜索全部 27 课，如邀约、安全感" aria-label="搜索全部课程"></div>';
    s+='<div id="rows">'+renderList(set,map)+'</div>';
    if(book)s+='<div class="noteTools">'+btn('download',ico('down')+'下载完整 Markdown 课程','textbtn')+'</div>';
  }
  popup(map?'章节选择':book?'课程手册':'我的邮票册',s,mode);
  if(book)modal.querySelector('input').oninput=e=>{
    const q=e.target.value.trim();
    $('#rows').innerHTML=renderList(q?lessons.filter(x=>[x.topic,x.title,x.scene,x.key,x.body.join(''),pad(x.id)].some(a=>a.includes(q))):set,false)||'<p class="desc">没有匹配的课，试试另一个词。</p>';
    modal.querySelectorAll('.tabs button').forEach((el,i)=>el.classList.toggle('selected',!q&&part===i))
  };
}
function renderList(set,map){
  return set.map(x=>{
    const r=db.record[x.id],running=round?.id===x.id&&round.stage!=='done';
    const badge=running?'<em>进行中</em>':r?.star?'<em class="gold">'+ico('star')+'</em>':r?'<em>'+ico('check')+'</em>':'';
    return btn((map?'begin:':'read:')+x.id,'<i>'+pad(x.id)+'</i><span>'+(map?x.scene:x.title)+(map?'<small>'+x.title+'</small>':'')+'</span>'+badge+ico('chev'),'row');
  }).join('')
}
function readLesson(id){
 const x=lessons[id-1],e=x.example;
  const jump=btn('book:'+x.part,ico('prev')+'课程目录','textbtn');
  popup('第 '+pad(x.id)+' 课 · '+parts[x.part][0],'<div class="review-head">'+jump+btn('journal:'+id,ico('edit')+'我的笔记','textbtn')+'</div><article class="article"><h2>'+x.title+'</h2>'+
    callout(ico('bulb')+'记住这一点',x.key)+x.body.map(a=>'<p>'+a+'</p>').join('')+
    '<h3>可以怎么做</h3><ol>'+x.steps.map(a=>'<li>'+a+'</li>').join('')+'</ol><h3>生活里的例子</h3><p>'+e[0]+'</p>'+
    callout('容易卡住的做法',e[1],'warm')+callout('换个方式试试',e[2],'good')+'<p>'+e[3]+'</p><h3>自己练一遍</h3><p>'+x.exercise+'</p></article>'+
    actions(playing&&round?.id===id?btn('close','回到游戏','soft'):btn('begin:'+id,ico('play')+'玩这一关','soft'),id<27?nextButton('下一课','read:'+(id+1)):btn('book:2','返回目录','primary')),'read')
}
function journal(id){
  const x=lessons[id-1];
  popup('第 '+pad(id)+' 封 · 我的笔记','<h2>'+x.scene+'</h2>'+callout('课后练习',x.exercise)+'<label for="note">换成自己的话，你会怎么说？</label><textarea id="note" rows="5" maxlength="800" placeholder="给自己留一两句提醒…"></textarea><p class="desc" id="saved">'+(local?'笔记自动保存在这个浏览器中。':'当前环境无法保存，请及时导出。')+'</p><div class="noteTools">'+btn('read:'+id,ico('book')+'完整课程','textbtn')+btn('notes',ico('down')+'导出笔记','textbtn')+'</div>'+
    actions(btn('album:'+x.part,'邮票册','soft'),btn('begin:'+id,ico('play')+(db.record[id]?'重玩这封信':'进入故事'),'primary')),'journal');
  const field=$('#note');field.value=db.notes[id]||'';
  field.oninput=()=>{db.notes[id]=field.value;save();$('#saved').textContent=local?'已自动保存在本机。':'当前环境无法保存，请及时导出。'};
}
function download(file,title){
  const url=URL.createObjectURL(file),link=document.createElement('a');
  link.href=url;link.download=title;document.body.appendChild(link);link.click();link.remove();
  setTimeout(()=>URL.revokeObjectURL(url),10000);
}
const mdFile=t=>new Blob([t],{type:'text/markdown;charset=utf-8'});
function exportNotes(){
  const items=lessons.filter(x=>db.record[x.id]||db.notes[x.id]?.trim());
  const data=['# 心动来信 · 我的学习笔记','已收集 '+total()+' / 27 枚邮票，获得 '+stars()+' 枚星标。'];
  for(const x of items){
    data.push('## '+pad(x.id)+' '+x.title,x.key,'**练习**　'+x.exercise,db.notes[x.id]||'（待记录）');
  }
  if(db.letter)data.push('## 给自己的明信片',db.letter);
  if(!items.length)data.push('## 第一封信',lessons[0].exercise,'我的回答　____________');
  download(mdFile(data.join('\n\n')),'心动来信·我的学习笔记.md');
}
function postcard(){
  popup('毕业明信片','<canvas id="card" width="1200" height="900" aria-label="给自己的纪念明信片"></canvas><label for="letter">寄给未来的自己</label><textarea id="letter" rows="2" maxlength="48"></textarea><p class="desc">最多 48 个字，仅保存在本机。</p>'+actions(btn('home','回到首页','soft'),btn('png',ico('down')+'保存图片','primary','disabled')),'postcard');
  const input=$('#letter'),el=$('#card'),ctx=el.getContext('2d'),im=new Image();
  input.value=db.letter??'愿下一次心动，能坦然开口，也能耐心听完对方的答案。';
  function paint(){
    if(!im.naturalWidth)return;
    ctx.fillStyle='#fffdf8';ctx.fillRect(0,0,1200,900);
    ctx.drawImage(im,0,0,im.width,im.width*.465,30,30,1140,530);
    ctx.fillStyle='#20496a';ctx.font='bold 46px "Songti SC", serif';ctx.fillText('心动来信　·　给未来的我',60,646);
    ctx.fillStyle='#c85359';ctx.font='bold 25px sans-serif';ctx.fillText('晴屿邮局   27 / 27',890,643);
    ctx.fillStyle='#385470';ctx.font='34px "PingFang SC",sans-serif';
    let lines=[''];
    for(const a of Array.from(input.value.replace(/\s+/g,' '))){
      if(ctx.measureText(lines.at(-1)+a).width>1060)lines.push('');
      lines[lines.length-1]+=a;
    }
    lines.slice(0,3).forEach((text,i)=>ctx.fillText(text,60,732+i*55));
    ctx.fillStyle='#ed7c7a';ctx.fillRect(60,684,110,4);
    modal.querySelector('[data-do="png"]').disabled=false;
  }
  im.onload=paint;im.src=art.finale;
  input.oninput=()=>{db.letter=input.value;save();paint()};
}
function help(){
  popup('欢迎来到晴屿','<div class="article help"><p>这个夏天，你带着相机加入了晴屿露天电影节，认识了画海报的插画师林夏。你会在这里收到 27 封信。</p><h3>每封信都是独立的相遇</h3><p>你们可能刚刚认识，也可能已经互有好感。每次都从信里写的当下出发。上一封信的约定不会带到下一封。</p><h3>一封信，三次练习</h3><p>选一句回应，看故事如何发展。随后续写对话、辨别事实或拼出一条消息，最后换个场景试一试。没有倒计时，选错了也能重玩。</p><h3>收集夏天的纪念</h3><p>完成一封就能收集一枚邮票。三轮最终都选中推荐答案会获得星标，重玩只保留最好成绩。集齐 27 枚邮票就能保存毕业明信片。星标只记录练习表现。</p><h3>随时停下来</h3><p>游戏中打开课程手册可以读当前一课。点击邮票可记笔记，选关会切换当前练习。用数字键选择，回车继续，Esc 关闭弹窗。</p><p>'+(local?'进度和笔记存在当前浏览器，换设备、移动文件或清理浏览器数据可能会丢失记录。可随时导出学习笔记。':'当前环境无法持久保存，请及时导出笔记。')+'</p></div>'+actions(btn('download','下载课程','soft'),btn('close','知道了','primary')),'help')
}
modal.addEventListener('click',e=>{if(e.target!==modal)return;const b=modal.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)hide()});


function action(name){
  const [act,arg]=name.split(':'),n=Number(arg),r=round;
  if(db.music&&!audio&&act!=='music'){music();updateBar()}
  switch(act){
    case 'home':hide();if(round?.stage==='done'){round=null;save()}home();break;
    case 'close':hide();break;
    case 'help':help();break;
    case 'start':if(r)begin(r.id,true);else if(left())begin(left());else ending();break;
    case 'begin':begin(n,r?.stage!=='done'&&n===r?.id);break;
    case 'next':if(total()===27)ending();else begin(nextId());break;
    case 'choose':r.pick=n;step('result');break;
    case 'again':begin(current);break;
    case 'extra':r.selected=[];step('task');break;
    case 'tile':{
      const arr=r.selected;
      if(arr.includes(n))arr.splice(arr.indexOf(n),1);
      else if(lesson().kind==='facts'&&arr.length===2){toast('已选两条，再点一次可以取消');return}
      else arr.push(n);
      draw(true);break;
    }
    case 'clear':r.selected=[];draw(true);break;
    case 'reply':r.reply=n;r.extraOK=n===0;step('explain');break;
    case 'submit':r.extraOK=lesson().kind==='facts'?r.selected.slice().sort().join('')==='01':r.selected.join('')==='012';step('explain');break;
    case 'quiz':step('quiz');break;
    case 'answer':claim(n);break;
    case 'album':case 'map':case 'book':
      if(act==='book'&&arg===undefined&&playing&&r)readLesson(current);
      else overview(act,arg===undefined?undefined:n);break;
    case 'read':readLesson(n);break;
    case 'journal':journal(n);break;
    case 'postcard':postcard();break;
    case 'notes':exportNotes();break;
    case 'png':$('#card').toBlob(blob=>{if(blob)download(blob,'来自晴屿的明信片.png')});break;
    case 'download':download(mdFile(course),'心动来信·脱单交友课.md');break;
    case 'music':db.music=!db.music;music();save();updateBar();break;
  }
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-do]');if(b&&!b.disabled)action(b.dataset.do)});
document.addEventListener('keydown',e=>{
  if(modal.open||e.metaKey||e.ctrlKey||e.altKey||e.repeat)return;
  if(e.key==='Escape'&&playing){action('home');return}
  if(/^[1-4]$/.test(e.key)){const option=app.querySelectorAll('.choice')[+e.key-1];if(option){e.preventDefault();option.click()}}
  if(e.key==='Enter'&&(!e.target.closest('button')||e.target.closest('.picked'))){const b=app.querySelector('.primary:not(:disabled)');if(b){e.preventDefault();b.click()}}
});
breeze();save();home();
if(!local)toast('浏览器限制了存储，本次进度只能临时保留');
