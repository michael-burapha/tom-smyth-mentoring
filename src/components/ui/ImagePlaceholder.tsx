import Image from "next/image";
import { cn } from "@/lib/utils";

type ImagePlaceholderProps = {
  seed: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
};

/**
 * Grayscale sample photography from a placeholder service, standing in for
 * real Tom Smyth Mentoring photography. Swap `src` for real assets pre-launch.
 */
export function ImagePlaceholder({
  seed,
  alt,
  className,
  sizes = "100vw",
  priority = false,
}: ImagePlaceholderProps) {
  return (
    <div className={cn("relative overflow-hidden bg-primary/5", className)}>
      <Image
        src={`https://picsum.photos/seed/${seed}/1600/1600?grayscale`}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover"
      />
      <span className="absolute bottom-3 left-3 rounded-full bg-primary/70 px-3 py-1 text-[11px] font-medium tracking-wide text-white/90 backdrop-blur-sm">
        Sample photo — replace pre-launch
      </span>
    </div>
  );
}
