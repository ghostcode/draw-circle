import { type ScoreRecord } from '../types';

const STORAGE_KEY = 'draw_circle_scores';

export function saveScore(score: number): void {
  const records = getScores();
  const newRecord: ScoreRecord = {
    id: Date.now().toString(),
    score,
    timestamp: Date.now(),
  };

  records.push(newRecord);
  records.sort((a, b) => b.score - a.score);

  localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
}

export function getScores(): ScoreRecord[] {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export function getBestScore(): number {
  const records = getScores();
  return records.length > 0 ? records[0].score : 0;
}

export function clearScores(): void {
  localStorage.removeItem(STORAGE_KEY);
}
