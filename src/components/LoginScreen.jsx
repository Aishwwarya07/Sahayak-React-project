import React, { useState } from 'react';
import lang from '../data/translations';

export default function LoginScreen({ selectedLang, mobile, setMobile, onBack, onVerified }) {
  const L = lang[selectedLang];
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState('');
  const [botMsg, setBotMsg] = useState(L.loginBot);
  const [mobileError, setMobileError] = useState(false);
  const [otpError, setOtpError] = useState(false);

  function handleSubmit() {
    if (!otpSent) {
      if (mobile.trim().length < 10) {
        setMobileError(true);
        setTimeout(() => setMobileError(false), 1500);
        return;
      }
      setOtpSent(true);
      setBotMsg(L.otpBot);
    } else {
      if (otp.trim().length < 6) {
        setOtpError(true);
        setTimeout(() => setOtpError(false), 1500);
        return;
      }
      onVerified();
    }
  }

  function handleEditNumber() {
    setOtpSent(false);
    setOtp('');
    setBotMsg(L.loginBot);
  }

  return (
    <div className="screen login-screen">
      {/* Header */}
      <div className="header">
        <button className="header-back" onClick={onBack}>←</button>
        <div className="header-logo">Sahayak</div>
        <div className="header-lang">{L.langLabel}</div>
      </div>

      {/* Bot greeting */}
      <div className="login-bot-area">
        <div className="wb-row">
          <div className="wb-avatar">🤖</div>
          <div className="wb-bubble" dangerouslySetInnerHTML={{ __html: botMsg }} />
        </div>
      </div>

      {/* Login form */}
      <div className="login-body">
        <div className="login-icon">🛡️</div>
        <h2>{L.loginTitle}</h2>
        <p>{L.loginSub}</p>

        {/* Mobile input */}
        {!otpSent && (
          <div className="input-wrap">
            <span className="input-icon">📱</span>
            <input
              type="tel"
              maxLength={10}
              placeholder={L.mobilePH}
              value={mobile}
              onChange={e => setMobile(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSubmit()}
              style={{ borderColor: mobileError ? '#e53935' : undefined }}
            />
          </div>
        )}

        {/* OTP input */}
        {otpSent && (
          <div className="input-wrap">
            <span className="input-icon">🔐</span>
            <input
              type="text"
              maxLength={6}
              placeholder={L.otpPH}
              value={otp}
              onChange={e => setOtp(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSubmit()}
              style={{ borderColor: otpError ? '#e53935' : undefined }}
              autoFocus
            />
            <div className="edit-link" onClick={handleEditNumber}>{L.editNum}</div>
          </div>
        )}

        {otpSent && <p className="otp-hint">{L.otpHint}</p>}

        <button className="continue-btn" onClick={handleSubmit} style={{ marginTop: '16px' }}>
          {otpSent ? L.verifyOTP : L.sendOTP}
        </button>
      </div>
    </div>
  );
}
