/*
  Business Plan Project Dashboard
  - Estilo inspirado no Microsoft Project (layout genérico)
  - Sem backend, sem dependências
  - Persistência: localStorage
*/

const STORAGE_KEY = "bp_project_dashboard_v1";
const DEFAULT_SPLIT = 44; // % width for gridPane

const STATUS = ["Not Started","In Progress","Blocked","Done"];

const DEFAULT_DATA = {
  settings: {
    startDate: "2026-02-09",
    hoursPerDay: 5,
    splitPct: DEFAULT_SPLIT,
  },
  tasks: [
    { id:"0.1", phase:"0-Setup", name:"Configurar estrutura do projeto + versionamento", days:1, start:"", end:"", depends:"", status:"Not Started", done:false, notes:"Pasta/Drive + convenção Vx.y + templates (doc/deck + modelo)" },

    { id:"A.1", phase:"A-Arrumar a casa", name:"Doc Map v1 (inventário + mapeamento)", days:1, start:"", end:"", depends:"0.1", status:"Not Started", done:false, notes:"Índice mestre: o que existe, onde entra no BP, status (OK/revisar/falta)" },
    { id:"A.2", phase:"A-Arrumar a casa", name:"Glossário & Regras de Cálculo v1", days:1, start:"", end:"", depends:"A.1", status:"Not Started", done:false, notes:"Definições únicas (MAU/DAU, churn, ARPPU, take rate, GMV, etc.)" },

    { id:"B.1", phase:"B-Financeiro", name:"Modelo 36m: arquitetura + links (tabs)", days:1, start:"", end:"", depends:"A.2", status:"Not Started", done:false, notes:"Estrutura do modelo (DRE, CF, Capex, HC, Sens, Token) + naming padrão" },
    { id:"B.2", phase:"B-Financeiro", name:"Cash Flow v1: esqueleto + conexão com DRE", days:1, start:"", end:"", depends:"B.1", status:"Not Started", done:false, notes:"CF mensal: caixa inicial/final, EBITDA, dep/amort, capex, WC (estrutura)" },
    { id:"B.3", phase:"B-Financeiro", name:"Cash Flow v1: impostos (timing) + WC (AR/AP) + runway", days:1, start:"", end:"", depends:"B.2", status:"Not Started", done:false, notes:"Timing de impostos, variação de capital de giro e runway funcionando" },
    { id:"B.4", phase:"B-Financeiro", name:"Capex & One-offs v1 + dep/amort linkado", days:1, start:"", end:"", depends:"B.3", status:"Not Started", done:false, notes:"Capex/one-offs linha a linha + depreciação/amortização conectada" },
    { id:"B.5", phase:"B-Financeiro", name:"Headcount Plan v1 + OPEX driver-based", days:1, start:"", end:"", depends:"B.4", status:"Not Started", done:false, notes:"Org chart financeiro + salários/encargos/ramp + OPEX estruturado" },
    { id:"B.6", phase:"B-Financeiro", name:"Sensitivity Pack v1 (tornado + cenários)", days:1, start:"", end:"", depends:"B.5", status:"Not Started", done:false, notes:"Top 8 drivers + cenários com OPEX escalonando" },
    { id:"B.7", phase:"B-Financeiro", name:"Token/Treasury overlay v1", days:1, start:"", end:"", depends:"B.6", status:"Not Started", done:false, notes:"Emissões, sinks, burn/hold, tesouraria, política de venda/hold" },
    { id:"B.8", phase:"B-Financeiro", name:"QA integrado + Stress test", days:1, start:"", end:"", depends:"B.7", status:"Not Started", done:false, notes:"Checagens, coerência, sinais de erro, sensibilidade mínima, sanity checks" },
    { id:"B.9", phase:"B-Financeiro", name:"Consolidar e travar baseline (V1.0)", days:1, start:"", end:"", depends:"B.8", status:"Not Started", done:false, notes:"Modelo v1.0 travado + changelog" },

    { id:"C.1", phase:"C-GTM & Parceria", name:"GTM v1: aquisição (canais + metas + CAC)", days:1, start:"", end:"", depends:"B.9", status:"Not Started", done:false, notes:"Plano paid/organic/parcerias/referral com metas mensais e CAC por canal" },
    { id:"C.2", phase:"C-GTM & Parceria", name:"GTM v1: ativação (jornada + KPIs)", days:1, start:"", end:"", depends:"C.1", status:"Not Started", done:false, notes:"Jornada do usuário + gatilhos de ativação + KPIs" },
    { id:"C.3", phase:"C-GTM & Parceria", name:"GTM v1: retenção (loops + cadência)", days:1, start:"", end:"", depends:"C.2", status:"Not Started", done:false, notes:"Loops e cadência de conteúdo/missões/eventos + métricas" },
    { id:"C.4", phase:"C-GTM & Parceria", name:"GTM v1: monetização (micro-produtos + ordem)", days:1, start:"", end:"", depends:"C.3", status:"Not Started", done:false, notes:"Micro-produtos do MVP e sequência + impacto no modelo financeiro" },
    { id:"C.5", phase:"C-GTM & Parceria", name:"Partner Playbook (draft) - MusicPlayce", days:1, start:"", end:"", depends:"C.4", status:"Not Started", done:false, notes:"Proposta de valor, integração, SLAs, governança, co-marketing, métricas" },
    { id:"C.6", phase:"C-GTM & Parceria", name:"Partner Playbook v1 (final) + alinhamento com finanças", days:1, start:"", end:"", depends:"C.5", status:"Not Started", done:false, notes:"Playbook final + validação de coerência GTM ↔ modelo 36m" },

    { id:"D.1", phase:"D-Ops/Compliance/Risco", name:"Ops Plan v1: processos", days:1, start:"", end:"", depends:"C.6", status:"Not Started", done:false, notes:"Antifraude, disputas, moderação, suporte, pagamentos (processos e owners)" },
    { id:"D.2", phase:"D-Ops/Compliance/Risco", name:"Ops Plan v1: segurança", days:1, start:"", end:"", depends:"D.1", status:"Not Started", done:false, notes:"Incident response, auditorias, controles mínimos e cadência" },
    { id:"D.3", phase:"D-Ops/Compliance/Risco", name:"Risk Register v1: mapa + scoring", days:1, start:"", end:"", depends:"D.2", status:"Not Started", done:false, notes:"Riscos (regulatório, App Store, fraude, liquidez/token, reputação) + score" },
    { id:"D.4", phase:"D-Ops/Compliance/Risco", name:"Risk Register v1: mitigação + plano", days:1, start:"", end:"", depends:"D.3", status:"Not Started", done:false, notes:"Mitigações, owners, gatilhos e plano de resposta" },

    { id:"E.1", phase:"E-Montagem final", name:"Business Plan v1 (deck/doc): narrativo completo", days:1, start:"", end:"", depends:"D.4", status:"Not Started", done:false, notes:"Tese, produto, mercado, competição, GTM, operação, riscos, token/treasury, time, plano 18–36m" },
    { id:"E.2", phase:"E-Montagem final", name:"Apêndices + linkagem + pacote final", days:1, start:"", end:"", depends:"E.1", status:"Not Started", done:false, notes:"Cada afirmação linkada a anexo + export do pacote v1" },
  ],
};

