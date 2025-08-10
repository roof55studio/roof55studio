import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';
const resend = new Resend(process.env.RESEND_API_KEY);
const MAIL_FROM = process.env.MAIL_FROM || 'Roof55 <noreply@example.com>';
const CONTACT_TO = process.env.CONTACT_TO || 'roof55studio@gmail.com';
function htmlEscape(str: string = '') { return str.replace(/[&<>"']/g, (s) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;','\'':'&#39;'} as any)[s]); }
export async function POST(req: NextRequest) {
  try {
    const { name, email, message, purpose, demo } = await req.json();
    if (!name || !email) return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    const adminSubject = `Nuova richiesta Studio Session — ${name}`;
    const adminHtml = `<div style="font-family:ui-sans-serif,system-ui,-apple-system;line-height:1.5;color:#0B0B0F">
      <h2>Nuova richiesta Studio Session</h2>
      <p><strong>Nome/Artista:</strong> ${htmlEscape(name)}</p>
      <p><strong>Email:</strong> ${htmlEscape(email)}</p>
      <p><strong>Tipo di sessione:</strong> ${htmlEscape(purpose || '—')}</p>
      <p><strong>Demo:</strong> ${demo ? `<a href="${htmlEscape(demo)}">${htmlEscape(demo)}</a>` : '—'}</p>
      <p><strong>Messaggio:</strong><br/>${(htmlEscape(message || '')).replace(/\n/g,'<br/>')}</p>
      <hr/><p style="font-size:12px;color:#555">Ricevuta automaticamente dal minisito Roof55.</p></div>`;
    await resend.emails.send({ from: MAIL_FROM, to: CONTACT_TO, reply_to: email, subject: adminSubject, html: adminHtml });
    const userSubject = 'Ricevuta richiesta – Roof55';
    const userHtml = `<div style="font-family:ui-sans-serif,system-ui,-apple-system;line-height:1.6;color:#0B0B0F">
      <h2 style="margin:0 0 8px 0">Grazie ${htmlEscape(name)}!</h2>
      <p>Abbiamo ricevuto la tua richiesta per una <strong>Studio Session (180′)</strong>. Ti rispondiamo entro 24 ore per confermare disponibilità e dettagli.</p>
      <p><strong>Riepilogo:</strong></p><ul>
        <li><strong>Tipo di sessione:</strong> ${htmlEscape(purpose || '—')}</li>
        <li><strong>Demo:</strong> ${demo ? `<a href="${htmlEscape(demo)}">${htmlEscape(demo)}</a>` : '—'}</li>
      </ul><p style="white-space:pre-line">${htmlEscape(message || '')}</p>
      <hr/><p style="font-size:12px;color:#555">Se hai urgenza puoi scriverci su WhatsApp: <a href="https://wa.me/393514498188">+39 351 4498188</a>.</p></div>`;
    await resend.emails.send({ from: MAIL_FROM, to: email, subject: userSubject, html: userHtml });
    return NextResponse.json({ ok: true });
  } catch (err: any) {
    console.error(err);
    return NextResponse.json({ error: 'Internal error' }, { status: 500 });
  }
}