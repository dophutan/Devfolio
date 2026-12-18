type Locale = 'vi' | 'en';
type LocalizedText = string | Record<Locale, string>;

const contactTypes = ['email', 'phone', 'github', 'linkedin'] as const;
type ContactType = typeof contactTypes[number];

interface Project {
  title: LocalizedText;
  description: LocalizedText;
  image?: string;
  tech: string[];
  link?: string;
}

interface PortfolioData {
  user: { title: LocalizedText } & Partial<Record<ContactType, string>>;
  skills: string[];
  projects: Project[];
}

declare const translations: Record<Locale, Record<string, string | string[]>>;
declare const embeddedPortfolio: unknown;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isTextList(value: unknown): value is string[] {
  return Array.isArray(value) && value.every(item => typeof item === 'string');
}

function isLocalizedText(value: unknown): value is LocalizedText {
  return typeof value === 'string' ||
    (isRecord(value) && typeof value.vi === 'string' && typeof value.en === 'string');
}

function isProject(value: unknown): value is Project {
  return isRecord(value) &&
    isLocalizedText(value.title) &&
    isLocalizedText(value.description) &&
    (value.image === undefined || typeof value.image === 'string') &&
    isTextList(value.tech) &&
    (value.link === undefined || typeof value.link === 'string');
}

function isPortfolioData(value: unknown): value is PortfolioData {
  if (!isRecord(value) || !isRecord(value.user)) return false;

  const user = value.user;
  return isLocalizedText(user.title) &&
    contactTypes.every(type => user[type] === undefined || typeof user[type] === 'string') &&
    isTextList(value.skills) &&
    Array.isArray(value.projects) && value.projects.every(isProject);
}

function readPreference(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function savePreference(key: string, value: string): void {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Preferences still work for the current visit when storage is unavailable.
  }
}

let locale: Locale = readPreference('language') === 'en' ? 'en' : 'vi';
let data: PortfolioData | undefined;
let loadState: 'loading' | 'error' | 'ready' = 'loading';

function translate(key: string): string | undefined {
  const [name, index] = key.split('.');
  const entry = translations[locale][name];
  if (Array.isArray(entry)) return entry[Number(index)];
  return entry;
}

function localize(text: LocalizedText): string {
  return typeof text === 'string' ? text : text[locale];
}

function updateLanguage(): void {
  document.documentElement.lang = locale;
  document.getElementById('currentLang')!.textContent = locale.toUpperCase();

  const attributes = [
    ['data-translate', undefined],
    ['data-translate-label', 'aria-label'],
    ['data-translate-alt', 'alt']
  ] as const;

  for (const [source, target] of attributes) {
    document.querySelectorAll(`[${source}]`).forEach(element => {
      const text = translate(element.getAttribute(source)!);
      if (text === undefined) return;
      if (target) element.setAttribute(target, text);
      else element.textContent = text;
    });
  }
}

function getWebUrl(value?: string): string | undefined {
  const destination = value?.trim();
  if (!destination || destination.startsWith('#')) return undefined;

  try {
    const url = new URL(destination, location.href);
    if (url.username || url.password) return undefined;
    if (url.protocol === 'https:' || (url.protocol === 'http:' && url.origin === location.origin)) {
      return url.href;
    }
    if (location.protocol === 'file:' && url.href.startsWith(new URL('.', location.href).href)) {
      return url.href;
    }
  } catch {
    return undefined;
  }
}

