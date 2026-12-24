import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import 'geist/css/sans.css';
import './styles.css';
import { ABTestingCase } from './ab-testing-case.jsx';
import { DentistryCase } from './dentistry-case.jsx';
import { DesignSystemCase } from './design-system-case.jsx';
import { StudentCase } from './student-case.jsx';
import { keychainFallbacks, mountKeychain } from '../prototypes/keychain/keychain.js';

const assetUrl = path => `${import.meta.env.BASE_URL}${path}`;

const skills = ['B2B', 'B2C', 'EdTech', 'Web', 'Mobile', 'Design System', 'Codex', 'Claude', 'AI prototyping'];

const projects = [
  {
    category: 'B2C', ai: true, period: 'август- (в работе) 2026',
    title: 'Личный кабинет ученика 🔥️',
    details: [
      'Провела рефрейминг проблемы через исследования;',
      'Сократила userflow, пересобрали UI кабинета, внедрила рейтинги и достижения',
      'Собрала агентскую среду для интерактивного прототипа (React, PWA), подготовливаю деплой тестового приложения.',
    ],
    metrics: [{ label: 'Steps x2', tone: 'danger', arrow: true }, { label: 'Success rate', arrow: '↗' }, { label: 'Retention', arrow: '↗' }],
    art: 'student', image: 'student', caseId: 'student',
  },
  {
    category: 'B2B', ai: true, period: 'февраль-апрель 2026',
    title: 'Платформа для А/B тестирования',
    details: [
      'Переработала ключевой сценарий создания эксперимента;',
      'Добавила проверки настроек, которые подсвечивают проблемы до запуска;',
      'Провела серию интервью и собрала интерактивный прототип в Cursor.',
    ],
    metrics: [{ label: 'CSAT 0.6', tone: 'positive', arrow: true }, { label: 'Adoption 33%', tone: 'positive', arrow: true }, { label: 'Success rate 100%', tone: 'positive', arrow: true }],
    art: 'experiments', image: 'testing', caseId: 'ab-testing',
  },
  {
    category: 'B2B', period: '2025-2026',
    title: 'Дизайн-система Клюква 2.0',
    details: [
      'Собрала с нуля ядро дизайн-системы из 170 компонентов;',
      'Спроектировала архитектуру ядра для масштабирования и адаптации;',
      'Оформила базу токенов, компонентов, гайдлайны и документацию.',
    ],
    metrics: [{ label: 'Adoption 55%', tone: 'positive', arrow: true }, { label: 'CSI 90%', tone: 'positive', arrow: true }, { label: 'Time to Market x2', tone: 'danger', arrow: true }],
    art: 'design-system', image: 'design-system', caseId: 'design-system',
  },
  {
    category: 'B2C', period: 'август-декабрь 2025',
    title: 'Приложение для стоматологии',
    details: [
      'Провела анализ рынка и построила продуктовую логику приложения;',
      'Спроектировала 30 сквозных сценариев;',
      'Провела модерируемое ux-тестирование по 3 сценариям.',
    ],
    metrics: [{ label: 'No-show rate', arrow: '↘' }, { label: 'Adoption', arrow: '↗' }, { label: 'Call Rate', arrow: '↘' }],
    art: 'dentistry', image: 'mobile', caseId: 'dentistry',
  },
];

const englishProjects = [
  {
    period: 'August 2026–present', title: 'Student dashboard 🔥',
    details: [
      'Reframed the problem through user research;',
      'Streamlined user flows, redesigned the dashboard UI, and introduced rankings and achievements;',
      'Set up an AI agent workflow to build an interactive prototype (React, PWA); preparing the test app for deployment.',
    ],
  },
  {
    period: 'February–April 2026', title: 'A/B testing platform',
    details: [
      'Redesigned the core experiment creation flow;',
      'Added configuration checks to flag issues before launch;',
      'Conducted user interviews and built an interactive prototype in Cursor.',
    ],
  },
  {
    period: '2025–2026', title: 'Klyukva 2.0 design system',
    details: [
      'Built the core design system from scratch, with 170 components;',
      'Designed its core architecture for scalability and adaptability;',
      'Created design tokens, components, guidelines, and documentation.',
    ],
  },
  {
    period: 'August–December 2025', title: 'Dental care app',
    details: [
      'Researched the market and defined the app’s product logic;',
      'Designed 30 end-to-end user flows;',
      'Conducted moderated usability testing across three scenarios.',
    ],
  },
];

const casePages = {
  student: StudentCase,
  'ab-testing': ABTestingCase,
  'design-system': DesignSystemCase,
  dentistry: DentistryCase,
};

