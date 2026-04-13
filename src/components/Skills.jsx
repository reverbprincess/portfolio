import styles from './Skills.module.css'

const avaloqSkills = [
  'Avaloq Banking Suite',
  'Core Banking Implementation',
  'ABR/S Audit',
  'Release Management',
  'System & Release Upgrade',
  'Impact Analysis',
  'Technical Solution Design',
  'Parameterization & Setup',
  'User Acceptance Testing',
  'Technical Documentation',
]

const techSkills = [
  'SQL',
  'Oracle Database',
  'HTML / CSS',
  'JavaScript (ES6+)',
  'React',
  'Git & GitHub',
  'Vite',
  'Responsive Design',
]

const softSkills = [
  'Project Management',
  'Requirements Analysis',
  'Analysis & Design',
  'Professional Scrum Master I',
  'Business Analysis',
  'Critical Thinking',
  'Problem Solving',
  'Stakeholder Management',
]

const certifications = [
  { name: 'Professional Scrum Master I', issuer: 'Scrum.org', year: '2019' },
  { name: 'Oracle Database 12c: Advanced SQL', issuer: 'LinkedIn', year: '2024' },
  { name: 'Business Analysis Techniques for Business Transformation', issuer: 'LinkedIn', year: '2024' },
  { name: 'Critical Thinking for More Effective Communication', issuer: 'LinkedIn', year: '2024' },
  { name: 'Critical Thinking and Problem Solving', issuer: 'LinkedIn', year: '2024' },
]

export default function Skills() {
  return (
    <section id="skills" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.label}>Skills</div>
        <h2 className={styles.heading}>What I bring to the table</h2>
        <div className={styles.grid}>
          <div className={styles.card}>
            <h3 className={styles.cardTitle}>
              <span className={styles.dot} />
              Avaloq & Banking
            </h3>
            <ul className={styles.tagList}>
              {avaloqSkills.map(s => (
                <li key={s} className={styles.tag}>{s}</li>
              ))}
            </ul>
          </div>
          <div className={styles.card}>
            <h3 className={styles.cardTitle}>
              <span className={styles.dot} />
              Web Development
            </h3>
            <ul className={styles.tagList}>
              {techSkills.map(s => (
                <li key={s} className={styles.tag}>{s}</li>
              ))}
            </ul>
          </div>
          <div className={styles.card}>
            <h3 className={styles.cardTitle}>
              <span className={styles.dot} />
              Consulting & Soft Skills
            </h3>
            <ul className={styles.tagList}>
              {softSkills.map(s => (
                <li key={s} className={styles.tag}>{s}</li>
              ))}
            </ul>
          </div>
        </div>
        <div className={styles.certSection}>
          <h3 className={styles.certHeading}>
            <span className={styles.dot} />
            Licenses & Certifications
          </h3>
          <div className={styles.certList}>
            {certifications.map(c => (
              <div key={c.name} className={styles.certCard}>
                <span className={styles.certName}>{c.name}</span>
                <span className={styles.certMeta}>{c.issuer} · {c.year}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
