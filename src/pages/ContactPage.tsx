import React from 'react';
import { ContactSection } from '../components/ContactSection';
import { CONTACT } from '../data/contact';

export const ContactPage: React.FC = () => {
  return (
    <main id="main">
      <section className="page-hero section" aria-label="Contact">
        <div className="container">
          <p className="section-label">Contact</p>
          <h1 className="page-title">Get in touch</h1>
          <p className="page-intro">
            Available for product design roles and 0-to-1 product work. Reach out by email, phone, or the form below.
          </p>
          <p className="page-intro" style={{ marginTop: '1rem' }}>
            <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
            {' · '}
            <a href={`tel:${CONTACT.phoneTel}`}>{CONTACT.phoneDisplay}</a>
            {' · '}
            <a href={CONTACT.linkedInUrl} target="_blank" rel="noopener noreferrer">
              {CONTACT.linkedInLabel}
            </a>
          </p>
        </div>
      </section>

      <ContactSection sectionId="contact-form" />
    </main>
  );
};
