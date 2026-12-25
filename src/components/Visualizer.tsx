import React, { useEffect, useRef } from 'react';
import { audioEngine } from '../utils/audioEngine';

interface VisualizerProps {
  isPlaying: boolean;
  barCount?: number;
  height?: number;
  className?: string;
  variant?: 'bars' | 'wave' | 'circle';
}

export const Visualizer: React.FC<VisualizerProps> = ({
  isPlaying,
  barCount = 32,
  height = 48,
  className = '',
  variant = 'bars',
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    const bufferLength = audioEngine.getAnalyserFrequencyBinCount();
    const dataArray = new Uint8Array(bufferLength);

    const render = () => {
      animId = requestAnimationFrame(render);
      const width = canvas.width;
      const h = canvas.height;

      ctx.clearRect(0, 0, width, h);

      if (isPlaying) {
        audioEngine.getFrequencyData(dataArray);
      } else {
        // Gently decay
        for (let i = 0; i < dataArray.length; i++) {
          dataArray[i] = Math.max(0, dataArray[i] * 0.92 - 1);
        }
      }

      if (variant === 'bars') {
        const step = Math.max(1, Math.floor(bufferLength / barCount));
        const barWidth = Math.max(2, (width / barCount) - 2);

        // Apple Music rose to Spotify green gradient
        const gradient = ctx.createLinearGradient(0, h, 0, 0);
        gradient.addColorStop(0, '#fa2d48');
        gradient.addColorStop(0.5, '#af23df');
        gradient.addColorStop(1, '#1ed760');

        ctx.fillStyle = gradient;

        for (let i = 0; i < barCount; i++) {
          const value = isPlaying ? (dataArray[i * step] || 0) : Math.sin(Date.now() * 0.003 + i) * 8 + 10;
          const barHeight = Math.max(3, (value / 255) * h);
          const x = i * (barWidth + 2);
          const y = h - barHeight;

          // Draw rounded top bar
          ctx.beginPath();
          const r = Math.min(barWidth / 2, 3);
          ctx.roundRect(x, y, barWidth, barHeight, [r, r, 0, 0]);
          ctx.fill();
        }
      } else if (variant === 'wave') {
        // Smooth sine wave
        ctx.beginPath();
        const sliceWidth = width / barCount;
        let x = 0;

        ctx.strokeStyle = '#fa2d48';
        ctx.lineWidth = 2.5;
        ctx.shadowBlur = 12;
        ctx.shadowColor = 'rgba(250, 45, 72, 0.6)';

        for (let i = 0; i < barCount; i++) {
          const v = (dataArray[i] || 0) / 128.0;
          const y = (v * h) / 2;

          if (i === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
          x += sliceWidth;
        }
        ctx.stroke();
        ctx.shadowBlur = 0;
      }
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
    };
  }, [isPlaying, barCount, variant]);

  return (
    <canvas
      ref={canvasRef}
      width={barCount * 6}
      height={height}
      className={`block ${className}`}
      style={{ width: '100%', height: `${height}px` }}
    />
  );
};

