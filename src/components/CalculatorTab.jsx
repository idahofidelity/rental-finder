import React, { useState } from 'react'
import { SectionTitle, Label, ResultCard, AlertBox } from './UI'
import { fmt } from '../utils/format'

function NumberField({ value, onChange, placeholder }) {
  return (
    <input
      type="number"
      value={value}
      onChange={e => onChange(e.target.value)}
      placeholder={placeholder}
      style={{ maxWidth: '160px' }}
    />
  )
}

export default function CalculatorTab() {
  const [rent, setRent] = useState('')
  const [renterInsurance, setRenterInsurance] = useState('')
  const [electric, setElectric] = useState('')
  const [water, setWater] = useState('')
  const [internet, setInternet] = useState('')
  const [petRent, setPetRent] = useState('')
  const [currentRent, setCurrentRent] = useState('')
  const [buyingCeiling, setBuyingCeiling] = useState('')

  const n = (v) => v === '' ? 0 : parseFloat(v)
  const hasRent = rent !== ''
  const hasCurrentRent = currentRent !== ''
  const hasCeiling = buyingCeiling !== ''

  const utilTotal = n(electric) + n(water) + n(internet)
  const trueTotal = n(rent) + n(renterInsurance) + n(petRent) + utilTotal
  const vsCurrentDiff = trueTotal - n(currentRent)
  const vsBuyingDiff = n(buyingCeiling) - trueTotal
  const verdictType = trueTotal <= n(buyingCeiling) ? 'go' : 'warn'

  return (
    <div>
      <SectionTitle style={{ marginTop: 0 }}>This Rental — Monthly Numbers</SectionTitle>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '16px' }}>
        <div>
          <Label>Monthly Rent</Label>
          <NumberField value={rent} onChange={setRent} placeholder="$" />

          <Label>Renters Insurance (mo)</Label>
          <NumberField value={renterInsurance} onChange={setRenterInsurance} placeholder="$" />

          <Label>Pet Rent / Fee (mo)</Label>
          <NumberField value={petRent} onChange={setPetRent} placeholder="$" />
        </div>
        <div>
          <Label>Electric / Gas (mo)</Label>
          <NumberField value={electric} onChange={setElectric} placeholder="$" />

          <Label>Water / Sewer / Trash (mo)</Label>
          <NumberField value={water} onChange={setWater} placeholder="$" />

          <Label>Internet (mo)</Label>
          <NumberField value={internet} onChange={setInternet} placeholder="$" />
        </div>
      </div>

      {!hasRent ? (
        <AlertBox type="info">Enter a monthly rent above to see the calculated totals.</AlertBox>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px', marginBottom: '18px' }}>
          <ResultCard label="Base Rent" value={fmt(n(rent))} sub="Advertised rent" />
          <ResultCard label="Utilities + Extras" value={fmt(utilTotal + n(renterInsurance) + n(petRent))} sub="Insurance, pet, utilities" />
          <ResultCard label="True Monthly Cost" value={fmt(trueTotal)} sub="Everything combined" colorVar="var(--accent)" />
        </div>
      )}

      <SectionTitle>Compare Against Your Situation</SectionTitle>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '16px' }}>
        <div>
          <Label>Your Current Rent (for comparison)</Label>
          <NumberField value={currentRent} onChange={setCurrentRent} placeholder="$" />
        </div>
        <div>
          <Label>Your Buying Budget Ceiling</Label>
          <NumberField value={buyingCeiling} onChange={setBuyingCeiling} placeholder="$" />
        </div>
      </div>

      {hasRent && hasCeiling && (
        <AlertBox type={verdictType}>
          {trueTotal <= n(buyingCeiling)
            ? `✓ This rental (${fmt(trueTotal)}/mo true cost) fits under your ${fmt(n(buyingCeiling))} buying-budget ceiling — ${fmt(vsBuyingDiff)}/mo of room. Moving here wouldn't strain the savings you're building toward land.`
            : `⚠ This rental (${fmt(trueTotal)}/mo true cost) exceeds your ${fmt(n(buyingCeiling))} buying-budget ceiling by ${fmt(Math.abs(vsBuyingDiff))}/mo. Worth asking whether the upgrade is worth slowing down your land savings.`}
        </AlertBox>
      )}

      {hasRent && hasCurrentRent && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
          <ResultCard
            label="vs. Your Current Rent"
            value={vsCurrentDiff >= 0 ? `+${fmt(vsCurrentDiff)}` : `-${fmt(Math.abs(vsCurrentDiff))}`}
            sub={vsCurrentDiff >= 0 ? 'More expensive per month' : 'Cheaper per month'}
            colorVar={vsCurrentDiff > 0 ? 'var(--warn)' : 'var(--green)'}
          />
          <ResultCard
            label="Annual Cost Difference"
            value={vsCurrentDiff >= 0 ? `+${fmt(vsCurrentDiff * 12)}` : `-${fmt(Math.abs(vsCurrentDiff) * 12)}`}
            sub="Over 12 months vs. current rent"
            colorVar={vsCurrentDiff > 0 ? 'var(--warn)' : 'var(--green)'}
          />
        </div>
      )}
    </div>
  )
}
