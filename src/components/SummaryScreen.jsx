import React from 'react';
import lang from '../data/translations';

export default function SummaryScreen({ selectedLang, mobile, booking, onBack }) {
  const L = lang[selectedLang];
  const { train: tr, from, to, date, passengers, totalFare } = booking;
  if (!tr) return null;

  const fee = 20 * passengers;
  const total = totalFare + fee;

  return (
    <div className="screen summary-screen">
      {/* Header */}
      <div className="header">
        <button className="header-back" onClick={onBack}>←</button>
        <div className="header-logo" style={{ fontSize: '16px' }}>{L.summaryHead}</div>
      </div>

      <div style={{ overflowY: 'auto', flex: 1 }}>
        {/* Summary header */}
        <div className="summary-header">
          <h3>🎫 {L.summaryTitle}</h3>
          <p>{L.summarySub}</p>
        </div>

        {/* Ticket card */}
        <div className="ticket-card">
          <div className="ticket-top">
            <div>
              <div className="train-name">{tr.name}</div>
              <div className="train-num">Train No. {tr.num}</div>
            </div>
            <div className="train-class">{tr.cls}</div>
          </div>

          <div className="route-row">
            <div className="station">
              <div className="time">{tr.dep}</div>
              <div className="code">{from.substring(0, 3).toUpperCase()}</div>
              <div className="city">{from}</div>
            </div>
            <div className="route-mid">
              <div className="duration">{tr.dur}</div>
              <div className="route-line" />
            </div>
            <div className="station" style={{ textAlign: 'right' }}>
              <div className="time">{tr.arr}</div>
              <div className="code">{to.substring(0, 3).toUpperCase()}</div>
              <div className="city">{to}</div>
            </div>
          </div>

          <div className="details-grid">
            <div className="detail-item">
              <div className="lbl">{L.date}</div>
              <div className="val">{new Date(date).toDateString()}</div>
            </div>
            <div className="detail-item">
              <div className="lbl">{L.passengers}</div>
              <div className="val">{passengers}</div>
            </div>
            <div className="detail-item">
              <div className="lbl">{L.trainClass}</div>
              <div className="val">{tr.cls}</div>
            </div>
            <div className="detail-item">
              <div className="lbl">{L.mobile}</div>
              <div className="val">+91 {mobile}</div>
            </div>
          </div>
        </div>

        {/* Fare breakdown */}
        <div className="fare-card">
          <div className="fare-row">
            <span>{L.baseFare} ({passengers}×₹{tr.fare})</span>
            <span>₹{totalFare}</span>
          </div>
          <div className="fare-row">
            <span>{L.irctcFee}</span>
            <span>₹{fee}</span>
          </div>
          <div className="fare-row total">
            <span>{L.total}</span>
            <span>₹{total}</span>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="disclaimer">
          <strong>⚠️ Disclaimer</strong>
          <p>{L.disclaimer}</p>
        </div>

        <button className="agree-btn" onClick={() => window.open('https://www.irctc.co.in', '_blank')}>
          {L.proceedBtn}
        </button>
      </div>
    </div>
  );
}
