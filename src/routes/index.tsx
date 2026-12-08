import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowUpRight, Gamepad2, Music2, UserRound, CircleDot, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

// Add your photo URL here (or import a photo asset and use its URL).
const PHOTO_URL = "/favicon.PNG";
// Add your résumé PDF URL here.
const RESUME_URL = "/resume.pdf";
// Add your LinkedIn profile URL here.
const LINKEDIN_URL = "https://www.linkedin.com/in/jessica-wu3/";
// Add your personal profile URLs here. Empty links remain inactive.
const SOCIALS = [
  { label: "Email", url: "mailto:your.email@gmail.com" },
  { label: "LinkedIn", url: LINKEDIN_URL },
  { label: "Spotify", url: "https://open.spotify.com/user/jessie_20022?si=3008cd978ae647eb" },
  { label: "Beli", url: "https://beliapp.co/app/geesica" },
  { label: "Twitch", url: "https://www.twitch.tv/geesica" },
];

const NAV = [
  ["Experience", "#experience"],
  ["Hobbies", "#hobbies"],
  ["Playlists", "#playlists"],
  ["Elsewhere", "#elsewhere"],
] as const;
const HOBBIES = [
  {
    name: "Music",
    icon: Music2,
    items: [
      {
        name: "Piano",
        points: ["Nikolaus W. Schimmel Edition 7 ft", "Kawai Baby Grand"],
      },
      {
        name: "Violin",
        points: [],
      },
    ],
  },
  {
    name: "Sports",
    icon: CircleDot,
    items: [
      {
        name: "Tennis",
        points: ["Head Speed MP 2017", "Solinco Hyper-G: Gauge - 16, Tension - 51"],
      },
      {
        name: "Snowboarding",
        points: [
          "Ride Saturday - 2023",
          "Burton Lexa Re:Flex Snowboard Binding - 2025",
          "Salomon Ivy SJ BOA Snowboard Boots - 2024",
          "Smith Altus MIPS Helmet L, Matte Chalk Rose - 2023?",
        ],
      },
    ],
  },
  {
    name: "Games",
    icon: Gamepad2,
    items: [
      {
        name: "Online",
        points: ["moneytype: 182wpm 15s", "Minesweeper.com: 120s expert"],
      },
      {
        name: "PC",
        points: ["Valorant", "Fortnite"],
      },
    ],
  },
];
type Item = {
  name: string;
  role?: string;
  location?: string;
  when?: string;
  points: string[];
  tech?: string;
  link?: string;
};
const EXPERIENCE: Record<"Work" | "Research" | "Projects", Item[]> = {
  Work: [
    {
      name: "Deloitte",
      role: "Software Engineer Consultant",
      location: "Arlington, Virginia",
      when: "Jun 2024 — Present",
      points: [
        "Developed Salesforce CRM portals to automate grant application reviews, supporting the allocation of $78M+ in funding.",
        "Led the re-architecture of a critical reporting portal as engineering SME, redesigning query logic, triggers, and notification workflows to reduce compute resource usage by 75% across five workflow areas.",
        "Architected Salesforce object relationships and led end-to-end development and launch of the Award Funds portal in 3 months, supporting workflows for internal reviewers and external awardees.",
        "Maintained and enhanced an internal staffing platform matching new hires and interns to projects based on skills and qualifications, streamlining resource allocation and project staffing.",
      ],
    },
    {
      name: "Chewy",
      role: "Software Engineer Intern",
      location: "Boston, Massachusetts",
      when: "Jun — Aug 2023",
      points: [
        "Architected a Java-based chaos-testing framework with a configurable fault class hierarchy, defining fault codes and failure probabilities to simulate API failures beyond latency and HTTP status-code errors.",
        "Developed percentage-based API fault injection and replicated request failures using Postman; designed boundary and integration tests and automated Jenkins-driven chaos testing to validate system resilience in production navigation components serving 20M+ users.",
        "Identified and resolved 3 homepage rendering and responsiveness issues across high-traffic header and footer navigation paths, improving frontend reliability and user experience.",
      ],
    },
    {
      name: "Akira Technologies",
      role: "Data Science Intern",
      location: "Washington, DC · Remote",
      when: "Sep 2022 — Dec 2023",
      points: [
        "Engineered Python ETL pipelines integrating 1M+ multi-source healthcare records to analyze COVID-19 and healthcare workforce trends across all 50 U.S. states, with automated data validation and integrity checks.",
        "Improved pipeline observability and data quality by implementing Local Outlier Factor (LOF) anomaly detection, reducing dataset anomalies by 20%; developed scikit-learn predictive models using Linear Regression to forecast COVID-19 and workforce trends.",
        "Researched emerging large language models (LLMs) and their applications to healthcare analytics, evaluating opportunities to enhance future analytical workflows and improve predictive modeling accuracy.",
      ],
    },
    {
      name: "Motorola Solutions",
      role: "Pre-Sales Systems Engineer Intern",
      location: "Chicago, Illinois",
      when: "May — Aug 2022",
      points: [
        "Built four internal tools with JavaScript and Google Apps Script to automate daily tasks.",
        "Consolidated Nitro project data and reported key trends with charts and pivot tables.",
      ],
    },
    {
      name: "Leidos",
      role: "Security Engineer Intern",
      location: "Columbia, Maryland",
      when: "Feb — May 2022",
      points: [
        "Worked with hardware Security Functional Requirements for products.",
        "Tested physical tamper evidence against critical security criteria.",
      ],
    },
    {
      name: "University of Maryland",
      role: "Undergraduate Math Tutor & Community Assistant",
      location: "College Park, Maryland",
      when: "Aug 2021 — Dec 2023",
      points: [
        "Tutored college algebra, pre-calculus, trigonometry, elementary statistics, and probability.",
        "Assisted more than 1,300 residents at community center front desks.",
        "Adapted to urgent situations involving COVID-19 and quarantine housing.",
      ],
    },
  ],
  Research: [
    {
      name: "VisAnatomy: An SVG Chart Corpus with Fine-Grained Semantic Labels",
      link: "https://www.computer.org/csdl/journal/tg/2026/01/11262790/2bNrS6wcrIc",
      role: "Research Assistant · University of Maryland",
      when: "Sep 2023 — May 2024",
      points: [
        "Tested SVG analysis tools to improve accuracy in recognizing and distinguishing data groups.",
        "Added axis and legend pop-ups, bar-chart axis identification, and support for previously unseen chart marks.",
        "Built an interface for SVG elements, chart details, extracted elements, and processing selections.",
        "https://arxiv.org/abs/2410.12268",
      ],
    },
    {
      name: "BALTO",
      link: "https://balto.umd.edu/",
      role: "Research Assistant · University of Maryland",
      when: "Jan 2023 — May 2024",
      points: [
        "Implemented an incentive payment system using Pandas and SQL to calculate user rewards from MariaDB trip data.",
        "Built React and D3.js visualizations of average wait, ride, and transfer times calculated with TrackIntel.",
        "Redesigned the rider interface and added personal travel statistics.",
      ],
    },
  ],
  Projects: [
    {
      name: "PianoType",
      tech: "Next.js · FastAPI · PostgreSQL · TypeScript · Pydantic",
      points: [
        "A keystroke analytics platform  with typed REST contracts to measure typing performance and identify bigram keystroke transition patterns inspired by piano technique.",
      ],
    },
    {
      name: "Evexia",
      tech: "HTML · CSS · JavaScript",
      link: "https://github.com/jessie20022/Evexia",
      points: ["A web app for tracking fitness, weight, sleep, calories, and macronutrients."],
    },
    {
      name: "UMD Grade Data",
      tech: "Python",
      link: "https://jessie20022.github.io/cmsc320finalproject/",
      points: [
        "How does your major affect your average GPA? An analysis of CMSC and KNES course grades at the University of Maryland.",
      ],
    },
    {
      name: "Squirrel.IO",
      tech: "Swift / SwiftUI · Firebase",
      link: "https://github.com/Michael-Amaya/Squirrel.IO",
      points: [
        "A social app for sharing photos of squirrels found on the University of Maryland campus.",
      ],
    },
    // {
    //   name: "PyTracker",
    //   tech: "React · MySQL",
    //   link: "https://jessie20022.github.io/PyTracker/",
    //   points: [
    //     "An early-stage project for tracking sleep hours, reaction times, and related statistics.",
    //   ],
    // },
  ],
};
// Spotify owns the titles and cover art inside each embed; only playlist IDs live here.
const PLAYLISTS = [
  "6vnvhtaLA2vOi2YrOMrXzf",
  "3ti9K2rTghwe9VrZP6eTbt",
  "1xbQujt4ONUhaBZLHH2TNg",
  "1gjb5nsIiXmDvKx60ztln6",
  "1zZLXfNOzj2JgkuDMMeU4q",
  "02EgYNM5jglufmjEmUsAyF",
  "5lt6yMT2A1mEfvOCeoRQCw",
  "5xQkWojwOvBN5XVe7INOY4",
  "1cc0W67000S54if13iAiIE",
  "6islyJ6USBe9sXrRDPwbhy",
  "5RATcyr08kEZMsDx8qblZG",
  "4VdGFnANfKj3oHydqLZdoi",
  "1NdYW902ugwuqWBcCwbxoc",
  "3v1vQutEjhlyrOBXB5XABb",
  "7sTXUjdbJO3TLIBIuuMDee",
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Jessica Wu" },
      {
        name: "description",
        content:
          "Jessica Wu work at Deloitte, engineering experience, University of Maryland research, projects, hobbies, and playlists.",
      },
      { property: "og:title", content: "Jessica Wu" },
      {
        property: "og:description",
        content: "Engineering, data visualization research, personal projects, and music.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Index,
});

