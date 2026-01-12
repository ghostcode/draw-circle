import { useState, useEffect } from 'react';
import DrawCanvas from './components/DrawCanvas';
import ScoreDisplay from './components/ScoreDisplay';
import ScoreHistory from './components/ScoreHistory';
import Leaderboard from './components/Leaderboard';
import { saveScore, getScores, getBestScore } from './utils/storage';
import { type ScoreRecord } from './types';
import './App.css';

function App() {
  const [currentScore, setCurrentScore] = useState<number | null>(null);
  const [bestScore, setBestScore] = useState<number>(0);
  const [scoreHistory, setScoreHistory] = useState<ScoreRecord[]>([]);
  const [activeTab, setActiveTab] = useState<'history' | 'leaderboard'>('history');

  useEffect(() => {
    loadScores();
  }, []);

  const loadScores = () => {
    const scores = getScores();
    setScoreHistory(scores);
    setBestScore(getBestScore());
  };

  const handleScoreCalculated = (score: number) => {
    setCurrentScore(score);
    saveScore(score);
    loadScores();
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>画个完美的圆</h1>
        <p className="subtitle">用鼠标或手指画一个圆，看看你能得多少分！</p>
      </header>

      <main className="app-main">
        <div className="left-panel">
          <DrawCanvas onScoreCalculated={handleScoreCalculated} />
          <div className="instructions">
            <p>💡 提示：</p>
            <ul>
              <li>画一个接近完美的圆形</li>
              <li>大小适中（参考虚线圆）</li>
              <li>尽量让起点和终点重合</li>
            </ul>
          </div>
        </div>

        <div className="right-panel">
          <ScoreDisplay score={currentScore} bestScore={bestScore} />

          <div className="tabs">
            <button
              className={`tab ${activeTab === 'history' ? 'active' : ''}`}
              onClick={() => setActiveTab('history')}
            >
              历史记录
            </button>
            <button
              className={`tab ${activeTab === 'leaderboard' ? 'active' : ''}`}
              onClick={() => setActiveTab('leaderboard')}
            >
              排行榜
            </button>
          </div>

          <div className="tab-content">
            {activeTab === 'history' ? (
              <ScoreHistory history={scoreHistory} />
            ) : (
              <Leaderboard records={scoreHistory} />
            )}
          </div>
        </div>
      </main>

      <footer className="app-footer">
        <p>尝试画出完美的圆，挑战最高分！</p>
      </footer>
    </div>
  );
}

export default App;
