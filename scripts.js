/* U-LANDING-CRIT1-20261211: wallet, tilt, magnetic and ticker scripts removed; quieter canvas; book section script. */
/* U-LANDING-AUDIT1-20261211: reduced-motion support, canvas paused off-screen, FAQ library removed,
   missing semicolons fixed (two IIFEs were being called as functions), phone menu,
   and the real MOCK paper book in place of the hardcoded "live" panel. */
const RM=!!(window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches)
const html=document.documentElement,themeBtn=document.getElementById("themeBtn")
const themeLabel=t=>themeBtn.setAttribute("aria-label",t==="dark"?"Switch to light theme":"Switch to dark theme")
const saved=localStorage.getItem("cm-theme")
const init=saved||(window.matchMedia("(prefers-color-scheme:dark)").matches?"dark":"light")
html.setAttribute("data-theme",init);themeBtn.textContent=init==="dark"?"☀️":"🌙";themeLabel(init)
themeBtn.addEventListener("click",()=>{
  const next=html.getAttribute("data-theme")==="dark"?"light":"dark"
  html.setAttribute("data-theme",next);themeBtn.textContent=next==="dark"?"☀️":"🌙";themeLabel(next)
  localStorage.setItem("cm-theme",next)
})
const revEls=document.querySelectorAll(".reveal")
const obs=new IntersectionObserver(entries=>{
  entries.forEach((e,i)=>{if(e.isIntersecting)setTimeout(()=>e.target.classList.add("vis"),i*70)})
},{threshold:0.1})
revEls.forEach(r=>obs.observe(r))
window.addEventListener("scroll",()=>{
  document.getElementById("nav").style.boxShadow=scrollY>60?"0 4px 40px rgba(0,0,0,0.5)":"none"
})

;/* FAQ is native <details name="faq"> now: no accordion library or init needed.
   The leading semicolon keeps the scroll handler above from being called by the IIFE below. */

/* ── Phone menu ── */
;(function(){
  const btn=document.getElementById("menuBtn"),links=document.getElementById("navLinks")
  if(!btn||!links)return
  function set(open){
    links.classList.toggle("open",open)
    btn.setAttribute("aria-expanded",String(open))
    btn.setAttribute("aria-label",open?"Close menu":"Open menu")
  }
  btn.addEventListener("click",()=>set(!links.classList.contains("open")))
  links.addEventListener("click",e=>{if(e.target.closest("a"))set(false)})
  document.addEventListener("keydown",e=>{if(e.key==="Escape"&&links.classList.contains("open")){set(false);btn.focus()}})
  window.addEventListener("resize",()=>{if(innerWidth>900)set(false)})
})();

/* ── The operator's real MOCK paper books, one per venue (U-LANDING-BINGX1-20261211).
   The trades table holds the archived Bybit book (to 8 Dec 2026), the Hyperliquid paper book and the
   current BingX book; each is shown on its own, from a $10,000 start. Read-only, public anon key. ── */
