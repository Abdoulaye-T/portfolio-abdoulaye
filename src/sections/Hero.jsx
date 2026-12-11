import { ArrowDownRight, ArrowUpRight, CodeXml, Github, Linkedin, MapPin, Sparkle } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import portrait from '../assets/Abdoulaye-picture.jpg';

export default function Hero() {
  const { lang, t } = useLanguage();
  const fr = lang === 'fr';
  const disciplines = fr
    ? ['Applications web', 'Développement mobile', 'WordPress', 'Intégration ERP']
    : ['Web applications', 'Mobile development', 'WordPress', 'ERP integration'];
  return (
    <section id="home" className="studio-hero">
      <div className="intro-heading">
        <p className="origin"><MapPin size={14} /> Bamako, Mali</p>
        <h1>Abdoulaye <span>Traoré.</span></h1>
        <p>{fr ? 'Développeur full stack web & mobile' : 'Full-stack web & mobile developer'}</p>
      </div>
      <div className="hero-stage">
        <aside className="social-note">
          <p className="small-label">{fr ? 'Retrouve-moi sur' : 'Find me on'}</p>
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
        <aside className="work-note">
          <span className="quote-mark" aria-hidden="true">“</span>
          <p>{fr ? 'Je développe des outils pour les écoles, les tontines et les collectifs.' : 'I build tools for schools, savings circles and community groups.'}</p>
          <div className="stack-tags"><span>React Native</span><span>Laravel</span></div>
        </aside>
        <div className="hero-actions">
          <a href="#projects">{t.hero.ctaProjects}<ArrowDownRight size={17}/></a>
          <a href="#contact">{fr ? 'Me contacter' : 'Get in touch'}<ArrowUpRight size={16}/></a>
        </div>
      </div>
      <div className="discipline-strip">{disciplines.map(label => <span key={label}><Sparkle size={18} aria-hidden="true"/>{label}</span>)}</div>
    </section>
  );
}
