import React from 'react';

export const YouScentPage: React.FC = () => {
  return (
    <div className="youscent-case youscent-case--embedded">
      <iframe
        src="/youscent/index.html?embed=1"
        title="YouScent Case Study"
        className="youscent-case__frame youscent-case__frame--full"
      />
    </div>
  );
};
