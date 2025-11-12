// App.js
import React, { useState } from 'react';
import MailboxTabs from './components/MailboxTabs';
import EmailList from './components/EmailList';

const emails = [
  { id: 1, subject: 'Welcome to our service!', sender: 'jhema.it@gmail.com', isRead: false, mailbox: 'inbox' },
  { id: 2, subject: 'Your invoice is ready', sender: 'billing@example.com', isRead: true, mailbox: 'inbox' },
  { id: 3, subject: 'You won a prize!', sender: 'spammy@scam.com', isRead: false, mailbox: 'spam' },
  { id: 4, subject: 'Draft: Meeting notes', sender: 'me@example.com', isRead: true, mailbox: 'drafts' },
];

const App = () => {
  const [currentMailbox, setCurrentMailbox] = useState('inbox');

  return (
    <div style={{ padding: '2rem' }}>
      <h1>📬 Email Viewer</h1>
      <MailboxTabs current={currentMailbox} onChange={setCurrentMailbox} />
      <EmailList emails={emails} currentMailbox={currentMailbox} />
    </div>
  );
};

export default App;