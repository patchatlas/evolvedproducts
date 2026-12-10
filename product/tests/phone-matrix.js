// Stock Count RULE: run before every ship. API calls are STUBBED (live KV has a daily list quota; never hit /api/sync from tests). node phone-matrix.js  (bundle in /tmp/prev)
const {chromium}=require('playwright');
const D=[['Small Android 360x640',360,640],['Galaxy A 360x740',360,740],['Pixel 5 393x851',393,851],['Galaxy S 384x854',384,854],['Galaxy S24 Ultra 412x915',412,915],['Pixel 7 Pro 412x892',412,892],['iPhone SE 375x667',375,667],['iPhone 12/13 390x844',390,844],['iPhone 15 Pro 393x852',393,852],['iPhone 15 Pro Max 430x932',430,932],['Short wide 412x700',412,700],['Tall narrow 320x700',320,700],['Tiny 320x568',320,568],['Tablet-ish 600x960',600,960]];
(async()=>{const b=await chromium.launch();let bad=0;
for(const [n,w,h] of D){const c=await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:2,serviceWorkers:'block'});const p=await c.newPage();p.setDefaultTimeout(3000);
await p.route('**/api/**',r=>r.fulfill({status:200,contentType:'application/json',body:JSON.stringify({ok:true,batches:[],last:'',more:false})}));
await p.route('**/stock-count/**',async r=>{const u=new URL(r.request().url());let f='/tmp/prev'+decodeURIComponent(u.pathname);if(f.endsWith('/'))f+='index.html';try{await r.fulfill({path:f})}catch(e){await r.abort()}});
await p.goto('https://wholesalepaymentssf.com/stock-count/');await p.waitForTimeout(2500);
try{await p.fill('input[placeholder="Your name"]','T');await p.click('#whoGun');await p.getByRole('button',{name:'Save',exact:true}).last().click({force:true});}catch(e){}
await p.waitForTimeout(1200);
const r=await p.evaluate(()=>{const q=s=>document.querySelector(s),R=e=>e&&e.getBoundingClientRect();const app=q('#app'),hd=q('header'),svg=q('header svg'),t=q('#tiles'),td=[...document.querySelectorAll('#home > *')].map(R);
const st=R(q('#status'));const ovl=st&&getComputedStyle(q('#status')).display!=='none'&&st.top<R(t).bottom-1;const clip=[...document.querySelectorAll('#tiles button')].some(b=>b.scrollWidth>b.clientWidth+1);const btns=[...document.querySelectorAll('#tiles button')].map(R);const h=innerHeight,w=innerWidth;
const todayB=Math.max(...[...document.querySelectorAll('#home > *')].filter(e=>e!==t&&!e.contains(t)).map(e=>R(e).bottom));
return{scroll:app.scrollHeight>app.clientHeight+1,hdrTop:Math.round(R(hd).top),hdrRight:Math.round(R(hd).right),tilesTop:Math.round(R(t).top),tilesBottom:Math.round(R(t).bottom),todayBottom:Math.round(todayB),h,w,btnMin:Math.round(Math.min(...btns.map(b=>Math.min(b.width,b.height)))),statusOverlap:!!ovl,clipped:clip,textOverflow:btns.some(b=>b.right>w||b.left<0),hOver:document.documentElement.scrollWidth>w}});
const ok=!r.scroll&&r.tilesBottom<=r.h&&r.todayBottom<=r.tilesTop&&!r.textOverflow&&!r.statusOverlap&&!r.clipped&&!r.hOver&&r.hdrTop>=20&&r.btnMin>=60;
if(!ok)bad++;console.log(ok?'OK  ':'FAIL',n,JSON.stringify(r));
await p.screenshot({path:'/tmp/s6/mx-'+w+'x'+h+'.png'});await c.close()}
await b.close();console.log(bad?bad+' FAILED':'ALL PASS');process.exit(bad?1:0)})()
