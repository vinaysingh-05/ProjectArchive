import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowUpRight,
  ChevronRight,
  Download,
  Github,
  Linkedin,
  Mail,
  Menu,
  Plus,
  Search,
  X,
} from "lucide-react";
import {
  ARCHIVE_CATEGORIES,
  ARCHIVE_SUBCATEGORIES,
  ARCHIVE_SUBSUBCATEGORIES,
  CANONICAL_CATEGORIES,
  PROJECTS,
  UNIQUE_TECHNOLOGIES,
  getLatestShelfProjects,
  matchesArchiveHierarchy,
  sortWithNewFirst,
  type ArchiveCategory,
  type Project,
  type ProjectStatus,
} from "./data/projects";
import { StoreShelf } from "./components/StoreShelf";
import { ProjectDetailModal, StatusPill } from "./components/ProjectDetailModal";
import { ProjectClockWidget } from "./components/ProjectClockWidget";

type SortOption = "featured" | "newest" | "az";

const INITIAL_ARCHIVE_COUNT = 9;
const LOAD_MORE_STEP = 12;

const PERSONAL = {
  name: "Vinay Kumar",
  role: "AI / ML Engineer in the Making",
  location: "Delhi, India",
  email: "vk8964210@gmail.com",
  github: "https://github.com/vinaysingh-05",
  linkedin: "https://www.linkedin.com/in/vinay-kumar0805/",
  portfolioUrl: "https://vinaysingh-05.github.io/portfolio/",
  resumePath: "/Resume.pdf",
  resumeFilename: "Vinay-Kumar-Resume.pdf",
};

const CATEGORY_STRIP: Array<{
  id: ArchiveCategory;
  label: string;
  thumbnail: string;
  targetSection?: string;
}> = [
  { id: "All Projects", label: "All Projects", thumbnail: "/project.png", targetSection: "archive" },
  { id: "Deep Learning", label: "Deep Learning", thumbnail: "/navbar assets/deep learning.webp", targetSection: "ml-dl" },
  { id: "Machine Learning", label: "Machine Learning", thumbnail: "/navbar assets/machine learning.jpg", targetSection: "ml-dl" },
  { id: "Applied AI", label: "Applied AI", thumbnail: "/navbar assets/appied ai.jpg", targetSection: "applied-ai" },
  { id: "Automation", label: "Automation", thumbnail: "/navbar assets/automation.jpg", targetSection: "automation-web" },
  { id: "Web & Mobile", label: "Web & Mobile", thumbnail: "/navbar assets/web and app.jpg", targetSection: "web-mobile" },
  { id: "Experiments", label: "Experiments", thumbnail: "/navbar assets/archeive.jpg", targetSection: "archive" },
];

const LATEST_CARD_THEMES: Record<string, { bg: string; dark?: boolean }> = {
  "pawvision-ai": { bg: "bg-[#E6F1FD]" },
  "imagenet-vision": { bg: "bg-[#EFEAFB]" },
  "house-price-prediction": { bg: "bg-[#E6F3EC]" },
  "deep-sentinel": { bg: "bg-[#FCECE8]" },
  "polyglot-proxy-agent": { bg: "bg-[#1D1D1F]", dark: true },
  "climate-guardian-ai": { bg: "bg-[#EEF2F6]" },
  "interview-ai": { bg: "bg-[#E8F4FA]" },
  "ai-startup-studio": { bg: "bg-[#FDF3E7]" },
  "facevision-ai": { bg: "bg-[#EEF0FB]" },
  "bookverse-hybrid-recommender": { bg: "bg-[#E7F4EC]" },
};

const FALLBACK_EDITORIAL_THEMES = [
  { bg: "bg-[#E6F1FD]" },
  { bg: "bg-[#EFEAFB]" },
  { bg: "bg-[#E6F3EC]" },
  { bg: "bg-[#FCECE8]" },
  { bg: "bg-[#FDF3E7]" },
];

const TECH_DOT_COLORS = ["bg-[#1D1D1F]", "bg-[#0066CC]", "bg-[#86868B]", "bg-[#16803C]"];

function TechOverflowRow({ technologies }: { technologies: string[] }) {
  const [expanded, setExpanded] = useState(false);
  const limit = 3;
  const hasOverflow = technologies.length > limit;
  const visible = expanded ? technologies : technologies.slice(0, limit);

  return (
    <div className="flex flex-wrap items-center gap-1.5">
      {visible.map((tech) => (
        <span
          key={tech}
          className="rounded-full bg-[#F5F5F7] px-2.5 py-0.5 text-[11px] font-medium text-[#1D1D1F]"
        >
          {tech}
        </span>
      ))}
      {hasOverflow && (
        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
          className="rounded-full border border-[#E5E7EB] bg-white px-2.5 py-0.5 text-[11px] font-medium text-[#0066CC] hover:border-[#0066CC]"
        >
          {expanded ? "Less" : `+${technologies.length - limit} more`}
        </button>
      )}
    </div>
  );
}

/** Tall tinted editorial card matching "The latest." Apple Store cards */
function LatestEditorialCard({
  project,
  index = 0,
  onInspect,
}: {
  project: Project;
  index?: number;
  onInspect: (p: Project) => void;
}) {
  const theme =
    LATEST_CARD_THEMES[project.id] ??
    FALLBACK_EDITORIAL_THEMES[index % FALLBACK_EDITORIAL_THEMES.length];
  const isDark = Boolean(theme.dark);

  return (
    <article
      className={`hover-red-wash group relative flex h-[450px] w-[310px] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-[18px] border border-[#E5E7EB]/80 p-6 shadow-[0_4px_20px_rgba(0,0,0,0.05)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:border-[#FF3B30]/35 hover:shadow-[0_14px_34px_rgba(255,59,48,0.12)] sm:h-[470px] sm:w-[370px] sm:p-7 ${theme.bg}`}
    >
      <div>
        <div
          className={`text-[11px] font-semibold uppercase tracking-[0.04em] ${
            isDark ? "text-white/70" : "text-[#86868B]"
          }`}
        >
          {project.category} · {project.type}
        </div>
        <h3
          className={`mt-1.5 text-[24px] font-semibold leading-[1.18] tracking-[-0.015em] sm:text-[26px] ${
            isDark ? "text-white" : "text-[#1D1D1F]"
          }`}
          style={{ fontFamily: "var(--font-display)" }}
        >
          {project.title}
        </h3>
        <p
          className={`mt-2 line-clamp-2 text-[14px] leading-[1.45] ${
            isDark ? "text-white/80" : "text-[#424245]"
          }`}
        >
          {project.description}
        </p>

        <div className="mt-3 flex flex-wrap items-center gap-3 text-[13px] font-medium">
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-0.5 hover:underline ${
                isDark ? "text-[#66B2FF]" : "text-[#0066CC]"
              }`}
            >
              <span>Live demo</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-1 hover:underline ${
                isDark ? "text-white/90" : "text-[#1D1D1F]"
              }`}
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>

      <div className="relative mt-4 overflow-hidden rounded-xl border border-black/10 bg-white">
        <div className="aspect-[16/10] w-full overflow-hidden">
          <img
            src={project.thumbnail}
            alt={`${project.title} preview`}
            className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
            loading="lazy"
          />
        </div>
      </div>

      <button
        type="button"
        onClick={() => onInspect(project)}
        aria-label={`View details for ${project.title}`}
        className={`absolute bottom-5 right-5 inline-flex h-9 w-9 items-center justify-center rounded-full shadow-sm transition-all duration-200 ease-out hover:scale-110 active:scale-95 ${
          isDark
            ? "bg-white text-[#1D1D1F] hover:bg-[#F5F5F7]"
            : "bg-[#1D1D1F] text-white hover:bg-[#333336]"
        }`}
      >
        <Plus className="h-4 w-4 transition-transform duration-200 group-hover:rotate-90" aria-hidden="true" />
      </button>
    </article>
  );
}

