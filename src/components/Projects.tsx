import { useState } from "react";
import type { LucideIcon } from "lucide-react";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import {
  Archive,
  Beer,
  Briefcase,
  ChefHat,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Film,
  Gamepad2,
  Github,
  Mic,
  Newspaper,
  UtensilsCrossed,
} from "lucide-react";

const GITHUB = "https://github.com/JoshHeeZY";

type FeaturedProject = {
  title: string;
  description: string;
  tags: string[];
  icon: LucideIcon;
  gradient: string;
  githubUrl: string;
  liveUrl?: string;
  status?: string;
};

type ArchivedProject = {
  title: string;
  description: string;
  tags: string[];
  githubUrl?: string;
};

const featuredProjects: FeaturedProject[] = [
  {
    title: "Last Orders",
    description:
      "A 2D comedy beat 'em up made in Unity 6. It's closing time at the roughest pub in town and you're the bouncer. Features a 3-hit combo system with input buffering, hit-stop and screen shake, data-driven weapons, and enemy AI that telegraphs its attacks.",
    tags: ["Unity 6", "C#", "2D", "ScriptableObjects"],
    icon: Beer,
    gradient: "linear-gradient(135deg, #78350f 0%, #d97706 100%)",
    githubUrl: `${GITHUB}/last-orders`,
    status: "In Development",
  },
  {
    title: "JobPilot",
    description:
      "A job application tracker built with Laravel and Livewire. Sign in and manage every application from a kanban board, with authentication via Laravel Breeze and tests written in Pest.",
    tags: ["Laravel", "PHP", "Livewire", "Pest"],
    icon: Briefcase,
    gradient: "linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%)",
    githubUrl: `${GITHUB}/jobpilot`,
  },
  {
    title: "MeetScribe",
    description:
      "An AI meeting transcription and summarisation tool. A Chrome/Edge extension captures Teams and Zoom tab audio, streams it over WebSockets to a Node.js backend for real-time Whisper transcription, then produces key points, action items and decisions in one click.",
    tags: ["Browser Extension", "Node.js", "WebSockets", "Whisper", "LLMs"],
    icon: Mic,
    gradient: "linear-gradient(135deg, #4c1d95 0%, #a855f7 100%)",
    githubUrl: `${GITHUB}/Meet-Scribe`,
  },
  {
    title: "Family Meal Planner",
    description:
      "A 7-day lunch and dinner planner for a family of eight, focused on Cantonese, Teochew and Vietnamese cooking. Includes meal pages, prep-day checklists, a merged weekly grocery list, and installs to a phone as a PWA.",
    tags: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS", "PWA"],
    icon: UtensilsCrossed,
    gradient: "linear-gradient(135deg, #065f46 0%, #10b981 100%)",
    githubUrl: `${GITHUB}/family-meal-planner`,
  },
  {
    title: "Theatre of Pain",
    description:
      "An unofficial Manchester United fan blog built with Astro. Markdown-powered posts with match-report scoreboards, categories, tags, RSS, and a 'Pain-o-Meter' mood rating on every post.",
    tags: ["Astro", "Markdown", "Static Site", "RSS"],
    icon: Newspaper,
    gradient: "linear-gradient(135deg, #7f1d1d 0%, #dc2626 100%)",
    githubUrl: `${GITHUB}/theatre-of-pain`,
  },
  {
    title: "Momentum",
    description:
      "A physics-based 2D platformer in Unity with pushable crates, springs, swinging ropes and conveyor belts. Built around a player state machine, an event-driven architecture, ScriptableObject configs and object pooling.",
    tags: ["Unity", "C#", "Physics", "Design Patterns"],
    icon: Gamepad2,
    gradient: "linear-gradient(135deg, #0f172a 0%, #0ea5e9 100%)",
    githubUrl: `${GITHUB}/pixel-run`,
  },
  {
    title: "CookBook",
    description:
      "An Android recipe app built with Kotlin and Jetpack Compose. Browse, view and add recipes with prep time and difficulty, and attach a photo from the gallery or camera. Material 3 UI with an MVVM architecture.",
    tags: ["Kotlin", "Jetpack Compose", "Material 3", "MVVM"],
    icon: ChefHat,
    gradient: "linear-gradient(135deg, #9a3412 0%, #f97316 100%)",
    githubUrl: `${GITHUB}/CookBook`,
  },
  {
    title: "StreamVerse",
    description:
      "A Netflix-inspired streaming UI built with plain HTML, CSS and JavaScript. Auto-rotating hero banner, horizontal carousels, detail modals, a built-in video player, live search, and a 'My List' saved to localStorage.",
    tags: ["HTML", "CSS", "JavaScript", "Responsive"],
    icon: Film,
    gradient: "linear-gradient(135deg, #000000 0%, #b91c1c 100%)",
    githubUrl: `${GITHUB}/Netflix-Clone`,
  },
];

