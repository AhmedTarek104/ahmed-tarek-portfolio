import './Experience.css';

const JOBS = [
  {
    company: 'ATHLON Sports Analytics (now REE)',
    role: 'Data Analyst & Data Engineer',
    period: 'Jan 2025 - Mar 2025',
    location: 'Cairo, Egypt',
    type: 'Full-time Hybrid',
    bullets: [
      'Built production Python + Firebase ETL pipeline processing 10 event types from real match tracking data',
      'Supported Egyptian U-21 National Team coaching staff across 4 competitive matches during FIFA African Championship 2025',
      'Contributed to Egypt\'s U-20 World Cup qualification (first since 2013) through real-time match analytics',
      'Designed KPI models for ball possession, shot accuracy, and player involvement metrics',
    ],
  },
  {
    company: 'Onsi Sawiris School of Business, AUC',
    role: 'Teaching Assistant',
    period: 'Sept 2024 - Present',
    location: 'Cairo, Egypt',
    type: null,
    bullets: [
      'Delivered training sessions guiding students in business simulations and analytics interpretation',
      'Assisted students in building reports and making data-driven decisions',
    ],
  },
  {
    company: 'Maroon Company',
    role: 'Sales & Data Analyst',
    period: 'Sept 2024 - Oct 2024',
    location: 'Cairo, Egypt',
    type: null,
    bullets: [
      'Analyzed 1,152 real bookings across 16+ studio units with multi-currency revenue data (EGP, USD, EUR, SAR)',
      'Identified 3 customer segments via K-means clustering, revealing that 37 "Repeat High Spenders" drove disproportionate revenue',
      'Built Tableau dashboards for client stakeholders',
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="fade-in">
        <h2 className="section-heading">
          <span className="red">Work</span> Experience
        </h2>
        <div className="heading-bar" />
      </div>

      <div className="experience-list">
        {JOBS.map((job, i) => (
          <div key={job.company} className="exp-card card fade-in" style={{ transitionDelay: `${i * 0.1}s` }}>
            <div className="exp-header">
              <div className="exp-left">
                <h3 className="exp-company">{job.company}</h3>
                <p className="exp-role">{job.role}</p>
              </div>
              <div className="exp-right">
                <span className="exp-period">{job.period}</span>
                <span className="exp-location">{job.location}</span>
                {job.type && <span className="exp-type">{job.type}</span>}
              </div>
            </div>
            <ul className="exp-bullets">
              {job.bullets.map(b => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
