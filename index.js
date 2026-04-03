const MATERIAS = [
  {
    id: "mat",
    nome: "Matemática",
    area: "Ciências Exatas",
    cor: "#d4f54a",
    conteudos: [
        "Equações e Sistemas",
        "Grandezas e Proporcionalidades",
        "Múltiplos e Divisores",
        "Trigonometria (Triângulo)",
        "Trigonometria (Circunferência)",
        "Estatística",
        "Operações com Reais",
        "Matemática Financeira",
        "Geometria Plana 1",
        "Geometria Plana 2",
        "Geometria Espacial 1",
        "Geometria Espacial 2",
        "Conjuntos",
        "Função Afim",
        "Função Quadrática",
        "Função Exponencial e Logarítmica",
        "PA e PG",
        "Análise Combinatória",
        "Probabilidade",
        "Matrizes e Determinantes",
        "Geometria Analítica"
      ]
  },
  {
    id: "port",
    nome: "Língua Portuguesa",
    area: "Linguagens",
    cor: "#6ba8f5",
    conteudos: [
      "Interpretação de textos",
      "Gêneros textuais",
      "Coesão e coerência textual",
      "Figuras de linguagem",
      "Morfologia (classes gramaticais)",
      "Sintaxe (análise de oração)",
      "Ortografia e acentuação",
      "Redação dissertativo-argumentativa",
      "Variação linguística",
      "Literatura brasileira",
    ],
  },
  {
    id: "hist",
    nome: "História",
    area: "Ciências Humanas",
    cor: "#f58b6b",
    conteudos: [
      "Brasil República (1889–1988)",
      "Segunda Guerra Mundial",
      "Guerra Fria",
      "Ditadura militar brasileira",
      "Iluminismo e Revoluções burguesas",
      "Brasil Colonial",
      "Independências na América",
      "Primeira Guerra Mundial",
      "Movimentos sociais do século XX",
      "Globalização e neoliberalismo",
    ],
  },
  {
    id: "geo",
    nome: "Geografia",
    area: "Ciências Humanas",
    cor: "#f5c84a",
    conteudos: [
      "Geopolítica mundial contemporânea",
      "Urbanização brasileira",
      "Climas e biomas do Brasil",
      "Globalização econômica",
      "Cartografia e projeções",
      "Questões ambientais e sustentabilidade",
      "Agropecuária e agronegócio",
      "Demografia e migrações",
      "Regionalização do Brasil",
      "Conflitos geopolíticos",
    ],
  },
  {
    id: "bio",
    nome: "Biologia",
    area: "Ciências da Natureza",
    cor: "#4af5c8",
    conteudos: [
      "Ecologia e ecossistemas",
      "Genética mendeliana",
      "Evolução e seleção natural",
      "Citologia (estrutura celular)",
      "Fisiologia humana",
      "DNA e biotecnologia",
      "Classificação dos seres vivos",
      "Biomas brasileiros",
      "Embriologia",
      "Histologia animal",
    ],
  },
  {
    id: "qui",
    nome: "Química",
    area: "Ciências da Natureza",
    cor: "#b06bf5",
    conteudos: [
      "Termoquímica",
      "Eletroquímica (pilhas e eletrólise)",
      "Equilíbrio químico",
      "Soluções e concentrações",
      "Química orgânica — funções",
      "Radioatividade",
      "Cinética química",
      "Reações inorgânicas",
      "Propriedades periódicas",
      "Polímeros e plásticos",
    ],
  },
  {
    id: "fis",
    nome: "Física",
    area: "Ciências da Natureza",
    cor: "#6ba8f5",
    conteudos: [
      "Mecânica — cinemática",
      "Eletricidade e circuitos",
      "Termodinâmica",
      "Óptica geométrica",
      "Ondulatória e acústica",
      "Dinâmica — leis de Newton",
      "Campo elétrico e magnético",
      "Hidrostática",
      "Gravitação universal",
      "Física moderna e quântica",
    ],
  },
  {
    id: "fil",
    nome: "Filosofia & Sociologia",
    area: "Ciências Humanas",
    cor: "#f56bb8",
    conteudos: [
      "Iluminismo e razão",
      "Contratualismo (Hobbes, Locke, Rousseau)",
      "Cidadania e democracia",
      "Desigualdade social",
      "Globalização e diversidade cultural",
      "Ética e moral",
      "Movimentos sociais",
      "Positivismo e sociologia clássica",
      "Marx e o materialismo histórico",
      "Filosofia grega",
    ],
  },
  {
    id: "ing",
    nome: "Inglês",
    area: "Linguagens",
    cor: "#f56b6b",
    conteudos: [
      "Interpretação de texto em inglês",
      "Falsos cognatos",
      "Gramática contextualizada",
      "Phrasal verbs frequentes",
      "Espanhol — cognatos e diferenças",
      "Vocabulário temático (saúde, tecnologia)",
      "Inferência de significado por contexto",
      "Textos jornalísticos e científicos",
      "Anúncios, propagandas e cartuns",
      "Linguagem formal vs. informal",
    ],
  },
  {
    id: "red",
    nome: "Redação",
    area: "Linguagens",
    cor: "#f5c84a",
    conteudos: [
      "Estrutura dissertativo-argumentativa",
      "Proposta de intervenção (5 elementos)",
      "Repertório sociocultural",
      "Coesão textual e conectivos",
      "Argumentação e desenvolvimento da tese",
      "As 5 competências do ENEM",
      "Introdução com citação ou dado",
      "Evitar senso comum e generalismos",
      "Revisão e reescrita do texto",
      "Temas recorrentes no ENEM",
    ],
  },
];