// ----------------------
// State
// ----------------------
let state = loadState();
let selectedId = null;
let dragging = null; // {id, mode:'move'|'resize', startX, startDate, days}

// DOM
const elKpis = document.getElementById("kpis");
const elStartDate = document.getElementById("startDate");
const elHoursPerDay = document.getElementById("hoursPerDay");
const elFilterPhase = document.getElementById("filterPhase");
const elFilterStatus = document.getElementById("filterStatus");
const elSearch = document.getElementById("search");
const elTable = document.getElementById("taskTable");
const elTbody = elTable.querySelector("tbody");

const elGantt = document.getElementById("gantt");
const elGanttWeeks = document.getElementById("ganttWeeks");
const elGanttDays = document.getElementById("ganttDays");
const elGanttBody = document.getElementById("ganttBody");

const btnNew = document.getElementById("btnNew");
const btnAdd = document.getElementById("btnAdd");
const btnDelete = document.getElementById("btnDelete");
const btnAuto = document.getElementById("btnAuto");
const btnExport = document.getElementById("btnExport");
const btnCsv = document.getElementById("btnCsv");
const btnClear = document.getElementById("btnClear");
const fileImport = document.getElementById("fileImport");

const splitter = document.getElementById("splitter");
const gridPane = document.getElementById("gridPane");

const toggleCascade = document.getElementById("toggleCascade");

// ----------------------
// Init
// ----------------------
applySplit(state.settings.splitPct ?? DEFAULT_SPLIT);

// Ensure scheduled
if (!state.tasks.some(t => t.start && t.end)) {
  autoSchedule();
  persist();
}

bindUI();
renderAll();

