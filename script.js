const studioCard = document.querySelector('.studio-card');
const tabs = [...document.querySelectorAll('[role="tab"]')];
const preview = document.querySelector('#studio-preview');
const previewTitle = document.querySelector('#preview-title');
const previewDescription = document.querySelector('#preview-description');
const previewKicker = document.querySelector('.preview-kicker');
const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('#main-nav');

const modes = {
  architecture: {
    title: 'Dessinez le système, pas à pas.',
    description: 'Explorez les composants, les connexions et la structure de votre idée robotique.',
    kicker: 'MODE ARCHITECTURE', tab: 'tab-architecture'
  },
  image: {
    title: 'Donnez une forme à votre vision.',
    description: 'Imaginez l’apparence de votre concept et explorez différentes pistes visuelles.',
    kicker: 'MODE IMAGE', tab: 'tab-image'
  },
  video: {
    title: 'Imaginez votre idée en mouvement.',
    description: 'Projetez votre concept dans une séquence vidéo pouvant aller jusqu’à environ 30 minutes.',
    kicker: 'MODE VIDÉO', tab: 'tab-video'
  }
};

const panel = document.createElement('section');
panel.className = 'architecture-panel';
panel.setAttribute('aria-labelledby', 'architecture-form-title');
panel.innerHTML = `
  <div class="architecture-panel-heading"><span class="preview-kicker">PREMIER PROTOTYPE</span><span class="prototype-badge">GUIDÉ · LOCAL</span></div>
  <h3 id="architecture-form-title">Décrivons votre robot.</h3>
  <p class="architecture-intro">Expliquez sa mission et son environnement. Ce prototype organise une première piste de conception.</p>
  <form class="architecture-form" id="architecture-form">
    <label for="project-brief">Quelle tâche le robot doit-il accomplir ?</label>
    <textarea id="project-brief" name="brief" rows="3" minlength="12" maxlength="600" placeholder="Ex. Un petit robot mobile qui inspecte les plantes d’une serre et évite les obstacles…" required></textarea>
    <div class="form-meta"><span>12 caractères minimum</span><span id="brief-count">0 / 600</span></div>
    <button class="button button-primary architecture-submit" type="submit">Proposer une architecture <span aria-hidden="true">↗</span></button>
    <p class="architecture-status" id="architecture-status" role="status" aria-live="polite"></p>
  </form>
  <div class="architecture-result" id="architecture-result" hidden aria-labelledby="architecture-result-title">
    <div class="architecture-result-topline"><span class="preview-kicker">PISTE DE CONCEPTION</span><span class="prototype-badge">À VALIDER</span></div>
    <h3 id="architecture-result-title" tabindex="-1">Votre première architecture</h3>
    <div class="architecture-output" id="architecture-output"></div>
    <p class="architecture-disclaimer">Prototype non certifié : faites vérifier composants, câblage et protections par une personne qualifiée avant toute réalisation.</p>
    <button class="button button-secondary" id="copy-architecture" type="button">Copier la proposition</button>
  </div>`;

const styles = document.createElement('link');
styles.rel = 'stylesheet';
styles.href = 'architecture.css';
document.head.append(styles);
studioCard.insertBefore(panel, studioCard.querySelector('.card-footer'));

const form = document.querySelector('#architecture-form');
const briefInput = document.querySelector('#project-brief');
const status = document.querySelector('#architecture-status');
const result = document.querySelector('#architecture-result');
const output = document.querySelector('#architecture-output');
const count = document.querySelector('#brief-count');
let proposal = '';

function normalize(value) {
  return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
}

function hasAny(text, words) {
  return words.some((word) => text.includes(word));
}

