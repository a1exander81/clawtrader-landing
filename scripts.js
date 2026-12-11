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
const canvas=document.getElementById("wormhole-canvas")
const ctx=canvas.getContext("2d")
function resizeCanvas(){canvas.width=innerWidth;canvas.height=document.getElementById("hero").offsetHeight||innerHeight}
resizeCanvas();window.addEventListener("resize",()=>{resizeCanvas();if(RM)frame()})
class Beam{
  constructor(){this.reset(true)}
  reset(init){
    this.angle=Math.random()*Math.PI*2
    this.speed=0.0003+Math.random()*0.0005
    this.radius=60+Math.random()*200
    this.arcLen=0.25+Math.random()*0.55
    this.width=0.8+Math.random()*2.5
    this.opacity=0
    this.maxOpacity=0.03+Math.random()*0.07
    this.life=init?Math.floor(Math.random()*300):0
    this.maxLife=180+Math.random()*250
    const r=Math.random()
    this.hue=r<0.5?18+Math.random()*12:r<0.75?200+Math.random()*20:265+Math.random()*20
    this.sat=65+Math.random()*30
    this.spiralR=0.75+Math.random()*0.5
    this.cx=canvas.width*(0.45+Math.random()*0.2)
    this.cy=canvas.height*(0.35+Math.random()*0.3)
  }
  update(){
    this.angle+=this.speed;this.life++
    const fl=50
    if(this.life<fl)this.opacity=(this.life/fl)*this.maxOpacity
    else if(this.life>this.maxLife-fl)this.opacity=((this.maxLife-this.life)/fl)*this.maxOpacity
    else this.opacity=this.maxOpacity
    if(this.life>=this.maxLife)this.reset()
  }
  draw(c){
    const a2=this.angle+this.arcLen
    const x1=this.cx+Math.cos(this.angle)*this.radius*this.spiralR
    const y1=this.cy+Math.sin(this.angle)*this.radius
    const x2=this.cx+Math.cos(a2)*(this.radius+140)*this.spiralR
    const y2=this.cy+Math.sin(a2)*(this.radius+140)
    const g=c.createLinearGradient(x1,y1,x2,y2)
    g.addColorStop(0,`hsla(${this.hue},${this.sat}%,62%,0)`)
    g.addColorStop(0.25,`hsla(${this.hue},${this.sat}%,67%,${this.opacity})`)
    g.addColorStop(0.75,`hsla(${this.hue},${this.sat}%,72%,${this.opacity*0.7})`)
    g.addColorStop(1,`hsla(${this.hue},${this.sat}%,62%,0)`)
    c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2)
    c.strokeStyle=g;c.lineWidth=this.width;c.lineCap="round";c.stroke()
    // Pulsating light orb travelling along the beam
    const t=Math.min(1,(this.life%120)/120)
    const px=x1+(x2-x1)*t
    const py=y1+(y2-y1)*t
    const pulse=0.5+0.5*Math.sin(this.life*0.12)
    const orbSize=1.5+pulse*2.5
    const orbOpacity=this.opacity*3*pulse
    const og=c.createRadialGradient(px,py,0,px,py,orbSize*4)
    og.addColorStop(0,`hsla(${this.hue},100%,90%,${orbOpacity})`)
    og.addColorStop(0.3,`hsla(${this.hue},${this.sat}%,70%,${orbOpacity*0.6})`)
    og.addColorStop(1,`hsla(${this.hue},${this.sat}%,60%,0)`)
    c.beginPath();c.arc(px,py,orbSize*4,0,Math.PI*2)
    c.fillStyle=og;c.fill()
    c.beginPath();c.arc(px,py,orbSize*0.5,0,Math.PI*2)
    c.fillStyle=`hsla(${this.hue},100%,95%,${orbOpacity*1.5})`
    c.fill()
  }
}
const beams=Array.from({length:65},()=>new Beam())
let mX=0.5,mY=0.5
document.addEventListener("mousemove",e=>{mX=e.clientX/innerWidth;mY=e.clientY/innerHeight})
function drawGlow(){
  const cx=canvas.width*(0.5+mX*0.06),cy=canvas.height*(0.48+mY*0.05)
  const g=ctx.createRadialGradient(cx,cy,0,cx,cy,canvas.width*0.28)
  g.addColorStop(0,"rgba(255,85,0,0.04)");g.addColorStop(0.5,"rgba(80,40,180,0.015)");g.addColorStop(1,"rgba(0,0,0,0)")
  ctx.fillStyle=g;ctx.fillRect(0,0,canvas.width,canvas.height)
}
function frame(){
  ctx.clearRect(0,0,canvas.width,canvas.height)
  drawGlow()
  beams.forEach(b=>{
    b.cx=canvas.width*(0.52+mX*0.06);b.cy=canvas.height*(0.48+mY*0.05)
    b.update();b.draw(ctx)
  })
}
let heroOn=true,raf=0
function animate(){frame();raf=heroOn?requestAnimationFrame(animate):0}
if(RM){for(let i=0;i<120;i++)beams.forEach(b=>b.update());frame()}
else{
  animate()
  // stop drawing while the hero is off-screen
  new IntersectionObserver(es=>{heroOn=es[0].isIntersecting;if(heroOn&&!raf)animate()}).observe(document.getElementById("hero"))
}
function addTilt(sel){
  document.querySelectorAll(sel).forEach(card=>{
    card.addEventListener("mousemove",e=>{
      const r=card.getBoundingClientRect()
      const x=(e.clientX-r.left)/r.width-0.5
      const y=(e.clientY-r.top)/r.height-0.5
      card.style.transform=`perspective(500px) rotateY(${x*18}deg) rotateX(${-y*18}deg) translateZ(14px) scale(1.03)`
    })
    card.addEventListener("mouseleave",()=>{
      card.style.transform="perspective(500px) rotateY(0deg) rotateX(0deg) translateZ(0) scale(1)"
    })
  })
}
if(!RM){addTilt(".sess-card");addTilt(".feat-item");addTilt(".how-item");addTilt(".social-card")}
if(innerWidth<=900&&!RM){
  const cards=document.querySelectorAll(".sess-card,.feat-item,.social-card")
  const mObs=new IntersectionObserver(entries=>{
    entries.forEach(e=>{
      e.target.style.transform=e.isIntersecting
        ?"perspective(500px) rotateY(0deg) rotateX(0deg)"
        :"perspective(500px) rotateY(-3deg) rotateX(2deg)"
    })
  },{threshold:0.35})
  cards.forEach(c=>mObs.observe(c))
}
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