let state = { todos: [], dominados: {}, diasEstudo: [], tasksDone: 0 };
function load() {
  try {
    const s = localStorage.getItem("enem_monitor_v2");
    if (s) state = { ...state, ...JSON.parse(s) };
  } catch (e) {}
}
function save() {
  try {
    localStorage.setItem("enem_monitor_v2", JSON.stringify(state));
  } catch (e) {}
}
function hoje() {
  return new Date().toISOString().slice(0, 10);
}
function ontem() {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return d.toISOString().slice(0, 10);
}

// ── GSAP ANIMATIONS ──────────────────────────────────────────────────

window.addEventListener("load", () => {
  const tl = gsap.timeline();
  tl.fromTo(
    ".loader-logo",
    { y: 20, opacity: 0 },
    { y: 0, opacity: 1, duration: 0.6, ease: "power3.out" }
  )
    .to(
      "#loader-bar",
      { width: "100%", duration: 0.9, ease: "power2.inOut" },
      0.3
    )
    .to(
      "#loader",
      {
        opacity: 0,
        duration: 0.4,
        ease: "power2.in",
        pointerEvents: "none",
      },
      1.3
    )
    .set("#loader", { display: "none" })
    .to("#app", { opacity: 1, duration: 0.01 }, 1.3)
    .call(pageIn, [], 1.35);
});

function pageIn() {
  gsap
    .timeline()
    .from("#sidebar", {
      x: -30,
      opacity: 0,
      duration: 0.5,
      ease: "power3.out",
    })
    .from(
      ".nav-item",
      {
        x: -16,
        opacity: 0,
        duration: 0.3,
        stagger: 0.07,
        ease: "power2.out",
      },
      "-=0.3"
    )
    .from(
      ".streak-card",
      { y: 10, opacity: 0, duration: 0.35, ease: "power2.out" },
      "-=0.1"
    )
    .from(
      ".panel-title, .panel-sub",
      {
        y: 14,
        opacity: 0,
        duration: 0.4,
        stagger: 0.08,
        ease: "power3.out",
      },
      "-=0.25"
    )
    .from(
      ".stat-box",
      {
        y: 18,
        opacity: 0,
        duration: 0.35,
        stagger: 0.06,
        ease: "power2.out",
      },
      "-=0.2"
    )
    .from(
      ".card",
      {
        y: 14,
        opacity: 0,
        duration: 0.35,
        stagger: 0.07,
        ease: "power2.out",
      },
      "-=0.2"
    );
}

