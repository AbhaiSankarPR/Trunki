import React, { useState } from 'react';

const ADHDTest = ({ childId, onComplete }) => {
  const [phase, setPhase] = useState('intro');
  const [targetVisible, setTargetVisible] = useState(false);
  const [responses, setResponses] = useState([]);
  const [trial, setTrial] = useState(0);
  const [showTime, setShowTime] = useState(null);

  const totalTrials = 10;

  const startTest = () => {
    setPhase('testing');
    nextTrial();
  };

  const nextTrial = () => {
    const delay = 1000 + Math.random() * 2000;

    setTimeout(() => {
      setTargetVisible(true);
      setShowTime(Date.now());
    }, delay);
  };

  const handleClick = () => {
    if (phase !== 'testing') return;

    if (targetVisible) {
      const reactionTime = Date.now() - showTime;
      setResponses(prev => [...prev, { correct: true, reactionTime }]);
      setTargetVisible(false);

      if (trial < totalTrials - 1) {
        setTrial(prev => prev + 1);
        nextTrial();
      } else {
        finishTest();
      }
    } else {
      setResponses(prev => [...prev, { correct: false, premature: true }]);
    }
  };

  const finishTest = () => {
    const validResponses = responses.filter(r => r.correct);
    const avgReactionTime = validResponses.length
      ? validResponses.reduce((sum, r) => sum + r.reactionTime, 0) / validResponses.length
      : 0;

    const prematureClicks = responses.filter(r => r.premature).length;

    onComplete({
      avgReactionTime,
      prematureClicks,
      consistency: calculateConsistency(validResponses)
    });
  };

  const calculateConsistency = (responses) => {
    if (responses.length < 2) return 100;
    const times = responses.map(r => r.reactionTime);
    const avg = times.reduce((a, b) => a + b) / times.length;
    const variance = times.reduce((sum, t) => sum + Math.pow(t - avg, 2), 0) / times.length;
    return 100 - Math.min(Math.sqrt(variance) / 10, 100);
  };

  if (phase === 'intro') {
    return (
      <div className="adhd-test intro">
        <h2>Quick Click Game ⚡</h2>
        <p>Click the star as soon as you see it!</p>
        <button onClick={startTest}>Start Game</button>
      </div>
    );
  }

  return (
    <div className="adhd-test">
      <h3>Trial {trial + 1} of {totalTrials}</h3>
      <div className="click-area" onClick={handleClick} style={{ cursor: 'pointer', fontSize: '2rem', margin: '20px' }}>
        {targetVisible ? '⭐' : 'Wait for it...'}
      </div>
      <p>Click the star as quickly as you can when it appears!</p>
    </div>
  );
};

export default ADHDTest;
