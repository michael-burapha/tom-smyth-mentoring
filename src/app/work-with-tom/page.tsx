import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Work With Tom",
  description:
    "How mentoring with Tom Smyth works — for established business owners ready to grow past their current ceiling.",
};

const steps = [
  {
    title: "A conversation, not a pitch",
    description:
      "It starts with a call to understand where your business is, where you are as its leader, and whether there's a real fit.",
  },
  {
    title: "A plan built around you",
    description:
      "No generic curriculum. Tom works from where you actually are — your business, your constraints, your ceiling.",
  },
  {
    title: "Direct, ongoing mentoring",
    description:
      "Regular, honest sessions that hold you to a higher standard than you'd hold yourself to alone.",
  },
  {
    title: "Change you can measure",
    description:
      "In how the business runs without you, and in how you feel leading it.",
  },
];

export default function WorkWithTomPage() {
  return (
    <>
      <PageHero
        eyebrow="Work With Tom"
        title="Mentoring built around you, not a course."
        description="Every engagement starts the same way: understanding exactly where you are before deciding what comes next."
      />

      <Section>
        <Container>
          <div className="grid gap-6 sm:grid-cols-2">
            {steps.map((step, i) => (
              <Reveal key={step.title} delay={i * 0.06}>
                <div className="h-full rounded-2xl border border-primary/[0.08] bg-white p-8">
                  <span className="font-display text-sm font-semibold text-accent-light">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h2 className="mt-3 text-xl font-semibold text-primary">
                    {step.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-primary/60">
                    {step.description}
                  </p>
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
              Ready to find out if it&rsquo;s a fit?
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
