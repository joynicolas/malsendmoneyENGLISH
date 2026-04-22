/* global React */
// Mal primitives — faithful to the Figma component specs in /02-Components/components.

const { useState, useEffect, useRef, useMemo } = React;

// ────── Avatar ──────
function Avatar({ initials = 'AK', size = 56, color = 'var(--teal)', ring = false, style }) {
  const font = size >= 56 ? 22 : size >= 40 ? 16 : 13;
  return (
    <div style={{
      width: size, height: size, borderRadius: 999,
      background: color,
      color: 'var(--text-invert)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontWeight: 700, fontSize: font, lineHeight: 1,
      boxShadow: ring ? '0 0 0 3px var(--bg-app), 0 0 0 4px var(--teal)' : 'none',
      flexShrink: 0,
      position: 'relative',
      ...style,
    }}>
      {initials}
    </div>
  );
}

// ────── Button ──────
function Button({ children, variant = 'primary', state = 'default', onClick, style }) {
  const [pressed, setPressed] = useState(false);
  const disabled = state === 'disabled' || state === 'loading';
  const base = {
    height: 52, width: '100%', borderRadius: 12,
    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
    fontWeight: 500, fontSize: 16, lineHeight: 1,
    transition: 'transform .15s var(--ease), background .18s var(--ease), opacity .18s var(--ease)',
    transform: pressed && !disabled ? 'scale(.985)' : 'scale(1)',
    cursor: disabled ? 'default' : 'pointer',
  };
  const variants = {
    primary: {
      background: pressed ? 'var(--teal-dark)' : 'var(--teal)',
      color: 'var(--text-invert)',
      opacity: state === 'disabled' ? 0.4 : 1,
    },
    secondary: {
      background: 'var(--bg-card)',
      color: 'var(--text)',
      border: '1px solid var(--border)',
      opacity: state === 'disabled' ? 0.5 : 1,
    },
    ghost: {
      background: pressed ? 'var(--bg-chip)' : 'transparent',
      color: 'var(--text)',
      opacity: state === 'disabled' ? 0.4 : 1,
    },
  };
  return (
    <button
      onMouseDown={() => !disabled && setPressed(true)}
      onMouseUp={() => setPressed(false)}
      onMouseLeave={() => setPressed(false)}
      onTouchStart={() => !disabled && setPressed(true)}
      onTouchEnd={() => setPressed(false)}
      onClick={disabled ? undefined : onClick}
      disabled={disabled}
      style={{ ...base, ...variants[variant], ...style }}
    >
      {state === 'loading' ? (
        <span className="btn-spinner" aria-hidden="true" style={{
          width: 18, height: 18, borderRadius: 999,
          border: '2px solid rgba(255,255,255,.35)',
          borderTopColor: '#fff',
          animation: 'spin .8s linear infinite',
        }} />
      ) : children}
    </button>
  );
}

// ────── Status / app bar (matches Figma spec) ──────
function StatusBar() {
  return (
    <div style={{
      width: '100%', height: 54, padding: '16px 24px',
      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      fontFamily: 'Inter', color: 'var(--text)',
      flexShrink: 0,
    }}>
      <span style={{ fontWeight: 700, fontSize: 14, lineHeight: 1 }}>9:41</span>
      <span style={{ fontWeight: 500, fontSize: 12, letterSpacing: 2 }}>● ● ●</span>
    </div>
  );
}

function AppBar({ title, onBack, right, subtitle }) {
  return (
    <div style={{
      width: '100%', height: 56, padding: '0 16px',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      flexShrink: 0,
    }}>
      <button onClick={onBack} aria-label="Back" style={{
        width: 40, height: 40, borderRadius: 999,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 22, fontWeight: 500, color: 'var(--text)',
      }}>
        <svg width="20" height="18" viewBox="0 0 20 18" fill="none">
          <path d="M8 1L1 9l7 8M1 9h18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>
      <div style={{ flex: 1, textAlign: 'center', lineHeight: 1 }}>
        <div style={{ fontWeight: 700, fontSize: 18, color: 'var(--text)' }}>{title}</div>
        {subtitle && <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 4, fontWeight: 500 }}>{subtitle}</div>}
      </div>
      <div style={{ width: 40, height: 40, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        {right || null}
      </div>
    </div>
  );
}

// ────── Toast (Success kind) ──────
function Toast({ kind = 'success', title = 'Sent', detail = '', style }) {
  const palette = {
    success: { bg: 'var(--success-bg)', dot: 'var(--success)' },
    error:   { bg: 'var(--error-bg)',   dot: 'var(--error)' },
    info:    { bg: 'var(--teal-tint)',  dot: 'var(--teal)' },
    warn:    { bg: 'var(--warn-bg)',    dot: 'var(--warn)' },
  }[kind];
  return (
    <div style={{
      width: '100%', borderRadius: 12, background: palette.bg,
      padding: '14px 16px', display: 'flex', gap: 12, alignItems: 'center',
      animation: 'slideUp .4s var(--ease-out) both',
      ...style,
    }}>
      <span style={{ width: 8, height: 8, borderRadius: 999, background: palette.dot, flexShrink: 0 }} />
      <div style={{ display: 'flex', flexDirection: 'column', gap: 2, flex: 1 }}>
        <div style={{ fontWeight: 700, fontSize: 14, color: 'var(--text)', lineHeight: 1.15 }}>{title}</div>
        <div style={{ fontSize: 12, color: 'var(--text-muted)', lineHeight: 1.3 }}>{detail}</div>
      </div>
    </div>
  );
}

