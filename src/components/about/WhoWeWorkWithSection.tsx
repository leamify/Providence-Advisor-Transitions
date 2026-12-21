import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const COMMITMENTS = [
  {
    number: "01",
    title: "Integrity",
    description:
      "We\u2019ll explain what a proposal covers, what depends on future events and what commitments you would make.",
  },
  {
    number: "02",
    title: "Confidentiality",
    description:
      "We begin with a high-level conversation. Before requesting detailed business records, we sign a mutual non-disclosure agreement with you.",
  },
  {
    number: "03",
    title: "Client stewardship",
    description:
      "We plan introductions with you so clients know whom to call, what will change and what will stay familiar.",
  },
  {
    number: "04",
    title: "Flexibility",
    description:
      "Tell us which parts of your work you want to keep. We\u2019ll explore how those priorities fit with the proposed terms.",
  },
  {
    number: "05",
    title: "Ongoing support",
    description:
      "We\u2019ll identify responsibilities for service, administration and compliance oversight during the transition and throughout the agreed relationship.",
  },
] as const;

export function WhoWeWorkWithSection() {
  return (
    <section className="border-y border-border/60 bg-pure-white py-16 md:py-20 lg:py-24">
      <Container>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="OUR COMMITMENTS"
              title="What you can expect from us"
              description="Clear terms, mutual confidentiality, and coordinated client stewardship at every stage."
            />
          </div>

          <div className="lg:col-span-7">
            <div className="divide-y divide-border border-t border-b border-border">
              {COMMITMENTS.map((item) => (
                <div
                  key={item.number}
                  className="flex items-start gap-6 py-6 md:gap-8 md:py-7"
                >
                  <span className="font-serif text-[22px] font-normal leading-none text-navy md:text-[24px]">
                    {item.number}
                  </span>
                  <div>
                    <h3 className="font-serif text-[18px] font-bold leading-[1.35] text-navy md:text-[20px]">
                      {item.title}
                    </h3>
                    <p className="mt-2 font-sans text-[15px] leading-[1.6] text-slate md:text-[16px]">
                      {item.description}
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
