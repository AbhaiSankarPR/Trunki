import React, { useState, useEffect } from 'react';
import DyslexiaTest from './Stage2Tests/DyslexiaTest';
import ADHDTest from './Stage2Tests/ADHDTest';
import DyscalculiaTest from './Stage2Tests/DyscalculiaTest';

const Stage2Tests = ({ childId, stage1Results, onComplete }) => {
  const [currentTest, setCurrentTest] = useState(0);
  const [testResults, setTestResults] = useState({});

  const requiredTests = stage1Results.recommendedTests || [];

  // Ensure we call onComplete once if no tests are required
  useEffect(() => {
    if (requiredTests.length === 0) {
      onComplete({});
    }
  }, [requiredTests, onComplete]);

  const handleTestComplete = (testName, results) => {
    const newResults = { ...testResults, [testName]: results };
    setTestResults(newResults);

    if (currentTest < requiredTests.length - 1) {
      setCurrentTest(prev => prev + 1);
    } else {
      onComplete(newResults);
    }
  };

  if (requiredTests.length === 0) {
    return null;
  }

  const currentTestName = requiredTests[currentTest];

  return (
    <div className="stage2-tests">
      <header>
        <h2>Fun Activities! 🎨</h2>
        <p>
          Activity {currentTest + 1} of {requiredTests.length}
        </p>
      </header>

      <div className="test-container">
        {currentTestName === 'dyslexia' && (
          <DyslexiaTest
            childId={childId}
            onComplete={(results) => handleTestComplete('dyslexia', results)}
          />
        )}

        {currentTestName === 'adhd' && (
          <ADHDTest
            childId={childId}
            onComplete={(results) => handleTestComplete('adhd', results)}
          />
        )}

        {currentTestName === 'dyscalculia' && (
          <DyscalculiaTest
            childId={childId}
            onComplete={(results) => handleTestComplete('dyscalculia', results)}
          />
        )}
      </div>
    </div>
  );
};

export default Stage2Tests;
