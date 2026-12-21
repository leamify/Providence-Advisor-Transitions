import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const PROCESS_STAGES = [
  {
    number: "01",
    title: "Confidential Discussion",
    description:
      "Tell us what you\u2019ve built and what you\u2019d like to change. A complimentary preliminary assessment can help identify options worth exploring. We don\u2019t need individual client or policy information.",
  },
  {
    number: "02",
    title: "Mutual Non-Disclosure Agreement",
    description:
      "Before requesting detailed records or beginning a formal evaluation, we enter into a mutual NDA. It sets out what information is protected, how both parties may use it and when it may be disclosed. Signing the NDA does not commit either party to a transaction.",
  },
  {
    number: "03",
    title: "Book Review & Valuation",
    description:
      "We agree on what records are needed and how to share them securely. We review the book\u2019s composition, servicing rights, production history and other factors that may affect its value.",
  },
  {
    number: "04",
    title: "Customized Proposal",
    description:
      "If there\u2019s a fit, we may propose purchase terms, possible ongoing payments, future production commitments, service responsibilities and a timeline. Take time to review the terms with your professional advisors.",
  },
  {
    number: "05",
    title: "Carrier & Compliance Review",
    description:
      "Compliance oversight begins with the initial discussion and continues throughout the relationship. Before closing, we coordinate the necessary carrier reviews, licensing checks, documentation and approvals.",
  },
  {
    number: "06",
    title: "Closing & Ongoing Partnership",
    description:
      "Once requirements are met, the parties finalize agreements, arrange payment under the agreed terms and put the transition plan into action. That includes introductions, follow-up and ongoing support as agreed.",
  },
] as const;

export function HowItWorksSections() {
  return (
    <section className="border-t border-border/60 bg-warm-white py-16 md:py-20 lg:py-24">
      <Container>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="THE PROCESS"
              title="Six stages from initial conversation to ongoing partnership."
              description="Every stage is structured around mutual confidentiality, compliance oversight, and your preferred pace."
            />
            <p className="mt-5 font-sans text-[13px] leading-[1.5] text-slate/80">
              Every transaction remains subject to documentation, eligibility,
              required approvals, and negotiated terms.
            </p>
          </div>

          <div className="lg:col-span-7">
            <ol className="divide-y divide-border border-t border-b border-border bg-pure-white px-6 md:px-8">
              {PROCESS_STAGES.map((stage) => (
                <li
                  key={stage.number}
                  className="flex items-start gap-6 py-7 md:gap-8 md:py-8"
                >
                  <span className="font-serif text-[22px] font-normal leading-none text-navy md:text-[24px]">
                    {stage.number}
                  </span>
                  <div>
                    <h2 className="font-serif text-[19px] font-bold leading-[1.35] text-navy md:text-[21px]">
                      {stage.title}
                    </h2>
                    <p className="mt-2 font-sans text-[15px] leading-[1.65] text-slate md:text-[16px]">
                      {stage.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Container>
    </section>
  );
}
