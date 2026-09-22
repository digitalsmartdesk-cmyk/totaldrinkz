import { useState } from 'react'
import WholesalePortal from './portals/WholesalePortal.jsx'
import { USM_CONFIG } from './portals/usm/config.js'
import { TDZ_CONFIG } from './portals/tdz/config.js'

function Home({ onSelect }) {
  return (
    <div style={{
      minHeight: '100vh', background: '#f0f4f8',
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      fontFamily: "'Public Sans', Helvetica, Arial, sans-serif",
      padding: 32,
    }}>
      <h1 style={{ fontSize: 28, fontWeight: 800, color: '#0c1a35', marginBottom: 8 }}>Wholesale Portals</h1>
      <p style={{ fontSize: 15, color: '#6b7d9a', marginBottom: 48 }}>Select a portal to begin ordering.</p>
      <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap', justifyContent: 'center' }}>
        <PortalCard
          name="USM FMCG"
          tagline="Staples, Beverages, Snacks, Personal Care & Home Care"
          color="#0d3f3a"
          accent="#e07a1f"
          onClick={() => onSelect('usm')}
        />
        <PortalCard
          name="Total Drinkz"
          tagline="Health Drinks, Juices, Energy Drinks"
          color="#0e2d6e"
          accent="#2db84b"
          onClick={() => onSelect('tdz')}
        />
      </div>
    </div>
  )
}

function PortalCard({ name, tagline, color, accent, onClick }) {
  const [hover, setHover] = useState(false)
  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        width: 280, background: '#fff',
        border: `2px solid ${hover ? accent : '#dce4f0'}`,
        borderRadius: 8, padding: '32px 28px', cursor: 'pointer',
        boxShadow: hover ? '0 8px 24px rgba(0,0,0,0.10)' : 'none',
        transition: 'border-color 0.15s, box-shadow 0.15s',
      }}
    >
      <div style={{
        width: 48, height: 48, borderRadius: 8, background: color,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        marginBottom: 16,
      }}>
        <span style={{ color: accent, fontSize: 22, fontWeight: 800 }}>W</span>
      </div>
      <div style={{ fontSize: 18, fontWeight: 800, color: '#0c1a35', marginBottom: 8 }}>{name}</div>
      <div style={{ fontSize: 13, color: '#6b7d9a', lineHeight: 1.5 }}>{tagline}</div>
      <div style={{ marginTop: 24, fontSize: 13, fontWeight: 700, color: accent }}>Open portal →</div>
    </div>
  )
}

export default function App() {
  const [portal, setPortal] = useState(null)

  if (portal === 'usm') {
    return (
      <div>
        <BackBar label="← All Portals" onClick={() => setPortal(null)} color="#0d3f3a" />
        <WholesalePortal config={USM_CONFIG} />
      </div>
    )
  }

  if (portal === 'tdz') {
    return (
      <div>
        <BackBar label="← All Portals" onClick={() => setPortal(null)} color="#0e2d6e" />
        <WholesalePortal config={TDZ_CONFIG} />
      </div>
    )
  }

  return <Home onSelect={setPortal} />
}

function BackBar({ label, onClick, color }) {
  return (
    <div style={{ background: color, padding: '6px 32px' }}>
      <button
        onClick={onClick}
        style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.7)', fontSize: 12, cursor: 'pointer', padding: 0 }}
      >{label}</button>
    </div>
  )
}
