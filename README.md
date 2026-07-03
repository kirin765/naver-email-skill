# naver-mail

[![skills.sh](https://skills.sh/b/kirin765/naver-mail)](https://skills.sh/kirin765/naver-mail)

An agent skill for sending and reading **Naver Mail** (`@naver.com`) — SMTP send + IMAP read, Python stdlib only. No pip installs, no browser automation.

## Install

```bash
npx skills add kirin765/naver-mail
```

Works with Claude Code and other agents that support the [skills](https://github.com/vercel-labs/skills) format.

## What it does

- **Send** mail via `smtp.naver.com:465` (SSL) — multiple recipients, CC/BCC, HTML body, attachments, display name
- **Read/search** the inbox via `imap.naver.com:993` (SSL) — unread filter, sender/subject/date search (Korean text supported), full body fetch by UID
- Read operations use `BODY.PEEK` and open the mailbox read-only — nothing gets marked read unless you explicitly ask

## Setup

1. Enable IMAP/SMTP in Naver Mail: 네이버 메일 → 환경설정 → POP3/IMAP 설정 → **IMAP/SMTP 사용 = 사용함**
2. Put credentials in `~/.naver-mail.env` (or export them as environment variables):

   ```
   NAVER_MAIL_ADDRESS=you@naver.com
   NAVER_MAIL_PASSWORD=<account password, or app password if 2FA is on>
   ```

3. If 2-step verification (2단계 인증) is on, generate an application password (애플리케이션 비밀번호) in Naver security settings and use that as `NAVER_MAIL_PASSWORD`.

See [SKILL.md](SKILL.md) for full usage — the skill instructions your agent follows.

## Usage examples

Once installed, just ask your agent:

- "네이버 메일 보내줘" / "send an email from my Naver account"
- "안 읽은 메일 있어?" / "check unread mail"
- "네이버 메일에서 결제 관련 메일 찾아줘" / "search my inbox for payment emails"

## License

MIT
