import React from 'react';
import { CaseLayout, CaseSection } from './case-layout.jsx';

const copy = {
  ru: {
    title: <>Как я пересобрала путь ученика и создала среду<br />для проверки UX-гипотез</>,
    overview: 'Обзор',
    overviewText: [
      'Из отдела обратной связи и контроля качества поступало много жалоб на личный кабинет. Мы разобрали обращения, отделили технические проблемы и взяли в работу те, которые касались пользовательского опыта.',
      'В личном кабинете образовательной платформы ученики терялись в разделах, не могли найти материалы и каждый раз заново искали, где продолжить обучение. Я провела исследования, вместе с командой пересмотрела структуру кабинета и собрала интерактивный React-прототип в Codex.',
    ],
    facts: [
      ['Мой вклад', 'исследования, проектирование нового опыта, создание среды в Codex и сборка прототипа'],
      ['Команда', 'проджект, аналитик, разработчик и дизайнер личного кабинета. Решения чаще всего обсуждали с аналитиком и проджектом'],
      ['Статус', 'прототип опубликован в Netlify (мобильная версия в работе)'],
    ],
    problem: 'Начали с жалоб, а вышли на пересмотр структуры',
    problemText: [
      'Чаще всего ученики жаловались на навигацию: было сложно найти нужный раздел, документ или функцию. Особенно заметной оказалась проблема с вебинарами. До эфира ученик находил вебинар в своём курсе, а после проведения запись перемещалась в библиотеку. Человек возвращался в привычное место и не понимал, куда исчез материал.',
      'По мере погружения задача разрасталась. За отдельными жалобами стояли накопленные проблемы структуры и логики кабинета — исправления одного меню было недостаточно.',
    ],
    process: 'Процесс и ограничения',
    processText: [
      'Я провела интервью и предварительное UX-тестирование существующего кабинета, чтобы увидеть конкретные затруднения. Мы также изучили конкурентов и провели карточную сортировку. Исследование показало, что ученики воспринимают кабинет в том числе как библиотеку: возвращаются к пройденным лекциям, ищут записи вебинаров и повторяют нужные темы.',
      'Мы собрали CJM и User Flow текущего и будущего сценариев. Получившиеся гипотезы приоритизировали с помощью RICE. В первую очередь сосредоточились на структуре курса, поиске материалов и возможности продолжить обучение с места остановки.',
    ],
    constraints: ['Ограничения:', 'не могли охватить все сценарии кабинета, поэтому сосредоточились на основном учебном пути и поиске материалов. Свобода менять навигацию тоже была ограничена: решения нужно было встроить в существующую структуру продукта. Нельзя было свободно менять связи между курсами, темами и материалами.'],
    solutions: 'Решения',
    solutionList: [
      {
        title: 'Продолжение обучения как линейный процесс',
        paragraphs: [
          'Раньше путь к материалу проходил через несколько уровней: главную страницу, паспорт курса, учебный план, модуль и тему. После тестирования можно было перейти к следующему тесту, но переход к следующему учебному материалу не поддерживал непрерывное прохождение. Ученику приходилось возвращаться и снова искать нужную точку.',
          'В новом сценарии в карточке курса появилась кнопка «Продолжить». Она возвращает ученика к месту, где он остановился. Ему больше не нужно вспоминать путь через структуру курса, чтобы возобновить обучение.',
        ],
      },
      {
        title: 'Удобная навигация и поиск материалов',
        paragraphs: [
          'При этом мы сохранили возможность самостоятельно находить материалы. В прототипе появились три уровня поиска: глобальный по всему личному кабинету, поиск в библиотеке по всем учебным материалам ЛК и поиск материалов внутри курса, чтобы пользователь мог найти необходимую информацию на своем месте',
        ],
      },
      {
        title: 'Блок с мотивацией и прогрессом обучения',
        paragraphs: [
          'В карточке и паспорте курса мы также вывели показатели прогресса, информацию о днях и среднем балле, чтобы состояние обучения было видно уже на первом экране. Цели, достижения и правила рейтинга были добавлены на главный экран, так как ученику важно видеть свои достижения и сколько осталось до достижения результата (остаются в проработке — основной фокус пока на структуре и учебном пути)',
        ],
      },
    ],
    prototype: 'Вайбкодинг стал частью моей работы над UX',
    prototypeText: [
      'Чтобы быстрее проверять гипотезы в будущем, я перенесла основной сценарий из макетов в работающий прототип с помощью Codex. Теперь у проекта есть общая основа для следующих итераций. На ней мы планируем проверять идеи, показывать сценарии стейкхолдерам и готовить решения к передаче в разработку.',
      'Я подключила адаптированную ДС из Figma и построила интерфейс на переиспользуемых React-компонентах в локальной папке через Codex. Для работы с данными добавила бэкенд на Node.js и локальную базу данных на SQLite для материалов. Настроила GitHub, работу с ветками, публикацию в Netlify и PWA',
      'Так же подготовила среду для агента: agent.md, core, skills, knowledge, memory, scripts и навыки под отдельные этапы задачи. Это помогло задавать агенту общие правила и сохранять накопленные решения при следующих изменениях.',
    ],
    results: 'Что получилось',
    resultsText: [
      'Я довела работу от исследования проблем до интерактивного прототипа и создала среду для его дальнейшего развития.',
      'Сейчас готовим UX-тестирование с шестью участниками: проверим поиск материалов, понятность навигации и последовательное прохождение курса. Следом планируем мобильную PWA-версию. Влияние нового интерфейса на пользовательский опыт ещё предстоит проверить.',
    ],
  },
  en: {
    title: <>How I redesigned the learner journey and created<br />an environment for testing UX hypotheses</>,
    overview: 'Overview',
    overviewText: [
      'The feedback and quality assurance team received many complaints about the student dashboard. We reviewed the reports, separated out technical issues, and took on the ones related to the user experience.',
      'Students on the learning platform got lost between sections, struggled to find materials, and repeatedly had to figure out where to resume. I researched the problems, reviewed the dashboard structure with the team, and built an interactive React prototype in Codex.',
    ],
    facts: [
      ['My contribution', 'research, designing the new experience, setting up the environment in Codex, and building the prototype'],
      ['Team', 'project manager, analyst, developer, and dashboard designer. I discussed most decisions with the analyst and project manager'],
      ['Status', 'prototype published on Netlify, with the mobile version in progress'],
    ],
    problem: 'Student complaints led us to rethink the dashboard structure',
    problemText: [
      'Navigation was the most common complaint: it was hard to find the right section, document, or feature. Webinars were a particularly clear example. Before the event, students could find the webinar in their course. Afterwards, the recording moved to the library. Students returned to the course and could not tell where the material had gone.',
      'As we investigated, the scope grew. Individual complaints pointed to deeper problems with the dashboard’s structure and logic, so revising a single menu would only address part of the problem.',
    ],
    process: 'Process and constraints',
    processText: [
      'I conducted interviews and preliminary usability tests of the existing dashboard to identify specific difficulties. We also reviewed competing products and ran a card sort. The research showed that students used the dashboard as a library as well: they revisited lectures, looked for webinar recordings, and reviewed topics.',
      'We mapped the current and proposed customer journeys and user flows. We prioritized the resulting hypotheses using RICE and focused first on course structure, finding materials, and resuming learning where students left off.',
    ],
    constraints: ['Constraints:', 'we focused on the core learning journey and finding materials because we could only cover some dashboard flows. Navigation changes also had to fit the existing product structure, with limited flexibility to change how courses, topics, and materials were connected.'],
    solutions: 'Solutions',
    solutionList: [
      {
        title: 'A continuous path through the course',
        paragraphs: [
          'Previously, reaching a lesson meant going through the home page, course overview, study plan, module, and topic. After a test, students could move to the next test, but continuing to the next learning material required going back and finding their place again.',
          'The new flow adds a Continue button to the course card. It takes students back to where they stopped, so they can resume learning without retracing the course structure.',
        ],
      },
      {
        title: 'Easier navigation and search for materials',
        paragraphs: [
          'Students can still find materials independently. The prototype offers three levels of search: across the dashboard, across all learning materials in the library, and within a course. This lets students search in the context where they need the information.',
        ],
      },
      {
        title: 'Motivation and learning progress',
        paragraphs: [
          'We surfaced progress, study days, and average grades on the course card and overview so students can see their status on the first screen. We added goals, achievements, and ranking rules to the home page so students can see what they have accomplished and how far they are from their goals. These features are still being refined while we focus on the structure and the learning journey.',
        ],
      },
    ],
    prototype: 'Vibe coding became part of my UX workflow',
    prototypeText: [
      'To test future hypotheses more quickly, I used Codex to turn the main flow from the mockups into a working prototype. The project now has a shared foundation for future iterations. We plan to use it to test ideas, show flows to stakeholders, and prepare designs for handoff.',
      'I connected the adapted Figma design system and built the interface with reusable React components in a local workspace using Codex. I added a Node.js backend and a local SQLite database for learning materials, and set up GitHub, branching, Netlify deployment, and PWA support.',
      'I also set up the agent environment with agent.md, core, skills, knowledge, memory, scripts, and skills for individual stages of the work. This made it possible to give the agent shared rules and preserve decisions between iterations.',
    ],
    results: 'Results',
    resultsText: [
      'I took the project from research to an interactive prototype and created an environment to support future iterations.',
      'We are preparing usability tests with six participants to evaluate search, navigation clarity, and sequential course completion. A mobile PWA is planned next. The impact of the new interface on the user experience has yet to be measured.',
    ],
  },
};

