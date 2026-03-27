import React from 'react';
import { MATCH_SCHEDULE } from '../utils/scheduleData';
import { ChevronRight, Calendar, MapPin, Clock, Lock } from 'lucide-react';
import { TEAMS } from '../utils/predictionEngine';
import CountdownTimer from './CountdownTimer';

const ScheduleCard = ({ match, isActive, onPredictClick }) => {
  const t1 = TEAMS.find(t => t.id === match.team1);
  const t2 = TEAMS.find(t => t.id === match.team2);

  return (
    <div className={`glass-panel schedule-card ${!isActive ? 'locked-card' : ''}`} style={{
       background: isActive ? 'var(--bg-card)' : 'var(--bg-locked)',
       borderColor: isActive ? 'var(--glass-border)' : 'rgba(255,255,255,0.05)',
       filter: isActive ? 'none' : 'grayscale(30%)',
       opacity: isActive ? 1 : 0.7
    }}>
      <div className="card-header">
        <div className="match-number" style={{ 
            background: isActive ? 'var(--gold-dark)' : 'rgba(255,255,255,0.1)',
            color: isActive ? '#000' : 'var(--text-secondary)'
        }}>
          Match {match.id}
        </div>
        {isActive ? (
          <button 
            className="predict-icon-btn" 
            onClick={() => onPredictClick(match)}
            title="Predict Match"
            style={{ borderColor: 'var(--gold-primary)', color: 'var(--gold-primary)' }}
          >
            <ChevronRight size={18} />
          </button>
        ) : (
          <Lock size={16} style={{ color: 'var(--text-secondary)' }} />
        )}
      </div>

      <div className="teams-row" style={{ opacity: isActive ? 1 : 0.6 }}>
        <div className="team-badge" style={{ '--t-color': isActive ? t1?.color : 'rgba(255,255,255,0.2)' }}>
          <span className="team-abbr">{match.team1}</span>
        </div>
        <span className="vs">VS</span>
        <div className="team-badge" style={{ '--t-color': isActive ? t2?.color : 'rgba(255,255,255,0.2)' }}>
          <span className="team-abbr">{match.team2}</span>
        </div>
      </div>

      <div className="match-details">
        <div className="detail-item">
          <Calendar size={14} style={{ color: isActive ? 'var(--gold-primary)' : 'inherit' }} /> <span>{match.date}</span>
        </div>
        <div className="detail-item">
          <Clock size={14} style={{ color: isActive ? 'var(--gold-primary)' : 'inherit' }} /> <span>{match.time}</span>
        </div>
        <div className="detail-item venue">
          <MapPin size={14} style={{ color: isActive ? 'var(--gold-primary)' : 'inherit' }} /> <span>{match.venue}</span>
        </div>
      </div>

      <div style={{ marginTop: '0.5rem', display: 'flex', justifyContent: 'center' }}>
        {isActive ? (
          <button className="btn-luxury" style={{ width: '100%', padding: '0.8rem' }} onClick={() => onPredictClick(match)}>
            PREDICT OUTCOME
          </button>
        ) : (
          <CountdownTimer targetDateStr={match.date} />
        )}
      </div>
    </div>
  );
};

const ScheduleGrid = ({ activeMatchId, onPredictClick }) => {
  return (
    <div className="schedule-container">
      <div className="schedule-grid">
        {MATCH_SCHEDULE.map(match => (
          <ScheduleCard 
            key={match.id} 
            match={match} 
            isActive={match.id === activeMatchId}
            onPredictClick={onPredictClick} 
          />
        ))}
      </div>
    </div>
  );
};

export default ScheduleGrid;
