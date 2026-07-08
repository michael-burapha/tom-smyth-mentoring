import type { Metadata } from "next";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";

export const metadata: Metadata = {
  title: "Meet Tom",
  description:
    "Get to know Tom Smyth — his background, philosophy, and why he mentors established business owners.",
};

export default function MeetTomPage() {
  return (
    <>
      <Section className="pt-16 lg:pt-24">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <Reveal>
              <ImagePlaceholder
                seed="tom-meet"
                alt="Tom Smyth, environmental portrait"
                className="aspect-[4/5] w-full rounded-3xl"
                priority
                sizes="(min-width: 1024px) 45vw, 90vw"
              />
            </Reveal>

            <Reveal delay={0.1}>
              <Eyebrow>Meet Tom</Eyebrow>
              <h1 className="mt-6 text-4xl font-semibold leading-[1.1] text-primary sm:text-5xl">
                I mentor the person, because the business follows.
              </h1>
              <p className="mt-6 max-w-md text-base leading-relaxed text-primary/60">
                {/* PLACEHOLDER bio — replace with Tom's real background,
                    credentials, and personal story. */}
                Tom has spent over a decade working directly with business
                owners at the exact point where hard work stops being enough.
                His approach is direct, personal, and grounded in one belief:
                the business can only grow as far as the person leading it.
              </p>
              <Button href="/book-a-call" className="mt-8">
                Book a Call
              </Button>
            </Reveal>
          </div>
        </Container>
      </Section>

      <Section tint>
        <Container>
          <Reveal className="mx-auto max-w-2xl text-center">
            <Eyebrow className="justify-center">Philosophy</Eyebrow>
            <h2 className="mt-5 text-3xl font-semibold leading-tight text-primary sm:text-4xl">
              &ldquo;I don&rsquo;t fix businesses. I develop leaders capable
              of building better ones.&rdquo;
            </h2>
          </Reveal>
        </Container>
      </Section>
    </>
  );
}
