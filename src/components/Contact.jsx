import styles from './Contact.module.css'

export default function Contact() {
  return (
    <section id="contact" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.label}>Contact</div>
        <h2 className={styles.heading}>Let's work together</h2>
        <p className={styles.sub}>
          Whether you're looking for an Avaloq consultant, a web developer, or just want to connect — I'd love to hear from you.
        </p>
        <div className={styles.links}>
          <a href="mailto:pjgeneroso@gmail.com" className={styles.link}>
            <span className={styles.linkLabel}>Email</span>
            <span className={styles.linkValue}>pjgeneroso@email.com</span>
          </a>
          <a href="https://www.linkedin.com/in/princess-jane-g-a642b023/" target="_blank" rel="noreferrer" className={styles.link}>
            <span className={styles.linkLabel}>LinkedIn</span>
            <span className={styles.linkValue}>linkedin.com/in/princess-jane-g-a642b023</span>
          </a>
          <a href="https://github.com/reverbprincess" target="_blank" rel="noreferrer" className={styles.link}>
            <span className={styles.linkLabel}>GitHub</span>
            <span className={styles.linkValue}>github.com/reverbprincess</span>
          </a>
        </div>
      </div>
    </section>
  )
}
