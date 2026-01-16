import React, { useState, useEffect } from 'react';
import { Timer, Star } from 'lucide-react';
import { collectInteractionData } from '../utils/dataCollection';
import { assessStage1Risk } from '../services/riskAssessment';

const Stage1Game = ({ childId, onComplete }) => {
  const [gameState, setGameState] = useState('instructions');
  const [currentRound, setCurrentRound] = useState(0);
  const [score, setScore] = useState(0);
  const [targetSymbol, setTargetSymbol] = useState('');
  const [options, setOptions] = useState([]);
  const [correctAnswer, setCorrectAnswer] = useState('');
  const [difficulty, setDifficulty] = useState(1);
  const [roundStartTime, setRoundStartTime] = useState(null);
  const [gameData, setGameData] = useState([]);
  const [timeLeft, setTimeLeft] = useState(90);

  const symbolPairs = [
    ['★', '1'], ['●', '2'], ['■', '3'], ['▲', '4'],
    ['♦', '5'], ['♥', '6'], ['♣', '7'], ['♠', '8']
  ];

  const totalRounds = 15;

  useEffect(() => {
    if (gameState === 'playing') {
      const timer = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            finishGame();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [gameState]);

  const generateRound = (diff) => {
    const numOptions = Math.min(4 + diff, 6);
    const correctPair = symbolPairs[Math.floor(Math.random() * symbolPairs.length)];
    const target = Math.random() > 0.5 ? correctPair[0] : correctPair[1];
    const correct = target === correctPair[0] ? correctPair[1] : correctPair[0];

    const opts = [correct];
    const used = new Set([correctPair.toString()]);

    while (opts.length < numOptions) {
      const randomPair = symbolPairs[Math.floor(Math.random() * symbolPairs.length)];
      if (!used.has(randomPair.toString())) {
        const wrong = target === correctPair[0] ? randomPair[1] : randomPair[0];
        if (!opts.includes(wrong)) {
          opts.push(wrong);
          used.add(randomPair.toString());
        }
      }
    }

    setTargetSymbol(target);
    setOptions(opts.sort(() => Math.random() - 0.5));
    setCorrectAnswer(correct);
    setRoundStartTime(Date.now());
  };

  const startGame = () => {
    setGameState('playing');
    setCurrentRound(0);
    setScore(0);
    setDifficulty(1);
    setTimeLeft(90);
    setGameData([]);
    generateRound(1);
  };

  const handleAnswer = (selected) => {
    const reactionTime = Date.now() - roundStartTime;
    const isCorrect = selected === correctAnswer;

    const roundData = collectInteractionData({
      childId,
      round: currentRound + 1,
      targetSymbol,
      selectedSymbol: selected,
      correctSymbol: correctAnswer,
      reactionTime,
      correct: isCorrect,
      difficulty,
      timestamp: Date.now()
    });

    setGameData(prev => [...prev, roundData]);

    if (isCorrect) setScore(prev => prev + 1);

    const newRound = currentRound + 1;

    if (newRound >= totalRounds) {
      finishGame([...gameData, roundData]);
    } else {
      setCurrentRound(newRound);
      setTimeout(() => {
        if (newRound % 5 === 0 && difficulty < 3) {
          setDifficulty(prev => prev + 1);
          generateRound(difficulty + 1);
        } else {
          generateRound(difficulty);
        }
      }, 300);
    }
  };

  const finishGame = (data = gameData) => {
    const results = assessStage1Risk(data);
    setGameState('complete');
    setTimeout(() => onComplete(results), 2000);
  };

  // ===== RENDERING =====
  if (gameState === 'instructions') {
    return (
      <div className="flex flex-col items-center justify-center p-8 bg-white rounded-3xl shadow-xl max-w-lg mx-auto mt-16">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">How to Play 🎯</h2>
        <ol className="space-y-4 text-gray-600 text-lg">
          <li className="flex items-center gap-2"><Star className="text-yellow-400"/> Look at the symbol at the top</li>
          <li>Find its matching number or symbol (e.g., ● → 1)</li>
          <li>Click as fast as you can! 👆</li>
        </ol>
        <button 
          onClick={startGame} 
          className="mt-8 px-8 py-4 bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-semibold rounded-xl shadow hover:scale-105 transition-transform"
        >
          Ready! Let's Go 🚀
        </button>
      </div>
    );
  }

  if (gameState === 'playing') {
    return (
      <div className="flex flex-col items-center justify-center p-6 bg-white rounded-3xl shadow-xl max-w-2xl mx-auto mt-12 space-y-8">
        <div className="flex justify-between w-full text-gray-700 font-semibold text-lg md:text-xl">
          <div>Score: <span className="text-indigo-600">{score}</span></div>
          <div className="flex items-center gap-1"><Timer className="w-5 h-5 text-yellow-400"/> {timeLeft}s</div>
          <div>Round {currentRound + 1}/{totalRounds}</div>
        </div>

        <div className="text-center">
          <div className="text-gray-500 mb-3">Find the match for:</div>
          <div className="text-6xl md:text-8xl font-bold text-indigo-600 p-6 bg-gray-100 rounded-2xl inline-block">{targetSymbol}</div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 w-full max-w-md">
          {options.map((option, idx) => (
            <button
              key={idx}
              onClick={() => handleAnswer(option)}
              className="text-4xl md:text-5xl p-6 bg-white rounded-xl shadow hover:bg-indigo-50 hover:scale-105 transition transform border-2 border-gray-200"
            >
              {option}
            </button>
          ))}
        </div>

        <div className="flex gap-3 justify-center mt-6">
          {[1,2,3].map(level => (
            <span key={level} className={`w-4 h-4 rounded-full transition-transform ${level <= difficulty ? 'bg-indigo-600 scale-125' : 'bg-gray-300'}`}></span>
          ))}
        </div>
      </div>
    );
  }

  if (gameState === 'complete') {
    return (
      <div className="flex flex-col items-center justify-center p-8 bg-white rounded-3xl shadow-xl max-w-lg mx-auto mt-16 space-y-6 animate-fadeIn">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800">Great Job! 🎉</h2>
        <p className="text-gray-600 text-lg">You scored <span className="text-indigo-600">{score}</span> out of {totalRounds}!</p>
        <p className="text-gray-400 text-sm">Preparing your results...</p>
      </div>
    );
  }

  return null;
};

export default Stage1Game;
