import './Timeline.css';

const MILESTONES = [
  {
    year: 'SEP 2022',
    side: 'left',
    title: 'Joined AUC',
    desc: 'Started Bachelor of Science in Data Science with minor in Business Administration. Awarded Egyptian Public Schools Scholarship (PSSF) and USAID UAMA.',
  },
  {
    year: 'JAN 2024',
    side: 'right',
    title: 'IEEE AUC Leadership',
    desc: 'Elected Vice President of IEEE AUC student branch. Led technical events and workshops across campus.',
  },
  {
    year: 'MAR 2025',
    side: 'left',
    title: 'ATHLON Sports Analytics',
    desc: 'First real professional role in football analytics. Built production data pipeline for Egyptian U-21 National Team. Contributed to World Cup qualification.',
  },
  {
    year: 'MAY 2026',
    side: 'right',
    title: 'Thesis Defense',
    desc: 'Defended ML thesis on ACL injury risk prediction in elite football. Three-model hybrid framework achieving ROC-AUC 0.993. Supervised by Dr. Noha Youssef.',
  },
  {
    year: 'JUN 2026',
    side: 'left',
    title: 'AUC Graduation',
    desc: 'Graduated with BSc in Data Science. Multiple scholarships. Ready for the next challenge.',
  },
];

export default function Timeline() {
  return (
    <section id="timeline" className="section">
      <div className="fade-in">
        <h2 className="section-heading">
          <span className="red">My</span> Journey
        </h2>
        <div className="heading-bar" />
      </div>

      <div className="timeline-container">
        <div className="timeline-line" />
        {MILESTONES.map((m, i) => (
          <div
            key={m.title}
            className={`timeline-item timeline-${m.side} fade-in`}
            style={{ transitionDelay: `${i * 0.1}s` }}
          >
            <div className="timeline-dot" />
            <div className="timeline-card card">
              <span className="timeline-year">{m.year}</span>
              <h3 className="timeline-title">{m.title}</h3>
              <p className="timeline-desc">{m.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
