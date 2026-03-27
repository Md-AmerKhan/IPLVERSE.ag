import React, { useState, useEffect } from 'react';
import { Trophy, Flame, User } from 'lucide-react';

const Leaderboard = ({ currentUser, currentStreak }) => {
  const [mockLeaderboard, setMockLeaderboard] = useState([]);

  useEffect(() => {
    // Generate a mock leaderboard that always places the user contextually
    const base = [
      { name: 'CricketOracle', streak: 12 },
      { name: 'MSD_Fanatic', streak: 9 },
      { name: 'PitchPerfect', streak: 8 },
      { name: 'KingKohli99', streak: 5 },
      { name: 'SharmaJi', streak: 4 },
    ];
    
    // Add the current user to the list
    if (currentUser) {
      base.push({ name: currentUser, streak: parseInt(currentStreak) || 0, isCurrent: true });
    }
    
    // Sort and limit to top 5
    base.sort((a, b) => b.streak - a.streak);
    setMockLeaderboard(base.slice(0, 5));
  }, [currentUser, currentStreak]);

  return (
    <div className="glass-panel" style={{ padding: '2rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: '1.5rem', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '1rem' }}>
        <Trophy size={28} style={{ color: 'var(--gold-primary)' }} />
        <h3 style={{ fontSize: '1.5rem', fontFamily: 'Cinzel', color: 'var(--text-primary)' }}>Global Experts</h3>
      </div>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {mockLeaderboard.map((user, index) => (
          <div key={user.name + index} style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center',
            padding: '1rem',
            background: user.isCurrent ? 'rgba(212, 175, 55, 0.15)' : 'rgba(0,0,0,0.3)',
            border: user.isCurrent ? '1px solid var(--gold-primary)' : '1px solid transparent',
            borderRadius: '12px',
            position: 'relative',
            overflow: 'hidden'
          }}>
            {user.isCurrent && <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: '4px', background: 'var(--gold-primary)' }}></div>}
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ 
                width: '32px', height: '32px', 
                background: index === 0 ? 'var(--gold-gradient)' : 'rgba(255,255,255,0.1)',
                color: index === 0 ? '#000' : '#fff',
                borderRadius: '50%', display: 'flex', justifyContent: 'center', alignItems: 'center',
                fontWeight: 'bold', fontSize: '0.9rem'
              }}>
                #{index + 1}
              </div>
              <span style={{ fontWeight: user.isCurrent ? '700' : '500', color: user.isCurrent ? 'var(--gold-light)' : '#fff' }}>
                {user.name} {user.isCurrent && '(You)'}
              </span>
            </div>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--gold-primary)', fontWeight: '700' }}>
              {user.streak} <Flame size={16} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Leaderboard;