/* ── Wallet Connect (multi-provider EVM, EIP-6963 discovery) ──
   Detects every installed EVM wallet (MetaMask, OKX Wallet, Coinbase Wallet, Rabby,
   Trust Wallet, etc.) via EIP-6963 announce/request, falls back to legacy
   window.ethereum / window.ethereum.providers for wallets that haven't adopted 6963.
   Remembers the chosen wallet by rdns for silent reconnect on reload.
   Upgrade path: swap for Reown AppKit once REOWN_PROJECT_ID exists, for WalletConnect/mobile. */
(function(){
  const btn=document.getElementById("walletBtn")
  const menu=document.getElementById("walletMenu")
  const wrap=document.querySelector(".wallet-wrap")
  if(!btn||!menu||!wrap)return

  const SHORT=a=>a.slice(0,4)+"…"+a.slice(-3)
  const CONNECTED_KEY="cm-wallet-connected"
  const RDNS_KEY="cm-wallet-rdns"

  const discovered=new Map()
  let activeProvider=null
  let activeAddress=null
  let hovering=false

  window.addEventListener("eip6963:announceProvider",e=>{
    const {info,provider}=e.detail
    discovered.set(info.rdns,{info,provider})
  })
  window.dispatchEvent(new Event("eip6963:requestProvider"))

  function legacyList(){
    const list=[]
    const eth=window.ethereum
    if(!eth)return list
    const tag=p=>p.isMetaMask?{name:"MetaMask",rdns:"io.metamask"}
      :(p.isOkxWallet||p.isOKExWallet)?{name:"OKX Wallet",rdns:"com.okex.wallet"}
      :p.isCoinbaseWallet?{name:"Coinbase Wallet",rdns:"com.coinbase.wallet"}
      :p.isRabby?{name:"Rabby",rdns:"io.rabby"}
      :p.isTrust?{name:"Trust Wallet",rdns:"com.trustwallet.app"}
      :{name:"Injected Wallet",rdns:"legacy.unknown"}
    if(Array.isArray(eth.providers)&&eth.providers.length){
      eth.providers.forEach(p=>{const t=tag(p);list.push({info:{name:t.name,rdns:t.rdns,icon:null},provider:p})})
    }else{
      const t=tag(eth)
      list.push({info:{name:t.name,rdns:t.rdns,icon:null},provider:eth})
    }
    return list
  }

  function allWallets(){
    if(discovered.size)return Array.from(discovered.values())
    return legacyList()
  }

  function renderIdle(){
    btn.classList.remove("wallet-connected")
    btn.textContent="🔗 Connect Wallet"
  }
  function renderConnected(){
    btn.classList.add("wallet-connected")
    btn.textContent=hovering?"Disconnect":SHORT(activeAddress)
  }
  function render(){activeAddress?renderConnected():renderIdle()}

  function disconnect(){
    activeProvider=null;activeAddress=null;hovering=false
    localStorage.removeItem(CONNECTED_KEY);localStorage.removeItem(RDNS_KEY)
    render()
  }

  async function connectTo(entry){
    try{
      const accounts=await entry.provider.request({method:"eth_requestAccounts"})
      if(accounts&&accounts.length){
        activeProvider=entry.provider;activeAddress=accounts[0]
        localStorage.setItem(CONNECTED_KEY,"1");localStorage.setItem(RDNS_KEY,entry.info.rdns)
        entry.provider.on&&entry.provider.on("accountsChanged",accs=>{
          if(accs.length){activeAddress=accs[0];render()}
          else disconnect()
        })
        render()
      }
    }catch(e){console.warn("wallet connect rejected or failed",e)}
    closeMenu()
  }

  function openMenu(){
    const wallets=allWallets()
    menu.innerHTML=""
    if(!wallets.length){
      const empty=document.createElement("div")
      empty.className="wallet-menu-empty"
      empty.textContent="No EVM wallet detected"
      menu.appendChild(empty)
      const link=document.createElement("a")
      link.href="https://metamask.io/download";link.target="_blank"
      link.className="wallet-menu-item"
      link.textContent="Install MetaMask →"
      menu.appendChild(link)
    }else{
      wallets.forEach(entry=>{
        const item=document.createElement("button")
        item.className="wallet-menu-item";item.type="button"
        if(entry.info.icon){
          const img=document.createElement("img")
          img.src=entry.info.icon;img.alt=""
          item.appendChild(img)
        }
        const label=document.createElement("span")
        label.textContent=entry.info.name
        item.appendChild(label)
        item.addEventListener("click",()=>connectTo(entry))
        menu.appendChild(item)
      })
    }
    menu.classList.add("open")
  }
  function closeMenu(){menu.classList.remove("open")}

  btn.addEventListener("click",()=>{
    if(activeAddress){disconnect();return}
    const wallets=allWallets()
    if(wallets.length===1)connectTo(wallets[0])
    else menu.classList.contains("open")?closeMenu():openMenu()
  })
  btn.addEventListener("mouseenter",()=>{if(activeAddress){hovering=true;render()}})
  btn.addEventListener("mouseleave",()=>{if(activeAddress){hovering=false;render()}})
  document.addEventListener("click",e=>{if(!wrap.contains(e.target))closeMenu()})

  async function silentReconnect(){
    const wasConnected=localStorage.getItem(CONNECTED_KEY)==="1"
    const savedRdns=localStorage.getItem(RDNS_KEY)
    if(!wasConnected||!savedRdns)return
    await new Promise(r=>setTimeout(r,150))
    const wallets=allWallets()
    const match=wallets.find(w=>w.info.rdns===savedRdns)||wallets[0]
    if(!match)return
    try{
      const accounts=await match.provider.request({method:"eth_accounts"})
      if(accounts&&accounts.length){
        activeProvider=match.provider;activeAddress=accounts[0]
        match.provider.on&&match.provider.on("accountsChanged",accs=>{
          if(accs.length){activeAddress=accs[0];render()}
          else disconnect()
        })
        render()
      }
    }catch(e){/* ignore silent-reconnect failures */}
  }
  render()
  silentReconnect()
})();

