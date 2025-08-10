import * as React from "react";
export function Accordion({ className = "", ...props }: React.HTMLAttributes<HTMLDivElement>) { return <div className={className} {...props} />; }
export function AccordionItem({ value, children }: { value: string; children: React.ReactNode }) { return <div className="border-b border-white/10 py-2">{children}</div>; }
export function AccordionTrigger({ children }: { children: React.ReactNode }) { return <details className="group"><summary className="cursor-pointer py-2 text-white group-open:opacity-70">{children}</summary></details>; }
export function AccordionContent({ children }: { children: React.ReactNode }) { return <div className="text-sm text-white/70 pb-4 -mt-2">{children}</div>; }