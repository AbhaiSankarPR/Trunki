import React, { useState } from 'react';
import WelcomeScreen from './components/WelcomeScreen';
import Stage1Game from './components/Stage1Game';
import Stage2Tests from './components/Stage2Tests';
import ParentReport from './components/ParentReport';
import './App.css';

function App() {
  const [stage, setStage] = useState('welcome');
  const [stage1Results, setStage1Results] = useState(null);
  const [stage2Results, setStage2Results] = useState(null);

  const [childId] = useState(
    () => `child_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
  );

  const handleStage1Complete = (results) => {
    setStage1Results(results);

    if (results.riskLevel === 'low') {
      setStage('report');
    } else {
      setStage('stage2');
    }
  };

  const handleStage2Complete = (results) => {
    setStage2Results(results);
    setStage('report');
  };

  const resetSystem = () => {
    setStage('welcome');
    setStage1Results(null);
    setStage2Results(null);
  };

  return (
    <div className="app-container">
      {stage === 'welcome' && (
        <WelcomeScreen onStart={() => setStage('stage1')} />
      )}

      {stage === 'stage1' && (
        <Stage1Game
          childId={childId}
          onComplete={handleStage1Complete}
        />
      )}

      {stage === 'stage2' && (
        <Stage2Tests
          childId={childId}
          stage1Results={stage1Results}
          onComplete={handleStage2Complete}
        />
      )}

      {stage === 'report' && (
        <ParentReport
          childId={childId}
          stage1Results={stage1Results}
          stage2Results={stage2Results}
          onRestart={resetSystem}
        />
      )}
    </div>
  );
}

export default App;
