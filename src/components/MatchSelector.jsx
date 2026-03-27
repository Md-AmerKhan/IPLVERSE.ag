import React from 'react';
import { TEAMS } from '../utils/predictionEngine';

const MatchSelector = ({ selectedTeams, onSelectTeam }) => {
  return (
    <div className="glass-panel" style={{ padding: '2rem' }}>
      <h2 className="step-title">
        <span style={{ 
          background: 'var(--text-accent)', 
          color: 'var(--bg-dark)', 
          width: '24px', 
          height: '24px', 
          display: 'inline-flex', 
          justifyContent: 'center', 
          alignItems: 'center', 
          borderRadius: '50%',
          fontSize: '0.9rem',
          fontWeight: 'bold'
        }}>1</span>
        Select Custom Matchup
      </h2>
      
      <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', fontSize: '0.9rem' }}>
        Choose two teams to see the AI-driven prediction for IPL 2026.
      </p>

      <div className="team-grid">
        {TEAMS.map((team) => {
          const isSelected = selectedTeams.includes(team.id);
          const isDisabled = !isSelected && selectedTeams.length >= 2;
          
          return (
            <button
              key={team.id}
              onClick={() => onSelectTeam(team.id)}
              disabled={isDisabled}
              className={`team-btn ${isSelected ? 'selected' : ''}`}
              style={{
                '--team-bg': team.bg,
                '--team-color': team.color,
                opacity: isDisabled ? 0.3 : 1
              }}
            >
              <div style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                background: team.color,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#fff',
                fontWeight: 'bold',
                boxShadow: isSelected ? `0 0 10px ${team.color}` : 'none'
              }}>
                {team.id}
              </div>
              <span style={{ fontSize: '0.8rem', textAlign: 'center' }}>{team.name}</span>
            </button>
          );
        })}
      </div>
      
      {selectedTeams.length === 2 && (
        <div className="animate-fade-in" style={{ marginTop: '2rem', textAlign: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem', fontSize: '1.5rem', fontWeight: 'bold' }}>
            <span style={{ color: TEAMS.find(t => t.id === selectedTeams[0])?.color }}>{selectedTeams[0]}</span>
            <span style={{ color: 'var(--text-secondary)' }}>VS</span>
            <span style={{ color: TEAMS.find(t => t.id === selectedTeams[1])?.color }}>{selectedTeams[1]}</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default MatchSelector;
