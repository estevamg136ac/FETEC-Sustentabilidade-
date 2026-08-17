const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ============ CURIOSIDADES DATA ============ */
const curiosidades = [
  { icon:"ic-leaf", text:"O Brasil abriga mais de 20% de todas as espécies conhecidas do planeta" },
  { icon:"ic-tree", text:"A Floresta Amazônica guarda sozinha cerca de 10% da biodiversidade mundial" },
  { icon:"ic-eye", text:"Existem mais de 8 milhões de espécies estimadas na Terra e a maior parte ainda não foi descrita pela ciência" },
  { icon:"ic-wave", text:"Os recifes de coral cobrem menos de 1% do fundo do oceano e sustentam um quarto de toda a vida marinha" },
  { icon:"ic-seed", text:"Uma única árvore na Amazônia pode abrigar centenas de espécies de insetos ao mesmo tempo" },
  { icon:"ic-shield", text:"O Brasil é um dos 17 países considerados megadiversos do mundo" },
  { icon:"ic-drop", text:"As abelhas polinizam cerca de 75% das culturas alimentares cultivadas no planeta" },
  { icon:"ic-leaf", text:"A Mata Atlântica já perdeu mais de 85% da sua cobertura original e ainda guarda espécies únicas" },
  { icon:"ic-paw", text:"Cerca de 1 milhão de espécies estão ameaçadas de extinção segundo relatórios das Nações Unidas" },
  { icon:"ic-bird", text:"Manguezais funcionam como berçário natural para peixes crustáceos e aves migratórias" },
];

const curGrid = document.getElementById("curiosidadesGrid");
curiosidades.forEach((c,i)=>{
  const el = document.createElement("div");
  el.className = "tag-card reveal";
  el.innerHTML = `
    <div class="idx">AMOSTRA ${String(i+1).padStart(2,"0")}</div>
    <svg class="icon"><use href="#${c.icon}"/></svg>
    <p>${c.text}</p>`;
  el.style.transitionDelay = `${(i % 4) * 0.07}s`;
  curGrid.appendChild(el);
});

/* ============ DICAS DATA ============ */
const dicas = [
  "Plante espécies nativas no seu quintal ou bairro",
  "Evite descartar óleo de cozinha em rios e ralos",
  "Reduza o uso de agrotóxicos em hortas domésticas",
  "Participe de mutirões de limpeza em rios e praias",
  "Escolha produtos com certificação de origem sustentável",
  "Denuncie o tráfico de animais silvestres às autoridades",
  "Evite comprar animais silvestres como bichos de estimação",
  "Crie um jardim que atraia polinizadores como abelhas e borboletas",
  "Reduza o consumo de carne para diminuir o desmatamento",
  "Apoie unidades de conservação e áreas protegidas",
  "Use aplicativos de ciência cidadã para registrar espécies observadas",
  "Evite produtos com óleo de palma de origem não sustentável",
  "Reaproveite água da chuva para irrigar plantas nativas",
  "Compre alimentos de produtores agroecológicos locais",
  "Compartilhe informações sobre biodiversidade com amigos e familiares",
];

const dicasGrid = document.getElementById("dicasGrid");
dicas.forEach((d,i)=>{
  const el = document.createElement("div");
  el.className = "tag-card dica-card reveal";
  el.style.transitionDelay = `${(i % 4) * 0.07}s`;
  el.innerHTML = `
    <div>
      <div class="idx-row">
        <div class="idx">DICA ${String(i+1).padStart(2,"0")}</div>
        <svg class="icon" style="margin:0"><use href="#ic-seed"/></svg>
      </div>
      <p>${d}</p>
    </div>
    <button class="dica-btn">Marcar Feito</button>`;
  const btn = el.querySelector(".dica-btn");
  btn.addEventListener("click", ()=>{
    el.classList.toggle("done");
    btn.textContent = el.classList.contains("done") ? "Feito" : "Marcar Feito";
    btn.classList.remove("pulse");
    void btn.offsetWidth;
    btn.classList.add("pulse");
  });
  dicasGrid.appendChild(el);
});

