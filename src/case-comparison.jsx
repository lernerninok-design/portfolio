import React, { useState } from 'react';
import { CaseMedia } from './case-media.jsx';

const labels = {
  ru: {
    control: subject => `${subject} — сравнение до и после редизайна`,
    value: percentage => `До — ${percentage}%, после — ${100 - percentage}%`,
    before: subject => `${subject} до редизайна`,
    after: subject => `${subject} после редизайна`,
  },
  en: {
    control: subject => `${subject} before and after the redesign`,
    value: percentage => `Before: ${percentage}%, after: ${100 - percentage}%`,
    before: subject => `${subject} before the redesign`,
    after: subject => `${subject} after the redesign`,
  },
};

export function CaseComparison({ before, after, language, subject }) {
  const [position, setPosition] = useState(50);
  const text = labels[language];
  return <CaseMedia language={language} interactive>
    <div className="case-comparison" style={{ '--comparison-position': `${position}%` }}>
      <img className="case-image" src={after} alt={text.after(subject)} width="1938" height="1047" loading="lazy" draggable={false} />
      <img className="case-image case-comparison__before" src={before} alt={text.before(subject)} width="1938" height="1047" loading="lazy" draggable={false} />
      <div className="case-comparison__track">
        <input
          type="range"
          min="0"
          max="100"
          value={position}
          aria-label={text.control(subject)}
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
