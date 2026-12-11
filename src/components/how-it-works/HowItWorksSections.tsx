import Link from "next/link";
import { ArrowRight, Briefcase, Clock, Target } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const PROCESS_STAGES = [
  {
    number: "01",
    title: "CONFIDENTIAL DISCUSSION",
    description: "[Process description to be supplied and approved by Providence.]",
  },
  {
    number: "02",
    title: "BOOK REVIEW & VALUATION",
    description: "[Process description to be supplied and approved by Providence.]",
  },
  {
    number: "03",
    title: "CUSTOMIZED PROPOSAL",
    description: "[Process description to be supplied and approved by Providence.]",
  },
  {
    number: "04",
    title: "CARRIER / COMPLIANCE REVIEW",
    description: "[Process description to be supplied and approved by Providence.]",
  },
  {
    number: "05",
    title: "CLOSE & ONGOING PARTNERSHIP",
    description: "[Process description to be supplied and approved by Providence.]",
  },
] as const;

const DISCUSSION_TOPICS = [
  {
    title: "YOUR BUSINESS",
    description: "A broad understanding of the practice you have built.",
    Icon: Briefcase,
  },
  {
    title: "YOUR OBJECTIVES",
    description: "What you want to preserve, change or explore.",
    Icon: Target,
  },
  {
    title: "YOUR TIMELINE",
    description:
      "Whether you are considering continued production, gradual transition or a future exit.",
    Icon: Clock,
  },
] as const;

const NEXT_DIRECTIONS = [
  {
    title: "INVEST & GROW",
    description: "Explore liquidity while continuing to produce and grow.",
    href: "/partnership-pathways#invest-and-grow",
  },
  {
    title: "PARTNER & TRANSITION",
    description:
      "Explore financial flexibility and a gradual, collaborative succession plan.",
    href: "/partnership-pathways#partner-and-transition",
  },
  {
    title: "RETIRE ON YOUR TERMS",
    description: "Explore an orderly, negotiated exit when ready.",
    href: "/partnership-pathways#retire-on-your-terms",
  },
] as const;

export function HowItWorksSections() {
  return (
    <>
      {/* Section 2: A Personal Approach */}
      <section className="border-t border-border/60 bg-warm-white py-16 md:py-20">
        <Container>
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow="A PERSONAL APPROACH"
                title={
                  <>
                    Begin with what
                    <br />
                    matters to you.
                  </>
                }
              />
            </div>

            <div className="lg:col-span-7">
              <p className="font-sans text-[16px] font-semibold leading-[1.55] text-navy md:text-[18px]">
                You do not need to have every decision made before speaking with
                Providence.
              </p>
              <p className="mt-3 font-sans text-[15px] leading-[1.65] text-slate md:text-[16px]">
                Whether you are exploring liquidity while continuing to produce,
                considering gradual succession or thinking about a future exit,
                an initial discussion can help establish which possibilities may
                be worth exploring.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Section 3: Five Stages of Exploration */}
      <section className="border-t border-border/60 bg-pure-white py-16 md:py-20 lg:py-24">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow="THE PROCESS"
                title={
                  <>
                    Five stages
                    <br />
                    of exploration.
                  </>
                }
                description="A high-level view of how an initial conversation may develop. The actual process and next steps depend on the business, objectives and potential arrangement being discussed."
              />
              <p className="mt-5 font-sans text-[13px] leading-[1.5] text-slate/80">
                Every transaction remains subject to documentation, eligibility,
                required approvals, and negotiated terms.
              </p>
            </div>

            <div className="lg:col-span-7">
              <div className="divide-y divide-border border-t border-b border-border">
                {PROCESS_STAGES.map((stage) => (
                  <div
                    key={stage.number}
                    className="flex items-start gap-6 py-6 md:gap-8 md:py-7"
                  >
                    <span className="font-serif text-[22px] font-normal leading-none text-navy md:text-[24px]">
                      {stage.number}
                    </span>
                    <div>
                      <h3 className="font-sans text-[13px] font-bold uppercase tracking-[0.08em] text-navy">
                        {stage.title}
                      </h3>
                      <p className="mt-1.5 font-sans text-[14px] leading-[1.6] text-slate md:text-[15px]">
                        {stage.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Section 4: The First Discussion */}
      <section className="border-t border-border/60 bg-warm-white py-16 md:py-20 lg:py-24">
        <Container>
          <SectionHeading
            eyebrow="THE FIRST DISCUSSION"
            title={
              <>
                You can start with
                <br />
                the bigger picture.
              </>
            }
            description="An initial conversation is an opportunity to discuss your business and what you may want the next stage to look like."
            className="max-w-[540px]"
          />

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {DISCUSSION_TOPICS.map(({ title, description, Icon }) => (
              <div
                key={title}
                className="border border-border bg-pure-white p-6 md:p-7"
              >
                <span className="mb-4 inline-flex h-8 w-8 items-center justify-center rounded-[2px] bg-gold-tint text-gold">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <h3 className="font-sans text-[13px] font-bold uppercase tracking-[0.08em] text-navy">
                  {title}
                </h3>
                <p className="mt-2 font-sans text-[15px] leading-[1.6] text-slate">
                  {description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-7 border-l-2 border-gold pl-4">
            <p className="font-sans text-[14px] leading-[1.55] text-slate">
              There is no need to submit confidential policyholder information or
              individual client records through the website contact form.
            </p>
          </div>
        </Container>
      </section>

      {/* Section 5: What Comes Next? */}
      <section className="border-t border-border/60 bg-pure-white py-16 md:py-20 lg:py-24">
        <Container>
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow="WHAT COMES NEXT?"
              title={
                <>
                  The conversation can
                  <br />
                  explore different directions.
                </>
              }
            />
            <p className="max-w-[360px] font-sans text-[14px] leading-[1.6] text-slate">
              Potential pathways depend on individual business review and
              objectives; no specific outcome is guaranteed.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {NEXT_DIRECTIONS.map((dir) => (
              <Link
                key={dir.title}
                href={dir.href}
                className="group flex flex-col justify-between border border-border bg-warm-white p-7 transition-colors hover:border-gold"
              >
                <div>
                  <h3 className="font-serif text-[18px] font-bold tracking-[0.02em] text-navy">
                    {dir.title}
                  </h3>
                  <p className="mt-2.5 font-sans text-[15px] leading-[1.6] text-slate">
                    {dir.description}
                  </p>
                </div>
                <span className="mt-6 inline-flex items-center gap-1.5 font-sans text-[12px] font-semibold uppercase tracking-[0.06em] text-navy transition-colors group-hover:text-gold">
                  <span>Explore partnership pathways</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
