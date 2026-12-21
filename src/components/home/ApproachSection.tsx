import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function ApproachSection() {
  return (
    <section className="bg-navy py-16 text-pure-white md:py-20 lg:py-24">
      <Container>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow="THE PROVIDENCE APPROACH"
              theme="dark"
              title="What if the business you’ve already built could help finance the business you want to build?"
            />
            <div className="mt-6 h-px w-12 bg-gold" aria-hidden="true" />
          </div>

          <div className="lg:col-span-6">
            <p className="font-sans text-[16px] leading-[1.65] text-pure-white/85 md:text-[18px]">
              You might hire a service specialist, expand your marketing or
              invest in technology. You might also have personal plans for the
              proceeds. You decide how to use any unrestricted funds you
              receive.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
