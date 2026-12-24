import React, { useState } from 'react';
import { CaseMedia } from './case-media.jsx';

const labels = {
  ru: {
    control: 'Сравнить интерфейс до и после редизайна',
    value: percentage => `До — ${percentage}%, после — ${100 - percentage}%`,
    before: 'Главная страница платформы A/B-тестирования до редизайна',
    after: 'Главная страница платформы A/B-тестирования после редизайна',
  },
  en: {
    control: 'Compare the interface before and after the redesign',
    value: percentage => `Before: ${percentage}%, after: ${100 - percentage}%`,
    before: 'A/B testing platform dashboard before the redesign',
    after: 'A/B testing platform dashboard after the redesign',
  },
};

export function CaseComparison({ before, after, language }) {
  const [position, setPosition] = useState(50);
  const text = labels[language];

  return <CaseMedia language={language} interactive>
    <div className="case-comparison" style={{ '--comparison-position': `${position}%` }}>
      <img className="case-image" src={after} alt={text.after} width="1292" height="698" draggable={false} />
      <img className="case-image case-comparison__before" src={before} alt={text.before} width="1292" height="698" draggable={false} />
      <div className="case-comparison__track">
        <input
          type="range"
          min="0"
          max="100"
          value={position}
          aria-label={text.control}
          aria-valuetext={text.value(position)}
          onChange={event => setPosition(event.currentTarget.valueAsNumber)}
        />
        <span className="case-comparison__line" aria-hidden="true">
          <span className="case-comparison__handle" />
        </span>
      </div>
    </div>
  </CaseMedia>;
}
