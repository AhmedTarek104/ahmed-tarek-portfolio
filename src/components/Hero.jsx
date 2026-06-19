import './Hero.css';

export default function Hero() {
  function scrollTo(id) {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  }

  return (
    <section id="hero" className="hero-section">
      <div className="hero-left fade-in">
        <p className="hero-greeting">Hi there, I'm</p>

        <h1 className="hero-name">
          Ahmed <span className="red">Tarek</span>
          <span className="hero-star">*</span>
        </h1>

        <p className="hero-role">
          <span className="red">Data Scientist</span> &amp; Product Manager
        </p>

        <p className="hero-bio-headline">Football analytics meets product thinking.</p>
        <p className="hero-bio-sub">
          AUC grad. Former data engineer for Egypt's U-21 national team. Building tools
          that help clubs make smarter decisions - on the pitch and off it.
        </p>

        <div className="hero-buttons">
          <button className="btn-ghost" onClick={() => scrollTo('projects')}>
            View My Work
          </button>
          <a
            className="btn-ghost"
            href="/Ahmed_Tarek_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
          >
            View Resume →
          </a>
        </div>
      </div>

      <div className="hero-right fade-in" style={{ transitionDelay: '0.2s' }}>
        <PitchIllustration />
      </div>
    </section>
  );
}

function PitchIllustration() {
  return (
    <svg
      viewBox="0 0 420 380"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="pitch-svg"
    >
      <rect x="30" y="30" width="360" height="320" rx="4" stroke="#2A2A2A" strokeWidth="2" />
      <circle cx="210" cy="190" r="50" stroke="#2A2A2A" strokeWidth="1.5" />
      <line x1="30" y1="190" x2="390" y2="190" stroke="#2A2A2A" strokeWidth="1.5" />
      <circle cx="210" cy="190" r="3" fill="#2A2A2A" />
      <rect x="30" y="130" width="80" height="120" stroke="#2A2A2A" strokeWidth="1.5" />
      <rect x="30" y="158" width="30" height="64" stroke="#2A2A2A" strokeWidth="1.5" />
      <rect x="310" y="130" width="80" height="120" stroke="#2A2A2A" strokeWidth="1.5" />
      <rect x="360" y="158" width="30" height="64" stroke="#2A2A2A" strokeWidth="1.5" />

      <g transform="translate(210,190)">
        <polygon
          className="radar-outer"
          points="0,-44 38,-13 23,36 -23,36 -38,-13"
          fill="rgba(204,0,0,0.08)"
          stroke="#CC0000"
          strokeWidth="1.5"
        />
        <polygon
          className="radar-inner"
          points="0,-28 24,-8 15,22 -15,22 -24,-8"
          fill="rgba(204,0,0,0.12)"
          stroke="#CC0000"
          strokeWidth="1"
          strokeDasharray="3,2"
        />
        <line x1="0" y1="0" x2="0" y2="-44" stroke="#CC0000" strokeWidth="0.8" opacity="0.5" />
        <line x1="0" y1="0" x2="38" y2="-13" stroke="#CC0000" strokeWidth="0.8" opacity="0.5" />
        <line x1="0" y1="0" x2="23" y2="36" stroke="#CC0000" strokeWidth="0.8" opacity="0.5" />
        <line x1="0" y1="0" x2="-23" y2="36" stroke="#CC0000" strokeWidth="0.8" opacity="0.5" />
        <line x1="0" y1="0" x2="-38" y2="-13" stroke="#CC0000" strokeWidth="0.8" opacity="0.5" />
        <circle className="radar-dot radar-dot-0" cx="0" cy="-44" r="3" fill="#CC0000" />
        <circle className="radar-dot radar-dot-1" cx="38" cy="-13" r="3" fill="#CC0000" />
        <circle className="radar-dot radar-dot-2" cx="23" cy="36" r="3" fill="#CC0000" />
        <circle className="radar-dot radar-dot-3" cx="-23" cy="36" r="3" fill="#CC0000" />
        <circle className="radar-dot radar-dot-4" cx="-38" cy="-13" r="3" fill="#CC0000" />
      </g>

      <defs>
        <marker id="arr" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
          <path d="M0,0 L6,3 L0,6 Z" fill="#CC0000" opacity="0.8" />
        </marker>
      </defs>
      <path d="M80,90 Q140,70 185,150" stroke="#CC0000" strokeWidth="1.5" fill="none" strokeDasharray="4,3" markerEnd="url(#arr)" opacity="0.7" />
      <path d="M310,260 Q270,240 240,220" stroke="#CC0000" strokeWidth="1.5" fill="none" strokeDasharray="4,3" markerEnd="url(#arr)" opacity="0.7" />
      <path d="M100,270 Q160,300 200,260" stroke="#CC0000" strokeWidth="1" fill="none" strokeDasharray="3,3" markerEnd="url(#arr)" opacity="0.5" />
      <path d="M330,100 Q300,140 250,160" stroke="#CC0000" strokeWidth="1" fill="none" strokeDasharray="3,3" markerEnd="url(#arr)" opacity="0.5" />

      <circle cx="80" cy="90" r="6" fill="#CC0000" opacity="0.9" />
      <circle cx="310" cy="260" r="6" fill="#CC0000" opacity="0.9" />
      <circle cx="100" cy="270" r="5" fill="#444" stroke="#CC0000" strokeWidth="1.5" />
      <circle cx="330" cy="100" r="5" fill="#444" stroke="#CC0000" strokeWidth="1.5" />
      <circle cx="145" cy="155" r="5" fill="#444" stroke="#CC0000" strokeWidth="1.5" />
      <circle cx="285" cy="225" r="5" fill="#CC0000" opacity="0.7" />

      <g className="radar-label radar-label-0">
        <rect x="55" y="60" width="48" height="18" rx="3" fill="#1A1A1A" stroke="#CC0000" strokeWidth="0.8" />
        <text x="79" y="73" textAnchor="middle" fill="#CC0000" fontSize="8" fontFamily="Inter,sans-serif">xG: 0.73</text>
      </g>
      <g className="radar-label radar-label-1">
        <rect x="290" y="60" width="68" height="18" rx="3" fill="#1A1A1A" stroke="#CC0000" strokeWidth="0.8" />
        <text x="324" y="73" textAnchor="middle" fill="#CC0000" fontSize="8" fontFamily="Inter,sans-serif">Pass Acc: 91%</text>
      </g>
      <g className="radar-label radar-label-2">
        <rect x="310" y="285" width="62" height="18" rx="3" fill="#1A1A1A" stroke="#CC0000" strokeWidth="0.8" />
        <text x="341" y="298" textAnchor="middle" fill="#CC0000" fontSize="8" fontFamily="Inter,sans-serif">Sprint: 34.2</text>
      </g>
      <g className="radar-label radar-label-3">
        <rect x="58" y="285" width="56" height="18" rx="3" fill="#1A1A1A" stroke="#CC0000" strokeWidth="0.8" />
        <text x="86" y="298" textAnchor="middle" fill="#CC0000" fontSize="8" fontFamily="Inter,sans-serif">Press: 88%</text>
      </g>

      <circle cx="30" cy="30" r="6" stroke="#2A2A2A" strokeWidth="1.5" fill="none" />
      <circle cx="390" cy="30" r="6" stroke="#2A2A2A" strokeWidth="1.5" fill="none" />
      <circle cx="30" cy="350" r="6" stroke="#2A2A2A" strokeWidth="1.5" fill="none" />
      <circle cx="390" cy="350" r="6" stroke="#2A2A2A" strokeWidth="1.5" fill="none" />
    </svg>
  );
}
