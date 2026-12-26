import { useState, useEffect } from "react";
import { BadgeCheck, BookText, ChevronRight } from "lucide-react";
import { Button } from "./ui/button";
import TechIcon from "./helpers/TechIcon";
import { skills } from "@/data/tech";
import { socials } from "@/data/socials";
import { siteConfig } from "@/data/site";
import SocialIcon from "./helpers/SocialIcon";
import { motion, AnimatePresence } from "framer-motion";
import { containerVariants, itemVariants } from "@/lib/motionVariants";
import { assetUrl } from "@/lib/asset";
import { Link } from "react-router-dom";

const LABELS = ["Backend Developer", "Software Engineer"];

const Hero = () => {
  const [labelIdx, setLabelIdx] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setLabelIdx((i) => (i + 1) % LABELS.length), 3000);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="flex flex-col justify-center pt-32 pb-20 sm:pt-22 sm:pb-12" id="home">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="space-y-5 sm:space-y-10"
      >
        <motion.div
          variants={itemVariants}
          className="flex items-center mb-8 gap-3 sm:gap-5"
        >
          <div className="flex shrink-0 items-center justify-center will-change-[transform,opacity] transform-gpu">
            {/* avatar */}
            <img
              src={assetUrl("/images/avatar.jpg")}
              alt={`Portrait of ${siteConfig.name}`}
              decoding="async"
              className="block h-20 w-20 shrink-0 rounded-full object-cover object-center sm:h-36 sm:w-36 md:h-40 md:w-40"
            />
          </div>
          <div className="flex min-w-0 h-full flex-col justify-center gap-2 sm:gap-3">
            <h1 className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xl font-normal tracking-tight text-foreground sm:text-2xl md:text-3xl">
              <span>{siteConfig.name}</span>
              <span className="text-background shrink-0">
                <BadgeCheck color="currentColor" fill="#3b82f6" size={24} />
              </span>
            </h1>
            <div className="flex items-start gap-2.5 sm:gap-3">
              {socials.map(({ name, icon, darkIcon, href }) => (
                <a
                  key={name}
                  href={href}
                  target={href.startsWith("mailto:") ? undefined : "_blank"}
                  rel={href.startsWith("mailto:") ? undefined : "me noreferrer"}
                  aria-label={name}
                  className="border-0 hover:opacity-80 transition-opacity"
                >
                  <SocialIcon
                    icon={icon}
                    darkIcon={darkIcon}
                    alt={name}
                    className="h-6 w-6 rounded p-0.5 sm:h-7 sm:w-7"
                  />
                </a>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div variants={itemVariants} className="space-y-5 sm:space-y-6">
          <p className="max-w-full text-[1.7rem] font-normal tracking-tight leading-tight sm:text-[2.05rem] md:text-[2.15rem]">
            <span style={{ display: "inline-grid" }}>
              <span style={{ visibility: "hidden", gridArea: "1/1" }} aria-hidden>
                {LABELS.reduce((a, b) => (a.length >= b.length ? a : b))}
              </span>
              <AnimatePresence mode="wait">
                <motion.span
                  key={labelIdx}
                  style={{ gridArea: "1/1" }}
                  initial={{ opacity: 0, filter: "blur(8px)" }}
                  animate={{ opacity: 1, filter: "blur(0px)" }}
                  exit={{ opacity: 0, filter: "blur(8px)" }}
                  transition={{ duration: 0.4 }}
                >
                  {LABELS[labelIdx]}
                </motion.span>
              </AnimatePresence>
            </span>
            {" — "}
            <span className="text-[0.85em] font-light text-muted-foreground sm:text-[0.90em]">
              building scalable backend systems with Java &amp; Spring Boot
            </span>
          </p>
          <p className="text-base font-light leading-7 text-muted-foreground sm:text-lg sm:leading-8">
            Software Engineer with 2+ years of production experience, currently
            building high-availability backend services and GraphQL APIs at
            FreshDirect. I work with{" "}
            <span className="inline items-center gap-2 align-middle">
              {skills.map((skill) => (
                <span
                  key={skill.name}
                  className="bg-card ml-1 inline-flex items-center gap-1.5 rounded-md border border-dashed border-transparent px-2 py-1 text-xs text-foreground sm:px-2.5 sm:text-sm transition-colors hover:border-foreground/30"
                >
                  <TechIcon item={skill} className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  {skill.name}
                </span>
              ))}
            </span>{" "}
            to design microservices, event-driven pipelines, and data-intensive
            applications — with a strong focus on clean, maintainable, and
            well-tested code. Currently exploring Go and AI-assisted development
            workflows.
          </p>

          <div className="flex flex-wrap gap-3 sm:gap-4 pt-2">
            <Button asChild size="lg">
              <Link to="/contact">
                Get in Touch
                <ChevronRight strokeWidth={2.25} />
              </Link>
            </Button>
            {siteConfig.resume && (
              <a
                href={assetUrl(siteConfig.resume)}
                target="_blank"
                rel="noreferrer"
              >
                <Button variant="outline" size="lg" className="bg-card">
                  Resume
                  <BookText />
                </Button>
              </a>
            )}
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