/* ============ TECNOLOGIAS DATA ============ */
const techs = [
  { icon:"ic-eye", title:"Inteligência Artificial para Monitoramento de Espécies",
    text:"Algoritmos treinados reconhecem animais em fotos e vídeos capturados por câmeras instaladas na mata<br>Isso permite contar populações identificar espécies raras e detectar mudanças de comportamento sem precisar capturar o animal" },
  { icon:"ic-chip", title:"Sensores IoT Ambientais",
    text:"Pequenos sensores espalhados pela floresta medem temperatura umidade e qualidade do ar em tempo real<br>Os dados seguem direto para plataformas que alertam pesquisadores sobre incêndios secas ou desequilíbrios no ecossistema" },
  { icon:"ic-satellite", title:"Drones para Mapeamento de Habitats",
    text:"Drones sobrevoam áreas de difícil acesso e registram imagens de alta resolução da cobertura vegetal<br>Essas imagens ajudam a flagrar desmatamento ilegal logo no início e a planejar ações de restauração" },
  { icon:"ic-paw", title:"Colares e Chips de Rastreamento",
    text:"Dispositivos leves com GPS são fixados em animais ameaçados como onças e aves migratórias<br>O rastreamento revela rotas de deslocamento áreas de reprodução e corredores ecológicos que precisam de proteção" },
  { icon:"ic-mic", title:"Bioacústica com Machine Learning",
    text:"Microfones instalados na floresta captam sons de animais insetos e até motosserras ilegais<br>Modelos de aprendizado de máquina analisam esses sons e identificam espécies presentes ou ameaças em andamento" },
];

const techList = document.getElementById("techList");
techs.forEach((t,i)=>{
  const el = document.createElement("div");
  el.className = "tech-row reveal";
  el.style.transitionDelay = `${i * 0.06}s`;
  el.innerHTML = `
    <div>
      <div class="code">TEC ${String(i+1).padStart(2,"0")}</div>
      <svg class="icon"><use href="#${t.icon}"/></svg>
    </div>
    <div>
      <h3>${t.title}</h3>
      <p>${t.text}</p>
    </div>`;
  techList.appendChild(el);
});

