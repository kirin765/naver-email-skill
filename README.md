# Naver Email Skill for OpenClaw

Naver Email integration skill for OpenClaw using IMAP and SMTP protocols.

## Features

- **Read Emails**: Fetch latest emails with sender, subject, date, and preview
- **Search Emails**: Search by keyword, sender, or subject
- **Send Email**: Send emails via SMTP
- **Mark as Read**: Mark emails as read

## Requirements

- Naver account
- App password (NOT your login password)

## Setup

### 1. Generate Naver App Password

1. Log in to Naver Webmail
2. Go to Settings → POP3/IMAP Settings
3. Enable IMAP and SMTP
4. Generate an app password

### 2. Install the Skill

```bash
cd ~/.openclaw/skills
git clone https://github.com/kirin765/naver-email.git
cd naver-email
npm install
npm run build
```

### 3. Configure the Skill

Add to your OpenClaw config:

```json
{
  "skills": {
    "entries": {
      "naver-email": {
        "enabled": true,
        "config": {
          "email": "your_email@naver.com",
          "appPassword": "your_16_char_app_password",
          "maxEmails": 10
        }
      }
    }
  }
}
```

Or use environment variables:

```bash
export NAVER_EMAIL="your_email@naver.com"
export NAVER_APP_PASSWORD="your_app_password"
```

## Usage

### Read Latest Emails

```typescript
import { readEmails } from './src/main';

const emails = await readEmails({
  email: 'user@naver.com',
  appPassword: 'xxxx'
});

console.log(emails);
```

### Search Emails

```typescript
import { searchEmails } from './ results = await searchEmails({
 src/main';

const email: 'user@naver.com',
  appPassword: 'xxxx'
}, 'keyword');

console.log(results);
```

### Send Email

```typescript
import { sendEmail } from './src/main';

const result = await sendEmail(
  {
    email: 'user@naver.com',
    appPassword: 'xxxx'
  },
  'recipient@example.com',
  'Subject',
  'Email body'
);

console.log(result.messageId);
```

### Mark Email as Read

```typescript
import { markAsRead } from './src/main';

await markAsRead(
  {
    email: 'user@naver.com',
    appPassword: 'xxxx'
  },
  12345 // UID of the email
);
```

## Server Configuration

| Protocol | Server | Port | SSL |
|----------|--------|------|-----|
| IMAP | imap.naver.com | 993 | Yes |
| SMTP | smtp.naver.com | 465 | Yes |

## Security

- **Never** hardcode credentials
- Use environment variables or OpenClaw secrets
- App passwords are 16 characters
- Enable 2-factor authentication on Naver

## License

MIT

## Author

kirin765
