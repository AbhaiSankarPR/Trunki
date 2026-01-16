export const extractFeatures = (gameData) => {
  if (!gameData || gameData.length === 0) return null;

  const reactionTimes = gameData.map(d => d.reactionTime);
  const correctResponses = gameData.filter(d => d.correct);
  const incorrectResponses = gameData.filter(d => !d.correct);

  const avgReactionTime = reactionTimes.reduce((a,b)=>a+b,0)/reactionTimes.length;
  const minRT = Math.min(...reactionTimes);
  const maxRT = Math.max(...reactionTimes);
  const variance = reactionTimes.reduce((sum,rt)=>sum+Math.pow(rt-avgReactionTime,2),0)/reactionTimes.length;
  const stdDev = Math.sqrt(variance);
  const accuracy = correctResponses.length / gameData.length;
  const cv = stdDev / avgReactionTime;

  const firstThird = gameData.slice(0, Math.floor(gameData.length/3));
  const lastThird = gameData.slice(-Math.floor(gameData.length/3));
  const firstAvg = firstThird.reduce((sum,d)=>sum+d.reactionTime,0)/firstThird.length;
  const lastAvg = lastThird.reduce((sum,d)=>sum+d.reactionTime,0)/lastThird.length;
  const fatigueSlope = ((lastAvg - firstAvg)/firstAvg)*100;

  const impulsiveErrors = incorrectResponses.filter(r=>r.reactionTime<800).length;
  const impulsivityRate = impulsiveErrors/gameData.length;

  const performanceByDifficulty = {};
  gameData.forEach(round=>{
    const diff=round.difficulty;
    if(!performanceByDifficulty[diff]) performanceByDifficulty[diff]={correct:0,total:0,totalRT:0};
    performanceByDifficulty[diff].total++;
    performanceByDifficulty[diff].totalRT+=round.reactionTime;
    if(round.correct) performanceByDifficulty[diff].correct++;
  });
  const difficultyAccuracy = Object.keys(performanceByDifficulty).map(diff=>({
    level: parseInt(diff),
    accuracy: performanceByDifficulty[diff].correct/performanceByDifficulty[diff].total,
    avgRT: performanceByDifficulty[diff].totalRT/performanceByDifficulty[diff].total
  }));

  return {
    avgReactionTime,
    minReactionTime:minRT,
    maxReactionTime:maxRT,
    stdDevReactionTime:stdDev,
    coefficientOfVariation:cv,
    accuracy,
    fatigueSlope,
    impulsiveErrors,
    impulsivityRate,
    totalResponses:gameData.length,
    correctResponses:correctResponses.length,
    incorrectResponses:incorrectResponses.length,
    performanceByDifficulty:difficultyAccuracy
  };
};

export const normalizeFeatures = (features) => ({
  processingSpeed: Math.max(0, Math.min(100, 100-(features.avgReactionTime/30))),
  accuracy: features.accuracy*100,
  consistency: Math.max(0, 100-(features.coefficientOfVariation*100)),
  attention: Math.max(0, 100-Math.abs(features.fatigueSlope))
});
