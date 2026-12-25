import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { X } from "lucide-react";
import { assetUrl } from "@/lib/asset";
import { projects } from "@/data/projects";

const NEXT_CARD_DELAY_MS = 5_000;
const CYCLE_BREAK_MS = 30 * 60 * 1_000;
const CYCLE_RESUME_KEY = "promo-cycle-resume-at";

interface PromoItem {
  id: string;
  name: string;
  href: string;
  description: string;
  imgSrc: string;
}

const PROMOS: PromoItem[] = projects.slice(0, 2).map((project) => ({
  id: project.name,
  name: project.name,
  href: project.liveLink ?? project.githubLink,
  description: project.description,
  imgSrc: project.imgSrc,
}));

export const ProjectPromo = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [activeIdx, setActiveIdx] = useState(0);
  const hasTriggeredRef = useRef(false);
  const reopenTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    let resumeAt = 0;
    try {
      resumeAt = Number(localStorage.getItem(CYCLE_RESUME_KEY)) || 0;
    } catch {
      // Continue with the in-memory timer if storage is unavailable.
    }

    if (resumeAt > Date.now()) {
      hasTriggeredRef.current = true;
      const timer = setTimeout(() => setIsVisible(true), resumeAt - Date.now());
      return () => clearTimeout(timer);
    }

    const triggerShow = () => {
      if (!hasTriggeredRef.current) {
        hasTriggeredRef.current = true;
        setIsVisible(true);
      }
    };

    // Trigger 1: 5-second fallback timer
    const timer = setTimeout(triggerShow, 5000);

    // Trigger 2: IntersectionObserver on #projects section
    let observer: IntersectionObserver | null = null;
    const projectsEl = document.getElementById("projects");

    if (projectsEl) {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            triggerShow();
          }
        },
        { threshold: 0.1 }
      );
      observer.observe(projectsEl);

      return () => {
        clearTimeout(timer);
        observer?.disconnect();
      };
    }

    const checkProjectsInterval = setInterval(() => {
      const el = document.getElementById("projects");
      if (el) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= window.innerHeight && rect.bottom >= 0) {
          triggerShow();
        }
      }
    }, 500);

    return () => {
      clearTimeout(timer);
      clearInterval(checkProjectsInterval);
    };
  }, []);

  useEffect(() => {
    return () => {
      if (reopenTimerRef.current) {
        clearTimeout(reopenTimerRef.current);
      }
    };
  }, []);

  const handleDismiss = () => {
    setIsVisible(false);
    if (reopenTimerRef.current) {
      clearTimeout(reopenTimerRef.current);
    }

    const nextIdx = (activeIdx + 1) % PROMOS.length;
    const delay = nextIdx === 0 ? CYCLE_BREAK_MS : NEXT_CARD_DELAY_MS;

    if (nextIdx === 0) {
      try {
        localStorage.setItem(CYCLE_RESUME_KEY, String(Date.now() + delay));
      } catch {
        // The current page can still use the in-memory timer.
      }
    }

    reopenTimerRef.current = setTimeout(() => {
      setActiveIdx(nextIdx);
      setIsVisible(true);
    }, delay);
  };

  const promo = PROMOS[activeIdx];

  if (!promo) return null;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key={promo.id}
          initial={reduceMotion ? false : { opacity: 0, y: 24, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.95 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-4 right-4 z-50 w-64 sm:w-72"
        >
          <div className="relative rounded-2xl bg-card p-[5px] shadow-xl backdrop-blur-md">
            <button
              type="button"
              onClick={handleDismiss}
              aria-label={`Close ${promo.name} promo`}
              title="Close"
              className="absolute top-3.5 right-3.5 z-10 flex h-7 w-7 items-center justify-center rounded-full bg-background/85 hover:bg-background text-foreground/80 hover:text-foreground shadow-sm backdrop-blur-sm transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
            >
              <X size={14} strokeWidth={2.2} className="shrink-0" />
            </button>

            <a
              href={promo.href}
              target="_blank"
              rel="noreferrer"
              className="group relative flex flex-col gap-3 rounded-xl p-2 pb-2.5 cursor-pointer"
            >
              <div className="overflow-hidden rounded-lg bg-muted/30">
                <img
                  src={assetUrl(promo.imgSrc)}
                  alt={promo.name}
                  loading="lazy"
                  className="aspect-video w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>

              <div className="px-1">
                <p className="text-sm font-normal tracking-tight text-foreground">
                  {promo.name}
                </p>
                <p className="mt-1 text-xs sm:text-[13px] font-light leading-relaxed text-muted-foreground line-clamp-2">
                  {promo.description}
                </p>
              </div>
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ProjectPromo;