/* ── Scroll-linked hero parallax (real scroll-tied depth, not just fade-in) ── */
/* U-LANDING-PARALLAX2: added .hero-glow background plane for a third depth
   layer, enlarged the terminal via scale() folded into the same transform
   string (a separate CSS scale() would be wiped out on the next scroll
   frame, since .style.transform assignment replaces the whole value), and
   gated the whole effect behind prefers-reduced-motion. */
(function(){
  const heroGrid=document.querySelector(".hero-grid")
  const heroGlow=document.querySelector(".hero-glow")
  const terminal=document.querySelector(".terminal")
  const hero=document.getElementById("hero")
  if(!hero)return
  const reduceMotion=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches
  if(reduceMotion)return
  let ticking=false
  function applyParallax(){
    const rect=hero.getBoundingClientRect()
    const progress=Math.min(1,Math.max(0,-rect.top/(rect.height||1)))
    if(heroGrid)heroGrid.style.transform=`translateY(${progress*60}px)`
    if(heroGlow)heroGlow.style.transform=`translateY(${progress*20}px)`
    if(terminal)terminal.style.transform=`translateY(${progress*-30}px) scale(1.12)`
    ticking=false
  }
  window.addEventListener("scroll",()=>{
    if(!ticking){requestAnimationFrame(applyParallax);ticking=true}
  },{passive:true})
  applyParallax()
})();

/* ── Magnetic button hover (cursor attraction on primary CTAs) ──
   Bakes in the existing -2px hover lift since setting inline transform
   here overrides the CSS :hover translateY rule. */