function Placeholder({ compact = false }) {
  return <div
    className="student-case-placeholder"
    style={{ aspectRatio: compact ? '647 / 259' : '646 / 320' }}
    aria-hidden="true"
  />;
}

export function StudentCase({ project, language }) {
  const text = copy[language];

  return <CaseLayout title={text.title} project={project}>
    <CaseSection title={text.overview}>
      {text.overviewText.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
      <div>
        {text.facts.map(([label, detail]) => <p key={label}><strong>{label}</strong> — {detail}</p>)}
      </div>
    </CaseSection>
    <Placeholder />

    <CaseSection title={text.problem}>
      {text.problemText.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
    </CaseSection>
    <Placeholder compact />

    <CaseSection title={text.process}>
      {text.processText.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
      <p><strong>{text.constraints[0]}</strong> {text.constraints[1]}</p>
    </CaseSection>

    <CaseSection title={text.solutions}>
      <div className="student-case-solutions">
        {text.solutionList.map(({ title, paragraphs }) => <section className="student-case-solutions" key={title}>
          <div className="case-copy">
            <h3>{title}</h3>
            {paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
          </div>
          <Placeholder />
        </section>)}
      </div>
    </CaseSection>

    <CaseSection title={text.prototype}>
      {text.prototypeText.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
    </CaseSection>
    <Placeholder />

    <CaseSection title={text.results}>
      {text.resultsText.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
    </CaseSection>
  </CaseLayout>;
}
