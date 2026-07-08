import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Book a Call",
  description:
    "Book a call with Tom Smyth to find out if mentoring is the right fit for you and your business.",
};

const expectations = [
  "20–30 minutes, no obligation",
  "A direct conversation about where your business is today",
  "An honest view on whether Tom is the right fit for you",
  "Next steps only if it makes sense for both sides",
];

export default function BookACallPage() {
  return (
    <>
      <PageHero
        eyebrow="Book a Call"
        title="Let's find out if this is the right fit."
        description="A short, direct conversation — not a sales call. If it's not a fit, you'll hear that too."
      />

      <Section>
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
            <Reveal>
              <h2 className="text-xl font-semibold text-primary">
                What to expect
              </h2>
              <ul className="mt-6 flex flex-col gap-4">
                {expectations.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    <span className="text-sm leading-relaxed text-primary/70">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.1}>
              {/* PLACEHOLDER — embed real scheduling tool (e.g. Calendly,
                  SavvyCal) here once selected. */}
              <div className="flex min-h-[420px] flex-col items-center justify-center rounded-2xl border border-dashed border-primary/20 bg-accent-light/[0.06] p-10 text-center">
                <p className="text-sm font-semibold uppercase tracking-[0.14em] text-primary/40">
                  Scheduling embed
                </p>
                <p className="mt-3 max-w-xs text-sm leading-relaxed text-primary/50">
                  This is where the live booking calendar will sit once a
                  scheduling tool is connected.
                </p>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>
    </>
  );
}
