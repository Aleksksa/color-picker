import { useState, useEffect } from 'react';

// Fustat font — add to public/index.html if not already present:
// <link href="https://fonts.googleapis.com/css2?family=Fustat:wght@500&display=swap" rel="stylesheet">

const COLORS_ROW_1 = [
  { id: 1, color: '#fefefe', label: 'Snowdrift' },
  { id: 2, color: '#a8beda', label: 'Sky Mist' },
  { id: 3, color: '#f5b5e0', label: 'Bubblegum' },
  { id: 4, color: '#c2c87d', label: 'Pistachio' },
  { id: 5, color: '#f6ecc5', label: 'Vanilla Cream' },
];

const COLORS_ROW_2 = [
  { id: 6, color: '#d78c3b', label: 'Caramel Glaze' },
  { id: 7, color: '#ce530f', label: 'Sunset Ember' },
  { id: 8, color: '#c86b83', label: 'Blush Rose' },
  { id: 9, gradient: ['#9a85f7', '#4960df'], label: 'Iris Bloom' },
  { id: 10, gradient: ['#ebb9e7', '#828bff'], label: 'Aurora Glow' },
];

function CopyIcon() {
  return (
    <svg
      width="34"
      height="34"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#f4f3fa"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="9" y="9" width="10" height="10" rx="2" />
      <path d="M6 15a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h7" />
    </svg>
  );
}

function ColorSwatch({ swatch, selected, onSelect }) {
  const [isHovered, setIsHovered] = useState(false);

  const background = swatch.gradient
    ? `linear-gradient(180deg, ${swatch.gradient[0]}, ${swatch.gradient[1]})`
    : swatch.color;

  return (
    <div
      onClick={() => onSelect(swatch)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        padding: '8px',
        borderRadius: '80px',
        cursor: 'pointer',
        boxSizing: 'border-box',
        outline: selected ? '4px solid #ae70ff' : '4px solid transparent',
        outlineOffset: '1px',
        transition:
          'outline 0.15s ease, transform 0.18s ease, box-shadow 0.18s ease',
        transform: isHovered ? 'scale(1.04)' : 'scale(1)',
        boxShadow: isHovered
          ? '0 12px 26px rgba(0,0,0,0.45)'
          : '0 0 0 rgba(0,0,0,0)',
        position: 'relative',
      }}
    >
      <div
        style={{
          width: '48px',
          height: '48px',
          borderRadius: '50%',
          background,
          boxSizing: 'border-box',
        }}
      />
      {swatch.label && (
        <span
          style={{
            position: 'absolute',
            left: '50%',
            top: '-6px',
            transform: isHovered
              ? 'translate(-50%, -100%)'
              : 'translate(-50%, -80%)',
            background: 'rgba(36,36,36,0.96)',
            color: '#f4f3fa',
            padding: '6px 12px',
            borderRadius: '999px',
            fontFamily:
              "'Fustat', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
            fontSize: '11px',
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            whiteSpace: 'nowrap',
            pointerEvents: 'none',
            opacity: isHovered ? 1 : 0,
            transition: 'opacity 0.16s ease, transform 0.16s ease',
            boxShadow: '0 10px 22px rgba(0,0,0,0.6)',
          }}
        >
          {swatch.label}
        </span>
      )}
    </div>
  );
}

