"use strict";

const main = document.querySelector("#main");
const dialog = document.querySelector("#dialog");
const confirmButton = document.querySelector("#dialog-confirm");
const key = "cap-civique-v1";
const questionById = Object.fromEntries(QUESTIONS.map(q => [q.id, q]));
const duration = 45 * 60 * 1000;
const passScore = 32;
let data = {};
try { data = JSON.parse(localStorage.getItem(key)) || {}; } catch { /* Local storage may be disabled. */ }
data.revision ??= {};
data.exams ??= {};
let practice;
let afterChoice;
let timer;

const pathName = () => PATHS[data.path]?.[0];
function save() {
  try { localStorage.setItem(key, JSON.stringify(data)); } catch { /* The current session stays usable. */ }
}
const esc = value => String(value).replace(/[&<>"']/g, c => ({
  "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
})[c]);
const button = (action, label, style = "") =>
  `<button type="button" class="button ${style}" data-action="${action}">${label}</button>`;
const link = (route, label, style = "") =>
  `<a class="button ${style}" href="#${route}">${label}</a>`;
const back = (route, label) => `<a class="back" href="#${route}">${label}</a>`;
const heading = (title, intro = "") =>
  `<h1 tabindex="-1">${esc(title)}</h1>${intro ? `<p class="lead">${esc(intro)}</p>` : ""}`;
const officialLink = (url, label) => `<a href="${url}" target="_blank" rel="noopener">${label}</a>`;
const narrow = body => `<div class="narrow">${body}</div>`;
const stat = (number, label) => `<div class="stat"><b>${number}</b><span>${label}</span></div>`;
const formatStats = () => `<div class="stats">${stat(40,"questions")}${stat(45,"minutes maximum")}${stat("32 / 40","pour réussir")}</div>`;

function go(route) {
  if (location.hash === "#" + route) render();
  else location.hash = route;
}

function view(title, body) {
  document.title = title + " · Cap civique";
  main.innerHTML = body;
  main.querySelector("h1")?.focus({preventScroll:true});
  window.scrollTo(0,0);
}

function showConfirm(title, message, action, label) {
  document.querySelector("#dialog-title").textContent = title;
  document.querySelector("#dialog-message").textContent = message;
  confirmButton.textContent = label;
  confirmButton.onclick = () => { dialog.close(); action(); };
  dialog.showModal();
}

function shuffle(items) {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i],result[j]] = [result[j],result[i]];
  }
  return result;
}

const eligible = q => !q.path || q.path === data.path;
const pool = theme => QUESTIONS.filter(q => eligible(q) && (!theme || q.theme === theme));

function makeExam(path) {
  const selected = Object.entries(GROUPS).flatMap(([group, [,count]]) => {
    const bank = QUESTIONS.filter(q => q.group === group);
    const preferred = shuffle(bank.filter(q => q.path === path));
    const common = shuffle(bank.filter(q => !q.path));
    return [...preferred,...common].slice(0,count);
  });
  return [...shuffle(selected.filter(q => !q.situation)),...shuffle(selected.filter(q => q.situation))]
    .map(q => ({id:q.id, options:shuffle(q.options)}));
}

function home() {
  const cached = data.exams[data.path];
  view("Accueil", `
    <section class="hero">
      <div>
        <p class="kicker">Ateliers OEPRE · Préparation à l’examen</p>
        <h1 tabindex="-1">Cap sur l’examen civique</h1>
        <p>Comprends les règles de la vie en France, entraîne-toi par thème et prépare-toi à l’épreuve.</p>
        <div class="actions">${link(data.path ? "reviser" : "demarche", data.path ? "Réviser un thème" : "Choisir ma démarche","gold")}</div>
      </div>
      <div class="hero-visual" aria-hidden="true">
        <div class="paper paper-back"></div>
        <div class="paper"><span><b>✓</b><i></i></span><span><b>✓</b><i></i></span><span><b></b><i></i></span><span><b></b><i></i></span></div>
      </div>
    </section>
    ${formatStats()}
    <div class="cards">
      <section class="card"><h2>Je révise</h2><p>Lis une fiche, essaie quelques questions et comprends chaque réponse.</p>
        <div class="actions">${link("reviser","Voir les thèmes")}${data.path ? link("erreurs","Revoir mes erreurs","secondary") : ""}</div></section>
      <section class="card"><h2>Je fais un examen blanc</h2><p>Réponds aux questions dans le temps prévu. Consulte ton bilan à la fin.</p>
        ${link("examen",cached?.done ? "Voir mon bilan" : cached ? "Reprendre mon examen blanc" : "Préparer mon examen blanc")}</section>
    </div>`);
}

