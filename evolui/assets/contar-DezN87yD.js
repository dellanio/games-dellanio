import{C as f,S as ue,_ as n,gt as r,rt as i,t as a}from"./three.module-CSGN_g5t.js";import{t as o}from"./kit-ChW03d9J.js";import{i as s,n as c,r as l,t as u}from"./birds-B-rsKW4R.js";var d=[[[1],[2],[3]],[[1,2],[2,2],[3,2]],[[2,1,3],[3,2,3],[4,3,2]]];function e(e,t,n,r,i){let a=n?74:26;return{furniture:e,pair:t,flipped:n,model:r,order:i,targets:[{name:`em cima `+e,x:a,y:34,clue:`Procure o círculo sobre a madeira.`},{name:`embaixo `+e,x:a,y:74,clue:`Procure o círculo que fica na sombra do móvel.`},{name:`entre `+t,x:100-a,y:74,clue:`Deixe um objeto de cada lado do tatu.`}]}}var p=[e(`do banco`,`os vasos`,!1,!0,[1,0]),e(`do banco`,`os vasos`,!0,!0,[2,0,1]),e(`da mesa`,`as lanternas`,!1,!1,[0,2,1])],m={want:`Quero`,stop:`Não quero`,help:`Quero ajuda com`},h={ball:`a bola`,book:`o livro`,kite:`a pipa`},g=[[[1,0],[2,1],[3,1],[3,0]],[[3,5],[4,2],[2,6],[6,3]],[[7,5],[5,8],[9,4],[6,9]]],_=[[[1,3,[2]],[1,4,[3]],[1,5,[4]]],[[1,5,[2]],[3,5,[1]],[5,5,[3]]],[[3,4,[1,3]],[1,5,[1,2]],[6,5,[2,4]],[8,5,[1,3]]]],v=[[{item:`A pera`,price:1,stock:[3,0,0]},{item:`O tomate`,price:3,stock:[4,0,0]},{item:`O pão`,price:5,stock:[6,0,0]}],[{item:`A cenoura`,price:4,stock:[3,3,0]},{item:`O milho`,price:7,stock:[3,3,0]},{item:`A melancia`,price:8,stock:[4,3,0]}],[{item:`O pão`,price:5,stock:[3,3,1]},{item:`A cesta`,price:10,stock:[3,4,2]}]],y=[1,2,5];function b(e,t){let n=[0,0,0];return{paid:n,get sum(){return n.reduce((e,t,n)=>e+t*y[n],0)},get difference(){return this.sum-e},move(e,r){n[e]+r>=0&&n[e]+r<=t[e]&&(n[e]+=r)}}}var x=[[{name:`O teatrinho`,start:60,target:180,actor:`capi`},{name:`O circo das aves`,start:240,target:420,actor:`bird`}],[{name:`O teatro do tatu`,start:150,target:210,actor:`tatu`},{name:`O show de mágica`,start:450,target:360,actor:`bunny`}],[{name:`O baile das estrelas`,start:705,target:15,actor:`star`},{name:`O desfile das flores`,start:600,target:645,actor:`flower`}]],S=(e,t)=>(Math.round(e/t)*t%720+720)%720,C=e=>({hour:e/2,minute:e%60*6}),w=e=>(Math.floor(e/60)||12)+`:`+String(e%60).padStart(2,`0`),T=0x995630,E=0xe7a354,D=4360026,O=8436313,k=0xffc641,A=0xde5039,j=3482166,M=0xfff5da,N=[-1,1],P=e=>Math.sin(Math.PI*e);function F({set:e,w:t,h:n,oval:r,block:i,group:a},o){let s=Math.min(t/620,n/320);r(e,0xffdc76,t*.76,n*.17,-620,66*s);for(let i of[.26,.61]){let o=a(e,t*i,n*.14,-550,s);r(o,0xfffcf2,0,0,0,98,23,24),r(o,0xfffcf2,-12,-10,0,39,37,34),r(o,0xfffcf2,16,-6,0,31,26,25)}for(let o of N){let c=o<0?0:t;r(e,0x9fc98d,c,n*.9,-490,t*1.45,n,60);let l=a(e,c+o*8,n*.48,-350,s);i(l,T,0,20,0,87,380,90).rotation.z=o*.08;for(let e=0;e<6;e++){let t=-o*(e*30);r(l,[D,6465113,O][e%3],t,-55-e*26,e*3,124,118,72),r(l,0xf28546,t,-33-e*26,42,19)}for(let i=0;i<5;i++)r(e,i%2?D:5741681,c-o*i*t*.066,n*(.77+.02*i),-240,t*.24,n*(.44-i%3*.04),65)}r(e,0xa6cf67,t/2,n*1.12,-180,t*1.8,n*(o?1.06:.68),50);for(let i=0;i<14;i++){let a=(i+.4)*t/14,o=n*(.92+.03*Math.sin(i*5));for(let t of N)r(e,D,a+t*4*s,o,-110,6*s,16*s,6*s).rotation.z=t*-.65;if(i%3==0){for(let t=0;t<5;t++)r(e,M,a+6*s*Math.sin(t*1.257),o-s*(10+6*Math.cos(t*1.257)),-100,8*s);r(e,k,a,o-10*s,-94,7*s)}}}function I(e){let{area:t,center:n,set:r,oval:i,block:a,ring:o,cone:s,group:c,w:u,move:d}=e;F(e,!1);let f=[];for(let e of t.querySelectorAll(`.ct-perch`)){let[,t,o]=n(e);a(r,T,u/2,t+.38*o,-65,u*1.2,.115*o,54);for(let e of N)for(let n=0;n<3;n++)i(r,n===1?D:O,u*(.5+e*(.45-.02*n)),t+o*(.27+.08*n),-29,o*.24,o*.1,o*.1).rotation.z=e*(.6-n*.6)}return t.querySelectorAll(`.ct-bird`).forEach((e,t)=>{let[a,u,d]=n(e),p=c(r,a,u,0,d/106),[,m,h,g]=l[t];i(p,9523245,0,30,0,94,34,62);for(let e=0;e<3;e++){let t=o(p,[0xb96933,0xe89c4f,0xf6bd6b][e],0,38-7*e,0,76+12*e,62,53);t.rotation.x=1.25}for(let e=-3;e<=3;e++)i(p,0xffd895,e*10,41-e*e*.6,31,4,8,3).rotation.z=-.65;let _=c(p,0,e.hasAttribute(`aria-disabled`)?-5:0,0);_.rotation.y=t%2?.24:-.24,i(_,m,0,-2,0,72,70,59),i(_,M,0,14,14,55,37,29);let v=[];for(let e of N)v.push(i(_,h,e*32,8,2,22,40,33)),i(_,j,e*14,-10,27,10,13,8),i(_,0xffffff,e*14-1,-12,31,3.6),i(_,0xff9880,e*22,-1,22,10,5,6),i(_,g,e*5,-38,0,10,21,11).rotation.z=-e*.45;s(_,0xffa52c,0,-1,35,18,19,13).rotation.x=1.75,f.push({bird:_,wings:v,b:e})}),e=>{if(!e?.matches(`.ct-answer,.ct-bird`))return;let t=f.filter(t=>t.b===e||e.classList.contains(`ct-correct`));t.length&&d(e=>{for(let{bird:n,wings:r}of t)n.position.y=5+10*P(e),n.rotation.z=.15*Math.sin(e*2*Math.PI),r.forEach((t,n)=>t.rotation.z=(n?1:-1)*P(e)*1.25)})}}function L({group:e,oval:t},n){let r=e(n,0,0,50);t(r,9853297,-40,6,0,57,13,13).rotation.z=.28;for(let e of[-27,20])for(let n of[-13,13])t(r,0xb16e51,e,21,n,18,22,14);t(r,7950700,-5,-3,0,88,59,58);for(let e=-2;e<=2;e++){let n=1-e*e*.05;t(r,e%2?0xbc80a1:0xd09ab3,e*14-6,-5,0,18,61*n,62*n);for(let i=-1;i<2;i++)t(r,0xf4c6b6,e*14-6,i*9-6,31*n,4)}let i=e(r,37,0,9);t(i,0xf2ac71,0,0,0,49,44,44);for(let e of N)t(i,0xb56850,-9,-21,e*12,15,29,11).rotation.z=.42,t(i,0xffb4ac,-8,-23,e*12+4,8,20,6).rotation.z=.42;return t(i,0xffce92,19,8,3,38,22,31),t(i,j,36,4,4,12),t(i,j,4,-5,21,9,11,7),t(i,0xffffff,5,-7,25,3),t(i,0xf08169,-6,4,20,10,6,4),i.rotation.y=-.38,r}function ee(e){let{area:t,set:n,w:r,group:i,oval:a,block:o,drum:s,ring:c,ctx:l,move:u,center:d}=e;F(e,!0);let f=r/720,m=p[l.level-1],h=l.level===3,[g,_,v]=[...t.querySelectorAll(`.ct-spot`)].map(d),y=i(n,g[0],g[1]+55*f,0,f);a(y,7642958,0,134,-53,343,40,12);for(let e of N)o(y,2653817,e*118,68,0,28,140,34).rotation.z=.05*e,h||o(y,3307379,e*116,-33,-55,20,122,19);if(!h)for(let e=0;e<2;e++)o(y,e?E:0xe07f3e,0,-88+e*40,-42,294,37,15);let b=o(y,h?0xb26c45:0xb66132,0,10,0,322,25,72);b.rotation.x=.27,o(y,0xf9b960,0,0,16,326,17,81).rotation.x=.26;for(let e of N){let t=i(n,v[0]+e*111*f,_[1],0,f);if(a(t,7707464,0,52,-60,112,27,9),h){c(t,j,0,-79,0,35,43,40),o(t,0xffce56,0,-9,0,68,99,58);for(let e of N)o(t,T,e*31,-9,24,9,106,8);for(let e of[-60,40])o(t,A,0,e,0,87,21,74);a(t,M,0,-10,32,31,51,13)}else{s(t,0xcd6143,0,8,0,88,88,88).rotation.x=.15,s(t,0xf6905c,0,-32,0,102,23,102).rotation.x=.15;for(let e=-2;e<=2;e++)a(t,e%2?D:O,e*14,-66+Math.abs(e)*7,0,27,80,22).rotation.z=-.47*e;for(let e of[-1,1])a(t,k,e*17,-87+e*8,22,24)}}let x=t.querySelector(`.ct-pet`),[S,C]=[g,_,v][m.order[e.index]],w=i(n,S,C+10*f,85,f);a(w,6832435,0,31,-20,116,11,12);let I=L(e,w);return w.visible=!x.hidden,e=>{e?.matches(`.ct-spot`)&&!x.hidden&&(w.visible=!0,u(e=>{I.position.y=24*P(e),I.rotation.y=-.62*(1-e),I.rotation.z=.09*Math.sin(e*2*Math.PI)}))}}function te({oval:e,block:t,drum:n,cone:r,ring:i},a,o){let s=()=>{t(a,T,3,-31,0,6,23,6).rotation.z=-.25,e(a,D,-9,-36,0,27,12,12).rotation.z=-.5};if(o===`A pera`)e(a,0xbdd53c,0,9,0,66,59,64),e(a,0xbdd53c,0,-10,0,42,48,44),s();else if(o===`O tomate`){for(let t=0;t<6;t++){let n=t*Math.PI/3;e(a,A,15*Math.cos(n),5,15*Math.sin(n),54,65,54),e(a,D,13*Math.cos(n),-25,13*Math.sin(n),36,7,17).rotation.y=-n}t(a,D,0,-32,0,6,17,6)}else if(o===`O pão`){e(a,0xd77b2c,0,8,0,115,60,64);for(let t=-1;t<2;t++)e(a,0xffce7c,t*24,-8,17,11,30,23).rotation.z=-.48}else if(o===`A cenoura`){r(a,0xff7e1c,0,7,0,42,79,42).rotation.x=Math.PI;for(let t=-1;t<2;t++)e(a,t?O:D,t*8,-40,0,14,33,15).rotation.z=-t*.55;a.rotation.z=-.64}else if(o===`O milho`){e(a,k,0,0,0,41,90,41);for(let t=-3;t<=3;t++)for(let n=-1;n<=1;n++)e(a,0xffdc4e,n*11,t*10,17-3*n*n-t*t*.65,11,10,11);for(let t of N)e(a,t===1?D:O,t*16,17,15,21,65,20).rotation.z=-t*.47;a.rotation.z=-.48}else if(o===`A melancia`){e(a,D,0,0,0,103,82,82);for(let e=-2;e<=2;e++)i(a,9881413,19*e,0,0,97-e*e*7,97-e*e*7,53).rotation.y=1.57}else{i(a,T,0,-7,0,79,85,42);for(let t=-1;t<=1;t++)e(a,[D,A,k][t+1],t*26,-9+Math.abs(t)*6,7,39);n(a,E,0,20,0,99,43,83);for(let e=0;e<3;e++)i(a,T,0,6+e*13,0,103-e*6,95-e*5,53).rotation.x=1.48}}function R(e){let{area:t,w:n,h:r,set:i,ctx:a,board:o,group:s,block:c,oval:l,ring:u,drum:d,move:f}=e,p=e.index,m=Math.min(n/370,r/180);for(let e of N){let t=s(i,n*(.5+e*.43),r*.54,-165,m);c(t,T,0,0,-29,18,156,24);for(let e of[-20,26]){c(t,E,0,e,0,97,16,54);for(let n=-1;n<=1;n++)l(t,e<0?0xef9c30:D,n*26,e-18,-1,28)}}c(i,0xb9693d,n/2,r*.96,-48,n*1.25,r*.34,100).rotation.x=.36,c(i,E,n/2,r*.82,0,n*1.25,r*.19,76).rotation.x=.39;for(let e=0;e<15;e++){let t=(e+.5)*n/15,r=e%2?M:A;c(i,r,t,6,56,n/14.3,39,31).rotation.x=.42,l(i,r,t,22,68,n/15,24,11)}c(i,8800312,n/2,r*.966,14,n*1.1,9,11),c(i,3571312,n*.7,r*.79,44,119*m,10*m,62*m).rotation.x=.42,c(i,6926220,n*.7,r*.774,44,109*m,8*m,54*m).rotation.x=.42;let h=s(i,.36*n,r*.76,45,m);d(h,1864812,0,0,0,124,13,89).rotation.x=.19,d(h,M,0,-6,0,121,7,86).rotation.x=.19;let g=s(i,.36*n,r*.47,55,m);te(e,g,v[a.level-1][p].item),g.rotation.y=-.32;let _=s(i,.7*n,r*.72,81,m);function y(){_.clear();let e=[...o.querySelectorAll(`[data-return]`)];e.forEach((t,n)=>{let r=Number(t.dataset.return),i=s(_,(n%3-(Math.min(3,e.length)-1)/2)*29,-Math.floor(n/3)*8,0);r===0?(d(i,0xdf8218,0,0,0,31,7,31).rotation.x=.31,d(i,k,0,-4,0,30,3,30).rotation.x=.31):c(i,r===1?5421223:0xb28adc,0,0,0,29,6,38).rotation.x=.33})}return y(),e=>{if(e?.matches(`.ct-turn`)){let e=g.rotation.y,t=e<0?.38:-.32;f(n=>g.rotation.y=e+(t-e)*n+.68*P(n))}else if(e?.matches(`[data-token],[data-return],.ct-other`)){y();let t=_.children.at(-1),n=t?.position.y;f(i=>{t&&e.matches(`[data-token]`)&&(t.position.y=n+19*P(i)),g.position.y=-r*.47+5*P(i)})}}}function z(e,t,s,c){let l,u=[`ninhos`,`tatu`,`quitanda`].includes(t.id)?function(e){let t=document.createElement(`canvas`);t.setAttribute(`aria-hidden`,`true`);let s;try{let e=t.getContext(`webgl2`,{antialias:!0,alpha:!0});if(!e)return;s=new a({canvas:t,context:e,alpha:!0,antialias:!0})}catch{return}let c=new Map,l=new Map,u=new i(0,1,0,-1,1,4e3);u.position.z=2e3;let d=new r,p=new ue,m=new n(0xfff0d8,2.05),h=new n(0xffefd4,1.6);m.position.set(-4,7,5),h.position.set(3,4,-4),d.add(new f(0xfffbf6,0xffdbca,1.8),m,h,p);let g=o(c,l),_,v,y,b,x,S,C,w,T=matchMedia(`(prefers-reduced-motion: reduce)`);function E(){!S&&!x&&s.render(d,u)}function D(){cancelAnimationFrame(b),C?.(1),C=null}function O(t){D(),C=t;let n=performance.now();function r(i){let a=e.settings.animate&&!T.matches?Math.min(1,Math.max(0,i-n)/450):1;t(a),E(),a<1?b=requestAnimationFrame(r):C=null}r(n)}function k(){if(S||!v.isConnected)return;D();let t=v.getBoundingClientRect(),n=t.width,r=t.height;if(!n||!r)return;s.setPixelRatio(Math.min(2,devicePixelRatio)),s.setSize(n,r,!1),u.right=n,u.bottom=-r,u.updateProjectionMatrix(),p.clear();let i=e=>{let n=e.getBoundingClientRect();return[n.left-t.left+n.width/2,n.top-t.top+n.height/2,Math.min(n.width,n.height)]};w={ninhos:I,tatu:ee,quitanda:R}[e.id]({...g,w:n,h:r,board:y,area:v,center:i,ctx:e,set:p,move:O,index:_}),E()}let A=new ResizeObserver(k);function j(e){!S&&!x&&w?.(e.target.closest(`button`))}function M(){D(),A.disconnect(),y?.parentNode?.removeEventListener(`click`,j),v?.classList.remove(`ct-3d`),t.remove()}function N(){if(!S){S=!0,M();for(let e of[...c.values(),...l.values()])e.dispose();s.dispose(),s.forceContextLoss()}}return t.addEventListener(`webglcontextlost`,N,{once:!0}),e.signal.addEventListener(`abort`,N,{once:!0}),e.onPause(e=>{x=e,D(),!x&&v&&E()}),(e,n)=>{S||(M(),_=n,y=e,v=y.querySelector(`.ct-grove,.ct-tatu-scene,.ct-counter`),v.classList.add(`ct-3d`),v.append(t),y.parentNode.addEventListener(`click`,j),k(),A.observe(v))}}(t):null;function d(n){let r=!1;e.innerHTML=`<section class="ct ct-${t.id}" data-tier="${t.level}">
      <div class="ct-top"><h3 tabindex="-1"></h3>
        <span class="ct-round">Rodada ${n+1}/${s.length}</span></div>
      <div class="ct-game"></div>
      <div class="ct-after" hidden></div>
    </section>`;let i=e.querySelector(`h3`),a=e.querySelector(`.ct-game`),o=e.querySelector(`.ct-after`),f=n+1===s.length,p=()=>f?t.complete(o.dataset.message):d(n+1);l=null,c(s[n],{board:a,title:i,done:function(e,n){if(r)return;if(r=!0,a.querySelectorAll(`button`).forEach(e=>e.disabled=!0),l=()=>t.feedback(e),o.dataset.message=e,f&&!n)return p();t.feedback(e),o.innerHTML=`
        ${n?`<button type="button" class="ct-btn ct-other">Pagar de outro jeito</button>`:``}
        <button type="button" class="ct-btn ct-primary">${f?`Concluir`:`Próxima rodada`}</button>`,o.hidden=!1,n&&(o.querySelector(`.ct-other`).onclick=()=>{r=!1,o.hidden=!0,n()});let i=o.querySelector(`.ct-primary`);i.onclick=()=>{o.hidden=!0,p()},i.focus({preventScroll:!0})},index:n,get won(){return r},hint(e){l=e},say(e){t.feedback(e)}}),u?.(a,n),n>0&&i.focus({preventScroll:!0})}t.hint(()=>l?.()),d(0)}var B=(e,t=`0 0 64 64`,n=``)=>`<svg aria-hidden="true" focusable="false" class="${n}" viewBox="${t}">${e}</svg>`,V=e=>B(`<use href="#ct-${e}"/>`),H=e=>Array.from({length:e},(e,t)=>t);function U(e){return`<span class="ct-dots" aria-hidden="true">${`<i></i>`.repeat(e)}</span>`}function W(e){e.classList.add(`ct-highlight`),e.focus({preventScroll:!0})}var G=`<svg class="ct-defs" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
<defs>
<linearGradient id="ct-shell" x2=".2" y2="1"><stop stop-color="#caa0ac"/><stop offset=".46" stop-color="#a7798c"/><stop offset="1" stop-color="#745972"/></linearGradient>
<linearGradient id="ct-fur" x2=".2" y2="1"><stop stop-color="#ffdeac"/><stop offset="1" stop-color="#d7875a"/></linearGradient>
<linearGradient id="ct-sky" x2="0" y2="1"><stop stop-color="#9ed8df"/><stop offset="1" stop-color="#fff9ce"/></linearGradient>
<linearGradient id="ct-grass" x2=".1" y2="1"><stop stop-color="#b8ce79"/><stop offset=".5" stop-color="#cde193"/><stop offset="1" stop-color="#91ba73"/></linearGradient>
<linearGradient id="ct-board" x2=".1" y2="1"><stop stop-color="#fbd68d"/><stop offset=".6" stop-color="#eab271"/><stop offset="1" stop-color="#d89452"/></linearGradient>
<linearGradient id="ct-clay" x1="0" x2="1" y2=".2"><stop stop-color="#ce6244"/><stop offset=".32" stop-color="#ffac78"/><stop offset=".68" stop-color="#ed825a"/><stop offset="1" stop-color="#bb563c"/></linearGradient>
<linearGradient id="ct-leaf" x2=".1" y2="1"><stop stop-color="#a7ce72"/><stop offset=".5" stop-color="#75ad62"/><stop offset="1" stop-color="#3c8160"/></linearGradient>
<linearGradient id="ct-mint" x2=".4" y2="1"><stop stop-color="#a7d183"/><stop offset="1" stop-color="#569370"/></linearGradient>
<pattern id="ct-pulp" width="76" height="64" patternUnits="userSpaceOnUse"><g stroke-linecap="round" fill="none"><path d="M6 4l3 1M1 37l3-1M31 15l3-1M40 51l2 2M66 21l3-1M54 62l1-1M23 52l2-1M74 55h1M57 10l2 1M44 26l2-1M10 46h2M26 28l4 1M15 17l1-1M33 2h2M70 38l3 1" stroke="#fffffa" opacity=".55" stroke-width="1.6"/><path d="M29 9l2 1M45 3l1-1M22 37l3-1M3 28l2-1M69 47l1 1M28 58h1M8 54l1 1M36 32l3-1M60 15h2M45 19l2 1M54 46l3-2M9 11l1-1M67 60h2M5 62l2-1M2 15l2-1M57 24l2-1M16 49l2-1" stroke="#524026" opacity=".29"/></g></pattern>
<symbol id="ct-tatu" viewBox="0 0 196 132">
<ellipse cx="102" cy="119" rx="73" ry="8" fill="#2f352a" opacity=".18"/>
<g stroke="#634639" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round">
<path d="M58 77Q29 99 6 79Q10 104 61 103Z" fill="#be8790"/>
<path d="M22 89l-3 5M34 88l-1 12M46 85l2 15" fill="none" opacity=".58"/>
<path d="M66 92l-2 19q1 7 13 5q10-1 2-8l4-12M122 93l2 20q2 4 14 1q4-7-4-9l-1-11" fill="#ae6750"/>
<path d="M42 85q5-31 44-28q50 7 56 19q-3 30-49 34Q46 113 42 85Z" fill="url(#ct-fur)"/>
<path d="M52 93l-5 17q-1 12 16 9q13 0 5-9l4-7M102 102l-1 11q1 10 19 6q9-4 0-11l1-12" fill="url(#ct-fur)"/>
<path d="M56 118v-4M63 118v-3M110 119v-4M117 118v-3" stroke-width="2" fill="none"/>
<path d="M36 89C34 47 68 19 100 29Q132 35 138 73Q99 94 54 95Q39 96 36 89Z" fill="url(#ct-shell)"/>
<path d="M57 41Q85 42 87 92M73 31Q103 35 108 86M92 28Q119 37 126 78" stroke="#735066" stroke-width="4.5" fill="none"/>
<path d="M58 46Q80 50 82 86M73 36Q98 41 103 83M92 33Q114 42 121 76" stroke="#efc9c2" stroke-width="4" fill="none" opacity=".67"/>
<path d="M46 70l9-7 7 9-9 6ZM56 55l5-4 5 5-5 4ZM62 82l5-4 4 4-5 4Z" fill="#f7d2b7" opacity=".65" stroke="none"/>
<path d="M138 44Q135 28 151 16Q165 13 156 34L151 46Z" fill="url(#ct-fur)"/>
<path d="M116 57Q102 45 103 25Q108 6 125 23L134 40Q154 36 162 57Q168 74 184 74Q187 91 160 99Q125 107 112 84Q107 71 116 57Z" fill="url(#ct-fur)"/>
<path d="M116 44Q103 24 113 24Q122 27 125 42Z" fill="#d78272" stroke="none"/>
<path d="M128 84Q133 73 151 75Q169 80 179 77Q180 90 159 97Q140 101 128 84" fill="#ffdfb9" stroke="none"/>
<ellipse cx="147" cy="64" rx="5.8" ry="7.8" fill="#392e2b" stroke="none"/>
<circle cx="149" cy="61" r="2.2" fill="white" stroke="none"/>
<ellipse cx="131" cy="76" rx="7.5" ry="4.5" fill="#d6685e" opacity=".75" stroke="none"/>
<path d="M148 82q7 8 15 1" stroke-width="2.9" fill="none"/>
<ellipse cx="183" cy="76" rx="8.8" ry="8" fill="#463537" stroke="none"/>
<ellipse cx="185" cy="73" rx="3" ry="1.8" fill="#fff" opacity=".5" stroke="none"/>
</g>
</symbol>
<g id="ct-cloud"><path d="M6 39q-9-25 24-24Q62-21 88 9Q115 0 126 24Q156 23 152 38Q144 48 80 46Q2 48 6 39Z" fill="#fffbee"/></g>
<g id="ct-plank"><path d="M0 14Q0 3 13 0H32Q45 2 45 14V125H0Z" fill="#ffedc3" stroke="#ebdba3" stroke-width="2"/><path d="M4 65V16Q4 5 15 5H30" stroke-linecap="round" stroke-width="5" fill="none" stroke="#fff8df"/><circle cx="22" cy="38" r="3.7" fill="#bd9666"/></g>
<g id="ct-sprig">
<path d="M0 0Q-2-20-22-29Q-31-11 0 0Z" fill="#447d53"/>
<path d="M-2 0Q-1-30 12-39Q25-17-2 0Z" fill="url(#ct-leaf)"/>
<path d="M1 0Q21-6 26-22Q6-24 1 0Z" fill="#60986a"/>
</g>
<g id="ct-bloom"><g fill="currentColor"><ellipse cy="-16" rx="11.4" ry="17"/><ellipse cy="-16" rx="11.4" ry="17" transform="rotate(72)"/><ellipse cy="-16" rx="11.4" ry="17" transform="rotate(144)"/><ellipse cy="-16" rx="11.4" ry="17" transform="rotate(216)"/><ellipse cy="-16" rx="11.4" ry="17" transform="rotate(288)"/></g>
<circle cy="1" r="12" fill="#b3533a" opacity=".28"/><circle r="10.4" fill="#ffcd58"/><ellipse cx="-2" cy="-3" rx="5" ry="2.4" fill="#fff2bb"/></g>
<g id="ct-pot">
<ellipse cx="0" cy="103" rx="61" ry="12" fill="#617644" opacity=".36"/>
<path d="M-47 20L-35 94Q-30 110 0 107Q33 110 36 94L48 20Z" fill="url(#ct-clay)" stroke="#ad583f" stroke-width="2"/>
<path d="M-44 28L-42 40Q0 48 44 39L46 26Z" fill="#8f453b" opacity=".5"/>
<path d="M-38 60Q-3 68 39 60" fill="none" stroke="#ffd3a0" stroke-width="4"/>
<path d="M-38 70Q-3 78 38 70" fill="none" stroke="#ffd3a0" stroke-width="3"/>
<rect x="-54" y="6" width="108" height="24" rx="8" fill="url(#ct-clay)" stroke="#ae5d43" stroke-width="2"/>
<path d="M-48 14Q-48 11-38 11H39" stroke-linecap="round" stroke="#ffd6a5" stroke-width="4" fill="none" opacity=".85"/>
</g>
<g id="ct-flowerpot">
<path d="M0 6Q-10-65 13-109M-6 7Q-6-36-31-78" stroke="#367c52" stroke-width="6" fill="none"/>
<path d="M6-64Q6-100 44-96Q44-64 6-64ZM-2-12Q-52-11-53-51Q-18-57-2-12" fill="url(#ct-leaf)" stroke="#4a8955" stroke-width="1.5"/>
<path d="M0 6Q5-51 53-54Q49-5 0 6Z" fill="#43845d" stroke="#347950" stroke-width="1.5"/>
<path d="M0 2Q-32-39-6-60Q21-42 0 2Z" fill="#74ad60" stroke="#4a8754" stroke-width="1.5"/>
<path d="M3-1Q14-26 40-44M-9-18Q-21-35-45-43M9-68L36-88" fill="none" stroke="#c7dc86" stroke-width="2.8" stroke-linecap="round" opacity=".7"/>
<use href="#ct-bloom" transform="translate(-31 -78) rotate(20) scale(.69)" color="#fff5df"/>
<use href="#ct-bloom" transform="translate(13 -114) rotate(11) scale(1.06)"/>
<use href="#ct-pot"/>
</g>
<g id="ct-slat">
<rect width="302" height="49" rx="10" y="4" fill="#a6613c"/>
<rect width="302" height="48" rx="10" fill="url(#ct-board)" stroke-width="2" stroke="#b97646"/>
<path d="M4 14Q5 4 14 4H289" stroke-linecap="round" stroke="#ffe7a7" stroke-width="5" fill="none"/>
<path d="M27 15Q45 21 96 15M225 24Q245 21 282 29M18 40Q59 29 96 37M226 38Q238 39 250 35" stroke-linecap="round" stroke="#b9743f" stroke-width="2" fill="none" opacity=".5"/>
<g fill="#8d553c"><circle cx="33" cy="24" r="5"/><circle cx="269" cy="24" r="5"/></g>
<path d="M30 23l5-2M266 23l5-2" stroke="#fad7a4" stroke-width="1.6" fill="none"/>
</g>
<g id="ct-leg">
<rect width="32" height="295" x="-16" y="43" rx="11" fill="#995a3e" stroke="#8b533b" stroke-width="2"/>
<rect width="24" height="294" x="-15" y="42" rx="9" fill="#c7814d"/>
<path d="M-8 62V52M-9 269L-8 319" stroke="#ffc583" stroke-width="4" stroke-linecap="round" fill="none" opacity=".55"/>
<path d="M-16 218H16V245L-16 255Z" fill="#844c36" opacity=".45"/>
</g>
</defs>
</svg>`,K=`<ellipse cx="184" cy="334" rx="159" ry="17" fill="#536e3d" opacity=".27"/>
<use href="#ct-leg" x="69"/><use href="#ct-leg" x="305"/>
<use href="#ct-slat" x="36" y="60"/><use href="#ct-slat" x="36" y="119"/>
<path d="M49 178H325L346 200Q353 205 347 215Q345 222 332 222H39Q26 222 26 211Q23 206 28 201Z" fill="#b76e42" stroke="#8f5b38" stroke-width="2"/>
<path d="M49 177H325L346 197Q354 205 340 205H36Q22 205 28 197Z" fill="url(#ct-board)" stroke="#ac6a39" stroke-width="2"/>
<path d="M44 184H328M38 202H337" stroke="#ffe39f" stroke-width="4" stroke-linecap="round" opacity=".8"/>
<path d="M36 191H339" stroke="#c98a50" stroke-width="2" opacity=".72"/>
<use href="#ct-flowerpot" transform="translate(405 227) scale(.96)" color="#e37351"/>
<use href="#ct-flowerpot" transform="translate(656 227) scale(-.96 .96)" color="#efaf39"/>
`,q=`<svg xmlns="http://www.w3.org/2000/svg" class="ct-art" aria-hidden="true">
<defs>
 <symbol id="ct-heart" viewBox="0 0 64 64">
  <path d="M32 56C24 50 6 37 6 23A14 14 0 0 1 32 16A14 14 0 0 1 58 23Q58 37 32 56" fill="#ed8167" stroke="#b84f38" stroke-width="2.5"/>
  <path d="M32 54V18Q40 7 51 14C63 24 51 40 32 54" fill="#cf593c"/>
  <path d="M13 24Q14 17 21 17" fill="none" stroke="#ffd9b9" stroke-width="4.5" stroke-linecap="round"/>
 </symbol>
 <symbol id="ct-hand" viewBox="0 0 64 64">
  <path d="M17 34L7 26C2 23 0 29 4 34L17 51Q25 63 39 59Q54 56 54 39V17Q54 10 49.5 11Q45.5 11 45.5 17V27L45 10Q45 4 40 4Q36 4 36 10V25L35 7Q35 1 30 2Q26 2 26 8V26L25 14Q25 8 20.5 9Q16 9 16.5 15Z" fill="#f8bd72" stroke="#945129" stroke-width="2.3" stroke-linejoin="round"/>
  <path d="M17 34C24 32 31 36 32 43M24 30Q33 27 44 30" fill="none" stroke="#b96d36" stroke-width="2.5" stroke-linecap="round"/>
  <path d="M23 54Q35 51 48 54L48 61H23Z" fill="#519885" stroke="#326957" stroke-width="2"/>
 </symbol>
 <symbol id="ct-help" viewBox="0 0 64 64">
  <path d="M6 46L15 24Q18 14 24 19L21 33L34 25L41 31L32 50L18 55Z" fill="#efae77" stroke="#a15c37" stroke-width="2.2"/>
  <path d="M58 18L50 39Q46 48 41 45L44 31L30 39Q26 41 24 39Q21 37 23 33L33 18L46 9Z" fill="#be784a" stroke="#864d34" stroke-width="2.2"/>
  <path d="M5 42L22 56L16 63L0 50Z" fill="#348a75" stroke="#296856" stroke-width="2"/>
  <path d="M42 9L58 23L64 13L49 1Z" fill="#e97a5c" stroke="#b04c32" stroke-width="2"/>
  <path d="M10 17L5 12M19 10L18 4M49 51L53 58M55 45L62 47" fill="none" stroke="#bb7415" stroke-width="3.5" stroke-linecap="round"/>
 </symbol>
 <symbol id="ct-ball" viewBox="0 0 64 64">
  <circle cx="32" cy="32" r="27" fill="#fbd173"/>
  <path d="M14 12Q28 12 36 23Q48 40 36 59A27 27 0 0 0 57 42Q58 11 25 6Q18 8 14 12" fill="#e67153"/>
  <path d="M5 33Q19 16 36 23Q20 27 18 55A26 26 0 0 1 5 33" fill="#419985"/>
  <path d="M36 23Q45 10 49 11Q55 16 58 25Q47 21 36 23" fill="#fff1cc"/>
  <ellipse cx="34" cy="23" rx="7" ry="5" transform="rotate(17 34 23)" fill="#fff8e9"/>
  <path d="M8 44Q36 61 58 37A27 27 0 0 1 8 44" fill="#9b5126" opacity=".18"/>
  <circle cx="32" cy="32" r="27" fill="none" stroke="#935632" stroke-width="2"/>
 </symbol>
 <symbol id="ct-book" viewBox="0 0 64 64">
  <path d="M4 16Q16 11 32 20Q44 12 60 16V54Q46 49 32 57Q19 50 4 54Z" stroke="#28695d" stroke-width="2.5" fill="#42977f" stroke-linejoin="round"/>
  <path d="M8 9Q19 6 32 14Q45 6 56 9V45Q43 42 32 51Q20 43 8 45Z" stroke="#9b744b" stroke-width="2" fill="#fffbef" stroke-linejoin="round"/>
  <path d="M32 15Q44 7 55 10V44Q44 42 32 50Z" fill="#f7e7c2"/>
  <path d="M32 14V50M38 20L49 17M38 27L49 24M38 34L46 32" stroke="#ae855c" stroke-width="2.2" stroke-linecap="round"/>
  <path d="M13 35L20 20L28 36Z" fill="#43937b"/><circle cx="23" cy="19" r="4" fill="#eaaa3b"/>
 </symbol>
 <symbol id="ct-kite" viewBox="0 0 64 64">
  <path d="M48 42Q46 56 35 53C19 48 17 56 15 61" fill="none" stroke="#7e5b41" stroke-width="2.5" stroke-linecap="round"/>
  <path d="M8 26L27 4L55 10L48 46Z" fill="#efba46" stroke-linejoin="round" stroke="#99643e" stroke-width="2.5"/>
  <path d="M9 26L27 5L33 18Z" fill="#e67153"/>
  <path d="M33 18L54 11L48 45Z" fill="#43987f"/>
  <path d="M9 26L54 10M27 5L48 45" fill="none" stroke="#fff6de" stroke-width="2.4"/>
  <path d="M28 46L34 52L40 48L38 60L33 55L26 58Z" fill="#d45c43"/>
 </symbol>
 <symbol id="ct-mail" viewBox="0 0 64 64">
  <rect x="4" y="13" width="56" height="39" rx="6" fill="#fffdf5" stroke="#bc8551" stroke-width="2.5"/>
  <path d="M6 50L27 31H37L58 50" fill="#fdebc8" stroke="#c6925e" stroke-width="2.5"/>
  <path d="M5 16L28 34Q32 37 36 34L59 16" fill="#ffe5ae" stroke="#bc8551" stroke-width="2.5"/>
  <circle cx="32" cy="32" r="6.5" fill="#cf593c"/>
 </symbol>
</defs>
</svg>`,J=`<svg class="ct-capi" viewBox="0 0 204 140" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
   <ellipse cx="103" cy="130" rx="79" ry="8" fill="#476b4f" opacity=".24"/>
   <g fill="#b87543" stroke="#8b502c" stroke-width="2.5">
    <path d="M42 128Q37 109 56 87L145 83Q166 110 159 128Z"/>
    <ellipse cx="53" cy="33" rx="12" ry="15" transform="rotate(-31 53 33)"/>
    <ellipse cx="124" cy="24" rx="12" ry="15" transform="rotate(29 124 24)"/>
   </g>
   <ellipse cx="52" cy="33" rx="7" ry="8" fill="#703e29"/>
   <ellipse cx="124" cy="24" rx="7" ry="8" fill="#703e29"/>
   <path d="M40 76Q37 30 76 19Q125 4 146 45Q172 52 172 76Q172 101 140 103L85 105Q44 109 40 76Z" fill="#cf8e53" stroke="#92572f" stroke-width="2.7"/>
   <path d="M44 77Q68 100 106 87Q142 101 165 92Q155 105 120 103L78 104Q48 102 44 77Z" fill="#b47741"/>
   <path d="M75 31L69 37M85 29L79 35M92 31L88 36" stroke="#e9b279" stroke-width="4" stroke-linecap="round"/>
   <path d="M100 77Q101 59 129 58Q164 54 169 75Q171 99 137 101Q104 105 100 77Z" fill="#f4c78e"/>
   <path d="M123 68Q120 62 131 62H144Q156 62 152 70Q145 78 137 77Q130 77 123 68" fill="#563627"/>
   <path d="M137 75V83Q129 92 122 83M137 83Q146 91 152 82" fill="none" stroke="#603622" stroke-width="3.3" stroke-linecap="round"/>
   <g class="ct-eyes" fill="#442e21"><ellipse cx="85" cy="58" rx="5" ry="6"/><ellipse cx="136" cy="48" rx="4.5" ry="5.5"/><circle fill="#fff" cx="86" cy="56" r="1.8"/><circle fill="#fff" cx="137" cy="46" r="1.6"/></g>
   <g class="ct-happy" fill="none" stroke="#442e21" stroke-width="3.5" stroke-linecap="round"><path d="M77 60Q85 48 93 59M130 49Q136 39 141 48"/></g>
   <ellipse cx="74" cy="73" rx="11" ry="6" fill="#eb9a72"/>
   <g class="ct-letter" transform="rotate(-5 100 105)"><use href="#ct-mail" x="64" y="68" width="77" height="77"/></g>
   <use class="ct-gift" href="#ct-ball" x="69" y="71" width="64" height="64"/>
   <path d="M51 103Q62 94 77 109Q85 118 75 125Q60 130 47 118M153 105Q140 96 130 109Q122 120 132 125Q143 130 156 119" stroke="#8b502c" stroke-width="2.7" stroke-linecap="round" fill="#b87543"/>
   <path d="M26 113L29 96M25 111Q11 109 15 101Q23 101 25 111" stroke="#477b5f" stroke-width="3" fill="#477b5f"/>
   <path d="M29 97C6 99 15 83 23 87C19 71 38 73 35 87C48 81 52 99 36 96Q33 110 29 97" fill="#fff8e4"/>
   <circle cx="30" cy="91" r="5.5" fill="#f1b642"/>
  </svg>`,ne=`
<ellipse cx="190" cy="334" rx="166" ry="17" fill="#567743" opacity=".28"/>
<g fill="#549893" stroke="#326b67" stroke-width="3">
 <rect x="61" y="197" width="32" height="140" rx="9"/><rect x="280" y="197" width="32" height="140" rx="9"/>
 <rect x="41" y="187" width="289" height="41" rx="10"/>
</g>
<rect width="337" height="37" rx="14" x="18" y="167" fill="url(#ct-board)" stroke="#a86638" stroke-width="3"/>
<path d="M32 176h307" fill="none" stroke="#ffedbc" stroke-width="7" stroke-linecap="round"/>
<path d="M40 216h296" stroke="#367771" stroke-width="4"/>
${[413,650].map(e=>`<g transform="translate(${e} 245)">
 <ellipse cy="85" rx="49" ry="11" fill="#71733e" opacity=".35"/>
 <ellipse cy="-59" rx="27" ry="39" fill="none" stroke="#855036" stroke-width="8"/>
 <rect x="-36" y="-44" width="72" height="114" rx="11" fill="#ffdb73" stroke="#914335" stroke-width="7"/>
 <path d="M-48-35L-22-67H22L48-35ZM-44 64H44V82H-44Z" stroke="#853c30" stroke-width="5" stroke-linejoin="round" fill="#d67054"/>
 <path d="M-20-19V39M20-19V39" stroke="#ffa049" stroke-width="4"/>
 <circle r="16" cy="14" fill="#fff6bf"/>
