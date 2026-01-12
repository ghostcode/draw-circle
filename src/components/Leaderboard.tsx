import { type ScoreRecord } from '../types';

interface LeaderboardProps {
  records: ScoreRecord[];
}

export default function Leaderboard({ records }: LeaderboardProps) {
  // 获取前10名
  const topRecords = records.slice(0, 10);

  return (
    <div className="leaderboard">
      <h3>排行榜</h3>
      {topRecords.length === 0 ? (
        <p className="empty-message">暂无排行</p>
      ) : (
        <div className="leaderboard-list">
          {topRecords.map((record, index) => (
            <div
              key={record.id}
              className={`leaderboard-item ${index < 3 ? 'top-three' : ''}`}
            >
              <span className={`rank rank-${index + 1}`}>
                {index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : `#${index + 1}`}
              </span>
              <span className="score">{record.score}分</span>
              <span className="time">
                {new Date(record.timestamp).toLocaleDateString('zh-CN')}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
