export const metadata = {
  title: "Roof55 – Studio Session",
  description: "Richiedi informazioni per una Studio Session da 180 minuti da Roof55.",
  openGraph: {
    title: "Roof55 – Studio Session",
    description: "Sessioni in studio: recording, produzione, editing, rough mix.",
    images: ["/assets/roof55-og-1200x630.png"],
  },
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="it"><body className="antialiased">{children}</body></html>);
}