</g>`).join(``)}`,re={want:{ball:`Aqui está a bola!`,book:`Aqui está o livro!`,kite:`Aqui está a pipa!`},help:{ball:`Vamos rolar a bola juntos?`,book:`Posso virar as páginas com você.`,kite:`Posso segurar a linha da pipa.`}},ie={want:`heart`,stop:`hand`,help:`help`},Y=`<path d="M0-12q-2-9 4-15" fill="none" stroke="#75452b" stroke-width="3.6" stroke-linecap="round"/>
  <path d="M0-16q-18 2-16-13Q-3-30 0-16Z" fill="#c4dc77" stroke="#396049" stroke-width="1.6"/>
  <path d="M0-14C-27-30-27 8-12 18Q-7 21 0 18Q11 23 17 11C29-16 12-22 0-14Z" fill="#e65e45" stroke="#8c3d30" stroke-width="2"/>
  <path d="M-12 15Q12 15 17-11Q25-2 13 15Q10 20-1 17Q-9 21-12 15Z" fill="#b93e32"/>
  <path d="M-14-4Q-13-11-7-10" fill="none" stroke="#ffbaa2" stroke-width="4" stroke-linecap="round"/>`,ae=[[0,40],[-53,60],[53,63],[-92,111],[3,104],[94,115],[-49,146],[47,158],[2,196]];function X(e,t,n,r,i){let a=H(Math.max(e,t)).map(t=>{let[i,a]=ae[t],o=n!==null&&t<n,s=t>=e?`<circle r="22" fill="#e7eed5" stroke="#315443" stroke-width="3.5" stroke-dasharray="6 4"/>`:`${n!==null&&!o?`<circle r="26" fill="#ffe085" stroke="#fff" stroke-width="4" stroke-dasharray="8 4"/>`:``}
        <g transform="scale(${r&&t%2==0?.93:1.03})">${Y}</g>
        ${o?`<circle r="15" fill="#fffbea"/><text y="8" text-anchor="middle" fill="#173f40" font-size="23" font-weight="900">${t+1}</text>`:``}`;return`<g transform="translate(${144+(r?-i:i)} ${a})">${s}</g>`});return B(`
    <ellipse cx="144" cy="273" rx="92" ry="11" fill="#355c3950"/>
    <path d="M101 271Q141 236 113 170L175 171Q150 226 184 271Q137 284 101 271Z" fill="#b87c46" stroke="#794c32" stroke-width="4"/>
    <path d="M145 259Q136 233 145 202M125 264L131 248" stroke="#eab673" stroke-width="6" stroke-linecap="round" fill="none"/>
    <path d="M84 209Q39 216 44 172C-6 159 9 71 49 68Q52 16 104 20Q141-16 177 16Q232 6 239 65C295 78 283 159 252 170Q246 220 193 213Q143 261 84 209Z" fill="${r?`#5a995e`:`#498866`}" stroke="#32664c" stroke-width="6"/>
    <path d="M88 199Q46 207 54 165C4 146 24 79 59 78Q64 25 106 30Q141 4 177 27Q222 19 229 75C277 84 271 149 242 157Q235 213 190 202Q139 244 88 199Z" fill="none" stroke="#d5e5ac" stroke-linecap="round" stroke-dasharray="5 6" stroke-width="2.5"/>
    <g fill="#9ac575"><path d="M72 98Q74 77 95 84Q85 97 72 98ZM108 117Q93 113 94 101Q109 100 108 117ZM164 67Q184 70 174 87ZM169 185Q185 172 198 184Q181 195 169 185Z"/></g>
    ${i?`<circle cx="144" cy="115" r="70" fill="#fff6d9" stroke="#e6be73" stroke-width="6"/><text x="144" y="153" text-anchor="middle" font-size="108" font-weight="900" fill="#244e45">${e}</text>`:a.join(``)}`,`0 0 288 290`,`ct-tree`)}var oe={"A pera":`<path d="M32 18Q31 7 38 3" stroke="#784729" stroke-width="4" fill="none"/>
    <path d="M31 13Q16 13 16 3Q29 1 31 13" fill="#407844"/>
    <path d="M22 22Q23 12 32 12Q41 11 42 22C44 31 57 34 53 48Q48 62 32 61Q11 61 10 44Q10 34 17 31Z" fill="#b6cc56" stroke="#638639" stroke-width="2"/>
    <path d="M18 45q-1-6 4-9" stroke="#f6ffbb" stroke-width="5" stroke-linecap="round" fill="none"/>
    <g fill="#a48d43"><circle cx="39" cy="31" r="1.4"/><circle cx="42" cy="46" r="1.5"/><circle cx="35" cy="50" r="1.5"/></g>`,"O tomate":`<path d="M6 35Q5 9 31 16Q58 8 58 35Q57 58 33 59Q7 58 6 35Z" fill="#e86348" stroke="#a5412b" stroke-width="2"/>
    <path d="M27 17Q19 10 14 12Q18 16 19 19L10 25L27 23L32 31L36 21L50 24L40 16L46 10L34 15L36 5L30 5Z" fill="#508344"/>
    <path d="M14 38q-2-5 3-9" fill="none" stroke="#ffc59a" stroke-width="5" stroke-linecap="round"/>`,"O pão":`<path d="M4 41Q4 16 30 12Q54 10 60 38Q62 51 48 52H15Q4 52 4 41Z" fill="#e8a044" stroke="#a65927" stroke-width="2"/>
    <path d="M10 31Q29 11 50 26M12 46H51" fill="none" stroke="#f7c06b" stroke-width="5" stroke-linecap="round"/>
    <path d="M23 15Q15 22 21 31M33 14Q27 22 33 30M43 18Q39 23 45 30" fill="none" stroke="#fff3b2" stroke-width="4" stroke-linecap="round"/>`,"A cenoura":`<path d="M42 19Q21 0 37 4L43 14Q46-5 53 3L49 15Q67 4 61 17L47 25Z" fill="#488c51"/>
    <path d="M8 58Q6 58 9 49L27 16Q33 6 47 20Q54 28 42 35Z" fill="#ee8a30" stroke="#ac572d" stroke-width="2"/>
    <path d="M26 20l9 7M16 39l5 3M33 38l-5-4" stroke="#ce5d29" stroke-width="3.5" stroke-linecap="round"/>`,"O milho":`<rect x="18" y="4" width="28" height="55" rx="14" fill="#f9ca4e" stroke="#b27c2a" stroke-width="2"/>
    <path d="M27 6v41M36 5v40M19 16h25M19 24h26M19 32h25M19 40h25" stroke="#d79833" stroke-width="1.9"/>
    <path d="M32 60Q8 56 7 21Q22 35 32 35Q43 29 58 16Q51 55 32 60Z" fill="#83ad57" stroke="#537f4b" stroke-width="2"/>
    <path d="M31 59Q29 46 46 32Q31 42 18 35Z" fill="#4c854b"/>`,"A melancia":`<path d="M2 36L44 8Q76 40 41 56Q15 61 2 36Z" fill="#8dbc64" stroke="#44865e" stroke-width="3"/>
    <path d="M3 35L44 9Q62 37 37 48Q13 53 3 35Z" fill="#ea6c57" stroke="#fff2b9" stroke-width="3"/>
    <g fill="#553833"><ellipse cx="25" cy="36" rx="2" ry="3"/><ellipse cx="38" cy="25" rx="2" ry="3"/><ellipse cx="39" cy="38" rx="2" ry="3"/></g>`,"A cesta":`<path d="M10 41Q15-29 54 41" stroke="#9e6438" stroke-width="6" fill="none"/>
    <g fill="#dd6b43"><circle cx="16" cy="30" r="10"/><circle cx="44" cy="29" r="10" fill="#76ad61"/><circle cx="30" cy="24" r="9" fill="#edb549"/></g>
    <path d="M4 31H60L52 56H12Z" fill="#e7ae67" stroke="#8b522a" stroke-width="2.5"/>
    <path d="M8 39H56M10 47H53M18 32L22 55M32 32V55M46 32L42 55" stroke="#a96b3d" stroke-width="2.5"/>`};function Z(e){return`<span class="ct-token ct-token-${e}" aria-hidden="true"><span>${y[e]}</span>${U(y[e])}</span>`}var Q=e=>e===0?`moeda de 1`:`vale de `+y[e],se=`
  <circle r="139" fill="#aa613b"/>
  <circle r="133" fill="#f0b565" stroke="#fcce87" stroke-width="5"/>
  <circle r="120" fill="#fffaf0" stroke="#89582d" stroke-width="3"/>
  ${H(60).map(e=>`<path d="M0 -114v${e%5?4:8}" transform="rotate(${e*6})" stroke="${e%5?`#a38f74`:`#30554c`}" stroke-width="${e%5?1.6:4}" stroke-linecap="round"/>`).join(``)}
  ${H(12).map(e=>{let t=e*Math.PI/6;return`<text x="${91*Math.sin(t)}" y="${8-91*Math.cos(t)}" font-size="23" font-weight="900" text-anchor="middle" fill="#204d44">${e||12}</text>`}).join(``)}`;function $(e,t){let{hour:n,minute:r}=C(e);return`<g fill="none" stroke-linecap="round"${t?` stroke-dasharray="4 9" opacity=".67"`:``}>
    <path d="M0 7V-53" transform="rotate(${n})" stroke="#c45537" stroke-width="${t?15:11}"/>
    <path d="M0 10V-75" transform="rotate(${r})" stroke="#1a665c" stroke-width="${t?11:6}"/>
  </g>`}var ce={capi:J,bird:u(2),tatu:B(`<use href="#ct-tatu" width="196" height="132"/>`,`0 0 196 132`),flower:B(`<use href="#ct-bloom" transform="translate(36 36)" color="#ed7d62"/>`,`0 0 72 72`),star:B(`<path d="M32 3L40 22L60 24L45 38L49 58L32 48L15 58L19 38L4 24L24 22Z" fill="#ffd974" stroke="#ac6a30" stroke-width="3" stroke-linejoin="round"/>
    <g fill="#532e1b"><circle cx="26" cy="30" r="2"/><circle cx="38" cy="30" r="2"/></g>
    <path d="M28 36Q32 41 36 36" fill="none" stroke="#713d24" stroke-width="2" stroke-linecap="round"/>`),bunny:B(`<g fill="#fff1dc" stroke="#825835" stroke-width="1.6">
    <ellipse cx="22" cy="20" rx="7" ry="18" transform="rotate(-17 22 20)"/>
    <ellipse cx="42" cy="20" rx="7" ry="18" transform="rotate(17 42 20)"/>
    <ellipse cx="32" cy="37" rx="21" ry="17"/>
    </g>
    <g fill="#ffbd9e"><ellipse cx="22" cy="16" rx="3" ry="11" transform="rotate(-17 22 16)"/><ellipse cx="42" cy="16" rx="3" ry="11" transform="rotate(17 42 16)"/></g>
    <circle cx="23" cy="34" r="2.5"/><circle cx="41" cy="34" r="2.5"/><path d="M29 37h6l-3 4Z" fill="#d67568"/>
    <path d="M12 45H52L48 62H16Z" fill="#2f5c59" stroke="#193933" stroke-width="2"/>
    <rect x="5" y="44" width="54" height="6" rx="3" fill="#ca5e4a"/>`)},le=e=>`<div aria-hidden="true" class="ct-theater">
  <div class="ct-actor">${ce[e]}</div>
  ${B(`
   <g class="ct-curtains">
     <g fill="#c55843" stroke="#893f31" stroke-width="2">
       <path d="M12 16L118 20V137Q89 143 77 132Q59 145 47 132Q27 144 12 133Z"/>
       <path d="M118 20L224 16V133Q204 144 189 132Q170 145 161 132Q139 144 118 137Z"/>
     </g>
     <path d="M36 22L29 117M61 22L57 120M97 24L92 120M137 22L142 120M170 22L179 122M205 22L208 120" stroke="#f18368" stroke-width="8" stroke-linecap="round"/>
     <path d="M12 118Q63 132 118 119Q173 132 224 118" stroke="#f5c271" stroke-width="5" fill="none"/>
   </g>
   <path fill="#8d482d" d="M5 20H23V141H5ZM213 20H231V141H213Z"/>
   <path d="M15 23V134M222 23V134" stroke="#e5af69" stroke-width="7"/>
   <path d="M4 5Q115-1 232 5V24Q194 46 167 24Q118 56 69 24Q40 46 4 24Z" stroke="#a04430" stroke-width="3" fill="#e27052"/>
   <g fill="#ffe68e">${H(10).map(e=>`<circle cx="${18+e*22}" cy="14" r="4"/>`).join(``)}</g>
   <rect x="1" y="139" width="234" height="14" rx="4" fill="#9a5d36"/><rect x="1" y="136" width="234" height="8" rx="4" fill="#f0bd76"/>`,`0 0 236 154`,`ct-proscenium`)}
</div>`,t={ninhos:function(e,t){z(e,t,d[t.level-1],(e,t)=>{let{board:n,title:r,say:i}=t,a=function(e){let t=e.reduce((e,t)=>e+t,0),n=Math.max(1,Math.min(t-1,7)),r=[n,n+1,n+2],i=new Map;return{total:t,options:r.slice(t%3).concat(r.slice(0,t%3)),check:e=>e===t,mark(e){return i.has(e)||i.set(e,i.size+1),i.get(e)},order:i}}(e);r.textContent=`Quantos passarinhos há?`;let o=0;n.innerHTML=`<div class="ct-grove" data-rows="${e.length}" role="group" aria-label="Passarinhos nos ninhos">
        <span class="ct-sun"></span>${s}${e.map(e=>{let t=H(e).map(e=>{let t=o+e;return`<button type="button" class="ct-bird" aria-label="Contar passarinho ${l[t][0]}">
          ${u(t)}<span class="ct-mark" aria-hidden="true" hidden></span></button>`});return o+=e,`<div class="ct-perch">${c}${t.join(``)}</div>`}).join(``)}
      </div>
      <div class="ct-center" role="group" aria-label="Escolha o total">
        ${a.options.map(e=>`<button type="button" class="ct-btn ct-answer" aria-label="${e} ${e===1?`passarinho`:`passarinhos`}">${e}</button>`).join(``)}
      </div>`;let d=[...n.querySelectorAll(`.ct-bird`)];function f(e){let t=d[e],n=a.mark(e);t.classList.remove(`ct-highlight`),t.setAttribute(`aria-label`,`Passarinho ${l[e][0]} contado, número ${n}`),t.setAttribute(`aria-disabled`,`true`);let r=t.querySelector(`.ct-mark`);r.textContent=n,r.hidden=!1}let p=a.total===1?`1 passarinho`:a.total+` passarinhos`;i(`Toque nas aves para contar ou escolha o total.`),d.forEach((e,t)=>e.onclick=()=>{if(a.order.has(t))return;f(t);let e=a.order.size;i(e===a.total?`Você contou ${p}. Escolha o número.`:`Você já contou ${e}. Continue contando.`)}),n.querySelectorAll(`.ct-answer`).forEach(e=>e.onclick=()=>{a.check(Number(e.textContent))?(d.forEach((e,t)=>f(t)),e.classList.add(`ct-correct`),t.done(`Você encontrou ${p}!`)):i(a.order.size===a.total?`O último número que você marcou é o total. Vamos conferir?`:`Tente outra vez. Toque em cada passarinho que ainda está sem número.`)}),t.hint(()=>{let e=d.findIndex((e,t)=>!a.order.has(t));if(e<0)return i(`Você contou ${p}. Encontre o número ${a.total}.`);W(d[e]),i(`Toque no passarinho ${l[e][0]} com o contorno tracejado.`)})})},tatu:function(e,t){let n=p[t.level-1],r=n.flipped?`<g transform="translate(720) scale(-1 1)">${K}</g>`:t.level===3?ne:K;z(e,t,n.order,(e,t)=>{let{board:i,title:a,say:o}=t,s=n.targets[e];a.innerHTML=`Ponha o tatu <strong>${s.name}</strong>.`;let c=e=>`left:${e.x}%;top:${e.y}%`;i.innerHTML=`${G}
      <div class="ct-tatu-scene" role="group" aria-label="Escolha a posição do tatu">
        ${`<svg viewBox="0 0 720 376" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
<rect width="720" height="300" fill="url(#ct-sky)"/>
<circle cx="566" cy="60" r="42" fill="#fff4ab" opacity=".38"/><circle cx="566" cy="60" r="32" fill="#ffdc7e"/>
<use href="#ct-cloud" transform="translate(195 -1) scale(.92)" opacity=".91"/>
<use href="#ct-cloud" transform="translate(410 40) scale(.56)" opacity=".95"/>
<path d="M0 116Q125 31 226 129Q338 47 450 140Q581 45 720 92V292H0Z" fill="#95c795"/>
<path d="M0 75Q29 76 35 125Q105 80 114 152Q171 120 215 167Q259 77 306 126Q374 53 415 119Q467 92 489 144Q533 118 567 144Q577 108 620 118Q672 56 720 111V297H0Z" fill="url(#ct-mint)"/>
<g transform="translate(-23 129)">
<rect width="760" height="24" y="27" rx="8" fill="#d9b180"/>
<use href="#ct-plank"/><use href="#ct-plank" x="59"/><use href="#ct-plank" x="118"/><use href="#ct-plank" x="177"/><use href="#ct-plank" x="236"/><use href="#ct-plank" x="295"/><use href="#ct-plank" x="354"/><use href="#ct-plank" x="413"/><use href="#ct-plank" x="472"/><use href="#ct-plank" x="531"/><use href="#ct-plank" x="590"/><use href="#ct-plank" x="649"/><use href="#ct-plank" x="708"/>
</g>
<path d="M0 181Q42 169 52 219Q87 193 115 224Q156 188 208 217Q272 157 331 211Q386 169 425 214Q449 189 489 214Q523 169 557 204Q597 175 641 211Q680 166 720 189V311H0Z" fill="#74a865"/>
<use href="#ct-sprig" transform="translate(529 240) scale(.8)"/>
<use href="#ct-sprig" transform="translate(113 226) scale(.9)"/>
<use href="#ct-sprig" transform="translate(26 243) scale(1.6)"/>
<use href="#ct-sprig" transform="translate(699 235) scale(1.3)"/>
<use href="#ct-bloom" transform="translate(518 207) scale(.29)" color="#fff6d9"/>
<use href="#ct-bloom" transform="translate(549 194) scale(.2)" color="#ffdb77"/>
<use href="#ct-bloom" transform="translate(23 209) scale(.34)" color="#ffd465"/>
<path d="M0 228Q174 207 365 234Q496 222 720 227V376H0Z" fill="url(#ct-grass)"/>
<path d="M0 283Q107 251 231 280T490 278T720 272V376H0Z" fill="#e4ec9e" opacity=".36"/>
<!--furniture--><g fill="none" stroke="#719955" stroke-width="4" stroke-linecap="round" opacity=".7">
<path d="M338 276l4 6 6-9M39 299l4 6 5-9M353 344l3 5 5-8M287 357l3 5 6-9M250 264l3 4 4-8M610 345l5 7 5-8M473 350l4 4 5-7M97 304l3 4 4-7M677 362l4 4 4-7"/>
</g>
<g transform="translate(0 11)"><use href="#ct-sprig" transform="translate(23 371) rotate(18) scale(1.9)"/><use href="#ct-sprig" transform="translate(67 381) rotate(-8) scale(1.3)"/><use href="#ct-bloom" transform="translate(40 338) rotate(9) scale(.67)" color="#fff8e3"/><use href="#ct-bloom" transform="translate(79 361) rotate(26) scale(.47)" color="#f79472"/></g>
<use href="#ct-sprig" transform="translate(703 391) scale(-1.8 1.8)"/><use href="#ct-sprig" transform="translate(645 393) scale(1.2)"/><use href="#ct-bloom" transform="translate(704 354) scale(.56)" color="#fff4d9"/>
<g fill="#39795a"><path d="M-3-5H93Q97 24 55 21Q53 49 14 42Q13 64-3 65Z"/><path d="M720-5H623Q639 22 679 23Q682 53 720 49Z"/></g>
<g fill="#68a969"><ellipse cx="17" cy="5" rx="40" ry="17" transform="rotate(29 17 5)"/><ellipse cx="87" cy="3" rx="30" ry="11" transform="rotate(12 87 3)"/><ellipse cx="653" cy="3" rx="34" ry="12" transform="rotate(-19 653 3)"/><ellipse cx="690" cy="23" rx="28" ry="12" transform="rotate(-47 690 23)"/></g>
<rect width="720" height="376" fill="url(#ct-pulp)" opacity=".36"/>
</svg>`.replace(`<!--furniture-->`,r)}
        ${n.targets.map(e=>`<button type="button" class="ct-spot" aria-label="${e.name}" style="${c(e)}">
         <span>${B(`<path d="M16 4v24M4 16h24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="5.5"/>`,`0 0 32 32`)}</span></button>`).join(``)}
        <div class="ct-pet" style="${c(s)}" hidden>${B(`<use href="#ct-tatu" width="196" height="132"/>`,`0 0 196 132`)}</div>
      </div>
      <div class="ct-center ct-model">${n.model?`Modelo `+B((e===2?`<g fill="#bd6d53"><path d="M5 23h25l-4 28H9Z M86 23h25l-4 28H90Z"/></g>`:`<path fill="#bb7744" d="M18 26h80v6H18z M23 30h6v24h-6zM87 30h6v24h-6z"/>`)+`<use href="#ct-tatu" x="39" y="${e===0?0:29}" width="38" height="26"/>`,`0 0 116 56`,`ct-example`):B(`<use href="#ct-tatu" width="196" height="132"/>`,`0 0 196 132`,`ct-example`)+`Onde devo ficar?`}</div>`;let l=i.querySelectorAll(`.ct-spot`);o(`Toque em um dos três círculos do jardim.`),l.forEach((r,a)=>r.onclick=()=>{if(a!==e)return o(`Esse lugar fica ${n.targets[a].name}. Tente outro círculo.`);i.querySelector(`.ct-pet`).hidden=!1,i.querySelector(`.ct-model`).hidden=!0,t.done(`O tatu está ${s.name}!`)}),t.hint(()=>{W(l[e]),o(s.clue)})})},correio:function(e,t){let n=function(){let e={intent:null,item:null},t=[];return{get state(){return e},get ready(){return e.intent===`stop`||!!(e.intent&&e.item)},get message(){let{intent:t,item:n}=e;return!t&&!n?`Seu bilhete fica aqui.`:[m[t]||`…`,h[n]].filter(Boolean).join(` `)+(this.ready?`.`:`…`)},get canUndo(){return!!t.length},shown:!1,show(){return this.shown=this.ready},pick(n,r){t.push(e),t.length>24&&t.shift(),e=n===`preset`?{intent:r?`want`:`stop`,item:r}:{...e,[n]:e[n]===r?null:r},this.shown=!1},undo(){t.length&&(e=t.pop()),this.shown=!1}}}(),r=t.level===1,i=(e,t,n,r)=>`
    <button type="button" class="ct-choice" data-key="${e}" data-value="${t}" aria-pressed="false">${V(n)}<span>${r}</span></button>`,a=[`ball`,`book`,``].map(e=>i(`preset`,e,e||`hand`,e?`Quero `+h[e]:`Não quero`)),o=Object.keys(m).slice(0,t.level).map(e=>i(`intent`,e,ie[e],m[e])),s=Object.entries(h).map(([e,t])=>i(`item`,e,e,t[2].toUpperCase()+t.slice(3)));e.innerHTML=`<section class="ct ct-correio">
    ${q}
    <h3>${r?`Escolha um bilhete para a Capi.`:`Monte um bilhete para a Capi.`}</h3>
    <div class="ct-post"><svg class="ct-sky" viewBox="0 0 600 128" preserveAspectRatio="none" aria-hidden="true">
   <path d="M0 99Q135 60 300 90T600 74V130H0" fill="#bcd8a5"/>
   <path d="M0 104Q160 125 380 98T600 99V130H0" fill="#93bd91"/>
   <path d="M0 114Q-12 50 23 79Q33 88 31 108Q46 52 57 70Q69 83 47 110Z" fill="#649e77"/>
   <path d="M557 124Q530 90 549 88Q560 86 566 104Q570 56 587 71Q594 79 580 102Q614 71 608 116Z" fill="#609571"/>
  </svg>${J}<div class="ct-bubble" role="status"></div></div>
    <div class="ct-group" role="group" aria-label="${r?`Bilhetes prontos`:`Como começa o bilhete?`}">${(r?a:o).join(``)}</div>
    ${r?``:`<div class="ct-group" role="group" aria-label="Escolha o objeto">${s.join(``)}</div>`}
    <div class="ct-note" aria-live="polite">${V(`mail`)}<span></span></div>
    <div class="ct-center">
      <button class="ct-btn ct-undo" type="button">Desfazer</button>
      <button class="ct-btn ct-primary" type="button">Mostrar</button>
      <button class="ct-btn ct-edit" type="button">Editar</button>
    </div></section>`,typeof t.data?.story==`string`&&t.data.story.trim()&&(e.querySelector(`h3`).textContent=`Depois de “`+t.data.story+`”, que recado você quer mostrar à Capi?`);let c=t=>e.querySelector(`.ct-`+t),l=[...e.querySelectorAll(`.ct-choice`)];function u(){let{intent:e,item:t}=n.state;for(let i of l){let{key:a,value:o}=i.dataset,s=r?e&&(o?o===t:e===`stop`):n.state[a]===o;i.setAttribute(`aria-pressed`,String(!!s))}c(`undo`).disabled=!n.canUndo,c(`primary`).disabled=!n.ready,c(`edit`).disabled=!e&&!t,c(`post`).classList.toggle(`ct-read`,n.shown),c(`post`).classList.toggle(`ct-give`,n.shown&&e!==`stop`),t&&c(`gift`).setAttribute(`href`,`#ct-`+t),c(`note span`).textContent=n.message,c(`note`).classList.toggle(`ct-shown`,n.shown);let i=r?`Oi! Escolha um bilhete.`:`Oi! O que você quer me contar?`;n.shown?i=e===`stop`?t?`Tudo bem. Vou guardar ${h[t]}.`:`Tudo bem. Eu respeito sua escolha.`:re[e][t]:n.ready?i=`Toque em Mostrar para eu ler.`:e?i=`Escolha uma figura para completar.`:t&&(i=`Como começa o seu bilhete?`),c(`bubble`).textContent=i}l.forEach(e=>e.onclick=()=>{n.pick(e.dataset.key,e.dataset.value||null),u()}),c(`primary`).onclick=()=>{n.show(),u()},c(`undo`).onclick=()=>{n.undo(),u(),n.canUndo||l[0].focus()},c(`edit`).onclick=()=>{n.shown=!1,u(),l[0].focus()},t.hint(()=>t.feedback(n.ready?`Toque em Mostrar ou escolha outra figura.`:r?`Escolha um bilhete. Depois toque em Mostrar.`:`Você pode mostrar “Não quero” mesmo sem escolher um objeto.`)),t.feedback(`Você pode trocar de ideia a qualquer momento.`),u()},pomares:function(e,t){z(e,t,g[t.level-1],([e,n],r)=>{let{title:i,board:a,say:o}=r,c=t.level*3,l=function(e,t,n){let r=t;return{get count(){return r},get difference(){return r-e},change(e){r=Math.min(n,Math.max(0,r+e))}}}(e,n,c);i.textContent=`Deixe as duas árvores com a mesma quantidade.`,a.innerHTML=`<div class="ct-land ct-orchard"><div class="ct-sun"></div>${s}
       <div class="ct-pair" role="img"></div>
       <div class="ct-captions"><span>Modelo</span><span>Sua árvore</span></div>
      </div>
      <div class="ct-center">
        <button type="button" class="ct-btn" aria-label="Devolver uma maçã à cesta">− Devolver</button>
        <span class="ct-basket">${B(`<path d="M11 42C11-2 53-2 53 42" stroke="#98643a" stroke-width="5" fill="none"/>
          <g transform="translate(21 29) scale(.52)">${Y}</g><g transform="translate(42 28) scale(.56)">${Y}</g>
          <path d="M3 32h58l-8 25H11Z" fill="#daa056" stroke="#92582d" stroke-width="3" stroke-linejoin="round"/>
          <path d="M9 40h46M11 49h42M19 33l4 22M45 33l-4 22" fill="none" stroke="#af6f38" stroke-width="3"/>`)}</span>
        <button type="button" class="ct-btn" aria-label="Acrescentar uma maçã à árvore">+ Colocar</button>
      </div>
      <div class="ct-center"><button type="button" class="ct-btn ct-primary">Conferir</button></div>`;let u=a.querySelector(`.ct-pair`),[d,f,p]=a.querySelectorAll(`button`);function m(n=!1){let r=n?Math.min(e,l.count):null;u.innerHTML=X(e,0,r,!1,t.level===3&&!n)+X(l.count,t.level===1?e:0,r,!0,!1),u.setAttribute(`aria-label`,`Modelo com ${e}. Sua árvore tem ${l.count}.`),d.disabled=l.count===0,f.disabled=l.count===c,d.classList.remove(`ct-highlight`),f.classList.remove(`ct-highlight`)}let h=e=>{l.change(e),m(),o(`Sua árvore tem ${l.count} ${l.count===1?`maçã`:`maçãs`}. Quando quiser, toque em Conferir.`)};d.onclick=()=>h(-1),f.onclick=()=>h(1),p.onclick=()=>{m(!0),l.difference===0?r.done(`Todas as maçãs encontraram um par! Cada árvore tem ${e}.`):o(l.difference>0?`Sobraram maçãs à direita. Devolva as que estão com o anel amarelo.`:`As maçãs com anel amarelo estão sem par. Coloque mais na árvore da direita.`)},r.hint(()=>{m(!0),W(l.difference===0?p:l.difference>0?d:f),o(l.difference===0?`Toda maçã tem um par. Toque em Conferir.`:`${l.difference>0?`Devolva`:`Coloque`} ${Math.abs(l.difference)} ${Math.abs(l.difference)===1?`maçã`:`maçãs`}.`)}),m(),o(`Coloque ou devolva maçãs na árvore da direita. Depois, confira os pares.`)})},"ponte-numeros":function(e,t){z(e,t,_[t.level-1],([e,n,r],i)=>{let{board:a,title:o,say:s}=i,c=function(e,t,n){let r=Array.from({length:t},(t,r)=>n.includes(r)?null:e+r),i=n.map(t=>e+t);for(let n of[e+t,e-1,e,e+1]){if(i.length===3)break;n>0&&n<=12&&!i.includes(n)&&i.push(n)}return i.push(...i.splice(0,(e+t)%3)),{boards:r,choices:i,get crossed(){let e=r.indexOf(null);return e<0?t:e},fit(t,n){return r[t]!==null||n!==e+t?!1:(r[t]=n,!0)}}}(e,n,r),l,u=!1;o.textContent=t.level===1?`Qual tábua vem depois de ${e+n-2}?`:`Complete o caminho da Capi.`,a.innerHTML=`${q}
      <div class="ct-land ct-river"><svg class="ct-landscape" aria-hidden="true" viewBox="0 0 760 280" preserveAspectRatio="none">
  <path fill="#7eb68c" d="M0 0Q90 30 130 20Q180 0 250 26Q300 44 380 25Q410 8 500 35Q588 4 670 20Q703 4 760 0V72H0Z"/>
  <path fill="#508966" d="M0 10Q30 5 45 50Q78 19 104 58Q141 23 167 51L217 76H0ZM760 5Q700 4 696 48Q654 2 604 54L524 74H760Z"/>
  <path fill="#62acb2" d="M0 70Q147 44 327 66T760 61V280H0Z"/>
  <path fill="#86c8c9" d="M0 104Q120 126 305 93T760 100V257Q639 212 494 257T0 227Z"/>
  <g stroke="#d7f4df" stroke-width="6" stroke-linecap="round" fill="none" opacity=".78">
    <path d="M66 116h105M158 95h67M243 117h52M577 90h88M280 219h57M450 230h92M123 244h81M626 213h25"/>
  </g>
  <g fill="#4a9673"><ellipse cx="578" cy="241" rx="42" ry="15"/><ellipse cx="169" cy="86" rx="32" ry="10"/></g>
  <path d="M552 234q-7-27 22-10q7-39 17-3q32-14 16 9q-30 23-55 4Z" fill="#fff3dd"/>
  <ellipse cx="580" cy="230" rx="12" ry="5" fill="#f6bd54"/>
  <path fill="#80a668" d="M0 55Q105 97 81 213Q130 230 131 280H0ZM760 29Q677 60 676 152Q704 215 643 280H760Z"/>
  <path d="M13 100Q79 134 29 214M752 77Q721 99 742 210" stroke-width="46" fill="none" stroke="#a7c778" stroke-linecap="round"/>
</svg>
        <div class="ct-crossing" style="--boards:${n}">${J}
          ${c.boards.map((e,t)=>e?`<span class="ct-wood">${e}</span>`:`<button type="button" class="ct-wood ct-gap" data-gap="${t}" aria-label="Vão na posição ${t+1}">?</button>`).join(``)}
        </div>
      </div>
      <div class="ct-center ct-pieces">${c.choices.map(e=>`<button type="button" class="ct-wood" aria-label="Tábua ${e}" aria-pressed="false">${e}</button>`).join(``)}</div>
      <div class="ct-center"><button type="button" class="ct-btn ct-flip" aria-pressed="false">Ver os pontos</button></div>
      <div class="ct-tip" hidden></div>`;let d=[...a.querySelectorAll(`.ct-pieces button`)],f=[...a.querySelectorAll(`.ct-gap`)],p=a.querySelector(`.ct-crossing`),m=a.querySelector(`.ct-flip`),h=a.querySelector(`.ct-tip`),g=e=>{l=e,d.forEach((e,t)=>e.setAttribute(`aria-pressed`,String(l===c.choices[t])))},_=()=>{p.style.setProperty(`--at`,(c.crossed-.5)/n*100+`%`),p.setAttribute(`aria-label`,`Capi chegou ao número ${e+c.crossed-1}.`)};_(),d.forEach((e,t)=>e.onclick=()=>{g(c.choices[t]),s(`Tábua ${l}. Toque no vão onde ela deve ficar.`)}),m.onclick=()=>{u=!u,m.textContent=u?`Ver os números`:`Ver os pontos`,m.setAttribute(`aria-pressed`,String(u)),d.forEach((e,t)=>{let n=c.choices[t];e.innerHTML=u?U(n):String(n)})},f.forEach(t=>t.onclick=()=>{let r=Number(t.dataset.gap);if(l==null)return s(`Escolha uma tábua abaixo da ponte e depois toque em um vão.`);if(!c.fit(r,l))return s(`Aqui vem o número logo depois de ${e+r-1}. Troque de tábua ou experimente outro vão.`);t.textContent=l,t.setAttribute(`aria-label`,`Tábua `+l),t.classList.remove(`ct-gap`,`ct-highlight`),t.disabled=!0,d[c.choices.indexOf(l)].disabled=!0,g(null),_(),c.crossed===n?(p.classList.add(`ct-read`),i.done(`O caminho está inteiro. A Capi atravessou!`)):(s(c.crossed<r?`Essa tábua encaixou! A Capi espera no primeiro vão.`:`A Capi avançou. Falta uma tábua!`),d.find(e=>!e.disabled).focus({preventScroll:!0}))}),i.hint(()=>{h.hidden=!1,h.textContent=`Sequência completa · `+H(n).map(t=>t+e).join(`  ·  `),W(f.find(e=>!e.disabled)),s(`Compare os números com a sequência. A Capi só pode passar pelo trecho completo.`)}),s(`Escolha uma tábua e depois toque no vão da ponte.`)})},quitanda:function(e,t){z(e,t,v[t.level-1],({item:e,price:n,stock:r},i)=>{let{title:a,board:o,say:s}=i,c=function(e,t){let n=[];for(let r=t[2];r>=0;r--)for(let i=t[1];i>=0;i--){let a=e-5*r-2*i;a>=0&&a<=t[0]&&n.push([a,i,r])}return n}(n,r),l=b(n,r),u;a.textContent=e+` custa `+n+`. Como você vai pagar?`,o.innerHTML=`
      <div class="ct-counter"><button type="button" class="ct-turn" aria-label="Girar produto">Girar</button>
        <button type="button" class="ct-refund" aria-label="Devolver uma peça do balcão" hidden></button>
        <div class="ct-awning"></div>
        <div class="ct-price">${B(oe[e])}<span>Preço <strong>${n}</strong></span></div>
      </div>
      <div class="ct-drawer" role="group" aria-label="Peças disponíveis">
        ${y.map((e,t)=>r[t]?`<button type="button" data-token="${t}">${Z(t)}<span></span></button>`:``).join(``)}
      </div>
      <div class="ct-tray">
        <div class="ct-bill"><span>Pagamento</span><span class="ct-total" aria-live="polite"></span></div>
        <div class="ct-paid" role="group" aria-label="Toque em uma peça para devolver"></div>
      </div>
      <div class="ct-center"><button type="button" class="ct-btn ct-primary">Conferir</button></div>
      <div class="ct-tip" hidden></div>`;let d=o.querySelector(`.ct-primary`),f=o.querySelector(`.ct-tip`),p=o.querySelector(`.ct-paid`),m=[...o.querySelectorAll(`[data-token]`)],h=o.querySelector(`.ct-total`),g=o.querySelector(`.ct-refund`);g.onclick=()=>p.querySelector(`button:last-child`)?.click();let _=e=>e.flatMap((e,t)=>Array(e).fill(t)),v=e=>_(e).map(e=>y[e]).join(` + `)+` = `+n;function x(){h.textContent=`Total `+l.sum,o.querySelectorAll(`.ct-highlight`).forEach(e=>e.classList.remove(`ct-highlight`));let{paid:e}=l;m.forEach((t,n)=>{let i=r[n]-e[n];t.disabled=i===0,t.setAttribute(`aria-label`,`Adicionar `+Q(n)+`. Disponíveis `+i),t.lastElementChild.textContent=`× `+i});let t=_(e);g.hidden=!t.length,g.disabled=!t.length,p.innerHTML=t.length?t.map((e,t)=>`<button type="button" data-return="${e}" aria-label="Devolver ${Q(e)}. Peça ${t+1}">${Z(e)}</button>`).join(``):`<span>Toque nas peças acima.</span>`,p.querySelectorAll(`button`).forEach((e,t)=>e.onclick=()=>{let n=Number(e.dataset.return);l.move(n,-1),x();let r=p.querySelectorAll(`button`);(r[t]||r[t-1]||m[n]).focus({preventScroll:!0}),s(`Você devolveu uma peça. Confira o novo total.`)})}function S(){let e=c.filter(e=>e.join()!==u?.join()),t=e.find(e=>e.every((e,t)=>e>=l.paid[t])),n=t||e[0];if(f.hidden=!1,f.textContent=`Uma possibilidade · `+v(n),t){let e=n.findIndex((e,t)=>e>l.paid[t]);W(e===-1?d:m[e]),s(e===-1?`Agora é só conferir.`:`Experimente acrescentar `+(e?`um `:`uma `)+Q(e)+`.`)}else{let e=n.findIndex((e,t)=>e<l.paid[t]);W(p.querySelector(`[data-return="${e}"]`)),s(`Você pode devolver a peça marcada.`)}}function C(){u=l.paid,l=b(n,r),d.disabled=!1,o.querySelector(`.ct-turn`).disabled=!1,x(),f.hidden=!1,f.textContent=`Primeiro jeito · `+v(u),s(`Agora tente outra combinação para o mesmo preço.`),i.hint(S),m[0].focus({preventScroll:!0})}m.forEach((e,t)=>e.onclick=()=>{l.move(t,1),x(),e.disabled&&(m.find(e=>!e.disabled)||d).focus({preventScroll:!0}),s(`Para devolver uma peça, toque nela no pagamento.`)}),d.onclick=()=>{let e=l.difference;if(e){let t=Math.abs(e);s(`Você juntou ${l.sum}. É ${t} ${t===1?`unidade`:`unidades`} a ${e>0?`mais`:`menos`}. ${e>0?`Devolva uma peça.`:`Tente juntar mais.`}`)}else l.paid.join()===u?.join()?s(`Esse jeito funciona e já foi usado. Toque em Dica para experimentar outro.`):(f.hidden=!1,f.textContent=[u,l.paid].filter(Boolean).map(v).join(`  /  `),i.done(u?`Você pagou de dois jeitos diferentes!`:`O pagamento ficou certinho!`,t.level===3&&!u&&c.length>1?C:null))},i.hint(S),x(),s(`Escolha as peças da gaveta. Para devolver, toque na peça que colocou.`)})},relogio:function(e,t){let n=[60,30,15][t.level-1],r=[`1 hora`,`30 minutos`,`15 minutos`][t.level-1],i=()=>{};return t.onPause(e=>{e&&i()}),z(e,t,x[t.level-1],(e,a)=>{let o=e.start,{title:s,board:c,say:l}=a;s.innerHTML=`${e.name} começa às <strong>${w(e.target)}</strong>. Acerte o relógio.`,c.innerHTML=`${q}${G}
      <div class="ct-land ct-square">
        <div class="ct-timepiece">
          <div class="ct-dial" role="slider" aria-label="Hora do relógio. Use as setas para ajustar." aria-valuemin="0" aria-valuemax="${720-n}" tabindex="0">
            ${B(se+`<g class="ct-model-hands"></g><g class="ct-hands"></g><circle r="9" fill="#794324" stroke="#f9ca77" stroke-width="4"/>`,`-142 -142 284 284`)}
          </div>
          <span class="ct-digital"></span>
        </div>
        <div class="ct-event">
          <div class="ct-ticket">Início <strong>${w(e.target)}</strong></div>
          ${le(e.actor)}
        </div>
      </div>
      <div class="ct-clock-key"><span>Ponteiro curto · Horas</span><span>Ponteiro longo · Minutos</span></div>
      <div class="ct-center">
        <button class="ct-btn" type="button" aria-label="Voltar ${r}">− ${r}</button>
        <button class="ct-btn" type="button" aria-label="Avançar ${r}">+ ${r}</button>
        <button class="ct-btn ct-primary" type="button">Conferir</button>
      </div>`;let u=c.querySelector(`.ct-dial`),[d,f,p]=c.querySelectorAll(`button`),m=c.querySelector(`.ct-model-hands`),h=c.querySelector(`.ct-hands`),g=c.querySelector(`.ct-digital`);function _(e){a.won||(o=S(e,n),g.textContent=w(o),u.setAttribute(`aria-valuenow`,o),u.setAttribute(`aria-valuetext`,w(o)),h.innerHTML=$(o,!1))}function v(){m.innerHTML=$(e.target,!0),l(`Faça os ponteiros cobrirem as linhas pontilhadas. O horário pedido é `+w(e.target)+`.`)}d.onclick=()=>_(o-n),f.onclick=()=>_(o+n),p.onclick=()=>{o===e.target?(i(),c.querySelector(`.ct-theater`).classList.add(`ct-open`),m.replaceChildren(),u.setAttribute(`aria-disabled`,`true`),u.tabIndex=-1,a.done(`São ${w(o)}. As cortinas se abriram!`)):l(`O relógio marca `+w(o)+`. Ajuste até chegar a `+w(e.target)+`.`)},u.onkeydown=e=>{let t={ArrowUp:1,ArrowRight:1,ArrowDown:-1,ArrowLeft:-1}[e.key];t&&(e.preventDefault(),e.stopPropagation(),_(o+t*n))};let y;function b(e){let t=u.getBoundingClientRect(),n=(e.clientX-t.left)*284/t.width-142,r=(e.clientY-t.top)*284/t.height-142;return{x:n,y:r,angle:(Math.atan2(n,-r)*180/Math.PI+360)%360}}function x(e){if(y?.id!==e.pointerId||a.won)return;let{x:t,y:r,angle:i}=b(e);Math.hypot(t,r)<13||_(function(e,t,n,r){return S(n===`hour`?t*2:e+((t-C(e).minute+540)%360-180)/6,r)}(o,i,y.hand,n))}u.onpointerdown=e=>{if(a.won||!e.isPrimary||e.button!==0)return;let{x:t,y:r}=b(e),{hour:i,minute:s}=C(o),c=(e,n)=>Math.hypot(t-n*Math.sin(e*Math.PI/180),r+n*Math.cos(e*Math.PI/180)),l=n===60||Math.hypot(t,r)>86||c(i,53)<=c(s,75)?`hour`:`minute`;u.setPointerCapture(e.pointerId),y={id:e.pointerId,hand:l},x(e)},i=()=>{y&&u.hasPointerCapture(y.id)&&u.releasePointerCapture(y.id),y=null},u.onpointermove=x,u.onpointerup=e=>{x(e),i()},u.onpointercancel=u.onlostpointercapture=i,_(o),a.hint(v),t.level===1?v():l(`Arraste os ponteiros, use os botões ou as setas do teclado.`)}),()=>i()}};export{t as contar};