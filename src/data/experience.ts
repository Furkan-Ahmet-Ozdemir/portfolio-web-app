import { tech, type TechItem } from "@/data/tech";

export interface Experience {
  company: string;
  initials: string;
  slug: string;
  role: string;
  period: string;
  current?: boolean;
  summary: string;
  highlights: string[];
  techStack: TechItem[];
}

export const experiences: Experience[] = [
  {
    company: "FreshDirect",
    initials: "FD",
    slug: "freshdirect",
    role: "Backend Developer",
    period: "Sep 2025 – Present",
    current: true,
    summary:
      "Building and maintaining high-availability backend services and GraphQL APIs with Java 8/21, Kotlin, and the Spring ecosystem.",
    highlights: [
      "Engineered and maintained high-availability backend services and GraphQL APIs using Java 8, Java 21, Kotlin, and the Spring ecosystem.",
      "Implemented Redis caching strategies that significantly reduced external service calls, lowering system latency and driving measurable cost optimization.",
      "Developed and maintained backend services on Google Cloud Platform (GCP) with Java 21 and Spring Boot as part of the enterprise-wide transition to modern cloud and Java environments.",
      "Ensured high code quality, clean schema architecture, and long-term maintainability through rigorous GitHub-based code review processes.",
      "Collaborated closely with a cross-functional international team, taking ownership of complex backend tasks and streamlining development workflows with Jira and Confluence.",
      "Leveraged AI-assisted development tools such as Claude Code to improve productivity across coding, testing, debugging, and code review.",
    ],
    techStack: [
      tech.java,
      tech.kotlin,
      tech.springboot,
      tech.graphql,
      tech.redis,
      tech.gcp,
      tech.jira,
    ],
  },
  {
    company: "FMSS",
    initials: "FM",
    slug: "fmss",
    role: "Full Stack Developer",
    period: "Sep 2024 – Sep 2025",
    summary:
      "Developed and scaled resilient microservices with Java 17, Spring Boot, Kafka, PostgreSQL, AWS, and React.js.",
    highlights: [
      "Developed, scaled, and maintained resilient microservices-based applications using Java 17 and Spring Boot.",
      "Designed and implemented efficient messaging and data-streaming strategies with Kafka to integrate core services.",
      "Built and integrated user-facing features with React.js.",
      "Managed reliable data storage and retrieval with PostgreSQL, ensuring optimal database performance.",
      "Integrated cloud-based AWS services, including S3 for file management and Rekognition for AI-driven image detection.",
      "Delivered clean, maintainable code following SOLID and OOP principles while managing version control through Git (Bitbucket/GitHub).",
    ],
    techStack: [
      tech.java,
      tech.springboot,
      tech.kafka,
      tech.react,
      tech.postgresql,
      tech.aws,
      tech.git,
      tech.bitbucket,
    ],
  },
  {
    company: "İnfina",
    initials: "İN",
    slug: "infina",
    role: "Software Engineer Intern",
    period: "Jul 2024 – Aug 2024",
    summary:
      "Model mapping with the ADSB library, AOP-based logging with Logback, and unit tests.",
    highlights: [
      "Used the ADSB library to map the model.",
      "Implemented a logging layer with an aspect-oriented programming (AOP) approach using Logback.",
      "Wrote unit tests to validate the implementation.",
    ],
    techStack: [tech.java],
  },
  {
    company: "Havelsan",
    initials: "HV",
    slug: "havelsan",
    role: "Software Engineer — Long-Term Intern",
    period: "Oct 2022 – Jan 2023",
    summary:
      "Foreign exchange trading web application with exchange logic, AOP logging, and scheduled jobs.",
    highlights: [
      "Developed a foreign exchange trading web application.",
      "Implemented the exchange logic and created a logging layer using an aspect-oriented programming (AOP) approach.",
      "Used scheduled jobs for automated tasks and contributed across the wider project.",
    ],
    techStack: [tech.java],
  },
];