const copy = {
  ru: {
    intro: 'Привет! Я — продуктовый дизайнер, 5 лет проектирую интерфейсы, сложные продукты и дизайн-системы, из которых 1,5 года в роли lead',
    focus: 'Сейчас развиваю навыки AI-native, работаю на стыке дизайна и фронтэнда:',
    practice: 'от использования нейросетей для всего цикла проектирования продуктов до создания интерактивных прототипов',
    light: 'Включить светлую тему', dark: 'Включить тёмную тему',
    switchLanguage: 'Switch to English',
    portfolio: 'Портфолио', social: 'Социальные ссылки', footer: 'Ссылки в подвале',
    name: 'Нина Лернер', preview: 'Изображение проекта', home: 'На главную',
  },
  en: {
    intro: 'Hi! I’m a product designer with 5 years of experience designing interfaces, complex products, and design systems, including 1.5 years as a design lead.',
    focus: 'I’m building my AI-native practice at the intersection of design and frontend development:',
    practice: 'from using AI throughout the product design process to building interactive prototypes.',
    light: 'Switch to light mode', dark: 'Switch to dark mode',
    switchLanguage: 'Переключить на русский',
    portfolio: 'Portfolio', social: 'Social links', footer: 'Footer links',
    name: 'Nina Lerner', preview: 'Project preview', home: 'Back to home',
  },
};

const socialUrls = {
  CV: assetUrl('Nina-Lerner-CV.pdf'),
  Email: 'mailto:nina.gara@yandex.ru',
  Dprofile: 'https://dprofile.ru/nina_lerner',
  Telegram: 'https://t.me/nina_lerner',
};

function caseUrl(caseId) {
  const url = new URL(window.location.href);
  if (caseId) url.searchParams.set('case', caseId);
  else url.searchParams.delete('case');
  return url.href;
}

function SocialLinks({ footer = false, text }) {
  const labels = footer ? ['CV', 'Email', 'Dprofile', 'Telegram'] : ['CV', 'Dprofile', 'Telegram', 'Email'];
  return <nav className={footer ? 'social-links social-links--footer' : 'social-links'} aria-label={footer ? text.footer : text.social}>
    {labels.map(label => <a
      key={label}
      href={socialUrls[label]}
      target={label !== 'Email' ? '_blank' : undefined}
      rel={label !== 'Email' ? 'noopener noreferrer' : undefined}
    >{label}</a>)}
  </nav>;
}

function Header({ text, homeHref, dark, language, toggleTheme, toggleLanguage }) {
  const identity = <>
    <img className="avatar" src={assetUrl('nina-avatar.png')} alt={text.name} />
    <div><div className="name">Nina Lerner</div><div className="role">Product UX/UI designer</div></div>
  </>;
  const nextLanguage = language === 'ru' ? 'en' : 'ru';
  const themeLabel = dark ? text.light : text.dark;

  return <header className="header content-width">
    {homeHref
      ? <a className="identity" href={homeHref} aria-label={text.home}>{identity}</a>
      : <div className="identity">{identity}</div>}
    {homeHref && <div className="case-switches">
      <button type="button" onClick={toggleLanguage} lang={nextLanguage} aria-label={text.switchLanguage} title={text.switchLanguage}>
        <img src={assetUrl(`switches/${nextLanguage}.svg`)} alt="" width="43" height="21" />
      </button>
      <button type="button" onClick={toggleTheme} aria-label={themeLabel} title={themeLabel}>
        <img src={assetUrl(`switches/${dark ? 'light' : 'dark'}.svg?v=2`)} alt="" width="21" height="21" />
      </button>
    </div>}
    <SocialLinks text={text} />
  </header>;
}

function ProjectArt({ image, title, text, href }) {
  const Preview = href ? 'a' : 'div';

  return <Preview className="project-art-trigger" href={href} tabIndex={href ? -1 : undefined} aria-label={`${text.preview}: ${title}`}>
    <div className={`project-art project-art--${image}`}>
      <img className="project-art-image" src={assetUrl(`projects/${image}-color.png`)} alt="" />
      {image !== 'design-system' && (
        <img className="project-art-image project-art-image--gray" src={assetUrl(`projects/${image}-gray.png`)} alt="" />
      )}
    </div>
  </Preview>;
}

