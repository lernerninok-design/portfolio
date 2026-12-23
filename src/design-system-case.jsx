import React from 'react';
import { CaseLayout, CaseSection } from './case-layout.jsx';
import { CaseMedia } from './case-media.jsx';

const imageBase = `${import.meta.env.BASE_URL}projects/design-system/`;

const caseText = {
  ru: {
    summary: 'Я собрала общее ядро дизайн-системы, которое можно адаптировать под визуальный стиль каждого института. Вёрстка типовой страницы сократилась с 8 до 4 часов',
    overview: 'Обзор',
    componentsAlt: 'Фрагменты библиотеки из более чем 170 компонентов дизайн-системы.',
    overviewDetails: [
      'В компании около 8 образовательных продуктов. У каждого свой визуальный стиль, хотя многие страницы решают похожие задачи и используют одни и те же элементы: поля, кнопки, формы и типовые блоки. С макетами работают проджекты, дизайнеры и разработчики. Часть макетов передаётся в разработку для основного сайта, часть команда самостоятельно верстает на Tilda.',
      'Как дизайн-лид я обозначила данную проблему, спроектировала систему токенов и собрала ядро компонентов. Мне было важно, чтобы библиотека оставалась компактной, её можно было адаптировать под разные институты, а часть решений — использовать и в маркетинговых материалах.',
    ],
    problem: 'Проблема',
    problemDetails: [
      'Похожие страницы были собраны из разных элементов. Где-то нужного компонента не было, а где-то он появлялся в другом виде. Со временем макеты в Figma, страницы на Tilda и основной сайт разошлись визуально.',
      'При обновлении страницы команде приходилось выяснять, какая версия актуальна и какой элемент брать за основу. При создании новой страницы возникал тот же вопрос: на какой из существующих вариантов ориентироваться? Из-за этого проджекты, дизайнеры и разработчики могли опираться на разные версии одной страницы.',
    ],
    structure: 'Структура системы',
    structureAlt: 'Три уровня дизайн-системы: базовые токены, ядро и локальные компоненты.',
    structureDetails: [
      'Систему я разделила на три уровня с чёткой границей между ядром и локальными блоками. Токены задают язык, ядро держит общие примитивы, а команда собирает сложные сценарии на их базе.',
      'Чтобы следить за регулярным аудитом компонентов дизайна системы создала плагин DS Academ, куда можно было подключать адаптированную дизайн систему нужного института и проверять макет на соответствие.',
    ],
    tokens: 'Токены и адаптация под институты',
    tokensAlt: 'Семантические токены в Figma для ширин 1920, 1366, 768 и 375 пикселей.',
    tokensIntro: 'Я разделила токены на два уровня.',
    foundation: 'базовые значения. Серые и системные цвета были общими, а брендовые и акцентные подбирались под конкретный институт. Для типографики я заложила диапазон размеров, из которого можно было выбрать подходящие значения для каждого продукта.',
    semantic: 'назначение этих значений в интерфейсе. Цвет применялся по роли в макете, например как акцент. При адаптации под другой институт эта роль сохранялась, а связанный с ней цвет менялся.',
    tokenDetails: 'Токенизацию под темную тему мы не делали, потому что в продукте она не используется, но мы адаптировали ее под размеры макетов от 1920 px до 375 px, чтобы можно было быстро верстать адаптивы.',
    rollout: 'Внедрение и контроль',
    guidelinesAlt: 'Правила работы с сетками и скруглениями, состояния компонентов и таблицы токенов.',
    rolloutDetails: [
      'Мы начали с главной страницы курса. Собрали её в Figma на компонентах системы, воспроизвели на Tilda и показали процесс проджекту и дизайнеру. Когда появилась следующая задача, дизайнер взял эту страницу за основу, заменил контент и переставил блоки под новую структуру курса.',
      'На основном сайте внедрение шло постепенно, переход на общие компоненты требовал переработки существующих страниц. На стороне дизайна библиотека была готова, а для разработки планировалось внедрение компонентов через Storybook. Контроль внедрения осуществлялся через плагин и через чек-листы',
    ],
    results: 'Результаты',
    resultDetails: 'Внедрение дизайн-системы мы оценивали по фактическому времени вёрстки и доле страниц, которые собирались на её основе. По итогу время вёрстки типовой страницы сократилось с 8 до 4 часов. В Figma и Tilda по системе пересобирали до 90% новых страниц, а из существующих для разработки на неё перевели около 20%. На основном сайте внедрили токены цвета, скруглений, типографики и отступов, а компоненты подключали постепенно.',
  },
  en: {
    summary: 'I built a shared design system core that each institute could adapt to its visual style. The time to build a typical page dropped from 8 to 4 hours.',
    overview: 'Overview',
    componentsAlt: 'Examples from the design system library of more than 170 components.',
    overviewDetails: [
      'The company has around eight education products, each with its own visual style. Many pages solve similar problems and rely on the same elements, such as fields, buttons, forms, and standard blocks. Project managers, designers, and developers work with the layouts. Some designs go to developers for the main site, while the team builds other pages directly in Tilda.',
      'As design lead, I identified the problem, designed the token system, and built the core component library. I wanted the library to stay compact, adapt to different institutes, and support reuse in marketing materials.',
    ],
    problem: 'Problem',
    problemDetails: [
      'Similar pages used different elements. Sometimes a component was missing, and sometimes it looked different from one page to the next. Over time, Figma layouts, Tilda pages, and the main website drifted apart visually.',
      'When updating a page, the team had to find the current version and decide which element to use. A new page raised the same question about which existing version to start from. Project managers, designers, and developers could end up working from different versions of the same page.',
    ],
    structure: 'System structure',
    structureAlt: 'Three design system layers: base tokens, the core, and local components.',
    structureDetails: [
      'I organized the system into three layers with a clear boundary between the shared core and local blocks. Tokens define the visual language, the core provides shared primitives, and teams use them to build more complex flows.',
      'To support regular component audits, I created the DS Academ plugin. The team could connect an institute’s adapted design system and check that a layout matched it.',
    ],
    tokens: 'Tokens and adaptation across institutes',
    tokensAlt: 'Semantic tokens in Figma for layout widths of 1920, 1366, 768, and 375 pixels.',
    tokensIntro: 'I split tokens into two levels.',
    foundation: 'base values. Grays and system colors were shared, while brand and accent colors were chosen for each institute. I defined a range of type sizes so each product could choose the values it needed.',
    semantic: 'the roles of those values in the interface. A color was applied according to its role, such as an accent. When adapting the system for another institute, the role stayed the same and its assigned color changed.',
    tokenDetails: 'We skipped dark-mode tokens because the product did not use dark mode. We adapted the system to layout widths from 1920 px to 375 px to speed up responsive implementation.',
    rollout: 'Rollout and review',
    guidelinesAlt: 'Guidelines for grids and corner radii, component states, and token tables.',
    rolloutDetails: [
      'We started with the main course page. We built it in Figma using system components, reproduced it in Tilda, and showed the workflow to the project manager and designer. For the next assignment, the designer reused the page, replaced the content, and rearranged the blocks to fit the new course.',
      'Rollout on the main website was gradual because adopting shared components meant reworking existing pages. The design library was ready, and the plan was to introduce components to development through Storybook. We tracked adoption through the plugin and checklists.',
    ],
    results: 'Results',
    resultDetails: 'We measured adoption by tracking actual implementation time and the share of pages built with the system. A typical page went from 8 hours to 4. Up to 90% of new pages in Figma and Tilda were rebuilt using the system, and about 20% of existing pages were migrated for development. The main website adopted color, corner radius, typography, and spacing tokens, with components added gradually.',
  },
};

