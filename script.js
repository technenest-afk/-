const poems = [
  {title:"La casualidad",text:"No sé qué tuvo aquel instante,\nni qué cambió sin avisar;\nsolo sé que desde entonces\nme dan ganas de conversar.\n\nDe conocer tus días simples,\ntus sueños, tu forma de mirar;\nporque hay personas que aparecen\ny hacen más lindo el azar."},
  {title:"Detalles",text:"Me gustan esas pequeñas cosas\nque quizás no ves en vos:\nla manera en que te reís,\ntu forma de contar algo,\nese brillo que aparece\ncuando hablás de lo que te importa.\n\nSon detalles, sí,\npero a veces lo más bonito\nvive justo ahí."},
  {title:"Por descubrir",text:"Todavía no conozco tus mapas,\nni los caminos de tu pensar;\nme quedan preguntas bonitas\ny mil historias por escuchar.\n\nNo quiero saltarme estaciones,\nni correr para llegar;\nme gusta esta aventura tranquila\nde tenerte por descubrir."},
  {title:"Tu manera",text:"Hay algo en tu manera\nque no sé cómo explicar:\nuna mezcla de calma y misterio,\nuna razón para prestar atención.\n\nY aunque parezca algo sencillo,\nme sorprendo al notar\nque entre tantas cosas del día,\nme acuerdo de tu forma de estar."},
  {title:"Sin apuro",text:"Que el tiempo haga lo suyo,\nque nos encuentre al conversar;\nque sobren motivos pequeños\npara volver a coincidir.\n\nNo necesito ponerle nombre\na todo lo que pueda venir;\npor ahora me alcanza la alegría\nde seguir sabiendo de vos."}
];
const poemTabs=[...document.querySelectorAll(".poem-tab")], poemTitle=document.getElementById("poemTitle"), poemText=document.getElementById("poemText"), poemNumber=document.getElementById("poemNumber");
function selectPoem(index){const p=poems[index];poemTitle.textContent=p.title;poemText.textContent=p.text;poemNumber.textContent=`POEMA 0${index+1}`;poemTabs.forEach((b,i)=>{b.classList.toggle("active",i===index);b.setAttribute("aria-selected",i===index?"true":"false")});document.getElementById("copyStatus").textContent=""}
poemTabs.forEach(b=>b.addEventListener("click",()=>selectPoem(Number(b.dataset.poem))));
document.getElementById("copyPoem").addEventListener("click",async()=>{const p=poems[poemTabs.findIndex(b=>b.classList.contains("active"))];try{await navigator.clipboard.writeText(`${p.title}\n\n${p.text}`);document.getElementById("copyStatus").textContent="Poema copiado ✦"}catch{document.getElementById("copyStatus").textContent="Tu navegador no permitió copiarlo automáticamente."}});
document.querySelectorAll(".star-node").forEach(node=>node.addEventListener("click",()=>{const msg=document.getElementById("starMessage");msg.style.opacity=0;setTimeout(()=>{msg.textContent=node.dataset.message;msg.style.opacity=1},180);node.classList.add("touched");setTimeout(()=>node.classList.remove("touched"),600)}));
const messages=["Me gusta la forma en que el mundo se vuelve un poquito más amable cuando aparecés.","Ojalá nunca falten canciones para compartir ni motivos para sonreír.","Hay personas que son una pausa bonita en medio del ruido.","Qué lindo sería coleccionar más momentos simples.","A veces, lo inesperado termina siendo lo más especial."];
let secretIndex=-1;document.getElementById("secretVinyl").addEventListener("click",()=>{const vinyl=document.getElementById("secretVinyl"),secret=document.getElementById("vinylSecret");vinyl.classList.toggle("spinning");secretIndex=(secretIndex+1)%messages.length;secret.textContent=messages[secretIndex];secret.classList.add("visible");});
const envelope=document.getElementById("envelope"),letter=document.getElementById("letterContent"),hint=document.getElementById("letterHint");
envelope.addEventListener("click",()=>{envelope.classList.add("open");hint.textContent="LA CARTA ESTÁ ABIERTA";setTimeout(()=>{letter.style.display="block";requestAnimationFrame(()=>letter.classList.add("visible"));letter.setAttribute("aria-hidden","false")},500)});
document.getElementById("closeLetter").addEventListener("click",()=>{letter.classList.remove("visible");letter.setAttribute("aria-hidden","true");setTimeout(()=>{letter.style.display="none";envelope.classList.remove("open");hint.textContent="TOCÁ EL SOBRE PARA ABRIR"},450)});

