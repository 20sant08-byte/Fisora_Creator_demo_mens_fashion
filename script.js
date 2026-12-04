/* Mens Fashion · script.js · Developed by: Fisora Creator
   1) Put your WhatsApp number in WA below (country code + number, no + or spaces).
   2) Products live in the P list. Photos are in the images folder (images/<id>.jpg). */
const WA="910000000000";
const $=s=>document.querySelector(s);
const src=id=>typeof IMG!=="undefined"?IMG[id]:"images/"+id+".jpg";
const esc=s=>s.replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const wa=lines=>"https://wa.me/"+WA+"?text="+encodeURIComponent(lines.join("\n"));
const C={"Shirts":["Plain","Check","Half sleeve","Striped"],"T-shirts":["Half hand","Full hand","Printed","Striped"],"Pants":["Formal","Jeans"],"Shoes":["Formal","Casual"]};
const SEC=["Shirts","T-shirts","Shoes","Pants"];
const PR={"Shirts":[599,699],"T-shirts":[299,399],"Pants":[499,599],"Shoes":[599,699]};
const SZ={"Shirts":["S","M","L","XL","XXL"],"T-shirts":["S","M","L","XL","XXL"],"Pants":["28","30","32","34","36"],"Shoes":["UK 6","UK 7","UK 8","UK 9","UK 10"]};
const K={p1:"Cream#efe3c4",p2:"White#ffffff",p3:"Black#1a1a1a",c1:"Teal#1f6b5e,Beige#d9c3a0",c2:"Navy#1d2a4a,Brown#7a4a2b",c3:"Black#1a1a1a,Grey#9a9c98",h1:"Beige#d8c0a0",h2:"Black#1a1a1a,Rust#a8532b,Cream#f0d9a8",h3:"Navy#1d2a4a,Brown#6a3d2a,Cream#e6d3b8",s1:"Navy#1b2a4c,White#f4f4f4",s2:"Blue#3f5fa8,White#f4f4f4",s3:"Maroon#5b1a24",tf1:"Black#1a1a1a",tf2:"Teal#2f6e6a,Cream#e8e2d2",tf3:"Brown#9a7a5c",pr1:"White#ffffff,Black#1a1a1a",pr2:"Black#1a1a1a,White#f4f4f4",pr3:"Black#1a1a1a,White#f4f4f4",tp1:"Cream#efe6cd,Navy#1b2540",tp2:"Navy#1b2540,Grey#7f8d99,White#f4f4f4",tp3:"Green#1f5a4b,Cream#ece3d0",ht0:"Brown#8a4a32",ht1:"Navy#14405c",ht2:"Black#1c1f1c",ph1:"Black#1a1a1a",ph2:"Khaki#c9a66b",ph3:"Olive brown#7a6540",jp1:"Light blue#a9c8ea",jp2:"Washed black#2a2a2a",jp3:"Grey#6f7173",fs2:"Brown#8a3f1f",fs3:"Black#1a1a1a",cs1:"Tan#b5703a",cs2:"White#ffffff,Green#1f6b4e,Orange#e0962a"};
const P=[["ht0","Brown oversized graphic T-shirt","T-shirts","Half hand"],["ht1","Navy sunshine print T-shirt","T-shirts","Half hand"],["ht2","Tokyo Street print T-shirt","T-shirts","Half hand"],
["p1","Cream linen shirt","Shirts","Plain"],["p2","White cotton shirt","Shirts","Plain"],["p3","Black shirt","Shirts","Plain"],
["c1","Teal and beige check shirt","Shirts","Check"],["c2","Navy and brown check shirt","Shirts","Check"],["c3","Black and grey check shirt","Shirts","Check"],
["h1","Beige textured shirt","Shirts","Half sleeve"],["h2","Striped camp-collar shirt","Shirts","Half sleeve"],["h3","Abstract print shirt","Shirts","Half sleeve"],
["s1","Navy pinstripe shirt","Shirts","Striped"],["s2","Blue stripe shirt","Shirts","Striped"],["s3","Maroon seersucker shirt","Shirts","Striped"],
["tf1","Black henley T-shirt","T-shirts","Full hand"],["tf2","Teal zip-collar T-shirt","T-shirts","Full hand"],["tf3","Brown ribbed T-shirt","T-shirts","Full hand"],
["pr1","Castle print sweatshirt","T-shirts","Printed"],["pr2","Statue print layered T-shirt","T-shirts","Printed"],["pr3","Building print layered T-shirt","T-shirts","Printed"],
["tp1","Cream and navy striped polo","T-shirts","Striped"],["tp2","Navy and grey colour-block polo","T-shirts","Striped"],["tp3","Green and cream rugby polo","T-shirts","Striped"],
["ph1","Black pleated trousers","Pants","Formal"],["ph2","Khaki formal trousers","Pants","Formal"],["ph3","Olive-brown pleated trousers","Pants","Formal"],
["jp1","Light blue baggy jeans","Pants","Jeans"],["jp2","Black cargo jeans","Pants","Jeans"],["jp3","Grey tapered jeans","Pants","Jeans"],
["fs2","Brown brogue oxfords","Shoes","Formal"],["fs3","Black lace-up boots","Shoes","Formal"],
["cs1","Tan leather sneakers","Shoes","Casual"],["cs2","White and green sneakers","Shoes","Casual"]];
const IC={"Shirts":'<svg viewBox="0 0 48 48"><path d="M17 6l-11 5 4 9 5-2v24h18V18l5 2 4-9-11-5c-1 3-3 4-7 4s-6-1-7-4z"/><path d="M24 12v30"/></svg>',
"T-shirts":'<svg viewBox="0 0 48 48"><path d="M17 6l-12 6 4 8 6-3v23h18V17l6 3 4-8-12-6c-1 3-3 4-7 4s-6-1-7-4z"/></svg>',
"Pants":'<svg viewBox="0 0 48 48"><path d="M13 5h22l3 38H28l-4-24-4 24H10z"/><path d="M13 11h22"/></svg>',
"Shoes":'<svg viewBox="0 0 48 48"><path d="M4 30v-8l10-3 5 5h12c7 0 13 3 13 9v3H4z"/><path d="M4 36h40M20 24l3 3M25 25l3 3"/></svg>'};
const TC={"Shirts":["#234b43","#3d7266","#fff"],"T-shirts":["#b8955a","#d9bd85","#1a1405"],"Pants":["#17201e","#3b4a46","#fff"],"Shoes":["#7c9a8e","#b5cbc1","#10201c"]};
const S=[["Shirts","Shirts for every day","Plain, check and striped, from linen to cotton.",["c1","p2","h2"]],
["T-shirts","T-shirts and polos","Henleys, prints and rugby stripes.",["tf1","tp1","pr3"]],
["Pants","Pants that fit the plan","Pleated trousers, chinos and relaxed jeans.",["ph2","jp1","ph1"]],
["Shoes","Shoes, formal to casual","Brogues, boots and clean sneakers.",["fs2","cs2","cs1"]]];
const off=c=>Math.round((PR[c][1]-PR[c][0])/PR[c][1]*100);
const closeMenus=()=>document.querySelectorAll(".dd.open").forEach(x=>x.classList.remove("open"));
let f={cat:null,sub:null,q:""};

