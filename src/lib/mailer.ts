import nodemailer from 'nodemailer';

// Shared email sender for website forms. Uses the same SMTP settings as the
// Find Staff enquiry form (SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS,
// ENQUIRY_FROM, ENQUIRY_TO). Nothing is hardcoded.

export const ENQUIRY_TO = process.env.ENQUIRY_TO || 'sales@rd1.co.uk';

export function clean(v: unknown, max = 500): string {
  return typeof v === 'string' ? v.trim().slice(0, max) : '';
}

export function escapeHtml(v: string): string {
  return v
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/** Sends a simple label/value email to the office inbox. Throws on failure. */
export async function sendFormEmail(opts: {
  subject: string;
  heading: string;
  fields: Array<[string, string]>;
  replyTo?: string;
}) {
  const fields = opts.fields.filter(([, v]) => v);
  const text = [
    opts.heading,
    '',
    ...fields.map(([k, v]) => `${k}: ${v}`),
    '',
    `Received: ${new Date().toLocaleString('en-GB', { timeZone: 'Europe/London' })}`,
  ].join('\n');

  const html = `
    <h2 style="font-family:system-ui,sans-serif;color:#1e1e1e;margin:0 0 16px">${escapeHtml(opts.heading)}</h2>
    <table style="font-family:system-ui,sans-serif;font-size:15px;border-collapse:collapse">
      ${fields
        .map(
          ([k, v]) => `<tr>
        <td style="padding:4px 16px 4px 0;color:#666666;white-space:nowrap;vertical-align:top">${escapeHtml(k)}</td>
        <td style="padding:4px 0;color:#141414"><strong>${escapeHtml(v).replace(/\n/g, '<br>')}</strong></td>
      </tr>`,
        )
        .join('')}
    </table>`;

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: Number(process.env.SMTP_PORT) === 465,
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
  });

  await transporter.sendMail({
    from: process.env.ENQUIRY_FROM || process.env.SMTP_USER,
    to: ENQUIRY_TO,
    replyTo: opts.replyTo || undefined,
    subject: opts.subject,
    text,
    html,
  });
}

export const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