function panelIn(id) {
  const els = document
    .getElementById("panel-" + id)
    .querySelectorAll(".panel-title,.panel-sub,.stat-box,.card,.subj-card");
  gsap.from(els, {
    y: 16,
    opacity: 0,
    duration: 0.38,
    stagger: 0.05,
    ease: "power3.out",
    clearProps: "all",
  });
}

function animNum(el, target) {
  const obj = { v: parseFloat(el.textContent) || 0 };
  gsap.to(obj, {
    v: target,
    duration: 0.55,
    ease: "power2.out",
    onUpdate: () => {
      el.textContent = Math.round(obj.v);
    },
  });
}

function confetti(x, y) {
  const cols = [
    "#d4f54a",
    "#4af5c8",
    "#6ba8f5",
    "#f5c84a",
    "#f56bb8",
    "#b06bf5",
    "#f58b6b",
  ];
  for (let i = 0; i < 20; i++) {
    const p = document.createElement("div");
    p.className = "confetti-particle";
    p.style.cssText = `background:${
      cols[i % cols.length]
    };left:${x}px;top:${y}px;border-radius:${
      Math.random() > 0.5 ? "50%" : "2px"
    }`;
    document.body.appendChild(p);
    const angle = Math.random() * Math.PI * 2;
    const dist = 50 + Math.random() * 90;
    gsap.to(p, {
      x: Math.cos(angle) * dist,
      y: Math.sin(angle) * dist - 50,
      rotation: Math.random() * 400,
      opacity: 0,
      scale: 0.2 + Math.random() * 0.8,
      duration: 0.65 + Math.random() * 0.35,
      ease: "power2.out",
      onComplete: () => p.remove(),
    });
  }
}

function openAccordion(card) {
  const list = card.querySelector(".concepts-list");
  const items = list.querySelectorAll(".concept-item");
  const h = list.scrollHeight || items.length * 41;
  gsap.to(list, {
    height: h,
    duration: 0.35,
    ease: "power3.out",
    onComplete: () => (list.style.height = "auto"),
  });
  gsap.from(items, {
    x: -8,
    opacity: 0,
    duration: 0.22,
    stagger: 0.03,
    ease: "power2.out",
    delay: 0.08,
  });
}

function closeAccordion(card) {
  const list = card.querySelector(".concepts-list");
  list.style.height = list.scrollHeight + "px";
  gsap.to(list, { height: 0, duration: 0.25, ease: "power2.in" });
}

// ── LOGIC ─────────────────────────────────────────────────────────────

function showPanel(id) {
  document
    .querySelectorAll(".panel")
    .forEach((p) => p.classList.remove("active"));
  document
    .querySelectorAll(".nav-item")
    .forEach((n) => n.classList.remove("active"));
  document
    .querySelectorAll(".mobile-nav-item")
    .forEach((n) => n.classList.remove("active"));
  document.getElementById("panel-" + id).classList.add("active");
  document.querySelectorAll(".nav-item").forEach((n) => {
    if (
      n.textContent
        .toLowerCase()
        .includes(id === "hoje" ? "hoje" : id === "materias" ? "mat" : "prog")
    )
      n.classList.add("active");
  });
  document.querySelectorAll(".mobile-nav-item").forEach((n, i) => {
    if (
      (id === "hoje" && i === 0) ||
      (id === "materias" && i === 1) ||
      (id === "progresso" && i === 2)
    )
      n.classList.add("active");
  });
  panelIn(id);
  if (id === "progresso") renderProgresso();
}

