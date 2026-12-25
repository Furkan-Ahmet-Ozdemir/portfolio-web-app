import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ChevronRight } from "lucide-react";
import CredentialsGroups from "./CredentialsGroups";

const CredentialsSection = () => {
  return (
    <section id="credentials" className="w-full space-y-6">
      <p className="text-2xl font-light tracking-tight sm:text-3xl">
        Education &amp; Certifications
      </p>

      <CredentialsGroups />

      <div className="flex justify-center pt-2">
        <Button asChild size="lg" className="text-base">
          <Link to="/certifications">
            View all Education &amp; Certifications
            <ChevronRight strokeWidth={2.25} />
          </Link>
        </Button>
      </div>
    </section>
  );
};

export default CredentialsSection;