function choosePath() {
  view("Ma démarche", `${back("accueil","Accueil")}${heading("Quelle démarche prépares-tu ?", "Choisis la mention correspondant à ta démarche. Tu peux changer ce choix depuis le menu.")}
    <div class="cards paths">${Object.entries(PATHS).map(([id,[label,abbr]]) => `
      <section class="card"><p class="kicker">${abbr}</p><h2>${label}</h2>
      ${button("path-" + id,id === data.path ? "Continuer avec cette mention" : "Choisir cette mention")}</section>`).join("")}</div>
    <p class="lite" style="margin-top:1rem">${officialLink(SOURCES.format,"Consulter les informations officielles sur les démarches")}</p>`);
}

function themes() {
  view("Je révise", `${back("accueil","Accueil")}${heading("Je révise", "Choisis un sujet. Commence par les points à retenir ou réponds directement aux questions.")}
  <div class="cards">${Object.entries(THEMES).map(([id,theme]) => `<section class="card">
    <h2>${theme.title}</h2><p>${theme.cue}</p>${link("fiche/" + id,"Ouvrir la fiche")}</section>`).join("")}</div>`);
}

function fiche(id) {
  const theme = THEMES[id];
  view(theme.title, narrow(`${back("reviser","Les cinq thèmes")}${heading(theme.title)}
  <section class="sheet"><h2>Les points à retenir</h2>
    ${theme.facts.map(([title,text]) => `<div class="fact"><h3>${title}</h3><p>${text}</p></div>`).join("")}
  </section>
  <div class="actions" style="margin-top:1rem">${button("practice-" + id,"Répondre à 5 questions")}</div>`));
}

function beginPractice(bank, theme, count = 5) {
  practice = {queue:shuffle(bank).slice(0,count).map(q => ({id:q.id,options:shuffle(q.options)})),theme,index:0,correct:0};
  go("entrainement");
}

function mistakeList() {
  const map = data.revision[data.path] ?? {};
  return pool().filter(q => map[q.id] === false);
}

function mistakes() {
  const count = mistakeList().length;
  view("Mes erreurs", narrow(`${back("accueil","Accueil")}${heading("Mes erreurs")}
    <section class="sheet"><p>${count ? `Tu as ${count} question${count > 1 ? "s à revoir" : " à revoir"}. Une question quitte cette liste lorsque tu la réussis en entraînement.` : "Tes prochaines erreurs d’entraînement ou d’examen blanc apparaîtront ici."}</p>
    <div class="actions">${count ? button("practice-errors","Revoir mes erreurs") : link("reviser","Choisir un thème")}</div></section>`));
}

function finishPractice() {
  const {correct,queue,theme} = practice;
  view("Fin de l’entraînement", narrow(`${back("reviser","Les cinq thèmes")}
  <section class="sheet dark">${heading("Entraînement terminé")}<p>${correct} bonne${correct > 1 ? "s" : ""} réponse${correct > 1 ? "s" : ""} sur ${queue.length}.</p></section>
  <div class="actions" style="margin-top:1rem">${theme ? link("fiche/" + theme,"Relire la fiche") : link("reviser","Choisir un thème")}
  ${link("erreurs","Revoir mes erreurs","secondary")}</div>`));
}

const activeExam = () => data.exams[data.path];

