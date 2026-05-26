import React from 'react'
import styles from './Hero.module.css'

export default function Hero() {
  return (
    <section className={styles.hero}>
      <h1>Find Your <span>Dream</span><br/>Property in Pakistan</h1>
      <p>Over 12,000+ verified listings across Lahore, Karachi, Islamabad & more</p>
      <div className={styles.searchBox}>
        <div className={styles.field}>
          <label>Purpose</label>
          <select><option>Buy</option><option>Rent</option><option>Invest</option></select>
        </div>
        <div className={styles.field}>
          <label>City</label>
          <select><option>Lahore</option><option>Karachi</option><option>Islamabad</option><option>Rawalpindi</option></select>
        </div>
        <div className={styles.field}>
          <label>Property Type</label>
          <select><option>House</option><option>Apartment</option><option>Plot</option><option>Commercial</option></select>
        </div>
        <div className={styles.field}>
          <label>Max Budget</label>
          <select><option>Any</option><option>50 Lac</option><option>1 Crore</option><option>2 Crore</option><option>5 Crore+</option></select>
        </div>
        <button className={styles.btnSearch}><i className="ri-search-line"></i> Search</button>
      </div>
      <div className={styles.stats}>
        <div><span>12K+</span><span>Listings</span></div>
        <div><span>4,800+</span><span>Happy Buyers</span></div>
        <div><span>250+</span><span>Agents</span></div>
        <div><span>15+</span><span>Cities</span></div>
      </div>
    </section>
  )
}
