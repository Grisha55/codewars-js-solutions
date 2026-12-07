function leaderB(user, user_score, your_score) {
  if (your_score > user_score) return "Winning!";
  if (your_score === user_score) return "Only need one!";

  const beta = Math.floor((user_score - your_score) / 3);
  const cata8 = user_score - (your_score + beta * 3);

  if (beta + cata8 > 1000)
    return `To beat ${user}'s score, I must complete ${beta} Beta kata and ${cata8} 8kyu kata. Dammit!`;

  return `To beat ${user}'s score, I must complete ${beta} Beta kata and ${cata8} 8kyu kata.`;
}
