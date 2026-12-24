import React from 'react';
import { CaseLayout, CaseSection } from './case-layout.jsx';
import { CaseComparison } from './case-comparison.jsx';
import { CaseMedia } from './case-media.jsx';

const comparisonPath = `${import.meta.env.BASE_URL}projects/ab-testing`;
const solutionShots = [[3], [4], [5, 6]];

const copy = {
  ru: {
    overviewAlt: 'Коллаж экранов платформы A/B-тестирования',
    comparisonNames: ['Главная страница проекта', 'Список экспериментов', 'Настройка эксперимента', 'Отчёт эксперимента'],
    researchVideoLabel: 'Видео к разделу «Проблема и погружение»',
    title: <>Как я упростила запуск <span className="ab-test-term">A/B-тестов</span><br />во внутренней платформе</>,
    overview: 'Обзор',
    contextText: [
      'Компания планировала отказаться от платного сервиса Variocube и перенести эксперименты во внутреннюю платформу. Для этого продакты, аналитики и маркетологи должны были уметь самостоятельно настроить тест, проверить параметры и разобраться в результатах.',
      'Мы уже выпустили быстрый старт эксперимента с главной и обновлённую форму настройки. По первым отзывам, пользователям стало проще заполнять форму, и они стали реже замечать ошибки при настройке.',
    ],
    facts: [
      ['Роль', 'старший продуктовый дизайнер, зона ответственности: исследование, обновление UX/UI основного сценария, прототипирование (Cursor) и тесты'],
      ['Команда', 'продакт-менеджер, CTO, разработчик, аналитик'],
      ['Статус', 'поэтапный релиз. В продакшн вышли быстрое создание эксперимента с главной и обновлённая форма настройки'],
    ],
    task: 'Задача',
    taskText: 'Пользователи тратили много времени на настройку эксперимента, ошибались при заполнении полей и обращались в поддержку. После завершения теста им было трудно понять, насколько уверенно можно опираться на результат.',
    goals: [
      ['Для пользователя', 'нужно было упростить настройку эксперимента, помочь проверять параметры до запуска и сделать результаты понятнее.'],
      ['Для бизнеса', 'нужно было подготовить внутреннюю платформу к переходу с Variocube без потери качества экспериментов. Критерием успеха выбрали долю новых пользователей, которые могут создать эксперимент с первой попытки без обращения в поддержку или к документации.'],
    ],
    research: 'Проблема и погружение',
    researchText: [
      'Помимо перестройки самой структуры создания эксперимента, нужно было упростить навигацию и userflow пользователя, убрать ненужные категории, спрятать технические пулл.',
      'Я подключилась, когда у проекта уже были роадмап, первичная аналитика и текущая версия платформы. Чтобы уточнить приоритеты, я провела аудит интерфейса, сравнила его с прямыми конкурентами и провела глубинное интервью с 5 внутренними пользователями. Исходных продуктовых метрик не было, поэтому подготовила опрос удовлетворённости, а технические ограничения обсудила с CTO.',
    ],
    process: 'Процесс',
    processIntro: 'В ходе исследования стало понятно, что мешала сама структура модуля:',
    findings: [
      'на главной пользователи путались между группами, проектами и пользователями;',
      'при настройке теста не хватало подсказок и проверок;',
      'искать и запускать повторяющийся тест приходилось заново;',
      'после завершения важно было убедиться, что тест запущен и работает правильно.',
    ],
    priorities: 'Я расставила приоритеты вокруг этих задач и вместе с аналитиком сформулировала требования к обновлённому модулю. Для проектирования мы с командой разработки решили использовать готовую ДС Flowbite, чтобы сократить время на подготовку интерфейсов к разработке.',
    testing: ['Проверила два сценария на прототипах.', 'Первую итерацию собрала в Figma, вторую — в Cursor. В модерируемом тестировании с пятью пользователями проверили создание эксперимента и поиск нужной информации.'],
    solutions: 'Решения',
    solutionList: [
      {
        title: 'Вынесла поиск и создание эксперимента на главную',
        paragraphs: [
          'Я убрала с главного экрана группы, проекты и пользователей, которые затрудняли навигацию, вместо них должна была появится авторизация с ролями и правами. Добавила глобальный поиск и вынесла создание эксперимента на дашборд. В карточках появились логотипы, метаданные и показатели активности, чтобы нужный эксперимент можно было узнать до перехода на его страницу.',
        ],
      },
      {
        title: 'Список экспериментов — быстрое понимание и управление тестом',
        paragraphs: [
          'Открыв карточку, пользователь сразу видит, что происходит с экспериментом и как он настроен. Для этого я переработала статусы и сгруппировала параметры. Частые действия оставила под рукой, а расширенные настройки вынесла в боковое меню. Если нужно провести похожий тест, можно продублировать предыдущий эксперимент и изменить только нужные параметры.',
        ],
      },
      {
        title: 'Карточка эксперимента — от настройки до результата',
        paragraphs: [
          'В самой карточке эксперимента я сохранила привычную последовательность настройки, там, где нужно принять решение, добавила пояснения и примеры. В проектируемом сценарии пользователь может создать или продублировать эксперимент, задать аудиторию и целевые метрики, воспользоваться калькулятором значимости и проверить тестируемые страницы. Для экспериментов, где нужно изменить саму страницу, я спроектировала сценарий с визуальным редактором.',
          'В отчёт я добавила фильтры для работы с выборкой и показатели статистической значимости. Пользователь может изучить нужный срез данных и оценить, насколько уверенно можно интерпретировать результат.',
        ],
      },
    ],
    results: 'Результаты',
    resultList: [
      ['Что выпустили.', 'В продакшн вышли быстрое создание эксперимента с главной и переработанная форма. В обратной связи пользователи отметили, что структурированные поля и подсказки помогают им заполнять форму с меньшим количеством ошибок.'],
      ['Что осталось проверить.', 'Модуль внедряется поэтапно. После выпуска полного сценария предстоит измерить, какая доля новых пользователей создаёт эксперимент с первой попытки без помощи поддержки. Этот показатель поможет оценить готовность платформы к переходу с Variocube.'],
    ],
  },
  en: {
    overviewAlt: 'Collage of the A/B testing platform screens',
    comparisonNames: ['Project dashboard', 'Experiment list', 'Experiment setup', 'Experiment report'],
    researchVideoLabel: 'Problem and research video',
    title: <>How I simplified launching A/B tests<br />on an internal platform</>,
    overview: 'Overview',
    contextText: [
      'The company planned to move experiments from the paid Variocube service to its internal platform. Product managers, analysts, and marketers needed to be able to configure tests, review the settings, and interpret results independently.',
      'We had already released a quick-start flow from the dashboard and an updated setup form. Early feedback indicated that the form was easier to complete and users noticed fewer errors during setup.',
    ],
    facts: [
      ['Role', 'senior product designer, responsible for research, updating the core UX/UI flow, prototyping in Cursor, and testing'],
      ['Team', 'product manager, CTO, developer, and analyst'],
      ['Status', 'phased release. Quick experiment creation from the dashboard and the updated setup form are in production'],
    ],
    task: 'Task',
    taskText: 'Users spent a long time setting up experiments, made mistakes while completing fields, and contacted support. After a test ended, they struggled to tell how confidently they could rely on the result.',
    goals: [
      ['For users,', 'we needed to simplify experiment setup, help them validate settings before launch, and make results easier to understand.'],
      ['For the business,', 'we needed to prepare the internal platform for the transition from Variocube while maintaining experiment quality. We chose to measure the share of new users who could create an experiment on their first attempt without contacting support or consulting documentation.'],
    ],
    research: 'Problem and research',
    researchText: [
      'Alongside restructuring experiment creation, I needed to simplify navigation and the user flow, remove unnecessary categories, and hide the technical controls.',
      'I joined when the project already had a roadmap, preliminary analytics, and a working platform. To clarify priorities, I audited the interface, compared it with direct competitors, and conducted in-depth interviews with five internal users. With no baseline product metrics, I prepared a satisfaction survey and discussed technical constraints with the CTO.',
    ],
    process: 'Process',
    processIntro: 'Research showed that the module’s structure was getting in the way:',
    findings: [
      'on the dashboard, users got confused by groups, projects, and users;',
      'test setup lacked guidance and validation;',
      'users had to find and launch recurring tests from scratch;',
      'after finishing the setup, users needed to make sure the test had launched and was running correctly.',
    ],
    priorities: 'I prioritized these tasks and worked with the analyst to define requirements for the updated module. The development team and I chose the Flowbite design system to reduce the time needed to prepare interfaces for development.',
    testing: ['I tested two flows with prototypes.', 'I built the first iteration in Figma and the second in Cursor. In moderated sessions with five users, we tested experiment creation and finding the right information.'],
    solutions: 'Solutions',
    solutionList: [
      {
        title: 'Moved search and experiment creation to the dashboard',
        paragraphs: [
          'I removed the groups, projects, and users that made navigation difficult. The plan was to replace them with role-based access and permissions. I added global search and brought experiment creation to the dashboard. Experiment cards gained logos, metadata, and activity indicators so users could identify the right experiment before opening it.',
        ],
      },
      {
        title: 'Made experiments easier to understand and manage',
        paragraphs: [
          'When users open a card, they can immediately see what is happening with the experiment and how it is configured. I reworked the statuses and grouped the settings. Frequent actions stayed close at hand, with advanced settings in a side menu. To run a similar test, users can duplicate a previous experiment and change the relevant settings.',
        ],
      },
      {
        title: 'Designed the experiment card from setup to results',
        paragraphs: [
          'I kept the familiar setup sequence and added explanations and examples where users need to make a decision. In the proposed flow, users can create or duplicate an experiment, define the audience and target metrics, use a significance calculator, and check the pages under test. For experiments that require changes to the page itself, I designed a flow with a visual editor.',
          'I added sample filters and statistical significance indicators to the report. Users can review the subset of data they need and assess how confidently they can interpret the result.',
        ],
      },
    ],
    results: 'Results',
    resultList: [
      ['What shipped.', 'Quick experiment creation from the dashboard and the redesigned form are in production. Users reported that structured fields and guidance helped them complete the form with fewer errors.'],
      ['What remains to be tested.', 'The module is rolling out in stages. Once the full flow is released, we’ll measure the share of new users who create an experiment on their first attempt without help from support. This will help assess whether the platform is ready to transition from Variocube.'],
    ],
  },
};

