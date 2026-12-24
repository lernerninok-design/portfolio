import React from 'react';
import { CaseLayout, CaseSection } from './case-layout.jsx';
import { CaseMedia } from './case-media.jsx';
import { DentistryBookingDemo } from './dentistry-booking-demo.jsx';
import { DentistryFirstVisitDemo } from './dentistry-first-visit-demo.jsx';
import { DentistryVisitDemo } from './dentistry-visit-demo.jsx';

const imageBase = `${import.meta.env.BASE_URL}projects/dentistry/`;

const caseText = {
  ru: {
    title: 'Как приложение для стоматологии передало пациентам управление визитами и разгрузило администраторов',
    overview: 'Обзор',
    firstVisitDemoAlt: 'Три телефона. На среднем после заставки «Одонтия» курсор закрывает знакомство с приложением, повторяет запись, выбирает оплату после приёма и включает напоминание на экране подтверждения.',
    introduction: '«Одонтия» — сеть стоматологических клиник. Целевая аудитория — пациенты, которые записываются на приём и управляют визитами. Я отвечала за сценарий записи и управления визитом в мобильном приложении. Мы выпустили MVP, чтобы дать пациентам полный контроль над визитом и разгрузить администраторов.',
    facts: [
      ['Роль', 'продуктовый дизайнер, зона ответственности: сценарий записи и управления визитами, визуальное оформление'],
      ['Команда', 'продакт-менеджер, сеньор-дизайнер, продуктовый дизайнер'],
      ['Статус', 'релиз MVP'],
    ],
    task: 'Задача',
    bookingFlowAlt: 'Схема записи к стоматологу до изменений. Для выбора услуги, врача и времени пациенту приходилось звонить в клинику.',
    taskDetails: [
      'Когда пациент хотел записаться на приём или перенести визит, на шаге выбора услуги и врача он сталкивался с необходимостью звонить в клинику. Из-за этого администраторы тратили время на типовые обращения, а пациенты не могли быстро решить вопрос.',
      'На старте мы видели высокую долю телефонных обращений по задачам записи. Нужно было за 3 месяца с релиза MVP сократить эту долю и увеличить конверсию «запись → состоявшийся визит», не потеряв в качестве сервиса.',
    ],
    process: 'Процесс',
    processDetails: [
      'Мы изучили основные боли, страхи аудитории при создании подобного продукта. Провели интервью с администраторами и сделали опрос с пациентами. Выяснилось, что пациенты боятся забыть о записи, запутаться в приложении и получить не точную сумму лечения. Это помогло сузить задачу до сценария «выбор услуги → выбор врача и даты → подтверждение». Дальше мы сосредоточились на прозрачности выбора и полноте информации о визите.',
      'На старте мы видели высокую долю телефонных обращений по задачам записи. Нужно было сократить эту долю и увеличить конверсию «запись → состоявшийся визит».',
    ],
    constraints: 'Ограничения',
    constraintDetails: 'В медицинской сфере существует много технических и законодательных ограничений, которые необходимо было предусмотреть. Например, вы не можете отправить пуш-уведомления с какой-либо информацией о клиенте и его лечении, все должно быть строго конфиденциально.',
    solutions: 'Решения',
    booking: 'Сделали пошаговый выбор услуги, врача и времени с прозрачным результатом',
    bookingDemoAlt: 'На первом экране курсор нажимает кнопку «Такси до клиники», и она темнеет. На среднем экране курсор выбирает 30 июля и 15:00, затем переключается на 29 июля и выбирает 12:00. На правом экране появляется календарь. Курсор включает напоминание и нажимает «На главную», после чего сверху появляется уведомление о записи.',
    bookingDetails: [
      'Предложила разбить запись на понятные шаги: направление → конкретная услуга с ценой → выбор даты и врача → подтверждение. Это должно было снизить нагрузку на администраторов и дать пациенту уверенность в выборе.',
      'Я отвечала за проектирование сценария и прототипа. Вместе с сеньор-дизайнером мы проверили основные этапы, добавили уведомления, запись на первый экран. Все это позволило снизить главные барьеры пользователей на пути к прозрачному предоставлению услуги.',
    ],
    rescheduling: 'Возможность переноса и быстрой записи',
    visitDemoAlt: 'Четыре экрана приложения. Курсор нажимает «Быстрая запись». На экране подтверждения переноса поворачивается стрелка. На последнем экране появляется календарь, курсор включает напоминание и нажимает «На главную».',
    appointmentScreensAlt: 'Гипотезы и макеты приложения: напоминание о приёме, перенос и повтор записи, помощник, выбор клиники, отзывы и документы.',
    reschedulingDetails: 'Теперь отменить или перенести визит можно буквально в пару кликов — прямо в приложении, без звонков и очередей. Мы убрали главную причину "молчаливых" неявок: если раньше пациенту было сложно или неудобно отменить запись, и он просто не приходил, то теперь он может легко освободить слот для другого. Это снижает операционные потери клиники и одновременно повышает лояльность пользователей, которые ценят свое время.',
    result: 'Результат',
    metricsIntro: 'Основные метриками, которые мы хотели замерять результат для проверки эффективности приложения:',
    metrics: [
      'уменьшение доли неявки записавшихся пациентов,',
      'увеличение количества записей в приложении за 3 месяца,',
      'уменьшение доли звонков на запись через администраторов.',
    ],
    outcomeLabel: 'Что по результатам:',
    outcome: 'это был MVP-этап, после передачи материалов клиент больше не обращался к нам, и данных о результате и каковы были метрики после релиза, у меня нет. Насколько я знаю, проект был заморожен',
  },
  en: {
    title: 'How a dental care app gave patients control over their visits and reduced the workload for reception staff',
    overview: 'Overview',
    firstVisitDemoAlt: 'Three phones. On the center phone, the cursor closes the Odontia introduction, repeats a booking, selects payment after the visit, and enables reminders on the confirmation screen.',
    introduction: 'Odontia is a network of dental clinics. The app serves patients who book appointments and manage their visits. I was responsible for the booking and visit management flow. We released an MVP to give patients full control over their visits and reduce the workload for reception staff.',
    facts: [
      ['Role', 'product designer, responsible for the booking and visit management flow and visual design'],
      ['Team', 'product manager, senior designer, and product designer'],
      ['Status', 'MVP released'],
    ],
    task: 'Task',
    bookingFlowAlt: 'Dental booking before the redesign. Patients had to call the clinic to choose a service, dentist, and time.',
    taskDetails: [
      'Patients who wanted to book or reschedule an appointment had to call the clinic when choosing a service and a dentist. Reception staff spent time on routine requests, and patients could not complete the task quickly.',
      'At the outset, a large share of appointment requests came in by phone. Our goal for the first three months after the MVP launch was to reduce that share and increase the proportion of bookings that led to completed visits while maintaining service quality.',
    ],
    process: 'Process',
    processDetails: [
      'We interviewed reception staff and surveyed patients to understand their main concerns. Patients worried about forgetting appointments, getting lost in the app, and receiving inaccurate treatment estimates. This narrowed our focus to choosing a service, selecting a dentist and date, and confirming the appointment. We then focused on making those choices clear and providing complete visit information.',
      'Many booking requests came in by phone. We wanted to reduce that share and increase the proportion of bookings that led to completed visits.',
    ],
    constraints: 'Constraints',
    constraintDetails: 'The design had to account for technical and legal constraints in healthcare. For example, patient and treatment information had to remain confidential and could not appear in push notifications.',
    solutions: 'Solutions',
    booking: 'A step-by-step flow for choosing a service, dentist, and time',
    bookingDemoAlt: 'On the left screen, the cursor clicks the taxi button and it turns dark. On the center screen, the cursor selects July 30 at 15:00, then switches to July 29 at 12:00. On the right screen, a calendar appears. The cursor enables reminders and clicks Home, then a booking notification appears at the top.',
    bookingDetails: [
      'I proposed breaking booking into clear steps: choose a specialty, select a specific service with its price, pick a date and dentist, then confirm. The goal was to reduce the workload for reception staff and give patients confidence in their choices.',
      'I designed the flow and prototype. The senior designer and I reviewed the main steps, added notifications, and put booking on the first screen. These changes addressed the main barriers patients faced when trying to understand and book a service.',
    ],
    rescheduling: 'Rescheduling and quick booking',
    visitDemoAlt: 'Four app screens. The cursor clicks Quick booking. A curved arrow turns on the rescheduling confirmation screen. A calendar appears on the final screen, then the cursor enables reminders and clicks Home.',
    appointmentScreensAlt: 'App hypotheses and mockups for reminders, rescheduling and repeat booking, an assistant, clinic selection, reviews, and documents.',
    reschedulingDetails: 'Patients can cancel or reschedule an appointment in a couple of taps in the app, without calling or waiting. Previously, patients who found cancellation difficult or inconvenient sometimes simply missed the visit. They can now free the slot for someone else, reducing operational losses for the clinic and improving the experience for patients who value their time.',
    result: 'Result',
    metricsIntro: 'We planned to use these metrics to evaluate the app:',
    metrics: [
      'a lower no-show rate among patients with bookings,',
      'more bookings made through the app within three months,',
      'a lower share of bookings made by calling reception.',
    ],
    outcomeLabel: 'What we know:',
    outcome: 'This was the MVP stage. After handover, the client did not get in touch again, so I do not have post-launch metrics. To my knowledge, the project was put on hold.',
  },
};

