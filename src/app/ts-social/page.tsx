import type { Metadata } from "next";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";

export const metadata: Metadata = {
  title: "TS Social",
  description:
    "TS Social — the wider community around Tom Smyth Mentoring, for business owners who grow faster around the right people.",
};

export default function TsSocialPage() {
  return (
    <>
      <Section className="pt-16 lg:pt-24">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <Reveal>
              <Eyebrow>TS Social</Eyebrow>
              <h1 className="mt-6 text-4xl font-semibold leading-[1.1] text-primary sm:text-5xl">
                Growth accelerates around the right people.
              </h1>
              <p className="mt-6 max-w-md text-base leading-relaxed text-primary/60">
                TS Social is the wider community around Tom Smyth Mentoring —
                a place for business owners to connect, challenge each other,
                and get perspective outside their own four walls, beyond
                formal mentoring sessions.
              </p>
              <Button href="/book-a-call" className="mt-8">
                Find out more
              </Button>
            </Reveal>

            <Reveal delay={0.1}>
              <ImagePlaceholder
                seed="ts-social-page"
                alt="Business owners connecting at a TS Social gathering"
                className="aspect-[4/3] w-full rounded-3xl"
                sizes="(min-width: 1024px) 45vw, 90vw"
              />
            </Reveal>
          </div>
        </Container>
      </Section>
    </>
  );
}