function getContactUrl(type: ContactType, value: string): string | undefined {
  switch (type) {
    case 'email':
      return /^[^\s@?#]+@[^\s@?#]+\.[^\s@?#]+$/.test(value) ? `mailto:${value}` : undefined;
    case 'phone': {
      const number = value.replace(/[\s().-]/g, '');
      return /^\+?\d{7,15}$/.test(number) ? `tel:${number}` : undefined;
    }
    case 'github':
    case 'linkedin':
      return /^https:\/\//i.test(value) ? getWebUrl(value) : undefined;
  }
}

const projectsList = document.getElementById('projects-list')!;
const projectTemplate = document.querySelector<HTMLTemplateElement>('#project-template')!;
const projectsStatus = document.getElementById('projects-status')!;
const contactStatus = document.getElementById('contact-status')!;
const retryButton = document.querySelector<HTMLButtonElement>('#retryPortfolio')!;

function renderSkills(): void {
  const skills = data?.skills ?? [];
  const badges = skills.map(skill => {
    const badge = document.createElement('span');
    badge.className = 'skill-badge paper px-4 py-2 rounded-full font-semibold hover-lift animate-fade-in-up shadow-md border border-[var(--color-accent)]';
    badge.textContent = skill;
    return badge;
  });
  document.getElementById('skills')!.replaceChildren(...badges);
}

function renderProjects(): void {
  const cards = (data?.projects ?? []).map(project => {
    const card = projectTemplate.content.cloneNode(true) as DocumentFragment;
    const title = localize(project.title);
    const image = card.querySelector('img')!;
    const source = getWebUrl(project.image);
    if (source) image.src = source;
    else image.parentElement!.remove();

    card.querySelector('h3')!.textContent = title;
    card.querySelector('p')!.textContent = localize(project.description);
    const badges = project.tech.map(technology => {
      const badge = document.createElement('li');
      badge.className = 'rounded-full border border-[var(--color-accent)]/35 bg-[#4E1F00] px-3 py-1 text-xs font-medium text-[var(--color-accent)]';
      badge.textContent = technology;
      return badge;
    });
    const techList = card.querySelector('ul')!;
    if (badges.length) techList.append(...badges);
    else techList.remove();

    const link = card.querySelector('a')!;
    const url = getWebUrl(project.link);
    if (url) {
      const label = translate('projectLink')!;
      link.href = url;
      link.querySelector('span')!.textContent = label;
      link.setAttribute('aria-label', `${label}: ${title}`);
      link.hidden = false;
    } else {
      link.remove();
    }

    return card;
  });

  projectsList.replaceChildren(...cards);
}

function renderContact(): void {
  let hasContacts = false;
  for (const type of contactTypes) {
    const link = document.querySelector<HTMLAnchorElement>(`[data-contact="${type}"]`)!;
    const label = link.querySelector<HTMLElement>('[data-contact-value]')!;
    const value = data?.user[type]?.trim() ?? '';
    const url = getContactUrl(type, value);
    link.hidden = !url;
    label.textContent = '';
    if (url) {
      label.textContent = type === 'linkedin' ? translate('linkedinProfile')! : value;
      link.href = url;
      hasContacts = true;
    } else {
      link.removeAttribute('href');
    }
  }

  contactStatus.textContent = '';
  if (loadState === 'loading') contactStatus.textContent = translate('contactLoading')!;
  if (loadState === 'error') contactStatus.textContent = translate('contactError')!;
  if (loadState === 'ready' && !hasContacts) contactStatus.textContent = translate('contactUnavailable')!;
}

function renderPortfolio(): void {
  if (data) {
    const title = localize(data.user.title);
    document.querySelectorAll('[data-translate="heroRole"]').forEach(element => {
      element.textContent = title;
    });
  }

  projectsStatus.textContent = '';
  if (loadState === 'loading') projectsStatus.textContent = translate('portfolioLoading')!;
  if (loadState === 'error') projectsStatus.textContent = translate('portfolioError')!;
  if (loadState === 'ready' && !data?.projects.length) {
    projectsStatus.textContent = translate('noProjects')!;
  }

  retryButton.hidden = loadState !== 'error';
  renderSkills();
  renderProjects();
  renderContact();
}

async function readPortfolio(): Promise<unknown> {
  // Opening the HTML directly does not allow fetching the adjacent JSON file.
  if (location.protocol === 'file:') return embeddedPortfolio;

  const response = await fetch('data.json', { cache: 'no-cache' });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);

  return response.json();
}

async function loadPortfolio(): Promise<void> {
  if (document.activeElement === retryButton) {
    document.getElementById('projects')!.focus({ preventScroll: true });
  }
  loadState = 'loading';
  renderPortfolio();
  try {
    const payload = await readPortfolio();
    if (!isPortfolioData(payload)) throw new Error('Invalid portfolio data');

    data = payload;
    loadState = 'ready';
  } catch {
    data = undefined;
    loadState = 'error';
  }

  renderPortfolio();
}

const themeButton = document.querySelector<HTMLButtonElement>('#darkModeToggle')!;

function applyTheme(dark: boolean): void {
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  themeButton.setAttribute('aria-pressed', String(dark));
  document.getElementById('sunIcon')!.classList.toggle('hidden', dark);
  document.getElementById('moonIcon')!.classList.toggle('hidden', !dark);
}

let themeAnimation: number | undefined;
themeButton.addEventListener('click', () => {
  const dark = document.documentElement.dataset.theme !== 'dark';
  applyTheme(dark);
  savePreference('theme', dark ? 'dark' : 'light');

  themeButton.classList.add('clicked');
  window.clearTimeout(themeAnimation);
  themeAnimation = window.setTimeout(() => themeButton.classList.remove('clicked'), 600);
});
applyTheme(readPreference('theme') === 'dark');

const scrollButton = document.querySelector<HTMLButtonElement>('#scrollToTop')!;

function updateScrollButton(): void {
  const show = window.scrollY > 300;
  if (!show && document.activeElement === scrollButton) {
    document.getElementById('home')!.focus({ preventScroll: true });
  }
  if (scrollButton.hidden === !show) return;

  scrollButton.hidden = !show;
  scrollButton.classList.toggle('show', show);
}

window.addEventListener('scroll', updateScrollButton, { passive: true });
window.addEventListener('pageshow', updateScrollButton);
scrollButton.addEventListener('click', () => {
  document.getElementById('home')!.focus({ preventScroll: true });
  window.scrollTo({ top: 0 });
});
updateScrollButton();

document.getElementById('languageToggle')!.addEventListener('click', () => {
  locale = locale === 'vi' ? 'en' : 'vi';
  savePreference('language', locale);
  updateLanguage();
  renderPortfolio();
});

function restoreInitialAnchor(target: HTMLElement, portfolioLoaded: Promise<void>): void {
  const controller = new AbortController();
  const interrupt = () => controller.abort();

  for (const event of ['pointerdown', 'keydown', 'wheel', 'touchstart']) {
    window.addEventListener(event, interrupt, { passive: true, signal: controller.signal });
  }

  const restore = () => {
    if (!controller.signal.aborted && location.hash === `#${target.id}`) {
      target.scrollIntoView({ behavior: 'instant' });
    }
    controller.abort();
  };

  void portfolioLoaded.then(() => {
    if (document.readyState === 'complete') restore();
    else window.addEventListener('load', restore, { once: true });
  });
}

retryButton.addEventListener('click', loadPortfolio);
updateLanguage();

const initialTarget = document.getElementById(location.hash.slice(1));
const portfolioLoaded = loadPortfolio();
if (initialTarget) restoreInitialAnchor(initialTarget, portfolioLoaded);
