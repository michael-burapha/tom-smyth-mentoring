import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";

export function PageHero({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <section className="pt-16 pb-12 lg:pt-24 lg:pb-16">
      <Container>
        <Reveal className="max-w-2xl">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="mt-6 text-4xl font-semibold leading-[1.1] text-primary sm:text-5xl">
            {title}
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-primary/60">
            {description}
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
