import Reveal from '../components/Reveal';
import { useState } from 'react';
import { ArrowUpRight, Plus, Minus } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

export default function Services() {
  const { t, lang } = useLanguage();
  const { items, ctaDiscuss, eyebrow } = t.services;
  const [openId, setOpenId] = useState(items[0].id);
  const fr = lang === 'fr';
  return (
    <section id="services" className="service-section content-width">
      <p className="section-kicker">{eyebrow}</p>
      <div className="service-heading">
        <h2>{fr ? 'Ce que je ' : 'What I '}<em>{fr ? 'développe.' : 'build.'}</em></h2>
        <a href="#projects">{t.hero.ctaProjects}<ArrowUpRight size={16}/></a>
      </div>
      <Reveal className="service-list">
        {items.map((service, index) => {
          const open = openId === service.id;
          return (
            <article key={service.id} className={'service-card' + (open ? ' expanded' : '')}>
              <h3><button type="button" onClick={() => setOpenId(open ? null : service.id)} aria-expanded={open} aria-controls={'service-' + service.id}>
                <small>{String(index + 1).padStart(2, '0')}.</small><span>{service.title}</span>
                <i>{open ? <Minus size={17}/> : <Plus size={17}/>}</i>
              </button></h3>
              <div className="service-body" id={'service-' + service.id} hidden={!open}>
                <div className="service-skills">{service.technologies.map(tech => <span key={tech}>{tech}</span>)}</div>
                <p>{service.description}</p>
                <details className="service-deliverables">
                  <summary>{fr ? 'Prestations incluses' : 'Service details'}</summary>
                  <ul>{service.features.map(feature => <li key={feature}>{feature}</li>)}</ul>
                </details>
                <a href="#contact">{ctaDiscuss}<ArrowUpRight size={15}/></a>
              </div>
            </article>
          );
        })}
      </Reveal>
    </section>
  );
}
