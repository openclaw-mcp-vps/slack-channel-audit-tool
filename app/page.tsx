export default function Home() {
  const faqs = [
    {
      q: "How does it connect to my Slack workspace?",
      a: "You authorize via Slack OAuth. We request read-only scopes to analyze channel activity — we never post or delete anything without your explicit action."
    },
    {
      q: "What counts as an inactive channel?",
      a: "Channels with no messages in the last 30, 60, or 90 days (configurable). The dashboard shows exact last-activity dates so you decide what to archive."
    },
    {
      q: "Can I cancel my subscription anytime?",
      a: "Yes. Cancel anytime from your billing portal. No contracts, no questions asked."
    }
  ];

  return (
    <main className="max-w-3xl mx-auto px-6 py-20">
      {/* Hero */}
      <section className="text-center mb-20">
        <div className="inline-block bg-[#161b22] border border-[#30363d] rounded-full px-4 py-1 text-sm text-[#58a6ff] mb-6">
          For Slack admins at 50+ person companies
        </div>
        <h1 className="text-4xl font-bold text-white mb-4 leading-tight">
          Find and archive dead Slack channels{" "}
          <span className="text-[#58a6ff]">automatically</span>
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          Scan your workspace, see last activity dates, spot member overlap, and get smart recommendations to archive or merge channels — in minutes.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-8 py-3 rounded-lg transition-colors text-base"
        >
          Start Auditing — $19/mo
        </a>
        <p className="text-sm text-[#8b949e] mt-3">Cancel anytime. No credit card required to connect.</p>
      </section>

      {/* Features strip */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-20">
        {[
          { icon: "📊", title: "Activity Timeline", desc: "See the exact last message date for every channel." },
          { icon: "🔗", title: "Member Overlap", desc: "Identify channels with near-identical audiences." },
          { icon: "📦", title: "One-Click Archive", desc: "Archive or merge channels straight from the dashboard." }
        ].map((f) => (
          <div key={f.title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
            <div className="text-2xl mb-2">{f.icon}</div>
            <div className="font-semibold text-white mb-1">{f.title}</div>
            <div className="text-sm text-[#8b949e]">{f.desc}</div>
          </div>
        ))}
      </section>

      {/* Pricing */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 max-w-sm mx-auto text-center">
          <div className="text-4xl font-bold text-white mb-1">$19<span className="text-lg font-normal text-[#8b949e]">/mo</span></div>
          <div className="text-[#8b949e] mb-6">Everything included, one workspace</div>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Unlimited channel scans",
              "Inactivity threshold controls",
              "Member overlap analysis",
              "Archive & merge recommendations",
              "Slack OAuth — read-only by default",
              "Email digest reports"
            ].map((item) => (
              <li key={item} className="flex items-center gap-2 text-sm">
                <span className="text-[#58a6ff]">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-6 py-3 rounded-lg transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {faqs.map((faq) => (
            <div key={faq.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <div className="font-semibold text-white mb-2">{faq.q}</div>
              <div className="text-sm text-[#8b949e]">{faq.a}</div>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-sm text-[#8b949e] border-t border-[#30363d] pt-8">
        © {new Date().getFullYear()} Slack Channel Audit Tool. Not affiliated with Slack Technologies.
      </footer>
    </main>
  );
}
