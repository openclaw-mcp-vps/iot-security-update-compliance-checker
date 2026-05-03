export default function Home() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-16">
      {/* Hero */}
      <section className="text-center mb-20">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          FCC Compliance
        </span>
        <h1 className="text-4xl font-bold text-white mb-4 leading-tight">
          IoT Security Update<br />Compliance Checker
        </h1>
        <p className="text-[#8b949e] text-lg mb-8 max-w-xl mx-auto">
          Scan your network, discover IoT devices, and verify they meet mandatory FCC security update requirements — before auditors do.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg transition-colors text-base"
        >
          Start Scanning — $49/mo
        </a>
        <p className="text-[#8b949e] text-sm mt-3">Cancel anytime. No credit card required for trial.</p>
      </section>

      {/* Features strip */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-20">
        {[
          { icon: "🔍", title: "Network Discovery", desc: "Auto-detect every IoT device on your subnet in minutes." },
          { icon: "🛡️", title: "Firmware Audit", desc: "Cross-check firmware versions against known CVE databases." },
          { icon: "📋", title: "Compliance Reports", desc: "Export audit-ready PDF reports for FCC and internal reviews." }
        ].map((f) => (
          <div key={f.title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <div className="text-3xl mb-3">{f.icon}</div>
            <h3 className="text-white font-semibold mb-1">{f.title}</h3>
            <p className="text-[#8b949e] text-sm">{f.desc}</p>
          </div>
        ))}
      </section>

      {/* Pricing */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 max-w-sm mx-auto text-center">
          <p className="text-[#58a6ff] font-semibold uppercase tracking-widest text-xs mb-2">Professional</p>
          <p className="text-5xl font-bold text-white mb-1">$49</p>
          <p className="text-[#8b949e] text-sm mb-6">/month per organization</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Unlimited network scans",
              "Up to 500 IoT devices tracked",
              "Real-time firmware CVE alerts",
              "PDF & CSV compliance exports",
              "Email support"
            ].map((item) => (
              <li key={item} className="flex items-center gap-2 text-sm text-[#c9d1d9]">
                <span className="text-[#58a6ff] font-bold">✓</span> {item}
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-6 py-3 rounded-lg transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {[
            {
              q: "What FCC regulations does this cover?",
              a: "The tool checks compliance with FCC IoT security labeling requirements and mandatory update provisions under the Cyber Trust Mark program, ensuring devices receive timely security patches."
            },
            {
              q: "Does it require installing agents on devices?",
              a: "No. The scanner uses passive network discovery and SNMP/mDNS probing — no agents needed. Just point it at your subnet and it handles the rest."
            },
            {
              q: "How often should I run scans?",
              a: "We recommend weekly automated scans. The dashboard lets you schedule recurring scans and sends alerts when new non-compliant devices are detected."
            }
          ].map((item) => (
            <div key={item.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <h3 className="text-white font-semibold mb-2">{item.q}</h3>
              <p className="text-[#8b949e] text-sm leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-[#8b949e] text-xs border-t border-[#30363d] pt-8">
        © {new Date().getFullYear()} IoT Compliance Checker. All rights reserved.
      </footer>
    </main>
  );
}