// ----------------------
// UI bindings
// ----------------------
function bindUI(){
  elStartDate.value = state.settings.startDate;
  elHoursPerDay.value = String(state.settings.hoursPerDay ?? 5);

  elStartDate.addEventListener("change", () => {
    state.settings.startDate = elStartDate.value;
    autoSchedule();
    persist();
    renderAll();
  });

  elHoursPerDay.addEventListener("change", () => {
    const v = clampInt(parseInt(elHoursPerDay.value || "5", 10), 1, 24);
    state.settings.hoursPerDay = v;
    elHoursPerDay.value = String(v);
    persist();
    renderAll();
  });

  elFilterPhase.addEventListener("change", renderAll);
  elFilterStatus.addEventListener("change", renderAll);
  elSearch.addEventListener("input", debounce(renderAll, 120));

  btnNew.addEventListener("click", () => {
    if (!confirm("Isto vai resetar o projeto local. Continuar?")) return;
    state = structuredClone(DEFAULT_DATA);
    selectedId = null;
    applySplit(state.settings.splitPct ?? DEFAULT_SPLIT);
    autoSchedule();
    persist();
    renderAll();
  });

  btnAdd.addEventListener("click", () => {
    const nextId = suggestNextId();
    state.tasks.push({
      id: nextId,
      phase: "",
      name: "Nova tarefa",
      days: 1,
      start: "",
      end: "",
      depends: selectedId ? selectedId : "",
      status: "Not Started",
      done: false,
      notes: "",
    });
    if (toggleCascade.checked) autoSchedule();
    persist();
    renderAll();
    select(nextId);
  });

  btnDelete.addEventListener("click", () => {
    if (!selectedId) return;
    const t = state.tasks.find(x => x.id === selectedId);
    if (!t) return;
    if (!confirm(`Excluir a tarefa '${t.id} - ${t.name}'?`)) return;
    state.tasks = state.tasks.filter(x => x.id !== selectedId);
    selectedId = null;
    btnDelete.disabled = true;
    if (toggleCascade.checked) autoSchedule();
    persist();
    renderAll();
  });

  btnAuto.addEventListener("click", () => {
    autoSchedule();
    persist();
    renderAll();
  });

  btnExport.addEventListener("click", () => {
    downloadJSON(state, `businessplan-project-${todayISO()}.json`);
  });

  btnCsv.addEventListener("click", () => {
    downloadCSV(tasksToCSV(state.tasks), `businessplan-project-${todayISO()}.csv`);
  });

  btnClear.addEventListener("click", () => {
    if (!confirm("Apagar dados locais (localStorage) deste dashboard?")) return;
    localStorage.removeItem(STORAGE_KEY);
    alert("Storage limpo. Recarregue a página.");
  });

  fileImport.addEventListener("change", async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const txt = await file.text();
      const json = JSON.parse(txt);
      const validated = validateImport(json);
      state = validated;
      selectedId = null;
      applySplit(state.settings.splitPct ?? DEFAULT_SPLIT);
      if (!state.tasks.some(t => t.start && t.end)) autoSchedule();
      persist();
      renderAll();
      alert("Import concluído.");
    } catch(err){
      console.error(err);
      alert("Falha ao importar JSON. Verifique o arquivo.");
    } finally {
      fileImport.value = "";
    }
  });

  // Splitter drag
  splitter.addEventListener("mousedown", (e) => {
    e.preventDefault();
    const startX = e.clientX;
    const startPct = state.settings.splitPct ?? DEFAULT_SPLIT;

    const onMove = (ev) => {
      const dx = ev.clientX - startX;
      const w = document.querySelector(".workspace").getBoundingClientRect().width;
      const pct = clampInt(Math.round(startPct + (dx / w) * 100), 25, 70);
      applySplit(pct);
    };

    const onUp = () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
      state.settings.splitPct = getSplitPct();
      persist();
    };

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
  });

  // Gantt drag interactions
  elGanttBody.addEventListener("mousedown", onGanttMouseDown);
  window.addEventListener("mousemove", onGanttMouseMove);
  window.addEventListener("mouseup", onGanttMouseUp);
}

// ----------------------
// Rendering
// ----------------------
function renderAll(){
  renderFilters();
  renderKPIs();
  renderTable();
  renderGantt();
}

function renderFilters(){
  const phases = unique(state.tasks.map(t => t.phase).filter(Boolean)).sort();
  const phaseOptions = ["(Todas)", ...phases];
  fillSelect(elFilterPhase, phaseOptions);

  const statusOptions = ["(Todos)", ...STATUS];
  fillSelect(elFilterStatus, statusOptions);
}

