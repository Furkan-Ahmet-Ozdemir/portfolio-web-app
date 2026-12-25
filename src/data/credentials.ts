export interface Education {
  degree: string;
  institution: string;
  period: string;
  location: string;
}

export interface Certification {
  title: string;
  issuer: string;
  tag: string;
}

export interface Language {
  name: string;
  level: string;
}

export const education: Education[] = [
  {
    degree: "Computer Engineering",
    institution: "Karabük University",
    period: "2018 – 2023",
    location: "Karabük, Türkiye",
  },
  {
    degree: "English Preparation Program",
    institution: "Karabük University",
    period: "2018 – 2019",
    location: "Karabük, Türkiye",
  },
  {
    degree: "Erasmus+ Program",
    institution: "Military University of Technology, Faculty of Cybernetics",
    period: "Feb 2023 – Jun 2023",
    location: "Warsaw, Poland",
  },
];

export const certifications: Certification[] = [
  {
    title: "Database Design and Database Programming with SQL",
    issuer: "Oracle Academy",
    tag: "Database",
  },
  {
    title: "bitaksi Go Bootcamp",
    issuer: "Coderspace",
    tag: "Go",
  },
  {
    title: "Advanced Java",
    issuer: "BTK Academy",
    tag: "Java",
  },
  {
    title: "Introduction to Programming with Java",
    issuer: "BTK Academy",
    tag: "Java",
  },
];

export const languages: Language[] = [
  { name: "Turkish", level: "Native" },
  { name: "English", level: "B2" },
];