function Index() {
  const [group, setGroup] = useState<keyof typeof EXPERIENCE>("Work");
  return (
    <div className="mx-auto max-w-3xl px-6 sm:px-10">
      <header className="sticky top-0 z-20 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-b border-brand/60 bg-background/95 py-5 backdrop-blur-sm">
        <Button asChild variant="link" className="h-auto p-0 font-normal">
          <a href="#top">
            Jessica Wu
            <span className="ml-2 size-1.5 rounded-full bg-brand" aria-hidden="true" />
          </a>
        </Button>
        <nav
          aria-label="Main navigation"
          className="flex w-full justify-between gap-3 sm:w-auto sm:gap-5"
        >
          {NAV.map(([label, href]) => (
            <Button
              key={href}
              asChild
              variant="link"
              className="h-auto p-0 text-xs font-normal text-muted-foreground decoration-brand decoration-2 underline-offset-4"
            >
              <a href={href}>{label}</a>
            </Button>
          ))}
        </nav>
      </header>
      <main id="top" className="scroll-mt-32">
        <section className="flex items-start justify-between gap-6 pb-16 pt-12 sm:pt-16">
          <div className="min-w-0">
            <h1 className="text-4xl font-medium leading-tight sm:text-5xl">
              <span className="underline decoration-brand/70 decoration-4 underline-offset-8">
                Jessica Wu
              </span>
            </h1>
            <p className="mt-4 text-base">Software engineer at Deloitte.</p>
            <p className="mt-3 max-w-md text-sm leading-7 text-muted-foreground">
              My work spans software engineering, data pipelines, and visualization research.
              Previously at Chewy and the University of Maryland.
            </p>
            {RESUME_URL && (
              <Button asChild variant="link" className="mt-5 h-auto p-0 text-sm">
                <a href={RESUME_URL} target="_blank" rel="noreferrer">
                  Resume <ArrowUpRight />
                </a>
              </Button>
            )}
          </div>
          {/* Photo space is reserved; set PHOTO_URL above to replace the icon. */}
          <div className="mt-1 grid size-20 shrink-0 place-items-center overflow-hidden rounded-md bg-brand/25 ring-1 ring-brand/60 sm:size-28">
            {PHOTO_URL ? (
              <img src={PHOTO_URL} alt="Jessica Wu" className="size-full object-cover" />
            ) : (
              <UserRound className="size-7 text-muted-foreground/40" aria-hidden="true" />
            )}
          </div>
        </section>
        <section id="experience" className="scroll-mt-32 border-t border-brand/70 pb-16 pt-8">
          <div className="flex flex-wrap items-center justify-between gap-5">
            <h2 className="border-l-2 border-brand pl-3 text-lg font-medium">Experience</h2>
            <div role="tablist" aria-label="Experience categories" className="flex gap-5">
              {(["Work", "Research", "Projects"] as const).map((tab) => (
                <Button
                  key={tab}
                  variant="link"
                  role="tab"
                  id={`tab-${tab}`}
                  aria-controls="experience-panel"
                  aria-selected={group === tab}
                  onClick={() => setGroup(tab)}
                  className={`h-8 rounded-none border-b-2 p-0 text-sm font-normal no-underline hover:no-underline ${group === tab ? "border-brand text-foreground" : "border-transparent text-muted-foreground"}`}
                >
                  {tab}
                </Button>
              ))}
            </div>
          </div>
          <div
            id="experience-panel"
            role="tabpanel"
            aria-labelledby={`tab-${group}`}
            className="mt-6 divide-y divide-border"
          >
            {EXPERIENCE[group].map((item) => (
              <article key={item.name} className="py-5">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="text-sm font-medium">
                    {item.link ? (
                      <Button asChild variant="link" className="h-auto p-0 text-sm">
                        <a href={item.link} target="_blank" rel="noreferrer">
                          {item.name}
                          <ArrowUpRight className="size-3" />
                        </a>
                      </Button>
                    ) : (
                      item.name
                    )}
                  </h3>
                  {item.when && <span className="text-xs text-muted-foreground">{item.when}</span>}
                </div>
                {item.role && <p className="mt-1 text-sm text-muted-foreground">{item.role}</p>}
                {item.location && (
                  <p className="mt-1 text-xs text-muted-foreground">{item.location}</p>
                )}
                {item.points.length > 0 &&
                  (group === "Projects" ? (
                    <p className="mt-3 text-sm leading-6 text-muted-foreground">{item.points[0]}</p>
                  ) : (
                    <details className="mt-3 text-sm text-muted-foreground">
                      <summary className="w-fit cursor-pointer text-xs transition-colors hover:text-foreground">
                        Details
                      </summary>
                      <ul className="mt-3 list-disc space-y-2 pl-4 leading-6">
                        {item.points.map((point) => (
                          <li key={point}>{point}</li>
                        ))}
                      </ul>
                    </details>
                  ))}
                {item.tech && <p className="mt-3 text-xs text-muted-foreground">{item.tech}</p>}
              </article>
            ))}
          </div>
        </section>
        <section id="hobbies" className="scroll-mt-32 border-t border-brand/70 pb-16 pt-8">
          <h2 className="border-l-2 border-brand pl-3 text-lg font-medium">Off the clock</h2>
          <div className="mt-7 grid gap-7 sm:grid-cols-3 sm:gap-6">
            {HOBBIES.map(({ name, icon: Icon, items }) => (
              <div key={name} className="flex items-start gap-3 sm:block">
                {/* Category icon */}
                <span className="grid size-9 shrink-0 place-items-center rounded-md bg-brand/30">
                  <Icon className="size-4 text-brand-foreground" aria-hidden="true" />
                </span>

                <div className="sm:mt-3 min-w-0">
                  {/* Category name */}
                  <h3 className="text-sm font-medium">{name}</h3>

                  {/* Individual hobbies */}
                  <div className="mt-2 space-y-2">
                    {items.map((item) => (
                      <details key={item.name} className="group text-sm">
                        {/* Clickable hobby name and arrow */}
                        <summary className="flex w-fit cursor-pointer list-none items-center gap-1 text-muted-foreground transition-colors hover:text-foreground [&::-webkit-details-marker]:hidden">
                          <ChevronRight className="size-3 shrink-0 transition-transform duration-200 group-open:rotate-90" />
                          <span>{item.name}</span>
                        </summary>

                        {/* Expanded details */}
                        <ul className="ml-4 mt-2 list-disc space-y-1.5 pl-3 text-xs leading-5 text-muted-foreground">
                          {item.points.map((point, index) => (
                            <li key={index}>{point}</li>
                          ))}
                        </ul>
                      </details>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
        <section id="playlists" className="scroll-mt-32 border-t border-brand/70 pb-16 pt-8">
          <Carousel opts={{ align: "start", loop: true }} aria-label="Spotify playlists">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="border-l-2 border-brand pl-3 text-lg font-medium">On repeat</h2>
                <p className="mt-2 text-sm text-muted-foreground">A little of everything.</p>
              </div>
              <div className="flex gap-1">
                <CarouselPrevious
                  variant="ghost"
                  className="static translate-y-0 rounded-md hover:bg-brand/30"
                  title="Previous playlists"
                />
                <CarouselNext
                  variant="ghost"
                  className="static translate-y-0 rounded-md hover:bg-brand/30"
                  title="Next playlists"
                />
              </div>
            </div>
            <CarouselContent>
              {PLAYLISTS.map((id, index) => (
                <CarouselItem key={id} className="basis-full sm:basis-1/2">
                  <iframe
                    src={`https://open.spotify.com/embed/playlist/${id}?utm_source=generator`}
                    title={`Spotify playlist ${index + 1}`}
                    width="100%"
                    height="152"
                    loading="lazy"
                    allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                    className="block rounded-lg border-0 bg-muted"
                  />
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
        </section>
      </main>
      <footer id="elsewhere" className="scroll-mt-32 border-t border-brand/70 pb-10 pt-7">
        <div className="flex flex-wrap items-center justify-between gap-5">
          <h2 className="border-l-2 border-brand pl-3 text-lg font-medium">Elsewhere</h2>
          <div className="flex flex-wrap gap-5">
            {SOCIALS.map(({ label, url }) =>
              url ? (
                <Button
                  key={label}
                  asChild
                  variant="link"
                  className="h-auto p-0 text-xs font-normal text-muted-foreground"
                >
                  <a
                    href={url}
                    target={url.startsWith("mailto:") ? undefined : "_blank"}
                    rel="noreferrer"
                  >
                    {label}
                    <ArrowUpRight className="size-3" />
                  </a>
                </Button>
              ) : (
                <Button
                  key={label}
                  variant="link"
                  disabled
                  className="h-auto p-0 text-xs font-normal text-muted-foreground"
                  title={`${label} profile not added yet`}
                >
                  {label}
                </Button>
              ),
            )}
          </div>
        </div>
        <p className="mt-9 text-xs text-muted-foreground">© 2026 Jessica Wu</p>
      </footer>
    </div>
  );
}
