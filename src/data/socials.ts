export interface SocialLink {
  name: string;
  icon: string;
  darkIcon?: string;
  href: string;
}

export const socials: SocialLink[] = [
  {
    name: "GitHub",
    icon: "/social/github.svg",
    darkIcon: "/social/github-dark.svg",
    href: "https://github.com/Furkan-Ahmet-Ozdemir",
  },
  {
    name: "LinkedIn",
    icon: "/social/linkedin.svg",
    darkIcon: "/social/linkedin-dark.svg",
    href: "https://www.linkedin.com/in/furkan-ahmet-ozdemir/",
  },
  {
    name: "Email",
    icon: "/social/gmail.svg",
    href: "mailto:furkanahmetozdemir@hotmail.com",
  },
];
