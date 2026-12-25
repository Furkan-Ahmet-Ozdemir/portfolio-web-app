import { Link } from "react-router-dom";
import { ArrowUpRight, Layers, ListChecks } from "lucide-react";
import type { Experience } from "@/data/experience";
import CompanyMark from "./helpers/CompanyMark";

const ExperienceCard = ({ experience }: { experience: Experience }) => {
  return (
    <Link
      to={`/experience/${experience.slug}`}
      className="group flex flex-row items-stretch h-28 bg-card rounded-xl p-1.5 gap-2 hover:bg-muted transition-all duration-200 overflow-hidden"
    >
      <div className="flex flex-row items-stretch w-full">
        {/* Square monogram panel */}
        <CompanyMark
          initials={experience.initials}
          className="w-24 self-stretch rounded-xl bg-black/[0.03] dark:bg-white/[0.07] group-hover:opacity-90 transition-opacity duration-200"
          textClassName="text-lg"
        />

        {/* Text content */}
        <div className="flex flex-col justify-between flex-1 min-w-0 p-1.5 pl-4">
          <div className="flex items-start justify-between gap-2">
            <span className="text-base sm:text-lg font-light tracking-tight text-foreground leading-tight line-clamp-2">
              {experience.role}
            </span>
            <ArrowUpRight className="w-3.5 h-3.5 text-muted-foreground/40 shrink-0 transition-all duration-200 group-hover:text-muted-foreground group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </div>
          <p className="text-sm text-muted-foreground font-light line-clamp-1 leading-snug flex items-center gap-1.5">
            {experience.current && (
              <span
                aria-label="Current role"
                title="Current role"
                className="w-1.5 h-1.5 shrink-0 rounded-full bg-emerald-500"
              />
            )}
            <span className="truncate">
              {experience.company} · {experience.period}
            </span>
          </p>

          <div className="flex items-center gap-2.5">
            <span className="flex items-center gap-1 text-xs tracking-wide text-muted-foreground/70 whitespace-nowrap">
              <ListChecks className="w-3 h-3 shrink-0" />
              {experience.highlights.length} highlights
            </span>
            <span className="w-px h-2.5 bg-border/60" />
            <span className="flex items-center gap-1 text-xs tracking-wide text-muted-foreground/70 whitespace-nowrap">
              <Layers className="w-3 h-3 shrink-0" />
              {experience.techStack.length} tech
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ExperienceCard;
