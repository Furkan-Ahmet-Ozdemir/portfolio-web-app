import { siteConfig } from "@/data/site";

const Footer = () => {
  return (
    <div className="mx-auto w-full max-w-3xl px-6 pb-12 sm:pb-14">
      <footer className="flex flex-col items-center gap-4 pt-8 text-sm sm:flex-row sm:items-end sm:justify-between sm:gap-6">
        <p className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
          <span className="text-base text-muted-foreground">Designed &amp; Developed by</span>
          <a
            href={siteConfig.githubUrl}
            target="_blank"
            rel="me noreferrer"
            className="text-base font-light tracking-tight text-foreground transition-opacity hover:opacity-70"
          >
            {siteConfig.name}
          </a>
        </p>
      </footer>
    </div>
  );
};

export default Footer;
