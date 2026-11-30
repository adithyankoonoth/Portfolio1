import React, { useEffect, useRef } from 'react';

interface ProjectBannerProps {
  fileTag: string;
}

export const ProjectBanner: React.FC<ProjectBannerProps> = ({ fileTag }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const draw = () => {
      const W = container.clientWidth || 400;
      const H = 152;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = W * dpr;
      canvas.height = H * dpr;
      canvas.style.width = `${W}px`;
      canvas.style.height = `${H}px`;

      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      switch (fileTag) {
        case 'aakaasham.py':
          drawAakaasham(ctx, W, H);
          break;
        case 'airlert.ino':
          drawCO(ctx, W, H);
          break;
        case 'platform.js':
          drawPlatform(ctx, W, H);
          break;
        case 'roxy.py':
          drawRoxy(ctx, W, H);
          break;
        case 'attendance.html':
          drawAttendance(ctx, W, H);
          break;
        case 'zerqon.exe':
          drawZerqon(ctx, W, H);
          break;
        case 'chayaspot.in':
          drawChayaSpot(ctx, W, H);
          break;
        default:
          drawAakaasham(ctx, W, H);
      }
    };

    draw();
    const ro = new ResizeObserver(draw);
    ro.observe(container);
    return () => ro.disconnect();
  }, [fileTag]);

  return (
    <div
      ref={containerRef}
      className="relative w-full overflow-hidden rounded-xl border border-red-400/20 bg-[#060203]"
    >
      {/* Minimal dark window bar */}
      <div className="flex items-center justify-between border-b border-red-400/15 bg-[#120406]/90 px-3 py-1.5">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-red-500/85" />
          <span className="h-2 w-2 rounded-full bg-rose-200/35" />
          <span className="h-2 w-2 rounded-full bg-white/20" />
        </div>
        <span className="font-mono text-[10px] text-rose-200/60">{fileTag}</span>
      </div>
      <canvas ref={canvasRef} className="block w-full" />
    </div>
  );
};

function drawAakaasham(x: CanvasRenderingContext2D, W: number, H: number) {
  const g = x.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#070204');
  g.addColorStop(1, '#1a0509');
  x.fillStyle = g;
  x.fillRect(0, 0, W, H);

  let seed = 42;
  const rnd = () => {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  };
  for (let i = 0; i < 65; i++) {
    const sx = rnd() * W;
    const sy = rnd() * H * 0.78;
    const r = rnd() * 1.4 + 0.3;
    x.fillStyle = i % 5 === 0 ? `rgba(252,165,165,${0.35 + rnd() * 0.5})` : `rgba(255,245,245,${0.25 + rnd() * 0.6})`;
    x.beginPath();
    x.arc(sx, sy, r, 0, Math.PI * 2);
    x.fill();
  }

  // Luminous crimson-pearl moon
  x.fillStyle = '#fecaca';
  x.shadowColor = '#dc2626';
  x.shadowBlur = 22;
  x.beginPath();
  x.arc(W * 0.78, H * 0.3, 15, 0, Math.PI * 2);
  x.fill();
  x.shadowBlur = 0;

  // Kerala hills silhouette
  x.fillStyle = '#090203';
  x.beginPath();
  x.moveTo(0, H);
  x.lineTo(0, H * 0.78);
  for (let i = 0; i <= W; i += 16) {
    x.lineTo(i, H * 0.78 - Math.sin(i / 55) * 10 - Math.cos(i / 30) * 6);
  }
  x.lineTo(W, H);
  x.closePath();
  x.fill();

  // Visibility probability bars
  [0.3, 0.55, 0.85, 0.6, 0.92, 0.4].forEach((h, i) => {
    x.fillStyle = `rgba(239,68,68,${0.35 + h * 0.55})`;
    x.fillRect(16 + i * 16, H - 22 - h * 34, 10, h * 34);
  });

  x.fillStyle = 'rgba(254,202,202,0.75)';
  x.font = '600 9px "IBM Plex Mono", monospace';
  x.fillText('SKY VISIBILITY · ML PREDICTOR', 14, 20);
}

