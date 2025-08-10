import * as React from "react";
export function Card({ className = "", ...props }: React.HTMLAttributes<HTMLDivElement>) { return <div className={`rounded-3xl bg-white/5 border border-white/10 ${className}`} {...props} />; }
export function CardHeader({ className = "", ...props }: React.HTMLAttributes<HTMLDivElement>) { return <div className={`p-4 md:p-6 ${className}`} {...props} />; }
export function CardTitle({ className = "", ...props }: React.HTMLAttributes<HTMLDivElement>) { return <h3 className={`text-xl font-semibold ${className}`} {...props} />; }
export function CardContent({ className = "", ...props }: React.HTMLAttributes<HTMLDivElement>) { return <div className={`p-4 md:p-6 ${className}`} {...props} />; }