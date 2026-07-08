import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { events } from "@/lib/content";

export const metadata: Metadata = {
  title: "Speaking & Events",
  description:
    "Upcoming talks, masterminds, and workshops with Tom Smyth.",
};

export default function EventsPage() {
  return (
    <>
      <PageHero
        eyebrow="Speaking & Events"
        title="See Tom in person"
        description="Keynotes, live intensives, and workshops for business owners ready to think differently about growth."
      />

      <Section>
        <Container>
          <div className="flex flex-col gap-6">
            {events.map((event, i) => (
              <Reveal key={event.slug} delay={i * 0.06}>
                <div className="grid gap-4 rounded-2xl border border-primary/[0.08] bg-white p-8 sm:grid-cols-[1fr_auto] sm:items-center lg:p-10">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
                      {event.type}
                    </p>
                    <h2 className="mt-3 text-2xl font-semibold text-primary">
                      {event.title}
                    </h2>
                    <p className="mt-2 text-sm text-primary/50">
                      {new Date(event.date).toLocaleDateString("en-GB", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })}{" "}
                      · {event.location}
                    </p>
                    <p className="mt-4 max-w-xl text-sm leading-relaxed text-primary/60">
                      {event.description}
                    </p>
                  </div>
                  <Button href="/book-a-call" variant="secondary">
                    Register interest
                  </Button>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
