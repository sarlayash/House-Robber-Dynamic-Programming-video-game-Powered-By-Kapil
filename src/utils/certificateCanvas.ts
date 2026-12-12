import { TOTAL_POSSIBLE_XP } from '../data/levels';

export interface CertificatePayload {
  learnerName: string;
  totalXp: number;
  levelsCompleted: number;
  totalLevels: number;
  issuedDateTime: string;
  certificateId: string;
}

export function renderCertificateToCanvas(
  canvas: HTMLCanvasElement,
  payload: CertificatePayload
): void {
  const width = 1600;
  const height = 1120;
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Background paper gradient
  const bgGrad = ctx.createLinearGradient(0, 0, width, height);
  bgGrad.addColorStop(0, '#FDFBF7');
  bgGrad.addColorStop(0.5, '#F8F5EE');
  bgGrad.addColorStop(1, '#F3EFE4');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, width, height);

  // Subtle architectural grid lines
  ctx.strokeStyle = 'rgba(15, 23, 42, 0.035)';
  ctx.lineWidth = 1;
  for (let x = 80; x < width; x += 80) {
    ctx.beginPath();
    ctx.moveTo(x, 40);
    ctx.lineTo(x, height - 40);
    ctx.stroke();
  }
  for (let y = 80; y < height; y += 80) {
    ctx.beginPath();
    ctx.moveTo(40, y);
    ctx.lineTo(width - 40, y);
    ctx.stroke();
  }

  // Outer deep navy border
  ctx.strokeStyle = '#0F172A';
  ctx.lineWidth = 10;
  ctx.strokeRect(42, 42, width - 84, height - 84);

  // Inner metallic gold frame
  const goldGrad = ctx.createLinearGradient(0, 0, width, height);
  goldGrad.addColorStop(0, '#B45309');
  goldGrad.addColorStop(0.5, '#D97706');
  goldGrad.addColorStop(1, '#92400E');
  ctx.strokeStyle = goldGrad;
  ctx.lineWidth = 3;
  ctx.strokeRect(64, 64, width - 128, height - 128);

  // Corner brackets
  const corners = [
    [64, 64, 1, 1],
    [width - 64, 64, -1, 1],
    [64, height - 64, 1, -1],
    [width - 64, height - 64, -1, -1]
  ];
  ctx.fillStyle = '#0F172A';
  corners.forEach(([cx, cy, dx, dy]) => {
    ctx.fillRect(cx - 4, cy - 4, 8, 8);
    ctx.beginPath();
    ctx.moveTo(cx, cy + dy * 28);
    ctx.lineTo(cx + dx * 28, cy + dy * 28);
    ctx.lineTo(cx + dx * 28, cy);
    ctx.strokeStyle = '#D97706';
    ctx.lineWidth = 3;
    ctx.stroke();
  });

  // Top Header Kicker
  ctx.fillStyle = '#B45309';
  ctx.font = '700 22px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('ALGORITHMIC MASTERY & PLACEMENT READINESS', width / 2, 148);

  // Main Certificate Title
  ctx.fillStyle = '#0F172A';
  ctx.font = '800 62px "Outfit", system-ui, sans-serif';
  ctx.fillText('Certificate of Completion', width / 2, 226);

  // Divider rule
  ctx.strokeStyle = '#D97706';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(width / 2 - 220, 258);
  ctx.lineTo(width / 2 + 220, 258);
  ctx.stroke();

  // Presented To
  ctx.fillStyle = '#475569';
  ctx.font = '500 24px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText('This certifies that', width / 2, 326);

  // Learner Name
  ctx.fillStyle = '#0F172A';
  ctx.font = '800 68px "Outfit", system-ui, sans-serif';
  const safeName = payload.learnerName.trim() || 'Master Strategist';
  ctx.fillText(safeName, width / 2, 412, 1220);

  // Underline beneath name
  const nameWidth = Math.min(1160, Math.max(360, ctx.measureText(safeName).width + 80));
  ctx.strokeStyle = 'rgba(15, 23, 42, 0.25)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(width / 2 - nameWidth / 2, 434);
  ctx.lineTo(width / 2 + nameWidth / 2, 434);
  ctx.stroke();

  // Description lines
  ctx.fillStyle = '#334155';
  ctx.font = '500 26px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText(
    'has successfully solved all 5 Dynamic Programming street heist challenges in HeistDP,',
    width / 2,
    502
  );
  ctx.fillText(
    'demonstrating mastery of Optimal Substructure, Non-Adjacent State Transitions,',
    width / 2,
    542
  );
  ctx.fillText(
    'and O(N) Time / O(1) Space optimization for technical interview placement readiness.',
    width / 2,
    582
  );

  // Stats Trio Box (Clean bordered ledger)
  const boxY = 640;
  const boxH = 132;
  const boxW = 1040;
  const boxX = (width - boxW) / 2;

  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(boxX, boxY, boxW, boxH);
  ctx.strokeStyle = '#CBD5E1';
  ctx.lineWidth = 2;
  ctx.strokeRect(boxX, boxY, boxW, boxH);

  // Vertical dividers inside stats box
  ctx.beginPath();
  ctx.moveTo(boxX + boxW / 3, boxY + 22);
  ctx.lineTo(boxX + boxW / 3, boxY + boxH - 22);
  ctx.moveTo(boxX + (boxW * 2) / 3, boxY + 22);
  ctx.lineTo(boxX + (boxW * 2) / 3, boxY + boxH - 22);
  ctx.stroke();

  // Stat 1: Levels Conquered
  ctx.fillStyle = '#64748B';
  ctx.font = '600 18px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText('LEVELS MASTERED', boxX + boxW / 6, boxY + 46);
  ctx.fillStyle = '#0F172A';
  ctx.font = '700 38px "JetBrains Mono", monospace';
  ctx.fillText(`${payload.levelsCompleted} / ${payload.totalLevels}`, boxX + boxW / 6, boxY + 96);

  // Stat 2: XP Earned
  ctx.fillStyle = '#64748B';
  ctx.font = '600 18px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText('TOTAL XP EARNED', boxX + boxW / 2, boxY + 46);
  ctx.fillStyle = '#B45309';
  ctx.font = '700 38px "JetBrains Mono", monospace';
  ctx.fillText(`${payload.totalXp} / ${TOTAL_POSSIBLE_XP} XP`, boxX + boxW / 2, boxY + 96);

  // Stat 3: DP Complexity
  ctx.fillStyle = '#64748B';
  ctx.font = '600 18px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText('DP EFFICIENCY', boxX + (boxW * 5) / 6, boxY + 46);
  ctx.fillStyle = '#059669';
  ctx.font = '700 34px "JetBrains Mono", monospace';
  ctx.fillText('O(N) · 100%', boxX + (boxW * 5) / 6, boxY + 96);

  // Gold Seal Emblem (Center bottom)
  const sealX = width / 2;
  const sealY = 928;

  // Ribbons
  ctx.fillStyle = '#0F172A';
  ctx.beginPath();
  ctx.moveTo(sealX - 34, sealY + 40);
  ctx.lineTo(sealX - 52, sealY + 114);
  ctx.lineTo(sealX - 24, sealY + 98);
  ctx.lineTo(sealX - 6, sealY + 114);
  ctx.closePath();
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(sealX + 34, sealY + 40);
  ctx.lineTo(sealX + 52, sealY + 114);
  ctx.lineTo(sealX + 24, sealY + 98);
  ctx.lineTo(sealX + 6, sealY + 114);
  ctx.closePath();
  ctx.fill();

  // Outer notched seal circle
  ctx.beginPath();
  ctx.arc(sealX, sealY, 64, 0, Math.PI * 2);
  ctx.fillStyle = '#D97706';
  ctx.fill();

  ctx.beginPath();
  ctx.arc(sealX, sealY, 54, 0, Math.PI * 2);
  ctx.fillStyle = '#0F172A';
  ctx.fill();

  ctx.beginPath();
  ctx.arc(sealX, sealY, 48, 0, Math.PI * 2);
  ctx.strokeStyle = '#F59E0B';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = '#FDE68A';
  ctx.font = '800 22px "Outfit", system-ui, sans-serif';
  ctx.fillText('DP', sealX, sealY - 4);
  ctx.font = '700 13px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText('VERIFIED', sealX, sealY + 18);

  // Left Signature Block: Real Date & Time + Cert ID
  ctx.textAlign = 'left';
  ctx.fillStyle = '#0F172A';
  ctx.font = '700 20px "JetBrains Mono", monospace';
  ctx.fillText(payload.issuedDateTime, 136, 922);

  ctx.strokeStyle = '#94A3B8';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(136, 938);
  ctx.lineTo(540, 938);
  ctx.stroke();

  ctx.fillStyle = '#64748B';
  ctx.font = '600 16px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText(`ISSUED DATE & TIME · ID: ${payload.certificateId}`, 136, 968);

  // Right Signature Block: Powered By Kapil Branding
  ctx.textAlign = 'right';
  ctx.fillStyle = '#0F172A';
  ctx.font = '800 30px "Outfit", system-ui, sans-serif';
  ctx.fillText('Powered By Kapil', width - 136, 922);

  ctx.strokeStyle = '#94A3B8';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(width - 540, 938);
  ctx.lineTo(width - 136, 938);
  ctx.stroke();

  ctx.fillStyle = '#64748B';
  ctx.font = '600 16px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText('PROGRAM ARCHITECT & PLACEMENT MENTOR', width - 136, 968);
}

export function generateCertificateDataUrl(payload: CertificatePayload): string {
  const canvas = document.createElement('canvas');
  renderCertificateToCanvas(canvas, payload);
  return canvas.toDataURL('image/png');
}

export function downloadCertificatePng(payload: CertificatePayload): void {
  const dataUrl = generateCertificateDataUrl(payload);
  const link = document.createElement('a');
  const slug = (payload.learnerName || 'learner')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
  link.download = `HeistDP-Certificate-${slug || 'learner'}.png`;
  link.href = dataUrl;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
