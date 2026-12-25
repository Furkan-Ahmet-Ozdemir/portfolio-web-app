import ExperienceCard from "@/components/ExperienceCard";
import { experiences } from "@/data/experience";
import { ChevronLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { FadeIn } from "@/components/helpers/FadeIn";

const Experience = () => {
  const navigate = useNavigate();

  return (
    <main className="mx-auto flex w-full max-w-3xl flex-col px-6 pt-6 pb-8 sm:pt-12 sm:pb-12 space-y-6">
      <FadeIn yOffset={10} duration={0.4}>
        <button
          onClick={() => navigate("/")}
          className="flex w-fit items-center gap-3 text-md font-light tracking-tight text-muted-foreground cursor-pointer duration-200 hover:text-foreground"
        >
          <ChevronLeft size={20} strokeWidth={2.25} /> Back to Home
        </button>
      </FadeIn>

      <FadeIn delay={0.1} yOffset={15} duration={0.5} className="flex flex-col gap-2">
        <h1 className="text-2xl font-light tracking-tight sm:text-3xl">
          Experience
        </h1>
        <p className="text-muted-foreground font-light text-lg">
          My professional journey so far — building backend services,
          microservices, and full-stack products.
        </p>
      </FadeIn>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-8 mt-6">
        {experiences.map((item, idx) => (
          <FadeIn key={item.slug} delay={0.15 + idx * 0.05} yOffset={20}>
            <ExperienceCard experience={item} />
          </FadeIn>
        ))}
      </div>
    </main>
  );
};

export default Experience;
