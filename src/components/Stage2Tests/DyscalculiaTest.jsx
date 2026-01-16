import React, { useState } from 'react';

const DyscalculiaTest = ({ childId, onComplete }) => {
  const [phase, setPhase] = useState('intro');
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [responses, setResponses] = useState([]);
  const [startTime, setStartTime] = useState(null);

  const questions = [
    { type: 'quantity', dots1: 5, dots2: 8, correct: 'right' },
    { type: 'quantity', dots1: 12, dots2: 7, correct: 'left' },
    { type: 'number', num1: 15, num2: 21, correct: 'right' },
    { type: 'number', num1: 34, num2: 29, correct: 'left' },
    { type: 'pattern', sequence: [2, 4, 6, 8], next: 10, options: [9, 10, 11, 12] }
  ];

  const startTest = () => {
    setPhase('testing');
    setStartTime(Date.now());
  };

  const handleAnswer = (answer) => {
    const current = questions[currentQuestion];
    const reactionTime = Date.now() - startTime;

    const isCorrect =
      current.type === 'pattern'
        ? answer === current.next
        : answer === current.correct;

    setResponses(prev => [
      ...prev,
      {
        question: currentQuestion,
        type: current.type,
        answer,
        correct: isCorrect,
        reactionTime
      }
    ]);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
      setStartTime(Date.now());
    } else {
      finishTest();
    }
  };

  const finishTest = () => {
    const accuracy = responses.filter(r => r.correct).length / responses.length;
    const avgTime =
      responses.reduce((sum, r) => sum + r.reactionTime, 0) / responses.length;

    onComplete({ accuracy, avgReactionTime: avgTime, responses });
  };

  if (phase === 'intro') {
    return (
      <div className="dyscalculia-test intro">
        <h2>Number Game 🔢</h2>
        <p>Compare quantities and find patterns!</p>
        <button onClick={startTest}>Start Game</button>
      </div>
    );
  }

  const current = questions[currentQuestion];

  return (
    <div className="dyscalculia-test">
      {current.type === 'quantity' && (
        <div className="quantity-question">
          <h3>Which side has more?</h3>
          <div className="options">
            <button
              className="quantity-option"
              onClick={() => handleAnswer('left')}
            >
              {'●'.repeat(current.dots1)}
            </button>
            <button
              className="quantity-option"
              onClick={() => handleAnswer('right')}
            >
              {'●'.repeat(current.dots2)}
            </button>
          </div>
        </div>
      )}

      {current.type === 'number' && (
        <div className="number-question">
          <h3>Which number is bigger?</h3>
          <div className="options">
            <button
              className="number-option"
              onClick={() => handleAnswer('left')}
            >
              {current.num1}
            </button>
            <button
              className="number-option"
              onClick={() => handleAnswer('right')}
            >
              {current.num2}
            </button>
          </div>
        </div>
      )}

      {current.type === 'pattern' && (
        <div className="pattern-question">
          <h3>What number comes next?</h3>
          <p>{current.sequence.join(' → ')} → ?</p>
          <div className="options">
            {current.options.map(opt => (
              <button
                key={opt}
                className="pattern-option"
                onClick={() => handleAnswer(opt)}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>
      )}

      <p>
        Question {currentQuestion + 1} of {questions.length}
      </p>
    </div>
  );
};

export default DyscalculiaTest;
