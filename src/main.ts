import * as imap from 'imap-simple';
import * as nodemailer from 'nodemailer';
import { simpleParser } from 'mailparser';

interface EmailMessage {
  from: string;
  subject: string;
  date: string;
  preview: string;
  uid: number;
}

interface EmailConfig {
  email: string;
  appPassword: string;
  imap?: {
    host: string;
    port: number;
    tls: boolean;
  };
  smtp?: {
    host: string;
    port: number;
    secure: boolean;
  };
  maxEmails?: number;
}

const DEFAULT_CONFIG = {
  imap: { host: 'imap.naver.com', port: 993, tls: true },
  smtp: { host: 'smtp.naver.com', port: 465, secure: true },
  maxEmails: 10
};

export async function readEmails(config: EmailConfig): Promise<EmailMessage[]> {
  const cfg = { ...DEFAULT_CONFIG, ...config };
  const imapConfig = {
    user: cfg.email,
    password: cfg.appPassword,
    host: cfg.imap?.host || DEFAULT_CONFIG.imap.host,
    port: cfg.imap?.port || DEFAULT_CONFIG.imap.port,
    tls: cfg.imap?.tls !== false,
    authTimeout: 10000
  };

  const connection = await imap.connect(imapConfig);
  await connection.openBox('INBOX');

  const searchCriteria = ['ALL'];
  const fetchOptions = {
    bodies: ['HEADER', 'TEXT'],
    markSeen: false,
    struct: true
  };

  const messages = await connection.search(searchCriteria, fetchOptions);
  const emails: EmailMessage[] = [];

  const maxEmails = Math.min(cfg.maxEmails || DEFAULT_CONFIG.maxEmails, messages.length);
  
  for (let i = 0; i < maxEmails; i++) {
    const msg = messages[i];
    const header = msg.parts.find(p => p.which === 'HEADER');
    const body = msg.parts.find(p => p.which === 'TEXT');
    
    const from = header?.body?.from?.[0] || 'Unknown';
    const subject = header?.body?.subject?.[0] || '(No Subject)';
    const date = header?.body?.date?.[0] || '';
    const preview = body?.body ? body.body.toString().substring(0, 200) : '';

    emails.push({
      from,
      subject,
      date,
      preview: preview.replace(/\s+/g, ' ').trim(),
      uid: msg.attributes.uid
    });
  }

  await connection.end();
  return emails;
}

export async function searchEmails(config: EmailConfig, query: string): Promise<EmailMessage[]> {
  const cfg = { ...DEFAULT_CONFIG, ...config };
  const imapConfig = {
    user: cfg.email,
    password: cfg.appPassword,
    host: cfg.imap?.host || DEFAULT_CONFIG.imap.host,
    port: cfg.imap?.port || DEFAULT_CONFIG.imap.port,
    tls: cfg.imap?.tls !== false,
    authTimeout: 10000
  };

  const connection = await imap.connect(imapConfig);
  await connection.openBox('INBOX');

  const searchCriteria = ['OR', ['SUBJECT', query], ['FROM', query], ['BODY', query]];
  const fetchOptions = {
    bodies: ['HEADER', 'TEXT'],
    markSeen: false,
    struct: true
  };

  const messages = await connection.search(searchCriteria, fetchOptions);
  const emails: EmailMessage[] = [];

  for (const msg of messages) {
    const header = msg.parts.find(p => p.which === 'HEADER');
    const body = msg.parts.find(p => p.which === 'TEXT');
    
    emails.push({
      from: header?.body?.from?.[0] || 'Unknown',
      subject: header?.body?.subject?.[0] || '(No Subject)',
      date: header?.body?.date?.[0] || '',
      preview: body?.body?.toString().substring(0, 200) || '',
      uid: msg.attributes.uid
    });
  }

  await connection.end();
  return emails;
}

export async function sendEmail(
  config: EmailConfig,
  to: string,
  subject: string,
  body: string
): Promise<{ success: boolean; messageId: string }> {
  const cfg = { ...DEFAULT_CONFIG, ...config };
  
  const transporter = nodemailer.createTransport({
    host: cfg.smtp?.host || DEFAULT_CONFIG.smtp.host,
    port: cfg.smtp?.port || DEFAULT_CONFIG.smtp.port,
    secure: cfg.smtp?.secure !== false,
    auth: {
      user: cfg.email,
      pass: cfg.appPassword
    }
  });

  const result = await transporter.sendMail({
    from: cfg.email,
    to,
    subject,
    text: body
  });

  return {
    success: true,
    messageId: result.messageId
  };
}

export async function markAsRead(config: EmailConfig, uid: number): Promise<boolean> {
  const cfg = { ...DEFAULT_CONFIG, ...config };
  const imapConfig = {
    user: cfg.email,
    password: cfg.appPassword,
    host: cfg.imap?.host || DEFAULT_CONFIG.imap.host,
    port: cfg.imap?.port || DEFAULT_CONFIG.imap.port,
    tls: cfg.imap?.tls !== false,
    authTimeout: 10000
  };

  const connection = await imap.connect(imapConfig);
  await connection.openBox('INBOX');

  await connection.addFlags(uid, ['\\Seen']);
  await connection.end();
  
  return true;
}

// OpenClaw skill entry point
export const skills = {
  'naver-email': {
    read: readEmails,
    search: searchEmails,
    send: sendEmail,
    markRead: markAsRead
  }
};

export default skills;
