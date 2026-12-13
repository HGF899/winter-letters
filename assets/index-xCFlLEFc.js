(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=new URL(`toy-0-Cn2wIFWi.webp`,import.meta.url).href,t=new URL(`toy-2-BOPyI0ek.webp`,import.meta.url).href,n=new URL(`toy-4-CWS9cxRW.webp`,import.meta.url).href,r=new URL(`toy-6-CgE5S5dQ.webp`,import.meta.url).href,i=e=>`data:image/svg+xml;charset=utf-8,`+encodeURIComponent(`<svg viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg" stroke-linejoin="round" stroke-linecap="round"><defs><linearGradient id="g" x2="0" y2="1"><stop stop-color="#fffec1"/><stop offset=".5" stop-color="#ffd155"/><stop offset="1" stop-color="#de7434"/></linearGradient></defs>`+e+`</svg>`),a=(e,t,n)=>`<path fill="#fff9ca" transform="translate(`+e+` `+t+`) scale(`+n+`)" d="M0 -9Q1 0 6 0Q1 0 0 9Q-1 0 -6 0Q-1 0 0 -9"/>`,o=a(26,45,1)+a(132,30,.9)+a(20,110,.55)+a(146,91,.7),s=i(o+`<path d="M44 143L80 71L116 143M31 145H129" stroke="#a95636" stroke-width="9" fill="none"/><path d="M44 142L80 71L116 142M31 144H129" stroke="#ffdb8c" stroke-width="5" fill="none"/><g stroke="#f7b55f" fill="none"><circle cx="80" cy="70" r="53" stroke-width="4"/><circle cx="80" cy="70" r="47" stroke-width="2"/></g>`+Array.from({length:10},(e,t)=>{let n=t*Math.PI/5,r=80+53*Math.sin(n),i=70-53*Math.cos(n);return`<path d="M80 70L`+r+` `+i+`" stroke="#ffd68c" stroke-width="2"/><g transform="translate(`+r+` `+i+`)"><rect x="-11" y="0" width="22" height="19" rx="6" fill="`+[`#dd4743`,`#2aacc3`,`#e48728`,`#9a7dd5`,`#20a37f`][t%5]+`" stroke="#501b30" stroke-width="2"/><rect x="-8" y="4" width="16" height="7" rx="3" fill="#fff4b6"/><path d="M-11 3Q0 -7 11 3" stroke="white" stroke-width="3"/><circle cy="-5" r="2.5" fill="#ffe382"/></g>`}).join(``)+`<circle cx="80" cy="70" r="16" fill="#b32944" stroke="#ffce6c" stroke-width="3"/><path transform="translate(80 70)" d="M0 -12L3 -4L12 -3L6 3L7 11L0 7L-7 11L-6 3L-12 -3L-3 -4Z" fill="url(#g)"/>`),c=i(o+`<path d="M102 20A61 61 0 1 0 139 98Q78 121 67 72Q61 40 102 20" stroke="#bd672a" stroke-width="4" fill="url(#g)"/>`+a(114,61,2.8)),l=i(o+`<path d="M80 14L99 56L146 65L112 99L119 145L80 123L41 145L48 99L14 65L61 56Z" fill="url(#g)" stroke="#e78326" stroke-width="4"/><path d="M80 19V85L22 67L63 60Z" fill="#fffaca"/><path d="M80 85L114 138L108 99L140 67Z" fill="#ffaa29"/>`),u={rail:e,snow:t,pony:n,glass:r,wheel:s,sleigh:i(o+`<g transform="rotate(-13 80 80)" stroke-width="4" stroke="#6f241f"><rect x="50" y="42" width="40" height="40" rx="4" fill="#04a690"/><path d="M70 45V82M51 57H88" stroke="#ffd054" stroke-width="7"/><rect x="83" y="23" width="38" height="66" rx="3" transform="rotate(13 102 56)" fill="#bd3941"/><path d="M108 26L96 78M86 38L122 47" stroke="#ffda62" stroke-width="8"/><path d="M99 104L110 123M47 106L40 124M115 125H35Q14 125 14 105" stroke="#e99b39" fill="none" stroke-width="7"/><path d="M20 71Q41 85 81 80Q120 79 129 54H142Q140 61 132 64Q131 105 91 111H49Q25 107 20 71" fill="#d62943"/><path d="M22 72Q40 83 83 80Q117 79 129 54H142M48 107H92Q116 105 123 90" fill="none" stroke="#ffe195" stroke-width="6"/>`+a(81,94,1.3)+`</g>`+a(35,42,1.4)),moon:c,wish:l};async function d(){if(![`127.0.0.1`,`localhost`,`[::1]`].includes(location.hostname))return;let e=await fetch(`./bundle.json`,{cache:`no-store`,redirect:`error`});if(!e.ok)throw Error(`无法读取本机礼物清单`);let{gift:t}=await e.json();if(!t)return;if(!/^[a-z0-9_-]{8,96}$/i.test(t.id)||typeof t.id!=`string`||!Array.isArray(t.photos)||t.photos.length>8)throw Error(`礼物包的编号或照片数量无效`);let n={};for(let[e,r]of Object.entries({to:18,greeting:120,from:22})){if(typeof t.config?.[e]!=`string`)throw Error(`请检查礼物包的祝福内容`);n[e]=t.config[e].slice(0,r)}return{config:n,photos:t.photos.map((e,t)=>{if(!/^\.\/shared\/[a-z0-9_-]+\.(jpe?g|png|webp|gif)$/i.test(e?.poster))throw Error(`礼物包里的照片路径无效`);return{name:String(e.name||`冬日照片 `+(t+1)).slice(0,80),poster:e.poster,large:e.poster,shared:!0}}),id:t.id}}var f=await d().catch(e=>({error:e.message})),p=f?.id?`-`+f.id:``,m=[[38,57,62,66,69,0,74,78,0,76],[49,57,61,64,73,0,0,69,0,0],[47,54,62,66,71,0,73,74,0,78],[45,54,61,66,76,0,73,0,0,0],[43,55,59,66,71,0,74,79,0,78],[42,57,62,66,76,0,0,74,0,69],[40,55,59,62,71,0,67,64,0,66],[45,57,61,64,69,0,0,0,0,0],[43,55,59,62,79,0,78,74,0,71],[45,52,61,64,73,0,76,81,0,0],[42,54,57,61,78,0,76,73,0,69],[47,54,62,66,71,0,74,78,0,0],[40,55,59,62,76,0,0,79,0,83],[42,57,62,66,81,0,78,74,0,0],[43,55,59,66,71,0,74,78,0,76],[45,52,61,64,73,0,0,0,0,0],[38,57,62,66,69,0,74,78,0,76],[49,57,61,64,73,0,0,69,0,64],[47,54,62,66,66,0,69,71,0,74],[45,54,61,66,73,0,69,0,0,0],[43,55,59,66,71,0,74,79,0,78],[45,57,61,64,76,0,73,69,0,76],[38,57,62,66,74,0,0,0,0,0],[38,54,57,64,0,0,0,0,0,0]],h=.3125,g=e=>440*2**((e-69)/12),_=[74,76,78,81,83,86,90,93],v,y,b,x,S,C,w=!1,T=!1,E=0,D=0,O=-1;function k(){v=new(window.AudioContext||window.webkitAudioContext),y=v.createGain(),b=v.createGain(),b.gain.value=0,y.connect(b),b.connect(v.destination),x=v.createPeriodicWave(new Float32Array(5),new Float32Array([0,1,.29,.12,.032]));for(let e of[-1,1]){let t=v.createDelay(),n=v.createBiquadFilter(),r=v.createGain(),i=v.createStereoPanner();t.delayTime.value=e<0?.214:.347,n.frequency.value=2300,r.gain.value=.19,i.pan.value=e*.72,y.connect(t).connect(n).connect(r),r.connect(t),r.connect(i).connect(b)}}function A(e,t,n,r,i,a){let o=v.createOscillator(),s=v.createGain();a&&o.setPeriodicWave(a),o.frequency.value=e;let c=s.gain;c.setValueAtTime(0,t),c.linearRampToValueAtTime(n,t+r),c.exponentialRampToValueAtTime(5e-5,t+i),c.linearRampToValueAtTime(0,t+i+.025),o.connect(s).connect(y),o.start(t),o.stop(t+i+.028)}function j(e,t,n){let r=g(e),i=n*Math.min(1,720/r);A(r,t,i,.011,2.38),A(2.004*r,t,i*.22,.006,1.18),A(3.024*r,t,i*.11,.003,.57),r<1150&&A(5.31*r,t,i*.051,.002,.24)}function M(e){let t=e%6,n=m[Math.floor(e/6)%m.length],r=E+e*h;if(t===0){A(g(n[0]),r,.133,.057,3.84,x);for(let e=1;e<=3;e++)A(g(n[e]),r+.019*e,.048,.18,4.12,x)}(t===1||t===3||t===4)&&A(g(n[t===1?1:t===3?3:2]),r+.014,.05,.018,1.79,x);let i=n[4+t];i&&j(i,r,t%3?.092:.127)}function N(){let e=v.currentTime-E;for(D=Math.max(D,Math.ceil(e/h));D*h<e+.38;)M(D++)}async function P(){if(w=!w,clearTimeout(C),!w)return T=!1,clearInterval(S),v&&b&&(b.gain.setTargetAtTime(0,v.currentTime,.044),C=setTimeout(()=>{!w&&v.state===`running`&&v.suspend().catch(()=>{})},4800)),!1;try{if(v&&v.state!==`closed`||k(),v.state!==`running`&&await v.resume(),!w||T)return T;E=v.currentTime+.035,D=0,b.gain.setTargetAtTime(.8,v.currentTime,.035),N(),S=setInterval(N,90),T=!0}catch(e){w=T=!1,console.warn(`Music box unavailable`,e)}return T}function F(){w=T=!1,clearInterval(S),clearTimeout(C),v&&v.state!==`closed`&&v.close().catch(()=>{})}function I(e=0){!T||v.state!==`running`||v.currentTime-O<.075||(O=v.currentTime,j(_[e&7],O+.005,.106))}function ee(){if(!T||v.state!==`running`)return 0;let e=Math.max(0,v.currentTime-E)/(h*3);return(Math.floor(e)%2?.66:1)*Math.exp(e%1*-4.35)}function te(e){T&&b&&v&&b.gain.setTargetAtTime(e?.095:.8,v.currentTime,.08)}var ne=[`Do`,`Re`,`Mi`,`Fa`,`Sol`,`La`,`Si`,`Do′`],re=[`#ff6674`,`#ff944d`,`#f6d054`,`#65d8a2`,`#45cded`,`#769aff`,`#bc85fb`,`#ff84ba`],L=(e,t)=>Array.from({length:e},(e,n)=>t(n)).join(``),ie=`<path d="M0-25V0 M-6-20L0-14L6-20 M-4-11L0-7L4-11" />`,R=L(6,e=>`<g transform="rotate(${e*60})">${ie}</g>`),z=0;function ae(e){let t=(e,t,n)=>`<g transform="translate(${e} ${t})" fill="${n}">
    <path d="M-216 91L-152 23L-112 55L0 0L48 36L105 19L227 93V174H-216Z"/>
    <path fill="#b2def5" opacity=".31" d="M-195 68L-152 23L-113 54L-145 45L-160 54L-166 48Z M-89 43L0 0L48 36L1 14L-13 25L-24 21Z M58 33L105 19L161 61L102 34L85 42Z"/>
  </g>`,n=(t,n,r,i)=>`<g transform="translate(${t} ${n}) scale(${r})">
    <path fill="${i?`#923b46`:`#275178`}" d="M-22 0V-34L0-56L22-34V0Z"/>
    <path fill="#8e5160" d="M11-42V-56H17V-37Z"/>
    <path fill="#def4ff" d="M-29-34L0-63L29-34L25-29L0-53L-25-29Z M10-56V-60H18V-56Z"/>
    <path fill="#ffcf75" d="M-17-22H-8V-12H-17Z M8-22H17V-12H8Z M-4-38H4V-29H-4Z"/>
    <path fill="#15274b" d="M-5-17H5V0H-5Z"/>
    <circle fill="url(#${e}glow)" cy="-21" r="35"/>
  </g>`,r=(e,t,n)=>`<g transform="translate(${e} ${t}) scale(${n})">
    <path fill="#123453" d="M0-91L-17-50L-10-52L-25-27L-17-30L-33 0H33L17-30L25-27L10-52L17-50Z"/>
    <path fill="#aacfe7" d="M0-91L-17-50L-7-58L-4-54L0-61L9-54L17-50Z M-11-50L-25-27L-14-36L-8-33L0-42L12-34L16-37L25-27L12-50L0-54Z M-18-29L-33 0L-23-7L-14-5L-5-14L5-9L15-12L33 0L17-30L1-35Z"/>
  </g>`;return`<svg class="bw-night" viewBox="0 0 760 400" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
    <defs>
      <radialGradient id="${e}glow"><stop stop-color="#ffd978" stop-opacity=".49"/><stop offset="1" stop-color="#ffa44c" stop-opacity="0"/></radialGradient>
      <linearGradient id="${e}mist" x2="0" y2="1"><stop stop-color="#a4dafa"/><stop offset="1" stop-color="#376698"/></linearGradient>
    </defs>
    <g fill="#edfbff">${L(97,e=>`<circle cx="${e*199%751}" cy="${(e*e*113+7)%358}" r="${.5+e%9/8}" opacity="${.25+e%5*.15}"/>`)}</g>
    <g fill="#fff0bd">${L(14,e=>`<path transform="translate(${(e*241+47)%730} ${45+e*83%206}) scale(${.52+e%3*.25})" d="M0-6L1-1L5 0L1 1L0 6L-1 1L-5 0L-1-1Z"/>`)}
    <path d="M626 53A26 26 0 1 0 653 87A23 23 0 0 1 626 53"/></g>
    ${t(90,183,`#295382`)}${t(709,171,`#30517c`)}
    ${t(56,230,`#183961`)}${t(625,234,`#1a3e6c`)}
    <path fill="#6292bd" d="M0 317Q125 284 230 321T470 334T760 300V400H0Z"/>
    ${r(68,313,1.13)}${r(168,341,.84)}${r(646,324,1.21)}${r(707,318,.67)}
    ${n(117,327,1.24,!0)}${n(176,339,.85,!1)}${n(618,340,.81,!0)}${n(692,325,1.11,!1)}
    <path fill="url(#${e}mist)" d="M0 340C108 286 212 350 349 347S643 293 760 341V410H0Z"/>
    ${r(23,377,1.3)}${r(80,362,.67)}${r(726,367,1.21)}${r(670,351,.57)}
    <g class="bw-near">
      <path fill="#fff0bd" d="M543 16A18 18 0 1 0 561 40A16 16 0 0 1 543 16"/>
      ${n(211,361,.89,!0)}${n(557,366,.9,!1)}
      ${r(183,362,.96)}${r(529,366,.66)}
    </g>
    <path fill="#d8f3ff" opacity=".82" d="M0 345Q120 351 208 373T422 379Q670 321 760 357V407H0Z"/>
    <ellipse cx="380" cy="382" rx="144" ry="10" fill="#2b5486" opacity=".32"/>
  </svg>`}function oe(e){let t=`<svg class="bw-truss" viewBox="-200 -200 400 400" aria-hidden="true">
    <path d="M-112 181L0-14L112 181H89L0 23L-89 181Z" fill="#143156" stroke="#e4b060" stroke-width="4"/>
    <path d="M-135 183H135" stroke="#142746" stroke-width="12" stroke-linecap="round"/>
    <g stroke="#f1b457" stroke-width="2">
      <circle r="157"/><circle r="133"/>
      ${L(16,e=>`<g transform="rotate(${e*22.5})"><path d="M0-157L26-130L60-145 M0-154V-31" stroke-width="1.4" opacity=".76"/>
        <path d="M0-111L0-42" stroke="#ffdc89" stroke-width="4"/>
        <circle cy="-133" r="3.4" fill="#ffefbe"/></g>`)}
      <circle r="42" fill="#163458" stroke-width="6"/>
      <circle r="36" fill="#081c3a" stroke="#fff1bd"/>
    </g>
    <circle class="bw-bulbs" r="157" stroke="#ffe7aa" stroke-width="4.3" stroke-linecap="round" stroke-dasharray=".7 9.575"/>
    <g class="bw-star" stroke="#ffdf94" stroke-width="2.45" stroke-linecap="round">${R}</g>
  </svg>`,n=L(8,e=>{let t=e*se;return`<button type="button" class="bw-key" style="left:${50+39.25*Math.sin(t)}%;top:${50-39.25*Math.cos(t)}%;--key:${re[e]}" data-note="${e}" aria-label="${e+1} 号车厢，${ne[e]}">
      <svg viewBox="0 0 72 83" aria-hidden="true">
        <path d="M36 7V20" stroke="#f4c97e" stroke-width="4"/>
        <circle cx="36" cy="7" r="4" fill="#fff5c6" stroke="#c89552" stroke-width="2"/>
        <path d="M5 29H67L64 66Q62 76 49 77H23Q10 76 8 66Z" fill="var(--key)" stroke="#ffdc9d" stroke-width="2"/>
        <path fill="#071a34" opacity=".43" d="M7 59H65L64 66Q62 76 49 77H23Q10 76 8 66Z"/>
        <rect class="bw-pane" x="12" y="25" width="48" height="32" rx="7" fill="#fff2ca"/>
        <path d="M4 29Q5 16 13 16H59Q67 16 68 29Z" fill="var(--key)" stroke="#ffdeaa" stroke-width="2"/>
        <path d="M2 24Q3 13 17 13H54Q69 13 70 24Q66 28 59 23Q51 21 43 24Q34 28 25 23L15 23Q7 27 2 24Z" fill="#e8f5ff"/>
        <g text-anchor="middle" stroke="none" font-family="Georgia,serif" font-weight="bold">
          <text x="36" y="52" fill="#162447" font-size="26">${e+1}</text>
          <text x="36" y="71" fill="#fffaf1" font-size="14">${ne[e]}</text>
        </g>
        <path d="M14 65h3m38 0h3" stroke="#ffedb8" stroke-width="3" stroke-linecap="round"/>
      </svg>
    </button>`});return`<div class="bw-scene">${ae(e)}<div class="bw-ride">${t}
    <div class="bw-hub" aria-hidden="true"></div>${n}</div></div>`}var se=Math.PI/4,B=e=>e[Math.floor(Math.random()*e.length)];function ce(e){let t=e.at(-1);return B([0,1,2,3,4,5,6,7].filter(e=>e!==t&&Math.abs(t-e)<=4))}function le(e,{win:t,sound:n,scope:r=``}){let i=document.createElement(`div`);i.className=`bw`,i.innerHTML=`<div class="bw-bar">
    <div class="bw-modes" role="group" aria-label="演奏方式">
      <button type="button" data-bw="memory">记忆挑战</button>
      <button type="button" data-bw="free">自由弹奏</button>
    </div><span class="bw-record"></span></div>
    ${oe(`bw`+ ++z)}
    <div class="bw-panel">
      <div class="bw-trace" aria-hidden="true"></div>
      <div class="bw-message" role="status"></div>
      <div class="bw-actions">
        <button type="button" data-bw="replay">再听一次</button>
        <button type="button" data-bw="primary"></button>
      </div>
    </div>`,e.replaceChildren(i);let a=e=>i.querySelector(e),o=e=>a(`[data-bw="`+e+`"]`),s=[...i.querySelectorAll(`.bw-key`)],c=a(`.bw-trace`),l=a(`.bw-message`),u=a(`.bw-hub`),d=o(`primary`),f=o(`replay`),p=`winter-wheel-best-v1`+r,m=0;try{m=Math.min(12,Math.max(0,parseInt(localStorage.getItem(p),10)||0))}catch{}let h=new Set,g=[],_=`idle`,v=[],y=4,b=0,x=0,S=!1,C=-1;function w(e,t){let n=setTimeout(()=>{h.delete(n),S||t()},e);h.add(n)}function T(){for(let e of s)e.classList.remove(`is-lit`,`is-wrong`,`is-guide`);u.textContent=``}function E(){for(let e of h)clearTimeout(e);h.clear(),T()}function D(e,t=310,r=!1){T();let i=++x;s[e].classList.add(r?`is-wrong`:`is-lit`),u.textContent=r?`×`:String(e+1),u.style.color=r?`#ff9a91`:re[e],n(e),w(t,()=>{i===x&&(s[e].classList.remove(`is-lit`,`is-wrong`),u.textContent=``)})}function O(e=-1){if(_===`free`||_===`playback`){c.innerHTML=g.length?g.map(({note:t},n)=>`<b class="${n===e?`bw-active`:``}" style="--dot:${re[t]}">${t+1}</b>`).join(``):`<span>♪　按下车厢，写一段自己的旋律　♪</span>`;return}let t=v.length||2;c.innerHTML=`<span>第 ${Math.max(1,t-y+3)} / 3 轮</span>`+L(t,t=>{let n=v[t],r=t<b||t===e||_===`miss`&&t===b;return`<b class="${r?t===e?`bw-active`:``:`bw-empty`}" style="--dot:${r?re[n]:`transparent`}">${r?n+1:`·`}</b>`})}function k(e,t,n,r=`再听一次`){_=i.dataset.phase=e;let c=_===`free`||_===`playback`;o(`memory`).setAttribute(`aria-pressed`,String(!c)),o(`free`).setAttribute(`aria-pressed`,String(c)),a(`.bw-record`).textContent=c?`音符 `+g.length+`/16`:m?`最佳 `+m+` 音`:`目标 `+y+` 音`,l.textContent=t,d.textContent=n,d.disabled=[`demo`,`clear`,`input`].includes(_)||_===`free`&&!g.length,f.hidden=[`idle`,`demo`,`clear`,`playback`].includes(_),f.disabled=c&&!g.length,f.textContent=r;for(let e of s)e.setAttribute(`aria-disabled`,String(![`input`,`free`,`idle`].includes(_)));O()}function A(){E(),v=[],y=4,b=0,k(`idle`,`先听 2 个音，再按亮灯的顺序点车厢。`,`开始挑战`)}function j(){E(),b=0,k(`input`,`轮到你了，按刚才的顺序弹一遍。`,`等待第 1 音`)}function M(){E(),b=0;let e=690-(y-4)*30;k(`demo`,`看亮起的车厢，记住这 `+v.length+` 个音。`,`仔细听…`);function t(n){n===v.length?j():(D(v[n],e*.77),O(n),w(e,()=>t(n+1)))}t(0)}function N(e){for(y=e,v=[B([0,2,4,5].filter(e=>e!==C))],C=v[0];v.length<e-2;)v.push(ce(v));M()}function P(){E(),k(`free`,`点击车厢或按数字键 1–8，保留最近 16 音。`,`回放旋律`,`清空`)}function F(){E(),k(`playback`,`正在回放你刚才的演奏。`,`停止回放`);function e(t){if(t===g.length){P();return}let n=g[t+1],r=n?Math.max(95,Math.min(n.at-g[t].at,1400)):540;D(g[t].note,Math.min(380,r*.8)),O(t),w(r,()=>e(t+1))}e(0)}function I(e){if(_===`free`)g.length===16&&g.shift(),g.push({note:e,at:performance.now()}),k(`free`,`点击车厢或按数字键 1–8，保留最近 16 音。`,`回放旋律`,`清空`),D(e);else if(_===`idle`)D(e);else if(_===`input`){if(e!==v[b])D(e,460,!0),s[v[b]].classList.add(`is-guide`),k(`miss`,`第 `+(b+1)+` 音应是 `+(v[b]+1)+` 号车厢，再试一次吧。`,`重试本轮`);else if(D(e),b++,O(),b<v.length)d.textContent=`等待第 `+(b+1)+` 音`;else{if(b>m){m=b;try{localStorage.setItem(p,String(m))}catch{}}b===y?(k(`won`,`奏对了 `+y+` 个音，整座摩天轮都亮了！`,y===12?`再战 12 音`:`挑战 `+(y+2)+` 音`,`重新开始`),t(y)):(k(`clear`,`全对！下一轮会在结尾加一个音。`,`准备下一轮…`),w(1120,()=>{v.push(ce(v)),M()}))}}}function ee(e){let t=e.target.closest(`button`);if(t&&!t.disabled){if(t.hasAttribute(`data-note`))I(Number(t.dataset.note));else switch(t.dataset.bw){case`memory`:(_===`free`||_===`playback`)&&A();break;case`free`:_!==`free`&&P();break;case`primary`:_===`idle`?N(4):_===`miss`?j():_===`won`?N(Math.min(12,y+2)):_===`free`?F():_===`playback`&&P();break;case`replay`:_===`won`?N(4):_===`free`?(g.length=0,P()):M()}}}function te(e){!i.isConnected||e.repeat||e.ctrlKey||e.altKey||e.metaKey||!/^[1-8]$/.test(e.key)||(e.preventDefault(),e.stopPropagation(),I(Number(e.key)-1))}return i.addEventListener(`click`,ee),document.addEventListener(`keydown`,te,!0),A(),()=>{S=!0,E(),i.removeEventListener(`click`,ee),document.removeEventListener(`keydown`,te,!0),i.remove()}}var ue=[[`松林初雪`,`02 12 22 21 31 41 51`,``],[`月牙湾`,`01 11 12 22 32 31 41 51`,`21`],[`林间邮局`,`02 12 11 21 22 23 33 43 42 41 51`,`32`],[`向北的风`,`03 13 23 22 12 11 21 31 41 42 52 62`,`32 33`],[`灯火山谷`,`01 11 12 22 23 33 32 31 41 51 52 53 63`,`21 42 43`],[`极光终点站`,`03 13 12 11 21 22 23 33 43 42 32 31 41 51 52 62`,`14 24 34 53`]],V=[[0,-1],[1,0],[0,1],[-1,0]],de=[`上`,`右`,`下`,`左`],H=[[1,3],[3,2]],U=([e,t])=>e+`-`+t,fe=e=>e.split(` `).filter(Boolean).map(e=>[...e].map(Number)),pe=(e,t)=>V.findIndex(([n,r])=>e[0]+n===t[0]&&e[1]+r===t[1]),me=([e,t])=>[e*100+50,t*100+50],he=(e,t=e.turn)=>H[e.bend].map(e=>(e+t)%4),ge=e=>(e.solution-e.turn%e.period+e.period)%e.period,_e=(e,t)=>Array.from({length:e},(e,n)=>t(n)).join(``),ve=0;function ye(e){let[t,n,r]=ue[e],i=fe(n),a=i[0],o=i.at(-1),s=i.slice(1,-1).map((t,n)=>{let r=pe(t,i[n]),a=pe(t,i[n+2]),o=Number((r+2)%4!==a),s=o?4:2,c={position:t,bend:o,period:s},l=[0,1,2,3].find(e=>he(c,e).every(e=>e===r||e===a)),u=e===0?[0,1,0,1,0][n]:n===e%3||Math.random()<.51+.062*e?1+Math.floor(Math.random()*(s-1)):0,d=(l+s-u)%s;return{...c,initial:d,turn:d,solution:l}}),c=fe(r).map((e,t)=>{let n=Math.floor(Math.random()*4);return{position:e,bend:Number(t%3!=1),initial:n,turn:n}}),l={name:t,start:a,end:o,chain:s,pieces:new Map([...s,...c].map(e=>[U(e.position),e])),width:100*(o[0]+1),height:e<3?400:500};return be(l).complete&&(s[0].turn=s[0].initial=s[0].bend?2:1),l}function be({start:e,end:t,pieces:n}){let[r,i]=e,a=1,o=new Set,s=`M`+me(e)+`h50`;for(;;){r+=V[a][0],i+=V[a][1];let e=U([r,i]);if(e===U(t)&&a===1)return{used:o,track:s+`h27`,complete:!0};let c=n.get(e),l=(a+2)%4;if(!c||o.has(e)||!he(c).includes(l))return{used:o,track:s,complete:!1};o.add(e);let u=he(c).find(e=>e!==l),d=V[u],f=[100*r+50+50*d[0],100*i+50+50*d[1]];s+=(c.bend?`A50 50 0 0 `+Number((u-a+4)%4==1)+` `:`L`)+f,a=u}}var xe=`
  <ellipse cy="31" rx="26" ry="7" fill="#5278ab" opacity=".45"/>
  <rect x="-4" y="11" width="8" height="21" fill="#713b34"/>
  <path fill="#15516b" stroke="#173d5d" stroke-width="2"
    d="M0 -47 18 -14 12 -16 25 6 17 4 30 27 Q0 37 -30 27 L-17 4 -25 6 -12 -16 -18 -14Z"/>
  <path fill="#97c9e4" d="M0 -47 18 -15 0 -20 -18 -15ZM-11 -17 -24 4 0 0 25 4 9 -18ZM-18 5 -29 24 0 17 29 24 14 4Z"/>
  <path fill="#f2fbff" d="M0 -47 4 -25 14 -18 0 -21 -17 -15ZM-10 -17 -21 2 -3 -4 1 -15ZM-13 6 -26 22 -3 15 0 7Z"/>
  <path fill="#ffdf82" d="M-10 -10h5v5h-5z M5 9h5v5H5z M-8 18h4v4h-4z"/> `,Se=`
  <ellipse cx="-2" cy="8" rx="43" ry="8" fill="#082640" opacity=".38"/>
  <g class="rp-smoke" fill="#f9fcff"><circle cx="22" cy="-57" r="6"/><circle cx="14" cy="-67" r="8"/><circle cx="2" cy="-72" r="5"/></g>
  <g stroke="#522e3a" stroke-width="2.5" stroke-linejoin="round">
    <path fill="#b51b30" d="M-38 -42H-8V-6H-38Z"/>
    <rect fill="#ffea87" x="-32" y="-35" width="17" height="17" rx="4"/>
    <path stroke="#ff7460" d="M-24 -34V-18"/>
    <path fill="#f4423c" d="M-43 -40V-46Q-24 -54 -3 -46V-40Z"/>
    <path fill="#146064" d="M-10 -30Q8 -36 31 -30L34 -8H-10Z"/>
    <path fill="#d42c2e" d="M17 -32 14 -46H31L27 -32Z"/>
    <path stroke="#ffcf5a" stroke-width="5" d="M-1 -29V-10 M22 -29V-10 M14 -45H31"/>
    <path fill="#f8b54c" d="M-42 -12H35L44 2H-42Z"/>
    <path stroke="#e73336" d="M-37 -7H35"/>
    <circle cx="35" cy="-23" r="6" fill="#fffbb4" stroke="#e89829" class="rp-lamp"/>
    ${[-25,2,23].map(e=>`<circle cx="${e}" cy="0" r="10" fill="#202941"/><circle cx="${e}" cy="0" r="6" fill="#df3026" stroke="#ffda64"/>`).join(``)}
    <path d="M-25 1 22 -1" stroke="#ffe7aa" stroke-width="3.5"/>
  </g>`,Ce=`
  <ellipse rx="45" ry="10" cy="21" fill="#3f6690" opacity=".55"/>
  <g stroke="#493249" stroke-width="3" stroke-linejoin="round">
    <path fill="#ca5436" d="M-36 -24 0 -56 36 -24V18H-36Z"/>
    <path fill="#a53c32" d="M12 -42V-64H24V-36Z"/>
    <path fill="#6c2e3a" d="M-43 -26 0 -64 43 -26 39 -17 0 -49 -39 -17Z"/>
    <path fill="none" stroke="#fffcdd" stroke-width="8" d="M-42 -29 0 -65 42 -29"/>
    <rect x="-12" y="-16" width="24" height="34" rx="5" fill="#263d4c"/>
    <path fill="#ffe774" class="rp-lamp" d="M-30 -16H-17V2H-30Z M17 -16H30V2H17Z"/>
    <path stroke="#532d34" stroke-width="2" d="M-30 -7H-17 M17 -7H30"/>
    <circle cy="-32" r="10" fill="#ffe6a9"/><path fill="none" stroke-width="2.5" d="M0 -39V-32L5 -29"/>
    <path d="M-42 19H42" stroke="#fefcf4" stroke-width="7"/>
  </g>`,we=`
  <ellipse cx="3" cy="28" rx="34" ry="8" fill="#5786b1"/>
  <path d="M-14 11 -35 -6 M-29 0 -28 -12 M14 11 34 -8 M28 0 36 -1" stroke="#794038" stroke-width="5" stroke-linecap="round"/>
  <circle cy="10" r="23" fill="white" stroke="#a6cce6" stroke-width="3"/>
  <circle cy="-20" r="17" fill="white" stroke="#a6cce6" stroke-width="3"/>
  <path fill="#e6413f" d="M-18 -29 Q-8 -56 12 -46 L21 -35 9 -39 17 -29Z"/>
  <path d="M-15 -5 Q0 2 15 -5 L18 11" fill="none" stroke="#e6413f" stroke-width="8" stroke-linecap="round"/>
  <circle cx="20" cy="-36" r="6" fill="white"/>
  <path d="M-17 -29 H16" stroke="white" stroke-width="5" stroke-linecap="round"/>
  <g fill="#1e3a51"><circle cx="-7" cy="-21" r="2.6"/><circle cx="5" cy="-21" r="2.6"/>
  <circle cy="10" r="3.5"/><circle cy="21" r="3.5"/></g>
  <path d="M3 -18 -16 -13 2 -12Z" fill="#ff8b15"/>`;function Te(e,t){return`<path d="M0 0H${e}V86Q260 62 0 90Z" fill="url(#${t}-sky)"/>
    <circle cx="155" cy="30" r="23" fill="#fff9b1" opacity=".12"/><circle cx="155" cy="30" r="14" fill="#fff7bc"/>
    ${_e(35,t=>`<circle cx="${(t*79+7)%e}" cy="${t*23%45}" r="${1+t%3*.6}" fill="#fffbc9"/>`)}
    ${_e(7,e=>`<g transform="translate(${e*125-39} ${54-e%3*15})">
      <path d="M-96 62 0 0 108 62" fill="#4d80ae"/>
      <path d="M0 0 108 62 26 57Z" fill="#305081"/>
      <path d="M-39 25 0 0 47 27 15 18 12 26 1 14 -8 20 -12 15Z" fill="#d0edff"/>
    </g>`)}
    <path d="M0 74 Q160 59 300 78 T${e} 74 V124 H0Z" fill="#def3fc"/>
    <path d="M0 95 Q70 81 227 91 T${e} 87 V99 H0Z" fill="#f0fbff"/>
    ${_e(e/100*2,e=>`<g transform="translate(${20+e*49} ${68+e%4*4})">
      <use href="#${t}-pine" transform="scale(${.32+e*7%5*.09})"/>
      ${e%5==1?`<g transform="translate(22 -5)">
        <path fill="#954337" d="M-17 10V-9L0 -24 17 -9V10Z"/>
        <path d="M-21 -7 0 -24 21 -7" stroke="#f5fcff" stroke-width="6"/>
        <path d="M-9 -3h6v9h-6zM3 -3h6v9H3z" fill="#ffd466" class="rp-lamp"/>
      </g>`:``}
    </g>`)}`}function Ee(e){let t=e?`M-50 0 A50 50 0 0 1 0 50`:`M-50 0H50`,n=e?`M-50 -10 A60 60 0 0 1 10 50 M-50 10 A40 40 0 0 1 -10 50`:`M-50 -10H50 M-50 10H50`;return`<g fill="none">
    <path d="${t}" stroke="#5281a7" stroke-width="36" opacity=".28"/>
    <path d="${t}" stroke="#50303a" stroke-width="37" stroke-dasharray="8 6" stroke-dashoffset="-2"/>
    <path d="${t}" stroke="#bb7953" stroke-width="35" stroke-dasharray="5 9" stroke-dashoffset="-3"/>
    <path d="${n}" stroke="#1a354d" stroke-width="8"/>
    <path d="${n}" class="rp-steel" stroke-width="4"/>
    <path d="${n}" stroke="#fffde8" stroke-width="1" transform="translate(-.7 -.7)"/>
  </g>`}function De(e,t){let{width:n,height:r,pieces:i,start:a,end:o}=e,s=[];for(let e=0;e<n/100;e++)for(let c=1;c<r/100;c++){if(i.has(U([e,c]))||e===a[0]&&c===a[1]||e===o[0]&&c===o[1])continue;let l=e*17+c*11+i.size,u=e*100+50,d=c*100+50;c===r/100-1&&e===n/100-2?s.push(`<g transform="translate(${u} ${d+5})">${we}</g>`):l%5==2?s.push(`<g transform="translate(${u} ${d}) rotate(-13)">
          <ellipse rx="43" ry="26" cy="9" fill="#f9ffff"/>
          <ellipse rx="41" ry="24" cy="6" fill="#568dc2"/>
          <ellipse rx="39" ry="21" cy="9" fill="#75c2e6"/>
          <path stroke="#eafcff" stroke-width="3" d="M-20 6h28 M-7 13h30"/>
          <use href="#${t}-pine" transform="translate(-19 -14) scale(.49)"/>
        </g>`):s.push(`<g transform="translate(${u+l%13-7} ${d+l%17-8})">
          <ellipse cx="-2" cy="21" rx="37" ry="13" fill="#84b3d8"/>
          <ellipse cx="-4" cy="18" rx="36" ry="12" fill="#e7f6ff"/>
          <use href="#${t}-pine" transform="translate(${l%3?-11:1} -2) scale(${.6+l%4*.113})"/>
          ${l%3?`<use href="#${t}-pine" transform="translate(18 10) scale(.52)"/>`:``}
          <ellipse cx="7" cy="27" rx="18" ry="6" fill="white"/>
        </g>`)}return`<defs>
    <linearGradient id="${t}-sky" x2="0" y2="1">
      <stop stop-color="#182754"/><stop offset=".63" stop-color="#4c74b9"/><stop offset="1" stop-color="#eba0ad"/>
    </linearGradient>
    <linearGradient id="${t}-snow" x2="0" y2="1">
      <stop stop-color="#386e9f"/><stop offset=".27" stop-color="#b4ddf5"/><stop offset=".7" stop-color="#98c9eb"/><stop offset="1" stop-color="#5692ba"/>
    </linearGradient>
    <linearGradient id="${t}-tile" x2=".36" y2="1">
      <stop stop-color="#fffefa"/><stop offset=".65" stop-color="#dbf3ff"/><stop offset="1" stop-color="#a1c7e9"/>
    </linearGradient>
    <g id="${t}-pine">${xe}</g>
    <g id="${t}-line">${Ee(!1)}</g>
    <g id="${t}-bend">${Ee(!0)}</g>
    <g id="${t}-snowbank">
      <rect x="-48" y="-44" width="96" height="95" rx="17" fill="#32638e"/>
      <rect x="-48" y="-48" width="96" height="94" rx="17" fill="url(#${t}-tile)" stroke="#f6ffff" stroke-width="2"/>
      <path d="M-39 -25Q-39 -40 -24 -40" stroke="white" stroke-width="4" fill="none"/>
      <circle cx="34" cy="31" r="3" fill="#91bde3"/>
    </g>
  </defs>
  <rect width="${n}" height="${r}" fill="url(#${t}-snow)"/>
  <path fill="#eff9ff" opacity=".54" d="M0 106 Q${n*.35} 28 ${n*.65} 86 T${n} 90 V${r*.48} Q${n*.3} 209 0 288Z"/>
  <path fill="#d4eaff" opacity=".43" d="M0 ${r-50} Q130 ${r-100} 360 ${r-54} T${n} ${r-84} V${r} H0Z"/>
  ${_e(118,e=>`<circle cx="${(173*e+31)%n}" cy="${(97*e+3)%r}" r="${1+e%3}" fill="white" opacity=".7"/>`)}
  ${Te(n,t)}${s.join(``)}`}function Oe(e,t){let{width:n,height:r,pieces:i,start:a,end:o}=e,s=[],c=[];for(let[e,a]of i){let[i,o]=me(a.position);s.push(`<g class="rp-tile" data-piece="${e}" transform="translate(${i} ${o})">
      <use href="#${t}-snowbank"/>
      <g class="rp-turn"><use href="#${t}-${a.bend?`bend`:`line`}"/></g>
    </g>`),c.push(`<button type="button" class="rp-tap" data-rail-cell="${e}"
      style="left:${100*(i-50)/n}%;top:${100*(o-50)/r}%;width:${1e4/n}%;height:${1e4/r}%"></button>`)}return`<div class="rp-map" style="aspect-ratio:${n}/${r}">
    <svg aria-hidden="true" viewBox="0 0 ${n} ${r}" xmlns="http://www.w3.org/2000/svg">
      ${De(e,t)}
      <g class="rp-lit" transform="translate(${me(a)})"><use href="#${t}-line"/></g>
      <g transform="translate(${me(o)})"><use href="#${t}-line"/>${Ce}</g>
      ${s.join(``)}
      <path class="rp-route" fill="none" stroke="#ffdf72" stroke-width="4.4" stroke-dasharray="5 11" stroke-linecap="round"/>
      <g class="rp-engine" transform="translate(${me(a)})">${Se}</g>
    </svg>
    ${c.join(``)}
  </div>`}function ke(e,{win:t=()=>{},sound:n=()=>{},scope:r=``}={}){let i=`rp`+ ++ve,a=document.createElement(`section`);a.className=`rp-game`,e.replaceChildren(a);let o,s=0,c=0,l=null,u=0,d,f,p,m=0,h=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,g=`winter-orbit:rail:`+r,_={};try{let e=JSON.parse(localStorage.getItem(g));e&&typeof e==`object`&&(_=e)}catch{}let v=(e,t)=>{a.querySelector(e).textContent=t},y=`点击雪砖旋转铁轨，让金色路线通往亮灯车站。`;function b(e,t=!1){cancelAnimationFrame(u),s=e,t||(o=ye(s));for(let e of o.pieces.values())e.turn=e.initial;l=null,m=c=0,a.dataset.state=`playing`,a.innerHTML=`<div class="rp-line">
      <span class="rp-title"><em>${String(s+1).padStart(2,`0`)} / ${ue.length}</em>${o.name}</span>
      <span class="rp-steps">转动 <strong>0</strong> 次</span>
      </div>${Oe(o,i)}
      <div class="rp-note" role="status"></div>
      <div class="rp-controls">
        <button type="button" data-rail-action="reset">重置</button>
        <button type="button" data-rail-action="hint">提示</button>
        <button type="button" data-rail-action="next">${s===ue.length-1?`再玩一轮`:`下一关`} <span aria-hidden="true">→</span></button>
      </div>`,d=a.querySelector(`.rp-route`),f=a.querySelector(`.rp-engine`),p=a.querySelector(`.rp-note`),p.textContent=y;for(let[e,t]of o.pieces)t.button=a.querySelector(`[data-rail-cell="`+e+`"]`),t.tile=a.querySelector(`[data-piece="`+e+`"]`);x()}function x(){let e=be(o);d.setAttribute(`d`,e.track),v(`.rp-steps strong`,String(c));for(let[t,n]of o.pieces)n.tile.classList.toggle(`rp-lit`,e.used.has(t)),n.tile.querySelector(`.rp-turn`).style.transform=`rotate(`+n.turn*90+`deg)`,n.button.classList.toggle(`rp-hinted`,n===l),n.button.setAttribute(`aria-label`,`第${n.position[1]+1}行第${n.position[0]+1}列，${he(n).map(e=>de[e]).join(`至`)}，顺时针旋转`);e.complete&&S()}function S(){a.dataset.state=`riding`;for(let e of o.pieces.values())e.button.disabled=!0;a.querySelector(`[data-rail-action="hint"]`).disabled=!0,p.textContent=`全线接通，小火车出发了！`;let e=Math.max(10,100+s*20-c-m*3);_[s]=Math.max(_[s]||0,e);try{localStorage.setItem(g,JSON.stringify(_))}catch{}let r=d.getTotalLength(),i=h?280:Math.min(4700,800+r*3.2),l=null,v=0;function y(t){l??=t;let o=Math.min(1,(t-l)/i),c=r*(1-Math.cos(Math.PI*o))*.5,m=d.getPointAtLength(c),g=d.getPointAtLength(Math.min(r,c+5)),b=g.x<m.x;f.setAttribute(`transform`,`translate(${m.x} ${m.y}) scale(${b?-1:1} 1) rotate(${(g.y-m.y)*2})`),o>.24*v&&v<4&&!h&&n([0,2,4,5][v++]),o<1?u=requestAnimationFrame(y):(a.dataset.state=`won`,p.textContent=`平安到站！ 本关 ${e} 分 · 最佳 ${_[s]} 分`,n(7))}u=requestAnimationFrame(y),t(e)}function C(e){let t=e.target.closest(`button`);if(!t||!a.contains(t))return;let r=t.dataset.railAction;if(r===`reset`)return b(s,!0);if(r===`next`)return b((s+1)%ue.length);if(a.dataset.state===`playing`){if(r===`hint`){let e=o.chain.find(e=>ge(e));if(!e)return;l!==e&&m++,l=e,n(5)}else{let e=o.pieces.get(t.dataset.railCell);if(!e)return;e.turn++,c++,e===l&&!ge(e)&&(l=null),n((c+s)%6)}p.textContent=l?`把金圈里的铁轨再转 ${ge(l)} 次。`:y,x()}}return a.addEventListener(`click`,C),b(0),()=>{cancelAnimationFrame(u),a.removeEventListener(`click`,C),a.remove()}}var Ae=25,je=18,Me=Math.PI*2,Ne=(e,t,n)=>Math.max(t,Math.min(n,e)),{sin:Pe,cos:Fe}=Math;function Ie(e,t,n,r,i,a,o=0){e.beginPath(),e.ellipse(t,n,r,i,o,0,Me),e.fillStyle=a,e.fill()}function Le(e,t,n,...r){e.beginPath(),e.moveTo(r[0],r[1]);for(let t=2;t<r.length;t+=2)e.lineTo(r[t],r[t+1]);e.lineWidth=n,e.strokeStyle=t,e.stroke()}function Re(e,t,...n){e.beginPath(),e.moveTo(n[0],n[1]);for(let t=2;t<n.length;t+=2)e.lineTo(n[t],n[t+1]);e.closePath(),e.fillStyle=t,e.fill()}function ze(e,t,n,r,i){let a=e.createRadialGradient(t,n,0,t,n,r);a.addColorStop(0,i),a.addColorStop(1,i.slice(0,7)+`00`),e.fillStyle=a,e.fillRect(t-r,n-r,2*r,2*r)}function Be(e,t,n,r){let i=e.createLinearGradient(0,t,0,n);return r.forEach((e,t)=>i.addColorStop(t/(r.length-1),e)),i}function Ve(e,t,n,r,i=1.5){let a=new Path2D(t);n&&(e.fillStyle=n,e.fill(a)),r&&(e.lineWidth=i,e.strokeStyle=r,e.stroke(a))}function He(e,t,n){let r=417,i=()=>(r=r*16807%0x7fffffff)/0x7fffffff;function a(e,r){let i=document.createElement(`canvas`);i.width=Math.ceil(e*n),i.height=Math.ceil(t*n);let a=i.getContext(`2d`);return a.scale(i.width/e,i.height/t),a.lineCap=`round`,a.lineJoin=`round`,r(a),i}let o=a(e,n=>{n.fillStyle=Be(n,0,t*.88,[`#070d36`,`#102956`,`#196782`,`#76b9d0`,`#f6b9ac`]),n.fillRect(0,0,e,t),ze(n,e*.39,t*.3,t*.55,`#3d6bbdaa`),n.globalCompositeOperation=`lighter`;for(let r=0;r<3;r++)for(let a=0;a<e;a++){let o=a/e*6.2+r*.62,s=t*(.32+.13*Fe(o)+.055*Pe(o*2.8)+r*.055+.009*Fe(o*8)),c=t*(.22+.2*(1+Pe(o*1.9))+.05*i());n.globalAlpha=(.48+.15*i())*(.62+.38*Fe(o*1.7)),n.fillStyle=Be(n,s-c,s+.025*t,[`#230f4400`,r?`#612ca932`:`#aa42ef5a`,r?`#184fac50`:`#2795d697`,r?`#33edad65`:`#27ffaeac`,`#54ffdc00`]),n.fillRect(a,s-c,1,c+.025*t)}n.globalAlpha=1,n.globalCompositeOperation=`source-over`;for(let r=0;r<e*.35;r++){let a=e*i(),o=t*i()*.64,s=.22+i()*.88;Ie(n,a,o,s,s,`#fff8daaf`),r%17==0&&(Le(n,`#fff0cd96`,.8,a-3,o,a+3,o),Le(n,`#fff0cd96`,.8,a,o-4,a,o+4))}let r=e*.82,a=t*.173,o=Math.min(e*.067,t*.078);ze(n,r,a,4.6*o,`#ffde8dc4`),ze(n,r,a,o*1.9,`#fff7c6cb`),Ie(n,r,a,o,o,Be(n,a-o,a+o,[`#fffde9`,`#ffe5a7`]));for(let e=0;e<12;e++){let e=i()*Me,t=i()*.82*o,s=o*(.03+.095*i());Ie(n,r+t*Fe(e),a+t*Pe(e),s,s,`#c9985427`)}}),s=Math.max(e,620);function c(e,n,r,o){return a(s,a=>{let c=s/r,l=Array.from({length:r},()=>t*(e+i()*n));for(let e=-1;e<=r;e++){let i=e*c,s=l[(e+r)%r],u=s+n*t*1.55,d=i-c*.96,f=i+c*1.2;Re(a,o?`#658db5`:`#476896`,d,u,i-.17*c,s+n*t*.49,i,s,i+.25*c,s+n*t*.44,f,u,f,t,d,t),Re(a,o?`#4d74a1`:`#2b4873`,i,s,i+.32*c,s+n*t*.45,f,u,f,t,i+.37*c,t,i+.12*c,s+n*t*.77),Re(a,o?`#adc9e0`:`#d9edff`,i,s,i-.17*c,s+n*t*.49,i-.48*c,s+n*t*.9,i-.19*c,s+n*t*.62,i-.1*c,s+n*t*.69,i,s+n*t*.33,i+.15*c,s+n*t*.52),Re(a,`#93b8dc`,i,s,i+.32*c,s+n*t*.45,i+.55*c,s+n*t*.73,i+.15*c,s+n*t*.52)}})}let l=c(.46,.245,6,!0),u=c(.6,.196,9,!1);function d(e,t,n,r,i,a){for(let o=0;o<4;o++){let s=r*(.124+o*.045),c=n-r+o*r*.19,l=c+r*.41;Re(e,i,t,c,t+s,l,t,l-r*.07,t-s,l),Re(e,a,t,c,t+s*.78,l-r*.09,t+s*.12,l-r*.2,t-s*.76,l-r*.1)}}function f(e,t,n,r,a){e.save(),e.translate(t,n),e.scale(r,r);let o=a?12:20+i()*9,s=a?-81:-32-i()*14,c=[`#713b4e`,`#9f5151`,`#1f405e`,`#593746`,`#305668`][Math.floor(i()*5)];e.fillStyle=c,e.fillRect(-o,s,o*2,-s);let l=s-(a?40:o*.82);Re(e,c,-o,s,0,l,o,s),e.fillStyle=`#13284362`,e.fillRect(-o,s,o*2,6),e.fillStyle=`#643b49`,e.fillRect(o*.53,s-19,7,20),e.fillStyle=`#d4e9fb`,e.fillRect(o*.53-1,s-19,9,3),Le(e,`#243b5c`,7,-o-3,s+1,0,l,o+3,s+1),Le(e,`#e0f0fb`,5,-o-3,s-2,0,l-3,o+3,s-2),a?(Ie(e,0,s+15,8,8,`#ffe396`),Le(e,`#664730`,1.5,-3,s+11,0,s+15,4,s+14),Le(e,`#ffd780`,1,0,l,0,l-10),Ie(e,0,l-12,2,2,`#fff6bd`)):Ie(e,0,s-6,3.3,3.3,`#ffdf89`);for(let t of a?[0]:[-o*.57,0,o*.57])for(let n=0;n<(a?3:2);n++){let r=-15-n*15;i()<.13||(ze(e,t,r,19,`#ff9851b0`),e.fillStyle=`#ffcd70`,e.fillRect(t-3.4,r-4,7,9),e.fillStyle=`#fff7b5`,e.fillRect(t-3,r-3.5,6,6),Le(e,`#9f6151`,.88,t,r-4,t,r+5),Le(e,`#9f6151`,.88,t-4,r,t+4,r))}e.restore()}let p=a(s,e=>{e.fillStyle=Be(e,t*.78,t,[`#c1daee`,`#8fafcc`,`#527399`]),e.fillRect(0,t*.827,s,t);for(let n=0;n<100;n++)d(e,s*i(),t*.867,t*(.05+.12*i()),`#2b5075`,`#7fa6c8`);for(let n=0;n<22;n++)f(e,n*s/22,t*(.84+.05*i()),t/675,n===14);for(let n=0;n<12;n++)f(e,(n+.5)*s/12,t*(.91+.04*i()),t/465,n===6);for(let n=0;n<22;n++)d(e,i()*s,t*.96,t*(.07+.11*i()),`#143e5b`,`#badbe9`);e.fillStyle=`#c8e2fe`,e.fillRect(0,t*.943,s,t*.06);for(let n=0;n<20;n++)Ie(e,(n+.5)*s/20,t*.947,s/23,t*.028,`#c8e2fe`)}),m=a(s,e=>{for(let n=0;n<29;n++)d(e,(n+.5)*s/29,t*1.06,t*(.09+.17*(.5+.5*Fe(n*1.3))*i()),`#07253e`,`#427699`)});return function(n,r){n.drawImage(o,0,0,e,t);for(let[e,i]of[[l,6],[u,13],[p,42],[m,84]]){let a=-(i*r%s);n.drawImage(e,a,0,s+.4,t),n.drawImage(e,a+s,0,s+.4,t)}}}function Ue(e,t,n,r,i,a){let o=i*10;e.save(),e.translate(t,n),e.scale(r,r),e.rotate(a),e.lineCap=`round`,e.lineJoin=`round`,e.save(),e.translate(-83,7+Pe(o-.7)*1.7),e.rotate(Pe(o*.5)*.03-a*.3);for(let t=0;t<3;t++)e.save(),e.translate(-14+t*10,-14-(t===1?8:0)),e.rotate((t-1)*.21),e.fillStyle=[`#1da08b`,`#e89e36`,`#9f3356`][t],e.fillRect(-9,-12,18,22),e.fillStyle=`#ffe79b`,e.fillRect(-1.6,-13,3.2,23),e.fillRect(-10,-10,20,2.8),Ve(e,`M0-12Q-13-19-7-20Q-3-20 0-12Q12-26 10-17Q8-14 0-12`,null,`#ffe7a4`,1.8),e.restore();Ie(e,18,-10,9,13,`#f2e1c6`);for(let t of[9,18])Ie(e,t,-32,4,11,`#fff9e8`,-.29),Ie(e,t,-33,1.9,7,`#ffbaac`,-.29);Ie(e,17,-21,11.5,10,`#fff9ed`),Ie(e,22,-23,1.8,2.3,`#342447`),Ie(e,27,-20,1.5,1,`#874952`),Ie(e,18,-19,2.6,1.5,`#ffbcb5`),Le(e,`#c52b37`,5,9,-13,24,-13),Le(e,`#ee4040`,3.8,10,-13,-1,-18,-9,-16,-19,-18+3*Pe(o)),Ve(e,`M-20 5L-22 14M21 6L19 14M-34 14H25Q42 14 40 3Q38-2 33 2`,null,`#ffcc66`,3),Ve(e,`M-36-22Q-21-25-11-10Q-4-4 22-9Q31-10 30-18Q39-14 29 3Q26 9 15 9H-17Q-29 8-31-10Z`,Be(e,-20,9,[`#fa4e38`,`#c8142c`,`#811428`]),`#ffdb81`,2.5),Ve(e,`M-30-18Q-12-21-15-8Q-17-3-21-7M-24 1Q-10 8 22 1`,null,`#ffb24e`,1.4),Re(e,`#ffe594`,2,-7,4,-2,9,0,4,2,2,6,0,2,-5,0,0,-2),e.restore(),Ve(e,`M-53 0Q-25 14 10 0M-52 3Q-32 19 12 4`,null,`#fad174`,1.45),e.translate(0,Pe(o)*2.3);function s(t){for(let n of[-1,1]){let r=o+(t<0?1.55:0)+(n<0?.66:0),i=13*n,a=i+n*(4+8*Fe(r)),s=11+3*Pe(r),c=a+n*(4+9*Pe(r-.6)),l=s+7+5*Fe(r);Le(e,t<0?`#693635`:`#c57036`,5,i,0,a,s,c,l),Le(e,`#3c263a`,4,c,l,c+n*2,l+2)}}s(-1),Ie(e,-20,-5,8,4,`#ffebc4`,.53),Ie(e,0,0,22,11,Be(e,-11,11,[`#f3aa53`,`#b9642b`,`#ffdfa1`]));for(let[t,n]of[[-14,-4],[-8,-6],[-12,0],[-5,-2]])Ie(e,t,n,1.65,1.35,`#ffe895`);s(1),Ve(e,`M1-8Q14-11 15-25L27-19L18 4Q14 12 4 10Z`,`#d4813c`),Ve(e,`M23-19Q22 4 11 9Q17 12 20 5L28-18Z`,`#ffe5ae`),e.save(),e.translate(21,-21),e.rotate(-.1+.05*Pe(o+.6));for(let t=0;t<2;t++)e.save(),e.translate(t*8,-3-t*2),e.rotate(.19*t),Ve(e,`M-3-1Q-13-8-11-19M-11-12Q-18-13-19-19M-10-8Q-5-10-5-16`,null,`#ffcc79`,2.8),e.restore();Ie(e,-9,-6,8,4,`#c67636`,.6),Ie(e,1,0,12,10,`#ed9949`),Ie(e,10,3,8,5.8,`#ffe2a6`),Ie(e,4,-2,2.4,3,`#301e31`),Ie(e,5,-3,1,1,`white`),ze(e,17,0,13,`#ff6163d0`),Ie(e,17,0,4,3.6,`#ff3835`),Ie(e,18,-1,1.5,1,`#fff0d2`),e.restore(),Le(e,`#bc2031`,5,11,-15,22,-10),Le(e,`#f34b3d`,3,12,-16,21,-12),Ie(e,21,-7,3.5,4,`#ffda6b`),e.restore()}function We(e,t,n,r,i){e.save(),e.translate(t,n),e.rotate(i),e.beginPath();for(let t=0;t<10;t++){let n=r*(t%2?.49:1),i=Me*t/10;e.lineTo(n*Pe(i),-n*Fe(i))}e.closePath(),e.fillStyle=Be(e,-r,r,[`#fff9a9`,`#ffce44`,`#ff9027`]),e.fill(),e.lineWidth=r*.13,e.strokeStyle=`#fffbc1`,e.stroke(),e.restore()}function Ge(){let e=Math.random()>.5,t=[.43,.35,.17,.24,.66,.73,.44,.18,.58,.74,.37,.18,.51].map((t,n)=>n?(e?.89-t:t)+(Math.random()-.5)*.075:t);return Array.from({length:36},(e,n)=>{let r=Math.floor(n/3),i=(1-Fe(n%3*Math.PI/3))*.5;return{at:.88+.662*n,y:t[r]*(1-i)+t[r+1]*i,done:!1}})}var Ke=`<section class="sr-game" data-state="ready" aria-label="极光快递飞行游戏">
  <div class="sr-hud">
    <div class="sr-points"><strong class="sr-score">0</strong>分</div>
    <div class="sr-goal"><div class="sr-track"><i style="transform:scaleX(0)"></i></div><span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1 15 8 23 9 17 15 19 22 12 18 5 22 7 15 1 9 9 8Z"/></svg><b class="sr-count">0 / ${je}</b></span></div>
    <div class="sr-watch"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="13" r="8.5"/><path d="M9 1h6M12 4V1M12 7v6l4 2"/></svg><strong class="sr-time">25</strong>秒</div>
  </div>
  <div class="sr-view">
    <canvas class="sr-sky" tabindex="0" aria-label="点击起飞，上下移动或按方向键收集星星"></canvas>
    <div class="sr-combo"></div>
    <div class="sr-result" role="status" hidden><strong></strong><span></span></div>
  </div>
  <div class="sr-foot">
    <div class="sr-tip"><span class="sr-mouse">移动鼠标或按 ↑ ↓，</span><span class="sr-touch">上下滑动，</span>集齐 ${je} 颗星
    <small>连续收集可加分 · 最高 <b class="sr-best">0</b> 分</small></div>
    <button class="sr-action" type="button">开始飞行</button>
  </div>
</section>`;function qe(e,{win:t=()=>{},sound:n=()=>{},scope:r=``}={}){e.innerHTML=Ke;let i=t=>e.querySelector(`.sr-`+t),a=i(`game`),o=i(`sky`),s=o.getContext(`2d`),c=i(`action`),l=i(`result`),u=`winter-sleigh-v1`+r,d=new AbortController,f=(e,t,n)=>e.addEventListener(t,n,{signal:d.signal}),p=0;try{p=Number(localStorage.getItem(u))||0}catch{}i(`best`).textContent=p;let m,h,g,_,v,y,b=performance.now(),x=!1,S=!0,C=`ready`,w=0,T=0,E=Ge(),D=.43,O=.43,k=0,A=[],j=null,M=0,N=0,P=0,F=0,I=Ae,ee=0,te=new Set;function ne(){let e=o.getBoundingClientRect();if(!e.width||!e.height)return;let t=Math.min(2,window.devicePixelRatio||1);m=e.width,h=e.height,o.width=Math.round(m*t),o.height=Math.round(h*t),s.setTransform(t,0,0,t,0,0),_=Math.min(m/467,h/207,1.3),g=126*_+Math.max(8,m*.045),v=He(m,h,t),S=!0}let re=new ResizeObserver(ne);re.observe(o),ne();function L(){i(`score`).textContent=M,i(`count`).textContent=N+` / 18`,i(`track`).firstElementChild.style.transform=`scaleX(`+Math.min(1,N/je)+`)`,i(`combo`).textContent=P>1?P+` 连击`:``,i(`time`).textContent=I,i(`watch`).classList.toggle(`sr-urgent`,I<=5)}function ie(e){C=a.dataset.state=e,c.textContent={ready:`开始飞行`,running:`暂停`,paused:`继续飞行`,finished:`再来一局`}[C],l.hidden=C===`ready`||C===`running`,te.clear()}function R(){C===`finished`&&(E=Ge(),M=N=P=F=T=k=ee=0,O=D=.43,A=[],I=Ae,L()),b=performance.now(),ie(`running`),o.focus({preventScroll:!0})}function z(){C===`running`&&(l.firstElementChild.textContent=`飞行暂停`,l.lastElementChild.textContent=`点一下画面，继续收集星星`,ie(`paused`))}function ae(){let e=N>=je,n=M>p;if(ie(`finished`),n){p=M,i(`best`).textContent=p;try{localStorage.setItem(u,String(p))}catch{}}l.firstElementChild.textContent=e?`星光送达！`:`还差 `+(je-N)+` 颗星`,l.lastElementChild.textContent=(n?`新纪录 · `:``)+M+` 分　最长 `+F+` 连击`,e&&t(M)}function oe(e){let t=o.getBoundingClientRect();D=Ne((e.clientY-t.top)/t.height,.18,.79)}f(o,`pointerdown`,e=>{e.isPrimary&&e.button===0&&(C!==`running`&&R(),j=e.pointerId,o.setPointerCapture(j),oe(e))}),f(o,`pointermove`,e=>{C===`running`&&(j===e.pointerId||e.pointerType===`mouse`)&&oe(e)}),f(o,`lostpointercapture`,()=>{j=null}),f(c,`click`,()=>C===`running`?z():R()),f(document,`keydown`,t=>{!e.isConnected||t.ctrlKey||t.metaKey||t.altKey||(t.code===`Space`&&t.target===o?(t.preventDefault(),t.repeat||(C===`running`?z():R())):[`ArrowUp`,`ArrowDown`,`KeyW`,`KeyS`].includes(t.code)&&(t.preventDefault(),C===`ready`&&R(),C===`running`&&(t.repeat||(D=Ne(D+([`ArrowUp`,`KeyW`].includes(t.code)?-.062:.062),.18,.79)),te.add(t.code))))}),f(document,`keyup`,e=>te.delete(e.code)),f(window,`blur`,z),f(document,`visibilitychange`,()=>{document.hidden&&z()});let se=Array.from({length:84},()=>({x:Math.random(),y:Math.random(),s:Math.random()}));function B(e,t,r){e.done=!0,N++,P++,F=Math.max(F,P);let i=10+Math.min(5,P-1)*2;M+=i,ee=.4,L();for(let e=0;e<12;e++){let n=e/12*Me,i=20+Math.random()*75;A.push({x:t,y:r,vx:i*Fe(n)-32,vy:i*Pe(n),ttl:.46,text:``})}A.push({x:t,y:r-8,vx:11,vy:-56,ttl:.72,text:N===je?`达标！`:`+`+i}),n(N===je?7:(P-1)%8)}function ce(e){if(x)return;y=requestAnimationFrame(ce);let t=Math.max(0,(e-b)/1e3);if(b=e,!v||!S&&(C===`paused`||C===`finished`))return;S=!1;let n=C===`running`;w+=t;let r=g+19*_,i=Math.max((m-r)*.304,Math.min(154,m*.33));if(n){let e=Number(te.has(`ArrowDown`)||te.has(`KeyS`))-Number(te.has(`ArrowUp`)||te.has(`KeyW`));e&&(D=Ne(D+e*t*.92,.18,.79));let n=O,a=Math.exp(-19*t),o=k+19*(O-D);O=D+(O-D+o*t)*a,k=(k-19*o*t)*a;let s=Math.min(Ae-T,t),c=Ne(h*.109,18,45);for(let e of E){if(e.done)continue;let t=(e.at-T)*i,a=t-s*i;if(a>c)break;let o=Ne(t/Math.max(.001,s*i),0,1);Math.hypot(t+(a-t)*o,(e.y-n-(O-n)*o)*h)<c?B(e,r+a,e.y*h):a<-c&&(e.done=!0,P=0,L())}T+=s,Math.ceil(Ae-T)!==I&&(I=Math.ceil(Ae-T),L())}let a=2.4*Pe(w*3.7),o=O*h+a,c=Ne(k*.28,-.21,.21);v(s,w);for(let e of se){let t=m-(e.x*m+w*(13+50*e.s))%m,n=(e.y*h+w*(7+22*e.s))%h,r=.4+e.s*1.3;Ie(s,t,n,r,r,`#f3fcff9c`)}let l=E.filter(e=>!e.done&&(e.at-T)*i<m-r+80);for(let e=0;e<l.length;e++){let t=l[e],n=r+(t.at-T)*i,a=t.y*h;if(e){let r=l[e-1];for(let e=1;e<=6;e++){let o=e/7,c=n-(t.at-r.at)*i*o;Ie(s,c,a+(r.y*h-a)*o,1.2,1.2,`#fff7bfaa`)}}let o=Ne(m*.025,10,15)*(1+.08*Pe(w*4+e));ze(s,n,a,2.8*o,`#ffb735fa`),We(s,n,a,o,.21*Pe(w*2.5+e))}for(let e=0;e<23;e++){let t=(e/23+w*1.7)%1,n=g-(100+88*t)*_,r=o+(18+13*t*Pe(e*1.8+w*3)-94*c)*_;Ie(s,n,r,(1-t)*2+.2,(1-t)*2+.2,`#ffe284ce`)}Ue(s,g,o,_,w,c),ee=Math.max(0,ee-t),ee>0&&ze(s,r+15,o-10,ee*86,`#ffe68fba`);for(let e of A)e.ttl-=t,e.ttl<=0||(e.x+=e.vx*t,e.y+=e.vy*t,s.globalAlpha=Math.min(1,e.ttl*4),e.text?(s.font=`bold 17px "Microsoft YaHei UI",sans-serif`,s.lineWidth=3,s.strokeStyle=`#53253b`,s.strokeText(e.text,e.x,e.y),s.fillStyle=`#fffab7`,s.fillText(e.text,e.x,e.y)):(e.vy+=155*t,Ie(s,e.x,e.y,2,2,`#fff8a1`)));s.globalAlpha=1,A=A.filter(e=>e.ttl>0),n&&T>=Ae&&ae()}return y=requestAnimationFrame(ce),()=>{x=!0,cancelAnimationFrame(y),d.abort(),re.disconnect(),a.remove()}}function Je(e){window.dispatchEvent(new CustomEvent(`winteractivity`,{detail:e}))}var Ye=e=>document.getElementById(e),Xe={rail:ke,wheel:le,sleigh:qe},Ze={rail:[`雪国小火车`,`转动铁轨，让列车到站`],wheel:[`旋律摩天轮`,`记住亮灯的顺序，弹回旋律`],sleigh:[`极光快递`,`驾着雪橇收集星星`],snow:[`雪人`,`点三次雪人，看看谁会来陪它`],moon:[`月亮`,`轻点月亮，换一片冬夜的天空`],pony:[`木马`,`点一下旋转木马，让它转快一点`],wish:[`树顶星`,`点树顶的金星，放飞一盏心愿灯`],glass:[`水晶球`,`左右来回摇动水晶球，或双击球内空白处`]},Qe=matchMedia(`(prefers-reduced-motion: reduce)`).matches,$e=[`愿明年的第一场雪，我们一起看`,`想见的人，明天就见`,`愿你每次出发，都有人送行`,`今年的遗憾，明年都变成惊喜`,`要一直对世界好奇`],et=`winter-town-v1`+p,tt=Ye(`festivalFX`);function nt(e,t,n,r,i,a,o=0){if(tt.childElementCount>76)return;let s=document.createElement(`span`);s.className=e,s.textContent=r,s.style.left=t+`px`,s.style.top=n+`px`,tt.append(s);let c=s.animate(Qe?[{opacity:1},{opacity:0}]:i,{duration:Qe?1600:a,delay:o,fill:`both`,easing:`linear`});c.onfinish=()=>s.remove()}function rt(e,t){for(let n=0;n<9;n++)nt(`songBit`,e+Math.sin(n*2)*42,t,[`♫`,`♩`,`♪`][n%3],[{opacity:0,transform:`translateY(0)`},{opacity:1,offset:.18},{opacity:0,transform:`translate(`+Math.cos(n*4)*90+`px,-165px) rotate(`+Math.sin(n)*39+`deg)`}],1480,n*110)}function it(){for(let e=0;e<9;e++)nt(`shooting`,innerWidth*(.14+e*.102),innerHeight*(.015+e%4*.05),``,[{opacity:0,transform:`rotate(-28deg)`},{opacity:1,offset:.24},{opacity:0,transform:`translate(-31vw,16vw) rotate(-28deg)`}],930,e*180)}function at(e,t){for(let n=0;n<t;n++){let t=n===0,r=.55+Math.random()*.7,i=innerWidth*(t?.5:.08+.84*(n*.618%1)),a=innerHeight*(t?.7:.68+Math.random()*.29),o=Math.sin(n*1.83);nt(`paperSky`+(t?` heroLamp`:``),i,a,t?e:``,[{transform:`translate(-50%,0) scale(.38)`,opacity:0},{transform:`translate(-50%,-11vh) scale(`+r+`)`,opacity:1,offset:.19},{transform:`translate(calc(-50% + `+o*48+`px),-39vh) scale(`+(t?1:r*.85)+`)`,opacity:1,offset:.66},{transform:`translate(calc(-50% + `+o*18+`px),-75vh) scale(.52)`,opacity:0}],t?8100:4800+Math.random()*4300,t?0:n*124)}}function ot(e,t){let n,r=Ye(`gameSound`);function i(){if(!e.quiet)try{n??=new AudioContext,n.state===`suspended`&&n.resume().catch(()=>{})}catch{}}function a(t){if(e.quiet||!Ye(`playroom`).open||(i(),!n))return;let r=261.6256*2**([0,2,4,5,7,9,11,12][t&7]/12),a=n.currentTime;for(let e of[1,2,3]){let t=n.createOscillator(),i=n.createGain();t.frequency.value=r*e,i.gain.setValueAtTime(0,a),i.gain.linearRampToValueAtTime(.125/(e*e),a+.009),i.gain.exponentialRampToValueAtTime(1e-4,a+.78/e),t.connect(i),i.connect(n.destination),t.start(a),t.stop(a+.82)}}function o(){r.setAttribute(`aria-pressed`,String(!e.quiet)),r.title=e.quiet?`开启小游戏声音`:`关闭小游戏声音`,r.setAttribute(`aria-label`,r.title)}return o(),r.onclick=()=>{e.quiet=!e.quiet,o(),t(),a(4)},{note:a,arm:i,stop(){n&&n.close().catch(()=>{}),n=null}}}function st({stage:e,openPanel:t,change:n,notice:r,gifts:i,camOff:a}){let o=Ye(`playroom`),s=Ye(`gameHost`),c=Ye(`passbook`),l=Ye(`clue`),d={};try{d=JSON.parse(localStorage.getItem(et))||{}}catch{}let f=new Set(Object.keys(Ze).filter(e=>d.stamps?.includes?.(e))),m={quiet:d.quiet===!0,wish:typeof d.wish==`string`?d.wish.slice(0,24):``},h,g=``,_,v,y=0,b=[];function x(){try{localStorage.setItem(et,JSON.stringify({...m,stamps:[...f]}))}catch{Ye(`visitHelp`).textContent=`浏览器未允许存储，进度仅本次有效。`}}let S=ot(m,x);function C(){let e=f.size;Ye(`tickets`).textContent=e+` / 8 枚印章`,Ye(`visitCount`).textContent=e+`/8`,Ye(`explore`).classList.toggle(`complete`,e===8);for(let e of c.querySelectorAll(`[data-visit]`)){let t=e.dataset.visit,n=f.has(t);e.classList.toggle(`stamped`,n),e.setAttribute(`aria-label`,Ze[t][0]+(n?`，已盖章`:`，未盖章`))}Ye(`midnight`).disabled=e!==8,Ye(`midnight`).querySelector(`span`).textContent=e===8?`点亮星灯夜游`:`再集 `+(8-e)+` 枚印章，解锁星灯夜游`}function w(e){let t=!f.has(e);f.add(e),x(),C(),Xe[e]?(Je(`win`),Ye(`winBadge`).textContent=f.size===8?`八枚印章集齐！回到游园券，点亮星灯夜游。`:(t?`印章已收入游园券`:`已盖章`)+`　·　`+f.size+` / 8`):t&&(clearTimeout(_),Ye(`stampToast`).textContent=f.size===8?`集齐啦！打开探索小镇，点亮星灯夜游`:`✦　`+Ze[e][0]+`印章　`+f.size+` / 8`,Ye(`stampToast`).classList.add(`earned`),_=setTimeout(()=>Ye(`stampToast`).classList.remove(`earned`),2600))}function T(){clearTimeout(v),l.hidden=!0,g=``,e.places.focus(``)}function E(){h&&=(h(),null),S.stop(),te(!1),s.replaceChildren()}function D(){T();for(let e of b)clearTimeout(e);b=[],tt.replaceChildren(),Ye(`stampToast`).classList.remove(`earned`)}function O(){document.body.classList.contains(`showing`)||(i.cancel(),D(),o.open&&(E(),o.close()),C(),t(`passbook`))}function k(e){i.cancel(),D(),Ye(`cam`).hidden||a(),Ye(`gameTitle`).textContent=Ze[e][0],Ye(`winBadge`).textContent=f.has(e)?`已盖章　·　可重复游玩`:``,o.dataset.game=e,t(`playroom`),S.arm(),te(!0),h=Xe[e](s,{win:()=>w(e),scope:p,sound:S.note}),o.scrollTop=0,s.scrollTop=0}function A(t){c.close(),n(t===`glass`?3:0),g=t,e.places.focus(t),l.querySelector(`span`).textContent=Ze[t][1],l.hidden=!1}for(let[e,[t,n]]of Object.entries(Ze)){let r=document.createElement(`button`),i=new Image;i.src=u[e],i.alt=``,r.dataset.visit=e;let a=document.createElement(`strong`);if(a.textContent=t,r.append(i,a),Xe[e]){let e=document.createElement(`span`);e.textContent=n,r.append(e)}r.onclick=()=>Xe[e]?k(e):A(e),Ye(Xe[e]?`arcades`:`secrets`).append(r)}function j(n){if(document.querySelector(`dialog[open]`)||document.body.classList.contains(`showing`))return;if(Xe[n])return k(n);i.cancel();let a=document.querySelector(`[data-place="`+n+`"]`)?.getBoundingClientRect(),o=a&&a.x+a.width/2,s=a&&a.y+a.height/2,c=!0;if(n===`snow`){let t=e.places.snow();c=t>=3;let i=[`嘘，好像有人藏在雪堆里…`,`再拍一下，听到了吗？`,`小雪人来陪我啦！`,`一起跳一支雪地舞吧！`][Math.min(3,t-1)];!l.hidden&&n===g?l.querySelector(`span`).textContent=i:r(i),I(t)}else if(n===`moon`){let t=e.places.moon();it(),I(6),r([`初雪蓝夜`,`玫瑰月色`,`薄荷极光`][t]+`　·　再点月亮换色`)}else if(n===`pony`)rt(o,s),e.places.pony(),I(3);else if(n===`glass`)e.places.shake(),I(4),r(`又下雪了！再摇一摇试试`);else if(n===`clock`){rt(o,s),I(0);for(let t=1;t<=4;t++)b.push(setTimeout(()=>{I(2*t),e.burst(innerWidth*(t%2?.22:.78),innerHeight*(.18+t%3*.07))},t*340));r(`钟楼敲响了午夜的烟花`),Je(`secret`);return}else if(n===`wish`){T(),Ye(`wishInput`).value=m.wish,t(`skyNote`);return}c&&(Je(`secret`),w(n),g&&(clearTimeout(v),v=setTimeout(T,n===`snow`||n===`pony`?2400:650)))}return Ye(`wishSuggest`).onclick=()=>{Ye(`wishInput`).value=$e[++y%$e.length]},Ye(`wishForm`).onsubmit=e=>{e.preventDefault(),m.wish=Ye(`wishInput`).value.trim()||$e[0],Ye(`skyNote`).close(),w(`wish`),at(m.wish,6),I(5)},Ye(`midnight`).onclick=()=>{if(f.size!==8)return;c.close(),n(0);let t=m.wish||$e[0],r=(e,t)=>b.push(setTimeout(e,t));r(()=>{it(),at(t,26),e.places.pony(),e.places.snow()},420);for(let t=0;t<16;t++)r(()=>{I([0,2,4,5,6,5,2,4][t%8]),e.burst(innerWidth*(t%2?.75:.24)+Math.sin(t*7)*innerWidth*.13,innerHeight*(.12+t%4*.082))},1050+t*515);r(()=>at(`愿望已送达，明年再一起看雪`,15),7200)},Ye(`explore`).onclick=O,Ye(`explore`).hidden=!1,Ye(`backPass`).onclick=O,l.querySelector(`button`).onclick=T,o.addEventListener(`close`,()=>{o.open||E()}),window.addEventListener(`keydown`,e=>{e.key===`Escape`&&g&&!document.querySelector(`dialog[open]`)&&T()}),e.places.listen(j),C(),{reset:D,stop:E}}var ct=new URL(`toy-1-BeV5W6QT.webp`,import.meta.url).href,lt=new URL(`toy-3-CEa7Zf2T.webp`,import.meta.url).href,ut=new URL(`toy-5-D3LqV3pa.webp`,import.meta.url).href,dt=`data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAACACAMAAAD04JH5AAAACXBIWXMAAAAAAAAAAQCEeRdzAAABA2lDQ1BpY2MAAHiclZCxTsJQFIa/iySCwTjIwMDQgYFFgg7GgQmGhs0USShObSldoG1ua3wB2RhY2YiLbyCv4IaJiYOTj0BIdDbXasrCwJm+/OfPOf85IF4AsnUY+7E09KbWM/va4ScCoTpgOVHI7hLw/Z54387Yv/IDN3KANVCRPbMPoggUvYSriu2EG4rv4zAGca1Y3hgtEAOg6m2xvcVOKJV/CjTGozu16y83BdfvdoAcUCbCQKep7k8swSNcfcHBLNXsOSwnUPpItcoCTh7geZVq6U9CS1q/UhbIDIeweYJjE05f4ej2/xE7sql5ZXQCAjxGuGi08XGooXFBnXMufwCm1j8/xbSZMAAAAwBQTFRFAAAAAAAAAAAAAQACAQEBAQEBAl1fAwMCBgcGCW9lDoBvEBw8ERQSFIt2GShHGg8SGx4bIBomIkthIpyEJTVRJl9VJn1xJxgZJ2hnKCknKE9JLiU9LllqL7GWOTFKOUFgOzQ8PCMlPjMqQkVCRD9HSmdNTCg/TDRKTUE0TbyiUCosUlJeUztNVXZ6VZGPVjhAWTk8W3pfXx0vXy5BYF5lZDgeaI9vajA9amlvbjEpbx85b0tQb8yxccSPcp99dxYnd0ozeo2dfSI5fVZGgHNxgJ+ygT1AgoWQha3Qhd/Bhl5aiRgmilQlj8DfkD0ZkRwvkl8xkrrXk67DlYFsmFBDmJacnM/qng8tnk0gnykzoGo8ofHJo7nMqIFOqaipq3pnq5B3rdjlrl00rxMusjM2ss7hs9/uuGssuHRMuJNbuLm0uUw9vaRzwRQuwbGGwbN4wn49xGUxxG8dxOTyxp9vyzgxzcjD0H0h0reA0x4y1G411JBQ1K591k822KRH2d7f3Y8m4Ilb4e/w5l9B54Ui58KM6KRq6LFL6jM57sFn76NE8Pby8dKV9aMw95pg+L1J+NJ0+UM/+XMw+emm+fvz+2hb+9+I/ZUi/dFa/ffG/oRM/oZv/95m/+2N//it//it//it//it//it//it//it//it//it//it//it//it//it//it//it//it//it//it//it//it//it//it//it//it//it//it//it//it//it//it//it//it//it//it//it//it//it//it//it//it//it//it//it//it//it//it//it//it//it//it//it//it//it//it//it//it//it//it//it//it//it//it//it//it//it//it//it//it//it//it//it//it//it//it//it//it//it//it//it//it//it//it//it//it//it//it//it//it//it//it//it//it//it//it//it//it//itAP8Aty6sjwAAAQB0Uk5T////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////AFP3ByUAABAASURBVHic7Xt7bFzXeefvzn3Mfc57yOFDJEWRFEVZEiXRsmTLtvxI7CR+NFaTdlN4CzQLd9sU6B/xX0UXmwUWC+wi+WOBOFj4j2yxRgt0N3Kzm6Zu7NhxUkuWLEqiHqRoieJzSA5nhsOZue/XTHHuULJkkhKp1Gvswufgci7v3Hu+3/ed73yvc4eq4/NtzOdMH18AYL6YAnyhhJ9zY/5fAvBkLAWPwfKJe9/6/Vf/JQG8ZpLh/jD8RCL41/zewuuNL46jrr297iObpo9NAPi+MEaIDSZgCqQLAv3HxRPAS+k9solXKn+7aWL3CeDV3/OAl48IgEC6KSCRmDqO5FMgVxKFl9/4jAHgbwn/WOW/0TMy0qvnafr4ic8YAICkQDhv8B8cN+UBwUwMbgbBD//stwHw5GO3cb+mJ5LHT7xE1an7EgSzwfXvfS/4eA3fCT5p8xbvN+Vwmzz6rr3aHfW1V4rmWxvReZ37wXe3BgABfVN4NfrvAPh3k4CAfaZQStOZSPXL669K/ECpCusjYDaC3OBfMDM5AO/9sdygtE4PMMAUSjCjUbz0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`,ft=`data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAACACAMAAAD04JH5AAAACXBIWXMAAAAAAAAAAQCEeRdzAAABA2lDQ1BpY2MAAHiclZCxTsJQFIa/iySCwTjIwMDQgYFFgg7GgQmGhs0USShObSldoG1ua3wB2RhY2YiLbyCv4IaJiYOTj0BIdDbXasrCwJm+/OfPOf85IF4AsnUY+7E09KbWM/va4ScCoTpgOVHI7hLw/Z54387Yv/IDN3KANVCRPbMPoggUvYSriu2EG4rv4zAGca1Y3hgtEAOg6m2xvcVOKJV/CjTGozu16y83BdfvdoAcUCbCQKep7k8swSNcfcHBLNXsOSwnUPpItcoCTh7geZVq6U9CS1q/UhbIDIeweYJjE05f4ej2/xE7sql5ZXQCAjxGuGi08XGooXFBnXMufwCm1j8/xbSZMAAAAwBQTFRFAAAAAAAAAQEBAQMCBQEDBgYGDWpWDxEPGQsYGxkaIyQjJBQkJktFLB0pLXhgLY5yLy0sMhowNK6CNxknODY4OyUwQCE2QUNCQ0E/Q19NQ72RRDA5RyM1SzxCTh8mUSk9UioxUjQ/Vs6eWS4+WjpEXR8qYSk5YS4uYjVDYjw2YldKajlAa2dnbCohbTM+baWCbzgncx03dkpOdmNHejQlen1sfBUqgEkxgUI/iR0wiz8kjFlTjnp6kVYvkgwskyk8k3tZlFBDlyshmL6hm29onA0rnZuNn0AroU4lomBRpZGBpxYup25AqV8zrwstr1gvsGxTsVUns49gtFU0uKGNumo1uoVqu18tvRIuvbejv18rwD5DwX5fwoFExGYuxraexxgtyFo+yXREyZ5izCIwzG42z34/0Hc40Rcu0bGL1HZM1JRa1LZ81Mal139C24lH3Dk93a9+3odG4Khw4LRu4SMy45JN46di5Z995rFq5s6w57N06J1f6YZl6sSH65xQ67Bv69q+7Cw07b5+8EZB8qhZ8ql98q9d8rtx8ruK88uX9MqK9M6R9ebF9rhi98R1996r+E9G+I93+OK1+TMy+XNj+cx5+dSS+vHT+/DI/N2b/Pvq/Z2A/u64/vnZ/vnZ/vnZ/vnZ/vnZ/vnZ/vnZ/vnZ/vnZ/vnZ/vnZ/vnZ/vnZ/vnZ/vnZ/vnZ/vnZ/vnZ/vnZ/vnZ/vnZ/vnZ/vnZ/vnZ/vnZ/vnZ/vnZ/vnZ/vnZ/vnZ/vnZ/vnZ/vnZ/vnZ/vnZ/vnZ/vnZ/vnZ/vnZ/vnZ/vnZ/vnZ/vnZ/vnZ/vnZ/vnZ/vnZ/vnZ/vnZ/vnZ/vnZ/vnZ/vnZ/vnZ/vnZ/vnZ/vnZ/vnZ/vnZ/vnZ/vnZ/vnZ/vnZ/vnZ/vnZ/vnZ/vnZ/vnZ/vnZ/vnZ/vnZ/vnZ/vnZ/vnZ/vnZ/vnZ/vnZ/vnZ/vnZ/vnZ/vnZ/vnZ/vnZ/vnZ/vnZ/vnZ/vnZ/vnZ/vnZ/vnZ/vnZ/vnZ/vnZ/vnZ/vnZ/vnZ/vnZAP8AE22cbgAAAQB0Uk5T////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////AFP3ByUAABAASURBVHic7Zt7bF3Hnd+/5zln7nncB18iRYoURept2VTsJH6sX5vEjyRGEqBYtMCiQJoEbZEiDfafILtYoIvNIkARbDcbbBep6xYtmgLtIosWaI3Na20ncWLHtmJZtiSKokTxiqR4eR/ndWfmPO4p5lJWlJVIUfICBrqZA1Fzzz08v8/M/OY3v/n9hkqB97fo77N8/AZA/80Q4P8zJRy3sovvJ8D+YwPmzML7BzB+/H6FBJNL7xuAWdFM3LcMPPu5vy+AqWsj+q0v3vptCeC1laE9l3YsH9sDTI8cvhtv9qt/Rr/9hVu/jiOpbky+cvW3k/p7BDi472msv7RZ/9Jf/vNbvw0cselZTr8+dzA4eOa9AdCPCmIdHV7vf9hG/siVq5X6wwiqUaVfn31ixm/vvfCeAFyw4dTYbM/W5YA6ff+VxasfcsC5YvWpZsSI2H1tRvzZl+4AAIoLhlt5DN5Q1cbciU35WhcopQAG56JBLR0K3n2qhNsD+KM/lD+LCqxrjxzS3Lhz6Ub5D5iID18e7yucliNH1wBg9z+a7z717a26QN8CoC8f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`,pt=`data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAACACAMAAAD04JH5AAAACXBIWXMAAAAAAAAAAQCEeRdzAAABA2lDQ1BpY2MAAHiclZCxTsJQFIa/iySCwTjIwMDQgYFFgg7GgQmGhs0USShObSldoG1ua3wB2RhY2YiLbyCv4IaJiYOTj0BIdDbXasrCwJm+/OfPOf85IF4AsnUY+7E09KbWM/va4ScCoTpgOVHI7hLw/Z54387Yv/IDN3KANVCRPbMPoggUvYSriu2EG4rv4zAGca1Y3hgtEAOg6m2xvcVOKJV/CjTGozu16y83BdfvdoAcUCbCQKep7k8swSNcfcHBLNXsOSwnUPpItcoCTh7geZVq6U9CS1q/UhbIDIeweYJjE05f4ej2/xE7sql5ZXQCAjxGuGi08XGooXFBnXMufwCm1j8/xbSZMAAAAwBQTFRFAAAAAAAAAAAAAQEBAQMBAwgFBAICCF5SCQ4LCh06Cxw5DXZiEAQFECVCESRBFitJFw0PFxkXGzNRHTJGHxctITxXIiQiJBQaJyA5JztZKERfKkVAKodxK6B4Li8tMFFjNBsmOCo5OE5sPEFbPbSKPisuPjw4PlBqQDRNQiUyRDo8SDM5TB4yUTs/UWR7UkZZUy08VsKXWzRFW2V2XyY4XzQ5X0dBYk1gY9WhZXeLZ2VXZ5egaCw9aVtxanmRbjpLcBUrc1tbdHRtdIaddzouem6Fexoxe1Bie6XDhU1AhZethhkuhrPah25yiIKYjr3gj0oskGJxkR8tk8XklIN3lQ0sl5Wlms3om32Km67InDZCnl9LoDkjodXuoxAto5eVqFIoqdntq5hzrhEtrnVisk5PtF80tN3vta2btc3btxItt25RuKWnuNbnupSau3A1u7vCvOPzvxQuxsCbyBcuyOf1y2g10MbN0R0w0aRi0e760o9o0sKb0smt1ltW183O2IdB2+Ls2+/43SUy3buE3/H545pK5NrX5PT66G9T6+/s6/b57DI27dyx8Pj28bVN8/jy96SW9+rE+IBh+Pbr+UA8+f38+qtb+8Rf+9GH+/vy/FZI/OSW/fbR/qSE/qSE/qSE/qSE/qSE/qSE/qSE/qSE/qSE/qSE/qSE/qSE/qSE/qSE/qSE/qSE/qSE/qSE/qSE/qSE/qSE/qSE/qSE/qSE/qSE/qSE/qSE/qSE/qSE/qSE/qSE/qSE/qSE/qSE/qSE/qSE/qSE/qSE/qSE/qSE/qSE/qSE/qSE/qSE/qSE/qSE/qSE/qSE/qSE/qSE/qSE/qSE/qSE/qSE/qSE/qSE/qSE/qSE/qSE/qSE/qSE/qSE/qSE/qSE/qSE/qSE/qSE/qSE/qSE/qSE/qSE/qSE/qSE/qSE/qSE/qSE/qSE/qSE/qSE/qSE/qSE/qSE/qSE/qSE/qSE/qSE/qSE/qSE/qSE/qSE/qSE/qSE/qSE/qSE/qSE/qSE/qSEAP8AqOLcLwAAAQB0Uk5T////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////AFP3ByUAABAASURBVHic7XtbjBxXet7XXadOXfs23XO/8SJSnCGHFMXwIq0oc3fFSNjEsdZCkASw4UQOHOTBwFrIkw34YQPvUyAT2IfAC1jJIgsYRl4SI9lAFuS1d21LosylxKuWFGc45Mxwuqd6uqq6rqdOVwenejjkkBxyOKvFAolOoVjdXWfO//3/+c85//+dw1wXv9xCfsny8SUA8mUX4Esn/CUX8v8ogP/0H754AG+/9RQAtiwfWwbwdjlDcFDfWauqBcoZBSKV8M8+6Jx7CmTbB/DW229Na5Ojv95POZDaHdwBVMfQr94eOWxG6bZBkC3X/Iu//PpoidHUXmpd8+8gziXdnATTka+rablwpH3tFwrgqDp2YjdH2rp6406UAMh1QXi3A0dGnlFXBt2mC5EtiTf8lyZU1v5JfQmBDjOQEhLSROp0czKjqRmrSHJPaKOEpwPw7T9c/3iq43lGfeTClYWoq0VGIsVSR+4QJie5XJeRlHJEmpx/vPx3cpuYgGzyB/fkH2kpjbFy4wdeVADCXCJHSiAlcpcmMidc4horuKDltFd7bOGRzX2PhIXv/c7TAFgvR0IHitePciwniHKQMwvkEwgf4F1OEuqPF1bmNhPdK7/zjub/LrYFoAWoUS7QoXhyW41UW+1ZICScCB9IZC7FtbH+lRVR2+zbpJk3//TR8vFEAErOSZSur8uynKgRIiVSej6Qy3ygS7pyXonbQA1jdmXGelJ7Tw0gp3QU5EQftOS2Gua4GklMSmQmfKCb63INgVoAYMEaGI1rm/XE/HYBXDksxSoiMfo8NfMBYYF8QrskQa7LaYcoqxhdBBkD4jY2G47f3i4AdHI0UrtMlnHXBzILUEDrmiCccFpvKN0VWEQB2jnTe2KTTwcg7YeDnFdG/4IaqZESDcQGypKuDMj9iAGUL9eP3EYt0kQ3dLtPJx8PAvjuQ856aQq8ECVBJVa4lhZNo1rVB9EXal1wBPANVsO58fjQyxfwPyotPKV8bGEqlj05UsFaKRvGjl1qJReqrX4HN8EhZh8L2LlzAkZ64mO+IsbCws8D4O3eqr+hSJWb5Rxibfjg6GCkJa6EeeOG4RBOWD7QW0qsDPzK6vWqbI+YKqD2q9HPAUBG+Q8f9Nd8OhA/Uxsbl9Gt92fTDXz4YGCRmKfiJNlBaisrK0noaWgNKOMTq7y2sE0Av/vO3H98sMq5I9MH8oMRkZzQXNWsnu40zQdqrKxoTd2R5blUny9B7lfjGauAGhoL2/YB+yH5QFrcEc8NiDkuRGj4BGCRk4RBEgBRmgLJ7aHw2Z1YlJLuYs2qxdpTdAJ54Puj1syOdFMeCLVQaI+GvKys0lXDybcUWwuTgHSka4T2jy/C8FS7YintOxNH0vMPN/Mn5Le3AOBR5cJveSOAxZ0lw6rmtD2KChXAn12nPnJiTQZP/J/pGhChhQq4bQ8feThIlN/cdkTU5KjcGvaqM1WWBxglXNwG0jyjicQJ7+bIR4VQY3IZUUyHmJY+gnh5pHxsCYBXCPqP8iGABb4TkUYzAKP+PMmnIi4CR66bdFnOz3dCKGCsKOe3HCWTJ9Y4Vdz9WgmwO/XWNdaKInQknuvmEglySLM1UVhATuSunMhQYpXoFfUn+IIAzNBdp0Y5sZtzN1pRF8hBEVNTR1xISJcw8C5HjjDSzXVkSHwANWxdPB4PYKa870iV281/sO+oUSEqZvGAHCmMivWQ5xnlpJN5AKeMpnJHLyvkKbR/AoCTdv+x3Qg++/iOigLkRG0jynVJFhNKnXwn1yUiJsiiEtKlqIU1VdrZuoUvBsDRdGnm1/LBzf/TRi1GksUCYa6bi5RYCaSO8P0cl7K4kHBZ07rl/HPuTHNo6OYXA+BAJw7TfP0vb+ZUWchPRCyQ6+a6StyzQC7JdwUK5IqooaoqEzkVXF8uP3/4/BcBIL+gS1dWPLscyYnpycICoRbmREQSUCZ1hA/kdK2rSWWpTxnqjLrFOiIS6I1y/9TVLwCANBxzfkcuR2oix7LwgEiLclAThdOO1OkLByGRkkr7KiWqqRFz0SSuHpCA2vsbX4QFzs/UvHyQoMCJyAi4zLVAT5W4GJUlwqvo4zvTUZQiNVJdWNQtNuWwaFGu2zQenb6yHQCHTZTipNO61Pt6MftFBBdpvk9kZRiWoOpQBlJDVas8qxTBy3kSo8xw5USMRT2gbFV+WKvDwCaeQdaeB3YcHR4HGN5/9d11K4h/TrxuC/8T648EU/AivbXALttl2/TMVqVFUWtVlrRmkZUtElC3WD6wpsVaOWocHf78jfOzd7//52t//CCAo7XXEUUI+vD1uYMXevbIJpS9r5bWE2vCCWE00APCdFYOyoEZEV9zJenW5dUXBlq6S21hBcKGVzaqf/QZHf1qc+bi2g///mELTByAyPx1ADtLwP6dB0Ntr+A89FF4pldmea/MuHgyyijTWd42A+qZvtGi0ux/7/f+18Qri7pNA+KKFgWFsV5ePTp8UTugY29z8y7Y9YaQhSBb5ydefVefSp1E9Dv6Sl45KDMKcZuggd7rBVBGI+JLPkX8o6/is/jKwWoTgchTCKf3OcGx3L7hOwsjjR0YXsvgMws/AEAn45kFwMQ389W9aT6BoBymT4PYZk/vgNZVjWaf8yzPTE9cxKv9eOZl1Oekj1/UA92mnEQkW7F65cQrgTdYfNYdB4ry3ms4qKjSIyzADKeEPqfTN4sBjDSGgACheJHPo0MjM9ADHezPfPT/41IqsOiB0J/4OUbhZ61ojSglAWXCAuOX1/V/YXJZuj0OLdNs8OTAhI71l/f7gNPH8OlMQdp9J9RKJQctJUQ20gZ9KTFEf9vm/44JrgRvZJ89VfS/R8KKJUYsmYOtLu29pQc0IBGpG3ebP4tjNa1a00Isk2vmcLFCfio/CsC1f0vGMRRwkJsHQvhpBA+B6AICw6URiczAvBL+C/uHfTcvHwejkRoRL9PflaKdH1wETszOqxENKENEOPXvCTiL35LDEP5sjHgSqRs8EDGT3uN2WNOKuKPfhIj7HcXVHFkkninzKTc906aYnyqV+i9rPz2+1vui/7VQYx2t0NVWa3NFypjuEq76GzsZIS8aTmkXWgrU25p3/pEA3j05FQJ5bwhwUhceQiTCAnkqMeoTnzDq1/fZdc3LOSWfRMTPRWZUi2ouWpXxCx7+KztRW6JiFERSJ0ua14uDIZZvAaUo9pyVBydEsvZsXxinBhc5R17oL0ab8AEOJrGiJ9qtXf5zW8uZAaKs76P2zQB6Ohqh+VL3atT/4jHsAObiJRJLHTGa18u7R35Kh+RETuQbRuOhCZmsPT85eeeEA54iipMETThetO9ffXYe9mBIRV93jAEt1sLffH+WlfwcKnVrcWAsaHCbHV5NTowZ6h4AhfZOLHEJ0QYL4BwOBGKOY6798IJA7n74yf4L5pDqKJ4cYgVWWTpwqNRC6ndoqDEt1Lxdhg/8hTPZb9Wi+EZSPQg09cBe1lc5HxvrmTFLozpSNoLXymm8B1w6jUbJeeRyRNY/XcbhOBlyHeahWnlusMoJ9kzDmrbE3EuZpJ7+AYdlvIbavLc4eSDXZAFsMDRkV19jJQptXBce4N6LSA4ewfGPAPmHOP1oNpnc9/k8jqyq0nBtVDIJZ7DLBrnw2goR+rOK4wz+y4sBe70032KlV9Fi6Ml3HFmPxCRbaKONDwc7ku6499rUYBQB/PAbyaB8+r0nAADOHXhpGpyAieYTBynqy8MiJ1bnR4A9exBENxb3llHvSRdualZdpMFn2NcG5urB5+hg4T7e+KNvGoPHzgLN6RLqT7IAADbIqFe2qaMwzY4uXUJyedeSpuSUkbV+ClBeaohYVCzOnuEbQwG/jslV+mMSCe5U6kg+uz8m9GxBlJ/eU3Kund0CALI4bcNOI1Lvzsb188Clg5aWlJt3YwJ1UkxyCgJhJloJBgLw3M+m8sjWAMTooLOyYRA68i7/GPaX5r1HyscDAK78s2HaMhZsy5XV+WwPpD2/C+vjulAdXjJ8NTJSOSSEWGWb0uUPj8urYg3kYgZAYdHdEBGePT4+4A0azvWNQdJmADAbPdu400Vt1Fjs7cHMHR6SG+gTPoYlNZ3nYfm94BU5DChjsHTUL45XVvm6/vAbIqq5r4SM7tKuJZvIxzqAP/697HEJIq/4Rrlk3SX8zj/3+rJ+RadqpDPJLQbFpSM/fq8yrWvNmltevhYc6mb6x4LBBYdV099oSNY9edrCs8n8rc3kYx3A790filqJPSoL5xUld2FHgAAMtt7UXd1F7itX4g+0Cgepx6VhmXFE4FKmf/HcV+RKWkk6J++mqKeLu5Lb1ob9lA1MIHkA0PEiICejMJLS6Nq4PX94+bWbIgbuXZQheN6b6zq+0Z4Mh10Wqb7QPtO/PjyAQEWteTcmOjj4bAJlNP6mMGg9C8beLt9Px5KN8o/V9oYaEGohwkmnZ4N/On3lkx02LN2GTW0EJCC39GFqg0/AdBGRSGSLiAno5a+YYn9Dcaprkd/pwf0hMNlrPLw7QRn32YBsBHD2G/NGAyIXTGBO7hU2OPWrJaP5/q/YxBYxny6iMxGRuTrTAyIikzXtCU86h0bA8pHqKImcmeD4yKTlL4r6NfFLb41467vJW5t3wQ+ngbVhdPraXvl4d2BUY8+hcaHcR4PehewiAbjQHlzqIJPfbX4tL3hVNVIgQ525iNNV45rV7UMVVXQ66+Tlyv1cLHkAwF3pAN47Pj+5p17dAYSlr7E/n5FrFhFZCRd3b9wra75PQOLG3v3UcEia8ceJScqH83mjIx/VS/ANcd1Uzp7MEr9vb5Wi+ej0tVEMyIDGBvGblz5PZGR6ByLuE5cU93yfcDo/dmgPnFYUlwI1QCx7lE5gCBXRjg+HOHD6+cvRhfXRsRUAeO94AqIJjnTVwdfV6JP9rLQ+5ns8hXjCd8f2T2lL+YacmJHeKnmyq8Gc0kL4hlPq8eogC1/rfPgsjj7AIZHHAcBHp3wjGxGa02gM0aHlhZap5KFA4QqXIHw/WdHig/IOv3XHg4lKikCx5NEklAHL8OETBxw8n+bdarLYGhoOnUdlRpuWvz7YqggLiIzxJpKhCm5wqz9QYxlIZIY8cuNDlTR/XU5kU8/6H60DFVxFUvLXeHWxq5DmW6U9wWLFPZRcqp7666cgKlMLdKjvs0KoYSp0AmB3MhSSRGWAiiKGoCBuJUJ3UTtAC6MHNOejGHJk+JnuLJ+qgZq2RvNXkUx3Lakf92fv5PHyp4fqsy85bHfT9g2/hiHLaOVbNRE5iihXcCeeqaignDA4ijfgPifDOdeqrtJSUYwIYZNAdUoRdMosabxveUXzvno/kUweDyB/bPIHF/XdFLu6cwULvoEKSn6/iHFF69AhYpNs70TNT1INq9GlWNebQL/IdFOIMeEojuI9039d6gzmPpHD1QuvnPnWFgEcGJiMfuOjTwJ9nHq7YLZkH8KfWcXj7nabAAAIyElEQVQpOZQLvfOu3qoEw+1xriFkV6NQ5NgrFLGa6S5mxVjxzJXxoeZ8cb7MkmSqtPC9P7qHgDwWQHoIiI7v+/Syc+kZLz8+gv4uD9A07+it3p6RGsTYXcmhf1X6VHIzjiNIVjx1whLvhO6I4clesDN3tujuxwX4syf/Ef5gq10wMQJueqWXT3w+fxY7l+Udt2falWgXnY1LQrNYscwEtt0KY/TWCEeeL0fVE7tvaysaRJYhOEYkkKmdNPV96bw8gm/hjPbvtgZg+pDp0Ygy6NMHm58tXy/f6P+xCLKhwJI9iJZXNLe3xukBHFaHetA4lsW2y4HpwIOoFWrhse5lJOX8B/Cf2fH737nnAXiCBSajXh5MPVM7nrY/W210VmDo0ELNzWbIUGtmevt0VY0Mc8/EkPgzRp3xi2JNBWRR79ae6p1b/Ssv4CZG3j+x/8yWAdCy6hNf2KAcIKWl44TNJXOs0bFr9yr5ItSQuhPqlKaJszSMMjANJUdQVWHoOLJDXsDfGs6O5B9gvDL5HfzR739niwDUUksT7IBn9ngi29SmwwMB8yO/HSsxYg4DCiqKrn9cmBJ2ybI4yhBqUJbBaCOf5kNFvn6Lc+ztXsf891//k/n7xGMjgHc27ivtnRJcWM8Gkcr0wARsmVFqirf1qJo9RYlUKbHGRSzFsivUwomVK+NSfu+Fu0nKsVL1CkZeuPUtnMGmAPyNe+cUCGseETbwDc90jBR+2U9BbQr2/gqjL04LnoQTT/Nrs0ptzSuyC4ZxrtqlfJ0vO4vfqFvoP7nRBbEBwDuGv8EGTIXm9hgSKSK+EdFAZCiCCTLfL/zqf6u/Wx3MuAON0f6mL3LINenZpyPL9lj+vt38Hxx+EWdw5szmAN78U/3NBy2QcQM9P/BMt8h9qIIh9m5NtRNttVmSQi2kTLPGwtWpu7KzmNYypDdarRsbsu9/c/zMtzaKx8YucDZu3DJEPZ/KWCLhC36frTAiOCJ8+KGoorqU0Q4NVXd0bs0CvZga6ehwsvpRbsORkv+CM2f8P/ie9NubAXhrIzjaUq2ap7GKZWY8kemRpi44ao+oz/3PsifVJlzqaUzzqE+r3VZFjINM+5o3PJzkr89Pzu7c2KTQf+OBKvKARTZYYNUzxN6kqzFJ9LW4w9wq9QnDofiiVnwtJ/YKpFBy1Wa5ZKEi7G+h1imUefdT6CP7XtwQ/TyqkMe8u/ZcGBczfkQTeoZaWGlprNgSz8qx5/1SJ7N5q9gs27K9/wanIgbZuVAutztLzo7OsMQ/bD5pC4s87mUaFF0jlEIa0k7mCy5lkuh1l7aoafoMNJRC1ZVtOUHFuDbl8yFJ2XGjOothZUC6IV+FZD4UBz8FAB5KsMt+0b3PDmt3xVrk/QoYbRbahZZYE4p7Z++o3j6+IMVXp5rDnZtJQ/gDoQ9snzwNAFx8IZHtgqu6BsvssDbT0tBc+fs6J1MH4MptuU1CEupucXhe2RXPtZT9rFBY8BqAFiKgrHL04+0CuHIk6GtpLa0tsuKqW2S0JWxB3WLnb0u/9v36h3sT9M7VuTrXl2c+n91xwznRIS2nESeym50vYdQztm+B8OLLCEki27Itu3BVprpGCFd1lcVqPUD76iGLJOIEhR7AI8tjN25jJEc/JGL+SxDqAXzuPU5/PAHAlWdeCoqu2DXXQi0ptAvtsp3d3cKPPg3BB3ziFt1iROyypQekceiWX/x8qRcFiCyUNp54koE8/nXhZ7vCqjhd5GuJ3EZbtnt3efLmaodXqwHPOBOP2iQgHGz675aXhxK4IhN3YOfP/7ynas8fSSVHVFKlcjrho1nkWki4Zj0TzfEJM7Ey1kRoLzgD6N7UzRg6tKa+Qq3CfczUO/IDa/0WAcwQR5eEE/lk1m6Ee6oJhM+FCA9MgpAmDagNW+TMNKCILMb0AXd+qun73Vhv3jf+3vzuo+XjsQCOjp8alUwRb4hdWqd5/axyiED0eaDfGQ7Jci3TPuNN3Jp7Mx6dmoDpnLuq5k9Udct/beWeB2xypBSPAXB45z8Z5QDTGU1p0MHg4OTswt8NTEH0eWB+gr01i1hE7JgHNBi5wiefFyESK31tt79LjTqT0cDqr8896TAB2fTNqVN7CffMVLfLYq/UNi2tMWaO/T0dBivb6lm12SgdXMr4okAPip/gGyUGz0ypV97NU8JNi7b7c+q214Lj3ywxkgrZ4qaM+Bor2Fx98a/4bmaV/+bw8e/XmwNCOhgJBi6Tfw6mi/1VVhZ7hIz4lMkWhqrPfL4tAAe+WvLMTLLYJaWOwUko2QiQf/6nk4Eu+av1WFvxSW+fSrXr/xpr9SnLp9Q2RYTcIhbNP5vtQT81AGPCF/vg2R5xABEPhJILFwGD2TQClVwUW+EqAsGPEfgTAq/YXxX105D4NBRnKmjA8g9wx1sFkGhif1DEf9kpARrSJlzdAtd1TwF2n9NClEZu95hCsYtGRM31+pon6sOmXEm3BcDioeRKriT2h8UzjNo8gIUAbmMYvFE4fq2s9N9eYwq5duOURUU9VxL1W7DQ5gHLTr1iWwDScycb1UAJNY8yrVFoy03dpjYNwBNUl9SIyPtjI0K2R6DEMLxro41qq5jFyPRufcHp0aX2tgBcmtph1okni79u80XdFdrzCFAu7WlkekOJEEs84+k6wdiPvqrXSTOrz7GouyxAwDngtua2BQBXj5iHAl3MdTYN9CXBDpNYoY2fHcnxzkaeUHCmZv6DyoyrZ2tDVt/N+ETfsa9udyI6d/iCoRUtLAl2mAhWnMMmTd0JzfxdljC7CAhIojWWu322bpH76nM3Fz7pRA/Z/NV5zFTdiqsIP48Qo2vn2ueAwyQN+q1RX87OlROOBPkoj2b5Jzg8eGdoxRD1fSlGgCaefK6RPO7lRXGgEHI5EHOvw3uHYMTUurO2BGSRVluPxP86WH81QwuRqL+iOpudHHoKAMgwPKLMPWX9nwPAL7yQX7yILwE8vhD8kgv5EgD+f++C/wt8pQ7kjxrjvgAAAABJRU5ErkJggg==`,mt=`data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAACACAMAAAD04JH5AAAACXBIWXMAAAAAAAAAAQCEeRdzAAABA2lDQ1BpY2MAAHiclZCxTsJQFIa/iySCwTjIwMDQgYFFgg7GgQmGhs0USShObSldoG1ua3wB2RhY2YiLbyCv4IaJiYOTj0BIdDbXasrCwJm+/OfPOf85IF4AsnUY+7E09KbWM/va4ScCoTpgOVHI7hLw/Z54387Yv/IDN3KANVCRPbMPoggUvYSriu2EG4rv4zAGca1Y3hgtEAOg6m2xvcVOKJV/CjTGozu16y83BdfvdoAcUCbCQKep7k8swSNcfcHBLNXsOSwnUPpItcoCTh7geZVq6U9CS1q/UhbIDIeweYJjE05f4ej2/xE7sql5ZXQCAjxGuGi08XGooXFBnXMufwCm1j8/xbSZMAAAAwBQTFRFAAAAAAAAAQEBAkVIBAICBE9QBmRaCHpnCQgGERQSEZJ1FlhVGR4dGaaBHBAPHjM3ICgqIUJIJiEhKXBnMLSMMywqNol2OV5WOkA4OxkaQ8WZRpyHSDhCTzMoVExVVR0jVWtfWayTXic1XzowYFZlYUo+ZlxvZzE9aCgda1RIbWh5bhkrcTAfcjs6dWFSdiYpdniPecOve0ZBfTkkfYedfpe7fzAqgQ8qg3dnhrTaiCQniEIoik9FjsDikA0skLnTkYdvkllRkzgnlEorlJuemGtjms7pnA8soEYmoJWLoVQyo7eypEQwpdLmpmhBqBEuqU8rq3lvq9DFrJRssS83sVlRsVsyst7xtHZZtqehuIuCuVYjuhAsumlJvXQ2wUpPwWQpxHFOxLeuxN/jx2Iox6lzyBcryVxUyYVeyZ2TyujzzMe/zoBw0XMy1IM91XxK2B0u2JeT2dnR2ebr2qyh3Gxn3X873opF3r6232824KFm4O/x5JZb5ZJc5beG5is355xX6I5A6+XZ7KBP7fbz79KX8M/G8ZdB87Bj9DU59J+c9LSu9Yp29fPm9qyE97BT98do9+HO+OSu+Pfp+k1N+tV5/PTX/P3x/P35/cKS/eaL/fS8/fzu/vvr//zd//zd//zd//zd//zd//zd//zd//zd//zd//zd//zd//zd//zd//zd//zd//zd//zd//zd//zd//zd//zd//zd//zd//zd//zd//zd//zd//zd//zd//zd//zd//zd//zd//zd//zd//zd//zd//zd//zd//zd//zd//zd//zd//zd//zd//zd//zd//zd//zd//zd//zd//zd//zd//zd//zd//zd//zd//zd//zd//zd//zd//zd//zd//zd//zd//zd//zd//zd//zd//zd//zd//zd//zd//zd//zd//zd//zd//zd//zd//zd//zd//zd//zd//zd//zd//zd//zd//zd//zd//zd//zd//zd//zd//zd//zd//zd//zdAP8AI+zyKgAAAQB0Uk5T////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////AFP3ByUAABAASURBVHic7Xt5cBzXmd9vZvruHsw9wBAYAMRNEOAB3hBJiZREUjItamVpS7a37GxZKceude0fu1VJJfkzUVW2NlWbkivebLRJtLEtu9bWWrYleyWatERKvEmQIAgSNzgABscc3TPT5+uZTvWAtEgRJCFZFVUlfq/eTE/3w/t+3+997+vvHfA4+HwT9TnLxx8AUH/oAvzBCD/nRP2/CeArwNDlzxrAK99Zbc2vck0W1v0Fczl/6jME8Ar/vW+totq+UB2/NxMFMh2ZIyNf+eFnB+A7L//bVdR6+o+8NBDNRJ2Iikw4/GdDoTc+IwBYlfwnWIJMNBNVxUw0l0zB6Z4/nLr8f88Ig2ImQiIkSgQSzfAZGMjSpP6BJkR9GjlPxBBdwNzJex7wmWgq6TKQiaZ4nc8jizx8D2yLus/9v/zr+zzYxNqaU+lr71nc/tzSiY89TId0PhPNwM06P+fK1yG5T77H34cC6j5y7iN/XaI/mf1pe+ytvr1xHCweeOfux29v6conzmwAPxfKm3PQeY31WnkAL8cL4spWTOGTpLYD3TQq2rVDX3v7p8/QmeihL4+eX1eDOHTZHHQreCptRXE804mx6FAXQGyxop5zLfh7odLKVkytRu5t7Fu/wU6Gh96pMV/ft+PMsYPRTHSb59vfIOJ0kELu20Zp+oxZLvopfqE8K2TjhM/Apy/Q1T/91u9lhMHlr8ae2R/5Hj+qswgePfev/+ns9ijER90HHQDCQGr7c/FpGpyhjxsZLlNjwBSQTz24bWo1AL69XDVy8iSsyT9+1QKk3cwLr218hz1QHfW3Rn4SB3PnJtiSr6wlvXJc5giboW/LL/4+AJZTsnkEVnl01PGbMt/3JpiX+adBoohWi4gooUn44Nh4axhXtY7evF4kWUd7mB+jsNq05Tu/Kvrhg+HJWDD+fi5QYeo2uB6P0Kp4u6hi8CCQ2Tt2rgdFZEHYhzVLrVr+l0VYctA0rB24ZGGGpoDZs9tJlNAQf1eWeYhm2mZTSX+OM2jtkwJ45T7GumG3pG4YL5isD88IS2Q+7sDCnvPBjmW/f0959Nh4JWKA4LNioG2jiu6Oxe+i/7qgcpSQR8gsp5Nn66OOsOz77yyUgG2vxVWuAOsTAng5sTIF+59TBXjUmMfTVvOuvzn4Q3gJ0ygdfuPklrts4HbJRpmEKKYZ0J8QQMjgV/KYW76OwNzPtRrt2VIc89hT7Lanshub1ngOvRqKUoRRBRLQKRLQaUogtMuJw/ZeMxjr4X1A3f3zW68OfPfeSuu+4aXmfuJjLzmd+qiA2hlNbK88tn7s3Sb+qXc3sjRo0PZysTXRHQuqmOnwnmJhfVIGoK8gv+1AWKbfL/yb0Rvliy256Zq5At87u3ljSVt3dleH89oOJQCx2lQNMsE4Eao5QlqHsoDnkwL4zgp1NnQDuFL+9yijQPViIK0mOLvdLiemudmOhqYL21VkRRvAGHJCR4cqqoLmliMfXMMdyw//RfiXqwCwQtr/LCUzzob3QopkcLq3ONzX9j+jlqIEFB31JLj7N+pOZKLFUa5JnAksDDSJJKC7NiFg64ylftSO+BI+FYAtzzOaoFEbrmY9MuL9s+c6dha3n20ZjmUw/RwjyOK+1wJtlKzVKWQmhLbR85tERVTdIng3vyt81NCK8vFQAL1f96tBjfF42ySFk55xzgoHibi/kF43yJUSnUQOylLvpJYAEEjDi5vN2tGnq/qTgM53eP/5Ye1TD3m+YYOkCjKDkctPwJONmSPKN3Wa3Ng2MLHL8F/KxSk5oDx6aTABJaAEFPczMTDRQumUJuiUIjTt3nDl9wPQtkcTHVDW2UfgQwIXh7+aCYKXpSOvXO33rTn7OCUoDLrPpasIUM2bUko/rQd0iqF1auvY78fAnj/SxLHLeszskVBxLOXi07UgtL5bs/ccn0rU5o499nrBbn3i+R9+LXYFVQ40AQ3vt/kpRdCgCZpn38fjxk8EYMvzDH128mn+ytX1qMCTP7p1HVyvo4E0bBpgg+Hp1xx2air/L/b86Ju13rSgaMKGMQEtFzesCWoBPaALaqhjz4lPDWDdNyQsjvT6S2ZsspXXg0eTB0FAaDf79iwM7IhlA4fxcnD4nSfH3jyiWnpAX0PXeNKccPwwQ7k2YAtaL/NABNSDAPRxNkVpzXY5JBehM0c9j7m+nYaLgCMv/t1EWdf/xpQUruDZ89uju5qBNerpXtFIID/Qb/MeRuM9IOsXHmSI1APkP7dfkClRSAcUzNfp4aP6N72EdhFodJEDrb/wvyKgiwEZnk4Se+o1dud0bTlNlOluZHadPrFXETShWvYvfToG9j9LaUFZTA5z/qLSGJjKHBaq/F+dzWmEFvht4r7ja29SqiMkWgRZ6l06HR0BomltWEcdM3ejUw3oriUwOLz/2KcAsOUAowXkgI68NCZu6Jw6t75Ro0Ff+q3Q0uaHPmO9kdi1aaDvFMzYi4IsaHuPTQiCJmQEQdOEcYFOWb1KQBaUgEJ5n7y/GVD3e9B7qNn1gLZx8zHoEArnkgc1mnhPXN24idWi0z1tc9HMj3ckhg/p2VhMC8oMvfs1TRPcDPczhsv1ISXgsfWghtDOLRc+KYANrao4KzKLH27Veam8OFL/mEYT4XXl2aTJs7NvfC0YJx9gLMBc6o4svXNQFhfzocc+6OoYWcagAULlRmtMESxBDihUoutOQ/xv7/x0RQCvOh+9L/d/1aP9KFSS5FahpIMfNV4AiHq68AXOy4NOixxl01uFwXQiPdkUuT7W9iaH9DP97/d33cy4/geCprXIJw4FlKBWzVvuNMRvfnNlBl565XeXe15QhH/s3onx87YGaX4h88cA6Jmruxu8gM+AKYIsxdfJSiWRkmpiY5fbNmPq5O7wP3ytUaG1hVrv5ovzqD0zzwhyQHaLuO8+hkitGI1s+LJkneN2lxcT9fMeqVQa3FOvG6Cna8MmD5/BwZ1viKrYX5hYl5xp5AratvJiPHru0Fs/PrwTqUoTpvtmipPNkzNPaAqjMQqj1u5YGQG10s11h/0arUdsIiqBGRSps4+s15EffGJhg8jrvMEZAROgiZNKBqmbX/3BQhIdNhH14MDBp/7+vf5SuDIoI7UbNUHxfw83wQooghaYbVZWHArUSgD6mmDRvKrCUFMMyuc3Pqo7ntCRSxwbBw+6zCmA6xMFp2fQzB/8eQGGilIlKyC01jgWm6zORE/Q6ysXxSm9TwGjQfFmuudXGgrUCvIPHBJkQd3+9pm1GCnU4FKwXzc4g4NmhHX4aMOto3rhIM+J0XS+Yf+byXE2gZHCFijPHJuNoegv+otFI2dwIKfqoauh+bocb+1facWOuvfWlq8zclBjIF1JGVzAP83uZB3O4BzInO/YXHXFB/FfVr+M1mg607qmIxW9MWGQp5vUANn9ahEuAoCDi5q71BHW53mF16Gv5I+oe+UfYDQ3Bjo7vzPD0Px1+dlknqsyAKPcU4OgLLC5G+vL8FIFMXJZN8E+dXQiypB4syooQXvvebbLnHdrV/+Ksn7zgs5XvDqv8+zGezuB+viN3iebaSyJtOdylx4kRM30RfMwYLAGDxQ2xn3uVONcuZclDkp+31s8i3lsT8nNWCz6VUHL9zBvdPd/OBkCZyDP53mjMrl+BnAZ0BM77kFAfRxAe4828gaodicJyOLSUseji5IJcAaLNSMZHZY72QqjEICBpbBi+6KmPt/3yMlFxvfe9vjYBY+T6DjV0h+8Dp0vPoIP5CCVGv/ScCjvZnQpbWMPBrD/MCZ/1Tc5+5veWhEMWYr1L9Km29swhXBNqhgvOR4HesADA5bEpKyGIFmzxgj3naXrc5c6Tx/xzJx95MIPdm1uGmRqEiISH6bYfOl6e4rTOZ0ziomWBzOw4SWbfBjoC80GFwkjlhbYL6pSiSYu7Ww+7pfPHGKKRAIM20A+FMJJXyRsEpMtt09kctKCEvOX8rHJjW9f0pM7kan8Ao8+OZ3a6D2q944ucxD6uEek7vrV9oIkUxPlvzEtp5aI6rz1vEqby/Jhwmk/mR3tlSnDdriCkPdUxP9e8fepKFPloLXvWEmPGXvc6GlxT4t6fX6QJnmYR9f0Nqlp+Vo9l1/Oa9bebQbUnT/WPdPkqGLjsA0H3ohia30+2uCWY0AXRbxl5Fxpl16sAIKVkHy/kNHhQ9lXcSzH2v0zpoS0AswHlWfeSumYZ80g9LPjQFbKTUvVMWFw11qMuwYjdReABloPkb2LWViVqCRntjeA+G5JpwFT6M9lLrIb48aMEgti/vg4etah7CvDQ2gBmwdgTSNWnG+N2f2vQ2fByixcC5bADXv3I+96cXZuh34/Bg7scb22UN85DF9NgJtKtsNky79jgNBE2jswfeLS5nAA5WvjEzaT3ObK91UcAiI0aZdr5jET6t6rBrDtQlKDIRqAr8yagGnkvSGDy4f00M2WO82A+uhyy/MhPaAznsn0Jo1B6Xr9Dgrlso9U5mJVDjLpvlLN3jOj6Zkg6/u+XfKJj8dQRjmvNNDVGGRdLlNjeo/41aDMbM+P7YUOPahAhzQT1XG5OaTrvMEbemjLHWZAfQRgR5jgWrt99mqzxlhMht5KyZLNVtjZYpgjtMGJfS6OHX3ninMGoZmWZAPv9r/XqXFj1SzviO1OWiTvbY/Jgq1ukz/4V1dC+TUe1/b75EaDVTi5Lh+aDwLJmpUY6DjgnLqJS10DQQ2WVaIeDVp0hSrDqAcxfMRHauDGxMA+09BpsKBJGb4ySjE6TwSN1z2LNa0ZKzBJ7xdGP5yvIZXL4Xl2DvNsHjqrw2DzbB55VkceLR9RQN2++I8OfyX9gm/sVFAJgFnybg3KPGFdDU1v2Qfa4AxfmSNSiVY4X4jQhs/gyr4KdL5EC042kuXTQGsqrVLDrU1HfY+/Xq4/ubdunjVXyPOJyXsZ+Hd/e13bIspassgpAauQbNYFjR5H0mdSZR9Gva3EBx/B5Uq7z6hm6NfW8jZN67SykIhkeb1Rmj3VbKXhv3i+8JIeyljW8RdZ3Mqu3NvXYPOJFbqAzXGiUUxMg3ClQgemkmro1Brqwg624jVHCH/qCRVl7v2WzKntnOkz2XLu4s7BxjqHSBNq/UCyscBb18d2XutI07Yxwf0ntgizdTHtwbLOqMvX5W9fh/Kh0RUAODAUBZpulsv5psNnUlzAsj0946c66+TBlh5cfWsvUxpwevDm6c4o2PI160A8/LZRK4xPPxn2TIw0awvWgfgYWlO2QlUsSzIQyl9f5+qOEsudicvFZJUFE1dik/oKAGiVHeaArGg5wU1D0nxMEdqnzSNjl8f5QM8gep1LzNKWtsHckakLYlCG/KL6Xv+fvjtorjssvPlM02+v8Utfsn4qxuy0BoauMDK2hwwlG3FzwTufSweMTo3NRkzM+udwYgUAJGDO2zYlwsKX0lrr+FIgG2EvBDrbVBHvFZHb26uKuHEdV9c358bqW8SNvvIpAAANaklEQVTB6dT8k48RymO+Uf6w/SCl0yMzdJM+lMhmg3YLsWrWn/URZCOIpLYNZKLUZPh0qAPZhsv6r1b2hJbJmqLJmhWqVhFKrAEnko1smR3Y5FPTWB88cZxaM7ck7vKkfrDNs55Kn+aSPcpxqVWddxpii++tK4szcqRnaaHypanvF2kqQIWPU2VaS6YQk2pr8Tiu/1ds6USbuXj3Rir1u6tUV9FvsqZB+oWZnV2jHKB6clxHdBF0Y4RY23NamumOVtCc/AApG531NNA9q/iWojGjZsuijGA7clAeR3PvNUCFYus80h2NQ48LWN99Ia4AF7Y0XZM/tpFLfXR5valIF0VCC2az5O666sJ0UofTrvM6CpFcOOKtOCWa8BeaQu02DXWyabq7GVg/9GFXRKsNsDp0XuYcFOIqZkBROiL7f+LJ1KYToFPNMXfJ8iFh+XT1s9neBSea4+Bxur0Fnct6dF7jNX7ZcAlz2tMjeIpXic7dNCY8rV3occbNhAbdjfuI0XSZZdfGZwhlQzzgbL3pieTGtirXHqen7hX+cQDLaeobIPlxOGwFRd4RtIVaQed119NEsrwT+uX2TphnLLFdSGsQMoUfPOnvrX/bF8/ZJKr4TS5Xzuw0J0CXfF2b4EnMXtq4GDuF2TPuevPqAAAwrjRonkKN7oXgCH1GjkdE43U+6+iBq/EWZ2l8/jkVOM9j6iVNu8Y8Eto47pHgzTNFykmjkovnmlBoX09Zmqe+OLjkVMzIsR2rBxAuzjbMbB9iK/ySo7HmnMm6Hj0YzXFTa2fIbjp3fOO2X+MmxoPMXDogCMe7+F7PRLmxAPgXPEwTRyG8uItIJV4XjPKiovktluReX7tqAOJlIRE2ODm2eKoaDS5/CD1xT1/p5mbRmRbbVBWZIiGEeovvWOi9Em9vH1gzb3uhs0bA79hGniUoCVCO5umxqN+CaVJT86sGkI5Or2dHDb406v1zD68X//ZPaomDn4zGdc27lCCXrEMqGvEhU9dyIppX19ICBtfbyZlOxV+kTE5H/pwoaYwpquIH9GMTY4LJWKwp5JxVAyi194IEOJtSugVAchiLBnGSVz3gZusFLdWvQkPZlp4yZvkxDcUGTcn5E/kMrVM2awQXy7GczyqwqkfVdmx7iw0uwH0LBdVVA+D8sjBCDMpm4Sv7VMXdeXNAu29FJDymLkATTrY8m60b3zRbDuTjmmB6SP11xrHKfI4TBlkhjDGzwms8veavMrULFuO+gUpSOLdKAAD1Tgx+UKYb8Ylu7EAAYnorXrUWNOP2ksqErw3QN3F4dmbhKU0c3QSKDUwKdqA0w+ba/b/ws0JJKpHx2ToHjAV3blXyUPYqAZBcTNs5FIPLAMrN7pvSgoZCTaHKBZDOkUtDej8Ifk0EThPKsOnAzVCNTpvMTGQPm6mdwlK4xJvnPI7FWEzRjYtBVjxMQt17q/s8K9SUDUKbKDvwFBmGECAAqSKll08S5Iq6vimsKX4Y0bVTyPgMyqHA2zQxit0dDhUdYgqSjlzDlxcHBhhUGZDoHev+4j+vCsAIm2vjr9f33qi9NOLid34Mxt0JLPpLnByvVuFePpHm0ljiwmsPvL7gL3M2bbu+mHZJ1pZy/kW4bxCOrfvifmYA+VB+HRsn9OLDGHi1uq9kco28gH3MI//Q1LmEcG4ouU4GJmRP0WPcdpUvI1TcpelyTp6CH1UGKlEoRFoIwhmuBW37dCB1mUc7trqbhw7UieB/eGgXvOIu1Pk2p6hZvNc4lt3uzgTI0La4Y3CG7viL3K16/nzNIruAaR8HQ4JQZcCbT0yLJY6/Sq3VW4eCFV5n6LEPxUoSa4FJyAvmQwG8SqgqByR8riy/G6IV5DiCIpWLGTAc02Ug6K4UaGHUtbb/4n2g8hW8w0GDy4DpnREhKSUZO6mzLO3TeVu7ztGFMdwAICkIujb8QAAvvQL3wNwCbRZGfUGHeGW2KAG2uxYBVVBFx7UBLh0QAgHP20V/17DxLpp41zZs2mYJLTMWOx41HQKlntA6b0G3UJ29SiUEyp6g/LAu+I770fF+vOHNR+Yt6KO13SWJWq4i3hQcyrUBw90d61/QGCdslyJoLGJJqjIAIqJk1oVDmgiYNCFq1sO60ssAylAkaFVPcPcWLnWPfDhSRvAqFkzh5rtObBx2zobOZ2vmGzLuY04JpAW3Xy8M1TU0+5c4g6syQAOqCFTCqjpfvV6yGLHkq0oPuCubRX/B6zbw5w9goJo0ZBf8CzCh8XOazGOf64nQCd9wY961AXdvDlqt9rQGFIvuqgNylEMREEaFoWTYs2s0rhRCdlF0NZdK6Aw/f+WnRX+Rse51x9THbwAT+6X2xvwk5GB/j6vX7URu1KiuDbjauHsCC/6i3+DGIjKLsGsDqqgGc8HWWbptZu1wIMtN27av7CuXyoHGdWqiEM77DaaCVQBgVf48t+8LDtFmf85VnehykirpQhAoudfurqS/iCLyXX1jp3wGD8oMqUD9lfxCOOHNokKK28YLslcqlQMKNymkmZIjI7h527mHAzD5M2eLgsmaZdvZU7O8suPmYlKD6wmX90Rc/YuQg3sEPTKj6bQNlSnIGVZpmG2mb/i4mQ17sTh13CpBwW9wjiOe0LbmHs89UQF1L4BNpcts2Sxr7thVpAjcdWO3CKR6qsx0tb+lv8HKFxMTRALlUEbE4lAxPXSHysONEgZb4vHtZF6fwiTW4gt8gwcEf7YKAEtqVtR8Uqlclkqz2UcgM5Yoi2pQFi2XAdbdD3L1d+1fD14QValqA5wlZjkTdmAuVKqZ9lv4NVPY0dxeR6+ll8O6lH7j3MJqbGBUsRVfWRD+8vSvqCWoEAnjZq0GTNFlwLVBV3/OcGcvEVOCOwoI2zPjrlAvsp1nJL/gwLop6L/0l6JMt7u9Yl5Ty4UK7nVF1L0A5EPNQ2ks4XuUwe1qWrIZweVAZdA0SLsMVFfjq/rnebNqpCXYNG1Om7fW1L1aFB4ZFZ0mxZghLxKHsRjDW+EMb0kqPRRAsq6j/rA9OQWEvibY171GpcBZDGEsDMKqMnCH/rcHiWsDS4Dh0fecY6KLZgFLOgfQf8Wo/2McDBh44TVQgfFxT0B9THxnzZEP/jot0jsS3GT+u2o2+qf2OFtCgbFqCjUWs2wDd+jPZqWS+75wIwGu6LeYufrJPeLJRNffecEYFKzipmFXf67irXiFkuR1I7T7A2iXDndg6iSU7l86jOV6DeP8862MPMsovgU7szwKXK/6O/1NqeR6Bh4EnOE3PEUNdlqn5V9JJa/FIcOMjjMWLK/hraBSgrcC4W4OqLvkNz8WzUz8mjMaXzrzurtH4K2UTuNFwnRQNlm/hMLlqg0Iy/ovY1nuU52mjQIKnIkbbdKMRNp3/IySYXi/Fx+OVPvfW4FU8juEZra6QeZ9AASfz2SwEFFx87v5iuHGGu7Oz5gdFmnKQdyJj8u4qRZd+cat2fItm+JB+EAdxOTl0+tZeJZe9PSq16aveLJLWIKBW4d52ER9Vxtt3xUaUncS0Amdr3zxUP6MeaUcRYnzt7Fda4Lfn6iNV2rNxmILs3nwg5k1ExZBWUK1712rdr8VIfu0v1iDwa70bxmqSN7YIsQ2bTsiDJlTpoybjTYVrEkE62hCaZj44H4MjD7pnodO8d7D+JINi7EE2ibKUFG0r/FD/FBk2NnUi35oKhZyaTprL6HsIpCAjEBDNPMM1zLX2lWC79zIOLWlBWG0o/ej9mltUZFTuqHdtwumhlowWTcXGgzNB+WgXHetDry+vSU66sjID021Jhv0aCZqppXG2r02rWJCT3NDERWYew9Bq9Tknmb62Z8EoTLXOm9Wrgga6BDHwm0ruMBOIVuxKRv50fsCGG0aTSTzyCPvrivWoQ7QMcpl2twzcbtn19LVU3IhO3NMEtTakFjPbsfuWe/4UnHYDP/TERXQ0p2WQxzUGNU3hmkuwXvnqUrKJvLoA4bhNDrTCSGSjYxF5t1Vgbo8EAqLhFcCirCWUpfPBsT3WhRU5HAVvqyBLGwqy7FUOgCktYJPg+EUQnnWZGVe53VW9+t8kbLdjKJljT7YEd1AZ02WRyQLd3yPAZGxCEIGl+PBLJ8E0BiVCRA7hDDaKHVk5KYuCcFaNpnSMlFNWyJ5Qc3pZgoyL7sbBjC97nvTdmNbolUj5AcCAG6giZFogQ0hkhI0IVXN1ZMZkWzErJuvM0Jz7h4AZ4TyHHqDjYuCGyOMhcRTLf7RoPd0k/fiI66PMLGsNShXumOvIB0rT07d1bImbkaYEOTg8nkMN+dZtywixUIYEWYkuOtyyCPIjkHnTcxpYW1YMNjKpB24eusktysZtk0s27i1BrcqAG5yq7fnmawAGhSCt1f63V6Vq3nO7d+gHDRDGluAWbGpDGU065XbvQ1XfxBolOVdSfPVHGQarX62e0EVKXd+R6FImdV+vZ1luP1clVXl2dXbgCsXNiwblVttfEoAy+l2E+3wVhhbsBhQNgWPU83AciEenbIpd6/JnXxUvMZ9CP99DrePfvxG8o7rh/wTwWcC4J706YX+f/Dfdp8gUficE/UHAPhDF3zO6XPvgv8DHmUrk5G2Ea0AAAAASUVORK5CYII=`,ht=`data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAACACAMAAAD04JH5AAAACXBIWXMAAAAAAAAAAQCEeRdzAAABA2lDQ1BpY2MAAHiclZCxTsJQFIa/iySCwTjIwMDQgYFFgg7GgQmGhs0USShObSldoG1ua3wB2RhY2YiLbyCv4IaJiYOTj0BIdDbXasrCwJm+/OfPOf85IF4AsnUY+7E09KbWM/va4ScCoTpgOVHI7hLw/Z54387Yv/IDN3KANVCRPbMPoggUvYSriu2EG4rv4zAGca1Y3hgtEAOg6m2xvcVOKJV/CjTGozu16y83BdfvdoAcUCbCQKep7k8swSNcfcHBLNXsOSwnUPpItcoCTh7geZVq6U9CS1q/UhbIDIeweYJjE05f4ej2/xE7sql5ZXQCAjxGuGi08XGooXFBnXMufwCm1j8/xbSZMAAAAwBQTFRFAAAAAQEBAQIBAQYFBAECBXViBgsMCQMEC2JYEQgIEkZDElFREoFrExIQFY5zGB4dIp99JhofJykpKDY3K1taLrGMMDw9MiYuOjAzPEZDP3JoQBwpQL+UQV1IQYpzQis5RDtBRSoqRz09SK2TTzE/T5V8UDsYUtKjVDlEVR8zVTAyWyg9W0tKW3BJXTw8Yy5BYzUWZSopZyw7aLF8aVdTbhk1b0kvcDMtdDg/eWVaeiE5fQ4kfUFGflQygUEnhxInh3tuiFtTiSodj2A4kRQykUpBlDgjlw8nmXdEmop5m25inVRHn0gdn6ltoB00pB0fpG5JqM6MqgstqolRq1Miq5+OrGA/rm0nsSIrtH9duQ0uuZptulsZvDYzvFQ9wZVLwcOlw3svxR0sxWM+xWcbxotdxsGvyxQty3Moy3dMzaFRzrh5zzg40Zh00rSM03gd1Ior1MN52GlA2hkt2kg72quC3Jxd3LVv3qpL34Qz4JY14MqN4cul4qhn46R35du85nZG51dC6L6X6bFL6iQx7Y1B7b1U7cZ/8Lh28Zk99IBY9dqj9ph896NN99K9+ObK+Tk4+bSi+chg+dWH+rRY++ex++uc+/jl/GVW/Npt/OCM/PXV/va//vip//CD//CD//CD//CD//CD//CD//CD//CD//CD//CD//CD//CD//CD//CD//CD//CD//CD//CD//CD//CD//CD//CD//CD//CD//CD//CD//CD//CD//CD//CD//CD//CD//CD//CD//CD//CD//CD//CD//CD//CD//CD//CD//CD//CD//CD//CD//CD//CD//CD//CD//CD//CD//CD//CD//CD//CD//CD//CD//CD//CD//CD//CD//CD//CD//CD//CD//CD//CD//CD//CD//CD//CD//CD//CD//CD//CD//CD//CD//CD//CD//CD//CD//CD//CD//CD//CD//CD//CD//CD//CD//CD//CD//CD//CD//CD//CD//CDAP8AQKNKoAAAAQB0Uk5T////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////AFP3ByUAABAASURBVHic7XtpbBzZfeevuuuu6qPYTTaP5iEeokhRou7RLc2VGWsOrxezE9vJboDYBrwLY+0PRrALxMAAm10EWSO7H4yBnYxjZGM4TnY2WXtGc2okj2RpdFIXdVA8xebVZ1V3113V3YtqUhqSI0pkPAt9mf/DY79X9eq93zv/1yNRweMl8jG3jy8AkF9MAX43eko793gXYSiExwtgW/HxAnjmX0vPHHucAOqZUvxBz3/87c8fwOv/YWn+mahPZPcC3d/TFGSPL3256vaxagA/lP7n95Y8KHbvMJhKxUI0RiRHVt3gvxjA93/4/aUPzh00dpcIFwEfc+7q5f//ALCsfcBOnt2a9+c7nBNzzGNZhOLu8TnOXzMO69lVDMDyAfwcABRtP3xQkA7nZh5dmsfaALz22iMq3ILIudZKSgOg3KW2uIMPL/4Gs8IQkCsBeET7PetDBKXgTsAGgwZKRNvEw4r/6TpH/NM/WwuAh1P9hvWhGH0HFf6A/pvOhB6Xkv37xmZX/uDP3iDVB7aPVQH40XeW5net6+AV6bLU81F7ndagPXV9pkOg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`,gt=`data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAACACAMAAAD04JH5AAAACXBIWXMAAAAAAAAAAQCEeRdzAAABA2lDQ1BpY2MAAHiclZCxTsJQFIa/iySCwTjIwMDQgYFFgg7GgQmGhs0USShObSldoG1ua3wB2RhY2YiLbyCv4IaJiYOTj0BIdDbXasrCwJm+/OfPOf85IF4AsnUY+7E09KbWM/va4ScCoTpgOVHI7hLw/Z54387Yv/IDN3KANVCRPbMPoggUvYSriu2EG4rv4zAGca1Y3hgtEAOg6m2xvcVOKJV/CjTGozu16y83BdfvdoAcUCbCQKep7k8swSNcfcHBLNXsOSwnUPpItcoCTh7geZVq6U9CS1q/UhbIDIeweYJjE05f4ej2/xE7sql5ZXQCAjxGuGi08XGooXFBnXMufwCm1j8/xbSZMAAAAwBQTFRFAAAAAQEBAwQEBFxPB3NgCgoJEhIQFxwaGIVsHklDH5x3IxgZIzQzJCYkJT08LK2FMVNONB8kNjQxObuROp99QGdcQjE2Qz1ARS87SSwiT82cUElDVCEsVDdAWR0ZWcCLWyw+XTcnXyszX72WYh0lZCcZZXRsZdqmZjNCajEsakEsbB4cbFtGcCo8cRMvcTEWcot+czs2dCQidyQbfBYyfCs9fTgZfU1IgBckgicmgykgiC0Zik4eimo+ixMrjUAtjoRulD0UlTAplhYslmJPlzMamqmdnl8noEkjoRksoj0io3dbpJeBqUQlrCkrrIU9rQ4trlgqsmxDsncntMmUtYhut0wtuBQtujEqvndNvpVFwWwiwa6LwcK9w4YtxRYtxj0yxmAjx5p7yadizH9LznUczxku0E480mwh0pZO1Xod1qdC1sCW2R8u2XMv2XsY2cWG2ltD3qZu3ysx34kq35ku5SIw5qM655Uz6L5g6j016qEz65Ym65tl7NS67WFP7aUz73dO8zEz87M89NOb9cdk9dmD9ohf97Na9/Xr+aZ8+cJI+eWr+lZH+mpW+rqT+uSO+u/P+81a+9h0++6v/Jdp/Nli/ON9/O+f/Pnr/UY+/WFP/nlf/u2N/va5/va5/va5/va5/va5/va5/va5/va5/va5/va5/va5/va5/va5/va5/va5/va5/va5/va5/va5/va5/va5/va5/va5/va5/va5/va5/va5/va5/va5/va5/va5/va5/va5/va5/va5/va5/va5/va5/va5/va5/va5/va5/va5/va5/va5/va5/va5/va5/va5/va5/va5/va5/va5/va5/va5/va5/va5/va5/va5/va5/va5/va5/va5/va5/va5/va5/va5/va5/va5/va5/va5/va5/va5/va5/va5/va5/va5/va5/va5/va5/va5/va5/va5/va5/va5/va5/va5/va5/va5/va5/va5/va5/va5/va5/va5/va5/va5AP8A4BMsfQAAAQB0Uk5T////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////AFP3ByUAABAASURBVHic7XtZjBxHeuaXVZkZkVmVmVXV1d3VN9lNNsWmeJMSJZI6LMkjeWzNGDMYY20MPOuF/bC7mMVigHmZB2MeZh8MDBbQvi3WMOCHXWBhCF6MbY1W9z2URUriTap59F1dV+dReUQenYuoat7dVFM7swOsFYnurKzMyP/7//jijz/+iBJS/HaL+FuWj68BiF83Ab4m4W+5iP+fAvirH//6Afz8Rw8AYNPysWkAPy+99MMHQPDrB/Cjn/3kNyEfm2+C9eUb1v8zAP+XZSMKiV9WcSQv0To1lza4nVG9De6MZimveeFL3i/evx/txLNkEvPexUeqs+s+5xTXRzAwsn27OqxdWNkZXuHXL5U2MIG4AYCu/NGjO3Td1oeFSbzx+LX1rCD1RJpzr/jBJx4VUt0WhqeKKwNLwM8G64X1WSziPuWxfYehQ4cAQXs2/Z/bv7jnCZWg0hBzdzFxz9j3dEdzHAG6PWU3D57ET16izvosFu8jf/ToDujzI7YO3RZS4fnqVly7k/5GmnMk0t+SpNvaYSs9sid1rE4t27D0Az0DS/jhVyDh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`,_t=`data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAACACAMAAAD04JH5AAAACXBIWXMAAAAAAAAAAQCEeRdzAAABA2lDQ1BpY2MAAHiclZCxTsJQFIa/iySCwTjIwMDQgYFFgg7GgQmGhs0USShObSldoG1ua3wB2RhY2YiLbyCv4IaJiYOTj0BIdDbXasrCwJm+/OfPOf85IF4AsnUY+7E09KbWM/va4ScCoTpgOVHI7hLw/Z54387Yv/IDN3KANVCRPbMPoggUvYSriu2EG4rv4zAGca1Y3hgtEAOg6m2xvcVOKJV/CjTGozu16y83BdfvdoAcUCbCQKep7k8swSNcfcHBLNXsOSwnUPpItcoCTh7geZVq6U9CS1q/UhbIDIeweYJjE05f4ej2/xE7sql5ZXQCAjxGuGi08XGooXFBnXMufwCm1j8/xbSZMAAAAwBQTFRFAAAAAAAAAAAAAAABAQEBAgMCBBZGBUxSCTk+C05ODB5ODDRNDEtqDQwKDSNTDUBTDVhWDl9bDylbD0B1D0t/EDBiEEJHEEh9EThqEUJ0Ekd6EpR6E1CDFmtiFoZ0F1iLGBcXGGBmGXtnGaGCHSYoHXRsHlyAIj9pKrGYLh0iLkhlL4F5L4dqMJyKMbaPMlF9NXCRNqmXODItODNDOJORPj5NPo52P1yGQUE8QVlrQXyaTSQ0TUxETVZYUG+UUImzUjhDVio6VomXWJK9WX6jWlBlW426XjkyX21tX421YZSmYphwZDBBZVc7aqKpaq6CbH59bTIvb4ugclRfdZ28eLqxeko3fFtifR8qfUNHhcehh2E7h4eBh7LRiW1oikIpj56fk7O2k7zVlismmMHbmlQ1nG48n8PSn9e5op50pLCxpRMtpoBWptTrrEserGI4r0EisMK8uHRNupJivNDSvV4eveX2vsW5v3UqxCUvyKBuyo86yr2azePlzvL7z28m0MWG0k441IEv13oc2uLS3Ktq3ps933Q23+/y4Iom4JE0486W4/j75ogu6cF+6yQz66U67u3c79qh87dI9+Wo+P78+XVd+fXl+sVT+9l2/OWK/O6y/fGe/vnF/vzu/vzu/vzu/vzu/vzu/vzu/vzu/vzu/vzu/vzu/vzu/vzu/vzu/vzu/vzu/vzu/vzu/vzu/vzu/vzu/vzu/vzu/vzu/vzu/vzu/vzu/vzu/vzu/vzu/vzu/vzu/vzu/vzu/vzu/vzu/vzu/vzu/vzu/vzu/vzu/vzu/vzu/vzu/vzu/vzu/vzu/vzu/vzu/vzu/vzu/vzu/vzu/vzu/vzu/vzu/vzu/vzu/vzu/vzu/vzu/vzu/vzu/vzu/vzu/vzu/vzu/vzu/vzu/vzu/vzu/vzu/vzu/vzu/vzu/vzu/vzu/vzu/vzu/vzu/vzu/vzu/vzu/vzu/vzu/vzu/vzu/vzu/vzu/vzu/vzu/vzu/vzu/vzu/vzu/vzu/vzu/vzuAP8ARKz0QgAAAQB0Uk5T////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////AFP3ByUAABAASURBVHic7Xt5kB3Hed9vZnqmZ+a9effeFxYLEMACECgABEESpEiK4gFKtCJVSkfsJKZStsuKVIlJFSv/ECWl4kRl0UmVIrvkyFQixVEkWWJoShR4CBRIkAQPcAHsYgECWOx9v3vem5meM9WzAA8RABcQbf2j7uqdeT098/3666+//r7+eoUIv91Efsv08TsA5HdDgKtPn17XWk/VU3Xn9GP/1EL4SPz3xqVJVFAB9sS/tT/9JwKwL1XHojXJqlhuqaXLuXKu3JLuEDu0R4AH/tEBPKTCGZ2u1tKq2oYet6216va4bWBjzsFcpqdjH5yv/yMCuH9zHaPTZ1oyPW2oVefhgPzbg0MgSEh9ao/LhofV9Wsfqc/8Lb7+0AcP4JvF1OYzJ0/mMtvd4knnwssHJ0F8UkMZSLZkKBs+dM2mwUeWVs8GstqGXyng1GtzLdtMc4i/lWyoDs9DWLmqTrKxZdNYLZOp/Xj9Ndse+voHDeDh9slXT27aZr7qQL1z6bDqEF/131UcUjNuSJ856WxhPz9+yz589YME8LAg/MPptpsmTzpJlTQ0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`,vt=new URL(`dusk-7-lZUxVs.webp`,import.meta.url).href,yt=new URL(`midnight-BD62ytIU.webp`,import.meta.url).href,bt=new URL(`rays-DORNQtEe.webp`,import.meta.url).href;async function xt({art:e,title:t,text:n,letter:r,finale:i}){let a=new Image;a.src=e,await Promise.all([a.decode(),document.fonts.load(`124px "Great Vibes"`).catch(()=>{})]);let o=document.createElement(`canvas`);o.width=1200,o.height=1600;let s=o.getContext(`2d`),c=s.createRadialGradient(600,580,32,600,710,980);c.addColorStop(0,i?`#6c506f`:`#2c5575`),c.addColorStop(.54,`#122e50`),c.addColorStop(1,`#06142d`),s.fillStyle=c,s.fillRect(0,0,1200,1600);let l=1225,u=()=>(l=Math.imul(l,1664525)+0x3c6ef35f>>>0)/4294967296,d=`#f3cc86`,f=`#fff3d5`;function p(e,t,n){s.beginPath();for(let r=0;r<8;r++){let i=r*Math.PI/4,a=r%2?n*.22:n;s.lineTo(e+Math.cos(i)*a,t+Math.sin(i)*a*1.2)}s.fill()}for(let e=0;e<500;e++){let t=100+1e3*u(),n=90+1420*u();n>925&&t>175&&t<1025||(s.fillStyle=e%4?f:d,s.globalAlpha=.12+u()*.7,p(t,n,e%11?1+u()*3:4+u()*11))}s.globalAlpha=1,s.strokeStyle=d,s.fillStyle=d;for(let e of[41,56])s.lineWidth=e===41?3:1,s.strokeRect(e,e,1200-2*e,1600-2*e);for(let e of[56,1144])for(let t of[56,1544])p(e,t,32);function m(e,t,n,r,i=f,a=990){s.fillStyle=i,s.font=n+`px `+r,s.textAlign=`center`,s.textBaseline=`middle`,s.fillText(e,600,t,a)}let h=`"KaiTi","STKaiti","SimSun",serif`;m(`✧   W I N T E R    L E T T E R S   ✧`,133,24,`serif`,d),m(`Merry Christmas`,276,130,`"Great Vibes",cursive`,f,920),s.drawImage(a,285,334,630,630),m(`致  `+r.to,1016,42,h,d),m(t,1110,74,h),(i?`愿你想见的人，都能一起看雪。
愿你路过的冬天，都有人为你留灯。`:n).split(`
`).forEach((e,t)=>m(e,1220+t*66,43,h)),s.fillStyle=d,p(600,1374,12);for(let e of[401,652])s.fillRect(e,1373,147,1);m(`—  `+r.from+`  —`,1450,38,h,d,945);let g=await new Promise(e=>o.toBlob(e,`image/png`));if(!g)throw Error(`未生成贺卡`);let _=URL.createObjectURL(g),v=document.createElement(`a`);v.href=_,v.download=`冬夜来信 · `+t+`.png`,v.click(),setTimeout(()=>URL.revokeObjectURL(_),3e4)}var St=e=>document.getElementById(e),Ct=[`雪夜特快`,`驯鹿信使`,`初雪先生`,`糖霜小屋`,`星光木马`,`平安铃`,`掌心里的冬天`],wt=[[0,`车票上没有返程日期。
想玩多久，就在这个冬天住多久。`],[1,`小鹿跑了整整一夜，
只为把第一句圣诞快乐送到你手里。`],[2,`把下雪那天的快乐搓成一团，
再给它戴上你最喜欢的围巾。`],[3,`这里的屋檐是可以吃的，
特意给你留了糖霜最厚的那一角。`],[4,`旋转木马绕了好多圈，
每次经过你面前，我都想再挥一次手。`],[5,`摇一摇这枚小铃铛，
愿远方的牵挂，都有回音。`],[0,`列车长给你留了靠窗的位置，
下一站，去看海边的雪。`],[2,`雪人替你值今晚的夜班，
你只管暖暖和和地睡一觉。`],[5,`铃声响起的那一刻，
请为自己许一个小小的愿望。`],[3,`小屋的窗户一直亮着，
你到家时，可可刚好不烫。`],[1,`如果找不到回家的路，
就跟着雪地里那串小小的蹄印吧。`],[4,`今晚这匹木马会飞。
趁星星眨眼，带你去摸一摸月亮。`],[2,`它说，帽子和胡萝卜都可以借给你，
只要明年还一起堆雪人。`],[0,`汽笛响了，赶快上车。
今年没说完的话，路上慢慢聊。`],[1,`它的角上挂了一颗星，
是给你夜归时照路的。`],[3,`门口有两双沾雪的靴子，
屋里的人正等你一起拆礼物。`],[3,`壁炉里有噼啪作响的柴火，
桌上有一块写着你名字的饼干。`],[4,`木马转到最高处时，
整座小镇的灯都为你亮了一次。`],[5,`把清脆的铃声缝进衣袋，
每走一步，都有好消息。`]],Tt=matchMedia(`(prefers-reduced-motion: reduce)`).matches,Et=Object.assign({"./toys/toy-0.webp":e,"./toys/toy-1.webp":ct,"./toys/toy-2.webp":t,"./toys/toy-3.webp":lt,"./toys/toy-4.webp":n,"./toys/toy-5.webp":ut,"./toys/toy-6.webp":r}),Dt=Ct.map((e,t)=>Et[`./toys/toy-`+t+`.webp`]),Ot=Object.assign({"./mobile-media/toy-0.png":dt,"./mobile-media/toy-1.png":ft,"./mobile-media/toy-2.png":pt,"./mobile-media/toy-3.png":mt,"./mobile-media/toy-4.png":ht,"./mobile-media/toy-5.png":gt,"./mobile-media/toy-6.png":_t}),kt=e=>Ot[`./mobile-media/toy-`+e+`.png`],At=Object.assign({"./toys/dusk.webp":vt,"./toys/midnight.webp":yt,"./toys/rays.webp":bt});for(let e of Object.values(At)){let t=new Image;t.fetchPriority=`low`,t.src=e,t.decode?.().catch(()=>{})}function jt({stage:e,openPanel:t,letter:n}){let r=`winter-keepsakes-v1`+p,i=new Map,a=St(`surprise`),o=St(`unwrap`),s=St(`stamps`),{parcels:c}=e,l=!1,u,d=0,f=0;try{for(let e of JSON.parse(localStorage.getItem(r)||`[]`))Number.isInteger(e)&&wt[e]&&i.set(wt[e][0],e)}catch{}let m=a.querySelector(`.twinkles`);for(let e=0;e<14;e++){let t=document.createElement(`i`);t.style.cssText=`--a:`+e*137.5+`deg;--r:`+(34+e*17%67)+`;--d:`+e%13*.02+`s;--s:`+(2+e%5)+`px`,m.append(t)}function h(){St(`giftCount`).textContent=i.size+`/6`,o.setAttribute(`aria-label`,`拆礼物，已收藏 `+i.size+` 款，共 6 款`)}h(),o.hidden=!1;let g=Ct.map((e,t)=>{let n=document.createElement(`button`),r=new Image;return n.textContent=`✦`,n.disabled=!0,n.setAttribute(`aria-label`,`未收集的礼物`),r.alt=e,r.fetchPriority=`low`,r.onerror=()=>{r.onerror=null,r.src=kt(t)},r.src=Dt[t],r.decode?.().catch(()=>{}),n.onclick=()=>x(t,!0),s.append(n),{b:n,img:r}});function _(){for(let[e,{b:t,img:n}]of g.entries())t.hidden=e===6&&i.size!==6,t.setAttribute(`aria-pressed`,String(e===d)),t.disabled&&(e===6&&!t.hidden||i.has(e))&&(t.disabled=!1,t.removeAttribute(`aria-label`),t.title=Ct[e],t.replaceChildren(n))}let v=St(`toy`);function y(e){if(v.dataset.toy===String(e))return;v.dataset.toy=e;let t=g[e].img;v.src=t.naturalWidth?t.src:kt(e),t.complete||(t.fetchPriority=`high`,t.addEventListener(`load`,()=>{v.dataset.toy===String(e)&&(v.src=t.src)},{once:!0})),v.decode?.().catch(()=>{})}let b;function x(e,r=!1,o=!1,s){d=e,f++;let c=e===6,l=i.size===6;if(a.classList.toggle(`finale`,c),St(`rewardTop`).textContent=c?`隐藏礼物　·　全套收藏`:(r?`我的收藏`:o?`新礼物`:`再遇惊喜`)+`　·　`+i.size+` / 6`,St(`rewardName`).textContent=Ct[e],St(`rewardLine`).textContent=c?n().to+`，圣诞快乐。
这一刻，整座小镇都在为你下雪。`:wt[i.get(e)][1],y(e),v.alt=Ct[e],St(`again`).textContent=c?`回到水晶球`:l?`拆隐藏礼物`:`再拆一份`,St(`giftStatus`).textContent=``,_(),a.open||t(`surprise`),b?.cancel(),!Tt&&v.animate){let e=s?Math.round(s.x-innerWidth/2):0,t=s?`translate3d(`+e+`px, min(31vh, 270px), 0) scale(.18) rotate(-11deg)`:`scale(.88)`;b=v.animate([{transform:t,opacity:.45},{transform:`translate3d(0,0,0) scale(1.035)`,offset:.78,opacity:1},{transform:`none`}],{duration:s?360:185,easing:`cubic-bezier(.18,.72,.32,1)`})}I(e+2)}function S(){clearTimeout(u),l=!1,o.disabled=!1,c.finish()}function C(){return!document.hidden&&c.active&&!document.querySelector(`dialog[open],body.showing`)}function w(t,n=!1){if(l||!C())return;l=!0,o.disabled=!0,y(wt[t][0]);let a=()=>{if(!C())return S();let e=c.begin(t);if(!e)return S();let n=wt[t][0];I(n),u=setTimeout(()=>{if(!C())return S();let a=!i.has(n);i.set(n,t),h();try{localStorage.setItem(r,JSON.stringify([...i.values()]))}catch{}l=!1,o.disabled=!1,x(n,!1,a,e)},Tt?90:320)};n?(e.alignParcel(t),u=setTimeout(a,230)):a()}function T(){if(!C()||l)return;if(i.size===6)return x(6);let e=c.entries.filter(e=>!i.has(wt[e.index][0])).sort((e,t)=>t.depth-e.depth)[0];e&&w(e.index,e.depth<.95)}return c.listen(e=>w(e)),o.onclick=T,St(`again`).onclick=()=>{if(d===6){a.close(),document.body.dataset.scene!==`3`&&document.querySelector(`[data-mode="3"]`).click();for(let t=0;t<6;t++)setTimeout(()=>{document.body.dataset.scene===`3`&&C()&&!l&&e.burst(innerWidth*(t%2?.76:.24),innerHeight*(.2+t%3*.1))},150+t*310)}else i.size===6?x(6):(a.close(),S(),T())},St(`saveCard`).onclick=async()=>{let e=f;St(`saveCard`).disabled=!0;try{await xt({art:v.src,title:Ct[d],text:St(`rewardLine`).textContent,letter:n(),finale:d===6}),e===f&&(St(`giftStatus`).textContent=`贺卡已生成，请查看浏览器下载`)}catch{e===f&&(St(`giftStatus`).textContent=`贺卡未能保存，请重试`)}finally{St(`saveCard`).disabled=!1}},a.addEventListener(`close`,()=>{!l&&!a.open&&S()}),document.addEventListener(`keydown`,e=>{l&&e.key===`Escape`&&S()},!0),document.addEventListener(`visibilitychange`,()=>{document.hidden&&l&&S()}),{cancel:S}}var Mt=String.raw`'use strict'
const http = require('node:http')
const fs = require('node:fs')
const path = require('node:path')
const { pipeline } = require('node:stream/promises')
const { spawn } = require('node:child_process')
const root = fs.realpathSync(path.join(__dirname, '..', 'dist'))
const manifest = JSON.parse(fs.readFileSync(path.join(root, 'bundle.json'), 'utf8'))
const allowed = new Set(['bundle.json', ...manifest.files, ...manifest.gift.photos.map(p => p.poster.slice(2))])
const mime = {
  '.html':'text/html; charset=utf-8', '.css':'text/css; charset=utf-8',
  '.js':'text/javascript; charset=utf-8', '.json':'application/json; charset=utf-8',
  '.txt':'text/plain; charset=utf-8', '.woff':'font/woff', '.woff2':'font/woff2',
  '.wasm':'application/wasm', '.task':'application/octet-stream', '.mp4':'video/mp4',
  '.gif':'image/gif', '.jpg':'image/jpeg', '.jpeg':'image/jpeg', '.png':'image/png',
  '.webp':'image/webp', '.svg':'image/svg+xml', '.mp3':'audio/mpeg'
}
const host = '127.0.0.1'
const server = http.createServer(async (req, res) => {
  res.setHeader('X-Content-Type-Options', 'nosniff')
  res.setHeader('Cache-Control', 'no-store')
  res.setHeader('Cross-Origin-Resource-Policy', 'same-origin')
  if (req.headers.host !== host + ':' + server.address().port) return res.writeHead(403).end()
  if (!['GET','HEAD'].includes(req.method)) return res.writeHead(405, { Allow:'GET, HEAD' }).end()
  try {
    const url = decodeURIComponent(req.url.split('?', 1)[0])
    const key = url === '/' ? 'index.html' : url.slice(1)
    if (!url.startsWith('/') || !allowed.has(key) || /[\\:\0]/.test(key) ||
        key.split('/').some(s => !s || s.startsWith('.') || /[. ]$/.test(s))) return res.writeHead(404).end()
    const target = await fs.promises.realpath(path.join(root, key))
    const rel = path.relative(root, target)
    if (!rel || rel.startsWith('..') || path.isAbsolute(rel)) return res.writeHead(403).end()
    const stat = await fs.promises.stat(target)
    if (!stat.isFile()) return res.writeHead(404).end()
    const size = stat.size
    let range
    if (req.headers.range && !req.headers['if-range']) {
      const m = /^bytes=(\d*)-(\d*)$/i.exec(req.headers.range)
      const start = m && m[1] ? +m[1] : Math.max(0, size - Number(m && m[2]))
      const end = m && m[1] && m[2] ? Math.min(+m[2], size - 1) : size - 1
      if (!m || start > end) return res.writeHead(416, {'Content-Range':'bytes */' + size}).end()
      range = {start,end}
      res.setHeader('Content-Range', 'bytes ' + start + '-' + end + '/' + size)
    }
    res.writeHead(range ? 206 : 200, {
      'Accept-Ranges':'bytes',
      'Content-Type':mime[path.extname(key).toLowerCase()] || 'application/octet-stream',
      'Content-Length':range ? range.end - range.start + 1 : size
    })
    if (req.method === 'HEAD') return res.end()
    await pipeline(fs.createReadStream(target, range), res)
  } catch {
    if (!res.headersSent) res.writeHead(404).end()
    else res.destroy()
  }
})
let port = 4287
server.on('error', e => {
  if (port && (e.code === 'EADDRINUSE' || e.code === 'EACCES')) {
    port = 0
    server.listen(port, host)
  } else {
    console.error('启动失败', e.message)
    process.exitCode = 1
  }
})
server.on('listening', () => {
  const url = 'http://' + host + ':' + server.address().port + '/'
  console.log(url)
  console.log('请保持窗口开启。浏览器未自动打开时，请复制上方地址。按 Ctrl+C 退出。')
  if (process.platform === 'win32' && process.argv.includes('--open')) {
    const cmd = path.join(process.env.SystemRoot, 'System32', 'cmd.exe')
    const child = spawn(cmd, ['/d','/c','start',url], {stdio:'ignore', windowsHide:true})
    child.on('error', () => console.warn('请在浏览器中打开 ' + url))
  }
})
server.listen(port, host)
`,Nt=String.raw`@echo off
setlocal
chcp 65001 >nul
pushd "%~dp0" || exit /b 1
where.exe node.exe >nul 2>&1
if errorlevel 1 (
  echo 需要 Node.js。安装完成后请重新打开此文件。
  pause
  popd
  exit /b 1
)
node.exe "scripts\serve.cjs" --open
if errorlevel 1 pause
popd
endlocal
`,Pt=`冬夜来信 · 送给你的圣诞树

1. 在 Windows 上完整解压 ZIP。电脑需已安装 Node.js，推荐使用当前长期支持版。
2. 双击「双击打开圣诞树.bat」，保留命令窗口。浏览器未自动打开时，复制窗口中的本机地址。
3. 拖动旋转粒子，点底部图案切换造型。在右上角进入「圣诞小镇」，点击「演出」看 45 秒的冬夜故事，也可以点照片、拆开来信。按 Esc 可提前结束演出。
4. 看完后关闭网页和命令窗口。下次打开仍可双击同一个启动文件。

礼物只使用本机的 127.0.0.1 服务，无需联网。请保留 dist 和 scripts 文件夹。
祝福及随包分享的照片以原文件保存在压缩包中。照片可能带有拍摄信息，请勿随意转发。
`;function Ft(e,t){if(!e)throw Error(t)}function It(){let e=new Uint32Array(256);for(let t=0;t<256;t++){let n=t;for(let e=0;e<8;e++)n=n>>>1^(n&1?0xedb88320:0);e[t]=n}let t=[],n=[],r=new TextEncoder,i=new Date,a=i.getHours()<<11|i.getMinutes()<<5|i.getSeconds()>>1,o=i.getFullYear()-1980<<9|i.getMonth()+1<<5|i.getDate(),s=0,c=0;async function l(i,l){Ft(s+l.size<=268435456,`礼物包过大，请减少随包分享的照片`);let u=0xffffffff;for(let t=0;t<l.size;t+=1048576){let n=new Uint8Array(await l.slice(t,t+1048576).arrayBuffer());for(let t=0;t<n.length;t++)u=u>>>8^e[(u^n[t])&255]}let d=r.encode(i),f=new Uint8Array(30+d.length),p=new DataView(f.buffer);p.setUint32(0,67324752,!0),p.setUint16(4,20,!0),p.setUint16(6,2048,!0),p.setUint16(10,a,!0),p.setUint16(12,o,!0),p.setUint32(14,u^0xffffffff,!0),p.setUint32(18,l.size,!0),p.setUint32(22,l.size,!0),p.setUint16(26,d.length,!0),f.set(d,30);let m=new Uint8Array(46+d.length),h=new DataView(m.buffer);h.setUint32(0,33639248,!0),h.setUint16(4,20,!0),m.set(f.subarray(4,30),6),h.setUint32(42,s,!0),m.set(d,46),t.push(f,l),n.push(m),c+=m.length,s+=f.length+l.size}function u(){let e=new DataView(new ArrayBuffer(22));return e.setUint32(0,0x6054b50,!0),e.setUint16(8,n.length,!0),e.setUint16(10,n.length,!0),e.setUint32(12,c,!0),e.setUint32(16,s,!0),new Blob([...t,...n,e],{type:`application/zip`})}return{add:l,finish:u}}var Lt=/^(?:index\.html|assets\/[\w.-]+\.(?:js|css|woff2?|png|jpg|jpeg|webp|svg|mp3)|licenses\/[\w.-]+\.txt|portraits\/0[1-8]\.(?:gif|mp4|webp)|vision\/[\w.-]+\.(?:js|wasm|task))$/;function Rt(e){Ft(Array.isArray(e)&&e.length<=512&&e.includes(`index.html`),`没有找到完整的礼物资源清单，请用正式版启动器打开`);let t=new Set;for(let n of e)Ft(typeof n==`string`&&n.length<=200&&Lt.test(n)&&!/\/(?:\.|(?:con|prn|aux|nul|com\d|lpt\d)\.)/i.test(n)&&!t.has(n.toLowerCase()),`礼物资源清单包含无效或重复的路径`),t.add(n.toLowerCase())}async function zt(e,t){try{let t=await fetch(e,{mode:`same-origin`,credentials:`omit`,redirect:`error`,referrerPolicy:`no-referrer`,cache:`no-store`});if(t.status===200){let e=await t.blob();if(e.size)return e}}catch{}throw Error(`无法读取`+t+`，请刷新页面后重试`)}async function Bt(e){let t=String.fromCharCode(...new Uint8Array(await e.slice(0,12).arrayBuffer()));if(/^GIF8[79]a/.test(t))return`gif`;if(t.startsWith(`ÿØÿ`))return`jpg`;if(t.startsWith(`PNG\r

`))return`png`;if(t.startsWith(`RIFF`)&&t.slice(8)===`WEBP`)return`webp`;throw Error(`随包照片仅支持 JPG、PNG、GIF 和 WebP`)}async function Vt({config:e,photos:t=[],onProgress:n=()=>{}}){let r=new URL(`./`,location.href);Ft([`http:`,`https:`].includes(r.protocol)&&[`localhost`,`127.0.0.1`,`[::1]`].includes(r.hostname),`请用本机启动器打开后再导出`),Ft(Array.isArray(t)&&t.length<=8,`每份礼物最多随包分享 8 张照片`);let i=t.map(e=>{let t=e?.poster,n=!1;try{n=typeof t==`string`&&t.startsWith(`blob:`)&&new URL(t).origin===r.origin}catch{}return Ft(n,`仅能分享本机已选的照片`),{name:typeof e.name==`string`?e.name.replace(/[\x00-\x1f\x7f]/g,``).trim().slice(0,160):``,poster:t}}),{to:a,greeting:o,from:s}=e||{};Ft([a,o,s].every(e=>typeof e==`string`),`请确认收信人、祝福和落款`);let c=Array.from(crypto.getRandomValues(new Uint8Array(16)),e=>e.toString(16).padStart(2,`0`)).join(``),l={id:c,config:{to:a,greeting:o,from:s},photos:[]};n(0);let u=await zt(new URL(`bundle.json`,r),`礼物资源清单`),d;try{d=JSON.parse(await u.text()).files}catch{}Rt(d);let f=It(),p=0,m=d.length+i.length+5,h=()=>n(++p/m);for(let[e,t]of i.entries()){let n=await zt(t.poster,`第 `+(e+1)+` 张照片`);Ft(n.size<=0xf00000,`每张随包照片最多 15 MB`);let r=String(e+1).padStart(2,`0`),i=`shared/`+r+`.`+await Bt(n);await f.add(`dist/`+i,n),l.photos.push({name:t.name||`冬日照片 `+r,poster:`./`+i}),h()}for(let e of d){let t=await zt(new URL(e,r),`静态资源 `+e);await f.add(`dist/`+e,t),h()}for(let[e,t]of[[`dist/bundle.json`,JSON.stringify({files:d,gift:l})],[`scripts/serve.cjs`,Mt],[`双击打开圣诞树.bat`,Nt],[`使用说明.txt`,`﻿`+Pt]])await f.add(e,new Blob([t.replace(/\r?\n/g,`\r
`)])),h();let g=f.finish(),_=`Winter-Letters-Gift.zip`,v=document.createElement(`a`);v.href=URL.createObjectURL(g),v.download=_,v.hidden=!0,document.body.append(v);try{v.click()}finally{v.remove(),setTimeout(()=>URL.revokeObjectURL(v.href),6e4)}return h(),{filename:_,size:g.size,photoCount:i.length,id:c}}var Ht=e=>document.getElementById(e);function Ut({gallery:e,openPanel:t,letter:n,save:r}){let i=[],a=!1,o=Ht(`downloadGift`),s=Ht(`includeMine`),c=Ht(`packStatus`);function l(){if(a)return;i=e.customPhotos();let{to:r,from:o,greeting:l}=n();Ht(`packTo`).textContent=`致 `+r,Ht(`packGreeting`).textContent=l,Ht(`packFrom`).textContent=`—— `+o,Ht(`packMine`).hidden=!i.length,s.checked=!1,Ht(`photoCount`).textContent=`（`+i.length+` 张）`,Ht(`packPhotos`).replaceChildren(...i.map(e=>{let t=new Image;return t.alt=e.name,t.src=e.poster,t.title=e.name,t})),c.textContent=`默认仅附内置照片，压缩包约 58 MB。`,t(`package`)}Ht(`packageLetter`).onclick=l,Ht(`packageEdit`).onclick=()=>{Ht(`custom`).reportValidity()&&(r(),l())},Ht(`revise`).onclick=()=>Ht(`edit`).click(),s.onchange=()=>c.textContent=s.checked?`已选择附上这 `+i.length+` 张照片。`:`仅附内置照片。`;let u=Ht(`package`);u.addEventListener(`cancel`,e=>{a&&e.preventDefault()}),u.addEventListener(`click`,e=>{a&&e.target===u&&e.stopImmediatePropagation()},!0),o.onclick=async()=>{if(a)return;a=!0;let e=[],t=e=>{for(let t of u.querySelectorAll(`button,input`))t.disabled=e};t(!0),c.textContent=`正在准备文件…`;try{let t=[];if(s.checked)for(let{name:n,poster:r}of i){let i=r;if(!i.startsWith(`blob:`)){let t=await fetch(i,{redirect:`error`});if(!t.ok)throw Error(`随包照片读取失败，请检查文件`);i=URL.createObjectURL(await t.blob()),e.push(i)}t.push({name:n,poster:i})}let{size:r,photoCount:a}=await Vt({config:{...n()},photos:t,onProgress:e=>{c.textContent=`正在本地打包　`+Math.round(100*e)+`%`}});c.textContent=`已生成 `+(r/1048576).toFixed(1)+` MB 礼物包，含 `+a+` 张自选照片。请查看浏览器下载。`}catch(e){c.textContent=`打包失败，`+e.message}finally{e.forEach(e=>URL.revokeObjectURL(e)),a=!1,t(!1)}}}var Wt=`data:image/jpeg;base64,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`,Gt=`data:image/jpeg;base64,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`,Kt=`data:image/jpeg;base64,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`,qt=`data:image/jpeg;base64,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`,Jt=`data:image/jpeg;base64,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`,Yt=`data:image/jpeg;base64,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`,Xt=`data:image/jpeg;base64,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`,Zt=`data:image/jpeg;base64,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`,Qt=new URL(`01-CRXPQpEz.webp`,import.meta.url).href,$t=new URL(`02-3BZWv_Zd.webp`,import.meta.url).href,en=new URL(`03-C0vLvZCy.webp`,import.meta.url).href,tn=new URL(`04-De52lDUz.webp`,import.meta.url).href,nn=new URL(`05-BkIAqoyh.webp`,import.meta.url).href,rn=new URL(`06-DVjdnBG4.webp`,import.meta.url).href,an=new URL(`07-Ci32m5SJ.webp`,import.meta.url).href,on=new URL(`08-DT3_kaMS.webp`,import.meta.url).href,sn=`winter-orbit-photo-library`+p,cn=`photos`,ln=1048576,un=40,dn=15*ln,fn=150*ln,pn=25e6,mn=class extends Error{};function hn(){return new Promise((e,t)=>{let n=indexedDB.open(sn,1),r=!1;n.onblocked=()=>{r=!0,t(new mn(`请关闭其他圣诞树页面后重试`))},n.onupgradeneeded=()=>{if(r)return n.transaction.abort();n.result.createObjectStore(cn,{keyPath:`id`,autoIncrement:!0})},n.onerror=()=>t(n.error),n.onsuccess=()=>{let t=n.result;if(r)return t.close();t.onversionchange=()=>t.close(),e(t)}})}async function gn(e){let t;try{return t=await hn(),await new Promise((n,r)=>{let i=t.transaction(cn,e?`readwrite`:`readonly`),a=i.objectStore(cn),o,s;i.onerror=e=>{s??=e.target.error},i.onabort=()=>r(s||i.error),i.oncomplete=()=>n(o);let c=a.getAll();c.onsuccess=()=>{if(o=c.result,e)try{e(a,o);let t=a.getAll();t.onsuccess=()=>{o=t.result}}catch(e){s=e,i.abort()}}})}catch(e){throw e instanceof mn?e:e?.name===`QuotaExceededError`?new mn(`浏览器存储空间不足，请释放空间后重试`):new mn(`无法访问本机相册，请检查浏览器的站点存储权限`)}finally{t?.close()}}function _n(e,t){if(e.length+t.length>un)throw new mn(`最多另加 40 张照片，目前还可添加 `+(un-e.length)+` 张`);let n=e.reduce((e,t)=>e+t.file.size,0);if(t.reduce((e,t)=>e+t.size,n)>fn)throw new mn(`自选照片合计不能超过 150 MB，请减少数量或压缩后重试`)}function vn(e){let t=String.fromCharCode(...new Uint8Array(e,0,Math.min(12,e.byteLength)));if(t.startsWith(`ÿØÿ`))return`image/jpeg`;if(t.startsWith(`PNG\r

`))return`image/png`;if(/^GIF8[79]a/.test(t))return`image/gif`;if(t.startsWith(`RIFF`)&&t.slice(8)===`WEBP`)return`image/webp`;throw new mn(`仅支持 JPG、PNG、GIF 和 WebP 图片`)}async function yn(e,t){let n,r;try{let i=await e.arrayBuffer(),a=new Blob([i],{type:vn(i)});n=URL.createObjectURL(a),r=new Image,r.src=n,await r.decode();let o=r.naturalWidth*r.naturalHeight;if(!o)throw Error();if(o>pn)throw new mn(`分辨率超过 2500 万像素，请缩小后重试`);return{file:a,name:e.name||`照片 `+(t+1)}}catch(e){let n=e instanceof mn?e.message:`无法读取或解码，请检查图片是否损坏`;throw new mn(`第 `+(t+1)+` 张照片`+n)}finally{r?.removeAttribute(`src`),n&&URL.revokeObjectURL(n)}}async function bn(){return gn()}async function xn(e){let t=Array.from(e||[]);if(!t.length)return bn();for(let[e,n]of t.entries()){if(!(n instanceof Blob)||!n.size)throw new mn(`第 `+(e+1)+` 张照片为空或无法读取`);if(n.size>dn)throw new mn(`第 `+(e+1)+` 张照片超过 15 MB`)}_n(await bn(),t);let n=[];for(let[e,r]of t.entries())n.push(await yn(r,e));return gn((e,r)=>{_n(r,t);for(let t of n)e.add(t)})}async function Sn(e){let t=Number(e);if(!Number.isSafeInteger(t)||t<1)throw new mn(`请选择要删除的自选照片`);return gn(e=>e.delete(t))}var W=e=>document.getElementById(e),Cn=e=>String(e).padStart(2,`0`),wn=matchMedia(`(pointer:coarse)`).matches||/MicroMessenger|\bQQ\//i.test(navigator.userAgent),Tn=Object.assign({"./mobile-media/01.jpg":Wt,"./mobile-media/02.jpg":Gt,"./mobile-media/03.jpg":Kt,"./mobile-media/04.jpg":qt,"./mobile-media/05.jpg":Jt,"./mobile-media/06.jpg":Yt,"./mobile-media/07.jpg":Xt,"./mobile-media/08.jpg":Zt}),En=Object.assign({"./mobile-media/01.webp":Qt,"./mobile-media/02.webp":$t,"./mobile-media/03.webp":en,"./mobile-media/04.webp":tn,"./mobile-media/05.webp":nn,"./mobile-media/06.webp":rn,"./mobile-media/07.webp":an,"./mobile-media/08.webp":on}),Dn=[[`初雪`,`你说下雪了。我跑到窗边，刚好看见你挥手。`],[`末班电车`,`那天我们多等了一班车，只为听完同一首歌。`],[`摩天轮`,`数到三就拍照，你却总在第二秒眨眼。`],[`小小惊喜`,`盒子里藏着的，是你上次在橱窗前多看了一眼的星星。`],[`借书卡`,`你在书签背面，画了一弯跟今晚一样的月亮。`],[`极光`,`这么安静的一分钟，我想再过一次。`],[`许愿铃`,`第一个愿望说给铃铛，第二个留给明年的你。`],[`花火`,`烟花亮起来的时候，你正好回过头。`]].map(([e,t],n)=>{let r=`./portraits/`+Cn(n+1),i=`./mobile-media/`+Cn(n+1);return{name:e,caption:t,poster:r+`.webp`,clip:r+`.mp4`,large:r+`.gif`,preview:Tn[i+`.jpg`],loop:En[i+`.webp`]}});function On(e,t,n){let r=document.createElement(e);return t&&(r.className=t),n&&(r.textContent=n),r}function kn(e,t){e.onerror=null,t.preview&&!wn&&(e.onerror=()=>{e.onerror=null,e.src=t.preview}),e.src=wn&&t.preview||t.poster}function An(e,t){let n,r,i;function a(){e.classList.remove(`live`),n&&(clearTimeout(i),i=setTimeout(()=>{n?.pause?.(),n?.remove()},240))}function o(){a(),clearTimeout(i),n&&=(n.pause?.(),n.removeAttribute(`src`),n.remove(),null)}function s(){if(e.classList.contains(`live`)||!r||(clearTimeout(i),e.classList.add(`live`),!r.clip))return;if(!n&&wn){let e=On(`img`,`motion`);n=e,e.alt=``,e.onload=()=>e.classList.add(`playing`),e.onerror=()=>{n===e&&(e.onerror=null,e.src=r.large)},e.src=r.loop}if(!n){let e=On(`video`,`motion`);e.muted=!0,e.defaultMuted=!0,e.playsInline=!0,e.loop=!0,e.disablePictureInPicture=!0,e.setAttribute(`aria-hidden`,`true`),n=e,e.src=r.clip}if(t.after(n),n.tagName!==`VIDEO`)return;let a=n;a.paused&&a.readyState>0&&(a.currentTime=0),a.play().then(()=>a.classList.add(`playing`)).catch(t=>{n===a&&t.name!==`AbortError`&&e.classList.contains(`live`)&&(n=On(`img`,`motion playing`),n.src=r.large,n.alt=``,a.replaceWith(n))})}e.addEventListener(`pointerenter`,e=>{e.pointerType!==`touch`&&!e.buttons&&s()}),e.addEventListener(`pointerleave`,a),e.addEventListener(`focus`,()=>{e.matches(`:focus-visible`)&&s()}),e.addEventListener(`blur`,a),e.activate=s,e.deactivate=a,e.dispose=o,e.showSource=n=>{r!==n&&(o(),r=n,kn(t,n),t.classList.toggle(`custom`,!!(n.id||n.shared)),e.setAttribute(`aria-label`,`打开照片 · `+n.name))}}function jn({openPanel:e,greeting:t,resetTree:n}){let r=[],i=0,a=Dn.slice(),o=!1,s=[],c=!1,l=f?.photos||[],u=`winter-gallery-order-v2`+p;try{let e=JSON.parse(localStorage.getItem(u));s=e?.order||[],c=!!e?.defaultTree}catch{}let d=(e,t=!1)=>{W(`libraryStatus`).textContent=e,W(`libraryStatus`).classList.toggle(`error`,t)};function m(e,t,n){let r=On(`button`,n),i=new Image,o=On(`span`,`crop`),s=On(`span`,n===`card`?`frame`:`tile`);return r.dataset.index=t,i.draggable=!1,i.alt=``,r.append(s),s.append(o),o.append(i),n===`thumb`&&r.append(On(`span`,`label`,a[t].name)),n===`card`||n===`thumb`?An(r,i):(i.loading=`lazy`,r.showSource=e=>{kn(i,e),i.classList.toggle(`custom`,!!(e.id||e.shared)),r.setAttribute(`aria-label`,e.name)}),r.showSource(a[t]),r.onclick=()=>{r.deactivate?.(),w(t)},e.append(r),r}let h=Dn.map((e,t)=>m(W(`portraits`),t,`card`));function g(){for(let e of h)e.deactivate()}let _=W(`moving`).parentNode,v=On(`img`,`detailPreview`),y=On(`button`,`loadMotion`);v.alt=``,v.draggable=!1,v.hidden=y.hidden=!0,y.type=`button`,_.prepend(v),_.append(y);let b,x=0;function S(){x++,clearTimeout(b),y.hidden=!0;let e=W(`moving`);e.onerror=e.onload=null,e.removeAttribute(`src`)}function C(e,t=!1){S();let n=x,r=On(`img`);r.id=`moving`,r.alt=e.name,r.draggable=!1,W(`moving`).replaceWith(r),_.classList.toggle(`userPhoto`,!!(e.id||e.shared)),e.preview?(v.src=e.preview,v.hidden=!1):(v.hidden=!0,v.removeAttribute(`src`));let i=e.loop?wn?[e.loop,e.large]:[e.large,e.loop]:[e.large];function a(){n===x&&(y.hidden=!1,y.textContent=`重新加载动图`)}function o(){let e=i.shift();if(!e)return a();r.src=t?e+(e.includes(`?`)?`&`:`?`)+`retry=`+n:e}r.onload=()=>{n===x&&(clearTimeout(b),y.hidden=!0,v.hidden=!0,r.classList.add(`ready`))},r.onerror=()=>{n===x&&o()},e.preview&&(b=setTimeout(a,6500)),y.onclick=()=>C(e,!!e.loop),o()}function w(n){i=(n+a.length)%a.length;let r=a[i];C(r),W(`name`).textContent=r.name,W(`num`).textContent=`NO. `+Cn(i+1)+`  /  `+Cn(a.length),W(`caption`).textContent=r.caption||t()+`，圣诞快乐。`,e(`detail`),I(i);let o=W(`film`),s=o.children[i];for(let e of o.children)e.classList.toggle(`selected`,e===s);o.scrollLeft=s.offsetLeft-o.offsetLeft+(s.offsetWidth-o.clientWidth)/2}function T(e){w(i+e)}W(`detail`).onclose=()=>{W(`detail`).open||(S(),v.removeAttribute(`src`),v.hidden=!0)},W(`next`).onclick=()=>T(1),W(`prev`).onclick=()=>T(-1);let E;W(`detail`).addEventListener(`touchstart`,e=>{E=e.touches.length===1&&!e.target.closest(`#film,button`)?e.touches[0]:null},{passive:!0}),W(`detail`).addEventListener(`touchend`,e=>{if(!E)return;let t=e.changedTouches[0],n=E.clientX-t.clientX;Math.abs(n)>50&&Math.abs(n)>Math.abs(E.clientY-t.clientY)*1.3&&T(Math.sign(n)),E=null},{passive:!0}),W(`all`).onclose=()=>{for(let e of W(`grid`).children)e.deactivate()},W(`album`).onclick=()=>e(`all`);function D(e=!0){let t=new Map(s.map((e,t)=>[e,t]));if(r.sort((e,n)=>(t.get(e.id)??1/0)-(t.get(n.id)??1/0)||n.id-e.id),e){s=r.map(e=>e.id),!r.length&&!l.length&&(c=!1);try{localStorage.setItem(u,JSON.stringify({order:s,defaultTree:c}))}catch{}}a=c?[...Dn,...r,...l]:[...r,...l,...Dn],h.forEach((e,t)=>e.showSource(a[t]));for(let e of W(`grid`).children)e.dispose();W(`grid`).replaceChildren(),W(`film`).replaceChildren(),a.forEach((e,t)=>{m(W(`grid`),t,`thumb`),m(W(`film`),t,`filmItem`)}),kn(W(`m1`),a[0]),kn(W(`m2`),a[2]),W(`capacity`).textContent=`已添加 `+r.length+` / 40`,W(`builtins`).hidden=!r.length&&!l.length,W(`builtins`).textContent=c?`展示我的照片`:`展示内置照片`,W(`libraryGrid`).replaceChildren(...r.map(k))}function O(e,t=[]){for(let e of r)URL.revokeObjectURL(e.poster);r=e.map(e=>{let t=URL.createObjectURL(e.file);return{id:e.id,name:e.name.replace(/\.[^.]+$/,``)||`冬日照片`,poster:t,large:t}}),t.length&&(s=[...t,...s.filter(e=>!t.includes(e))],c=!1),D()}function k(e,t){let n=On(`article`,`personalTile`),r=On(`button`,`preview`),i=new Image;i.src=e.poster,i.alt=e.name,i.loading=`lazy`,r.append(i),r.onclick=()=>w(a.indexOf(e)),!c&&t<8&&r.append(On(`span`,`pinned`,t?`树上`:`首张`));let l=On(`button`,`front`,!c&&!t?`已置顶`:`设为首张`);l.disabled=!c&&!t,l.onclick=()=>{o||(c=!1,s=[e.id,...s.filter(t=>t!==e.id)],D(),d(`已将「`+e.name+`」放到树的正面`))};let u=On(`button`,`delete`,`删除`),f=!1;return u.onclick=async()=>{if(!o){if(!f)u.textContent=`确认删除`,f=!0,setTimeout(()=>{u.textContent=`删除`,f=!1},3600);else{A(!0);try{O(await Sn(e.id)),d(`已从本机相册删除，原文件保留`)}catch(e){d(e.message,!0)}finally{A(!1)}}}},n.append(r,l,u),n}function A(e){o=e,W(`pics`).disabled=e,W(`pick`).disabled=e}async function j(e){if(o||!e.length)return;let t=[...e];W(`pics`).value=``,A(!0),d(`正在读取 `+t.length+` 张照片…`);try{let e=await xn(t);O(e,e.slice(-t.length).map(e=>e.id)),d(`已添加 `+t.length+` 张，最新照片已挂上圣诞树`)}catch(e){d(e.message,!0)}finally{A(!1)}}W(`builtins`).onclick=()=>{o||(c=!c,D(),d(c?`树上展示内置照片，你的照片仍在相册中`:`已在树上展示你的照片`))},W(`addPhotos`).onclick=W(`gridAdd`).onclick=()=>e(`library`),W(`manage`).onclick=()=>W(`library`).showModal(),W(`returnTree`).onclick=()=>{W(`library`).close(),W(`settings`).close(),n()},W(`pick`).onclick=()=>W(`pics`).click(),W(`pics`).onchange=()=>j(W(`pics`).files);let M=W(`library`);return M.ondragover=e=>{e.preventDefault(),M.classList.add(`dragging`)},M.ondragleave=e=>{M.contains(e.relatedTarget)||M.classList.remove(`dragging`)},M.ondrop=e=>{e.preventDefault(),M.classList.remove(`dragging`),j(e.dataTransfer.files)},D(!1),A(!0),bn().then(e=>{e.length&&O(e),d(e.length?`已恢复本机保存的照片`:`选择多张照片，或添加会动的 GIF`)}).catch(e=>d(e.message,!0)).finally(()=>A(!1)),{cards:h,view:w,advance:T,deactivate:g,customPhotos:()=>a.slice(0,8).filter(e=>e.id||e.shared),play:e=>{g(),h[e]?.activate()}}}var Mn=1.875,Nn=24*Mn,Pn=e=>document.getElementById(e),Fn=(e,t,n)=>{let r=Math.max(0,Math.min(1,(e-t)/(n-t)));return r*r*(3-2*r)};function In({stage:e,gallery:t,change:n,currentMode:r,who:i,camOff:a}){let o=Pn(`playShow`),s=Pn(`sound`),c=Pn(`world`),l=Pn(`sceneCaption`),u=Pn(`progress`).firstElementChild,d=matchMedia(`(prefers-reduced-motion: reduce)`).matches,f=!1,p,m,h,g,_,v,y,b=()=>{document.body.classList.toggle(`showing`,f),o.setAttribute(`aria-pressed`,String(f)),o.title=f?`结束演出（Esc）`:`播放 45 秒圣诞演出`,o.setAttribute(`aria-label`,o.title),o.lastElementChild.textContent=f?`结束`:`演出`,Pn(`cine`).hidden=!f,Pn(`portraits`).inert=f,document.querySelector(`footer`).inert=f};function x(r=!1){f&&(f=!1,cancelAnimationFrame(m),t.deactivate(),e.shoot(null),Pn(`globe`).style.transform=``,y&&s.getAttribute(`aria-pressed`)===`true`&&s.click(),b(),n(r?3:g),(r||g===0||g===3)&&e.front())}function S(r){if(!f)return;let a=(r-p)*.001;if(a>=Nn)return x(!0);let o=a/Mn,s=o<3?3:o<8?0:o<16?1:o<21?2:3;h!==s&&(h=s,t.deactivate(),n(h));let c=Math.floor(o)-8;s===1&&_!==c&&(_=c,t.play(c));let g=Fn(o,0,2.98),y=Fn(o,3,7.95),b=Fn(o,21.8,24),C=1+.35*(1-g)-.076*Math.sin(y*Math.PI)+.18*b,w=i(),T=Fn(o,16.8,17.85)*(1-Fn(o,20,21)),E=s===1?-(Math.max(0,c-1)+Fn(o-c,8,8.29)*Math.min(c,1))*Math.PI/4:void 0;if(d&&(C=1),e.shoot({orbit:E,rotation:d?0:s===0?y*1.74-.62:s===3?o<3?-.88+g*.26:.22*(o-24):0,x:d?0:Math.sin(y*Math.PI*2)*2.1,lift:d?0:Math.sin(y*Math.PI)*.93,dolly:C,reveal:T,name:w&&w!==`屏幕前的你`?w:`圣诞快乐`,fade:Fn(o,16.6,17.85)*(1-Fn(o,20.3,21.3))}),Pn(`globe`).style.transform=`scale(`+1/C+`)`,o>=17.7&&o<20.6){let t=Math.floor((o-17.7)*3);v!==t&&(e.burst(innerWidth*[.21,.78,.36,.64,.13,.85,.25,.75,.5][t],innerHeight*(.18+t%3*.095)),v=t)}let D=[[.65,2.9,`有一座小镇，藏在冬天里`],[3.5,7.7,`今晚，它为你亮起了灯`],[8.4,15.93,`每一盏灯，都是相遇的瞬间`],[16.3,20.95,`愿我们的故事，明年继续`],[21.5,23.95,`很高兴，这一年有你。`]].find(([e,t])=>o>=e&&o<t);D?(l.textContent=D[2],l.style.opacity=Fn(o,D[0],D[0]+.36)*(1-Fn(o,D[1]-.35,D[1]))):l.style.opacity=0,u.style.transform=`scaleX(`+a/Nn+`)`,m=requestAnimationFrame(S)}function C(){g=r(),f=!0,_=-1,v=-1,h=-1,Pn(`cam`).hidden||a(),y=s.getAttribute(`aria-pressed`)!==`true`,y&&s.click(),b(),p=performance.now(),S(p)}o.onclick=()=>f?x():C(),s.addEventListener(`click`,e=>{e.isTrusted&&(y=!1)}),c.addEventListener(`pointerdown`,e=>{f&&(e.stopPropagation(),x())},!0),document.addEventListener(`keydown`,e=>{f&&e.key===`Escape`&&(e.preventDefault(),e.stopImmediatePropagation(),x())},!0),document.addEventListener(`visibilitychange`,()=>{document.hidden&&f&&x()})}var Ln=`currentColor`,G=`var(--icon-gold,#f5be66)`,Rn=`var(--icon-light,#fff1bd)`,zn=`#60ccef`,Bn=`#fa809a`,Vn=`#62e3ba`,K=(e,t,n=1)=>`<path d="${e}" fill="${t}" opacity="${n}" stroke="none"/>`,q=(e,t=1.8,n=Ln)=>`<path d="${e}" fill="none" stroke="${n}" stroke-width="${t}"/>`,Hn=(e,t,n=1,r=Rn)=>`<circle cx="${e}" cy="${t}" r="${n}" fill="${r}" stroke="none"/>`,Un=e=>e+`<g transform="translate(32) scale(-1 1)">${e}</g>`,Wn=(e,t)=>Array.from({length:e},(n,r)=>`<g transform="rotate(${360*r/e} 16 16)">${t}</g>`).join(``),Gn=(e,t,n,r=Rn)=>`<g transform="translate(${e} ${t}) scale(${n/5})">`+K(`M0-5 Q.6-.7 4.5 0 Q.6.7 0 5 Q-.6.7-4.5 0 Q-.6-.7 0-5Z`,r)+`</g>`,Kn=K(`M16 1.1 17.5 4.5 21.3 4.9 18.5 7.4 19.2 11 16 9.2 12.8 11 13.5 7.4 10.7 4.9 14.5 4.5Z`,G)+K(`M16 1.1V6.4L10.7 4.9 14.5 4.5ZM16 6.4 21.3 4.9 18.5 7.4 19.2 11Z`,Rn),qn=`M16 7Q13 12 8.5 15L11.6 15.5Q9 18.8 5.6 20.6L9.3 21.2Q6.6 24.5 3 26Q16 29.4 29 26Q25.4 24.5 22.7 21.2L26.4 20.6Q23 18.8 20.4 15.5L23.5 15Q19 12 16 7Z`,Jn=K(qn,Vn,.5)+K(`M16 7V27L4 26 10 21 6 20 12 15 9 15Z`,Vn,.48)+q(`M16 26V30`,3.4,G)+q(qn,1.35)+q(`M10 15Q14 18 22 17 M7 23Q16 23 24 19`,1.35,G)+Hn(12,18.8,1.3,Bn)+Hn(20,23.5,1.35,G)+Gn(15.2,23.8,2.7)+Gn(24.7,13.5,2.5)+Hn(6.2,10.4,.9,G)+Kn,Yn=Un(q(`M12.7 17.2C12 11.3 2.5 14.2 4 3.4 M8.7 12Q9.8 9.2 7.9 6M4.4 8.5 1.8 6.8`,1.9,G)+q(`M12 14.6Q13.9 12.5 12.5 9.1`,1.3,G)+K(`M12 18Q7 13 2.5 15Q4.5 21 11.2 20.7Z`,G,.87)+q(`M11 18Q7.8 14.8 2.5 15Q4.8 20.9 10.2 20.5`,1.2)+K(`M16 16 10 17 10.1 22.2 14.5 28.2 16 29Z`,G,.58)+K(`M16 23 10.3 18 14 26 16 28Z`,Rn)+q(`M16 15.7Q11.2 15.2 9.5 18L10 22.8 14 28.2 16 29`,1.35)+q(`M11.3 20.5 13.5 21.6`,1.85,`#4b2d22`))+Gn(16,8.5,4.4)+K(`M13.4 26.7Q16 26 18.6 26.7L16 29Z`,Bn)+Hn(15.1,27,.65),Xn=`M8.4 21C13.3 22 12.7 14 18.8 10.1S31.5 7.5 30 13.2C28.7 19.5 16.7 26.6 9 23.9L6.2 27.4 5.7 22.4 1.5 19Q6 18.7 8.4 21Z`,Zn=K(Xn,`#459edb`,.76)+K(`M10 23Q21 21 30 11Q27 20 18.9 23Z`,zn)+K(`M16.7 23Q26 19 29.9 12.7C28.9 17.6 22.8 22.4 16.7 23`,Rn)+q(Xn,1.35)+K(`M19.6 19Q18 25 12 28.5Q19.9 28.3 22 21`,zn)+q(`M19.3 19Q18 25 12 28.5Q19.9 28.3 22 21`,1.35)+q(`M24.6 16.6Q28 15.2 30 12.1`,1.2,G)+Hn(22.7,15.3,1.28,`#16263e`)+Hn(22.3,14.9,.61)+Gn(11.7,7.2,4.4,G)+Gn(6.5,12.1,2.35)+Hn(18,5,.95),Qn=`M15.9 15.6Q10.4 6.9 2.1 5.6Q1.2 17.5 12 18L16 16Z`,$n=`M15.7 16Q2.3 16 6.1 25.2Q9.6 31 15.7 19Z`,er=Un(K(Qn,`#8180fa`,.8)+K($n,`#d982e0`,.69)+K(`M3 6Q6.3 14 14.9 15.5Q7 17.8 3 6`,zn)+K(`M15.2 17 7.3 25.8 8.5 20Z`,Bn)+q(Qn,1.4)+q($n,1.4)+q(`M16 13Q15 7 12 5M15 16Q9 15.2 6 11 M15 17Q10 19 9.2 22.5`,1.2,G)+Hn(12,5,1.15,G)+Hn(9.25,22,1.25)+Hn(6.8,10.1,1))+K(`M16 10.5Q19.3 15.6 16 25Q12.7 15.6 16 10.5Z`,Rn)+Gn(16,3.5,2.4),tr=Wn(2,K(`M4.2 21.6C-1 16 16.4 5 23.4 7.5C15.8 7.3 5.7 15.5 4.2 21.6`,zn,.65)+q(`M18.8 13.1C10 12.8 5.5 22.6 15.6 21.6C28.5 20.4 35.9 5.7 21.4 7.4`,1.8)+q(`M6.7 14.4Q11.6 9.6 17.6 8`,1.35,G)+Hn(8.4,8,.94))+Gn(16,16,4.9,G)+Hn(16,16,1.5)+Gn(4.4,6.3,2.9)+Gn(27.4,25.6,3.6,G),nr=Wn(6,K(`M16 7 12.3 10.1 16 15 19.7 10.1Z`,zn,.62)+q(`M16 1.7V10.6L11.3 13.3M12.4 4.6 16 8 19.6 4.6`,1.55)+Hn(16,2,1.2,G)+K(`M16 10.7 17.5 13.4 16 16 14.5 13.4Z`,Rn)),rr=`M16 28Q2.9 20.1 2.9 12.1C2.9 3.8 12.4 2.6 16 9.1C19.6 2.6 29.1 3.8 29.1 12.1Q29.1 20.1 16 28Z`,ir=K(rr,`#cc4268`,.83)+K(`M16 9 10 15 3 12Q4 2 12 6ZM16 9 22 15 16 28Z`,Bn)+K(`M10 15 16 28 5 18Z M16 9Q24 0 29 12L22 15Z`,Rn,.37)+q(rr,1.6)+q(`M7.2 12Q7.8 8.5 11.1 9.1`,1.9,Rn)+Gn(21.3,15.4,5.1)+Hn(17,19.7,.85,G),ar=`M7.5 23Q7 6.6 29.4 2Q28.8 8.1 25.7 13.2L20.1 14.7 24 15.6Q19.5 22.1 7.5 23Z`,or=K(ar,G,.72)+K(`M7.5 23Q7 6.6 29.4 2Q16 10 7.5 23Z`,Rn,.73)+q(ar,1.38)+q(`M3 29Q13 15 22.2 9.4`,1.9)+q(`M10.7 28Q14.6 25.3 20 27.3T28 26`,1.52,G)+Gn(7,7.3,4)+Hn(2.8,12.7,1,G),sr=Gn(16,16,15,Ln)+Gn(16,16,9,G)+Gn(16,16,4)+Wn(4,K(`M11 11 5 5 9 7Z`,G)),cr={fir:Jn,stag:Yn,whale:Zn,wing:er,galaxy:tr,crystal:nr,love:ir,quill:or,spark:sr,arrow:q(`M2.5 16H27.5M20 8.5 28 16 20 23.5`,2.1)+K(`M2 16 6 13.5 10 16 6 18.5Z`,G),town:K(`M6 16 16 7 26 16V28H6Z`,G,.24)+q(`M6 16V28H26V16M2 18 16 5 30 18M23 10V5H26V14`,2)+q(`M3 28H29`,1.9)+K(`M12 28V21A4 4 0 0 1 20 21V28Z`,G)+Hn(16,13,1.8)+Gn(5.7,6,4),vortex:Wn(3,q(`M3 16C5 7 14 5 19 11`,2)+Hn(6,6.1,1.34,G))+Gn(16,16,6),hide:q(`M5 5 27 27M9 9Q5 11 2 16 10 28 21 23M13 8Q23 6 30 16L26 21`,2)+q(`M12 13A5 5 0 0 0 19 20`,1.65,G),pause:K(`M8 6H13V26H8ZM19 6H24V26H19Z`,Ln)+K(`M8 6H13L8 11ZM19 6H24L19 11Z`,G),more:Hn(6,16,2.5,Ln)+Gn(16,16,5.2,G)+Hn(26,16,2.5,Ln),camera:q(`M3 12Q3 9 6 9H10L12 5H20L22 9H26Q29 9 29 12V24Q29 27 26 27H6Q3 27 3 24Z`,2)+q(`M22 17.5a6 6 0 1 1-12 0 6 6 0 1 1 12 0`,1.85)+Gn(15,16,3.5,G)+Hn(25.4,12.3,1.2,G),reset:q(`M5.3 12A11.4 11.4 0 1 1 5.3 21M4 4.8V13H12`,2.1)+Gn(16.5,16,5.4,G),magic:q(`M3 26 17 12 20 15 6 29Z`,1.8)+K(`M14 15 17 12 20 15 17 18Z`,G)+Gn(23.3,8.5,7,G)+Gn(10,6,3.9)+Gn(25,21,4),brush:q(`M10.8 18C13 14 26 1 28.5 3.5S18 19 14 21M11 18C3 15 7 24 2 27Q15 31 14 21Z`,2)+K(`M4.5 26Q8 23 8 20Q14 20 12 24T4.5 26Z`,G)+Gn(23,22,4.7,G),snow:nr,tree:Jn,heart:ir,stars:Gn(13,18,12,Ln)+Gn(13,18,7,G)+Gn(25,7,5,G)+Gn(24,24,3.6),play:K(`M9 5 27 16 9 27Z`,G,.7)+q(`M9 5 27 16 9 27Z`,2.3)+K(`M9 5 27 16 9 16Z`,Ln,.48),close:q(`M7 7 25 25M25 7 7 25`,2.3)+Gn(16,16,4.6,G),left:q(`M20 6 10 16 20 26`,2.5)+Hn(10,16,1.6,G),right:q(`M12 6 22 16 12 26`,2.5)+Hn(22,16,1.6,G),expand:Wn(4,q(`M4 11V4H11`,2.3)+Hn(4,4,1.3,G)),image:q(`M17 5H6A3 3 0 0 0 3 8V24A3 3 0 0 0 6 27H25A3 3 0 0 0 28 24V15M3 22 10 15 16 21 21 16 28 23`,2)+K(`M4 23 10 15 21 26H5Z`,zn,.47)+Hn(11,10.2,2,G)+q(`M24 2V12M19 7H29`,2.5,G),music:q(`M11 24V7L27 4V21M11 11 27 8`,2.1)+K(`M11 7 27 4V8L11 11Z`,G,.86)+K(`M12 22C10 17 1 21 2 26S13 28 12 22M28 19C26 14 17 18 18 23S29 25 28 19`,Ln)+Gn(5,11.5,4.5,G),edit:q(`M14 6H7A3 3 0 0 0 4 9V25A3 3 0 0 0 7 28H23A3 3 0 0 0 26 25V18`,2)+K(`M12 21 14 15 25 3 29 7 17 19Z`,G,.72)+q(`M12 21 14 15 25 3 29 7 17 19ZM21 7 25 11`,1.9),hand:q(`M10 17V7a2 2 0 0 1 4 0v7V4a2 2 0 0 1 4 0v10V7a2 2 0 0 1 4 0v8V10a2 2 0 0 1 4 0v10a9.2 9.2 0 0 1-9.2 9.2q-6 0-9.5-5.3L3 17a2.5 2.5 0 0 1 4-3l3 3`,1.9)+Gn(17.3,21,5,G),gift:K(`M6 14H26V28H6Z`,Bn,.46)+q(`M3 12H29V17H3ZM5 17V28H27V17`,2)+K(`M14 12H18V28H14Z`,G)+q(`M16 12Q14 2 8.8 4C3 6 7 12 16 12Q18 2 23.2 4C29 6 25 12 16 12Z`,2.2,G),map:K(`M12 4 21 8V28L12 24Z`,zn,.45)+q(`M3 8 12 4 21 8 29 4V24L21 28 12 24 3 28ZM12 4V24M21 8V28`,1.9)+Gn(16.5,15,5.5,G),save:q(`M16 4V21M9 14 16 21 23 14M5 20V27H27V20`,2.2)+Hn(16,4,1.7,G),send:K(`M14 18 29 3 19 29Z`,G,.64)+q(`M29 3 3 13 14 18 19 29ZM14 18 29 3`,1.9),globe:K(`M8 22A11 11 0 1 1 24 22Z`,zn,.32)+q(`M8 22A11 11 0 1 1 24 22ZM8 22 5 28H27L24 22`,1.9)+Gn(15,13,7,G)+Hn(21,9,1.2),orbit:q(`M8 18A9 9 0 1 1 11 22M8 15C-6 29 14 23 21 18S34 5 25 9`,1.9)+Gn(6,6,4.3,G)+Hn(24,17,1.8,G)};function lr(e){return`<svg viewBox="0 0 32 32" aria-hidden="true" fill="none" stroke-linecap="round" stroke-linejoin="round">${cr[e]||sr}</svg>`}for(let e of document.querySelectorAll(`[data-icon]`))e.innerHTML=lr(e.dataset.icon);var ur=1e3,dr=1001,fr=1002,pr=1003,mr=1004,hr=1005,gr=1006,_r=1007,vr=1008,yr=1009,br=1010,xr=1011,Sr=1012,Cr=1013,wr=1014,Tr=1015,Er=1016,Dr=1017,Or=1018,kr=1020,Ar=35902,jr=35899,Mr=1021,Nr=1022,Pr=1023,Fr=1026,Ir=1027,Lr=1028,Rr=1029,zr=1030,Br=1031,Vr=1033,Hr=33776,Ur=33777,Wr=33778,Gr=33779,Kr=35840,qr=35841,Jr=35842,Yr=35843,Xr=36196,Zr=37492,Qr=37496,$r=37808,ei=37809,ti=37810,ni=37811,ri=37812,ii=37813,ai=37814,oi=37815,si=37816,ci=37817,li=37818,ui=37819,di=37820,fi=37821,pi=36492,mi=36494,hi=36495,gi=36283,_i=36284,vi=36285,yi=36286,bi=2300,xi=2301,Si=2302,Ci=2400,wi=2401,Ti=2402,Ei=3200,Di=3201,Oi=`srgb`,ki=`srgb-linear`,Ai=`linear`,ji=`srgb`,Mi=7680,Ni=35044,Pi=35048,Fi=2e3,Ii=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},Li=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),Ri=1234567,zi=Math.PI/180,Bi=180/Math.PI;function Vi(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(Li[e&255]+Li[e>>8&255]+Li[e>>16&255]+Li[e>>24&255]+`-`+Li[t&255]+Li[t>>8&255]+`-`+Li[t>>16&15|64]+Li[t>>24&255]+`-`+Li[n&63|128]+Li[n>>8&255]+`-`+Li[n>>16&255]+Li[n>>24&255]+Li[r&255]+Li[r>>8&255]+Li[r>>16&255]+Li[r>>24&255]).toLowerCase()}function Hi(e,t,n){return Math.max(t,Math.min(n,e))}function Ui(e,t){return(e%t+t)%t}function Wi(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)}function Gi(e,t,n){return e===t?0:(n-e)/(t-e)}function Ki(e,t,n){return(1-n)*e+n*t}function qi(e,t,n,r){return Ki(e,t,1-Math.exp(-n*r))}function Ji(e,t=1){return t-Math.abs(Ui(e,t*2)-t)}function Yi(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function Xi(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function Zi(e,t){return e+Math.floor(Math.random()*(t-e+1))}function Qi(e,t){return e+Math.random()*(t-e)}function $i(e){return e*(.5-Math.random())}function ea(e){e!==void 0&&(Ri=e);let t=Ri+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function ta(e){return e*zi}function na(e){return e*Bi}function ra(e){return!(e&e-1)&&e!==0}function ia(e){return 2**Math.ceil(Math.log(e)/Math.LN2)}function aa(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function oa(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:console.warn(`THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}}function sa(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/0xffffffff;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/0x7fffffff,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw Error(`Invalid component type.`)}}function ca(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*0xffffffff);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*0x7fffffff);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw Error(`Invalid component type.`)}}var la={DEG2RAD:zi,RAD2DEG:Bi,generateUUID:Vi,clamp:Hi,euclideanModulo:Ui,mapLinear:Wi,inverseLerp:Gi,lerp:Ki,damp:qi,pingpong:Ji,smoothstep:Yi,smootherstep:Xi,randInt:Zi,randFloat:Qi,randFloatSpread:$i,seededRandom:ea,degToRad:ta,radToDeg:na,isPowerOfTwo:ra,ceilPowerOfTwo:ia,floorPowerOfTwo:aa,setQuaternionFromProperEuler:oa,normalize:ca,denormalize:sa},J=class e{constructor(t=0,n=0){e.prototype.isVector2=!0,this.x=t,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Hi(this.x,e.x,t.x),this.y=Hi(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Hi(this.x,e,t),this.y=Hi(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Hi(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Hi(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ua=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(o===0)e[t+0]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u;else if(o===1)e[t+0]=d,e[t+1]=f,e[t+2]=p,e[t+3]=m;else{if(u!==m||s!==d||c!==f||l!==p){let e=1-o,t=s*d+c*f+l*p+u*m,n=t>=0?1:-1,r=1-t*t;if(r>2**-52){let i=Math.sqrt(r),a=Math.atan2(i,t*n);e=Math.sin(e*a)/i,o=Math.sin(o*a)/i}let i=o*n;if(s=s*e+d*i,c=c*e+f*i,l=l*e+p*i,u=u*e+m*i,e===1-o){let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:console.warn(`THREE.Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Hi(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,i=this._z,a=this._w,o=a*e._w+n*e._x+r*e._y+i*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=i,this;let s=1-o*o;if(s<=2**-52){let e=1-t;return this._w=e*a+t*this._w,this._x=e*n+t*this._x,this._y=e*r+t*this._y,this._z=e*i+t*this._z,this.normalize(),this}let c=Math.sqrt(s),l=Math.atan2(c,o),u=Math.sin((1-t)*l)/c,d=Math.sin(t*l)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=r*u+this._y*d,this._z=i*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Y=class e{constructor(t=0,n=0,r=0){e.prototype.isVector3=!0,this.x=t,this.y=n,this.z=r}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(fa.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(fa.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Hi(this.x,e.x,t.x),this.y=Hi(this.y,e.y,t.y),this.z=Hi(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Hi(this.x,e,t),this.y=Hi(this.y,e,t),this.z=Hi(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Hi(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return da.copy(this).projectOnVector(e),this.sub(da)}reflect(e){return this.sub(da.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Hi(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},da=new Y,fa=new ua,pa=class e{constructor(t,n,r,i,a,o,s,c,l){e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,r,i,a,o,s,c,l)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(ma.makeScale(e,t)),this}rotate(e){return this.premultiply(ma.makeRotation(-e)),this}translate(e,t){return this.premultiply(ma.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ma=new pa;function ha(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function ga(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function _a(){let e=ga(`canvas`);return e.style.display=`block`,e}var va={};function ya(e){e in va||(va[e]=!0,console.warn(e))}function ba(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var xa=new pa().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Sa=new pa().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ca(){let e={enabled:!0,workingColorSpace:ki,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Ta(e.r),e.g=Ta(e.g),e.b=Ta(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Ea(e.r),e.g=Ea(e.g),e.b=Ea(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Ai:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[t].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(t,n){return ya(`THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace().`),e.workingToColorSpace(t,n)},toWorkingColorSpace:function(t,n){return ya(`THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking().`),e.colorSpaceToWorking(t,n)}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[ki]:{primaries:t,whitePoint:r,transfer:Ai,toXYZ:xa,fromXYZ:Sa,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Oi},outputColorSpaceConfig:{drawingBufferColorSpace:Oi}},[Oi]:{primaries:t,whitePoint:r,transfer:ji,toXYZ:xa,fromXYZ:Sa,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Oi}}}),e}var wa=Ca();function Ta(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Ea(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Da,Oa=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Da===void 0&&(Da=ga(`canvas`)),Da.width=e.width,Da.height=e.height;let t=Da.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Da}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=ga(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Ta(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Ta(t[e]/255)*255):t[e]=Ta(t[e]);return{data:t,width:e.width,height:e.height}}return console.warn(`THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},ka=0,Aa=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ka++}),this.uuid=Vi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t===null?e.set(0,0,0):e.set(t.width,t.height,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(ja(r[t].image)):e.push(ja(r[t]))}else e=ja(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function ja(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Oa.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn(`THREE.Texture: Unable to serialize Texture.`),{})}var Ma=0,Na=new Y,Pa=class e extends Ii{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=dr,i=dr,a=gr,o=vr,s=Pr,c=yr,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ma++}),this.uuid=Vi(),this.name=``,this.source=new Aa(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new J(0,0),this.repeat=new J(1,1),this.center=new J(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new pa,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Na).x}get height(){return this.source.getSize(Na).y}get depth(){return this.source.getSize(Na).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ur:e.x-=Math.floor(e.x);break;case dr:e.x=e.x<0?0:1;break;case fr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case ur:e.y-=Math.floor(e.y);break;case dr:e.y=e.y<0?0:1;break;case fr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Pa.DEFAULT_IMAGE=null,Pa.DEFAULT_MAPPING=300,Pa.DEFAULT_ANISOTROPY=1;var Fa=class e{constructor(t=0,n=0,r=0,i=1){e.prototype.isVector4=!0,this.x=t,this.y=n,this.z=r,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Hi(this.x,e.x,t.x),this.y=Hi(this.y,e.y,t.y),this.z=Hi(this.z,e.z,t.z),this.w=Hi(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Hi(this.x,e,t),this.y=Hi(this.y,e,t),this.z=Hi(this.z,e,t),this.w=Hi(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Hi(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ia=class extends Ii{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gr,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Fa(0,0,e,t),this.scissorTest=!1,this.viewport=new Fa(0,0,e,t);let r=new Pa({width:e,height:t,depth:n.depth});this.textures=[];let i=n.count;for(let e=0;e<i;e++)this.textures[e]=r.clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:gr,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Aa(n)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:`dispose`})}},La=class extends Ia{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ra=class extends Pa{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=pr,this.minFilter=pr,this.wrapR=dr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},za=class extends Pa{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=pr,this.minFilter=pr,this.wrapR=dr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ba=class{constructor(e=new Y(1/0,1/0,1/0),t=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ha.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ha.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ha.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,Ha):Ha.fromBufferAttribute(r,t),Ha.applyMatrix4(e.matrixWorld),this.expandByPoint(Ha);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),Ua.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),Ua.copy(e.boundingBox)),Ua.applyMatrix4(e.matrixWorld),this.union(Ua)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ha),Ha.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Xa),Za.subVectors(this.max,Xa),Wa.subVectors(e.a,Xa),Ga.subVectors(e.b,Xa),Ka.subVectors(e.c,Xa),qa.subVectors(Ga,Wa),Ja.subVectors(Ka,Ga),Ya.subVectors(Wa,Ka);let t=[0,-qa.z,qa.y,0,-Ja.z,Ja.y,0,-Ya.z,Ya.y,qa.z,0,-qa.x,Ja.z,0,-Ja.x,Ya.z,0,-Ya.x,-qa.y,qa.x,0,-Ja.y,Ja.x,0,-Ya.y,Ya.x,0];return!eo(t,Wa,Ga,Ka,Za)||(t=[1,0,0,0,1,0,0,0,1],!eo(t,Wa,Ga,Ka,Za))?!1:(Qa.crossVectors(qa,Ja),t=[Qa.x,Qa.y,Qa.z],eo(t,Wa,Ga,Ka,Za))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ha).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ha).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Va[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Va[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Va[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Va[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Va[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Va[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Va[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Va[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Va)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Va=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],Ha=new Y,Ua=new Ba,Wa=new Y,Ga=new Y,Ka=new Y,qa=new Y,Ja=new Y,Ya=new Y,Xa=new Y,Za=new Y,Qa=new Y,$a=new Y;function eo(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){$a.fromArray(e,a);let o=i.x*Math.abs($a.x)+i.y*Math.abs($a.y)+i.z*Math.abs($a.z),s=t.dot($a),c=n.dot($a),l=r.dot($a);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var to=new Ba,no=new Y,ro=new Y,io=class{constructor(e=new Y,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?to.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;no.subVectors(e,this.center);let t=no.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(no,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ro.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(no.copy(e.center).add(ro)),this.expandByPoint(no.copy(e.center).sub(ro))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ao=new Y,oo=new Y,so=new Y,co=new Y,lo=new Y,uo=new Y,fo=new Y,po=class{constructor(e=new Y,t=new Y(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ao)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ao.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ao.copy(this.origin).addScaledVector(this.direction,t),ao.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){oo.copy(e).add(t).multiplyScalar(.5),so.copy(t).sub(e).normalize(),co.copy(this.origin).sub(oo);let i=e.distanceTo(t)*.5,a=-this.direction.dot(so),o=co.dot(this.direction),s=-co.dot(so),c=co.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(oo).addScaledVector(so,d),f}intersectSphere(e,t){ao.subVectors(e.center,this.origin);let n=ao.dot(this.direction),r=ao.dot(ao)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ao)!==null}intersectTriangle(e,t,n,r,i){lo.subVectors(t,e),uo.subVectors(n,e),fo.crossVectors(lo,uo);let a=this.direction.dot(fo),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;co.subVectors(this.origin,e);let s=o*this.direction.dot(uo.crossVectors(co,uo));if(s<0)return null;let c=o*this.direction.dot(lo.cross(co));if(c<0||s+c>a)return null;let l=-o*co.dot(fo);return l<0?null:this.at(l/a,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},mo=class e{constructor(t,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g){e.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/ho.setFromMatrixColumn(e,0).length(),i=1/ho.setFromMatrixColumn(e,1).length(),a=1/ho.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(_o,e,vo)}lookAt(e,t,n){let r=this.elements;return xo.subVectors(e,t),xo.lengthSq()===0&&(xo.z=1),xo.normalize(),yo.crossVectors(n,xo),yo.lengthSq()===0&&(Math.abs(n.z)===1?xo.x+=1e-4:xo.z+=1e-4,xo.normalize(),yo.crossVectors(n,xo)),yo.normalize(),bo.crossVectors(xo,yo),r[0]=yo.x,r[4]=bo.x,r[8]=xo.x,r[1]=yo.y,r[5]=bo.y,r[9]=xo.y,r[2]=yo.z,r[6]=bo.z,r[10]=xo.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],F=r[11],I=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*F,i[12]=a*w+o*O+s*M+c*I,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*F,i[13]=l*w+u*O+d*M+f*I,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*F,i[14]=p*w+m*O+h*M+g*I,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*F,i[15]=_*w+v*O+y*M+b*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15];return p*(+i*s*u-r*c*u-i*o*d+n*c*d+r*o*f-n*s*f)+m*(+t*s*f-t*c*d+i*a*d-r*a*f+r*c*l-i*s*l)+h*(+t*c*u-t*o*f-i*a*u+n*a*f+i*o*l-n*c*l)+g*(-r*o*l-t*s*u+t*o*d+r*a*u-n*a*d+n*s*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=u*h*c-m*d*c+m*s*f-o*h*f-u*s*g+o*d*g,v=p*d*c-l*h*c-p*s*f+a*h*f+l*s*g-a*d*g,y=l*m*c-p*u*c+p*o*f-a*m*f-l*o*g+a*u*g,b=p*u*s-l*m*s-p*o*d+a*m*d+l*o*h-a*u*h,x=t*_+n*v+r*y+i*b;if(x===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/x;return e[0]=_*S,e[1]=(m*d*i-u*h*i-m*r*f+n*h*f+u*r*g-n*d*g)*S,e[2]=(o*h*i-m*s*i+m*r*c-n*h*c-o*r*g+n*s*g)*S,e[3]=(u*s*i-o*d*i-u*r*c+n*d*c+o*r*f-n*s*f)*S,e[4]=v*S,e[5]=(l*h*i-p*d*i+p*r*f-t*h*f-l*r*g+t*d*g)*S,e[6]=(p*s*i-a*h*i-p*r*c+t*h*c+a*r*g-t*s*g)*S,e[7]=(a*d*i-l*s*i+l*r*c-t*d*c-a*r*f+t*s*f)*S,e[8]=y*S,e[9]=(p*u*i-l*m*i-p*n*f+t*m*f+l*n*g-t*u*g)*S,e[10]=(a*m*i-p*o*i+p*n*c-t*m*c-a*n*g+t*o*g)*S,e[11]=(l*o*i-a*u*i-l*n*c+t*u*c+a*n*f-t*o*f)*S,e[12]=b*S,e[13]=(l*m*r-p*u*r+p*n*d-t*m*d-l*n*h+t*u*h)*S,e[14]=(p*o*r-a*m*r-p*n*s+t*m*s+a*n*h-t*o*h)*S,e[15]=(a*u*r-l*o*r+l*n*s-t*u*s-a*n*d+t*o*d)*S,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,i=ho.set(r[0],r[1],r[2]).length(),a=ho.set(r[4],r[5],r[6]).length(),o=ho.set(r[8],r[9],r[10]).length();this.determinant()<0&&(i=-i),e.x=r[12],e.y=r[13],e.z=r[14],go.copy(this);let s=1/i,c=1/a,l=1/o;return go.elements[0]*=s,go.elements[1]*=s,go.elements[2]*=s,go.elements[4]*=c,go.elements[5]*=c,go.elements[6]*=c,go.elements[8]*=l,go.elements[9]*=l,go.elements[10]*=l,t.setFromRotationMatrix(go),n.x=i,n.y=a,n.z=o,this}makePerspective(e,t,n,r,i,a,o=Fi,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Fi,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ho=new Y,go=new mo,_o=new Y(0,0,0),vo=new Y(1,1,1),yo=new Y,bo=new Y,xo=new Y,So=new mo,Co=new ua,wo=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(Hi(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-Hi(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(Hi(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-Hi(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(Hi(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-Hi(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:console.warn(`THREE.Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return So.makeRotationFromQuaternion(e),this.setFromRotationMatrix(So,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Co.setFromEuler(this),this.setFromQuaternion(Co,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};wo.DEFAULT_ORDER=`XYZ`;var To=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Eo=0,Do=new Y,Oo=new ua,ko=new mo,Ao=new Y,jo=new Y,Mo=new Y,No=new ua,Po=new Y(1,0,0),Fo=new Y(0,1,0),Io=new Y(0,0,1),Lo={type:`added`},Ro={type:`removed`},zo={type:`childadded`,child:null},Bo={type:`childremoved`,child:null},Vo=class e extends Ii{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Eo++}),this.uuid=Vi(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new Y,n=new wo,r=new ua,i=new Y(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new mo},normalMatrix:{value:new pa}}),this.matrix=new mo,this.matrixWorld=new mo,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new To,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Oo.setFromAxisAngle(e,t),this.quaternion.multiply(Oo),this}rotateOnWorldAxis(e,t){return Oo.setFromAxisAngle(e,t),this.quaternion.premultiply(Oo),this}rotateX(e){return this.rotateOnAxis(Po,e)}rotateY(e){return this.rotateOnAxis(Fo,e)}rotateZ(e){return this.rotateOnAxis(Io,e)}translateOnAxis(e,t){return Do.copy(e).applyQuaternion(this.quaternion),this.position.add(Do.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Po,e)}translateY(e){return this.translateOnAxis(Fo,e)}translateZ(e){return this.translateOnAxis(Io,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ko.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ao.copy(e):Ao.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),jo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ko.lookAt(jo,Ao,this.up):ko.lookAt(Ao,jo,this.up),this.quaternion.setFromRotationMatrix(ko),r&&(ko.extractRotation(r.matrixWorld),Oo.setFromRotationMatrix(ko),this.quaternion.premultiply(Oo.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(console.error(`THREE.Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Lo),zo.child=e,this.dispatchEvent(zo),zo.child=null):console.error(`THREE.Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ro),Bo.child=e,this.dispatchEvent(Bo),Bo.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ko.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ko.multiply(e.parent.matrixWorld)),e.applyMatrix4(ko),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Lo),zo.child=e,this.dispatchEvent(zo),zo.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jo,e,Mo),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jo,No,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let e=this.children;for(let t=0,n=e.length;t<n;t++)e[t].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==``&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}};Vo.DEFAULT_UP=new Y(0,1,0),Vo.DEFAULT_MATRIX_AUTO_UPDATE=!0,Vo.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ho=new Y,Uo=new Y,Wo=new Y,Go=new Y,Ko=new Y,qo=new Y,Jo=new Y,Yo=new Y,Xo=new Y,Zo=new Y,Qo=new Fa,$o=new Fa,es=new Fa,ts=class e{constructor(e=new Y,t=new Y,n=new Y){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Ho.subVectors(e,t),r.cross(Ho);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Ho.subVectors(r,t),Uo.subVectors(n,t),Wo.subVectors(e,t);let a=Ho.dot(Ho),o=Ho.dot(Uo),s=Ho.dot(Wo),c=Uo.dot(Uo),l=Uo.dot(Wo),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Go)!==null&&Go.x>=0&&Go.y>=0&&Go.x+Go.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Go)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Go.x),s.addScaledVector(a,Go.y),s.addScaledVector(o,Go.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Qo.setScalar(0),$o.setScalar(0),es.setScalar(0),Qo.fromBufferAttribute(e,t),$o.fromBufferAttribute(e,n),es.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Qo,i.x),a.addScaledVector($o,i.y),a.addScaledVector(es,i.z),a}static isFrontFacing(e,t,n,r){return Ho.subVectors(n,t),Uo.subVectors(e,t),Ho.cross(Uo).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ho.subVectors(this.c,this.b),Uo.subVectors(this.a,this.b),Ho.cross(Uo).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Ko.subVectors(r,n),qo.subVectors(i,n),Yo.subVectors(e,n);let s=Ko.dot(Yo),c=qo.dot(Yo);if(s<=0&&c<=0)return t.copy(n);Xo.subVectors(e,r);let l=Ko.dot(Xo),u=qo.dot(Xo);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0)return a=s/(s-l),t.copy(n).addScaledVector(Ko,a);Zo.subVectors(e,i);let f=Ko.dot(Zo),p=qo.dot(Zo);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(qo,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Jo.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Jo,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Ko,a).addScaledVector(qo,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ns={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},rs={h:0,s:0,l:0},is={h:0,s:0,l:0};function as(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var X=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Oi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,wa.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=wa.workingColorSpace){return this.r=e,this.g=t,this.b=n,wa.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=wa.workingColorSpace){if(e=Ui(e,1),t=Hi(t,0,1),n=Hi(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=as(i,r,e+1/3),this.g=as(i,r,e),this.b=as(i,r,e-1/3)}return wa.colorSpaceToWorking(this,r),this}setStyle(e,t=Oi){function n(t){t!==void 0&&parseFloat(t)<1&&console.warn(`THREE.Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseInt(i[1],10))/100,Math.min(100,parseInt(i[2],10))/100,Math.min(100,parseInt(i[3],10))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:console.warn(`THREE.Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);console.warn(`THREE.Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Oi){let n=ns[e.toLowerCase()];return n===void 0?console.warn(`THREE.Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ta(e.r),this.g=Ta(e.g),this.b=Ta(e.b),this}copyLinearToSRGB(e){return this.r=Ea(e.r),this.g=Ea(e.g),this.b=Ea(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Oi){return wa.workingToColorSpace(os.copy(this),e),Math.round(Hi(os.r*255,0,255))*65536+Math.round(Hi(os.g*255,0,255))*256+Math.round(Hi(os.b*255,0,255))}getHexString(e=Oi){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=wa.workingColorSpace){wa.workingToColorSpace(os.copy(this),t);let n=os.r,r=os.g,i=os.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=wa.workingColorSpace){return wa.workingToColorSpace(os.copy(this),t),e.r=os.r,e.g=os.g,e.b=os.b,e}getStyle(e=Oi){wa.workingToColorSpace(os.copy(this),e);let t=os.r,n=os.g,r=os.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(rs),this.setHSL(rs.h+e,rs.s+t,rs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(rs),e.getHSL(is);let n=Ki(rs.h,is.h,t),r=Ki(rs.s,is.s,t),i=Ki(rs.l,is.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},os=new X;X.NAMES=ns;var ss=0,cs=class extends Ii{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ss++}),this.uuid=Vi(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new X(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Mi,this.stencilZFail=Mi,this.stencilZPass=Mi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,this.name!==``&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==7680&&(n.stencilFail=this.stencilFail),this.stencilZFail!==7680&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==7680&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==`round`&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==`round`&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},ls=class extends cs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new X(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wo,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},us=new Y,ds=new J,fs=0,ps=class{constructor(e,t,n=!1){if(Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:fs++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Ni,this.updateRanges=[],this.gpuType=Tr,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ds.fromBufferAttribute(this,t),ds.applyMatrix3(e),this.setXY(t,ds.x,ds.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)us.fromBufferAttribute(this,t),us.applyMatrix3(e),this.setXYZ(t,us.x,us.y,us.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)us.fromBufferAttribute(this,t),us.applyMatrix4(e),this.setXYZ(t,us.x,us.y,us.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)us.fromBufferAttribute(this,t),us.applyNormalMatrix(e),this.setXYZ(t,us.x,us.y,us.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)us.fromBufferAttribute(this,t),us.transformDirection(e),this.setXYZ(t,us.x,us.y,us.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=sa(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ca(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=sa(t,this.array)),t}setX(e,t){return this.normalized&&(t=ca(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=sa(t,this.array)),t}setY(e,t){return this.normalized&&(t=ca(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=sa(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ca(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=sa(t,this.array)),t}setW(e,t){return this.normalized&&(t=ca(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ca(t,this.array),n=ca(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=ca(t,this.array),n=ca(n,this.array),r=ca(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=ca(t,this.array),n=ca(n,this.array),r=ca(r,this.array),i=ca(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==``&&(e.name=this.name),this.usage!==35044&&(e.usage=this.usage),e}},ms=class extends ps{constructor(e,t,n){super(new Uint16Array(e),t,n)}},hs=class extends ps{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Z=class extends ps{constructor(e,t,n){super(new Float32Array(e),t,n)}},gs=0,_s=new mo,vs=new Vo,ys=new Y,bs=new Ba,xs=new Ba,Ss=new Y,Cs=class e extends Ii{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gs++}),this.uuid=Vi(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(ha(e)?hs:ms)(e,1):e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new pa().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return _s.makeRotationFromQuaternion(e),this.applyMatrix4(_s),this}rotateX(e){return _s.makeRotationX(e),this.applyMatrix4(_s),this}rotateY(e){return _s.makeRotationY(e),this.applyMatrix4(_s),this}rotateZ(e){return _s.makeRotationZ(e),this.applyMatrix4(_s),this}translate(e,t,n){return _s.makeTranslation(e,t,n),this.applyMatrix4(_s),this}scale(e,t,n){return _s.makeScale(e,t,n),this.applyMatrix4(_s),this}lookAt(e){return vs.lookAt(e),vs.updateMatrix(),this.applyMatrix4(vs.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ys).negate(),this.translate(ys.x,ys.y,ys.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new Z(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&console.warn(`THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ba);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)console.error(`THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];bs.setFromBufferAttribute(n),this.morphTargetsRelative?(Ss.addVectors(this.boundingBox.min,bs.min),this.boundingBox.expandByPoint(Ss),Ss.addVectors(this.boundingBox.max,bs.max),this.boundingBox.expandByPoint(Ss)):(this.boundingBox.expandByPoint(bs.min),this.boundingBox.expandByPoint(bs.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error(`THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new io);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)console.error(`THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new Y,1/0);else if(e){let n=this.boundingSphere.center;if(bs.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];xs.setFromBufferAttribute(n),this.morphTargetsRelative?(Ss.addVectors(bs.min,xs.min),bs.expandByPoint(Ss),Ss.addVectors(bs.max,xs.max),bs.expandByPoint(Ss)):(bs.expandByPoint(xs.min),bs.expandByPoint(xs.max))}bs.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)Ss.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(Ss));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)Ss.fromBufferAttribute(a,t),o&&(ys.fromBufferAttribute(e,t),Ss.add(ys)),r=Math.max(r,n.distanceToSquared(Ss))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error(`THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error(`THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv;this.hasAttribute(`tangent`)===!1&&this.setAttribute(`tangent`,new ps(new Float32Array(4*n.count),4));let a=this.getAttribute(`tangent`),o=[],s=[];for(let e=0;e<n.count;e++)o[e]=new Y,s[e]=new Y;let c=new Y,l=new Y,u=new Y,d=new J,f=new J,p=new J,m=new Y,h=new Y;function g(e,t,r){c.fromBufferAttribute(n,e),l.fromBufferAttribute(n,t),u.fromBufferAttribute(n,r),d.fromBufferAttribute(i,e),f.fromBufferAttribute(i,t),p.fromBufferAttribute(i,r),l.sub(c),u.sub(c),f.sub(d),p.sub(d);let a=1/(f.x*p.y-p.x*f.y);isFinite(a)&&(m.copy(l).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(a),h.copy(u).multiplyScalar(f.x).addScaledVector(l,-p.x).multiplyScalar(a),o[e].add(m),o[t].add(m),o[r].add(m),s[e].add(h),s[t].add(h),s[r].add(h))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)g(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let v=new Y,y=new Y,b=new Y,x=new Y;function S(e){b.fromBufferAttribute(r,e),x.copy(b);let t=o[e];v.copy(t),v.sub(b.multiplyScalar(b.dot(t))).normalize(),y.crossVectors(x,t);let n=y.dot(s[e])<0?-1:1;a.setXYZW(e,v.x,v.y,v.z,n)}for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)S(e.getX(t+0)),S(e.getX(t+1)),S(e.getX(t+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0)n=new ps(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new Y,i=new Y,a=new Y,o=new Y,s=new Y,c=new Y,l=new Y,u=new Y;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ss.fromBufferAttribute(e,t),Ss.normalize(),e.setXYZ(t,Ss.x,Ss.y,Ss.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new ps(a,r,i)}if(this.index===null)return console.warn(`THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.type,this.name!==``&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:`dispose`})}},ws=new mo,Ts=new po,Es=new io,Ds=new Y,Os=new Y,ks=new Y,As=new Y,js=new Y,Ms=new Y,Ns=new Y,Ps=new Y,Fs=class extends Vo{constructor(e=new Cs,t=new ls){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){Ms.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(js.fromBufferAttribute(s,e),a?Ms.addScaledVector(js,r):Ms.addScaledVector(js.sub(t),r))}t.add(Ms)}return t}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Es.copy(n.boundingSphere),Es.applyMatrix4(i),Ts.copy(e.ray).recast(e.near),Es.containsPoint(Ts.origin)===!1&&(Ts.intersectSphere(Es,Ds)===null||Ts.origin.distanceToSquared(Ds)>(e.far-e.near)**2)||(ws.copy(i).invert(),Ts.copy(e.ray).applyMatrix4(ws),(n.boundingBox===null||Ts.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Ts)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=Ls(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=Ls(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=Ls(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=Ls(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function Is(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;Ps.copy(s),Ps.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(Ps);return l<n.near||l>n.far?null:{distance:l,point:Ps.clone(),object:e}}function Ls(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,Os),e.getVertexPosition(c,ks),e.getVertexPosition(l,As);let u=Is(e,t,n,r,Os,ks,As,Ns);if(u){let e=new Y;ts.getBarycoord(Ns,Os,ks,As,e),i&&(u.uv=ts.getInterpolatedAttribute(i,s,c,l,e,new J)),a&&(u.uv1=ts.getInterpolatedAttribute(a,s,c,l,e,new J)),o&&(u.normal=ts.getInterpolatedAttribute(o,s,c,l,e,new Y),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new Y,materialIndex:0};ts.getNormal(Os,ks,As,t.normal),u.face=t,u.barycoord=e}return u}var Rs=class e extends Cs{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new Z(c,3)),this.setAttribute(`normal`,new Z(l,3)),this.setAttribute(`uv`,new Z(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new Y;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function zs(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone():Array.isArray(i)?t[n][r]=i.slice():t[n][r]=i}}return t}function Bs(e){let t={};for(let n=0;n<e.length;n++){let r=zs(e[n]);for(let e in r)t[e]=r[e]}return t}function Vs(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Hs(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:wa.workingColorSpace}var Us={clone:zs,merge:Bs},Ws=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Gs=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ks=class extends cs{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ws,this.fragmentShader=Gs,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=zs(e.uniforms),this.uniformsGroups=Vs(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},qs=class extends Vo{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new mo,this.projectionMatrix=new mo,this.projectionMatrixInverse=new mo,this.coordinateSystem=Fi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Js=new Y,Ys=new J,Xs=new J,Zs=class extends qs{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Bi*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(zi*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Bi*2*Math.atan(Math.tan(zi*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Js.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Js.x,Js.y).multiplyScalar(-e/Js.z),Js.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Js.x,Js.y).multiplyScalar(-e/Js.z)}getViewSize(e,t){return this.getViewBounds(e,Ys,Xs),t.subVectors(Xs,Ys)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(zi*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Qs=-90,$s=1,ec=class extends Vo{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Zs(Qs,$s,e,t);r.layers=this.layers,this.add(r);let i=new Zs(Qs,$s,e,t);i.layers=this.layers,this.add(i);let a=new Zs(Qs,$s,e,t);a.layers=this.layers,this.add(a);let o=new Zs(Qs,$s,e,t);o.layers=this.layers,this.add(o);let s=new Zs(Qs,$s,e,t);s.layers=this.layers,this.add(s);let c=new Zs(Qs,$s,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,i),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,s),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=m,e.setRenderTarget(n,5,r),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},tc=class extends Pa{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},nc=class extends La{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new tc(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Rs(5,5,5),i=new Ks({name:`CubemapFromEquirect`,uniforms:zs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new Fs(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=gr),new ec(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},rc=class extends Vo{constructor(){super(),this.isGroup=!0,this.type=`Group`}},ic={type:`move`},ac=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new rc,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new rc,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new rc,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.rotation,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ic)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new rc;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},oc=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new X(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},sc=class extends Vo{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wo,this.environmentIntensity=1,this.environmentRotation=new wo,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},cc=class extends Pa{constructor(e=null,t=1,n=1,r,i,a,o,s,c=pr,l=pr,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},lc=class extends ps{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},uc=new mo,dc=new mo,fc=[],pc=new Ba,mc=new mo,hc=new Fs,gc=new io,_c=class extends Fs{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new lc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,mc)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ba),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,uc),pc.copy(e.boundingBox).applyMatrix4(uc),this.boundingBox.union(pc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new io),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,uc),gc.copy(e.boundingSphere).applyMatrix4(uc),this.boundingSphere.union(gc)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(hc.geometry=this.geometry,hc.material=this.material,hc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),gc.copy(this.boundingSphere),gc.applyMatrix4(n),e.ray.intersectsSphere(gc)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,uc),dc.multiplyMatrices(n,uc),hc.matrixWorld=dc,hc.raycast(e,fc);for(let e=0,n=fc.length;e<n;e++){let n=fc[e];n.instanceId=i,n.object=this,t.push(n)}fc.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new lc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new cc(new Float32Array(r*this.count),r,this.count,Lr,Tr));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;i[s]=o,i.set(n,s+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:`dispose`}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},vc=new Y,yc=new Y,bc=new pa,xc=class{constructor(e=new Y(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=vc.subVectors(n,t).cross(yc.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(vc),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let i=-(e.start.dot(this.normal)+this.constant)/r;return i<0||i>1?null:t.copy(e.start).addScaledVector(n,i)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||bc.getNormalMatrix(e),r=this.coplanarPoint(vc).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Sc=new io,Cc=new J(.5,.5),wc=new Y,Tc=class{constructor(e=new xc,t=new xc,n=new xc,r=new xc,i=new xc,a=new xc){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Fi,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Sc.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Sc.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Sc)}intersectsSprite(e){return Sc.center.set(0,0,0),Sc.radius=.7071067811865476+Cc.distanceTo(e.center),Sc.applyMatrix4(e.matrixWorld),this.intersectsSphere(Sc)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(wc.x=r.normal.x>0?e.max.x:e.min.x,wc.y=r.normal.y>0?e.max.y:e.min.y,wc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(wc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ec=class extends cs{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new X(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Dc=new Y,Oc=new Y,kc=new mo,Ac=new po,jc=new io,Mc=new Y,Nc=new Y,Pc=class extends Vo{constructor(e=new Cs,t=new Ec){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)Dc.fromBufferAttribute(t,e-1),Oc.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=Dc.distanceTo(Oc);e.setAttribute(`lineDistance`,new Z(n,1))}else console.warn(`THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),jc.copy(n.boundingSphere),jc.applyMatrix4(r),jc.radius+=i,e.ray.intersectsSphere(jc)===!1)return;kc.copy(r).invert(),Ac.copy(e.ray).applyMatrix4(kc);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=Fc(this,e,Ac,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=Fc(this,e,Ac,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=Fc(this,e,Ac,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=Fc(this,e,Ac,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Fc(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(Dc.fromBufferAttribute(s,i),Oc.fromBufferAttribute(s,a),n.distanceSqToSegment(Dc,Oc,Mc,Nc)>r)return;Mc.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(Mc);if(!(c<t.near||c>t.far))return{distance:c,point:Nc.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var Ic=class extends cs{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new X(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Lc=new mo,Rc=new po,zc=new io,Bc=new Y,Vc=class extends Vo{constructor(e=new Cs,t=new Ic){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),zc.copy(n.boundingSphere),zc.applyMatrix4(r),zc.radius+=i,e.ray.intersectsSphere(zc)===!1)return;Lc.copy(r).invert(),Rc.copy(e.ray).applyMatrix4(Lc);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);Bc.fromBufferAttribute(l,n),Hc(Bc,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)Bc.fromBufferAttribute(l,a),Hc(Bc,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Hc(e,t,n,r,i,a,o){let s=Rc.distanceSqToPoint(e);if(s<n){let n=new Y;Rc.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Uc=class extends Pa{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Wc=class extends Pa{constructor(e,t,n=wr,r,i,a,o=pr,s=pr,c,l=Fr,u=1){if(l!==1026&&l!==1027)throw Error(`DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Aa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Gc=class extends Pa{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Kc=class e extends Cs{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new Z(u,3)),this.setAttribute(`normal`,new Z(d,3)),this.setAttribute(`uv`,new Z(f,2));function _(){let a=new Y,_=new Y,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new J,m=new Y,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},qc=class e extends Kc{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Jc=class e extends Cs{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new Z(i,3)),this.setAttribute(`normal`,new Z(i.slice(),3)),this.setAttribute(`uv`,new Z(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new Y,r=new Y,i=new Y;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new Y;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new Y;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new Y,t=new Y,n=new Y,r=new Y,o=new J,s=new J,c=new J;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.details)}},Yc=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn(`THREE.Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new J:new Y);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new Y,r=[],i=[],a=[],o=new Y,s=new mo;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new Y)}i[0]=new Y,a[0]=new Y;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(Hi(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(Hi(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Xc=class extends Yc{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new J){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Zc=class extends Xc{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function Qc(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var $c=new Y,el=new Qc,tl=new Qc,nl=new Qc,rl=class extends Yc{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new Y){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1);let c,l;this.closed||o>0?c=r[(o-1)%i]:($c.subVectors(r[0],r[1]).add(r[0]),c=$c);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:($c.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=$c),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),el.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),tl.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),nl.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(el.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),tl.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),nl.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(el.calc(s),tl.calc(s),nl.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new Y().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function il(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function al(e,t){let n=1-e;return n*n*t}function ol(e,t){return 2*(1-e)*e*t}function sl(e,t){return e*e*t}function cl(e,t,n,r){return al(e,t)+ol(e,n)+sl(e,r)}function ll(e,t){let n=1-e;return n*n*n*t}function ul(e,t){let n=1-e;return 3*n*n*e*t}function dl(e,t){return 3*(1-e)*e*e*t}function fl(e,t){return e*e*e*t}function pl(e,t,n,r,i){return ll(e,t)+ul(e,n)+dl(e,r)+fl(e,i)}var ml=class extends Yc{constructor(e=new J,t=new J,n=new J,r=new J){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new J){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(pl(e,r.x,i.x,a.x,o.x),pl(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},hl=class extends Yc{constructor(e=new Y,t=new Y,n=new Y,r=new Y){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new Y){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(pl(e,r.x,i.x,a.x,o.x),pl(e,r.y,i.y,a.y,o.y),pl(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},gl=class extends Yc{constructor(e=new J,t=new J){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new J){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new J){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_l=class extends Yc{constructor(e=new Y,t=new Y){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new Y){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Y){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vl=class extends Yc{constructor(e=new J,t=new J,n=new J){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new J){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(cl(e,r.x,i.x,a.x),cl(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},yl=class extends Yc{constructor(e=new Y,t=new Y,n=new Y){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Y){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(cl(e,r.x,i.x,a.x),cl(e,r.y,i.y,a.y),cl(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bl=class extends Yc{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new J){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(il(o,s.x,c.x,l.x,u.x),il(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new J().fromArray(n))}return this}},xl=Object.freeze({__proto__:null,ArcCurve:Zc,CatmullRomCurve3:rl,CubicBezierCurve:ml,CubicBezierCurve3:hl,EllipseCurve:Xc,LineCurve:gl,LineCurve3:_l,QuadraticBezierCurve:vl,QuadraticBezierCurve3:yl,SplineCurve:bl}),Sl=class extends Yc{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new xl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new xl[n.type]().fromJSON(n))}return this}},Cl=class extends Sl{constructor(e){super(),this.type=`Path`,this.currentPoint=new J,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new gl(this.currentPoint.clone(),new J(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new vl(this.currentPoint.clone(),new J(e,t),new J(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new ml(this.currentPoint.clone(),new J(e,t),new J(n,r),new J(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new bl([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new Xc(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},wl=class extends Cl{constructor(e){super(e),this.uuid=Vi(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new Cl().fromJSON(n))}return this}};function Tl(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=El(e,0,i,n,!0),o=[];if(!a||a.next===a.prev)return o;let s,c,l;if(r&&(a=Nl(e,t,a,n)),e.length>80*n){s=1/0,c=1/0;let t=-1/0,r=-1/0;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return Ol(a,o,n,s,c,l,0),o}function El(e,t,n,r,i){let a;if(i===ru(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=eu(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=eu(i/r|0,e[i],e[i+1],a);return a&&Kl(a,a.next)&&(tu(a),a=a.next),a}function Dl(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(Kl(n,n.next)||Gl(n.prev,n,n.next)===0)){if(tu(n),n=t=n.prev,n===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function Ol(e,t,n,r,i,a,o){if(!e)return;!o&&a&&Rl(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?Al(e,r,i,a):kl(e))t.push(c.i,e.i,l.i),tu(e),e=l.next,s=l.next;else if(e=l,e===s){o?o===1?(e=jl(Dl(e),t),Ol(e,t,n,r,i,a,2)):o===2&&Ml(e,t,n,r,i,a):Ol(Dl(e),t,n,r,i,a,1);break}}}function kl(e){let t=e.prev,n=e,r=e.next;if(Gl(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&Ul(i,s,a,c,o,l,m.x,m.y)&&Gl(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Al(e,t,n,r){let i=e.prev,a=e,o=e.next;if(Gl(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=Bl(p,m,t,n,r),v=Bl(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Ul(s,u,c,d,l,f,y.x,y.y)&&Gl(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&Ul(s,u,c,d,l,f,b.x,b.y)&&Gl(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Ul(s,u,c,d,l,f,y.x,y.y)&&Gl(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&Ul(s,u,c,d,l,f,b.x,b.y)&&Gl(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function jl(e,t){let n=e;do{let r=n.prev,i=n.next.next;!Kl(r,i)&&ql(r,n,n.next,i)&&Zl(r,i)&&Zl(i,r)&&(t.push(r.i,n.i,i.i),tu(n),tu(n.next),n=e=i),n=n.next}while(n!==e);return Dl(n)}function Ml(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&Wl(o,e)){let s=$l(o,e);o=Dl(o,o.next),s=Dl(s,s.next),Ol(o,t,n,r,i,a,0),Ol(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function Nl(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=El(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(Vl(o))}i.sort(Pl);for(let e=0;e<i.length;e++)n=Fl(i[e],n);return n}function Pl(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y,n===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x))),n}function Fl(e,t){let n=Il(e,t);if(!n)return t;let r=$l(n,e);return Dl(r,r.next),Dl(n,n.next)}function Il(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(Kl(e,n))return n;do{if(Kl(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&Hl(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);Zl(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&Ll(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function Ll(e,t){return Gl(e.prev,e,t.prev)<0&&Gl(t.next,e,e.next)<0}function Rl(e,t,n,r){let i=e;do i.z===0&&(i.z=Bl(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,zl(i)}function zl(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ,o);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function Bl(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function Vl(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function Hl(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function Ul(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&Hl(e,t,n,r,i,a,o,s)}function Wl(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!Xl(e,t)&&(Zl(e,t)&&Zl(t,e)&&Ql(e,t)&&(Gl(e.prev,e,t.prev)||Gl(e,t.prev,t))||Kl(e,t)&&Gl(e.prev,e,e.next)>0&&Gl(t.prev,t,t.next)>0)}function Gl(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function Kl(e,t){return e.x===t.x&&e.y===t.y}function ql(e,t,n,r){let i=Yl(Gl(e,t,n)),a=Yl(Gl(e,t,r)),o=Yl(Gl(n,r,e)),s=Yl(Gl(n,r,t));return!!(i!==a&&o!==s||i===0&&Jl(e,n,t)||a===0&&Jl(e,r,t)||o===0&&Jl(n,e,r)||s===0&&Jl(n,t,r))}function Jl(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function Yl(e){return e>0?1:e<0?-1:0}function Xl(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&ql(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function Zl(e,t){return Gl(e.prev,e,e.next)<0?Gl(e,t,e.next)>=0&&Gl(e,e.prev,t)>=0:Gl(e,t,e.prev)<0||Gl(e,e.next,t)<0}function Ql(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function $l(e,t){let n=nu(e.i,e.x,e.y),r=nu(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function eu(e,t,n,r){let i=nu(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function tu(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function nu(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ru(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var iu=class{static triangulate(e,t,n=2){return Tl(e,t,n)}},au=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];ou(e),su(n,e);let a=e.length;t.forEach(ou);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,su(n,t[e]);let o=iu.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function ou(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function su(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var cu=class e extends Cs{constructor(e=new wl([new J(.5,.5),new J(-.5,.5),new J(-.5,-.5),new J(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new Z(r,3)),this.setAttribute(`uv`,new Z(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?lu:t.UVGenerator,g,_=!1,v,y,b,x;m&&(g=m.getSpacedPoints(s),_=!0,l=!1,v=m.computeFrenetFrames(s,!1),y=new Y,b=new Y,x=new Y),l||(p=0,u=0,d=0,f=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;if(!au.isClockWise(C)){C=C.reverse();for(let e=0,t=w.length;e<t;e++){let t=w[e];au.isClockWise(t)&&(w[e]=t.reverse())}}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||console.error(`THREE.ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new J(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new J(r/a,i/a)}let j=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(D[e],D[n],D[r]);let M=[],N,P=j.concat();for(let e=0,t=E;e<t;e++){let t=w[e];N=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),N[e]=A(t[e],t[r],t[i]);M.push(N),P=P.concat(N)}let F;if(p===0)F=au.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],j[t],a);L(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];N=M[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],N[e],a);L(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}F=au.triangulateShape(e,t)}let I=F.length,ee=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],P[e],ee):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),L(x.x,x.y,x.z)):L(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],P[t],ee):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),L(x.x,x.y,x.z)):L(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],j[e],r);L(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];N=M[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],N[e],r);_?L(i.x,i.y+g[s-1].y,g[s-1].x+n):L(i.x,i.y,c+n)}}}te(),ne();function te(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<I;e++){let n=F[e];ie(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<I;e++){let n=F[e];ie(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<I;e++){let t=F[e];ie(t[2],t[1],t[0])}for(let e=0;e<I;e++){let t=F[e];ie(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)}function ne(){let e=r.length/3,t=0;re(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];re(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}function re(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);R(t+r+n,t+i+n,t+i+a,t+r+a)}}}function L(e,t,n){a.push(e),a.push(t),a.push(n)}function ie(e,t,i){z(e),z(t),z(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);ae(o[0]),ae(o[1]),ae(o[2])}function R(e,t,i,a){z(e),z(t),z(a),z(t),z(i),z(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);ae(s[0]),ae(s[1]),ae(s[3]),ae(s[1]),ae(s[2]),ae(s[3])}function z(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function ae(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return uu(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new xl[i.type]().fromJSON(i)),new e(r,t.options)}},lu={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new J(a,o),new J(s,c),new J(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new J(o,1-c),new J(l,1-d),new J(f,1-m),new J(h,1-_)]:[new J(s,1-c),new J(u,1-d),new J(p,1-m),new J(g,1-_)]}};function uu(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var du=class e extends Jc{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},fu=class e extends Cs{constructor(e=[new J(0,-.5),new J(.5,0),new J(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=Hi(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new Y,d=new J,f=new Y,p=new Y,m=new Y,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new Z(a,3)),this.setAttribute(`uv`,new Z(o,2)),this.setAttribute(`normal`,new Z(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},pu=class e extends Cs{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new Z(p,3)),this.setAttribute(`normal`,new Z(m,3)),this.setAttribute(`uv`,new Z(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},mu=class e extends Cs{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new Y,p=new J;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new Z(s,3)),this.setAttribute(`normal`,new Z(c,3)),this.setAttribute(`uv`,new Z(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},hu=class e extends Cs{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new Y,d=new Y,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=0;f===0&&a===0?v=.5/t:f===n&&s===Math.PI&&(v=-.5/t);for(let n=0;n<=t;n++){let s=n/t;u.x=-e*Math.cos(r+s*i)*Math.sin(a+_*o),u.y=e*Math.cos(a+_*o),u.z=e*Math.sin(r+s*i)*Math.sin(a+_*o),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(s+v,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new Z(p,3)),this.setAttribute(`normal`,new Z(m,3)),this.setAttribute(`uv`,new Z(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},gu=class e extends Cs{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i},n=Math.floor(n),r=Math.floor(r);let a=[],o=[],s=[],c=[],l=new Y,u=new Y,d=new Y;for(let a=0;a<=n;a++)for(let f=0;f<=r;f++){let p=f/r*i,m=a/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(p),u.y=(e+t*Math.cos(m))*Math.sin(p),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),l.x=e*Math.cos(p),l.y=e*Math.sin(p),d.subVectors(u,l).normalize(),s.push(d.x,d.y,d.z),c.push(f/r),c.push(a/n)}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,o=(r+1)*(e-1)+t,s=(r+1)*e+t;a.push(n,i,s),a.push(i,o,s)}this.setIndex(a),this.setAttribute(`position`,new Z(o,3)),this.setAttribute(`normal`,new Z(s,3)),this.setAttribute(`uv`,new Z(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}},_u=class e extends Cs{constructor(e=new yl(new Y(-1,-1,0),new Y(-1,1,0),new Y(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new Y,s=new Y,c=new J,l=new Y,u=[],d=[],f=[],p=[];m(),this.setIndex(p),this.setAttribute(`position`,new Z(u,3)),this.setAttribute(`normal`,new Z(d,3)),this.setAttribute(`uv`,new Z(f,2));function m(){for(let e=0;e<t;e++)h(e);h(i===!1?t:0),_(),g()}function h(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}function g(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}function _(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new xl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},vu=class extends cs{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new X(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new X(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new J(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wo,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},yu=class extends cs{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new X(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new X(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new J(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wo,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},bu=class extends cs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Ei,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},xu=class extends cs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Su=class extends cs{constructor(e){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:``},this.type=`MeshMatcapMaterial`,this.color=new X(0xffffff),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new J(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={MATCAP:``},this.color.copy(e.color),this.matcap=e.matcap,this.map=e.map,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.flatShading=e.flatShading,this.fog=e.fog,this}};function Cu(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function wu(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}var Tu=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`call to abstract method`)}intervalChanged_(){}},Eu=class extends Tu{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ci,endingEnd:Ci}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case wi:i=e,o=2*t-n;break;case Ti:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case wi:a=e,s=2*n-t;break;case Ti:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Du=class extends Tu{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Ou=class extends Tu{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},ku=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Cu(t,this.TimeBufferType),this.values=Cu(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Cu(e.times,Array),values:Cu(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ou(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Du(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Eu(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case bi:t=this.InterpolantFactoryMethodDiscrete;break;case xi:t=this.InterpolantFactoryMethodLinear;break;case Si:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return console.warn(`THREE.KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return bi;case this.InterpolantFactoryMethodLinear:return xi;case this.InterpolantFactoryMethodSmooth:return Si}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error(`THREE.KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(console.error(`THREE.KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){console.error(`THREE.KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){console.error(`THREE.KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&wu(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){console.error(`THREE.KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Si,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};ku.prototype.ValueTypeName=``,ku.prototype.TimeBufferType=Float32Array,ku.prototype.ValueBufferType=Float32Array,ku.prototype.DefaultInterpolation=xi;var Au=class extends ku{constructor(e,t,n){super(e,t,n)}};Au.prototype.ValueTypeName=`bool`,Au.prototype.ValueBufferType=Array,Au.prototype.DefaultInterpolation=bi,Au.prototype.InterpolantFactoryMethodLinear=void 0,Au.prototype.InterpolantFactoryMethodSmooth=void 0;var ju=class extends ku{constructor(e,t,n,r){super(e,t,n,r)}};ju.prototype.ValueTypeName=`color`;var Mu=class extends ku{constructor(e,t,n,r){super(e,t,n,r)}};Mu.prototype.ValueTypeName=`number`;var Nu=class extends Tu{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)ua.slerpFlat(i,0,a,c-o,a,c,s);return i}},Pu=class extends ku{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Nu(this.times,this.values,this.getValueSize(),e)}};Pu.prototype.ValueTypeName=`quaternion`,Pu.prototype.InterpolantFactoryMethodSmooth=void 0;var Fu=class extends ku{constructor(e,t,n){super(e,t,n)}};Fu.prototype.ValueTypeName=`string`,Fu.prototype.ValueBufferType=Array,Fu.prototype.DefaultInterpolation=bi,Fu.prototype.InterpolantFactoryMethodLinear=void 0,Fu.prototype.InterpolantFactoryMethodSmooth=void 0;var Iu=class extends ku{constructor(e,t,n,r){super(e,t,n,r)}};Iu.prototype.ValueTypeName=`vector`;var Lu=class extends Vo{constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new X(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Ru=class extends Lu{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(Vo.DEFAULT_UP),this.updateMatrix(),this.groundColor=new X(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},zu=new mo,Bu=new Y,Vu=new Y,Hu=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new J(512,512),this.mapType=yr,this.map=null,this.mapPass=null,this.matrix=new mo,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Tc,this._frameExtents=new J(1,1),this._viewportCount=1,this._viewports=[new Fa(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Bu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Bu),Vu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Vu),t.updateMatrixWorld(),zu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(zu,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(zu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Uu=new mo,Wu=new Y,Gu=new Y,Ku=class extends Hu{constructor(){super(new Zs(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new J(4,2),this._viewportCount=6,this._viewports=[new Fa(2,1,1,1),new Fa(0,1,1,1),new Fa(3,1,1,1),new Fa(1,1,1,1),new Fa(3,0,1,1),new Fa(1,0,1,1)],this._cubeDirections=[new Y(1,0,0),new Y(-1,0,0),new Y(0,0,1),new Y(0,0,-1),new Y(0,1,0),new Y(0,-1,0)],this._cubeUps=[new Y(0,1,0),new Y(0,1,0),new Y(0,1,0),new Y(0,1,0),new Y(0,0,1),new Y(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,i=e.distance||n.far;i!==n.far&&(n.far=i,n.updateProjectionMatrix()),Wu.setFromMatrixPosition(e.matrixWorld),n.position.copy(Wu),Gu.copy(n.position),Gu.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Gu),n.updateMatrixWorld(),r.makeTranslation(-Wu.x,-Wu.y,-Wu.z),Uu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Uu,n.coordinateSystem,n.reversedDepth)}},qu=class extends Lu{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new Ku}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Ju=class extends qs{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Yu=class extends Hu{constructor(){super(new Ju(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Xu=class extends Lu{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(Vo.DEFAULT_UP),this.updateMatrix(),this.target=new Vo,this.shadow=new Yu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Zu=class extends Cs{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},Qu=class extends Zs{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},$u=`\\[\\]\\.:\\/`,ed=RegExp(`[\\[\\]\\.:\\/]`,`g`),td=`[^\\[\\]\\.:\\/]`,nd=`[^`+$u.replace(`\\.`,``)+`]`,rd=`((?:WC+[\\/:])*)`.replace(`WC`,td),id=`(WCOD+)?`.replace(`WCOD`,nd),ad=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,td),od=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,td),sd=RegExp(`^`+rd+id+ad+od+`$`),cd=[`material`,`materials`,`bones`,`map`],ld=class{constructor(e,t,n){let r=n||ud.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ud=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(ed,``)}static parseTrackName(e){let t=sd.exec(e);if(t===null)throw Error(`PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);cd.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn(`THREE.PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){console.error(`THREE.PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){console.error(`THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){console.error(`THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){console.error(`THREE.PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){console.error(`THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){console.error(`THREE.PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){console.error(`THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){let e=n.nodeName;console.error(`THREE.PropertyBinding: Trying to update property for track: `+e+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){console.error(`THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){console.error(`THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ud.Composite=ld,ud.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},ud.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},ud.prototype.GetterByBindingType=[ud.prototype._getValue_direct,ud.prototype._getValue_array,ud.prototype._getValue_arrayElement,ud.prototype._getValue_toArray],ud.prototype.SetterByBindingTypeAndVersioning=[[ud.prototype._setValue_direct,ud.prototype._setValue_direct_setNeedsUpdate,ud.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ud.prototype._setValue_array,ud.prototype._setValue_array_setNeedsUpdate,ud.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ud.prototype._setValue_arrayElement,ud.prototype._setValue_arrayElement_setNeedsUpdate,ud.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ud.prototype._setValue_fromArray,ud.prototype._setValue_fromArray_setNeedsUpdate,ud.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var dd=new mo,fd=class{constructor(e,t,n=0,r=1/0){this.ray=new po(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new To,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error(`THREE.Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return dd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(dd),this}intersectObject(e,t=!0,n=[]){return md(e,this,n,t),n.sort(pd),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)md(e[r],this,n,t);return n.sort(pd),n}};function pd(e,t){return e.distance-t.distance}function md(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)md(r[e],t,n,!0)}}function hd(e,t,n,r){let i=gd(r);switch(n){case Mr:return e*t;case Lr:case Rr:return e*t/i.components*i.byteLength;case zr:case Br:return e*t*2/i.components*i.byteLength;case Nr:return e*t*3/i.components*i.byteLength;case Pr:case Vr:return e*t*4/i.components*i.byteLength;case Hr:case Ur:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Wr:case Gr:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case qr:case Yr:return Math.max(e,16)*Math.max(t,8)/4;case Kr:case Jr:return Math.max(e,8)*Math.max(t,8)/2;case Xr:case Zr:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Qr:case $r:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ei:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case ti:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ni:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ri:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ii:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ai:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case oi:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case si:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case ci:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case li:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case ui:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case di:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case fi:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case pi:case mi:case hi:return Math.ceil(e/4)*Math.ceil(t/4)*16;case gi:case _i:return Math.ceil(e/4)*Math.ceil(t/4)*8;case vi:case yi:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function gd(e){switch(e){case yr:case br:return{byteLength:1,components:1};case Sr:case xr:case Er:return{byteLength:2,components:1};case Dr:case Or:return{byteLength:2,components:4};case wr:case Cr:case Tr:return{byteLength:4,components:1};case Ar:case jr:return{byteLength:4,components:3}}throw Error(`Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`180`}})),typeof window<`u`&&(window.__THREE__?console.warn(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`180`);function _d(){let e=null,t=!1,n=null,r=null;function i(t,a){n(t,a),r=e.requestAnimationFrame(i)}return{start:function(){t!==!0&&n!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function vd(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var yd={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distanceRGBA_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distanceRGBA_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},Q={common:{diffuse:{value:new X(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new pa},alphaMap:{value:null},alphaMapTransform:{value:new pa},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new pa}},envmap:{envMap:{value:null},envMapRotation:{value:new pa},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new pa}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new pa}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new pa},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new pa},normalScale:{value:new J(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new pa},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new pa}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new pa}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new pa}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new X(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new X(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new pa},alphaTest:{value:0},uvTransform:{value:new pa}},sprite:{diffuse:{value:new X(0xffffff)},opacity:{value:1},center:{value:new J(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new pa},alphaMap:{value:null},alphaMapTransform:{value:new pa},alphaTest:{value:0}}},bd={basic:{uniforms:Bs([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.fog]),vertexShader:yd.meshbasic_vert,fragmentShader:yd.meshbasic_frag},lambert:{uniforms:Bs([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,Q.lights,{emissive:{value:new X(0)}}]),vertexShader:yd.meshlambert_vert,fragmentShader:yd.meshlambert_frag},phong:{uniforms:Bs([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,Q.lights,{emissive:{value:new X(0)},specular:{value:new X(1118481)},shininess:{value:30}}]),vertexShader:yd.meshphong_vert,fragmentShader:yd.meshphong_frag},standard:{uniforms:Bs([Q.common,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.roughnessmap,Q.metalnessmap,Q.fog,Q.lights,{emissive:{value:new X(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:yd.meshphysical_vert,fragmentShader:yd.meshphysical_frag},toon:{uniforms:Bs([Q.common,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.gradientmap,Q.fog,Q.lights,{emissive:{value:new X(0)}}]),vertexShader:yd.meshtoon_vert,fragmentShader:yd.meshtoon_frag},matcap:{uniforms:Bs([Q.common,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,{matcap:{value:null}}]),vertexShader:yd.meshmatcap_vert,fragmentShader:yd.meshmatcap_frag},points:{uniforms:Bs([Q.points,Q.fog]),vertexShader:yd.points_vert,fragmentShader:yd.points_frag},dashed:{uniforms:Bs([Q.common,Q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:yd.linedashed_vert,fragmentShader:yd.linedashed_frag},depth:{uniforms:Bs([Q.common,Q.displacementmap]),vertexShader:yd.depth_vert,fragmentShader:yd.depth_frag},normal:{uniforms:Bs([Q.common,Q.bumpmap,Q.normalmap,Q.displacementmap,{opacity:{value:1}}]),vertexShader:yd.meshnormal_vert,fragmentShader:yd.meshnormal_frag},sprite:{uniforms:Bs([Q.sprite,Q.fog]),vertexShader:yd.sprite_vert,fragmentShader:yd.sprite_frag},background:{uniforms:{uvTransform:{value:new pa},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:yd.background_vert,fragmentShader:yd.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new pa}},vertexShader:yd.backgroundCube_vert,fragmentShader:yd.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:yd.cube_vert,fragmentShader:yd.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:yd.equirect_vert,fragmentShader:yd.equirect_frag},distanceRGBA:{uniforms:Bs([Q.common,Q.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:yd.distanceRGBA_vert,fragmentShader:yd.distanceRGBA_frag},shadow:{uniforms:Bs([Q.lights,Q.fog,{color:{value:new X(0)},opacity:{value:1}}]),vertexShader:yd.shadow_vert,fragmentShader:yd.shadow_frag}};bd.physical={uniforms:Bs([bd.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new pa},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new pa},clearcoatNormalScale:{value:new J(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new pa},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new pa},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new pa},sheen:{value:0},sheenColor:{value:new X(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new pa},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new pa},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new pa},transmissionSamplerSize:{value:new J},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new pa},attenuationDistance:{value:0},attenuationColor:{value:new X(0)},specularColor:{value:new X(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new pa},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new pa},anisotropyVector:{value:new J},anisotropyMap:{value:null},anisotropyMapTransform:{value:new pa}}]),vertexShader:yd.meshphysical_vert,fragmentShader:yd.meshphysical_frag};var xd={r:0,b:0,g:0},Sd=new wo,Cd=new mo;function wd(e,t,n,r,i,a,o){let s=new X(0),c=a===!0?0:1,l,u,d=null,f=0,p=null;function m(e){let r=e.isScene===!0?e.background:null;return r&&r.isTexture&&(r=(e.backgroundBlurriness>0?n:t).get(r)),r}function h(t){let n=!1,i=m(t);i===null?_(s,c):i&&i.isColor&&(_(i,1),n=!0);let a=e.xr.getEnvironmentBlendMode();a===`additive`?r.buffers.color.setClear(0,0,0,1,o):a===`alpha-blend`&&r.buffers.color.setClear(0,0,0,0,o),(e.autoClear||n)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function g(t,n){let r=m(n);r&&(r.isCubeTexture||r.mapping===306)?(u===void 0&&(u=new Fs(new Rs(1,1,1),new Ks({name:`BackgroundCubeMaterial`,uniforms:zs(bd.backgroundCube.uniforms),vertexShader:bd.backgroundCube.vertexShader,fragmentShader:bd.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute(`normal`),u.geometry.deleteAttribute(`uv`),u.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),Sd.copy(n.backgroundRotation),Sd.x*=-1,Sd.y*=-1,Sd.z*=-1,r.isCubeTexture&&r.isRenderTargetTexture===!1&&(Sd.y*=-1,Sd.z*=-1),u.material.uniforms.envMap.value=r,u.material.uniforms.flipEnvMap.value=r.isCubeTexture&&r.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Cd.makeRotationFromEuler(Sd)),u.material.toneMapped=wa.getTransfer(r.colorSpace)!==ji,(d!==r||f!==r.version||p!==e.toneMapping)&&(u.material.needsUpdate=!0,d=r,f=r.version,p=e.toneMapping),u.layers.enableAll(),t.unshift(u,u.geometry,u.material,0,0,null)):r&&r.isTexture&&(l===void 0&&(l=new Fs(new pu(2,2),new Ks({name:`BackgroundMaterial`,uniforms:zs(bd.background.uniforms),vertexShader:bd.background.vertexShader,fragmentShader:bd.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=r,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.toneMapped=wa.getTransfer(r.colorSpace)!==ji,r.matrixAutoUpdate===!0&&r.updateMatrix(),l.material.uniforms.uvTransform.value.copy(r.matrix),(d!==r||f!==r.version||p!==e.toneMapping)&&(l.material.needsUpdate=!0,d=r,f=r.version,p=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null))}function _(t,n){t.getRGB(xd,Hs(e)),r.buffers.color.setClear(xd.r,xd.g,xd.b,n,o)}function v(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return s},setClearColor:function(e,t=1){s.set(e),c=t,_(s,c)},getClearAlpha:function(){return c},setClearAlpha:function(e){c=e,_(s,c)},render:h,addToRenderList:g,dispose:v}}function Td(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n){let i=n.wireframe===!0,a=r[e.id];a===void 0&&(a={},r[e.id]=a);let o=a[t.id];o===void 0&&(o={},a[t.id]=o);let s=o[i];return s===void 0&&(s=f(c()),o[i]=s),s}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.stride,p=s.offset;if(t.isInstancedInterleavedBuffer){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){w();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n)u(n[e].object),delete n[e];delete t[e]}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n)u(n[e].object),delete n[e];delete t[e]}delete r[e.id]}function C(e){for(let t in r){let n=r[t];if(n[e.id]===void 0)continue;let i=n[e.id];for(let e in i)u(i[e].object),delete i[e];delete n[e.id]}}function w(){T(),o=!0,a!==i&&(a=i,l(a.object))}function T(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:w,resetDefaultState:T,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function Ed(e,t,n){let r;function i(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=i,this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)},this.renderMultiDrawInstances=function(e,a,o,s){if(o===0)return;let c=t.get(`WEBGL_multi_draw`);if(c===null)for(let t=0;t<e.length;t++)i(e[t],a[t],s[t]);else{c.multiDrawArraysInstancedWEBGL(r,e,0,a,0,s,0,o);let t=0;for(let e=0;e<o;e++)t+=a[e]*s[e];n.update(t,r,1)}}}function Dd(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&n!==1015&&!i)}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(console.warn(`THREE.WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.logarithmicDepthBuffer===!0,f=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=m>0,S=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,vertexTextures:x,maxSamples:S}}function Od(e){let t=this,n=null,r=0,i=!1,a=!1,o=new xc,s=new pa,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}function kd(e){let t=new WeakMap;function n(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function r(r){if(r&&r.isTexture){let a=r.mapping;if(a===303||a===304){if(t.has(r))return n(t.get(r).texture,r.mapping);{let a=r.image;if(a&&a.height>0){let o=new nc(a.height);return o.fromEquirectangularTexture(e,r),t.set(r,o),r.addEventListener(`dispose`,i),n(o.texture,r.mapping)}return null}}}return r}function i(e){let n=e.target;n.removeEventListener(`dispose`,i);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function a(){t=new WeakMap}return{get:r,dispose:a}}var Ad=4,jd=[.125,.215,.35,.446,.526,.582],Md=20,Nd=new Ju,Pd=new X,Fd=null,Id=0,Ld=0,Rd=!1,zd=(1+Math.sqrt(5))/2,Bd=1/zd,Vd=[new Y(-zd,Bd,0),new Y(zd,Bd,0),new Y(-Bd,0,zd),new Y(Bd,0,zd),new Y(0,zd,-Bd),new Y(0,zd,Bd),new Y(-1,1,-1),new Y(1,1,-1),new Y(-1,1,1),new Y(1,1,1)],Hd=new Y,Ud=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Hd}=i;Fd=this._renderer.getRenderTarget(),Id=this._renderer.getActiveCubeFace(),Ld=this._renderer.getActiveMipmapLevel(),Rd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s,o),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=2**this._lodMax}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Fd,Id,Ld),this._renderer.xr.enabled=Rd,e.scissorTest=!1,Kd(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Fd=this._renderer.getRenderTarget(),Id=this._renderer.getActiveCubeFace(),Ld=this._renderer.getActiveMipmapLevel(),Rd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:gr,minFilter:gr,generateMipmaps:!1,type:Er,format:Pr,colorSpace:ki,depthBuffer:!1},r=Gd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Gd(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Wd(r)),this._blurMaterial=qd(r,e,t)}return r}_compileMaterial(e){let t=new Fs(this._lodPlanes[0],e);this._renderer.compile(t,Nd)}_sceneToCubeUV(e,t,n,r,i){let a=new Zs(90,1,t,n),o=[1,-1,1,1,1,1],s=[1,1,1,-1,-1,-1],c=this._renderer,l=c.autoClear,u=c.toneMapping;c.getClearColor(Pd),c.toneMapping=0,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(r),c.clearDepth(),c.setRenderTarget(null));let d=new ls({name:`PMREM.Background`,side:1,depthWrite:!1,depthTest:!1}),f=new Fs(new Rs,d),p=!1,m=e.background;m?m.isColor&&(d.color.copy(m),e.background=null,p=!0):(d.color.copy(Pd),p=!0);for(let t=0;t<6;t++){let n=t%3;n===0?(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x+s[t],i.y,i.z)):n===1?(a.up.set(0,0,o[t]),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y+s[t],i.z)):(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y,i.z+s[t]));let l=this._cubeSize;Kd(r,n*l,t>2?l:0,l,l),c.setRenderTarget(r),p&&c.render(f,a),c.render(e,a)}f.geometry.dispose(),f.material.dispose(),c.toneMapping=u,c.autoClear=l,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===301||e.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Jd());let i=r?this._cubemapMaterial:this._equirectMaterial,a=new Fs(this._lodPlanes[0],i),o=i.uniforms;o.envMap.value=e;let s=this._cubeSize;Kd(t,0,0,3*s,2*s),n.setRenderTarget(t),n.render(a,Nd)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let t=1;t<r;t++){let n=Math.sqrt(this._sigmas[t]*this._sigmas[t]-this._sigmas[t-1]*this._sigmas[t-1]),i=Vd[(r-t-1)%Vd.length];this._blur(e,t-1,t,n,i)}t.autoClear=n}_blur(e,t,n,r,i){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,`latitudinal`,i),this._halfBlur(a,e,n,n,r,`longitudinal`,i)}_halfBlur(e,t,n,r,i,a,o){let s=this._renderer,c=this._blurMaterial;a!==`latitudinal`&&a!==`longitudinal`&&console.error(`blur direction must be either latitudinal or longitudinal!`);let l=new Fs(this._lodPlanes[r],c),u=c.uniforms,d=this._sizeLods[n]-1,f=isFinite(i)?Math.PI/(2*d):2*Math.PI/39,p=i/f,m=isFinite(i)?1+Math.floor(3*p):Md;m>Md&&console.warn(`sigmaRadians, ${i}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Md}`);let h=[],g=0;for(let e=0;e<Md;++e){let t=e/p,n=Math.exp(-t*t/2);h.push(n),e===0?g+=n:e<m&&(g+=2*n)}for(let e=0;e<h.length;e++)h[e]=h[e]/g;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=h,u.latitudinal.value=a===`latitudinal`,o&&(u.poleAxis.value=o);let{_lodMax:_}=this;u.dTheta.value=f,u.mipInt.value=_-n;let v=this._sizeLods[r];Kd(t,3*v*(r>_-Ad?r-_+Ad:0),4*(this._cubeSize-v),3*v,2*v),s.setRenderTarget(t),s.render(l,Nd)}};function Wd(e){let t=[],n=[],r=[],i=e,a=e-Ad+1+jd.length;for(let o=0;o<a;o++){let a=2**i;n.push(a);let s=1/a;o>e-Ad?s=jd[o-e+Ad-1]:o===0&&(s=0),r.push(s);let c=1/(a-2),l=-c,u=1+c,d=[l,l,u,l,u,u,l,l,u,u,l,u],f=new Float32Array(108),p=new Float32Array(72),m=new Float32Array(36);for(let e=0;e<6;e++){let t=e%3*2/3-1,n=e>2?0:-1,r=[t,n,0,t+2/3,n,0,t+2/3,n+1,0,t,n,0,t+2/3,n+1,0,t,n+1,0];f.set(r,18*e),p.set(d,12*e);let i=[e,e,e,e,e,e];m.set(i,6*e)}let h=new Cs;h.setAttribute(`position`,new ps(f,3)),h.setAttribute(`uv`,new ps(p,2)),h.setAttribute(`faceIndex`,new ps(m,1)),t.push(h),i>Ad&&i--}return{lodPlanes:t,sizeLods:n,sigmas:r}}function Gd(e,t,n){let r=new La(e,t,n);return r.texture.mapping=306,r.texture.name=`PMREM.cubeUv`,r.scissorTest=!0,r}function Kd(e,t,n,r,i){e.viewport.set(t,n,r,i),e.scissor.set(t,n,r,i)}function qd(e,t,n){let r=new Float32Array(Md),i=new Y(0,1,0);return new Ks({name:`SphericalGaussianBlur`,defines:{n:Md,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Xd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Jd(){return new Ks({name:`EquirectangularToCubeUV`,uniforms:{envMap:{value:null}},vertexShader:Xd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Yd(){return new Ks({name:`CubemapToCubeUV`,uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Xd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Xd(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Zd(e){let t=new WeakMap,n=null;function r(r){if(r&&r.isTexture){let o=r.mapping,s=o===303||o===304,c=o===301||o===302;if(s||c){let o=t.get(r),l=o===void 0?0:o.texture.pmremVersion;if(r.isRenderTargetTexture&&r.pmremVersion!==l)return n===null&&(n=new Ud(e)),o=s?n.fromEquirectangular(r,o):n.fromCubemap(r,o),o.texture.pmremVersion=r.pmremVersion,t.set(r,o),o.texture;if(o!==void 0)return o.texture;{let l=r.image;return s&&l&&l.height>0||c&&l&&i(l)?(n===null&&(n=new Ud(e)),o=s?n.fromEquirectangular(r):n.fromCubemap(r),o.texture.pmremVersion=r.pmremVersion,t.set(r,o),r.addEventListener(`dispose`,a),o.texture):null}}}return r}function i(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:o}}function Qd(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r;switch(n){case`WEBGL_depth_texture`:r=e.getExtension(`WEBGL_depth_texture`)||e.getExtension(`MOZ_WEBGL_depth_texture`)||e.getExtension(`WEBKIT_WEBGL_depth_texture`);break;case`EXT_texture_filter_anisotropic`:r=e.getExtension(`EXT_texture_filter_anisotropic`)||e.getExtension(`MOZ_EXT_texture_filter_anisotropic`)||e.getExtension(`WEBKIT_EXT_texture_filter_anisotropic`);break;case`WEBGL_compressed_texture_s3tc`:r=e.getExtension(`WEBGL_compressed_texture_s3tc`)||e.getExtension(`MOZ_WEBGL_compressed_texture_s3tc`)||e.getExtension(`WEBKIT_WEBGL_compressed_texture_s3tc`);break;case`WEBGL_compressed_texture_pvrtc`:r=e.getExtension(`WEBGL_compressed_texture_pvrtc`)||e.getExtension(`WEBKIT_WEBGL_compressed_texture_pvrtc`);break;default:r=e.getExtension(n)}return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&ya(`THREE.WebGLRenderer: `+e+` extension not supported.`),t}}}function $d(e,t,n,r){let i={},a=new WeakMap;function o(e){let s=e.target;s.index!==null&&t.remove(s.index);for(let e in s.attributes)t.remove(s.attributes[e]);s.removeEventListener(`dispose`,o),delete i[s.id];let c=a.get(s);c&&(t.remove(c),a.delete(s)),r.releaseStatesOfGeometry(s),s.isInstancedBufferGeometry===!0&&delete s._maxInstanceCount,n.memory.geometries--}function s(e,t){return i[t.id]===!0||(t.addEventListener(`dispose`,o),i[t.id]=!0,n.memory.geometries++),t}function c(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function l(e){let n=[],r=e.index,i=e.attributes.position,o=0;if(r!==null){let e=r.array;o=r.version;for(let t=0,r=e.length;t<r;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];n.push(r,i,i,a,a,r)}}else if(i!==void 0){let e=i.array;o=i.version;for(let t=0,r=e.length/3-1;t<r;t+=3){let e=t+0,r=t+1,i=t+2;n.push(e,r,r,i,i,e)}}else return;let s=new(ha(n)?hs:ms)(n,1);s.version=o;let c=a.get(e);c&&t.remove(c),a.set(e,s)}function u(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)}return{get:s,update:c,getWireframeAttribute:u}}function ef(e,t,n){let r,i,a;function o(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))}this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=o,this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)},this.renderMultiDrawInstances=function(e,s,c,l){if(c===0)return;let u=t.get(`WEBGL_multi_draw`);if(u===null)for(let t=0;t<e.length;t++)o(e[t]/a,s[t],l[t]);else{u.multiDrawElementsInstancedWEBGL(r,s,0,i,e,0,l,0,c);let t=0;for(let e=0;e<c;e++)t+=s[e]*l[e];n.update(t,r,1)}}}function tf(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:console.error(`THREE.WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function nf(e,t,n){let r=new WeakMap,i=new Fa;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new Ra(h,p,m,u);g.type=Tr,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new J(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function rf(e,t,n,r){let i=new WeakMap;function a(a){let o=r.render.frame,c=a.geometry,l=t.get(a,c);if(i.get(l)!==o&&(t.update(l),i.set(l,o)),a.isInstancedMesh&&(a.hasEventListener(`dispose`,s)===!1&&a.addEventListener(`dispose`,s),i.get(a)!==o&&(n.update(a.instanceMatrix,e.ARRAY_BUFFER),a.instanceColor!==null&&n.update(a.instanceColor,e.ARRAY_BUFFER),i.set(a,o))),a.isSkinnedMesh){let e=a.skeleton;i.get(e)!==o&&(e.update(),i.set(e,o))}return l}function o(){i=new WeakMap}function s(e){let t=e.target;t.removeEventListener(`dispose`,s),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:a,dispose:o}}var af=new Pa,of=new Wc(1,1),sf=new Ra,cf=new za,lf=new tc,uf=[],df=[],ff=new Float32Array(16),pf=new Float32Array(9),mf=new Float32Array(4);function hf(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=uf[i];if(a===void 0&&(a=new Float32Array(i),uf[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function gf(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function _f(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function vf(e,t){let n=df[t];n===void 0&&(n=new Int32Array(t),df[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function yf(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function bf(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(gf(n,t))return;e.uniform2fv(this.addr,t),_f(n,t)}}function xf(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(gf(n,t))return;e.uniform3fv(this.addr,t),_f(n,t)}}function Sf(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(gf(n,t))return;e.uniform4fv(this.addr,t),_f(n,t)}}function Cf(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(gf(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),_f(n,t)}else{if(gf(n,r))return;mf.set(r),e.uniformMatrix2fv(this.addr,!1,mf),_f(n,r)}}function wf(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(gf(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),_f(n,t)}else{if(gf(n,r))return;pf.set(r),e.uniformMatrix3fv(this.addr,!1,pf),_f(n,r)}}function Tf(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(gf(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),_f(n,t)}else{if(gf(n,r))return;ff.set(r),e.uniformMatrix4fv(this.addr,!1,ff),_f(n,r)}}function Ef(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Df(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(gf(n,t))return;e.uniform2iv(this.addr,t),_f(n,t)}}function Of(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(gf(n,t))return;e.uniform3iv(this.addr,t),_f(n,t)}}function kf(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(gf(n,t))return;e.uniform4iv(this.addr,t),_f(n,t)}}function Af(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function jf(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(gf(n,t))return;e.uniform2uiv(this.addr,t),_f(n,t)}}function Mf(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(gf(n,t))return;e.uniform3uiv(this.addr,t),_f(n,t)}}function Nf(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(gf(n,t))return;e.uniform4uiv(this.addr,t),_f(n,t)}}function Pf(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;this.type===e.SAMPLER_2D_SHADOW?(of.compareFunction=515,a=of):a=af,n.setTexture2D(t||a,i)}function Ff(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||cf,i)}function If(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTextureCube(t||lf,i)}function Lf(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||sf,i)}function Rf(e){switch(e){case 5126:return yf;case 35664:return bf;case 35665:return xf;case 35666:return Sf;case 35674:return Cf;case 35675:return wf;case 35676:return Tf;case 5124:case 35670:return Ef;case 35667:case 35671:return Df;case 35668:case 35672:return Of;case 35669:case 35673:return kf;case 5125:return Af;case 36294:return jf;case 36295:return Mf;case 36296:return Nf;case 35678:case 36198:case 36298:case 36306:case 35682:return Pf;case 35679:case 36299:case 36307:return Ff;case 35680:case 36300:case 36308:case 36293:return If;case 36289:case 36303:case 36311:case 36292:return Lf}}function zf(e,t){e.uniform1fv(this.addr,t)}function Bf(e,t){let n=hf(t,this.size,2);e.uniform2fv(this.addr,n)}function Vf(e,t){let n=hf(t,this.size,3);e.uniform3fv(this.addr,n)}function Hf(e,t){let n=hf(t,this.size,4);e.uniform4fv(this.addr,n)}function Uf(e,t){let n=hf(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Wf(e,t){let n=hf(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Gf(e,t){let n=hf(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Kf(e,t){e.uniform1iv(this.addr,t)}function qf(e,t){e.uniform2iv(this.addr,t)}function Jf(e,t){e.uniform3iv(this.addr,t)}function Yf(e,t){e.uniform4iv(this.addr,t)}function Xf(e,t){e.uniform1uiv(this.addr,t)}function Zf(e,t){e.uniform2uiv(this.addr,t)}function Qf(e,t){e.uniform3uiv(this.addr,t)}function $f(e,t){e.uniform4uiv(this.addr,t)}function ep(e,t,n){let r=this.cache,i=t.length,a=vf(n,i);gf(r,a)||(e.uniform1iv(this.addr,a),_f(r,a));for(let e=0;e!==i;++e)n.setTexture2D(t[e]||af,a[e])}function tp(e,t,n){let r=this.cache,i=t.length,a=vf(n,i);gf(r,a)||(e.uniform1iv(this.addr,a),_f(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||cf,a[e])}function np(e,t,n){let r=this.cache,i=t.length,a=vf(n,i);gf(r,a)||(e.uniform1iv(this.addr,a),_f(r,a));for(let e=0;e!==i;++e)n.setTextureCube(t[e]||lf,a[e])}function rp(e,t,n){let r=this.cache,i=t.length,a=vf(n,i);gf(r,a)||(e.uniform1iv(this.addr,a),_f(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||sf,a[e])}function ip(e){switch(e){case 5126:return zf;case 35664:return Bf;case 35665:return Vf;case 35666:return Hf;case 35674:return Uf;case 35675:return Wf;case 35676:return Gf;case 5124:case 35670:return Kf;case 35667:case 35671:return qf;case 35668:case 35672:return Jf;case 35669:case 35673:return Yf;case 5125:return Xf;case 36294:return Zf;case 36295:return Qf;case 36296:return $f;case 35678:case 36198:case 36298:case 36306:case 35682:return ep;case 35679:case 36299:case 36307:return tp;case 35680:case 36300:case 36308:case 36293:return np;case 36289:case 36303:case 36311:case 36292:return rp}}var ap=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Rf(t.type)}},op=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ip(t.type)}},sp=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},cp=/(\w+)(\])?(\[|\.)?/g;function lp(e,t){e.seq.push(t),e.map[t.id]=t}function up(e,t,n){let r=e.name,i=r.length;for(cp.lastIndex=0;;){let a=cp.exec(r),o=cp.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){lp(n,l===void 0?new ap(s,e,t):new op(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new sp(s),lp(n,e)),n=e}}}var dp=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);up(n,e.getUniformLocation(t,n.name),this)}}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function fp(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var pp=37297,mp=0;function hp(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var gp=new pa;function _p(e){wa._getMatrix(gp,wa.workingColorSpace,e);let t=`mat3( ${gp.elements.map(e=>e.toFixed(4))} )`;switch(wa.getTransfer(e)){case Ai:return[t,`LinearTransferOETF`];case ji:return[t,`sRGBTransferOETF`];default:return console.warn(`THREE.WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function vp(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+hp(e.getShaderSource(t),r)}return i}function yp(e,t){let n=_p(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,`}`].join(`
`)}function bp(e,t){let n;switch(t){case 1:n=`Linear`;break;case 2:n=`Reinhard`;break;case 3:n=`Cineon`;break;case 4:n=`ACESFilmic`;break;case 6:n=`AgX`;break;case 7:n=`Neutral`;break;case 5:n=`Custom`;break;default:console.warn(`THREE.WebGLProgram: Unsupported toneMapping:`,t),n=`Linear`}return`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var xp=new Y;function Sp(){return wa.getLuminanceCoefficients(xp),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${xp.x.toFixed(4)}, ${xp.y.toFixed(4)}, ${xp.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Cp(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Ep).join(`
`)}function wp(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Tp(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Ep(e){return e!==``}function Dp(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Op(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var kp=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ap(e){return e.replace(kp,Mp)}var jp=new Map;function Mp(e,t){let n=yd[t];if(n===void 0){let e=jp.get(t);if(e!==void 0)n=yd[e],console.warn(`THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.`,t,e);else throw Error(`Can not resolve #include <`+t+`>`)}return Ap(n)}var Np=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Pp(e){return e.replace(Np,Fp)}function Fp(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function Ip(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}function Lp(e){let t=`SHADOWMAP_TYPE_BASIC`;return e.shadowMapType===1?t=`SHADOWMAP_TYPE_PCF`:e.shadowMapType===2?t=`SHADOWMAP_TYPE_PCF_SOFT`:e.shadowMapType===3&&(t=`SHADOWMAP_TYPE_VSM`),t}function Rp(e){let t=`ENVMAP_TYPE_CUBE`;if(e.envMap)switch(e.envMapMode){case 301:case 302:t=`ENVMAP_TYPE_CUBE`;break;case 306:t=`ENVMAP_TYPE_CUBE_UV`}return t}function zp(e){let t=`ENVMAP_MODE_REFLECTION`;if(e.envMap)switch(e.envMapMode){case 302:t=`ENVMAP_MODE_REFRACTION`}return t}function Bp(e){let t=`ENVMAP_BLENDING_NONE`;if(e.envMap)switch(e.combine){case 0:t=`ENVMAP_BLENDING_MULTIPLY`;break;case 1:t=`ENVMAP_BLENDING_MIX`;break;case 2:t=`ENVMAP_BLENDING_ADD`}return t}function Vp(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(2**n,112)),texelHeight:r,maxMip:n}}function Hp(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=Lp(n),l=Rp(n),u=zp(n),d=Bp(n),f=Vp(n),p=Cp(n),m=wp(a),h=i.createProgram(),g,_,v=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(Ep).join(`
`),g.length>0&&(g+=`
`),_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(Ep).join(`
`),_.length>0&&(_+=`
`)):(g=[Ip(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Ep).join(`
`),_=[Ip(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,f?`#define CUBEUV_TEXEL_WIDTH `+f.texelWidth:``,f?`#define CUBEUV_TEXEL_HEIGHT `+f.texelHeight:``,f?`#define CUBEUV_MAX_MIP `+f.maxMip+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor||n.batchingColor?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:yd.tonemapping_pars_fragment,n.toneMapping===0?``:bp(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,yd.colorspace_pars_fragment,yp(`linearToOutputTexel`,n.outputColorSpace),Sp(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Ep).join(`
`)),o=Ap(o),o=Dp(o,n),o=Op(o,n),s=Ap(s),s=Dp(s,n),s=Op(s,n),o=Pp(o),s=Pp(s),n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[p,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+g,_=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+_);let y=v+g+o,b=v+_+s,x=fp(i,i.VERTEX_SHADER,y),S=fp(i,i.FRAGMENT_SHADER,b);i.attachShader(h,x),i.attachShader(h,S),n.index0AttributeName===void 0?n.morphTargets===!0&&i.bindAttribLocation(h,0,`position`):i.bindAttribLocation(h,0,n.index0AttributeName),i.linkProgram(h);function C(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(h)||``,r=i.getShaderInfoLog(x)||``,a=i.getShaderInfoLog(S)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(h,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,h,x,S);else{let e=vp(i,x,`vertex`),n=vp(i,S,`fragment`);console.error(`THREE.WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(h,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):console.warn(`THREE.WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:g},fragmentShader:{log:c,prefix:_}})}i.deleteShader(x),i.deleteShader(S),w=new dp(i,h),T=Tp(i,h)}let w;this.getUniforms=function(){return w===void 0&&C(this),w};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(h,pp)),E},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(h),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=mp++,this.cacheKey=t,this.usedTimes=1,this.program=h,this.vertexShader=x,this.fragmentShader=S,this}var Up=0,Wp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),i=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(i)===!1&&(a.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Gp(e),t.set(e,n)),n}},Gp=class{constructor(e){this.id=Up++,this.code=e,this.usedTimes=0}};function Kp(e,t,n,r,i,a,o){let s=new To,c=new Wp,l=new Set,u=[],d=i.logarithmicDepthBuffer,f=i.vertexTextures,p=i.precision,m={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distanceRGBA`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function h(e){return l.add(e),e===0?`uv`:`uv${e}`}function g(a,s,u,g,_){let v=g.fog,y=_.geometry,b=a.isMeshStandardMaterial?g.environment:null,x=(a.isMeshStandardMaterial?n:t).get(a.envMap||b),S=x&&x.mapping===306?x.image.height:null,C=m[a.type];a.precision!==null&&(p=i.getMaxPrecision(a.precision),p!==a.precision&&console.warn(`THREE.WebGLProgram.getParameters:`,a.precision,`not supported, using`,p,`instead.`));let w=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,T=w===void 0?0:w.length,E=0;y.morphAttributes.position!==void 0&&(E=1),y.morphAttributes.normal!==void 0&&(E=2),y.morphAttributes.color!==void 0&&(E=3);let D,O,k,A;if(C){let e=bd[C];D=e.vertexShader,O=e.fragmentShader}else D=a.vertexShader,O=a.fragmentShader,c.update(a),k=c.getVertexShaderID(a),A=c.getFragmentShaderID(a);let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=_.isInstancedMesh===!0,P=_.isBatchedMesh===!0,F=!!a.map,I=!!a.matcap,ee=!!x,te=!!a.aoMap,ne=!!a.lightMap,re=!!a.bumpMap,L=!!a.normalMap,ie=!!a.displacementMap,R=!!a.emissiveMap,z=!!a.metalnessMap,ae=!!a.roughnessMap,oe=a.anisotropy>0,se=a.clearcoat>0,B=a.dispersion>0,ce=a.iridescence>0,le=a.sheen>0,ue=a.transmission>0,V=oe&&!!a.anisotropyMap,de=se&&!!a.clearcoatMap,H=se&&!!a.clearcoatNormalMap,U=se&&!!a.clearcoatRoughnessMap,fe=ce&&!!a.iridescenceMap,pe=ce&&!!a.iridescenceThicknessMap,me=le&&!!a.sheenColorMap,he=le&&!!a.sheenRoughnessMap,ge=!!a.specularMap,_e=!!a.specularColorMap,ve=!!a.specularIntensityMap,ye=ue&&!!a.transmissionMap,be=ue&&!!a.thicknessMap,xe=!!a.gradientMap,Se=!!a.alphaMap,Ce=a.alphaTest>0,we=!!a.alphaHash,Te=!!a.extensions,Ee=0;a.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Ee=e.toneMapping);let De={shaderID:C,shaderType:a.type,shaderName:a.name,vertexShader:D,fragmentShader:O,defines:a.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:a.isRawShaderMaterial===!0,glslVersion:a.glslVersion,precision:p,batching:P,batchingColor:P&&_._colorsTexture!==null,instancing:N,instancingColor:N&&_.instanceColor!==null,instancingMorph:N&&_.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:ki,alphaToCoverage:!!a.alphaToCoverage,map:F,matcap:I,envMap:ee,envMapMode:ee&&x.mapping,envMapCubeUVHeight:S,aoMap:te,lightMap:ne,bumpMap:re,normalMap:L,displacementMap:f&&ie,emissiveMap:R,normalMapObjectSpace:L&&a.normalMapType===1,normalMapTangentSpace:L&&a.normalMapType===0,metalnessMap:z,roughnessMap:ae,anisotropy:oe,anisotropyMap:V,clearcoat:se,clearcoatMap:de,clearcoatNormalMap:H,clearcoatRoughnessMap:U,dispersion:B,iridescence:ce,iridescenceMap:fe,iridescenceThicknessMap:pe,sheen:le,sheenColorMap:me,sheenRoughnessMap:he,specularMap:ge,specularColorMap:_e,specularIntensityMap:ve,transmission:ue,transmissionMap:ye,thicknessMap:be,gradientMap:xe,opaque:a.transparent===!1&&a.blending===1&&a.alphaToCoverage===!1,alphaMap:Se,alphaTest:Ce,alphaHash:we,combine:a.combine,mapUv:F&&h(a.map.channel),aoMapUv:te&&h(a.aoMap.channel),lightMapUv:ne&&h(a.lightMap.channel),bumpMapUv:re&&h(a.bumpMap.channel),normalMapUv:L&&h(a.normalMap.channel),displacementMapUv:ie&&h(a.displacementMap.channel),emissiveMapUv:R&&h(a.emissiveMap.channel),metalnessMapUv:z&&h(a.metalnessMap.channel),roughnessMapUv:ae&&h(a.roughnessMap.channel),anisotropyMapUv:V&&h(a.anisotropyMap.channel),clearcoatMapUv:de&&h(a.clearcoatMap.channel),clearcoatNormalMapUv:H&&h(a.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:U&&h(a.clearcoatRoughnessMap.channel),iridescenceMapUv:fe&&h(a.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&h(a.iridescenceThicknessMap.channel),sheenColorMapUv:me&&h(a.sheenColorMap.channel),sheenRoughnessMapUv:he&&h(a.sheenRoughnessMap.channel),specularMapUv:ge&&h(a.specularMap.channel),specularColorMapUv:_e&&h(a.specularColorMap.channel),specularIntensityMapUv:ve&&h(a.specularIntensityMap.channel),transmissionMapUv:ye&&h(a.transmissionMap.channel),thicknessMapUv:be&&h(a.thicknessMap.channel),alphaMapUv:Se&&h(a.alphaMap.channel),vertexTangents:!!y.attributes.tangent&&(L||oe),vertexColors:a.vertexColors,vertexAlphas:a.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,pointsUvs:_.isPoints===!0&&!!y.attributes.uv&&(F||Se),fog:!!v,useFog:a.fog===!0,fogExp2:!!v&&v.isFogExp2,flatShading:a.flatShading===!0&&a.wireframe===!1,sizeAttenuation:a.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:_.isSkinnedMesh===!0,morphTargets:y.morphAttributes.position!==void 0,morphNormals:y.morphAttributes.normal!==void 0,morphColors:y.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numDirLights:s.directional.length,numPointLights:s.point.length,numSpotLights:s.spot.length,numSpotLightMaps:s.spotLightMap.length,numRectAreaLights:s.rectArea.length,numHemiLights:s.hemi.length,numDirLightShadows:s.directionalShadowMap.length,numPointLightShadows:s.pointShadowMap.length,numSpotLightShadows:s.spotShadowMap.length,numSpotLightShadowsWithMaps:s.numSpotLightShadowsWithMaps,numLightProbes:s.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:a.dithering,shadowMapEnabled:e.shadowMap.enabled&&u.length>0,shadowMapType:e.shadowMap.type,toneMapping:Ee,decodeVideoTexture:F&&a.map.isVideoTexture===!0&&wa.getTransfer(a.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:R&&a.emissiveMap.isVideoTexture===!0&&wa.getTransfer(a.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:a.premultipliedAlpha,doubleSided:a.side===2,flipSided:a.side===1,useDepthPacking:a.depthPacking>=0,depthPacking:a.depthPacking||0,index0AttributeName:a.index0AttributeName,extensionClipCullDistance:Te&&a.extensions.clipCullDistance===!0&&r.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Te&&a.extensions.multiDraw===!0||P)&&r.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:r.has(`KHR_parallel_shader_compile`),customProgramCacheKey:a.customProgramCacheKey()};return De.vertexUv1s=l.has(1),De.vertexUv2s=l.has(2),De.vertexUv3s=l.has(3),l.clear(),De}function _(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(v(n,t),y(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function v(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapCubeUVHeight),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.morphAttributeCount),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function y(e,t){s.disableAll(),t.supportsVertexTextures&&s.enable(0),t.instancing&&s.enable(1),t.instancingColor&&s.enable(2),t.instancingMorph&&s.enable(3),t.matcap&&s.enable(4),t.envMap&&s.enable(5),t.normalMapObjectSpace&&s.enable(6),t.normalMapTangentSpace&&s.enable(7),t.clearcoat&&s.enable(8),t.iridescence&&s.enable(9),t.alphaTest&&s.enable(10),t.vertexColors&&s.enable(11),t.vertexAlphas&&s.enable(12),t.vertexUv1s&&s.enable(13),t.vertexUv2s&&s.enable(14),t.vertexUv3s&&s.enable(15),t.vertexTangents&&s.enable(16),t.anisotropy&&s.enable(17),t.alphaHash&&s.enable(18),t.batching&&s.enable(19),t.dispersion&&s.enable(20),t.batchingColor&&s.enable(21),t.gradientMap&&s.enable(22),e.push(s.mask),s.disableAll(),t.fog&&s.enable(0),t.useFog&&s.enable(1),t.flatShading&&s.enable(2),t.logarithmicDepthBuffer&&s.enable(3),t.reversedDepthBuffer&&s.enable(4),t.skinning&&s.enable(5),t.morphTargets&&s.enable(6),t.morphNormals&&s.enable(7),t.morphColors&&s.enable(8),t.premultipliedAlpha&&s.enable(9),t.shadowMapEnabled&&s.enable(10),t.doubleSided&&s.enable(11),t.flipSided&&s.enable(12),t.useDepthPacking&&s.enable(13),t.dithering&&s.enable(14),t.transmission&&s.enable(15),t.sheen&&s.enable(16),t.opaque&&s.enable(17),t.pointsUvs&&s.enable(18),t.decodeVideoTexture&&s.enable(19),t.decodeVideoTextureEmissive&&s.enable(20),t.alphaToCoverage&&s.enable(21),e.push(s.mask)}function b(e){let t=m[e.type],n;if(t){let e=bd[t];n=Us.clone(e.uniforms)}else n=e.uniforms;return n}function x(t,n){let r;for(let e=0,t=u.length;e<t;e++){let t=u[e];if(t.cacheKey===n){r=t,++r.usedTimes;break}}return r===void 0&&(r=new Hp(e,n,t,a),u.push(r)),r}function S(e){if(--e.usedTimes===0){let t=u.indexOf(e);u[t]=u[u.length-1],u.pop(),e.destroy()}}function C(e){c.remove(e)}function w(){c.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:b,acquireProgram:x,releaseProgram:S,releaseShaderCache:C,programs:u,dispose:w}}function qp(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function Jp(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.z===t.z?e.id-t.id:e.z-t.z:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Yp(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Xp(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(n,r,i,a,o,s){let c=e[t];return c===void 0?(c={id:n.id,object:n,geometry:r,material:i,groupOrder:a,renderOrder:n.renderOrder,z:o,group:s},e[t]=c):(c.id=n.id,c.object=n,c.geometry=r,c.material=i,c.groupOrder=a,c.renderOrder=n.renderOrder,c.z=o,c.group=s),t++,c}function s(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.push(u):a.transparent===!0?i.push(u):n.push(u)}function c(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function l(e,t){n.length>1&&n.sort(e||Jp),r.length>1&&r.sort(t||Yp),i.length>1&&i.sort(t||Yp)}function u(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:s,unshift:c,finish:u,sort:l}}function Zp(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Xp,e.set(t,[i])):n>=r.length?(i=new Xp,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function Qp(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:n={direction:new Y,color:new X};break;case`SpotLight`:n={position:new Y,direction:new Y,color:new X,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new Y,color:new X,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new Y,skyColor:new X,groundColor:new X};break;case`RectAreaLight`:n={color:new X,position:new Y,halfWidth:new Y,halfHeight:new Y}}return e[t.id]=n,n}}}function $p(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new J};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new J,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var em=0;function tm(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function nm(e){let t=new Qp,n=$p(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new Y);let i=new Y,a=new mo,o=new mo;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0;i.sort(tm);for(let e=0,y=i.length;e<y;e++){let y=i[e],b=y.color,x=y.intensity,S=y.distance,C=y.shadow&&y.shadow.map?y.shadow.map.texture:null;if(y.isAmbientLight)a+=b.r*x,o+=b.g*x,s+=b.b*x;else if(y.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(y.sh.coefficients[e],x);v++}else if(y.isDirectionalLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[c]=t,r.directionalShadowMap[c]=C,r.directionalShadowMatrix[c]=y.shadow.matrix,p++}r.directional[c]=e,c++}else if(y.isSpotLight){let e=t.get(y);e.position.setFromMatrixPosition(y.matrixWorld),e.color.copy(b).multiplyScalar(x),e.distance=S,e.coneCos=Math.cos(y.angle),e.penumbraCos=Math.cos(y.angle*(1-y.penumbra)),e.decay=y.decay,r.spot[u]=e;let i=y.shadow;if(y.map&&(r.spotLightMap[g]=y.map,g++,i.updateMatrices(y),y.castShadow&&_++),r.spotLightMatrix[u]=i.matrix,y.castShadow){let e=n.get(y);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[u]=e,r.spotShadowMap[u]=C,h++}u++}else if(y.isRectAreaLight){let e=t.get(y);e.color.copy(b).multiplyScalar(x),e.halfWidth.set(y.width*.5,0,0),e.halfHeight.set(0,y.height*.5,0),r.rectArea[d]=e,d++}else if(y.isPointLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),e.distance=y.distance,e.decay=y.decay,y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[l]=t,r.pointShadowMap[l]=C,r.pointShadowMatrix[l]=y.shadow.matrix,m++}r.point[l]=e,l++}else if(y.isHemisphereLight){let e=t.get(y);e.skyColor.copy(y.color).multiplyScalar(x),e.groundColor.copy(y.groundColor).multiplyScalar(x),r.hemi[f]=e,f++}}d>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Q.LTC_FLOAT_1,r.rectAreaLTC2=Q.LTC_FLOAT_2):(r.rectAreaLTC1=Q.LTC_HALF_1,r.rectAreaLTC2=Q.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let y=r.hash;(y.directionalLength!==c||y.pointLength!==l||y.spotLength!==u||y.rectAreaLength!==d||y.hemiLength!==f||y.numDirectionalShadows!==p||y.numPointShadows!==m||y.numSpotShadows!==h||y.numSpotMaps!==g||y.numLightProbes!==v)&&(r.directional.length=c,r.spot.length=u,r.rectArea.length=d,r.point.length=l,r.hemi.length=f,r.directionalShadow.length=p,r.directionalShadowMap.length=p,r.pointShadow.length=m,r.pointShadowMap.length=m,r.spotShadow.length=h,r.spotShadowMap.length=h,r.directionalShadowMatrix.length=p,r.pointShadowMatrix.length=m,r.spotLightMatrix.length=h+g-_,r.spotLightMap.length=g,r.numSpotLightShadowsWithMaps=_,r.numLightProbes=v,y.directionalLength=c,y.pointLength=l,y.spotLength=u,y.rectAreaLength=d,y.hemiLength=f,y.numDirectionalShadows=p,y.numPointShadows=m,y.numSpotShadows=h,y.numSpotMaps=g,y.numLightProbes=v,r.version=em++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=t.matrixWorldInverse;for(let t=0,f=e.length;t<f;t++){let f=e[t];if(f.isDirectionalLight){let e=r.directional[n];e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),n++}else if(f.isSpotLight){let e=r.spot[c];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),c++}else if(f.isRectAreaLight){let e=r.rectArea[l];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),o.identity(),a.copy(f.matrixWorld),a.premultiply(d),o.extractRotation(a),e.halfWidth.set(f.width*.5,0,0),e.halfHeight.set(0,f.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),l++}else if(f.isPointLight){let e=r.point[s];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),s++}else if(f.isHemisphereLight){let e=r.hemi[u];e.direction.setFromMatrixPosition(f.matrixWorld),e.direction.transformDirection(d),u++}}}return{setup:s,setupView:c,state:r}}function rm(e){let t=new nm(e),n=[],r=[];function i(e){l.camera=e,n.length=0,r.length=0}function a(e){n.push(e)}function o(e){r.push(e)}function s(){t.setup(n)}function c(e){t.setupView(n,e)}let l={lightsArray:n,shadowsArray:r,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:s,setupLightsView:c,pushLight:a,pushShadow:o}}function im(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new rm(e),t.set(n,[a])):r>=i.length?(a=new rm(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var am=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,om=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function sm(e,t,n){let r=new Tc,i=new J,a=new J,o=new Fa,s=new bu({depthPacking:Di}),c=new xu,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new Ks({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new J},radius:{value:4}},vertexShader:am,fragmentShader:om}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new Cs;m.setAttribute(`position`,new ps(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new Fs(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==3&&this.type===3,m=_===3&&this.type!==3;for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){console.warn(`THREE.WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let h=d.getFrameExtents();if(i.multiply(h),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/h.x),i.x=a.x*h.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/h.y),i.y=a.y*h.y,d.mapSize.y=a.y)),d.map===null||p===!0||m===!0){let e=this.type===3?{}:{minFilter:pr,magFilter:pr};d.map!==null&&d.map.dispose(),d.map=new La(i.x,i.y,e),d.map.texture.name=l.name+`.shadowMap`,d.camera.updateProjectionMatrix()}e.setRenderTarget(d.map),e.clear();let g=d.getViewportCount();for(let e=0;e<g;e++){let t=d.getViewport(e);o.set(a.x*t.x,a.y*t.y,a.x*t.z,a.y*t.w),f.viewport(o),d.updateMatrices(l,e),r=d.getFrustum(),b(n,s,d.camera,l,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null&&(n.mapPass=new La(i.x,i.y)),f.uniforms.shadow_pass.value=n.map.texture,f.uniforms.resolution.value=n.mapSize,f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value=n.mapSize,p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s){if(n.visible===!1)return;if(n.layers.test(i.layers)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&s===3)&&(!n.frustumCulled||r.intersectsObject(n))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),c=n.material;if(Array.isArray(c)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=c[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,s);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(c.visible){let t=y(n,c,o,s);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let c=n.children;for(let e=0,t=c.length;e<t;e++)b(c[e],i,a,o,s)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}var cm={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3};function lm(e,t){function n(){let t=!1,n=new Fa,r=null,i=new Fa(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?R(e.DEPTH_TEST):z(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=cm[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(r&&(t=1-t),e.clearDepth(t),o=t)},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?R(e.STENCIL_TEST):z(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c=new WeakMap,l=new WeakMap,u={},d={},f=new WeakMap,p=[],m=null,h=!1,g=null,_=null,v=null,y=null,b=null,x=null,S=null,C=new X(0,0,0),w=0,T=!1,E=null,D=null,O=null,k=null,A=null,j=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),M=!1,N=0,P=e.getParameter(e.VERSION);P.indexOf(`WebGL`)===-1?P.indexOf(`OpenGL ES`)!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(P)[1]),M=N>=2):(N=parseFloat(/^WebGL (\d)/.exec(P)[1]),M=N>=1);let F=null,I={},ee=e.getParameter(e.SCISSOR_BOX),te=e.getParameter(e.VIEWPORT),ne=new Fa().fromArray(ee),re=new Fa().fromArray(te);function L(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ie={};ie[e.TEXTURE_2D]=L(e.TEXTURE_2D,e.TEXTURE_2D,1),ie[e.TEXTURE_CUBE_MAP]=L(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ie[e.TEXTURE_2D_ARRAY]=L(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ie[e.TEXTURE_3D]=L(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),R(e.DEPTH_TEST),o.setFunc(3),V(!1),de(1),R(e.CULL_FACE),le(0);function R(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function z(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function ae(t,n){return d[t]!==n&&(e.bindFramebuffer(t,n),d[t]=n,t===e.DRAW_FRAMEBUFFER&&(d[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(d[e.DRAW_FRAMEBUFFER]=n),!0)}function oe(t,n){let r=p,i=!1;if(t){r=f.get(n),r===void 0&&(r=[],f.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function se(t){return m!==t&&(e.useProgram(t),m=t,!0)}let B={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};B[103]=e.MIN,B[104]=e.MAX;let ce={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function le(t,n,r,i,a,o,s,c,l,u){if(t===0)h===!0&&(z(e.BLEND),h=!1);else if(h===!1&&(R(e.BLEND),h=!0),t!==5){if(t!==g||u!==T){if((_!==100||b!==100)&&(e.blendEquation(e.FUNC_ADD),_=100,b=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:console.error(`THREE.WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:console.error(`THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:console.error(`THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:console.error(`THREE.WebGLState: Invalid blending: `,t)}v=null,y=null,x=null,S=null,C.set(0,0,0),w=0,g=t,T=u}}else a||=n,o||=r,s||=i,(n!==_||a!==b)&&(e.blendEquationSeparate(B[n],B[a]),_=n,b=a),(r!==v||i!==y||o!==x||s!==S)&&(e.blendFuncSeparate(ce[r],ce[i],ce[o],ce[s]),v=r,y=i,x=o,S=s),(c.equals(C)===!1||l!==w)&&(e.blendColor(c.r,c.g,c.b,l),C.copy(c),w=l),g=t,T=!1}function ue(t,n){t.side===2?z(e.CULL_FACE):R(e.CULL_FACE);let r=t.side===1;n&&(r=!r),V(r),t.blending===1&&t.transparent===!1?le(0):le(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),U(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?R(e.SAMPLE_ALPHA_TO_COVERAGE):z(e.SAMPLE_ALPHA_TO_COVERAGE)}function V(t){E!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),E=t)}function de(t){t===0?z(e.CULL_FACE):(R(e.CULL_FACE),t!==D&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),D=t}function H(t){t!==O&&(M&&e.lineWidth(t),O=t)}function U(t,n,r){t?(R(e.POLYGON_OFFSET_FILL),(k!==n||A!==r)&&(e.polygonOffset(n,r),k=n,A=r)):z(e.POLYGON_OFFSET_FILL)}function fe(t){t?R(e.SCISSOR_TEST):z(e.SCISSOR_TEST)}function pe(t){t===void 0&&(t=e.TEXTURE0+j-1),F!==t&&(e.activeTexture(t),F=t)}function me(t,n,r){r===void 0&&(r=F===null?e.TEXTURE0+j-1:F);let i=I[r];i===void 0&&(i={type:void 0,texture:void 0},I[r]=i),(i.type!==t||i.texture!==n)&&(F!==r&&(e.activeTexture(r),F=r),e.bindTexture(t,n||ie[t]),i.type=t,i.texture=n)}function he(){let t=I[F];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function ge(){try{e.compressedTexImage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function _e(){try{e.compressedTexImage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function ve(){try{e.texSubImage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function ye(){try{e.texSubImage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function be(){try{e.compressedTexSubImage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function xe(){try{e.compressedTexSubImage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Se(){try{e.texStorage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Ce(){try{e.texStorage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function we(){try{e.texImage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Te(){try{e.texImage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Ee(t){ne.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ne.copy(t))}function De(t){re.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),re.copy(t))}function Oe(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),r.set(t,i))}function ke(t,n){let r=l.get(n).get(t);c.get(n)!==r&&(e.uniformBlockBinding(n,r,t.__bindingPointIndex),c.set(n,r))}function Ae(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),u={},F=null,I={},d={},f=new WeakMap,p=[],m=null,h=!1,g=null,_=null,v=null,y=null,b=null,x=null,S=null,C=new X(0,0,0),w=0,T=!1,E=null,D=null,O=null,k=null,A=null,ne.set(0,0,e.canvas.width,e.canvas.height),re.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:R,disable:z,bindFramebuffer:ae,drawBuffers:oe,useProgram:se,setBlending:le,setMaterial:ue,setFlipSided:V,setCullFace:de,setLineWidth:H,setPolygonOffset:U,setScissorTest:fe,activeTexture:pe,bindTexture:me,unbindTexture:he,compressedTexImage2D:ge,compressedTexImage3D:_e,texImage2D:we,texImage3D:Te,updateUBOMapping:Oe,uniformBlockBinding:ke,texStorage2D:Se,texStorage3D:Ce,texSubImage2D:ve,texSubImage3D:ye,compressedTexSubImage2D:be,compressedTexSubImage3D:xe,scissor:Ee,viewport:De,reset:Ae}}function um(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new J,u=new WeakMap,d,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function m(e,t){return p?new OffscreenCanvas(e,t):ga(`canvas`)}function h(e,t,n){let r=1,i=ce(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);d===void 0&&(d=m(n,a));let o=t?m(n,a):d;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),console.warn(`THREE.WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&console.warn(`THREE.WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function g(e){return e.generateMipmaps}function _(t){e.generateMipmap(t)}function v(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function y(n,r,i,a,o=!1){if(n!==null){if(e[n]!==void 0)return e[n];console.warn(`THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let s=r;if(r===e.RED&&(i===e.FLOAT&&(s=e.R32F),i===e.HALF_FLOAT&&(s=e.R16F),i===e.UNSIGNED_BYTE&&(s=e.R8)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(s=e.R8UI),i===e.UNSIGNED_SHORT&&(s=e.R16UI),i===e.UNSIGNED_INT&&(s=e.R32UI),i===e.BYTE&&(s=e.R8I),i===e.SHORT&&(s=e.R16I),i===e.INT&&(s=e.R32I)),r===e.RG&&(i===e.FLOAT&&(s=e.RG32F),i===e.HALF_FLOAT&&(s=e.RG16F),i===e.UNSIGNED_BYTE&&(s=e.RG8)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(s=e.RG8UI),i===e.UNSIGNED_SHORT&&(s=e.RG16UI),i===e.UNSIGNED_INT&&(s=e.RG32UI),i===e.BYTE&&(s=e.RG8I),i===e.SHORT&&(s=e.RG16I),i===e.INT&&(s=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(s=e.RGB8UI),i===e.UNSIGNED_SHORT&&(s=e.RGB16UI),i===e.UNSIGNED_INT&&(s=e.RGB32UI),i===e.BYTE&&(s=e.RGB8I),i===e.SHORT&&(s=e.RGB16I),i===e.INT&&(s=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(s=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(s=e.RGBA16UI),i===e.UNSIGNED_INT&&(s=e.RGBA32UI),i===e.BYTE&&(s=e.RGBA8I),i===e.SHORT&&(s=e.RGBA16I),i===e.INT&&(s=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_INT_5_9_9_9_REV&&(s=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(s=e.R11F_G11F_B10F)),r===e.RGBA){let t=o?Ai:wa.getTransfer(a);i===e.FLOAT&&(s=e.RGBA32F),i===e.HALF_FLOAT&&(s=e.RGBA16F),i===e.UNSIGNED_BYTE&&(s=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT_4_4_4_4&&(s=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(s=e.RGB5_A1)}return(s===e.R16F||s===e.R32F||s===e.RG16F||s===e.RG32F||s===e.RGBA16F||s===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),s}function b(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,console.warn(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function x(e,t){return g(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps!==void 0&&e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function S(e){let t=e.target;t.removeEventListener(`dispose`,S),w(t),t.isVideoTexture&&u.delete(t)}function C(e){let t=e.target;t.removeEventListener(`dispose`,C),E(t)}function w(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=f.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&T(e),Object.keys(i).length===0&&f.delete(n)}r.remove(e)}function T(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=f.get(i);delete a[n.__cacheKey],o.memory.textures--}function E(t){let n=r.get(t);if(t.depthTexture&&(t.depthTexture.dispose(),r.remove(t.depthTexture)),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let i=t.textures;for(let t=0,n=i.length;t<n;t++){let n=r.get(i[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(i[t])}r.remove(t)}let D=0;function O(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function k(t,i){let a=r.get(t);if(t.isVideoTexture&&se(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)console.warn(`THREE.WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)console.warn(`THREE.WebGLRenderer: Texture marked for update but image is incomplete`);else{ee(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}let A={[ur]:e.REPEAT,[dr]:e.CLAMP_TO_EDGE,[fr]:e.MIRRORED_REPEAT},j={[pr]:e.NEAREST,[mr]:e.NEAREST_MIPMAP_NEAREST,[hr]:e.NEAREST_MIPMAP_LINEAR,[gr]:e.LINEAR,[_r]:e.LINEAR_MIPMAP_NEAREST,[vr]:e.LINEAR_MIPMAP_LINEAR},M={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function N(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&console.warn(`THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,A[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,A[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,A[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,j[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,j[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,M[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function P(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,S));let i=n.source,a=f.get(i);a===void 0&&(a={},f.set(i,a));let s=O(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&T(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function F(e,t,n){return Math.floor(Math.floor(e/n)/t)}function I(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=F(n.start,r.width,4),c=F(t.start,r.width,4);n.start<=i+1&&a===c&&F(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=e.getParameter(e.UNPACK_ROW_LENGTH),l=e.getParameter(e.UNPACK_SKIP_PIXELS),u=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;e.pixelStorei(e.UNPACK_SKIP_PIXELS,u),e.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,c),e.pixelStorei(e.UNPACK_SKIP_PIXELS,l),e.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function ee(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=P(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let d=r.get(u);if(u.version!==d.__version||l===!0){n.activeTexture(e.TEXTURE0+s);let t=wa.getPrimaries(wa.workingColorSpace),r=o.colorSpace===``?null:wa.getPrimaries(o.colorSpace),f=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,f);let p=h(o.image,!1,i.maxTextureSize);p=B(o,p);let m=a.convert(o.format,o.colorSpace),v=a.convert(o.type),S=y(o.internalFormat,m,v,o.colorSpace,o.isVideoTexture);N(c,o);let C,w=o.mipmaps,T=o.isVideoTexture!==!0,E=d.__version===void 0||l===!0,D=u.dataReady,O=x(o,p);if(o.isDepthTexture)S=b(o.format===Ir,o.type),E&&(T?n.texStorage2D(e.TEXTURE_2D,1,S,p.width,p.height):n.texImage2D(e.TEXTURE_2D,0,S,p.width,p.height,0,m,v,null));else if(o.isDataTexture){if(w.length>0){T&&E&&n.texStorage2D(e.TEXTURE_2D,O,S,w[0].width,w[0].height);for(let t=0,r=w.length;t<r;t++)C=w[t],T?D&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,C.width,C.height,m,v,C.data):n.texImage2D(e.TEXTURE_2D,t,S,C.width,C.height,0,m,v,C.data);o.generateMipmaps=!1}else T?(E&&n.texStorage2D(e.TEXTURE_2D,O,S,p.width,p.height),D&&I(o,p,m,v)):n.texImage2D(e.TEXTURE_2D,0,S,p.width,p.height,0,m,v,p.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){T&&E&&n.texStorage3D(e.TEXTURE_2D_ARRAY,O,S,w[0].width,w[0].height,p.depth);for(let t=0,r=w.length;t<r;t++)if(C=w[t],o.format!==1023){if(m!==null){if(T){if(D){if(o.layerUpdates.size>0){let r=hd(C.width,C.height,o.format,o.type);for(let i of o.layerUpdates){let a=C.data.subarray(i*r/C.data.BYTES_PER_ELEMENT,(i+1)*r/C.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,C.width,C.height,1,m,a)}o.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,C.width,C.height,p.depth,m,C.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,S,C.width,C.height,p.depth,0,C.data,0,0)}else console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else T?D&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,C.width,C.height,p.depth,m,v,C.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,S,C.width,C.height,p.depth,0,m,v,C.data)}else{T&&E&&n.texStorage2D(e.TEXTURE_2D,O,S,w[0].width,w[0].height);for(let t=0,r=w.length;t<r;t++)C=w[t],o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,C.width,C.height,m,v,C.data):n.texImage2D(e.TEXTURE_2D,t,S,C.width,C.height,0,m,v,C.data):m===null?console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,C.width,C.height,m,C.data):n.compressedTexImage2D(e.TEXTURE_2D,t,S,C.width,C.height,0,C.data)}}else if(o.isDataArrayTexture){if(T){if(E&&n.texStorage3D(e.TEXTURE_2D_ARRAY,O,S,p.width,p.height,p.depth),D){if(o.layerUpdates.size>0){let t=hd(p.width,p.height,o.format,o.type);for(let r of o.layerUpdates){let i=p.data.subarray(r*t/p.data.BYTES_PER_ELEMENT,(r+1)*t/p.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,r,p.width,p.height,1,m,v,i)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,p.width,p.height,p.depth,m,v,p.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,S,p.width,p.height,p.depth,0,m,v,p.data)}else if(o.isData3DTexture)T?(E&&n.texStorage3D(e.TEXTURE_3D,O,S,p.width,p.height,p.depth),D&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,p.width,p.height,p.depth,m,v,p.data)):n.texImage3D(e.TEXTURE_3D,0,S,p.width,p.height,p.depth,0,m,v,p.data);else if(o.isFramebufferTexture){if(E){if(T)n.texStorage2D(e.TEXTURE_2D,O,S,p.width,p.height);else{let t=p.width,r=p.height;for(let i=0;i<O;i++)n.texImage2D(e.TEXTURE_2D,i,S,t,r,0,m,v,null),t>>=1,r>>=1}}}else if(w.length>0){if(T&&E){let t=ce(w[0]);n.texStorage2D(e.TEXTURE_2D,O,S,t.width,t.height)}for(let t=0,r=w.length;t<r;t++)C=w[t],T?D&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m,v,C):n.texImage2D(e.TEXTURE_2D,t,S,m,v,C);o.generateMipmaps=!1}else if(T){if(E){let t=ce(p);n.texStorage2D(e.TEXTURE_2D,O,S,t.width,t.height)}D&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,m,v,p)}else n.texImage2D(e.TEXTURE_2D,0,S,m,v,p);g(o)&&_(c),d.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function te(t,o,s){if(o.image.length!==6)return;let c=P(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=wa.getPrimaries(wa.workingColorSpace),r=o.colorSpace===``?null:wa.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=h(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=B(o,m[e]);let v=m[0],b=a.convert(o.format,o.colorSpace),S=a.convert(o.type),C=y(o.internalFormat,b,S,o.colorSpace),w=o.isVideoTexture!==!0,T=u.__version===void 0||c===!0,E=l.dataReady,D=x(o,v);N(e.TEXTURE_CUBE_MAP,o);let O;if(f){w&&T&&n.texStorage2D(e.TEXTURE_CUBE_MAP,D,C,v.width,v.height);for(let t=0;t<6;t++){O=m[t].mipmaps;for(let r=0;r<O.length;r++){let i=O[r];o.format===1023?w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,b,S,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,C,i.width,i.height,0,b,S,i.data):b===null?console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):w?E&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,b,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,C,i.width,i.height,0,i.data)}}}else{if(O=o.mipmaps,w&&T){O.length>0&&D++;let t=ce(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,D,C,t.width,t.height)}for(let t=0;t<6;t++)if(p){w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,b,S,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,C,m[t].width,m[t].height,0,b,S,m[t].data);for(let r=0;r<O.length;r++){let i=O[r].image[t].image;w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,b,S,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,C,i.width,i.height,0,b,S,i.data)}}else{w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,b,S,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,C,b,S,m[t]);for(let r=0;r<O.length;r++){let i=O[r];w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,b,S,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,C,b,S,i.image[t])}}}g(o)&&_(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ne(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=y(o.internalFormat,d,f,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),oe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,ae(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function re(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=b(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=ae(n);oe(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,l,o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,l,o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=y(o.internalFormat,c,l,o.colorSpace),d=ae(n);r&&oe(n)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,d,u,n.width,n.height):oe(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,d,u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function L(t,i){if(i&&i.isWebGLCubeRenderTarget)throw Error(`Depth Texture with cube render targets is not supported`);if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`renderTarget.depthTexture must be an instance of THREE.DepthTexture`);let a=r.get(i.depthTexture);a.__renderTarget=i,a.__webglTexture&&i.depthTexture.image.width===i.width&&i.depthTexture.image.height===i.height||(i.depthTexture.image.width=i.width,i.depthTexture.image.height=i.height,i.depthTexture.needsUpdate=!0),k(i.depthTexture,0);let o=a.__webglTexture,c=ae(i);if(i.depthTexture.format===1026)oe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,o,0,c):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,o,0);else if(i.depthTexture.format===1027)oe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,o,0,c):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,o,0);else throw Error(`Unknown depthTexture format`)}function ie(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)throw Error(`target.depthTexture not supported in Cube render targets`);let e=t.texture.mipmaps;e&&e.length>0?L(i.__webglFramebuffer[0],t):L(i.__webglFramebuffer,t)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),re(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else{let r=t.texture.mipmaps;if(r&&r.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),re(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}let R=[],z=[];function ae(e){return Math.min(i.maxSamples,e.samples)}function oe(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function se(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}function B(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(wa.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&console.warn(`THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):console.error(`THREE.WebGLTextures: Unsupported texture color space:`,n)),t}function ce(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=D;return e>=i.maxTextures&&console.warn(`THREE.WebGLTextures: Trying to use `+e+` texture units while this GPU supports only `+i.maxTextures),D+=1,e},this.resetTextureUnits=function(){D=0},this.setTexture2D=k,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ee(a,t,i):n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i)},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ee(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=function(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?te(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)},this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&ne(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ie(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,C);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps&&i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps&&i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&oe(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=y(r.internalFormat,i,o,r.colorSpace,t.isXRRenderTarget===!0),u=ae(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),re(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),N(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps&&i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)ne(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else ne(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);g(i)&&_(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),N(c,a),ne(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),g(a)&&_(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),N(r,i),i.mipmaps&&i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)ne(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else ne(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);g(i)&&_(r),n.unbindTexture()}t.depthBuffer&&ie(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(g(a)){let t=v(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),_(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(oe(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer);let f=t.texture.mipmaps;f&&f.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(R.length=0,z.length=0,R.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.resolveDepthBuffer===!1&&(R.push(l),z.push(l),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,z)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,R))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.resolveDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ie,this.setupFrameBufferTexture=ne,this.useMultisampledRTT=oe}function dm(e,t){function n(n,r=``){let i,a=wa.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var fm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,pm=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,mm=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Gc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ks({vertexShader:fm,fragmentShader:pm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Fs(new pu(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},hm=class extends Ii{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new mm,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new J,C=null,w=new Zs;w.viewport=new Fa;let T=new Zs;T.viewport=new Fa;let E=[w,T],D=new Qu,O=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new ac,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new ac,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new ac,b[e]=t),t.getHandSpace()};function A(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function j(){r.removeEventListener(`select`,A),r.removeEventListener(`selectstart`,A),r.removeEventListener(`selectend`,A),r.removeEventListener(`squeeze`,A),r.removeEventListener(`squeezestart`,A),r.removeEventListener(`squeezeend`,A),r.removeEventListener(`end`,j),r.removeEventListener(`inputsourceschange`,M);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}O=null,k=null,h.reset();for(let e in g)delete g[e];e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,re.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&console.warn(`THREE.WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&console.warn(`THREE.WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,A),r.addEventListener(`selectstart`,A),r.addEventListener(`selectend`,A),r.addEventListener(`squeeze`,A),r.addEventListener(`squeezestart`,A),r.addEventListener(`squeezeend`,A),r.addEventListener(`end`,j),r.addEventListener(`inputsourceschange`,M),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?Ir:Fr,a=_.stencil?kr:wr);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new La(d.textureWidth,d.textureHeight,{format:Pr,type:yr,depthTexture:new Wc(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new La(f.framebufferWidth,f.framebufferHeight,{format:Pr,type:yr,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),re.setContext(r),re.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function M(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}let N=new Y,P=new Y;function F(e,t,n){N.setFromMatrixPosition(t.matrixWorld),P.setFromMatrixPosition(n.matrixWorld);let r=N.distanceTo(P),i=t.projectionMatrix.elements,a=n.projectionMatrix.elements,o=i[14]/(i[10]-1),s=i[14]/(i[10]+1),c=(i[9]+1)/i[5],l=(i[9]-1)/i[5],u=(i[8]-1)/i[0],d=(a[8]+1)/a[0],f=o*u,p=o*d,m=r/(-u+d),h=m*-u;if(t.matrixWorld.decompose(e.position,e.quaternion,e.scale),e.translateX(h),e.translateZ(m),e.matrixWorld.compose(e.position,e.quaternion,e.scale),e.matrixWorldInverse.copy(e.matrixWorld).invert(),i[10]===-1)e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse);else{let t=o+m,n=s+m,i=f-h,a=p+(r-h),u=c*s/n*t,d=l*s/n*t;e.projectionMatrix.makePerspective(i,a,u,d,t,n),e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}}function I(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),D.near=T.near=w.near=t,D.far=T.far=w.far=n,(O!==D.near||k!==D.far)&&(r.updateRenderState({depthNear:D.near,depthFar:D.far}),O=D.near,k=D.far),D.layers.mask=e.layers.mask|6,w.layers.mask=D.layers.mask&3,T.layers.mask=D.layers.mask&5;let i=e.parent,a=D.cameras;I(D,i);for(let e=0;e<a.length;e++)I(a[e],i);a.length===2?F(D,w,T):D.projectionMatrix.copy(w.projectionMatrix),ee(e,D,i)};function ee(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=Bi*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(D)},this.getCameraTexture=function(e){return g[e]};let te=null;function ne(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==D.cameras.length&&(D.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=E[n];o===void 0&&(o=new Zs,o.layers.enable(n),o.viewport=new Fa,E[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(D.matrix.copy(o.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),i===!0&&D.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new Gc,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}te&&te(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}let re=new _d;re.setAnimationLoop(ne),this.setAnimationLoop=function(e){te=e},this.dispose=function(){}}},gm=new wo,_m=new mo;function vm(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,Hs(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isMeshBasicMaterial||t.isMeshLambertMaterial?a(e,t):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,gm.copy(o),gm.x*=-1,gm.y*=-1,gm.z*=-1,a.isCubeTexture&&a.isRenderTargetTexture===!1&&(gm.y*=-1,gm.z*=-1),e.envMapRotation.value.setFromMatrix4(_m.makeRotationFromEuler(gm)),e.flipEnvMap.value=a.isCubeTexture&&a.isRenderTargetTexture===!1?-1:1,e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessRange[0],e.iridescenceThicknessMaximum.value=t.iridescenceThicknessRange[1],t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function ym(e,t,n,r){let i={},a={},o=[],s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(e,t){let n=t.program;r.uniformBlockBinding(e,n)}function l(e,n){let o=i[e.id];o===void 0&&(m(e),o=u(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let c=t.render.frame;a[e.id]!==c&&(f(e),a[e.id]=c)}function u(t){let n=d();t.__bindingPointIndex=n;let r=e.createBuffer(),i=t.__size,a=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,r),e.bufferData(e.UNIFORM_BUFFER,i,a),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,n,r),r}function d(){for(let e=0;e<s;e++)if(o.indexOf(e)===-1)return o.push(e),e;return console.error(`THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached.`),0}function f(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let t=0,n=r.length;t<n;t++){let n=Array.isArray(r[t])?r[t]:[r[t]];for(let r=0,i=n.length;r<i;r++){let i=n[r];if(p(i,t,r,a)===!0){let t=i.__offset,n=Array.isArray(i.value)?i.value:[i.value],r=0;for(let a=0;a<n.length;a++){let o=n[a],s=h(o);typeof o==`number`||typeof o==`boolean`?(i.__data[0]=o,e.bufferSubData(e.UNIFORM_BUFFER,t+r,i.__data)):o.isMatrix3?(i.__data[0]=o.elements[0],i.__data[1]=o.elements[1],i.__data[2]=o.elements[2],i.__data[3]=0,i.__data[4]=o.elements[3],i.__data[5]=o.elements[4],i.__data[6]=o.elements[5],i.__data[7]=0,i.__data[8]=o.elements[6],i.__data[9]=o.elements[7],i.__data[10]=o.elements[8],i.__data[11]=0):(o.toArray(i.__data,r),r+=s.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,t,i.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function p(e,t,n,r){let i=e.value,a=t+`_`+n;if(r[a]===void 0)return r[a]=typeof i==`number`||typeof i==`boolean`?i:i.clone(),!0;{let e=r[a];if(typeof i==`number`||typeof i==`boolean`){if(e!==i)return r[a]=i,!0}else if(e.equals(i)===!1)return e.copy(i),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let e=0,t=r.length;e<t;e++){let t=r[e],i=Array.isArray(t.value)?t.value:[t.value];for(let e=0,r=i.length;e<r;e++){let r=h(i[e]),a=n%16,o=a%r.boundary,s=a+o;n+=o,s!==0&&16-s<r.storage&&(n+=16-s),t.__data=new Float32Array(r.storage/Float32Array.BYTES_PER_ELEMENT),t.__offset=n,n+=r.storage}}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e){let t={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(t.boundary=4,t.storage=4):e.isVector2?(t.boundary=8,t.storage=8):e.isVector3||e.isColor?(t.boundary=16,t.storage=12):e.isVector4?(t.boundary=16,t.storage=16):e.isMatrix3?(t.boundary=48,t.storage=48):e.isMatrix4?(t.boundary=64,t.storage=64):e.isTexture?console.warn(`THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.`):console.warn(`THREE.WebGLRenderer: Unsupported uniform value type.`,e),t}function g(t){let n=t.target;n.removeEventListener(`dispose`,g);let r=o.indexOf(n.__bindingPointIndex);o.splice(r,1),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);o=[],i={},a={}}return{bind:c,update:l,dispose:_}}var bm=class{constructor(e={}){let{canvas:t=_a(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);f=n.getContextAttributes().alpha}else f=a;let p=new Uint32Array(4),m=new Int32Array(4),h=null,g=null,_=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,b=!1;this._outputColorSpace=Oi;let x=0,S=0,C=null,w=-1,T=null,E=new Fa,D=new Fa,O=null,k=new X(0),A=0,j=t.width,M=t.height,N=1,P=null,F=null,I=new Fa(0,0,j,M),ee=new Fa(0,0,j,M),te=!1,ne=new Tc,re=!1,L=!1,ie=new mo,R=new Y,z=new Fa,ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},oe=!1;function se(){return C===null?N:1}let B=n;function ce(e,n){return t.getContext(e,n)}try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r180`),t.addEventListener(`webglcontextlost`,Me,!1),t.addEventListener(`webglcontextrestored`,Ne,!1),t.addEventListener(`webglcontextcreationerror`,Pe,!1),B===null){let t=`webgl2`;if(B=ce(t,e),B===null)throw ce(t)?Error(`Error creating WebGL context with your selected attributes.`):Error(`Error creating WebGL context.`)}}catch(e){throw console.error(`THREE.WebGLRenderer: `+e.message),e}let le,ue,V,de,H,U,fe,pe,me,he,ge,_e,ve,ye,be,xe,Se,Ce,we,Te,Ee,De,Oe,ke;function Ae(){le=new Qd(B),le.init(),De=new dm(B,le),ue=new Dd(B,le,e,De),V=new lm(B,le),ue.reversedDepthBuffer&&d&&V.buffers.depth.setReversed(!0),de=new tf(B),H=new qp,U=new um(B,le,V,H,ue,De,de),fe=new kd(y),pe=new Zd(y),me=new vd(B),Oe=new Td(B,me),he=new $d(B,me,de,Oe),ge=new rf(B,he,me,de),we=new nf(B,ue,U),xe=new Od(H),_e=new Kp(y,fe,pe,le,ue,Oe,xe),ve=new vm(y,H),ye=new Zp,be=new im(le),Ce=new wd(y,fe,pe,V,ge,f,s),Se=new sm(y,ge,ue),ke=new ym(B,de,ue,V),Te=new Ed(B,le,de),Ee=new ef(B,le,de),de.programs=_e.programs,y.capabilities=ue,y.extensions=le,y.properties=H,y.renderLists=ye,y.shadowMap=Se,y.state=V,y.info=de}Ae();let je=new hm(y,B);this.xr=je,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let e=le.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=le.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(e){e!==void 0&&(N=e,this.setSize(j,M,!1))},this.getSize=function(e){return e.set(j,M)},this.setSize=function(e,n,r=!0){je.isPresenting?console.warn(`THREE.WebGLRenderer: Can't change size while VR device is presenting.`):(j=e,M=n,t.width=Math.floor(e*N),t.height=Math.floor(n*N),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(j*N,M*N).floor()},this.setDrawingBufferSize=function(e,n,r){j=e,M=n,N=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.getCurrentViewport=function(e){return e.copy(E)},this.getViewport=function(e){return e.copy(I)},this.setViewport=function(e,t,n,r){e.isVector4?I.set(e.x,e.y,e.z,e.w):I.set(e,t,n,r),V.viewport(E.copy(I).multiplyScalar(N).round())},this.getScissor=function(e){return e.copy(ee)},this.setScissor=function(e,t,n,r){e.isVector4?ee.set(e.x,e.y,e.z,e.w):ee.set(e,t,n,r),V.scissor(D.copy(ee).multiplyScalar(N).round())},this.getScissorTest=function(){return te},this.setScissorTest=function(e){V.setScissorTest(te=e)},this.setOpaqueSort=function(e){P=e},this.setTransparentSort=function(e){F=e},this.getClearColor=function(e){return e.copy(Ce.getClearColor())},this.setClearColor=function(){Ce.setClearColor(...arguments)},this.getClearAlpha=function(){return Ce.getClearAlpha()},this.setClearAlpha=function(){Ce.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(C!==null){let t=C.texture.format;e=t===1033||t===1031||t===1029}if(e){let e=C.texture.type,t=e===1009||e===1014||e===1012||e===1020||e===1017||e===1018,n=Ce.getClearColor(),r=Ce.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(p[0]=i,p[1]=a,p[2]=o,p[3]=r,B.clearBufferuiv(B.COLOR,0,p)):(m[0]=i,m[1]=a,m[2]=o,m[3]=r,B.clearBufferiv(B.COLOR,0,m))}else r|=B.COLOR_BUFFER_BIT}t&&(r|=B.DEPTH_BUFFER_BIT),n&&(r|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),B.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener(`webglcontextlost`,Me,!1),t.removeEventListener(`webglcontextrestored`,Ne,!1),t.removeEventListener(`webglcontextcreationerror`,Pe,!1),Ce.dispose(),ye.dispose(),be.dispose(),H.dispose(),fe.dispose(),pe.dispose(),ge.dispose(),Oe.dispose(),ke.dispose(),_e.dispose(),je.dispose(),je.removeEventListener(`sessionstart`,Ve),je.removeEventListener(`sessionend`,He),Ue.stop()};function Me(e){e.preventDefault(),console.log(`THREE.WebGLRenderer: Context Lost.`),b=!0}function Ne(){console.log(`THREE.WebGLRenderer: Context Restored.`),b=!1;let e=de.autoReset,t=Se.enabled,n=Se.autoUpdate,r=Se.needsUpdate,i=Se.type;Ae(),de.autoReset=e,Se.enabled=t,Se.autoUpdate=n,Se.needsUpdate=r,Se.type=i}function Pe(e){console.error(`THREE.WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function Fe(e){let t=e.target;t.removeEventListener(`dispose`,Fe),Ie(t)}function Ie(e){Le(e),H.remove(e)}function Le(e){let t=H.get(e).programs;t!==void 0&&(t.forEach(function(e){_e.releaseProgram(e)}),e.isShaderMaterial&&_e.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ae);let o=i.isMesh&&i.matrixWorld.determinant()<0,s=Qe(e,t,n,r,i);V.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=he.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;Oe.setup(i,r,s,n,c);let h,g=Te;if(c!==null&&(h=me.get(c),g=Ee,g.setIndex(h)),i.isMesh)r.wireframe===!0?(V.setLineWidth(r.wireframeLinewidth*se()),g.setMode(B.LINES)):g.setMode(B.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),V.setLineWidth(e*se()),i.isLineSegments?g.setMode(B.LINES):i.isLineLoop?g.setMode(B.LINE_LOOP):g.setMode(B.LINE_STRIP)}else i.isPoints?g.setMode(B.POINTS):i.isSprite&&g.setMode(B.TRIANGLES);if(i.isBatchedMesh){if(i._multiDrawInstances!==null)ya(`THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection.`),g.renderMultiDrawInstances(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount,i._multiDrawInstances);else if(le.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?me.get(c).bytesPerElement:1,o=H.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(B,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function Re(e,t,n){e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Ye(e,t,n),e.side=0,e.needsUpdate=!0,Ye(e,t,n),e.side=2):Ye(e,t,n)}this.compile=function(e,t,n=null){n===null&&(n=e),g=be.get(n),g.init(t),v.push(g),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(g.pushLight(e),e.castShadow&&g.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(g.pushLight(e),e.castShadow&&g.pushShadow(e))}),g.setupLights();let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let t=e.material;if(t){if(Array.isArray(t))for(let i=0;i<t.length;i++){let a=t[i];Re(a,n,e),r.add(a)}else Re(t,n,e),r.add(t)}}),g=v.pop(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){H.get(e).currentProgram.isReady()&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}le.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let ze=null;function Be(e){ze&&ze(e)}function Ve(){Ue.stop()}function He(){Ue.start()}let Ue=new _d;Ue.setAnimationLoop(Be),typeof self<`u`&&Ue.setContext(self),this.setAnimationLoop=function(e){ze=e,je.setAnimationLoop(e),e===null?Ue.stop():Ue.start()},je.addEventListener(`sessionstart`,Ve),je.addEventListener(`sessionend`,He),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){console.error(`THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(b===!0)return;if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),je.enabled===!0&&je.isPresenting===!0&&(je.cameraAutoUpdate===!0&&je.updateCamera(t),t=je.getCamera()),e.isScene===!0&&e.onBeforeRender(y,e,t,C),g=be.get(e,v.length),g.init(t),v.push(g),ie.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),ne.setFromProjectionMatrix(ie,Fi,t.reversedDepth),L=this.localClippingEnabled,re=xe.init(this.clippingPlanes,L),h=ye.get(e,_.length),h.init(),_.push(h),je.enabled===!0&&je.isPresenting===!0){let e=y.xr.getDepthSensingMesh();e!==null&&We(e,t,-1/0,y.sortObjects)}We(e,t,0,y.sortObjects),h.finish(),y.sortObjects===!0&&h.sort(P,F),oe=je.enabled===!1||je.isPresenting===!1||je.hasDepthSensing()===!1,oe&&Ce.addToRenderList(h,e),this.info.render.frame++,re===!0&&xe.beginShadows();let n=g.state.shadowsArray;Se.render(n,e,t),re===!0&&xe.endShadows(),this.info.autoReset===!0&&this.info.reset();let r=h.opaque,i=h.transmissive;if(g.setupLights(),t.isArrayCamera){let n=t.cameras;if(i.length>0)for(let t=0,a=n.length;t<a;t++)Ke(r,i,e,n[t]);oe&&Ce.render(e);for(let t=0,r=n.length;t<r;t++){let r=n[t];Ge(h,e,r,r.viewport)}}else i.length>0&&Ke(r,i,e,t),oe&&Ce.render(e),Ge(h,e,t);C!==null&&S===0&&(U.updateMultisampleRenderTarget(C),U.updateRenderTargetMipmap(C)),e.isScene===!0&&e.onAfterRender(y,e,t),Oe.resetDefaultState(),w=-1,T=null,v.pop(),v.length>0?(g=v[v.length-1],re===!0&&xe.setGlobalState(y.clippingPlanes,g.state.camera)):g=null,_.pop(),h=_.length>0?_[_.length-1]:null};function We(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)g.pushLight(e),e.castShadow&&g.pushShadow(e);else if(e.isSprite){if(!e.frustumCulled||ne.intersectsSprite(e)){r&&z.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ie);let t=ge.update(e),i=e.material;i.visible&&h.push(e,t,i,n,z.z,null)}}else if((e.isMesh||e.isLine||e.isPoints)&&(!e.frustumCulled||ne.intersectsObject(e))){let t=ge.update(e),i=e.material;if(r&&(e.boundingSphere===void 0?(t.boundingSphere===null&&t.computeBoundingSphere(),z.copy(t.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),z.copy(e.boundingSphere.center)),z.applyMatrix4(e.matrixWorld).applyMatrix4(ie)),Array.isArray(i)){let r=t.groups;for(let a=0,o=r.length;a<o;a++){let o=r[a],s=i[o.materialIndex];s&&s.visible&&h.push(e,t,s,n,z.z,o)}}else i.visible&&h.push(e,t,i,n,z.z,null)}}let i=e.children;for(let e=0,a=i.length;e<a;e++)We(i[e],t,n,r)}function Ge(e,t,n,r){let i=e.opaque,a=e.transmissive,o=e.transparent;g.setupLightsView(n),re===!0&&xe.setGlobalState(y.clippingPlanes,n),r&&V.viewport(E.copy(r)),i.length>0&&qe(i,t,n),a.length>0&&qe(a,t,n),o.length>0&&qe(o,t,n),V.buffers.depth.setTest(!0),V.buffers.depth.setMask(!0),V.buffers.color.setMask(!0),V.setPolygonOffset(!1)}function Ke(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[r.id]===void 0&&(g.state.transmissionRenderTarget[r.id]=new La(1,1,{generateMipmaps:!0,type:le.has(`EXT_color_buffer_half_float`)||le.has(`EXT_color_buffer_float`)?Er:yr,minFilter:vr,samples:4,stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:wa.workingColorSpace}));let a=g.state.transmissionRenderTarget[r.id],o=r.viewport||E;a.setSize(o.z*y.transmissionResolutionScale,o.w*y.transmissionResolutionScale);let s=y.getRenderTarget(),c=y.getActiveCubeFace(),l=y.getActiveMipmapLevel();y.setRenderTarget(a),y.getClearColor(k),A=y.getClearAlpha(),A<1&&y.setClearColor(0xffffff,.5),y.clear(),oe&&Ce.render(n);let u=y.toneMapping;y.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),g.setupLightsView(r),re===!0&&xe.setGlobalState(y.clippingPlanes,r),qe(e,n,r),U.updateMultisampleRenderTarget(a),U.updateRenderTargetMipmap(a),le.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let a=t[i],o=a.object,s=a.geometry,c=a.material,l=a.group;if(c.side===2&&o.layers.test(r.layers)){let t=c.side;c.side=1,c.needsUpdate=!0,Je(o,n,r,s,c,l),c.side=t,c.needsUpdate=!0,e=!0}}e===!0&&(U.updateMultisampleRenderTarget(a),U.updateRenderTargetMipmap(a))}y.setRenderTarget(s,c,l),y.setClearColor(k,A),d!==void 0&&(r.viewport=d),y.toneMapping=u}function qe(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],o=a.object,s=a.geometry,c=a.group,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Je(o,t,n,s,l,c)}}function Je(e,t,n,r,i,a){e.onBeforeRender(y,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(y,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,y.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,y.renderBufferDirect(n,t,r,i,e,a),i.side=2):y.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(y,t,n,r,i,a)}function Ye(e,t,n){t.isScene!==!0&&(t=ae);let r=H.get(e),i=g.state.lights,a=g.state.shadowsArray,o=i.state.version,s=_e.getParameters(e,i.state,a,t,n),c=_e.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial?t.environment:null,r.fog=t.fog,r.envMap=(e.isMeshStandardMaterial?pe:fe).get(e.envMap||r.environment),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,Fe),l=new Map,r.programs=l);let u=l.get(c);if(u!==void 0){if(r.currentProgram===u&&r.lightsStateVersion===o)return Ze(e,s),u}else s.uniforms=_e.getUniforms(e),e.onBeforeCompile(s,y),u=_e.acquireProgram(s,c),l.set(c,u),r.uniforms=s.uniforms;let d=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(d.clippingPlanes=xe.uniform),Ze(e,s),r.needsLights=et(e),r.lightsStateVersion=o,r.needsLights&&(d.ambientLightColor.value=i.state.ambient,d.lightProbe.value=i.state.probe,d.directionalLights.value=i.state.directional,d.directionalLightShadows.value=i.state.directionalShadow,d.spotLights.value=i.state.spot,d.spotLightShadows.value=i.state.spotShadow,d.rectAreaLights.value=i.state.rectArea,d.ltc_1.value=i.state.rectAreaLTC1,d.ltc_2.value=i.state.rectAreaLTC2,d.pointLights.value=i.state.point,d.pointLightShadows.value=i.state.pointShadow,d.hemisphereLights.value=i.state.hemi,d.directionalShadowMap.value=i.state.directionalShadowMap,d.directionalShadowMatrix.value=i.state.directionalShadowMatrix,d.spotShadowMap.value=i.state.spotShadowMap,d.spotLightMatrix.value=i.state.spotLightMatrix,d.spotLightMap.value=i.state.spotLightMap,d.pointShadowMap.value=i.state.pointShadowMap,d.pointShadowMatrix.value=i.state.pointShadowMatrix),r.currentProgram=u,r.uniformsList=null,u}function Xe(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=dp.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Ze(e,t){let n=H.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Qe(e,t,n,r,i){t.isScene!==!0&&(t=ae),U.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial?t.environment:null,s=C===null?y.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:ki,c=(r.isMeshStandardMaterial?pe:fe).get(r.envMap||o),l=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,u=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),d=!!n.morphAttributes.position,f=!!n.morphAttributes.normal,p=!!n.morphAttributes.color,m=0;r.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(m=y.toneMapping);let h=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=h===void 0?0:h.length,v=H.get(r),b=g.state.lights;if(re===!0&&(L===!0||e!==T)){let t=e===T&&r.id===w;xe.setState(r,e,t)}let x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version?x=!0:v.outputColorSpace===s?i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i.colorTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i.colorTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?x=!0:v.envMap===c?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==xe.numPlanes||v.numIntersection!==xe.numIntersection)?x=!0:v.vertexAlphas===l&&v.vertexTangents===u&&v.morphTargets===d&&v.morphNormals===f&&v.morphColors===p&&v.toneMapping===m?v.morphTargetsCount!==_&&(x=!0):x=!0:x=!0:x=!0:(x=!0,v.__version=r.version);let S=v.currentProgram;x===!0&&(S=Ye(r,t,i));let E=!1,D=!1,O=!1,k=S.getUniforms(),A=v.uniforms;if(V.useProgram(S.program)&&(E=!0,D=!0,O=!0),r.id!==w&&(w=r.id,D=!0),E||T!==e){V.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),k.setValue(B,`projectionMatrix`,e.projectionMatrix),k.setValue(B,`viewMatrix`,e.matrixWorldInverse);let t=k.map.cameraPosition;t!==void 0&&t.setValue(B,R.setFromMatrixPosition(e.matrixWorld)),ue.logarithmicDepthBuffer&&k.setValue(B,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&k.setValue(B,`isOrthographic`,e.isOrthographicCamera===!0),T!==e&&(T=e,D=!0,O=!0)}if(i.isSkinnedMesh){k.setOptional(B,i,`bindMatrix`),k.setOptional(B,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),k.setValue(B,`boneTexture`,e.boneTexture,U))}i.isBatchedMesh&&(k.setOptional(B,i,`batchingTexture`),k.setValue(B,`batchingTexture`,i._matricesTexture,U),k.setOptional(B,i,`batchingIdTexture`),k.setValue(B,`batchingIdTexture`,i._indirectTexture,U),k.setOptional(B,i,`batchingColorTexture`),i._colorsTexture!==null&&k.setValue(B,`batchingColorTexture`,i._colorsTexture,U));let j=n.morphAttributes;if((j.position!==void 0||j.normal!==void 0||j.color!==void 0)&&we.update(i,n,S),(D||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,k.setValue(B,`receiveShadow`,i.receiveShadow)),r.isMeshGouraudMaterial&&r.envMap!==null&&(A.envMap.value=c,A.flipEnvMap.value=c.isCubeTexture&&c.isRenderTargetTexture===!1?-1:1),r.isMeshStandardMaterial&&r.envMap===null&&t.environment!==null&&(A.envMapIntensity.value=t.environmentIntensity),D&&(k.setValue(B,`toneMappingExposure`,y.toneMappingExposure),v.needsLights&&$e(A,O),a&&r.fog===!0&&ve.refreshFogUniforms(A,a),ve.refreshMaterialUniforms(A,r,N,M,g.state.transmissionRenderTarget[e.id]),dp.upload(B,Xe(v),A,U)),r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(dp.upload(B,Xe(v),A,U),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&k.setValue(B,`center`,i.center),k.setValue(B,`modelViewMatrix`,i.modelViewMatrix),k.setValue(B,`normalMatrix`,i.normalMatrix),k.setValue(B,`modelMatrix`,i.matrixWorld),r.isShaderMaterial||r.isRawShaderMaterial){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];ke.update(n,S),ke.bind(n,S)}}return S}function $e(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function et(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return x},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(e,t,n){let r=H.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),H.get(e.texture).__webglTexture=t,H.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=H.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0};let tt=B.createFramebuffer();this.setRenderTarget=function(e,t=0,n=0){C=e,x=t,S=n;let r=!0,i=null,a=!1,o=!1;if(e){let s=H.get(e);if(s.__useDefaultFramebuffer!==void 0)V.bindFramebuffer(B.FRAMEBUFFER,null),r=!1;else if(s.__webglFramebuffer===void 0)U.setupRenderTarget(e);else if(s.__hasExternalTextures)U.rebindTextures(e,H.get(e.texture).__webglTexture,H.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(s.__boundDepthTexture!==t){if(t!==null&&H.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.`);U.setupDepthRenderbuffer(e)}}let c=e.texture;(c.isData3DTexture||c.isDataArrayTexture||c.isCompressedArrayTexture)&&(o=!0);let l=H.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(i=Array.isArray(l[t])?l[t][n]:l[t],a=!0):i=e.samples>0&&U.useMultisampledRTT(e)===!1?H.get(e).__webglMultisampledFramebuffer:Array.isArray(l)?l[n]:l,E.copy(e.viewport),D.copy(e.scissor),O=e.scissorTest}else E.copy(I).multiplyScalar(N).floor(),D.copy(ee).multiplyScalar(N).floor(),O=te;if(n!==0&&(i=tt),V.bindFramebuffer(B.FRAMEBUFFER,i)&&r&&V.drawBuffers(e,i),V.viewport(E),V.scissor(D),V.setScissorTest(O),a){let r=H.get(e.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(o){let r=t;for(let t=0;t<e.textures.length;t++){let i=H.get(e.textures[t]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=H.get(e.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,t.__webglTexture,n)}w=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=H.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){V.bindFramebuffer(B.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;if(!ue.textureFormatReadable(c)){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(!ue.textureTypeReadable(l)){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&(e.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+s),B.readPixels(t,n,r,i,De.convert(c),De.convert(l),a))}finally{let e=C===null?null:H.get(C).__webglFramebuffer;V.bindFramebuffer(B.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=H.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){V.bindFramebuffer(B.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;if(!ue.textureFormatReadable(l))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(!ue.textureTypeReadable(u))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let d=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,d),B.bufferData(B.PIXEL_PACK_BUFFER,a.byteLength,B.STREAM_READ),e.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+s),B.readPixels(t,n,r,i,De.convert(l),De.convert(u),0);let f=C===null?null:H.get(C).__webglFramebuffer;V.bindFramebuffer(B.FRAMEBUFFER,f);let p=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await ba(B,p,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,d),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,a),B.deleteBuffer(d),B.deleteSync(p),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;U.setTexture2D(e,0),B.copyTexSubImage2D(B.TEXTURE_2D,n,0,0,o,s,i,a),V.unbindTexture()};let nt=B.createFramebuffer(),rt=B.createFramebuffer();this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=null){a===null&&(i===0?a=0:(ya(`WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels.`),a=i,i=0));let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=De.convert(t.format),_=De.convert(t.type),v;t.isData3DTexture?(U.setTexture3D(t,0),v=B.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(U.setTexture2DArray(t,0),v=B.TEXTURE_2D_ARRAY):(U.setTexture2D(t,0),v=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,t.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,t.unpackAlignment);let y=B.getParameter(B.UNPACK_ROW_LENGTH),b=B.getParameter(B.UNPACK_IMAGE_HEIGHT),x=B.getParameter(B.UNPACK_SKIP_PIXELS),S=B.getParameter(B.UNPACK_SKIP_ROWS),C=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,h.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,h.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,l),B.pixelStorei(B.UNPACK_SKIP_ROWS,u),B.pixelStorei(B.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=H.get(e),r=H.get(t),h=H.get(n.__renderTarget),g=H.get(r.__renderTarget);V.bindFramebuffer(B.READ_FRAMEBUFFER,h.__webglFramebuffer),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,H.get(e).__webglTexture,i,d+n),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,H.get(t).__webglTexture,a,m+n)),B.blitFramebuffer(l,u,o,s,f,p,o,s,B.DEPTH_BUFFER_BIT,B.NEAREST);V.bindFramebuffer(B.READ_FRAMEBUFFER,null),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||H.has(e)){let n=H.get(e),r=H.get(t);V.bindFramebuffer(B.READ_FRAMEBUFFER,nt),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,rt);for(let e=0;e<c;e++)w?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,n.__webglTexture,i),T?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,r.__webglTexture,a),i===0?T?B.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):B.copyTexSubImage2D(v,a,f,p,l,u,o,s):B.blitFramebuffer(l,u,o,s,f,p,o,s,B.COLOR_BUFFER_BIT,B.NEAREST);V.bindFramebuffer(B.READ_FRAMEBUFFER,null),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?B.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?B.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):B.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):B.texSubImage2D(B.TEXTURE_2D,a,f,p,o,s,g,_,h);B.pixelStorei(B.UNPACK_ROW_LENGTH,y),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,b),B.pixelStorei(B.UNPACK_SKIP_PIXELS,x),B.pixelStorei(B.UNPACK_SKIP_ROWS,S),B.pixelStorei(B.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps&&B.generateMipmap(v),V.unbindTexture()},this.initRenderTarget=function(e){H.get(e).__webglFramebuffer===void 0&&U.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?U.setTextureCube(e,0):e.isData3DTexture?U.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?U.setTexture2DArray(e,0):U.setTexture2D(e,0),V.unbindTexture()},this.resetState=function(){x=0,S=0,C=null,V.reset(),Oe.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=wa._getDrawingBufferColorSpace(e),t.unpackColorSpace=wa._getUnpackColorSpace()}},xm=[[-4.35,-1.25,.19,.16,-.95],[-3.74,-1.59,.22,.17,-.85],[-3.05,-1.6,.32,.22,-.67],[-2.24,-1.3,.48,.36,-.51],[-1.26,-.72,.74,.57,-.4],[-.1,-.02,1.07,.84,-.34],[1.14,.66,1.34,1.12,-.3],[2.38,1.14,1.4,1.2,-.26],[3.58,1.48,1.17,1.12,-.21],[4.5,1.78,.83,.86,-.19],[5.02,2.01,.46,.49,-.17],[5.21,2.14,.02,.02,-.16]],Sm=[[1.65,.36,.98,.18],[1.53,-.32,1.48,.4],[1.03,-1.02,1.91,.49],[.19,-1.59,2.16,.4],[-.84,-2.05,2.61,.24],[-1.82,-2.67,3.16,0]],Cm=[[-4.29,-1.29,.02,.18],[-4.57,-1.05,.31,.42],[-4.76,-.74,.58,.45],[-4.99,-.44,.84,.33],[-5.32,-.26,1.08,.2],[-5.86,.03,1.21,.005]],{cos:wm,sin:Tm,PI:Em,abs:Dm,sqrt:Om}=Math;function km(e,t,n,r){let i=e[t?t-1:0][r],a=e[t][r],o=e[t+1][r],s=e[Math.min(t+2,e.length-1)][r];return a+.5*n*(o-i+n*(2*i-5*a+4*o-s+n*(3*(a-o)+s-i)))}function Am(e){let t=new Float32Array(e*3),n=new Float32Array(e*3),r=156209,i=()=>(r=Math.imul(r,1664525)+0x3c6ef35f>>>0)/4294967296,a=[.62,.92,1],o=[.1,.78,1],s=[.06,.32,.96],c=[1,.76,.36],l,u,d,f,p;function m(e,t,n){let r=e|0,i=e-r,a=e=>km(xm,r,i,e),o=a(4),s=wm(o),c=Tm(o),f=wm(t)*(a(2)+n),p=Tm(t)*(a(3)+n),m=f*s-p*c,h=a(0),g=a(1),_=(km(xm,r,i+.005,1)-g)/(km(xm,r,i+.005,0)-h),v=1/Om(1+_*_);l=h-_*v*m,u=g+v*m,d=f*c+p*s}function h(){let e=i()<.5?-1:1,t=.04+10.94*i()**.76,n=i(),r=1.68-.26*wm((t-10)*.94),l=t>4&&t<10.9,u=Em*i(),d=0;if(f=s,p=.48,n>.94)u=.03*i(),f=i()<.35?c:o,p=.88;else if(l&&n<.3){let e=(Math.floor(i()*12)+i()*.1)/12;u=Em-(Em-r-.09)*(1-e)*Math.min(1,.44+(t-4)*.18),f=a,p=.73}else t>6.8&&n<.43?(u=r-.025*i(),f=i()<.76?c:o,p=e<0?.12:1,d=.024):(u>r&&l&&(f=a,p=.26),n>.68&&(u=(Math.floor(11*i())+i()*.16)*.158+.13*Tm(t*.96+u*.02),f=i()<.11?a:o,p=.82),t>7.1&&Dm(u-r)<.12&&(p=.02),t>7.65&&u<1.27&&Dm(u%.46-.18)<.079&&(d=.06*(.5+.5*wm(16*t)),f=i()<.4?c:a,p=.96));Dm(t-6.99)<.16&&Dm(u-1.69)<.15&&(p=.01),m(t,u*e,d+.02*(i()-.5))}function g(){let e=i()*2*Em,t=i()<.37?.033*i():.067+.022*i();m(6.99+wm(e)*t,1.73+t*Tm(e),.03),f=c,p=1}function _(e){let t=i()<.5?-1:1,n=e?Cm:Sm,r=(n.length-1)*i(),m=r|0,h=r-m,g=e=>km(n,m,h,e),_=(i()<.32?1-.06*i():2*i()-1)*(i()<.5?-1:1),v=g(3),y=_*v,b=v*Om(1-_*_)*(i()<.5?1:-1);if(l=g(0),u=g(1),d=g(2)*t,e){let e=(u+1.29)*(t<0?1.26:1);l+=y*.96+(t<0?-.42*e:0),u=-1.29+t*e+.33*y+.21*b,d-=.22*b}else{let e=Math.min(1,r*.42);l+=y*(1-.64*e)+.037*wm(r*13)*Math.max(_,0),u-=y*e,d+=b*.26,t<0&&(l+=(1.65-g(0))*.735,u-=(.36-u)*.1)}f=Dm(_)>.92?i()<.12?c:a:_>.15?o:s,p=Dm(_)>.92?.88:.65,!e&&t<0&&(p*=.5)}function v(){let e=i(),t=i()*(1-e);l=-2.48+.87*t-.25*e+.24*Tm(Em*e),u=-.88+.92*e+.52*t,d=-.23+(i()-.5)*.21*(1-e),f=t<.068?a:s,p=.82}function y(){let e=i()*10|0,t=i();l=-4.46+.24*e+t*(1.35+e*.26),u=-2.7+.18*e+t*(1.1+Tm(e*32)*.47)-t*t*1.75,d=.53+Tm(e)*.85+t*.93;let n=.045+t*t*.5;l+=(i()-.5)*n,u+=(i()-.5)*n,f=e%3==0?c:o,p=.32+i()*.64}for(let r=0;r<e;r++){let e=i();e<.665?h():e<.821?_(!1):e<.93?_(!0):e<.952?v():e<.956?g():y();let a=3*r;t[a]=.934*l-.175*d+.18,t[a+1]=u+.18,t[a+2]=.175*l+.934*d,i()<.026&&(f=c,p=1);let o=Math.min(1,p*(.64+.64*i()));n[a]=f[0]*o,n[a+1]=f[1]*o,n[a+2]=f[2]*o}return{position:t,color:n}}function jm(e){let t=new Float32Array(e*3),n=new Float32Array(e*3),{sin:r,cos:i,PI:a,hypot:o,floor:s,max:c,min:l}=Math,u=91733;function d(){return u=Math.imul(u,1664525)+0x3c6ef35f>>>0,u/4294967296}let f=[1,.57,.16],p=[1,.8,.41],m=[1,.97,.82],h=[.62,.218,.057],g=[1,.012,.023],_=[.53,.006,.021],v=[1,.18,.089],y=[];function b(e,t,n,r=!1){let i=[],a=t.length-1,u=0;for(let e=0;e<=a*8;e++){let n=e/8,o=l(a-1,s(n)),u=n-o,d=t[c(0,o-1)],f=t[o],p=t[o+1],m=t[l(a,o+2)],[h,g,_,v,y]=f.map((e,t)=>e+.5*u*(p[t]-d[t]+u*(2*d[t]-5*e+4*p[t]-m[t]+u*(3*(e-p[t])+m[t]-d[t]))));i.push(r?{x:(h+_)/2,y:(g+v)/2,z:0,ax:(h-_)/2,ay:(g-v)/2,depth:y}:{x:h,y:g,z:_,r:v,depth:y??v})}for(let e=0;e<i.length;e++){let t=i[e],n=i[c(e-1,0)],a=i[l(e+1,i.length-1)],s=a.x-n.x,d=a.y-n.y,f=a.z-n.z,p=o(s,d)||1,m=o(s,d,f)||1;r||(t.ax=-d*t.r/p,t.ay=s*t.r/p),t.bx=-s*f*t.depth/(p*m),t.by=-d*f*t.depth/(p*m),t.bz=p*t.depth/m,u+=o(t.x-n.x,t.y-n.y,t.z-n.z)*(.035+c(0,t.depth+o(t.ax,t.ay))**.84),t.area=u}y.push({weight:e,sections:i,area:u,paint:n})}function x(e,t,n,r,i,a,o,s){b(e,[-1,-.87,-.5,0,.5,.87,1].map(e=>{let s=Math.sqrt(1-e*e);return[t+e*i,n,r,s*a,s*o]}),s)}function S(e,t,n,a,o){if(a>1.285+.38*(1.49-o)&&a<1.385+.38*(1.49-o)&&o<1.6)return null;if(t<-.75&&e>.23&&e<.83||t<-.48&&e>.72)return d()<.65?m:p;if(t>.58&&e<.62&&r(e*71+2*t)+r(t*25-31*e)>1.68)return m;if(t>.9||t<-.88)return p;let s=r(18*t+4*i(7*e)+e*17)*.13+d()+t*.29;return s>.91?p:s>.48?f:h}b(14700,[[-2.09,-.37,-2.09,-.37,0],[-2.03,-.02,-1.99,-.89,.37],[-1.71,.28,-1.63,-1.08,.59],[-1.34,.343,-1.26,-.98,.56],[-.84,.362,-.97,-.82,.46],[-.33,.478,-.48,-.819,.49],[.19,.72,.13,-.721,.56],[.58,1.05,.72,-.43,.58],[.92,1.17,1.11,-.16,.5],[1.22,1.37,1.49,.19,.42],[1.46,1.63,1.8,.82,.34],[1.82,1.77,2.12,1.21,.29],[2.03,1.63,2.03,1.63,0]],S,!0),b(3100,[[1.72,1.55,1.72,1.55,0],[1.78,1.8,1.89,1.27,.28],[2.04,1.93,2.14,1.1,.39],[2.29,1.9,2.35,1.08,.32],[2.53,1.73,2.56,1.16,.235],[2.78,1.63,2.81,1.19,.2],[3.14,1.59,3.14,1.23,.16],[3.2,1.43,3.2,1.43,0]],(e,t,n,r,i)=>((r-2.366)/.123)**2+((i-1.585)/.071)**2<1||r>2.76&&Math.abs(i-1.315)<.017?null:t<-.49?m:t>.66?p:d()>.48?f:h,!0),x(224,3.154,1.486,0,.138,.121,.17,g),x(17,3.212,1.547,.116,.038,.026,.014,p);for(let e of[-1,1]){x(14,2.4,1.61,e*.314,.022,.014,.012,m),b(68,[[2.18,1.67,e*.34,.006],[2.31,1.724,e*.31,.022],[2.44,1.691,e*.26,.008]],m);let t=e===1?1.1:1.47,n=e===1?2.04:2.26;b(427,[[1.97,1.68,e*.2,.056],[1.74,1.78,e*.355,.134],[1.56,1.84,e*.46,.148],[t,n,e*.685,.004]],(e,t)=>Math.abs(t)>.7?p:h)}b(608,[[-1.97,-.3,0,.108],[-2.25,-.16,0,.175],[-2.5,.019,.055,.112],[-2.745,.208,.114,.002]],(e,t)=>t>.34?f:m);function C(e,t,n,r){b(e,t,(e,t,n)=>e<.1?null:e>.88?t>.48?p:m:Math.abs(t)>.87?r?m:p:r&&d()>.37||d()>.82?f:h);let[i,a,o]=t.at(-1),[s,c]=n;for(let e of[-1,1])b(118,[[i,a,o,.073,.051],[.61*i+.39*s,.61*a+.39*c,o+e*.045,.093,.055],[s,c,o+e*.062,.047,.036],[s+.02,c-.03,o+e*.064,.008,.008]],e=>e>.63?p:h)}C(2190,[[-1.57,-.36,.19,.32],[-1.715,-.83,.29,.374],[-1.884,-1.068,.31,.268],[-2.47,-1.42,.39,.188],[-2.946,-1.64,.42,.122],[-3.16,-2.032,.5,.083],[-3.59,-2.65,.57,.069],[-3.72,-2.74,.58,.092],[-3.85,-2.904,.59,.081]],[-4.143,-3.12],!0),C(2125,[[-1.54,-.279,-.19,.31],[-1.225,-.82,-.298,.32],[-1.072,-1.33,-.367,.221],[-1.41,-1.75,-.466,.176],[-1.72,-2.048,-.539,.123],[-1.82,-2.56,-.62,.07],[-1.85,-2.93,-.654,.069],[-1.9,-3.064,-.682,.102],[-1.986,-3.19,-.692,.078]],[-2.244,-3.49],!1),C(1880,[[.82,.51,.24,.214],[.793,.081,.314,.266],[.72,-.22,.408,.22],[1.26,-.462,.482,.15],[1.8,-.62,.505,.137],[1.848,-.767,.57,.11],[1.62,-1.13,.641,.071],[1.367,-1.491,.721,.086],[1.307,-1.658,.74,.08]],[1.067,-1.961],!0),C(1824,[[.821,.582,-.222,.232],[.894,.158,-.331,.24],[1.29,-.105,-.421,.146],[1.81,.03,-.534,.119],[2.29,.242,-.55,.121],[2.478,.245,-.538,.092],[3.058,-.097,-.571,.067],[3.314,-.18,-.597,.09],[3.475,-.318,-.646,.064]],[3.794,-.498],!1);function w(e,t){t.forEach((t,n)=>{let r=0,i=t.map(([i,a,s],c)=>{let l=c/(t.length-1);return c&&(r+=o(i-t[c-1][0],a-t[c-1][1])),[i,a,s*e,.005+(n===0?.084:.045)*(1-l)**.72]});b(r*(n===0?490:233),i,(e,t)=>t>.42||e>.72?m:d()>.5?f:p)})}w(1,[[[1.97,1.786,.203],[1.795,2.151,.35],[1.46,2.395,.521],[.908,2.536,.686],[.302,2.54,.863],[-.212,2.702,.936],[-.55,3.094,.99],[-.366,3.423,1.03]],[[1.8,2.129,.341],[1.67,2.493,.379],[1.75,2.847,.445],[1.687,3.046,.445]],[[1.407,2.421,.536],[1.081,2.694,.555],[.887,3.239,.563],[.94,3.509,.627]],[[1.02,2.804,.558],[1.264,3.024,.531],[1.264,3.282,.557]],[[.955,2.527,.687],[.533,2.714,.739],[.315,3.122,.82],[.362,3.486,.923]],[[.347,3.016,.794],[.636,3.349,.941],[.66,3.629,.997]],[[.318,2.536,.863],[-.005,2.904,.89],[-.063,3.383,.973]],[[-.118,2.652,.909],[-.58,2.75,1.122],[-1.007,3.002,1.226],[-1.123,3.241,1.275]],[[-.538,3.05,.991],[-.747,3.451,1.034],[-.688,3.68,1.045]],[[1.673,2.265,.42],[1.242,2.248,.606],[.925,2.352,.647]]]),w(-1,[[[2.156,1.783,.18],[2.233,2.085,.352],[2.126,2.512,.607],[1.879,2.989,.923],[1.476,3.463,1.138],[1.283,3.875,1.287]],[[2.225,2.116,.377],[2.504,2.345,.415],[2.522,2.713,.456],[2.747,3.103,.49]],[[2.13,2.53,.613],[2.325,2.971,.718],[2.305,3.32,.812],[2.165,3.542,.925]],[[2.44,2.249,.403],[2.81,2.385,.421],[3.026,2.691,.443]],[[1.877,2.962,.925],[1.938,3.405,1.049],[2.109,3.813,1.165]],[[1.531,3.423,1.122],[1.486,3.699,1.208],[1.678,3.938,1.208]],[[2.32,3.155,.762],[2.529,3.413,.748],[2.594,3.697,.782]]]);let T=[[1.247,1.414,1.618,.395,.414],[1.316,1.504,1.685,.527,.399],[1.412,1.61,1.767,.697,.39]];b(1482,T,(e,t)=>d()>.24?g:_,!0);for(let[e,t,n,r,i]of[T[0],T[2]])b(228,[[e-.008,t-.008,n-.008,r-.008,i+.013],[e+.008,t+.008,n+.008,r+.008,i+.013]],m,!0);x(290,1.765,.463,.179,.125,.138,.128,(e,t)=>t>.45?m:t<-.3?p:f),b(63,[[1.695,.61,.13,.014],[1.754,.549,.18,.021],[1.74,.517,.177,.016]],f),b(2328,[[1.39,1.473,.118,.087],[.91,1.613,.231,.163],[.258,1.456,.12,.138],[-.35,1.253,-.333,.077],[-1.118,1.351,-.582,.135],[-1.91,1.637,-.395,.16],[-2.719,1.575,.172,.104],[-3.476,1.19,.415,.064],[-4.092,1.056,.61,.005]].map(([e,t,n,r])=>[e,t,n,r,.041]),(e,t)=>t>.95?p:t>.35?v:t<-.24?g:_),b(1007,[[1.375,1.421,-.21,.083],[.532,1.41,-.498,.089],[-.47,1.736,-.62,.073],[-1.051,1.826,-.473,.076],[-1.861,1.497,-.052,.049],[-2.362,1.144,.232,.041],[-2.988,1.068,.32,.006]],(e,t)=>t<-.92?p:g);for(let e of[-1,1])for(let[t,n,r,i]of[[-1.685,-.141,.548,.049],[-1.419,.028,.48,.066],[-1.19,-.15,.554,.045],[-.993,.069,.433,.042],[-.756,.139,.381,.046],[-.455,.22,.391,.035],[-1.394,-.274,.58,.035],[-1.578,-.421,.581,.037],[-.984,-.27,.456,.035]])x(19,t,n,r*e,i,i*.75,.024,m);let E=y.reduce((e,t)=>e+t.weight,0),D=0,O=0;for(let{weight:o,sections:c,area:l,paint:u}of y){O+=o;let f=Math.round(O*e/E),p=1;for(;D<f;){let e=d()*l;for(;p>1&&c[p-1].area>e;)p--;for(;p+1<c.length&&c[p].area<e;)p++;let o=c[p-1],f=c[p],m=(e-o.area)/(f.area-o.area||1),h=2*a*d(),g=i(h),_=r(h),v=(o.x+g*o.ax+_*o.bx)*(1-m)+(f.x+g*f.ax+_*f.bx)*m,y=(o.y+g*o.ay+_*o.by)*(1-m)+(f.y+g*f.ay+_*f.by)*m,b=(o.z+_*o.bz)*(1-m)+(f.z+_*f.bz)*m,x=typeof u==`function`?u((p-1+m)/(c.length-1),g,_,v,y):u;if(!x)continue;let S=D*3,C=s(d()*(D+1))*3,w=.59+.41*d();for(let e=0;e<3;e++)t[S+e]=t[C+e],n[S+e]=n[C+e],n[C+e]=x[e]*w;t[C]=v+.22,t[C+1]=.935*(y-.2),t[C+2]=b+.085*v,D++}}return{position:t,color:n}}var{sin:Mm,cos:Nm,pow:Pm,abs:Fm,sqrt:Im,PI:Lm,floor:Rm}=Math,zm=2*Lm,Bm=Math.random,Vm=()=>Bm()+Bm()+Bm()-1.5,Hm=[1,.58,.135],Um=[1,.87,.58],Wm=[.16,.92,.79];function Gm(e,t){let n=new Float32Array(e*3),r=new Float32Array(e*3),i=new Float32Array(e*2),a=0;function o(e,t,o,s,c=1,l=1,u=0){n[3*a]=e,n[3*a+1]=t,n[3*a+2]=o;for(let e=0;e<3;e++)r[a*3+e]=s[e]*c;i[a*2]=l,i[a*2+1]=u,a++}for(;a<e;)t(o,Bm(),Bm(),Bm(),Bm(),a);return{position:n,color:r,detail:i}}function Km(e){let t=e=>(1-e)*2.38+.12;return Gm(e,(e,n,r,i,a)=>{let o=Pm(r,1.38),s=o*8,c=Rm(s),l=e=>e-Rm(e);if(n<.59){let n=l(s),r=1-n,u=zm*(Rm(i*41)+.6*a)/41+c*2.4,d=(.76+.28*r)*t(o)*(.65+.34*Im(Bm()))+.05*Vm(),f=o*6.36-3.04+.14*Vm()+.21*r*Nm(u*6+c)-.17*Mm(n*Lm),p=Bm()<.84?[.065,.56,.405]:Wm;e(d*Nm(u),f,d*Mm(u),p,(.28+.76*r)*(.35+.85*a),.76+Bm()*.35)}else if(n<.79){let n=Bm()>.88?.23:.064,r=o*zm*4.52+1.22+Vm()*.05,s=t(o)*1.028+.11+n*Vm();e(s*Mm(r),-3.03+6.4*o+n*Vm()+.21*Mm(2*r+.8),s*Nm(r),i<.36?Um:Hm,.45+.64*a,i<.94?.88:1.8,1)}else if(n<.854){let t=Rm(5*a),n=(t+Bm())*zm/5,o=1/(Nm(n-t*zm/5-Lm/5)+3.07768*Fm(Mm(n-t*zm/5-Lm/5))),s=t*zm/5,c=i>.52?1:Im(r),l=Bm()<.5?-1:1;e(.48*c*(r*Mm(s)+(1-r)*.425*Mm(s+l*Lm/5)),3.61+.48*c*(r*Nm(s)+(1-r)*.425*Nm(s+l*Lm/5)),Vm()*.055+(1-c)*o*.14,i>.6?Um:Hm,.26+.25*Bm(),.74,2)}else if(n<.939){let n=o*zm*11+1.2,r=t(o)*1.02,s=i>.96;e(r*Nm(n),6.25*o-2.94+Vm()*.22,r*Mm(n),a<.45?Hm:a<.75?[1,.17,.055]:Um,.5+Bm()*.5,s?2.7:1.08,s?3:0)}else if(n<.958){let n=Rm(r*73),i=Pm((n+.5)/73,1.14),a=n*2.4,o=t(i)+.025;e(o*Nm(a),6.19*i-2.85,o*Mm(a),n%3?[1,.038,.083]:[1,.57,.1],1,n%2?2.5:3.55,4)}else{let t=i*zm,n=2.5+Pm(r,2)*2.18+Vm()*.063;e(n*Nm(t),-3.21+.08*Vm(),n*Mm(t),a>.42?Hm:Wm,.2+.7*Bm(),.8,5)}})}function qm(e){let t=[];function n(e,n,r,i,a,o=1){t.push([e,n,r,i,a,o])}for(let e=0;e<6;e++){let t=.59+e*.46;n(0,t-.51,0,t+.51,.115);for(let r of[-1,1]){let i=[.55,.92,1.06,.82,.65,.37][e];n(0,t,i*r,t+i*.92,.068,.73),n(i*.54*r,t+i*.5,i*.54*r,t+i*.95,.043,.62),n(i*.8*r,t+i*.72,i*1.15*r,t+i*.72,.035,.55)}}for(let e of[-1,1])n(.05*e,2.88,.25*e,3.19,.042),n(.25*e,3.19,0,3.6,.048),n(0,1.24,e*.84,1.46,.065),n(0,.44,.48*e,.82,.06);return Gm(e,(e,n,r,i,a)=>{let[o,s,c,l,u,d]=t[Rm(i*t.length)],f=Rm(n*6)*Lm/3,p=o+(c-o)*r+Vm()*u,m=s+(l-s)*r+Vm()*u,h=Vm()*.08+.28*Mm(m*4)*(a<.5?1:-1)*(1-Fm(p)*.7);e(p*Nm(f)-m*Mm(f),p*Mm(f)+m*Nm(f),h,a<.12?Um:a<.53?[.28,.63,1]:[.33,.94,1],d*(.34+.64*Bm()),Bm()<.012?2.3:.83)})}function Jm(e){return Gm(e,(e,t,n,r,i)=>{let a=t>.5?1:-1;if(r<.038){r<.008?e(a*(.065+.49*n*n),.62+n*.88,-.2*n,Um,.5):e(.133*Nm(i*zm),-1.27+n*2,.118*Mm(i*zm),Hm,.48);return}let o=r<.61,s=o?n*1.44-.1:-n*1.45-.1,c=o?2.8+1.95*Mm(Lm*n)**1.25+.21*Nm(s*4):2.3+.88*Mm(Lm*n)+.57*Pm(Fm(Nm(4*Lm*n)),7),l=Bm(),u=l<.22?.96+Vm()*.048:Im(i),d=Fm(Mm((n+.048*Mm(u*5+n*6))*Lm*7)),f=.06+u*c*Nm(s),p=.3+u*c*Mm(s)*.92,m=.05*f*f+.15*Mm(2*s+4*u)+.12*Vm(),h=u>.78&&u<.9&&d<.4||d<.115||l<.1,g=h?u>.95?Um:[1,.49,.14]:u>.68?[.27,.31,.98]:o?[.11,.85,1]:[.76,.29,1];e(a*f,p,m,g,(h?.96:.22+.38*d)*(.45+Bm()*.75),h?.86:1)})}function Ym(e){return Gm(e,(e,t,n,r,i)=>{let a=Pm(n,1.17)*5.73,o=zm*Rm(t*4)/4+1.76*Im(a+1)*3.6+Vm()*(r<.78?.36:1.4),s=(.35+.69*Math.exp(-a))*Vm();e(Nm(o)*a+.05*Vm(),s,Mm(o)*a,a<1.5||r>.84?i>.5?Um:Hm:i>.26?[.22,.48,1]:[.67,.36,1],.38+Bm()*.52,i<.04?1.55:.86)})}function Xm(e){return Gm(e,(e,t,n,r,i)=>{let a=t*zm,o=n<.19?.995+Vm()*.03:Pm(r,.26),s=3.77*Mm(a)**3,c=.229*(13*Nm(a)-5*Nm(a*2)-2*Nm(3*a)-Nm(4*a))+.37,l=(i>.5?1:-1)*(Im(Math.max(0,1-o*o))*(.52+.82*Fm(Mm(a)))+.055*Vm());e(s*o,c*o,l,n<.04?Um:n<.62?[1,.075,.22]:[1,.29,.48],.33+.58*Bm(),n<.015?2:.93)})}function Zm(e,t){let{width:n,height:r}=t,i=t.getContext(`2d`,{willReadFrequently:!0}).getImageData(0,0,n,r).data,a=[];for(let e=0;e<n*r;e++)i[e*4+3]>75&&a.push(e);if(!a.length)return null;let o=Math.min(1,.18+a.length/6e4);return Gm(e,(e,t,i,s,c)=>{let l=a[Rm(t*a.length)],u=(l%n+Bm())/n-.5,d=.5-(Rm(l/n)+Bm())/r,f=c>.89?.125:.024;e(u*11+Vm()*f,d*11*r/n+Vm()*f,(s-.5)*.45+.13*Nm(13*u),i<.36?Um:Hm,o*(.38+.44*Bm()),i<.04?1.73:.88)})}function Qm(e){let t=document.createElement(`canvas`);t.width=1100,t.height=480;let n=t.getContext(`2d`,{willReadFrequently:!0});n.textAlign=`center`,n.textBaseline=`middle`,n.font=`bold 300px "STKaiti","KaiTi","Microsoft YaHei",serif`;let r=Math.min(1.2,1040/n.measureText(e).width);return n.translate(550,240),n.scale(r,r),n.fillText(e,0,-7),t}var $m=[Km,jm,Am,Jm,Ym,qm,Xm],eh=`
uniform float time,travel,current,next,density,energy,explode,scale,focus,shock,pressure,react,mobile,intro,autoYaw;
uniform vec2 field,hit,offset;
uniform mat3 spin;
attribute vec3 target,ink,pigment,seed;
attribute vec2 spec,other;
varying vec3 tone;
varying float flare,orb;
mat2 turn(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}
vec3 animate(vec3 p, float id, float kind){
 if(id==0.){
  if(kind==5.)p.xz=turn(time*.09)*p.xz;
  if(kind==1.)p.xz=turn(-time*.39)*p.xz;
  if(kind==2.)p.xz=turn(autoYaw-.19*sin(time*.72))*p.xz;
 }else if(id==1.){
  float scarf=(1.-smoothstep(.56,1.46,p.x))*smoothstep(.66,.79,p.y)*(1.-smoothstep(1.57,1.70,p.y));
  p.y+=scarf*.10*sin(3.*p.x+3.8*time)+.105*sin(time*1.23);
  p.z+=scarf*.16*sin(2.4*p.x+3.8*time);
 }else if(id==2.){
  float tail=smoothstep(.3,4.55,-p.x);
  p.y+=.56*tail*sin(1.65*time+.72*p.x)+.12*sin(.93*time);
  p.z+=.33*tail*cos(1.65*time+.72*p.x);
  p.xy=turn(.024*sin(time))*p.xy;
 }else if(id==3.){
  float bend=(.34+.51*sin(2.65*time-abs(p.x)*.15+.18*p.y))*sign(p.x);
  p.xz=turn(bend)*p.xz;
  p.y+=.14*sin(2.65*time);
 }else if(id==4.){
  p.xz=turn(time*.12)*p.xz;
  p.yz=turn(.29+.13*sin(.44*time))*p.yz;
  p.xy=turn(.35)*p.xy;
 }else if(id==5.){
  p.xy=turn(.14*time)*p.xy;
  p.xz=turn(.4*sin(time*.85))*p.xz;
 }else if(id==6.){
  float wave=fract(time*.75);
  p*=1.+.079*exp(-pow(abs(wave-.25)*18.,2.))+.044*exp(-pow(abs(wave-.47)*14.,2.))+.031*energy;
 }else p.z+=.18*sin(p.x*1.9+time);
 return p;
}
void main(){
 float delay=seed.x*.26+.08*(position.y/8.+.5);
 float k=smoothstep(delay,delay+.65,travel);
 float lift=sin(3.14159265*k);
 vec3 p=mix(animate(position,current,spec.y),animate(target,next,other.y),k);
 vec2 detail=mix(spec,other,k);
 float tw=.5+.5*sin(time*(1.+seed.z*3.)+seed.x*120.);
 float size=detail.x*(.61+.72*seed.y);
 float burst=max(lift,intro);
 float phase=seed.x*6.2831853;
 float radius=pow(seed.z,.58);
 vec3 velocity=vec3(cos(phase)*8.,sin(phase)*5.,(seed.y-.5)*13.)*radius;
 p+=velocity*burst*(.5+.6*seed.z);
 p.xz=turn(lift*(2.+3.*seed.x)+intro*3.)*p.xz;
 float a=seed.y*6.2831853+time*(.07+.09*seed.z);
 vec3 cloud=vec3(cos(a)*(3.+5.*radius),sin(phase+time*.42)*2.4*radius,sin(a)*(3.+5.*radius));
 cloud.xy=turn(.33)*cloud.xy;
 p=mix(p,cloud,explode*.95);
 p+=.008*vec3(sin(time+phase),sin(time+seed.y*50.),cos(time*1.2+phase));
 p=spin*p;
 // Screen-space fields use the projected depth of each particle.
 vec2 uv=p.xy*15./max(1.,15.-p.z*scale);
 vec2 d=uv-field;
 float dist=length(d);
 float force=exp(-dist*dist*1.1)*react;
 p.xy+=force*(turn(pressure*1.53)*d*.33-d*pressure*.97);
 p.z+=force*(.23+pressure*(1.+seed.x));
 vec2 away=uv-hit;
 float l=length(away);
 float wave=exp(-pow(abs(l-8.6*shock)*1.16,2.))*(1.-smoothstep(.15,1.,shock));
 p.xy+=wave*(away/(.15+l))*(.43+.94*seed.x);
 p.z+=wave*(seed.z-.4)*3.;
 p*=scale;
 vec4 mv=modelViewMatrix*vec4(p,1.);
 gl_Position=projectionMatrix*mv;
 gl_Position.xy+=offset*gl_Position.w;
 float lens=15./max(3.,-mv.z);
 float halo=step(.985,seed.y);
 flare=halo*(.28+tw*tw*.72);
 orb=0.;
 if((spec.y==4.&&k<.1)||(other.y==4.&&k>.9))orb=1.;
 float sparkle=1.+flare*1.64;
 float factor=density*lens*pow(scale,.45);
 gl_PointSize=clamp((orb>.5?size*5.2:6.7*min(2.1,size)*sparkle)*factor,1.7,60.);
 vec3 tint=mix(ink*(current==1.?.62:1.),pigment*(next==1.?.62:1.),k);
 float lum=(.42+.39*tw+.24*energy+wave*.94+force*.54)*(1.-.55*burst);
 tone=tint*lum*(orb>.5?.15:1.)*mix(1.,.54,explode);
 tone+=wave*.16+force*.1;
}
`,th=`
varying vec3 tone;
varying float flare,orb;
void main(){
 vec2 v=gl_PointCoord*2.-1.;
 float q=dot(v,v);
 if(q>1.)discard;
 float speck=1.15*exp(-q*20.)+.114*exp(-q*3.9);
 if(orb>.5){
   float a=length(v+vec2(.31,.35));
   speck=.12+.53*(1.-v.y)+1.18*pow(q,3.)+4.*exp(-a*a*29.);
 }else if(flare>.0){
   float edge=min(abs(v.x),abs(v.y));
   speck=.72*exp(-q*50.)+.095*exp(-q*5.)+flare*exp(-edge*53.-q*2.9);
 }
 gl_FragColor=vec4(tone*speck,1.);
}
`;function nh(e){return Object.fromEntries(Object.entries(e).map(([e,t])=>[e,{value:t}]))}function rh(e,t,n){let r=nh({time:0,current:0,next:0,autoYaw:0,travel:1,energy:0,density:1,explode:0,focus:0,scale:1,shock:5,pressure:0,react:0,mobile:0,intro:0,field:new J,hit:new J,offset:new J,spin:new pa}),i=new Cs,a=Float32Array.from({length:t*3},()=>Math.random());i.setAttribute(`seed`,new ps(a,3));let o={position:`position`,ink:`color`,spec:`detail`,target:`position`,pigment:`color`,other:`detail`};for(let[e,t]of Object.entries(o))i.setAttribute(e,new ps(n[t].slice(),t===`detail`?2:3).setUsage(Pi));let s=new Vc(i,new Ks({uniforms:r,vertexShader:eh,fragmentShader:th,transparent:!0,depthTest:!1,depthWrite:!1,blending:2}));s.frustumCulled=!1,e.add(s);function c(e,n){if(!e.detail){e.detail=new Float32Array(t*2);for(let n=0;n<t;n++)e.detail[2*n]=1}let a=la.smoothstep(r.travel.value,.1,.9);for(let[t,n]of[[`position`,`target`],[`ink`,`pigment`],[`spec`,`other`]]){let r=i.attributes[t],s=i.attributes[n];if(a===1)r.array.set(s.array);else for(let e=0;e<r.array.length;e++)r.array[e]+=(s.array[e]-r.array[e])*a;s.array.set(e[o[n]]),r.needsUpdate=s.needsUpdate=!0}a>.5&&(r.current.value=r.next.value),r.next.value=n,r.travel.value=0}return{u:r,morph:c,geo:i}}function ih(e,t){let n=new Cs;n.setAttribute(`position`,new ps(Float32Array.from({length:12300},()=>Math.random()),3));let r=new Vc(n,new Ks({uniforms:t,depthTest:!1,depthWrite:!1,blending:2,transparent:!0,vertexShader:`
  uniform float time,travel,intro,density,energy;
  uniform vec2 field;
  varying vec3 col;
  varying float blur;
  void main(){
   vec3 r=position;
   float k=sin(travel*3.14159)+intro;
   float depth=fract(r.z+.011*time);
   vec3 p=vec3((r.x-.5)*56.,mod(28.*r.y-time*(.085+.34*r.x),28.)-14.,depth*32.-21.);
   p.xy+=vec2(sin(2.*r.z+time*.31),cos(r.x*10.+time*.19))*.57;
   p.xy+=clamp(field,vec2(-8.),vec2(8.))*depth*.053;
   p.xy*=1.+k*.64;
   vec4 mv=modelViewMatrix*vec4(p,1.);
   gl_Position=projectionMatrix*mv;
   float seed=fract(r.y*721.);
   blur=step(.935,seed);
   gl_PointSize=clamp(density*(.38+.63*seed)*134./-mv.z*(1.+blur*2.1),1.,63.);
   float light=smoothstep(0.,.12,depth)*(1.-smoothstep(.85,1.,depth));
   col=mix(vec3(.22,.59,1.),vec3(1.,.64,.22),fract(r.x*432.));
   col*=light*(.51+.36*sin(r.z*61.+time*(.81+seed))+.2*energy)*(1.+k);
  }`,fragmentShader:`
  varying vec3 col; varying float blur;
  void main(){
   vec2 p=gl_PointCoord-.5;
   float q=dot(p,p);
   float a=mix(exp(-q*61.)+exp(-q*14.)*.17,.061*(1.-smoothstep(.07,.23,q)),blur);
   gl_FragColor=vec4(col*a,1.);
  }`}));r.frustumCulled=!1,e.add(r)}function ah(e,t){let n=new Cs,r=new ps(new Float32Array(1020),3).setUsage(Pi);n.setAttribute(`position`,r),n.setAttribute(`randoms`,new ps(Float32Array.from({length:1020},()=>Math.random()),3));let i=new Vc(n,new Ks({uniforms:t,depthTest:!1,depthWrite:!1,transparent:!0,blending:2,vertexShader:`
  attribute vec3 randoms;uniform float time,density;varying float life;
  void main(){
    float age=clamp((time-position.z)*1.27,0.,1.);
    life=(1.-age)*(1.-age);
    vec2 p=position.xy+age*(randoms.xy-.5)*vec2(.24,.36);
    p.y-=age*age*.16;
    gl_Position=vec4(p,0.,1.);gl_PointSize=density*(3.+randoms.z*9.)*(.33+.67*life);
  }`,fragmentShader:`
  varying float life;
  void main(){vec2 q=gl_PointCoord-.5;gl_FragColor=vec4(vec3(1.,.67,.29)*life*exp(-dot(q,q)*29.),1.);}`})),a=null,o=0;for(let e=0;e<340;e++)r.setXYZ(e,0,0,-10);return i.frustumCulled=!1,e.add(i),(e,t,n)=>{let i=a&&n-a.t<.12,s=i?Math.min(16,2+Math.ceil(Math.hypot(a.x-e,a.y-t)*90)):1;for(let c=1;c<=s;c++){let l=c/s;r.setXYZ(o,i?a.x*(1-l)+e*l:e,i?a.y*(1-l)+t*l:t,n),o=(o+1)%340}r.needsUpdate=!0,a={x:e,y:t,t:n}}}var oh=5,sh=1.92,ch=155;function lh(){let e=[0,0,0],t=[-1,0,0];for(let n=0;n<102;n++){let r=n*2.39996+Math.random()*.085,i=(n+.5)/51-1,a=Math.sqrt(1-i*i)*(.78+.29*Math.random()),o=Math.random(),s=1.16+o*.69;for(let n=0;n<=32;n++)e.push(a*Math.cos(r),a*Math.sin(r),i),t.push(n/32,s,o)}let n=new Cs;return n.setAttribute(`position`,new Z(e,3)),n.setAttribute(`timing`,new Z(t,3)),n}function uh(){return new Ks({transparent:!0,depthWrite:!1,blending:2,uniforms:{age:{value:0},radius:{value:1},angle:{value:0},pastel:{value:0},density:{value:1}},vertexShader:`
      uniform float age, radius, angle, pastel, density;
      attribute vec3 timing;
      varying vec3 light;
      varying float star;
      void main() {
        vec4 p = modelViewMatrix * vec4(0., 0., 0., 1.);
        if (timing.x < 0.) {
          star = 1.;
          light = vec3(1.,.81,.54) * (1. - smoothstep(.0,.24,age));
          gl_PointSize = density * 74.;
        } else {
          float trail = timing.x;
          float seed = timing.z;
          float spin = angle + .11 * age;
          mat2 rot = mat2(cos(spin), sin(spin), -sin(spin), cos(spin));
          vec2 v = rot * position.xy;
          // Sample earlier positions of a particle under drag and gravity.
          float t = age - trail * min(.34, age * .67);
          float travel = 1. - exp(-3.65 * t);
          vec2 xy = v * travel;
          xy.y -= .34 * t * t;
          xy.x += .026 * sin(9.*t + 32.*seed) * t * t;
          p.xy += xy * radius;
          p.z += position.z * travel * min(.31, .14*radius);

          float fade = 1. - smoothstep(timing.y - .68, timing.y, age);
          float blink = .5 + .5 * sin(seed * 303. + age * 23.);
          float head = 1. - step(.01,trail);
          star = head * step(.85, seed) * blink;
          float hue = clamp(.5 + v.y * .53 + .22 * (seed - .5), 0.,1.);
          vec3 gold = mix(vec3(1.,.30,.045),vec3(1.,.86,.42),hue);
          vec3 candy = mix(vec3(.18,.48,1.),vec3(1.,.23,.54),hue);
          vec3 tone = mix(gold,candy,pastel);
          light = mix(tone,vec3(1.), .36 * head) * fade * (.6 + .4*blink);
          light *= head * 1.5 + .62 * pow(1. - trail,1.4);
          gl_PointSize = density * (3.6 + head * 4.5 + 18. * star) * (1. - trail * .55);
        }
        gl_Position = projectionMatrix * p;
      }
    `,fragmentShader:`
      varying vec3 light;
      varying float star;
      void main() {
        vec2 p = abs(gl_PointCoord * 2. - 1.);
        float r = length(p);
        float falloff = max(0.,1. - r);
        float glint = star * max(0.,1. - 15. * min(p.x,p.y)) * falloff;
        float glow = exp(-5. * r * r) * falloff;
        gl_FragColor = vec4(light * (glow + glint), 1.);
      }
    `})}function dh(e,t){let n=lh(),r=Array.from({length:oh},()=>{let t=new Vc(n,uh());return t.name=`Sparkler`,t.visible=!1,t.frustumCulled=!1,t.renderOrder=12,e.add(t),{points:t,start:null}}),i=new fd,a=new xc(new Y(0,0,1),-3.5),o=new J,s=-1/0,c=0,l=0;function u(e,n){let u=performance.now();if(u-s<ch||l===oh||!Number.isFinite(e+n))return!1;let d=r.find(e=>!e.points.visible),{points:f}=d;if(o.set(2*e/innerWidth-1,1-2*n/innerHeight),t.updateWorldMatrix(!0,!1),i.setFromCamera(o,t),!i.ray.intersectPlane(a,f.position))return!1;let p=f.material.uniforms,m=-f.position.clone().applyMatrix4(t.matrixWorldInverse).z;return p.radius.value=m/t.projectionMatrix.elements[5]*Math.min(1,innerWidth/innerHeight)*(.34+Math.random()*.12),p.angle.value=Math.random()*Math.PI*2,p.pastel.value=c++%2,p.density.value=Math.min(2,devicePixelRatio||1),p.age.value=0,d.start=null,f.visible=!0,s=u,l++,!0}function d(e){if(l)for(let t of r){if(!t.points.visible)continue;t.start??=e;let n=e-t.start;n>=sh||n<0?(t.points.visible=!1,l--):t.points.material.uniforms.age.value=n}}return{burst:u,update:d}}function fh(e,t){let n=e.extensions.has(`EXT_color_buffer_float`),r=()=>new La(2,2,{type:n?Er:yr,depthBuffer:!1}),i=r(),a=r(),o=r(),s=new sc,c=new Ju(-1,1,1,-1,0,1),l=`varying vec2 vUv; void main(){vUv=uv; gl_Position=vec4(position.xy,0.,1.);}`,u=new Ks({uniforms:{src:{value:null},delta:{value:new J}},depthWrite:!1,depthTest:!1,vertexShader:l,fragmentShader:`uniform sampler2D src;uniform vec2 delta;varying vec2 vUv;
  void main(){
    vec3 c=texture2D(src,vUv).rgb*4.;
    for(int i=0;i<4;i++){
     float a=float(i)*1.5707963;
     vec2 d=vec2(cos(a),sin(a));
     c+=2.*texture2D(src,vUv+d*delta).rgb;
     c+=texture2D(src,vUv+(d+vec2(-d.y,d.x))*delta).rgb;
    }
    gl_FragColor=vec4(c*.0625,1.);
  }`}),d=new cc(Uint8Array.from({length:65536},()=>Math.random()*256),256,256,Lr);d.wrapS=d.wrapT=ur,d.magFilter=d.minFilter=gr,d.needsUpdate=!0;let f=new Ks({uniforms:{...t,sharp:{value:i.texture},halo:{value:a.texture},mist:{value:o.texture},noiseMap:{value:d},skyTint:{value:new X},hue:{value:new X(0,0,0)},aspect:{value:1},tree:{value:1},sun:{value:new J}},vertexShader:l,depthWrite:!1,depthTest:!1,fragmentShader:`
  uniform sampler2D sharp,halo,mist,noiseMap;
  uniform vec3 skyTint,hue;
  uniform float time,aspect,tree,energy,travel;
  uniform vec2 offset,sun;
  varying vec2 vUv;
  float noiseAt(vec2 p){return texture2D(noiseMap,p/256.).r;}
  float cloud(vec2 p){
    mat2 m=mat2(1.69,1.28,-1.28,1.69);
    return noiseAt(p)*.48+noiseAt(m*p)*.285+noiseAt(m*m*p)*.152+noiseAt(m*m*m*p)*.083;
  }
  void main(){
    vec2 uv=vUv;
    vec2 p=(uv-.5)*vec2(aspect,1.);
    vec2 s=p-offset*vec2(aspect,1.)*.5;
    float t=time*.035;
    vec2 q=vec2(p.x,p.y-.23*sin(p.x*2.35+t)-.16);
    float fog=cloud(q*vec2(4.5,7.6)+vec2(t,.3*t));
    float wisp=cloud(q*vec2(11.,36.)+vec2(.11*t,1.3*fog));
    float f=smoothstep(.23,.94,.63*fog+.37*wisp);
    float arc=exp(-abs(q.y+.044*sin(q.x*12.+t))*5.1);
    vec3 back=vec3(.006,.014,.049)+vec3(.018,.033,.079)*fog;
    back+=skyTint*(.05+.26*f)*arc;
    back+=mix(vec3(.15,.081,.36),skyTint,.37)*f*f*arc*.71;
    back+=skyTint*(.081+.026*energy)*exp(-length(s)*3.2);
    back+=tree*vec3(.154,.064,.012)*exp(-length((s+vec2(.0,.21))*vec2(3.4,5.2)));
    vec3 c=texture2D(sharp,uv).rgb;
    vec3 mid=texture2D(halo,uv).rgb;
    vec3 low=texture2D(mist,uv).rgb;
    vec3 light=c*1.12+mid*.57+low*.64;
    // Distant, brief meteor showers on three independent orbits.
    for(int i=0;i<3;i++){
      float j=float(i);
      float life=fract(time/(8.5+3.4*j)+j*.37);
      float fly=life*5.6;
      vec2 v=vec2(.37-.33*j+.38*sin(.3*time-j)-.94*fly,.53-.41*fly);
      vec2 r=p-v;
      float axis=dot(r,vec2(.917,.4));
      float normal=abs(dot(r,vec2(-.4,.917)));
      float line=exp(-normal*1150.-abs(axis)*13.)*smoothstep(-.001,.002,axis);
      light+=vec3(.63,.85,1.)*(.54*line+1.12*exp(-length(r)*346.))*smoothstep(0.,.15,fly)*(1.-smoothstep(.58,1.,fly));
    }
    // Low, moving ripples beneath the gold tree.
    float lake=.157-uv.y;
    if(lake>0.&&tree>.0){
      float r=noiseAt(uv*vec2(18.,485.)+t*2.);
      vec2 reflectUV=vec2(uv.x+(r-.5)*.038,.163+lake*1.3+.018*r);
      light+=tree*(.085+.34*r*r)*texture2D(mist,reflectUV).rgb*exp(-lake*17.);
    }
    vec2 z=(uv-sun)*vec2(aspect,1.);
    float d=length(z);
    light+=tree*vec3(1.,.58,.18)*(.93*exp(-d*36.)+.22*exp(-d*8.)+
      1.36*exp(-abs(z.y)*1450.-abs(z.x)*12.)+.74*exp(-abs(z.x)*900.-abs(z.y)*24.));
    light+=tree*vec3(.66,.44,.34)*exp(-abs(abs(z.x)-abs(z.y))*770.-d*33.);
    float v=1.-.54*smoothstep(.49,1.25,length(p*vec2(.96,1.48)));
    vec3 col=back*v+1.-exp(-light);
    col+=vec3(.95,.85,.62)*smoothstep(1.4,6.,max(light.r,max(light.g,light.b)))*.11;
    float mixHue=hue.x+hue.y+hue.z;
    float intensity=max(max(col.r,col.g),col.b);
    vec3 highlight=hue.x*vec3(1.,.63,.21)+hue.y*vec3(.13,.69,1.)+hue.z*vec3(1.,.28,.6);
    vec3 base=hue.x*vec3(.14,.10,.18)+hue.y*vec3(.02,.12,.41)+hue.z*vec3(.16,.06,.36);
    vec3 graded=mix(base,highlight,smoothstep(.015,.62,intensity))*intensity;
    graded+=mixHue*.62*pow(max(intensity,0.),3.);
    col=col*(1.-.88*mixHue)+.88*graded;
    col+=.006*(fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00583))))-.5);
    gl_FragColor=vec4(col,1.);
  }`}),p=new Fs(new pu(2,2),u);s.add(p);function m(t,n){p.material=u,u.uniforms.src.value=t.texture,u.uniforms.delta.value.set(1.55/t.width,1.55/t.height),e.setRenderTarget(n),e.render(s,c)}return{uniforms:f.uniforms,draw(t,n,r,l){i.setSize(r,l),a.setSize(Math.ceil(r/3),Math.ceil(l/3)),o.setSize(Math.ceil(r/9),Math.ceil(l/9)),e.setRenderTarget(i),e.render(t,n),m(i,a),m(a,o),e.setRenderTarget(null),p.material=f,e.render(s,c)}}}function ph(e,t){let n=document.createElement(`dialog`);n.id=`inkDialog`,n.setAttribute(`aria-labelledby`,`inkTitle`),n.innerHTML=`
    <div class="ink-paper">
      <button class="ink-close" type="button" aria-label="关闭星光画板">${lr(`close`)}</button>
      <div class="ink-crown">${lr(`spark`)}</div>
      <h2 id="inkTitle">星光画板</h2>
      <div class="ink-tabs" role="group" aria-label="创作方式">
        <button type="button" aria-pressed="true" aria-controls="inkText">${lr(`quill`)}写一句话</button>
        <button type="button" aria-pressed="false" aria-controls="inkDrawing">${lr(`brush`)}随手画</button>
      </div>
      <section id="inkText">
        <div class="ink-field">
          <input type="text" aria-label="输入名字或祝福，最多十二个字" placeholder="写下名字，或一句祝福" autocomplete="off" spellcheck="false" enterkeyhint="done">
          <output class="ink-count"></output>
        </div>
        <div class="ink-samples" aria-label="试试这些祝福">
          <button type="button">圣诞快乐</button><button type="button">岁岁平安</button><button type="button">Merry Xmas</button>
        </div>
      </section>
      <section id="inkDrawing" hidden>
        <div class="ink-field">
          <canvas width="1100" height="480" aria-label="用手指或鼠标在这里画图"></canvas>
          <span class="ink-hint">${lr(`brush`)}在这里画下你的心愿</span>
        </div>
        <div class="ink-actions">
          <button type="button" class="ink-undo">${lr(`reset`)}撤销</button>
          <button type="button" class="ink-clear">${lr(`close`)}清空</button>
        </div>
      </section>
      <button type="button" class="ink-make">${lr(`stars`)}生成粒子${lr(`arrow`)}</button>
    </div>`,document.body.append(n);let r=e=>n.querySelector(e),i=r(`input`),a=r(`.ink-count`),o=r(`canvas`),s=r(`.ink-undo`),c=r(`.ink-clear`),l=r(`.ink-make`),u=n.querySelectorAll(`.ink-tabs button`),d=o.getContext(`2d`,{willReadFrequently:!0}),{width:f,height:p}=o,m=e=>Array.from(e).slice(0,12).join(``),h=!1,g=null,_=[],v=null;function y(){a.textContent=Array.from(i.value).length+` / 12`,r(`.ink-hint`).hidden=_.length>0,c.disabled=!_.length,s.disabled=!_.length&&!v,l.disabled=h?!_.length:!i.value.trim()}function b(e){let t=m(e);i.value!==t&&(i.value=t),y()}i.oninput=e=>{e.isComposing||b(i.value)},i.oncompositionend=()=>b(i.value);for(let e of n.querySelectorAll(`.ink-samples button`))e.onclick=()=>b(e.textContent);u.forEach((e,t)=>e.onclick=()=>{h=t===1,u.forEach(t=>t.setAttribute(`aria-pressed`,String(t===e))),r(`#inkText`).hidden=h,r(`#inkDrawing`).hidden=!h,y()}),d.lineJoin=d.lineCap=`round`,d.lineWidth=23,d.strokeStyle=d.fillStyle=`#ffedbe`;function x(e,t=0){if(d.beginPath(),e.length===1)d.arc(e[0][0],e[0][1],d.lineWidth/2,0,2*Math.PI),d.fill();else{d.moveTo(...e[t]);for(let n=t+1;n<e.length;n++)d.lineTo(...e[n]);d.stroke()}}function S(){d.clearRect(0,0,f,p);for(let e of _)x(e);y()}function C(e){let t=o.getBoundingClientRect();return[(e.clientX-t.left)*f/t.width,(e.clientY-t.top)*p/t.height]}o.onpointerdown=e=>{if(!e.isPrimary||e.button!==0||g)return;o.setPointerCapture(e.pointerId);let t=[C(e)];g={id:e.pointerId,path:t},_.push(t),x(t),y()},o.onpointermove=e=>{if(e.pointerId!==g?.id)return;let t=g.path,n=C(e),r=t[t.length-1];Math.hypot(n[0]-r[0],n[1]-r[1])<1.5||(t.push(n),x(t,t.length-2))},o.onpointerup=o.onpointercancel=o.onlostpointercapture=e=>{e.pointerId===g?.id&&(g=null)},s.onclick=()=>{g||(_.length?_.pop():v&&=(_=v,null),S())},c.onclick=()=>{!g&&_.length&&(v=_,_=[],S())},l.onclick=()=>{if(g||l.disabled)return;let t=m(i.value).trim();h&&(t=document.createElement(`canvas`),t.width=f,t.height=p,t.getContext(`2d`,{willReadFrequently:!0}).drawImage(o,0,0)),t&&(n.close(),e(t))},n.onkeydown=e=>{e.stopPropagation(),e.isComposing||(e.key===`Enter`&&e.target===i&&l.click(),h&&(e.ctrlKey||e.metaKey)&&e.key.toLowerCase()===`z`&&(e.preventDefault(),s.click()))},n.onclose=()=>{g=null},r(`.ink-close`).onclick=()=>n.close(),n.onclick=e=>{e.target===n&&n.close()};let w=!0;return function(){if(w){w=!1;let e=typeof t==`function`?t():t;b(String(e||``).trim()||`圣诞快乐`)}n.open||n.showModal(),!h&&matchMedia(`(pointer:fine)`).matches&&(i.focus(),i.select())}}var $=e=>document.getElementById(e),{sin:mh,cos:hh,min:gh,max:_h,exp:vh}=Math,yh=(e,t,n)=>gh(n,_h(t,e)),bh=[[`fir`,`圣诞树`,`Merry`,`Christmas`,`愿第一场雪，落在你掌心`,.9,.25,.54,.66],[`stag`,`星鹿`,`Winter`,`Wanderer`,`穿过松林，去追一颗星`,.91,.33,.41,.79],[`whale`,`游鲸`,`Ocean`,`of Stars`,`一头鲸，游进了夜空`,.7,.07,.62,.97],[`wing`,`蝶梦`,`Midnight`,`Wings`,`把冬天藏进一双翅膀`,.78,.45,.28,1],[`galaxy`,`银河`,`Milky`,`Way`,`我们相隔一场流星雨`,.72,.26,.37,.91],[`crystal`,`冰晶`,`First`,`Snow`,`没有两片雪花完全相同`,.91,.13,.72,.95],[`love`,`心跳`,`My`,`Heartbeat`,`每一次心跳，都在想你`,.87,.78,.16,.46],[`quill`,`手写`,`A Little`,`Wish`,`写一句，只有你知道的话`,.76,.49,.33,.59]],xh=(e,t,n,r=!1)=>`<button type="button" id="`+e+`" title="`+n+`" aria-label="`+n+`">`+lr(t)+(r?`<span>`+n+`</span>`:``)+`</button>`;function Sh(){let e=document.createElement(`section`);return e.id=`dreamLayer`,e.setAttribute(`aria-label`,`粒子幻境`),e.innerHTML=`<div id="touchSky" aria-label="拖动旋转，点击释放星波，滚轮或双指缩放"></div><div class="starTop"><div class="starBrand">`+lr(`spark`)+`<div>冬夜来信<small>WINTER LETTERS</small></div></div><div id="skyTools">`+xh(`skyMusic`,`music`,`音乐`)+xh(`skyPure`,`hide`,`净屏`)+xh(`skyFull`,`expand`,`全屏`)+xh(`skyMore`,`more`,`更多工具`)+xh(`toTown`,`town`,`圣诞小镇`,!0)+`</div></div><div id="utility" hidden>`+xh(`skyHand`,`hand`,`手势互动`,!0)+xh(`skySave`,`camera`,`保存星空`,!0)+xh(`skyReset`,`reset`,`重置视角`,!0)+`<div class="tints" role="group" aria-label="粒子光色">`+[`原色`,`香槟金`,`冰海蓝`,`樱花粉`].map((e,t)=>`<button data-hue="`+t+`" aria-label="`+e+`" title="`+e+`" aria-pressed="`+(t===0)+`"></button>`).join(``)+`</div></div><div id="dedication"><div class="dLine"><b></b><i>✦</i><span id="sceneNo"></span></div><div id="stanza" aria-live="polite"></div><div id="dedicate"></div></div><div class="dActions">`+xh(`scatter`,`vortex`,`散开`,!0)+xh(`skyPlay`,`play`,`轮播`,!0)+`</div><div id="skyMenu" role="group" aria-label="切换星空造型">`+bh.map(([e,t],n)=>`<button data-sculpt="`+n+`" aria-label="`+t+`">`+lr(e)+`<span>`+t+`</span></button>`).join(``)+`</div><div id="guideLine"></div><button id="restoreSky" hidden>`+lr(`hide`)+`显示界面</button>`,document.body.append(e),e}function Ch(e,{name:t,camOff:n,notice:r,cards:i}){let a=Sh(),o=$(`touchSky`),s=matchMedia(`(prefers-reduced-motion: reduce)`).matches,c=innerWidth<700?34e3:52e3,l=new sc,u=new Zs(36.86989765,1,.1,54);u.position.z=15;let d=[$m[0](c)],{u:f,morph:p,geo:m}=rh(l,c,d[0]);ih(l,f);let h=ah(l,f),g=dh(l,u),_=fh(e,f),v=_.uniforms,y=0,b=Array.from(a.querySelectorAll(`[data-hue]`));b.forEach((e,t)=>e.onclick=()=>{y=t,I(t+1),b.forEach((e,n)=>e.setAttribute(`aria-pressed`,String(n===t)))});let x=!0,S=!1,C=!1,w=!1,T=0,E=0,D=0,O=0,k=-2,A=0,j=0,M=1,N=1,P=0,F=0,te=0,ne=0,re=0,L=0,ie=1,R=0,z=null,ae=!1,oe=null,se=!1,B=!0,ce=new X,le=new Map,ue=new J,V=new J,de=new mo,H=new Y,U=()=>innerWidth/innerHeight,fe=()=>U()<1.09,pe=Array.from(a.querySelectorAll(`[data-sculpt]`)),me=0,he=0,ge=0,_e=0,ve=()=>{w?$(`guideLine`).textContent=matchMedia(`(pointer:coarse)`).matches?`滑动旋转　·　轻触照片`:`拖动旋转　 ·　 悬停照片播放　 ·　 点击看大图`:$(`guideLine`).textContent=matchMedia(`(pointer:coarse)`).matches?`单指旋转　·　双指缩放　·　长按聚星`:`拖动旋转　 ·　 滚轮缩放　 ·　 长按聚星　 ·　 轻点震开`},ye=(e,t)=>$(e).setAttribute(`aria-pressed`,String(t));function be(e){w=e,ye(`scatter`,e),$(`scatter`).querySelector(`span`).textContent=e?`聚合`:`散开`,$(`scatter`).title=e?`聚合`:`散开`,$(`scatter`).setAttribute(`aria-label`,$(`scatter`).title);let t=$(`portraits`);if(e&&t.parentElement!==a){o.after(t),me=0,ge=0,he=E;for(let e of i)e.style.visibility=`hidden`;I(4)}else if(!e&&t.parentElement===a){for(let e of i)e.deactivate(),e._resolution=null;$(`wish`).before(t)}a.classList.toggle(`nebula`,e),ve()}function xe(e,t,n){z||i.some(e=>e.classList.contains(`live`))||$(`detail`).open||(me+=E<_e?(ge-me)*(1-vh(-e*10)):e*(s?0:.096));let r=la.smoothstep((E-he)/(s?.04:.86),0,1),a=fe(),o=Math.min(t*(a?.37:.316),n*.62)*r,c=yh(Math.min(t*(a?.15:.104),n*.16),46,194);for(let[e,s]of i.entries()){let i=e*Math.PI*.25+me+P*.53,l=hh(i),u=t*.5+mh(i)*o*(1-.1*l),d=n*.476+r*(l*n*(a?.152:.19)-mh(i)*n*.061+mh(e*3+E)*n*.017),f=c*(.78+.26*l);s._resolution!==c&&(s.style.width=c+`px`,s.style.height=c*1.45+`px`,s.style.setProperty(`--rim`,_h(1.4,c*.016)+`px`),s._resolution=c),s.style.visibility=`visible`,s.style.opacity=r*(.82+.18*l),s.style.zIndex=Math.round(12+l*10),s.style.transform=`translate3d(`+u+`px,`+d+`px,0) translate(-50%,-50%) rotateY(`+-mh(i)*20+`deg) rotateZ(`+mh(i*2+e)*5+`deg) scale(`+r*f/c+`)`}}function Se(e){S=e,D=0,ye(`skyPlay`,e),$(`skyPlay`).innerHTML=lr(e?`pause`:`play`)+`<span>`+(e?`暂停`:`轮播`)+`</span>`,$(`skyPlay`).title=e?`暂停轮播`:`自动轮播`,$(`skyPlay`).setAttribute(`aria-label`,$(`skyPlay`).title)}function Ce(){let[,e,n,r,i]=bh[T];$(`stanza`).innerHTML=n+` <br>`+r,$(`sceneNo`).textContent=`0`+(T+1)+`　 /　 08`,$(`dedicate`).textContent=T===0&&t()&&t()!==`屏幕前的你`?`致　`+t():i,$(`dedication`).getAnimations?.().forEach(e=>e.cancel()),s||$(`dedication`).animate?.([{opacity:0,transform:`translateY(10px)`},{opacity:1,transform:`translateY(0)`}],{duration:710});for(let[e,t]of pe.entries())t.setAttribute(`aria-pressed`,String(e===T));a.dataset.art=String(T)}function we(){N=1,P=0,F=0,ne=0,re=1,A-=Math.round(A/(2*Math.PI))*2*Math.PI}function Te(e,t=!1){e=(e+8)%8,D=0,be(!1),we(),T===e&&!t?Me(f.offset.value.x,f.offset.value.y):(d[e]??=e===7?Zm(c,Qm(`圣诞快乐`)):$m[e](c),p(d[e],e),T=e,Ce(),I(e))}let Ee=ph(e=>{let t=Zm(c,typeof e==`string`?Qm(e):e);t?(d[7]=t,Te(7,!0),Je(`lettering`)):r(`画上一笔再试试`)},t()===`屏幕前的你`?`圣诞快乐`:t());pe.forEach((e,t)=>e.onclick=()=>{Se(!1),t===7?Ee():Te(t)});function De(){le.clear(),z=oe=null,ae=!1}function Oe(e){if(e||(Se(!1),be(!1)),x=e,De(),document.body.classList.toggle(`dream`,e),a.hidden=!e,$(`utility`).hidden=!0,e){Ce(),ve(),L=0,B=!0;for(let[e,t]of[[`sound`,`skyMusic`],[`screen`,`skyFull`],[`hands`,`skyHand`]])ye(t,$(e).getAttribute(`aria-pressed`)===`true`)}}$(`toTown`).onclick=()=>{Oe(!1),I(2)},$(`toDream`).onclick=()=>Oe(!0),$(`skyMusic`).onclick=()=>$(`sound`).click(),$(`skyFull`).hidden=!document.fullscreenEnabled,$(`skyFull`).onclick=()=>$(`screen`).click(),$(`skyHand`).onclick=()=>{$(`utility`).hidden=!0,$(`hands`).click()};for(let[e,t]of[[`sound`,`skyMusic`],[`screen`,`skyFull`],[`hands`,`skyHand`]])new MutationObserver(()=>ye(t,$(e).getAttribute(`aria-pressed`)===`true`)).observe($(e),{attributes:!0,attributeFilter:[`aria-pressed`]});$(`skyReset`).onclick=()=>{we(),be(!1),$(`utility`).hidden=!0},$(`skySave`).onclick=()=>{se=!0,$(`utility`).hidden=!0},$(`skyMore`).onclick=()=>{$(`utility`).hidden=!$(`utility`).hidden},a.addEventListener(`pointerdown`,e=>{e.target.closest(`#utility,#skyMore`)||($(`utility`).hidden=!0)}),$(`skyPlay`).onclick=()=>{Se(!S),S&&Te(T+1)},$(`scatter`).onclick=()=>{Se(!1),be(!w)};function ke(e){e&&!$(`cam`).hidden&&n(),C=e,a.classList.toggle(`pure`,e),$(`restoreSky`).hidden=!e,$(`restoreSky`).style.opacity=`1`,O=0}$(`skyPure`).onclick=()=>ke(!0),$(`restoreSky`).onclick=()=>ke(!1);function Ae(e){ue.set(2*e.clientX/innerWidth-1,1-2*e.clientY/innerHeight),k=E,s||h(ue.x,ue.y,E),C&&(O=0,$(`restoreSky`).style.opacity=`1`)}function je(e,t,n){return n.set((e-f.offset.value.x)*5*U()/te,(t-f.offset.value.y)*5/te)}function Me(e,t){te&&(s||g.burst((e+1)*innerWidth*.5,(1-t)*innerHeight*.5),f.shock.value=0,je(e,t,f.hit.value),I(T+1))}function Ne(){let[e,t]=le.values();return Math.hypot(e.x-t.x,e.y-t.y)}o.onpointerdown=e=>{e.button===0&&(o.setPointerCapture(e.pointerId),le.set(e.pointerId,{x:e.clientX,y:e.clientY}),Ae(e),_e=0,z={x:e.clientX,y:e.clientY,tx:P,ty:F,at:performance.now(),moved:!1,trusted:e.isTrusted},le.size>=2&&(oe={startZoom:N,startGap:_h(1,Ne())},z.moved=!0),D=0)},o.onpointermove=e=>{if(Ae(e),!le.has(e.pointerId)||!z)return;if(le.set(e.pointerId,{x:e.clientX,y:e.clientY}),oe&&le.size>=2){let t=Ne();N=yh(oe.startZoom*t/oe.startGap,.53,2.48),e.isTrusted&&!oe.scaled&&Math.abs(t-oe.startGap)>3&&(oe.scaled=!0,Je(`zoom`));return}let t=e.clientX-z.x,n=e.clientY-z.y;z.moved||=Math.hypot(t,n)>6,z.moved&&!ae&&(e.isTrusted&&!z.rotated&&(z.rotated=!0,Je(`rotate`)),P=z.tx+t/innerWidth*5.6,F=yh(z.ty+n/innerHeight*3.9,-1.24,1.24),re=3)},o.onpointerup=e=>{z&&!z.moved&&le.size===1&&(Me(ue.x,ue.y),e.isTrusted&&!ae&&Je(`burst`)),De()},o.onpointercancel=De,window.addEventListener(`blur`,De),o.onwheel=e=>{e.preventDefault();let t=N;N=yh(N*vh(-e.deltaY*.0013),.53,2.48),D=0,e.isTrusted&&N!==t&&Je(`zoom`)},window.addEventListener(`keydown`,e=>{if(!(!x||document.querySelector(`dialog[open]`)||e.ctrlKey||e.metaKey||e.altKey)){if(e.key===`Escape`)C?ke(!1):$(`utility`).hidden?we():$(`utility`).hidden=!0;else if(e.key===`ArrowLeft`||e.key===`ArrowRight`)Se(!1),Te(T+(e.key===`ArrowLeft`?-1:1));else if(e.code===`Space`&&e.target.tagName!==`BUTTON`)be(!w);else if(e.key.toLowerCase()===`h`)ke(!C);else if(/^[1-8]$/.test(e.key))pe[Number(e.key)-1].click();else return;e.preventDefault(),e.stopImmediatePropagation()}},!0);function Pe(e,t){if(!z){if(e===`track`)!w&&!s&&Ae({clientX:t.x*innerWidth,clientY:t.y*innerHeight});else{if(Se(!1),(e===`open`||e===`close`)&&(e===`close`&&!w?we():be(e===`open`)),e===`pinch`){if(w){let e=(E<_e?ge:me)+P*.53;i[(8-Math.round(e*4/Math.PI)%8)%8].click()}else Me(t?2*t.x-1:f.offset.value.x,t?1-2*t.y:f.offset.value.y),Je(`burst`)}if(e===`prev`||e===`next`){let t=e===`prev`?-1:1;if(!w)Te(T+t);else{let e=Math.PI/4,n=(E<_e?ge:me)+P*.53;ge=(Math.round(n/e)-t)*e-P*.53,_e=E+3.5,I(2)}}}}}function Fe(t,n,r,i){let a=n/r,o=fe(),d=s?.22:1,p=document.querySelector(`dialog[open]`);!p&&!z&&S&&(D+=t)>7.8&&Te(T+1),C&&O<2&&(O+=t)>=2&&($(`restoreSky`).style.opacity=`.12`),E+=t*d,L+=t;let h=1-vh(-t*7.7),b=performance.now();ae=z&&!z.moved&&b-z.at>220,ae&&z.trusted&&!z.gathered&&(z.gathered=!0,Je(`gather`));let x=gh(o?.83:1,(o?.984:.81)*a/[.66,.94,1.19,1.04,1.3,.81,.91,1.22][T]),I=bh[T][5]*x*(o?.92:1)*(C?1.095:1);w&&xe(t,n,r);let oe=C||o||w?0:gh(.235,.207/a*1.5),le=C?0:o?.03:.049,U=B?1:1-vh(-t*4.7);f.offset.value.lerp(V.set(oe,le),U),M+=(N-M)*h,te+=(M*I-te)*U,f.scale.value=te,f.travel.value=gh(1,f.travel.value+t/(s?.18:1.78)),f.intro.value=s?0:1-la.smoothstep(L,-.34,1.7),f.time.value=E,f.energy.value=ee(),f.shock.value+=t*.98,f.explode.value+=(+!!w-f.explode.value)*(1-vh(-t*3.25));let pe=!!z||E-k<.48;je(ue.x,ue.y,V),f.field.value.lerp(V,1-vh(-t*19)),f.react.value+=(+!!pe-f.react.value)*h,f.pressure.value+=(+!!ae-f.pressure.value)*h,re=_h(0,re-t),z||re||T!==0||w||(ne+=t*.13*d),ne>Math.PI*2&&(A-=Math.PI*2,ne-=Math.PI*2),A+=(P+(T===0?ne:.177*mh(E*.61))+.095*ue.x-A)*h,j+=(F-.056*ue.y+(T===0?.015:.059*mh(E*.8))-j)*h,de.makeRotationFromEuler(new wo(j,A,0,`YXZ`)),f.spin.value.setFromMatrix4(de),f.autoYaw.value=ne,u.aspect!==a&&(u.aspect=a,u.updateProjectionMatrix()),H.set(0,3.61,0).applyMatrix4(de).multiplyScalar(te);let me=15/(15-H.z);v.sun.value.set(.5+.5*f.offset.value.x+H.x*me/(10*a),.5+.5*f.offset.value.y+H.y*me*.1);let he=T===0?(1-f.explode.value)*(1-f.intro.value)*la.smoothstep(f.travel.value,.48,1):0;v.tree.value+=(he-v.tree.value)*h,v.skyTint.value.lerp(ce.setRGB(...bh[T].slice(6)),U),v.hue.value.lerp(ce.setRGB(+(y===1),+(y===2),+(y===3)),h),v.aspect.value=a,!p&&L>2.6&&t>.031&&ie>.68?(R+=t,R>.75&&(ie=_h(.68,ie-.1),R=0)):R=_h(0,R-t*.45);let ge=gh(i,Math.sqrt(205e4/(n*r)))*ie;f.density.value=yh(r*ge/900,.58,2.2)*_h(.69,Math.sqrt(te));let _e=yh(n*r*ge*ge/11e5,.55,1);m.setDrawRange(0,Math.floor(c*_e)),g.update(E),_.draw(l,u,_h(1,Math.round(n*ge)),_h(1,Math.round(r*ge))),se&&(se=!1,e.domElement.toBlob(e=>{if(!e)return;let t=document.createElement(`a`);t.href=URL.createObjectURL(e),t.download=`冬夜来信-`+bh[T][1]+`.png`,t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),5e3)})),B=!1}return Oe(!0),Se(!1),be(!1),{get active(){return x},render:Fe,gesture:Pe}}var wh=`
 uniform float time, gain, reveal, beat;
 float taper(float u) {
   return smoothstep(.0,.085,u) * (1.-smoothstep(.915,1.,u));
 }
 float lit(float u) {
   return gain*taper(u)*smoothstep(-.065,.015,reveal-u);
 }
 float wave(float u) {
   float v=fract(time*.245-2.32*u+.36);
   return exp(-v*9.)*smoothstep(0.,.048,v);
 }
 vec3 spiral(float u, float thread, vec2 drift) {
   float a=2.52-15.68*u+.23*sin(time*.62+6.*u);
   float phase=40.*u-time*1.38+thread*2.24;
   float ripple=sin(phase)+.37*sin(phase*.69+1.);
   float scatter=(1.-.38*u)*taper(u);
   float y=1.17+5.91*u+scatter*(.11*sin(19.*u-time*.84)
     +.125*thread*ripple+drift.x);
   float r=3.26-2.32*u+.39*sin(u*3.14159)
      +scatter*(.21*cos(21.*u-.82*time)+.14*thread*cos(phase)+drift.y);
   r*=1.-smoothstep(.87,1.,u);
   return vec3(r*sin(a),y,r*cos(a));
 }
`;function Th(){let e=[],t=[];for(let n=0;n<3;n++){let r=e.length/3;for(let i=0;i<=540;i++){let a=r+i*2;e.push(i/540,-1,n,i/540,1,n),i<540&&t.push(a,a+1,a+2,a+1,a+3,a+2)}}let n=new Cs;return n.setAttribute(`position`,new Z(e,3)),n.setIndex(t),n}var Eh={vertexShader:wh+`
   varying float edge, brightness, kind, along;
   void main(){
     float u=position.x, f=position.z;
     vec4 v=modelViewMatrix*vec4(spiral(u,f,vec2(0.)),1.);
     vec4 w=modelViewMatrix*vec4(spiral(u+.0005,f,vec2(0.)),1.);
     vec2 dir=w.xy*v.z-v.xy*w.z;
     vec2 normal=vec2(-dir.y,dir.x)*inversesqrt(max(dot(dir,dir),1.e-10));
     float bend=.78+.22*sin(51.*u-2.*time+f);
     float scale=(1.-.45*u)*(.45+.55*taper(u))*bend;
     v.xy+=normal*position.y*scale*(f==0.? .56:.106);
     gl_Position=projectionMatrix*v;
     kind=f;
     edge=position.y;
     brightness=lit(u)*(.84+.22*sin(27.*u-time*2.+f)+wave(u)*.91+beat*.14);
     along=u;
   }
 `,fragmentShader:`
   varying float edge,brightness,kind,along;
   uniform float time;
   void main(){
     float d=abs(edge);
     float line=max(fwidth(edge)*.7,.028);
     float core=1.-smoothstep(.0,line,d);
     float strand=exp(-14.*d);
     float halo=max(0.,exp(-4.*d)-.019);
     vec3 gold=vec3(1.,.48,.07), honey=vec3(1.,.88,.53);
     vec3 light;
     if(kind<.5){
       float silk=.76+.24*sin(edge*48.+24.*along+2.*time);
       light=gold*(.70*halo*silk+.61*strand)+honey*(.78*core+.29*strand);
     }else{
       light=(vec3(1.,.70,.32)*.83*core+.56*halo*gold)*(1.-.16*kind);
     }
     gl_FragColor=vec4(min(light*brightness,vec3(1.)),0.);
   }
 `},Dh={vertexShader:wh+`
   uniform float pixel;
   varying vec3 fire;
   varying float shape;
   void main(){
     float s=position.y, b=position.z;
     float u=fract(position.x+time*(.025+.068*s));
     float glow=.5+.5*sin(73.*s+time*(2.+3.*b));
     float r=.06+.59*b*b;
     float a=106.*s+time*(.69+b);
     vec2 offset=r*vec2(sin(a),cos(a)*1.38);
     vec3 p=spiral(u,0.,offset);
     vec4 v=modelViewMatrix*vec4(p,1.);
     gl_Position=projectionMatrix*v;
     shape=step(.956,s);
     float pulse=.25+.56*glow+wave(u)*.58+beat*.12;
     float big=pow(glow,5.)*shape;
     gl_PointSize=clamp((2.+4.*s+big*23.)*pixel*14./-v.z,1.,68.);
     fire=mix(vec3(1.,.48,.07),vec3(1.,.97,.76),s*s)*pulse*lit(u);
   }
 `,fragmentShader:`
   varying vec3 fire;
   varying float shape;
   void main(){
     vec2 p=abs(gl_PointCoord*2.-1.);
     float d=length(p);
     float spark=max(0.,1.-12.*min(p.x,p.y));
     float radial=max(0.,exp(-4.*d)-.019);
     float spikes=shape*spark*spark*max(0.,1.-d);
     gl_FragColor=vec4(fire*(1.34*radial+spikes+1.-smoothstep(.05,.4,d)),0.);
   }
 `},Oh={vertexShader:wh+`
   varying vec2 uvLight;
   varying float brightness, topper;
   void main(){
     float index=position.z;
     topper=step(2.5,index);
     float u=min(1.,(fract(time*.245+.332)+index)/2.32);
     vec3 c=topper>.5?vec3(0.,7.08,0.):spiral(u,0.,vec2(0.));
     vec4 v=modelViewMatrix*vec4(c,1.);
     v.z+=.20*topper;
     uvLight=position.xy;
     float size=topper>.5?1.94:.82-.32*u;
     v.xy+=position.xy*vec2(1.46,1.)*size*(1.+.12*beat);
     gl_Position=projectionMatrix*v;
     brightness=topper>.5?gain*(.73+.24*cos(time*1.6)+beat*.17):lit(u);
   }
 `,fragmentShader:`
   varying vec2 uvLight;
   varying float brightness,topper;
   void main(){
     vec2 p=abs(uvLight);
     float d=length(p);
     float core=length(p*vec2(1.46,1.));
     float horizontal=exp(-p.y*135.-p.x*2.8);
     float vertical=exp(-p.x*151.-p.y*3.3);
     float diagonal=exp(-abs(p.x*1.46-p.y)*96.-d*5.1);
     float rays=horizontal+vertical+.88*diagonal;
     vec3 warm=vec3(1.,.55,.12);
     vec3 pale=vec3(1.,.88,.58);
     vec3 light=warm*(.66*exp(-core*5.6)+.65*exp(-core*13.))
               +pale*(rays*1.42+exp(-core*25.));
     gl_FragColor=vec4(light*brightness*(1.-smoothstep(.74,1.,d)),0.);
   }
 `};function kh(e){let t=new rc;t.name=`Comet garland`,e.add(t);let n={time:{value:0},gain:{value:0},pixel:{value:1},reveal:{value:1},beat:{value:0}};function r(e,r,i,a){let o=new e(r,new Ks({...i,uniforms:n,transparent:!0,depthWrite:!1,side:2,forceSinglePass:!0,blending:5,blendSrc:209,blendDst:201}));o.frustumCulled=!1,o.renderOrder=a,t.add(o)}r(Fs,Th(),Eh,4);let i=new Cs,a=new Float32Array(10200);for(let e=0;e<a.length;e++)a[e]=Math.random();i.setAttribute(`position`,new ps(a,3)),r(Vc,i,Dh,5);let o=new Cs,s=[],c=[];for(let e=0;e<4;e++){let t=e*4;s.push(-1,-1,e,-1,1,e,1,-1,e,1,1,e),c.push(t,t+1,t+2,t+1,t+3,t+2)}return o.setAttribute(`position`,new Z(s,3)),o.setIndex(c),r(Fs,o,Oh,6),function(e,r,i,a,o,s=1){t.visible=r>.005,t.visible&&(t.rotation.y=i-e*.13,n.time.value=e,n.gain.value=r,n.pixel.value=a,n.reveal.value=s*1.08-.02,n.beat.value=o)}}var Ah=Math.PI,jh=2*Ah,Mh=0xd0ddfa,Nh=0xe5a552,Ph=9063729,Fh=1517639,Ih=9017781,Lh=2441335,Rh=0xff861d,zh=0xffbc55;function Bh(){let e=[];function t(e){let t=e*Ah/8,n=e%2?.77:1+.06*Math.cos(t*5);return[n*Math.sin(t),e%2?-.342:-.465+.056*Math.cos(t*5),n*Math.cos(t)]}for(let n=0;n<16;n++)e.push(...t(n),...t(n+1),0,.5,0);let n=new Cs;return n.setAttribute(`position`,new Z(e,3)),n.computeVertexNormals(),n}function Vh(e){let t=new Map,n=new Map,r=new yu({flatShading:!0}),i=new ls({color:new X(2.8,2.8,2.8)}),a={box:()=>new Rs,sphere:()=>new hu(1,10,7),bead:()=>new du(1,0),column:()=>new Kc(1,1,1,16),pole:()=>new Kc(1,1,1,7),spire:()=>new Kc(0,1,1,12),slope:()=>new Kc(.66,1,1,12),pine:Bh,ring:()=>new gu(1,.044,5,40),rim:()=>new gu(1,.009,5,100)},o=new mo,s=new mo,c=new ua,l=new wo,u=new Y,d=new Y,f=new Y(0,1,0),p=[],m=null;function h(e,t,n,r,i,a=1){let s=o.clone();o.multiply(new mo().makeRotationY(r).scale(new Y(a,a,a)).setPosition(e,t,n)),i(),o.copy(s)}function g(e,l,f,p,h,g,_,v,y){let b=e+(y?`L`:``);t.has(e)||t.set(e,a[e]()),n.has(b)||n.set(b,{geometry:t.get(e),mat:y?i:r,parts:[]}),s.compose(u.set(f,p,h),c,d.set(g,_,v)),n.get(b).parts.push({color:l,m:new mo().multiplyMatrices(o,s),socket:m})}function _(e,t,n,r,i,a,o,s,u=0,d=!1,f=0){c.setFromEuler(l.set(f,0,u)),g(e,t,n,r,i,a,o,s,d)}let v=(...e)=>_(`box`,...e),y=(e,t,n,r,i,a=!1)=>_(`bead`,e,t,n,r,i,i,i,0,a),b=(e,t,n,r,i,a,o=!1)=>_(`column`,e,t,n,r,i,a,i,0,o);function x(e,t,n,r,i,a,o,s,l=!1){let d=u.set(i-t,a-n,o-r).length();c.setFromUnitVectors(f,u.normalize()),g(`pole`,e,(t+i)/2,(n+a)/2,(r+o)/2,s,d,s,l)}function S(e,t,n){p.push(...u.set(e,t,n).applyMatrix4(o).toArray())}function C(e,t){m=e,t(),m=null}function w(){let t=new X,r=[];for(let{geometry:i,mat:a,parts:o}of n.values()){let n=new _c(i,a,o.length);o.forEach(({m:e,color:i,socket:a},o)=>{n.setMatrixAt(o,e),n.setColorAt(o,t.setHex(i)),a!==null&&(n.frustumCulled=!1,r.push({mesh:n,i:o,socket:a,x:e.elements[12],y:e.elements[13]}))}),e.add(n)}return e=>{for(let{mesh:t,i:n,socket:i,x:a,y:o}of r){let r=t.instanceMatrix.array;r[n*16+12]=a+e[i].x,r[n*16+13]=o+e[i].y,t.instanceMatrix.needsUpdate=!0}}}return{part:_,box:v,orb:y,cyl:b,rod:x,frame:h,cabin:C,halo:S,glowPoints:p,finish:w}}function Hh(){let e=new Uint8Array(16384);for(let t=0;t<4096;t++){let n=(t%64+.5)*2/64-1,r=(Math.floor(t/64)+.5)*2/64-1,i=Math.max(0,1-Math.hypot(n,r))**2.3;e.set([255,255,255,Math.round(i*255)],t*4)}let t=new cc(e,64,64);return t.magFilter=gr,t.minFilter=gr,t.needsUpdate=!0,t}function Uh(e,t,n,r){let{part:i,cyl:a,orb:o,frame:s}=t;for(let t=0;t<2;t++){let r=[],i=[],a=[],o=new X,s=[9481941,4875664],c=[2899048,1320515];for(let e=0;e<=80;e++){let l=(e-40)*.81,u=-23+t*6+Math.cos(l*1.11),d=(6.3+Math.sin(l*.71+t*2)*1.14+n()*1.08-t*1.72)*(.7+Math.min(.3,Math.abs(l)/26));for(let f=0;f<3;f++)if(r.push(l+(n()-.5)*.45,f===0?d:f===1?d*(.64+n()*.26):-.2,u+f*1.64),o.setHex(f===0?s[t]:c[t]).multiplyScalar(.65+n()*.53),i.push(...o.toArray()),e&&f){let t=e*3+f;a.push(t-4,t-3,t-1,t-3,t,t-1)}}let l=new Cs;l.setIndex(a),l.setAttribute(`position`,new Z(r,3)),l.setAttribute(`color`,new Z(i,3)),l.computeVertexNormals(),e.add(new Fs(l,new yu({vertexColors:!0,side:2})))}let c=new pu(80,80,70,70).rotateX(-Ah/2),l=c.attributes.position,u=[],d=new X,f=new X(0xabc4e7);for(let e=0;e<l.count;e++){let t=l.getX(e),n=l.getZ(e),r=.98+.15*Math.cos(t*2.3-n*1.39)+.11*Math.sin(n*1.84+t),i=Math.exp(-.012*t*t-.028*n*n);d.setHex(4348045).lerp(f,i*i).multiplyScalar(r),u.push(...d.toArray())}c.setAttribute(`color`,new Z(u,3));let p=new Fs(c,new yu({vertexColors:!0}));p.position.y=-.009,e.add(p);let m=[],h=[];function g(e,t,n,r,i){e.push([t,n,r,i])}function _(e,t,n,r){g(h,e,t,n,r)}function v(e,t,n,r){g(m,e,t,n,r)}function y(){for(let t of[h,m]){let n=t===m,i=new ls({color:n?0xffb557:1189198,transparent:!0,depthWrite:!1,opacity:n?.75:.88,map:r}),a=new _c(new pu,i,t.length);t.forEach(([e,t,r,i],o)=>{let s=new mo().makeRotationX(-Ah/2);s.scale(new Y(r,i,1)).setPosition(e,n?.012:.005,t),a.setMatrixAt(o,s)}),a.renderOrder=n?2:1,e.add(a)}}_(0,0,11,9);for(let e=0;e<40;e++)i(`sphere`,9348307,n()*36-18,-.2,n()*6-15,1+n()*3,.6+n()*.95,2);function b(e,t,r,c=!1){_(e,t,1.8*r,r),s(e,0,t,n()*jh,()=>{a(3944516,0,.15*r,0,r*.038,r*.3);let e=n()<.4?2511211:2310245;for(let t=0;t<4;t++){let n=(.28-t*.048)*r,a=(.28+t*.169)*r;if(s(0,a,0,t*.372,()=>{i(`pine`,e,0,0,0,n,.48*r,n),i(`pine`,c?0xacbfe6:6718380,0,.025*r,0,n*.96,.456*r,n*.96)}),c)for(let e=0;e<9;e++){let i=e*jh/9+t,s=n*.91;o(e%2?Rh:zh,Math.cos(i)*s,a-.165*r,Math.sin(i)*s,.023,!0)}}})}for(let e=0;e<97;e++)b(n()*42-21,-9-n()*8,1.6+n()*3.3);for(let e=0;e<45;e++)b((10.5+n()*7)*(e%2?1:-1),2-n()*12,1.1+n()*3.4);return[[-9.6,-3,3.6],[-5.3,-3.7,2.3],[-4.8,-3.4,1.5],[-3.7,-6,2.1],[3.3,-5.8,2.5],[5.5,-2.2,1.6],[8.5,-2.4,2.7],[9.4,-.3,2.6],[-8.6,.5,3.2],[-6,.05,1.8],[7.1,.7,2.3],[7.7,.9,1.65],[-7.9,1.3,1.2]].forEach(([e,t,n],r)=>b(e,t,n,r%3==0)),{shadow:_,shine:v,paint:y}}function Wh(e,t){let{part:n,box:r,cyl:i,orb:a,rod:o,halo:s,frame:c}=e;function l(e,t,i,a,o,s=Rh){r(Fh,e,t,i,a+.07,o+.08,.055),n(`sphere`,Fh,e,t+o/2,i,a*.5+.035,a*.76+.03,.052),r(s,e,t,i+.04,a,o,.025,0,!0),n(`sphere`,s,e,t+o/2,i+.04,a*.49,a*.74,.023,0,!0),r(Ph,e,t,i+.065,.021,o,.022),r(Nh,e,t-o/2,i+.032,a+.1,.046,.105)}function u(e,t,s,u,d,f=!1){c(e,0,t,0,()=>{i(Ih,0,s/2,0,u,s),i(6322865,0,.24,0,u*1.1,.48);for(let e of[s-.25,s-.18,s-1.45])i(Nh,0,e,0,u*1.05,.055);for(let e=-2;e<=2;e++)c(0,0,0,e*Ah/4,()=>{l(0,s-.87,u,u*.35,.59,e%2?Rh:zh),s>3&&l(0,s-2.17,u,u*.26,.64,Rh)});i(Mh,0,s,0,u*1.21,.13),n(`slope`,Lh,0,s+d*.115,0,u*1.27,.23*d,u*1.27),n(`spire`,Lh,0,s+d*.6,0,u*.865,d*.8,u*.865),i(Nh,0,s+.05,0,u*1.29,.082),i(Nh,0,s+d*.216,0,u*.912,.052);for(let e=-2;e<=2;e++)c(0,0,0,e*Ah/5,()=>{o(7638472,0,s+d*.242,u*.826,0,s+d*.949,u*.054,.014)});n(`spire`,Mh,0,s+d*.94,0,u*.156,.15*d,u*.156);let e=s+d;o(Nh,0,e-.1,0,0,e+(f?.58:.2),0,.019),a(zh,0,e+.08,0,.083,!0),f&&(r(0xd1213f,.22,e+.44,0,.44,.22,.032,-.09),r(0xd1213f,.5,e+.43,0,.21,.14,.03,.15),a(Nh,0,e+.61,0,.049,!0))})}t.shadow(-7.65,-6,12,8),t.shine(-7.3,-4.15,3.4,3),c(-7.65,0,-6.2,.19,()=>{r(8689085,0,1.35,0,4.85,2.7,1.84),r(5334679,0,.25,0,5.05,.5,1.96),r(Mh,0,2.72,0,4.95,.15,2);for(let e=-7;e<=7;e++)r(Ih,e*.294,2.89,.91,.17,.29,.19),r(Mh,e*.294,3.04,.91,.21,.063,.23),Math.abs(e)>2&&Math.abs(e)<6&&(l(e*.292,1.9,.93,.14,.46),l(e*.292,.88,.93,.13,.32,zh));for(let e of[-1,1])u(e*1.25,-.69,4.52,.62,2.14),u(e*2.28,.08,3.36,.59,1.98,!0),u(e*.8,1.18,3.34,.32,1.39);u(0,-.36,5.98,.84,2.7,!0),r(0xb1bbd0,0,2,1,1.44,4,.83),n(`spire`,Lh,0,4.82,1,1.04,1.72,1.04),i(Nh,0,4.17,1,.969,.048),n(`spire`,Mh,0,5.57,1,.17,.28,.17),a(zh,0,5.736,1,.063,!0),r(Nh,0,3.993,1,1.84,.103,1.05),r(Mh,0,3.94,1,1.87,.061,1.11),l(0,.82,1.427,.86,1.51,Rh),r(5319997,0,.714,1.52,.73,1.369,.038),r(Nh,0,.714,1.55,.043,1.37,.025);for(let e of[-1,1])a(Nh,e*.084,.815,1.56,.035,!0),r(4940950,e*.529,1.22,1.502,.107,2.44,.124),r(Nh,e*.529,2.398,1.509,.17,.118,.176);r(Nh,0,2.471,1.504,1.352,.072,.139);for(let e of[.065,.17,.27])r(Mh,0,e,1.87-e,1.72-e,.115,.48);n(`column`,1392505,0,3.01,1.46,.52,.16,.52,0,!1,Ah/2),n(`ring`,zh,0,3.01,1.56,.54,.54,.54,0,!0);for(let e=0;e<12;e++){let t=e*jh/12;r(Rh,Math.sin(t)*.422,3.01+Math.cos(t)*.422,1.56,.031,.097,.028,-t,!0)}o(zh,0,3.01,1.57,.04,3.35,1.57,.017,!0),o(zh,0,3.01,1.57,-.194,3.13,1.57,.023,!0),s(0,1.54,1.65);for(let e of[-1,1])s(e*2.28,2.5,.77)},.69)}function Gh(e,t){let{part:n,box:r,frame:i,rod:a,orb:o,halo:s}=e;function c(e,n,c,l,u,d){let f=l/2;t.shadow(e,n,l*2.45,l*1.9),t.shine(e,n+l*.44,l*1.7,l*1.25),i(e,0,n,c,()=>{function e(e,t,n,i,a){let o=i/12;r(Fh,e,t,n,i*1.28,a*1.22,.054),r(Rh,e,t,n+.042,i,a,.041,0,!0),r(Ph,e,t,n+.07,o,a,.018),r(Ph,e,t,n+.07,i,o,.018),r(Mh,e,t-a*.54,n+.09,i*1.42,o,.11)}r(u,0,f*.585,0,l,1.17*f,1.52*f),r(u,0,1.095*f,0,1.38*f,1.38*f,1.51*f,Ah/4),r(Ph,0,.08,0,l+.1,.16,f*1.6);let t=.76*f;for(let n of[-1,1]){r(d,n*.565*f,1.61*f,0,1.66*f,.132,2*f,-n*Ah/4),r(Mh,n*.565*f,1.61*f+.105,0,1.66*f+.06,.115,2.02*f,-n*Ah/4),e(n*.62*f,.61*f,t,.35*f,.48*f),i(n*f,0,0,n*Ah/2,()=>{for(let t of[-.35,.35])e(t*f,.58*f,0,.34*f,.45*f)});for(let e=1;e<=9;e++){let t=e*.124*f;o(e%3?zh:Rh,n*t,2.09*f-t,f*1.014,.035,!0)}r(d,n*.94*f,.565*f,t,.088,1.16*f,.08)}r(5517125,0,.44*f,t,.47*f,.94*f,.135),e(0,.61*f,t+.08,.223*f,.255*f),e(0,1.46*f,t,.36*f,.32*f),o(zh,.136*f,.359*f,t+.09,.046,!0),s(0,1.47*f,t+.17),r(9587260,-.61*f,1.74*f,-.27*f,.255,.87*f,.25),r(Mh,-.61*f,2.17*f,-.27*f,.332,.102,.314),a(Nh,-f,1.03*f,t+.06,f,1.03*f,t+.06,.036)})}c(-7.62,-1,.35,2.1,9846336,5578553),c(-9.93,-2,.43,2.42,2971514,Lh),c(-4.61,-5.35,.14,1.42,3754868,Fh),c(4.13,-6.48,-.3,2.4,8403017,0x9c3e50),c(6.45,-7.8,-.06,2.85,3165540,Lh),c(8.53,-.985,-.52,2.2,9320255,Ph),c(10.93,-1.58,-.57,2.51,3560829,Fh);function l(e,r,i){t.shadow(e,r,1.3,.8),t.shine(e,r,3.8,2.9),a(Fh,e,0,r,e,i,r,.044),a(Fh,e,0,r,e,.23,r,.127),a(Nh,e,.23,r,e,.36,r,.078),n(`slope`,Fh,e,i-.085,r,.18,.125,.18),n(`slope`,zh,e,i+.144,r,.15,.312,.15,Ah,!0),n(`spire`,Fh,e,i+.383,r,.205,.187,.205),n(`spire`,Mh,e,i+.432,r,.18,.142,.18);for(let t of[-1,1])a(Fh,e+t*.097,i,r+.064,e+t*.14,i+.31,r+.07,.014);o(Nh,e,i+.52,r,.042),s(e,i+.165,r+.17)}for(let e of[-1,1]){let t=[[e*4.45,-2.06,1.39],[e*5.83,.42,1.64],[e*7.5,2.02,1.71]];t.forEach(e=>l(...e));for(let e=0;e<t.length-1;e++){let n=t[e],r=t[e+1],i=[n[0],n[2]-.26,n[1]];for(let e=1;e<=14;e++){let t=e/14,s=[n[0]+(r[0]-n[0])*t,n[2]+(r[2]-n[2])*t-.26-1.56*t*(1-t),n[1]+(r[1]-n[1])*t];a(Fh,...i,...s,.013),e<14&&o(e%2?Rh:zh,...s,.034,!0),i=s}}}t.shadow(4.36,.4,2.55,1.7)}function Kh(e){let t=new rc,n=Vh(t),{part:r,frame:i,box:a,orb:o,rod:s}=n;i(0,0,0,-.45,()=>{let e=0xb72036;r(`sphere`,Mh,0,.295,0,.353,.354,.353),r(`sphere`,Mh,0,.78,0,.252,.256,.252),r(`ring`,e,0,.601,0,.246,.246,1.32,0,!1,Ah/2),a(e,.095,.456,.298,.106,.28,.064,.28),r(`spire`,e,.029,1.131,0,.242,.393,.242,-.28),o(Mh,.088,1.323,0,.081);for(let e of[-1,1])o(Fh,e*.085,.829,.236,.029),s(Ph,e*.24,.441,0,e*.54,.656,.042,.026);for(let e of[.175,.309,.443])o(Fh,0,e,.332,.036);r(`spire`,0xff7632,0,.764,.32,.052,.203,.052,0,!1,Ah/2)}),n.finish();let c=t.clone();t.position.set(4.36,0,.4),c.position.set(4.93,0,.67),e.add(t,c),c.visible=!1;let l=0,u=-10,d=0,f=-10,p=matchMedia(`(prefers-reduced-motion: reduce)`).matches;return{touch(){return u=d,++l===3&&(c.visible=!0,f=d),l},update(e){d=e;let n=e-u,r=Math.max(0,1-n/1.35);if(t.rotation.y=r*Math.sin(n*9)*.8,t.rotation.z=r*Math.sin(n*12)*.24,t.position.y=p?0:r*Math.abs(Math.sin(7*n))*.56,c.visible){let n=Math.min(1,Math.max(0,(e-f)*2));c.scale.setScalar(.62*(1-(1-n)**3)),c.rotation.z=.07*Math.sin(e*2.1)-t.rotation.z,c.position.y=p?0:Math.sin(n*Math.PI)*.63+t.position.y*.67}}}}function qh(e,t){let n=new rc,r=new rc,i=new rc;n.position.set(7.2,0,-4.67),n.rotation.y=-.35,e.add(n);let a=2.54,o=3.29;r.position.y=o,n.add(r),r.add(i);let s=Vh(n),c=Vh(i),l=Vh(r),{part:u,rod:d,orb:f}=c;t.shadow(7.2,-4.67,10,5),t.shine(7.2,-4.67,7,3.8);for(let e of[-1,1]){for(let t of[-1,1])s.rod(Fh,e*1.45,0,t*.69,0,o,t*.31,.107),s.rod(Nh,e*1.45,.12,t*.78,0,o,t*.422,.033),s.box(5858192,e*1.45,.184,t*.69,.48,.368,.48),s.box(Mh,e*1.45,.401,t*.69,.52,.085,.522);u(`rim`,Nh,0,0,e*.198,a,a,a*1.5),u(`rim`,Lh,0,0,e*.198,a*.855,a*.855,a)}s.box(Fh,0,.113,0,3.92,.226,2.07),s.box(Mh,0,.249,0,3.99,.07,2.11);for(let e=-8;e<=8;e++)s.orb(Rh,e*.21,.125,1.05,.047,!0);let p=jh/12,m=[],h=[0xc6344c,2448276,0xc78a32,1535865];for(let e=0;e<12;e++){let t=e*p,n=Math.cos(t),r=Math.sin(t),i=n*a,o=r*a;m.push(new J),d(Nh,0,0,.082,i,o,.19,.025),d(0xac8147,0,0,-.07,i,o,-.19,.018),d(Nh,i,o,-.25,i,o,.25,.048);for(let e of[-1,1]){let n=t+e*p/2;d(Nh,i,o,.193,Math.cos(n)*a*.855,Math.sin(n)*a*.855,.193,.02)}for(let e=0;e<8;e++){let n=t+p*e/8;f(e%2?zh:Rh,Math.cos(n)*a,Math.sin(n)*a,.24,.037,!0),e%2&&f(zh,e/9*i,e/9*o,.208,.023,!0)}l.cabin(e,()=>{let t=h[e%h.length];l.rod(Fh,0,0,.272,0,-.164,.272,.018),l.box(t,0,-.441,.272,.381,.157,.373),l.box(Rh,0,-.281,.272,.319,.164,.329,0,!0),l.box(Fh,0,-.281,.449,.022,.17,.028),l.box(t,0,-.168,.272,.416,.086,.368),l.box(Mh,0,-.11,.272,.414,.044,.4)})}s.part(`column`,8934951,0,o,0,.357,1.08,.357,0,!1,Ah/2),s.part(`ring`,zh,0,o,.55,.369,.369,.62,0,!0),s.orb(zh,0,o,.55,.113,!0);for(let e=0;e<8;e++){let t=e*jh/8;s.rod(Rh,0,o,.579,.277*Math.cos(t),o+.277*Math.sin(t),.579,.027,!0)}s.finish(),c.finish();let g=l.finish();return e=>{i.rotation.z=e*.088;for(let e=0;e<12;e++){let t=i.rotation.z+e*p;m[e].set(Math.cos(t)*a,Math.sin(t)*a)}g(m)}}function Jh(e){let t=new rc;t.name=`Winter village`,e.add(t);let n=94228,r=()=>(n=Math.imul(1664525,n)+0x3c6ef35f>>>0)/4294967296,i=Vh(t),a=Hh(),o=Uh(t,i,r,a);Wh(i,o),Gh(i,o);let s=Kh(t),c=qh(t,o);o.paint(),i.finish();let l=new Cs;l.setAttribute(`position`,new Z(i.glowPoints,3));let u=new Vc(l,new Ic({map:a,size:8.35,color:0xff9c35,transparent:!0,opacity:.85,blending:2,depthWrite:!1}));u.renderOrder=3,t.add(u);function d(e,n=0){let r=Math.max(0,Math.min(n,1));t.visible=r<.998,t.visible&&(t.position.y=-28*r*r*(3-2*r),c(e),s.update(e))}return d(0,0),{group:t,update:d,touchSnow:s.touch}}var{sin:Yh,cos:Xh,PI:Zh}=Math,Qh=la.smoothstep,$h=Y,eg=mo,tg=(e,t=1)=>new X(e).multiplyScalar(t),ng=1.84;function rg(){let e=[],t=[],n=[];function r(r,i){let a=e.length/3;for(let o=0;o<=r;o++){for(let t of[-1,1]){let[a,s,c,l]=i(o/r,t);e.push(a,s,c),n.push(l,l,l)}let s=a+o*2;o<r&&t.push(s,s+1,s+2,s+2,s+1,s+3)}}for(let e of[-1,1]){r(18,(t,n)=>{let r=2*Zh*t,i=(1-Xh(r))*.5;return[e*(.014+.367*i),.063+.116*i+.107*Yh(r)*(.44+.78*i)+n*.012*Yh(r),n*(.034+.058*i)-.075*i,1.11+.5*Yh(r+.36)]});for(let t of[-1,1])r(6,(n,r)=>{let i=(t+r)*.5,a=n*(.312+Math.abs(i)*.071);return[e*(a*.77+i*.073),.024+.053*(1-n)+.038*Yh(Zh*n),a-i*.035,1.16-.46*n]})}let i=new hu(1,10,6),a=e.length/3,o=i.attributes.position;for(let t=0;t<o.count;t++)e.push(o.getX(t)*.099,.081+o.getY(t)*.082,o.getZ(t)*.096),n.push(1.22,1.22,1.22);for(let e of i.index.array)t.push(a+e);let s=new Cs;return s.setAttribute(`position`,new Z(e,3)),s.setAttribute(`color`,new Z(n,3)),s.setIndex(t),s.computeVertexNormals(),s}function ig(e,t,n){let r=new Zu,i=[],a=[],o=[];for(let e=0;e<=(n?10:44);e++){let t=e*4;i.push(-1,-1,0,1,-1,0,-1,1,0,1,1,0),o.push(t,t+1,t+2,t+1,t+3,t+2);for(let t=0;t<4;t++)a.push(e,e*.618034%1,e*.391731%1)}r.setIndex(o),r.setAttribute(`position`,new Z(i,3)),r.setAttribute(`seed`,new Z(a,3));let s=new lc(new Float32Array(3*t),3),c=new lc(new Float32Array(3*t),3);r.setAttribute(`origin`,s),r.setAttribute(`effect`,c);let l=new Ks({transparent:!0,depthTest:!1,depthWrite:!1,blending:2,uniforms:{clock:{value:0},distanceScale:{value:n?.3:1}},vertexShader:`
      attribute vec3 origin, effect, seed;
      uniform float clock, distanceScale;
      varying vec2 vUV;
      varying vec3 vLight;
      void main(){
        vec4 p=modelViewMatrix*vec4(origin,1.);
        float age=effect.z, open=effect.y;
        vUV=position.xy;
        if(seed.x==0.){
          p.xy+=vec2(.0,.34)+position.xy*vec2(.65,.87);
          vLight=vec3(0.,effect.x,open);
        } else {
          float t=clamp((age-.026-seed.y*.20)/(.88+.26*seed.z),0.,1.);
          float glow=smoothstep(0.,.12,t)*(1.-smoothstep(.52,1.,t));
          float phase=seed.z*38.+clock*8.;
          float reach=(seed.y-.5)*1.65;
          p.x+=distanceScale*t*(reach+.083*sin(phase));
          p.y+=distanceScale*t*(1.7+1.42*seed.z-1.48*t);
          p.z+=.25*sin(seed.x*17.)*t;
          float glint=.5+.5*sin(phase);
          float r=mix(.023,.109,step(.71,seed.z))*(.79+.48*glint);
          p.xy+=position.xy*r*glow;
          vLight=vec3(1.,glow*(.68+.32*glint),step(.71,seed.z));
        }
        gl_Position=projectionMatrix*p;
      }`,fragmentShader:`
      varying vec2 vUV;
      varying vec3 vLight;
      void main(){
        vec3 light;
        if(vLight.x<.5){
          vec2 p=vUV*vec2(.65,.87)+vec2(0.,.34);
          float halo=exp(-10.*length(p));
          float fan=(1.-smoothstep(.05,.21+.39*max(0.,p.y),abs(p.x)))*
            smoothstep(-.07,.06,p.y)*(1.-smoothstep(.03,.88,p.y));
          float rays=pow(.5+.5*cos(19.*atan(p.x,p.y+.22)),5.);
          light=vec3(1.,.58,.087)*(halo*(vLight.y*.78+vLight.z*2.6)+fan*vLight.z*(.17+.56*rays));
        } else {
          float d=length(vUV);
          float streak=pow(max(0.,1.-min(abs(vUV.x),abs(vUV.y))*9.),2.)*max(0.,1.-d);
          float core=exp(-d*d*mix(5.,18.,vLight.z));
          light=(vec3(1.,.85,.52)*core+vec3(1.,.66,.16)*streak)*vLight.y*1.45;
        }
        gl_FragColor=vec4(light,1.);
      }`}),u=new Fs(r,l);return u.name=`Gift light and stardust`,u.frustumCulled=!1,u.renderOrder=11,r.instanceCount=0,u.onAfterRender=()=>{r.instanceCount||(u.visible=!1)},e.add(u),{set(e,t,n,r,i){s.setXYZ(e,t.x,t.y,t.z),c.setXYZ(e,n,r,i)},flush(e,t){u.visible=e>0,r.instanceCount=e,e&&(l.uniforms.clock.value=t,s.needsUpdate=c.needsUpdate=!0)}}}function ag(e,t,n){let{w:r,h:i,d:a,center:o,heading:s}=e,c=tg([0xb41337,0xf3bd62,292203,0xd12b27,1790337,0xffeace][t%6]),l=tg(t%6==1||t%6==5?0xd00d38:0xffbe3d,1.62),u=tg(0xffd575,1.7),d=[],f=[];function p(e,t,r,i,a,o,s,c){let l={index:n.length,ink:t,local:new eg().makeScale(o,s,c).setPosition(r,i,a)};return n.push(l),e.push(l),l}let m=i-.064,h=.018;p(d,c,0,.017,0,r,.034,a);let g=p(d,tg(7681041),0,m-.038,0,r-.028,.008,a-.028);for(let e of[-1,1])p(d,c,0,m/2,e*(a-h)/2,r,m,h),p(d,c,e*(r-h)/2,m/2,0,h,m,a-2*h),p(d,l,0,m/2,e*(a+.005)/2,r*.19,m,.006),p(d,l,e*(r+.005)/2,m/2,0,.006,m,a*.19),p(d,u,0,m-.006,e*(a-h)/2,r+.006,.012,.026),p(d,u,e*(r-h)/2,m-.006,0,.026,.012,a-.026);return p(f,u,0,.003,0,r+.031,.01,a+.031),p(f,c.clone().multiplyScalar(1.24),0,.0435,0,r+.042,.073,a+.042),p(f,l,0,.042,0,r*.206,.084,a+.049),p(f,l,0,.042,0,r+.049,.085,a*.206),{index:t,body:d,lid:f,lining:g,foot:new $h(o.x,o.y-i*.5,o.z),direction:new $h(o.x,0,o.z).normalize(),heading:s,lip:m,w:r,band:l,hovered:0,start:null,active:!1}}function og(e,t){let n=globalThis.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches||!1,r=[],i=t.map((e,t)=>ag(e,t,r)),a=new _c(new Rs,new vu({roughness:.37,metalness:.1}),r.length),o=new _c(rg(),new vu({roughness:.28,metalness:.25,vertexColors:!0,side:2}),i.length);a.name=`Gift boxes and lids`,o.name=`Satin bows`;for(let t of[a,o])t.instanceMatrix.setUsage(Pi),t.frustumCulled=!1,e.add(t);let s=ig(e,t.length,n),c=new $h,l=new $h,u=new eg,d=new eg,f=new eg,p=new wo,m=new X,h=tg(0xffbb32,5);function g(e,t,n,r,i){for(let o of e)a.setMatrixAt(o.index,u.multiplyMatrices(t,o.local)),m.copy(o.ink).multiplyScalar(1+n),o===r&&m.lerp(h,i),a.setColorAt(o.index,m)}function _(e,t,r){let i=e.hovered,a=Qh(r,.006,.255)*(1-Qh(r,1.29,ng)),s=n?0:Yh(Zh*la.clamp((r-.005)/.29,0,1)),h=n?0:.044*i*Yh(18*t)+.09*s*Yh(26*r),_=1+.062*i+(n?.045:.158)*a,v=.74*i+.83*a;c.copy(e.foot).addScaledVector(e.direction,a*.32),c.y+=(n?.08:.295)*a+.036*s+.012*i,d.makeRotationFromEuler(p.set(0,e.heading,h,`YXZ`)),d.scale(l.setScalar(_)).setPosition(c),g(e.body,d,v,e.lining,a);let y=e.index%2?1:-1,b=a*(n?.29:.555)+.128*s;return c.set(.107*y*a,e.lip+b,.401*a),f.makeRotationFromEuler(p.set(.28*a,.17*y*a,y*(-.235*a+.22*s),`YXZ`)).setPosition(c),f.premultiply(d),g(e.lid,f,v,null,a),u.makeScale(e.w,e.w,e.w).setPosition(0,.083,0).premultiply(f),o.setMatrixAt(e.index,u),o.setColorAt(e.index,m.copy(e.band).multiplyScalar(1.19+v)),l.set(0,e.lip+.07,.026).applyMatrix4(d),a}function v(){for(let e of[a,o])e.instanceMatrix.needsUpdate=!0,e.instanceColor.needsUpdate=!0}for(let e of i)_(e,0,0);v();let y=-1,b=0,x=!1;function S(e){let t=n?e/.32:e,r=Math.max(0,t-b);if(b=t,!x)return;let a=0;for(let e of i){if(!e.active&&y!==e.index)continue;let n=e.start===null?0:t-e.start;(n>=ng||n<0)&&(e.start=null,n=0);let i=+(y===e.index);e.hovered+=(i-e.hovered)*(1-Math.exp(-r*18)),Math.abs(i-e.hovered)<.005&&(e.hovered=i),e.active=i>0||e.hovered>0||e.start!==null;let o=_(e,t,n);e.active&&s.set(a++,l,e.hovered,o,n)}v(),s.flush(a,t),x=a>0}function C(){if(x){y=-1;for(let e of i)e.active&&(e.start=null,e.hovered=0,e.active=!1,_(e,0,0));v(),s.flush(0,0),x=!1}}return{parent:e,items:t,update:S,close:C,hover(e){y=Number.isInteger(e)&&i[e]?e:-1,y>=0&&(x=!0)},open(e){if(!Number.isInteger(e)||!i[e])return!1;let t=i[e];return t.start=b,t.active=x=!0,!0}}}var sg=2*Math.PI,{sin:cg,cos:lg,pow:ug}=Math,dg=la.clamp,fg=la.smootherstep,pg=Y,mg=(e,t=1)=>new X(e).multiplyScalar(t),hg=(e,t,n)=>new pg(e*cg(t),n,e*lg(t));function gg(e){return .08+2.32*ug(dg((6.69-e)/5.64,0,1),.84)}function _g(e){return()=>(e=Math.imul(e,1664525)+0x3c6ef35f>>>0,e/4294967296)}function vg(e,t,n){let r=document.createElement(`canvas`);r.width=e,r.height=t,n(r.getContext(`2d`));let i=new Uc(r);return i.colorSpace=Oi,i}function yg(){let e=_g(2424);return vg(1152,768,t=>{t.lineCap=`round`;function n(e,n,r,i,a,o){t.beginPath(),t.moveTo(e,n),t.lineTo(r,i),t.lineWidth=a,t.strokeStyle=o,t.stroke()}let r=[`#06403d`,`#0b4942`,`#155947`,`#2e765e`,`#407e66`,`#69a487`];for(let i=0;i<6;i++){t.save(),t.translate(i%3*384,Math.floor(i/3)*384),t.beginPath(),t.rect(4,4,376,376),t.clip();let a=[0,.05,.22,.42,.7,.86][i];function o(t,i,o,s,c){let l=e()<a,u=cg(o),d=lg(o);n(t,i,t+s*u,i+s*d,13*c,`#103b35`);let f=Math.ceil(s*.67);for(let a=0;a<=f;a++){let p=a/f,m=t+s*p*u,h=i+s*p*d,g=o+(a%2==0?1:-1)*(.2+e()*.83)*(1.1-p*.54),_=(11+e()*21)*c*(1.15-p*.42),v=l&&p>.34+e()*.16,y=v?e()<.55?`#b4ccde`:`#e3f2ef`:r[Math.min(5,Math.floor(e()*3.7+2.2*p))];if(n(m,h,m+cg(g)*_,h+lg(g)*_,2.9*c,y),v&&a%3==0){let t=(5+e()*5)*c;n(m,h,m+u*8,h+d*8,t+3,`#86a8c0`),n(m,h-2,m+u*9,h-2+d*9,t,`#eaf4f9`)}}}n(192,14,192,341,12,`#173d32`);for(let t=0;t<10;t++)for(let n of[-1,1]){let r=192+e()*6-3,i=18+t*30+e()*19,a=n*(1.23-t*.061+e()*.13),s=(137-10*t)*(.92+e()*.17);for(let e of[-1,1])o(r+cg(a)*s*.32,i+lg(a)*s*.32,a+e*.5,s*.57,.77);o(r,i,a,s,1)}o(192,18,0,328,1.15),t.restore()}})}function bg(e){let t=[],n=[],r=[],i=[];function a(a,o,s,c,l,u,d,f,p){let m=Math.min(5,Math.floor(e()*3.9+p)),h=t.length/3,g=new pg(lg(a)*lg(d),cg(d),-cg(a)*lg(d));for(let e=0;e<5;e++){let d=e/4,p=s-c*(1-d),_=o+l*(1-d)*(1-.5*d),v=ug(.5+.5*lg((_-1.13)*6.9-a-.3),5),y=f*(.32+.83*d);for(let o=0;o<3;o++){let s=hg(p,a,_-Math.abs(o-1)*u*.18);if(s.addScaledVector(g,(o-1)*u*.5),t.push(s.x,s.y,s.z),r.push(y*(.85+v*1.35),y*(1+v*.22),y*(1.17-v*.22)),n.push((m%3+o*.5)/3,1-(Math.floor(m/3)+d)/2),o<2&&e<4){let t=h+e*3+o;i.push(t,t+3,t+1,t+1,t+3,t+4)}}}}for(let t=0;t<17;t++){let n=1+t*.336,r=gg(n),i=Math.round(7+r*10);for(let o=0;o<i;o++){let s=(o+e()*.54)*sg/i+t*2.4,c=n+(e()-.5)*.17,l=r*(.96+e()*.098),u=Math.min(l,.36+r*.46),d=Math.min(6.62-c,(.48+r*.12)*(.8+e()*.45)),f=.31+.36*r;a(s,c,l,u,d,f,e()*.42-.21,.8+e()*.45,.75);for(let t of[-1,1])a(s+t*2.25/i,c+.03+e()*.18,l*(.91+.1*e()),u*.56,d*.79,f*.65,t*(.48+e()*.42),.56+e()*.69,.2);t===0&&a(s,c-.12,l*.82,u,.6,.95,.3,.52,.11)}}let o=new Cs;o.setAttribute(`position`,new Z(t,3)),o.setAttribute(`uv`,new Z(n,2)),o.setAttribute(`color`,new Z(r,3)),o.setIndex(i);let s=yg();return s.anisotropy=2,new Fs(o,new ls({map:s,vertexColors:!0,side:2,alphaTest:.33}))}function xg(){let e=new Su({matcap:vg(256,256,e=>{let t=e.createRadialGradient(77,55,6,106,92,176);for(let[e,n]of[[0,`#fff5d8`],[.28,`#eedeb0`],[.67,`#885e60`],[.81,`#503341`],[1,`#f6d2a4`]])t.addColorStop(e,n);e.fillStyle=t,e.fillRect(0,0,256,256);let n=e.createRadialGradient(128,128,72,128,128,128);n.addColorStop(0,`#ffffff00`),n.addColorStop(.72,`#ffffff11`),n.addColorStop(1,`#ffe3b4ed`),e.fillStyle=n,e.fillRect(0,0,256,256),e.fillStyle=`white`;for(let[t,n,r,i,a]of[[73,62,35,14,-.72],[176,49,9,7,.2],[219,133,6,31,.14]])e.beginPath(),e.ellipse(t,n,r,i,a,0,sg),e.fill()}),color:mg(0xffffff,1.56)});return e.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <opaque_fragment>`,`
      outgoingLight += vec3(1., .92, .8) * pow(matcapColor.b, 6.) * 1.6;
      #include <opaque_fragment>
    `)},e}function Sg(){let e=[],t=[];function n(e){let t=Math.PI*e/5,n=e%2==0?1:.456;return[cg(t)*n,lg(t)*n,0]}for(let r of[-1,1])for(let i=0;i<10;i++){let a=i%2==0==r>0?1.8:.48;e.push(0,.01,.35*r,...n(i),...n(i+1)),t.push(2.8,1.6,.34,a,a*.62,a*.17,a,a*.26,a*.026)}let r=new Cs;return r.setAttribute(`position`,new Z(e,3)),r.setAttribute(`color`,new Z(t,3)),r}function Cg(e,t,n){let r=[];function i(e,t,n,i=new wo){let a=typeof t==`number`?new pg(t,t,t):t,o=new mo().compose(e,new ua().setFromEuler(i),a);r.push({matrix:o,color:n})}return i.commit=()=>{let i=new _c(t,n,r.length);r.forEach(({matrix:e,color:t},n)=>{i.setMatrixAt(n,e),i.setColorAt(n,t)}),e.add(i)},i}function wg(e){let t=new Zu,n=new pu(2,2);t.setIndex(n.index),t.setAttribute(`position`,n.attributes.position);let r=[],i=[];for(let[t,n,a,o]of e)r.push(t.x,t.y,t.z),i.push(n,a,o);t.setAttribute(`centerPoint`,new lc(new Float32Array(r),3)),t.setAttribute(`lightParams`,new lc(new Float32Array(i),3)),t.instanceCount=e.length;let a=new Fs(t,new Ks({uniforms:{time:{value:0},opacity:{value:1}},transparent:!0,blending:2,depthWrite:!1,vertexShader:`
      attribute vec3 centerPoint;
      attribute vec3 lightParams;
      varying vec2 vPosition;
      varying vec2 vPower;
      uniform float time;
      void main() {
        float phase = lightParams.y;
        float pulse = .5 + .5 * sin(time * (1.9 + .8 * cos(phase)) + phase);
        vPower = vec2(.64 + .36 * pulse, lightParams.z * pow(pulse, 5.));
        vPosition = position.xy;
        vec4 p = modelViewMatrix * vec4(centerPoint,1.);
        p.xy += position.xy * lightParams.x * length(modelMatrix[0].xyz);
        p.z += min(.07, lightParams.x * .16);
        gl_Position = projectionMatrix * p;
      }
    `,fragmentShader:`
      varying vec2 vPosition;
      varying vec2 vPower;
      uniform float opacity;
      void main() {
        float d = length(vPosition);
        float streak = pow(max(0.,1. - min(abs(vPosition.x), abs(vPosition.y))*36.), 3.);
        float rays = streak * max(0.,1. - d) * vPower.y;
        float halo = max(0., exp(-4.6 * d) - .011) * vPower.x;
        vec3 light = vec3(1.,.48,.085) * halo + vec3(1.,.84,.47) * (rays + exp(-16.*d));
        gl_FragColor = vec4(light,opacity);
      }
    `}));return a.frustumCulled=!1,a}function Tg(e,t){let n=new vu({roughness:.52,metalness:.13}),r=Cg(e,new Kc(1,1,1,80),n),i=Cg(e,new gu(1,.008,6,100),new ls({}));r(new pg(0,.12,0),new pg(2.57,.24,2.57),mg(733505)),r(new pg(0,.248,0),new pg(2.54,.045,2.54),mg(0xd4e5f0));for(let e of[.045,.21])i(new pg(0,e,0),2.57,mg(0xffbf53,2.1),new wo(Math.PI/2,0,0));let a=[];for(let e=0;e<19;e++){let n=e*sg/19+.13,r=hg(1.69+t()*.45,n,.27),i=.32+t()*.2,o=.24+t()*.37,s=i*.89,c=n+t()*.58-.29;r.y+=o/2,a.push({center:r,w:i,h:o,d:s,heading:c})}let o=vg(512,512,e=>{e.translate(256,256),e.scale(100,100),e.beginPath(),e.arc(0,0,2.53,0,sg),e.clip();let t=(t,n,r,i)=>{let a=e.createRadialGradient(t,n,.24*r,t,n,r);a.addColorStop(0,`rgba(5, 15, 44, `+i+`)`),a.addColorStop(1,`rgba(5, 15, 44, 0)`),e.fillStyle=a,e.fillRect(t-r,n-r,r*2,r*2)};t(0,0,2.95,.82);for(let{center:e,w:n}of a)t(e.x,e.z,n*1.23,.73)}),s=new Fs(new pu(5.12,5.12),new ls({map:o,transparent:!0,depthWrite:!1}));return s.rotation.x=-Math.PI/2,s.position.y=.273,e.add(s),r.commit(),i.commit(),og(e,a)}function Eg(e){let t=_g(1225),n=new rc;n.name=`Winter fir`,e.add(n);let r=new rc,i=new rc;n.add(r,i);let a=Tg(i,t);r.add(bg(t));let o=xg(),s=Cg(r,new du(1,0),new ls),c=Cg(r,new hu(1,12,8),o),l=Cg(r,new Kc(.7,1,1,8),o),u=Sg(),d=new ls({vertexColors:!0,side:2}),f=Cg(r,u,d),p=[],m=new Fs(new qc(1.64,5.2,32),new ls({color:402723}));m.position.y=3.88,r.add(m),l(new pg(0,.72,0),new pg(.26,1.1,.26),mg(7356711)),l(new pg(0,6.69,0),new pg(.072,.45,.072),mg(0xffc057));let h=new Fs(u,d);h.position.y=7.08,h.scale.setScalar(.52),r.add(h),p.push([new pg(0,7.08,.19),.94,1.2,.9]);let g=new ls({color:mg(0xffb54c,1.43)});function _(e,t){let n=e*5.86*sg+.3,r=1.13+5.33*e+(.048*cg(3*n)-t*(.126+.06*lg(3*n)))*(1-e*.47);return hg(gg(r)+.074,n,r)}for(let e=0;e<2;e++){let n=new rl(Array.from({length:241},(t,n)=>_(n/240,e)));r.add(new Fs(new _u(n,384,e?.008:.016,4),g));let i=e?226:315;for(let r=0;r<i;r++){let a=n.getPointAt(r/i),o=e?.022:.026+t()*.018;s(a,o,mg(r%3?0xffd274:0xffedc6,e?2.1:4.2)),e&&r%3!=0||p.push([a,o*5.4,t()*110,r%4?0:1.25])}}let v=[0xe5102b,0xffb12e,0xf7eac5,0xc90325,0xfab542,0xea1c26];for(let e=0;e<6;e++){let n=26-e*4;for(let r=0;r<n;r++){let i=(r+t()*.42)*sg/n+1.93*e,a=1.37+e*.83+t()*.41,o=hg(gg(a)+.042-.013*e,i,a),s=(.093+t()*.073)*(1-e*.065);r%5==2?(f(o,s*1.23,mg(0xffffff),new wo(0,i,t()*.51-.25)),p.push([o,s*2.4,t()*100,1.1])):(c(o,s,mg(v[(r+e*3)%6])),l(o.clone().add(new pg(0,s,0)),new pg(s*.32,s*.32,s*.32),mg(0xffcf73)))}}for(let e=0;e<540;e++){let n=t()*sg,r=1.1+5.5*(1-ug(t(),.65)),i=hg(gg(r)+t()*.17-.12,n,r),a=.011+t()*.022;s(i,a,mg(e%4==0?0xffecb6:0xffad32,3.65)),p.push([i,.088+a*3.7,t()*120,e%4?.22:1.3])}for(let e of[s,c,l,f])e.commit();let y=wg(p);return r.add(y),{group:n,gifts:a,update(e,t=0,o=0){n.rotation.y=o;let s=fg(t,.035,.84),c=fg(t,0,.72);r.visible=c<.9999,r.scale.set(1-c,1-s,1-c),r.position.y=3.56*s,r.rotation.y=c*1.95;let l=fg(t,.08,.64);i.visible=l<.9999,i.position.y=-1.25*l,i.scale.setScalar(1-l),t>0?a.close():a.update(e),h.rotation.y=-o-r.rotation.y+.24*cg(e*1.47+o),y.material.uniforms.time.value=e,y.material.uniforms.opacity.value=1-c}}}function Dg(e){let t={time:{value:0},aspect:{value:1},space:{value:0},rose:{value:0},lunar:{value:0},flurry:{value:0}},n=new Ks({uniforms:t,depthWrite:!1,depthTest:!1,vertexShader:`varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,1.,1.);}`,fragmentShader:`
   varying vec2 vUv;uniform float time,aspect,space,rose,lunar;
   float hash(vec2 p){vec3 c=fract(p.xyx*.1031);c+=dot(c,c.yzx+33.33);return fract((c.x+c.y)*c.z);}
   float n(vec2 p){vec2 i=floor(p),s=fract(p);s=s*s*(3.-2.*s);return mix(mix(hash(i),hash(i+vec2(1,0)),s.x),mix(hash(i+vec2(0,1)),hash(i+1.),s.x),s.y);}
   float stars(vec2 p,float s){
     vec2 cell=floor(p*s);float h=hash(cell);
     vec2 d=fract(p*s)-.28-.44*vec2(hash(cell+5.5),hash(cell-17.));
     float b=length(d);
     float tw=.58+.42*sin(1.9*time+h*129.6);
     return step(.86,h)*tw*(1.-smoothstep(.12,.275,b))*(.32*exp(-b*15.)+1.8*exp(-b*b*1700.)+.53*exp(-min(abs(d.x),abs(d.y))*125.-b*16.));}
   void main(){
     vec2 p=vec2((vUv.x-.5)*aspect,vUv.y);float h=p.y;
     vec3 top=mix(vec3(.004,.011,.059),vec3(.012,.004,.048),space);
     vec3 horizon=mix(vec3(.057,.123,.335),vec3(.017,.011,.066),space);
     vec3 col=mix(horizon,top,smoothstep(.45,1.02,h));
     col=mix(vec3(.006,.016,.055),col,smoothstep(-.1,.52,h));
     float cloud=n(p*4.+time*.013)*.55+n(p*9.)*.3+n(p*17.)*.15;
     col+=vec3(.042,.021,.095)*cloud*(.28+.72*space);
     float x=p.x+time*.024;
     for(int i=0;i<3;i++){
      float j=float(i);
      float l=x+j*.85;
      float edge=.71+.075*j+.085*sin(4.*l+.9*sin(l*6.+time*.08))+.013*sin(16.*l+time*.13);
      float d=h-edge;
      float glow=exp(-abs(d)*mix(49.,10.,smoothstep(-.035,.04,d)))*smoothstep(.26,.78,n(vec2(l*2.5,j+time*.037))+.24);
      float spikes=.44+.23*n(vec2(l*85.+d*4.,time*.14))+.33*n(vec2(l*32.+d*2.,0.));
      vec3 aur=mix(vec3(.015,.46,.49),vec3(.079,.117,.47),.5+.5*sin(l*7.+time*.1+j));
      col+=glow*spikes*aur*(.92-.72*space);
     }
     col=mix(col,col.brg*vec3(.78,.48,1.04)+vec3(.016,.001,.037),rose*.72);
     float star=stars(p,24.)+stars(p+2.41,45.)*.62+stars(p+3.,86.)*.39;
     col+=star*vec3(1.02,1.08,1.18)*mix(smoothstep(.45,.82,h),1.,space);
     vec2 m=p-vec2(.258*aspect,mix(.786,.842,smoothstep(.65,1.18,aspect)));float moon=length(m);float r=min(.039,aspect*.057);
     float cres=(1.-smoothstep(r-.001,r,moon))*smoothstep(r-.004,r-.003,length(m-vec2(.45,.36)*r));
     col=mix(col,col.bgr*vec3(1.24,.66,.73)+vec3(.03,.002,.035),.74*min(1.,lunar));
     col=mix(col,vec3(.29,.98,1.11)*col.gbr+vec3(.006,.022,.007),max(0.,lunar-1.)*.86);
     cres=mix(cres,1.-smoothstep(r-.001,r,moon),min(1.,lunar));
     col+=vec3(1.,.88,.59)*(cres*1.4+.13*exp(-moon*21.)+.07*exp(-moon*6.))*(1.-space);
     gl_FragColor=vec4(col,1.);
     #include <tonemapping_fragment>
     #include <colorspace_fragment>
   }`}),r=new Fs(new pu(2,2),n);r.renderOrder=-100,r.frustumCulled=!1,e.add(r);let i=new Cs,a=[];for(let e=0;e<1700;e++)a.push(Math.random()*32-16,Math.random()*14,Math.random()*23-12);i.setAttribute(`position`,new Z(a,3));let o=new Vc(i,new Ks({uniforms:t,transparent:!0,depthWrite:!1,vertexShader:`uniform float time,flurry;varying float alpha;
 void main(){vec3 p=position;float seed=fract(position.x*131.);
 p.x+=sin(seed*19.+time*.55)*.4+.25*cos(time*.92+p.y*.42);p.y=mod(p.y-time*(.58+.78*seed),14.)-.15;
 p.xy+=flurry*vec2(2.*sin(seed*40.+2.6*time)+.38*cos(p.y*1.7+time),1.+.83*cos(seed*19.+2.4*time));
 vec4 mv=modelViewMatrix*vec4(p,1.); gl_Position=projectionMatrix*mv;
 gl_PointSize=(1.+flurry*1.2)*clamp((24.+seed*48.)/-mv.z,1.4,14.);alpha=(.29+.52*seed)*smoothstep(-.1,.6,p.y);}`,fragmentShader:`varying float alpha;uniform float space;
 void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(.85,.94,1.,(1.-smoothstep(.08,.49,d))*alpha*(1.-.74*space));}`}));return o.frustumCulled=!1,o.renderOrder=8,e.add(o),(e,n,r,i=0,a=0)=>{t.lunar.value=i,t.flurry.value=a,t.time.value=e,t.space.value=n,t.rose.value=r,t.aspect.value=innerWidth/innerHeight}}function Og(e){let t=new Cs,n=[];for(let e=0;e<13e3;e++)n.push(Math.random(),Math.random(),Math.random());t.setAttribute(`position`,new Z(n,3));let r=Object.fromEntries([`time`,`space`,`heart`,`globe`,`burst`,`pulse`,`wide`,`height`,`ratio`].map(e=>[e,{value:0}])),i=new Vc(t,new Ks({transparent:!0,depthWrite:!1,blending:2,uniforms:r,vertexShader:`
   uniform float time,space,heart,globe,burst,pulse,wide,height,ratio;
   varying vec3 tint;varying float alpha;
   void main(){
    float a=position.x*6.2831853,b=position.y,c=position.z;
    float f=fract(c*381.62);float v=sin(time*(1.3+f)+a*26.);
    float theta=a+time*.35;
    float r=(1.-b)*2.45+.25+.3*c;
    vec3 pine=vec3(sin(theta)*r,b*5.86+1.,cos(theta)*r);
    float k=pow(c,.67);
    float spin=a*.082+k*5.5+floor(b*3.)*2.094+time*(.14+.17*(1.-k));
    vec3 disc=vec3(6.85*k*cos(spin),1.2*k*sin(spin)+.95*k*cos(spin)+(b-.5)*.42,4.8*k*sin(spin));
    disc.x*=wide;disc.y*=height;disc.y+=3.97;
    vec3 ring=vec3(4.3*wide*sin(a)*sin(a)*sin(a),height*(13.*cos(a)-5.*cos(2.*a)-2.*cos(3.*a)-cos(4.*a))*.217+.4,0.);
    ring*=.97+.04*c+.012*pulse;
    ring+=vec3(.19*(f-.5),.16*(b-.5)+4.,.5*(b-.5));
    vec3 p=mix(pine,mix(disc,ring,heart),space);
    p+=(vec3(c-.5,b-.5,f-.5)*vec3(9.,6.,7.)+vec3(sin(a+time)*2.,sin(a*9.+time),0.))*burst;
    vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;
    gl_PointSize=clamp((1.4+c*2.2+step(.96,f)*3.7)*ratio*14./-mv.z,1.,14.);
    tint=mix(vec3(1.,.52,.115),vec3(1.,.9,.54),f);
    tint=mix(tint,mix(vec3(.23,.56,1.),vec3(1.,.51,.23),c),space*(1.-heart));
    tint=mix(tint,mix(vec3(1.,.19,.33),vec3(1.,.8,.38),b),heart);
    alpha=(.45+.35*v+.18*pulse)*mix(.17*step(.82,f),.8,clamp(space+burst+globe*.3,0.,1.));
   }`,fragmentShader:`varying vec3 tint;varying float alpha;void main(){vec2 p=gl_PointCoord-.5;float d=length(p);gl_FragColor=vec4(tint,alpha*(1.-smoothstep(.01,.48,d)));}`}));return i.frustumCulled=!1,i.renderOrder=7,e.add(i),e=>{for(let t of Object.keys(r))r[t].value=e[t]}}var{sin:kg,cos:Ag,PI:jg}=Math,Mg=2*jg,Ng=Y,Pg=0xfab448,Fg=0xffebbd,Ig=0x991136,Lg=1319754;function Rg(){let e=[],t=[],n=[],r=new hu(1,8,6),i=new du(1,0),a=new Kc(1,1,1,6),o=new mo,s=new Ng,c=new Ng,l=new pa,u=new Ng(-.4,.75,.63).normalize(),d=new Ng(0,1,0),f=new X;function p(r,i,a,d,p,m,h,g,_,v=0){let y=e.length/3,{position:b,normal:x}=r.attributes;f.setHex(i),o.compose(s.set(a,d,p),_||new ua,new Ng(m,h,g)),l.getNormalMatrix(o);for(let n=0;n<b.count;n++){s.fromBufferAttribute(b,n).applyMatrix4(o),e.push(s.x,s.y,s.z),c.fromBufferAttribute(x,n).applyNormalMatrix(l);let r=v||.65+.59*Math.max(0,c.dot(u))+.16*c.y;t.push(f.r*r,f.g*r,f.b*(r+.05))}let S=r.index;for(let e=0;e<(S?S.count:b.count);e++)n.push(y+(S?S.getX(e):e))}function m(e,t,n,i,a,o,s,c=0,l=0){p(r,e,t,n,i,a,o,s,new ua().setFromAxisAngle(new Ng(0,0,1),c),l)}function h(e,t,n,r,a,o=3){p(i,e,t,n,r,a,a,a,null,o)}function g(e,t,n,r,i=0){p(new Kc(n,n,r,48),e,0,t,0,1,1,1,null,i)}function _(e,t,n,r=0){for(let i=1;i<n.length;i++){let o=new Ng(...n[i-1]),s=new Ng(...n[i]),c=o.clone().lerp(s,.5),l=s.sub(o),u=l.length(),f=new ua().setFromUnitVectors(d,l.normalize());p(a,e,c.x,c.y,c.z,t,u+t*.48,t,f,r)}}function v(e,t,n,r=0,i=0){p(new cu(new wl(t.map(([e,t])=>new J(e,t))),{depth:n,bevelEnabled:!1}),e,0,0,r-n/2,1,1,1,null,i)}function y(){let r=new Cs;return r.setAttribute(`position`,new Z(e,3)),r.setAttribute(`color`,new Z(t,3)),r.setIndex(n),r}return{stamp:p,oval:m,lamp:h,disk:g,line:_,profile:v,geometry:y}}function zg(){let{oval:e,line:t,profile:n,lamp:r,geometry:i}=Rg(),a=0xfff6e5,o=8996140;e(a,0,0,0,.182,.088,.079),e(a,.121,.086,0,.071,.139,.058,-.42),e(a,.195,.19,0,.085,.052,.045,-.41),n(a,[[.159,.202],[.161,.293],[.185,.244],[.197,.285],[.206,.201]],.035),n(o,[[.168,.239],[.139,.25],[.079,.205],[.04,.113],[-.026,.068],[.048,.075],[.023,.032],[.1,.096],[.135,.196],[.18,.233],[.232,.22],[.212,.254]],.066),n(o,[[-.12,.032],[-.176,.069],[-.233,.036],[-.288,-.043],[-.35,-.054],[-.315,-.068],[-.33,-.091],[-.234,-.068],[-.192,-.005],[-.12,-.029]],.038),e(Ig,-.031,.037,0,.105,.071,.092),e(Lg,-.033,.093,0,.097,.024,.061);for(let n of[-1,1]){let i=.044*n;r(Lg,.204,.201,i,.014,1),r(Pg,-.046,.045,n*.093,.026,1.56),t(Ig,.009,[[.22,.219,i],[.244,.138,i]]),t(Pg,.006,[[.236,.161,i],[.153,.13,i],[-.01,.067,i*1.65]]);let s=n>0,c=s?[.226,-.062,i]:[.147,-.118,i],l=s?[.205,-.154,i]:[.217,-.211,i],u=s?[-.186,-.205,i]:[-.276,-.159,i];t(a,.024,[[.106,.004,i],c,l]),t(a,.026,[[-.098,.014,i],[-.159,-.109,i],u]);for(let t of[l,u])e(o,...t,.032,.022,.024,.28)}return i()}function Bg(e){let t=new rc,n=new rc;t.name=`Carrousel`,t.position.set(-4.39,0,2.54),e.add(t),t.add(n);let{disk:r,line:i,lamp:a,oval:o,stamp:s,profile:c,geometry:l}=Rg(),u=new ls({vertexColors:!0,side:2});for(let[e,t,n,i]of[[.047,1.06,.094,Lg],[.096,1.048,.026,Pg],[.152,1.025,.089,Ig],[.209,1.03,.028,Pg],[.239,.996,.032,0xd89a68],[.835,.202,1.18,1270642],[.316,.252,.11,Pg],[1.301,.257,.111,Pg],[1.4,1.02,.055,Pg],[1.498,1.031,.151,0xa82037],[1.581,1.071,.052,Pg]])r(i,e,t,n);let d=(e,t,n)=>[kg(e)*t,n,Ag(e)*t];for(let e=0;e<16;e++){let t=e*Mg/16,n=e%2?0xbe193a:Fg;s(new fu([new J(1.07,1.6),new J(.72,1.716),new J(.37,1.889),new J(.09,2.142)],4,t,Mg/16+.001),n,0,0,0,1,1,1),i(Pg,.011,[d(t,1.07,1.606),d(t,.72,1.721),d(t,.37,1.894),d(t,.09,2.147)],1.35),i(Pg,.015,[d(t,.2,.33),d(t,.2,1.36)]),a(0xffd980,...d(t+jg/16,1.043,1.492),.049,2.8),a(0xffbf4d,...d(t,1.023,1.402),.03);for(let e=0;e<4;e++){let n=t+e*Mg/64;a(0xffc857,...d(n,1.027,.152),.021,2.25),a(0xffde94,...d(n,1.037,1.529-.088*kg(jg*e/4)),.019,3.5)}}r(Lg,2.106,.123,.095),r(Pg,2.151,.132,.033),o(Pg,0,2.196,0,.087,.083,.087),i(Pg,.015,[[0,2.2,0],[0,2.492,0]]),c(0xe61e3a,[[0,2.446],[.152,2.411],[.299,2.433],[.234,2.354],[.302,2.302],[.144,2.279],[0,2.314]],.025),a(0xffce6e,0,2.493,0,.036);let f=new _c(zg(),u,6),p=new mo;for(let e=0;e<6;e++){let t=Mg*e/6;i(Pg,.018,[d(t,.743,.24),d(t,.743,1.41)],1.36);for(let e of[.296,1.32])a(0xffc464,...d(t,.743,e),.048,1.4);f.setMatrixAt(e,p.makeRotationY(t).setPosition(...d(t,.789,.812))),f.setColorAt(e,new X(e%2?0xffcf91:0xffffff))}f.instanceMatrix.setUsage(Pi),n.add(new Fs(l(),u),f);let m=new mu(.2,.991,72,10).rotateX(-jg/2),h=[],g=m.attributes.position,_=new X(0xd99253);for(let e=0;e<g.count;e++){let t=g.getX(e),n=g.getZ(e),r=Math.hypot(t,n),i=Math.atan2(t,n)*6,a=Math.exp(-24*(r-.76)**2-1.3*(1-Ag(i))),o=.46+.75*r-.55*a-.17*Ag(3*i);h.push(_.r*o,_.g*o,_.b*o)}m.setAttribute(`color`,new Z(h,3));let v=new Fs(m,u);v.position.y=.257,n.add(v);let y=new Fs(new pu(3.65,3.65),new Ks({transparent:!0,depthWrite:!1,vertexShader:`varying vec2 disk; void main(){disk=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 disk; void main(){gl_FragColor=vec4(.04,.07,.16,.84*(1.-smoothstep(.24,.5,length(disk))));}`}));return y.rotation.x=-jg/2,y.position.y=.016,t.add(y),e=>{n.rotation.y=e*.48+.28;for(let t=0;t<6;t++)f.instanceMatrix.array[t*16+13]=.796+.122*kg(e*2.51+t*jg);f.instanceMatrix.needsUpdate=!0}}function Vg(){let{line:e,oval:t,lamp:n,profile:r,geometry:i}=Rg(),a=1250866,o=0x991531;t(7681323,.267,.128,0,.174,.234,.083,.47),t(o,.046,.136,.035,.141,.191,.097,.15),t(0xffbf83,-.009,.312,.049,.094,.083,.072),r(Fg,[[-.12,.31],[-.046,.274],[.036,.303],[.024,.212],[-.067,.151],[-.031,.194],[-.126,.223]],.021,.098),r(o,[[-.102,.367],[-.023,.483],[.065,.466],[.155,.363],[.077,.395],[.067,.348]],.037,.05),e(Fg,.021,[[-.102,.365,.112],[.082,.359,.112]]),n(Fg,.156,.368,.069,.036,1.2),e(o,.046,[[.045,.201,.132],[-.072,.13,.135],[-.215,.193,.129]]),n(a,-.221,.194,.132,.045,1),r(6297386,[[.455,.194],[.396,-.014],[.264,-.136],[-.297,-.136],[-.44,.026],[-.51,.131],[-.405,.094],[-.284,.013],[.156,.043],[.287,.198]],.296),e(Pg,.018,[[-.516,.129,.151],[-.4,.098,.151],[-.267,.024,.151],[.153,.05,.151],[.28,.2,.151],[.46,.2,.151]]);for(let t of[-.26,.247])e(a,.024,[[t,-.112,.09],[t+.042,-.226,.09]]);return e(a,.026,[[.47,-.21,.09],[-.33,-.21,.09],[-.47,-.17,.09],[-.561,-.091,.09],[-.56,-.019,.09],[-.507,-.039,.09]]),e(Pg,.008,[[.449,-.232,.123],[-.363,-.232,.123],[-.49,-.197,.123],[-.572,-.104,.123]]),i()}function Hg(){let{line:e,oval:t,profile:n,geometry:r}=Rg(),i=2955560;return t(i,0,0,0,.213,.084,.061,.076),t(i,-.155,.083,0,.064,.142,.049,.475),t(i,-.245,.184,0,.109,.051,.043,.26),n(i,[[.135,.02],[.245,.129],[.218,.031],[.164,-.019]],.04),n(i,[[-.239,.216],[-.123,.309],[-.163,.209]],.033),e(i,.016,[[-.21,.204],[-.174,.328],[-.054,.361],[.005,.427]]),e(i,.013,[[-.132,.341],[-.14,.44]]),e(i,.013,[[-.043,.371],[-.036,.451]]),e(i,.014,[[-.225,.217],[-.247,.351],[-.198,.429]]),e(i,.012,[[-.242,.349],[-.288,.404]]),e(Pg,.015,[[-.215,.093,.052],[-.101,.144,.052]],1.35),e(i,.023,[[-.119,0],[-.228,-.108],[-.33,-.143]]),e(i,.023,[[-.096,0],[-.118,-.115],[-.208,-.227]]),e(i,.023,[[.126,0],[.203,-.111],[.328,-.152]]),e(i,.023,[[.164,.015],[.249,-.046],[.341,-.039]]),r()}function Ug(e,t){let n=new rc,r=[],i=9.8;n.name=`Santa and reindeer`,e.add(n);let a=new ls({vertexColors:!0,side:2,fog:!1}),o=new Fs(Vg(),a);o.position.x=1.06,n.add(o);let s=Hg();for(let e=0;e<2;e++){let t=new Fs(s,a);t.position.set(.014-e*.887,0,.012),r.push(t),n.add(t)}let c=new Fs(new du(.037,1),new ls({color:new X(4,.055,.008),fog:!1}));c.position.set(-.354,.16,0),r[1].add(c);let l=new Cs,u=new ps(new Float32Array(63),3);l.setAttribute(`position`,u);let d=new Pc(l,new Ec({color:0xffc35c,fog:!1}));d.frustumCulled=!1,n.add(d);let f=new Cs,p=[];for(let e=0;e<136;e++)p.push(Math.random(),Math.random(),Math.random());f.setAttribute(`position`,new Z(p,3));let m=new Vc(f,new Ks({uniforms:{t:{value:0},pixels:{value:1}},transparent:!0,depthWrite:!1,blending:2,vertexShader:`uniform float t,pixels;varying float alpha;
      void main(){
        float p=fract(position.x+.96*t);
        vec3 v=vec3(1.38+2.17*p,-.17-.3*p*p+(position.y-.5)*(.045+.5*p),0.);
        v.y+=.043*sin(5.*t-5.*p);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(v,1.);
        gl_PointSize=(position.z>.9?9.:3.6)*pixels;
        alpha=(1.-p)*(.57+.43*sin(t*10.+position.y*24.));
      }`,fragmentShader:`varying float alpha;void main(){
      vec2 p=abs(2.*gl_PointCoord-1.);
      float a=max(0.,1.-length(p));
      gl_FragColor=vec4(1.,.745,.343,alpha*a*(a+max(0.,1.-min(p.x,p.y)*9.)));
    }`}));m.frustumCulled=!1,n.add(m);let h=la.smoothstep;return(e,a,s)=>{let c=(e+29)%32;if(n.visible=a<.08&&c<i,s.visible=n.visible,!n.visible)return;let l=t.aspect,d=1-h(l,.68,1.18),f=1.23-2.58*c/i,p=.056+.043*(1-h(f,.24,.46))+.12*h(f,.52,.85),g=p+(.196-p)*d+.005*kg(e*1.46),_=48/t.projectionMatrix.elements[5];s.x=f,s.y=g,s.size=Math.min(.072,l*.103),n.position.set((f-.5)*_*l,(.5-g)*_,-24).applyMatrix4(t.matrixWorld),n.quaternion.copy(t.quaternion),n.rotateZ(-.035-.113*h(f,.53,.83)+.025*kg(e*2.76));let v=(1-h(a,0,.08))*(1-h(c,9.15,i));n.scale.setScalar(_*Math.min(.072,l*.103)*v),m.material.uniforms.t.value=e,m.material.uniforms.pixels.value=Math.min(1.9,devicePixelRatio||1),o.position.y=.039*kg(e*5);for(let t=0;t<r.length;t++)r[t].position.y=.064+.054*kg(e*6.21+t*1.9),r[t].rotation.z=.114*Ag(e*6.21+t*1.9);for(let e=0;e<=20;e++){let t=e<10?0:1,n=(e-10*t)/10,i=t?r[0].position.y+.092:o.position.y+.19;u.setXYZ(e,.84-1.89*e/20,i*(1-n)+(r[t].position.y+.092)*n-.39*n*(1-n),.066)}u.needsUpdate=!0}}function Wg(e,t){let n=new rc;e.add(n);let r=Bg(n),i=Ug(e,t),a={visible:!1},o=0,s=0,c=0;return{aim:a,boost(){s=Math.min(8,s+3.3)},update(e,t=0){let l=Math.max(0,Math.min(.12,e-c));c=e,o+=s*l,s*=Math.exp(-l*.9),n.visible=t<.998,n.visible&&(n.position.y=-28*la.smoothstep(t,0,1),r(e+o)),i(e,t,a)}}}var Gg=Math.PI,Kg=2*Gg,qg=3.04,Jg=.156,Yg=.106,Xg=.196,Zg=.284,Qg=.91,$g=0xc61b34,e_=480590,t_=0xf7af42,n_=0xe3eefc,r_=1516340,i_=0xff9027,a_=0xffcd65,o_=7618353;function s_(){let e={box:new Rs,disc:new Kc(1,1,1,16),funnel:new Kc(1,.52,1,12),ball:new hu(1,10,6),arch:new hu(1,16,4,0,Kg,0,Gg/2)},t=[0,1].map(()=>({position:[],normal:[],color:[],index:[]})),n=new Y,r=new mo,i=new pa,a=new Y,o=new ua,s=new Y,c=new wo,l=new X,u=new mo;function d(e,t=qg){u.makeRotationY(e).setPosition(t*Math.sin(e),0,t*Math.cos(e))}function f(d,f,p,m,h,g,_,v,y=0,b=0,x=!1){let S=t[+x],C=S.position.length/3,w=e[d]||d;o.setFromEuler(c.set(y,0,b)),r.compose(a.set(p,m,h),o,s.set(g,_,v)).premultiply(u),i.getNormalMatrix(r),l.setHex(f);for(let e=0;e<w.attributes.position.count;e++)n.fromBufferAttribute(w.attributes.position,e).applyMatrix4(r),S.position.push(n.x,n.y,n.z),n.fromBufferAttribute(w.attributes.normal,e).applyNormalMatrix(i),S.normal.push(n.x,n.y,n.z),S.color.push(l.r,l.g,l.b);for(let e of w.index.array)S.index.push(e+C)}let p=(e,t,n,r,i,a,o,s=!1)=>f(`box`,e,t,n,r,i,a,o,0,0,s),m=(e,t,n,r,i,a,o=0,s=0,c=!1)=>f(`disc`,e,t,n,r,i,a,i,o,s,c),h=(e,t,n,r,i,a=!1)=>f(`ball`,e,t,n,r,i,i,i,0,0,a);function g(e=t[0]){let n=new Cs;for(let t of[`position`,`normal`,`color`])n.setAttribute(t,new Z(e[t],3));return n.setIndex(e.index),n}function _(e){t.forEach((t,n)=>{if(!t.index.length)return;let r=n?new ls({vertexColors:!0,color:new X(2.65,2.65,2.65)}):new yu({vertexColors:!0});e.add(new Fs(g(t),r))})}return{shape:f,box:p,disc:m,bead:h,at:d,geometry:g,finish:_}}function c_(e){let{shape:t,at:n,box:r,finish:i}=s_(),a=(e,n,r,i)=>{t(new gu(e,i,6,144),r,0,n,0,1,1,1,Gg/2)};t(new mu(2.77,3.31,144),4018793,0,.004,0,1,1,1,-Gg/2);for(let e of[-1,1])a(qg+e*Jg,.064,r_,.026),a(qg+e*Jg,.078,0xecba7d,.013);for(let e=0;e<88;e++){n(e*Kg/88),r(e%2?6961709:5715002,0,.023,0,.106,.042,.493);for(let e of[-1,1])r(0xb07d53,0,.049,e*.199,.044,.011,.037)}i(e)}function l_(e){let t=s_(),{at:n,shape:r,box:i,disc:a,bead:o}=t,s=[],c=[],l=[{offset:0,length:1.12,paint:$g},{offset:1.085,length:.77,paint:e_},{offset:2.117,length:1.02,paint:$g},{offset:3.285,length:1.02,paint:e_}];function u(e,t){i(t_,e,.753,0,t,.027,.473),i(r_,e,.781,0,t+.012,.037,.495),r(`arch`,n_,e,.803,0,t*.52,.046,.251)}function d(e,t,n){let r=Math.sign(t);i(t_,e,.61,t,n+.024,.202,.021),i(i_,e,.616,t+r*.012,n,.169,.013,!0),i(o_,e,.646,t+r*.02,n,.016,.012),i(o_,e,.612,t+r*.021,.012,.174,.012)}l.forEach(({offset:e,length:t,paint:f},p)=>{let m=-e/qg;n(m),i(r_,0,.275,0,t,.074,.37),i(f,0,.321,0,t+.014,.046,.416),i(t_,0,.353,0,t+.021,.018,.42),p&&i(r_,t*.5+.065,.252,.043,.233,.043,.072);let h=t*.307;for(let e of p?[-h,h]:[-h,0,h]){let t=m+Math.asin(e/qg);for(let e of[-1,1])s.push(new mo().makeRotationY(t).setPosition((qg+e*Jg)*Math.sin(t),Xg,(qg+e*Jg)*Math.cos(t)))}if(!p){i($g,-.342,.556,0,.377,.391,.407),u(-.341,.456);for(let e of[-1,1])d(-.343,e*.204,.237),i(t_,-.345,.425,e*.208,.313,.031,.019),c.push(new Y(0,Xg,e*.218-.026));a(e_,.145,.506,0,.171,.587,0,Gg/2);for(let e of[-.104,.061,.26,.409])a(t_,e,.506,0,.177,.029,0,Gg/2);a(r_,.443,.506,0,.167,.056,0,Gg/2),a(t_,.481,.522,0,.097,.039,0,Gg/2),a(a_,.508,.522,0,.075,.025,0,Gg/2,!0);for(let e of[-1,1])o(a_,.556,.337,e*.153,.034,!0);for(let e=-3;e<=3;e++)r(`box`,$g,.572,.242,e*.054,.033,.177,.03,0,.48);i(t_,.616,.159,0,.041,.03,.39),a(t_,.026,.676,0,.067,.121),o(t_,.026,.736,0,.067),a(r_,.324,.731,0,.057,.174),a(t_,.324,.753,0,.063,.038),r(`funnel`,r_,.324,.843,0,.111,.105,.111),a(t_,.324,.892,0,.115,.033),a(r_,.324,.911,0,.088,.011)}else if(p===1){i(e_,0,.439,0,t,.177,.397),i(t_,0,.53,0,t+.02,.027,.418);let e=[$g,0xe7aa57,3696025];for(let t=0;t<3;t++){let n=(t-1)*.228,r=[.17,.278,.208][t],a=t===1?$g:t_;i(e[t],n,.531+r/2,0,.211,r,.291),i(a,n,.534+r/2,0,.041,r+.018,.299),i(a,n,.534+r/2,0,.225,r+.018,.04);for(let e of[-1,1])o(a,n+.033*e,.559+r,0,.033)}}else{i(f,0,.549,0,t-.036,.401,.409),u(0,t+.023);for(let e of[-1,1]){for(let t=0;t<4;t++)d((t-1.5)*.22,e*.209,.158);i(t_,0,.478,e*.208,t-.077,.018,.017);for(let t=-2;t<=2;t++)o(a_,t*.19,.761,e*.248,.018,!0);p===l.length-1&&o(0xe91229,-t*.5,.414,e*.16,.04,!0)}}}),t.finish(e);let f=s_();f.disc(r_,0,0,0,Yg,.049,Gg/2),f.disc($g,0,0,0,.088,.054,Gg/2);for(let e=0;e<4;e++)f.shape(`box`,t_,0,0,0,.154,.015,.062,0,e*Gg/4);f.disc(r_,0,0,0,.037,.068,Gg/2),f.disc(t_,0,0,0,.019,.074,Gg/2);let p=new _c(f.geometry(),new yu({vertexColors:!0}),s.length),m=new _c(new Rs(.745,.026,.025),new yu({color:0xffde91}),c.length);e.add(p,m);let h=new mo,g=new mo;return e=>{let t=-e*qg/Yg;h.makeRotationZ(t),s.forEach((e,t)=>p.setMatrixAt(t,g.multiplyMatrices(e,h))),c.forEach((e,n)=>m.setMatrixAt(n,g.makeTranslation(.055*Math.cos(t),e.y+.055*Math.sin(t),e.z))),p.instanceMatrix.needsUpdate=m.instanceMatrix.needsUpdate=!0}}function u_(e){let t=new Cs,n=new ps(new Float32Array(30),3),r=new ps(new Float32Array(10),1);t.setAttribute(`position`,n),t.setAttribute(`age`,r);let i=new Vc(t,new Ks({transparent:!0,depthWrite:!1,uniforms:{sizeScale:{value:1}},vertexShader:`
      attribute float age;
      uniform float sizeScale;
      varying float fade;
      void main() {
        fade = .49 * (1.0 - age) * (1.0 - age);
        vec4 p = modelViewMatrix * vec4(position,1.0);
        gl_Position = projectionMatrix * p;
        gl_PointSize = (28.0 + age * 69.0) * 13.0 * sizeScale / -p.z;
      }`,fragmentShader:`
      varying float fade;
      void main() {
        float d = length(gl_PointCoord - .5) * 2.0;
        gl_FragColor = vec4(.88,.92,1.0, fade*(1.0-smoothstep(.18,1.0,d)));
      }`}));i.frustumCulled=!1;let a=new J;i.onBeforeRender=e=>{i.material.uniforms.sizeScale.value=e.getDrawingBufferSize(a).y/720},i.renderOrder=5,e.add(i);let o=new rc;e.add(o);let s=new Fs(new pu(1,1),new Ks({transparent:!0,depthWrite:!1,blending:2,vertexShader:`
      varying vec2 uv0;
      void main(){
        uv0=uv;
        vec4 p = modelViewMatrix*vec4(0.,0.,0.,1.);
        p.xy += position.xy*.87;
        gl_Position = projectionMatrix*p;
      }`,fragmentShader:`
      varying vec2 uv0;
      void main(){
        float r=length(uv0-.5);
        gl_FragColor=vec4(1.,.57,.14,exp(-9.0*r)*.9);
      }`}));s.position.set(.536,.522,qg),s.renderOrder=4,o.add(s);let c=Math.hypot(qg,.324),l=Math.atan(.324/qg);return(e,t)=>{o.rotation.y=t;for(let i=0;i<10;i++){let a=(e*.68+i/10)%1,o=t+l-a*Zg/.68;n.setXYZ(i,Math.sin(o)*c+a*.08*Math.sin(6*e+i),.98+a*.98,Math.cos(o)*c),r.setX(i,a)}n.needsUpdate=r.needsUpdate=!0}}function d_(e){let t=new rc,n=new rc;t.name=`Christmas express`,t.add(n),e.add(t),c_(t);let r=l_(n),i=u_(t);function a(e,a=0){let o=la.clamp(a,0,1);t.visible=o<.998,t.visible&&(t.position.y=-28*o*o*(3-2*o),n.rotation.y=Qg+e*Zg,r(e*Zg),i(e,n.rotation.y))}return a(0),{update:a,get angle(){return n.rotation.y},radius:qg}}var f_=124,p_=3.1,m_=`650 ${f_}px Georgia, "Noto Serif SC", "Songti SC", STSong, SimSun, serif`;function h_(e,t){let n=document.createElement(`canvas`),r=n.getContext(`2d`,{willReadFrequently:!0});r.font=m_;let i=(typeof Intl.Segmenter==`function`?Array.from(new Intl.Segmenter().segment(e),e=>e.segment):Array.from(e)).slice(0,18).map(e=>({char:e,advance:r.measureText(e).width})),a=f_*(i.length<=5?.12:.065),o=e=>e.reduce((e,t)=>e+t.advance+a,-a),s=Math.min(t?3:2,Math.ceil(o(i)/(f_*(t?6.5:8.6)))),c=[];for(let e=s;e>1;e--){let t=o(i)/e,n=1,r=1/0;for(let a=1;a<=i.length-e+1;a++){let e=i[a].char===` `||i[a-1].char===` `,s=Math.abs(o(i.slice(0,a))-t)-(e?f_:0);s<r&&(r=s,n=a)}c.push(i.splice(0,n))}c.push(i);for(let e of c)e[0]?.char===` `&&e.shift(),e.at(-1)?.char===` `&&e.pop();let l=f_*1.22;return n.width=Math.ceil(Math.max(...c.map(o))+f_*.3),n.height=Math.ceil(c.length*l+f_*.15),r.font=m_,r.fillStyle=`#fff`,r.strokeStyle=`#fff`,r.lineJoin=`round`,r.lineWidth=1.2,c.forEach((e,t)=>{let i=r.measureText(e.map(e=>e.char).join(``)),s=n.height*.5+(t-(c.length-1)*.5)*l+(i.actualBoundingBoxAscent-i.actualBoundingBoxDescent)*.5,u=(n.width-o(e))*.5;for(let t of e)r.strokeText(t.char,u,s),r.fillText(t.char,u,s),u+=t.advance+a}),n}function g_(e){let{width:t,height:n}=e,r=e.getContext(`2d`).getImageData(0,0,t,n).data,i=[],a=[],o=97,s=()=>(o=Math.imul(o,1664525)+0x3c6ef35f>>>0)/4294967296;for(let e=0;e*p_<n;e++)for(let o=0;o*p_<t;o++){let c=(o+.2+.6*s())*p_,l=(e+.2+.6*s())*p_;c>=t||l>=n||r[4*(Math.floor(l)*t+Math.floor(c))+3]<74||(i.push((c-t*.5)/t,(n*.5-l)/t,(s()-.5)*p_/t*1.6),a.push(s(),s(),s()))}let c=new Cs;return c.setAttribute(`position`,new Z(i,3)),c.setAttribute(`seed`,new Z(a,3)),c}function __(e,t){let n=h_(e,t),r=new Uc(n),{width:i,height:a}=n,o=new rc;o.name=`Starlight dedication`;let s={amount:{value:0},time:{value:0},span:{value:0},size:{value:0},pitch:{value:0},atlas:{value:r},texel:{value:new J(1/i,1/a)}},c=new Fs(new pu(1,a/i),new Ks({transparent:!0,depthWrite:!1,depthTest:!1,uniforms:s,vertexShader:`uniform float size;varying vec2 tex;
      void main(){
        tex=uv;
        vec4 p=modelViewMatrix*vec4(0.,0.,0.,1.);
        p.xy+=position.xy*size;
        gl_Position=projectionMatrix*p;
      }`,fragmentShader:`uniform sampler2D atlas;uniform float amount;uniform vec2 texel;varying vec2 tex;
      void main(){
        float a=texture2D(atlas,tex).a;
        vec2 offset=texel*2.5;
        float s=texture2D(atlas,tex+offset).a+texture2D(atlas,tex-offset).a+
                texture2D(atlas,tex+offset*vec2(1.,-1.)).a+texture2D(atlas,tex+offset*vec2(-1.,1.)).a;
        vec3 base=mix(vec3(.11,.029,.12),vec3(1.,.66,.27),a);
        gl_FragColor=vec4(base,max(.82*a,.16*s)*smoothstep(.65,.94,amount));
      }`})),l=new Vc(g_(n),new Ks({transparent:!0,depthWrite:!1,depthTest:!1,blending:2,uniforms:s,vertexShader:`
      uniform float time,amount,span,size,pitch;
      attribute vec3 seed;
      varying vec3 light;
      varying float spark;
      void main(){
        float delay=.19*seed.z+.07*(position.x+.5);
        float flight=1.-smoothstep(delay,.72+delay,amount);
        float radius=.12+.51*seed.y;
        float phase=seed.x*6.283185+flight*(2.5+.5*seed.y)+time*.21;
        vec3 cloud=vec3(radius*cos(phase),radius*sin(phase)*.65,(seed.z-.5)*1.21);
        vec4 p=modelViewMatrix*vec4(0.,0.,0.,1.);
        p.xyz+=position*size+flight*cloud*span;
        gl_Position=projectionMatrix*p;
        float pulse=.5+.5*sin(time*(2.52+seed.z*1.8)+seed.y*111.);
        float wave=pow(.5+.5*cos(7.*position.x-time*1.88),8.);
        spark=step(.986,seed.x)*pow(pulse,3.)*smoothstep(.5,2.2,pitch);
        float intensity=(.37+.48*pulse+.18*wave)*smoothstep(.0,.31,amount);
        light=mix(vec3(1.,.45,.13),vec3(1.,.98,.84),seed.z)*intensity;
        light*=mix(1.,.56,flight);
        gl_PointSize=clamp(pitch*(1.23+seed.y+.87*pulse)+spark*16.,1.35,26.);
      }`,fragmentShader:`
      varying vec3 light;
      varying float spark;
      void main(){
        vec2 p=abs(gl_PointCoord*2.-1.);
        float d=length(p);
        float rays=spark*max(0.,1.-16.*min(p.x,p.y))*max(0.,1.-d);
        float core=exp(-5.2*d*d)+.10*max(0.,1.-d);
        gl_FragColor=vec4(light*(core+rays),1.);
      }`}));return c.renderOrder=18,l.renderOrder=19,l.frustumCulled=c.frustumCulled=!1,o.add(c,l),l.onBeforeRender=e=>{s.pitch.value=e.domElement.height*s.size.value/s.span.value*p_/i},{root:o,uniforms:s,width:i,height:a,dispose(){o.removeFromParent(),r.dispose();for(let e of[c,l])e.geometry.dispose(),e.material.dispose()}}}function v_(e,t){let n,r,i;return{update(a,o=0,s=`圣诞快乐`){if(!(o>0)){n&&(n.root.visible=!1);return}let c=t.aspect,l=c<.9,u=String(s??``).trim().replace(/\s+/gu,` `)||`圣诞快乐`;(u!==r||l!==i)&&(n?.dispose(),n=__(u,l),e.add(n.root),r=u,i=l);let{root:d,uniforms:f,width:p,height:m}=n,h=16/t.projectionMatrix.elements[5],g=1-la.smoothstep(c,.46,1.12),_=Math.min(.596,c*(m>248?.539:.592)),v=.201-.033*g,y=Math.min(_,p/f_*(.117-.036*g),p/m*v);d.position.set(0,h*(.078-.052*g),-8).applyMatrix4(t.matrixWorld),d.visible=!0,f.amount.value=Math.min(1,o),f.time.value=a,f.span.value=h,f.size.value=h*y}}}function y_(e,t){let n=document.getElementById(`parcels`),r=new Y,i=-1,a=-1,o=!1,s=!1,c;function l(){e.hover(o?-1:a>=0?a:i)}let u=e.items.map(({center:e,w:t,h:r,d:u,heading:d},f)=>{let p=document.createElement(`button`);return p.type=`button`,p.className=`parcel`,p.dataset.box=f,p.setAttribute(`aria-label`,`拆开第 `+(f+1)+` 份礼物`),p.addEventListener(`pointerenter`,e=>{!e.buttons&&e.pointerType!==`touch`&&(i=f,l())}),p.addEventListener(`pointerleave`,()=>{i===f&&(i=-1,l())}),p.onfocus=()=>{p.matches(`:focus-visible`)&&(a=f,l())},p.onblur=()=>{a===f&&(a=-1,l())},p.onclick=()=>{s&&!o&&c?.(f)},n.append(p),{el:p,center:e,w:t,h:r,d:u,heading:d,index:f,depth:-1,angle:Math.atan2(e.x,e.z)}});function d(c,l,d,f){if(c!==s&&(s=c,n.hidden=!c,n.classList.remove(`opening`),c||(i=a=-1,o=!1,e.close())),!c)return;e.parent.updateWorldMatrix(!0,!1);let p=d/(2*Math.tan(t.fov*Math.PI/360)),m;for(let n of u){let{center:i,el:a,w:o,d:s,h:c,heading:u}=n;r.copy(i).applyMatrix4(e.parent.matrixWorld),n.depth=r.z;let h=r.z<-.22;if(a.hidden!==h&&(a.hidden=h),h)continue;r.applyMatrix4(t.matrixWorldInverse);let g=p/-r.z;r.applyMatrix4(t.projectionMatrix);let _=(1+r.x)*l*.5,v=(1-r.y)*d*.5,y=Math.abs(Math.sin(u+f)),b=Math.abs(Math.cos(u+f)),x=Math.round(Math.max(32,(o*b+s*y+.045)*g+5)),S=Math.round(Math.max(34,(c+.17+s*.23)*g+4));n.hitW!==x&&(a.style.width=x+`px`,n.hitW=x),n.hitH!==S&&(a.style.height=S+`px`,n.hitH=S),a.style.transform=`translate3d(`+Math.round(_-x/2)+`px,`+Math.round(v-S/2-2)+`px,0)`,a.style.zIndex=Math.round(15+n.depth*10),n.x=_,n.y=v,(!m||Math.abs(_-l*.5)<Math.abs(m.x-l*.5))&&(m=n)}m&&!m.el.classList.contains(`lead`)&&(n.querySelector(`.lead`)?.classList.remove(`lead`),m.el.classList.add(`lead`))}function f(t){if(!s)return null;let r=u[t];return o=!0,n.classList.add(`opening`),e.hover(-1),e.open(t),{x:r.x,y:r.y}}function p(){o=!1,n.classList.remove(`opening`),i=a=-1,e.close()}return{update:d,begin:f,finish:p,entries:u,listen:e=>c=e,get paused(){return i>=0||a>=0||o},get active(){return s}}}var b_={wheel:`旋律摩天轮`,rail:`雪国小火车`,sleigh:`极光快递`,snow:`跟雪人打招呼`,pony:`转动木马`,moon:`触摸月亮`,wish:`向星星许愿`,clock:`敲响钟楼`},x_={wheel:[7.2,3.29,-4.67,5.85,5.86],snow:[4.36,.72,.4,1.18,1.56],pony:[-4.39,1.13,2.54,2.18,2.23],clock:[-7.35,3.01,-4.66,1.52,1.63],wish:[0,7.08,0,1.04,1.04]},S_=e=>document.getElementById(e);function C_(e,t){let n=S_(`places`),r=new Y,i={},a=``,o=0,s=!1,c=0,l=0,u=0,d=0,f=null,p=0,m=matchMedia(`(prefers-reduced-motion: reduce)`).matches,h=document.createElement(`div`);h.id=`townWalk`,h.hidden=!0,h.setAttribute(`role`,`group`),h.setAttribute(`aria-label`,`小镇漫游`),n.parentNode.append(h);let g=``,_={};for(let[e,t,n]of[[`clock`,`钟楼`,`left`],[`wheel`,`摩天轮`,`right`],[`tree`,`回树下`,`left`]]){let r=_[e]=document.createElement(`button`);r.type=`button`,r.dataset.walk=e,r.innerHTML=(n===`left`?lr(n):``)+`<span>`+t+`</span>`+(n===`right`?lr(n):``),r.onclick=()=>v(e===`tree`?``:e),h.append(r)}function v(e){g=e,_.clock.hidden=_.wheel.hidden=!!e,_.tree.hidden=!e,n.dataset.side=e}v(``),S_(`toDream`).addEventListener(`click`,()=>{v(``),o=0}),S_(`unwrap`).addEventListener(`click`,()=>v(``),!0);for(let[e,t]of Object.entries(b_)){let r=i[e]=[];for(let i=0;i<(e===`rail`?4:1);i++){let a=document.createElement(`button`);a.dataset.place=e,a.dataset.label=t,a.className=`place`,e===`rail`&&i>0&&(a.tabIndex=-1,a.setAttribute(`aria-hidden`,`true`)),a.setAttribute(`aria-label`,t),a.onpointerdown=e=>{e.isPrimary&&a.setPointerCapture(e.pointerId)},a.onclick=()=>{s&&f?.(e)},r.push(a),n.append(a)}}function y(e,t,n,r,i,a=!0){r=Math.max(38,r),i=Math.max(38,i);let o=!a||t<-r*.5||n<-i*.5||t>innerWidth+r*.5||n>innerHeight+i*.5;if(e.hidden!==o&&(e.hidden=o),o)return;let s=Math.round(r)+`px`,c=Math.round(i)+`px`,l=`translate3d(`+Math.round(t-r/2)+`px,`+Math.round(n-i/2)+`px,0)`;e.style.width!==s&&(e.style.width=s),e.style.height!==c&&(e.style.height=c),e._translate!==l&&(e.style.transform=l,e._translate=l)}function b(e){g&&v(``),a=e||``;for(let[e,t]of Object.entries(i))t[0].classList.toggle(`highlight`,e===a);n.classList.toggle(`hunting`,!!a)}function x(f,p,_,b,x,S){s=f,n.hidden===f&&(n.hidden=!f);let C=s&&!a&&_/b<1.38;h.hidden===C&&(h.hidden=!C),!C&&g&&v(``);let w=0;if(g||s&&x_[a]&&a!==`wish`){let[t,n,i]=x_[g||a];r.set(t,n,i).applyMatrix4(e.matrixWorldInverse);let o=e.projectionMatrix.elements[0]*r.x/-r.z;g?w=o*.94:Math.abs(o)>.66&&(w=o-.2*Math.sign(o))}let T=o;if(o=m||S?w:la.lerp(o,w,1-Math.exp(-p*7)),Math.abs(w-o)<5e-4&&(o=w),(o!==T||e.projectionMatrix.elements[8]!==o)&&(e.projectionMatrix.elements[8]=o,e.projectionMatrixInverse.copy(e.projectionMatrix).invert()),l=la.lerp(l,S?0:c,1-Math.exp(-p*2.3)),u=la.lerp(u,+(!S&&d>0),1-Math.exp(-p*4)),d=Math.max(0,d-p),!f)return;let E=b*e.projectionMatrix.elements[5]*.5;function D(t,n,i,a,o,s,c=!0){r.set(n,i,a).applyMatrix4(e.matrixWorldInverse);let l=E/-r.z;r.applyMatrix4(e.projectionMatrix),y(t,(1+r.x)*_*.5,(1-r.y)*b*.5,o*l,s*l,c)}for(let[e,t]of Object.entries(x_))D(i[e][0],...t);let O=la.smoothstep(_/b,.65,1.18),k=Math.min(.039*b,.057*_)*2.4;y(i.moon[0],_*.758,b*(.214-.056*O),k,k);let{aim:A}=t.festival;y(i.sleigh[0],((A.x??0)-o*.5)*_,(A.y??0)*b,(A.size||0)*b*3.83,(A.size||0)*b*1.34,A.visible);let{angle:j,radius:M}=t.train,N=[0,1.085,2.117,3.285];for(let e=0;e<4;e++){let t=j-N[e]/M,n=M*Math.sin(t),r=M*Math.cos(t);D(i.rail[e],n,.43,r,Math.abs(Math.cos(t))*.66+.55,.78,r>-.85)}}return{update:x,focus:b,listen:e=>f=e,get light(){return l},get flurry(){return u},moon(){return c=(c+1)%3,c},snow(){return t.village.touchSnow()},pony(){t.festival.boost()},shake(){d=4.3},tapGlass(e,t){let n=performance.now();return n-p<450&&p>0?(p=0,f?.(`glass`),!0):(p=n,!1)},shakeGlass(){f?.(`glass`)}}}var{sin:w_,cos:T_,PI:E_,min:D_,max:O_,exp:k_}=Math,A_=E_/4,j_=(e,t=0,n=1)=>O_(t,D_(n,e)),M_=(e,t,n)=>e+(t-e)*n,N_=[[5.52,.08],[4.35,-.81],[4.16,.85],[2.93,.06],[1.95,-.96],[1.85,.89],[3.68,2.93],[2.12,-2.33]],P_=[[0,5.25],[-2.02,6.25],[-3.37,4.53],[-1.87,3.07],[0,1.8],[1.87,3.07],[3.37,4.53],[2.02,6.25]];function F_(e,t,n){let r=new sc,i=new Zs(38,1,.1,130),a=e.getContext(`webgl2`,{antialias:!0,alpha:!1,powerPreference:`high-performance`})||e.getContext(`webgl2`,{antialias:!1,alpha:!1});if(!a)throw Error(`WebGL 2 不可用`);let o=new bm({canvas:e,context:a});o.toneMapping=4,o.toneMappingExposure=1.13,r.fog=new oc(2506344,17,48),r.add(new Ru(0xc8e2ff,8747953,1.34));let s=new Xu(0xe6f5ff,1.67);s.position.set(-6,9,5),r.add(s);let c=new qu(0xffbe6a,14,10,2);c.position.set(.5,3.8,4),r.add(c);let l=Ch(o,n),u=Dg(r),d=Eg(r),f=v_(r,i),p=kh(r),m={},h=!1,g=[()=>{m.village=Jh(r)},()=>{m.train=d_(r)},()=>{m.festival=Wg(r,i)}];function _(){g.length&&(g.shift()(),g.length&&v())}function v(){window.requestIdleCallback?window.requestIdleCallback(_,{timeout:1200}):setTimeout(_,180)}let y=C_(i,m),b=y_(d.gifts,i),x=null,S=Og(r),C=dh(r,i),w=new Y,T=0,E=0,D=0,O=0,k=0,A=1,j=[1,0,0,0],M=j.slice(),N=0,P=0,F=1,I=1,te=0,ne=0,re=0,L=0,ie=null,R=!1,z=matchMedia(`(prefers-reduced-motion: reduce)`).matches,ae=!0,oe=document.getElementById(`detail`),se=document.getElementById(`surprise`),B=document.getElementById(`playroom`),ce=document.getElementById(`passbook`);function le(){ae=!0,N=innerWidth,P=innerHeight,F=N/P,I=D_(devicePixelRatio,1.8,Math.sqrt(2764800/(N*P))),o.setPixelRatio(I),o.setSize(N,P,!1),i.aspect=F,i.updateProjectionMatrix()}le(),window.addEventListener(`resize`,le);function ue(e){e!==T&&(T=e,A=0,j=M.slice(),e===1&&(k=O=0),e===0&&(D=Math.round(E/(E_*2))*E_*2),L=performance.now()+4200)}function V(e){L=performance.now()+4800,T===1?k=Math.round(k/A_)*A_-e*A_:T!==2&&(D-=e*A_)}function de(){return(Math.round(-k/A_)%8+8)%8}let H=e.parentNode;H.addEventListener(`pointerdown`,e=>{e.isPrimary&&e.button===0&&(e.target.closest(`#townWalk`)||(ie={x:e.clientX,y:e.clientY,last:e.clientX,dir:0,turns:0,angle:T===1?k:D}),R=!1)}),window.addEventListener(`pointermove`,e=>{if(!ie||!e.isPrimary)return;let t=e.clientX-ie.x;if(!R&&Math.hypot(t,e.clientY-ie.y)>7&&(R=!0,e.isTrusted&&T!==2&&Je(`rotate`)),!R)return;if(T===3&&Math.abs(e.clientX-ie.last)>Math.min(62,N*.075)){let t=Math.sign(e.clientX-ie.last);ie.dir&&t!==ie.dir&&++ie.turns===2&&y.shakeGlass(),ie.dir=t,ie.last=e.clientX}let n=ie.angle+t*5/N;T===1?k=n:T!==2&&(D=n),L=performance.now()+4200}),window.addEventListener(`pointerup`,t=>{ie&&t.isPrimary&&(R&&T===1&&(k=Math.round(k/A_)*A_),!R&&t.target===e&&!(T===3&&y.tapGlass(t.clientX,t.clientY))&&(C.burst(t.clientX,t.clientY),t.isTrusted&&Je(`burst`)),ie=null)}),window.addEventListener(`pointercancel`,()=>{ie=null}),H.addEventListener(`click`,e=>{R&&e.detail&&(e.stopPropagation(),R=!1)},!0);function U(){D=Math.round(E/(2*E_))*2*E_,L=performance.now()+5500}function fe(e){x=e,e?.orbit!=null&&(k=e.orbit),e?.rotation!=null&&(D=e.rotation)}let pe=performance.now(),me=0;function he(e){if(h)return;if(document.hidden){pe=e,requestAnimationFrame(he);return}if(l.active){if(oe.open&&e-pe<100){requestAnimationFrame(he);return}l.render(D_(.12,(e-pe)*.001),N,P,I),pe=e,ae=!0,me=0,requestAnimationFrame(he);return}for(;g.length;)g.shift()();if((se.open||B.open||ce.open)&&!ae){pe=e,requestAnimationFrame(he);return}if(!ae&&document.querySelector(`dialog[open]`)&&e-pe<115){requestAnimationFrame(he);return}te=D_(.15,(e-pe)*.001),re=e,pe=e,ne+=te*(z?.32:1);let n=!!(ie||b.paused||document.querySelector(`dialog[open],.card.live,.card:focus-visible`));!x&&!n&&re>L&&!z&&(T&&T!==3||(D+=te*.046),T===1&&(k+=te*.09)),E=M_(E,D,1-k_(-te*9)),O=M_(O,k,1-k_(-te*7)),A=j_(A+te/(z?.28:1.36));let a=A*A*(3-2*A);for(let e=0;e<4;e++)M[e]=M_(j[e],Number(e===T),a);let[,s,_,v]=M,R=s+_,le=w_(E_*a),ue=j_((1.1-F)/.64),V=O_(16.35+j_((820-P)/210)*1.2,8.85/F+1.72),de=O_(16.76+j_((820-P)/210)*1.2,13.5/F),H=(M_(V,15,R)+v*(de-V))*(x?.dolly||1),U=3.25+.55*ue+.28*R+.08*v;i.position.set((x?.x||0)*(1-.75*ue),4.55+1.25*s+(x?.lift||0),H),i.lookAt(0,U,0),i.updateMatrixWorld();let fe=j_(F/1.19,.24,1),ge=1-.1*ue,_e=ee();d.update(ne,R,E),me=D_(1,me+te*.62),p(ne,1-R,E,I,_e,z?1:me);let ve=j_(R+v);m.village.update(ne,ve),m.train.update(ne,ve),m.festival.update(ne,ve),y.update(!x&&T===0&&ve<.015,te,N,P,v,!!x),b.update(!x&&(T===0||T===3)&&R<.025,N,P,E),f.update(ne,x?.reveal||0,x?.name),u(ne,R+.57*v,_,y.light*(1-ve),y.flurry),S({time:ne,space:R,heart:_,globe:v,burst:le,pulse:_e,wide:fe,height:ge,ratio:I}),c.intensity=14+_e*4,C.update(ne);for(let e=0;e<8;e++){let[n,r]=N_[e],a=gg(n)+.25,o=E+r,c=e*A_+O,l=T_(c),u=w_(c)*(5.05-1.05*ue)*fe,d=4.34-l*(1.07+.53*ue)+.12*w_(ne*1.1+e),f=l*3.35,[p,m]=P_[e];w.set((1-R)*a*w_(o)+s*u+_*p*fe,(1-R)*n+s*d+_*((m-4)*ge+4+.06*w_(e+ne*1.2))+le*.55*w_(e*4),(1-R)*a*T_(o)+s*f+_*.4);let h=H-w.z,g=P/(h*.68865);w.project(i);let v=O_(29,(.747*(1-R)+s*(1.66+.42*l)*(.32+.68*fe)+_*1.14*(.3+.7*fe))*g),y=(1-R)*(w_(e*4+2)*6+w_(ne*1.25+e)*1.6)+s*w_(c)*-8+_*p*2,b=M_(j_((T_(o)+.12)*3.2),1,R),S=t[e],C=O_(32,Math.round(v/8)*8);S._resolution!==C&&(S.style.width=C+`px`,S.style.height=C*1.45+`px`,S.style.setProperty(`--rim`,O_(1.3,C*.019)+`px`),S._resolution=C),S.style.visibility=b<.025?`hidden`:`visible`,S.style.opacity=b*(1-.28*le)*(1-(x?.fade||0)),S.style.zIndex=Math.round(50-h),S.style.transform=`translate3d(`+(w.x+1)*N*.5+`px,`+(1-w.y)*P*.5+`px,0) translate(-50%,-50%) rotate(`+y+`deg) scale(`+v/C+`)`}o.render(r,i),ae=!1,requestAnimationFrame(he)}he(pe),v();function ge(e){let t=b.entries[e];D=Math.round((E+t.angle)/(2*E_))*2*E_-t.angle,L=performance.now()+4400}function _e(){h=!0,g.length=0,window.removeEventListener(`resize`,le),o.dispose(),a.getExtension(`WEBGL_lose_context`)&&o.forceContextLoss()}return{dream:l,set:ue,turn:V,nearest:de,front:U,shoot:fe,places:y,burst:C.burst,parcels:b,alignParcel:ge,dispose:_e}}function I_(e,t,n){let r=e.map(({x:e,y:r})=>[(1-e)*t,r*n]),i=(e,t)=>Math.hypot(r[e][0]-r[t][0],r[e][1]-r[t][1]),a=Math.max(i(0,9),i(5,17));if(a<Math.min(t,n)*.075)return null;let o=0,s=0;for(let e of[8,12,16,20]){let t=e-2,n=e-3,r=(i(0,e)-i(0,t))/a,c=i(n,e)/(i(n,t)+i(t,e)+.001);r>.16&&c>.83&&o++,(r<.03||c<.64)&&s++}let c=i(4,8)/a,l=s>=3&&o===0&&i(0,8)<1.18*a?`close`:c<.29?`pinch`:o>=3&&s===0&&c>.48?`open`:``,u=e=>(r[0][e]+r[5][e]+r[9][e]+r[17][e])/4;return{x:u(0),y:u(1),palm:a,pose:l,gap:c,aimX:(r[8][0]+r[4][0])*.5/t,aimY:(r[8][1]+r[4][1])*.5/n}}function L_(e,t){let n=[],r=``,i=0,a=-1/0,o=0,s=``,c=0,l;return(u,d,f,p)=>{let m=u&&I_(u,d,f);if(p-a>410&&(n=[],s=r=``,c=0,l=null,m||t(`请把一只手放入画面`)),!m){n=[],r=``;return}a=p,t(`已识别`);let h=e=>Math.max(.06,Math.min(.94,e)),g=h(.5+(m.aimX-.5)*1.22),_=h(.5+(m.aimY-.5)*1.12),v=l?Math.min(.84,.4+3*Math.hypot(l.x-g,l.y-_)):1;if(l=l?{x:l.x+(g-l.x)*v,y:l.y+(_-l.y)*v}:{x:g,y:_},e(`track`,l),m.pose!==r&&(r=m.pose,i=p),r?c=0:(c||=p,p-c>165&&(s=``)),p<o)n=[],i=p;else{if(s===`pinch`&&r===`open`&&p-i>=110&&(s=`open`),r!==`open`)n=[];else{n=n.filter(e=>p-e.t<=390);let t=n[n.length-1];t&&(p-t.t>195||Math.abs(t.x-m.x)>Math.max(d*.16,m.palm*.9))&&(n=[]),n.push({x:m.x,y:m.y,t:p});let r=m.x-n[0].x,a=m.y-n[0].y;if(n.length>=3&&Math.abs(r)>Math.max(d*.12,m.palm*.76)&&Math.abs(r)>Math.abs(a)*1.45){o=p+510,n=[],s=`open`,e(r<0?`next`:`prev`,l);return}Math.hypot(r,a)>m.palm*.38&&(i=p)}!r||s===r||p-i<{open:490,close:175,pinch:100}[r]||(s=r,o=p+(r===`pinch`?300:215),n=[],e(r,l))}}}function R_(e){return new Worker(new URL(`hand.worker-Fhl8zEYK.js`,import.meta.url).href,{name:e?.name})}var z_=`modulepreload`,B_=function(e,t){return new URL(e,t).href},V_={},H_={},U_=function(e){return e.pathname.endsWith(`.css`)},W_=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},G_=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=B_(t,n);let r=s(t),i=U_(r);return W_(V_,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=i?e.styles:e.all,n=i?H_[r.href]:void 0;if(!n&&t.has(r.href))return;let o=document.createElement(`link`);if(o.rel=i?`stylesheet`:z_,i||(o.as=`script`),o.crossOrigin=``,o.href=r.href,a&&o.setAttribute(`nonce`,a),n&&delete H_[r.href],n?.isConnected?n.replaceWith(o):document.head.appendChild(o),i)return new Promise((e,t)=>{let n=i=>{o.removeEventListener(`load`,n),o.removeEventListener(`error`,n),i.type===`error`?(H_[r.href]=o,t(Error(`Unable to preload CSS for ${r}`))):e(i)};o.addEventListener(`load`,n),o.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},K_=new WeakMap;function q_(e){K_.get(e)?.()}function J_(e){switch(e.name){case`SecurityError`:case`NotAllowedError`:return`请允许摄像头权限后重试`;case`NotFoundError`:case`OverconstrainedError`:return`未找到可用的摄像头`;case`NotReadableError`:case`AbortError`:return`摄像头可能被占用，请稍后重试`;default:return`摄像头启动失败，请使用触控`}}function Y_(){let e=new R_,t,n,r=!1;function i(e){clearTimeout(n);let r=t;t=null,r?.(e)}function a(){r||(r=!0,e.terminate(),i({failed:!0}))}e.onmessage=e=>i(e.data),e.onerror=e=>{e.preventDefault(),a()},e.onmessageerror=a;async function o(i){if(r||t)throw Error(`Worker unavailable`);let o=await new Promise(r=>{t=r,n=setTimeout(a,i.root?6e4:2200),e.postMessage(i,i.bitmap?[i.bitmap]:[])});if(o.failed)throw Error(`Hand detector unavailable`);return o.hand}return{close:a,request:o}}async function X_(e,t,n=()=>{}){q_(e);let r=new URL(`./vision/`,document.baseURI).href,i=e.style.transform,a,o,s,c,l,u=!1,d=``,f=-1,p=0;function m(e){!u&&e!==d&&(d=e,n(e))}let h=L_(t,m);function g(){m(`摄像头已断开，请重新开启`),v()}function _(){document.hidden&&(m(`手势已中断，回到页面后可重新开启`),v())}function v(){if(!u){u=!0,K_.delete(e),clearTimeout(c),l!=null&&e.cancelVideoFrameCallback?.(l),window.removeEventListener(`pagehide`,v),document.removeEventListener(`visibilitychange`,_);for(let e of a?.getTracks()??[])e.removeEventListener(`ended`,g),e.stop();a&&e.srcObject===a&&(e.pause(),e.srcObject=null,e.style.transform=i),delete e.dataset.inference,o?.close(),s?.close(),o=s=a=null}}K_.set(e,v),window.addEventListener(`pagehide`,v),document.addEventListener(`visibilitychange`,_);async function y(){o?.close(),o=null;let{createDetector:t}=await G_(async()=>{let{createDetector:e}=await import(`./handDetector-BHvkuUeV.js`);return{createDetector:e}},[],import.meta.url);if(u)return;let n=await t(r);u?n.close():(s=n,e.dataset.inference=`main`)}async function b(){if(typeof Worker==`function`&&typeof OffscreenCanvas==`function`&&typeof createImageBitmap==`function`)try{o=Y_(),await o.request({root:r}),u||(e.dataset.inference=`worker`);return}catch{if(u)return}await y()}function x(){u||(e.requestVideoFrameCallback?l=e.requestVideoFrameCallback(S):c=setTimeout(S,Math.max(18,p-performance.now())))}async function S(){let t=performance.now();if(u)return;if(t<p||e.readyState<2||f===e.currentTime)return x();f=e.currentTime,p=t+(o?40:84);let{videoWidth:n,videoHeight:r}=e;try{let i;if(o){let n;try{if(n=await createImageBitmap(e),u)return;i=await o.request({bitmap:n,time:t})}catch{return u?void 0:(await y(),x())}finally{n?.close()}}else i=s.detectForVideo(e,t).landmarks[0],p=Math.max(p,t+3*(performance.now()-t));!u&&performance.now()-t<350&&h(i,n,r,t),x()}catch{m(`手势识别已中断，可继续触控`),v()}}let C=`context`;try{if(!navigator.mediaDevices?.getUserMedia)throw Error(`Camera unavailable`);if(C=`model`,m(`正在加载本地手势模型`),await b(),u)return v;if(C=`camera`,m(`请允许使用摄像头`),a=await navigator.mediaDevices.getUserMedia({audio:!1,video:{facingMode:`user`,width:{ideal:480},height:{ideal:360},frameRate:{ideal:20}}}),u)return a.getTracks().forEach(e=>e.stop()),a=null,v;for(let e of a.getTracks())e.addEventListener(`ended`,g);return e.muted=!0,e.playsInline=!0,e.style.transform=`scaleX(-1)`,e.srcObject=a,await e.play(),u||(m(`请把一只手放入画面`),x()),v}catch(e){if(u)return v;let t=!1;if(C===`camera`)try{t=(await navigator.permissions.query({name:`camera`})).state===`denied`}catch{}if(u)return v;let r=t?`请允许摄像头权限后重试`:C===`context`?`此浏览器未开放摄像头，请在系统浏览器打开，或直接触控`:C===`model`?`本地手势模型加载失败，可继续触控`:J_(e);throw v(),n(r),Error(r,{cause:e})}}function Z_(){let e=document.querySelector(`body > header`);if(e.classList.contains(`wl-head`))return;e.classList.add(`wl-head`);let t=document.createElement(`button`);t.id=`toDream`,t.type=`button`,t.title=`进入粒子幻境`,t.innerHTML=lr(`magic`)+`<span>粒子幻境</span>`,e.querySelector(`.brand`).after(t);let n=document.querySelector(`body > footer`);n.classList.add(`wl-foot`);for(let e of n.querySelectorAll(`[data-mode]`)){let t=document.createElement(`span`);t.textContent=e.lastChild.textContent,e.lastChild.replaceWith(t)}for(let e of[`passbook`,`playroom`,`skyNote`,`detail`,`all`,`library`,`settings`,`letter`,`surprise`,`package`])document.getElementById(e).classList.add(`wl-sheet`);return t}document.documentElement.hasAttribute(`data-winter-ended`)||Q_();function Q_(){let e=e=>document.getElementById(e),t=e=>Array.from(document.querySelectorAll(e)),n={to:`屏幕前的你`,greeting:`很高兴，这一年有你。

愿新的一年，你有喜欢的事可做，有想见的人可见。下雪的时候，记得一起去踩第一行脚印。`,from:`陪你看雪的人`};f?.config&&Object.assign(n,f.config);let r=`winter-letters-v1`+p,i={...n};try{Object.assign(i,JSON.parse(localStorage.getItem(r)))}catch{}let a=0,o,s,c,l;function u(t){e(`message`).textContent=t,e(`message`).style.opacity=1,clearTimeout(s),s=setTimeout(()=>e(`message`).style.opacity=0,3200)}function d(n){for(let e of t(`dialog[open]`))e.id!==n&&e.close();e(n).open||e(n).showModal()}for(let e of t(`[data-close]`))e.onclick=()=>e.closest(`dialog`).close();for(let e of t(`dialog`))e.addEventListener(`click`,t=>{(t.target===e||t.target.classList.contains(`detailBox`))&&e.close()});let m=jn({openPanel:d,greeting:()=>i.to,resetTree:()=>{x(0),o?.front()}}),{cards:h,view:g}=m;function _(){e(`recipient`).textContent=`致 `+i.to,e(`bodytext`).textContent=i.greeting,e(`signature`).textContent=`—— `+i.from}_(),e(`script`).textContent=`Merry Christmas`,e(`blessing`).textContent=`愿第一场雪，落在你掌心`,e(`mail`).onclick=()=>{d(`letter`),I(5)},e(`edit`).onclick=()=>{for(let t of Object.keys(n))e(t).value=i[t];d(`settings`)};function v(){try{localStorage.setItem(r,JSON.stringify(i))}catch{u(`浏览器禁止存储，祝福仅本次有效`)}_(),d(`letter`)}e(`reset`).onclick=()=>{i={...n},v()};function y(){for(let t of Object.keys(n))i[t]=e(t).value.trim()||n[t];v()}e(`custom`).onsubmit=e=>{e.preventDefault(),y()},Ut({gallery:m,openPanel:d,letter:()=>i,save:y}),f?.error&&u(`无法读取礼物包，已打开默认版`);let b=t(`[data-mode]`);function x(t){a===2&&m.deactivate(),c?.cancel(),l?.reset(),a=t,document.body.dataset.scene=t,b.forEach((e,n)=>e.setAttribute(`aria-pressed`,n===t));let n=matchMedia(`(pointer:coarse)`).matches;e(`tip`).textContent=[n?`滑动转树　·　轻触照片`:`拖动旋转　·　悬停照片，看她动起来`,n?`滑动相册　·　轻触查看`:`左右拖动星轨　·　点击查看照片`,`点亮夜空，许一个心愿`,`轻点烟花　·　转动水晶球`][t],o?.set(t),I(t+2)}b.forEach((e,t)=>e.onclick=()=>x(t)),x(0),e(`fire`).onclick=()=>{e(`letter`).close(),x(2);for(let e=0;e<8;e++)setTimeout(()=>{a===2&&!document.querySelector(`dialog[open]`)&&(o?.burst(innerWidth*[.18,.78,.5,.13,.71,.35,.85,.52][e],innerHeight*(.21+e%3*.18)),I(e))},700+e*390)};function S(t,n,r){let i=e(t);i.setAttribute(`aria-pressed`,n),i.title=r,i.setAttribute(`aria-label`,r)}e(`sound`).onclick=async()=>{try{let e=await P();S(`sound`,e,e?`暂停音乐`:`播放音乐`),document.body.classList.contains(`showing`)||u(e?`正在播放 · 雪夜音乐盒`:`音乐已暂停`)}catch{u(`此浏览器未能启动音频`)}},document.fullscreenEnabled||(e(`screen`).hidden=!0),e(`screen`).onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{u(`当前浏览器无法进入全屏`)}},document.onfullscreenchange=()=>S(`screen`,!!document.fullscreenElement,document.fullscreenElement?`退出全屏`:`全屏`);function C(t){e(`detail`).open?m.advance(t):document.querySelector(`dialog[open]`)||o?.turn(t)}window.addEventListener(`keydown`,t=>{o?.dream.active&&!e(`detail`).open||document.body.classList.contains(`showing`)||(t.key===`ArrowRight`&&C(1),t.key===`ArrowLeft`&&C(-1),t.key===`Escape`&&!document.querySelector(`dialog[open]`)&&a&&x(0))});let w=e(`cam`).querySelector(`video`),T=``;function E(){let t=e(`cam`);if(t.hidden)return;let n=o?.dream.active,r=n?e(`dreamLayer`).classList.contains(`nebula`):a===1,i=r?`挥手换照片 · 捏指查看`:n?`挥手换造型 · 捏指放烟花`:a===2?`挥手选照片 · 捏指查看`:`挥手转树 · 捏指拆礼物`,s=T===`已识别`;t.classList.toggle(`tracking`,s),e(`camHint`).textContent=s?i:T,e(`camGuide`).textContent=s?r?`握拳返回`:n||a===0?`张掌停留看照片`:`握拳回到圣诞树`:T.includes(`画面`)?i:`手势只在本机识别`}let D=new MutationObserver(E);D.observe(document.body,{attributeFilter:[`data-scene`,`class`]});let O=0;function k(t,n){if(!o||e(`cam`).hidden||document.body.classList.contains(`showing`))return;let r=t===`next`?1:t===`prev`?-1:0;if(e(`detail`).open)r&&m.advance(r),(t===`close`||t===`pinch`)&&e(`detail`).close();else if(e(`surprise`).open)t===`pinch`&&e(`again`).click(),t===`close`&&e(`surprise`).close();else if(!document.querySelector(`dialog[open]`)){if(o.dream.active)return o.dream.gesture(t,n);t!==`track`&&(t===`open`&&a!==1&&x(1),t===`close`&&a!==0&&x(0),r&&(a===2?(O=(O+r+8)%8,m.play(O)):o.turn(r)),t===`pinch`&&(a===1?g(o.nearest()):a===2?(m.deactivate(),g(O)):e(`unwrap`).click()))}}function A(){q_(w),e(`cam`).hidden=!0,document.body.classList.remove(`usingHands`),e(`cam`).classList.remove(`tracking`),T=``,S(`hands`,!1,`开启手势`)}e(`camOff`).onclick=A;for(let[t,n]of[[`detail`,`挥手翻页 · 握拳返回`],[`surprise`,`捏指继续 · 握拳返回`]]){let r=document.createElement(`button`);r.className=`dialogHand`,r.type=`button`,r.innerHTML=n+`<span>关闭手势</span>`,r.onclick=A,e(t).append(r)}e(`hands`).onclick=async()=>{if(!e(`cam`).hidden)A();else{e(`cam`).hidden=!1,document.body.classList.add(`usingHands`),S(`hands`,!0,`关闭手势`);try{await X_(w,k,e=>{T=e,E(),/断开|中断/.test(e)&&(A(),u(e))})}catch(e){A(),u(e.message)}}},window.addEventListener(`pagehide`,A);try{Z_(),o=F_(e(`sky`),h,{name:()=>i.to,camOff:A,notice:u,cards:h}),D.observe(e(`dreamLayer`),{attributeFilter:[`class`]}),c=jt({stage:o,openPanel:d,letter:()=>i}),l=st({stage:o,openPanel:d,change:x,notice:u,gifts:c,camOff:A}),In({stage:o,gallery:m,change:x,currentMode:()=>a,who:()=>i.to,camOff:A})}catch(t){console.error(t),document.body.classList.remove(`dream`),e(`portraits`).hidden=!0,e(`sky`).hidden=!0,e(`tip`).textContent=`WebGL 不可用，可打开相册与来信`,d(`all`)}e(`loading`).style.opacity=`0`,setTimeout(()=>e(`loading`).remove(),550),window.addEventListener(`winterclose`,()=>{D.disconnect(),A(),document.body.classList.contains(`showing`)&&e(`playShow`).click(),c?.cancel(),l?.reset(),l?.stop(),m.deactivate(),F(),o?.dispose()},{once:!0})}