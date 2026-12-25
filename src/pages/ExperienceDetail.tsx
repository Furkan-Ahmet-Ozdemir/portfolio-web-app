import { experiences } from "@/data/experience";
import TechIcon from "@/components/helpers/TechIcon";
import CompanyMark from "@/components/helpers/CompanyMark";
import { FadeIn } from "@/components/helpers/FadeIn";
import { useNavigate, useParams } from "react-router-dom";
import { ChevronLeft, Layers, ListChecks } from "lucide-react";
import NotFound from "./NotFound";

const ExperienceDetail = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const item = experiences.find((e) => e.slug === slug);

  if (!item) {
    return <NotFound />;
  }

  const statPills = (
    <div className="flex items-center gap-2 flex-wrap">
      <span className="inline-flex items-center gap-1.5 text-xs tracking-wide text-muted-foreground bg-card px-2.5 py-1 rounded-md">
        <ListChecks className="w-3 h-3 text-purple-500" />
        {item.highlights.length} highlight{item.highlights.length !== 1 ? "s" : ""}
      </span>
      <span className="inline-flex items-center gap-1.5 text-xs tracking-wide text-muted-foreground bg-card px-2.5 py-1 rounded-md">
        <Layers className="w-3 h-3 text-emerald-500" />
        {item.techStack.length} technolog{item.techStack.length !== 1 ? "ies" : "y"}
      </span>
      {item.current && (
        <span className="inline-flex items-center gap-1.5 text-xs tracking-wide text-muted-foreground bg-card px-2.5 py-1 rounded-md">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
          Current role
        </span>
      )}
    </div>
  );

  return (
    <main className="mx-auto flex w-full max-w-3xl flex-col px-6 pt-6 pb-8 sm:pt-12 sm:pb-24 space-y-8">
      {/* Back */}
      <FadeIn yOffset={10} duration={0.4}>
        <button
          onClick={() => navigate("/experience")}
          className="flex w-fit items-center gap-2 text-md font-light tracking-tight text-muted-foreground cursor-pointer hover:text-foreground transition-colors"
        >
          <ChevronLeft size={16} strokeWidth={2} />
          Back to Experience
        </button>
      </FadeIn>

      {/* Header */}
      <FadeIn delay={0.1}>
        <div className="flex flex-col gap-4">
          <div className="flex flex-row gap-4">
            <CompanyMark
              initials={item.initials}
              className="shrink-0 w-20 h-20 sm:w-28 sm:h-28 rounded-xl p-1.5 sm:p-2"
              textClassName="text-lg sm:text-2xl"
            />

            <div className="flex flex-col justify-center flex-1 min-w-0 sm:py-0.5 gap-2">
              <h1 className="text-2xl font-light tracking-tight sm:text-3xl leading-none">
                {item.role}
              </h1>
              <p className="text-base text-muted-foreground font-light leading-snug">
                {item.company} · {item.period}
              </p>

              {/* Desktop Stats */}
              <div className="hidden sm:block mt-1 sm:mt-2">{statPills}</div>
            </div>
          </div>

          {/* Mobile Stats */}
          <div className="block sm:hidden w-full">{statPills}</div>
        </div>
      </FadeIn>

      {/* Divider */}
      <div className="w-full h-px bg-border/60 border-dashed" />

      {/* Overview */}
      <FadeIn delay={0.15}>
        <h2 className="mb-4 text-xl font-light tracking-tight sm:text-2xl">
          About the Role
        </h2>
        <p className="text-muted-foreground font-light leading-relaxed">
          {item.summary}
        </p>
      </FadeIn>

      {/* Key contributions */}
      <FadeIn delay={0.2}>
        <h2 className="mb-4 text-xl font-light tracking-tight sm:text-2xl">
          Key Contributions
        </h2>
        <ul className="flex flex-col gap-3">
          {item.highlights.map((highlight, idx) => (
            <li
              key={idx}
              className="flex items-start gap-3 rounded-xl bg-card p-4 text-sm sm:text-base text-muted-foreground font-light leading-relaxed"
            >
              <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-foreground/[0.06] font-mono text-[10px] text-foreground/70">
                {String(idx + 1).padStart(2, "0")}
              </span>
              <span>{highlight}</span>
            </li>
          ))}
        </ul>
      </FadeIn>

      {/* Technologies */}
      <FadeIn delay={0.25}>
        <h2 className="mb-4 text-xl font-light tracking-tight sm:text-2xl">
          Technologies Used
        </h2>
        <div className="flex flex-wrap items-center gap-2 mt-2">
          {item.techStack.map((techItem) => (
            <span
              key={techItem.name}
              className="bg-card ml-1 inline-flex items-center gap-1.5 rounded-md px-1 py-1.5 text-xs text-foreground sm:px-3.5 sm:text-sm"
            >
              <TechIcon item={techItem} className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              {techItem.name}
            </span>
          ))}
        </div>
      </FadeIn>
    </main>
  );
};

export default ExperienceDetail;
