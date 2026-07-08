import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { Counter } from "@/components/ui/Counter";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { StoryCard } from "@/components/sections/StoryCard";
import {
  events,
  methodStages,
  programmes,
  proofLogos,
  stats,
  stories,
} from "@/lib/content";

export default function Home() {
  return (
    <>
      {/* 1. Hero */}
      <section className="relative overflow-hidden pt-16 pb-20 lg:pt-24 lg:pb-28">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-40 right-[-10%] h-[560px] w-[560px] rounded-full bg-accent-light/[0.08] blur-3xl"
        />
        <Container>
          <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-10">
            <Reveal>
              <Eyebrow>Business &amp; Personal Development Mentoring</Eyebrow>
              <h1 className="mt-6 max-w-xl text-4xl font-semibold leading-[1.08] text-primary sm:text-5xl lg:text-[3.4rem]">
                The business can only grow as far as the person leading it.
              </h1>
              <p className="mt-6 max-w-md text-lg leading-relaxed text-primary/60">
                Mentoring for established business owners who are capable of
                more than their business is currently giving them — built
                around you, not a course.
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Button href="/book-a-call" size="lg">
                  Book a Call
                </Button>
                <Button href="/the-method" variant="secondary" size="lg">
                  Explore the Method
                </Button>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <ImagePlaceholder
                seed="tom-hero"
                alt="Tom Smyth in an unposed, environmental portrait"
                className="aspect-[4/5] w-full rounded-3xl lg:aspect-[5/6]"
                priority
                sizes="(min-width: 1024px) 40vw, 90vw"
              />
            </Reveal>
          </div>
        </Container>
      </section>

      {/* 2. Social proof */}
      <Section className="border-y border-primary/[0.06] py-14 lg:py-16">
        <Container>
          <Reveal>
            <p className="text-center text-xs font-semibold uppercase tracking-[0.16em] text-primary/40">
              Trusted by leaders building serious businesses
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-12 gap-y-4">
              {proofLogos.map((logo) => (
                <span
                  key={logo}
                  className="font-display text-base font-medium text-primary/30"
                >
                  {logo}
                </span>
              ))}
            </div>
          </Reveal>

          <div className="mt-14 grid grid-cols-2 gap-8 lg:grid-cols-4 lg:gap-6">
            {stats.map((stat, i) => (
              <Reveal key={stat.label} delay={i * 0.05}>
                <div className="text-center lg:text-left">
                  <Counter
                    value={stat.value}
                    prefix={stat.prefix}
                    suffix={stat.suffix}
                    className="font-display text-3xl font-semibold text-primary lg:text-4xl"
                  />
                  <p className="mt-2 text-sm leading-snug text-primary/50">
                    {stat.label}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* 3. Who Tom helps */}
      <Section>
        <Container>
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <Reveal>
              <Eyebrow>Who This Is For</Eyebrow>
              <h2 className="mt-5 text-3xl font-semibold leading-tight text-primary sm:text-4xl">
                You&rsquo;ve built something real. It shouldn&rsquo;t feel
                this hard to grow it further.
              </h2>
              <p className="mt-6 max-w-md text-base leading-relaxed text-primary/60">
                Tom works with established business owners who&rsquo;ve
                already proven themselves — and are now bumping up against a
                ceiling that more effort alone won&rsquo;t solve.
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              <ul className="flex flex-col gap-4">
                {[
                  "Running a business that has outgrown how you lead it",
                  "Overworked, and the business slows down the moment you step back",
                  "Building or scaling a team but still the bottleneck for every decision",
                  "Financially successful, but personally running on empty",
                  "Know you're capable of the next level — can't yet see the way there",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-4 rounded-xl border border-primary/[0.07] bg-white px-5 py-4"
                  >
                    <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    <span className="text-sm leading-relaxed text-primary/75">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* 4. The transformation */}
      <Section tint>
        <Container>
          <Reveal className="mx-auto max-w-2xl text-center">
            <Eyebrow className="justify-center">The Transformation</Eyebrow>
            <h2 className="mt-5 text-3xl font-semibold leading-tight text-primary sm:text-4xl">
              What changes when the person leading the business changes
            </h2>
          </Reveal>

          <div className="mt-14 grid gap-6 lg:grid-cols-2 lg:gap-8">
            <Reveal>
              <div className="h-full rounded-2xl border border-primary/[0.08] bg-white p-8 lg:p-10">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary/40">
                  Before
                </p>
                <ul className="mt-6 flex flex-col gap-4">
                  {[
                    "Every decision runs through you",
                    "Growth is capped by your personal capacity",
                    "Reactive — always fighting the next fire",
                    "Success feels heavier every year",
                  ].map((item) => (
                    <li
                      key={item}
                      className="text-sm leading-relaxed text-primary/55"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="h-full rounded-2xl border border-accent/20 bg-primary p-8 text-white lg:p-10">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-light">
                  After
                </p>
                <ul className="mt-6 flex flex-col gap-4">
                  {[
                    "A leadership team that runs without you in the room",
                    "Growth driven by structure, not your hours",
                    "Deliberate — operating from strategy, not survival",
                    "A business that gives you options, not obligations",
                  ].map((item) => (
                    <li key={item} className="text-sm leading-relaxed text-white/80">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* 5. Featured programmes */}
      <Section>
        <Container>
          <Reveal className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <Eyebrow>Featured Programmes</Eyebrow>
              <h2 className="mt-5 max-w-lg text-3xl font-semibold leading-tight text-primary sm:text-4xl">
                Ways to work with Tom
              </h2>
            </div>
            <Button href="/programmes" variant="ghost">
              View all programmes →
            </Button>
          </Reveal>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {programmes.map((programme, i) => (
              <Reveal key={programme.slug} delay={i * 0.08}>
                <Link
                  href="/programmes"
                  className="group flex h-full flex-col rounded-2xl border border-primary/[0.08] bg-white p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_40px_-24px_rgba(0,11,38,0.18)]"
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
                    {programme.format}
                  </p>
                  <h3 className="mt-4 text-xl font-semibold text-primary">
                    {programme.name}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-primary/60">
                    {programme.description}
                  </p>
                  <p className="mt-6 text-xs font-medium text-primary/40">
                    Best for: {programme.bestFor}
                  </p>
                  <span className="mt-5 text-sm font-medium text-accent transition-colors group-hover:text-secondary">
                    Learn more →
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* 6. The Tom Smyth Method */}
      <Section tint>
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <Reveal>
              <Eyebrow>The Framework</Eyebrow>
              <h2 className="mt-5 text-3xl font-semibold leading-tight text-primary sm:text-4xl">
                The Tom Smyth Method
              </h2>
              <p className="mt-6 max-w-md text-base leading-relaxed text-primary/60">
                A deliberate sequence, not a checklist. Every stage builds on
                the one before it — because the business can&rsquo;t change
                until you do.
              </p>
              <Button href="/the-method" variant="secondary" className="mt-8">
                Explore the full method
              </Button>
            </Reveal>

            <div className="grid gap-4 sm:grid-cols-2">
              {methodStages.map((stage, i) => (
                <Reveal key={stage.order} delay={i * 0.08}>
                  <div className="h-full rounded-2xl border border-primary/[0.08] bg-white p-6">
                    <span className="font-display text-sm font-semibold text-accent-light">
                      {stage.order}
                    </span>
                    <h3 className="mt-2 text-lg font-semibold text-primary">
                      {stage.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-primary/55">
                      {stage.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      {/* 7. Community */}
      <Section>
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <Reveal>
              <ImagePlaceholder
                seed="ts-community"
                alt="A small group of business owners in conversation at a Tom Smyth Mentoring gathering"
                className="aspect-[4/3] w-full rounded-3xl"
                sizes="(min-width: 1024px) 45vw, 90vw"
              />
            </Reveal>

            <Reveal delay={0.1}>
              <Eyebrow>Community</Eyebrow>
              <h2 className="mt-5 text-3xl font-semibold leading-tight text-primary sm:text-4xl">
                Growth accelerates around the right people
              </h2>
              <p className="mt-6 max-w-md text-base leading-relaxed text-primary/60">
                Mentoring is personal, but growth doesn&rsquo;t happen in
                isolation. Beyond 1:1 work, clients join a wider community of
                serious operators — TS Social — for connection, challenge,
                and perspective outside their own four walls.
              </p>
              <Button href="/ts-social" variant="secondary" className="mt-8">
                Explore TS Social
              </Button>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* 8. Client success stories */}
      <Section tint>
        <Container>
          <Reveal className="mx-auto max-w-2xl text-center">
            <Eyebrow className="justify-center">Client Success Stories</Eyebrow>
            <h2 className="mt-5 text-3xl font-semibold leading-tight text-primary sm:text-4xl">
              Real change, in their words
            </h2>
          </Reveal>

          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {stories.map((story, i) => (
              <Reveal key={story.slug} delay={i * 0.08}>
                <StoryCard story={story} variant="preview" className="h-full" />
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-10 text-center">
            <Button href="/client-stories" variant="ghost">
              See all client stories →
            </Button>
          </Reveal>
        </Container>
      </Section>

      {/* 9. Speaking & Events */}
      <Section>
        <Container>
          <Reveal className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <Eyebrow>Speaking &amp; Events</Eyebrow>
              <h2 className="mt-5 max-w-lg text-3xl font-semibold leading-tight text-primary sm:text-4xl">
                See Tom in person
              </h2>
            </div>
            <Button href="/events" variant="ghost">
              View all events →
            </Button>
          </Reveal>

          <div className="mt-12 flex flex-col divide-y divide-primary/[0.08] overflow-hidden rounded-2xl border border-primary/[0.08] bg-white">
            {events.map((event, i) => (
              <Reveal key={event.slug} delay={i * 0.06}>
                <div className="flex flex-col gap-3 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
                      {event.type}
                    </p>
                    <h3 className="mt-2 text-lg font-semibold text-primary">
                      {event.title}
                    </h3>
                    <p className="mt-1 text-sm text-primary/50">
                      {new Date(event.date).toLocaleDateString("en-GB", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })}{" "}
                      · {event.location}
                    </p>
                  </div>
                  <Button href="/events" variant="secondary" size="md">
                    Details
                  </Button>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* 10. Final CTA */}
      <Section className="bg-primary text-white">
        <Container>
          <Reveal className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-semibold leading-tight sm:text-4xl">
              The business can only grow as far as the person leading it.
              Start there.
            </h2>
            <p className="mx-auto mt-6 max-w-md text-base leading-relaxed text-white/60">
              A short call to understand where you are, where you want to be,
              and whether Tom is the right fit to help you close that gap.
            </p>
            <div className="mt-9 flex justify-center">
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
