import React, { useState, useMemo } from 'react'
import { SectionTitle, AlertBox, Label } from './UI'
import { SEARCH_SITES, NORTH_IDAHO_COUNTIES, COUNTY_OPTIONS } from '../data/seed'

function slugify(city) {
  return city
    .toLowerCase()
    .replace(/'/g, '')
    .replace(/\./g, '')
    .replace(/\s+/g, '-')
}

function LaunchBtn({ site, url }) {
  return (
    <a href={url} target="_blank" rel="noopener noreferrer" style={{
      display: 'flex', flexDirection: 'column', gap: '2px',
      background: 'var(--surface2)', border: '1px solid var(--border)',
      borderRadius: '5px', padding: '12px 14px', textDecoration: 'none',
      color: 'var(--text)', transition: 'all 0.15s',
    }}
      onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--accent)'; e.currentTarget.style.background = 'rgba(200,168,75,0.06)' }}
      onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.background = 'var(--surface2)' }}
    >
      <span style={{ fontSize: '0.72rem', fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase', color: 'var(--accent)' }}>{site}</span>
      <span style={{ fontSize: '0.75rem', color: 'var(--accent)', marginTop: '3px' }}>→ Open Search ↗</span>
    </a>
  )
}

export default function SearchTab() {
  const [county, setCounty] = useState('Kootenai County')
  const [city, setCity] = useState('Coeur d\'Alene')

  const citiesInCounty = NORTH_IDAHO_COUNTIES[county] || []

  const handleCountyChange = (newCounty) => {
    setCounty(newCounty)
    setCity(NORTH_IDAHO_COUNTIES[newCounty][0])
  }

  const slug = useMemo(() => slugify(city), [city])

  return (
    <div>
      <SectionTitle style={{ marginTop: 0 }}>Search by County & City</SectionTitle>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '16px', maxWidth: '520px' }}>
        <div>
          <Label>County</Label>
          <select value={county} onChange={e => handleCountyChange(e.target.value)}>
            {COUNTY_OPTIONS.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        <div>
          <Label>City / Town</Label>
          <select value={city} onChange={e => setCity(e.target.value)}>
            {citiesInCounty.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
      </div>

      <AlertBox type="info">
        Links open pre-filtered to <strong>{city}</strong> where the site supports it. Smaller towns may not have dedicated pages on every site — the search will fall back to the site's general search if so. Craigslist and Facebook Marketplace search broader regional listings regardless of city selected — use their on-page filters to narrow further.
      </AlertBox>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '10px', marginBottom: '20px' }}>
        {SEARCH_SITES.map(s => (
          <LaunchBtn key={s.site} site={s.site} url={s.urlFor(slug)} />
        ))}
      </div>

      <SectionTitle>What to Check on Every Listing</SectionTitle>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
        {[
          'Lease length — month-to-month vs. 12-month',
          'Pet policy and pet rent/deposit',
          'Utilities included vs. tenant-paid',
          'Application fee and screening requirements',
          'Move-in date availability',
          'Renewal terms and rent increase history if disclosed',
        ].map(item => (
          <div key={item} style={{
            background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '5px',
            padding: '9px 12px', fontSize: '0.82rem', color: 'var(--muted)',
          }}>
            {item}
          </div>
        ))}
      </div>
    </div>
  )
}
