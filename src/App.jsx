import React, { useState } from 'react';
import WelcomeScreen from './components/WelcomeScreen';
import LoginScreen from './components/LoginScreen';
import ChatScreen from './components/ChatScreen';
import SummaryScreen from './components/SummaryScreen';
import './App.css';

export default function App() {
  const [screen, setScreen] = useState('welcome');
  const [selectedLang, setSelectedLang] = useState('en');
  const [mobile, setMobile] = useState('');
  const [booking, setBooking] = useState({
    from: '', to: '', date: '', passengers: 1, train: null, totalFare: 0
  });

  return (
    <div className="shell">
      {screen === 'welcome' && (
        <WelcomeScreen
          selectedLang={selectedLang}
          setSelectedLang={setSelectedLang}
          onContinue={() => setScreen('login')}
        />
      )}
      {screen === 'login' && (
        <LoginScreen
          selectedLang={selectedLang}
          mobile={mobile}
          setMobile={setMobile}
          onBack={() => setScreen('welcome')}
          onVerified={() => setScreen('chat')}
        />
      )}
      {screen === 'chat' && (
        <ChatScreen
          selectedLang={selectedLang}
          mobile={mobile}
          booking={booking}
          setBooking={setBooking}
          onBack={() => setScreen('login')}
          onShowSummary={() => setScreen('summary')}
        />
      )}
      {screen === 'summary' && (
        <SummaryScreen
          selectedLang={selectedLang}
          mobile={mobile}
          booking={booking}
          onBack={() => setScreen('chat')}
        />
      )}
    </div>
  );
}
