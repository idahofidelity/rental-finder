import React, { useState } from 'react'
import { useLocalStorage } from './hooks/useLocalStorage'
import CalculatorTab from './components/CalculatorTab'
import SearchTab from './components/SearchTab'
import TrackerTab from './components/TrackerTab'

const TABS = { calc: '📊 Calculator', search: '🔎 Search', tracker: '📋 Tracker' }

export default function App() {
  const [activeTab, setActiveTab] = useLocalStorage('rental-finder-tab', 'search')

  return (
    <div className="app-shell" style={{ minHeight: '100vh', padding: '20px 24px 60px', maxWidth: '1100px', margin: '0 auto' }}>
      <header style={{ borderBottom: '2px solid var(--accent)', paddingBottom: '16px', marginBottom: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: '2.2rem', letterSpacing: '3px', color: 'var(--accent)', lineHeight: 1 }}>
            Rental Finder
          </div>
          <div style={{ color: 'var(--muted)', fontSize: '0.78rem', letterSpacing: '1.2px', textTransform: 'uppercase', marginTop: '4px' }}>
            North Idaho · Kootenai County
          </div>
        </div>

        <div className="tab-row" style={{ display: 'flex', gap: '6px' }}>
          {Object.entries(TABS).map(([tab, label]) => (
            <button key={tab} onClick={() => setActiveTab(tab)} style={{
              padding: '8px 16px',
              background: activeTab === tab ? 'rgba(200,168,75,0.15)' : 'var(--surface)',
              border: `1px solid ${activeTab === tab ? 'var(--accent)' : 'var(--border)'}`,
              borderRadius: '5px',
              color: activeTab === tab ? 'var(--accent)' : 'var(--muted)',
              fontWeight: 700, fontSize: '0.82rem',
            }}>
              {label}
            </button>
          ))}
        </div>
      </header>

      {activeTab === 'calc' && <CalculatorTab />}
      {activeTab === 'search' && <SearchTab />}
      {activeTab === 'tracker' && <TrackerTab />}
    </div>
  )
}
