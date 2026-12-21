import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export function ProvidenceDifferenceSection() {
  return (
    <section className="border-t border-border/60 bg-warm-white py-14 md:py-16">
      <Container>
        <div className="mx-auto max-w-[660px] text-center">
          <h2 className="font-serif text-[28px] font-bold leading-[1.25] text-navy md:text-[32px]">
            Somewhere in between?
          </h2>
          <p className="mt-3 font-sans text-[15px] leading-[1.6] text-slate md:text-[16px]">
            You can bring us more than one goal. We&rsquo;ll discuss how your
            priorities fit together and which trade-offs deserve a closer look.
          </p>
          <div className="mt-7">
            <Button
              href="/contact#schedule"
              variant="primary"
              size="md"
              className="w-full sm:w-auto text-[12px] tracking-[0.08em] px-7 py-4"
            >
              Schedule a Confidential Conversation
            </Button>
          </div>
          <p className="mt-6 font-sans text-[13px] leading-[1.5] text-slate/80">
            All pathways depend on individual review, carrier and contractual
            terms, applicable licensing and approvals, and a mutually agreed
            arrangement.
          </p>
        </div>
      </Container>
    </section>
  );
}
