// wall-tokens.jsx — shared design tokens for the wall

const WALL_W = 13578;
const WALL_H = 1200;
const COL_W = WALL_W / 5; // 2715.6

const GOLD = '#d4a656';
const GOLD_DIM = 'rgba(212,166,86,0.35)';
const GOLD_FAINT = 'rgba(212,166,86,0.15)';
const CREAM = '#f0e6d2';
const BG = '#15181a';
const BG_CARD = '#1f2226';
const WHITE = '#ffffff';
const MUTED = 'rgba(240,230,210,0.65)';

const SERIF = '"Playfair Display", "Times New Roman", serif';
const SANS = '"Inter", system-ui, sans-serif';
const MONO = '"JetBrains Mono", ui-monospace, monospace';

// Column x-offsets (centers)
const COL_X = (i) => i * COL_W;

// Section header used across columns: tiny gold eyebrow + serif title + ornament
function SectionHeader({ eyebrow, title, width = 700, align = 'center', ornament = true }) {
  const alignStyle = align === 'center' ? { textAlign: 'center' } : { textAlign: 'left' };
  return (
    <div style={{ width, ...alignStyle }}>
      <div style={{
        fontFamily: SANS, fontSize: 22, fontWeight: 600,
        letterSpacing: '0.32em', color: GOLD,
        textTransform: 'uppercase', marginBottom: 26,
      }}>{eyebrow}</div>
      <div style={{
        fontFamily: SERIF, fontSize: 82, fontWeight: 700,
        color: CREAM, lineHeight: 1.05, letterSpacing: '-0.01em',
      }}>{title}</div>
      {ornament && (
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: align === 'center' ? 'center' : 'flex-start',
          gap: 12, marginTop: 22,
        }}>
          <div style={{ height: 1, width: 120, background: GOLD }} />
          <div style={{ width: 8, height: 8, background: GOLD, transform: 'rotate(45deg)' }} />
          <div style={{ height: 1, width: 120, background: GOLD }} />
        </div>
      )}
    </div>
  );
}

// Thin horizontal divider
function GoldDivider({ width = '100%', opacity = 1 }) {
  return (
    <div style={{
      width, height: 1,
      background: GOLD,
      opacity,
    }} />
  );
}

// Column frame: subtle left/right gold hairlines for depth
function ColumnGuides() {
  return (
    <>
      {[1, 2, 3, 4].map(i => (
        <div key={i} style={{
          position: 'absolute',
          left: i * COL_W - 0.5, top: 40, bottom: 40,
          width: 1,
          background: GOLD_FAINT,
        }} />
      ))}
    </>
  );
}

Object.assign(window, {
  WALL_W, WALL_H, COL_W, COL_X,
  GOLD, GOLD_DIM, GOLD_FAINT, CREAM, BG, BG_CARD, WHITE, MUTED,
  SERIF, SANS, MONO,
  SectionHeader, GoldDivider, ColumnGuides,
});
