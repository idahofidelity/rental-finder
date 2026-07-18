import React, { useState } from 'react'
import { StatusBadge } from './UI'
import { STATUS_OPTIONS } from '../data/seed'
import { fmt } from '../utils/format'

function Field({ label, value }) {
  if (!value) return null
  return (
    <div>
      <div style={{ fontSize: '0.63rem', fontWeight: 700, letterSpacing: '0.8px', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: '2px' }}>{label}</div>
      <div style={{ fontSize: '0.84rem', color: 'var(--text)', lineHeight: 1.5 }}>{value}</div>
    </div>
  )
}

export default function RentalCard({ rental, onEdit, onDelete, onStatusChange }) {
  const [expanded, setExpanded] = useState(false)

  return (
    <div style={{
      background: 'var(--surface)',
      border: `1px solid ${expanded ? 'var(--accent)' : 'var(--border)'}`,
      borderRadius: '6px', marginBottom: '8px', overflow: 'hidden', transition: 'border-color 0.15s',
    }}>
      <div
        className="listing-header-row"
        onClick={() => setExpanded(!expanded)}
        style={{
          display: 'grid', gridTemplateColumns: '1fr auto auto auto', gap: '10px',
          alignItems: 'center', padding: '12px 16px', cursor: 'pointer',
        }}
      >
        <div style={{ minWidth: 0 }}>
          <div style={{ fontWeight: 700, fontSize: '0.92rem', color: 'var(--text)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            {rental.address}
          </div>
          <div style={{ fontSize: '0.7rem', color: 'var(--muted)', marginTop: '2px' }}>
            {rental.beds || '—'}bd / {rental.baths || '—'}ba · {rental.area}
          </div>
        </div>
        <div style={{ textAlign: 'right', flexShrink: 0 }}>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.3rem', color: 'var(--accent2)', lineHeight: 1 }}>{fmt(rental.rent)}<span style={{ fontSize: '0.6rem', color: 'var(--muted)' }}>/mo</span></div>
          <div style={{ fontSize: '0.7rem', color: 'var(--muted)' }}>{rental.availableDate || 'Date unknown'}</div>
        </div>
        <div style={{ flexShrink: 0, display: 'flex', alignItems: 'center', gap: '8px' }} onClick={e => e.stopPropagation()}>
          <StatusBadge status={rental.status} options={STATUS_OPTIONS} size="sm" />
          <select value={rental.status} onChange={e => onStatusChange(rental.id, e.target.value)} style={{ width: 'auto', fontSize: '0.75rem', padding: '5px 8px' }}>
            {STATUS_OPTIONS.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
          </select>
        </div>
        <div style={{ color: 'var(--muted)', flexShrink: 0, fontSize: '0.8rem' }}>{expanded ? '▲' : '▼'}</div>
      </div>

      {expanded && (
        <div style={{ padding: '4px 16px 16px', borderTop: '1px solid var(--border)' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '12px', marginTop: '12px', marginBottom: '12px' }}>
            <Field label="Sqft" value={rental.sqft} />
            <Field label="Lease Length" value={rental.leaseLength} />
            <Field label="Deposit" value={rental.deposit ? fmt(rental.deposit) : null} />
            <Field label="Pet Policy" value={rental.petPolicy} />
            <Field label="Contact" value={rental.contact} />
            <Field label="Source" value={rental.source} />
          </div>

          {rental.notes && (
            <div style={{
              background: 'var(--surface2)', borderLeft: '3px solid var(--accent)', borderRadius: '0 4px 4px 0',
              padding: '10px 12px', marginBottom: '12px', fontSize: '0.83rem', color: 'var(--text)', lineHeight: 1.6,
            }}>
              {rental.notes}
            </div>
          )}

          <div style={{ display: 'flex', gap: '8px' }}>
            <button onClick={() => onEdit(rental)} style={{ background: 'var(--surface2)', border: '1px solid var(--border)', color: 'var(--text)', padding: '6px 14px', borderRadius: '4px', fontSize: '0.78rem', fontWeight: 600 }}>Edit</button>
            <button onClick={() => onDelete(rental.id)} style={{ background: 'var(--surface2)', border: '1px solid var(--red)', color: 'var(--red)', padding: '6px 14px', borderRadius: '4px', fontSize: '0.78rem', fontWeight: 600 }}>Delete</button>
          </div>
        </div>
      )}
    </div>
  )
}
