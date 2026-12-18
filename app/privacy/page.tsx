export default function PrivacyPolicyPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
      <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-zinc-500 block mb-2">
        Legal
      </span>
      <h1 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-zinc-50 mb-2">
        Privacy Policy
      </h1>
      <p className="font-mono text-xs text-zinc-500 mb-10">
        Last Updated: {new Date().getFullYear()}
      </p>

      <div className="space-y-8 text-zinc-300 text-sm leading-relaxed border-t border-white/[0.09] pt-8">
        <section>
          <h2 className="text-base font-bold text-zinc-100 mb-2">1. No Instagram Login Needed</h2>
          <p>
            ViewInstaAnon (“we,” “our,” or “us”) runs at viewinstaanon.com. We never ask for, collect, or store your Instagram password or login details.
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold text-zinc-100 mb-2">2. Public Data Only</h2>
          <p>
            Our reports only use publicly available info from public creator and brand accounts. We do not look at private accounts. If you own a profile and want it removed from our cache, use our{' '}
            <a href="/opt-out" className="text-rose-500 hover:underline">
              Opt-Out page
            </a>{' '}
            anytime.
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold text-zinc-100 mb-2">3. Payments</h2>
          <p>
            Pro and Agency plans are handled by Stripe. We never store your card number or bank details on our servers.
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold text-zinc-100 mb-2">4. Free Browser Tools</h2>
          <p>
            Images and videos you load into the Reels Safe-Zone Checker and links you paste into the Link Cleaner stay inside your browser. They are not uploaded or saved on our servers.
          </p>
        </section>
      </div>
    </div>
  );
}
