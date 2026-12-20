import nodemailer from "nodemailer";
import { getSiteUrl } from "@/lib/seo";
import type { ContactFormData } from "@/types/contact-form";
import type { ConsultationLeadEmail } from "@/types/service-consultation";
import { formatBrazilianPhone } from "@/utils/phone";

const CONTACT_RECIPIENT_EMAIL = "contato.syncforge@gmail.com";
const SMTP_HOST = process.env.SMTP_HOST;
const SMTP_PORT = process.env.SMTP_PORT;
const SMTP_SECURE = process.env.SMTP_SECURE;
const SMTP_USER = process.env.SMTP_USER;
const SMTP_PASS = process.env.SMTP_PASS;
const SMTP_FROM_EMAIL = process.env.SMTP_FROM_EMAIL;

const getRequiredValue = (
  value: string | undefined,
  envName: string,
): string => {
  if (!value) {
    throw new Error(`Missing required environment variable: ${envName}`);
  }

  return value;
};

const parseSmtpPort = (value: string): number => {
  const port = Number.parseInt(value, 10);
  if (Number.isNaN(port)) {
    throw new Error("Invalid SMTP port. Expected a valid number.");
  }

  return port;
};

const parseSmtpSecure = (value: string): boolean => {
  return value.toLowerCase() === "true";
};

const createTransporter = () => {
  const host = getRequiredValue(SMTP_HOST, "SMTP_HOST");
  const port = parseSmtpPort(getRequiredValue(SMTP_PORT, "SMTP_PORT"));
  const secure = parseSmtpSecure(getRequiredValue(SMTP_SECURE, "SMTP_SECURE"));
  const user = getRequiredValue(SMTP_USER, "SMTP_USER");
  const pass = getRequiredValue(SMTP_PASS, "SMTP_PASS");

  return nodemailer.createTransport({
    host,
    port,
    secure,
    auth: {
      user,
      pass,
    },
  });
};

export const sendContactEmail = async (payload: ContactFormData) => {
  const transporter = createTransporter();
  const from = SMTP_FROM_EMAIL ?? getRequiredValue(SMTP_USER, "SMTP_USER");
  const escapedMessage = escapeHtml(payload.message).replace(/\n/g, "<br />");

  const info = await transporter.sendMail({
    from: `SyncForge Website <${from}>`,
    to: CONTACT_RECIPIENT_EMAIL,
    replyTo: payload.email,
    subject: `[Site] ${payload.subject}`,
    text: [
      "Nova mensagem recebida pelo formulário do site:",
      "",
      `Nome: ${payload.name}`,
      `Email: ${payload.email}`,
      `Assunto: ${payload.subject}`,
      "",
      "Mensagem:",
      payload.message,
    ].join("\n"),
    html: `<!DOCTYPE html>
<html lang="pt-BR">
  <body style="margin:0;padding:0;background:#000000;font-family:Arial,Helvetica,sans-serif;color:#ffffff;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#000000;padding:24px 12px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:640px;background:#00072d;border:1px solid #1b2c68;border-radius:16px;overflow:hidden;">
            <tr>
              <td style="padding:24px 24px 16px 24px;background:linear-gradient(135deg,#051650 0%,#00072d 100%);border-bottom:1px solid #1b2c68;">
                <p style="margin:0;color:#b8c2e0;font-size:12px;letter-spacing:0.12em;text-transform:uppercase;">SyncForge</p>
                <h1 style="margin:10px 0 0 0;font-size:22px;line-height:1.3;color:#ffffff;">Nova mensagem pelo formulario do site</h1>
              </td>
            </tr>
            <tr>
              <td style="padding:20px 24px;">
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;">
                  <tr>
                    <td style="padding:10px 0;border-bottom:1px solid #1b2c68;color:#b8c2e0;font-size:13px;width:120px;">Nome</td>
                    <td style="padding:10px 0;border-bottom:1px solid #1b2c68;color:#ffffff;font-size:14px;">${escapeHtml(payload.name)}</td>
                  </tr>
                  <tr>
                    <td style="padding:10px 0;border-bottom:1px solid #1b2c68;color:#b8c2e0;font-size:13px;">Email</td>
                    <td style="padding:10px 0;border-bottom:1px solid #1b2c68;color:#ffffff;font-size:14px;">${escapeHtml(payload.email)}</td>
                  </tr>
                  <tr>
                    <td style="padding:10px 0;border-bottom:1px solid #1b2c68;color:#b8c2e0;font-size:13px;">Assunto</td>
                    <td style="padding:10px 0;border-bottom:1px solid #1b2c68;color:#ffffff;font-size:14px;">${escapeHtml(payload.subject)}</td>
                  </tr>
                </table>

                <div style="margin-top:20px;padding:16px;border:1px solid #1b2c68;background:#051650;border-radius:10px;">
                  <p style="margin:0 0 8px 0;color:#b8c2e0;font-size:13px;">Mensagem</p>
                  <p style="margin:0;color:#ffffff;font-size:14px;line-height:1.65;">${escapedMessage}</p>
                </div>
              </td>
            </tr>
            <tr>
              <td style="padding:14px 24px;border-top:1px solid #1b2c68;background:#030b2b;">
                <p style="margin:0;color:#7d8fc4;font-size:12px;">Enviado automaticamente pelo formulario de contato da landing page.</p>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`,
  });

  return info;
};

