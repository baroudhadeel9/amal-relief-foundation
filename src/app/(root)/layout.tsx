import type { ReactNode } from "react";
import "../globals.css";

export default function RootFallbackLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" dir="ltr">
      <body className="bg-ivory text-charcoal">{children}</body>
    </html>
  );
}
