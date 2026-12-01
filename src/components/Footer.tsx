import { ArrowUpRight } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container site-footer-inner">
        <p>© {new Date().getFullYear()} {personalInfo.name}</p>
        <div className="site-footer-links">
          <a href={`mailto:${personalInfo.email}`}>Email</a>
          <a href={personalInfo.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={13} /></a>
          <a href={personalInfo.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={13} /></a>
        </div>
      </div>
    </footer>
  );
}
