import styles from './About.module.css'

export default function About() {
  return (
    <section id="about" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.label}>About</div>
        <div className={styles.grid}>
          <h2 className={styles.heading}>
            Bridging finance and technology, one implementation at a time.
          </h2>
          <div className={styles.body}>
            <p>
              I'm a <span className={styles.highlight}>Professional Scrum Master</span> and
              experienced <span className={styles.highlight}>Avaloq Software Engineer</span> currently
              working as Senior Technical Lead at HCLTech in Singapore. I specialise in
              core banking implementations, release management, and technical solution design.
            </p>
            <p>
              With over 12 years in the industry, I've worked across the Philippines and
              Singapore — delivering Avaloq projects for financial institutions, leading teams,
              and owning end-to-end implementations from Analysis & Design through to go-live.
            </p>
            <p>
              Skilled in SQL, Oracle Database, and Requirements Analysis, and a
              BS Computer Science graduate from the University of the Philippines Los Baños.
              Currently rebuilding my web development skills — starting with this portfolio.
            </p>
            <div className={styles.stats}>
              <div className={styles.stat}>
                <span className={styles.statNum}>12+</span>
                <span className={styles.statLabel}>Years Experience</span>
              </div>
              <div className={styles.stat}>
                <span className={styles.statNum}>8+</span>
                <span className={styles.statLabel}>Projects Delivered</span>
              </div>
              <div className={styles.stat}>
                <span className={styles.statNum}>2</span>
                <span className={styles.statLabel}>Countries</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
