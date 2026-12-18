export default function TermsOfServicePage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
      <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-zinc-500 block mb-2">
        Legal
      </span>
      <h1 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-zinc-50 mb-2">
        Terms of Service
      </h1>
      <p className="font-mono text-xs text-zinc-500 mb-10">
        Last Updated: {new Date().getFullYear()}
      </p>

      <div className="space-y-8 text-zinc-300 text-sm leading-relaxed border-t border-white/[0.09] pt-8">
        <section>
          <h2 className="text-base font-bold text-zinc-100 mb-2">1. Using This Site</h2>
          <p>
            By using ViewInstaAnon (viewinstaanon.com), you agree to these terms and all applicable laws.
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold text-zinc-100 mb-2">2. Fair Research Use</h2>
          <p>
            ViewInstaAnon is built for normal market research, creator vetting, and content planning. Do not use bots to scrape our pages or use data from this site for spam, harassment, or resale.
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold text-zinc-100 mb-2">3. Plans &amp; Cancellations</h2>
          <p>
            Paid Solo and Agency passes are billed monthly through Stripe. You can cancel or update your plan anytime in one click using the Stripe portal link in the footer.
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold text-zinc-100 mb-2">4. Not Affiliated With Instagram</h2>
          <p>
            ViewInstaAnon is an independent tool operated by Waysales LLC. It is not affiliated with, endorsed by, or sponsored by Meta Platforms, Inc. or Instagram.
          </p>
        </section>
      </div>
    </div>
  );
}
