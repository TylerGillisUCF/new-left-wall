// decree-timeline-right.jsx — Three Decrees timeline (right half of column)
// Reveal-as-you-go: each decree is hidden until the rail fill reaches its dot.
// Centered layout with balanced top/bottom whitespace.

const DECREES = [
  { year: '2018', number: 'Decree 349', desc: 'Prohibited art exhibition without state approval.' },
  { year: '2019', number: 'Decree 370', desc: 'Extended censorship into the digital realm.' },
  { year: '2021', number: 'Decree 35',  desc: 'Authorized internet shutdowns during protests.' },
];

function DecreesTimeline() {
  const t = useTime();
  const { duration } = useTimeline();

  // Layout (centered in the right half, balanced top/bottom)
  const panelLeft = 1357;
  const panelW = 1358;
  const railX = 380;          // relative to panel — visually centered column for rail + content
  const headerTop = 130;
  const railTop = 420;
  const railBottom = 1020;    // pulled up from 1100 so 2021 isn't near bottom
  const railH = railBottom - railTop;
  // Space three dots evenly with margins
  const dotYs = [
    railTop + railH * 0.08,
    railTop + railH * 0.50,
    railTop + railH * 0.92,
  ];

  // Header is static — always fully visible, no fade
  const headerOp = 1;
  const lineW = 320;

  // Reveal timing: 2018 at t0, 2019 at t0+5, 2021 at t0+10
  // Drive rail fill piecewise-linearly through the three dot positions.
  const t0 = 2.5;                // when 2018 is reached
  const t1 = t0 + 5;             // 2019
  const t2 = t0 + 10;            // 2021
  const outroStart = t2 + 2.0;   // small outro after last reveal
  const p0 = 0.08, p1 = 0.50, p2 = 0.92;

  // Rail fill progress 0..1 — piecewise linear so each reveal is exactly 5s apart
  let railP = 0;
  if (t < t0) {
    // ease in from 0 → p0 so the dot arrives at the first marker at exactly t0
    railP = clamp(t / t0, 0, 1) * p0;
  } else if (t < t1) {
    railP = p0 + (p1 - p0) * ((t - t0) / (t1 - t0));
  } else if (t < t2) {
    railP = p1 + (p2 - p1) * ((t - t1) / (t2 - t1));
  } else if (t < outroStart) {
    railP = p2 + (1 - p2) * ((t - t2) / (outroStart - t2));
  } else {
    railP = 1;
  }
  const fillH = railH * railP;
  const fillY = railTop + fillH;  // absolute y of the fill tip

  return (
    <div style={{
      position: 'absolute',
      left: panelLeft, top: 0,
      width: panelW, height: 1200,
      opacity: headerOp,
    }}>
      {/* Header */}
      <div style={{ textAlign: 'center', marginTop: headerTop }}>
        <div style={{
          fontFamily: SANS, fontSize: 22, fontWeight: 600,
          letterSpacing: '0.4em', color: GOLD,
          textTransform: 'uppercase', marginBottom: 26,
        }}>The Tightening Grip</div>
        <div style={{
          fontFamily: SERIF, fontSize: 96, fontWeight: 700,
          color: CREAM, lineHeight: 1.05, letterSpacing: '-0.01em',
        }}>Three Decrees</div>
        <div style={{
          fontFamily: SERIF, fontStyle: 'italic', fontSize: 32,
          color: MUTED, marginTop: 14,
        }}>That Silenced Cuban Artists</div>
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          gap: 12, marginTop: 22,
        }}>
          <div style={{ height: 1, width: lineW / 2, background: GOLD }} />
          <div style={{ width: 8, height: 8, background: GOLD, transform: 'rotate(45deg)', opacity: lineW > 100 ? 1 : 0 }} />
          <div style={{ height: 1, width: lineW / 2, background: GOLD }} />
        </div>
      </div>

      {/* Rail background (full) */}
      <div style={{
        position: 'absolute',
        left: railX, top: railTop,
        width: 2, height: railH,
        background: GOLD_FAINT,
      }} />
      {/* Rail fill */}
      <div style={{
        position: 'absolute',
        left: railX - 1, top: railTop,
        width: 4, height: fillH,
        background: `linear-gradient(180deg, ${GOLD} 0%, ${GOLD} 85%, rgba(212,166,86,0.6) 100%)`,
        boxShadow: `0 0 16px ${GOLD}`,
      }} />
      {/* Fill tip glow — parked at the top from the start, descends with railP */}
      <div style={{
        position: 'absolute',
        left: railX - 8, top: fillY - 8,
        width: 16, height: 16,
        borderRadius: '50%',
        background: '#fff',
        boxShadow: `0 0 28px 4px ${GOLD}, 0 0 10px 2px #fff`,
        opacity: railP < 1 ? 1 : 0,
      }} />

      {/* Decree entries — only reveal once rail fill reaches them */}
      {DECREES.map((d, i) => {
        const dotY = dotYs[i];
        // How far past this dot has the rail traveled? 0 = just arrived, 1+ = past
        const reachP = (fillY - dotY) / 80;   // 80px window for reveal
        const revealP = clamp(reachP, 0, 1);

        if (revealP <= 0) {
          // Draw an empty ring placeholder so rail visually passes through it.
          // Use the SAME dimensions as the revealed ring for consistency.
          return (
            <div key={i} style={{
              position: 'absolute',
              left: railX - 11, top: dotY - 11,
              width: 22, height: 22,
              borderRadius: '50%',
              border: `2px solid ${GOLD_FAINT}`,
              background: BG,
              boxSizing: 'border-box',
            }} />
          );
        }

        // Eased reveal
        const revealEase = Easing.easeOutCubic(revealP);
        // Active = most recently revealed that isn't yet surpassed enough
        const isActive = (fillY >= dotY) && (i === DECREES.length - 1 || fillY < dotYs[i + 1] - 20);
        const glowR = isActive ? 26 : 10;

        return (
          <React.Fragment key={i}>
            {/* Outer ring — 22x22, offset -11 so center is exactly dotY */}
            <div style={{
              position: 'absolute',
              left: railX - 11, top: dotY - 11,
              width: 22, height: 22,
              borderRadius: '50%',
              border: `2px solid ${GOLD}`,
              background: BG,
              boxSizing: 'border-box',
            }} />
            {/* Inner dot — 10x10, offset -5 so center is exactly dotY */}
            <div style={{
              position: 'absolute',
              left: railX - 5, top: dotY - 5,
              width: 10, height: 10,
              borderRadius: '50%',
              background: GOLD,
              boxShadow: `0 0 ${glowR}px ${GOLD}`,
            }} />

            {/* Content */}
            <div style={{
              position: 'absolute',
              left: railX + 44,
              top: dotY - 44,
              width: 820,
              opacity: revealEase,
              transform: `translateX(${(1 - revealEase) * 20}px)`,
            }}>
              <div style={{
                fontFamily: SERIF, fontSize: 74, fontWeight: 700,
                color: GOLD, lineHeight: 1,
                letterSpacing: '-0.01em',
              }}>{d.year}</div>
              <div style={{
                fontFamily: SERIF, fontSize: 44, fontWeight: 700,
                color: CREAM, marginTop: 8, lineHeight: 1.1,
              }}>{d.number}</div>
              {/* Underline draws with reveal */}
              <div style={{
                height: 2, width: revealEase * 200,
                background: GOLD, marginTop: 10,
                boxShadow: `0 0 8px ${GOLD}`,
              }} />
              <div style={{
                fontFamily: SANS, fontSize: 28, fontWeight: 300,
                color: CREAM,
                marginTop: 16, lineHeight: 1.5, maxWidth: 620,
              }}>{d.desc}</div>
            </div>
          </React.Fragment>
        );
      })}
    </div>
  );
}

Object.assign(window, { DecreesTimeline, DECREES });