function buildProposal(brief) {
  const text = normalize(brief);
  const sensors = [];
  const actuators = [];
  const questions = [];
  if (hasAny(text, ['obstacle', 'collision', 'proxim', 'eviter', 'detecter'])) sensors.push('Capteur de distance (ToF ou ultrason) pour repérer les obstacles; valider portée et comportement sur le terrain.');
  if (hasAny(text, ['camera', 'vision', 'image', 'inspecter', 'reconnaitre'])) sensors.push('Caméra adaptée à l’éclairage et à la distance; vérifier que la carte peut traiter les images nécessaires.');
  if (hasAny(text, ['temperature', 'humidite', 'serre', 'plante'])) sensors.push('Capteur environnemental (température/humidité) si ces mesures sont utiles à la mission.');
  if (hasAny(text, ['mobile', 'roule', 'deplace', 'navigu', 'sol', 'terrain'])) actuators.push('Base mobile à deux roues motrices; choisir moteurs et driver selon le sol, la vitesse et la charge.');
  if (hasAny(text, ['bras', 'attrap', 'saisir', 'manipul', 'pince'])) actuators.push('Bras ou pince à définir selon la portée et la charge utile; estimer les efforts avant de choisir les servomoteurs.');
  if (hasAny(text, ['ouvre', 'ferme', 'pousse', 'leve'])) actuators.push('Actionneur mécanique adapté au mouvement; préciser course, force et fréquence avant sélection.');
  if (!sensors.length) sensors.push('Définir les capteurs selon les informations indispensables à la mission.');
  if (!actuators.length) actuators.push('Préciser si le robot est fixe, roulant ou articulé avant de choisir les actionneurs.');
  if (!hasAny(text, ['poids', 'kg', 'charge', 'masse', 'porter'])) questions.push('Quel poids le robot devra-t-il porter ?');
  if (!hasAny(text, ['interieur', 'exterieur', 'serre', 'eau', 'poussiere', 'terrain'])) questions.push('Dans quel environnement fonctionnera-t-il ?');
  if (!hasAny(text, ['autonome', 'telecommande', 'wifi', 'bluetooth', 'pilote'])) questions.push('Doit-il fonctionner seul ou être piloté à distance ?');

  return [
    { title: 'Mission et hypothèses', paragraphs: [brief.trim(), 'Hypothèse de départ : prototype basse tension, d’abord testé à l’arrêt puis à vitesse réduite. Dimensions, budget et performances restent à définir.'] },
    { title: 'Calcul et commande', bullets: ['Carte de développement ESP32 pour la logique et les capteurs simples; vérifier la puissance de calcul si de la vision embarquée est requise.', 'Organiser le logiciel en étapes : perception, décision, action et arrêt sûr.'] },
    { title: 'Capteurs à étudier', bullets: sensors },
    { title: 'Mouvement et actionneurs', bullets: actuators },
    { title: 'Alimentation et connexions', bullets: ['Dimensionner batterie, convertisseurs et protections selon les tensions et courants réels.', 'Ne jamais alimenter directement les moteurs depuis les broches de la carte; utiliser un driver et une alimentation adaptés.', 'Documenter séparément puissance et signaux de commande.'] },
    { title: 'Sécurité et questions', bullets: ['Prévoir un arrêt d’urgence accessible, limiter la vitesse des premiers essais et tester en zone dégagée.', ...questions, 'Quel budget et quelles dimensions maximales sont visés ?'] }
  ];
}

function renderProposal(sections) {
  output.replaceChildren();
  sections.forEach((section) => {
    const article = document.createElement('article');
    article.className = 'architecture-output-section';
    const heading = document.createElement('h4');
    heading.textContent = section.title;
    article.append(heading);
    (section.paragraphs || []).forEach((value) => {
      const paragraph = document.createElement('p');
      paragraph.textContent = value;
      article.append(paragraph);
    });
    if (section.bullets) {
      const list = document.createElement('ul');
      section.bullets.forEach((value) => {
        const item = document.createElement('li');
        item.textContent = value;
        list.append(item);
      });
      article.append(list);
    }
    output.append(article);
  });
}

briefInput.addEventListener('input', () => {
  count.textContent = `${briefInput.value.length} / 600`;
});
form.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  const brief = briefInput.value.trim();
  if (brief.length < 12) return;
  const sections = buildProposal(brief);
  renderProposal(sections);
  result.hidden = false;
  proposal = ['SAGITARUS — PROPOSITION D’ARCHITECTURE (PROTOTYPE)', ...sections.flatMap((section) => [section.title, ...(section.paragraphs || []), ...(section.bullets || [])])].join('\n');
  status.textContent = 'Une première piste est prête. Elle reste à valider avant toute réalisation.';
});
document.querySelector('#copy-architecture').addEventListener('click', async () => {
  if (!proposal) return;
  try {
    await navigator.clipboard.writeText(proposal);
    status.textContent = 'Proposition copiée dans le presse-papiers.';
  } catch {
    status.textContent = 'Copie impossible dans ce navigateur. Sélectionnez le texte de la proposition.';
  }
});

function selectMode(tab, moveFocus = false) {
  const mode = tab.dataset.mode;
  const content = modes[mode];
  if (!content) return;
  studioCard.dataset.mode = mode;
  preview.setAttribute('aria-labelledby', content.tab);
  previewTitle.textContent = content.title;
  previewDescription.textContent = content.description;
  previewKicker.textContent = content.kicker;
  panel.hidden = mode !== 'architecture';
  tabs.forEach((item) => {
    const selected = item === tab;
    item.setAttribute('aria-selected', String(selected));
    item.tabIndex = selected ? 0 : -1;
  });
  if (moveFocus) tab.focus();
}
tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => selectMode(tab));
  tab.addEventListener('keydown', (event) => {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    const next = event.key === 'Home' ? 0 : event.key === 'End' ? tabs.length - 1 : (index + (event.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length;
    selectMode(tabs[next], true);
  });
});
menuToggle.addEventListener('click', () => {
  const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!expanded));
  menuToggle.setAttribute('aria-label', expanded ? 'Ouvrir le menu' : 'Fermer le menu');
  mainNav.classList.toggle('is-open', !expanded);
});
mainNav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Ouvrir le menu');
    mainNav.classList.remove('is-open');
  });
});