(function(){
  if(RM)return
  document.querySelectorAll(".btn-fill").forEach(b=>{
    b.addEventListener("mousemove",e=>{
      const r=b.getBoundingClientRect()
      const x=(e.clientX-r.left-r.width/2)*0.25
      const y=(e.clientY-r.top-r.height/2)*0.35
      b.style.transform=`translate(${x}px,${y-2}px)`
    })
    b.addEventListener("mouseleave",()=>{
      b.style.transform="translate(0,0)"
    })
  })
})();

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

/* ── The operator's real MOCK paper book (same source and maths as the public dashboard,
   web/dboard/public/portfolio.html in the bot repo). Read-only, public anon key. ── */
;(function(){
  const box=document.getElementById("book")
  if(!box)return
  const API="https://aauypnqsmyxzacchbiya.supabase.co/rest/v1/"
  const KEY="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFhdXlwbnFzbXl4emFjY2hiaXlhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzY5Nzg2MDUsImV4cCI6MjA5MjU1NDYwNX0.H8RbnYbUb55jr0RnOVpca2wkYgv_jKs8NuUHjruqWls"
  const TG="7093901111",START=10000,PAGE=1000
  const $=id=>document.getElementById(id)
  const state=$("bookState")
  const money=n=>(n<0?"-$":"+$")+Math.abs(n).toLocaleString("en-US",{minimumFractionDigits:2,maximumFractionDigits:2})
  async function page(off,signal){
    const r=await fetch(API+"trades?select=profit_abs,close_date,open_date,is_open&user_id=eq."+TG+"&order=id.asc&limit="+PAGE+"&offset="+off,
      {headers:{apikey:KEY,Authorization:"Bearer "+KEY},signal})
    if(!r.ok)throw new Error("supabase "+r.status)
    return r.json()
  }
  function set(id,txt,cls){const el=$(id);el.textContent=txt;el.className="mr-val "+cls}
  function drawCurve(c){
    const svg=$("bkCurve"),lo=Math.min(...c),hi=Math.max(...c),span=(hi-lo)||1,n=(c.length-1)||1
    const y=v=>(56-(v-lo)/span*52).toFixed(1)
    const line="M"+c.map((v,i)=>(i/n*300).toFixed(1)+","+y(v)).join(" L")
    const up=c[c.length-1]>=START
    svg.innerHTML='<path d="M0,'+y(START)+' L300,'+y(START)+'" style="stroke:var(--text);stroke-opacity:0.4" stroke-dasharray="3 4" fill="none"/>'
      +'<path d="'+line+'" style="stroke:'+(up?"var(--teal)":"#FF3B5C")+'" stroke-width="1.5" fill="none"/>'
    svg.setAttribute("aria-label","Paper balance over "+(c.length-1).toLocaleString("en-US")+" closed trades, from $10,000 to $"+Math.round(c[c.length-1]).toLocaleString("en-US")+". The dashed line is the starting balance.")
  }
  function render(rows){
    const closed=rows.filter(r=>!r.is_open).sort((a,b)=>String(a.close_date).localeCompare(String(b.close_date)))
    if(!closed.length){state.textContent="No closed paper trades yet.";return}
    const pnl=closed.map(r=>+r.profit_abs||0),net=pnl.reduce((a,b)=>a+b,0),wins=pnl.filter(p=>p>0).length
    let eq=START,peak=START,dd=0
    const curve=[START]
    pnl.forEach(p=>{eq+=p;curve.push(eq);if(eq>peak)peak=eq;dd=Math.max(dd,(peak-eq)/peak)})
    set("bkTrades",closed.length.toLocaleString("en-US"),"neu")
    set("bkWin",(wins/closed.length*100).toFixed(1)+"%","neu")
    set("bkPnl",money(net)+" ("+(net>=0?"+":"")+(net/START*100).toFixed(2)+"%)",net>=0?"up":"dn")
    set("bkDd",dd>0?"-"+(dd*100).toFixed(1)+"%":"0%",dd>0?"dn":"neu")
    set("bkOpen",String(rows.length-closed.length),"neu")
    const first=rows.map(r=>r.open_date).filter(Boolean).sort()[0]
    if(first)$("bkSince").textContent=new Date(first).toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"})
    drawCurve(curve)
    state.textContent=""
  }
  ;(async()=>{
    const ctl=new AbortController(),timer=setTimeout(()=>ctl.abort(),10000)
    try{
      const rows=[]
      for(let off=0;off<50000;off+=PAGE){const b=await page(off,ctl.signal);rows.push(...b);if(b.length<PAGE)break}
      render(rows)
    }catch(e){
      state.textContent="Couldn’t load the paper book just now. The full book is one tap away below."
    }finally{clearTimeout(timer)}
  })()
})();
