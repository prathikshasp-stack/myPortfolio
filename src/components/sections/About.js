import { Badge, Card, Reveal } from '../common';
import { aboutData } from '../../data/profile';
import './About.css';

export function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <header className="section-header">
          <span className="eyebrow">{aboutData.eyebrow}</span>
          <h2 className="text-h2">{aboutData.heading}</h2>
        </header>

        <Reveal>
        <div className="about__grid">
          <div className="about__narrative">
            {aboutData.paragraphs.map((paragraph, idx) => (
              <p key={idx} className="about__paragraph">
                {paragraph}
              </p>
            ))}
          </div>

          <Card variant="featured" className="about__snapshot">
            <div className="about__snapshot-header">
              <span className="about__snapshot-title">Profile Snapshot</span>
              <Badge variant="accent">Tech Mahindra</Badge>
            </div>

            <dl className="about__snapshot-list">
              {aboutData.snapshot.map((item) => (
                <div key={item.label} className="about__snapshot-row">
                  <dt className="about__snapshot-term">{item.label}</dt>
                  <dd className="about__snapshot-value">{item.value}</dd>
                </div>
              ))}
            </dl>
          </Card>
        </div>
        </Reveal>

        <Reveal delay={90}>
        <div className="grid grid--3 about__pillars">
          {aboutData.pillars.map((pillar, idx) => (
            <Card key={pillar.title} variant="interactive">
              <span className="about__pillar-index">
                {String(idx + 1).padStart(2, '0')}
              </span>
              <h3 className="card__title">{pillar.title}</h3>
              <p className="card__description">{pillar.description}</p>
            </Card>
          ))}
        </div>
        </Reveal>
      </div>
    </section>
  );
}
