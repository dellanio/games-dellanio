import{t as e}from"./rolldown-runtime-P3Pd_6ND.js";var t=e({createGarden:()=>r,gardenAction:()=>i,mount:()=>s}),n=[{name:`Flor rosa`,light:`#e8969c`,dark:`#c85f71`},{name:`Flor coral`,light:`#f0a68a`,dark:`#d56f52`},{name:`Flor amarela`,light:`#f9d385`,dark:`#dbad4f`},{name:`Flor lilás`,light:`#bfafdc`,dark:`#9c85c0`},{name:`Flor azul`,light:`#9ad0da`,dark:`#5599b4`}];function r(e=1){let t={1:3,2:4,3:5}[e]||3;return{flowers:n.slice(0,t).map((e,t)=>({...e,id:t,open:!1,watered:!1})),wind:!1,tool:`touch`}}function i(e,t){switch(t?.type){case`water`:return{...e,tool:e.tool===`water`?`touch`:`water`};case`wind`:return{...e,wind:!e.wind};case`flower`:return!Number.isInteger(t.index)||!e.flowers[t.index]?e:{...e,flowers:e.flowers.map((n,r)=>r===t.index?e.tool===`water`?{...n,open:!0,watered:!0}:{...n,open:!n.open}:n)};default:return e}}var a=`<svg viewBox="0 0 90 70" aria-hidden="true"><path d="M20 26Q-1 20 7 41Q10 53 25 47" fill="none" stroke="#467f93" stroke-width="7"/><path d="M54 32 77 16l4 9L63 46Z" fill="#79b8c8" stroke="#467f93" stroke-width="3"/><ellipse cx="80" cy="20" rx="8" ry="6" fill="#94ccda" stroke="#467f93" stroke-width="2"/><rect x="20" y="22" width="44" height="40" rx="12" fill="#79b8c8" stroke="#467f93" stroke-width="3"/><ellipse cx="42" cy="23" rx="18" ry="5" fill="#bddee1" stroke="#467f93" stroke-width="2"/></svg>`,o=`<svg viewBox="0 0 90 88" aria-hidden="true"><path d="M45 82V43" stroke="#966d46" stroke-width="6" stroke-linecap="round"/><g class="pinwheel" fill="#f1ca73" stroke="#c39147" stroke-width="2"><path d="M45 43Q36 24 15 35L13 11Q43 9 45 43Z"/><path d="M45 43Q64 34 53 13L77 11Q79 41 45 43Z"/><path d="M45 43Q54 62 75 51L77 75Q47 77 45 43Z"/><path d="M45 43Q26 52 37 73L13 75Q11 45 45 43Z"/></g><circle cx="45" cy="43" r="5" fill="#996b47"/></svg>`;function s(e,t){let n=r(t?.level),s=document.createElement(`section`);s.className=`game-jardim`,s.dataset.motion=t?.settings?.motion===!0?`on`:`off`,s.innerHTML=`
    <div class="garden-intro"><p>Toque nas flores, regue ou deixe o vento soprar. Brinque no seu ritmo.</p></div>
    <div class="garden-scene">
      <div class="garden-cloud" aria-hidden="true"></div><div class="garden-hills" aria-hidden="true"></div>
      <div class="garden-flowers" role="group" aria-label="Flores do jardim"></div>
      <div class="garden-ground" aria-hidden="true"></div>
    </div>
    <div class="garden-tools" role="group" aria-label="O que você quer fazer?">
      <button type="button" class="garden-tool" data-tool="water" aria-pressed="false">${a}<span>Regar</span></button>
      <button type="button" class="garden-tool" data-tool="wind" aria-pressed="false">${o}<span>Vento</span></button>
      <button type="button" class="garden-reset">Recomeçar jardim</button>
    </div>`,e.replaceChildren(s);let c=s.querySelector(`.garden-flowers`),l=n.flowers.map((e,r)=>{let a=document.createElement(`button`);return a.type=`button`,a.className=`garden-flower`,a.innerHTML=function(e){let t=`evolui-flor-`+e.id;return`<svg viewBox="0 0 120 150" class="garden-flower-art" aria-hidden="true">
    <defs><linearGradient id="${t}" x2="0" y2="1"><stop stop-color="${e.light}"/><stop offset="1" stop-color="${e.dark}"/></linearGradient></defs>
    <ellipse class="soil-shadow" cx="60" cy="140" rx="34" ry="6"/>
    <path d="M60 139Q60 96 60 69" stroke="#507a4c" stroke-width="8" fill="none" stroke-linecap="round"/>
    <path d="M60 118Q23 121 17 89Q47 87 60 118" fill="#658e56" stroke="#437648" stroke-width="2"/>
    <path d="M60 112Q69 87 106 85Q101 117 60 112" fill="#86a866" stroke="#437648" stroke-width="2"/>
    <path d="M58 108Q39 100 25 96M63 109Q84 98 99 91" fill="none" stroke="#447247" opacity=".75" stroke-width="1.5"/>
    <g class="flower-closed" fill="url(#${t})" stroke="${e.dark}" stroke-width="1.8">
      <path d="M60 80C38 77 25 57 34 34Q43 23 60 35Q77 23 86 34C95 57 82 77 60 80"/>
      <path d="M60 80Q54 42 70 32" fill="none" stroke="${e.dark}" opacity=".5"/>
    </g>
    <g class="flower-open" fill="url(#${t})" stroke="${e.dark}" stroke-width="1.5">
      <ellipse cx="60" cy="41" rx="15" ry="24"/>
      <ellipse cx="81" cy="56" rx="15" ry="24" transform="rotate(66 81 56)"/>
      <ellipse cx="73" cy="80" rx="15" ry="20" transform="rotate(143 73 80)"/>
      <ellipse cx="47" cy="80" rx="15" ry="20" transform="rotate(35 47 80)"/>
      <ellipse cx="39" cy="56" rx="15" ry="24" transform="rotate(-66 39 56)"/>
      <circle cx="60" cy="61" r="16" fill="#f9d98b" stroke="#d7a653"/>
      <circle cx="55" cy="56" r="2.4" fill="#c08b35"/><circle cx="65" cy="63" r="2.4" fill="#c08b35"/>
    </g>
    <g class="water-drop" fill="#89c9dc" stroke="#427e99" stroke-width="1.5">
      <path d="M92 33q-9 13-5 18a7 7 0 0 0 12-4q0-5-7-14z"/>
      <path d="M22 67q-7 9-4 14a6 6 0 0 0 10-3q0-4-6-11z"/>
    </g>
  </svg>`}(e)+`<span class="garden-flower-name">${e.name}</span>`,a.addEventListener(`click`,()=>{n=i(n,{type:`flower`,index:r});let e=n.flowers[r];f(),t?.feedback?.(n.tool===`water`?`${e.name} recebeu água.`:e.open?`${e.name} desabrochou!`:`${e.name} fechou. Você pode tocar novamente.`)}),c.append(a),a}),u=s.querySelector(`[data-tool="water"]`),d=s.querySelector(`[data-tool="wind"]`);function f(){for(let e=0;e<l.length;e++){let t=n.flowers[e],r=l[e];r.classList.toggle(`is-open`,t.open),r.classList.toggle(`is-watered`,t.watered),r.setAttribute(`aria-label`,`${t.name} ${t.open?`aberta`:`fechada`}; ${n.tool===`water`?`regar`:`tocar`}`)}u.setAttribute(`aria-pressed`,String(n.tool===`water`)),d.setAttribute(`aria-pressed`,String(n.wind)),s.classList.toggle(`garden-wind`,n.wind)}return u.addEventListener(`click`,()=>{n=i(n,{type:`water`}),f(),t?.feedback?.(n.tool===`water`?`Regador escolhido. Toque em uma flor.`:`Você pode tocar nas flores livremente.`)}),d.addEventListener(`click`,()=>{n=i(n,{type:`wind`}),f(),t?.feedback?.(n.wind?`Uma brisa chegou ao jardim.`:`O vento parou.`)}),s.querySelector(`.garden-reset`).addEventListener(`click`,()=>{n=r(t?.level),f(),t?.feedback?.(`O jardim está pronto para brincar de novo.`)}),f(),t?.feedback?.(`Escolha qualquer flor.`),()=>s.remove()}export{i as n,t as r,r as t};