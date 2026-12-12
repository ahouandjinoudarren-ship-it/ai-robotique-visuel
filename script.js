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
    kicker: 'MODE ARCHITECTURE',
    tab: 'tab-architecture'
  },
  image: {
    title: 'Donnez une forme à votre vision.',
    description: 'Imaginez l’apparence de votre concept et explorez différentes pistes visuelles.',
    kicker: 'MODE IMAGE',
    tab: 'tab-image'
  },
  video: {
    title: 'Imaginez votre idée en mouvement.',
    description: 'Projetez votre concept dans une séquence vidéo pouvant aller jusqu’à environ 30 minutes.',
    kicker: 'MODE VIDÉO',
    tab: 'tab-video'
  }
};

function selectMode(tab, moveFocus = false) {
  const mode = tab.dataset.mode;
  const content = modes[mode];
  if (!content) return;

  studioCard.dataset.mode = mode;
  preview.setAttribute('aria-labelledby', content.tab);
  previewTitle.textContent = content.title;
  previewDescription.textContent = content.description;
  previewKicker.textContent = content.kicker;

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
    const nextIndex = event.key === 'Home' ? 0 : event.key === 'End' ? tabs.length - 1 : (index + (event.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length;
    selectMode(tabs[nextIndex], true);
  });
});

menuToggle.addEventListener('click', () => {
  const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!isExpanded));
  menuToggle.setAttribute('aria-label', isExpanded ? 'Ouvrir le menu' : 'Fermer le menu');
  mainNav.classList.toggle('is-open', !isExpanded);
});

mainNav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Ouvrir le menu');
    mainNav.classList.remove('is-open');
  });
});
