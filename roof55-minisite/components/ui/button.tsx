import * as React from "react";
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> { asChild?: boolean; }
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(({ className = "", ...props }, ref) => (
  <button ref={ref} className={`px-4 py-2 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/15 ${className}`} {...props} />
));
Button.displayName = "Button";