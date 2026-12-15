// Run locally with Node, Playwright and Chrome, using a fresh temporary profile.
const {chromium}=require('playwright'),path=require('path'),fs=require('fs'),os=require('os');
const {pathToFileURL}=require('url'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true});
 try{
  const page=await browser.newPage({viewport:{width:1366,height:768},reducedMotion:'reduce',acceptDownloads:true});
  page.setDefaultTimeout(4000);
  const errors=[];console.log('Test images',os.tmpdir());
  page.on('pageerror',e=>errors.push(e.message));page.on('request',r=>{if(!/^(file:|data:|blob:)/.test(r.url()))errors.push(r.url().slice(0,30))});
  await page.goto(pathToFileURL(path.resolve('index.html')).href);
  const click=async act=>page.locator('[data-do="'+act+'"]:visible').last().click();
  const download=async act=>{
   const done=page.waitForEvent('download');await click(act);
   const file=await done;assert.equal(await file.failure(),null);return fs.readFileSync(await file.path())
  };
  await click('music');await click('music');await click('book');
  await page.fill('input[type=search]','安全感');await click('read:12');assert.match(await page.innerText('.article'),/安全感/);
  await click('journal:12');await page.fill('textarea','周六准时出发，晚点要通知。');
  assert.ok((await download('notes')).toString().includes('周六准时出发'));
  await click('close');await click('help');assert.equal((await download('download')).toString(),fs.readFileSync('心动来信·脱单交友课.md','utf8'));
  await click('close');await click('start');await click('choose:2');await click('extra');
  await page.reload();await click('start');assert.match(await page.innerText('main'),/开了一天会/);await click('reply:0');await click('extra');await click('reply:1');await click('quiz');await click('answer:1');
  assert.equal(await page.evaluate(()=>total()),1);
  await click('quiz');await click('answer:0');
  await click('next');await click('choose:0');await click('extra');await click('tile:2');await click('tile:3');
  await click('submit');await click('extra');await click('tile:1');await click('tile:0');await click('submit');await click('quiz');await click('answer:0');
  await click('next');await click('choose:0');await click('extra');await click('tile:1');await click('tile:2');await click('clear');for(const i of [0,1,2])await click('tile:'+i);
  await click('submit');await click('quiz');await click('answer:0');await click('home');
  await click('album');await click('album:1');await click('close');await click('map');await click('map:2');await click('begin:27');await click('book');await click('close');
  console.log('Verified menu, progress, downloads and real clicks for all three interaction types.');
  const check=await page.evaluate(()=>{
    let branches=0,turns=0,extra=0,over=0;let samples=[];
    const doIt=(cmd)=>{
      const b=app.querySelector('[data-do="'+cmd+'"]');
      if(!b||b.disabled)throw new Error([current,round.stage,cmd].join(' '));
      b.click()
    };
    for(let i=1;i<=27;i++){
      begin(i);
      for(const pick of [2,1,0]){
        if(pick!==2)doIt('again');
        doIt('choose:'+pick);branches++;
        if(!app.innerText.includes(lesson().options[pick][1]))throw Error('incorrect result');
        doIt('extra');
        if(lesson().kind==='replies'){
          if(!app.innerText.includes(lesson().task[pick][0]))throw Error('incorrect branch');
          doIt('reply:1');doIt('extra');doIt('reply:0');turns+=2
        }else{
          const facts=lesson().kind==='facts';
          (facts?[2,3]:[1,0,2]).forEach(k=>doIt('tile:'+k));doIt('submit');
          if(round.extraOK)throw Error('invalid task pass');doIt('extra');
          (facts?[1,0]:[0,1,2]).forEach(k=>doIt('tile:'+k));doIt('submit');extra+=2;
        }
        if(!round.extraOK)throw Error('valid answer rejected');
        doIt('quiz');doIt('answer:'+(pick?1:0));
        if(pick===0&&!db.record[i].star)throw Error('no star');
        if(document.documentElement.scrollWidth>innerWidth)over++;
        if(document.documentElement.scrollHeight>innerHeight+4)samples.push([i,document.documentElement.scrollHeight]);
      }
    }
    return {branches,turns,extra,over,samples,total:total(),stars:stars(),next:app.querySelector('[data-do="next"]').textContent}
  });
  console.log(check);assert.equal(check.stars,27);assert.equal(check.over,0);
  await click('next');await click('postcard');await page.fill('textarea','记得用自己的声音说。');
  const png=await download('png');assert.equal(png.readUInt32BE(16),1200);assert.equal(png.readUInt32BE(20),900);
  await page.screenshot({path:path.join(os.tmpdir(),'qy-card.jpg'),quality:80});
  await click('home');await page.reload();await click('start');assert.match(await page.innerText('main'),/给夏天的你/);
  await click('album');await click('album:1');await page.screenshot({path:path.join(os.tmpdir(),'qy-full.jpg'),quality:85});await click('journal:12');assert.match(await page.inputValue('textarea'),/周六/);await click('close');
  for(const [w,h] of [[320,568],[390,844],[768,1024],[844,390],[1280,720],[1366,768],[1920,1080]]){
    await page.setViewportSize({width:w,height:h});
    const bounds=await page.evaluate(()=>{
      let horizontal=0,cut=0,scroll=0;
      const test=()=>{
        if(document.documentElement.scrollWidth>innerWidth+1)horizontal++;
        if(document.documentElement.scrollHeight>innerHeight+5)scroll++;
        if([...document.querySelectorAll('.paper,.choice,button')].some(e=>e.scrollWidth>e.clientWidth+3))cut++;
      };
      home();test();
      for(let i=1;i<=27;i++){
        begin(i);test();action('choose:0');test();action('extra');test();action('quiz');test();action('answer:0');test();
      }
      return {horizontal,cut,scroll}
    });
    console.log(w,h,bounds);assert.equal(bounds.horizontal,0)
  }
  assert.deepEqual(errors,[]);console.log('All checks passed.');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