/* menus */
$("#nav").innerHTML=Object.keys(C).map(c=>`<div class="dd"><button class="fx" aria-haspopup="true">${c}</button><div class="menu">${C[c].map(s=>`<button class="fx" data-c="${c}" data-s="${s}">${s} ${c==="T-shirts"?"T-shirts":c.toLowerCase()}</button>`).join("")}</div></div>`).join("");
$("#nav").addEventListener("click",e=>{const b=e.target.closest("[data-s]"),d=e.target.closest(".dd");
if(b){f={cat:b.dataset.c,sub:b.dataset.s,q:""};$("#q").value="";closeMenus();document.activeElement.blur();render();$(".hero").scrollIntoView()}
else if(d){const o=d.classList.contains("open");closeMenus();if(!o)d.classList.add("open")}});
document.addEventListener("click",e=>{if(!e.target.closest(".dd"))closeMenus()});

/* search */
$("#q").addEventListener("input",e=>{f={cat:null,sub:null,q:e.target.value};render()});
$("#sf").addEventListener("submit",e=>{e.preventDefault();f={cat:null,sub:null,q:$("#q").value};render();if(f.q.trim())$(".hero").scrollIntoView()});

/* products */
function card(p){const[n,o]=PR[p[2]];return `<article class="card" tabindex="0" role="button" data-id="${p[0]}" data-c="${p[2]}" data-s="${p[3]}"><img src="${src(p[0])}" alt="${p[1]}" loading="lazy"><div><h3>${p[1]}</h3><span>${p[3]}</span><p class="price"><b>₹${n}</b><s>₹${o}</s><em>${off(p[2])}% off</em></p></div></article>`}
function pre(cat,it){const sb=C[cat];return sb.length>=4?sb.map(s=>it.find(p=>p[3]===s)).filter(Boolean):sb.flatMap(s=>it.filter(p=>p[3]===s).slice(0,2))}
function render(){const q=f.q.trim().toLowerCase(),list=!!(f.cat||q);document.body.classList.toggle("list",list);let h="",n=0;
for(const cat of SEC){if(f.cat&&f.cat!==cat)continue;
const it=P.filter(p=>p[2]===cat&&(!f.sub||p[3]===f.sub)&&(!q||(p[1]+" "+p[3]+" "+cat).toLowerCase().includes(q)));
if(!it.length&&!f.cat)continue;n+=it.length;const sh=list?it:pre(cat,it);
h+=`<div class="sec"><div class="sh"><h2>${IC[cat]}<span>${f.sub?f.sub+" ":""}${cat}</span><small>${it.length} item${it.length===1?"":"s"}</small></h2>${!list&&it.length>sh.length?`<button class="more fx" data-go="${cat}">View all ${cat.toLowerCase()} →</button>`:""}</div>${sh.length?`<div class="grid">${sh.map(card).join("")}</div>`:`<div class="empty">No ${f.sub?f.sub.toLowerCase()+" ":""}${cat.toLowerCase()} yet. Photos for this group are coming soon.</div>`}</div>`}
if(!n&&!f.cat)h=`<div class="empty">Nothing matches “${esc(f.q)}”. Try a word like shirt, jeans or sneakers.</div>`;
if(list)h=`<div class="bar"><span>Showing ${n} item${n===1?"":"s"}</span><button class="clear fx" data-home>← Home</button></div>`+h+`<div class="backbar"><button class="back fx" data-home>← Back to Home</button></div>`;
$("#list").innerHTML=h;$("#list").classList.toggle("pv",!list);$("#fab").hidden=!list;if(f.cat&&typeof go==="function"){const k=S.findIndex(s=>s[0]===f.cat);if(k>=0&&k!==i)go(k)}if(typeof layHero==="function")requestAnimationFrame(layHero)}
function home(){f={cat:null,sub:null,q:""};$("#q").value="";render();scrollTo({top:0,behavior:"smooth"})}
document.addEventListener("click",e=>{const g=e.target.closest("[data-go]");
if(g){f={cat:g.dataset.go,sub:null,q:""};$("#q").value="";render();$(".hero").scrollIntoView()}
else if(e.target.closest("[data-home]")){e.preventDefault();home()}});
$("#list").addEventListener("click",e=>{const c=e.target.closest(".card");if(!c||e.target.closest("[data-go]"))return;
if($("#list").classList.contains("pv")){f={cat:c.dataset.c,sub:c.dataset.s,q:""};render();$(".hero").scrollIntoView()}else openP(c.dataset.id)});
$("#list").addEventListener("keydown",e=>{const c=e.target.closest(".card");if(c&&e.key==="Enter")c.click()});

