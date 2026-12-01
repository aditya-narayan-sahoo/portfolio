import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import { ArrowUpRight } from 'lucide-react';

const sections = [
  {
    title: 'Architecture & SRE',
    description: 'Infrastructure automation, pipeline diagrams, and incident write-ups.',
    to: '/pipeline',
  },
  {
    title: 'Work history',
    description: 'Engineering roles at IBM, client work, and education.',
    to: '/experience',
  },
  {
    title: 'Skills & certifications',
    description: 'Tools I use and the credentials I’ve earned.',
    to: '/credentials',
  },
  {
    title: 'Contact',
    description: 'Get in touch by email or LinkedIn.',
    to: '/contact',
  },
];

export default function HomePage() {
  return (
    <>
      <Hero />
      <section className="portfolio-index container" aria-labelledby="portfolio-index-title">
        <h2 id="portfolio-index-title">Portfolio</h2>
        <ul>
          {sections.map(({ title, description, to }) => (
            <li key={to}>
              <Link to={to}>
                <h3>{title}</h3>
                <p>{description}</p>
                <ArrowUpRight size={21} aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
