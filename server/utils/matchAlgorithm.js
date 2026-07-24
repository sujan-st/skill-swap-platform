/**
 * Peer-to-Peer Skill Matching Algorithm
 * Calculates compatibility score between target user and candidate users
 */

const calculateMatchScore = (currentUser, candidate) => {
  if (!currentUser || !candidate || currentUser._id.toString() === candidate._id.toString()) {
    return 0;
  }

  let score = 0;

  // 1. Skill Overlap (Max 50 points)
  // Direct reciprocal match: User A teaches what User B wants to learn & vice versa
  const userTeachNames = (currentUser.skillsToTeach || []).map(s => s.skillName.toLowerCase());
  const userLearnNames = (currentUser.skillsToLearn || []).map(s => s.skillName.toLowerCase());
  
  const candTeachNames = (candidate.skillsToTeach || []).map(s => s.skillName.toLowerCase());
  const candLearnNames = (candidate.skillsToLearn || []).map(s => s.skillName.toLowerCase());

  let matchDirect1 = userTeachNames.some(s => candLearnNames.includes(s));
  let matchDirect2 = candTeachNames.some(s => userLearnNames.includes(s));

  if (matchDirect1 && matchDirect2) {
    score += 50; // Perfect mutual exchange match!
  } else if (matchDirect1 || matchDirect2) {
    score += 30; // One-way match
  }

  // 2. Experience Level Alignment (Max 20 points)
  let levelScore = 10;
  if (candidate.stats && candidate.stats.averageRating >= 4.5) {
    levelScore += 10;
  }
  score += levelScore;

  // 3. Language Compatibility (Max 15 points)
  const userLangs = (currentUser.languages || ['English']).map(l => l.toLowerCase());
  const candLangs = (candidate.languages || ['English']).map(l => l.toLowerCase());
  const commonLangs = userLangs.filter(l => candLangs.includes(l));
  if (commonLangs.length > 0) {
    score += 15;
  } else {
    score += 5;
  }

  // 4. Availability Alignment (Max 15 points)
  const userDays = currentUser.availability?.days || [];
  const candDays = candidate.availability?.days || [];
  const commonDays = userDays.filter(d => candDays.includes(d));
  
  if (commonDays.length >= 2) {
    score += 15;
  } else if (commonDays.length === 1) {
    score += 8;
  } else {
    score += 4;
  }

  // Return clamped percentage between 20% and 99%
  return Math.min(Math.max(Math.round(score), 25), 99);
};

module.exports = { calculateMatchScore };
