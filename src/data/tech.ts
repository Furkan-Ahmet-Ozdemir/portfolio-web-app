export interface TechItem {
  name: string;
  icon: string;
  darkIcon?: string;
}

/**
 * Icon-backed technologies referenced by the skills section, projects, and
 * experience entries. Paths are resolved against Vite's base URL by TechIcon.
 */
export const tech = {
  java: { name: "Java", icon: "/tech/java.svg" },
  kotlin: { name: "Kotlin", icon: "/tech/kotlin.svg" },
  springboot: { name: "Spring Boot", icon: "/tech/springboot.svg" },
  hibernate: { name: "Hibernate", icon: "/tech/hibernate.svg" },
  graphql: { name: "GraphQL", icon: "/tech/graphql.svg" },
  kafka: {
    name: "Kafka",
    icon: "/tech/kafka.svg",
    darkIcon: "/tech/kafka-dark.svg",
  },
  redis: { name: "Redis", icon: "/tech/redis.svg" },
  elasticsearch: { name: "Elasticsearch", icon: "/tech/elasticsearch.svg" },
  postgresql: { name: "PostgreSQL", icon: "/tech/postgre.svg" },
  oracle: { name: "Oracle", icon: "/tech/oracle.svg" },
  go: { name: "Go", icon: "/tech/go.svg" },
  react: { name: "React", icon: "/tech/react.svg" },
  javascript: { name: "JavaScript", icon: "/tech/js.svg" },
  html5: { name: "HTML5", icon: "/tech/html5.svg" },
  css3: {
    name: "CSS3",
    icon: "/tech/css3.svg",
    darkIcon: "/tech/css3-dark.svg",
  },
  aws: {
    name: "AWS",
    icon: "/tech/aws.svg",
    darkIcon: "/tech/aws-dark.svg",
  },
  gcp: { name: "Google Cloud", icon: "/tech/googlecloud.svg" },
  docker: { name: "Docker", icon: "/tech/docker.svg" },
  git: { name: "Git", icon: "/tech/git.svg" },
  github: {
    name: "GitHub",
    icon: "/social/github.svg",
    darkIcon: "/social/github-dark.svg",
  },
  bitbucket: { name: "Bitbucket", icon: "/tech/bitbucket.svg" },
  maven: { name: "Maven", icon: "/tech/apachemaven.svg" },
  gradle: { name: "Gradle", icon: "/tech/gradle.svg" },
  swagger: { name: "Swagger", icon: "/tech/swagger.svg" },
  postman: { name: "Postman", icon: "/tech/postman.svg" },
  intellij: { name: "IntelliJ IDEA", icon: "/tech/intellij.svg" },
  jira: { name: "Jira", icon: "/tech/jira.svg" },
  jwt: {
    name: "JWT",
    icon: "/tech/jwt-light.svg",
    darkIcon: "/tech/jwt-dark.svg",
  },
  laravel: { name: "Laravel", icon: "/tech/laravel.svg" },
  php: { name: "PHP", icon: "/tech/php.svg" },
  livewire: { name: "Livewire", icon: "/tech/livewire.svg" },
  mysql: { name: "MySQL", icon: "/tech/mysql.svg" },
  tailwindcss: { name: "Tailwind CSS", icon: "/tech/tailwindcss.svg" },
  thymeleaf: { name: "Thymeleaf", icon: "/tech/thymeleaf.svg" },
} satisfies Record<string, TechItem>;

/** Compact stack shown inline in the hero bio. */
export const skills: TechItem[] = [
  tech.java,
  tech.springboot,
  tech.kafka,
  tech.redis,
  tech.postgresql,
  tech.docker,
  tech.react,
];

export const backendSkills: TechItem[] = [
  tech.java,
  tech.kotlin,
  tech.springboot,
  tech.hibernate,
  tech.graphql,
  tech.kafka,
  tech.redis,
  tech.elasticsearch,
  tech.postgresql,
  tech.oracle,
  tech.go,
];

export const frontendSkills: TechItem[] = [
  tech.react,
  tech.javascript,
  tech.html5,
  tech.css3,
];

export const toolsSkills: TechItem[] = [
  tech.aws,
  tech.gcp,
  tech.docker,
  tech.git,
  tech.github,
  tech.bitbucket,
  tech.maven,
  tech.gradle,
  tech.swagger,
  tech.postman,
  tech.intellij,
  tech.jira,
];

export const skillRows: {
  direction: "left" | "right";
  category: string;
  items: TechItem[];
}[] = [
  {
    direction: "left",
    category: "Backend",
    items: backendSkills,
  },
  {
    direction: "right",
    category: "Frontend",
    items: frontendSkills,
  },
  {
    direction: "left",
    category: "Tools & DevOps",
    items: toolsSkills,
  },
];