function drawCO(x: CanvasRenderingContext2D, W: number, H: number) {
  x.fillStyle = '#070203';
  x.fillRect(0, 0, W, H);

  x.strokeStyle = 'rgba(239,68,68,0.1)';
  x.lineWidth = 1;
  for (let i = 0; i < W; i += 22) {
    x.beginPath();
    x.moveTo(i, 0);
    x.lineTo(i, H);
    x.stroke();
  }
  for (let i = 0; i < H; i += 22) {
    x.beginPath();
    x.moveTo(0, i);
    x.lineTo(W, i);
    x.stroke();
  }

  const mid = H * 0.54;
  const amp = H * 0.2;
  x.strokeStyle = '#ef4444';
  x.lineWidth = 2.4;
  x.shadowColor = '#dc2626';
  x.shadowBlur = 12;
  x.beginPath();
  for (let i = 0; i <= W; i++) {
    const sp =
      i > W * 0.54 && i < W * 0.72
        ? Math.exp(-Math.pow((i - W * 0.63) / (W * 0.055), 2)) * amp * 1.9
        : 0;
    const y = mid - Math.sin(i / 20) * amp * 0.25 - sp;
    if (i === 0) x.moveTo(i, y);
    else x.lineTo(i, y);
  }
  x.stroke();
  x.shadowBlur = 0;

  x.fillStyle = '#ffffff';
  x.shadowColor = '#ef4444';
  x.shadowBlur = 16;
  x.beginPath();
  x.arc(W * 0.63, mid - amp * 1.9, 5.5, 0, Math.PI * 2);
  x.fill();
  x.shadowBlur = 0;

  x.fillStyle = 'rgba(254,202,202,0.65)';
  x.font = '600 9px "IBM Plex Mono", monospace';
  x.fillText('MQ-7 · CO LEVEL MONITOR', 14, H - 12);
}

function drawPlatform(x: CanvasRenderingContext2D, W: number, H: number) {
  const g = x.createLinearGradient(0, 0, W, H);
  g.addColorStop(0, '#0a0305');
  g.addColorStop(1, '#180508');
  x.fillStyle = g;
  x.fillRect(0, 0, W, H);

  x.strokeStyle = 'rgba(248,113,113,0.22)';
  x.lineWidth = 1.2;
  x.strokeRect(10, 10, W - 20, H - 20);

  // URL bar
  x.fillStyle = 'rgba(255,255,255,0.05)';
  x.strokeStyle = 'rgba(255,255,255,0.12)';
  x.beginPath();
  x.roundRect(22, 19, W - 44, 18, 4);
  x.fill();
  x.stroke();
  x.fillStyle = 'rgba(254,202,202,0.65)';
  x.font = '9px "IBM Plex Mono", monospace';
  x.fillText('hackathon-platform.supabase.co', 32, 31);

  const cw = (W - 44) / 3 - 6;
  [
    { x: 22, bg: 'rgba(185,28,28,0.85)', txt: '#ffffff', l: 'SUBMIT' },
    { x: 22 + (W - 44) / 3, bg: 'rgba(255,255,255,0.07)', txt: '#fecaca', l: 'REVIEW' },
    { x: 22 + ((W - 44) / 3) * 2, bg: 'rgba(255,255,255,0.92)', txt: '#090203', l: 'SHIPPED' },
  ].forEach((card) => {
    x.fillStyle = card.bg;
    x.beginPath();
    x.roundRect(card.x, 46, cw, H - 64, 6);
    x.fill();
    x.fillStyle = card.txt;
    x.font = 'bold 9px "IBM Plex Mono", monospace';
    x.fillText(card.l, card.x + 10, 64);

    x.fillStyle = card.txt === '#090203' ? 'rgba(0,0,0,0.22)' : 'rgba(255,255,255,0.18)';
    x.fillRect(card.x + 10, 76, cw - 20, 4);
    x.fillRect(card.x + 10, 86, (cw - 20) * 0.68, 4);
  });
}