function renderKPIs(){
  const tasks = filteredTasks(false); // ignore filters
  const total = tasks.length;
  const done = tasks.filter(t => isDone(t)).length;
  const pct = total === 0 ? 0 : Math.round((done/total)*100);
  const finish = tasks.reduce((max, t) => {
    const e = parseDate(t.end);
    return e && (!max || e > max) ? e : max;
  }, null);

  const start = parseDate(state.settings.startDate);
  const hours = clampInt(state.settings.hoursPerDay ?? 5, 1, 24);
  const estHours = tasks.reduce((s, t) => s + (clampInt(t.days,1,365) * hours), 0);

  elKpis.innerHTML = "";
  elKpis.appendChild(kpiCard("Tarefas", String(total)));
  elKpis.appendChild(kpiCard("Concluídas", String(done)));
  elKpis.appendChild(kpiCard("%", `${pct}%`));
  elKpis.appendChild(kpiCard("Início", start ? formatBR(start) : "-"));
  elKpis.appendChild(kpiCard("Fim planejado", finish ? formatBR(finish) : "-"));
  elKpis.appendChild(kpiCard("Esforço", `${estHours}h`));
}

function renderTable(){
  const tasks = filteredTasks(true);
  elTbody.innerHTML = "";

  for (const t of tasks) {
    const tr = document.createElement("tr");
    tr.dataset.id = t.id;
    if (t.id === selectedId) tr.classList.add("selected");

    tr.appendChild(tdInput("text", t.id, (v) => updateTaskId(t.id, v.trim())));
    tr.appendChild(tdInput("text", t.name, (v) => updateTask(t.id, {name:v})));
    tr.appendChild(tdInput("text", t.phase, (v) => updateTask(t.id, {phase:v})));

    tr.appendChild(tdInput("number", String(t.days ?? 1), (v) => {
      const days = clampInt(parseInt(v||"1",10), 1, 365);
      updateTask(t.id, {days});
      recalcTaskDates(t.id);
      if (toggleCascade.checked) cascadeFrom(t.id);
      persist();
      renderAll();
    }, {min:"1", step:"1"}));

    tr.appendChild(tdInput("date", t.start, (v) => {
      updateTask(t.id, {start:v});
      recalcTaskDates(t.id);
      if (toggleCascade.checked) cascadeFrom(t.id);
      persist();
      renderAll();
    }));

    tr.appendChild(tdInput("date", t.end, (v) => {
      // allow manual override of end
      updateTask(t.id, {end:v});
      // keep days aligned with new end
      const s = parseDate(getTask(t.id).start);
      const e = parseDate(v);
      if (s && e) {
        const d = businessDaysDiffInclusive(s,e);
        updateTask(t.id, {days: Math.max(1, d)});
      }
      if (toggleCascade.checked) cascadeFrom(t.id);
      persist();
      renderAll();
    }));

    tr.appendChild(tdInput("text", t.depends ?? "", (v) => updateTask(t.id, {depends:v})));    

    tr.appendChild(tdSelect(STATUS, t.status, (v) => {
      updateTask(t.id, {status:v});
      // status -> done helper
      if (v === "Done") updateTask(t.id, {done:true});
      persist();
      renderAll();
    }));

    tr.appendChild(tdCheckbox(!!t.done, (checked) => {
      updateTask(t.id, {done:checked});
      if (checked) updateTask(t.id, {status:"Done"});
      persist();
      renderAll();
    }));

    tr.appendChild(tdInput("text", t.notes ?? "", (v) => updateTask(t.id, {notes:v})));

    tr.addEventListener("click", () => select(t.id));
    elTbody.appendChild(tr);
  }

  // Delete button enablement
  btnDelete.disabled = !selectedId;
}

