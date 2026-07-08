import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { methodStages } from "@/lib/content";

export const metadata: Metadata = {
  title: "The Tom Smyth Method",
  description:
    "Person, Performance, Business, Freedom — the framework behind Tom Smyth's mentoring, in order and why it works that way.",
};

export default function TheMethodPage() {
  return (
    <>
      <PageHero
        eyebrow="The Framework"
        title="The Tom Smyth Method"
        description="Four stages, in a deliberate order. Skip a stage and the next one won't hold — because the business can't outgrow the person leading it."
      />

      <Section>
        <Container>
          <div className="flex flex-col gap-6">
            {methodStages.map((stage, i) => (
              <Reveal key={stage.order} delay={i * 0.06}>
                <div className="grid gap-4 rounded-2xl border border-primary/[0.08] bg-white p-8 sm:grid-cols-[auto_1fr] sm:items-start sm:gap-8 lg:p-10">
                  <span className="font-display text-4xl font-semibold text-accent-light">
                    {stage.order}
                  </span>
                  <div>
                    <h2 className="text-2xl font-semibold text-primary">
                      {stage.title}
                    </h2>
                    <p className="mt-3 max-w-2xl text-base leading-relaxed text-primary/60">
                      {stage.description}
                    </p>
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
              See where you are in the method.
            </h2>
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
