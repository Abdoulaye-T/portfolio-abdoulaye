import { useState } from 'react';
import { CodeXml, ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import useTheme from '../hooks/useTheme';

export default function Navbar() {
  const { lang, t, toggleLang } = useLanguage();
  const [theme, setTheme] = useTheme();
  const [open, setOpen] = useState(false);
  const dark = theme === 'dark';
  const links = ['home', 'services', 'about', 'projects', 'education'].map(to => t.nav.links.find(link => link.to === to));
  return (
    <header className="site-header" onKeyDown={event => { if (event.key === 'Escape') setOpen(false); }}>
      <div className="masthead">
        <a className="wordmark" href="#home" onClick={() => setOpen(false)}><b><CodeXml size={18}/></b><span>Abdoulaye.</span></a>
        <nav id="site-links" className={open ? 'site-links is-open' : 'site-links'}>
          {links.map(link => <a key={link.to} href={'#' + link.to} onClick={() => setOpen(false)}>{link.label}</a>)}
        </nav>
        <div className="nav-tools">
          <button onClick={toggleLang} aria-label={lang === 'fr' ? 'Switch to English' : 'Passer en français'}>{lang === 'fr' ? 'EN' : 'FR'}</button>
          <button onClick={() => setTheme(dark ? 'light' : 'dark')} aria-label={dark ? t.nav.themeLight : t.nav.themeDark}>{dark ? <Sun size={16}/> : <Moon size={16}/>}</button>
          <a href="#contact" onClick={() => setOpen(false)}>Contact <ArrowUpRight size={14}/></a>
          <button className="menu-button" aria-controls="site-links" aria-expanded={open} aria-label="Menu" onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
        </div>
      </div>
    </header>
  );
}