function renderGantt(){
  const tasks = filteredTasks(true);
  const norm = tasks.map(t => normalizeTask(t));

  const minStart = norm.reduce((m, t) => {
    const s = parseDate(t.start);
    return s && (!m || s < m) ? s : m;
  }, null);

  const maxEnd = norm.reduce((m, t) => {
    const e = parseDate(t.end);
    return e && (!m || e > m) ? e : m;
  }, null);

  if (!minStart || !maxEnd) {
    elGanttWeeks.innerHTML = "";
    elGanttDays.innerHTML = "";
    elGanttBody.innerHTML = "<div style='padding:16px;color:var(--muted)'>Sem datas para renderizar.</div>";
    return;
  }

  // Add small buffer
  const start = addBusinessDays(minStart, -2);
  const end = addBusinessDays(maxEnd, 5);
  const workdays = listBusinessDays(start, end);
  const mapIndex = new Map(workdays.map((d,i) => [toISO(d), i]));

  // Weeks row
  elGanttWeeks.innerHTML = "";
  elGanttDays.innerHTML = "";

  const weekRow = document.createElement("div");
  weekRow.className = "row";

  // Group by week (ISO-ish Monday start)
  let i = 0;
  while (i < workdays.length) {
    const d = workdays[i];
    const weekStart = startOfWeek(d);
    const weekLabel = `${pad2(weekStart.getDate())}/${pad2(weekStart.getMonth()+1)}`;

    // Count workdays in this week within range
    let span = 0;
    while (i+span < workdays.length && sameWeek(workdays[i+span], d)) span++;

    const cell = document.createElement("div");
    cell.className = "cell";
    cell.style.width = `calc(var(--cellW) * ${span})`;
    cell.textContent = weekLabel;
    weekRow.appendChild(cell);

    i += span;
  }

  const weekWrap = document.createElement("div");
  weekWrap.style.display = "flex";
  weekWrap.style.height = "28px";
  weekWrap.appendChild(weekRow);
  elGanttWeeks.appendChild(weekWrap);

  // Days row
  const daysRow = document.createElement("div");
  daysRow.className = "row";
  for (const d of workdays) {
    const cell = document.createElement("div");
    cell.className = "cell";
    cell.textContent = String(d.getDate());
    if (d.getDay() === 1) cell.classList.add("today"); // subtle marker at Mondays
    daysRow.appendChild(cell);
  }
  const daysWrap = document.createElement("div");
  daysWrap.style.display = "flex";
  daysWrap.style.height = "34px";
  daysWrap.appendChild(daysRow);
  elGanttDays.appendChild(daysWrap);

  // Body rows
  elGanttBody.innerHTML = "";

  for (const t of norm) {
    const row = document.createElement("div");
    row.className = "ganttRow";
    row.dataset.id = t.id;
    if (t.id === selectedId) row.classList.add("selected");

    // Row grid background
    const grid = document.createElement("div");
    grid.className = "rowGrid";
    grid.style.width = `calc(var(--cellW) * ${workdays.length})`;
    row.appendChild(grid);

    // Bar
    const sIdx = mapIndex.get(t.start);
    const eIdx = mapIndex.get(t.end);

    if (sIdx != null && eIdx != null) {
      const left = sIdx * cellW();
      const width = (eIdx - sIdx + 1) * cellW();

      const bar = document.createElement("div");
      bar.className = `taskBar ${statusClass(t)}`;
      bar.dataset.id = t.id;
      bar.style.left = `${left}px`;
      bar.style.width = `${Math.max(10, width)}px`;

      const label = document.createElement("div");
      label.className = "label";
      label.textContent = `${t.id} • ${t.name}`;
      bar.appendChild(label);

      const prog = document.createElement("div");
      prog.className = "progress";
      const progSpan = document.createElement("span");
      progSpan.style.width = `${t.progress}%`;
      prog.appendChild(progSpan);
      bar.appendChild(prog);

      const handle = document.createElement("div");
      handle.className = "resizeHandle";
      handle.title = "Arraste para mudar duração";
      bar.appendChild(handle);

      bar.addEventListener("click", (e) => {
        e.stopPropagation();
        select(t.id);
      });

      row.appendChild(bar);
    }

    row.addEventListener("click", () => select(t.id));
    elGanttBody.appendChild(row);
  }

  // Store to gantt for drag computations
  elGanttBody.dataset.rangeStart = toISO(start);
  elGanttBody.dataset.rangeEnd = toISO(end);
}

// ----------------------
// Selection
// ----------------------
function select(id){
  selectedId = id;
  btnDelete.disabled = !selectedId;
  renderAll();
}

// ----------------------
// Gantt drag events
// ----------------------
function onGanttMouseDown(e){
  const bar = e.target.closest?.(".taskBar");
  if (!bar) return;
  const id = bar.dataset.id;
  if (!id) return;
  select(id);

  const isResize = e.target.classList.contains("resizeHandle");
  const t = getTask(id);
  if (!t) return;

  dragging = {
    id,
    mode: isResize ? "resize" : "move",
    startX: e.clientX,
    startDate: t.start,
    days: clampInt(t.days,1,365),
  };

  e.preventDefault();
}

function onGanttMouseMove(e){
  if (!dragging) return;
  const dx = e.clientX - dragging.startX;
  const deltaCells = Math.round(dx / cellW());
  if (deltaCells === 0) return;

  const t = getTask(dragging.id);
  if (!t) return;

  if (dragging.mode === "move") {
    const base = parseDate(dragging.startDate);
    if (!base) return;
    const newStart = addBusinessDays(base, deltaCells);
    const newEnd = addBusinessDays(newStart, dragging.days - 1);

    updateTask(t.id, { start: toISO(newStart), end: toISO(newEnd) });
    if (toggleCascade.checked) cascadeFrom(t.id);
    persist();
    renderAll();
  }

  if (dragging.mode === "resize") {
    const newDays = Math.max(1, dragging.days + deltaCells);
    updateTask(t.id, { days: newDays });
    recalcTaskDates(t.id);
    if (toggleCascade.checked) cascadeFrom(t.id);
    persist();
    renderAll();
  }
}

