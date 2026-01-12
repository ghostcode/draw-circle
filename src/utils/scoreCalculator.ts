interface Point {
  x: number;
  y: number;
}

export function calculateCircleScore(
  points: Point[],
  canvasWidth: number,
  canvasHeight: number
): number {
  if (points.length < 10) return 0;

  // 1. 计算质心（圆心）
  const centerX = points.reduce((sum, p) => sum + p.x, 0) / points.length;
  const centerY = points.reduce((sum, p) => sum + p.y, 0) / points.length;

  // 2. 计算每个点到质心的距离
  const distances = points.map((p) =>
    Math.sqrt(Math.pow(p.x - centerX, 2) + Math.pow(p.y - centerY, 2))
  );

  // 3. 计算平均半径
  const avgRadius = distances.reduce((sum, d) => sum + d, 0) / distances.length;

  if (avgRadius < 10) return 0;

  // 4. 计算半径的标准差（衡量圆的完美程度）
  const variance =
    distances.reduce((sum, d) => sum + Math.pow(d - avgRadius, 2), 0) /
    distances.length;
  const stdDeviation = Math.sqrt(variance);

  // 5. 计算圆的完美度得分 (0-100)
  // 标准差越小，圆越完美
  const perfectionScore = Math.max(
    0,
    100 - (stdDeviation / avgRadius) * 100 * 5
  );

  // 6. 计算大小得分（理想半径为画布较小边的30%）
  const idealRadius = Math.min(canvasWidth, canvasHeight) * 0.3;
  const radiusDiff = Math.abs(avgRadius - idealRadius);
  const sizeScore = Math.max(0, 100 - (radiusDiff / idealRadius) * 100);

  // 7. 检查闭合性（起点和终点的距离）
  const closureDistance = Math.sqrt(
    Math.pow(points[0].x - points[points.length - 1].x, 2) +
      Math.pow(points[0].y - points[points.length - 1].y, 2)
  );
  const closureScore = Math.max(
    0,
    100 - (closureDistance / avgRadius) * 100
  );

  // 8. 综合评分
  // 完美度权重 50%, 大小权重 30%, 闭合性权重 20%
  const finalScore =
    perfectionScore * 0.5 + sizeScore * 0.3 + closureScore * 0.2;

  return Math.round(Math.max(0, Math.min(100, finalScore)));
}
