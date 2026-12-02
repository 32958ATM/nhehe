import { useEffect, useRef, useState } from 'react';
import { Box, MoveHorizontal, Pause, Play } from 'lucide-react';
import type { SceneTheme } from '../data/hungYenData';

interface Panorama3DCanvasProps {
  theme: SceneTheme;
  placeName: string;
}

function drawPagoda3D(ctx: CanvasRenderingContext2D, x: number, y: number, s: number) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.fillStyle = '#7f1d1d';
  ctx.fillRect(-45, -45, 90, 45);
  ctx.fillStyle = '#fef3c7';
  ctx.fillRect(-14, -30, 28, 30);
  ctx.fillStyle = '#b45309';
  ctx.beginPath();
  ctx.moveTo(-62, -45);
  ctx.quadraticCurveTo(0, -65, 62, -45);
  ctx.lineTo(42, -68);
  ctx.lineTo(-42, -68);
  ctx.closePath();
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(-48, -68);
  ctx.quadraticCurveTo(0, -85, 48, -68);
  ctx.lineTo(0, -92);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawLonganTree3D(ctx: CanvasRenderingContext2D, x: number, y: number, s: number) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.fillStyle = '#451a03';
  ctx.fillRect(-7, -42, 14, 42);
  ctx.fillStyle = '#166534';
  ctx.beginPath();
  ctx.arc(0, -55, 34, 0, Math.PI * 2);
  ctx.arc(-22, -46, 24, 0, Math.PI * 2);
  ctx.arc(22, -46, 24, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#f59e0b';
  [-15, 0, 16].forEach((dx) => {
    ctx.beginPath();
    ctx.arc(dx, -40, 4, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.restore();
}

function drawLanternPillar3D(ctx: CanvasRenderingContext2D, x: number, y: number, s: number) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.fillStyle = '#334155';
  ctx.fillRect(-3, -45, 6, 45);
  ctx.fillStyle = '#dc2626';
  ctx.beginPath();
  ctx.ellipse(0, -45, 9, 12, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#fbbf24';
  ctx.fillRect(-5, -57, 10, 3);
  ctx.fillRect(-5, -34, 10, 3);
  ctx.restore();
}

export function Panorama3DCanvas({ theme, placeName }: Panorama3DCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [autoRotate, setAutoRotate] = useState(true);
  const autoRotateRef = useRef(true);
  const yawAngleRef = useRef(0);
  const isDraggingRef = useRef(false);
  const lastMouseXRef = useRef(0);

  useEffect(() => {
    autoRotateRef.current = autoRotate;
  }, [autoRotate]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resizeCanvas = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      canvas.width = parent.clientWidth;
      canvas.height = parent.clientHeight;
    };
    resizeCanvas();

    window.addEventListener('resize', resizeCanvas);

    const handleMouseDown = (e: MouseEvent) => {
      isDraggingRef.current = true;
      lastMouseXRef.current = e.clientX;
    };
    const handleMouseUp = () => {
      isDraggingRef.current = false;
    };
    const handleMouseMove = (e: MouseEvent) => {
      if (!isDraggingRef.current) return;
      const dx = e.clientX - lastMouseXRef.current;
      yawAngleRef.current += dx * 0.006;
      lastMouseXRef.current = e.clientX;
    };
    const handleTouchStart = (e: TouchEvent) => {
      isDraggingRef.current = true;
      lastMouseXRef.current = e.touches[0].clientX;
    };
    const handleTouchEnd = () => {
      isDraggingRef.current = false;
    };
    const handleTouchMove = (e: TouchEvent) => {
      if (!isDraggingRef.current) return;
      const dx = e.touches[0].clientX - lastMouseXRef.current;
      yawAngleRef.current += dx * 0.008;
      lastMouseXRef.current = e.touches[0].clientX;
    };

    canvas.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    window.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('touchstart', handleTouchStart, { passive: true });
    canvas.addEventListener('touchend', handleTouchEnd);
    canvas.addEventListener('touchmove', handleTouchMove, { passive: true });

    let animFrameId = 0;

    const renderLoop = () => {
      const w = canvas.width;
      const h = canvas.height;
      const horizon = h * 0.54;

      if (autoRotateRef.current && !isDraggingRef.current) {
        yawAngleRef.current += 0.004;
      }

      const yawAngle = yawAngleRef.current;

      const skyGrad = ctx.createLinearGradient(0, 0, 0, horizon);
      if (theme === 'lake' || theme === 'river') {
        skyGrad.addColorStop(0, '#0f172a');
        skyGrad.addColorStop(0.6, '#b45309');
        skyGrad.addColorStop(1, '#fcd34d');
      } else {
        skyGrad.addColorStop(0, '#0284c7');
        skyGrad.addColorStop(0.7, '#7dd3fc');
        skyGrad.addColorStop(1, '#fef3c7');
      }
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, w, horizon);

      const sunX = (((yawAngle * 350) % (w + 400)) + (w + 400)) % (w + 400) - 200;
      ctx.beginPath();
      ctx.arc(sunX, horizon * 0.35, 28, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(254, 240, 138, 0.9)';
      ctx.fill();

      const groundGrad = ctx.createLinearGradient(0, horizon, 0, h);
      if (theme === 'lake' || theme === 'river' || theme === 'lotus') {
        groundGrad.addColorStop(0, '#0369a1');
        groundGrad.addColorStop(1, '#064e3b');
      } else {
        groundGrad.addColorStop(0, '#15803d');
        groundGrad.addColorStop(1, '#14532d');
      }
      ctx.fillStyle = groundGrad;
      ctx.fillRect(0, horizon, w, h - horizon);

      ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
      ctx.lineWidth = 1;
      for (let i = -8; i <= 8; i++) {
        const offset = (yawAngle * 220) % 120;
        ctx.beginPath();
        ctx.moveTo(w / 2 + i * 40 - offset * 0.3, horizon);
        ctx.lineTo(w / 2 + i * 190 - offset * 1.5, h);
        ctx.stroke();
      }

      const totalObjects = 12;
      const span = Math.PI * 2;
      for (let i = 0; i < totalObjects; i++) {
        let objAngle = (i / totalObjects) * span + yawAngle;
        objAngle = Math.atan2(Math.sin(objAngle), Math.cos(objAngle));

        if (Math.abs(objAngle) < 1.35) {
          const screenX = w / 2 + Math.tan(objAngle) * (w * 0.42);
          const scale = Math.cos(objAngle) * 0.95 + 0.25;

          if (i % 3 === 0) {
            drawPagoda3D(ctx, screenX, horizon + 12 * scale, scale);
          } else if (i % 3 === 1) {
            drawLonganTree3D(ctx, screenX, horizon + 14 * scale, scale);
          } else {
            drawLanternPillar3D(ctx, screenX, horizon + 15 * scale, scale);
          }
        }
      }

      if (theme === 'lotus') {
        for (let j = 0; j < 10; j++) {
          const lx =
            (((j * 160 + yawAngle * 420) % (w + 100)) + (w + 100)) % (w + 100) - 50;
          const ly = horizon + 35 + (j % 4) * 26;
          ctx.fillStyle = '#16a34a';
          ctx.beginPath();
          ctx.ellipse(lx, ly, 22, 7, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#f472b6';
          ctx.beginPath();
          ctx.arc(lx, ly - 4, 6, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      animFrameId = requestAnimationFrame(renderLoop);
    };

    animFrameId = requestAnimationFrame(renderLoop);

    return () => {
      cancelAnimationFrame(animFrameId);
      window.removeEventListener('resize', resizeCanvas);
      canvas.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('mousemove', handleMouseMove);
      canvas.removeEventListener('touchstart', handleTouchStart);
      canvas.removeEventListener('touchend', handleTouchEnd);
      canvas.removeEventListener('touchmove', handleTouchMove);
    };
  }, [theme]);

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-800">
          <Box className="w-4 h-4" />
          Không gian tham quan 3D tương tác 360°
        </span>
        <div className="flex items-center gap-3">
          <span className="text-xs text-stone-500 hidden sm:inline">
            Kéo chuột hoặc vuốt để xoay góc nhìn
          </span>
          <button
            type="button"
            onClick={() => setAutoRotate((prev) => !prev)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100 transition-colors whitespace-nowrap shrink-0"
          >
            {autoRotate ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>Tự động xoay: {autoRotate ? 'Bật' : 'Tắt'}</span>
          </button>
        </div>
      </div>

      <div className="relative rounded-xl overflow-hidden border border-stone-200 bg-stone-950 h-64 sm:h-80">
        <canvas ref={canvasRef} className="w-full h-full block cursor-grab-3d" />
        <div className="absolute bottom-3 left-3 bg-stone-950/75 backdrop-blur-sm text-white text-xs px-3 py-1.5 rounded-lg flex items-center gap-1.5 pointer-events-none border border-white/10">
          <MoveHorizontal className="w-3.5 h-3.5 text-amber-300" />
          <span>Mô phỏng 3D 360° không gian: {placeName}</span>
        </div>
      </div>
    </div>
  );
}