function onGanttMouseUp(){
  dragging = null;
}

// ----------------------
// Scheduling
// ----------------------
function autoSchedule(){
  // Sequential schedule based on current task order and business days
  let cursor = parseDate(state.settings.startDate) || new Date();
  cursor = nextBusinessDay(cursor);

  for (const t of state.tasks) {
    const days = clampInt(t.days ?? 1, 1, 365);
    const start = cursor;
    const end = addBusinessDays(start, days - 1);
    t.start = toISO(start);
    t.end = toISO(end);

    cursor = addBusinessDays(end, 1);
  }
}

function cascadeFrom(id){
  // Re-schedule from task with matching id onward, keeping their durations
  const idx = state.tasks.findIndex(t => t.id === id);
  if (idx < 0) return;

  let cursor = parseDate(state.tasks[idx].end) ? addBusinessDays(parseDate(state.tasks[idx].end), 1) : addBusinessDays(parseDate(state.tasks[idx].start) || parseDate(state.settings.startDate) || new Date(), 1);

  for (let i = idx + 1; i < state.tasks.length; i++) {
    const t = state.tasks[i];
    const days = clampInt(t.days ?? 1, 1, 365);
    const start = nextBusinessDay(cursor);
    const end = addBusinessDays(start, days - 1);
    t.start = toISO(start);
    t.end = toISO(end);
    cursor = addBusinessDays(end, 1);
  }
}

function recalcTaskDates(id){
  const t = getTask(id);
  if (!t) return;
  const days = clampInt(t.days ?? 1, 1, 365);
  let s = parseDate(t.start);
  if (!s) {
    // if start missing, fallback to settings start
    s = parseDate(state.settings.startDate) || new Date();
    s = nextBusinessDay(s);
    t.start = toISO(s);
  } else {
    s = nextBusinessDay(s);
    t.start = toISO(s);
  }
  const e = addBusinessDays(s, days - 1);
  t.end = toISO(e);
}

// ----------------------
// Task CRUD
// ----------------------
function getTask(id){
  return state.tasks.find(t => t.id === id) || null;
}

function updateTask(id, patch){
  const t = getTask(id);
  if (!t) return;
  Object.assign(t, patch);
  persist();
}

function updateTaskId(oldId, newId){
  if (!newId) return;
  if (state.tasks.some(t => t.id === newId && t.id !== oldId)) return;
  const t = getTask(oldId);
  if (!t) return;
  t.id = newId;
  if (selectedId === oldId) selectedId = newId;
  // update dependencies references (basic string replace by token)
  for (const x of state.tasks) {
    if (!x.depends) continue;
    const parts = x.depends.split(",").map(s => s.trim()).filter(Boolean);
    const upd = parts.map(p => (p === oldId ? newId : p));
    x.depends = upd.join(",");
  }
  persist();
  renderAll();
}

function suggestNextId(){
  // simplistic: N.1 style if possible
  const base = "X";
  let n = 1;
  while (state.tasks.some(t => t.id === `${base}.${n}`)) n++;
  return `${base}.${n}`;
}

// ----------------------
// Filtering
// ----------------------
function filteredTasks(applyFilters){
  let tasks = state.tasks;
  if (!applyFilters) return tasks;

  const ph = elFilterPhase.value || "(Todas)";
  const st = elFilterStatus.value || "(Todos)";
  const q = (elSearch.value || "").trim().toLowerCase();

  if (ph && ph !== "(Todas)") tasks = tasks.filter(t => t.phase === ph);
  if (st && st !== "(Todos)") tasks = tasks.filter(t => (t.status || "Not Started") === st);

  if (q) {
    tasks = tasks.filter(t => {
      const blob = `${t.id} ${t.name} ${t.phase} ${t.notes} ${t.depends}`.toLowerCase();
      return blob.includes(q);
    });
  }

  return tasks;
}

