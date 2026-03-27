export const TEAMS = [
  { id: 'CSK', name: 'Chennai Super Kings', color: 'var(--csk-primary)', bg: 'var(--csk-bg)',
    batters: ['R. Gaikwad', 'MS Dhoni', 'S. Samson', 'D. Brevis', 'S. Dube', 'M. Short'],
    bowlers: ['K. Ahmed', 'N. Ahmad', 'M. Choudhary', 'A. Hosein', 'M. Henry', 'R. Chahar', 'S. Dube']
  },
  { id: 'MI', name: 'Mumbai Indians', color: 'var(--mi-primary)', bg: 'var(--mi-bg)',
    batters: ['R. Sharma', 'S. Yadav', 'T. Varma', 'Q. de Kock', 'H. Pandya', 'W. Jacks'],
    bowlers: ['J. Bumrah', 'T. Boult', 'D. Chahar', 'H. Pandya', 'S. Thakur', 'M. Markande']
  },
  { id: 'RCB', name: 'Royal Challengers Bangalore', color: 'var(--rcb-primary)', bg: 'var(--rcb-bg)',
    batters: ['V. Kohli', 'P. Salt', 'J. Sharma', 'R. Patidar', 'T. David', 'V. Iyer'],
    bowlers: ['B. Kumar', 'J. Hazlewood', 'Y. Dayal', 'K. Pandya', 'R. Shepherd', 'N. Thushara']
  },
  { id: 'KKR', name: 'Kolkata Knight Riders', color: 'var(--kkr-primary)', bg: 'var(--kkr-bg)',
    batters: ['R. Singh', 'A. Rahane', 'S. Narine', 'F. Allen', 'R. Ravindra'],
    bowlers: ['V. Chakravarthy', 'M. Pathirana', 'M. Starc', 'U. Malik', 'S. Narine', 'C. Green']
  },
  { id: 'SRH', name: 'Sunrisers Hyderabad', color: 'var(--srh-primary)', bg: 'var(--srh-bg)',
    batters: ['T. Head', 'A. Sharma', 'H. Klaasen', 'I. Kishan', 'L. Livingstone', 'N.K. Reddy'],
    bowlers: ['P. Cummins', 'H. Patel', 'J. Unadkat', 'S. Mavi', 'B. Carse']
  },
  { id: 'RR', name: 'Rajasthan Royals', color: 'var(--rr-primary)', bg: 'var(--rr-bg)',
    batters: ['Y. Jaiswal', 'D. Jurel', 'S. Hetmyer', 'R. Parag', 'R. Jadeja', 'D. Shanaka'],
    bowlers: ['J. Archer', 'R. Bishnoi', 'T. Deshpande', 'R. Jadeja', 'N. Burger']
  },
  { id: 'DC', name: 'Delhi Capitals', color: 'var(--dc-primary)', bg: 'var(--dc-bg)',
    batters: ['KL Rahul', 'T. Stubbs', 'D. Miller', 'P. Shaw', 'A. Patel', 'N. Rana'],
    bowlers: ['M. Starc', 'K. Yadav', 'T. Natarajan', 'M. Kumar', 'L. Ngidi', 'A. Patel']
  },
  { id: 'PBKS', name: 'Punjab Kings', color: 'var(--pbks-primary)', bg: 'var(--pbks-bg)',
    batters: ['S. Iyer', 'P. Singh', 'S. Singh', 'M. Stoinis', 'J. Bairstow'],
    bowlers: ['A. Singh', 'Y. Chahal', 'L. Ferguson', 'M. Jansen', 'H. Brar']
  },
  { id: 'GT', name: 'Gujarat Titans', color: 'var(--gt-primary)', bg: 'var(--gt-bg)',
    batters: ['S. Gill', 'S. Sudharsan', 'J. Buttler', 'G. Phillips', 'W. Sundar'],
    bowlers: ['R. Khan', 'M. Siraj', 'K. Rabada', 'P. Krishna', 'I. Sharma']
  },
  { id: 'LSG', name: 'Lucknow Super Giants', color: 'var(--lsg-primary)', bg: 'var(--lsg-bg)',
    batters: ['R. Pant', 'N. Pooran', 'J. Inglis', 'M. Marsh', 'A. Badoni'],
    bowlers: ['M. Shami', 'A. Khan', 'M. Yadav', 'A. Nortje', 'W. Hasaranga']
  }
];