/* category tiles */
$("#cats").innerHTML=["Shirts","T-shirts","Pants","Shoes"].map(c=>`<button class="tile fx" data-go="${c}" style="--a:${TC[c][0]};--b:${TC[c][1]};--c:${TC[c][2]}">${IC[c]}<b>${c}</b><span>${P.filter(p=>p[2]===c).length} styles · from ₹${PR[c][0]}</span></button>`).join("");

/* product view */
const ov=$("#ov");let cur=null,sz=null,cl=null,lastF=null;
function link(){const p=cur,cn=K[p[0]].split(",").map(s=>s.split("#")[0]).join(" and ");
$("#pask").href=wa(["Hello Mens Fashion 👋","I would like to order this item:","","🛍️ Product: "+p[1],"📂 Category: "+p[2]+" / "+p[3],"🎨 Colour: "+(cl||cn),"📏 Size: "+(sz||"Please suggest"),"💰 Price: ₹"+PR[p[2]][0],"","Please confirm availability and delivery details. Thank you!"])}
function draw(){const p=cur,[n,o]=PR[p[2]];$("#pimg").src=src(p[0]);$("#pimg").alt=p[1];$("#poff").textContent=off(p[2])+"% OFF";
$("#pcat").textContent=p[2]+" / "+p[3];$("#pname").textContent=p[1];$("#pnow").textContent="₹"+n;$("#pold").textContent="₹"+o;$("#ppct").textContent=off(p[2])+"% off";
$("#pcol").innerHTML=K[p[0]].split(",").map(s=>{const c=s.split("#");return `<button class="sw" aria-pressed="false" data-k="${c[0]}"><i style="background:#${c[1]}"></i><span>${c[0]}</span></button>`}).join("");
$("#psz").innerHTML=SZ[p[2]].map(s=>`<button class="chip fx" aria-pressed="false" data-z="${s}">${s}</button>`).join("");
$("#more").innerHTML=P.filter(q=>q[2]===p[2]&&q[3]===p[3]&&q[0]!==p[0]).map(q=>`<button data-m="${q[0]}" aria-label="${q[1]}"><img src="${src(q[0])}" alt=""></button>`).join("")||"<span class='pnote'>This is the only one in this group so far.</span>";
const ch=p[2]==="Shirts"||p[2]==="T-shirts";$("#sct").hidden=!ch;$("#chart").hidden=true;$("#sct").setAttribute("aria-expanded","false");link()}
function openP(id){cur=P.find(p=>p[0]===id);sz=null;cl=null;lastF=document.activeElement;draw();ov.hidden=false;document.body.style.overflow="hidden";$("#x").focus()}
function shut(){ov.hidden=true;document.body.style.overflow="";if(lastF)lastF.focus()}
ov.addEventListener("click",e=>{const z=e.target.closest("[data-z]"),m=e.target.closest("[data-m]"),s=e.target.closest(".sw");
if(e.target===ov||e.target.closest("#x")||e.target.closest("#back2"))shut();
else if(e.target.closest("#sct")){const h=$("#chart").hidden;$("#chart").hidden=!h;$("#sct").setAttribute("aria-expanded",h)}
else if(s){cl=cl===s.dataset.k?null:s.dataset.k;[...$("#pcol").children].forEach(b=>b.setAttribute("aria-pressed",String(cl!==null&&b===s)));link()}
else if(z){sz=z.dataset.z;[...$("#psz").children].forEach(b=>b.setAttribute("aria-pressed",String(b===z)));link()}
else if(m){cur=P.find(p=>p[0]===m.dataset.m);sz=null;cl=null;draw();ov.scrollTop=0}});
document.addEventListener("keydown",e=>{if(e.key==="Escape"){if(!ov.hidden)shut();closeMenus()}});