// ----------------------
// DOM helpers
// ----------------------
function tdInput(type, value, onChange, attrs={}){
  const td = document.createElement("td");
  const input = document.createElement(type === "text" ? "input" : "input");
  input.type = type;
  input.value = value ?? "";
  for (const [k,v] of Object.entries(attrs)) input.setAttribute(k, v);

  input.addEventListener("input", () => {
    onChange(input.value);
    // fast UI update, avoid full rerender on typing
    persist();
  });
  input.addEventListener("change", () => {
    onChange(input.value);
    persist();
    renderAll();
  });

  td.appendChild(input);
  return td;
}

function tdSelect(options, value, onChange){
  const td = document.createElement("td");
  const sel = document.createElement("select");
  for (const opt of options) {
    const o = document.createElement("option");
    o.value = opt;
    o.textContent = opt;
    sel.appendChild(o);
  }
  sel.value = value ?? options[0];
  sel.addEventListener("change", () => onChange(sel.value));
  td.appendChild(sel);
  return td;
}

function tdCheckbox(checked, onChange){
  const td = document.createElement("td");
  const wrap = document.createElement("div");
  wrap.className = "checkbox";
  const cb = document.createElement("input");
  cb.type = "checkbox";
  cb.checked = checked;
  cb.addEventListener("change", () => onChange(cb.checked));
  wrap.appendChild(cb);
  td.appendChild(wrap);
  return td;
}

function kpiCard(label, value){
  const div = document.createElement("div");
  div.className = "kpi";
  div.innerHTML = `<div class="label">${escapeHTML(label)}</div><div class="value">${escapeHTML(value)}</div>`;
  return div;
}

function fillSelect(selectEl, options){
  const current = selectEl.value;
  selectEl.innerHTML = "";
  for (const o of options) {
    const opt = document.createElement("option");
    opt.value = o;
    opt.textContent = o;
    selectEl.appendChild(opt);
  }
  if (options.includes(current)) selectEl.value = current;
}

// ----------------------
// Normalization
// ----------------------
function normalizeTask(t){
  // ensure dates exist
  const days = clampInt(t.days ?? 1, 1, 365);
  let start = t.start ? parseDate(t.start) : null;
  if (!start) start = nextBusinessDay(parseDate(state.settings.startDate) || new Date());
  start = nextBusinessDay(start);
  const end = t.end ? parseDate(t.end) : addBusinessDays(start, days-1);

  const done = isDone(t);
  const progress = done ? 100 : (t.status === "In Progress" ? 50 : 0);

  return {
    ...t,
    days,
    start: toISO(start),
    end: toISO(end),
    progress,
  };
}

function isDone(t){
  return !!t.done || t.status === "Done";
}

function statusClass(t){
  if (isDone(t)) return "done";
  if ((t.status || "Not Started") === "Blocked") return "blocked";
  if ((t.status || "Not Started") === "In Progress") return "in-progress";
  return "not-started";
}

// ----------------------
// Persistence
// ----------------------
function loadState(){
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_DATA);
    const parsed = JSON.parse(raw);
    return validateImport(parsed);
  } catch {
    return structuredClone(DEFAULT_DATA);
  }
}

function persist(){
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    console.warn("Persist failed", e);
  }
}

function validateImport(data){
  // lightweight validation/coercion
  if (!data || typeof data !== "object") throw new Error("invalid");
  const settings = data.settings || {};
  const tasks = Array.isArray(data.tasks) ? data.tasks : [];

  const safe = {
    settings: {
      startDate: typeof settings.startDate === "string" ? settings.startDate : DEFAULT_DATA.settings.startDate,
      hoursPerDay: clampInt(settings.hoursPerDay ?? DEFAULT_DATA.settings.hoursPerDay, 1, 24),
      splitPct: clampInt(settings.splitPct ?? DEFAULT_SPLIT, 25, 70),
    },
    tasks: tasks.map((t, idx) => ({
      id: String(t.id ?? `T${idx+1}`),
      phase: String(t.phase ?? ""),
      name: String(t.name ?? ""),
      days: clampInt(t.days ?? 1, 1, 365),
      start: typeof t.start === "string" ? t.start : "",
      end: typeof t.end === "string" ? t.end : "",
      depends: String(t.depends ?? ""),
      status: STATUS.includes(t.status) ? t.status : "Not Started",
      done: !!t.done,
      notes: String(t.notes ?? ""),
    })),
  };

  return safe;
}

