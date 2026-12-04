import { useEffect, useRef, useState } from "react";
import type { Project } from "../data/projects";

interface ProjectClockWidgetProps {
  projects: Project[];
  onJumpToArchive: () => void;
}

const WIDGET_SIZE = 76;

export function ProjectClockWidget({
  projects,
  onJumpToArchive,
}: ProjectClockWidgetProps) {
  const [pos, setPos] = useState<{ x: number; y: number }>(() => {
    if (typeof window === "undefined") return { x: 24, y: 320 };
    return {
      x: Math.max(16, window.innerWidth - WIDGET_SIZE - 22),
      y: Math.max(72, Math.round(window.innerHeight * 0.68)),
    };
  });
  const [isDragging, setIsDragging] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [now, setNow] = useState(() => new Date());

  const dragRef = useRef<{
    startX: number;
    startY: number;
    origX: number;
    origY: number;
    moved: boolean;
  } | null>(null);

  // Live clock tick (1s) for the dial sweep & time readout
  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);

  // Keep widget inside viewport on resize
  useEffect(() => {
    const clampToViewport = () => {
      setPos((prev) => ({
        x: Math.min(Math.max(12, prev.x), window.innerWidth - WIDGET_SIZE - 12),
        y: Math.min(Math.max(56, prev.y), window.innerHeight - WIDGET_SIZE - 12),
      }));
    };
    window.addEventListener("resize", clampToViewport);
    return () => window.removeEventListener("resize", clampToViewport);
  }, []);

  useEffect(() => {
    const handleMove = (e: PointerEvent) => {
      if (!dragRef.current) return;
      const dx = e.clientX - dragRef.current.startX;
      const dy = e.clientY - dragRef.current.startY;
      if (Math.abs(dx) > 4 || Math.abs(dy) > 4) {
        dragRef.current.moved = true;
      }
      const nextX = Math.min(
        Math.max(12, dragRef.current.origX + dx),
        window.innerWidth - WIDGET_SIZE - 12
      );
      const nextY = Math.min(
        Math.max(56, dragRef.current.origY + dy),
        window.innerHeight - WIDGET_SIZE - 12
      );
      setPos({ x: nextX, y: nextY });
    };

    const handleUp = () => {
      if (!dragRef.current) return;
      const wasClick = !dragRef.current.moved;
      dragRef.current = null;
      setIsDragging(false);
      if (wasClick) {
        onJumpToArchive();
      }
    };

    window.addEventListener("pointermove", handleMove);
    window.addEventListener("pointerup", handleUp);
    return () => {
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerup", handleUp);
    };
  }, [onJumpToArchive]);

  const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    e.preventDefault();
    dragRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      origX: pos.x,
      origY: pos.y,
      moved: false,
    };
    setIsDragging(true);
  };

  const seconds = now.getSeconds();
  const radius = 34;
  const circumference = 2 * Math.PI * radius;
  const sweepOffset = circumference * (1 - seconds / 60);

  const completedCount = projects.filter((p) => p.status === "Completed").length;
  const inProgressCount = projects.filter((p) => p.status === "In Progress").length;

  const openLeft =
    typeof window !== "undefined" ? pos.x > window.innerWidth / 2 : true;

  return (
    <div
      style={{ left: `${pos.x}px`, top: `${pos.y}px` }}
      className="fixed z-50 select-none"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Hover summary card (flips side automatically based on screen position) */}
      {isHovered && !isDragging && (
        <div
          role="tooltip"
          className={`absolute top-1/2 w-[210px] -translate-y-1/2 rounded-2xl border border-[#E5E7EB] bg-white/95 p-3.5 text-[12px] shadow-[0_12px_32px_rgba(0,0,0,0.12)] backdrop-blur-md transition-all duration-200 ${
            openLeft ? "right-[88px]" : "left-[88px]"
          }`}
        >
          <div className="flex items-center justify-between border-b border-[#E5E7EB] pb-2">
            <span className="font-semibold text-[#1D1D1F]">Project Counter</span>
            <span className="font-mono text-[11px] text-[#0066CC]">
              {now.toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
                second: "2-digit",
              })}
            </span>
          </div>
          <div className="mt-2 space-y-1 text-[#424245]">
            <div className="flex justify-between">
              <span>Completed</span>
              <span className="font-semibold text-[#16803C]">{completedCount}</span>
            </div>
            <div className="flex justify-between">
              <span>In Progress</span>
              <span className="font-semibold text-[#0066CC]">{inProgressCount}</span>
            </div>
          </div>
          <p className="mt-2.5 border-t border-[#E5E7EB] pt-2 text-[10.5px] text-[#86868B]">
            Drag anywhere · Click for archive
          </p>
        </div>
      )}

      {/* Draggable Clock Circle */}
      <button
        type="button"
        onPointerDown={handlePointerDown}
        onFocus={() => setIsHovered(true)}
        onBlur={() => setIsHovered(false)}
        aria-label={`${projects.length} total projects. Drag to move or click to jump to archive.`}
        className={`hover-red-wash group relative flex h-[76px] w-[76px] items-center justify-center rounded-full border border-[#E5E7EB] bg-white/92 shadow-[0_10px_28px_rgba(0,0,0,0.12)] backdrop-blur-md transition-all duration-200 ease-out focus:outline-none ${
          isDragging
            ? "scale-105 cursor-grabbing shadow-[0_16px_38px_rgba(0,0,0,0.18)]"
            : "cursor-grab hover:scale-105 hover:border-[#FF3B30]/40 hover:shadow-[0_12px_30px_rgba(255,59,48,0.16)]"
        }`}
      >
        {/* Clock dial SVG ticks + live second sweep */}
        <svg
          viewBox="0 0 76 76"
          className="pointer-events-none absolute inset-0 h-full w-full -rotate-90"
          aria-hidden="true"
        >
          {/* 12 hour dial ticks */}
          {Array.from({ length: 12 }).map((_, i) => {
            const angle = (i * 30 * Math.PI) / 180;
            const x1 = 38 + Math.cos(angle) * 32;
            const y1 = 38 + Math.sin(angle) * 32;
            const x2 = 38 + Math.cos(angle) * 35.5;
            const y2 = 38 + Math.sin(angle) * 35.5;
            return (
              <line
                key={i}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke={i % 3 === 0 ? "#1D1D1F" : "#D1D5DB"}
                strokeWidth={i % 3 === 0 ? 1.5 : 1}
                strokeLinecap="round"
              />
            );
          })}

          {/* Track ring */}
          <circle
            cx="38"
            cy="38"
            r={radius}
            fill="none"
            stroke="#F3F4F6"
            strokeWidth="2.5"
          />

          {/* Live second sweep arc */}
          <circle
            cx="38"
            cy="38"
            r={radius}
            fill="none"
            stroke="#0066CC"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={sweepOffset}
            className="transition-[stroke-dashoffset] duration-500 ease-linear"
          />
        </svg>

        {/* Center Project Count */}
        <div className="relative z-10 flex flex-col items-center leading-none">
          <span
            className="text-[20px] font-bold tracking-[-0.02em] text-[#1D1D1F] tabular-nums"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {projects.length}
          </span>
          <span className="mt-0.5 text-[8.5px] font-semibold uppercase tracking-[0.06em] text-[#86868B]">
            Projects
          </span>
        </div>
      </button>
    </div>
  );
}
