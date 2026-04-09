"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "@/lib/utils";

const navigationItems = [
  { href: "/", label: "Дашборд" },
  { href: "/orders", label: "Заказы" },
  { href: "/orders/new", label: "Новый заказ" },
];

export function AppHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-30 border-b border-stone-200/70 bg-white/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-stone-900 text-sm font-semibold tracking-[0.2em] text-stone-50">
              ORD
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-stone-500">
                Учебный MVP
              </p>
              <p className="text-lg font-semibold text-stone-900">
                Столярная мастерская
              </p>
            </div>
          </Link>

          <div className="rounded-full border border-amber-200 bg-amber-50 px-4 py-2 text-sm text-amber-900">
            Учёт заказов и этапов выполнения без лишней сложности
          </div>
        </div>

        <nav className="flex flex-wrap gap-2">
          {navigationItems.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === item.href
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-full px-4 py-2 text-sm font-medium transition",
                  isActive
                    ? "bg-stone-900 text-white shadow-lg shadow-stone-900/10"
                    : "bg-stone-100 text-stone-700 hover:bg-stone-200",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