// ----------------------
// Export/Import helpers
// ----------------------
function downloadJSON(obj, filename){
  const blob = new Blob([JSON.stringify(obj, null, 2)], {type:"application/json"});
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

function downloadCSV(csv, filename){
  const blob = new Blob([csv], {type:"text/csv;charset=utf-8"});
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

function tasksToCSV(tasks){
  const headers = ["id","phase","name","days","start","end","depends","status","done","notes"];
  const lines = [headers.join(",")];
  for (const t of tasks) {
    const row = headers.map(h => csvEscape(t[h] ?? ""));
    lines.push(row.join(","));
  }
  return lines.join("\n");
}

function csvEscape(v){
  const s = String(v ?? "");
  if (/[\n\r,\"]/g.test(s)) return `"${s.replaceAll('"','""')}"`;
  return s;
}

// ----------------------
// Date utils (business days)
// ----------------------
function parseDate(iso){
  if (!iso || typeof iso !== "string") return null;
  const m = iso.match(/^\d{4}-\d{2}-\d{2}$/);
  if (!m) return null;
  const [y,mo,d] = iso.split("-").map(Number);
  const dt = new Date(y, mo-1, d);
  if (Number.isNaN(dt.getTime())) return null;
  return dt;
}

function toISO(d){
  const y = d.getFullYear();
  const m = pad2(d.getMonth()+1);
  const day = pad2(d.getDate());
  return `${y}-${m}-${day}`;
}

function formatBR(d){
  return `${pad2(d.getDate())}/${pad2(d.getMonth()+1)}/${d.getFullYear()}`;
}

function pad2(n){
  return String(n).padStart(2,"0");
}

function isWeekend(d){
  const day = d.getDay();
  return day === 0 || day === 6;
}

function nextBusinessDay(d){
  const dt = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  while (isWeekend(dt)) dt.setDate(dt.getDate()+1);
  return dt;
}

function addBusinessDays(d, delta){
  const dt = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  if (delta === 0) return dt;

  const step = delta > 0 ? 1 : -1;
  let remaining = Math.abs(delta);
  while (remaining > 0) {
    dt.setDate(dt.getDate() + step);
    if (!isWeekend(dt)) remaining--;
  }
  return dt;
}

function listBusinessDays(start, end){
  const res = [];
  const s = new Date(start.getFullYear(), start.getMonth(), start.getDate());
  const e = new Date(end.getFullYear(), end.getMonth(), end.getDate());
  const cur = s;
  while (cur <= e) {
    if (!isWeekend(cur)) res.push(new Date(cur.getFullYear(), cur.getMonth(), cur.getDate()));
    cur.setDate(cur.getDate() + 1);
  }
  return res;
}

function businessDaysDiffInclusive(start, end){
  if (end < start) return 1;
  let count = 0;
  const cur = new Date(start.getFullYear(), start.getMonth(), start.getDate());
  while (cur <= end) {
    if (!isWeekend(cur)) count++;
    cur.setDate(cur.getDate() + 1);
  }
  return Math.max(1, count);
}

function startOfWeek(d){
  const dt = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  const day = dt.getDay();
  // Monday as start (1). If Sunday (0), move back 6.
  const diff = (day === 0 ? -6 : 1 - day);
  dt.setDate(dt.getDate() + diff);
  return dt;
}

function sameWeek(a, b){
  const sa = toISO(startOfWeek(a));
  const sb = toISO(startOfWeek(b));
  return sa === sb;
}

// ----------------------
// Layout splitter helpers
// ----------------------
function applySplit(pct){
  const clamped = clampInt(pct, 25, 70);
  gridPane.style.width = `${clamped}%`;
  state.settings.splitPct = clamped;
}

function getSplitPct(){
  const w = gridPane.getBoundingClientRect().width;
  const total = document.querySelector(".workspace").getBoundingClientRect().width;
  return clampInt(Math.round((w/total)*100), 25, 70);
}

// ----------------------
// Misc
// ----------------------
function clampInt(v, min, max){
  const n = Number(v);
  if (Number.isNaN(n)) return min;
  return Math.min(max, Math.max(min, Math.round(n)));
}

function unique(arr){
  return Array.from(new Set(arr));
}

function debounce(fn, ms){
  let t;
  return (...args) => {
    clearTimeout(t);
    t = setTimeout(() => fn(...args), ms);
  };
}

function todayISO(){
  const d = new Date();
  return toISO(d);
}

function escapeHTML(s){
  return String(s)
    .replaceAll("&","&amp;")
    .replaceAll("<","&lt;")
    .replaceAll(">","&gt;")
    .replaceAll('"',"&quot;")
    .replaceAll("'","&#039;");
}

function cellW(){
  const v = getComputedStyle(document.documentElement).getPropertyValue("--cellW").trim();
  return parseInt(v || "24", 10);
}

function onGanttMouseDownRowSelect(e){
  const row = e.target.closest?.(".ganttRow");
  if (!row) return;
  select(row.dataset.id);
}

function statusLabel(t){
  return t.status || "Not Started";
}
