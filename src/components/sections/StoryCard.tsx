import Link from "next/link";
import type { Story } from "@/lib/content";
import { cn } from "@/lib/utils";

type StoryCardProps = {
  story: Story;
  variant?: "preview" | "full";
  imageSeed?: string;
  className?: string;
};

const stagesForVariant = (story: Story, variant: "preview" | "full") =>
  variant === "full"
    ? [
        { label: "The Challenge", copy: story.challenge },
        { label: "Tom's Observations", copy: story.observations },
        { label: "What Changed", copy: story.change },
        { label: "The Results", copy: story.results },
      ]
    : [
        { label: "The Challenge", copy: story.challenge },
        { label: "What Changed", copy: story.change },
        { label: "The Results", copy: story.results },
      ];

export function StoryCard({ story, variant = "preview", className }: StoryCardProps) {
  const stages = stagesForVariant(story, variant);

  return (
    <article
      className={cn(
        "flex h-full flex-col rounded-2xl border border-primary/[0.08] bg-white p-8",
        variant === "preview" && "transition-shadow duration-300 hover:shadow-[0_20px_40px_-24px_rgba(0,11,38,0.18)]",
        className
      )}
    >
      <div className="mb-6">
        <p className="font-display text-base font-semibold text-primary">
          {story.clientName}
        </p>
        <p className="text-sm text-primary/50">{story.clientRole}</p>
      </div>

      <div className="flex flex-1 flex-col gap-5">
        {stages.map((stage) => (
          <div key={stage.label}>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
              {stage.label}
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-primary/70">
              {stage.copy}
            </p>
          </div>
        ))}
      </div>

      {variant === "full" ? (
        <blockquote className="mt-6 border-t border-primary/[0.08] pt-6 text-sm italic leading-relaxed text-primary/80">
          {story.reflection}
        </blockquote>
      ) : (
        <div className="mt-6 border-t border-primary/[0.08] pt-5">
          <Link
            href={`/client-stories#${story.slug}`}
            className="text-sm font-medium text-accent transition-colors hover:text-secondary"
          >
            Read the full story →
          </Link>
        </div>
      )}
    </article>
  );
}