function examIntro() {
  const exam = activeExam();
  if (exam?.done) return results();
  view("Examen blanc", narrow(`${back("accueil","Accueil")}${heading("Examen blanc", pathName())}${formatStats()}
  <section class="sheet"><h2>Comment ça se passe ?</h2>
    <ul><li>28 questions de connaissances et 12 mises en situation.</li><li>Une seule réponse par question.</li>
    <li>Tu peux revenir sur tes réponses avant de terminer.</li><li>Le corrigé s’affiche à la fin. Le chronomètre continue si tu quittes la page.</li></ul>
    <div class="actions">${button(exam ? "resume" : "start", exam ? "Reprendre" : "Commencer les 45 minutes")}</div>
  </section>`));
}

function answerCount(exam) { return Object.keys(exam.answers).length; }

function quiz(isExam) {
  const state = isExam ? activeExam() : practice;
  if (!state) return go(isExam ? "examen" : "reviser");
  if (state.done) return go("examen");
  if (state.index === state.queue.length) return finishPractice();
  const item = state.queue[state.index];
  const q = questionById[item.id];
  const selected = isExam ? state.answers[state.index] : state.selected;
  const feedback = !isExam && state.marked ?
    `<div class="feedback ${selected === q.answer ? "" : "again"}" id="feedback" tabindex="-1">
      <h2>${selected === q.answer ? "Bonne réponse" : "À retenir"}</h2>
      ${selected === q.answer ? "" : `<p><strong>${esc(q.answer)}</strong></p>`}<p>${esc(q.explanation)}</p></div>` : "";
  view(isExam ? "Examen blanc" : "Entraînement", narrow(`
    ${back(isExam ? "examen" : (state.theme ? "fiche/" + state.theme : "erreurs"), isExam ? "Quitter l’épreuve" : "Retour")}
    <div class="quiz-meta"><span class="pill">${q.situation ? "Mise en situation" : isExam ? "Connaissances" : THEMES[q.theme].title}</span>
      <strong>Question ${state.index + 1} sur ${state.queue.length}</strong>${isExam ? '<span class="timer" id="timer" aria-label="Temps restant"></span>' : ""}</div>
    <progress max="${state.queue.length}" value="${state.index + 1}" aria-label="Progression des questions"></progress>
    <section class="sheet quiz"><h1 id="question-title" tabindex="-1">${esc(q.prompt)}</h1>
      ${isExam ? "" : `<div class="actions" style="margin:0 0 .65rem">${typeof speechSynthesis === "object" ? button("speak","Écouter","secondary") : ""}
        <a href="#fiche/${q.theme}" target="_blank" rel="noopener">Relire la fiche</a></div>`}
      <fieldset class="choices" aria-labelledby="question-title" ${feedback ? "disabled" : ""}>
        ${item.options.map((option,i) => `<label class="choice"><input name="answer" type="radio" value="${i}" ${selected === option ? "checked" : ""}> ${esc(option)}</label>`).join("")}
      </fieldset>
      ${feedback}
      <div class="actions">
        ${isExam ? `${state.index ? button("prev","Précédente","secondary") : ""}${state.index < state.queue.length - 1 ? button("next","Question suivante") : ""}${button("submit-exam","Terminer l’examen",state.index === state.queue.length - 1 ? "" : "secondary")}` :
          state.marked ? button("next-practice","Continuer") : `<button type="button" class="button" id="check" data-action="check" ${selected ? "" : "disabled"}>Vérifier ma réponse</button>`}
      </div>
    </section>
    ${isExam ? `<section class="sheet" style="margin-top:.8rem"><details><summary>Aller à une question · <span id="answer-count">${answerCount(state)} / 40 réponses</span></summary>
      <div class="jump-list">${state.queue.map((_,i) => `<button class="button secondary" type="button" data-action="jump-${i}" aria-label="Question ${i+1}${state.answers[i] ? ", répondue" : ""}" ${i === state.index ? 'aria-current="true"' : ""}>${i+1}</button>`).join("")}
      </div></details></section>` : ""}`));
  if (isExam) tick();
}

function record(q, answer) {
  data.revision[data.path] ??= {};
  data.revision[data.path][q.id] = answer === q.answer;
}

function closeExam(timedOut = false) {
  const exam = activeExam();
  if (!exam || exam.done) return;
  exam.done = true;
  exam.timedOut = timedOut;
  exam.queue.forEach(({id},index) => record(questionById[id],exam.answers[index]));
  save();
  if (dialog.open) dialog.close();
  go("examen");
}

