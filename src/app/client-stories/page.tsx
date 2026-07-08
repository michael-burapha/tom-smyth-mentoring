import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { StoryCard } from "@/components/sections/StoryCard";
import { stories } from "@/lib/content";

export const metadata: Metadata = {
  title: "Client Stories",
  description:
    "Real transformations from business owners who worked with Tom Smyth — Challenge, Change, and Results.",
};

export default function ClientStoriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Client Stories"
        title="Real change, in their words"
        description="Not testimonials — full stories. Where each client started, what changed, and what it made possible."
      />

      <Section>
        <Container>
          <div className="flex flex-col gap-8">
            {stories.map((story, i) => (
              <Reveal key={story.slug} delay={i * 0.06}>
                <div id={story.slug} className="scroll-mt-28">
                  <StoryCard story={story} variant="full" />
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
              Your story could start with one call.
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
