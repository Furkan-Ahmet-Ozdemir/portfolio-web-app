import { tech, type TechItem } from "./tech";

export interface Project {
  name: string;
  imgSrc: string;
  description: string;
  techStack: TechItem[];
  /** Optional public deployment. Omitted when the project is only available as source. */
  liveLink?: string;
  githubLink: string;
  about: string;
  features: string[];
}

/** URL slug used by `/projects/:slug` links and static SEO pages. */
export const projectSlug = (name: string): string =>
  name.toLowerCase().replace(/\s+/g, "-");

export const projects: Project[] = [
  {
    name: "Stream Platform",
    imgSrc: "/projects/stream-platform.png",
    description:
      "A microservices video streaming platform with parallel FFmpeg HLS transcoding, a Go/gRPC media service, JWT auth, Kafka events, and Elasticsearch search.",
    about:
      "A microservices-based video streaming platform built around a Spring Boot API gateway, user service, and catalog service, paired with a Go gRPC movie service for media processing. Uploaded videos are transcoded into adaptive HLS streams and stored in an S3-compatible MinIO bucket, while Kafka, Redis, and Elasticsearch power event-driven messaging, caching, and search.",
    features: [
      "API gateway with REST proxying, JWT pre-validation, rate limiting, security headers, and CORS",
      "User service with JWT access and refresh tokens, role-based access control, BCrypt hashing, and brute-force protection",
      "Catalog service covering movie CRUD, categories, ratings, watch history, and watchlists",
      "Go gRPC movie service handling video uploads, parallel FFmpeg transcoding (360p to 4K), HLS streaming, thumbnails, and subtitles",
      "Kafka-based event-driven messaging and Elasticsearch full-text, autocomplete, and faceted search",
      "Redis caching, MinIO S3-compatible object storage, and PostgreSQL persistence",
      "Docker Compose setup with Prometheus and Grafana metrics plus Jaeger distributed tracing",
    ],
    techStack: [
      tech.java,
      tech.springboot,
      tech.go,
      tech.kafka,
      tech.redis,
      tech.elasticsearch,
      tech.postgresql,
      tech.docker,
      tech.jwt,
    ],
    githubLink: "https://github.com/Furkan-Ahmet-Ozdemir/stream-platform",
  },
  {
    name: "Go Book Store API",
    imgSrc: "/projects/go-book-store.png",
    description:
      "A RESTful book store API built with Go, Gin, GORM, and PostgreSQL, structured in clean layers with DTOs, mappers, and a Docker Compose setup.",
    about:
      "A REST API for managing books and authors, written in Go with the Gin web framework and GORM. The codebase is organized into controllers, services, repositories, DTOs, and mappers, with PostgreSQL running alongside the app through Docker Compose.",
    features: [
      "Full CRUD endpoints for books and authors",
      "Layered structure with controllers, services, repositories, DTOs, and mappers",
      "GORM-based persistence backed by PostgreSQL",
      "Structured logging and environment-based configuration",
      "Dockerfile and Docker Compose setup for a one-command local start",
    ],
    techStack: [tech.go, tech.postgresql, tech.docker],
    githubLink: "https://github.com/Furkan-Ahmet-Ozdemir/go-book-store",
  },
  {
    name: "Rent A Car",
    imgSrc: "/projects/rent-a-car.png",
    description:
      "A car rental web application built with Laravel 8, Jetstream, Livewire, and Tailwind CSS, with a public car catalog, reservations, and a full admin panel.",
    about:
      "A car rental platform built on Laravel 8 with Jetstream, Livewire, and Tailwind CSS. Visitors can browse cars by category and view detail pages, authenticated users can make reservations and leave comments, and administrators manage cars, reservations, users, comments, FAQs, messages, and site settings from a dedicated panel.",
    features: [
      "Public car catalog with category pages and detailed car views",
      "Authenticated reservation flow with a user profile and reservation history",
      "Admin panel for managing cars, categories, reservations, users, comments, and FAQs",
      "Admin tools for images, messages, and site settings",
      "Laravel Mix asset pipeline with Tailwind CSS and Alpine.js",
      "MySQL-backed persistence with Eloquent models and migrations",
    ],
    techStack: [
      tech.laravel,
      tech.php,
      tech.livewire,
      tech.mysql,
      tech.tailwindcss,
    ],
    githubLink: "https://github.com/Furkan-Ahmet-Ozdemir/Laravel-Rent-A-Car",
  },
  {
    name: "Spring Vet",
    imgSrc: "/projects/spring-vet.png",
    description:
      "A veterinary clinic web application built with Spring Boot, Spring Data JPA, Thymeleaf, and H2 for managing pet owners and their animals.",
    about:
      "A Spring MVC web application for a veterinary clinic, focused on registering owners and managing their animals. Built with Spring Boot, Spring Data JPA, Thymeleaf, and Bootstrap, it includes search, CRUD flows, and unit tests, and ships with container and CI configuration.",
    features: [
      "Create, update, list, and delete owners and their animals",
      "Search animals by animal name or owner name",
      "Server-rendered UI built with Thymeleaf and Bootstrap",
      "Persistence layer using Spring Data JPA with Hibernate and an H2 database",
      "Unit tests covering the application logic",
      "Dockerfile, Jenkinsfile, and Kubernetes manifests for containerized delivery",
    ],
    techStack: [
      tech.java,
      tech.springboot,
      tech.hibernate,
      tech.thymeleaf,
      tech.maven,
      tech.docker,
      tech.intellij,
    ],
    githubLink: "https://github.com/Furkan-Ahmet-Ozdemir/Spring-vet",
  },
];