;(function(){
  if(!document.getElementById("bookPanel"))return
  const API="https://aauypnqsmyxzacchbiya.supabase.co/rest/v1/"
  const KEY="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFhdXlwbnFzbXl4emFjY2hiaXlhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzY5Nzg2MDUsImV4cCI6MjA5MjU1NDYwNX0.H8RbnYbUb55jr0RnOVpca2wkYgv_jKs8NuUHjruqWls"
  const TG="7093901111",START=10000,PAGE=1000
  const $=id=>document.getElementById(id)
  const state=$("bookState"),retry=$("bkRetry"),tabs=[...document.querySelectorAll(".book-tab[data-venue]")]
  const panel=$("bookPanel")
  const money=n=>(n<0?"-$":"+$")+Math.abs(n).toLocaleString("en-US",{minimumFractionDigits:2,maximumFractionDigits:2})
  const bal=n=>"$"+Math.round(n).toLocaleString("en-US")
  const day=d=>d?new Date(d).toLocaleDateString("en-GB",{day:"numeric",month:"short"}):""
  const long=d=>d?new Date(d).toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"}):"—"
  const BOOKS={
    bingx:{label:"current BingX",note:(a,b)=>"The current book, priced from BingX. It started on "+a+", after the bot moved from Bybit to BingX on 8 December 2026."},
    bybit:{label:"archived Bybit",note:(a,b)=>"Archived. Priced from Bybit from "+a+" until the bot left Bybit on "+b+". Recorded before paper liquidation was modelled (11 December 2026); a replay estimates some 10x-and-higher trades would have been liquidated."},
    hyperliquid:{label:"Hyperliquid side",note:(a,b)=>"A separate paper book priced from Hyperliquid, run alongside the main one since "+a+"."}
  }
  let byVenue={},loaded=false,fromRetry=false
  async function page(off,signal){
    const r=await fetch(API+"trades?select=venue,mode,session,profit_abs,close_date,open_date,is_open&user_id=eq."+TG+"&order=id.asc&limit="+PAGE+"&offset="+off,
      {headers:{apikey:KEY,Authorization:"Bearer "+KEY},signal})
    if(!r.ok)throw new Error("supabase "+r.status)
    return r.json()
  }
  function set(id,txt,cls){const el=$(id);el.textContent=txt;el.className="mr-val "+cls}
  function clear(){
    ["bkTrades","bkWin","bkPnl","bkDd"].forEach(id=>set(id,"—","neu"))
    ;["bkStart","bkLow","bkEnd","bkSummary","bkMix"].forEach(id=>{$(id).textContent=""})
    $("bkCurve").innerHTML="";$("bkLast").textContent="—"
  }
  function drawCurve(c,dates){
    const svg=$("bkCurve"),lo=Math.min(...c),hi=Math.max(...c),span=(hi-lo)||1,n=(c.length-1)||1
    const y=v=>(56-(v-lo)/span*52).toFixed(1),x=i=>(i/n*300).toFixed(1)
    const line="M"+c.map((v,i)=>x(i)+","+y(v)).join(" L"),base=+y(START)
    const low=c.indexOf(lo)
    svg.innerHTML='<defs><clipPath id="bkAbove"><rect x="0" y="0" width="300" height="'+base+'"/></clipPath>'
      +'<clipPath id="bkBelow"><rect x="0" y="'+base+'" width="300" height="'+(60-base)+'"/></clipPath></defs>'
      +'<path d="M0,'+base+' L300,'+base+'" style="stroke:var(--text);stroke-opacity:0.4" stroke-dasharray="3 4" fill="none"/>'
      +(lo<START?'<path d="M'+x(low)+',2 L'+x(low)+',58" style="stroke:var(--down);stroke-opacity:0.55" stroke-dasharray="2 3" fill="none"/>':"")
      +'<path d="'+line+'" clip-path="url(#bkAbove)" style="stroke:var(--teal)" stroke-width="1.5" fill="none"/>'
      +'<path d="'+line+'" clip-path="url(#bkBelow)" style="stroke:var(--down)" stroke-width="1.5" fill="none"/>'
    const ax=(v,d)=>bal(v)+'<span class="ax-d"> · '+day(d)+"</span>"
    $("bkStart").innerHTML=ax(START,dates[0])
    $("bkLow").innerHTML=lo<START?"low "+ax(lo,dates[low]):""
    $("bkEnd").innerHTML=ax(c[c.length-1],dates[dates.length-1])
    svg.setAttribute("aria-label","Paper balance over "+(c.length-1).toLocaleString("en-US")+" closed trades: from "+bal(START)+" to "+bal(c[c.length-1])
      +(lo<START?", lowest "+bal(lo)+" on "+day(dates[low]):"")+". Red where the balance is below its $10,000 start.")
  }
  function stats(rows){
    const closed=rows.filter(r=>!r.is_open).sort((a,b)=>String(a.close_date).localeCompare(String(b.close_date)))
    const pnl=closed.map(r=>+r.profit_abs||0),curve=[START]
    let eq=START,peak=START,dd=0,ddPeak=START
    pnl.forEach(p=>{eq+=p;curve.push(eq);if(eq>peak)peak=eq;const d=(peak-eq)/peak;if(d>dd){dd=d;ddPeak=peak}})
    return{closed,pnl,curve,dd,ddPeak,first:rows.map(r=>r.open_date).filter(Boolean).sort()[0]}
  }
  function renderAll(){
    const ORD=["bingx","bybit","hyperliquid"],vs=Object.keys(byVenue).sort((a,b)=>(ORD.indexOf(a)+1||9)-(ORD.indexOf(b)+1||9)),el=$("bkAll")
    if(vs.length<2){el.textContent="";return}
    let n=0,first=null
    const up=[],NAME={bingx:"BingX",bybit:"the Bybit archive",hyperliquid:"the Hyperliquid side book"}
    vs.forEach(v=>{const s=stats(byVenue[v]);n+=s.closed.length
      if(s.pnl.reduce((a,b)=>a+b,0)>0)up.push(NAME[v]||v)
      if(s.first&&(!first||s.first<first))first=s.first})
    el.textContent=(vs.length===3?"All three books":"All "+vs.length+" books")+" together: "+n.toLocaleString("en-US")
      +" closed paper trades since "+long(first)+", every one published."
      +(!up.length?"":up.length===vs.length?" All "+(vs.length===3?"three":vs.length)+" books are net positive after fees."
        :" "+(()=>{const s=up.length<2?up[0]:up.slice(0,-1).join(", ")+" and "+up[up.length-1];return s[0].toUpperCase()+s.slice(1)})()
        +(up.length===1?" is":" are")+" net positive after fees.")
  }
  const KIND=r=>{const m=r.mode||""
    if(m==="quadrot"||m==="quadrot_hl")return"QuadRot"
    if(m==="pocvp")return"POC VP"
    if(m==="donchian")return"Donchian"
    if(m==="nysess"||m==="ny_session")return"NY session"
    if(m==="sutamm"||r.session==="sutamm")return"SUTAMM"
    if(m==="livingcard")return"tapped cards"
    if(m==="manual_legacy")return"older manual trades"
    if(m==="scalp")return"scalp"
    return"other"}
  const OPS=["QuadRot","POC VP","Donchian","NY session"],USER=["tapped cards","SUTAMM"]
  const GLOSS={"QuadRot":"5-minute momentum","POC VP":"volume levels, switched off 11 Dec","Donchian":"daily channel breakouts","NY session":"New York hours test"}
  const cnt=x=>"<b>"+x.toLocaleString("en-US")+"</b>"
  function mix(closed,venue){
    const c={},net={}
    closed.forEach(r=>{const k=KIND(r);c[k]=(c[k]||0)+1;net[k]=(net[k]||0)+(+r.profit_abs||0)})
    const by=ks=>ks.filter(k=>c[k]).sort((a,b)=>c[b]-c[a])
    const u=by(USER),un=u.reduce((s,k)=>s+c[k],0),uv=u.reduce((s,k)=>s+net[k],0)
    const ops=by(OPS),rest=by(Object.keys(c).filter(k=>!USER.includes(k)&&!OPS.includes(k)))
    let h='<span class="mx"><b>What invited users run</b> (cards you tap, plus SUTAMM auto-execute): '
      +(un?cnt(un)+" closed trade"+(un>1?"s":"")+', net <b class="'+(uv>=0?"up":"dn")+'">'+money(uv)+"</b>"+(venue==="bybit"?" (before liquidation was modelled)":"")+(un<30&&closed.length>=30?". Too few to judge yet.":"."):"none in this book.")+"</span>"
    if(ops.length)h+='<span class="mx"><b>Operator-only tests</b>, not open to invited users: '+ops.map(k=>cnt(c[k])+" "+k+" ("+GLOSS[k]+")").join(" · ")+".</span>"
    if(rest.length)h+='<span class="mx">Also in this book: '+rest.map(k=>cnt(c[k])+" "+k).join(" · ")+".</span>"
    $("bkMix").innerHTML=h
    $("bkMixSum").textContent="What's in this book: "+(un?un.toLocaleString("en-US")+" of "+closed.length.toLocaleString("en-US"):"none of its "+closed.length.toLocaleString("en-US"))+" trades are what invited users run"
  }
  function show(venue){
    if(!loaded)return
    tabs.forEach(t=>t.setAttribute("aria-pressed",String(t.dataset.venue===venue)))
    const rows=byVenue[venue]||[],book=BOOKS[venue]
    const {closed,pnl,curve,dd,ddPeak}=stats(rows)
    set("bkOpen",String(rows.length-closed.length),"neu")
    const first=rows.map(r=>r.open_date).filter(Boolean).sort()[0]
    clear()
    if(!closed.length){
      state.textContent="No closed trades in this book yet."
      $("bkNote").textContent=book.note(long(first),"")+" Paper trading from a $10,000 start."
      return
    }
    state.textContent=""
    const net=pnl.reduce((a,b)=>a+b,0),wins=pnl.filter(p=>p>0).length
    const lastClose=closed[closed.length-1].close_date
    const pct=net/START*100
    set("bkTrades",closed.length.toLocaleString("en-US"),"neu")
    set("bkWin",(wins/closed.length*100).toFixed(1)+"%","neu")
    set("bkPnl",money(net)+" ("+(net>=0?"+":"")+pct.toFixed(2)+"%)",net>=0?"up":"dn")
    set("bkDd",dd>0?"-"+(dd*100).toFixed(1)+"%":"0%",dd>0?"dn":"neu")
    if(dd>0)$("bkDd").insertAdjacentHTML("beforeend",'<span class="mr-from"> from '+bal(ddPeak)+"</span>")
    $("bkLast").textContent=long(lastClose)
    mix(closed,venue)
    $("bkNote").textContent=book.note(long(first),long(lastClose))+" Paper trading from a $10,000 start."
    $("bkSummary").textContent="The "+book.label+" book: "+(pct>=0?"+":"")+pct.toFixed(2)+"% after fees, across "
      +closed.length.toLocaleString("en-US")+" closed paper trade"+(closed.length===1?"":"s")+"."+(closed.length<30?" Early days for this book.":"")
    drawCurve(curve,[first,...closed.map(r=>r.close_date)])
  }
  tabs.forEach(t=>t.addEventListener("click",()=>show(t.dataset.venue)))
  async function load(){
    const ctl=new AbortController(),timer=setTimeout(()=>ctl.abort(),10000)
    loaded=false;retry.disabled=true;panel.classList.remove("is-error")
    state.textContent="Loading the paper book…";$("bkAll").textContent=""
    tabs.forEach(t=>{t.hidden=false;t.disabled=true})
    try{
      const rows=[]
      for(let off=0;off<50000;off+=PAGE){const b=await page(off,ctl.signal);rows.push(...b);if(b.length<PAGE)break}
      byVenue={}
      rows.forEach(r=>{const v=BOOKS[r.venue]?r.venue:"bybit";(byVenue[v]=byVenue[v]||[]).push(r)})
      loaded=true
      const refocus=fromRetry;fromRetry=false
      retry.hidden=true;retry.disabled=false
      tabs.forEach(t=>{t.hidden=!byVenue[t.dataset.venue];t.disabled=false})
      $("bkUpdated").textContent="loaded "+new Date().toLocaleTimeString("en-GB",{hour:"2-digit",minute:"2-digit"})
      show(byVenue.bingx?"bingx":Object.keys(byVenue)[0]||"bingx")
      renderAll()
      if(refocus){const on=tabs.find(t=>t.getAttribute("aria-pressed")==="true");if(on)on.focus()}
    }catch(e){
      tabs.forEach(t=>{t.hidden=true});panel.classList.add("is-error")
      state.textContent="Couldn’t load the paper books just now. Try again, or open the full trade list below."
      retry.hidden=false;retry.disabled=false
      if(fromRetry){fromRetry=false;retry.focus()}
    }finally{clearTimeout(timer)}
  }
  retry.addEventListener("click",()=>{fromRetry=true;load()})
  load()
})();

/* U-LANDING-CRIT5-20261212: session times in the visitor's own time zone (SGT stays for SGT visitors and without JS) */
(function(){
  const clocks=document.querySelectorAll(".sess-clock[data-utc]")
  if(!clocks.length||new Date().getTimezoneOffset()===-480)return
  clocks.forEach(el=>{
    const [h,m]=el.dataset.utc.split(":").map(Number),d=new Date()
    d.setUTCHours(h,m,0,0)
    const sgt=el.textContent
    el.textContent=d.toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})+" your time"
    el.title=sgt
  })
})();

/* U-LANDING-CRIT6-20261212: on phones the theme toggle lives in the menu; it drives the header button */
(function(){
  const b=document.getElementById("themeBtn2"),main=document.getElementById("themeBtn")
  if(!b||!main)return
  const sync=()=>{const dark=document.documentElement.getAttribute("data-theme")==="dark"
    b.innerHTML='<span aria-hidden="true">'+(dark?"☀️":"🌙")+"</span> "+(dark?"Light theme":"Dark theme")}
  sync()
  b.addEventListener("click",()=>{main.click();sync()})
})();