function addTask() {
  const input = document.getElementById("task-input");
  const materia = document.getElementById("task-materia");
  const text = input.value.trim();
  if (!text) {
    gsap.fromTo(
      input,
      { x: -5 },
      { x: 0, duration: 0.25, ease: "elastic.out(4,0.3)" }
    );
    return;
  }
  gsap.fromTo(
    "#add-btn",
    { scale: 0.93 },
    { scale: 1, duration: 0.3, ease: "back.out(2)" }
  );
  state.todos.push({
    id: Date.now(),
    text,
    materia: materia.value,
    feito: false,
    data: hoje(),
  });
  input.value = "";
  registrarDia();
  save();
  renderTodos();
}

function toggleTodo(id) {
  const t = state.todos.find((x) => x.id === id);
  if (!t) return;
  t.feito = !t.feito;
  if (t.feito) state.tasksDone = (state.tasksDone || 0) + 1;
  else state.tasksDone = Math.max(0, (state.tasksDone || 0) - 1);
  registrarDia();
  save();

  const item = document.querySelector(`[data-id="${id}"]`);
  if (item) {
    const chk = item.querySelector(".todo-check");
    gsap.fromTo(
      chk,
      { scale: 0.6 },
      { scale: 1, duration: 0.4, ease: "back.out(2.5)" }
    );
    if (t.feito) {
      const r = chk.getBoundingClientRect();
      confetti(r.left + r.width / 2, r.top + r.height / 2);
      gsap.to(item, { opacity: 0.45, duration: 0.3, delay: 0.15 });
      item.classList.add("done");
      item.querySelector(".todo-text").style.textDecoration = "line-through";
    } else {
      gsap.to(item, { opacity: 1, duration: 0.3 });
      item.classList.remove("done");
      item.querySelector(".todo-text").style.textDecoration = "";
    }
  }
  updateStats();
  renderSidebarStreak();
}

function deleteTodo(id) {
  const item = document.querySelector(`[data-id="${id}"]`);
  if (item) {
    gsap.to(item, {
      x: 20,
      opacity: 0,
      height: 0,
      paddingTop: 0,
      paddingBottom: 0,
      marginBottom: 0,
      duration: 0.22,
      ease: "power2.in",
      onComplete: () => {
        state.todos = state.todos.filter((x) => x.id !== id);
        save();
        renderTodos();
      },
    });
  }
}

function registrarDia() {
  const d = hoje();
  if (!state.diasEstudo) state.diasEstudo = [];
  if (!state.diasEstudo.includes(d)) {
    state.diasEstudo.push(d);
    gsap.fromTo(
      "#sidebar-streak",
      { scale: 1.4 },
      { scale: 1, duration: 0.5, ease: "elastic.out(1.2,0.5)" }
    );
  }
}

function updateStats() {
  const d = hoje();
  const todayTodos = state.todos.filter((t) => t.data === d);
  const done = todayTodos.filter((t) => t.feito).length;
  const total = todayTodos.length;
  const pct = total ? Math.round((done / total) * 100) : 0;
  document.getElementById("prog-fill").style.width = pct + "%";
  document.getElementById("prog-pct").textContent = pct + "%";
  animNum(document.getElementById("stat-done"), done);
  animNum(document.getElementById("stat-pending"), total - done);
  animNum(document.getElementById("stat-total"), total);
}

