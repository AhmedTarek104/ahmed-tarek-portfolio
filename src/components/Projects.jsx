import { useState } from 'react';
import './Projects.css';

const REPORTS = [
  {
    title: 'Julian Alvarez',
    tag: 'ATLETICO MADRID - LA LIGA',
    claim: '"The Presser Who Finishes Like a Poacher"',
    detail: "Why Alvarez is built for Flick's Barcelona - 5-act tactical analysis, 94/100 fit score",
    stat: '22 Goals - P91 Pressing - +5.2 xG Overperformance',
    pdfUrl: '/Julian_Alvarez_ScoutEdge.pdf',
  },
  {
    title: 'Hamza Abdelkarim',
    tag: 'FC BARCELONA (via AL AHLY) - AGE 18',
    claim: '"Why Barcelona Moved in Four Months"',
    detail: "Why Al Ahly's academy produced a player Barcelona couldn't wait for - mentality as a scoutable trait",
    stat: '8 Goals - 11 Appearances - EUR 1.5M Permanent',
    pdfUrl: '/Hamza_Abdelkarim_ScoutEdge.pdf',
  },
  {
    title: 'Haaland vs Joao Pedro',
    tag: 'MAN CITY vs CHELSEA - PL 2025/26',
    claim: '"Two Strikers, Two Systems"',
    detail: 'Why Haaland and Joao Pedro solve completely different problems - comparative 5-act breakdown',
    stat: '27 vs 15 Goals - Volume vs Precision - System Demands',
    pdfUrl: '/Haaland_vs_JoaoPedro_ScoutEdge.pdf',
  },
];

const ALL_PROJECTS = [
  {
    title: 'ScoutEdge v2',
    category: 'Football Intelligence',
    description: 'Al Ahly-focused scouting platform covering 3,090 players across 13 leagues. Six analytical tabs: Squad Intelligence, Player Discovery, Replacement Finder, Market Intelligence.',
    tech: ['Python', 'Plotly Dash', 'FBref', 'Transfermarkt', 'Railway'],
    liveUrl: 'https://practical-hope-production-87ab.up.railway.app/',
    githubUrl: 'https://github.com/AhmedTarek104/scoutedge-v2',
    highlight: '3,090 players - 13 leagues - Live',
  },
  {
    title: 'ACL Injury Risk Predictor',
    category: 'Football Intelligence',
    description: 'Thesis: hybrid ML fusion model combining physiological load data and biomechanical movement patterns. Clinical risk score across four tiers: LOW, MODERATE, ELEVATED, CRITICAL.',
    tech: ['Python', 'Random Forest', 'Gradient Boosting', 'SoccerMon', 'SportsPose'],
    githubUrl: 'https://github.com/AhmedTarek104/acl-injury-risk-prediction',
    highlight: 'ROC-AUC 0.964 - Thesis II - AUC',
  },
  {
    title: 'Egypt U-21 Data Pipeline',
    category: 'Football Intelligence',
    description: 'Production ETL pipeline processing 10 event types from raw match tracking CSVs into Firebase Firestore. Used by coaching staff during the 2025 African Championship.',
    tech: ['Python', 'Firebase', 'Firestore', 'ETL', 'ATHLON'],
    githubUrl: 'https://github.com/AhmedTarek104/egypt-u21-data-upload',
    highlight: 'U-20 World Cup qualification - Production',
  },
  {
    title: 'Football Match Result Predictor',
    category: 'Football Intelligence',
    description: 'ML model predicting match outcomes from event-level data. Random Forest achieved best Macro F1 across all tested models on a full season dataset.',
    tech: ['Python', 'Random Forest', 'scikit-learn', 'Event Data'],
    githubUrl: 'https://github.com/Abdelrahman-Nawara/football-result-prediction-events',
    highlight: 'Best Macro F1 - Event-level features',
  },
  {
    title: 'ChurnShield v2',
    category: 'FinTech',
    description: 'FinTech churn prediction system with SHAP-based plain-English risk explanations and a 5-tab business dashboard. Quantifies model value in euros, not just accuracy.',
    tech: ['CatBoost', 'MLflow', 'FastAPI', 'Plotly Dash', 'SHAP'],
    liveUrl: 'https://churnshield-v2.onrender.com/',
    githubUrl: 'https://github.com/AhmedTarek104/churnshield-v2',
    highlight: 'AUC 0.838 - EUR 457K net value - Live',
  },
  {
    title: 'Noon Delivery SQL Investigation',
    category: 'Product Management',
    description: 'SQL-driven investigation into delivery performance patterns for a Noon-style e-commerce operation. Identifying bottlenecks, late delivery root causes, and operational insights.',
    tech: ['SQL', 'PostgreSQL', 'Data Analysis'],
    githubUrl: 'https://github.com/AhmedTarek104/noon-delivery-sql-investigation',
    highlight: 'E-commerce ops - SQL deep-dive',
  },
  {
    title: 'Checkout Rescue',
    category: 'Product Management',
    description: 'Full PM case study: PRD, A/B experiment design, and interactive simulator for reducing checkout abandonment. Built as a standalone product artifact.',
    tech: ['Product Strategy', 'A/B Testing', 'PRD', 'User Research'],
    liveUrl: 'https://checkout-rescue-case-study.vercel.app',
    githubUrl: 'https://github.com/AhmedTarek104/checkout-rescue',
    highlight: 'PRD - Experiment plan - Simulator - Live',
  },
  {
    title: 'Maroon Company',
    category: 'Data Analysis',
    description: 'Real client project: K-means customer segmentation on hotel and studio rental data, with Tableau dashboards delivered to the business.',
    tech: ['R', 'K-means', 'Tableau', 'Segmentation'],
    githubUrl: 'https://github.com/AhmedTarek104/Maroon-Company',
    highlight: 'Real client - K-means - Tableau',
  },
  {
    title: 'Financial Analysis Project',
    category: 'Data Analysis',
    description: 'Financial ratio analysis across 58 US companies using 8 ratios sourced from SEC EDGAR, visualized in a Power BI dashboard.',
    tech: ['Python', 'SEC EDGAR', 'Power BI', 'Financial Ratios'],
    githubUrl: 'https://github.com/AhmedTarek104/Financial-analysis-project',
    highlight: '58 companies - 8 ratios - SEC EDGAR',
  },
  {
    title: 'College Marks Predictor',
    category: 'Data Analysis',
    description: 'OLS regression model in R predicting college academic performance. Focused on methodology: assumption testing, residual diagnostics, and coefficient interpretation.',
    tech: ['R', 'OLS Regression', 'Statistical Inference'],
    githubUrl: 'https://github.com/AhmedTarek104/predict-college-marks-R',
    highlight: 'OLS methodology - R - Diagnostics',
  },
];

