import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

const STUDIO_NAME = "Roof55";
const LOGO_SRC = "/assets/roof55-logo.png";

const PALETTES = { champagne: { name: "Graphite + Champagne", accent: "#D6C49D", accentText: "#0B0B0F" } };
const CTA_TEXT = "Richiedi disponibilità";
const SUPPORT_EMAIL = "roof55studio@gmail.com";
const SUPPORT_WHATSAPP = "https://wa.me/393514498188";

export default function Roof55SessionPage() {
  const [paletteKey] = useState<keyof typeof PALETTES>('champagne');
  const palette = PALETTES[paletteKey];
  const [status, setStatus] = useState<'idle' | 'sending' | 'ok' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setStatus('sending');
    setErrorMsg(null);
    const form = e.target as HTMLFormElement & {
      name: { value: string };
      email: { value: string };
      message: { value: string };
      purpose: { value: string };
      demo?: { value: string };
    };
    try {
      const res = await fetch('/api/session-request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name.value,
          email: form.email.value,
          message: form.message.value,
          purpose: form.purpose.value,
          demo: form.demo?.value || ''
        })
      });
      if (!res.ok) throw new Error(await res.text());
      setStatus('ok');
      form.reset();
    } catch (err: any) {
      setStatus('error');
      setErrorMsg(typeof err === 'string' ? err : err?.message || 'Errore imprevisto');
    }
  };

  return (
    <div className="min-h-screen text-white">
      <header className="relative">
        <div className="mx-auto max-w-7xl px-4 pt-16 pb-10">
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6">
            <div>
              <div className="flex items中心 gap-3">
                <img src={LOGO_SRC} alt={`${STUDIO_NAME} logo`} className="h-12 w-auto opacity-90" />
                <div className="inline-flex items-center gap-2">
                  <Badge className="bg-white/10 text-white ring-1 ring-white/20">{STUDIO_NAME}</Badge>
                  <Badge className="bg-white/10 text-white ring-1 ring-white/20">⏱ 180 minuti</Badge>
                </div>
              </div>
              <h1 className="mt-4 text-3xl md:text-5xl font-bold tracking-tight">
                Studio Session —<span className="text-white/80"> registrazione & produzione su misura</span>
              </h1>
              <p className="mt-4 max-w-2xl text-white/70">
                Prenota una sessione da 180′ con fonico/produttore. In base alle tue esigenze lavoriamo su
                recording voce/strumenti, produzione, editing, arrangiamento e rough mix finale.
              </p>
              <div className="mt-6 flex gap-3">
                <a href="#booking"><Button className="rounded-2xl border-0" style={{ background: palette.accent, color: palette.accentText }}>{CTA_TEXT}</Button></a>
                <a href="#faq"><Button className="rounded-2xl bg-white/10 text-white border border-white/15 hover:bg-white/20">Domande frequenti</Button></a>
              </div>
            </div>
            <Card className="w-full md:w-[420px] backdrop-blur">
              <CardHeader><CardTitle className="text-xl">Cosa puoi fare in 180′</CardTitle></CardHeader>
              <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-white/70">
                <div>🎙 <span className="font-semibold text-white">Recording</span><br/>Voci, chitarre, strumenti. Catena ottimizzata.</div>
                <div>🎛 <span className="font-semibold text-white">Produzione</span><br/>Beatmaking, arrangiamento, sound design.</div>
                <div>🛠 <span className="font-semibold text-white">Editing & Mix</span><br/>Comping, timing/pitch naturale, rough mix.</div>
                <div>✅ <span className="font-semibold text-white">Consulenza</span><br/>Scelte tecniche/creative per il risultato.</div>
              </CardContent>
            </Card>
          </div>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-4 py-10" id="come-funziona">
        <div className="grid md:grid-cols-3 gap-6">
          <Card><CardHeader><CardTitle>① Prenota</CardTitle></CardHeader><CardContent className="text-white/70 text-sm">Contattaci per disponibilità. Riceverai i dettagli e il link di pagamento per confermare.</CardContent></Card>
          <Card><CardHeader><CardTitle>② Prepara i file</CardTitle></CardHeader><CardContent className="text-white/70 text-sm">Base/stems (44.1/48kHz, 24bit), reference e note. Minorenni: liberatoria tutore.</CardContent></Card>
          <Card><CardHeader><CardTitle>③ In studio</CardTitle></CardHeader><CardContent className="text-white/70 text-sm">Lavoro focalizzato sugli obiettivi. A fine slot, rough mix/bounce d’ascolto.</CardContent></Card>
        </div>
      </section>

      <section id="booking" className="mx-auto max-w-7xl px-4 py-6">
        <div className="rounded-3xl ring-1 ring-white/10 bg-white/5 p-4 md:p-6">
          <div className="flex items-center justify-between flex-wrap gap-3 mb-4">
            <h2 className="text-2xl font-semibold">Richiedi disponibilità</h2>
            <div className="flex items-center gap-2 text-sm text-white/70">💳 Risposta entro 24h · Riprogrammazione gratuita fino a 24h prima</div>
          </div>
          <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2"><Label htmlFor="name">Nome / Artista</Label><Input id="name" name="name" required placeholder="Nome o nome d’arte" /></div>
            <div className="space-y-2"><Label htmlFor="email">Email</Label><Input id="email" name="email" type="email" required placeholder="tua@email.com" /></div>
            <div className="space-y-2">
              <Label htmlFor="purpose">Tipo di sessione</Label>
              <select id="purpose" name="purpose" className="w-full bg-transparent border border-white/15 rounded-xl px-3 py-2 text-sm">
                <option className="bg-zinc-900" value="Recording">Recording</option>
                <option className="bg-zinc-900" value="Produzione">Produzione</option>
                <option className="bg-zinc-900" value="Mix">Mix</option>
                <option className="bg-zinc-900" value="Altro">Altro</option>
              </select>
            </div>
            <div className="space-y-2"><Label htmlFor="demo">Link demo (opz.)</Label><Input id="demo" name="demo" type="url" placeholder="https://…" /></div>
            <div className="space-y-2 md:col-span-2"><Label htmlFor="message">Messaggio</Label><Textarea id="message" name="message" rows={5} placeholder="Raccontaci cosa vuoi fare (rec/prod/mix), genere, note utili…" /></div>
            {status === 'error' && (<div className="md:col-span-2 text-sm text-red-300 bg-red-500/10 border border-red-500/30 rounded-xl p-3">Errore nell'invio. {errorMsg or 'Riprova tra poco o usa email/WhatsApp.'}</div>)}
            {status === 'ok' && (<div className="md:col-span-2 text-sm text-emerald-300 bg-emerald-500/10 border border-emerald-500/30 rounded-xl p-3">Richiesta inviata! Ti rispondiamo entro 24 ore su email o WhatsApp.</div>)}
            <div className="flex items-center gap-3 md:col-span-2">
              <Button type="submit" disabled={status==='sending'} className="rounded-xl border-0" style={{ background: palette.accent, color: palette.accentText }}>{status==='sending' ? 'Invio…' : 'Invia richiesta'}</Button>
              <a className="inline-flex items-center rounded-xl border border-white/15 px-4 py-2 text-sm hover:bg-white/10" href={`${SUPPORT_WHATSAPP}?text=${encodeURIComponent('Ciao Roof55, vorrei una Studio Session da 180′. Ecco qualche info:')}`} target="_blank" rel="noreferrer">Scrivici su WhatsApp</a>
            </div>
            <div className="md:col-span-2 text-xs text-white/50">Inviando accetti di essere contattato per finalizzare la prenotazione. I tuoi dati non saranno ceduti a terzi.</div>
          </form>
        </div>
      </section>

      <section id="faq" className="mx-auto max-w-4xl px-4 py-10">
        <h3 className="text-2xl font-semibold mb-4">Domande frequenti</h3>
        <Accordion className="bg-transparent">
          <AccordionItem value="1"><AccordionTrigger>Posso fare registrazione e produzione nello stesso slot?</AccordionTrigger><AccordionContent>Sì. La sessione è flessibile: dividiamo il tempo tra recording, produzione, editing e rough mix secondo le priorità.</AccordionContent></AccordionItem>
          <AccordionItem value="2"><AccordionTrigger>Sono minorenne, posso prenotare?</AccordionTrigger><AccordionContent>Certo, serve la liberatoria firmata dal tutore. Ti inviamo il link al modulo dopo la richiesta.</AccordionContent></AccordionItem>
          <AccordionItem value="3"><AccordionTrigger>Posso spostare o cancellare?</AccordionTrigger><AccordionContent>Riprogrammazione gratuita fino a 24h prima. Cancellazioni & no-show sotto le 24h: non rimborsabile.</AccordionContent></AccordionItem>
          <AccordionItem value="4"><AccordionTrigger>Cosa consegnate a fine sessione?</AccordionTrigger><AccordionContent>Un rough mix/bounce d’ascolto. Mix & master finale sono servizi separati che quotiamo a parte.</AccordionContent></AccordionItem>
        </Accordion>
      </section>

      <section className="mx-auto max-w-4xl px-4 pb-12">
        <div className="rounded-3xl bg-white/5 border border-white/10 p-4 md:p-6">
          <h3 className="text-xl font-semibold mb-2">Policy sintetiche</h3>
          <ul className="list-disc pl-5 text-sm text:white/70 space-y-1">
            <li>Pagamento anticipato al momento della conferma.</li>
            <li>Riprogrammazione gratuita entro 24h. No‑show/cancellazioni &lt;24h: non rimborsabile.</li>
            <li>Minorenni: richiesta liberatoria del tutore legale.</li>
            <li>Consegna: rough mix/bounce d’ascolto alla fine della sessione.</li>
          </ul>
        </div>
      </section>

      <footer className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 py-8 flex flex-col md:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-3 text-white/60 text-sm">
            <img src={LOGO_SRC} alt={`${STUDIO_NAME} logo`} className="h-6 w-auto opacity-80" />
            © {new Date().getFullYear()} {STUDIO_NAME}. Tutti i diritti riservati.
          </div>
          <div className="flex items-center gap-3 text-white/80">
            <a href={`mailto:roof55studio@gmail.com`} className="hover:opacity-80">✉️ roof55studio@gmail.com</a>
            <a href={"https://wa.me/393514498188"} className="hover:opacity-80">📞 WhatsApp</a>
          </div>
        </div>
      </footer>

      <div className="fixed bottom-4 inset-x-0 px-4">
        <div className="mx-auto max-w-7xl">
          <div className="bg:white/10 backdrop-blur border border-white/15 rounded-2xl p-3 flex items-center justify-between">
            <div className="text-sm text-white/80 hidden sm:block">Pronto a bloccare la prossima sessione?</div>
            <a href="#booking"><Button className="rounded-xl border-0" style={{ background: palette.accent, color: palette.accentText }}>{CTA_TEXT}</Button></a>
          </div>
        </div>
      </div>
    </div>
  );
}