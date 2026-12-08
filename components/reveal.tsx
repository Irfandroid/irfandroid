import type { AriaRole, ReactNode } from "react";

export function Reveal({
  children,
  className = "",
  role,
}: {
  children: ReactNode;
  className?: string;
  role?: AriaRole;
}) {
  return (
    <div className={`reveal ${className}`} role={role}>
      {children}
    </div>
  );
}
