firebase.initializeApp(CFG);const db=firebase.database();
const $=s=>document.querySelector(s),pad=n=>String(n).padStart(2,"0"),
dk=d=>d.getFullYear()+"-"+pad(d.getMonth()+1)+"-"+pad(d.getDate()),
monday=d=>{const x=new Date(d);x.setDate(x.getDate()-((x.getDay()+6)%7));return x},
esc=s=>String(s).replace(/[&<>"']/g,c=>"&#"+c.charCodeAt(0)+";"),
sh=(R,a)=>{for(let i=a.length;i>1;){const j=R()*i--|0;[a[i],a[j]]=[a[j],a[i]]}return a},
hs=s=>{let h=1779033703^s.length;for(let i=0;i<s.length;i++){h=Math.imul(h^s.charCodeAt(i),3432918353);h=h<<13|h>>>19}return h>>>0},
rng=s=>{let a=hs(s);return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
const uid=localStorage.u||(localStorage.u=Math.random().toString(36).slice(2,10));let name=localStorage.n||"";

const D0=dk(new Date()),dn=Math.floor(Date.UTC(new Date().getFullYear(),new Date().getMonth(),new Date().getDate())/864e5),
TH=dn%2==0,G=(TH?THINK:FUN)[(dn>>1)%15];

// ===== Moteurs =====
const Q=(x,mk)=>{const n=()=>{const[h,ch,r]=mk();x.a.innerHTML=`<div class=q>${h}</div><div class=g2>${ch.map(v=>`<button data-v="${v}">${v}</button>`).join("")}</div>`;x.a.querySelectorAll("button").forEach(b=>b.onclick=()=>{x.S(Math.max(0,x.v+(b.dataset.v==r?10:-5)));n()})};n()};
const E={};
E.math=x=>{x.T(30);Q(x,()=>{const c=x.c;const o=c.o=="m"?"+-×"[x.R()*3|0]:c.o,M=c.b?(o=="×"?12:90):(o=="×"?9:20);let a=2+(x.R()*M|0),b=2+(x.R()*M|0);if(o=="-"&&b>a)[a,b]=[b,a];
const r=o=="+"?a+b:o=="-"?a-b:a*b,ch=[r];while(ch.length<4){const w=r+(x.R()*9|0)-4;if(!ch.includes(w))ch.push(w)}return[`${a} ${o} ${b}`,sh(x.R,ch),r]})};
E.cmp=x=>{x.T(30);Q(x,()=>{let a,b,p,q;do{a=2+x.R()*8|0;b=2+x.R()*8|0;p=2+x.R()*8|0;q=2+x.R()*8|0}while(a*b==p*q);const s=a+"×"+b,t=p+"×"+q;return["Le plus grand ?",[s,t],a*b>p*q?s:t]})};
E.seq=x=>{x.T(40);Q(x,()=>{const s=2+x.R()*8|0,d=2+x.R()*6|0,k=x.c.m?1+(x.R()*2|0):0,L=[...Array(5)].map((_,i)=>k==0?s+d*i:k==1?(s%4+1)*2**i:(i+s)**2),r=L.pop(),ch=[r];
while(ch.length<4){const w=r+(x.R()*13|0)-6;if(!ch.includes(w))ch.push(w)}return[L.join(", ")+", ?",sh(x.R,ch),r]})};
E.simon=x=>{const n=x.c.n,s=[];let i=0,on=0;
x.a.innerHTML=`<div class="pads p${n}">${[...Array(n)].map((_,k)=>`<i class=pad style="--h:${k*360/n}"></i>`).join("")}</div><p class=m id=msg></p>`;
const P=[...x.a.querySelectorAll(".pad")],m=x.a.querySelector("#msg"),lit=(k,ms)=>{P[k].classList.add("on");setTimeout(()=>P[k].classList.remove("on"),ms)};
const play=()=>{on=0;i=0;s.push(x.R()*n|0);m.textContent="Regarde…";s.forEach((k,j)=>setTimeout(()=>lit(k,350),600+j*600));setTimeout(()=>{on=1;m.textContent="À toi !"},600+s.length*600)};
P.forEach((p,k)=>p.onpointerdown=()=>{if(!on)return;lit(k,150);if(k!=s[i])return x.end();if(++i==s.length){on=0;x.S(s.length);setTimeout(play,700)}});play()};
E.sch=x=>{const n=x.c.n,N=n*n,t0=Date.now();let k=1;
x.a.innerHTML=`<p class=m>Touche 1</p><div class=og style="grid-template-columns:repeat(${n},1fr)">${sh(x.R,[...Array(N)].map((_,i)=>i+1)).map(v=>`<button>${v}</button>`).join("")}</div>`;
x.a.querySelectorAll("button").forEach(b=>b.onpointerdown=()=>{if(+b.textContent!=k)return;b.style.opacity=.2;k++;x.S(k-1);x.a.firstChild.textContent="Touche "+k;if(k>N)x.end(Math.round(x.c.m-(Date.now()-t0)/1e3*x.c.k))})};
E.odd=x=>{x.T(30);const P=["🍅🍎","😀😃","🐶🐕","🕐🕑","🌕🌝","😺🐱"];
const n=()=>{const L=x.v,z=Math.min(2+(L/3|0),6),o=x.R()*z*z|0,p=[...P[x.R()*6|0]],h=x.R()*360;
x.a.innerHTML=`<div class=og style="grid-template-columns:repeat(${z},1fr)">${[...Array(z*z)].map((_,i)=>{const od=i==o?1:0;return x.c.k?`<button data-o=${od} style="background:hsl(${h} 65% ${od?50+Math.max(4,14-L*.6):50}%)"></button>`:`<button data-o=${od}>${p[od]}</button>`}).join("")}</div>`;
x.a.querySelectorAll("button").forEach(b=>b.onpointerdown=()=>{x.S(Math.max(0,x.v+(b.dataset.o==1?1:-1)));n()})};n()};
E.tap=x=>{x.T(x.c.s);let l=-1;x.a.innerHTML=`<div class=tp>${x.c.alt?"<button>👈</button><button>👉</button>":"<button>👆</button>"}</div>`;
x.a.querySelectorAll("button").forEach((b,k)=>b.onpointerdown=e=>{e.preventDefault();if(x.c.alt&&k==l)return;l=k;x.S(x.v+1)})};
E.react=x=>{const n=x.c.n,D=[...Array(n)].map(()=>1500+x.R()*3000|0);let r=0,tot=0,st=3,tm,t0;const b=document.createElement("button");b.className="rz";x.a.append(b);
const go=()=>{st=0;b.style.background="#e33";b.textContent="Attends le vert…";tm=setTimeout(()=>{st=1;b.style.background="#2c5";b.textContent="TAPE !";t0=Date.now()},D[r])};
b.onpointerdown=()=>{if(st==0){clearTimeout(tm);st=3;tot+=500;b.textContent="Trop tôt ! +0,5 s";setTimeout(go,900)}
else if(st==1){st=3;const e=Date.now()-t0;tot+=e;x.S(++r);b.style.background="#37f";b.textContent=e+" ms";if(r==n)setTimeout(()=>x.end(n*800-tot),700);else setTimeout(go,900)}};go()};
E.whack=x=>{const H=[...Array(9)].map(()=>"<button></button>").join("");x.a.innerHTML=`<div class=g3>${H}</div>`;const B=[...x.a.querySelectorAll("button")];
const iv=setInterval(()=>{B.forEach(b=>{b.textContent="";b.k=0});const i=x.R()*9|0,bm=x.c.b&&x.R()<.3;B[i].textContent=bm?"💣":"🐹";B[i].k=bm?-1:1},x.c.f);
B.forEach(b=>b.onpointerdown=()=>{if(!b.k)return;x.S(Math.max(0,x.v+(b.k>0?1:-3)));b.k=0;b.textContent=""});x.T(x.c.t,()=>{clearInterval(iv);x.end()})};
E.stop=x=>{let k=0,t0,iv,run=0;const T=x.c.t,b=document.createElement("button");b.className="rz";b.style.background="#37f";b.textContent="Objectif : "+T+" s\nTape pour lancer";x.a.append(b);
b.onpointerdown=()=>{if(k>2)return;if(!run){run=1;b.style.background="#2c5";t0=Date.now();iv=setInterval(()=>{const s=(Date.now()-t0)/1e3;b.textContent=x.c.h&&s>2?"?":s.toFixed(2)},30)}
else{run=0;clearInterval(iv);const e=Date.now()-t0,d=Math.abs(e-T*1e3);x.S(x.v+Math.max(0,1000-d));b.style.background="#37f";b.textContent=(e/1e3).toFixed(2)+" s\nÉcart : "+d+" ms";if(++k==3)setTimeout(()=>x.end(),1500)}}};
E.bar=x=>{let r=0,o=x.R()*2,t0=Date.now(),id,P=0;x.a.innerHTML="<div class=bar><i class=mid></i><b id=cu></b></div><button class=big id=bt>STOP</button>";const cu=x.a.querySelector("#cu");
const f=()=>{const u=(o+(Date.now()-t0)*x.c.s/1e3)%2;P=u<1?u:2-u;cu.style.left=P*100+"%";id=requestAnimationFrame(f)};f();
x.a.querySelector("#bt").onpointerdown=()=>{x.S(x.v+Math.round(Math.max(0,100-Math.abs(P-.5)*200)));if(++r==5){cancelAnimationFrame(id);x.end()}else{o=x.R()*2;t0=Date.now()}}};
E.fall=x=>{const[A,Bd]=x.c.e;const iv=setInterval(()=>{const d=document.createElement("button"),ok=x.R()<.65;d.className="fl";d.textContent=ok?A:Bd;d.style.left=(x.R()*80+4)+"%";
d.onpointerdown=()=>{if(d.p)return;d.p=1;x.S(Math.max(0,x.v+(ok?1:-2)));d.remove()};d.onanimationend=()=>d.remove();x.a.append(d)},550);x.T(25,()=>{clearInterval(iv);x.end()})};
E.guess=x=>{let r=0;const n=()=>{const o=x.R()*2|0;x.a.innerHTML=`<div class=q>Manche ${r+1}/10<br>Quelle couleur ?</div><div class=g2><button style="background:#e33" data-c=0>Rouge</button><button style="background:#37f" data-c=1>Bleu</button></div>`;
x.a.querySelectorAll("button").forEach(b=>b.onclick=()=>{const ok=b.dataset.c==o;if(ok)x.S(x.v+1);x.a.innerHTML=`<div class=q>${ok?"✅":"❌"}</div>`;setTimeout(()=>++r==10?x.end():n(),500)})};n()};
function run(gm,seed,done){const a=$("#arena"),R=rng(seed);let over=0,t,iv;
const x={a,R,c:gm.c,v:0,S(v){x.v=v;$("#sc").textContent=v},end(v){if(over)return;over=1;clearInterval(iv);done(Math.max(0,v??x.v))},
T(s,f){t=s;$("#tm").textContent="⏱ "+t;iv=setInterval(()=>{$("#tm").textContent="⏱ "+--t;if(t<=0){clearInterval(iv);(f||x.end)()}},1e3)}};
a.innerHTML="";x.S(0);$("#tm").textContent="";E[gm.e](x)}

// ===== Navigation / lobby =====
const sec=id=>{document.querySelectorAll("section").forEach(s=>s.classList.toggle("on",s.id==id));document.body.classList.toggle("ig",id=="g");$("#n1").classList.toggle("on",id!="l");$("#n2").classList.toggle("on",id=="l")};
$("#n1").onclick=()=>sec("h");$("#n2").onclick=()=>{sec("l");lb()};
$("#gc").innerHTML=`<p class=m>Jeu du jour · ${TH?"🧠 Réflexion":"🤪 Pour rire"}</p><h2>${G.n}</h2><p>${G.d}</p>`;
$("#nm").value=name;
const slots=N=>$("#sl").innerHTML=[0,1,2].map(i=>`<div class="sl ${N[i]?"f":""}">${N[i]?esc(N[i][0].toUpperCase()):"?"}</div>`).join("");slots([]);
let busy=0;const qr=db.ref("q");
const rid=()=>Math.random().toString(36).slice(2,9);
const join=()=>qr.transaction(c=>{const p=c&&c.p||{},n=Object.keys(p).length;
if(!c||!c.rid||!n||(c.done&&n>=3&&!p[uid]))c={rid:rid(),p:{}};else if(c.done&&n<3){delete c.done;c.rid=rid()}else if(c.done)return c;
c.p[uid]=name;if(Object.keys(c.p).length>=3)c.done=1;return c},()=>db.ref("q/p/"+uid).onDisconnect().remove());
const onQ=s=>{if(!busy)return;const c=s.val(),p=c&&c.p||{},N=Object.values(p);
if(!p[uid]||(c.done&&N.length<3)){join();return}
slots(N);$("#st").textContent=N.length+"/3 joueurs…";
if(c.done&&N.length>=3){busy=0;qr.off("value",onQ);db.ref("q/p/"+uid).onDisconnect().cancel();start(c.rid,N)}};
const reset=()=>{busy=0;$("#go").textContent="Rejoindre une partie";$("#nm").disabled=false;$("#st").textContent="";slots([])};
const leave=()=>{qr.off("value",onQ);const r=db.ref("q/p/"+uid);r.remove();r.onDisconnect().cancel();reset()};
$("#go").onclick=()=>{if(busy)return leave();const v=$("#nm").value.trim();if(!v)return $("#nm").focus();name=localStorage.n=v;busy=1;
$("#go").textContent="Quitter la file";$("#nm").disabled=true;$("#st").textContent="Connexion…";qr.on("value",onQ)};
if(CFG.apiKey=="TON_API_KEY"){$("#st").textContent="⚠️ Configure Firebase dans index.html";$("#go").disabled=true}

function start(id,N){db.ref("q/p/"+uid).remove();sec("g");$("#tm").textContent="";$("#sc").textContent="0";let c=3;
$("#arena").innerHTML=`<h2>🎉 Partie trouvée !</h2><p class=m>${N.map(esc).join(" · ")}</p><p class=m>${G.n}</p><div class=q id=cd>3</div>`;
const iv=setInterval(()=>{if(--c)$("#cd").textContent=c;else{clearInterval(iv);run(G,id+G.n,s=>fin(id,s))}},1000)}
function fin(id,s){$("#arena").innerHTML=`<div class=q>${s}</div><p class=m>Ton score · en attente des autres…</p>`;
const rr=db.ref("r/"+id);let shown=0,lv={};const f=()=>{if(shown)return;shown=1;rr.off();res(lv);setTimeout(()=>rr.child(uid).remove(),60000)};
rr.on("value",sn=>{lv=sn.val()||{};if(Object.keys(lv).length>=3)f()});rr.child(uid).set({n:name,s});setTimeout(f,30000)}
function res(v){if(!v[uid])return;const L=Object.entries(v).sort((a,b)=>b[1].s-a[1].s),rk=e=>L.filter(f=>f[1].s>e[1].s).length,my=rk([uid,v[uid]]),pts=3-my,M=["🥇","🥈","🥉"];
const add=(p,n)=>db.ref(p+"/"+uid).transaction(c=>({n:name,p:(c&&c.p||0)+n})),now=new Date();add("lbd/"+dk(now),pts);add("lbw/"+dk(monday(now)),pts);
$("#r").innerHTML=`<h1>${M[my]}</h1><h2>${["Victoire !","2e place","3e place"][my]}</h2><ol>${L.map(e=>`<li class="${e[0]==uid?"me":""}"><b>${M[rk(e)]}</b><span>${esc(e[1].n)}</span><em>${e[1].s}</em></li>`).join("")}</ol><p class=m>+${pts} point${pts>1?"s":""} au classement</p><button class=btn id=ag>Rejouer</button>`;
$("#ag").onclick=()=>{reset();sec("h")};sec("r")}

// ===== Classements =====
let lt="d",wo=0;
$("#td").onclick=()=>{lt="d";$("#td").classList.add("on");$("#ws").classList.remove("on");lb()};
$("#ws").onclick=()=>{lt="w";$("#ws").classList.add("on");$("#td").classList.remove("on");lb()};
$("#pv").onclick=()=>{wo++;lb()};$("#nx").onclick=()=>{wo=Math.max(0,wo-1);lb()};
function lb(){const n=new Date(),m=monday(new Date(n.getFullYear(),n.getMonth(),n.getDate()-7*wo)),d=lt=="d";
$("#pv").style.visibility=$("#nx").style.visibility=d?"hidden":"visible";$("#nx").disabled=!wo;
$("#wl").textContent=d?"Aujourd'hui · "+G.n:"Semaine du "+m.toLocaleDateString("fr-FR",{day:"numeric",month:"short"});
db.ref(d?"lbd/"+dk(n):"lbw/"+dk(m)).once("value",s=>{const L=Object.entries(s.val()||{}).sort((a,b)=>b[1].p-a[1].p).slice(0,50);
$("#list").innerHTML=L.length?L.map(([k,v],i)=>`<li class="${k==uid?"me":""}"><b>${["🥇","🥈","🥉"][i]||i+1}</b><span>${esc(v.n)}</span><em>${v.p} pts</em></li>`).join(""):"<p class=m>Personne n'a encore joué…</p>"})}
document.addEventListener("visibilitychange",()=>{if(!document.hidden&&dk(new Date())!=D0&&!busy)location.reload()});