const FILTERS = ['All', 'Football Intelligence', 'FinTech', 'Product Management', 'Data Analysis'];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [visibleFilter, setVisibleFilter] = useState('All');
  const [gridKey, setGridKey] = useState(0);
  const [fading, setFading] = useState(false);

  const filteredProjects = visibleFilter === 'All'
    ? ALL_PROJECTS
    : ALL_PROJECTS.filter(p => p.category === visibleFilter);

  function handleFilterChange(filter) {
    if (filter === activeFilter) return;
    setActiveFilter(filter);
    setFading(true);
    setTimeout(() => {
      setVisibleFilter(filter);
      setGridKey(k => k + 1);
      setFading(false);
    }, 150);
  }

  return (
    <section id="projects" className="section">
      <div className="fade-in">
        <h2 className="section-heading">
          <span className="red">Featured</span> Projects
        </h2>
        <div className="heading-bar" />
      </div>

      <div className="project-filters fade-in">
        {FILTERS.map(f => (
          <button
            key={f}
            className={`filter-btn${activeFilter === f ? ' active' : ''}`}
            onClick={() => handleFilterChange(f)}
          >
            {f}
          </button>
        ))}
      </div>

      <div key={gridKey} className={`projects-grid${fading ? ' fading' : ''}`}>
        {filteredProjects.map((p, i) => (
          <ProjectCard key={p.title} project={p} index={i} />
        ))}
      </div>

      <div className="section-divider" />

      <div className="fade-in">
        <h2 className="section-heading">
          <span className="red">ScoutEdge</span> Reports
        </h2>
        <div className="heading-bar" />
        <p className="reports-sub">
          Player scouting reports built with Python/matplotlib - 5-act narrative structure, dark design system
        </p>
      </div>

      <div className="reports-grid fade-in">
        {REPORTS.map(r => (
          <div key={r.title} className="report-card">
            <div className="report-top">
              <span className="report-tag">{r.tag}</span>
              <h3 className="report-title">{r.title}</h3>
              <p className="report-claim">{r.claim}</p>
              <p className="report-detail">{r.detail}</p>
            </div>
            <div className="report-bottom">
              <p className="report-stat">{r.stat}</p>
              <a
                href={r.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="report-pdf-link"
              >
                View Report
              </a>
            </div>
          </div>
        ))}
      </div>

      <p className="reports-footer">
        Built with Python - matplotlib - A4 landscape PDF - ScoutEdge Analytics
      </p>
    </section>
  );
}

function ProjectCard({ project, index }) {
  return (
    <div
      className="project-card fade-in"
      style={{ '--card-delay': `${index * 70}ms` }}
    >
      <div className="project-card-top">
        <span className="project-category">{project.category}</span>
        <h3 className="project-title">{project.title}</h3>
        <p className="project-desc">{project.description}</p>
        <p className="project-highlight">{project.highlight}</p>
      </div>
      <div className="project-card-bottom">
        <div className="project-tech">
          {project.tech.map(t => (
            <span key={t} className="tech-pill">{t}</span>
          ))}
        </div>
        <div className="project-links">
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost btn-sm">
              Live Demo
            </a>
          )}
          {project.githubUrl && (
            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost btn-sm">
              GitHub
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
