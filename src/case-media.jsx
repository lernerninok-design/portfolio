import React, { useRef, useState } from 'react';

const labels = {
  ru: { zoom: 'Увеличить иллюстрацию', close: 'Закрыть', preview: 'Просмотр иллюстрации' },
  en: { zoom: 'Enlarge illustration', close: 'Close', preview: 'Illustration preview' },
};

export function CaseMedia({ language, children, interactive = false }) {
  const dialog = useRef(null);
  const [expanded, setExpanded] = useState(false);
  const text = labels[language];

  function openPreview() {
    dialog.current.showModal();
    setExpanded(true);
  }

  return <div className="case-media">
    {children}
    <button
      className={interactive ? 'case-media__zoom case-media__zoom--corner' : 'case-media__zoom'}
      type="button"
      aria-label={text.zoom}
      aria-haspopup="dialog"
      onClick={openPreview}
    >
      {interactive && <span className="case-media__zoom-icon" aria-hidden="true" />}
    </button>
    <dialog className="case-media-dialog" ref={dialog} aria-label={text.preview} onClose={() => setExpanded(false)}>
      <div className="case-media-dialog__toolbar">
        <button type="button" autoFocus onClick={() => dialog.current.close()}>{text.close}</button>
      </div>
      {expanded && <div className="case-media-dialog__viewport" tabIndex={0} aria-label={text.preview}>
        <div className="case-media-dialog__content">{children}</div>
      </div>}
    </dialog>
  </div>;
}