/* hero slider: 3D cube rotation. Each slide splits into a word panel and three image panels that flip in one by one */
let i=0;$("#track").innerHTML=S.map((s,k)=>`<div class="slide" role="group" aria-label="Slide ${k+1} of ${S.length}"><div class="part" style="--n:0"><h2>${s[1]}</h2><p>${s[2]}</p><button class="shop fx" data-go="${s[0]}">Shop ${s[0].toLowerCase()}</button></div><div class="pics">${s[3].map((x,m)=>`<img class="part" style="--n:${m+1}" src="${src(x)}" alt="">`).join("")}</div></div>`).join("");
$("#dots").innerHTML=S.map((s,k)=>`<button aria-label="Go to slide ${k+1}"></button>`).join("");
let ha=0,hhov=false,sx=null;const hv=$(".hero"),hr=()=>$(".view").offsetWidth/2/Math.tan(Math.PI/S.length);
function spinHero(){$("#track").style.transform=`translateZ(${-hr()}px) rotateY(${-ha}deg)`}
function layHero(){const v=$(".view"),t=$("#track"),sl=[...t.children],st=360/S.length;if(!v.offsetWidth)return;
t.style.transition="none";t.style.transform="none";v.style.height="";
sl.forEach(s=>{s.style.position="relative";s.style.inset="auto";s.style.transform="none"});
const h=Math.max(...sl.map(s=>s.offsetHeight));if(!h)return;v.style.height=h+"px";const R=hr();
sl.forEach((s,k)=>{s.style.position="absolute";s.style.inset="0";s.style.transform=`rotateY(${k*st}deg) translateZ(${R}px)`});
spinHero();requestAnimationFrame(()=>requestAnimationFrame(()=>t.style.transition=""))}
function go(n){n=(n+S.length)%S.length;let d=(n-i+S.length)%S.length;if(d>S.length/2)d-=S.length;ha+=d*(360/S.length);i=n;spinHero();[...$("#track").children].forEach((s,k)=>s.classList.toggle("on",k===i));[...$("#dots").children].forEach((b,k)=>b.setAttribute("aria-current",k===i))}
$("#prev").onclick=()=>go(i-1);$("#next").onclick=()=>go(i+1);$("#dots").onclick=e=>{const k=[...$("#dots").children].indexOf(e.target);if(k>=0)go(k)};
hv.addEventListener("mouseenter",()=>hhov=true);hv.addEventListener("mouseleave",()=>hhov=false);
hv.addEventListener("pointerdown",e=>{sx=e.clientX});hv.addEventListener("pointerup",e=>{if(sx===null)return;const dx=e.clientX-sx;sx=null;if(Math.abs(dx)>60)go(i+(dx<0?1:-1))});
addEventListener("resize",layHero);
if(!matchMedia("(prefers-reduced-motion: reduce)").matches)setInterval(()=>{if(!hhov&&ov.hidden&&!document.hidden&&!f.cat)go(i+1)},4500);

