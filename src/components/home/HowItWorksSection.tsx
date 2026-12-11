import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const PROCESS_STAGES = [
  {
    number: "01",
    title: "Initial Conversation",
    description:
      "A confidential introductory discussion focused on your practice, goals, and preferred timeline.",
  },
  {
    number: "02",
    title: "Business Overview",
    description:
      "A high-level understanding of your existing FIA business and how you wish to operate moving forward.",
  },
  {
    number: "03",
    title: "Evaluation & Discussion",
    description:
      "Potential partnership or transition arrangements may be evaluated and discussed openly.",
  },
  {
    number: "04",
    title: "Potential Next Steps",
    description:
      "Explore formal partnership or transition planning if both parties choose to proceed.",
  },
] as const;

export function HowItWorksSection() {
  return (
    <section className="border-y border-border/60 bg-pure-white py-16 md:py-20 lg:py-24">
      <Container>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="HOW IT WORKS"
              title={
                <>
                  A considered process,
                  <br />
                  shaped around
                  <br />
                  your business.
                </>
              }
              description="These stages illustrate how an exploratory conversation with Providence may unfold—at your pace and with complete discretion."
            />
          </div>

          <div className="lg:col-span-7">
            <div className="divide-y divide-border border-t border-b border-border">
              {PROCESS_STAGES.map((stage) => (
                <div
                  key={stage.number}
                  className="flex items-start gap-8 py-7 md:gap-10 md:py-8"
                >
                  <span className="font-serif text-[22px] font-normal leading-none text-navy md:text-[24px]">
                    {stage.number}
                  </span>
                  <div>
                    <h3 className="font-serif text-[18px] font-bold leading-[1.35] text-navy md:text-[20px]">
                      {stage.title}
                    </h3>
                    <p className="mt-1.5 font-sans text-[15px] leading-[1.6] text-slate md:text-[16px]">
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
  );
}
