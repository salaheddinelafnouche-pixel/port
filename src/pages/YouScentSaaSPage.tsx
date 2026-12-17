import React from 'react';
import { Link } from 'react-router-dom';

export const YouScentSaaSPage: React.FC = () => {
  return (
    <div className="youscent-case youscent-case--saas">
      <div className="case-chrome">
        <Link to="/projects">← Back to Projects</Link>
        <span>YouScent SaaS case study</span>
      </div>
      <iframe
        src="/youscent-saas/index.html"
        title="YouScent SaaS Case Study"
        className="youscent-case__frame"
      />
    </div>
  );
};
