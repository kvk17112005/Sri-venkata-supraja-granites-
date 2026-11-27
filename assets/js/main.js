const WA="917989695978";
const LOGO="./assets/images/logo.png";
document.querySelectorAll("[data-lg]").forEach(i=>i.src=LOGO);
const I=["./assets/images/granite-01.webp",
"./assets/images/granite-02.webp",
"./assets/images/granite-03.webp",
"./assets/images/granite-04.webp",
"./assets/images/granite-05.webp",
"./assets/images/granite-06.webp",
"./assets/images/granite-07.webp",
"./assets/images/granite-08.webp",
"./assets/images/granite-09.webp",
"./assets/images/granite-10.webp",
"./assets/images/granite-11.webp",
"./assets/images/granite-12.webp",
"./assets/images/granite-13.webp",
"./assets/images/granite-14.webp",
"./assets/images/granite-15.webp",
"./assets/images/granite-16.webp",
"./assets/images/granite-17.webp",
"./assets/images/granite-18.webp",
"./assets/images/granite-19.webp",
"./assets/images/granite-20.webp"];
const P=[["Tan Brown",
"Rich brown with copper crystals",
[5,
19,
1,
16]],
["Copper Brown",
"Warm red-brown, bold pattern",
[18]],
["Imperial Red",
"Deep red, fine grain",
[9,
12,
13,
10]],
["Ruby Red",
"Smooth solid red",
[17]],
["Forest Green",
"Dark green with pale crystals",
[7,
6]],
["Steel Grey",
"Classic light grey granite",
[2,
3,
14,
15]],
["Black Sparkle",
"Black with silver specks",
[4,
11]],
["Absolute Black",
"Mirror-polish pure black",
[8]],
["Hassan Green",
"Dark green-grey, fine speckle",
[20]]];
const $=i=>document.getElementById(i),u=i=>`url(${I[i-1]})`,L=n=>`https://wa.me/${WA}?text=`+encodeURIComponent(n?`Hello! I'm interested in ${n} granite. Please share details.`:"Hello! I'd like to enquire about your granite slabs.");
const io=new IntersectionObserver(es=>es.forEach(e=> {
  if(e.isIntersecting) {
    e.target.classList.add("in");io.unobserve(e.target)
  }
}
), {
  threshold:.12
}
);
for(const id of["top","fl","hq","hc","cw","gq"])$(id).href=L();
const ring=$("ring");
[...new Set(P.map(p=>p[2][0]))].forEach((s,k,a)=> {
  const d=document.createElement("div");d.style.backgroundImage=u(s);d.dataset.i=s;d.style.transform=`rotateY(${k*360/a.length}deg) translateZ(${Math.max(270,a.length*37)}px)`;ring.appendChild(d)
}
);
function card(p,k) {
  const c=document.createElement("div");
  c.className="card rv";
  c.style.animationDelay=(k%4)*90+"ms";
  c.innerHTML=`<div class="im" style="background-image:${u(p[2][0])}"><div class="im2" style="background-image:${u(p[2][1]||p[2][0])}"></div></div><div class="tx"><h3>${p[0]}</h3><small>${p[1]} · ${p[2].length} photo${p[2].length>1?"s":""}</small><div class="row"><a class="btn" target="_blank" rel="noopener" href="${L(p[0])}" onclick="event.stopPropagation()">Enquiry</a><span class="btn o">View</span></div></div>`;
  c.onclick=()=>location.hash="stone-"+k;
  c.onmousemove=e=> {
    const r=c.getBoundingClientRect(),
    x=(e.clientX-r.left)/r.width-.5,
    y=(e.clientY-r.top)/r.height-.5;
    c.style.transform=`rotateY(${x*14}deg) rotateX(${-y*14}deg) translateZ(10px)`
  }
  ;
  c.onmouseleave=()=>c.style.transform="";
  io.observe(c);
  return c
}
{
  const tr=document.createElement("div");
  tr.className="fgt";
  [0,
  1].forEach(()=>P.forEach((p,k)=> {
    const c=card(p,k);c.classList.remove("rv");tr.appendChild(c)
  }
  ));
  $("fg").className="fgw";
  $("fg").appendChild(tr)
}
let f="All";
function draw() {
  const ch=$("chips");
  ch.innerHTML="";
  ["All",
  ...P.map(p=>p[0])].forEach(n=> {
    const b=document.createElement("button");b.className="chip"+(n==f?" on":"");b.textContent=n;b.onclick=()=> {
      f=n;draw()
    }
    ;ch.appendChild(b)
  }
  );
  const g=$("grid");
  g.innerHTML="";
  P.forEach((p,k)=> {
    if(f=="All"||f==p[0])g.appendChild(card(p,k))
  }
  )
}
draw();
function stone(k) {
  const p=P[k];
  if(!p) {
    location.hash="collection";
    return
  }
  $("sd").innerHTML=`<div><div class="big" id="bg"></div><div class="th" id="th"></div></div><div class="inf"><a class="back" href="#collection">← All granites</a><h1>${p[0]}</h1><p class="lead2">${p[1]}</p><a class="btn" target="_blank" rel="noopener" href="${L(p[0])}">💬 Enquire on WhatsApp</a><a class="btn o" href="tel:+919966663378">📞 Call</a><div class="tags"><span>Flooring</span><span>Countertops</span><span>Staircases</span><span>Wall Cladding</span></div>${facts(k)}<small>Price on request. Message us for sizes, quantity and delivery.</small></div>`;
  const show=i=> {
    $("bg").style.backgroundImage=u(i);
    [...$("th").children].forEach(t=>t.classList.toggle("on",t.dataset.i==i))
  }
  ;
  p[2].forEach(i=> {
    const t=document.createElement("i");t.dataset.i=i;t.style.backgroundImage=u(i);t.onclick=()=>show(i);$("th").appendChild(t)
  }
  );
  show(p[2][0]);
  $("mg").innerHTML="";
  P.forEach((q,j)=> {
    if(j!=k&&$("mg").children.length<3)$("mg").appendChild(card(q,j))
  }
  )
}
const V=["home",
"collection",
"process",
"guide",
"about",
"contact",
"privacy",
"terms"];
function route() {
  let h=location.hash.slice(1)||"home",
  v=h;
  if(h.startsWith("stone-")) {
    stone(+h.slice(6));
    v="stone"
  }
  else if(!V.includes(h))v=h="home";
  document.querySelectorAll(".vw").forEach(x=>x.classList.toggle("on",x.dataset.p==v));
  document.querySelectorAll("[data-l]").forEach(l=>l.classList.toggle("on",l.dataset.l==(v=="stone"?"collection":v)));
  document.querySelectorAll(".vw.on .rv:not(.in)").forEach(x=>io.observe(x));
  scrollTo(0,0);
  if(typeof chk=="function")setTimeout(chk,60)
}
const cur=$("cur");
addEventListener("hashchange",()=> {
  cur.classList.remove("go");void cur.offsetWidth;cur.classList.add("go");setTimeout(route,420)
}
);
document.querySelectorAll(".split").forEach(h=> {
  let n=0;h.innerHTML=h.innerHTML.split("<br>").map(l=>l.split(" ").map(w=>`<span class="w" style="animation-delay:${(.2+n++*.14).toFixed(2)}s">${w}</span>`).join(" ")).join("<br>")
}
);
const cn=$("cn");
let c0=0;
new IntersectionObserver((e,o)=> {
  if(e[0].isIntersecting) {
    o.disconnect();const t=setInterval(()=> {
      cn.textContent=++c0;if(c0>=P.length)clearInterval(t)
    }
    ,130)
  }
}
).observe(cn);
const sel=$("fs");
P.forEach(p=>sel.add(new Option(p[0])));
function upd() {
  $("fsend").href=`https://wa.me/${WA}?text=`+encodeURIComponent(`Hello! I'm ${$("fn").value.trim()||"a customer"}.\nInterested in: ${sel.value}\n${$("ft").value.trim()}`)
}
upd();
document.querySelectorAll(".cnt").forEach(el=> {
  new IntersectionObserver((e,o)=> {
    if(e[0].isIntersecting) {
      o.disconnect();const n=+el.dataset.n;let c=0;const t=setInterval(()=> {
        c=Math.min(n,c+Math.max(1,n/30|0));el.textContent=c;if(c>=n)clearInterval(t)
      }
      ,40)
    }
  }
  ).observe(el)
}
);
const R=document.documentElement.style;
I.forEach((s,i)=>R.setProperty("--i"+(i+1),`url(${s})`));
R.setProperty("--b2","var(--i9)");
R.setProperty("--b3","var(--i20)");
document.querySelectorAll(".gal").forEach(g=>g.querySelectorAll(".gr").forEach((r,n)=> {
  const a=I.map((_,i)=>i+1);if(n)a.reverse();r.innerHTML=a.concat(a).map(i=>`<div class="gi" style="background-image:var(--i${i})"></div>`).join("")
}
));
document.querySelectorAll("h2.rv").forEach(h=> {
  if(h.children.length)return;h.classList.add("sp");h.innerHTML=h.textContent.split(" ").map((w,i)=>`<span class="wd" style="--i:${i}">${w}</span>`).join(" ")
}
);
const cg=$("cg");
addEventListener("mousemove",e=> {
  cg.style.transform=`translate(${e.clientX}px,${e.clientY}px)`;const b=e.target.closest&&e.target.closest(".btn");if(b) {
    const r=b.getBoundingClientRect();b.style.translate=`${(e.clientX-r.left-r.width/2)*.18}px ${(e.clientY-r.top-r.height/2)*.28}px`
  }
}
);
document.addEventListener("mouseout",e=> {
  const b=e.target.closest&&e.target.closest(".btn");if(b)b.style.translate=""
}
);
const spc=$("spc"),sp=$("sp");
addEventListener("scroll",()=> {
  const f=scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight);spc.style.strokeDashoffset=132*(1-f);sp.classList.toggle("on",scrollY>250)
}
, {
  passive:true
}
);
sp.onclick=()=>scrollTo( {
  top:0,behavior:"smooth"
}
);
document.querySelectorAll(".band,.pic,.cbox,.gal").forEach(e=> {
  e.classList.add("cr");io.observe(e)
}
);
document.querySelectorAll(".mqt").forEach(m=> {
  m.innerHTML=Array(4).fill(P.map(p=>`<span class="np"><i style="background-image:var(--i${p[2][0]})"></i>${p[0]}</span>`).join("")).join("")
}
);
document.querySelectorAll(".lead.rv").forEach(p=> {
  if(p.children.length)return;p.innerHTML=p.textContent.split(" ").map((w,i)=>`<span class="lw" style="--i:${Math.min(i,40)}">${w}</span>`).join(" ")
}
);
const W=["Premium Granite Slabs",
"Mirror Polish Finish",
"Direct From Our Factory",
"Tadipatri, Andhra Pradesh"];
let wi=0;
const rw=$("rw");
function tw() {
  rw.innerHTML=`<span>${W[wi++%W.length]}</span>`
}
tw();
setInterval(()=> {
  if(!document.hidden)tw()
}
,2800);
$("annt").innerHTML=Array(10).fill(["Factory Direct","Prices on Request","Enquire on WhatsApp","Tadipatri · Andhra Pradesh"].map(x=>`<span>${x}</span>`).join("")).join("");
function chk() {
  document.querySelectorAll(".cr:not(.in)").forEach(e=> {
    const r=e.getBoundingClientRect();if(r.width&&r.top<innerHeight*.9&&r.bottom>0)e.classList.add("in")
  }
  )
}
let ck=0;
const qc=()=> {
  if(!ck)ck=requestAnimationFrame(()=> {
    ck=0;chk()
  }
  )
}
;
addEventListener("scroll",qc, {
  passive:true
}
);
addEventListener("resize",qc);
const SI=[
{
  o:"Karimnagar region, Telangana",
  l:"Deep brown base with black, grey and reddish-brown tones",
  a:"Chestnut Brown",
  s:[["Density",
  "≈ 2706 kg/m³"],
  ["Water absorption",
  "≈ 0.11%"],
  ["Compressive strength",
  "≈ 182 N/mm²"]],
  u:"Countertops, wall cladding, flooring, stairs"
}
,
{
  o:"India (exact quarry varies by supplier)",
  l:"Medium grain, golden-brown base with a copper hue",
  a:"",
  s:[],
  u:"Countertops, flooring, wall cladding",
  n:"No published lab values found for this variety."
}
,
{
  o:"Ilkal area, Karnataka (as 'New Imperial Red')",
  l:"Deep red with black and grey flecks, fine grain",
  a:"New Imperial Red",
  s:[["Density",
  "≈ 2625 kg/m³"],
  ["Water absorption",
  "≈ 0.12%"],
  ["Compressive strength",
  "≈ 217 MPa"],
  ["Geological age",
  "≈ 800 million years (Pre-Cambrian)"]],
  u:"Countertops, flooring, cladding, monuments",
  n:"Suppliers disagree on the exact origin of red granites sold under this name."
}
,
{
  o:"Karnataka (Indian Bureau of Mines list); some suppliers cite other states",
  l:"Deep red with black and grey speckles, smooth finish",
  a:"",
  s:[["Water absorption",
  "typically 0.15–0.25%"],
  ["Compressive strength",
  "typically 180–220 MPa"],
  ["Hardness",
  "Mohs 6–7"]],
  u:"Countertops, flooring, stairs, cladding",
  n:"Values are typical ranges, not tested figures for our stock."
}
,
{
  o:"Chittoor, Andhra Pradesh",
  l:"Dense dark-green base with a very fine, even speckle of black and light grains",
  a:"",
  s:[["Hardness",
  "Mohs 6–7"],
  ["Composition",
  "Quartz 20–40%, alkali feldspar 35–60%, plagioclase 10–25%, plus biotite and hornblende"],
  ["Finishes",
  "Polished, honed, leathered"]],
  u:"Kitchen worktops, vanities, staircases, fireplaces, cladding, outdoor use",
  n:"Annual sealing is recommended; use pH-neutral cleaners."
}
,
{
  o:"Chimakurthy and Yerragondapalem, Prakasam District, Andhra Pradesh",
  l:"Silvery medium-to-dark grey with black and white flecks",
  a:"Silver Pearl, AP Grey",
  s:[["Density",
  "≈ 2560 kg/m³"],
  ["Water absorption",
  "≈ 0.62%"],
  ["Compressive strength",
  "≈ 157 MPa"]],
  u:"Worktops, stairs, wall and floor tiles, memorials"
}
,
{
  o:"No single standard origin (trade name)",
  l:"Black base with reflective silver flecks",
  a:"",
  s:[],
  u:"Countertops, flooring, cladding",
  n:"'Black Sparkle' is a trade name with no fixed standard; it resembles Jet Black from southern India and is a different stone from Black Galaxy. Ask us about the slabs we hold."
}
,
{
  o:"Grade label: Karnataka (Chamarajanagar) and Andhra Pradesh / Telangana",
  l:"Uniform deep black without gold or silver specks",
  a:"Jet Black, Nero Assoluto",
  s:[["Density",
  "≈ 2960 kg/m³ (Chamarajanagar)"],
  ["Water absorption",
  "≈ 0.05–0.15%"],
  ["Compressive strength",
  "≈ 313 MPa (Chamarajanagar)"],
  ["Hardness",
  "Mohs 6–7"]],
  u:"Countertops, flooring, monuments, cladding",
  n:"Figures are for the Chamarajanagar stone; other sources of 'Absolute Black' differ."
}
,
{
  o:"Dumgere (Sigegudi area), Hassan District, Karnataka",
  l:"Medium grain, dark grey-green",
  a:"Verde India, Star Green, Dumgere Green",
  s:[["Density",
  "≈ 2820 kg/m³"],
  ["Water absorption",
  "≈ 0.4%"],
  ["Compressive strength",
  "≈ 206 MPa"]],
  u:"Flooring, countertops, cladding"
}
];
const SRC=[["Stone Contact",
"https://www.stonecontact.com"],
["Indian Bureau of Mines Yearbook",
"https://ibm.gov.in"],
["In2stone",
"https://in2stone.co.uk"],
["Litos Online",
"https://www.litosonline.com"]];
const IM= {
}
;
P.forEach((p,k)=>p[2].forEach(i=>IM[i]=k));
function facts(k) {
  const d=SI[k];
  if(!d)return"";
  const dl=d.s.length?`<dl>${d.s.map(r=>`<dt>${r[0]}</dt><dd>${r[1]}</dd>`).join("")}</dl>`:"";
  return `<div class="sfx"><h4>About this granite</h4><p><b>Origin:</b> ${d.o}<br><b>Look:</b> ${d.l}${d.a?`<br><b>Also known as:</b> ${d.a}`:""}<br><b>Common uses:</b> ${d.u}</p>${dl}${d.n?`<p class="nt">${d.n}</p>`:""}<p class="nt">General information for this type of granite compiled from public sources (${SRC.map(s=>`<a href="${s[1]}" target="_blank" rel="noopener">${s[0]}</a>`).join(", ")}). Shade and pattern vary from block to block, and figures are typical values, not test results for our stock. Ask us to confirm for the slab you want.</p></div>`
}
const md=document.createElement("div");
md.className="mdl";
md.setAttribute("role","dialog");
md.setAttribute("aria-modal","true");
document.body.appendChild(md);
function closeM() {
  md.classList.remove("on");
  document.body.style.overflow=""
}
function openM(k,img) {
  const p=P[k];
  if(!p)return;
  md.innerHTML=`<div class="mdb"><button class="mdx" aria-label="Close">×</button><div class="mi" style="background-image:${u(img||p[2][0])}"></div><div class="mt"><h3>${p[0]}</h3><p class="tg">${p[1]}</p>${facts(k)}<div class="acts"><a class="btn" target="_blank" rel="noopener" href="${L(p[0])}">Enquire on WhatsApp</a><a class="btn o" href="#stone-${k}">Full details</a></div></div></div>`;
  md.classList.add("on");
  document.body.style.overflow="hidden";
  md.querySelector(".mdx").onclick=closeM;
  md.querySelector('a[href^="#stone"]').onclick=closeM;
  md.querySelector(".mdx").focus()
}
md.onclick=e=> {
  if(e.target===md)closeM()
}
;
addEventListener("keydown",e=> {
  if(e.key=="Escape")closeM()
}
);
addEventListener("hashchange",closeM);
document.addEventListener("click",e=> {
  const t=e.target.closest&&e.target.closest(".gi,#ring div");if(!t)return;let i=t.dataset.i;if(!i) {
    const m=(t.getAttribute("style")||"").match(/--i(\d+)/);i=m&&m[1]
  }
  if(i&&IM[i]!=null)openM(IM[i],i)
}
);
$("fst").innerHTML=P.map((p,k)=>`<li><a href="#stone-${k}">${p[0]}</a></li>`).join("");
$("fwa").href=L();
$("yr").textContent=new Date().getFullYear();
route();
