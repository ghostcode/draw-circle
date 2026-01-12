interface ScoreDisplayProps {
  score: number | null;
  bestScore: number;
}

export default function ScoreDisplay({ score, bestScore }: ScoreDisplayProps) {
  return (
    <div className="score-display">
      <div className="current-score">
        <h2>当前得分</h2>
        <div className="score-value">
          {score !== null ? score : '-'}
        </div>
        {score !== null && (
          <div className="score-label">
            {score >= 90
              ? '完美！'
              : score >= 75
              ? '很好！'
              : score >= 60
              ? '不错！'
              : score >= 40
              ? '继续努力！'
              : '再试一次！'}
          </div>
        )}
      </div>
      <div className="best-score">
        <h3>最高分</h3>
        <div className="score-value small">{bestScore}</div>
      </div>
    </div>
  );
}
