import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { personalInfo } from '../data/portfolioData';

export default function Hero() {
  return (
    <section className="profile-intro container" aria-labelledby="profile-name">
      <div className="profile-main">
        <p className="profile-discipline">DevOps &amp; Site Reliability Engineering</p>
        <h1 id="profile-name">Aditya Narayan <em>Sahoo</em></h1>
        <p className="profile-summary">
          I work on cloud infrastructure and data platforms at IBM India.
          My current focus is automating infrastructure with Terraform Enterprise and Ansible AWX.
        </p>
        <Link to="/pipeline" className="profile-link">
          Explore my architecture work <ArrowUpRight size={18} aria-hidden="true" />
        </Link>
      </div>

      <aside className="profile-notes" aria-label="At a glance">
        <dl>
          <div><dt>Client assignment</dt><dd>Philip Morris International</dd></div>
          <div><dt>Platforms</dt><dd>AWS, Matillion, Snowflake, Databricks</dd></div>
          <div><dt>Based in</dt><dd>{personalInfo.location}</dd></div>
        </dl>
        <Link to="/contact" className="profile-availability">
          <span aria-hidden="true" /> Open to DevOps &amp; SRE roles
        </Link>
      </aside>
    </section>
  );
}