/* ============ TILT + SPOTLIGHT NOS CARDS ============ */
function attachTilt(selector, maxTilt){
  if(reduceMotion) return;
  document.querySelectorAll(selector).forEach(card=>{
    card.addEventListener("mousemove", (e)=>{
      const rect = card.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      const rotateY = (px - 0.5) * maxTilt;
      const rotateX = (0.5 - py) * maxTilt;
      card.style.transform = `perspective(700px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
      card.style.setProperty("--mx", `${px * 100}%`);
      card.style.setProperty("--my", `${py * 100}%`);
    });
    card.addEventListener("mouseleave", ()=>{
      card.style.transform = "";
    });
  });
}
attachTilt(".tag-card", 7);

/* ============ RIPPLE NOS BOTOES ============ */
function attachRipple(selector){
  document.querySelectorAll(selector).forEach(btn=>{
    btn.addEventListener("click", function(e){
      const rect = this.getBoundingClientRect();
      const ripple = document.createElement("span");
      const size = Math.max(rect.width, rect.height) * 1.4;
      ripple.className = "ripple";
      ripple.style.width = ripple.style.height = `${size}px`;
      ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
      ripple.style.top = `${e.clientY - rect.top - size / 2}px`;
      this.style.position = this.style.position || "relative";
      this.appendChild(ripple);
      setTimeout(()=> ripple.remove(), 650);
    });
  });
}
attachRipple(".btn, .dica-btn");

/* ============ REVEAL AO ROLAR A PAGINA ============ */
if("IntersectionObserver" in window){
  const revealObserver = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        entry.target.classList.add("in-view");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold:0.15, rootMargin:"0px 0px -40px 0px" });
  document.querySelectorAll(".reveal").forEach(el=> revealObserver.observe(el));
} else {
  document.querySelectorAll(".reveal").forEach(el=> el.classList.add("in-view"));
}

/* ============ NUMEROS ANIMADOS (STATS) ============ */
function animateCount(el){
  const raw = el.textContent.trim();
  const match = raw.match(/^([+-]?)(\d+)(%?)$/);
  if(!match){ return; }
  const prefix = match[1];
  const target = parseInt(match[2], 10);
  const suffix = match[3];
  const duration = 1100;
  const start = performance.now();
  function step(now){
    const p = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - p, 3);
    const value = Math.round(target * eased);
    el.textContent = `${prefix}${value}${suffix}`;
    if(p < 1){ requestAnimationFrame(step); }
  }
  requestAnimationFrame(step);
}

if("IntersectionObserver" in window){
  const countTargets = document.querySelectorAll(".specimen-strip .num, .data-card .pct");
  const countObserver = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        if(!reduceMotion){ animateCount(entry.target); }
        countObserver.unobserve(entry.target);
      }
    });
  }, { threshold:0.5 });
  countTargets.forEach(el=> countObserver.observe(el));
}

/* ============ NAV ATIVA CONFORME A SECAO ============ */
const navLinks = document.querySelectorAll("nav.links a");
const navSections = Array.from(navLinks)
  .map(a=> document.querySelector(a.getAttribute("href")))
  .filter(Boolean);

if("IntersectionObserver" in window && navSections.length){
  const navObserver = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      const id = `#${entry.target.id}`;
      const link = document.querySelector(`nav.links a[href="${id}"]`);
      if(!link) return;
      if(entry.isIntersecting){
        navLinks.forEach(l=> l.classList.remove("active"));
        link.classList.add("active");
      }
    });
  }, { rootMargin:"-45% 0px -50% 0px", threshold:0 });
  navSections.forEach(sec=> navObserver.observe(sec));
}

/* ============ BRILHO E FOLHAS FLUTUANTES NO HERO ============ */
const heroEl = document.querySelector(".hero");
const heroGlow = document.getElementById("heroGlow");
if(heroEl && heroGlow && !reduceMotion){
  heroEl.addEventListener("mousemove", (e)=>{
    const rect = heroEl.getBoundingClientRect();
    heroGlow.style.left = `${e.clientX - rect.left}px`;
    heroGlow.style.top = `${e.clientY - rect.top}px`;
  });
}

const heroParticles = document.getElementById("heroParticles");
if(heroParticles && !reduceMotion){
  const leafCount = 9;
  for(let i = 0; i < leafCount; i++){
    const wrap = document.createElement("div");
    wrap.className = "leaf-p";
    wrap.style.left = `${Math.random() * 100}%`;
    wrap.style.setProperty("--drift", `${(Math.random() * 80 - 40).toFixed(0)}px`);
    wrap.style.animationDuration = `${10 + Math.random() * 8}s`;
    wrap.style.animationDelay = `${Math.random() * 10}s`;
    const size = 12 + Math.random() * 10;
    wrap.innerHTML = `<svg width="${size}" height="${size}" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1.4"><use href="#ic-leaf"/></svg>`;
    heroParticles.appendChild(wrap);
  }
}

/* ============ JOGO DA MEMÓRIA ============ */
const pairsData = [
  { icon:"ic-paw",    label:"Onça Pintada" },
  { icon:"ic-bird",   label:"Arara Azul" },
  { icon:"ic-tree",   label:"Ipê Amarelo" },
  { icon:"ic-seed",   label:"Pau Brasil" },
  { icon:"ic-sun",    label:"Energia Solar" },
  { icon:"ic-wind",   label:"Energia Eólica" },
  { icon:"ic-paper",  label:"Papel" },
  { icon:"ic-glass",  label:"Vidro" },
];

const board = document.getElementById("board");
const statTime = document.getElementById("statTime");
const statMoves = document.getElementById("statMoves");
const statPairs = document.getElementById("statPairs");
const restartBtn = document.getElementById("restartBtn");
const endOverlay = document.getElementById("endOverlay");
const playAgainBtn = document.getElementById("playAgainBtn");

