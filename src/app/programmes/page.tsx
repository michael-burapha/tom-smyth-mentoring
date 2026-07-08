import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { programmes } from "@/lib/content";

export const metadata: Metadata = {
  title: "Programmes",
  description:
    "Explore the ways to work with Tom Smyth — 1:1 mentoring, the Mastermind, and the Group Programme.",
};

export default function ProgrammesPage() {
  return (
    <>
      <PageHero
        eyebrow="Programmes"
        title="Ways to work with Tom"
        description="Every business owner arrives at a different point of readiness. These are the structures Tom mentors within — choose based on the level of support you need."
      />

      <Section>
        <Container>
          <div className="flex flex-col gap-6">
            {programmes.map((programme, i) => (
              <Reveal key={programme.slug} delay={i * 0.06}>
                <div className="grid gap-6 rounded-2xl border border-primary/[0.08] bg-white p-8 lg:grid-cols-[1fr_1.4fr] lg:gap-10 lg:p-10">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
                      {programme.format}
                    </p>
                    <h2 className="mt-3 text-2xl font-semibold text-primary">
                      {programme.name}
                    </h2>
                    <p className="mt-4 text-sm font-medium text-primary/40">
                      Best for: {programme.bestFor}
                    </p>
                  </div>
                  <div className="flex flex-col justify-between gap-6">
                    <p className="text-base leading-relaxed text-primary/65">
                      {programme.description}
                    </p>
                    <div>
                      <Button href="/book-a-call" variant="secondary">
                        Enquire about {programme.name}
                      </Button>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="bg-primary text-white">
        <Container>
          <Reveal className="mx-auto max-w-xl text-center">
            <h2 className="text-3xl font-semibold leading-tight sm:text-4xl">
              Not sure which is right for you?
            </h2>
            <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-white/60">
              A short call is the fastest way to find out.
            </p>
            <div className="mt-8 flex justify-center">
              <Button href="/book-a-call" size="lg">
                Book a Call
              </Button>
            </div>
          </Reveal>
        </Container>
      </Section>
    </>
  );
}
