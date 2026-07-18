import React from 'react'

export function SectionTitle({ children, style }) {
  return (
    <div style={{
      fontFamily: 'var(--font-display)', fontSize: '1rem', letterSpacing: '2px',
      color: 'var(--accent)', textTransform: 'uppercase',
      borderBottom: '1px solid var(--border)', paddingBottom: '5px',
      marginBottom: '12px', marginTop: '18px', ...style,
    }}>
      {children}
    </div>
  )
}

export function Label({ children }) {
  return (
    <div style={{
      fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.8px',
      textTransform: 'uppercase', color: 'var(--muted)',
      marginBottom: '3px', marginTop: '10px',
    }}>
      {children}
    </div>
  )
}

export function RangeRow({ min, max, step, value, onChange, display }) {
  return (
    <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
      <input type="range" min={min} max={max} step={step} value={value}
        onChange={e => onChange(parseFloat(e.target.value))} style={{ flex: 1 }} />
      <div style={{
        minWidth: '70px', background: 'var(--surface2)', border: '1px solid var(--border)',
        padding: '4px 8px', borderRadius: '4px', textAlign: 'right',
        fontSize: '0.85rem', color: 'var(--accent2)', fontWeight: 600, flexShrink: 0,
      }}>
        {display}
      </div>
    </div>
  )
}

export function ResultCard({ label, value, sub, colorVar }) {
  return (
    <div style={{
      background: 'var(--surface)', border: `1px solid ${colorVar || 'var(--border)'}`,
      borderRadius: '6px', padding: '12px 14px',
    }}>
      <div style={{ fontSize: '0.68rem', fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: '3px' }}>{label}</div>
      <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.7rem', color: colorVar || 'var(--accent2)', lineHeight: 1 }}>{value}</div>
      {sub && <div style={{ fontSize: '0.72rem', color: 'var(--muted)', marginTop: '3px' }}>{sub}</div>}
    </div>
  )
}

export function AlertBox({ type = 'info', children }) {
  const styles = {
    warn: { bg: 'rgba(224,158,82,0.08)', border: 'var(--warn)', color: 'var(--warn)' },
    info: { bg: 'var(--surface2)', border: 'var(--accent)', color: 'var(--muted)' },
    go: { bg: 'rgba(82,183,136,0.08)', border: 'var(--green)', color: 'var(--green)' },
    stop: { bg: 'rgba(224,82,82,0.08)', border: 'var(--red)', color: 'var(--red)' },
  }
  const s = styles[type] || styles.info
  return (
    <div style={{
      background: s.bg, borderLeft: `3px solid ${s.border}`, borderRadius: '0 5px 5px 0',
      padding: '10px 13px', marginBottom: '12px', fontSize: '0.83rem', color: s.color, lineHeight: 1.6,
    }}>
      {children}
    </div>
  )
}

export function StatusBadge({ status, options, size = 'md' }) {
  const opt = options.find(s => s.value === status) || options[0]
  const pad = size === 'sm' ? '2px 8px' : '4px 11px'
  const font = size === 'sm' ? '0.65rem' : '0.72rem'
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: '5px',
      backgroundColor: `color-mix(in srgb, ${opt.color} 18%, transparent)`,
      color: opt.color, padding: pad, borderRadius: '3px', fontSize: font,
      fontWeight: 700, letterSpacing: '0.6px', textTransform: 'uppercase', whiteSpace: 'nowrap',
    }}>
      <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: opt.color, flexShrink: 0 }} />
      {opt.label}
    </span>
  )
}
