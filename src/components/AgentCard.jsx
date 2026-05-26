import React from 'react'
import styles from './AgentCard.module.css'

export default function AgentCard({ agent }) {
  const initials = agent.name.split(' ').map(w => w[0]).join('')
  return (
    <div className={styles.card}>
      <div className={styles.avatar} style={{ background: agent.color }}>{initials}</div>
      <div className={styles.name}>{agent.name}</div>
      <div className={styles.role}>{agent.role}</div>
      <div className={styles.stats}>
        <div><strong>{agent.deals}</strong><span>Deals</span></div>
        <div><strong>{agent.rating}★</strong><span>Rating</span></div>
        <div><strong>{agent.exp}</strong><span>Exp</span></div>
      </div>
      <button className={styles.btnContact}><i className="ri-phone-line"></i> Contact</button>
    </div>
  )
}
