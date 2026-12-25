interface SiteConfig {
  githubRepo: string;
  name: string;
  handle: string;
  role: string;
  email: string;
  githubUrl: string;
  linkedinUrl: string;
  /**
   * Path to a CV PDF inside `public/`. Leave empty ("") to hide the Resume
   * button in the Hero. To re-enable, add the PDF to `public/` and set the
   * path here (for example "/Furkan-Ahmet-Ozdemir-CV.pdf").
   */
  resume: string;
}

/**
 * Site-wide profile and repository configuration.
 * Keep this in sync with the repository whose star count is shown in the navbar.
 */
export const siteConfig: SiteConfig = {
  githubRepo: "Furkan-Ahmet-Ozdemir/portfolio-web-app",
  name: "Furkan Ahmet Özdemir",
  handle: "@furkanahmetozdemir",
  role: "Software Engineer – Backend Developer",
  email: "furkanahmetozdemir@hotmail.com",
  githubUrl: "https://github.com/Furkan-Ahmet-Ozdemir",
  linkedinUrl: "https://www.linkedin.com/in/furkan-ahmet-ozdemir/",
  resume: "",
};
