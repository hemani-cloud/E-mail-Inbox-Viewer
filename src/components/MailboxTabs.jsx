// components/MailboxTabs.js
import React from 'react';

const MailboxTabs = ({ current, onChange }) => {
  const mailboxes = ['inbox', 'spam', 'drafts'];

  return (
    <div style={{ marginBottom: '1rem' }}>
      {mailboxes.map((box) => (
        <button
          key={box}
          onClick={() => onChange(box)}
          style={{
            marginRight: '0.5rem',
            fontWeight: current === box ? 'bold' : 'normal'
          }}
        >
          {box.toUpperCase()}
        </button>
      ))}
    </div>
  );
};

export default MailboxTabs;