function drawRoxy(x: CanvasRenderingContext2D, W: number, H: number) {
  const g = x.createRadialGradient(W / 2, H / 2, 6, W / 2, H / 2, W * 0.6);
  g.addColorStop(0, '#2a060b');
  g.addColorStop(1, '#060203');
  x.fillStyle = g;
  x.fillRect(0, 0, W, H);

  const cx = W / 2;
  const cy = H / 2 - 4;
  for (let r = 16; r <= 68; r += 13) {
    x.strokeStyle = `rgba(239,68,68,${0.55 - r / 115})`;
    x.lineWidth = 1.4;
    x.beginPath();
    x.arc(cx, cy, r, 0, Math.PI * 2);
    x.stroke();
  }

  x.fillStyle = '#fecaca';
  x.beginPath();
  x.roundRect(cx - 6.5, cy - 14, 13, 20, 6);
  x.fill();

  x.strokeStyle = '#ef4444';
  x.lineWidth = 2;
  x.beginPath();
  x.arc(cx, cy + 5, 11, 0, Math.PI, false);
  x.stroke();
  x.beginPath();
  x.moveTo(cx, cy + 16);
  x.lineTo(cx, cy + 23);
  x.stroke();
  x.beginPath();
  x.moveTo(cx - 9, cy + 23);
  x.lineTo(cx + 9, cy + 23);
  x.stroke();

  x.fillStyle = 'rgba(254,202,202,0.5)';
  x.font = '600 8px "IBM Plex Mono", monospace';
  ['WEATHER', 'SEARCH', 'TIME'].forEach((t, i) => {
    x.fillText(t, 16 + i * ((W - 76) / 2), H - 12);
  });
}

function drawAttendance(x: CanvasRenderingContext2D, W: number, H: number) {
  const g = x.createLinearGradient(0, 0, W, H);
  g.addColorStop(0, '#080203');
  g.addColorStop(1, '#190509');
  x.fillStyle = g;
  x.fillRect(0, 0, W, H);

  const cx = W / 2;
  const cy = H / 2 - 4;
  const R = Math.min(W, H) * 0.29;

  x.strokeStyle = 'rgba(255,255,255,0.1)';
  x.lineWidth = 12;
  x.lineCap = 'round';
  x.beginPath();
  x.arc(cx, cy, R, 0, Math.PI * 2);
  x.stroke();

  x.strokeStyle = '#dc2626';
  x.lineWidth = 12;
  x.beginPath();
  x.arc(cx, cy, R, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * 0.75);
  x.stroke();

  x.fillStyle = '#ffffff';
  x.font = 'bold 20px "Bricolage Grotesque", sans-serif';
  x.textAlign = 'center';
  x.fillText('75%', cx, cy + 4);

  x.font = '7px "IBM Plex Mono", monospace';
  x.fillStyle = 'rgba(254,202,202,0.7)';
  x.fillText('MINIMUM', cx, cy + 16);

  x.textAlign = 'left';
  x.fillStyle = 'rgba(254,202,202,0.6)';
  x.font = '600 9px "IBM Plex Mono", monospace';
  x.fillText('KTU ATTENDANCE TRACKER', 14, H - 12);
}

function drawZerqon(x: CanvasRenderingContext2D, W: number, H: number) {
  const g = x.createLinearGradient(0, 0, W, H);
  g.addColorStop(0, '#070203');
  g.addColorStop(1, '#1a0408');
  x.fillStyle = g;
  x.fillRect(0, 0, W, H);

  x.strokeStyle = 'rgba(239,68,68,0.08)';
  x.lineWidth = 1;
  for (let i = 0; i < W; i += 28) {
    x.beginPath();
    x.moveTo(i, 0);
    x.lineTo(i, H);
    x.stroke();
  }
  for (let i = 0; i < H; i += 28) {
    x.beginPath();
    x.moveTo(0, i);
    x.lineTo(W, i);
    x.stroke();
  }

  const bars = [0.3, 0.55, 0.8, 0.6, 0.9, 0.5, 0.75, 0.4, 0.65, 0.85, 0.5, 0.35, 0.7, 0.9, 0.6, 0.45, 0.8, 0.55];
  bars.forEach((h, i) => {
    const bx = 18 + i * ((W * 0.32) / bars.length);
    const bh = h * (H * 0.52);
    const by = (H - bh) / 2;
    x.fillStyle = `rgba(239,68,68,${0.25 + h * 0.45})`;
    x.fillRect(bx, by, 5.5, bh);
  });

  x.strokeStyle = 'rgba(248,113,113,0.22)';
  x.lineWidth = 1.2;
  x.setLineDash([4, 4]);
  x.beginPath();
  x.moveTo(W * 0.38, 12);
  x.lineTo(W * 0.38, H - 12);
  x.stroke();
  x.setLineDash([]);

  [
    { y: 0.16, w: 0.54, txt: 'Great question! Let me elaborate...' },
    { y: 0.42, w: 0.46, txt: 'Our architecture handles this via...' },
    { y: 0.68, w: 0.5, txt: 'The key differentiator is...' },
  ].forEach((b, i) => {
    const bx = W * 0.41;
    const by = H * b.y;
    const bw = W * b.w;
    const bh = 21;
    x.fillStyle = i === 0 ? 'rgba(185,28,28,0.32)' : 'rgba(255,255,255,0.05)';
    x.strokeStyle = i === 0 ? 'rgba(248,113,113,0.65)' : 'rgba(255,255,255,0.12)';
    x.lineWidth = 1;
    x.beginPath();
    x.roundRect(bx, by, bw, bh, 5);
    x.fill();
    x.stroke();
    x.fillStyle = i === 0 ? '#fecaca' : 'rgba(255,255,255,0.5)';
    x.font = `${i === 0 ? 'bold ' : ''}8.5px "IBM Plex Mono", monospace`;
    x.fillText(b.txt, bx + 8, by + 13.5);
  });

  x.fillStyle = 'rgba(254,202,202,0.6)';
  x.font = '600 9px "IBM Plex Mono", monospace';
  x.fillText('REAL-TIME AI RESPONSE CO-PILOT', 14, H - 12);
}