// Seeded random number generator
function hashStrings(str1, str2) {
  const combined = [str1, str2].sort().join('-');
  let hash = 0;
  for (let i = 0; i < combined.length; i++) {
    const char = combined.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash;
  }
  return Math.abs(hash);
}

export function generatePrediction(team1Id, team2Id, scheduledVenue = null) {
  if (!team1Id || !team2Id || team1Id === team2Id) return null;

  const team1 = TEAMS.find(t => t.id === team1Id);
  const team2 = TEAMS.find(t => t.id === team2Id);
  
  const seed = hashStrings(team1Id, team2Id);
  
  let t1Prob = 40 + (seed % 21); 
  let t2Prob = 100 - t1Prob;

  const reasons = [];
  
  // Reason 1: H2H
  const h2hWinner = (seed % 2 === 0) ? team1 : team2;
  const h2hLoser = h2hWinner === team1 ? team2 : team1;
  const h2hWins = 10 + (seed % 8);
  const h2hLosses = h2hWins - 2 - (seed % 4);
  
  reasons.push({
    title: "Head-to-Head Dominance",
    desc: `${h2hWinner.id} leads the historic matchups against ${h2hLoser.id} mostly appearing completely dominant (${h2hWins}-${h2hLosses}).`,
    favorTeamId: h2hWinner.id,
    iconType: 'history'
  });

  if (h2hWinner === team1) t1Prob += 5; else t2Prob += 5;

  // Reason 2: Form
  const formWinner = (seed % 3 === 0) ? team2 : team1;
  reasons.push({
    title: "Current Team Form",
    desc: `${formWinner.id} has won their last ${3 + (seed % 3)} matches consecutively, showing immense batting depth and bowling precision.`,
    favorTeamId: formWinner.id,
    iconType: 'trending-up'
  });

  if (formWinner === team1) t1Prob += 8; else t2Prob += 8;

  // Reason 3: Key Player
  const keyPlayerWinner = (seed % 7 > 3) ? team1 : team2;
  const keyPlayerName = keyPlayerWinner.batters[seed % keyPlayerWinner.batters.length];
  reasons.push({
    title: "Key Matchups & Form",
    desc: `The middle overs will be heavily influenced by ${keyPlayerName}'s recent exceptional strike rate against spin.`,
    favorTeamId: keyPlayerWinner.id,
    iconType: 'star'
  });
  
  if (keyPlayerWinner === team1) t1Prob += 4; else t2Prob += 4;

  // Reason 4: Pitch Conditions
  const pitchWinner = (seed % 5 > 2) ? team1 : team2;
  // Use actual venue if provided, or default to a generic "Neutral Venue"
  const venueStr = scheduledVenue || "Neutral Venue";
  
  reasons.push({
    title: `Pitch Conditions at ${venueStr.split(',')[0]}`,
    desc: `The surface characteristics heavily favor the bowling attack of ${pitchWinner.id}, giving them a crucial edge.`,
    favorTeamId: pitchWinner.id,
    iconType: 'map-pin'
  });
  
  if (pitchWinner === team1) t1Prob += 5; else t2Prob += 5;
  
  const total = t1Prob + t2Prob;
  const t1FinalPercentage = Math.round((t1Prob / total) * 100);
  const t2FinalPercentage = 100 - t1FinalPercentage;

  const winner = t1FinalPercentage > t2FinalPercentage ? team1 : team2;
  const loser = winner === team1 ? team2 : team1;

  // Top Players chosen exclusively from actual team rosters
  const topScorerTeam = (seed % 3 === 0) ? loser : winner;
  const topScorer = {
      name: topScorerTeam.batters[seed % topScorerTeam.batters.length],
      team: topScorerTeam,
      predictedRuns: 50 + (seed % 60)
  };
  
  const topBowler = {
      name: winner.bowlers[seed % winner.bowlers.length],
      team: winner,
      predictedWickets: 2 + (seed % 4)
  };

  return {
    winner,
    probabilities: {
      [team1.id]: t1FinalPercentage,
      [team2.id]: t2FinalPercentage
    },
    reasons,
    stadium: venueStr,
    topScorer,
    topBowler
  };
}
