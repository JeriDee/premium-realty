import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  /** Accent word rendered in gold italic serif inside the title. */
  accent?: string;
  description?: string;
  align?: "left" | "center";
  dark?: boolean;
  className?: string;
}

export default function SectionHeading({
  eyebrow,
  title,
  accent,
  description,
  align = "left",
  dark = false,
  className,
}: SectionHeadingProps) {
  const centered = align === "center";

  return (
    <div
      className={cn(
        "max-w-2xl",
        centered && "mx-auto text-center",
        className
      )}
    >
      <p
        className={cn(
          "eyebrow",
          centered && "justify-center",
          !centered && "eyebrow-line",
          dark && "text-gold-light"
        )}
      >
        {eyebrow}
      </p>
      <h2
        className={cn(
          "mt-5 font-display text-4xl font-medium leading-[1.08] tracking-tight sm:text-5xl",
          dark ? "text-white" : "text-ink"
        )}
      >
        {title}
        {accent && (
          <>
            {" "}
            <em className="font-display italic text-gold">{accent}</em>
          </>
        )}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-5 text-base leading-relaxed sm:text-lg",
            dark ? "text-white/70" : "text-muted"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