function drawChayaSpot(x: CanvasRenderingContext2D, W: number, H: number) {
  const g = x.createLinearGradient(0, 0, W, H);
  g.addColorStop(0, '#090203');
  g.addColorStop(1, '#1b0509');
  x.fillStyle = g;
  x.fillRect(0, 0, W, H);

  x.fillStyle = 'rgba(248,113,113,0.12)';
  for (let i = 16; i < W; i += 24) {
    for (let j = 16; j < H; j += 24) {
      x.beginPath();
      x.arc(i, j, 1.2, 0, Math.PI * 2);
      x.fill();
    }
  }

  const pins = [
    { px: W * 0.28, py: H * 0.38, r: 9, main: true },
    { px: W * 0.48, py: H * 0.52, r: 6, main: false },
    { px: W * 0.62, py: H * 0.3, r: 6, main: false },
    { px: W * 0.72, py: H * 0.6, r: 5, main: false },
    { px: W * 0.18, py: H * 0.62, r: 5, main: false },
  ];

  pins.forEach((p) => {
    x.fillStyle = 'rgba(0,0,0,0.45)';
    x.beginPath();
    x.ellipse(p.px + 2, p.py + p.r * 2.8 + 3, p.r * 0.7, p.r * 0.28, 0, 0, Math.PI * 2);
    x.fill();

    x.fillStyle = p.main ? '#dc2626' : '#ffffff';
    x.strokeStyle = p.main ? '#fecaca' : '#1a0408';
    x.lineWidth = p.main ? 1.8 : 1.3;
    x.beginPath();
    x.arc(p.px, p.py, p.r, Math.PI, 0, false);
    x.bezierCurveTo(p.px + p.r, p.py + p.r * 0.4, p.px + p.r * 0.3, p.py + p.r * 2, p.px, p.py + p.r * 2.8);
    x.bezierCurveTo(p.px - p.r * 0.3, p.py + p.r * 2, p.px - p.r, p.py + p.r * 0.4, p.px - p.r, p.py);
    x.closePath();
    x.fill();
    x.stroke();

    x.fillStyle = p.main ? '#ffffff' : '#dc2626';
    x.beginPath();
    x.arc(p.px, p.py, p.r * 0.38, 0, Math.PI * 2);
    x.fill();
  });

  // Subtle rising chaya steam
  x.strokeStyle = 'rgba(254,202,202,0.45)';
  x.lineWidth = 1.5;
  x.lineCap = 'round';
  [
    [W * 0.28 - 5, H * 0.18],
    [W * 0.28, H * 0.15],
    [W * 0.28 + 5, H * 0.18],
  ].forEach(([sx, sy]) => {
    x.beginPath();
    x.moveTo(sx, sy + 10);
    x.bezierCurveTo(sx - 4, sy + 5, sx + 4, sy - 2, sx, sy - 8);
    x.stroke();
  });

  x.fillStyle = '#fecaca';
  x.font = 'bold 8px "IBM Plex Mono", monospace';
  x.textAlign = 'center';
  x.fillText('BEST CHAYA', W * 0.28, H * 0.38 + 24);

  x.textAlign = 'left';
  x.fillStyle = 'rgba(254,202,202,0.6)';
  x.font = '600 9px "IBM Plex Mono", monospace';
  x.fillText('CHAYASPOT.IN — FIND YOUR BREW', 14, H - 12);
}
