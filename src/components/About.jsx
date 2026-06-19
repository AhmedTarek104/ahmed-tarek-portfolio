import './About.css';

export default function About() {
  function scrollTo(id) {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  }

  return (
    <section id="about" className="section">
      <div className="fade-in">
        <h2 className="section-heading">
          <span className="red">About</span> Me
        </h2>
        <div className="heading-bar" />
      </div>

      <div className="about-grid fade-in">
        <div className="about-left">
          <div className="about-bio">
            <p>
              I've always been more interested in the why than the what. Why does that player
              keep getting injured? Why do users drop off right before they pay? Why does a team
              with better stats still lose? I can't help it - I go upstream.
            </p>
            <p className="about-bio-beat">
              That instinct is what connects everything I do. The football work, the product
              work, the ML work - they're all the same impulse dressed differently.
            </p>
            <p>
              I studied Data Science at AUC, but I spent most of my time on questions nobody
              had assigned me. I wrote a thesis on ACL injury prediction because something I
              noticed as a kid watching football never left me. I built a churn prediction
              system and immediately asked what it would actually save the business, not just
              whether the model was accurate.
            </p>
            <p>
              The experience that surprised me most was at ATHLON, where I built data
              infrastructure that coaching staff used in real matches at the 2025 African
              Championship. Egypt qualified for the U-20 World Cup for the first time since
              2013. I didn't contribute to that by being smart. I contributed by understanding
              what the coaches actually needed to see, and when.
            </p>
            <p>
              I want to work somewhere that rewards that instinct. A place where the question
              matters as much as the answer.
            </p>
          </div>

          <p className="about-timeline-link">
            <span>Read: </span>
            <button className="inline-link" onClick={() => scrollTo('timeline')}>
              See my full journey - Timeline
            </button>
          </p>

          <button
            className="btn-ghost"
            onClick={() => scrollTo('contact')}
            style={{ marginTop: '24px' }}
          >
            Get In Touch
          </button>
        </div>

        <div className="about-right">
          <div className="cred-card">
            <div className="cred-section">
              <div className="cred-icon">AUC</div>
              <p className="cred-title">BSc. Data Science</p>
              <p className="cred-sub">The American University in Cairo - 2026</p>
              <p className="cred-sub">Minor in Business Administration</p>
              <p className="cred-sub">Thesis: ACL Injury Risk Prediction in Elite Football</p>
            </div>

            <div className="cred-divider" />

            <div className="cred-section">
              <p className="cred-label">Scholarships</p>
              <ul className="cred-list">
                <li>PSSF Scholarship</li>
                <li>USAID UAMA Scholarship</li>
              </ul>
            </div>

            <div className="cred-divider" />

            <p className="cred-location">Cairo, Egypt - Open to relocation</p>
          </div>
        </div>
      </div>
    </section>
  );
}
