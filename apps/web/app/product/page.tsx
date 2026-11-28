"use client";

import Link from "next/link";
import { AuthGate } from "../../components/auth-gate";
import { BrandBackdrop } from "../../components/brand-backdrop";
import { HeardLogo } from "../../components/heard-logo";

export default function ProductPage() {
  return <AuthGate requireOnboardingComplete>{(session) => (
    <main className="relative min-h-screen bg-parchment text-ink">
      <BrandBackdrop quiet />
      <div className="relative mx-auto max-w-7xl px-6 py-7">
        <header className="flex items-center justify-between gap-4 border-b border-ink/10 pb-7">
          <Link href="/" aria-label="heard home"><HeardLogo /></Link>
          <Link href="/admin" className="rounded-full bg-primary px-5 py-3 font-display text-sm font-semibold text-white">Manage workspace</Link>
        </header>
        <section className="py-20">
          <p className="font-body text-sm font-bold uppercase tracking-[0.2em] text-clay">Your heard workspace</p>
          <h1 className="mt-5 max-w-4xl font-display text-5xl tracking-[-0.06em] sm:text-7xl">Make every guest response count.</h1>
          <p className="mt-6 max-w-2xl font-body text-lg leading-8 text-ink/70">Your feedback, campaigns, and recovery work are ready in one place.</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link href="/admin/recovery" className="rounded-full bg-primary px-6 py-4 font-display font-semibold text-white">Review guest feedback</Link>
            <Link href="/admin/campaigns" className="rounded-full border border-ink/20 bg-white/80 px-6 py-4 font-display font-semibold">View campaigns</Link>
          </div>
          <p className="mt-10 font-body text-sm text-ink/55">Signed in as {session.identity.display_name}.</p>
        </section>
      </div>
    </main>
  )}</AuthGate>;
}
