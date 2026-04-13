import styles from './Projects.module.css'

const projects = [
  {
    number: '01',
    title: 'BTA Financial Limited',
    type: 'Core Banking Implementation',
    desc: 'Serving as Project Manager & Solution Manager for a full Core Banking implementation at BTA Financial Limited via HCLTech. Completed the Analysis & Design phase and currently driving delivery through implementation.',
    tags: ['Avaloq', 'Core Banking', 'Project Management', 'Solution Design'],
    outcome: 'Analysis & Design phase completed; implementation currently underway.',
  },
  {
    number: '02',
    title: 'BPI Release Upgrade 5.7',
    type: 'Release Management',
    desc: 'Led the BPI Release Upgrade 5.7 as Senior Developer at HCLTech. Responsible for analyzing upgrade impacts, implementing required changes, and ensuring system stability throughout the release cycle.',
    tags: ['Avaloq', 'Release Upgrade', 'Impact Analysis', 'HCLTech'],
    outcome: 'Successfully delivered system-stable release within timeline.',
  },
  {
    number: '03',
    title: 'Senior Application Consulting',
    type: 'Avaloq Consulting',
    desc: 'Delivered senior-level Avaloq application consulting at Luxoft Singapore for financial institutions. Handled technical solution design, requirements analysis, and end-to-end implementation support.',
    tags: ['Avaloq', 'Application Consulting', 'Requirements Analysis', 'Singapore'],
    outcome: '2+ years delivering consulting engagements across Singapore-based clients.',
  },
  {
    number: '04',
    title: 'Personal Portfolio Site',
    type: 'Web Development',
    desc: 'Designed and built this portfolio from scratch using React and Vite — a deliberate return to web development with a focus on clean, minimal design.',
    tags: ['React', 'Vite', 'CSS Modules', 'Responsive Design'],
    outcome: 'Deployed via GitHub Pages with a custom domain.',
  },
]

export default function Projects() {
  return (
    <section id="projects" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.label}>Projects</div>
        <h2 className={styles.heading}>Selected Work</h2>
        <div className={styles.list}>
          {projects.map(p => (
            <div key={p.number} className={styles.card}>
              <div className={styles.cardTop}>
                <span className={styles.number}>{p.number}</span>
                <span className={styles.type}>{p.type}</span>
              </div>
              <h3 className={styles.title}>{p.title}</h3>
              <p className={styles.desc}>{p.desc}</p>
              <p className={styles.outcome}>
                <span className={styles.outcomeLabel}>Outcome: </span>
                {p.outcome}
              </p>
              <div className={styles.tags}>
                {p.tags.map(tag => (
                  <span key={tag} className={styles.tag}>{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
