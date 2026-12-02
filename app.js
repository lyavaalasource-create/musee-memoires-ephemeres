const DATA_URL = "assets/collections.json";
const roomDefs = [
 {id:"hall",name:"Grand Hall",short:"Grand Hall",wing:"Cœur du musée",subtitle:"Le cœur du musée",caption:"Une rotonde monumentale où convergent les ailes du musée.",categories:[],neighbors:["circus","concerts","favorites","theatre","vestibule"],map:[565,300,970,700]},
 {id:"circus",name:"Galerie du cirque",short:"Cirque",wing:"Aile des arts du cirque",subtitle:"Piste et coulisses",caption:"Une piste circulaire, des agrès suspendus et les traces des artistes de cirque.",categories:["Cirque"],neighbors:["hall","jonglerie","clown","courtyardWest"],map:[170,100,560,270]},
 {id:"jonglerie",name:"Sous-galerie Jonglerie",short:"Jonglerie",wing:"Aile des arts du cirque",subtitle:"Le mouvement en équilibre",caption:"Des balles en lévitation et des trajectoires figées dans l'air.",categories:["Jonglerie"],neighbors:["circus","clown"],map:[180,270,350,375]},
 {id:"clown",name:"Sous-galerie Clown",short:"Clown",wing:"Aile des arts du cirque",subtitle:"L'art du décalage",caption:"Une petite scène circulaire et des vitrines théâtrales aux personnages insolites.",categories:["Clown"],neighbors:["circus","jonglerie"],map:[350,270,550,375]},
 {id:"theatre",name:"Galerie du théâtre",short:"Théâtre",wing:"Aile du théâtre",subtitle:"Scènes et récits",caption:"Un vestibule de velours et de laiton ouvre sur les multiples formes du théâtre.",categories:["Spectacles et théâtres"],neighbors:["hall","street","objects","conte","fire","courtyardEast"],map:[925,95,1080,270]},
 {id:"street",name:"Sous-galerie Théâtre de rue",short:"Théâtre de rue",wing:"Aile du théâtre",subtitle:"Le spectacle dans la cité",caption:"Une rue miniature traverse cette galerie aux décors de plein air.",categories:["Théâtre de rue"],neighbors:["theatre","objects"],map:[1080,95,1215,270]},
 {id:"objects",name:"Sous-galerie Théâtre d'objets",short:"Théâtre d'objets",wing:"Aile du théâtre",subtitle:"Les objets prennent la parole",caption:"Des objets ordinaires deviennent les protagonistes d'un théâtre miniature.",categories:[],neighbors:["theatre","street","marionettes"],map:[1215,95,1350,270]},
 {id:"marionettes",name:"Galerie Marionnettes et ombres",short:"Marionnettes et ombres",wing:"Aile du théâtre",subtitle:"Silhouettes en mouvement",caption:"Des castelets, des silhouettes et des ombres composent un théâtre de lumière.",categories:["Marionnettes et ombres"],neighbors:["objects","opera"],map:[1350,95,1490,195]},
 {id:"conte",name:"Galerie Conte",short:"Conte",wing:"Aile du théâtre",subtitle:"Histoires à ouvrir",caption:"Livres, fils et paysages miniatures invitent à entrer dans les récits.",categories:["Conte"],neighbors:["theatre","fire","hall"],map:[925,270,1080,375]},
 {id:"fire",name:"Galerie Spectacle de feu",short:"Spectacle de feu",wing:"Aile du théâtre",subtitle:"Lueurs et braises",caption:"Une galerie de lumières ambrées, de métal et de scénographies incandescentes.",categories:["Spectacle de feu"],neighbors:["theatre","conte","cabaret"],map:[1080,270,1215,375]},
 {id:"cabaret",name:"Galerie Cabaret, music-hall et entresort",short:"Cabaret",wing:"Aile du théâtre",subtitle:"Le petit monde du music-hall",caption:"Rideaux rouges, dorures et petites scènes composent un cabinet de spectacle.",categories:["Cabaret, music-hall et entresort"],neighbors:["fire","opera","hall"],map:[1215,270,1350,375]},
 {id:"opera",name:"Galerie Opéra et théâtre musical",short:"Opéra",wing:"Aile du théâtre",subtitle:"La scène en musique",caption:"Une scène miniature rassemble voix, partitions et décors lyriques.",categories:["Opéra et théâtre musical"],neighbors:["marionettes","cabaret","dance"],map:[1350,195,1490,355]},
 {id:"dance",name:"Galerie Danse, performance et installation",short:"Danse et performance",wing:"Aile du théâtre",subtitle:"Corps, espace et mouvement",caption:"Des installations suspendues donnent forme au mouvement et à la performance.",categories:["Danse, performance et installation"],neighbors:["opera","unknown","hall"],map:[1350,355,1490,465]},
 {id:"unknown",name:"Galerie Spectacle sans catégorie",short:"Sans catégorie",wing:"Aile du théâtre",subtitle:"Archives en suspens",caption:"Les références encore difficiles à classer sont conservées dans cette galerie d'archives.",categories:["Type de spectacle non déterminé"],neighbors:["dance","hall"],map:[1350,465,1490,560]},
 {id:"concerts",name:"Galerie des concerts",short:"Concerts",wing:"Aile des arts sonores",subtitle:"Une collection de sons",caption:"Vinyles, instruments, partitions et consoles dessinent une collection musicale.",categories:["Concert"],neighbors:["hall","courtyardWest"],map:[105,620,510,805]},
 {id:"favorites",name:"Galerie des films préférés",short:"Films préférés",wing:"Aile du cinéma",subtitle:"Le cinéma en mémoire",caption:"Des objets symboliques font apparaître les univers des films retenus dans la liste.",categories:["Films préférés"],neighbors:["hall","disliked","courtyardEast"],map:[1020,620,1215,805]},
 {id:"disliked",name:"Galerie des films les plus détestés",short:"Films détestés",wing:"Aile du cinéma",subtitle:"Le cinéma à rebours",caption:"Une salle plus ironique, où les souvenirs de cinéma sont présentés avec distance.",categories:["Films les plus détestés"],neighbors:["favorites","hall"],map:[1215,620,1410,805]},
 {id:"reserves",name:"Réserves",short:"Réserves",wing:"Espaces complémentaires",subtitle:"Ce qui attend d'être exposé",caption:"Les collections en attente et les références à compléter sont conservées ici.",categories:[],neighbors:["hall","workshop"],map:[460,25,730,180]},
 {id:"workshop",name:"Atelier de conservation",short:"Atelier",wing:"Espaces complémentaires",subtitle:"L'atelier du conservateur",caption:"Un atelier de restauration où les cartels et les objets sont préparés.",categories:[],neighbors:["reserves","hall"],map:[730,25,930,180]},
 {id:"courtyardWest",name:"Cour intérieure occidentale",short:"Cour ouest",wing:"Espaces complémentaires",subtitle:"Jardin intérieur",caption:"Une cour calme relie l'aile du cirque aux espaces centraux.",categories:[],neighbors:["circus","concerts","hall"],map:[170,375,465,620]},
 {id:"courtyardEast",name:"Cour intérieure orientale",short:"Cour est",wing:"Espaces complémentaires",subtitle:"Jardin intérieur",caption:"Une cour de lumière relie le théâtre et le cinéma au Grand Hall.",categories:[],neighbors:["theatre","favorites","hall"],map:[960,375,1230,620]},
 {id:"vestibule",name:"Vestibule d'entrée",short:"Vestibule",wing:"Entrée principale",subtitle:"Bienvenue",caption:"Le vestibule marque le seuil entre le monde extérieur et le musée.",categories:[],neighbors:["hall"],map:[560,700,930,845]}
];

