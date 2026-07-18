import React, { useState } from 'react'
import { SectionTitle, Label, RangeRow, ResultCard, AlertBox } from './UI'
import { fmt } from '../utils/format'

export default function CalculatorTab() {
  const [rent, setRent] = useState(1500)
  const [renterInsurance, setRenterInsurance] = useState(15)
  const [electric, setElectric] = useState(120)
  const [water, setWater] = useState(50)
  const [internet, setInternet] = useState(70)
  const [petRent, setPetRent] = useState(0)
  const [currentRent, setCurrentRent] = useState(1500)
  const [buyingCeiling, setBuyingCeiling] = useState(2000)

  const utilTotal = electric + water + internet
  const trueTotal = rent + renterInsurance + petRent + utilTotal
  const vsCurrentDiff = trueTotal - currentRent
  const vsBuyingDiff = buyingCeiling - trueTotal

  const verdictType = trueTotal <= buyingCeiling ? 'go' : 'warn'

  return (
    <div>
      <SectionTitle style={{ marginTop: 0 }}>This Rental — Monthly Numbers</SectionTitle>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '16px' }}>
        <div>
          <Label>Monthly Rent</Label>
          <RangeRow min={800} max={3000} step={25} value={rent} onChange={setRent} display={fmt(rent)} />

          <Label>Renters Insurance (mo)</Label>
          <RangeRow min={0} max={60} step={5} value={renterInsurance} onChange={setRenterInsurance} display={fmt(renterInsurance)} />

          <Label>Pet Rent / Fee (mo)</Label>
          <RangeRow min={0} max={100} step={5} value={petRent} onChange={setPetRent} display={fmt(petRent)} />
        </div>
        <div>
          <Label>Electric / Gas (mo)</Label>
          <RangeRow min={30} max={300} step={10} value={electric} onChange={setElectric} display={fmt(electric)} />

          <Label>Water / Sewer / Trash (mo)</Label>
          <RangeRow min={0} max={150} step={5} value={water} onChange={setWater} display={fmt(water)} />

          <Label>Internet (mo)</Label>
          <RangeRow min={0} max={150} step={5} value={internet} onChange={setInternet} display={fmt(internet)} />
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px', marginBottom: '18px' }}>
        <ResultCard label="Base Rent" value={fmt(rent)} sub="Advertised rent" />
        <ResultCard label="Utilities + Extras" value={fmt(utilTotal + renterInsurance + petRent)} sub="Insurance, pet, utilities" />
        <ResultCard label="True Monthly Cost" value={fmt(trueTotal)} sub="Everything combined" colorVar="var(--accent)" />
      </div>

      <SectionTitle>Compare Against Your Situation</SectionTitle>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '16px' }}>
        <div>
          <Label>Your Current Rent (for comparison)</Label>
          <RangeRow min={800} max={3000} step={25} value={currentRent} onChange={setCurrentRent} display={fmt(currentRent)} />
        </div>
        <div>
          <Label>Your Buying Budget Ceiling (from ni-homebuyer)</Label>
          <RangeRow min={1500} max={2500} step={50} value={buyingCeiling} onChange={setBuyingCeiling} display={fmt(buyingCeiling)} />
        </div>
      </div>

      <AlertBox type={verdictType}>
        {trueTotal <= buyingCeiling
          ? `✓ This rental (${fmt(trueTotal)}/mo true cost) fits under your ${fmt(buyingCeiling)} buying-budget ceiling — ${fmt(vsBuyingDiff)}/mo of room. Moving here wouldn't strain the savings you're building toward land.`
          : `⚠ This rental (${fmt(trueTotal)}/mo true cost) exceeds your ${fmt(buyingCeiling)} buying-budget ceiling by ${fmt(Math.abs(vsBuyingDiff))}/mo. Worth asking whether the upgrade is worth slowing down your land savings.`}
      </AlertBox>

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
    </div>
  )
}
