import Reveal from '../components/Reveal';
import { useState } from 'react';
import { ArrowUpRight, Plus } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

const selection = [2, 3, 5];
const titles = { 2: 'E-Uamsat', 3: 'Tontine', 5: 'PISE' };
const topics = {
  fr: ['Gestion académique', 'Épargne collective', 'Initiatives durables'],
  en: ['Academic records', 'Savings circles', 'Sustainability initiatives'],
};

export default function Portfolio() {
  const { t, lang } = useLanguage();
  const [filter, setFilter] = useState('Tous');
  const [expanded, setExpanded] = useState(false);
  const { items, categories, statusLabels, viewProjectCta, sourceLabel } = t.projects;
  const french = lang === 'fr';
  const all = [...selection.map(id => items.find(item => item.id === id)), ...items.filter(item => !selection.includes(item.id))];
  const projects = filter === 'Tous' ? (expanded ? all : all.slice(0, 3)) : all.filter(item => item.categoryKey === filter);
  return (
    <section id="projects" className="project-ledger">
      <Reveal className="ledger-head"><div>
        <p className="field-label">{french ? 'Carnet de projets' : 'Project notebook'}</p>
        <h2>{french ? 'Travaux choisis' : 'Selected work'}<i>.</i></h2>
      </div><div className="filters">
        {categories.map(category => <button key={category.key} aria-pressed={filter === category.key} onClick={() => setFilter(category.key)}>{category.label}</button>)}
      </div></Reveal>
      {projects.map(project => {
        const featuredIndex = selection.indexOf(project.id);
        return <details className="project-entry" key={project.id}>
          <summary>
            <span className="project-medium">{project.categoryKey}</span>
            <span className="project-name">{titles[project.id] || project.title}</span>
            <span className="project-subject">{featuredIndex >= 0 ? topics[lang][featuredIndex] : project.stack.slice(0, 2).join(' · ')}</span>
            <Plus size={20}/>
          </summary>
          <div className="entry-notes"><p>{project.description}</p><div className="entry-stack">{statusLabels[project.status]} · {project.stack.join(' / ')}</div>
            <div className="entry-links">{project.link && <a href={project.link} target="_blank" rel="noreferrer">{viewProjectCta}<ArrowUpRight size={15}/></a>}
            {project.github && <a href={project.github} target="_blank" rel="noreferrer">{sourceLabel}<ArrowUpRight size={15}/></a>}</div>
          </div>
        </details>;
      })}
      {filter === 'Tous' && <button className="ledger-more" onClick={() => setExpanded(!expanded)}>{expanded ? (french ? 'Revenir à la sélection' : 'Show selected work') : t.projects.showMoreCta(items.length - 3)}</button>}
    </section>
  );
}
