import { useState } from 'react';
import {
  ArrowDownRight, ArrowUpRight, CodeXml, Github, Linkedin, MapPin, Pause, Play, Sparkle,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import portrait from '../assets/Abdoulaye-picture.jpg';

function DisciplineStrip() {
  const { t: { hero } } = useLanguage();
  const [paused, setPaused] = useState(false);
  const items = hero.disciplines.map(label => (
    <li key={label}><Sparkle size={18} aria-hidden="true"/>{label}</li>
  ));

  return (
    <div className="discipline-strip">
      <div className="discipline-track" style={{ animationPlayState: paused ? 'paused' : 'running' }}>
        <ul>{items}</ul>
        <ul aria-hidden="true">{items}</ul>
      </div>
      <button
        type="button"
        className="strip-toggle"
        aria-label={paused ? hero.resume : hero.pause}
        onClick={() => setPaused(!paused)}
      >
        {paused ? <Play size={15}/> : <Pause size={15}/>}
      </button>
    </div>
  );
}

export default function Hero() {
  const { t: { hero } } = useLanguage();
  return (
    <section id="home" className="studio-hero">
      <div className="intro-heading">
        <p className="origin"><MapPin size={14} /> {hero.photoLocation}</p>
        <h1>{hero.firstName} <span>{hero.lastName}.</span></h1>
        <p>{hero.role}</p>
      </div>
      <div className="hero-stage">
        <aside className="social-note">
          <p className="small-label">{hero.social}</p>
          <div className="social-row">
            <a href="https://github.com/Abdoulaye-T" aria-label="GitHub"><Github size={19}/></a>
            <a href="https://www.linkedin.com/in/abdoulaye-traore-73928924a/" aria-label="LinkedIn"><Linkedin size={18}/></a>
          </div>
        </aside>
        <div className="hero-art">
          <div className="sun-disc" aria-hidden="true"/>
          <img src={portrait} className="cutout" alt="Abdoulaye Traoré" fetchPriority="high"/>
          <CodeXml className="code-stamp" aria-hidden="true" size={48}/>
          <Sparkle className="hero-spark" aria-hidden="true" size={39}/>
        </div>
        <div className="work-note">
          <strong>{hero.question}</strong>
          <p>{hero.lead}</p>
        </div>
        <div className="hero-actions">
          <a href="#projects">{hero.ctaProjects}<ArrowDownRight size={17}/></a>
          <a href="#contact">{hero.ctaContact}<ArrowUpRight size={16}/></a>
        </div>
      </div>
      <DisciplineStrip />
    </section>
  );
}
