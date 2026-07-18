import React, { useState, useMemo } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { SEED_RENTALS, STATUS_OPTIONS, AREA_OPTIONS } from '../data/seed'
import RentalCard from './RentalCard'
import RentalForm from './RentalForm'
import { SectionTitle } from './UI'

export default function TrackerTab() {
  const [rentals, setRentals] = useLocalStorage('rental-finder-rentals', SEED_RENTALS)
  const [filters, setFilters] = useState({ search: '', status: '', area: '' })
  const [sortBy, setSortBy] = useState('rent_asc')
  const [formOpen, setFormOpen] = useState(false)
  const [editing, setEditing] = useState(null)

  const handleSave = (rental) => {
    setRentals(prev => {
      const exists = prev.some(r => r.id === rental.id)
      return exists ? prev.map(r => r.id === rental.id ? rental : r) : [...prev, rental]
    })
    setFormOpen(false)
    setEditing(null)
  }
  const handleDelete = (id) => {
    if (confirm('Delete this rental?')) setRentals(prev => prev.filter(r => r.id !== id))
  }
  const handleStatusChange = (id, status) => setRentals(prev => prev.map(r => r.id === id ? { ...r, status } : r))
  const handleEdit = (rental) => { setEditing(rental); setFormOpen(true) }
  const handleAddNew = () => { setEditing(null); setFormOpen(true) }

  const filtered = useMemo(() => {
    let result = [...rentals]
    if (filters.search) {
      const q = filters.search.toLowerCase()
      result = result.filter(r => r.address?.toLowerCase().includes(q) || r.contact?.toLowerCase().includes(q))
    }
    if (filters.status) result = result.filter(r => r.status === filters.status)
    if (filters.area) result = result.filter(r => r.area === filters.area)
    result.sort((a, b) => {
      if (sortBy === 'rent_asc') return (a.rent || Infinity) - (b.rent || Infinity)
      if (sortBy === 'rent_desc') return (b.rent || 0) - (a.rent || 0)
      if (sortBy === 'dateAdded_desc') return (b.dateAdded || '').localeCompare(a.dateAdded || '')
      return 0
    })
    return result
  }, [rentals, filters, sortBy])

  return (
    <div>
      <SectionTitle style={{ marginTop: 0 }}>Rentals You're Tracking</SectionTitle>

      <div className="toolbar-row" style={{
        display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center',
        marginBottom: '14px', padding: '12px 14px',
        background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '6px',
      }}>
        <input placeholder="Search address or contact..." value={filters.search}
          onChange={e => setFilters(prev => ({ ...prev, search: e.target.value }))}
          style={{ flex: '1 1 200px', minWidth: '160px' }} />
        <select value={filters.status} onChange={e => setFilters(prev => ({ ...prev, status: e.target.value }))} style={{ width: 'auto' }}>
          <option value="">All Statuses</option>
          {STATUS_OPTIONS.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
        </select>
        <select value={filters.area} onChange={e => setFilters(prev => ({ ...prev, area: e.target.value }))} style={{ width: 'auto' }}>
          <option value="">All Areas</option>
          {AREA_OPTIONS.map(a => <option key={a} value={a}>{a}</option>)}
        </select>
        <select value={sortBy} onChange={e => setSortBy(e.target.value)} style={{ width: 'auto' }}>
          <option value="rent_asc">Rent: Low to High</option>
          <option value="rent_desc">Rent: High to Low</option>
          <option value="dateAdded_desc">Recently Added</option>
        </select>
        <button onClick={handleAddNew} style={{
          background: 'var(--accent)', color: 'var(--bg)', border: 'none',
          padding: '8px 16px', borderRadius: '4px', fontWeight: 700, fontSize: '0.82rem', flexShrink: 0,
        }}>
          + Add Rental
        </button>
      </div>

      {filtered.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '50px 20px', color: 'var(--muted)' }}>
          {rentals.length === 0
            ? 'No rentals tracked yet. Find something on the Search tab, then add it here.'
            : 'No rentals match your filters.'}
        </div>
      ) : (
        filtered.map(rental => (
          <RentalCard key={rental.id} rental={rental} onEdit={handleEdit} onDelete={handleDelete} onStatusChange={handleStatusChange} />
        ))
      )}

      {formOpen && (
        <RentalForm editing={editing} onSave={handleSave} onClose={() => { setFormOpen(false); setEditing(null) }} />
      )}
    </div>
  )
}
