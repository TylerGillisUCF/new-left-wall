// bisquet-narrative-right.jsx — Hunger Strikes narrative (right half of column)
// Static editorial panel. Mirrors header rhythm of DecreesTimeline.

function HungerStrikesNarrative() {
  const panelLeft = 1357;
  const panelW = 1358;
  const lineW = 320;

  return (
    <div style={{
      position: 'absolute',
      left: panelLeft, top: 0,
      width: panelW, height: 1200,
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      padding: '130px 140px', boxSizing: 'border-box',
    }}>
      {/* Header */}
      <div style={{ textAlign: 'center' }}>
        <div style={{
          fontFamily: SANS, fontSize: 22, fontWeight: 600,
          letterSpacing: '0.4em', color: GOLD,
          textTransform: 'uppercase', marginBottom: 26,
        }}>Crisis and Resistance</div>
        <div style={{
          fontFamily: SERIF, fontSize: 96, fontWeight: 700,
          color: CREAM, lineHeight: 1.05, letterSpacing: '-0.01em',
        }}>Hunger Strikes</div>
        <div style={{
          fontFamily: SERIF, fontStyle: 'italic', fontSize: 32,
          color: MUTED, marginTop: 14,
        }}>During COVID Lockdown</div>
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          gap: 12, marginTop: 26, marginBottom: 56,
        }}>
          <div style={{ height: 1, width: lineW / 2, background: GOLD }} />
          <div style={{ width: 8, height: 8, background: GOLD, transform: 'rotate(45deg)' }} />
          <div style={{ height: 1, width: lineW / 2, background: GOLD }} />
        </div>
      </div>

      {/* Body */}
      <div style={{
        fontFamily: SANS, fontSize: 32, lineHeight: 1.6,
        color: CREAM, fontWeight: 300,
        textAlign: 'center', maxWidth: 900,
      }}>
        In 2020, the COVID-19 pandemic deepened Cuba's food crisis. When musician Denis Solís was sentenced to eight months in prison, members of the <span style={{ color: GOLD, fontWeight: 500 }}>San Isidro Movement</span> barricaded in their Havana headquarters. Some began hunger strikes, others hunger and thirst strikes, demanding freedom for Denis and for all Cubans.
        <div style={{ height: 18 }} />
        On <span style={{ color: GOLD, fontWeight: 500 }}>November 27, 2020</span>, hundreds of artists gathered at the Ministry of Culture in protest. Seven months later, the largest mass uprising since the 1959 revolution would erupt across the island.
      </div>
    </div>
  );
}

Object.assign(window, { HungerStrikesNarrative });