function ProjectCard({ project, text }) {
  const href = project.caseId ? caseUrl(project.caseId) : undefined;

  return <article className="project-card">
    <div className="project-copy">
      <div className="project-meta"><span>{project.category}</span>{project.ai && <><i /><span>AI</span></>}<i /><span>{project.period}</span></div>
      <div className="project-description">
        <h2>{href
          ? <a className="project-link" href={href}>{project.title}</a>
          : project.title}</h2>
        <ul className="project-details">{project.details.map(line => <li key={line}>{line}</li>)}</ul>
      </div>
      <div className="metrics">{project.metrics.map(metric => {
        const arrow = metric.arrow === true ? (metric.tone === 'danger' ? '↘' : '↗') : metric.arrow;
        return <span key={metric.label} className={`metric metric--${metric.tone || 'muted'}`}>{metric.label}{arrow && <span aria-hidden="true">{arrow}</span>}</span>;
      })}</div>
    </div>
    <ProjectArt image={project.image} title={project.title} text={text} href={href} />
  </article>;
}

function HeroKeychain({ dark, language, text, toggleTheme, toggleLanguage }) {
  const stage = useRef(null);
  const scene = useRef(null);
  useLayoutEffect(() => {
    const animation = mountKeychain(stage.current);
    scene.current = animation;
    return () => animation.destroy();
  }, []);

  useLayoutEffect(() => { scene.current.setTheme(dark); }, [dark]);

  return (
    <div className="hero-art" ref={stage}>
      <img className="hero-keychain" src={keychainFallbacks[dark ? 'dark' : 'light']} alt="" />
      <canvas className="hero-keychain" aria-hidden="true" hidden />
      <button className="keychain-charm theme-toggle" data-keychain-control="theme" type="button" onClick={toggleTheme} aria-label={dark ? text.light : text.dark} aria-pressed={dark} title={dark ? text.light : text.dark} />
      <button className="keychain-charm language-toggle" data-keychain-control="language" type="button" onClick={toggleLanguage} lang={language === 'ru' ? 'en' : 'ru'} aria-label={text.switchLanguage} title={text.switchLanguage} />
    </div>
  );
}

function App() {
  const [dark, setDark] = useState(() => new URLSearchParams(window.location.search).get('theme') === 'dark');

  const [language, setLanguage] = useState(() => new URLSearchParams(window.location.search).get('lang') === 'en' ? 'en' : 'ru');
  const text = copy[language];
  const localizedProjects = projects.map((project, index) => language === 'en' ? { ...project, ...englishProjects[index] } : project);
  const caseId = new URLSearchParams(window.location.search).get('case');
  const activeCase = localizedProjects.find(project => project.caseId === caseId);
  const CasePage = casePages[activeCase?.caseId];

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  useEffect(() => {
    const syncTheme = () => {
      const params = new URLSearchParams(window.location.search);
      setDark(params.get('theme') === 'dark');
      setLanguage(params.get('lang') === 'en' ? 'en' : 'ru');
    };
    window.addEventListener('popstate', syncTheme);
    return () => window.removeEventListener('popstate', syncTheme);
  }, []);

  function toggleTheme() {
    const nextDark = !dark;
    const url = new URL(window.location.href);
    if (nextDark) url.searchParams.set('theme', 'dark');
    else url.searchParams.delete('theme');
    window.history.pushState({}, '', url);
    setDark(nextDark);
  }

  function toggleLanguage() {
    const nextLanguage = language === 'ru' ? 'en' : 'ru';
    const url = new URL(window.location.href);
    if (nextLanguage === 'en') url.searchParams.set('lang', 'en');
    else url.searchParams.delete('lang');
    window.history.pushState({}, '', url);
    setLanguage(nextLanguage);
  }

  return <div className={`page${dark ? ' page--dark' : ''}${activeCase ? ' page--case' : ''}`} data-language={language}>
    {!activeCase && <HeroKeychain dark={dark} language={language} text={text} toggleTheme={toggleTheme} toggleLanguage={toggleLanguage} />}
    <Header text={text} homeHref={CasePage ? caseUrl() : undefined} dark={dark} language={language} toggleTheme={toggleTheme} toggleLanguage={toggleLanguage} />
    <main className="content-width main-content">
      {CasePage ? <CasePage key={`${activeCase.caseId}-${dark}`} project={activeCase} language={language} dark={dark} /> : <section className="panel" aria-label={text.portfolio}>
        <div className="intro">
          <p>{text.intro}</p>
          <p>{text.focus}<br className="desktop-break" /> {text.practice}</p>
          <div className="skills">{skills.map(skill => <span className="skill" key={skill}>{skill}</span>)}</div>
        </div>
        <div className="projects">{localizedProjects.map(project => <ProjectCard project={project} text={text} key={project.image} />)}</div>
      </section>}
      <footer><SocialLinks footer text={text} /></footer>
    </main>
  </div>;
}

createRoot(document.getElementById('root')).render(<App />);
