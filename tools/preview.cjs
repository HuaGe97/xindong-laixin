const {chromium}=require('playwright'),path=require('path');
const {pathToFileURL}=require('url');
(async()=>{
const browser=await chromium.launch({channel:'chrome',headless:true});
try{
 const p=await browser.newPage({reducedMotion:'reduce'});p.setDefaultTimeout(4000);
 p.on('pageerror',err=>console.log('error',err.message));
 p.on('console',m=>{if(m.type()==='error')console.log('console',m.text().slice(0,150))});
 await p.goto(pathToFileURL(path.resolve('index.html')).href);
 const shot=async(k,w,h)=>{
  await p.setViewportSize({width:w,height:h});await p.waitForTimeout(150);
  console.log(k,await p.evaluate(()=>[document.body.scrollWidth,document.body.scrollHeight,document.querySelector('#scenery img')?.naturalWidth]));
  await p.screenshot({path:'/private/tmp/qy-'+k+'.jpg',quality:85,fullPage:true})
 };
 const press=action=>p.locator('[data-do="'+action+'"]').first().click();
 await shot('desktop',1440,900);await shot('wide',1280,720);await shot('phone',390,844);await shot('tablet',810,1080);
 await press('start');await shot('play',1280,720);await shot('phone-play',390,844);
 await press('choose:0');await shot('result',1280,750);
 await press('extra');await press('reply:0');await press('quiz');await press('answer:0');
 await shot('done',1280,740);await press('album');await shot('album',1250,768);await press('close');
 await press('next');await press('choose:2');await press('extra');await press('tile:2');await shot('tile',375,720);
 await press('book');await shot('read',1440,800);await press('close');await press('map');await shot('map',1280,800)
}finally{await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1})