/** Crisp white product-style shelf card matching Apple Store shelves 2-5 */
function StoreProjectCard({
  project,
  onInspect,
}: {
  project: Project;
  onInspect: (p: Project) => void;
}) {
  return (
    <article className="hover-red-wash group relative flex w-[285px] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-[18px] border border-[#E5E7EB]/90 bg-white p-5 shadow-[0_4px_18px_rgba(0,0,0,0.04)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:border-[#FF3B30]/35 hover:shadow-[0_14px_32px_rgba(255,59,48,0.11)] sm:w-[308px] sm:p-6">
      <div>
        <div className="aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#E5E7EB] bg-[#F5F5F7]">
          <img
            src={project.thumbnail}
            alt={`${project.title} preview`}
            className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
            loading="lazy"
          />
        </div>

        {/* Minimal tech indicator dots matching Apple Store product swatch dots */}
        <div className="mt-4 flex items-center justify-center gap-1.5" aria-hidden="true">
          {project.technologies.slice(0, 4).map((tech, idx) => (
            <span
              key={tech}
              title={tech}
              className={`h-2 w-2 rounded-full ${
                TECH_DOT_COLORS[idx % TECH_DOT_COLORS.length]
              }`}
            />
          ))}
        </div>

        <div className="mt-3 flex items-center justify-between gap-2">
          <span className="text-[11px] font-semibold text-[#B64400]">
            {project.type}
          </span>
          <StatusPill status={project.status} />
        </div>

        <h3
          className="mt-1.5 text-[17px] font-semibold leading-[1.3] text-[#1D1D1F]"
          style={{ fontFamily: "var(--font-display)" }}
        >
          {project.title}
        </h3>

        <p className="mt-1.5 line-clamp-2 text-[13px] leading-[1.45] text-[#86868B]">
          {project.description}
        </p>
      </div>

      <div className="mt-4 space-y-3">
        <TechOverflowRow technologies={project.technologies} />

        <div className="flex items-center justify-between border-t border-[#E5E7EB] pt-3">
          <div className="flex items-center gap-3.5 text-[13px] font-medium">
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-0.5 text-[#0066CC] hover:underline"
              >
                <span>Demo</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-0.5 text-[#1D1D1F] hover:text-[#0066CC]"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
          </div>

          <button
            type="button"
            onClick={() => onInspect(project)}
            aria-label={`Inspect ${project.title}`}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#F5F5F7] text-[#1D1D1F] transition-all duration-200 ease-out hover:scale-110 hover:bg-[#1D1D1F] hover:text-white active:scale-95"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}

/** Lead promo card inside mixed shelves (matching red AirTag / blue Case / dark Home cards) */
function ShelfIntroCard({
  eyebrow,
  title,
  description,
  bgClass,
  dark = false,
  thumbnail,
  onClick,
}: {
  eyebrow: string;
  title: string;
  description: string;
  bgClass: string;
  dark?: boolean;
  thumbnail: string;
  onClick: () => void;
}) {
  return (
    <article
      className={`hover-red-wash group relative flex w-[285px] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-[18px] p-6 shadow-[0_4px_20px_rgba(0,0,0,0.06)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:shadow-[0_14px_34px_rgba(255,59,48,0.12)] sm:w-[320px] sm:p-7 ${bgClass}`}
    >
      <div>
        <div
          className={`text-[11px] font-semibold uppercase tracking-[0.04em] ${
            dark ? "text-white/75" : "text-[#86868B]"
          }`}
        >
          {eyebrow}
        </div>
        <h3
          className={`mt-1.5 text-[24px] font-semibold leading-[1.2] tracking-[-0.015em] ${
            dark ? "text-white" : "text-[#1D1D1F]"
          }`}
          style={{ fontFamily: "var(--font-display)" }}
        >
          {title}
        </h3>
        <p
          className={`mt-2 text-[14px] leading-[1.45] ${
            dark ? "text-white/80" : "text-[#424245]"
          }`}
        >
          {description}
        </p>
      </div>

      <div className="mt-5 overflow-hidden rounded-xl border border-black/10 bg-white">
        <div className="aspect-[16/10] w-full overflow-hidden">
          <img
            src={thumbnail}
            alt={title}
            className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
            loading="lazy"
          />
        </div>
      </div>

      <button
        type="button"
        onClick={onClick}
        aria-label={`Filter archive by ${eyebrow}`}
        className={`group/btn mt-4 inline-flex items-center gap-1 self-start text-[13px] font-medium hover:underline ${
          dark ? "text-white" : "text-[#0066CC]"
        }`}
      >
        <span>Filter in archive</span>
        <ChevronRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5" aria-hidden="true" />
      </button>
    </article>
  );
}

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<ArchiveCategory>("All Projects");
  const [activeSubFilter, setActiveSubFilter] = useState<string>("All");
  const [activeSubSubFilter, setActiveSubSubFilter] = useState<string>("All");
  const [activeStatus, setActiveStatus] = useState<"All" | ProjectStatus>("All");
  const [activeTech, setActiveTech] = useState<string>("All");
  const [sortBy, setSortBy] = useState<SortOption>("featured");
  const [visibleCount, setVisibleCount] = useState(INITIAL_ARCHIVE_COUNT);
  const [portfolioSrcDoc, setPortfolioSrcDoc] = useState<string | null>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Fetch live personal portfolio and force light theme inside preview regardless of OS dark preference
  useEffect(() => {
    let cancelled = false;
    fetch(PERSONAL.portfolioUrl)
      .then((res) => (res.ok ? res.text() : Promise.reject(new Error("Failed"))))
      .then((html) => {
        if (cancelled) return;
        const patched = html
          .replace("<head>", '<head><base href="https://vinaysingh-05.github.io/portfolio/" />')
          .replace(
            "const isDark = saved === 'dark' || (saved === null && prefersDark);",
            "const isDark = false;"
          );
        setPortfolioSrcDoc(patched);
      })
      .catch(() => {
        // Fallback to direct URL if offline
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const featuredProjects = useMemo(
    () => PROJECTS.filter((p) => p.featured),
    []
  );

  const latestProjects = useMemo(() => getLatestShelfProjects(PROJECTS), []);

  const mlAndDlProjects = useMemo(
    () =>
      sortWithNewFirst(
        PROJECTS.filter(
          (p) =>
            p.category === "Deep Learning" || p.category === "Machine Learning"
        )
      ),
    []
  );

  const appliedAiProjects = useMemo(
    () => sortWithNewFirst(PROJECTS.filter((p) => p.category === "Applied AI")),
    []
  );

  const automationProjects = useMemo(
    () => sortWithNewFirst(PROJECTS.filter((p) => p.category === "Automation")),
    []
  );

  const webMobileProjects = useMemo(
    () => sortWithNewFirst(PROJECTS.filter((p) => p.category === "Web & Mobile")),
    []
  );

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const cat of ARCHIVE_CATEGORIES) {
      counts[cat] = PROJECTS.filter((p) =>
        matchesArchiveHierarchy(p, cat, "All", "All")
      ).length;
    }
    return counts;
  }, []);

  const subCategoriesForActive = useMemo(
    () => ARCHIVE_SUBCATEGORIES[activeCategory] ?? [],
    [activeCategory]
  );

  const subSubCategoriesForActive = useMemo(
    () => ARCHIVE_SUBSUBCATEGORIES[activeSubFilter] ?? [],
    [activeSubFilter]
  );

  const isFiltered =
    query.trim() !== "" ||
    activeCategory !== "All Projects" ||
    activeSubFilter !== "All" ||
    activeSubSubFilter !== "All" ||
    activeStatus !== "All" ||
    activeTech !== "All";

  const filteredProjects = useMemo(() => {
    const q = query.trim().toLowerCase();

    const matched = PROJECTS.filter((project) => {
      const matchesQuery =
        !q ||
        project.title.toLowerCase().includes(q) ||
        project.description.toLowerCase().includes(q) ||
        project.category.toLowerCase().includes(q) ||
        project.type.toLowerCase().includes(q) ||
        project.technologies.some((t) => t.toLowerCase().includes(q));

      const matchesHierarchy = matchesArchiveHierarchy(
        project,
        activeCategory,
        activeSubFilter,
        activeSubSubFilter
      );

      const matchesStatus =
        activeStatus === "All" || project.status === activeStatus;

      const matchesTech =
        activeTech === "All" || project.technologies.includes(activeTech);

      return matchesQuery && matchesHierarchy && matchesStatus && matchesTech;
    });

    return [...matched].sort((a, b) => {
      if (sortBy === "az") return a.title.localeCompare(b.title);
      if (sortBy === "newest") return b.order - a.order;
      if (a.featured !== b.featured) return a.featured ? -1 : 1;
      return a.order - b.order;
    });
  }, [
    query,
    activeCategory,
    activeSubFilter,
    activeSubSubFilter,
    activeStatus,
    activeTech,
    sortBy,
  ]);

  const displayedProjects = isFiltered
    ? filteredProjects
    : filteredProjects.slice(0, visibleCount);
  const remainingCount = Math.max(0, filteredProjects.length - displayedProjects.length);

  const resetFilters = () => {
    setQuery("");
    setActiveCategory("All Projects");
    setActiveSubFilter("All");
    setActiveSubSubFilter("All");
    setActiveStatus("All");
    setActiveTech("All");
    setSortBy("featured");
    setVisibleCount(INITIAL_ARCHIVE_COUNT);
  };

  const filterArchiveAndScroll = (category: ArchiveCategory) => {
    setActiveCategory(category);
    setActiveSubFilter("All");
    setActiveSubSubFilter("All");
    setActiveStatus("All");
    setActiveTech("All");
    setVisibleCount(INITIAL_ARCHIVE_COUNT);
    document.getElementById("archive")?.scrollIntoView({ behavior: "smooth" });
  };

  const focusArchiveSearch = () => {
    document.getElementById("archive")?.scrollIntoView({ behavior: "smooth" });
    window.setTimeout(() => searchInputRef.current?.focus(), 350);
  };

  const navLinks = [
    { label: "Featured", href: "#featured" },
    { label: "Latest", href: "#work" },
    { label: "ML & DL", href: "#ml-dl" },
    { label: "Applied AI", href: "#applied-ai" },
    { label: "Automation", href: "#automation-web" },
    { label: "Web & Mobile", href: "#web-mobile" },
    { label: "Skills", href: "#skills" },
    { label: "About", href: "#about" },
    { label: "Archive", href: "#archive" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <div className="relative min-h-screen bg-[#F5F5F7] text-[#1D1D1F]">
      {/* Continuous looping background video across the entire page while preserving Apple light aesthetic */}
      <video
        src="/motionsites-background-d8b9a42e.mp4"
        autoPlay
        muted
        loop
        playsInline
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 h-full w-full object-cover opacity-30"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 bg-[#F5F5F7]/72"
      />

      <div className="relative z-10">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#1D1D1F] focus:px-4 focus:py-2 focus:text-[13px] focus:text-white"
      >
        Skip to main content
      </a>

      {/* 1. Apple Global Navigation Bar */}
      <header className="sticky top-0 z-40 border-b border-[#E5E7EB]/80 bg-[#F5F5F7]/85 backdrop-blur-md">
        <div className="mx-auto flex h-[44px] max-w-[1200px] items-center justify-between px-5 sm:px-8">
          <a
            href="#top"
            className="text-[14px] font-semibold tracking-[-0.01em] text-[#1D1D1F]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {PERSONAL.name}
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-5 lg:flex">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-[12px] font-normal text-[#1D1D1F]/80 transition-colors hover:text-[#1D1D1F]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={focusArchiveSearch}
              aria-label="Search projects"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[#1D1D1F]/80 transition-colors hover:bg-black/5 hover:text-[#1D1D1F]"
            >
              <Search className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <a
              href={PERSONAL.resumePath}
              download={PERSONAL.resumeFilename}
              className="hidden items-center gap-1 rounded-full border border-[#E5E7EB] bg-white px-3 py-1 text-[12px] font-medium text-[#1D1D1F] transition-colors hover:border-[#86868B] sm:inline-flex"
            >
              <Download className="h-3 w-3" aria-hidden="true" />
              <span>Resume</span>
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[#1D1D1F] lg:hidden"
            >
              {mobileMenuOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav
            id="mobile-nav"
            aria-label="Mobile"
            className="border-t border-[#E5E7EB] bg-[#F5F5F7] px-5 py-4 lg:hidden"
          >
            <div className="grid grid-cols-2 gap-2.5">
              {navLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-lg bg-white px-3 py-2 text-[13px] font-medium text-[#1D1D1F]"
                >
                  {item.label}
                </a>
              ))}
            </div>
            <a
              href={PERSONAL.resumePath}
              download={PERSONAL.resumeFilename}
              onClick={() => setMobileMenuOpen(false)}
              className="mt-3 inline-flex h-[40px] w-full items-center justify-center gap-2 rounded-lg bg-[#1D1D1F] px-4 text-[13px] font-medium text-white"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Download resume</span>
            </a>
          </nav>
        )}
      </header>

      <main id="main-content">
        {/* 2. Apple Store Hero Header + Category Thumbnail Strip */}
        <section id="top" className="pt-10 pb-6 sm:pt-14 sm:pb-8">
          <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.12fr_0.88fr]">
              {/* Left: Hero Headline & CTAs */}
              <div>
                <div className="mb-3 flex flex-wrap items-center gap-3">
                  <span className="text-[12px] font-medium text-[#86868B]">
                    {PERSONAL.role}
                  </span>
                  <span className="inline-flex items-center gap-2 rounded-full border border-[#4ADE80]/70 bg-[#ECFDF5] px-3 py-0.5 text-[12px] font-semibold text-[#15803D] shadow-[0_0_16px_rgba(34,197,94,0.3)]">
                    <span
                      className="h-2 w-2 rounded-full bg-[#22C55E] shadow-[0_0_10px_#22C55E] animate-pulse"
                      aria-hidden="true"
                    />
                    Open to internships
                  </span>
                </div>
                <h1
                  className="text-[36px] font-bold leading-[1.08] tracking-[-0.025em] text-[#1D1D1F] sm:text-[48px]"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  Building practical AI systems that solve real problems.
                </h1>
                <p className="mt-3 max-w-[560px] text-[16px] leading-[1.5] text-[#424245] sm:text-[18px]">
                  Where machine learning meets product craft — trained models, neural
                  vision systems, and AI workflows shipped live from code to browser.
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <a
                    href="#featured"
                    className="inline-flex h-[40px] items-center justify-center rounded-lg bg-[#1D1D1F] px-5 text-[14px] font-medium text-white transition-all duration-200 ease-out hover:-translate-y-0.5 hover:bg-[#333336] hover:shadow-[0_6px_16px_rgba(0,0,0,0.12)] active:translate-y-0"
                  >
                    Explore projects
                  </a>
                  <a
                    href={PERSONAL.resumePath}
                    download={PERSONAL.resumeFilename}
                    className="inline-flex h-[40px] items-center justify-center gap-1.5 rounded-lg border border-[#E5E7EB] bg-white px-4 text-[14px] font-medium text-[#1D1D1F] transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-[#86868B] hover:shadow-[0_4px_12px_rgba(0,0,0,0.06)] active:translate-y-0"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <span>Download resume</span>
                  </a>
                </div>
              </div>

              {/* Right: Tagline + Live Personal Portfolio View */}
              <div className="flex flex-col gap-3.5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p
                    className="text-[19px] font-semibold leading-[1.25] text-[#1D1D1F] sm:text-[21px]"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    The archive you need.{" "}
                    <span className="font-normal text-[#86868B]">
                      From code to live demo.
                    </span>
                  </p>
                  <a
                    href="#contact"
                    className="inline-flex items-center text-[13px] font-medium text-[#0066CC] hover:underline"
                  >
                    <span>Get in touch</span>
                    <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>

                {/* Live Personal Portfolio Preview Card */}
                <div className="group overflow-hidden rounded-[18px] border border-[#E5E7EB] bg-white shadow-[0_6px_22px_rgba(0,0,0,0.05)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-[#C7C7CC] hover:shadow-[0_14px_32px_rgba(0,0,0,0.09)]">
                  <div className="flex items-center justify-between border-b border-[#E5E7EB] bg-[#FAFAFC] px-3.5 py-2">
                    <div className="flex items-center gap-2 text-[12px]">
                      <span
                        className="h-2 w-2 rounded-full bg-[#16803C]"
                        aria-hidden="true"
                      />
                      <span className="font-medium text-[#1D1D1F]">
                        Personal Portfolio
                      </span>
                      <span className="hidden text-[#86868B] sm:inline">
                        · Live
                      </span>
                    </div>
                    <a
                      href={PERSONAL.portfolioUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[12px] font-medium text-[#0066CC] hover:underline"
                    >
                      <span>View live</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>

                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#FFFDF5]">
                    <iframe
                      srcDoc={portfolioSrcDoc ?? undefined}
                      src={portfolioSrcDoc ? undefined : PERSONAL.portfolioUrl}
                      title="Vinay Kumar Personal Portfolio Live Preview"
                      loading="lazy"
                      style={{ colorScheme: "light" }}
                      className="h-[250%] w-[250%] origin-top-left scale-[0.4] border-0 bg-[#FFFDF5]"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Category Thumbnail Shelf (Apple Store product strip) */}
            <div className="no-scrollbar mt-10 flex gap-4 overflow-x-auto pb-2 sm:justify-between">
              {CATEGORY_STRIP.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    if (item.targetSection === "archive") {
                      filterArchiveAndScroll(item.id);
                    } else {
                      setActiveCategory(item.id);
                      document
                        .getElementById(item.targetSection ?? "archive")
                        ?.scrollIntoView({ behavior: "smooth" });
                    }
                  }}
                  className="group flex min-w-[108px] shrink-0 flex-col items-center rounded-xl p-2 text-center transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1"
                >
                  <div className="hover-red-wash h-[64px] w-[104px] overflow-hidden rounded-xl border border-[#E5E7EB] bg-white p-1 shadow-[0_2px_10px_rgba(0,0,0,0.04)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:border-[#FF3B30]/40 group-hover:shadow-[0_8px_20px_rgba(255,59,48,0.12)]">
                    <img
                      src={item.thumbnail}
                      alt={item.label}
                      className="h-full w-full rounded-lg object-cover transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                  <span className="mt-2.5 text-[12px] font-medium text-[#1D1D1F] transition-colors duration-200 group-hover:text-[#0066CC]">
                    {item.label}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Shelf 1: "Featured." (Upper section showing featured = true projects) */}
        <StoreShelf
          id="featured"
          title="Featured."
          subtitle="Flagship builds selected across computer vision, routing, and generative AI."
        >
          <ShelfIntroCard
            eyebrow="Featured"
            title="Featured projects."
            description="Highlighted builds across ResNet-50 vision, LLM proxy routing, and generative web applications."
            bgClass="bg-[#1D1D1F]"
            dark
            thumbnail="/intro section assets/Featured project.png"
            onClick={() => filterArchiveAndScroll("All Projects")}
          />
          {featuredProjects.map((project, idx) => (
            <LatestEditorialCard
              key={project.id}
              project={project}
              index={idx}
              onInspect={setSelectedProject}
            />
          ))}
        </StoreShelf>

        {/* 6. Shelf 2: "The latest." (Automatically shows newly added projects first) */}
        <StoreShelf
          id="work"
          title="The latest."
          subtitle="Newest additions and recent builds fetched automatically."
        >
          <ShelfIntroCard
            eyebrow="The latest"
            title="Latest projects."
            description="Freshly added builds automatically appear first here alongside recent AI, ML, and engineering work."
            bgClass="bg-[#0A4D8C]"
            dark
            thumbnail="/intro section assets/Core AI & ML builds..jpg"
            onClick={() => filterArchiveAndScroll("All Projects")}
          />
          {latestProjects.map((project, idx) => (
            <LatestEditorialCard
              key={project.id}
              project={project}
              index={idx}
              onInspect={setSelectedProject}
            />
          ))}
        </StoreShelf>

        {/* 6. Shelf 2: "Machine Learning & Vision." (White Card Carousel) */}
        <StoreShelf
          id="ml-dl"
          title="Machine Learning & Vision."
          subtitle="Trained classifiers, regressors, and neural models."
        >
          <ShelfIntroCard
            eyebrow="ML & Vision"
            title="Models trained on real data."
            description="Convolutional image classifiers, ensemble regressors, and NLP detection pipelines with live demos."
            bgClass="bg-[#232042]"
            dark
            thumbnail="/intro section assets/Models trained on real data..jpg"
            onClick={() => filterArchiveAndScroll("Machine Learning")}
          />
          {mlAndDlProjects.map((project) => (
            <StoreProjectCard
              key={project.id}
              project={project}
              onInspect={setSelectedProject}
            />
          ))}
        </StoreShelf>

        {/* 7. Shelf 3: "Applied AI." (Red Intro Card + White Cards, matching "Personalization.") */}
        <StoreShelf
          id="applied-ai"
          title="Applied AI."
          subtitle="LLMs, NLP pipelines, and agentic tools."
        >
          <ShelfIntroCard
            eyebrow="Applied AI"
            title="Built with LLMs & NLP."
            description="Explore prompt routers, interview prep tools, climate analyzers, and student wellness apps."
            bgClass="bg-[#C8232C]"
            dark
            thumbnail="/intro section assets/Built with LLMs & NLP..jpg"
            onClick={() => filterArchiveAndScroll("Applied AI")}
          />
          {appliedAiProjects.map((project) => (
            <StoreProjectCard
              key={project.id}
              project={project}
              onInspect={setSelectedProject}
            />
          ))}
        </StoreShelf>

        {/* 8. Shelf 4: "Automation & Workflows." (Blue-Slate Intro Card + White Cards, matching "Holiday picks.") */}
        <StoreShelf
          id="automation-web"
          title="Automation & Workflows."
          subtitle="End-to-end pipelines that connect APIs."
        >
          <ShelfIntroCard
            eyebrow="Automation"
            title="Automate with precision."
            description="n8n, Relay.app, OpenAI, and Google Workspace integrations for resume screening and bookings."
            bgClass="bg-[#DCE8F5]"
            thumbnail="/intro section assets/Automate with precision.jpg"
            onClick={() => filterArchiveAndScroll("Automation")}
          />
          {automationProjects.map((project) => (
            <StoreProjectCard
              key={project.id}
              project={project}
              onInspect={setSelectedProject}
            />
          ))}
        </StoreShelf>

        {/* 9. Shelf 5: "Web & Mobile." (Deep Forest-Teal Intro Card + White Cards, matching "Home essentials.") */}
        <StoreShelf
          id="web-mobile"
          title="Web & Mobile."
          subtitle="Full-stack apps and browser extensions."
        >
          <ShelfIntroCard
            eyebrow="Web & Mobile"
            title="Interfaces built for clarity."
            description="React, Next.js, React Native, Flask, and Chrome extension projects shipped from end to end."
            bgClass="bg-[#143A33]"
            dark
            thumbnail="/intro section assets/Interfaces built for clarity..jpg"
            onClick={() => filterArchiveAndScroll("Web & Mobile")}
          />
          {webMobileProjects.map((project) => (
            <StoreProjectCard
              key={project.id}
              project={project}
              onInspect={setSelectedProject}
            />
          ))}
        </StoreShelf>

        {/* 10. Bento Grid: "Technical skills." (Exact "Only at Apple." 3-column stacked layout) */}
        <section id="skills" className="py-10 sm:py-14">
          <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
            <h2
              className="mb-6 text-[24px] font-semibold leading-[1.2] tracking-[-0.015em] text-[#1D1D1F] sm:text-[28px]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Technical skills.{" "}
              <span className="font-normal text-[#86868B]">
                Grouped by capability and active focus.
              </span>
            </h2>

            <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
              {/* Column 1: Tall Cream Card */}
              <div className="hover-red-wash flex min-h-[380px] flex-col justify-between rounded-[18px] border border-[#E5E7EB]/80 bg-[#FDF7E7] p-7 shadow-[0_4px_18px_rgba(0,0,0,0.04)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-[#FF3B30]/35 hover:shadow-[0_12px_28px_rgba(255,59,48,0.10)]">
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-[0.04em] text-[#86868B]">
                    Programming &amp; Data
                  </div>
                  <h3
                    className="mt-2 text-[24px] font-semibold leading-[1.2] text-[#1D1D1F]"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    Clean code across Python, C++, SQL, TypeScript &amp; data tools.
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-[1.5] text-[#424245]">
                    Core languages and data-analysis libraries used across DSA,
                    statistical exploration, APIs, and typed web apps.
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-1.5">
                  {[
                    "Python",
                    "C++",
                    "SQL",
                    "TypeScript",
                    "JavaScript",
                    "DSA",
                    "NumPy",
                    "Pandas",
                    "Matplotlib",
                    "Seaborn",
                  ].map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-[#E5E7EB] bg-white px-3 py-1 text-[11px] font-semibold text-[#1D1D1F]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Column 2: Two Stacked Medium Cards (Dark Plum top + Soft Lavender bottom) */}
              <div className="flex flex-col gap-5">
                <div className="hover-red-wash flex flex-1 flex-col justify-between rounded-[18px] bg-[#2D0A31] p-6 text-white shadow-[0_4px_18px_rgba(0,0,0,0.06)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:shadow-[0_12px_28px_rgba(255,59,48,0.16)]">
                  <div>
                    <div className="text-[11px] font-semibold uppercase tracking-[0.04em] text-white/70">
                      Machine Learning
                    </div>
                    <h3
                      className="mt-1.5 text-[20px] font-semibold leading-[1.25]"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      Gradient boosting, ensembles, feature engineering, and Optuna tuning.
                    </h3>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {[
                      "scikit-learn",
                      "CatBoost",
                      "XGBoost",
                      "LightGBM",
                      "Optuna",
                      "Feature engineering",
                      "Model evaluation",
                    ].map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full bg-white/15 px-3 py-1 text-[11px] font-medium text-white"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="hover-red-wash flex flex-1 flex-col justify-between rounded-[18px] border border-[#E5E7EB]/80 bg-[#E7DCF8] p-6 text-[#1D1D1F] shadow-[0_4px_18px_rgba(0,0,0,0.04)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-[#FF3B30]/35 hover:shadow-[0_12px_28px_rgba(255,59,48,0.10)]">
                  <div>
                    <div className="text-[11px] font-semibold uppercase tracking-[0.04em] text-[#424245]">
                      Deep Learning &amp; Vision
                    </div>
                    <h3
                      className="mt-1.5 text-[20px] font-semibold leading-[1.25]"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      TensorFlow, Keras, PyTorch, CNNs, OpenCV, and ResNet-50.
                    </h3>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {[
                      "TensorFlow",
                      "Keras",
                      "PyTorch",
                      "CNNs",
                      "ResNet-50",
                      "TFLite",
                      "OpenCV",
                      "Hugging Face",
                    ].map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full bg-white/80 px-3 py-1 text-[11px] font-medium text-[#1D1D1F]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Column 3: Tall Cool Light Card */}
              <div className="hover-red-wash flex min-h-[380px] flex-col justify-between rounded-[18px] border border-[#E5E7EB]/80 bg-gradient-to-br from-[#F4F7FC] via-[#EEF3FA] to-[#F6EFFA] p-7 shadow-[0_4px_18px_rgba(0,0,0,0.04)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-[#FF3B30]/35 hover:shadow-[0_12px_28px_rgba(255,59,48,0.10)]">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.04em] text-[#86868B]">
                      Applied AI, Web &amp; Cloud
                    </span>
                    <span className="rounded-full border border-[#E5E7EB] bg-white px-2.5 py-0.5 text-[11px] font-medium text-[#86868B]">
                      Active learning
                    </span>
                  </div>
                  <h3
                    className="mt-2 text-[24px] font-semibold leading-[1.2] text-[#1D1D1F]"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    LLM APIs, automation workflows, full-stack web &amp; cloud delivery.
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-[1.5] text-[#424245]">
                    Shipping React, Next.js, FastAPI, and n8n systems while deepening
                    RAG, AI agents, and containerization.
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-1.5">
                  {[
                    { name: "Gemini API" },
                    { name: "OpenAI API" },
                    { name: "NLP (NLTK, spaCy)" },
                    { name: "FastAPI & Flask" },
                    { name: "React & Next.js" },
                    { name: "Tailwind CSS" },
                    { name: "Streamlit" },
                    { name: "Firebase & Supabase" },
                    { name: "n8n & Relay.app" },
                    { name: "Git & GitHub" },
                    { name: "GCP & AWS" },
                    { name: "Jetpack Compose" },
                    { name: "RAG & Agents", learning: true },
                    { name: "Docker", learning: true },
                  ].map((item) => (
                    <span
                      key={item.name}
                      className={`rounded-full px-3 py-1 text-[11px] font-medium ${
                        item.learning
                          ? "border border-[#E5E7EB] bg-white/70 text-[#86868B]"
                          : "border border-[#E5E7EB] bg-white text-[#1D1D1F]"
                      }`}
                    >
                      {item.name}
                      {item.learning ? " (learning)" : ""}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 11. Quick Links Pill Bar + Complete Searchable Project Archive */}
        <section id="archive" className="border-t border-[#E5E7EB] bg-white/85 py-14 backdrop-blur-xs sm:py-20">
          <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <h2
                  className="text-[24px] font-semibold leading-[1.2] tracking-[-0.015em] text-[#1D1D1F] sm:text-[28px]"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  Quick Links &amp; Full Archive.{" "}
                  <span className="font-normal text-[#86868B]">
                    Search all {PROJECTS.length} builds across {UNIQUE_TECHNOLOGIES.length}{" "}
                    technologies.
                  </span>
                </h2>
              </div>

              {isFiltered && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="self-start text-[13px] font-medium text-[#0066CC] hover:underline sm:self-auto"
                >
                  Reset filters
                </button>
              )}
            </div>

            {/* Apple Store "Quick Links" category pills */}
            <div
              role="group"
              aria-label="Filter projects by category"
              className="mt-6 flex flex-wrap gap-2"
            >
              {ARCHIVE_CATEGORIES.map((category) => {
                const selected = activeCategory === category;
                const count = categoryCounts[category] ?? 0;

                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => {
                      setActiveCategory(category);
                      setActiveSubFilter("All");
                      setActiveSubSubFilter("All");
                      setVisibleCount(INITIAL_ARCHIVE_COUNT);
                    }}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[13px] font-medium transition-all duration-200 ease-out hover:-translate-y-0.5 active:translate-y-0 ${
                      selected
                        ? "border-[#1D1D1F] bg-[#1D1D1F] text-white shadow-sm"
                        : "border-[#1D1D1F]/25 bg-white text-[#1D1D1F] hover:border-[#1D1D1F] hover:shadow-[0_3px_10px_rgba(0,0,0,0.06)]"
                    }`}
                  >
                    <span>{category}</span>
                    <span
                      className={`text-[12px] ${
                        selected ? "text-white/75" : "text-[#86868B]"
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Dynamic Subcategory Filter Row */}
            {subCategoriesForActive.length > 0 && (
              <div
                role="group"
                aria-label="Filter projects by subcategory"
                className="mt-3 flex flex-wrap items-center gap-2"
              >
                <span className="mr-1 text-[11px] font-semibold uppercase tracking-[0.04em] text-[#86868B]">
                  Subcategory:
                </span>
                {(["All", ...subCategoriesForActive] as const).map((sub) => {
                  const selected = activeSubFilter === sub;
                  const subCount = PROJECTS.filter((p) =>
                    matchesArchiveHierarchy(p, activeCategory, sub, "All")
                  ).length;

                  return (
                    <button
                      key={sub}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => {
                        setActiveSubFilter(sub);
                        setActiveSubSubFilter("All");
                        setVisibleCount(INITIAL_ARCHIVE_COUNT);
                      }}
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[12px] font-medium transition-all duration-150 ${
                        selected
                          ? "border-[#0066CC] bg-[#0066CC] text-white"
                          : "border-[#E5E7EB] bg-[#F5F5F7] text-[#1D1D1F] hover:border-[#86868B]"
                      }`}
                    >
                      <span>{sub === "All" ? "All types" : sub}</span>
                      <span
                        className={`text-[11px] ${
                          selected ? "text-white/80" : "text-[#86868B]"
                        }`}
                      >
                        {subCount}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}

            {/* Dynamic Sub-Subcategory Filter Row (e.g. ML Experiment -> Regression, Classification...) */}
            {subSubCategoriesForActive.length > 0 && (
              <div
                role="group"
                aria-label="Filter projects by sub-subcategory"
                className="mt-2.5 flex flex-wrap items-center gap-2"
              >
                <span className="mr-1 text-[11px] font-semibold uppercase tracking-[0.04em] text-[#86868B]">
                  Specialization:
                </span>
                {(["All", ...subSubCategoriesForActive] as const).map((subSub) => {
                  const selected = activeSubSubFilter === subSub;
                  const subSubCount = PROJECTS.filter((p) =>
                    matchesArchiveHierarchy(
                      p,
                      activeCategory,
                      activeSubFilter,
                      subSub
                    )
                  ).length;

                  return (
                    <button
                      key={subSub}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => {
                        setActiveSubSubFilter(subSub);
                        setVisibleCount(INITIAL_ARCHIVE_COUNT);
                      }}
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[12px] font-medium transition-all duration-150 ${
                        selected
                          ? "border-[#1D1D1F] bg-[#1D1D1F] text-white"
                          : "border-[#E5E7EB] bg-white text-[#1D1D1F] hover:border-[#86868B]"
                      }`}
                    >
                      <span>{subSub === "All" ? "All" : subSub}</span>
                      <span
                        className={`text-[11px] ${
                          selected ? "text-white/75" : "text-[#86868B]"
                        }`}
                      >
                        {subSubCount}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}

            {/* Search + Status + Tech + Sort Controls */}
            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_160px_200px_165px]">
              <div className="relative">
                <label htmlFor="archive-search" className="sr-only">
                  Search projects or technologies
                </label>
                <Search
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#86868B]"
                  aria-hidden="true"
                />
                <input
                  ref={searchInputRef}
                  id="archive-search"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search projects or technologies"
                  className="h-[42px] w-full rounded-lg border border-[#E5E7EB] bg-[#F5F5F7] pl-10 pr-9 text-[14px] text-[#1D1D1F] placeholder:text-[#86868B] focus:border-[#0066CC] focus:bg-white focus:outline-none"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    aria-label="Clear search"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-[#86868B] hover:text-[#1D1D1F]"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
              </div>

              <div>
                <label htmlFor="status-filter" className="sr-only">
                  Filter by status
                </label>
                <select
                  id="status-filter"
                  value={activeStatus}
                  onChange={(e) =>
                    setActiveStatus(e.target.value as "All" | ProjectStatus)
                  }
                  className="h-[42px] w-full rounded-lg border border-[#E5E7EB] bg-[#F5F5F7] px-3 text-[14px] text-[#1D1D1F] focus:border-[#0066CC] focus:bg-white focus:outline-none"
                >
                  <option value="All">All statuses</option>
                  <option value="Completed">Completed</option>
                  <option value="In Progress">In Progress</option>
                </select>
              </div>

              <div>
                <label htmlFor="tech-filter" className="sr-only">
                  Filter by technology
                </label>
                <select
                  id="tech-filter"
                  value={activeTech}
                  onChange={(e) => setActiveTech(e.target.value)}
                  className="h-[42px] w-full rounded-lg border border-[#E5E7EB] bg-[#F5F5F7] px-3 text-[14px] text-[#1D1D1F] focus:border-[#0066CC] focus:bg-white focus:outline-none"
                >
                  <option value="All">All technologies</option>
                  {UNIQUE_TECHNOLOGIES.map((tech) => (
                    <option key={tech} value={tech}>
                      {tech}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="sort-order" className="sr-only">
                  Sort projects
                </label>
                <select
                  id="sort-order"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="h-[42px] w-full rounded-lg border border-[#E5E7EB] bg-[#F5F5F7] px-3 text-[14px] text-[#1D1D1F] focus:border-[#0066CC] focus:bg-white focus:outline-none"
                >
                  <option value="featured">Sort: Featured</option>
                  <option value="newest">Sort: Newest</option>
                  <option value="az">Sort: A–Z</option>
                </select>
              </div>
            </div>

            <p className="mt-5 text-[13px] text-[#86868B]" aria-live="polite">
              Showing {displayedProjects.length} of {filteredProjects.length} project
              {filteredProjects.length === 1 ? "" : "s"}
            </p>

            {filteredProjects.length === 0 ? (
              <div className="mt-6 rounded-[18px] border border-[#E5E7EB] bg-[#F5F5F7] px-6 py-16 text-center">
                <Search className="mx-auto h-6 w-6 text-[#86868B]" aria-hidden="true" />
                <h3
                  className="mt-3 text-[18px] font-semibold text-[#1D1D1F]"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  No matching projects
                </h3>
                <p className="mt-1 text-[14px] text-[#86868B]">
                  Try another keyword or reset your active filters.
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="mt-5 inline-flex h-[40px] items-center justify-center rounded-lg bg-[#1D1D1F] px-5 text-[14px] font-medium text-white hover:bg-[#333336]"
                >
                  Reset filters
                </button>
              </div>
            ) : (
              <>
                <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                  {displayedProjects.map((project) => (
                    <article
                      key={project.id}
                      className="hover-red-wash group flex flex-col justify-between overflow-hidden rounded-[18px] border border-[#E5E7EB] bg-white p-5 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:border-[#FF3B30]/35 hover:shadow-[0_14px_30px_rgba(255,59,48,0.10)]"
                    >
                      <div>
                        <div className="aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#E5E7EB] bg-[#F5F5F7]">
                          <img
                            src={project.thumbnail}
                            alt={`${project.title} preview`}
                            className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                            loading="lazy"
                          />
                        </div>

                        <div className="mt-4 flex items-center justify-between gap-2">
                          <span className="truncate text-[12px] font-medium text-[#86868B]">
                            {project.category} · {project.type}
                          </span>
                          <StatusPill status={project.status} />
                        </div>

                        <h3
                          className="mt-2 text-[18px] font-semibold leading-[1.3] text-[#1D1D1F]"
                          style={{ fontFamily: "var(--font-display)" }}
                        >
                          {project.title}
                        </h3>

                        <p className="mt-1.5 text-[14px] leading-[1.45] text-[#86868B]">
                          {project.description}
                        </p>
                      </div>

                      <div className="mt-4 space-y-3.5">
                        <TechOverflowRow technologies={project.technologies} />

                        <div className="flex items-center justify-between border-t border-[#E5E7EB] pt-3">
                          <div className="flex items-center gap-4 text-[13px] font-medium">
                            {project.demoUrl && (
                              <a
                                href={project.demoUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-0.5 text-[#0066CC] hover:underline"
                              >
                                <span>Live demo</span>
                                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                              </a>
                            )}
                            {project.githubUrl && (
                              <a
                                href={project.githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-0.5 text-[#1D1D1F] hover:text-[#0066CC]"
                              >
                                <span>GitHub</span>
                                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                              </a>
                            )}
                          </div>

                          <button
                            type="button"
                            onClick={() => setSelectedProject(project)}
                            aria-label={`Inspect ${project.title}`}
                            className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#F5F5F7] text-[#1D1D1F] transition-all duration-200 ease-out hover:scale-110 hover:bg-[#1D1D1F] hover:text-white active:scale-95"
                          >
                            <Plus className="h-4 w-4" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>

                {remainingCount > 0 && (
                  <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={() =>
                        setVisibleCount((prev) => prev + LOAD_MORE_STEP)
                      }
                      className="inline-flex h-[40px] items-center justify-center rounded-lg border border-[#E5E7EB] bg-[#F5F5F7] px-5 text-[14px] font-medium text-[#1D1D1F] hover:border-[#86868B]"
                    >
                      Load more ({remainingCount} remaining)
                    </button>
                    <button
                      type="button"
                      onClick={() => setVisibleCount(filteredProjects.length)}
                      className="inline-flex h-[40px] items-center justify-center px-4 text-[14px] font-medium text-[#0066CC] hover:underline"
                    >
                      Show all
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </section>

        {/* 12. About & Credentials Shelf (at bottom, matching "Savings and offers.") */}
        <div className="bg-transparent">
          <StoreShelf
            id="about"
            title="About & credentials."
            subtitle="Education, internships, and background."
          >
            <article className="hover-red-wash flex w-[300px] shrink-0 snap-start flex-col justify-between rounded-[18px] border border-[#E5E7EB]/90 bg-white p-6 shadow-[0_4px_18px_rgba(0,0,0,0.04)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-[#FF3B30]/35 hover:shadow-[0_12px_28px_rgba(255,59,48,0.10)] sm:w-[340px]">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-[0.04em] text-[#86868B]">
                  Education
                </span>
                <h3
                  className="mt-2 text-[20px] font-semibold leading-[1.25] text-[#1D1D1F]"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  B.Tech in Artificial Intelligence &amp; Machine Learning
                </h3>
                <p className="mt-2 text-[14px] leading-[1.5] text-[#424245]">
                  University School of Automation &amp; Robotics, GGSIPU, Delhi.
                </p>
              </div>
              <div className="mt-6 border-t border-[#E5E7EB] pt-3 text-[12px] font-medium text-[#86868B]">
                Aug 2024 – 2028
              </div>
            </article>

            <article className="hover-red-wash flex w-[300px] shrink-0 snap-start flex-col justify-between rounded-[18px] border border-[#E5E7EB]/90 bg-white p-6 shadow-[0_4px_18px_rgba(0,0,0,0.04)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-[#FF3B30]/35 hover:shadow-[0_12px_28px_rgba(255,59,48,0.10)] sm:w-[340px]">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-[0.04em] text-[#86868B]">
                  Internship
                </span>
                <h3
                  className="mt-2 text-[20px] font-semibold leading-[1.25] text-[#1D1D1F]"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  Machine Learning Engineering Intern — FlyRank Corp.
                </h3>
                <p className="mt-2 text-[14px] leading-[1.5] text-[#424245]">
                  Built, trained, and tuned predictive machine learning models with
                  feature engineering and iterative evaluation.
                </p>
              </div>
              <div className="mt-6 border-t border-[#E5E7EB] pt-3 text-[12px] font-medium text-[#0066CC]">
                <button
                  type="button"
                  onClick={() => filterArchiveAndScroll("Web & Mobile")}
                  className="hover:underline"
                >
                  View related showcase ›
                </button>
              </div>
            </article>

            <article className="hover-red-wash flex w-[300px] shrink-0 snap-start flex-col justify-between rounded-[18px] border border-[#E5E7EB]/90 bg-white p-6 shadow-[0_4px_18px_rgba(0,0,0,0.04)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-[#FF3B30]/35 hover:shadow-[0_12px_28px_rgba(255,59,48,0.10)] sm:w-[340px]">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-[0.04em] text-[#86868B]">
                  Internship
                </span>
                <h3
                  className="mt-2 text-[20px] font-semibold leading-[1.25] text-[#1D1D1F]"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  AI Automation Intern — IBM · AICTE · BharatCares
                </h3>
                <p className="mt-2 text-[14px] leading-[1.5] text-[#424245]">
                  Designed and integrated AI-driven workflows to automate routine tasks
                  against real-world problem statements.
                </p>
              </div>
              <div className="mt-6 border-t border-[#E5E7EB] pt-3 text-[12px] font-medium text-[#0066CC]">
                <button
                  type="button"
                  onClick={() => filterArchiveAndScroll("Automation")}
                  className="hover:underline"
                >
                  View automation builds ›
                </button>
              </div>
            </article>

            <article className="hover-red-wash flex w-[300px] shrink-0 snap-start flex-col justify-between rounded-[18px] border border-[#E5E7EB]/90 bg-white p-6 shadow-[0_4px_18px_rgba(0,0,0,0.04)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-[#FF3B30]/35 hover:shadow-[0_12px_28px_rgba(255,59,48,0.10)] sm:w-[340px]">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-[0.04em] text-[#86868B]">
                  Resume
                </span>
                <h3
                  className="mt-2 text-[20px] font-semibold leading-[1.25] text-[#1D1D1F]"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  Curriculum Vitae (PDF)
                </h3>
                <p className="mt-2 text-[14px] leading-[1.5] text-[#424245]">
                  Download a single-document summary of coursework, internships,
                  certifications, and core projects.
                </p>
              </div>
              <div className="mt-6 border-t border-[#E5E7EB] pt-3">
                <a
                  href={PERSONAL.resumePath}
                  download={PERSONAL.resumeFilename}
                  className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#0066CC] hover:underline"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Download Resume.pdf</span>
                </a>
              </div>
            </article>
          </StoreShelf>
        </div>

        {/* 13. Contact Band */}
        <section id="contact" className="border-t border-[#E5E7EB] bg-transparent pt-10 pb-10">
          <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
            <div className="hover-red-wash rounded-[18px] border border-[#E5E7EB] bg-white p-7 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[#FF3B30]/35 hover:shadow-[0_12px_28px_rgba(255,59,48,0.08)] sm:p-10">
              <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
                <div className="max-w-[620px]">
                  <h2
                    className="text-[24px] font-semibold leading-[1.2] text-[#1D1D1F] sm:text-[28px]"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    Let&apos;s connect.{" "}
                    <span className="font-normal text-[#86868B]">
                      Open to internships, research collaborations, and project
                      discussions.
                    </span>
                  </h2>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${PERSONAL.email}`}
                    className="inline-flex h-[40px] items-center gap-2 rounded-lg bg-[#1D1D1F] px-4 text-[14px] font-medium text-white transition-all duration-200 ease-out hover:-translate-y-0.5 hover:bg-[#333336] hover:shadow-[0_6px_16px_rgba(0,0,0,0.12)] active:translate-y-0"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>{PERSONAL.email}</span>
                  </a>
                  <a
                    href={PERSONAL.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-[40px] items-center gap-2 rounded-lg border border-[#E5E7EB] bg-white px-4 text-[14px] font-medium text-[#1D1D1F] transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-[#86868B] hover:shadow-[0_4px_12px_rgba(0,0,0,0.06)] active:translate-y-0"
                  >
                    <Github className="h-4 w-4" aria-hidden="true" />
                    <span>GitHub</span>
                  </a>
                  <a
                    href={PERSONAL.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-[40px] items-center gap-2 rounded-lg border border-[#E5E7EB] bg-white px-4 text-[14px] font-medium text-[#1D1D1F] transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-[#86868B] hover:shadow-[0_4px_12px_rgba(0,0,0,0.06)] active:translate-y-0"
                  >
                    <Linkedin className="h-4 w-4" aria-hidden="true" />
                    <span>LinkedIn</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 14. Apple Store Multi-Column Directory Footer */}
      <footer className="bg-[#F5F5F7]/85 pb-10 pt-2 text-[12px] text-[#86868B] backdrop-blur-xs">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          {/* Footnotes block matching Apple Store legal notes */}
          <div className="space-y-2 border-b border-[#E5E7EB] pb-5 text-[11px] leading-[1.55]">
            <p>
              1. Project counts ({PROJECTS.length} builds) and technology tags (
              {UNIQUE_TECHNOLOGIES.length} unique technologies) are computed directly
              from the portfolio repository dataset.
            </p>
            <p>
              2. Completed projects include source repositories and, where deployed,
              separately verified live demo links. Exploratory studies are organized
              under Experiments alongside active builds.
            </p>
          </div>

          {/* Breadcrumb matching Apple Store footer */}
          <div className="flex items-center gap-2 py-4 text-[12px] text-[#424245]">
            <span className="font-semibold text-[#1D1D1F]">VK</span>
            <ChevronRight className="h-3 w-3 text-[#86868B]" aria-hidden="true" />
            <span>Vinay Kumar</span>
            <ChevronRight className="h-3 w-3 text-[#86868B]" aria-hidden="true" />
            <span>Project Archive</span>
          </div>

          {/* 5-column Apple Store link directory */}
          <div className="grid grid-cols-2 gap-6 border-b border-[#E5E7EB] pb-8 pt-2 sm:grid-cols-3 lg:grid-cols-5">
            <div>
              <h3 className="mb-2.5 font-semibold text-[#1D1D1F]">Explore</h3>
              <ul className="space-y-1.5">
                {CANONICAL_CATEGORIES.map((cat) => (
                  <li key={cat}>
                    <button
                      type="button"
                      onClick={() => filterArchiveAndScroll(cat)}
                      className="text-left hover:text-[#1D1D1F] hover:underline"
                    >
                      {cat}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="mb-2.5 font-semibold text-[#1D1D1F]">Selected Work</h3>
              <ul className="space-y-1.5">
                {latestProjects.slice(0, 5).map((p) => (
                  <li key={p.id}>
                    <button
                      type="button"
                      onClick={() => setSelectedProject(p)}
                      className="text-left hover:text-[#1D1D1F] hover:underline"
                    >
                      {p.title}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="mb-2.5 font-semibold text-[#1D1D1F]">Capabilities</h3>
              <ul className="space-y-1.5">
                <li><a href="#skills" className="hover:text-[#1D1D1F] hover:underline">Python &amp; C++</a></li>
                <li><a href="#skills" className="hover:text-[#1D1D1F] hover:underline">Machine Learning</a></li>
                <li><a href="#skills" className="hover:text-[#1D1D1F] hover:underline">Deep Learning &amp; CNNs</a></li>
                <li><a href="#skills" className="hover:text-[#1D1D1F] hover:underline">Applied AI &amp; NLP</a></li>
                <li><a href="#skills" className="hover:text-[#1D1D1F] hover:underline">FastAPI &amp; Next.js</a></li>
              </ul>
            </div>

            <div>
              <h3 className="mb-2.5 font-semibold text-[#1D1D1F]">Background</h3>
              <ul className="space-y-1.5">
                <li><a href="#about" className="hover:text-[#1D1D1F] hover:underline">USAR, GGSIPU Delhi</a></li>
                <li><a href="#about" className="hover:text-[#1D1D1F] hover:underline">FlyRank Corp. Intern</a></li>
                <li><a href="#about" className="hover:text-[#1D1D1F] hover:underline">IBM · AICTE Intern</a></li>
                <li>
                  <a
                    href={PERSONAL.resumePath}
                    download={PERSONAL.resumeFilename}
                    className="hover:text-[#1D1D1F] hover:underline"
                  >
                    Download Resume
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="mb-2.5 font-semibold text-[#1D1D1F]">Connect</h3>
              <ul className="space-y-1.5">
                <li>
                  <a href={`mailto:${PERSONAL.email}`} className="hover:text-[#1D1D1F] hover:underline">
                    Email
                  </a>
                </li>
                <li>
                  <a
                    href={PERSONAL.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#1D1D1F] hover:underline"
                  >
                    GitHub
                  </a>
                </li>
                <li>
                  <a
                    href={PERSONAL.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#1D1D1F] hover:underline"
                  >
                    LinkedIn
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-4">
            <p className="mb-2">
              More ways to connect:{" "}
              <a
                href={`mailto:${PERSONAL.email}`}
                className="text-[#0066CC] hover:underline"
              >
                {PERSONAL.email}
              </a>{" "}
              or{" "}
              <a
                href={PERSONAL.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#0066CC] hover:underline"
              >
                LinkedIn
              </a>
              .
            </p>
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
              <p>
                Copyright © {new Date().getFullYear()} {PERSONAL.name}. All rights
                reserved.
              </p>
              <p>{PERSONAL.location}</p>
            </div>
          </div>
        </div>
      </footer>

      {/* Quick-Inspect Project Detail Modal (opened via + buttons) */}
      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      {/* Floating Draggable Clock Circle Project Counter */}
      <ProjectClockWidget
        projects={PROJECTS}
        onJumpToArchive={() =>
          document.getElementById("archive")?.scrollIntoView({ behavior: "smooth" })
        }
      />
      </div>
    </div>
  );
}
