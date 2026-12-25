import { experiences } from "@/data/experience";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ChevronRight, ListChecks, Layers, ArrowUpRight } from "lucide-react";
import CompanyMark from "./helpers/CompanyMark";

const ExperienceSection = () => {
  const preview = experiences.slice(0, 4);

  return (
    <section id="experience" className="w-full space-y-6">
      <p className="text-2xl font-light tracking-tight sm:text-3xl">
        Experience
      </p>

      <div className="relative flex flex-col">
        {/* Vertical spine — runs the full height */}
        <div className="absolute left-[35px] top-8 bottom-8 w-0.5 bg-border/80" />

        {preview.map((item, idx) => {
          const isLast = idx === preview.length - 1;
          return (
            <div key={item.slug} className={`relative flex items-center gap-5 ${isLast ? "" : "pb-12"}`}>
              {/* Node: company monogram */}
              <CompanyMark
                initials={item.initials}
                className="relative z-10 w-20 h-20 p-1.5"
                textClassName="text-base"
              />

              {/* Content */}
              <div className="flex-1 min-w-0 flex flex-col justify-center gap-1">
                <div className="flex items-center justify-between gap-2">
                  <Link
                    to={`/experience/${item.slug}`}
                    className="group inline-flex items-center gap-1.5 leading-tight"
                  >
                    <span className="text-lg font-light tracking-tight text-foreground group-hover:text-muted-foreground transition-colors leading-tight">
                      {item.role}
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 shrink-0 text-muted-foreground/40 group-hover:text-muted-foreground transition-all group-hover:translate-x-px group-hover:-translate-y-px" />
                  </Link>
                </div>

                <p className="text-sm text-muted-foreground font-light line-clamp-1 leading-tight my-0.5">
                  {item.company} · {item.period}
                </p>

                {/* Stats */}
                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center gap-1 text-xs leading-tight tracking-wide text-muted-foreground/70">
                    <ListChecks className="w-3 h-3 shrink-0" />
                    <span>{item.highlights.length} highlights</span>
                  </span>
                  <span className="w-px h-2.5 bg-border/60" />
                  <span className="inline-flex items-center gap-1 text-xs leading-tight tracking-wide text-muted-foreground/70">
                    <Layers className="w-3 h-3 shrink-0" />
                    <span>{item.techStack.length} technologies</span>
                  </span>
                  {item.current && (
                    <>
                      <span className="hidden sm:block w-px h-2.5 bg-border/60" />
                      <span className="hidden sm:inline-flex items-center gap-1.5 text-xs leading-tight tracking-wide text-muted-foreground/70">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                        Current
                      </span>
                    </>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex justify-center pt-2">
        <Button asChild size="lg" className="text-base">
          <Link to="/experience">
            View all Experience
            <ChevronRight strokeWidth={2.25} />
          </Link>
        </Button>
      </div>
    </section>
  );
};

export default ExperienceSection;