const objectSymbols = {
  "Cirque":"◎","Jonglerie":"●","Clown":"♟","Spectacles et théâtres":"▣","Théâtre de rue":"✦",
  "Théâtre d'objets":"⚙","Marionnettes et ombres":"◐","Conte":"✧","Spectacle de feu":"♨",
  "Cabaret, music-hall et entresort":"✺","Opéra et théâtre musical":"♫","Danse, performance et installation":"♧",
  "Type de spectacle non déterminé":"▤","Concert":"♫","Films préférés":"✧","Films les plus détestés":"☻"
};
const filmProps = [
 ["royaume des abysses","🦆"],["si tu tends l’oreille","🐈"],["si tu tends l'oreille","🐈"],
 ["bola negra","🎺"],["cercle des poètes disparus","📖"],["figures de l’ombre","🧮"],
 ["miss peregrine","🏚"],["enfant particuliers","🏚"],["sherlock","🐕"],["final problem","🐕"],
 ["homme bicentenaire","🤖"],["térabitha","🪢"],["secret de térabitha","🪢"],
 ["premier contact","◉"],["merveilleuse histoire du temps","🪐"],
 ["french lover","🐕"],["l’amour ouf","🕶"],["amour ouf","🕶"],
 ["inestimable","🗝"],["tout le monde aime jeanne","🧳"]
];
const theatreProps = [
 ["Simple comme merci","🚚"],["Miss Mythe","🪞"],["L’histoire dont vous êtes l’héroïne","📖"],
 ["Léon","📮"],["Dark","⚔"],["Aux rat des pâquerettes","🪑"],["Le Vrai Spectacle","🎭"],
 ["Les intrépides","◐"],["En attendant Coco","🎎"],["Le bal des chats","🐈"],
 ["La machine à spectacle","⚙"],["Wooden swing band","🎺"],["Les fileuses de rêves","🧵"],
 ["Les 2mains","✋"],["Loup","🐺"],["En liberté","🎸"],["Attrape le bonheur","🎁"],
 ["L’intrépide dompteuse de feu","☂"],["Braise","🔥"],["Les Wawa’s","🚐"],
 ["Famille Tuvora","🎪"],["À ton étoile","✦"],["Carmen, cour d’assises","⚖"],
 ["Nobody","🎥"],["Queen-A-Man","✧"],["Murmuration","🕊"],["Le Solastarium","🪐"],
 ["La parégale","▤"],["Ying Yang","☯"],["Babino","▣"],["Tourista","🧳"],
 ["Manouche en caravane","🚐"],["Climax","🌍"],["La coloc drague","🖼"]
];
function symbolFor(item){
 const title=item.title.toLowerCase();
 for(const [key,sym] of [...filmProps,...theatreProps]) if(title.includes(key.toLowerCase())) return sym;
 if(item.category==="Concert"){
   const g=(item.genre||"").toLowerCase();
   if(g.includes("rap"))return "🎙"; if(g.includes("jazz"))return "🎺"; if(g.includes("électro"))return "🎛"; if(g.includes("rock")||g.includes("metal"))return "🎸"; return "♫";
 }
 if(title.includes("jongl")||title.includes("balle"))return "●";
 if(title.includes("feu")||title.includes("braise"))return "🔥";
 if(title.includes("marionnette")||title.includes("ombre"))return "🎭";
 if(title.includes("cirque")||title.includes("clown"))return "🎪";
 return objectSymbols[item.category] || "✧";
}
let records=[], roomData={}, currentRoom="hall", currentObject=null;
let visited=new Set(), discovered=new Set(), look=0, soundOn=false, audioCtx=null, dragStart=null, hoverTimer=null;
const $=id=>document.getElementById(id);
const slug=s=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
function roomFor(item){
 const cat=item.category;
 const direct=roomDefs.find(r=>r.categories.includes(cat));
 return direct?direct.id:"reserves";
}
function openOverlay(id){$(id).classList.remove("hidden")}
function closeOverlay(id){$(id).classList.add("hidden")}
function toast(message){const el=$("toast");el.textContent=message;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),2200)}
function persist(){try{localStorage.setItem("mme-progress",JSON.stringify({visited:[...visited],discovered:[...discovered]}))}catch(e){}}
function loadProgress(){try{const v=JSON.parse(localStorage.getItem("mme-progress")||"{}");visited=new Set(v.visited||[]);discovered=new Set(v.discovered||[])}catch(e){}}
function byRoom(id){return records.filter(r=>roomFor(r)===id)}
function renderRoom(id){
 currentRoom=id;playTone(420); const room=roomDefs.find(r=>r.id===id)||roomDefs[0]; visited.add(id);persist();
 $("roomName").textContent=room.name;$("sceneTitle").textContent=room.short.toUpperCase();$("sceneSubtitle").textContent=room.subtitle.toUpperCase();
 $("breadcrumb").innerHTML=`${room.wing.toUpperCase()} <span>•</span> ${room.short.toUpperCase()}`;
 $("sceneCaption").textContent=room.caption;$("viewHint").textContent="Glissez pour regarder autour de vous";
 $("roomDecor").innerHTML=Array.from({length:10},(_,i)=>`<i class="decor-orb" style="left:${10+(i*17)%80}%;top:${20+(i*23)%45}%;animation-delay:${i*-.42}s"></i>`).join("")+`<div class="room-banner">${room.subtitle.toUpperCase()}</div>`;
 renderObjects();renderDoors(room);renderMap();updateProgress();
}
function renderObjects(){
 const list=byRoom(currentRoom); const holder=$("hotspots");holder.innerHTML="";
 if(!list.length){holder.innerHTML=`<div class="empty-room"><span>✧</span><b>Une galerie en préparation</b><small>Les espaces complémentaires relient les collections et le parcours architectural.</small></div>`;return}
 list.forEach((item,index)=>{
   const el=document.createElement("button");el.className="artifact";el.type="button";el.dataset.id=item.id;
   const symbol=symbolFor(item);
   el.innerHTML=`<span class="artifact-shape">${symbol}</span><span class="artifact-base"></span><span class="artifact-label">${escapeHtml(item.title)}</span>${discovered.has(item.id)?'<i class="new-dot" title="Déjà découvert"></i>':''}`;
   el.setAttribute("aria-label",`Découvrir ${item.title}`);
   el.addEventListener("mouseenter",()=>{clearTimeout(hoverTimer);hoverTimer=setTimeout(()=>openObject(item.id),420)});
   el.addEventListener("mouseleave",()=>clearTimeout(hoverTimer));
   el.addEventListener("focus",()=>openObject(item.id));
   el.addEventListener("click",()=>openObject(item.id));
   holder.appendChild(el);
 });
}
function escapeHtml(s){return String(s||"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function renderDoors(room){
 const holder=$("doors");holder.innerHTML="";
 const destinations=room.neighbors.map(id=>roomDefs.find(r=>r.id===id)).filter(Boolean);
 destinations.slice(0,4).forEach(dest=>{
   const b=document.createElement("button");b.className="door";b.innerHTML=`<span>${escapeHtml(dest.short)}</span>`;b.title=`Entrer dans ${dest.name}`;b.addEventListener("click",()=>renderRoom(dest.id));holder.appendChild(b);
 });
}
function renderMap(){
 const svg=$("mapHotspots");svg.innerHTML="";
 roomDefs.forEach(r=>{
   if(!r.map)return;
   const [x1,y1,x2,y2]=r.map;const rect=document.createElementNS("http://www.w3.org/2000/svg","rect");
   rect.setAttribute("x",x1);rect.setAttribute("y",y1);rect.setAttribute("width",x2-x1);rect.setAttribute("height",y2-y1);rect.setAttribute("rx","18");
   rect.setAttribute("class","map-hotspot"+(visited.has(r.id)?" visited":"")+(currentRoom===r.id?" current":""));
   rect.setAttribute("tabindex","0");rect.setAttribute("role","button");rect.setAttribute("aria-label",r.name);
   rect.addEventListener("click",()=>{renderRoom(r.id);closeOverlay("mapPanel")});
   rect.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();renderRoom(r.id);closeOverlay("mapPanel")}});
   svg.appendChild(rect);
 });
}
function openObject(id){
 const item=records.find(r=>r.id===id);if(!item)return;currentObject=item;playTone(520);
 $("objectCategory").textContent=item.category.toUpperCase();
 $("objectTitle").textContent=item.title;
 $("objectArtist").textContent=item.artist?item.artist:(item.genre?item.genre:"Information non renseignée");
 $("objectDescription").textContent=item.description|| (item.genre?`Style musical indiqué dans la liste : ${item.genre}.`:"Information non renseignée.");
 $("objectReserve").textContent=item.reserve?`Réserve documentaire : ${item.reserve}`:"";
 $("objectReserve").classList.toggle("hidden",!item.reserve);
 $("objectSources").textContent=item.sources?`Sources présentes dans la liste : ${item.sources}`:"";
 $("objectSources").classList.toggle("hidden",!item.sources);
 $("objectArt").querySelector(".artifact-symbol").textContent=symbolFor(item);
 $("seenBadge").classList.toggle("hidden",!discovered.has(id));
 $("markSeen").classList.toggle("hidden",discovered.has(id));
 openOverlay("objectPanel");
}
function markDiscovered(){if(!currentObject)return;discovered.add(currentObject.id);persist();$("seenBadge").classList.remove("hidden");$("markSeen").classList.add("hidden");renderObjects();updateProgress();toast("Objet ajouté à votre journal des découvertes.")}
function updateProgress(){
 const total=roomDefs.length;const count=visited.size;const found=discovered.size;
 $("progressText").textContent=`${count} salle${count>1?"s":""} visitée${count>1?"s":""}`;
 $("progressBar").style.width=`${Math.round(count/total*100)}%`;
 $("seenText").textContent=`${found} / ${records.length} objets découverts`;
 $("discoveryCount").textContent=found;
}
function renderInventory(){
 const pref=records.filter(r=>discovered.has(r.id));
 const live=records.filter(r=>r.category==="Spectacles vivants"||!["Concert","Films préférés","Films les plus détestés"].includes(r.category));
 const concerts=records.filter(r=>r.category==="Concert").length;
 const fav=records.filter(r=>r.category==="Films préférés").length;
 const disliked=records.filter(r=>r.category==="Films les plus détestés").length;
 $("inventoryStats").innerHTML=`<div class="stat-chip"><b>${discovered.size}</b><span>objets découverts</span></div><div class="stat-chip"><b>${visited.size}</b><span>salles visitées</span></div><div class="stat-chip"><b>${records.length}</b><span>références conservées</span></div>`;
 $("inventoryList").innerHTML=pref.length?pref.map(r=>`<div class="inventory-item"><span>${escapeHtml(r.title)}</span><small>${escapeHtml(r.category)}</small></div>`).join(""):`<p class="small-note">Votre journal est encore vide. Survolez ou sélectionnez un objet pour découvrir son cartel.</p>`;
}
function changeLook(dir){look=(look+dir+8)%8;const scene=$("scene");scene.style.setProperty("--look",look);scene.style.setProperty("--pan",`${(look-3.5)*26}px`);scene.style.setProperty("--pan-left",`${(look-3.5)*13}px`);scene.style.setProperty("--pan-right",`${(look-3.5)*-13}px`);scene.style.setProperty("--pan-half",`${(look-3.5)*8}px`);$("viewHint").textContent=["Vue nord","Vue nord-est","Vue est","Vue sud-est","Vue sud","Vue sud-ouest","Vue ouest","Vue nord-ouest"][look];playTone(360+look*35)}
function playTone(freq=440,duration=.08){if(!soundOn)return;try{audioCtx=audioCtx||new (window.AudioContext||window.webkitAudioContext)();const osc=audioCtx.createOscillator(),gain=audioCtx.createGain();osc.frequency.value=freq;osc.type="sine";gain.gain.setValueAtTime(.035,audioCtx.currentTime);gain.gain.exponentialRampToValueAtTime(.001,audioCtx.currentTime+duration);osc.connect(gain);gain.connect(audioCtx.destination);osc.start();osc.stop(audioCtx.currentTime+duration)}catch(e){}}
function initControls(){
 $("enterBtn").addEventListener("click",()=>{$("intro").classList.add("hidden");$("museum").classList.remove("hidden");renderRoom("hall");playTone(523)});
 $("mapToggle").addEventListener("click",()=>{renderMap();openOverlay("mapPanel")});$("dockMap").addEventListener("click",()=>{renderMap();openOverlay("mapPanel")});
 $("inventoryToggle").addEventListener("click",()=>{renderInventory();openOverlay("inventoryPanel")});
 $("helpToggle").addEventListener("click",()=>openOverlay("helpPanel"));
 $("soundToggle").addEventListener("click",()=>{soundOn=!soundOn;$("soundLabel").textContent=`Son : ${soundOn?"oui":"non"}`;playTone(660)});
 $("hallBtn").addEventListener("click",()=>renderRoom("hall"));
 $("prevRoom").addEventListener("click",()=>{const r=roomDefs.find(x=>x.id===currentRoom);renderRoom(r.neighbors[0]||"hall")});
 $("nextRoom").addEventListener("click",()=>{const r=roomDefs.find(x=>x.id===currentRoom);renderRoom(r.neighbors[1]||r.neighbors[0]||"hall")});
 $("lookLeft").addEventListener("click",()=>changeLook(-1));$("lookRight").addEventListener("click",()=>changeLook(1));
 $("markSeen").addEventListener("click",markDiscovered);
 document.querySelectorAll("[data-close]").forEach(b=>b.addEventListener("click",()=>closeOverlay(b.dataset.close)));
 ["mapPanel","objectPanel","inventoryPanel","helpPanel"].forEach(id=>$(id).addEventListener("click",e=>{if(e.target.id===id)closeOverlay(id)}));
 document.addEventListener("keydown",e=>{
   if(e.key==="Escape")document.querySelectorAll(".overlay").forEach(x=>x.classList.add("hidden"));
   if(!$("museum").classList.contains("hidden")&&document.querySelectorAll(".overlay:not(.hidden)").length===0){
     if(e.key==="ArrowLeft")changeLook(-1);if(e.key==="ArrowRight")changeLook(1);
     if(e.key.toLowerCase()==="m"){renderMap();openOverlay("mapPanel")}
     if(e.key.toLowerCase()==="h")renderRoom("hall");
   }
 });
 const scene=$("scene");
 scene.addEventListener("pointerdown",e=>{if(e.target.closest("button"))return;dragStart={x:e.clientX,y:e.clientY};scene.classList.add("dragging");scene.setPointerCapture(e.pointerId)});
 scene.addEventListener("pointerup",e=>{if(!dragStart)return;const dx=e.clientX-dragStart.x;if(Math.abs(dx)>25)changeLook(dx>0?-1:1);dragStart=null;scene.classList.remove("dragging")});
 scene.addEventListener("pointercancel",()=>{dragStart=null;scene.classList.remove("dragging")});
}
async function boot(){
 try{
  const response=await fetch(DATA_URL);records=await response.json();
  records=records.map((r,i)=>({...r,id:`ref-${String(i+1).padStart(3,"0")}`}));
  loadProgress();initControls();updateProgress();
 }catch(e){document.body.innerHTML="<p style='padding:30px;color:white'>Impossible de charger les collections. Vérifiez que le dossier du jeu est servi depuis un serveur web.</p>";}
}
boot();