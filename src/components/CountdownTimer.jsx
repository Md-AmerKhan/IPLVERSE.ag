import React, { useState, useEffect } from 'react';
import { Lock, Clock } from 'lucide-react';

const CountdownTimer = ({ targetDateStr }) => {
  // Parse something like "Mar 28 (Sat)" to a fake target future date relative to today
  const [timeLeft, setTimeLeft] = useState({ hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    // Generate a fixed random offset based on the string so it looks real but remains static per match
    let seed = 0;
    for (let i=0; i < targetDateStr.length; i++) {
        seed += targetDateStr.charCodeAt(i);
    }
    
    // Set a target time anywhere from 2 hours to 48 hours in the future
    let totalSeconds = (seed * 123) % 172800; 

    // Fake countdown tick
    const timer = setInterval(() => {
      totalSeconds -= 1;
      if (totalSeconds < 0) totalSeconds = 0;
      
      setTimeLeft({
        hours: Math.floor(totalSeconds / 3600),
        minutes: Math.floor((totalSeconds % 3600) / 60),
        seconds: totalSeconds % 60
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDateStr]);

  const pad = (num) => String(num).padStart(2, '0');

  return (
    <div style={{ 
      display: 'inline-flex', 
      alignItems: 'center', 
      gap: '0.5rem',
      background: 'rgba(0,0,0,0.6)',
      padding: '0.5rem 1rem',
      borderRadius: '30px',
      border: '1px solid rgba(255,255,255,0.1)',
      color: 'var(--text-secondary)',
      fontSize: '0.85rem',
      fontWeight: '600',
      letterSpacing: '1px'
    }}>
      <Lock size={14} style={{ color: 'var(--text-neon)' }} />
      <span>{pad(timeLeft.hours)}h : {pad(timeLeft.minutes)}m : {pad(timeLeft.seconds)}s</span>
    </div>
  );
};

export default CountdownTimer;
