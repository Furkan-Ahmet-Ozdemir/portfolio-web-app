import { education, certifications, languages } from "@/data/credentials";
import { Award, Globe2, GraduationCap, MapPin } from "lucide-react";

const CredentialsGroups = () => {
  return (
    <div className="flex flex-col gap-10">
      {/* Education */}
      <div className="flex flex-col gap-4">
        <h2 className="flex items-center gap-2 text-lg font-normal tracking-tight sm:text-xl">
          <GraduationCap className="size-5 text-muted-foreground" />
          Education
        </h2>
        <div className="flex flex-col gap-3">
          {education.map((item) => (
            <div
              key={`${item.degree}-${item.institution}`}
              className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between bg-card rounded-xl p-4 sm:p-5"
            >
              <div className="flex flex-col gap-1 min-w-0">
                <span className="text-base font-normal tracking-tight text-foreground">
                  {item.degree}
                </span>
                <span className="text-sm font-light text-muted-foreground leading-snug">
                  {item.institution}
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-light text-muted-foreground/70">
                  <MapPin className="size-3" />
                  {item.location}
                </span>
              </div>
              <span className="shrink-0 self-start sm:self-center font-mono text-xs tracking-wide text-muted-foreground bg-muted/50 px-2 py-1 rounded-md whitespace-nowrap">
                {item.period}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Certifications */}
      <div className="flex flex-col gap-4">
        <h2 className="flex items-center gap-2 text-lg font-normal tracking-tight sm:text-xl">
          <Award className="size-5 text-muted-foreground" />
          Certifications
        </h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
          {certifications.map((item) => (
            <div
              key={item.title}
              className="flex items-start gap-3 bg-card rounded-xl p-4 sm:p-5"
            >
              <div className="grid size-9 shrink-0 place-items-center rounded-lg bg-foreground/[0.05] dark:bg-white/[0.07]">
                <Award className="size-4 text-muted-foreground" />
              </div>
              <div className="flex flex-col gap-1.5 min-w-0">
                <span className="text-base font-normal tracking-tight text-foreground leading-snug">
                  {item.title}
                </span>
                <span className="flex flex-wrap items-center gap-2 text-sm font-light text-muted-foreground">
                  {item.issuer}
                  <span className="text-[11px] tracking-wide text-muted-foreground bg-muted/50 px-1.5 py-0.5 rounded-sm">
                    {item.tag}
                  </span>
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Languages */}
      <div className="flex flex-col gap-4">
        <h2 className="flex items-center gap-2 text-lg font-normal tracking-tight sm:text-xl">
          <Globe2 className="size-5 text-muted-foreground" />
          Languages
        </h2>
        <div className="flex flex-wrap gap-2">
          {languages.map((language) => (
            <span
              key={language.name}
              className="inline-flex items-center gap-2 bg-card rounded-lg px-3 py-2 text-sm font-light text-foreground"
            >
              {language.name}
              <span className="text-[11px] tracking-wide text-muted-foreground bg-muted/50 px-1.5 py-0.5 rounded-sm">
                {language.level}
              </span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CredentialsGroups;
