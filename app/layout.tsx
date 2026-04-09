import type { Metadata } from "next";
import "./globals.css";

import { AppHeader } from "@/components/layout/app-header";

export const metadata: Metadata = {
  title: {
    default: "Столярная мастерская",
    template: "%s | Столярная мастерская",
  },
  description:
    "Учебное веб-приложение для учёта заказов и этапов выполнения в столярном производстве.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body className="min-h-screen bg-background text-foreground antialiased">
        <div className="page-glow" aria-hidden="true" />
        <div className="relative min-h-screen">
          <AppHeader />
          <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