function tick() {
  const exam = activeExam();
  if (!exam || exam.done) return;
  const left = Math.max(0, Math.ceil((exam.end - Date.now()) / 1000));
  const display = document.querySelector("#timer");
  if (display) display.textContent = `${Math.floor(left/60)}:${String(left%60).padStart(2,"0")}`;
  if (!left) closeExam(true);
}

function results() {
  const exam = activeExam();
  const rows = exam.queue.map(({id},index) => ({q:questionById[id],answer:exam.answers[index],index}));
  const right = row => row.answer === row.q.answer;
  const score = rows.filter(right).length;
  view("Mon bilan", narrow(`<div class="stack">${back("accueil","Accueil")}
    <section class="sheet dark">
      <p class="kicker">${esc(pathName())}</p>${heading("Mon bilan d’examen blanc")}
      <p><strong>${score} sur 40</strong> · ${score >= passScore ? "Seuil atteint" : "Seuil de 32 bonnes réponses à travailler"}</p>
      ${exam.timedOut ? "<p>Le temps est écoulé.</p>" : ""}
    </section>
    <section class="sheet"><h2>Mes résultats par thème</h2>
      ${Object.entries(THEMES).map(([theme,{title}]) => {
        const relevant = rows.filter(row => row.q.theme === theme);
        return `<div class="skill"><p><strong>${title}</strong> · ${relevant.filter(right).length} sur ${relevant.length}</p>
          ${relevant.every(right) ? "" : `<a href="#fiche/${theme}">Relire la fiche</a>`}</div>`;
      }).join("")}</section>
    <section class="sheet"><h2>Comprendre mes réponses</h2>
      ${rows.map(row => `<details class="review">${`<summary>Question ${row.index + 1} · ${right(row) ? "Réussie" : "À revoir"}</summary>`}
        <p><strong>${esc(row.q.prompt)}</strong></p>
        <p>Ta réponse · ${esc(row.answer ?? "Sans réponse")}</p>
        <p>Réponse attendue · ${esc(row.q.answer)}</p><p>${esc(row.q.explanation)}</p></details>`).join("")}
    </section>
    <div class="actions">${link("erreurs","Revoir mes erreurs")}${button("retry","Refaire un examen blanc","secondary")}</div>
  </div>`));
}

function sources() {
  view("Sources officielles", narrow(`${back("accueil","Accueil")}${heading("Sources officielles")}
    <div class="stack">
      <section class="sheet"><h2>Format et inscription</h2>
        <p>${officialLink(SOURCES.format,"Informations du ministère de l’Intérieur")}</p>
        <p>${officialLink(SOURCES.law,"Arrêté du 20 août 2025 et répartition des questions")}</p>
      </section>
      <section class="sheet"><h2>Questions de connaissances publiées</h2>
        ${Object.entries(PATHS).map(([id,[label]]) => `<p>${officialLink(SOURCES[id],label)}</p>`).join("")}
        <p class="lite">Les fiches résument des points du programme. Les questions de cette application sont rédigées pour l’entraînement, avec un socle commun et des questions adaptées à la mention. Les mises en situation sont des exemples originaux.</p>
      </section>
      <section class="sheet"><h2>Ma progression</h2><p>Les réponses et bilans sont enregistrés dans ce navigateur.</p>
        ${button("reset","Effacer mes réponses","secondary")}</section>
    </div>`));
}

function render() {
  clearInterval(timer);
  if (typeof speechSynthesis === "object") speechSynthesis.cancel();
  if (dialog.open) dialog.close();
  document.querySelector("#path-link").textContent = pathName() || "Ma démarche";
  const [route,id] = location.hash.slice(1).split("/");
  if (!pathName() && ["fiche","entrainement","erreurs","examen","epreuve"].includes(route)) {
    afterChoice = route === "epreuve" ? "examen" : location.hash.slice(1);
    return go("demarche");
  }
  const exam = activeExam();
  if (exam && !exam.done && Date.now() >= exam.end && ["examen","epreuve"].includes(route)) return closeExam(true);
  switch(route) {
    case "demarche": return choosePath();
    case "reviser": return themes();
    case "fiche": return Object.hasOwn(THEMES,id) ? fiche(id) : go("reviser");
    case "entrainement": return quiz(false);
    case "erreurs": return mistakes();
    case "examen": return examIntro();
    case "epreuve":
      quiz(true);
      if (activeExam() && !activeExam().done) timer = setInterval(tick,250);
      return;
    case "sources": return sources();
    default: return home();
  }
}

