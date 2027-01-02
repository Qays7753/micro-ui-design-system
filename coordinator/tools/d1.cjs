const {chromium}=require('playwright');const fs=require('fs');const cmap=JSON.parse(fs.readFileSync('cmap.json'));
const grab=(cmap)=>{const own=e=>{for(const c of e.classList)if(cmap[c.split('--')[0]]||cmap[c])return cmap[c.split('--')[0]]||cmap[c];return null};const r=[];
for(const e of document.querySelectorAll('[class*="mds-"]')){const n=own(e);if(!n)continue;let p=e.parentElement,pn=null;while(p&&!(pn=own(p)))p=p.parentElement;if(pn===n)continue;const sig=[...e.classList].filter(c=>c.startsWith('mds-')&&c.includes('--')&&(cmap[c]===n||cmap[c.split('--')[0]]===n)).sort().join(' ');const b=e.getBoundingClientRect();let g=e.closest('[data-lab-gallery-section]')?.id||null;r.push([n,sig,b.width>0&&b.height>0,g,Math.round(b.width),Math.round(b.height)])}return r};
(async()=>{const b=await chromium.launch();const out=[];const errs=[];
const SC={owner:['delivery','drivers','driverDirectory','driverFile','bookingForm','bookingDetail','balances'],driver:['driverOrders','myJobs','driverLog','driverMine','driverBooking','driverApply','driverApplyForm','driverApplyStatus','driverWelcome','driverPrices','driverEdit'],reviewer:['deliveryAdmin','adminDriverRequests','adminDriverReview','adminDriverRecord','adminSuspend','adminHoldings','adminBooking','adminRoad','adminProject']};const SH=[];
const jobs=[];for(const r in SC)for(const s of SC[r])jobs.push([r,s,null]);for(const s of SH)jobs.push(['owner','finance',s]);
const N=6;await Promise.all([...Array(N)].map(async(_,k)=>{const c=await b.newContext({viewport:{width:360,height:780},hasTouch:true,isMobile:true,serviceWorkers:'block',reducedMotion:'reduce'});const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message.slice(0,90)));
await p.goto('http://127.0.0.1:5195/micro-ui-design-system/');await p.waitForTimeout(1500);
for(let i=k;i<jobs.length;i+=N){const [r,s,sh]=jobs[i];try{await p.evaluate(async([r,s,sh])=>{const w=m=>new Promise(f=>setTimeout(f,m));const d=a=>window.__s.dispatch(a);if(window.__s.state.role!==r){d({type:'role/change',role:r});await w(250)}d({type:'ui/closeSheet'});d({type:'ui/navigate',screen:s,kind:'forward'});await w(sh?500:1900);if(sh){d({type:'ui/openSheet',id:sh});await w(1500)}},[r,s,sh]);
const g=await p.evaluate(grab,cmap);out.push({where:r+'/'+s+(sh?'#'+sh:''),g});
await p.screenshot({path:`crawld/${r}-${s}${sh?'-'+sh.replace(/[^a-z0-9]/gi,'_'):''}.png`});
}catch(e){errs.push(s+':'+e.message.slice(0,80))}}}));
const p=await b.newPage({viewport:{width:360,height:780}});await p.goto('file://'+process.argv[2]+'/previews/ds-lab/standalone.html?view=gallery');await p.waitForTimeout(2500);
const gal=await p.evaluate(grab,cmap);fs.writeFileSync('d1.json',JSON.stringify({sim:out,gal}));console.log(out.length,'of',jobs.length,[...new Set(errs)].slice(0,8));await b.close()})()
