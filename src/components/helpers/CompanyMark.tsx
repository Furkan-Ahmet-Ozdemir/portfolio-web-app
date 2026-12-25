import { cn } from "@/lib/utils";

type CompanyMarkProps = {
  initials: string;
  className?: string;
  textClassName?: string;
};

/** Monogram tile used in place of a company logo across experience views. */
const CompanyMark = ({ initials, className, textClassName }: CompanyMarkProps) => (
  <div
    aria-hidden="true"
    className={cn(
      "shrink-0 rounded-xl bg-card flex items-center justify-center overflow-hidden",
      className,
    )}
  >
    <span
      className={cn(
        "font-mono font-medium uppercase tracking-[0.18em] text-muted-foreground",
        textClassName,
      )}
    >
      {initials}
    </span>
  </div>
);

export default CompanyMark;
