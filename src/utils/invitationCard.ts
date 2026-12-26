import { WEDDING_CONFIG } from '../config/wedding';

function drawCornerFlourish(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  flipX: number,
  flipY: number,
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(flipX, flipY);
  ctx.strokeStyle = '#B89555';
  ctx.lineWidth = 2;

  ctx.beginPath();
  ctx.moveTo(0, 62);
  ctx.lineTo(0, 0);
  ctx.lineTo(62, 0);
  ctx.stroke();

  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(10, 44);
  ctx.lineTo(10, 10);
  ctx.lineTo(44, 10);
  ctx.stroke();

  // Tiny lotus diamond dot
  ctx.fillStyle = '#B89555';
  ctx.beginPath();
  ctx.moveTo(18, 18);
  ctx.lineTo(24, 12);
  ctx.lineTo(30, 18);
  ctx.lineTo(24, 24);
  ctx.closePath();
  ctx.fill();

  ctx.restore();
}

function drawKolamDivider(ctx: CanvasRenderingContext2D, cx: number, y: number, halfWidth: number) {
  ctx.save();
  ctx.strokeStyle = '#B89555';
  ctx.fillStyle = '#B89555';
  ctx.lineWidth = 1.4;

  ctx.beginPath();
  ctx.moveTo(cx - halfWidth, y);
  ctx.lineTo(cx - 22, y);
  ctx.moveTo(cx + 22, y);
  ctx.lineTo(cx + halfWidth, y);
  ctx.stroke();

  // Center diamond
  ctx.beginPath();
  ctx.moveTo(cx, y - 8);
  ctx.lineTo(cx + 12, y);
  ctx.lineTo(cx, y + 8);
  ctx.lineTo(cx - 12, y);
  ctx.closePath();
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(cx, y, 2.8, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

/**
 * Generates a crisp, luxury 1080×1520 wedding invitation PNG card on the fly
 * (with optional personalized guest name) so guests always receive an heirloom-grade download.
 */
export async function downloadInvitationCard(options: {
  guestName?: string;
  lang: 'en' | 'ta';
}): Promise<void> {
  if (document.fonts?.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // Continue with fallback fonts
    }
  }

  const width = 1080;
  const height = 1520;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    // Fallback to static card
    const fallback = document.createElement('a');
    fallback.href = WEDDING_CONFIG.assets.invitationCard;
    fallback.download = 'mohan-deepika-wedding-invitation.png';
    fallback.click();
    return;
  }

  // Warm Champagne Cream silk base gradient
  const bg = ctx.createLinearGradient(0, 0, width, height);
  bg.addColorStop(0, '#FFFDFA');
  bg.addColorStop(0.5, '#FFF9F1');
  bg.addColorStop(1, '#F6EADC');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);

  // Subtle top & bottom peacock teal editorial bands
  ctx.fillStyle = '#0E4D52';
  ctx.fillRect(0, 0, width, 18);
  ctx.fillRect(0, height - 18, width, 18);

  // Outer & inner rose-gold hairline frames
  ctx.strokeStyle = '#C88A6B';
  ctx.lineWidth = 2.5;
  ctx.strokeRect(48, 48, width - 96, height - 96);
  ctx.lineWidth = 1;
  ctx.globalAlpha = 0.6;
  ctx.strokeRect(62, 62, width - 124, height - 124);
  ctx.globalAlpha = 1;

  // Four corner flourishes
  drawCornerFlourish(ctx, 76, 76, 1, 1);
  drawCornerFlourish(ctx, width - 76, 76, -1, 1);
  drawCornerFlourish(ctx, 76, height - 76, 1, -1);
  drawCornerFlourish(ctx, width - 76, height - 76, -1, -1);

  // Top monogram using the couple's custom MD logo
  const cx = width / 2;
  try {
    const logoImg = await new Promise<HTMLImageElement>((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = reject;
      img.src = WEDDING_CONFIG.assets.mdLogoDark;
    });
    const logoW = 240;
    const logoH = (logoImg.naturalHeight / logoImg.naturalWidth) * logoW;
    ctx.drawImage(logoImg, cx - logoW / 2, 128, logoW, logoH);
  } catch {
    ctx.save();
    ctx.fillStyle = '#702D3D';
    ctx.beginPath();
    ctx.arc(cx, 200, 68, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#B89555';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cx, 200, 58, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = '#FFF8EE';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '600 44px "Cormorant Garamond", Georgia, serif';
    ctx.fillText(WEDDING_CONFIG.monogram, cx, 204);
    ctx.restore();
  }

  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';

  const isTa = options.lang === 'ta';
  const serifFont = isTa
    ? '"Noto Serif Tamil", "Cormorant Garamond", Georgia, serif'
    : '"Cormorant Garamond", Georgia, serif';
  const bodyFont = isTa
    ? '"Noto Sans Tamil", "Plus Jakarta Sans", sans-serif'
    : '"Plus Jakarta Sans", system-ui, sans-serif';

  // Prelude text
  ctx.fillStyle = '#0E4D52';
  ctx.font = `500 ${isTa ? 24 : 22}px ${bodyFont}`;
  ctx.fillText(
    isTa ? 'அன்புடன் உங்களை அழைக்கிறோம்' : 'WITH LOVE, WE INVITE YOU',
    cx,
    330,
  );

  // Optional personalized guest line
  if (options.guestName) {
    ctx.fillStyle = '#2E6F67';
    ctx.font = `500 22px ${bodyFont}`;
    ctx.fillText(isTa ? 'சிறப்பு அழைப்பு' : 'A SPECIAL INVITATION FOR', cx, 392);
    ctx.fillStyle = '#0E4D52';
    ctx.font = `italic 600 44px ${serifFont}`;
    ctx.fillText(options.guestName, cx, 444);
  }

  // Couple names
  const namesBaseY = options.guestName ? 570 : 535;
  ctx.fillStyle = '#0E4D52';
  ctx.font = `600 ${isTa ? 78 : 112}px ${serifFont}`;
  ctx.fillText(isTa ? WEDDING_CONFIG.couple.groomTamil : WEDDING_CONFIG.couple.groomFirst, cx, namesBaseY);

  ctx.fillStyle = '#C88A6B';
  ctx.font = `italic 500 58px "Cormorant Garamond", Georgia, serif`;
  ctx.fillText('&', cx, namesBaseY + 72);

  ctx.fillStyle = '#0E4D52';
  ctx.font = `600 ${isTa ? 78 : 112}px ${serifFont}`;
  ctx.fillText(isTa ? WEDDING_CONFIG.couple.brideTamil : WEDDING_CONFIG.couple.brideFirst, cx, namesBaseY + 162);

  drawKolamDivider(ctx, cx, namesBaseY + 216, 200);

  // Tagline
  ctx.fillStyle = '#496061';
  ctx.font = `italic 500 ${isTa ? 28 : 34}px ${serifFont}`;
  ctx.fillText(
    isTa ? 'இரு இதயங்கள். ஓர் அழகிய தொடக்கம்.' : 'Two Hearts. One Beautiful Beginning.',
    cx,
    namesBaseY + 280,
  );

  // Date
  const dateY = namesBaseY + 356;
  ctx.fillStyle = '#0E4D52';
  ctx.font = `600 42px ${serifFont}`;
  ctx.fillText(isTa ? 'வியாழக்கிழமை · 18 பிப்ரவரி 2027' : 'THURSDAY · 18 FEBRUARY 2027', cx, dateY);

  // Event 1: Ceremony
  const ceremonyY = dateY + 95;
  ctx.fillStyle = '#A66A4D';
  ctx.font = `600 22px ${bodyFont}`;
  ctx.fillText(isTa ? 'சுப முகூர்த்தம்' : 'WEDDING CEREMONY', cx, ceremonyY);

  ctx.fillStyle = '#0E4D52';
  ctx.font = `600 32px ${serifFont}`;
  ctx.fillText(
    WEDDING_CONFIG.events.ceremony.timeDisplay[options.lang],
    cx,
    ceremonyY + 46,
  );

  ctx.fillStyle = '#496061';
  ctx.font = `400 24px ${bodyFont}`;
  ctx.fillText(WEDDING_CONFIG.events.ceremony.venueName[options.lang], cx, ceremonyY + 86);
  ctx.fillText(
    WEDDING_CONFIG.events.ceremony.addressLines[options.lang].join(', '),
    cx,
    ceremonyY + 120,
  );

  drawKolamDivider(ctx, cx, ceremonyY + 166, 130);

  // Event 2: Reception
  const receptionY = ceremonyY + 224;
  ctx.fillStyle = '#A66A4D';
  ctx.font = `600 22px ${bodyFont}`;
  ctx.fillText(isTa ? 'திருமண வரவேற்பு' : 'WEDDING RECEPTION', cx, receptionY);

  ctx.fillStyle = '#0E4D52';
  ctx.font = `600 32px ${serifFont}`;
  ctx.fillText(
    WEDDING_CONFIG.events.reception.timeDisplay[options.lang],
    cx,
    receptionY + 46,
  );

  ctx.fillStyle = '#496061';
  ctx.font = `400 24px ${bodyFont}`;
  ctx.fillText(WEDDING_CONFIG.events.reception.venueName[options.lang], cx, receptionY + 86);
  ctx.fillText(
    WEDDING_CONFIG.events.reception.addressLines[options.lang].join(', '),
    cx,
    receptionY + 120,
  );

  // Footer message
  ctx.fillStyle = '#0E4D52';
  ctx.font = `italic 500 28px ${serifFont}`;
  ctx.fillText(
    isTa ? 'உங்கள் வருகையே எங்களின் மிகப்பெரிய ஆசீர்வாதம்.' : 'Your presence is our greatest blessing.',
    cx,
    height - 122,
  );

  const dataUrl = canvas.toDataURL('image/png');
  const link = document.createElement('a');
  link.href = dataUrl;
  link.download = options.guestName
    ? 'mohan-deepika-personalized-invitation.png'
    : 'mohan-deepika-wedding-invitation.png';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
