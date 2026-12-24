import React from 'react';

export function CaseLayout({ title, summary, project, children }) {
  return <article aria-labelledby="case-title">
    <div className="case-heading">
      <h1 id="case-title">{title}</h1>
      {summary && <p className="case-summary">{summary}</p>}
      <div className="project-meta">
        <span>{project.category}</span>
        {project.ai && <><i /><span>AI</span></>}
        <i /><span>{project.period}</span>
      </div>
    </div>
    <div className="panel case-panel">{children}</div>
  </article>;
}

export function CaseSection({ title, children }) {
  return <section className="case-section">
    <h2>{title}</h2>
    <div className="case-copy">{children}</div>
  </section>;
}
