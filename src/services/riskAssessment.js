import { extractFeatures, normalizeFeatures } from './featureExtraction';

export const assessStage1Risk = (gameData) => {
  const features = extractFeatures(gameData);
  if(!features) return {
    riskLevel:'unknown', riskScore:0, indicators:['Insufficient data'], scores:{}, recommendedTests:[]
  };

  let riskScore=0, indicators=[], recommendedTests=[];

  if(features.avgReactionTime>1500){riskScore+=2; indicators.push('Slow processing speed'); recommendedTests.push('dyslexia','dyscalculia');}
  if(features.coefficientOfVariation>0.5){riskScore+=2; indicators.push('High response variability'); recommendedTests.push('adhd');}
  if(features.accuracy<0.7){riskScore+=3; indicators.push('Low accuracy'); recommendedTests.push('dyslexia','dyscalculia');}
  if(Math.abs(features.fatigueSlope)>30){riskScore+=2; indicators.push('Performance change over time'); recommendedTests.push('adhd');}
  if(features.impulsivityRate>0.15){riskScore+=2; indicators.push('Rapid incorrect responses'); recommendedTests.push('adhd');}

  const diffPerf = features.performanceByDifficulty;
  if(diffPerf.length>1){
    const drop = diffPerf[0].accuracy-diffPerf[diffPerf.length-1].accuracy;
    if(drop>0.3){riskScore+=2; indicators.push('Difficulty with complexity'); recommendedTests.push('dyslexia','dyscalculia');}
  }

  let riskLevel = riskScore===0?'low':riskScore<=4?'moderate':'high';
  const uniqueTests=[...new Set(recommendedTests)];
  const scores=normalizeFeatures(features);

  return { riskLevel, riskScore, indicators, scores, recommendedTests:uniqueTests, rawFeatures:features };
};

export const assessStage2Combined = (stage1Results, stage2Results) => {
  const combinedRisk={...stage1Results};
  Object.entries(stage2Results).forEach(([test,results])=>{
    if(results.accuracy<0.6){
      combinedRisk.indicators.push(`${test} assessment shows concern`);
      if(combinedRisk.riskLevel==='low') combinedRisk.riskLevel='moderate';
      if(combinedRisk.riskLevel==='moderate' && results.accuracy<0.5) combinedRisk.riskLevel='high';
    }
  });
  return combinedRisk;
};
