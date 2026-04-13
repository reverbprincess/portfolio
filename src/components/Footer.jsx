import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <span className={styles.name}>Princess Jane Generoso</span>
        <span className={styles.copy}>© {new Date().getFullYear()} — All rights reserved</span>
      </div>
    </footer>
  )
}