export function DentistryCase({ project, language, dark }) {
  const text = caseText[language];
  const themeSuffix = dark ? '-dark' : '';

  return <CaseLayout title={text.title} project={project}>
    <CaseSection title={text.overview}>
      <p>{text.introduction}</p>
      <div>{text.facts.map(([label, value]) => <div key={label}><strong>{label}</strong> — {value}</div>)}</div>
    </CaseSection>
    <CaseMedia language={language}><DentistryFirstVisitDemo alt={text.firstVisitDemoAlt} dark={dark} /></CaseMedia>
    <CaseSection title={text.task}>
      {text.taskDetails.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
    </CaseSection>
    <CaseMedia language={language}>
      <img className="case-image" src={`${imageBase}booking-flow-before.png`} alt={text.bookingFlowAlt} width={1294} height={518} />
    </CaseMedia>
    <CaseSection title={text.process}>
      {text.processDetails.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
    </CaseSection>
    <CaseSection title={text.constraints}>
      <p>{text.constraintDetails}</p>
    </CaseSection>
    <CaseSection title={text.solutions}>
      <h3>1. {text.booking}</h3>
      {text.bookingDetails.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
    </CaseSection>
    <div className="case-images">
      <CaseMedia language={language}><DentistryBookingDemo alt={text.bookingDemoAlt} dark={dark} /></CaseMedia>
      <CaseMedia language={language}>
        <img className="case-image" src={`${imageBase}appointment-screens${themeSuffix}.png`} alt={text.appointmentScreensAlt} width={1938} height={2421} loading="lazy" />
      </CaseMedia>
    </div>
    <section className="case-copy">
      <h3>2. {text.rescheduling}</h3>
      <p>{text.reschedulingDetails}</p>
    </section>
    <CaseMedia language={language}><DentistryVisitDemo alt={text.visitDemoAlt} dark={dark} /></CaseMedia>
    <CaseSection title={text.result}>
      <p>{text.metricsIntro}<br />{text.metrics.map(metric => <span className="case-metric" key={metric}>{metric}</span>)}</p>
      <p><strong>{text.outcomeLabel}</strong> {text.outcome}</p>
    </CaseSection>
  </CaseLayout>;
}
