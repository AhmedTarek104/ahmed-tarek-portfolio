import { useState } from 'react';
import {
  SiPython, SiR, SiPostgresql, SiPandas, SiNumpy,
  SiScikitlearn, SiPlotly, SiFigma, SiNotion, SiFirebase,
  SiFastapi, SiGit, SiGithub, SiApachespark,
} from 'react-icons/si';

const TILES = [
  { name: 'Python',       Icon: SiPython,      color: '#3776AB' },
  { name: 'R',            Icon: SiR,           color: '#276DC3' },
  { name: 'SQL',          Icon: SiPostgresql,  color: '#D7D7D7' },
  { name: 'Pandas',       Icon: SiPandas,      color: '#E70488' },
  { name: 'NumPy',        Icon: SiNumpy,       color: '#4DABCF' },
  { name: 'Scikit-learn', Icon: SiScikitlearn, color: '#F7931E' },
  { name: 'CatBoost',     Icon: SiPython,      color: '#FFCC00' },
  { name: 'SHAP',         Icon: SiPython,      color: '#CC0000' },
  { name: 'MLflow',       Icon: SiPython,      color: '#0194E2' },
  { name: 'Spark',        Icon: SiApachespark, color: '#E25A1C' },
  { name: 'Hadoop',       Icon: SiApachespark, color: '#F0B90B' },
  { name: 'Plotly Dash',  Icon: SiPlotly,      color: '#3F4F75' },
  { name: 'Power BI',     Icon: SiPlotly,      color: '#F2C811' },
  { name: 'Tableau',      Icon: SiPlotly,      color: '#E97627' },
  { name: 'Matplotlib',   Icon: SiPython,      color: '#11557C' },
  { name: 'Figma',        Icon: SiFigma,       color: '#F24E1E' },
  { name: 'Notion',       Icon: SiNotion,      color: '#F5F5F5' },
  { name: 'Firebase',     Icon: SiFirebase,    color: '#FFCA28' },
  { name: 'FastAPI',      Icon: SiFastapi,     color: '#009688' },
  { name: 'PostgreSQL',   Icon: SiPostgresql,  color: '#4169E1' },
  { name: 'Git',          Icon: SiGit,         color: '#F05032' },
  { name: 'GitHub',       Icon: SiGithub,      color: '#F5F5F5' },
];

function Tile({ name, Icon, color }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        width: 90,
        background: '#111',
        border: `1px solid ${hovered ? '#CC0000' : '#222'}`,
        borderRadius: 8,
        padding: '16px 12px',
        textAlign: 'center',
        transform: hovered ? 'translateY(-3px)' : 'none',
        transition: 'transform 0.2s, border-color 0.2s',
        cursor: 'default',
      }}
    >
      <Icon style={{ fontSize: 28, color, display: 'block', margin: '0 auto 6px' }} aria-hidden="true" />
      <span style={{ fontSize: 11, color: '#aaa' }}>{name}</span>
    </div>
  );
}

export default function TechStack() {
  return (
    <section id="techstack" className="section">
      <h2 className="section-heading">Tech Skills</h2>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, justifyContent: 'center' }}>
        {TILES.map(({ name, Icon, color }) => (
          <Tile key={name} name={name} Icon={Icon} color={color} />
        ))}
      </div>
    </section>
  );
}
