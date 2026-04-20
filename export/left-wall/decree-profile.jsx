// decree-profile.jsx — Luis Manuel Otero profile (left half of column)
// Static portrait. Bio larger. "Currently Detained" moved up with glow pulse.

function OteroProfile() {
  const t = useTime();
  // Gentle breathing glow on the whole detained bar (slow, ~4s period)
  const pulse = 0.5 + 0.5 * Math.sin(t * (Math.PI * 2) / 4);

  const leftPad = 120;

  return (
    <div style={{
      position: 'absolute',
      left: 0, top: 0,
      width: 1357, height: 1200,
      padding: `110px ${leftPad}px`,
      boxSizing: 'border-box',
    }}>
      {/* Eyebrow */}
      <div style={{
        fontFamily: SANS, fontSize: 20, fontWeight: 600,
        letterSpacing: '0.4em', color: GOLD,
        textTransform: 'uppercase', textAlign: 'center',
        marginBottom: 36,
      }}>Featured Artist</div>

      {/* Portrait: static gold-bordered circle */}
      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 34 }}>
        <div style={{
          width: 340, height: 340,
          borderRadius: '50%',
          border: `3px solid ${GOLD}`,
          overflow: 'hidden',
          position: 'relative',
          boxShadow: `0 0 40px rgba(212,166,86,0.15)`,
        }}>
          <img src="refs/otero.jpg" alt="Luis Manuel Otero Alcántara"
            style={{
              width: '100%', height: '100%',
              objectFit: 'cover',
              transformOrigin: 'center 30%',
            }}
          />
        </div>
      </div>

      {/* Name */}
      <div style={{
        fontFamily: SERIF, fontSize: 68, fontWeight: 700,
        color: CREAM, textAlign: 'center',
        lineHeight: 1.1, letterSpacing: '-0.01em',
      }}>Luis Manuel Otero</div>

      {/* Tags */}
      <div style={{
        fontFamily: SERIF, fontSize: 28, fontStyle: 'italic',
        color: GOLD, textAlign: 'center', marginTop: 14,
        letterSpacing: '0.08em',
      }}>
        Artist <span style={{ margin: '0 12px', opacity: 0.5 }}>·</span>
        Activist <span style={{ margin: '0 12px', opacity: 0.5 }}>·</span>
        Prisoner
      </div>

      {/* Ornament */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        gap: 10, marginTop: 18, marginBottom: 28,
      }}>
        <div style={{ height: 1, width: 50, background: GOLD_DIM }} />
        <div style={{ width: 6, height: 6, background: GOLD, transform: 'rotate(45deg)' }} />
        <div style={{ height: 1, width: 50, background: GOLD_DIM }} />
      </div>

      {/* Bio — bumped to 26px */}
      <div style={{
        fontFamily: SANS, fontSize: 30, lineHeight: 1.55,
        color: CREAM, textAlign: 'center', fontWeight: 300,
        maxWidth: 780, margin: '0 auto',
      }}>
        Co-founder of the Digital Museum of Dissidence and the San Isidro Movement. Known for his critique of censorship and the scarcity defining daily life for most Cubans.
      </div>

      {/* Detained bar — moved up, with whole-bar glow pulse */}
      <div style={{
        position: 'absolute',
        left: leftPad, right: leftPad, bottom: 130,
        background: 'rgba(184,74,58,0.08)',
        padding: '26px 40px 28px',
        display: 'flex', flexDirection: 'column', alignItems: 'center',
        boxShadow: `0 0 ${20 + pulse * 40}px rgba(184,74,58,${0.15 + pulse * 0.25})`,
        transition: 'box-shadow 100ms',
      }}>
        {/* Red left accent (steady) */}
        <div style={{
          position: 'absolute',
          left: 0, top: 0, bottom: 0, width: 4,
          background: '#b84a3a',
        }} />
        <div style={{
          fontFamily: SANS, fontSize: 18, fontWeight: 700,
          letterSpacing: '0.4em', color: '#d96454',
          textTransform: 'uppercase',
          opacity: 0.85 + pulse * 0.15,
        }}>Currently Detained</div>
        <div style={{
          fontFamily: SANS, fontSize: 26, fontWeight: 600,
          color: CREAM, marginTop: 10, letterSpacing: '0.02em',
        }}>Guanajay Prison, Havana</div>
      </div>
    </div>
  );
}

Object.assign(window, { OteroProfile });