export function DesignSystemCase({ project, language, dark }) {
  const text = caseText[language];
  const themeSuffix = dark ? '-dark' : '';

  return <CaseLayout title={project.title} summary={text.summary} project={project}>
    <CaseSection title={text.overview}>
      {text.overviewDetails.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
    </CaseSection>
    <CaseMedia language={language}>
      <img className="case-image" src={`${imageBase}components.png`} alt={text.componentsAlt} width={1938} height={837} />
    </CaseMedia>
    <CaseSection title={text.problem}>
      {text.problemDetails.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
    </CaseSection>
    <CaseSection title={text.structure}>
      {text.structureDetails.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
    </CaseSection>
    <CaseMedia language={language}>
      <img className="case-image" src={`${imageBase}structure${themeSuffix}.png`} alt={text.structureAlt} width={1887} height={405} loading="lazy" />
    </CaseMedia>
    <CaseSection title={text.tokens}>
      <p>{text.tokensIntro}</p>
      <ul>
        <li><strong>Foundation</strong> — {text.foundation}</li>
        <li><strong>Semantic</strong> — {text.semantic}</li>
      </ul>
      <p>{text.tokenDetails}</p>
    </CaseSection>
    <CaseMedia language={language}>
      <img className="case-image" src={`${imageBase}tokens.png`} alt={text.tokensAlt} width={1938} height={731} loading="lazy" />
    </CaseMedia>
    <CaseSection title={text.rollout}>
      {text.rolloutDetails.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
    </CaseSection>
    <CaseMedia language={language}>
      <img className="case-image" src={`${imageBase}guidelines${themeSuffix}.png`} alt={text.guidelinesAlt} width={1938} height={933} loading="lazy" />
    </CaseMedia>
    <CaseSection title={text.results}>
      <p>{text.resultDetails}</p>
    </CaseSection>
  </CaseLayout>;
}
