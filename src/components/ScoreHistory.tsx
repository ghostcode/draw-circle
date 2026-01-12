import {type ScoreRecord } from '../types';

interface ScoreHistoryProps {
  history: ScoreRecord[];
}

export default function ScoreHistory({ history }: ScoreHistoryProps) {
  return (
    <div className="score-history">
      <h3>历史记录</h3>
      {history.length === 0 ? (
        <p className="empty-message">暂无记录</p>
      ) : (
        <div className="history-list">
          {history.slice(0, 10).map((record, index) => (
            <div key={record.id} className="history-item">
              <span className="rank">#{index + 1}</span>
              <span className="score">{record.score}分</span>
              <span className="time">
                {new Date(record.timestamp).toLocaleString('zh-CN', {
                  month: '2-digit',
                  day: '2-digit',
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
