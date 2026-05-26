import React from 'react'
import styles from './CtaBanner.module.css'

export default function CtaBanner() {
  return (
    <div className={styles.banner}>
      <div>
        <h2>Apni Property List Karein</h2>
        <p>Free listing — thousands of buyers aapki property dekh sakte hain aaj hi!</p>
      </div>
      <div className={styles.btns}>
        <button className={styles.btnGold}>Free Mein List Karein</button>
        <button className={styles.btnOutline}>Learn More</button>
      </div>
    </div>
  )
}
