import { useEffect } from "react";
import { ArrowUpRight, Archive, Check, Clock, Github, X } from "lucide-react";
import type { Project, ProjectStatus } from "../data/projects";

interface ProjectDetailModalProps {
  project: Project | null;
  onClose: () => void;
}

export function StatusPill({ status }: { status: ProjectStatus }) {
  if (status === "Completed") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E5E7EB] bg-[#F5F5F7] px-2.5 py-0.5 text-[11px] font-medium text-[#1D1D1F]">
        <Check className="h-3 w-3 text-[#16803C]" aria-hidden="true" />
        <span>Completed</span>
      </span>
    );
  }
  if (status === "In Progress") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E5E7EB] bg-[#F5F5F7] px-2.5 py-0.5 text-[11px] font-medium text-[#1D1D1F]">
        <Clock className="h-3 w-3 text-[#0066CC]" aria-hidden="true" />
        <span>In Progress</span>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E5E7EB] bg-[#F5F5F7] px-2.5 py-0.5 text-[11px] font-medium text-[#86868B]">
      <Archive className="h-3 w-3 text-[#86868B]" aria-hidden="true" />
      <span>Archived</span>
    </span>
  );
}

export function ProjectDetailModal({ project, onClose }: ProjectDetailModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-[680px] overflow-y-auto rounded-2xl border border-[#E5E7EB] bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute right-4 top-4 z-10 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#E8E8ED] text-[#1D1D1F] transition-colors hover:bg-[#DFDFE5]"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        <div className="aspect-[16/9] w-full overflow-hidden border-b border-[#E5E7EB] bg-[#F5F5F7]">
          <img
            src={project.thumbnail}
            alt={`${project.title} preview`}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="p-6 sm:p-8">
          <div className="mb-3 flex flex-wrap items-center gap-2.5">
            <span className="text-[12px] font-medium text-[#86868B]">
              {project.category} · {project.type}
            </span>
            <StatusPill status={project.status} />
          </div>

          <h3
            id="project-modal-title"
            className="text-[26px] font-semibold leading-[1.2] text-[#1D1D1F]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {project.title}
          </h3>

          <p className="mt-3 text-[16px] leading-[1.55] text-[#424245]">
            {project.description}
          </p>

          {project.featuredDetails && (
            <dl className="mt-5 space-y-2.5 rounded-xl bg-[#F5F5F7] p-4 text-[14px] leading-[1.5]">
              <div>
                <dt className="inline font-semibold text-[#1D1D1F]">Problem: </dt>
                <dd className="inline text-[#424245]">
                  {project.featuredDetails.problem}
                </dd>
              </div>
              <div>
                <dt className="inline font-semibold text-[#1D1D1F]">Approach: </dt>
                <dd className="inline text-[#424245]">
                  {project.featuredDetails.approach}
                </dd>
              </div>
              <div>
                <dt className="inline font-semibold text-[#1D1D1F]">Outcome: </dt>
                <dd className="inline text-[#424245]">
                  {project.featuredDetails.outcome}
                </dd>
              </div>
            </dl>
          )}

          <div className="mt-5">
            <div className="mb-2 text-[12px] font-medium text-[#86868B]">
              Technologies
            </div>
            <div className="flex flex-wrap gap-1.5">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full bg-[#F5F5F7] px-3 py-1 text-[12px] font-medium text-[#1D1D1F]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#E5E7EB] pt-5">
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-[40px] items-center gap-1.5 rounded-lg bg-[#0066CC] px-4 text-[14px] font-medium text-white transition-colors hover:bg-[#0055B3]"
              >
                <span>Open live demo</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-[40px] items-center gap-1.5 rounded-lg border border-[#E5E7EB] bg-white px-4 text-[14px] font-medium text-[#1D1D1F] transition-colors hover:border-[#86868B]"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>View on GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

