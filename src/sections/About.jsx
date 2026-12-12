import Reveal from '../components/Reveal';
import { motion, AnimatePresence } from "framer-motion";
import { Github, Linkedin } from "lucide-react";
import { useState } from "react";
import {
  SiReact, SiLaravel, SiTailwindcss, SiAmazon, SiNodedotjs,
  SiMysql, SiGit, SiAngular, SiFirebase, SiFigma, SiDocker,
  SiWordpress, SiMongodb, SiPhp, SiJavascript, SiGitlab,
  SiPostgresql, SiVagrant, SiAnsible, SiJenkins, SiApache, SiKubernetes,
} from "react-icons/si";
import { useLanguage } from "../i18n/LanguageContext";

import WorkImage from "../assets/a1.jpg";

const techByPole = {
  dev: [
    { name: "React", icon: SiReact },
    { name: "Angular", icon: SiAngular },
    { name: "Laravel", icon: SiLaravel },
    { name: "Node.js", icon: SiNodedotjs },
    { name: "JavaScript", icon: SiJavascript },
    { name: "PHP", icon: SiPhp },
    { name: "Tailwind CSS", icon: SiTailwindcss },
  ],
  mobile: [
    { name: "React Native", icon: SiReact },
    { name: "Expo", icon: SiReact },
    { name: "Firebase", icon: SiFirebase },
  ],
  devops: [
    { name: "AWS", icon: SiAmazon },
    { name: "Docker", icon: SiDocker },
    { name: "Git", icon: SiGit },
    { name: "GitLab CI", icon: SiGitlab },
    { name: "Vagrant", icon: SiVagrant },
    { name: "Ansible", icon: SiAnsible },
    { name: "Jenkins", icon: SiJenkins },
    { name: "JMeter", icon: SiApache },
    { name: "Kubernetes", icon: SiKubernetes },
  ],
  db: [
    { name: "MySQL", icon: SiMysql },
    { name: "PostgreSQL", icon: SiPostgresql },
    { name: "MongoDB", icon: SiMongodb },
    { name: "Firebase", icon: SiFirebase },
  ],
  tools: [
    { name: "WordPress", icon: SiWordpress },
    { name: "Figma", icon: SiFigma },
    { name: "Git", icon: SiGit },
    { name: "GitLab", icon: SiGitlab },
  ],
};

export default function About() {
  const { t, lang } = useLanguage();
  const { eyebrow, paragraphs, techEyebrow, techPoles } = t.about;
  const [activePole, setActivePole] = useState(techPoles[0].key);

  return (
    <section id="about" className="relative py-28 bg-bg text-ink overflow-hidden">
      <div className="max-w-editorial mx-auto px-6 lg:px-10">

        <Reveal className="bio-spread">
          <div className="bio-image">
            <img src={WorkImage} alt={lang === 'fr' ? 'Abdoulaye en train de développer à son bureau' : 'Abdoulaye coding at his desk'} loading="lazy"/>
          </div>
          <div className="bio-copy">
            <p className="section-kicker">{eyebrow}</p>
            <h2>{lang === 'fr' ? 'Derrière le ' : 'Behind the '}<em>code.</em></h2>
            {paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
            <div className="bio-links">
              <a href="/Abdoulaye_Traoré_CV_développeur_Fullstack.pdf" download>{t.nav.downloadCv}</a>
              <a aria-label="GitHub" href="https://github.com/Abdoulaye-T"><Github size={18}/></a>
              <a aria-label="LinkedIn" href="https://www.linkedin.com/in/abdoulaye-traore-73928924a/"><Linkedin size={18}/></a>
            </div>
          </div>
        </Reveal>
        {/* Tech Stack */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-12"
        >
          <span className="eyebrow">{techEyebrow}</span>

          <div className="flex flex-wrap gap-x-6 gap-y-3 mt-6 mb-10 border-b border-line pb-6">
            {techPoles.map((p) => (
              <button
                key={p.key}
                onClick={() => setActivePole(p.key)}
                className={`font-mono text-sm uppercase tracking-wide transition-colors duration-200 ${
                  activePole === p.key ? "text-gold" : "text-muted hover:text-ink"
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activePole}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="flex flex-wrap gap-3"
            >
              {(techByPole[activePole] ?? []).map((tech, index) => (
                <div
                  key={`${tech.name}-${index}`}
                  className="flex items-center gap-2.5 px-4 py-2.5 border border-line rounded-full text-ink/80 hover:border-gold hover:text-gold transition-colors duration-200"
                >
                  <tech.icon className="text-base" />
                  <span className="text-sm font-medium">{tech.name}</span>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}
