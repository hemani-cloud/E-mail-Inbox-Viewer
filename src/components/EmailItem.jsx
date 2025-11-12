// components/EmailItem.js
import React from 'react';

const EmailItem = ({ email }) => {
  if (!email) return null;

  const { subject, sender, isRead } = email;

  return (
    <li
      style={{
        padding: '0.75rem',
        borderBottom: '1px solid #ddd',
        backgroundColor: isRead ? '#fff' : '#f0f8ff'
      }}
    >
      <strong style={{ fontWeight: isRead ? 'normal' : 'bold' }}>{subject}</strong>
      <div style={{ fontSize: '0.9rem', color: '#555' }}>{sender}</div>
    </li>
  );
};

export default EmailItem;