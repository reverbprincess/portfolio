import styles from './Experience.module.css'

const experiences = [
  {
    role: 'Senior Technical Lead',
    company: 'HCLTech · Singapore (Hybrid)',
    period: 'Jan 2025 — Present',
    desc: 'Delivering across both engineering and program leadership. Led the BPI Release Upgrade 5.7 as Main Developer, owning impact analysis, implementation, and release. Currently serving as Project Manager & Solution Manager for a Core Banking implementation at BTA Financial Limited.',
    tags: ['Project Management', 'Technical Solution Design', 'Core Banking', 'Release Management'],
  },
  {
    role: 'Senior Application Consultant',
    company: 'Luxoft Singapore · Singapore',
    period: 'Nov 2022 — Dec 2024',
    desc: 'Senior Avaloq consultant delivering application consulting services for financial institutions in Singapore. Responsible for technical solution design, requirements analysis, and implementation delivery.',
    tags: ['Avaloq', 'Application Consulting', 'Requirements Analysis', 'Singapore'],
  },
  {
    role: 'Senior Software Engineer → Software Engineer',
    company: 'Avaloq · Manila, Philippines',
    period: 'Jan 2019 — Oct 2022',
    desc: 'Progressive roles at Avaloq spanning Software Engineer to Senior Software Engineer. Served as Auditor for ABR/S. Responsible for engineering, configuration, and quality assurance on core banking modules.',
    tags: ['Avaloq', 'ABR/S Audit', 'SQL', 'Oracle Database'],
  },
  {
    role: 'Software Engineer Associate',
    company: 'Avaloq · Manila, Philippines',
    period: 'Jul 2017 — Dec 2018',
    desc: 'Started at Avaloq as a Software Engineer Associate, building deep expertise in Avaloq Banking Suite configuration, parameterization, and core banking processes.',
    tags: ['Avaloq', 'Core Banking', 'Parameterization'],
  },
  {
    role: 'Developer',
    company: 'Avaloq · Makati City, Philippines',
    period: 'Jan 2014 — Apr 2016',
    desc: 'Early Avaloq career as a Developer, contributing to banking platform implementations and gaining hands-on technical experience in the Avaloq ecosystem.',
    tags: ['Avaloq', 'Development', 'Banking'],
  },
  {
    role: 'Junior Developer',
    company: 'SOFGEN · Makati City, Philippines',
    period: 'Oct 2012 — Dec 2013',
    desc: 'Started career as a Junior Developer, building foundational skills in software development and financial technology solutions.',
    tags: ['Software Development', 'Fintech', 'Junior'],
  },
]

export default function Experience() {
  return (
    <section id="experience" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.label}>Experience</div>
        <h2 className={styles.heading}>Career Timeline</h2>
        <div className={styles.timeline}>
          {experiences.map((exp, i) => (
            <div key={i} className={styles.item}>
              <div className={styles.line}>
                <div className={styles.node} />
              </div>
              <div className={styles.content}>
                <div className={styles.meta}>
                  <span className={styles.period}>{exp.period}</span>
                </div>
                <h3 className={styles.role}>{exp.role}</h3>
                <p className={styles.company}>{exp.company}</p>
                <p className={styles.desc}>{exp.desc}</p>
                <div className={styles.tags}>
                  {exp.tags.map(tag => (
                    <span key={tag} className={styles.tag}>{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
