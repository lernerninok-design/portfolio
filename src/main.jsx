import React from 'react';
import { createRoot } from 'react-dom/client';
import 'geist/css/sans.css';
import './styles.css';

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
    metrics: [{ label: 'Steps x2', tone: 'danger', arrow: true }, { label: 'Success rate' }, { label: 'Retention' }],
    art: 'student', image: 'student',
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
    art: 'experiments', image: 'testing',
  },
  {
    category: 'B2B', period: '2025-2026',
    title: 'Дизайн-система Клюква 2.0',
    details: [
      'Собрала с нуля ядро дизайн-системы из 170 компонентов;',
      'Спроектировала архитектуру ядра для масштабирования и адаптации;',
      'Оформила базу токенов, компонентов, гайдлайны и документацию.',
    ],
    metrics: [{ label: 'Adoption 50%', tone: 'positive', arrow: true }, { label: 'CSI 90%', tone: 'positive', arrow: true }, { label: 'Time to Market x2', tone: 'danger', arrow: true }],
    art: 'design-system', image: 'design-system',
  },
  {
    category: 'B2C', period: 'август-декабрь 2025',
    title: 'Приложение для стоматологии',
    details: [
      'Провела анализ рынка и построила продуктовую логику приложения;',
      'Спроектировала 30 сквозных сценариев;',
      'Провела модерируемое ux-тестирование по 3 сценариям.',
    ],
    metrics: [{ label: 'CR' }, { label: 'Success rate' }, { label: 'Retention' }],
    art: 'dentistry', image: 'mobile',
  },
];

const socialUrls = {
  CV: '/Nina-Lerner-CV.pdf',
  Email: 'mailto:nina.gara@yandex.ru',
  Dprofile: 'https://dprofile.ru/nina_lerner',
  Telegram: 'https://t.me/nina_lerner',
};

function SocialLinks({ footer = false }) {
  const labels = footer ? ['CV', 'Email', 'Dprofile', 'Telegram'] : ['CV', 'Dprofile', 'Telegram', 'Email'];
  return <nav className={footer ? 'social-links social-links--footer' : 'social-links'} aria-label={footer ? 'Ссылки в подвале' : 'Социальные ссылки'}>
    {labels.map(label => <a
      key={label}
      href={socialUrls[label]}
      target={label !== 'Email' ? '_blank' : undefined}
      rel={label !== 'Email' ? 'noopener noreferrer' : undefined}
    >{label}</a>)}
  </nav>;
}

function Header() {
  return <header className="header content-width">
    <div className="identity">
      <img className="avatar" src="/nina-avatar.png" alt="Нина Лернер" />
      <div><div className="name">Nina Lerner</div><div className="role">Product UX/UI designer</div></div>
    </div>
    <SocialLinks />
  </header>;
}

function ProjectArt({ image, title }) {
  return <div className={`project-art project-art--${image}`} aria-label={`Изображение проекта «${title}»`}>
    <img className="project-art-image" src={`/projects/${image}-color.png`} alt="" />
  </div>;
}

function ProjectCard({ project }) {
  return <article className="project-card">
    <div className="project-copy">
      <div className="project-meta"><span>{project.category}</span>{project.ai && <><i /><span>AI</span></>}<i /><span>{project.period}</span></div>
      <div className="project-description">
        <h2>{project.title}</h2>
        <ul className="project-details">{project.details.map(line => <li key={line}>{line}</li>)}</ul>
      </div>
      <div className="metrics">{project.metrics.map(metric => <span key={metric.label} className={`metric metric--${metric.tone || 'muted'}`}>{metric.label}{metric.arrow && <span aria-hidden="true">{metric.tone === 'danger' ? '↘' : '↗'}</span>}</span>)}</div>
    </div>
    <ProjectArt image={project.image} title={project.title} />
  </article>;
}

function App() {
  return <div className="page">
    <img className="hero-art" src="/hero-keychain.png" alt="Декоративный брелок" />
    <Header />
    <main className="content-width main-content">
      <section className="panel" aria-label="Портфолио">
        <div className="intro">
          <p>Привет! Я — продуктовый дизайнер, больше 4 лет проектирую интерфейсы, сложные продукты и дизайн-системы, из которых 1,5 года в роли lead</p>
          <p>Сейчас развиваю навыки AI-native, работаю на стыке дизайна и фронтэнда:<br className="desktop-break" /> от использования нейросетей для всего цикла проектирования продуктов до создания интерактивных прототипов</p>
          <div className="skills">{skills.map(skill => <span className="skill" key={skill}>{skill}</span>)}</div>
        </div>
        <div className="projects">{projects.map(project => <ProjectCard project={project} key={project.title} />)}</div>
      </section>
      <footer><SocialLinks footer /></footer>
    </main>
  </div>;
}

createRoot(document.getElementById('root')).render(<App />);