function ColorPicker({ onColorChange }) {
  const [activeTab, setActiveTab] = useState('Preset');
  const [selectedSwatch, setSelectedSwatch] = useState(COLORS_ROW_1[2]);
  const [hexInput, setHexInput] = useState(
    COLORS_ROW_1[2].color.replace('#', '').toUpperCase(),
  );

  useEffect(() => {
    if (onColorChange) {
      onColorChange(COLORS_ROW_1[2].color);
    }
  }, [onColorChange]);

  const handleHexChange = (value) => {
    const clean = value.toUpperCase().slice(0, 6);
    setHexInput(clean);
    if (onColorChange && clean.length === 6) {
      onColorChange(`#${clean}`);
    }
  };

  const handleSwatchSelect = (swatch) => {
    setSelectedSwatch(swatch);
    if (swatch.color) {
      const hex = swatch.color.replace('#', '').toUpperCase();
      setHexInput(hex);
      onColorChange?.(swatch.color);
    } else if (swatch.gradient) {
      const first = swatch.gradient[0].replace('#', '').toUpperCase();
      setHexInput(first);
      const gradientBackground = `linear-gradient(180deg, ${swatch.gradient[0]}, ${swatch.gradient[1]})`;
      onColorChange?.(gradientBackground);
    }
  };

  const handleCopy = () => {
    const cleanHex = hexInput.trim().slice(0, 6);
    if (!cleanHex) return;
    const value = `#${cleanHex}`;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(value).catch(() => {});
    }
  };

  return (
    <div
      style={{
        width: '401px',
        background: '#171717',
        borderRadius: '24px',
        padding: '24px',
        display: 'flex',
        flexDirection: 'column',
        gap: '32px',
        border: '2px solid rgba(69,67,72,0.23)',
        boxShadow: '8px 16px 28px rgba(0,0,0,0.16)',
        fontFamily:
          "'Fustat', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
        boxSizing: 'border-box',
      }}
    >
      {/* Segment Tabs */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'row',
          gap: '16px',
          borderRadius: '24px',
          boxShadow: '0 6px 42px rgba(20,19,21,0.12)',
        }}
      >
        {['Preset', 'Custom'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            style={{
              flex: 1,
              padding: '20px 24px',
              borderRadius: '20px',
              border: 'none',
              background:
                activeTab === tab ? 'rgba(70,70,70,0.8)' : 'transparent',
              color: activeTab === tab ? '#f5f4fa' : '#777579',
              fontFamily:
                "'Fustat', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
              fontWeight: 500,
              fontSize: '28px',
              letterSpacing: '-0.28px',
              lineHeight: 1,
              cursor: 'pointer',
              transition: 'background 0.2s ease, color 0.2s ease',
            }}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Color Swatch Row 1 */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'row',
          gap: '8px',
          alignItems: 'center',
          width: '100%',
        }}
      >
        {COLORS_ROW_1.map((swatch) => (
          <ColorSwatch
            key={swatch.id}
            swatch={swatch}
            selected={selectedSwatch?.id === swatch.id}
            onSelect={handleSwatchSelect}
          />
        ))}
      </div>

      {/* Color Swatch Row 2 */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'row',
          gap: '8px',
          alignItems: 'center',
          width: '100%',
        }}
      >
        {COLORS_ROW_2.map((swatch) => (
          <ColorSwatch
            key={swatch.id}
            swatch={swatch}
            selected={selectedSwatch?.id === swatch.id}
            onSelect={handleSwatchSelect}
          />
        ))}
      </div>

      {/* Hex Input + Confirm Button */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'row',
          gap: '12px',
          alignItems: 'center',
          width: '100%',
        }}
      >
        {/* Hex Input */}
        <div
          style={{
            flex: 1,
            minWidth: 0,
            height: '74px',
            borderRadius: '20px',
            background: 'rgba(95,95,95,0.4)',
            border: '2px solid rgba(115,111,119,0.25)',
            display: 'flex',
            alignItems: 'center',
            padding: '12px 24px',
            boxSizing: 'border-box',
            gap: '8px',
          }}
        >
          <span
            style={{
              color: '#c2c0c7',
              fontFamily:
                "'Fustat', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
              fontWeight: 500,
              fontSize: '28px',
              userSelect: 'none',
              flexShrink: 0,
            }}
          >
            HEX
          </span>
          <input
            type="text"
            value={hexInput}
            onChange={(e) => handleHexChange(e.target.value)}
            maxLength={6}
            style={{
              flex: 1,
              minWidth: 0,
              background: 'transparent',
              border: 'none',
              outline: 'none',
              color: '#c2c0c7',
              fontFamily:
                "'Fustat', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
              fontWeight: 500,
              fontSize: '28px',
              letterSpacing: '0.5px',
            }}
          />
        </div>

        {/* Confirm Button */}
        <button
          onClick={handleCopy}
          style={{
            width: '72px',
            height: '74px',
            background: '#9341ff',
            borderRadius: '24px',
            border: 'none',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            flexShrink: 0,
            transition: 'opacity 0.15s ease',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.opacity = '0.85')}
          onMouseLeave={(e) => (e.currentTarget.style.opacity = '1')}
        >
          <CopyIcon />
        </button>
      </div>
    </div>
  );
}

function App() {
  const [pageBackground, setPageBackground] = useState('#0d0d0d');

  return (
    <div
      style={{
        minHeight: '100vh',
        background: pageBackground,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        transition: 'background 0.28s ease-out',
      }}
    >
      <ColorPicker onColorChange={setPageBackground} />
    </div>
  );
}

export default App;
