# Naver Email Skill - Development Plan

## 1. Skill Architecture Overview

```
naver-email/
├── skill.yaml           # Skill metadata
├── manifest.json        # Skill configuration  
├── src/
│   └── main.ts         # Main entry point
├── config/
│   └── schema.json     # Configuration schema
├── README.md           # Documentation
└── package.json        # Dependencies
```

## 2. Features

| Feature | Description |
|---------|-------------|
| read-emails | Fetch latest 10 emails with sender, subject, date, preview |
| search-emails | Search by keyword, sender, or subject |
| send-email | Send email to recipient with subject and body |
| mark-read | Mark email as read |

## 3. Authentication Flow

- Credentials stored in OpenClaw secrets/config
- IMAP: `imap.naver.com:993` (SSL)
- SMTP: `smtp.naver.com:465` (SSL)
- Use environment variables for credentials

## 4. Implementation Steps

1. Create skill directory structure
2. Write skill.yaml and manifest.json
3. Implement IMAP/SMTP client in main.ts
4. Define config schema
5. Write README.md
6. Initialize git and push to kirin765/naver-mail

## 5. Testing Plan

- Test IMAP connection
- Test email fetching
- Test search functionality
- Test send email
- Test mark as read
