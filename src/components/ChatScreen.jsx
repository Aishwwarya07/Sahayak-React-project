import React, { useState, useEffect, useRef } from 'react';
import lang from '../data/translations';
import { cities, trains } from '../data/trainData';

function TypingBubble() {
  return (
    <div className="msg bot">
      <div className="bot-av">🤖</div>
      <div className="typing-bubble">
        <span /><span /><span />
      </div>
    </div>
  );
}

export default function ChatScreen({ selectedLang, mobile, booking, setBooking, onBack, onShowSummary }) {
  const L = lang[selectedLang];
  const [messages, setMessages] = useState([]);
  const [chips, setChips] = useState([]);
  const [showDateInput, setShowDateInput] = useState(false);
  const [dateVal, setDateVal] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatRef = useRef(null);
  const initialized = useRef(false);

  // Scroll to bottom on new messages
  useEffect(() => {
    if (chatRef.current) chatRef.current.scrollTop = chatRef.current.scrollHeight;
  }, [messages, isTyping]);

  // Initialize chat once
  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;
    botSay(L.greeting, () => showMainMenu());
  }, []);

  function botSay(text, callback) {
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      setMessages(prev => [...prev, { type: 'bot', text }]);
      if (callback) callback();
    }, 800);
  }

  function userSay(text) {
    setMessages(prev => [...prev, { type: 'user', text }]);
    setChips([]);
    setShowDateInput(false);
  }

  function showMainMenu() {
    setChips([
      { label: L.bookTickets, action: startBooking },
      { label: L.checkPNR,    action: checkPNR },
      { label: L.checkTimings,action: checkTimings },
    ]);
  }

  // ── Booking flow ──
  function startBooking() {
    userSay(L.bookTickets);
    setBooking({ from:'', to:'', date:'', passengers:1, train:null, totalFare:0 });
    botSay(L.fromQ, () => showCityChips('from'));
  }

  function showCityChips(step) {
    const available = step === 'to'
      ? cities.filter(c => c !== booking.from)
      : cities;
    setChips(available.map(city => ({ label: city, action: () => selectCity(city, step) })));
  }

  function selectCity(city, step) {
    userSay(city);
    if (step === 'from') {
      setBooking(prev => ({ ...prev, from: city }));
      botSay(L.toQ, () => {
        setChips(cities.filter(c => c !== city).map(c => ({
          label: c, action: () => selectCity(c, 'to')
        })));
      });
    } else {
      setBooking(prev => ({ ...prev, to: city }));
      botSay(L.dateQ, () => setShowDateInput(true));
    }
  }

  function submitDate() {
    if (!dateVal) return;
    const formatted = new Date(dateVal).toDateString();
    setBooking(prev => ({ ...prev, date: dateVal }));
    userSay('📅 ' + formatted);
    setShowDateInput(false);
    botSay(L.passQ, () => {
      setChips([1, 2, 3, 4, 5].map(n => ({
        label: `${n} ${n === 1 ? L.passenger : L.passengers}`,
        action: () => selectPassengers(n)
      })));
    });
  }

  function selectPassengers(n) {
    userSay(`👥 ${n} ${n === 1 ? L.passenger : L.passengers}`);
    setBooking(prev => ({ ...prev, passengers: n }));
    botSay(L.trainQ, () => {
      setChips(trains.map((tr, i) => ({
        label: `🚆 ${tr.name} | ${tr.dep}–${tr.arr} | ₹${tr.fare}`,
        action: () => selectTrain(i, n)
      })));
    });
  }

  function selectTrain(i, passengers) {
    const tr = trains[i];
    const total = tr.fare * passengers;
    setBooking(prev => ({ ...prev, train: tr, totalFare: total }));
    userSay(`🚆 ${tr.name}`);
    botSay(
      `✅ <strong>${tr.name}</strong><br/>📍 ${booking.from || ''} → ${booking.to || ''}<br/>🕐 ${tr.dep}–${tr.arr}<br/>👥 ${passengers} ${passengers > 1 ? L.passengers : L.passenger}<br/>💰 ₹${total}`,
      () => setChips([
        { label: L.showSummary, action: () => { userSay(L.showSummary); onShowSummary(); } },
        { label: L.changeTrain, action: () => { userSay(L.changeTrain); botSay(L.trainQ, () => {
          setChips(trains.map((t, idx) => ({
            label: `🚆 ${t.name} | ${t.dep}–${t.arr} | ₹${t.fare}`,
            action: () => selectTrain(idx, passengers)
          })));
        }); } }
      ])
    );
  }

  // ── PNR Check ──
  function checkPNR() {
    userSay(L.checkPNR);
    botSay(L.pnrQ, () => setChips([]));
    setShowDateInput(false);
    // Show PNR input via a special chip state — use date input slot
    setTimeout(() => setShowDateInput('pnr'), 900);
  }

  function submitPNR() {
    if (!dateVal || dateVal.length < 10) return;
    userSay(dateVal);
    setShowDateInput(false);
    setDateVal('');
    botSay(
      `✅ PNR <strong>${dateVal}</strong><br/>🚆 Rajdhani Express (12951)<br/>📍 Status: <strong>Confirmed (CNF)</strong><br/>💺 B2 - 42 (Lower)`,
      () => {
        botSay(L.backMenu, () => showMainMenu());
      }
    );
  }

  // ── Train Timings ──
  function checkTimings() {
    userSay(L.checkTimings);
    botSay(L.fromQ, () => {
      setChips(cities.map(city => ({
        label: city,
        action: () => {
          userSay(city);
          const list = trains.map(t => `🚆 <strong>${t.name}</strong> (${t.num}) — ${t.dep}`).join('<br/>');
          botSay(`<strong>${city}</strong>:<br/>${list}`, () => {
            botSay(L.backMenu, () => showMainMenu());
          });
        }
      })));
    });
  }

  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="screen chat-screen">
      {/* Header */}
      <div className="header">
        <button className="header-back" onClick={onBack}>←</button>
        <div className="header-logo" style={{ fontSize: '16px' }}>Sahayak</div>
        <div className="header-lang">{L.langLabel}</div>
        <button className="header-menu">☰</button>
      </div>

      {/* Chat messages */}
      <div className="chat-area" ref={chatRef}>
        {messages.map((msg, i) => (
          <div key={i} className={`msg ${msg.type}`}>
            {msg.type === 'bot' && <div className="bot-av">🤖</div>}
            <div className="bubble" dangerouslySetInnerHTML={{ __html: msg.text }} />
          </div>
        ))}
        {isTyping && <TypingBubble />}
      </div>

      {/* Chips or input */}
      <div className="chips-wrap">
        {showDateInput === 'pnr' && (
          <div className="input-row">
            <input
              type="number"
              placeholder="PNR Number"
              value={dateVal}
              onChange={e => setDateVal(e.target.value)}
            />
            <button onClick={submitPNR}>OK</button>
          </div>
        )}
        {showDateInput === true && (
          <div className="input-row">
            <input
              type="date"
              min={today}
              value={dateVal}
              onChange={e => setDateVal(e.target.value)}
            />
            <button onClick={submitDate}>OK</button>
          </div>
        )}
        {!showDateInput && chips.length > 0 && (
          <div className="chips-row">
            {chips.map((chip, i) => (
              <button key={i} className="chip" onClick={chip.action}>
                {chip.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
