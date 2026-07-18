import React, { useState, useEffect } from 'react'
import { STATUS_OPTIONS, AREA_OPTIONS } from '../data/seed'

const EMPTY = {
  address: '', rent: '', beds: '', baths: '', sqft: '', leaseLength: '',
  deposit: '', petPolicy: '', availableDate: '', area: AREA_OPTIONS[0],
  source: '', contact: '', status: 'researching', notes: '',
  dateAdded: new Date().toISOString().slice(0, 10),
}

function FormField({ label, children }) {
  return (
    <div style={{ marginBottom: '12px' }}>
      <div style={{ fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.8px', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: '4px' }}>{label}</div>
      {children}
    </div>
  )
}

export default function RentalForm({ editing, onSave, onClose }) {
  const [form, setForm] = useState(editing || EMPTY)
  useEffect(() => { setForm(editing || EMPTY) }, [editing])
  const set = (key, val) => setForm(prev => ({ ...prev, [key]: val }))

  const handleSubmit = () => {
    if (!form.address.trim()) return
    onSave({
      ...form,
      id: form.id || `r${Date.now()}`,
      rent: form.rent ? parseInt(form.rent) : null,
      deposit: form.deposit ? parseInt(form.deposit) : null,
    })
  }

  return (
    <div style={{
      position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100, padding: '20px',
    }} onClick={onClose}>
      <div style={{
        background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '8px',
        padding: '22px', maxWidth: '600px', width: '100%', maxHeight: '85vh', overflowY: 'auto',
      }} onClick={e => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', letterSpacing: '1.5px', color: 'var(--accent)' }}>
            {editing ? 'Edit Rental' : 'Add New Rental'}
          </div>
          <button onClick={onClose} style={{ background: 'none', border: 'none', color: 'var(--muted)', fontSize: '1.3rem', lineHeight: 1 }}>×</button>
        </div>

        <FormField label="Address *">
          <input value={form.address} onChange={e => set('address', e.target.value)} placeholder="123 N Example St, Post Falls, ID" />
        </FormField>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '10px' }}>
          <FormField label="Rent ($/mo)">
            <input type="number" value={form.rent} onChange={e => set('rent', e.target.value)} placeholder="1500" />
          </FormField>
          <FormField label="Beds">
            <input value={form.beds} onChange={e => set('beds', e.target.value)} placeholder="3" />
          </FormField>
          <FormField label="Baths">
            <input value={form.baths} onChange={e => set('baths', e.target.value)} placeholder="2" />
          </FormField>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
          <FormField label="Sqft">
            <input value={form.sqft} onChange={e => set('sqft', e.target.value)} placeholder="1200" />
          </FormField>
          <FormField label="Lease Length">
            <input value={form.leaseLength} onChange={e => set('leaseLength', e.target.value)} placeholder="12mo, month-to-month" />
          </FormField>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
          <FormField label="Deposit ($)">
            <input type="number" value={form.deposit} onChange={e => set('deposit', e.target.value)} />
          </FormField>
          <FormField label="Available Date">
            <input value={form.availableDate} onChange={e => set('availableDate', e.target.value)} placeholder="Aug 1, 2026" />
          </FormField>
        </div>

        <FormField label="Pet Policy">
          <input value={form.petPolicy} onChange={e => set('petPolicy', e.target.value)} placeholder="Cats OK, $25/mo pet rent" />
        </FormField>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
          <FormField label="Area">
            <select value={form.area} onChange={e => set('area', e.target.value)}>
              {AREA_OPTIONS.map(a => <option key={a} value={a}>{a}</option>)}
            </select>
          </FormField>
          <FormField label="Status">
            <select value={form.status} onChange={e => set('status', e.target.value)}>
              {STATUS_OPTIONS.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
            </select>
          </FormField>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
          <FormField label="Source">
            <input value={form.source} onChange={e => set('source', e.target.value)} placeholder="Zillow, Craigslist, etc." />
          </FormField>
          <FormField label="Contact">
            <input value={form.contact} onChange={e => set('contact', e.target.value)} placeholder="Landlord/agent name or number" />
          </FormField>
        </div>

        <FormField label="Notes">
          <textarea rows={3} value={form.notes} onChange={e => set('notes', e.target.value)} placeholder="Impressions, concerns, next steps..." />
        </FormField>

        <div style={{ display: 'flex', gap: '8px', marginTop: '18px' }}>
          <button onClick={handleSubmit} style={{ background: 'var(--accent)', color: 'var(--bg)', border: 'none', padding: '9px 20px', borderRadius: '4px', fontWeight: 700, fontSize: '0.85rem' }}>
            {editing ? 'Save Changes' : 'Add Rental'}
          </button>
          <button onClick={onClose} style={{ background: 'var(--surface2)', border: '1px solid var(--border)', color: 'var(--text)', padding: '9px 20px', borderRadius: '4px', fontWeight: 600, fontSize: '0.85rem' }}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  )
}
