import { Handshake, Landmark, TrendingUp, Wallet } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const WAY_FORWARD_CARDS = [
  {
    title: "CAPITAL LIQUIDITY",
    description:
      "Explore a negotiated capital investment linked to an eligible portion of an existing FIA book.",
    Icon: Wallet,
  },
  {
    title: "CONTINUED PRODUCTION",
    description:
      "Continue serving clients and generating new business, with above street-level compensation on eligible new business.",
    Icon: TrendingUp,
  },
  {
    title: "COLLABORATIVE SUCCESSION",
    description:
      "Explore a gradual transition that supports client continuity and the advisor\u2019s longer-term objectives.",
    Icon: Handshake,
  },
  {
    title: "ORDERLY EXIT",
    description:
      "Consider an orderly, negotiated exit when the advisor is ready.",
    Icon: Landmark,
  },
] as const;

export function WayForwardSection() {
  return (
    <section className="bg-warm-white py-16 md:py-20 lg:py-24">
      <Container>
        <SectionHeading
          eyebrow="CAPITAL. CONTINUITY. CHOICE."
          title="More than one way forward."
        />

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {WAY_FORWARD_CARDS.map(({ title, description, Icon }) => (
            <div
              key={title}
              className="border border-border bg-pure-white p-6 md:p-7"
            >
              <div className="mb-4 flex items-center gap-3 lg:flex-col lg:items-start lg:gap-4">
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[2px] bg-gold-tint text-gold">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <h3 className="font-sans text-[14px] font-bold uppercase tracking-[0.06em] text-navy">
                  {title}
                </h3>
              </div>

              <p className="font-sans text-[15px] leading-[1.6] text-slate">
                {description}
              </p>
            </div>
          ))}
        </div>

        <p className="mt-6 font-sans text-[13px] leading-[1.5] text-slate/80">
          Descriptions above are based on the supplied discussion presentation
          and remain subject to Providence&rsquo;s approval.
        </p>
      </Container>
    </section>
  );
}