// ────── Keypad ──────
function Keypad({ onPress }) {
  const keys = ['1','2','3','4','5','6','7','8','9','.','0','⌫'];
  return (
    <div style={{
      display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)',
      gap: 6, padding: '8px 8px 10px', width: '100%',
      background: 'linear-gradient(to bottom, transparent, rgba(11,15,18,0.02))',
    }}>
      {keys.map((k) => <KeypadKey key={k} label={k} onPress={onPress} />)}
    </div>
  );
}
function KeypadKey({ label, onPress }) {
  const [pressed, setPressed] = useState(false);
  return (
    <button
      onMouseDown={() => setPressed(true)}
      onMouseUp={() => setPressed(false)}
      onMouseLeave={() => setPressed(false)}
      onTouchStart={() => setPressed(true)}
      onTouchEnd={() => setPressed(false)}
      onClick={() => onPress(label)}
      style={{
        height: 52, borderRadius: 12,
        background: pressed ? 'rgba(11,15,18,0.06)' : 'transparent',
        fontFamily: 'Inter', fontWeight: 500, fontSize: 24, color: 'var(--text)',
        transition: 'background .12s var(--ease), transform .12s var(--ease)',
        transform: pressed ? 'scale(.97)' : 'scale(1)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        userSelect: 'none',
      }}>
      {label === '⌫' ? (
        <svg width="24" height="20" viewBox="0 0 24 20" fill="none">
          <path d="M8 3L1 10L8 17H21C22.1 17 23 16.1 23 15V5C23 3.9 22.1 3 21 3H8Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"/>
          <path d="M12 7L18 13M18 7L12 13" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
        </svg>
      ) : label}
    </button>
  );
}

// ────── Card (generic wrapper) ──────
function Card({ children, style, focused = false, onClick }) {
  return (
    <div onClick={onClick} style={{
      background: 'var(--bg-card)',
      border: focused ? '1px solid var(--border-strong)' : '1px solid var(--border)',
      borderRadius: 16,
      transition: 'border-color .2s var(--ease), box-shadow .2s var(--ease)',
      boxShadow: focused ? '0 0 0 3px rgba(11,15,18,0.04)' : 'none',
      ...style,
    }}>
      {children}
    </div>
  );
}

// ────── Contact row ──────
function ContactRow({ initials, name, sub, meta, onClick, color }) {
  const [pressed, setPressed] = useState(false);
  return (
    <button
      onMouseDown={() => setPressed(true)}
      onMouseUp={() => setPressed(false)}
      onMouseLeave={() => setPressed(false)}
      onTouchStart={() => setPressed(true)}
      onTouchEnd={() => setPressed(false)}
      onClick={onClick}
      style={{
        width: '100%',
        display: 'flex', alignItems: 'center', gap: 12,
        padding: '10px 16px',
        background: pressed ? 'rgba(11,15,18,0.04)' : 'transparent',
        textAlign: 'left',
        transition: 'background .12s var(--ease)',
      }}>
      <Avatar initials={initials} size={40} color={color || 'var(--teal)'} />
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 14, fontWeight: 500, color: 'var(--text)', lineHeight: 1.2, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{name}</div>
        <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 3, lineHeight: 1.2 }}>{sub}</div>
      </div>
      {meta && (
        <div style={{ fontSize: 10, color: 'var(--text-muted)', fontWeight: 500, textAlign: 'right', whiteSpace: 'nowrap' }}>
          {meta}
        </div>
      )}
    </button>
  );
}

// ────── Chip ──────
function Chip({ children, active = false, onClick, icon }) {
  const [pressed, setPressed] = useState(false);
  return (
    <button
      onMouseDown={() => setPressed(true)}
      onMouseUp={() => setPressed(false)}
      onMouseLeave={() => setPressed(false)}
      onClick={onClick}
      style={{
        height: 32, padding: '0 12px', borderRadius: 999,
        display: 'inline-flex', alignItems: 'center', gap: 6,
        background: active ? 'var(--bg-black)' : 'var(--bg-card)',
        color: active ? 'var(--text-invert)' : 'var(--text)',
        border: active ? '1px solid var(--bg-black)' : '1px solid var(--border)',
        fontSize: 12, fontWeight: 500,
        transition: 'all .15s var(--ease)',
        transform: pressed ? 'scale(.97)' : 'scale(1)',
        whiteSpace: 'nowrap',
        flexShrink: 0,
      }}>
      {icon}
      {children}
    </button>
  );
}

// Expose
Object.assign(window, {
  Avatar, Button, StatusBar, AppBar, Toast, Keypad, Card, ContactRow, Chip,
});