function renderTodos() {
  const d = hoje();
  const todayTodos = state.todos.filter((t) => t.data === d);
  const list = document.getElementById("todo-list");
  if (!todayTodos.length) {
    list.innerHTML =
      '<div class="empty"><div class="empty-icon">✏️</div>Nenhuma tarefa ainda. Adicione uma acima!</div>';
    gsap.from(list.querySelector(".empty"), {
      opacity: 0,
      y: 8,
      duration: 0.3,
    });
  } else {
    list.innerHTML = "";
    todayTodos.forEach((t, i) => {
      const mat = MATERIAS.find((m) => m.id === t.materia);
      const div = document.createElement("div");
      div.className = "todo-item" + (t.feito ? " done" : "");
      div.dataset.id = t.id;
      if (t.feito) div.style.opacity = "0.45";
      div.innerHTML = `
        <div class="todo-check" onclick="toggleTodo(${t.id})"></div>
        <span class="todo-text" style="${
          t.feito ? "text-decoration:line-through" : ""
        }">${t.text}</span>
        ${
          mat
            ? `<span class="tag" style="background:${mat.cor}18;color:${mat.cor};border:1px solid ${mat.cor}30">${mat.nome}</span>`
            : ""
        }
        <button class="todo-del" onclick="deleteTodo(${t.id})">×</button>
      `;
      list.appendChild(div);
      gsap.from(div, {
        x: -12,
        opacity: 0,
        duration: 0.28,
        delay: i * 0.04,
        ease: "power2.out",
      });
    });
  }
  updateStats();
}

function toggleConcept(materiaId, idx) {
  const key = materiaId + "_" + idx;
  state.dominados[key] = !state.dominados[key];
  registrarDia();
  save();
  if (state.dominados[key]) {
    const cb = document.querySelector(
      `#scard-${materiaId} .concept-item:nth-child(${idx + 1}) .concept-check`
    );
    if (cb) {
      const r = cb.getBoundingClientRect();
      confetti(r.left + 8, r.top + 8);
    }
  }
  renderMaterias();
  renderSidebarStreak();
}

function renderMaterias() {
  const grid = document.getElementById("subjects-grid");
  const openIds = Array.from(document.querySelectorAll(".subj-card.open")).map(
    (c) => c.id.replace("scard-", "")
  );
  grid.innerHTML = "";
  let totalDom = 0,
    matsStarted = 0;
  MATERIAS.forEach((mat) => {
    const dom = mat.conteudos.filter(
      (_, i) => state.dominados[mat.id + "_" + i]
    ).length;
    const total = mat.conteudos.length;
    const pct = Math.round((dom / total) * 100);
    if (dom > 0) matsStarted++;
    totalDom += dom;
    const isOpen = openIds.includes(mat.id);
    const card = document.createElement("div");
    card.className = "subj-card" + (isOpen ? " open" : "");
    card.id = "scard-" + mat.id;
    const concepts = mat.conteudos
      .map((c, i) => {
        const mastered = state.dominados[mat.id + "_" + i];
        return `<div class="concept-item"><span class="concept-rank">#${
          i + 1
        }</span><span class="concept-name${
          mastered ? " mastered" : ""
        }">${c}</span><input type="checkbox" class="concept-check" ${
          mastered ? "checked" : ""
        } onchange="toggleConcept('${mat.id}',${i})" /></div>`;
      })
      .join("");
    card.innerHTML = `
      <div class="subj-progress"><div class="subj-progress-fill" style="width:${pct}%;background:${
      mat.cor
    }"></div></div>
      <div class="subj-header" onclick="toggleCard('${mat.id}')">
        <div class="subj-left"><div class="subj-dot" style="background:${
          mat.cor
        }"></div><div><div class="subj-name">${
      mat.nome
    }</div><div class="subj-area">${mat.area}</div></div></div>
        <div class="subj-right"><span class="subj-badge">${dom}/${total}</span><span class="subj-chevron">▼</span></div>
      </div>
      <div class="concepts-list" style="height:${
        isOpen ? "auto" : "0"
      }">${concepts}</div>
    `;
    grid.appendChild(card);
  });
  animNum(document.getElementById("stat-master"), totalDom);
  animNum(document.getElementById("stat-mats-started"), matsStarted);
}

function toggleCard(id) {
  const card = document.getElementById("scard-" + id);
  const isOpen = card.classList.contains("open");
  if (!isOpen) {
    card.classList.add("open");
    openAccordion(card);
  } else {
    card.classList.remove("open");
    closeAccordion(card);
  }
}

