import React from 'react';
import lang from '../data/translations';

export default function WelcomeScreen({ selectedLang, setSelectedLang, onContinue }) {
  const L = lang[selectedLang];

  return (
    <div className="screen welcome-screen">
      {/* Header */}
      <div className="header">
        <div className="header-logo">Sahayak</div>
        <div className="header-lang">{L.langLabel}</div>
      </div>

      {/* Bot greeting */}
      <div className="welcome-bot-area">
        <div className="wb-row">
          <div className="wb-avatar">🤖</div>
          <div className="wb-bubble" dangerouslySetInnerHTML={{ __html: L.welcomeBot }} />
        </div>
      </div>

      {/* Welcome card */}
      <div className="welcome-top">
        <div className="welcome-icon">🚆</div>
        <h2>{L.title}</h2>
        <p>{L.subtitle}</p>
      </div>

      {/* Language selection */}
      <div className="lang-section">
        <div className="lang-label">{L.chooseLang}</div>

        {[
          { code: 'en', label: 'English' },
          { code: 'hi', label: 'हिन्दी' },
          { code: 'te', label: 'తెలుగు' },
        ].map(({ code, label }) => (
          <button
            key={code}
            className={`lang-option ${selectedLang === code ? 'active' : ''}`}
            onClick={() => setSelectedLang(code)}
          >
            {label} <span className="arrow">→</span>
          </button>
        ))}

        <button className="continue-btn" onClick={onContinue}>
          {L.continueBtn}
        </button>
      </div>
    </div>
  );
}
