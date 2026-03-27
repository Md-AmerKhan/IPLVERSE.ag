import React, { useState, useRef, useEffect } from 'react';
import './App.css';
import PredictionCard from './components/PredictionCard';
import ScheduleGrid from './components/ScheduleGrid';
import Login from './components/Login';
import Leaderboard from './components/Leaderboard';
import { generatePrediction } from './utils/predictionEngine';
import { Target, Zap, Shield, BarChart3, LogOut } from 'lucide-react';
import heroBg from './assets/hero-bg.jpg';

function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [currentStreak, setCurrentStreak] = useState(0);

  const [prediction, setPrediction] = useState(null);
  const [isCalculating, setIsCalculating] = useState(false);
  const [activeMatchData, setActiveMatchData] = useState(null);
  
  // Hardcoded active match ID for testing
  const ACTIVE_MATCH_ID = 1;
  const predictorRef = useRef(null);

  useEffect(() => {
    const user = localStorage.getItem('iplverse_user');
    const streak = localStorage.getItem('iplverse_streak');
    if (user) {
      setCurrentUser(user);
      setCurrentStreak(streak || 0);
    }
  }, []);

  const handleLogin = (username) => {
    setCurrentUser(username);
    setCurrentStreak(0);
  };

  const handleLogout = () => {
    localStorage.removeItem('iplverse_user');
    localStorage.removeItem('iplverse_streak');
    setCurrentUser(null);
    setCurrentStreak(0);
    setPrediction(null);
    setActiveMatchData(null);
  };

  const handlePredictClick = (match) => {
    if (match.id !== ACTIVE_MATCH_ID) return;
    
    // Smooth scroll to predictor section
    predictorRef.current?.scrollIntoView({ behavior: 'smooth' });

    setActiveMatchData(match);
    setIsCalculating(true);
    setPrediction(null);
    
    setTimeout(() => {
      const result = generatePrediction(match.team1, match.team2, match.venue);
      setPrediction(result);
      setIsCalculating(false);
      
      // Update streak for demo
      const newStreak = parseInt(currentStreak) + 1;
      localStorage.setItem('iplverse_streak', newStreak);
      setCurrentStreak(newStreak);

    }, 1200);
  };

  const handleReset = () => {
    setPrediction(null);
    setIsCalculating(false);
    setActiveMatchData(null);
  };

  if (!currentUser) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="landing-layout">
      {/* Background glow element */}
      <div className="hero-glow-bg"></div>

      {/* Navigation */}
      <nav className="navbar" style={{ padding: '2rem', display: 'flex', alignItems: 'center' }}>
        <div className="nav-logo brand-text" style={{ fontSize: '1.8rem' }}>
          IPL<span className="gold-accent">verse.</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
           <span style={{ color: 'var(--gold-primary)', fontWeight: 'bold' }}>Hello, {currentUser}</span>
           <button onClick={handleLogout} style={{ background: 'transparent', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
             <LogOut size={18} /> Logout
           </button>
        </div>
      </nav>
      
      {/* Hero Section */}
      <header className="hero-section animate-fade-in">
        <div className="hero-bg-overlay" style={{ backgroundImage: `url(${heroBg})` }}></div>
        <h1 className="hero-title heading-gradient brand-text" style={{ fontSize: 'clamp(3rem, 7vw, 5.5rem)' }}>
          The Ultimate Matchday Experience.
        </h1>
        <p className="hero-subtitle">
          Gain exclusive access to highly accurate AI simulations. Lock in your predictions, compete on the global leaderboard, and witness the future of IPL 2026.
        </p>
        
        <div className="hero-buttons">
          <button className="btn-luxury" onClick={() => document.getElementById('schedule').scrollIntoView({ behavior: 'smooth' })}>
            View Today's Match
          </button>
        </div>

        <div className="trust-bar" style={{ borderColor: 'var(--border-subtle)' }}>
          <div className="trust-item"><Zap size={18} color="var(--gold-primary)" /> <strong>Active</strong> Matchday Lock</div>
          <div className="trust-item"><Shield size={18} color="var(--gold-primary)" /> <strong>Real</strong> Rosters</div>
          <div className="trust-item"><BarChart3 size={18} color="var(--gold-primary)" /> <strong>Player</strong> Forecasting</div>
        </div>
      </header>

      {/* Schedule Section */}
      <section id="schedule" className="section animate-fade-in" style={{ animationDelay: '0.2s' }}>
        <div className="section-header">
          <div style={{ color: 'var(--gold-primary)', fontWeight: '800', marginBottom: '0.5rem', letterSpacing: '4px', textTransform: 'uppercase', fontSize: '0.9rem' }}>
            Matchday Fixtures
          </div>
          <h2 className="section-title">IPL 2026 Phase 1 Exclusive</h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto' }}>
            Matches are strictly locked until Matchday. You can only predict the currently active fixture.
          </p>
        </div>
        
        <ScheduleGrid 
          activeMatchId={ACTIVE_MATCH_ID} 
          onPredictClick={handlePredictClick} 
        />
      </section>

      {/* Predictor Engine & Leaderboard Section */}
      <section ref={predictorRef} className="predictor-wrapper" style={{ background: 'var(--bg-section)' }}>
        <div className="section-header" style={{ marginBottom: '3rem' }}>
          <h2 className="section-title">Oracle Terminal</h2>
          <p style={{ color: 'var(--text-secondary)' }}>Live Analytics and Streak Leaderboards</p>
        </div>

        <div className="predictor-container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2rem' }}>
          
          {/* Left Side: Leaderboard */}
          <div className="leaderboard-section">
            <Leaderboard currentUser={currentUser} currentStreak={currentStreak} />
          </div>

          {/* Right Side: Prediction Results */}
          <div className="prediction-section">
            <h3 style={{ marginBottom: '1.5rem', fontSize: '1.5rem', fontFamily: 'Cinzel', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '0.5rem' }}>Active Simulation</h3>
            {(prediction || isCalculating) ? (
              <PredictionCard 
                prediction={prediction} 
                isCalculating={isCalculating} 
                onReset={handleReset} 
              />
            ) : (
              <div className="glass-panel" style={{ padding: '4rem 2rem', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem', opacity: 0.6 }}>
                 <Target size={48} style={{ color: 'var(--gold-dark)' }} />
                 <h3 style={{ color: 'var(--text-secondary)' }}>Awaiting Selection</h3>
                 <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                    Click "Predict Outcome" on the active Matchday fixture above to unveil the AI's forecast.
                 </p>
              </div>
            )}
          </div>
        </div>
      </section>
      
      {/* Footer */}
      <footer style={{ padding: '3rem 0', textAlign: 'center', color: 'var(--text-secondary)', fontSize: '0.9rem', borderTop: '1px solid rgba(212, 175, 55, 0.1)' }}>
        <p style={{ marginBottom: '0.5rem', color: 'var(--gold-primary)', fontWeight: '600', letterSpacing: '1px' }}>From Amer to all the IPL fans.</p>
        <p>© 2026 IPLverse Premium. Predictions simulated for testing purposes.</p>
      </footer>
    </div>
  );
}

export default App;