function renderProgresso() {
  const dias = state.diasEstudo || [];
  const streak = calcStreak(dias);
  const totalDom = Object.values(state.dominados).filter(Boolean).length;
  animNum(document.getElementById("prog-streak"), streak);
  animNum(document.getElementById("prog-tasks-total"), state.tasksDone || 0);
  animNum(document.getElementById("prog-concepts"), totalDom);
  renderSidebarStreak();

  const grid = document.getElementById("week-grid");
  grid.innerHTML = "";
  const dias7 = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];
  const now = new Date();
  for (let i = 6; i >= 0; i--) {
    const d = new Date(now);
    d.setDate(d.getDate() - i);
    const key = d.toISOString().slice(0, 10);
    const isToday = key === hoje();
    const hasData = dias.includes(key);
    const div = document.createElement("div");
    div.className = "week-day";
    div.innerHTML = `<div class="week-lbl">${
      dias7[d.getDay()]
    }</div><div class="week-dot${hasData ? " active" : ""}${
      isToday && !hasData ? " today" : ""
    }"></div>`;
    grid.appendChild(div);
  }
  gsap.from(".week-dot", {
    scale: 0,
    opacity: 0,
    duration: 0.4,
    stagger: 0.06,
    ease: "back.out(1.8)",
    delay: 0.1,
  });

  const list = document.getElementById("mat-progress-list");
  list.innerHTML = "";
  MATERIAS.forEach((mat, idx) => {
    const dom = mat.conteudos.filter(
      (_, i) => state.dominados[mat.id + "_" + i]
    ).length;
    const pct = Math.round((dom / mat.conteudos.length) * 100);
    const div = document.createElement("div");
    div.style.marginBottom = "12px";
    div.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:5px;">
        <span style="font-size:13px;display:flex;align-items:center;gap:8px;"><span style="width:8px;height:8px;border-radius:50%;background:${mat.cor};display:inline-block"></span>${mat.nome}</span>
        <span style="font-size:12px;color:var(--text3)">${dom}/${mat.conteudos.length}</span>
      </div>
      <div class="progress-bar"><div class="mat-fill" style="height:100%;width:0%;background:${mat.cor};border-radius:99px;transition:width 0.6s ease"></div></div>
    `;
    list.appendChild(div);
    gsap.from(div, {
      x: -10,
      opacity: 0,
      duration: 0.3,
      delay: 0.08 + idx * 0.04,
      ease: "power2.out",
    });
    setTimeout(() => {
      const f = div.querySelector(".mat-fill");
      if (f) f.style.width = pct + "%";
    }, 120 + idx * 45);
  });
}

function calcStreak(dias) {
  if (!dias.length) return 0;
  const sorted = [...new Set(dias)].sort().reverse();
  if (sorted[0] !== hoje() && sorted[0] !== ontem()) return 0;
  let streak = 1,
    cur = sorted[0];
  for (let i = 1; i < sorted.length; i++) {
    const prev = new Date(cur);
    prev.setDate(prev.getDate() - 1);
    const ps = prev.toISOString().slice(0, 10);
    if (sorted[i] === ps) {
      streak++;
      cur = ps;
    } else break;
  }
  return streak;
}

function renderSidebarStreak() {
  const s = calcStreak(state.diasEstudo || []);
  animNum(document.getElementById("sidebar-streak"), s);
  const el = document.getElementById("prog-streak");
  if (el) animNum(el, s);
}

function setData() {
  const opts = {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  };
  document.getElementById("hoje-data").textContent =
    new Date().toLocaleDateString("pt-BR", opts);
}

function populateSelect() {
  const sel = document.getElementById("task-materia");
  MATERIAS.forEach((m) => {
    const o = document.createElement("option");
    o.value = m.id;
    o.textContent = m.nome;
    sel.appendChild(o);
  });
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && document.activeElement.id === "task-input")
    addTask();
});

load();
setData();
populateSelect();
renderTodos();
renderMaterias();
renderSidebarStreak();
