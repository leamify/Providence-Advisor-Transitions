import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const PERSPECTIVE_PARAGRAPHS = [
  "For established producers, the question of what comes next is not always a question of retirement.",
  "Some may want to create liquidity while continuing to practice. Others may be considering a gradual succession or a negotiated exit in the future.",
  "Providence\u2019s proposition is built around recognizing those different objectives and creating room to explore the possibilities.",
] as const;

export function PerspectiveSection() {
  return (
    <section className="bg-navy py-16 text-pure-white md:py-20 lg:py-24">
      <Container>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="OUR PERSPECTIVE"
              theme="dark"
              title={
                <>
                  Your business doesn&rsquo;t
                  <br />
                  have to follow a
                  <br />
                  single timeline.
                </>
              }
            />
            <div className="mt-6 h-px w-12 bg-gold" aria-hidden="true" />
          </div>

          <div className="lg:col-span-7">
            <div className="space-y-5 font-sans text-[16px] leading-[1.65] text-pure-white/85 md:text-[17px]">
              {PERSPECTIVE_PARAGRAPHS.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