/* dark / light theme */
const root=document.documentElement,RM=matchMedia("(prefers-reduced-motion: reduce)").matches;
let th=null;try{th=localStorage.getItem("mf-theme")}catch(e){}
if(!th)th=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";
root.dataset.theme=th;$("#theme").setAttribute("aria-pressed",String(th==="dark"));
$("#theme").onclick=()=>{const t=root.dataset.theme==="dark"?"light":"dark";root.dataset.theme=t;$("#theme").setAttribute("aria-pressed",String(t==="dark"));try{localStorage.setItem("mf-theme",t)}catch(e){}};

/* 3D tilt on cards and category buttons */
document.addEventListener("pointermove",e=>{if(RM||e.pointerType==="touch")return;const t=e.target.closest&&e.target.closest(".card,.tile");if(!t)return;
const r=t.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
t.style.transform=`perspective(700px) rotateX(${(-y*10).toFixed(1)}deg) rotateY(${(x*12).toFixed(1)}deg) translateY(-6px)`});
document.addEventListener("pointerout",e=>{const t=e.target.closest&&e.target.closest(".card,.tile");if(t&&!t.contains(e.relatedTarget))t.style.transform=""});

/* click ripple effect */
document.addEventListener("pointerdown",e=>{const t=e.target.closest(".fx");if(!t)return;const r=t.getBoundingClientRect(),d=Math.max(r.width,r.height)*2,s=document.createElement("span");
s.className="rip";s.style.cssText=`width:${d}px;height:${d}px;left:${e.clientX-r.left-d/2}px;top:${e.clientY-r.top-d/2}px`;t.appendChild(s);setTimeout(()=>s.remove(),650)});

/* contact enquiry message */
const enq=()=>{$("#send").href=wa(["Hello Mens Fashion 👋","My name is "+($("#nm").value||"a customer")+".","","🔎 Looking for: "+$("#lk").dataset.v,"📝 Details: "+($("#ms").value||"Please share what is available."),"","Please get back to me. Thank you!"])};
["#nm","#ms"].forEach(s=>$(s).addEventListener("input",enq));enq();
/* green "Looking for" dropdown */
const lkb=$("#lk"),cso=$("#cso"),csOpen=o=>{cso.hidden=!o;lkb.setAttribute("aria-expanded",String(o))};
lkb.addEventListener("click",()=>csOpen(cso.hidden));
cso.addEventListener("click",e=>{const li=e.target.closest("li");if(!li)return;lkb.dataset.v=li.textContent;lkb.textContent=li.textContent;[...cso.children].forEach(x=>x.setAttribute("aria-selected",String(x===li)));csOpen(false);enq();lkb.focus()});
cso.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();e.target.click()}});
document.addEventListener("click",e=>{if(!e.target.closest("#cs"))csOpen(false)});
document.addEventListener("keydown",e=>{if(e.key==="Escape")csOpen(false)});
layHero();go(0);render();