function startExam() {
  data.exams[data.path] = {queue:makeExam(data.path),answers:{},index:0,end:Date.now()+duration,done:false};
  save();
  go("epreuve");
}

document.addEventListener("change", event => {
  if (event.target.name !== "answer") return;
  const isExam = location.hash === "#epreuve";
  const state = isExam ? activeExam() : practice;
  if (!state) return;
  const option = state.queue[state.index].options[Number(event.target.value)];
  if (isExam) {
    state.answers[state.index] = option;
    document.querySelector("#answer-count").textContent = answerCount(state) + " / 40 réponses";
    document.querySelector(`[data-action="jump-${state.index}"]`)?.setAttribute("aria-label",`Question ${state.index+1}, répondue`);
    save();
  } else {
    state.selected = option;
    document.querySelector("#check").disabled = false;
  }
});

document.addEventListener("click", event => {
  const control = event.target.closest("[data-action]");
  if (!control) return;
  const action = control.dataset.action;
  if (action.startsWith("path-")) {
    data.path = action.slice(5);
    practice = null;
    const destination = afterChoice || "accueil";
    afterChoice = null;
    save();
    return go(destination);
  }
  if (action === "practice-errors") return beginPractice(mistakeList(),null,5);
  if (action.startsWith("practice-")) return beginPractice(pool(action.slice(9)),action.slice(9));
  if (action.startsWith("jump-")) {
    activeExam().index = Number(action.slice(5));
    save();
    return render();
  }
  switch(action) {
    case "start": return startExam();
    case "resume": return go("epreuve");
    case "prev":
    case "next":
      activeExam().index += action === "prev" ? -1 : 1;
      save();
      return render();
    case "submit-exam": {
      const remaining = activeExam().queue.length - answerCount(activeExam());
      return showConfirm("Terminer l’examen blanc ?",remaining ?
        `${remaining} question${remaining === 1 ? " reste sans réponse" : "s restent sans réponse"}. Tu peux encore y revenir en annulant.` :
        "Toutes les questions ont une réponse. Tu peux maintenant voir ton bilan.",() => closeExam(),"Voir mon bilan");
    }
    case "check": {
      const q = questionById[practice.queue[practice.index].id];
      practice.marked = true;
      practice.correct += Number(practice.selected === q.answer);
      record(q,practice.selected);
      save();
      render();
      document.querySelector("#feedback")?.focus();
      return;
    }
    case "next-practice":
      practice.index++;
      practice.selected = undefined;
      practice.marked = false;
      return render();
    case "speak": {
      const voices = speechSynthesis.getVoices();
      const voice = voices.find(voice => voice.lang.toLowerCase().replace("_","-") === "fr-fr" && voice.localService);
      if (!voice) {
        control.textContent = "Voix française locale indisponible";
        return;
      }
      const item = practice.queue[practice.index];
      const audio = new SpeechSynthesisUtterance([questionById[item.id].prompt,...item.options].join(" "));
      audio.lang = "fr-FR";
      audio.voice = voice;
      audio.rate = .88;
      speechSynthesis.cancel();
      speechSynthesis.speak(audio);
      return;
    }
    case "retry": return showConfirm("Refaire un examen blanc ?","Le nouveau bilan remplacera le précédent pour cette démarche.",startExam,"Démarrer un nouvel examen");
    case "reset": return showConfirm("Effacer mes réponses ?","Les réponses et les bilans seront effacés de ce navigateur.",() => {
      data.revision = {}; data.exams = {}; practice = null; save(); go("accueil");
    },"Effacer les réponses");
  }
});

window.addEventListener("hashchange",() => { if (location.hash !== "#main") render(); });
render();