export function ABTestingCase({ project, language, dark }) {
  const text = copy[language];
  const themeSuffix = dark ? '-dark' : '';

  return <CaseLayout title={text.title} project={project}>
    <CaseSection title={text.overview}>
      {text.contextText.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
      <div>
        {text.facts.map(([label, detail]) => <p key={label}><strong>{label}</strong> — {detail}</p>)}
      </div>
    </CaseSection>
    <CaseMedia language={language}>
      <img className="case-image" src={`${comparisonPath}/overview${themeSuffix}.png`} alt={text.overviewAlt} width="1938" height="1047" />
    </CaseMedia>

    <CaseSection title={text.task}>
      <p>{text.taskText}</p>
      {text.goals.map(([label, detail]) => <p key={label}><strong>{label}</strong> {detail}</p>)}
    </CaseSection>

    <CaseSection title={text.research}>
      {text.researchText.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
    </CaseSection>
    <video
      className="case-image case-video"
      src={`${comparisonPath}/research.mp4`}
      width="1920"
      height="1080"
      autoPlay
      loop
      muted
      playsInline
      aria-label={text.researchVideoLabel}
    />

    <CaseSection title={text.process}>
      <div className="ab-process-findings">
        <p>{text.processIntro}</p>
        <ul>
          {text.findings.map(finding => <li key={finding}>{finding}</li>)}
        </ul>
      </div>
      <p>{text.priorities}</p>
      <p><strong>{text.testing[0]}</strong> {text.testing[1]}</p>
    </CaseSection>

    <CaseSection title={text.solutions}>
      <div className="case-images ab-solutions">
        {text.solutionList.map(({ title, paragraphs }, index) => <section className="case-images" key={title}>
          <div className="case-copy">
            <h3>{index + 1}. {title}</h3>
            {paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
          </div>
          {solutionShots[index].map(shot => <CaseComparison
            key={shot}
            before={`${comparisonPath}/${shot}-before${themeSuffix}.png`}
            after={`${comparisonPath}/${shot}-after${themeSuffix}.png`}
            language={language}
            subject={text.comparisonNames[shot - 3]}
          />)}
        </section>)}
      </div>
    </CaseSection>

    <CaseSection title={text.results}>
      {text.resultList.map(([label, detail]) => <p key={label}><strong>{label}</strong> {detail}</p>)}
    </CaseSection>
  </CaseLayout>;
}
