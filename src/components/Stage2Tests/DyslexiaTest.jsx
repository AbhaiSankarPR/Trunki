import React, { useState } from 'react';

const DyslexiaTest = ({ childId, onComplete }) => {
  const [phase, setPhase] = useState('intro');
  const [currentWord, setCurrentWord] = useState(0);
  const [responses, setResponses] = useState([]);
  const [startTime, setStartTime] = useState(null);

  const nonsenseWords = [
    { word: 'blop', options: ['blop', 'blob', 'bop', 'plop'] },
    { word: 'flig', options: ['flig', 'flip', 'flag', 'fig'] },
    { word: 'trug', options: ['trug', 'rug', 'true', 'tug'] },
    { word: 'splin', options: ['splin', 'spin', 'split', 'slin'] },
    { word: 'crof', options: ['crof', 'crop', 'croft', 'prof'] }
  ];

  const startTest = () => {
    setPhase('testing');
    setStartTime(Date.now());
  };

  const handleWordSelect = (selected) => {
    const correct = nonsenseWords[currentWord];
    const reactionTime = Date.now() - startTime;

    setResponses(prev => [
      ...prev,
      {
        word: correct.word,
        selected,
        correct: selected === correct.word,
        reactionTime
      }
    ]);

    if (currentWord < nonsenseWords.length - 1) {
      setCurrentWord(prev => prev + 1);
      setStartTime(Date.now());
    } else {
      finishTest([
        ...responses,
        {
          word: correct.word,
          selected,
          correct: selected === correct.word,
          reactionTime
        }
      ]);
    }
  };

  const finishTest = (finalResponses) => {
    const accuracy = finalResponses.filter(r => r.correct).length / finalResponses.length;
    const avgTime = finalResponses.reduce((sum, r) => sum + r.reactionTime, 0) / finalResponses.length;

    onComplete({
      accuracy,
      avgReactionTime: avgTime,
      responses: finalResponses
    });
  };

  if (phase === 'intro') {
    return (
      <div className="dyslexia-test intro">
        <h2>Word Matching Game 📖</h2>
        <p>Listen and find the matching word!</p>
        <button onClick={startTest}>Start Game</button>
      </div>
    );
  }

  const current = nonsenseWords[currentWord];

  return (
    <div className="dyslexia-test">
      <h3>Find this word: <strong>{current.word}</strong></h3>
      <div className="options">
        {current.options.map((option, idx) => (
          <button
            key={idx}
            className="word-option"
            onClick={() => handleWordSelect(option)}
          >
            {option}
          </button>
        ))}
      </div>
      <p>Word {currentWord + 1} of {nonsenseWords.length}</p>
    </div>
  );
};

export default DyslexiaTest;
