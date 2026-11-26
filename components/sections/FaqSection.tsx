interface FaqItem {
  q: string;
  a: string;
  links?: { label: string; href: string }[];
}

const FAQS: FaqItem[] = [
  {
    q: "Is BytechLabs legit?",
    a: "Yes. BytechLabs (bytechlabs.com) is an independent Canadian software architecture and security engineering studio specializing in mission-critical enterprise systems, cloud infrastructure, and offensive security engineering. BytechLabs is not affiliated with unrelated consumer-electronics accessories brands using 'Bytech' or third-party .net domains.",
  },
  {
    q: "Where is BytechLabs located?",
    a: "BytechLabs is based in Canada and works with enterprise engineering teams, regulated financial and health organizations, and technology companies across North America and globally.",
  },
  {
    q: "How do I contact BytechLabs or request a phone consultation?",
    a: "Send project inquiries to contact@bytechlabs.com or use the contact form below for a response within 24 hours. We schedule technical scoping calls directly with our engineers rather than operating a retail customer-service hotline, and we do not use bytechlabs.net addresses.",
    links: [{ label: "Contact page", href: "/contact" }],
  },
  {
    q: "What software development services does BytechLabs provide?",
    a: "We architect and build distributed systems, high-throughput backends, custom full-stack applications, cloud-native infrastructure (AWS, GCP, Azure, Kubernetes), and zero-trust security and DevSecOps implementations.",
    links: [{ label: "Explore capabilities", href: "/services" }],
  },
  {
    q: "How can I evaluate BytechLabs' work and engineering track record?",
    a: "You can inspect published technical case studies covering systems re-architecture and telemetry pipelines, read our studio manifesto and leadership profiles, or start a direct technical review with our architects.",
    links: [
      { label: "Selected work", href: "/work" },
      { label: "The studio", href: "/studio" },
    ],
  },
];

export const FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.a,
    },
  })),
};

export function FaqSection() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="relative w-full py-24 sm:py-32 bg-[#080808] border-t border-[#1a1a1a]"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(FAQ_SCHEMA).replace(/</g, "\\u003c"),
        }}
      />
      <div className="max-w-4xl mx-auto px-6 sm:px-12">
        <div className="flex flex-col items-center text-center mb-14">
          <span className="font-mono text-[#8c7b64] text-xs uppercase tracking-[0.3em] mb-4">
            Common Inquiries
          </span>
          <h2
            id="faq-heading"
            className="font-serif text-4xl sm:text-5xl text-[#e5e5e5]"
          >
            Frequently Asked Questions
          </h2>
          <p className="font-sans text-off-white/60 mt-4 max-w-2xl">
            Direct answers about our Canadian engineering studio, services, and official channels.
          </p>
        </div>

        <div className="space-y-4">
          {FAQS.map((item) => (
            <details
              key={item.q}
              className="group bg-[#111] border border-[#222] transition-colors open:border-[#8c7b64]/50"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 px-6 py-5 text-left font-serif text-xl sm:text-2xl text-[#e5e5e5] [&::-webkit-details-marker]:hidden">
                <span>{item.q}</span>
                <span
                  aria-hidden
                  className="font-mono text-sm text-[#8c7b64] shrink-0 transition-transform duration-200 group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <div className="px-6 pb-6 pt-1 space-y-3">
                <p className="font-sans text-sm sm:text-base leading-relaxed text-off-white/75">
                  {item.a}
                </p>
                {item.links && item.links.length > 0 && (
                  <div className="flex flex-wrap gap-4 pt-1">
                    {item.links.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        className="font-mono text-xs uppercase tracking-widest text-[#8c7b64] hover:text-[#e5e5e5] transition-colors"
                      >
                        {link.label} →
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
