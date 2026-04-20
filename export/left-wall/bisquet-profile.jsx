// bisquet-profile.jsx — Katherine Bisquet profile (left half of column)
// Mirrors OteroProfile but with an "Exiled" bar at the bottom that glows gold.

function BisquetProfile() {
  const t = useTime();
  // Gentle breathing glow on the whole exiled bar (slow, ~4s period)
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
          <img src="refs/bisquet.png" alt="Katherine Bisquet"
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
      }}>Katherine Bisquet</div>

      {/* Tags */}
      <div style={{
        fontFamily: SERIF, fontSize: 28, fontStyle: 'italic',
        color: GOLD, textAlign: 'center', marginTop: 14,
        letterSpacing: '0.08em',
      }}>
        Poet <span style={{ margin: '0 12px', opacity: 0.5 }}>·</span>
        Artist <span style={{ margin: '0 12px', opacity: 0.5 }}>·</span>
        Documentarian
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

      {/* Bio */}
      <div style={{
        fontFamily: SANS, fontSize: 30, lineHeight: 1.55,
        color: CREAM, textAlign: 'center', fontWeight: 300,
        maxWidth: 780, margin: '0 auto',
      }}>
        Co-organizer of the #00Bienal de la Habana and member of the 27N movement. Participated in the COVID-era hunger strike. Now an exiled Mellon Foundation Fellow at FIU.
      </div>

      {/* Exiled bar — gold accent, gentle breathing glow */}
      <div style={{
        position: 'absolute',
        left: leftPad, right: leftPad, bottom: 130,
        background: 'rgba(212,166,86,0.06)',
        padding: '26px 40px 28px',
        display: 'flex', flexDirection: 'column', alignItems: 'center',
        boxShadow: `0 0 ${20 + pulse * 40}px rgba(212,166,86,${0.12 + pulse * 0.22})`,
        transition: 'box-shadow 100ms',
      }}>
        {/* Gold left accent (steady) */}
        <div style={{
          position: 'absolute',
          left: 0, top: 0, bottom: 0, width: 4,
          background: GOLD,
        }} />
        <div style={{
          fontFamily: SANS, fontSize: 18, fontWeight: 700,
          letterSpacing: '0.4em', color: GOLD,
          textTransform: 'uppercase',
          opacity: 0.85 + pulse * 0.15,
        }}>Exiled</div>
        <div style={{
          fontFamily: SANS, fontSize: 26, fontWeight: 600,
          color: CREAM, marginTop: 10, letterSpacing: '0.02em',
        }}>Spain</div>
      </div>
    </div>
  );
}

Object.assign(window, { BisquetProfile });
