import CredentialsGroups from "@/components/CredentialsGroups";
import { FadeIn } from "@/components/helpers/FadeIn";
import { ChevronLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Credentials = () => {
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
          Education &amp; Certifications
        </h1>
        <p className="text-muted-foreground font-light text-lg">
          Academic background, professional certifications, and languages.
        </p>
      </FadeIn>

      <FadeIn delay={0.15} yOffset={20} className="mt-4">
        <CredentialsGroups />
      </FadeIn>
    </main>
  );
};

export default Credentials;
