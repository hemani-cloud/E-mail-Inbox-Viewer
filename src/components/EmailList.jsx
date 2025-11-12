// components/EmailList.js
import React from 'react';
import EmailItem from './EmailItem';

const EmailList = ({ emails, currentMailbox }) => {
  const filtered = emails.filter((email) => email.mailbox === currentMailbox);

  if (filtered.length === 0) {
    return <p>Your {currentMailbox} is empty!</p>;
  }

  return (
    <ul style={{ listStyle: 'none', padding: 0 }}>
      {filtered.map((email) => (
        <EmailItem key={email.id} email={email} />
      ))}
    </ul>
  );
};

export default EmailList;