/** Cores do e-mail de lead: fundo claro, azul-marinho só no texto e nos detalhes. */
const LEAD_EMAIL_COLORS = {
  page: "#f4f6fb",
  card: "#ffffff",
  border: "#e3e8f2",
  divider: "#edf0f6",
  navy: "#0b1b3f",
  muted: "#55607a",
  label: "#7a849b",
  accent: "#2563ff",
  accentSoft: "#eef3ff",
  brand: "#034cb5",
};

export const sendConsultationLeadEmail = async (
  lead: ConsultationLeadEmail,
) => {
  const transporter = createTransporter();
  const from = SMTP_FROM_EMAIL ?? getRequiredValue(SMTP_USER, "SMTP_USER");
  const whatsappHref = `https://wa.me/55${lead.phone}`;
  const phoneLabel = formatBrazilianPhone(lead.phone);
  const siteUrl = getSiteUrl().replace(/\/+$/, "");
  const c = LEAD_EMAIL_COLORS;
  const font =
    "-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif";

  const answerRows = lead.answers
    .map(
      (row, index) => `<tr>
                      <td style="padding:12px 0;${index > 0 ? `border-top:1px solid ${c.divider};` : ""}color:${c.label};font-size:13px;line-height:20px;width:110px;vertical-align:top;">${escapeHtml(row.label)}</td>
                      <td style="padding:12px 0;${index > 0 ? `border-top:1px solid ${c.divider};` : ""}color:${c.navy};font-size:14px;line-height:20px;vertical-align:top;">${escapeHtml(row.value)}</td>
                    </tr>`,
    )
    .join("");

  return transporter.sendMail({
    from: `SyncForge Website <${from}>`,
    to: CONTACT_RECIPIENT_EMAIL,
    subject: `[Consulta] ${lead.name}: ${lead.recommendation}`,
    text: [
      "Novo contato pela consulta do site",
      "",
      `Nome: ${lead.name}`,
      `WhatsApp: ${phoneLabel}`,
      `Solução recomendada: ${lead.recommendation}`,
      "",
      "Respostas:",
      ...lead.answers.map((row) => `${row.label}: ${row.value}`),
      "",
      `Chamar no WhatsApp: ${whatsappHref}`,
    ].join("\n"),
    html: `<!DOCTYPE html>
<html lang="pt-BR">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="color-scheme" content="light">
    <meta name="supported-color-schemes" content="light">
  </head>
  <body style="margin:0;padding:0;background:${c.page};font-family:${font};color:${c.navy};">
    <div style="display:none;max-height:0;overflow:hidden;opacity:0;">${escapeHtml(`${lead.name} quer ${lead.recommendation}. WhatsApp ${phoneLabel}.`)}</div>
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:${c.page};padding:28px 12px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:560px;">
            <tr>
              <td style="padding:0 4px 16px 4px;">
                <table role="presentation" cellspacing="0" cellpadding="0">
                  <tr>
                    <td style="vertical-align:middle;padding-right:10px;"><img src="${siteUrl}/email/syncforge-mark.png" width="24" height="24" alt="" style="display:block;border:0;width:24px;height:auto;"></td>
                    <td style="vertical-align:middle;font-size:16px;font-weight:700;color:${c.navy};letter-spacing:-0.01em;">SyncForge</td>
                  </tr>
                </table>
              </td>
            </tr>
            <tr>
              <td style="background:${c.card};border:1px solid ${c.border};border-radius:16px;overflow:hidden;">
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                  <tr>
                    <td style="height:4px;line-height:4px;font-size:0;background:${c.brand};border-radius:16px 16px 0 0;">&nbsp;</td>
                  </tr>
                  <tr>
                    <td style="padding:28px 28px 8px 28px;">
                      <p style="margin:0;font-size:13px;line-height:20px;color:${c.muted};">Novo contato pela consulta do site</p>
                      <h1 style="margin:6px 0 0 0;font-size:26px;line-height:32px;font-weight:700;color:${c.navy};letter-spacing:-0.02em;">${escapeHtml(lead.name)}</h1>
                      <p style="margin:4px 0 0 0;font-size:16px;line-height:24px;color:${c.muted};">${escapeHtml(phoneLabel)}</p>
                      <table role="presentation" cellspacing="0" cellpadding="0" style="margin-top:20px;">
                        <tr>
                          <td style="border-radius:10px;background:${c.accent};">
                            <a href="${whatsappHref}" style="display:inline-block;padding:13px 22px;border-radius:10px;color:#ffffff;font-size:15px;font-weight:700;text-decoration:none;">Chamar no WhatsApp</a>
                          </td>
                        </tr>
                      </table>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding:20px 28px 0 28px;">
                      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:${c.accentSoft};border-radius:12px;">
                        <tr>
                          <td style="padding:16px 18px;">
                            <p style="margin:0;font-size:12px;line-height:18px;font-weight:700;color:${c.accent};">Solução recomendada</p>
                            <p style="margin:4px 0 0 0;font-size:17px;line-height:24px;font-weight:700;color:${c.navy};">${escapeHtml(lead.recommendation)}</p>
                          </td>
                        </tr>
                      </table>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding:22px 28px 24px 28px;">
                      <p style="margin:0 0 4px 0;font-size:13px;line-height:20px;font-weight:700;color:${c.navy};">Respostas</p>
                      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;">
                        ${answerRows}
                      </table>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
            <tr>
              <td style="padding:16px 4px 0 4px;font-size:12px;line-height:18px;color:${c.label};text-align:center;">
                Enviado pela consulta do site: <a href="${siteUrl}/consulta" style="color:${c.label};text-decoration:underline;">${escapeHtml(siteUrl.replace(/^https?:\/\//, ""))}/consulta</a>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`,
  });
};

const escapeHtml = (value: string): string => {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
};
