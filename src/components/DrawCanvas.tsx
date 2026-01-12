import { useRef, useEffect, useState } from 'react';
import { calculateCircleScore } from '../utils/scoreCalculator';

interface Point {
  x: number;
  y: number;
}

interface DrawCanvasProps {
  onScoreCalculated: (score: number) => void;
}

export default function DrawCanvas({ onScoreCalculated }: DrawCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [points, setPoints] = useState<Point[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // 设置画布大小
    const resizeCanvas = () => {
      const container = canvas.parentElement;
      if (container) {
        canvas.width = container.clientWidth;
        canvas.height = container.clientHeight;
      }
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    return () => window.removeEventListener('resize', resizeCanvas);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // 清空画布
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // 绘制参考圆
    ctx.strokeStyle = '#e0e0e0';
    ctx.lineWidth = 2;
    ctx.setLineDash([5, 5]);
    ctx.beginPath();
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const referenceRadius = Math.min(canvas.width, canvas.height) * 0.3;
    ctx.arc(centerX, centerY, referenceRadius, 0, 2 * Math.PI);
    ctx.stroke();
    ctx.setLineDash([]);

    // 绘制用户画的路径
    if (points.length > 1) {
      ctx.strokeStyle = '#4f46e5';
      ctx.lineWidth = 3;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(points[0].x, points[0].y);

      for (let i = 1; i < points.length; i++) {
        ctx.lineTo(points[i].x, points[i].y);
      }

      ctx.stroke();
    }
  }, [points]);

  const getPointerPosition = (e: React.MouseEvent | React.TouchEvent): Point => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };

    const rect = canvas.getBoundingClientRect();

    if ('touches' in e) {
      return {
        x: e.touches[0].clientX - rect.left,
        y: e.touches[0].clientY - rect.top,
      };
    } else {
      return {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      };
    }
  };

  const startDrawing = (e: React.MouseEvent | React.TouchEvent) => {
    e.preventDefault();
    setIsDrawing(true);
    const point = getPointerPosition(e);
    setPoints([point]);
  };

  const draw = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDrawing) return;
    e.preventDefault();

    const point = getPointerPosition(e);
    setPoints((prev) => [...prev, point]);
  };

  const stopDrawing = () => {
    if (!isDrawing || points.length < 10) {
      setIsDrawing(false);
      setPoints([]);
      return;
    }

    setIsDrawing(false);

    // 计算评分
    const canvas = canvasRef.current;
    if (canvas) {
      const score = calculateCircleScore(points, canvas.width, canvas.height);
      onScoreCalculated(score);

      // 延迟清空画布
      setTimeout(() => {
        setPoints([]);
      }, 1500);
    }
  };

  const clearCanvas = () => {
    setPoints([]);
    setIsDrawing(false);
  };

  return (
    <div className="canvas-container">
      <canvas
        ref={canvasRef}
        onMouseDown={startDrawing}
        onMouseMove={draw}
        onMouseUp={stopDrawing}
        onMouseLeave={stopDrawing}
        onTouchStart={startDrawing}
        onTouchMove={draw}
        onTouchEnd={stopDrawing}
        style={{ touchAction: 'none' }}
      />
      <button className="clear-button" onClick={clearCanvas}>
        清除
      </button>
    </div>
  );
}
