import React, { useState } from 'react'
import styles from './PropertyCard.module.css'

export default function PropertyCard({ property }) {
  const [fav, setFav] = useState(false)
  const { emoji, bg, badge, badgeType, price, title, loc, beds, baths, area } = property

  return (
    <div className={styles.card}>
      <div className={styles.imgBox} style={{ background: bg }}>
        <span className={styles.emoji}>{emoji}</span>
        {badge && <div className={`${styles.badge} ${styles[badgeType]}`}>{badge}</div>}
        <button
          className={`${styles.favBtn} ${fav ? styles.on : ''}`}
          onClick={() => setFav(!fav)}
        >
          <i className={`ri-heart-${fav ? 'fill' : 'line'}`}></i>
        </button>
      </div>
      <div className={styles.info}>
        <div className={styles.price}>{price}</div>
        <div className={styles.title}>{title}</div>
        <div className={styles.loc}><i className="ri-map-pin-line"></i>{loc}</div>
        <div className={styles.features}>
          {beds > 0 && <span><i className="ri-hotel-bed-line"></i> {beds} Beds</span>}
          {baths > 0 && <span><i className="ri-drop-line"></i> {baths} Baths</span>}
          <span><i className="ri-expand-left-right-line"></i> {area}</span>
        </div>
        <button className={styles.btnDetails}>
          <i className="ri-eye-line"></i> View Details
        </button>
      </div>
    </div>
  )
}
