import{f as X}from"./chunks/chunk-I3BS23G6.js";X();var H=null;async function U(){return H||(H=await import("./chunks/net-SLR3L2LO.js")),H}var pt="KelvaraLaunchBot",K=`https://t.me/${pt}/app`,mt="https://numinae.github.io/kelvara-launch-kit/app/tonconnect-manifest.json",st="https://testnet.toncenter.com/api",ot="https://testnet.tonviewer.com/",bt=Date.UTC(2027,0,15,12,0,0),ht=25e6,D=.08,ft=1e3,t={mode:"demo",tab:"presale",screen:null,wallet:null,usdt:0,pending:0,kvra:0,paid:0,amount:250,acts:[],busy:!1,raised:18412640,people:48217,stake:2500,relay:0,ref:"ref_"+Math.random().toString(36).slice(2,8)},p=(e,a=document)=>a.querySelector(e),i=(e,a=0)=>e.toLocaleString("en-US",{minimumFractionDigits:a,maximumFractionDigits:a}),R=e=>e.slice(0,4)+"\u2026"+e.slice(-4),N=e=>new Promise(a=>setTimeout(a,e)),gt=()=>Array.from({length:64},()=>"0123456789abcdef"[Math.floor(Math.random()*16)]).join("");function yt(){let e=new Uint8Array(36);e[0]=209,e[1]=0,crypto.getRandomValues(e.subarray(2,34));let a=0;for(let n=0;n<34;n++){a^=e[n]<<8;for(let s=0;s<8;s++)a=a&32768?(a<<1^4129)&65535:a<<1&65535}return e[34]=a>>8,e[35]=a&255,btoa(String.fromCharCode(...e)).replace(/\+/g,"-").replace(/\//g,"_")}var b=window.Telegram?.WebApp,k=!!(b&&b.initData);function M(e="light"){try{if(!k)return;e==="light"?b.HapticFeedback.impactOccurred("light"):b.HapticFeedback.notificationOccurred(e)}catch{}}function it(e){let a=Math.round(Number(e));isFinite(a)&&a>=50&&a<=1e4&&(t.amount=a)}if(k)try{b.ready(),b.expand(),b.setHeaderColor?.("#0b0c0e"),b.setBackgroundColor?.("#0b0c0e"),b.BackButton.onClick(()=>rt());let e=b.initDataUnsafe?.start_param;typeof e=="string"&&e.startsWith("ref_")?t.ref=e:typeof e=="string"&&e.startsWith("amt_")&&it(e.slice(4))}catch{}document.documentElement.classList.toggle("in-tg",k);var q=new URLSearchParams(location.search).has("present"),Z=new URLSearchParams(location.search).get("amt");!k&&Z&&it(Z);document.documentElement.classList.toggle("present",q);var G="kelvara-demo-v1";function E(){if(t.mode==="demo")try{localStorage.setItem(G,JSON.stringify({wallet:t.wallet,usdt:t.usdt,pending:t.pending,kvra:t.kvra,paid:t.paid,acts:t.acts}))}catch{}}function lt(){try{let e=JSON.parse(localStorage.getItem(G)||"null");e&&Object.assign(t,e)}catch{}}function wt(){try{localStorage.removeItem(G)}catch{}Object.assign(t,{wallet:null,usdt:0,pending:0,kvra:0,paid:0,acts:[],screen:null,tab:"presale"}),d(),w("Demo reset")}var y=null,I=null;async function Y(){if(y)return y;let{Address:e}=await U(),{TonConnectUI:a,THEME:n}=await import("./chunks/lib-6AC4EWLI.js");return y=new a({manifestUrl:mt}),y.uiOptions={uiPreferences:{theme:n.DARK,borderRadius:"m",colorsSet:{[n.DARK]:{accent:"#ffb224",connectButton:{background:"#ffb224",foreground:"#141005"}}}},actionsConfiguration:{twaReturnUrl:K}},y.onStatusChange(s=>{if(!s){t.mode==="testnet"&&(t.wallet=null,d());return}if(s.account.chain!=="-3"){w("That wallet is on mainnet. Switch to a testnet account.",!0),y.disconnect();return}let o=e.parse(s.account.address);t.wallet={address:o.toString({testOnly:!0,bounceable:!1}),raw:o,demo:!1},t.screen==="connect"&&(t.screen=null),d(),ct()}),y}async function z(){return I||(I=await(await U()).contracts()),I}async function tt(e){let a=await fetch(`${st}/v2/runGetMethod`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({address:e.toString(),method:"get_wallet_data",stack:[]})}).then(n=>n.json());return!a.ok||a.result.exit_code!==0?0n:BigInt(a.result.stack[0][1])}async function vt(e){let a=await z(),{beginCell:n}=await U(),s=n().storeAddress(e).endCell().toBoc().toString("base64"),o=await fetch(`${st}/v2/runGetMethod`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({address:a.sale.address.toString(),method:"allocation",stack:[["tvm.Slice",s]]})}).then(l=>l.json());return!o.ok||o.result.exit_code!==0?0n:BigInt(o.result.stack[0][1])}async function F(){let e=await z(),{usdtWalletOf:a,kvraWalletOf:n,USDT_UNIT:s,KVRA_UNIT:o}=await U(),l=t.wallet.raw,[u,m,g]=await Promise.all([tt((await a(e,l)).address),vt(l),tt((await n(e,l)).address)]);return{usdt:Number(u)/Number(s),pending:Number(m)/Number(o),kvra:Number(g)/Number(o)}}async function ct(){if(!(t.mode!=="testnet"||!t.wallet?.raw))try{Object.assign(t,await F()),d()}catch{w("Could not reach TON testnet. Try again in a moment.",!0)}}var $t={faucet:["Request signed","Minting test USDT","Test USDT in your wallet"],pay:["Payment signed","Sent to the Kelvara sale","Allocation recorded"],claim:["Claim signed","Minting KVRA","KVRA in your wallet"]};async function kt(e){if(t.busy||!t.wallet)return;let a=e==="faucet"?ft:e==="pay"?t.amount:t.pending;if(e==="pay"&&(a<=0||a>t.usdt)){w("Not enough test USDT",!0);return}if(!(e==="claim"&&a<=0)){t.busy=!0,M();try{if(t.wallet.demo){if(!await Tt(e,a)){t.busy=!1;return}await et(e,async s=>{await N(900),s(1),await N(1100),s(2),await N(700)}),e==="faucet"&&(t.usdt+=a),e==="pay"&&(t.usdt-=a,t.paid+=a,t.pending+=a/D,t.raised+=a),e==="claim"&&(t.kvra+=t.pending,t.pending=0),t.acts.unshift({kind:e,amount:a,at:Date.now(),ref:gt()}),E()}else{let n=await z(),{faucetMessages:s,payMessages:o,claimMessages:l,friendly:u}=await U(),m=t.wallet.raw,g=BigInt(Date.now()),P=e==="faucet"?s(n):e==="pay"?await o(n,m,BigInt(Math.round(a*1e6)),g):l(n,g),A=await F();await(await Y()).sendTransaction({validUntil:Math.floor(Date.now()/1e3)+300,network:"-3",messages:P}),await et(e,async v=>{v(1);let $=Date.now();for(;Date.now()-$<12e4;){await N(3e3);let r=await F().catch(()=>null);if(!r)continue;if(e==="faucet"?r.usdt>A.usdt:e==="pay"?r.pending>A.pending:r.kvra>A.kvra){Object.assign(t,r),v(2);return}}throw new Error("slow")}),t.acts.unshift({kind:e,amount:a,at:Date.now(),ref:u(m),link:ot+u(m)})}M("success"),St(e,a)}catch(n){M("error"),x();let s=String(n?.message||n);/reject|cancel|declin/i.test(s)?w("Cancelled in your wallet"):w(s==="slow"?"Still settling on testnet. Check Activity in a minute.":"Something went wrong. Nothing was charged twice; try again.",!0)}finally{t.busy=!1,d()}}}var h=()=>p("#overlay");function x(){h().innerHTML="",h().className=""}function J(e,a="sheet"){p("#toast").className="",h().className="show "+a,h().innerHTML=`<div class="scrim" data-close></div><div class="panel">${e}</div>`}function Tt(e,a){let n={faucet:`<li><span>Mint</span><b>${i(a)} tUSDT</b></li><li><span>To</span><b>${R(t.wallet.address)}</b></li>`,pay:`<li><span>Send</span><b>${i(a,2)} tUSDT</b></li><li><span>To</span><b>Kelvara sale</b></li><li><span>You get</span><b class="amber">${i(a/D)} KVRA</b></li>`,claim:`<li><span>Claim</span><b class="amber">${i(a)} KVRA</b></li><li><span>From</span><b>Kelvara sale</b></li>`};return new Promise(s=>{J(`
      <div class="grab"></div>
      <p class="sheet-k">${q?"Confirm in your wallet":"Demo wallet \xB7 approve request"}</p>
      <h3>${e==="faucet"?"Get test USDT":e==="pay"?"Confirm payment":"Claim KVRA"}</h3>
      <ul class="kv">${n[e]}<li><span>Network fee</span><b>${e==="pay"?"0.11":"0.03"} TON <em>simulated</em></b></li></ul>
      <p class="sheet-note">This is the demo. No wallet is connected and nothing is sent.</p>
      <div class="row2"><button class="btn ghost" data-no>Cancel</button><button class="btn primary" data-yes>Approve</button></div>`),h().onclick=o=>{let l=o.target;l.closest("[data-yes]")?(h().onclick=null,s(!0)):l.closest("[data-no],[data-close]")&&(h().onclick=null,x(),s(!1))}})}async function et(e,a){let n=$t[e];J(`
    <div class="prog">
      <div class="orbit"><i></i><i></i><i></i><span class="core"></span></div>
      <h3>${e==="faucet"?"Getting test USDT":e==="pay"?"Settling payment":"Claiming KVRA"}</h3>
      <ol class="stages">${n.map((o,l)=>`<li data-st="${l}" class="${l===0?"on":""}"><i></i>${o}</li>`).join("")}</ol>
      <p class="sheet-note">${t.mode==="testnet"?"Waiting for TON testnet. This can take up to a minute.":"Demo \xB7 simulated settlement"}</p>
    </div>`,"full"),await a(o=>{h().querySelectorAll("[data-st]").forEach((l,u)=>{l.classList.toggle("done",u<o),l.classList.toggle("on",u===o)})}),h().querySelectorAll("[data-st]").forEach(o=>o.classList.add("done")),await N(450)}function St(e,a){let n=t.acts[0]?.ref||"",s=e==="faucet"?`${i(a)} test USDT added`:e==="pay"?`${i(a/D)} KVRA allocated`:`${i(a)} KVRA claimed`,o=e==="faucet"?'<button class="btn primary wide" data-go="buy">Buy KVRA</button>':e==="pay"?'<button class="btn primary wide" data-go="claim">Claim now</button><button class="btn ghost wide" data-go="home">Done</button>':'<button class="btn primary wide" data-tabgo="stake">See staking preview</button><button class="btn ghost wide" data-go="home">Done</button>';J(`
    <div class="rcpt">
      <div class="tickmark"><svg viewBox="0 0 52 52"><circle cx="26" cy="26" r="24"/><path d="M15 27l7 7 15-16"/></svg></div>
      <p class="sheet-k">${q?"Receipt":t.mode==="demo"?"Demo receipt":"Testnet receipt"}</p>
      <h3>${s}</h3>
      <ul class="kv">
        ${e==="pay"?`<li><span>Paid</span><b>${i(a,2)} tUSDT</b></li><li><span>Price</span><b>${D} tUSDT / KVRA</b></li>`:""}
        ${e==="claim"?`<li><span>KVRA balance</span><b class="amber">${i(t.kvra)}</b></li>`:""}
        ${e==="faucet"?`<li><span>tUSDT balance</span><b>${i(t.usdt,2)}</b></li>`:""}
        <li><span>Wallet</span><b>${R(t.wallet.address)}</b></li>
        <li><span>${t.mode==="demo"?"Reference":"Explorer"}</span><b>${t.mode==="demo"?R(n):`<a href="${ot+n}" target="_blank" rel="noopener">tonviewer \u2197</a>`}</b></li>
      </ul>
      <div class="stack">${o}</div>
    </div>`,"full")}var at=0;function w(e,a=!1){let n=p("#toast");n.textContent=e,n.className="show"+(a?" warn":""),clearTimeout(at),at=window.setTimeout(()=>{n.className=""},3200)}function Mt(e){e==="buy"&&!t.wallet&&(e="connect"),e==="buy"&&t.usdt<=0&&(e="faucet"),t.screen=e,x(),d(),p("#view").scrollTop=0}function rt(){if(h().className){x();return}t.screen=null,d()}async function dt(e){if(e!==t.mode)if(e==="testnet"){E(),t.mode="testnet",Object.assign(t,{wallet:null,usdt:0,pending:0,kvra:0,paid:0,acts:[]}),d();let a=await Y();if(a.wallet&&a.wallet.account.chain==="-3"){let{Address:n}=await U(),s=n.parse(a.wallet.account.address);t.wallet={address:s.toString({testOnly:!0,bounceable:!1}),raw:s,demo:!1},d(),ct()}}else t.mode="demo",Object.assign(t,{wallet:null,usdt:0,pending:0,kvra:0,paid:0,acts:[]}),lt(),d()}async function At(){if(t.mode==="demo"){t.wallet={address:yt(),demo:!0},E(),M("success"),t.screen=t.usdt>0?"buy":"faucet",d();return}(await Y()).openModal()}async function Ct(){t.mode==="testnet"&&y&&await y.disconnect(),t.wallet=null,t.mode==="demo"&&E(),d()}var Dt={presale:'<path d="M4 17l5-5 4 4 7-8"/><path d="M15 8h5v5"/>',allocation:'<rect x="3" y="6" width="18" height="13" rx="4"/><path d="M3 10h18"/><circle cx="16.5" cy="14.5" r="1.3"/>',activity:'<path d="M4 7h16M4 12h10M4 17h13"/>',stake:'<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M12 12l8-4.5M12 12v9M12 12L4 7.5"/>',invite:'<circle cx="9" cy="9" r="3.5"/><path d="M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.7 1.9 6.5 5.5"/><path d="M18 8v6M15 11h6"/>',back:'<path d="M15 5l-7 7 7 7"/>',copy:'<rect x="8" y="8" width="12" height="12" rx="3"/><path d="M16 8V6a2 2 0 00-2-2H6a2 2 0 00-2 2v8a2 2 0 002 2h2"/>',share:'<path d="M12 15V3M7 8l5-5 5 5"/><path d="M5 13v5a3 3 0 003 3h8a3 3 0 003-3v-5"/>',wallet:'<rect x="3" y="6" width="18" height="13" rx="4"/><path d="M16 12.5h2"/><path d="M6 6l9-3 1 3"/>',drop:'<path d="M12 3s6 6.5 6 11a6 6 0 01-12 0c0-4.5 6-11 6-11z"/>',bolt:'<path d="M13 3L5 14h6l-1 7 8-11h-6z"/>',check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',down:'<path d="M12 4v16M6 14l6 6 6-6"/>'},f=(e,a="")=>`<svg class="ic ${a}" viewBox="0 0 24 24" aria-hidden="true">${Dt[e]}</svg>`;function ut(){let e=Math.max(0,Math.floor((bt-Date.now())/1e3)),a=Math.floor(e/86400);e-=a*86400;let n=Math.floor(e/3600);e-=n*3600;let s=Math.floor(e/60);e-=s*60;let o=l=>String(l).padStart(2,"0");return`<span><b>${a}</b>d</span><span><b>${o(n)}</b>h</span><span><b>${o(s)}</b>m</span><span><b>${o(e)}</b>s</span>`}function Rt(){let e=[{done:!!t.wallet,label:"Connect a wallet",sub:t.wallet?R(t.wallet.address):t.mode==="demo"?"Demo wallet, no app needed":"TON testnet account",go:"connect"},{done:t.usdt>0||t.paid>0,label:"Get test USDT",sub:t.usdt>0||t.paid>0?`${i(t.usdt,2)} tUSDT`:"1,000 free test USDT",go:"faucet"},{done:t.paid>0,label:"Pay in test USDT",sub:t.paid>0?`${i(t.paid,2)} tUSDT paid`:"0.08 tUSDT per KVRA",go:"buy"},{done:t.kvra>0&&t.pending===0,label:"Claim KVRA",sub:t.pending>0?`${i(t.pending)} KVRA ready`:t.kvra>0?`${i(t.kvra)} KVRA claimed`:"After you pay",go:"claim"}],a=e.findIndex(n=>!n.done||n.go==="claim"&&t.pending>0);return`<ol class="path">${e.map((n,s)=>{let o=s===a;return`<li class="${n.done&&!o?"done":""} ${o?"cur":""}">
      <button data-go="${n.go}" ${!o&&!n.done?"disabled":""}>
        <span class="dot">${n.done&&!o?f("check"):s+1}</span>
        <span class="tx"><b>${n.label}</b><small>${n.sub}</small></span>
        ${o?'<span class="go">Start</span>':""}
      </button></li>`}).join("")}</ol>`}function xt(){let e=t.raised/ht*100;return`
  <section class="hero card">
    <canvas id="net" aria-hidden="true"></canvas>
    <div class="hero-in">
      <p class="chip-live"><i></i>Presale live \xB7 round 2 of 3</p>
      <h1>Machines pay<br><span>machines.</span></h1>
      <div class="cd" data-cd>${ut()}</div>
      <p class="cd-k">until KVRA launch \xB7 15 Jan 2027</p>
    </div>
  </section>
  <section class="card stats">
    <div class="raise"><span class="k">Raised</span><b data-raised>$${i(t.raised)}</b><span class="k right">${i(e,1)}% of $25M</span></div>
    <div class="bar"><i style="width:${e.toFixed(2)}%"></i></div>
    <div class="trio">
      <div><span class="k">Price</span><b>0.08</b><small>USDT</small></div>
      <div><span class="k">Participants</span><b data-people>${i(t.people)}</b></div>
      <div><span class="k">Your KVRA</span><b class="amber">${i(t.kvra+t.pending)}</b></div>
    </div>
  </section>
  <section class="card">
    <div class="card-h"><h2>Your path</h2><span class="k">${t.mode==="demo"?"demo":"testnet"}</span></div>
    ${Rt()}
  </section>
  <p class="fine">Kelvara is a concept project by Numinae. Not a real token. ${t.mode==="demo"?"Demo mode: nothing leaves this screen.":"Testnet mode: test coins only, no real value."}</p>`}function Ut(){let e=t.kvra+t.pending;return`
  <section class="card big">
    <span class="k">Total KVRA</span>
    <p class="huge">${i(e)}</p>
    <div class="split"><i style="flex:${t.kvra||1e-4}"></i><i class="p" style="flex:${t.pending||1e-4}"></i></div>
    <div class="legend2"><span><i></i>Claimed ${i(t.kvra)}</span><span><i class="p"></i>Ready to claim ${i(t.pending)}</span></div>
    ${t.pending>0?`<button class="btn primary wide" data-go="claim">Claim ${i(t.pending)} KVRA</button>`:e===0?'<button class="btn primary wide" data-go="buy">Buy KVRA</button>':""}
  </section>
  <section class="card">
    <ul class="kv">
      <li><span>Paid</span><b>${i(t.paid,2)} tUSDT</b></li>
      <li><span>Average price</span><b>${t.paid?"0.08 tUSDT":"\u2013"}</b></li>
      <li><span>tUSDT balance</span><b>${i(t.usdt,2)}</b></li>
      <li><span>Wallet</span><b>${t.wallet?R(t.wallet.address):"not connected"}</b></li>
      <li><span>Mode</span><b>${t.mode==="demo"?"Demo":"TON testnet"}</b></li>
    </ul>
    ${t.wallet?'<button class="btn ghost wide" data-act="disconnect">Disconnect wallet</button>':'<button class="btn ghost wide" data-go="connect">Connect wallet</button>'}
    ${t.mode==="demo"&&t.acts.length?'<button class="link" data-act="reset">Reset demo</button>':""}
  </section>`}function Nt(){if(!t.acts.length)return`<section class="card empty">${f("activity","xl")}<h2>No activity yet</h2><p>Your faucet taps, payments and claims show up here.</p><button class="btn primary" data-go="${t.wallet?"faucet":"connect"}">Start</button></section>`;let e={faucet:"Test USDT from faucet",pay:"Paid into presale",claim:"Claimed KVRA"},a=n=>n.kind==="faucet"?`+${i(n.amount)} tUSDT`:n.kind==="pay"?`\u2212${i(n.amount,2)} tUSDT`:`+${i(n.amount)} KVRA`;return`<section class="card list">${t.acts.map(n=>`
    <div class="act ${n.kind}">
      <span class="ai">${f(n.kind==="faucet"?"drop":n.kind==="pay"?"presale":"bolt")}</span>
      <span class="at"><b>${e[n.kind]}</b><small>${new Date(n.at).toLocaleString("en-GB",{day:"2-digit",month:"short",hour:"2-digit",minute:"2-digit"})} \xB7 ${n.link?`<a href="${n.link}" target="_blank" rel="noopener">tonviewer \u2197</a>`:"demo"}</small></span>
      <b class="aa">${a(n)}</b>
    </div>`).join("")}</section>
    ${t.mode==="demo"?'<p class="fine">Demo entries are simulated and have no explorer page.</p>':""}`}var W=[{name:"Relay Aster",up:"99.98%",apr:11.4,stake:"4.2M"},{name:"Relay Borealis",up:"99.95%",apr:12.1,stake:"3.1M"},{name:"Relay Cinder",up:"99.91%",apr:13.6,stake:"1.7M"}];function Kt(){let e=W[t.relay],a=t.stake*e.apr/100;return`
  <section class="card">
    <div class="card-h"><h2>Stake behind a relay</h2><span class="badge">Preview</span></div>
    <p class="muted">Relays post KVRA as a bond and share the USDT settlement fees with the people who stake behind them.</p>
    <div class="relays" role="radiogroup" aria-label="Relay">${W.map((n,s)=>`
      <button role="radio" aria-checked="${s===t.relay}" class="relay ${s===t.relay?"on":""}" data-relay="${s}">
        <b>${n.name}</b><small>uptime ${n.up} \xB7 ${n.stake} staked</small><span>${n.apr}%</span>
      </button>`).join("")}</div>
  </section>
  <section class="card">
    <label class="k" for="stake">Amount</label>
    <p class="huge sm"><span data-stake>${i(t.stake)}</span> <small>KVRA</small></p>
    <input id="stake" type="range" min="100" max="20000" step="100" value="${t.stake}">
    <ul class="kv">
      <li><span>Est. yearly reward</span><b class="amber" data-yearly>${i(a,0)} KVRA</b></li>
      <li><span>Unbonding</span><b>14 days</b></li>
      <li><span>Opens</span><b>at mainnet, Q2 2027</b></li>
    </ul>
    <button class="btn primary wide" disabled>Staking opens at mainnet</button>
  </section>
  <p class="fine">Simulated rates for the concept. Nothing can be staked.</p>`}function Et(){let e=`${K}?startapp=${t.ref}`;return`
  <section class="card inv">
    ${f("invite","xl")}
    <h2>Bring a fleet</h2>
    <p class="muted">Share your link. Everyone who joins through it shows up here.</p>
    <div class="linkbox"><code>${e.replace("https://","")}</code><button class="icon-btn" data-act="copy" aria-label="Copy link">${f("copy")}</button></div>
    <button class="btn primary wide" data-act="share">${f("share")} Share in Telegram</button>
  </section>
  <section class="card trio">
    <div><span class="k">Joined</span><b>0</b></div>
    <div><span class="k">Their KVRA</span><b>0</b></div>
    <div><span class="k">Your tier</span><b>Scout</b></div>
  </section>
  <p class="fine">Visual only: the concept has no referral rewards.</p>`}function L(e){return`<div class="sub-h">${k?"":`<button class="icon-btn" data-act="back" aria-label="Back">${f("back")}</button>`}<h2>${e}</h2></div>`}function nt(){return`${L("Connect a wallet")}
  <section class="card center">
    ${f("wallet","xl")}
    ${t.mode==="demo"?`<h2>Use the demo wallet</h2><p class="muted">Walk through the whole flow with a pretend wallet. No app, no keys, nothing is sent.</p>
         <button class="btn primary wide" data-act="connect">Use demo wallet</button>
         <button class="btn ghost wide" data-mode="testnet">Use a real testnet wallet instead</button>`:`<h2>Connect a testnet wallet</h2><p class="muted">Tonkeeper or any TON Connect wallet, switched to a <b>testnet</b> account. Mainnet wallets are refused.</p>
         <button class="btn primary wide" data-act="connect">Connect with TON Connect</button>
         <p class="fine">Need test TON for fees? Message @testgiver_ton_bot.</p>`}
  </section>`}function Lt(){return`${L("Get test USDT")}
  <section class="card center">
    ${f("drop","xl")}
    <h2>1,000 test USDT</h2>
    <p class="muted">Test USDT (tUSDT) is a Kelvara test token with no value. It stands in for USDT on testnet.</p>
    <ul class="kv"><li><span>Balance</span><b>${i(t.usdt,2)} tUSDT</b></li><li><span>Wallet</span><b>${R(t.wallet.address)}</b></li></ul>
    <button class="btn primary wide" data-run="faucet" ${t.busy?"disabled":""}>Get 1,000 tUSDT</button>
    ${t.usdt>0?'<button class="btn ghost wide" data-go="buy">Continue to payment</button>':""}
  </section>`}function Pt(){let e=t.amount/D,a=t.amount>t.usdt;return`${L("Buy KVRA")}
  <section class="card">
    <label class="k" for="amt">You pay</label>
    <div class="amt"><input id="amt" inputmode="decimal" value="${t.amount}" aria-describedby="bal"><span>tUSDT</span></div>
    <p class="k" id="bal">Balance ${i(t.usdt,2)} tUSDT</p>
    <div class="chips">${[50,250,1e3].map(n=>`<button class="${t.amount===n?"on":""}" data-amt="${n}">${i(n)}</button>`).join("")}<button data-amt="max">Max</button></div>
    <div class="swap" aria-hidden="true">${f("down")}</div>
    <span class="k">You get</span>
    <p class="huge amber"><span data-kv>${i(e)}</span> <small>KVRA</small></p>
    <ul class="kv">
      <li><span>Price</span><b>0.08 tUSDT</b></li>
      <li><span>Network fee</span><b>~0.11 TON ${t.mode==="demo"?"<em>simulated</em>":"<em>test</em>"}</b></li>
      <li><span>Claim</span><b>right after paying</b></li>
    </ul>
    <button class="btn primary wide" data-run="pay" ${a||t.amount<=0||t.busy?"disabled":""} data-paybtn>${a?"Not enough tUSDT":`Pay ${i(t.amount,2)} tUSDT`}</button>
  </section>`}function Vt(){return`${L("Claim KVRA")}
  <section class="card center">
    <div class="claim-orb"><span></span><span></span><span></span><b>${i(t.pending)}</b><small>KVRA</small></div>
    <p class="muted">${t.pending>0?"Your allocation is recorded on the sale contract. Claiming mints it to your wallet.":"Nothing to claim yet. Pay first, then come back."}</p>
    ${t.pending>0?`<button class="btn primary wide" data-run="claim" ${t.busy?"disabled":""}>Claim ${i(t.pending)} KVRA</button>`:'<button class="btn primary wide" data-go="buy">Buy KVRA</button>'}
  </section>`}var Ot=[["presale","Presale"],["allocation","Allocation"],["activity","Activity"],["stake","Stake"],["invite","Invite"]];function d(){let e=t.screen==="connect"?nt():t.screen==="faucet"?t.wallet?Lt():nt():t.screen==="buy"?Pt():t.screen==="claim"?Vt():{presale:xt,allocation:Ut,activity:Nt,stake:Kt,invite:Et}[t.tab]();if(p("#view").innerHTML=`<div class="v ${t.screen?"sub":""}" data-key="${t.screen||t.tab}">${e}</div>`,p("#top").innerHTML=`
    <div class="brand">${Bt}<span>KELVARA</span></div>
    <div class="seg" role="radiogroup" aria-label="Mode">
      <button role="radio" aria-checked="${t.mode==="demo"}" data-mode="demo" class="${t.mode==="demo"?"on":""}">Demo</button>
      <button role="radio" aria-checked="${t.mode==="testnet"}" data-mode="testnet" class="${t.mode==="testnet"?"on":""}">Testnet</button>
    </div>`,p("#tabs").innerHTML=Ot.map(([n,s])=>`<button class="${!t.screen&&t.tab===n?"on":""}" data-tab="${n}" aria-label="${s}">${f(n)}<span>${s}</span></button>`).join(""),document.body.classList.toggle("has-sub",!!t.screen),k)try{t.screen||h().className?b.BackButton.show():b.BackButton.hide()}catch{}let a=p("#net");a&&_t(a)}var Bt='<svg viewBox="0 0 28 28" aria-hidden="true"><rect x="1" y="1" width="26" height="26" rx="8" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="9" cy="19" r="3" fill="currentColor"/><circle cx="19" cy="9" r="3" fill="currentColor"/><path d="M11 17l6-6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',j=0;function _t(e){cancelAnimationFrame(j);let a=e.getContext("2d"),n=Math.min(2,window.devicePixelRatio||1),s=e.clientWidth,o=e.clientHeight;e.width=s*n,e.height=o*n,a.scale(n,n);let l=7,u=()=>(l=l*16807%2147483647)/2147483647,m=Array.from({length:34},()=>({x:s*(.5+u()*.55),y:o*(u()*1),z:.4+u()*.6})),g=[];m.forEach((v,$)=>{m.map((r,c)=>[Math.hypot(v.x-r.x,v.y-r.y),c]).sort((r,c)=>r[0]-c[0]).slice(1,3).forEach(([,r])=>g.push([$,r]))});let P=Array.from({length:14},(v,$)=>({e:$%g.length,t:u()})),A=window.matchMedia("(prefers-reduced-motion: reduce)").matches,V=v=>{if(!e.isConnected)return;let $=v/1e3;a.clearRect(0,0,s,o);let r=c=>({x:c.x+Math.sin($*.3+c.y*.01)*6*c.z,y:c.y+Math.cos($*.25+c.x*.01)*5*c.z});a.lineWidth=1,a.strokeStyle="rgba(242,239,232,.14)",a.beginPath(),g.forEach(([c,C])=>{let T=r(m[c]),S=r(m[C]);a.moveTo(T.x,T.y),a.lineTo(S.x,S.y)}),a.stroke(),m.forEach((c,C)=>{let T=r(c);a.fillStyle=C%9===0?"#ffb224":`rgba(242,239,232,${.35+c.z*.4})`,a.beginPath(),a.arc(T.x,T.y,C%9===0?3:1.6,0,7),a.fill()}),P.forEach(c=>{A||(c.t+=.012),c.t>1&&(c.t=0,c.e=Math.floor(u()*g.length));let[C,T]=g[c.e],S=r(m[C]),Q=r(m[T]),O=S.x+(Q.x-S.x)*c.t,B=S.y+(Q.y-S.y)*c.t,_=a.createRadialGradient(O,B,0,O,B,9);_.addColorStop(0,"rgba(255,178,36,1)"),_.addColorStop(1,"rgba(255,178,36,0)"),a.fillStyle=_,a.beginPath(),a.arc(O,B,9,0,7),a.fill()}),A||(j=requestAnimationFrame(V))};j=requestAnimationFrame(V)}document.addEventListener("click",async e=>{let n=e.target.closest("[data-tab],[data-go],[data-tabgo],[data-run],[data-mode],[data-act],[data-amt],[data-relay]");if(!n||n.disabled)return;let s=n.dataset;if(s.tab)M(),t.tab=s.tab,t.screen=null,d(),p("#view").scrollTop=0;else if(s.go)M(),s.go==="home"?(x(),t.screen=null,t.tab="presale",d()):Mt(s.go);else if(s.tabgo)x(),t.screen=null,t.tab=s.tabgo,d();else if(s.run)kt(s.run);else if(s.mode)M(),dt(s.mode);else if(s.amt)t.amount=s.amt==="max"?Math.floor(t.usdt*100)/100:Number(s.amt),d();else if(s.relay)t.relay=Number(s.relay),d();else if(s.act==="connect")At();else if(s.act==="disconnect")Ct();else if(s.act==="reset")wt();else if(s.act==="back")rt();else if(s.act==="copy"){let o=`${K}?startapp=${t.ref}`;try{await navigator.clipboard.writeText(o),w("Link copied")}catch{w(o)}}else if(s.act==="share"){let o=`${K}?startapp=${t.ref}`,l=`https://t.me/share/url?url=${encodeURIComponent(o)}&text=${encodeURIComponent("Kelvara: machines pay machines. A concept launch by Numinae.")}`;k?b.openTelegramLink(l):window.open(l,"_blank","noopener")}});document.addEventListener("input",e=>{let a=e.target;if(a.id==="amt"){let n=parseFloat(a.value.replace(",","."));t.amount=isFinite(n)&&n>0?Math.round(n*100)/100:0;let s=p("[data-kv]");s&&(s.textContent=i(t.amount/D));let o=p("[data-paybtn]"),l=t.amount>t.usdt;o.disabled=l||t.amount<=0,o.textContent=l?"Not enough tUSDT":`Pay ${i(t.amount,2)} tUSDT`,document.querySelectorAll("[data-amt]").forEach(u=>u.classList.toggle("on",Number(u.dataset.amt)===t.amount))}a.id==="stake"&&(t.stake=Number(a.value),p("[data-stake]").textContent=i(t.stake),p("[data-yearly]").textContent=i(t.stake*W[t.relay].apr/100)+" KVRA")});setInterval(()=>{let e=p("[data-cd]");e&&(e.innerHTML=ut())},1e3);setInterval(()=>{if(Math.random()<.6){t.raised+=[50,100,250,500,1e3][Math.floor(Math.random()*5)],Math.random()<.4&&(t.people+=1);let e=p("[data-raised]");e&&(e.textContent="$"+i(t.raised));let a=p("[data-people]");a&&(a.textContent=i(t.people))}},1500);lt();d();!k&&location.hash==="#testnet"&&dt("testnet");
