import styles from './Hero.module.css'

export default function Hero() {
  return (
    <section id="hero" className={styles.hero}>
      <div className={styles.content}>
        <p className={styles.greeting}>Hi, I'm</p>
        <h1 className={styles.name}>Princess Jane<br />Generoso</h1>
        <p className={styles.title}>
          Senior Technical Lead @ HCLTech
          <span className={styles.accent}> · </span>
          Avaloq Engineer
          <span className={styles.accent}> · </span>
          Professional Scrum Master I
        </p>
        <p className={styles.tagline}>
          12+ years delivering core banking implementations across the Philippines and Singapore.
          Specialising in Avaloq, release management, and technical solution design.
        </p>
        <div className={styles.cta}>
          <a href="#projects" className={styles.btnPrimary}>View My Work</a>
          <a href="#contact" className={styles.btnSecondary}>Get In Touch</a>
        </div>
      </div>
      <div className={styles.decoration} aria-hidden="true">
        <div className={styles.ring} />
        <div className={styles.dot} />
      </div>
    </section>
  )
}
