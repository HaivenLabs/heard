"use client";

import Link from "next/link";
import type { Route } from "next";
import { usePathname, useRouter } from "next/navigation";
import type { ReactNode } from "react";
import { useEffect, useState } from "react";
import type { Session, Tenant } from "../lib/api";
import { apiFetch, clearStoredSession } from "../lib/api";
import { BrandBackdrop } from "./brand-backdrop";
import { HeardLogo } from "./heard-logo";

const navigation: Array<{ href: Route; label: string }> = [
  { href: "/admin", label: "Overview" },
  { href: "/admin/campaigns", label: "Campaigns" },
  { href: "/admin/settings" as Route, label: "Settings" },
  { href: "/admin/recovery", label: "Recovery" },
];

export function AdminShell({ children, session }: { children: ReactNode; session: Session }) {
  const pathname = usePathname();
  const router = useRouter();
  const [workspaceName, setWorkspaceName] = useState("Your workspace");

  useEffect(() => {
    if (!session.tenant_id) return;
    void apiFetch<Tenant>(`/api/v1/tenants/${session.tenant_id}`, { tenantId: session.tenant_id })
      .then((tenant) => setWorkspaceName(tenant.name))
      .catch(() => setWorkspaceName("Your workspace"));
  }, [session.tenant_id]);

  async function signOut() {
    clearStoredSession();
    await fetch("/api/auth/logout", { method: "POST", credentials: "include" });
    router.replace("/login");
  }

  return (
    <div className="relative min-h-screen bg-parchment text-ink">
      <BrandBackdrop quiet />
      <header className="heard-admin-header sticky top-0 z-20 border-b border-ink/10 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-5 px-5 py-4">
          <div className="flex items-center gap-8">
            <Link aria-label="heard admin home" href="/admin">
              <HeardLogo className="scale-90 origin-left" />
            </Link>
            <nav className="hidden items-center gap-1 sm:flex" aria-label="Management console">
              {navigation.map((item) => {
                const active =
                  item.href === "/admin" ? pathname === item.href : pathname.startsWith(item.href);
                return (
                  <Link
                    className={`rounded-full px-4 py-2 font-body text-sm transition ${active ? "bg-ink text-parchment" : "text-ink/60 hover:bg-ink/5 hover:text-ink"}`}
                    href={item.href}
                    key={item.href}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden text-right md:block">
              <p className="font-body text-sm font-semibold">{session.identity.display_name}</p>
              <p className="font-body text-xs capitalize text-ink/45">
                {session.identity.role} · {workspaceName}
              </p>
            </div>
            <button
              className="rounded-full border border-ink/15 px-4 py-2 font-body text-sm text-ink/65 transition hover:border-clay hover:text-clay"
              onClick={signOut}
              type="button"
            >
              Sign out
            </button>
          </div>
        </div>
        <nav
          className="flex gap-1 overflow-x-auto px-4 pb-3 sm:hidden"
          aria-label="Management console"
        >
          {navigation.map((item) => {
            const active =
              item.href === "/admin" ? pathname === item.href : pathname.startsWith(item.href);
            return (
              <Link
                className={`whitespace-nowrap rounded-full px-4 py-2 font-body text-sm ${active ? "bg-ink text-parchment" : "bg-ink/5 text-ink/60"}`}
                href={item.href}
                key={item.href}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </header>
      <div className="relative">{children}</div>
    </div>
  );
}
