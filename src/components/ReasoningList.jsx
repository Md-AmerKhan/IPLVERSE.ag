import React from 'react';
import { TEAMS } from '../utils/predictionEngine';
import { History, TrendingUp, Star, MapPin } from 'lucide-react';

const ReasonIcon = ({ type }) => {
  switch (type) {
    case 'history': return <History size={20} />;
    case 'trending-up': return <TrendingUp size={20} />;
    case 'star': return <Star size={20} />;
    case 'map-pin': return <MapPin size={20} />;
    default: return <Star size={20} />;
  }
};

const ReasoningList = ({ reasons }) => {
  return (
    <div className="reasoning-list animate-fade-in" style={{ animationDelay: '0.3s', animationFillMode: 'both' }}>
      <h4 style={{ marginBottom: '1rem', color: 'var(--text-secondary)', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '0.5rem' }}>
        Crucial Factors (Why?)
      </h4>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {reasons.map((reason, idx) => {
          const teamColor = TEAMS.find(t => t.id === reason.favorTeamId)?.color || 'var(--text-accent)';
          
          return (
            <div key={idx} className="reason-item" style={{ '--reason-color': teamColor }}>
              <div className="reason-icon">
                <ReasonIcon type={reason.iconType} />
              </div>
              <div>
                <strong style={{ color: teamColor, display: 'block', marginBottom: '0.2rem', fontSize: '0.95rem' }}>
                  {reason.title}
                </strong>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: '1.4', display: 'block' }}>
                  {reason.desc}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ReasoningList;
