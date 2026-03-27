import React, { useEffect, useState } from 'react';
import { TEAMS } from '../utils/predictionEngine';
import ReasoningList from './ReasoningList';
import { Trophy, Activity, History, MapPin, Star, Cpu } from 'lucide-react';

const PredictionCard = ({ prediction, isCalculating, onReset }) => {
  const [showResult, setShowResult] = useState(false);

  useEffect(() => {
    if (prediction && !isCalculating) {
      // Small delay for smooth UI transition after calculating
      const timer = setTimeout(() => setShowResult(true), 300);
      return () => clearTimeout(timer);
    } else {
      setShowResult(false);
    }
  }, [prediction, isCalculating]);

  if (!prediction && !isCalculating) {
    return (
      <div className="glass-panel" style={{ padding: '3rem 2rem', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
        <Cpu size={48} className="animate-pulse-slow" style={{ color: 'var(--text-secondary)' }} />
        <h3 style={{ color: 'var(--text-secondary)' }}>Awaiting Simulation</h3>
        <p style={{ color: 'var(--text-secondary)', opacity: 0.7, fontSize: '0.9rem' }}>
          Select two teams to initiate the IPL 2026 match prediction engine.
        </p>
      </div>
    );
  }

  if (isCalculating || !showResult) {
    return (
      <div className="glass-panel" style={{ padding: '4rem 2rem', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2rem' }}>
        <div style={{ position: 'relative', width: '80px', height: '80px' }}>
          <div style={{ position: 'absolute', inset: 0, border: '4px solid var(--border-subtle)', borderRadius: '50%' }}></div>
          <div style={{ position: 'absolute', inset: 0, border: '4px solid var(--text-accent)', borderRadius: '50%', borderTopColor: 'transparent', animation: 'spin 1.5s linear infinite' }} className="spin"></div>
          <Activity size={32} style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', color: 'var(--text-accent)' }} />
        </div>
        <div>
          <h3 className="heading-gradient" style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Analyzing Millions of Datapoints...</h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Factoring in player forms, past H2H, and predictive anomalies.</p>
        </div>
      </div>
    );
  }

  const { winner, probabilities, reasons, stadium, topScorer, topBowler } = prediction;
  
  // Find losers for probability display
  const team1Id = Object.keys(probabilities)[0];
  const team2Id = Object.keys(probabilities)[1];
  const t1Data = TEAMS.find(t => t.id === team1Id);
  const t2Data = TEAMS.find(t => t.id === team2Id);

  return (
    <div className="glass-panel prediction-card animate-fade-in" style={{
      '--team1-color': t1Data.color,
      '--team2-color': t2Data.color,
      '--winner-color': winner.color,
      '--winner-bg': winner.bg,
      padding: '2.5rem'
    }}>
      <div className="winner-announce" style={{ color: 'var(--gold-primary)', letterSpacing: '4px' }}>AI Predicted Winner</div>
      
      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1rem', filter: 'drop-shadow(0 0 10px rgba(212, 175, 55, 0.5))' }}>
        <Trophy size={54} color="var(--gold-primary)" />
      </div>
      
      <div className="winner-name" style={{ color: 'var(--text-primary)', textShadow: `0 0 30px ${winner.bg}` }}>{winner.name}</div>
      <p style={{ color: 'var(--gold-light)', fontSize: '0.9rem', marginBottom: '2rem' }}>Simulated Venue: {stadium}</p>

      {/* Player Projections */}
      <div style={{ display: 'flex', gap: '1rem', marginBottom: '2.5rem', flexWrap: 'wrap' }}>
        <div style={{ flex: 1, minWidth: '150px', background: 'rgba(0,0,0,0.4)', padding: '1rem', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)' }}>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '0.5rem' }}>MVP Batsman</div>
            <div style={{ fontSize: '1.2rem', fontWeight: '800', color: topScorer.team.color }}>{topScorer.name}</div>
            <div style={{ fontSize: '0.85rem', color: '#fff', marginTop: '0.2rem' }}>{topScorer.predictedRuns}+ Runs</div>
        </div>
        <div style={{ flex: 1, minWidth: '150px', background: 'rgba(0,0,0,0.4)', padding: '1rem', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)' }}>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '0.5rem' }}>MVP Bowler</div>
            <div style={{ fontSize: '1.2rem', fontWeight: '800', color: topBowler.team.color }}>{topBowler.name}</div>
            <div style={{ fontSize: '0.85rem', color: '#fff', marginTop: '0.2rem' }}>{topBowler.predictedWickets}+ Wickets</div>
        </div>
      </div>

      {/* Win Probability Bar */}
      <div style={{ marginTop: '2.5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontWeight: '600' }}>
          <span style={{ color: t1Data.color }}>{t1Data.id}: {probabilities[t1Data.id]}%</span>
          <span style={{ color: 'var(--text-secondary)', fontSize: '0.8rem' }}>Win Probability</span>
          <span style={{ color: t2Data.color }}>{t2Data.id}: {probabilities[t2Data.id]}%</span>
        </div>
        <div className="probability-bar-container">
          <div className="prob-segment" style={{ width: `${probabilities[t1Data.id]}%`, background: t1Data.color }}></div>
          <div className="prob-segment" style={{ width: `${probabilities[t2Data.id]}%`, background: t2Data.color }}></div>
        </div>
      </div>

      <ReasoningList reasons={reasons} />

      <button className="primary-btn" onClick={onReset} style={{ background: winner.color, color: '#fff' }}>
        Simulate Another Match
      </button>

      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default PredictionCard;
