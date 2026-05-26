import React, { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import PropertyCard from './components/PropertyCard'
import AgentCard from './components/AgentCard'
import CtaBanner from './components/CtaBanner'
import { properties, agents } from './data/properties'
import styles from './App.module.css'

const TABS = ['All', 'Houses', 'Apartments', 'Plots', 'Commercial']
const typeMap = { Houses:'house', Apartments:'apt', Plots:'plot', Commercial:'commercial' }

export default function App() {
  const [activeTab, setActiveTab] = useState('All')

  const filtered = activeTab === 'All'
    ? properties
    : properties.filter(p => p.type === typeMap[activeTab])

  return (
    <div>
      <Navbar />
      <Hero />

      <section className={styles.section}>
        <div className={styles.header}>
          <h2 className={styles.title}>Featured Properties</h2>
          <button className={styles.seeAll}>View All →</button>
        </div>
        <div className={styles.tabs}>
          {TABS.map(tab => (
            <button
              key={tab}
              className={`${styles.tab} ${activeTab === tab ? styles.active : ''}`}
              onClick={() => setActiveTab(tab)}
            >{tab}</button>
          ))}
        </div>
        <div className={styles.grid}>
          {filtered.map(p => <PropertyCard key={p.id} property={p} />)}
        </div>
      </section>

      <section className={styles.section} style={{ paddingTop: 0 }}>
        <div className={styles.header}>
          <h2 className={styles.title}>Our Top Agents</h2>
          <button className={styles.seeAll}>All Agents →</button>
        </div>
        <div className={styles.agentsGrid}>
          {agents.map((a, i) => <AgentCard key={i} agent={a} />)}
        </div>
      </section>

      <CtaBanner />

      <footer className={styles.footer}>
        &copy; 2025 <span>AmanEstates</span> — Pakistan&apos;s Most Trusted Property Portal
      </footer>
    </div>
  )
}
