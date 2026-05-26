import React from 'react'
import styles from './Navbar.module.css'

export default function Navbar() {
  return (
    <nav className={styles.nav}>
      <div className={styles.logo}>Aman<span>Estates</span></div>
      <ul className={styles.links}>
        <li><a href="#">Buy</a></li>
        <li><a href="#">Rent</a></li>
        <li><a href="#">Sell</a></li>
        <li><a href="#">Agents</a></li>
        <li><a href="#">Blog</a></li>
      </ul>
      <div className={styles.right}>
        <i className="ri-phone-line"></i>
        <i className="ri-user-line"></i>
        <button className={styles.btnNav}>List Property</button>
      </div>
    </nav>
  )
}