const archivedProjects: ArchivedProject[] = [
  {
    title: "ChefMate",
    description:
      "A recipe web app built with Next.js, Prisma and PostgreSQL for browsing, searching and saving recipes.",
    tags: ["Next.js", "TypeScript", "Prisma", "PostgreSQL"],
    githubUrl: `${GITHUB}/ChefMate`,
  },
  {
    title: "NetflixClone (v1)",
    description:
      "My first Netflix-style streaming clone with authentication and video browsing, since rebuilt as StreamVerse.",
    tags: ["TypeScript", "React", "API Integration"],
    githubUrl: `${GITHUB}/NetflixClone`,
  },
  {
    title: "3D Fighting Game",
    description:
      "A 3D fighting game in Unity with custom shaders, physics-based combat and character animations.",
    tags: ["Unity", "C#", "ShaderLab", "3D"],
    githubUrl: `${GITHUB}/3d-fighting-game`,
  },
  {
    title: "Morning Summariser",
    description:
      "An app that curates and summarises morning news and updates.",
    tags: ["Next.js", "TypeScript", "Automation"],
    githubUrl: `${GITHUB}/Morning-Summariser`,
  },
  {
    title: "Premier League Statistics",
    description:
      "Data analysis and visualisation of the Premier League 2024-2025 season, with player and team insights.",
    tags: ["Data Analysis", "Visualization", "Sports"],
    githubUrl: `${GITHUB}/Premier-League-2024-2025-Statistics`,
  },
  {
    title: "Card Game",
    description:
      "A strategy card game prototype built in Unity with animated card interactions.",
    tags: ["Unity", "C#", "Game Design"],
    githubUrl: `${GITHUB}/Card-Game`,
  },
  {
    title: "Blog",
    description:
      "A full-stack blogging platform on the MERN stack (MongoDB, Express, React, Node.js).",
    tags: ["MongoDB", "Express", "React", "Node.js"],
  },
];

export function Projects() {
  const [showArchive, setShowArchive] = useState(false);

  return (
    <section id="projects" className="py-20 px-4 bg-slate-50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl mb-4">Featured Projects</h2>
          <p className="text-lg text-slate-600">A selection of my recent work</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {featuredProjects.map((project) => {
            const Icon = project.icon;
            return (
              <Card
                key={project.title}
                className="overflow-hidden hover:shadow-xl transition-shadow"
              >
                <div
                  className="aspect-video overflow-hidden flex items-center justify-center text-white"
                  style={{ background: project.gradient }}
                >
                  <div className="flex flex-col items-center gap-3 hover:scale-105 transition-transform duration-300">
                    <Icon size={64} strokeWidth={1.5} />
                    <span className="text-2xl tracking-tight">{project.title}</span>
                  </div>
                </div>
                <div className="p-6 space-y-4">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-2xl">{project.title}</h3>
                    {project.status && (
                      <Badge
                        variant="outline"
                        className="bg-blue-50 text-blue-700 border-blue-200"
                      >
                        {project.status}
                      </Badge>
                    )}
                  </div>
                  <p className="text-slate-600">{project.description}</p>

                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <Badge key={tag} variant="secondary">
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex gap-3 pt-2">
                    {project.liveUrl && (
                      <Button variant="default" size="sm" asChild>
                        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="mr-2" size={16} />
                          Live Demo
                        </a>
                      </Button>
                    )}
                    <Button variant="outline" size="sm" asChild>
                      <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                        <Github className="mr-2" size={16} />
                        Code
                      </a>
                    </Button>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        <div id="archive" className="pt-12">
          <div className="text-center space-y-4">
            <h3 className="text-2xl md:text-2xl">Archive</h3>
            <p className="text-slate-600">
              Earlier projects I've built along the way.
            </p>
            <Button
              variant="outline"
              onClick={() => setShowArchive((v) => !v)}
              aria-expanded={showArchive}
              aria-controls="archive-list"
            >
              <Archive className="mr-2" size={16} />
              {showArchive
                ? "Hide archived projects"
                : `Show archived projects (${archivedProjects.length})`}
              {showArchive ? (
                <ChevronUp size={16} style={{ marginLeft: 8 }} />
              ) : (
                <ChevronDown size={16} style={{ marginLeft: 8 }} />
              )}
            </Button>
          </div>

          {showArchive && (
            <div id="archive-list" className="grid md:grid-cols-3 gap-6 pt-6">
              {archivedProjects.map((project) => (
                <Card
                  key={project.title}
                  className="p-6 hover:shadow-lg transition-shadow"
                  style={{ gap: 12 }}
                >
                  <h4 className="text-xl">{project.title}</h4>
                  <p className="text-sm text-slate-600">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <Badge key={tag} variant="secondary">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  {project.githubUrl && (
                    <Button variant="outline" size="sm" className="w-fit" asChild>
                      <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                        <Github className="mr-2" size={16} />
                        Code
                      </a>
                    </Button>
                  )}
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
