import React from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '../hooks/useTheme';

export const ResumePage: React.FC = () => {
  const { theme, toggleTheme } = useTheme();

  const handlePrint = () => {
    window.print();
  };

  return (
    <div style={{ padding: '20px 0' }}>
      {/* Top screen bar */}
      <nav className="back-bar" aria-label="Page actions">
        <Link to="/">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <line x1="19" y1="12" x2="5" y2="12" />
            <polyline points="12 19 5 12 12 5" />
          </svg>
          Back to Portfolio
        </Link>
        <div className="back-bar-actions">
          <button
            className="theme-toggle"
            onClick={(e) => toggleTheme(e)}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Switch to light mode (T)' : 'Switch to dark mode (T)'}
          >
            <svg className="icon-sun" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <circle cx="12" cy="12" r="5" />
              <line x1="12" y1="1" x2="12" y2="3" />
              <line x1="12" y1="21" x2="12" y2="23" />
              <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
              <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
              <line x1="1" y1="12" x2="3" y2="12" />
              <line x1="21" y1="12" x2="23" y2="12" />
              <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
              <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
            </svg>
            <svg className="icon-moon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
            </svg>
          </button>
          <button className="back-bar-btn back-bar-btn--primary" onClick={handlePrint}>
            Print / Save PDF
          </button>
        </div>
      </nav>

      <div className="sheet">
        <header className="resume-header">
          <h1 className="resume-name" style={{ marginBottom: '4px' }}>Salaheddine Lafnouche</h1>
          <p style={{ fontFamily: 'var(--font-sans)', fontSize: '14px', fontWeight: 600, color: 'var(--accent)', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '8px' }}>
            UX Designer
          </p>
          <div className="resume-contact">
            <a href="https://salaheddinelafnouche.com/" target="_blank" rel="noopener noreferrer">
              salaheddinelafnouche.com
            </a>
            <span className="sep">&bull;</span>
            <a href="mailto:salaheddinelafnouche@gmail.com">salaheddinelafnouche@gmail.com</a>
            <span className="sep">&bull;</span>
            <a href="tel:+212629335434">+212 629335434</a>
            <span className="sep">&bull;</span>
            <span>Khemisset, Morocco</span>
          </div>
        </header>

        {/* Summary */}
        <section style={{ marginBottom: '14px' }}>
          <p style={{ fontSize: '12.5px', lineHeight: 1.5, fontStyle: 'italic', color: 'var(--ink-soft)' }}>
<<<<<<< HEAD
            <strong>UX Designer</strong> who runs end-to-end design from <strong>discovery</strong> and <strong>user research</strong> through <strong>user journeys</strong>, <strong>wireframes</strong>, and <strong>Figma prototypes</strong> to <strong>usability testing</strong>. Google UX Design certified. Builds <strong>visual design</strong> and <strong>design systems</strong> designed to <strong>WCAG 2.1 AA</strong>, with a coding background that supports clickable React prototypes.
=======
            <strong>Google-certified Product Designer</strong> &amp; former military educator with a <strong>coding background</strong>. Skilled in turning complex briefs into intuitive digital products <strong>designed to WCAG 2.1 AA</strong>, driven by <strong>user research</strong> and <strong>rapid prototyping</strong>.
>>>>>>> new-form
          </p>
        </section>

        <hr className="section-divider" />

        {/* Experience */}
        <section style={{ marginBottom: '14px' }}>
          <h2 style={{ fontSize: '13px', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--accent)', marginBottom: '10px' }}>
            Experience
          </h2>

          <div className="entry">
            <div className="entry-date">02/2026 – Present</div>
            <div className="entry-content">
              <div className="entry-title-line">
                <span className="entry-role">Product Designer</span>
                <span className="entry-pipe">|</span>
                <span className="entry-org">YouScent Digital Perfume Atelier</span>
              </div>
              <p className="entry-desc">Two-sided atelier for memory-led formulas and perfumer briefs</p>
              <ul className="entry-bullets">
<<<<<<< HEAD
                <li>Designed end to end a <strong>two-sided atelier</strong> where a memory and up to three archetype colors become an exact formula sealed with a <strong>verification hash</strong>.</li>
                <li>Simplified the perfumer <strong>user journey</strong> so a brief can be claimed and blended by hand.</li>
                <li>Mapped plans from Freemium through Perfumery House, with <strong>custom IFRA export</strong> on the House plan. New accounts start with five complimentary credits.</li>
=======
                <li>Designed a <strong>two-sided atelier</strong> where a memory and up to three archetype colors become an exact formula sealed with a <strong>verification hash</strong>.</li>
                <li>Shaped the perfumer side so a brief can be claimed and blended by hand.</li>
                <li>Published plans from Freemium through Perfumery House, with <strong>custom IFRA export</strong> on the House plan. New accounts start with five complimentary credits.</li>
>>>>>>> new-form
              </ul>
            </div>
          </div>

          <div className="entry">
            <div className="entry-date">11/2025 – 01/2026</div>
            <div className="entry-content">
              <div className="entry-title-line">
                <span className="entry-role">Product Designer</span>
                <span className="entry-pipe">|</span>
                <span className="entry-org">YouScent</span>
              </div>
              <p className="entry-desc">AI Fragrance Discovery Platform (Consumer App)</p>
              <ul className="entry-bullets">
<<<<<<< HEAD
                <li>Simplified a discovery <strong>user journey</strong> with an <strong>emotion-driven input model</strong> that replaces fragrance jargon with memory-based prompts.</li>
                <li>Led <strong>user research</strong> with <strong>12 participants</strong> across four user segments and audited <strong>4 competitors</strong> to find where fragrance discovery breaks down.</li>
                <li>Produced wireframes and a <strong>Figma prototype</strong>, then ran <strong>usability testing</strong> with <strong>12 participants</strong>, focusing on how the AI explains its choices and how users adjust note percentages.</li>
=======
                <li>Designed an <strong>emotion-driven input model</strong> that replaces fragrance jargon with memory-based prompts.</li>
                <li>Interviewed <strong>12 participants</strong> across four user segments and audited <strong>4 competitors</strong> to find where fragrance discovery breaks down.</li>
                <li>Tested the <strong>Figma prototype</strong> with <strong>12 participants</strong>, focusing on how the AI explains its choices and how users adjust note percentages.</li>
>>>>>>> new-form
              </ul>
            </div>
          </div>

          <div className="entry">
            <div className="entry-date">06/2025 – 10/2025</div>
            <div className="entry-content">
              <div className="entry-title-line">
                <span className="entry-role">Founder &amp; UX Designer</span>
                <span className="entry-pipe">|</span>
                <span className="entry-org">Tech4U</span>
              </div>
              <p className="entry-desc">Adaptive EdTech Platform</p>
              <ul className="entry-bullets">
<<<<<<< HEAD
                <li>Ran <strong>user research</strong> on why learners with irregular schedules drop out of fixed-pace online courses. In that research, <strong>89% had dropped out</strong> and <strong>73% had irregular schedules</strong>.</li>
                <li>Produced prototypes for a <strong>&quot;Soft Program&quot; feature</strong> that dynamically scales UI density and lesson pacing according to daily cognitive bandwidth.</li>
                <li>Built a high-contrast <strong>design system</strong> for consistent <strong>visual design</strong>, designed to <strong>WCAG 2.1 AA</strong>.</li>
=======
                <li>Researched why learners with irregular schedules drop out of fixed-pace online courses. In that research, <strong>89% had dropped out</strong> and <strong>73% had irregular schedules</strong>.</li>
                <li>Prototyped a <strong>"Soft Program" feature</strong> enabling users to dynamically scale UI density and lesson pacing according to daily cognitive bandwidth.</li>
                <li>Built a high-contrast <strong>design system designed to WCAG 2.1 AA</strong>.</li>
>>>>>>> new-form
              </ul>
            </div>
          </div>

          <div className="entry">
            <div className="entry-date">2021 – 2024</div>
            <div className="entry-content">
              <div className="entry-title-line">
                <span className="entry-role">Programming Instructor</span>
                <span className="entry-pipe">|</span>
                <span className="entry-org">C.I.T &bull; Kenitra</span>
              </div>
              <p className="entry-desc">Technical Education &amp; Systems Training</p>
              <ul className="entry-bullets">
                <li>Taught <strong>programming logic</strong>, <strong>hardware concepts</strong>, and <strong>system workflows</strong> to diverse military cohorts under high-discipline standards.</li>
                <li>Developed structured curriculum materials that <strong>translated complex code concepts into accessible learning paths</strong> for technical audiences.</li>
              </ul>
            </div>
          </div>
        </section>

        <hr className="section-divider" />

        <section style={{ marginBottom: '14px' }}>
          <h2 style={{ fontSize: '13px', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--accent)', marginBottom: '10px' }}>
            Concept Project
          </h2>
          <p style={{ fontSize: '12.5px', lineHeight: 1.5, marginBottom: '10px' }}>
            Unsolicited concept, not affiliated with Google.
          </p>

          <div className="entry">
            <div className="entry-date">Concept project · 2026</div>
            <div className="entry-content">
              <div className="entry-title-line">
                <span className="entry-role">UX Designer</span>
                <span className="entry-pipe">|</span>
                <span className="entry-org">Google Maps Hiking Mode</span>
              </div>
              <p className="entry-desc">Hiking travel mode in Google Maps patterns for multi-day trips</p>
              <ul className="entry-bullets">
                <li>Designed a <strong>Hiking travel mode</strong> end to end in Google Maps patterns: trail-first map, multi-day corridor, day plan, offline pack, and bailout points.</li>
                <li>Wrote the research plan, interview guide, and survey to test <strong>six assumptions</strong> about why hikers leave Maps at the trailhead.</li>
                <li>Mapped <strong>user journeys</strong> into three key paths, then built <strong>8 low-fi wireframes</strong> and an <strong>8-screen clickable React prototype</strong>.</li>
              </ul>
            </div>
          </div>
        </section>

        <hr className="section-divider" />

        <section style={{ marginBottom: '14px' }}>
          <h2 style={{ fontSize: '13px', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--accent)', marginBottom: '10px' }}>
            Concept Project
          </h2>
          <p style={{ fontSize: '12.5px', lineHeight: 1.5, marginBottom: '10px' }}>
            Unsolicited concept, not affiliated with Google.
          </p>

          <div className="entry">
            <div className="entry-date">Concept project · 2026</div>
            <div className="entry-content">
              <div className="entry-title-line">
                <span className="entry-role">UX Designer</span>
                <span className="entry-pipe">|</span>
                <span className="entry-org">Google Maps Hiking Mode</span>
              </div>
              <p className="entry-desc">Hiking travel mode in Google Maps patterns for multi-day trips</p>
              <ul className="entry-bullets">
                <li>Designed a <strong>Hiking travel mode</strong> in Google Maps patterns for multi-day hikers: trail-first map, multi-day corridor, day plan, offline pack, and bailout points.</li>
                <li>Wrote the research plan, interview guide, and survey to test <strong>six assumptions</strong> about why hikers leave Maps at the trailhead.</li>
                <li>Built <strong>8 low-fi wireframes</strong> and an <strong>8-screen clickable React prototype</strong> covering three key paths.</li>
              </ul>
            </div>
          </div>
        </section>

        <hr className="section-divider" />

        {/* Education & Certification */}
        <section style={{ marginBottom: '14px' }}>
          <h2 style={{ fontSize: '13px', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--accent)', marginBottom: '10px' }}>
            Education &amp; Certification
          </h2>

          <div className="edu-entry">
            <div className="edu-date">2026</div>
            <div>
              <div className="edu-title-line">
                <a
                  href="https://coursera.org/share/3e428eac6b9a8dffbbc192115696b097"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="edu-degree"
                  style={{ color: 'var(--accent)', textDecoration: 'underline' }}
                >
                  Generative AI: The Future of UX UI Design
                </a>
                <span className="entry-pipe">|</span>
                <span className="edu-school">IBM &bull; Coursera</span>
              </div>
              <div className="edu-desc">
                GenAI in UX/UI workflows: <strong>personas</strong>, <strong>journey maps</strong>, AI-assisted <strong>wireframes &amp; prototypes</strong>, and conversational UX with tools like UXPilot, Miro, and Figma.
              </div>
            </div>
          </div>

          <div className="edu-entry">
            <div className="edu-date">2026</div>
            <div>
              <div className="edu-title-line">
                <a
                  href="https://coursera.org/share/c78fd5d739d3dd819d5b34649ce879e2"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="edu-degree"
                  style={{ color: 'var(--accent)', textDecoration: 'underline' }}
                >
                  Introduction to Artificial Intelligence (AI)
                </a>
                <span className="entry-pipe">|</span>
                <span className="edu-school">IBM &bull; Coursera</span>
              </div>
              <div className="edu-desc">
                Foundational AI concepts, neural networks, deep learning, machine learning algorithms, and real-world AI applications.
              </div>
            </div>
          </div>

          <div className="edu-entry">
            <div className="edu-date">2026</div>
            <div>
              <div className="edu-title-line">
                <a
                  href="https://www.coursera.org/account/accomplishments/verify/AT79DM7RUO7V"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="edu-degree"
                  style={{ color: 'var(--accent)', textDecoration: 'underline' }}
                >
                  Human-Computer Interaction Certificate
                </a>
                <span className="entry-pipe">|</span>
                <span className="edu-school">BITS Pilani &bull; Coursera</span>
              </div>
              <div className="edu-desc">
                Advanced <strong>interaction paradigms</strong>, <strong>user-centered design principles</strong>, and <strong>cognitive psychology</strong> applied to digital interfaces.
              </div>
            </div>
          </div>

          <div className="edu-entry">
            <div className="edu-date">2025</div>
            <div>
              <div className="edu-title-line">
                <a
                  href="https://www.credly.com/badges/aee2e68f-151f-4859-891a-6eafb2865cf8/public_url"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="edu-degree"
                  style={{ color: 'var(--accent)', textDecoration: 'underline' }}
                >
                  Google UX Design Professional Certificate
                </a>
                <span className="entry-pipe">|</span>
                <span className="edu-school">Google &bull; Coursera</span>
              </div>
              <div className="edu-desc">
                End-to-end UX process: <strong>user research</strong>, <strong>wireframing</strong>, <strong>prototyping</strong>, <strong>usability testing</strong>, and <strong>accessibility</strong>.
              </div>
            </div>
          </div>

          <div className="edu-entry">
            <div className="edu-date">2018 – 2021</div>
            <div>
              <div className="edu-title-line">
                <span className="edu-degree">Diplôme en Informatique</span>
                <span className="entry-pipe">|</span>
                <span className="edu-school">C.I.T &bull; Kenitra</span>
              </div>
            </div>
          </div>
        </section>

        <hr className="section-divider" />

        {/* Skills */}
        <section>
          <h2 style={{ fontSize: '13px', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--accent)', marginBottom: '10px' }}>
            Skills &amp; Methods
          </h2>

          <div className="skills-grid">
            <div className="skills-cat">Design:</div>
            <div className="skills-list">User Research, Usability Testing, Personas, Journey Mapping, Wireframing, Prototyping, Visual Design, Design Systems, Information Architecture, Competitive Analysis, WCAG 2.1 AA Accessibility.</div>

            <div className="skills-cat">Tools:</div>
            <div className="skills-list">Figma, React, TypeScript, HTML5, CSS3, JavaScript, Git, VS Code.</div>

            <div className="skills-cat">Languages:</div>
            <div className="skills-list">Arabic (Native), English, French.</div>
          </div>
        </section>
      </div>
    </div>
  );
};
