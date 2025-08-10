
# Roof55 – Minisito Studio Session

Next.js (App Router) + Tailwind. Form → `/api/session-request` via Resend mail.

## Requisiti
- Node 18+
- (opz.) Account **Resend** per invio email (gratuito)

## Setup locale
```bash
npm install
npm run dev
# visita http://localhost:3000/sessioni
```

## Variabili ambiente (Vercel)
- `RESEND_API_KEY` – chiave API Resend
- `MAIL_FROM` – es. `Roof55 <noreply@roof55.it>` (sender verificato su Resend)
- `CONTACT_TO` – `roof55studio@gmail.com`

## Deploy rapido su Vercel
1. Crea un nuovo progetto importando questo repo (o usa l'Upload su Vercel).
2. Aggiungi le **Environment Variables** sopra.
3. Deploy → l'URL sarà tipo `https://<project>.vercel.app/sessioni`.

## Personalizzazioni
- Logo: `public/assets/roof55-logo.png`
- OG image: `public/assets/roof55-og-1200x630.png`
- Favicons: `public/assets/roof55-favicon-*.png`
- Testo/CTA: `app/sessioni/page.tsx` (variabili in cima al file).