// YouTube IFrame Player: no autoplay. Subtitles are requested in Spanish where available.
const tracks=[
 {artist:"Aerosmith",title:"I Don't Want to Miss a Thing",id:"JkK8g6FMEXE",english:true},
 {artist:"Scorpions",title:"Still Loving You",id:"7pOr3dBFAeY",english:true},
 {artist:"Eric Clapton",title:"Wonderful Tonight",id:"xl7Hd2r0LOs",english:true},
 {artist:"Goo Goo Dolls",title:"Iris",id:"NdYWuo9OFAw",english:true},
 {artist:"Enanitos Verdes",title:"Lamento Boliviano",id:"BRuHGchMrD8",english:false},
 {artist:"Soda Stereo",title:"De Música Ligera",id:"T_FkEw27XJ0",english:false},
 {artist:"Guns N' Roses",title:"November Rain",id:"8SbUC-UaAxE",english:true},
 {artist:"Bon Jovi",title:"Always",id:"9BMwcO6_hyA",english:true}
];
let currentTrack=0,player=null,playerReady=false,playing=false;
const captions=document.getElementById("captionsToggle");
function onYouTubeIframeAPIReady(){player=new YT.Player("youtubePlayer",{width:"100%",height:"100%",videoId:tracks[0].id,playerVars:{playsinline:1,rel:0,enablejsapi:1,cc_load_policy:captions.checked?1:0,cc_lang_pref:"es"},events:{onReady:()=>{playerReady=true;},onStateChange:e=>{playing=e.data===YT.PlayerState.PLAYING;document.getElementById("playToggle").textContent=playing?"Ⅱ":"▶";document.getElementById("recordArt").classList.toggle("spinning",playing)}}})}
window.onYouTubeIframeAPIReady=onYouTubeIframeAPIReady;
function setTrack(index,load=true){currentTrack=(index+tracks.length)%tracks.length;const t=tracks[currentTrack];document.getElementById("trackArtist").textContent=t.artist;document.getElementById("trackTitle").textContent=t.title;document.getElementById("trackIndex").textContent=`${String(currentTrack+1).padStart(2,"0")} / 08`;document.querySelectorAll(".track-row").forEach((b,i)=>b.classList.toggle("active",i===currentTrack));document.getElementById("youtubeLink").href=`https://www.youtube.com/watch?v=${t.id}`;if(playerReady&&load){player.loadVideoById({videoId:t.id});player.pauseVideo();playing=false;document.getElementById("playToggle").textContent="▶";document.getElementById("recordArt").classList.remove("spinning");if(captions.checked&&t.english)player.loadModule("captions");else player.unloadModule("captions")}}
document.querySelectorAll(".track-row").forEach(b=>b.addEventListener("click",()=>setTrack(Number(b.dataset.track))));
document.getElementById("prevTrack").addEventListener("click",()=>setTrack(currentTrack-1));
document.getElementById("nextTrack").addEventListener("click",()=>setTrack(currentTrack+1));
document.getElementById("playToggle").addEventListener("click",()=>{if(!playerReady){document.getElementById("youtubeFallback").textContent="El reproductor todavía se está cargando. Probá de nuevo en unos segundos.";return}if(playing)player.pauseVideo();else player.playVideo()});
captions.addEventListener("change",()=>{if(!playerReady)return;if(captions.checked&&tracks[currentTrack].english){player.loadModule("captions");player.setOption("captions","track",{languageCode:"es"})}else player.unloadModule("captions")});
const stars=document.getElementById("heroStars");for(let i=0;i<95;i++){const s=document.createElement("i");s.style.left=`${Math.random()*100}%`;s.style.top=`${Math.random()*100}%`;s.style.setProperty("--duration",`${2+Math.random()*4}s`);s.style.animationDelay=`${Math.random()*4}s`;stars.appendChild(s)}
const glow=document.querySelector(".cursor-glow");window.addEventListener("pointermove",e=>{glow.style.left=e.clientX+"px";glow.style.top=e.clientY+"px"},{passive:true});
const menu=document.querySelector(".menu-toggle"),nav=document.querySelector(".nav");menu.addEventListener("click",()=>{const open=nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(open));menu.textContent=open?"×":"☰"});nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");menu.setAttribute("aria-expanded","false");menu.textContent="☰"}));