let deck = [];
let flipped = [];
let matchedCount = 0;
let moves = 0;
let seconds = 0;
let timerId = null;
let timerStarted = false;
let lock = false;

function shuffle(arr){
  for(let i = arr.length - 1; i > 0; i--){
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function formatTime(s){
  const m = Math.floor(s / 60).toString().padStart(2,"0");
  const r = (s % 60).toString().padStart(2,"0");
  return `${m}:${r}`;
}

function startTimer(){
  if(timerStarted) return;
  timerStarted = true;
  timerId = setInterval(()=>{
    seconds++;
    statTime.textContent = formatTime(seconds);
  }, 1000);
}

function stopTimer(){
  clearInterval(timerId);
  timerStarted = false;
}

function buildBoard(){
  deck = shuffle([...pairsData, ...pairsData].map((c,i)=>({...c, uid:i})));
  board.innerHTML = "";
  deck.forEach((card, i)=>{
    const cell = document.createElement("div");
    cell.className = "mem-card";
    cell.dataset.index = i;
    cell.dataset.label = card.label;
    cell.innerHTML = `
      <button aria-label="Carta virada para baixo">
        <div class="mem-face mem-front">
          <svg class="icon"><use href="#ic-leaf"/></svg>
        </div>
        <div class="mem-face mem-back">
          <svg class="icon"><use href="#${card.icon}"/></svg>
          <span>${card.label}</span>
        </div>
      </button>`;
    cell.querySelector("button").addEventListener("click", ()=>onCardClick(cell));
    board.appendChild(cell);
  });
}

function onCardClick(cell){
  if(lock) return;
  if(cell.classList.contains("flipped") || cell.classList.contains("matched")) return;
  if(flipped.length === 2) return;

  startTimer();
  cell.classList.add("flipped");
  flipped.push(cell);

  if(flipped.length === 2){
    moves++;
    statMoves.textContent = moves;
    lock = true;
    const [a,b] = flipped;
    if(a.dataset.label === b.dataset.label){
      setTimeout(()=>{
        a.classList.add("matched");
        b.classList.add("matched");
        matchedCount++;
        statPairs.textContent = `${matchedCount} / 8`;
        flipped = [];
        lock = false;
        if(matchedCount === 8){
          finishGame();
        }
      }, 450);
    } else {
      a.classList.add("shake");
      b.classList.add("shake");
      setTimeout(()=>{
        a.classList.remove("flipped","shake");
        b.classList.remove("flipped","shake");
        flipped = [];
        lock = false;
      }, 850);
    }
  }
}

function finishGame(){
  stopTimer();
  const score = Math.max(0, 1000 - (moves * 15) - (seconds * 3));
  document.getElementById("endTime").textContent = formatTime(seconds);
  document.getElementById("endMoves").textContent = moves;
  document.getElementById("endScore").textContent = score;
  setTimeout(()=> endOverlay.classList.add("show"), 500);
}

function resetGame(){
  stopTimer();
  flipped = [];
  matchedCount = 0;
  moves = 0;
  seconds = 0;
  lock = false;
  statTime.textContent = "00:00";
  statMoves.textContent = "0";
  statPairs.textContent = "0 / 8";
  endOverlay.classList.remove("show");
  buildBoard();
}

restartBtn.addEventListener("click", resetGame);
playAgainBtn.addEventListener("click", resetGame);

buildBoard();

/* ============ PARALLAX SUAVE NO HERO ============ */
if(!reduceMotion){
  const far = document.getElementById("layerFar");
  const near = document.getElementById("layerNear");
  window.addEventListener("scroll", ()=>{
    const y = window.scrollY;
    if(y < 700){
      far.style.transform = `translateY(${y * 0.08}px)`;
      near.style.transform = `translateY(${y * 0.14}px)`;
    }
  }, { passive:true });
}