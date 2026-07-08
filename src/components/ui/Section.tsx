import { cn } from "@/lib/utils";

type SectionProps = {
  children: React.ReactNode;
  className?: string;
  tint?: boolean;
  id?: string;
};

export function Section({ children, className, tint = false, id }: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        "py-20 lg:py-28",
        tint && "bg-accent-light/[0.06]",
        className
      )}
    >
      {children}
    </section>
  );
}
