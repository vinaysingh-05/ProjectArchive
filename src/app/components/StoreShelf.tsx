import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface StoreShelfProps {
  id?: string;
  title: string;
  subtitle: string;
  children: ReactNode;
  rightSlot?: ReactNode;
}

export function StoreShelf({
  id,
  title,
  subtitle,
  children,
  rightSlot,
}: StoreShelfProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const updateScrollState = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    updateScrollState();
    window.addEventListener("resize", updateScrollState);
    return () => window.removeEventListener("resize", updateScrollState);
  }, [updateScrollState]);

  const scrollByAmount = (direction: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const distance = Math.max(320, Math.round(el.clientWidth * 0.72));
    el.scrollBy({ left: direction * distance, behavior: "smooth" });
  };

  return (
    <section id={id} className="py-10 sm:py-14">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <h2
            className="text-[24px] font-semibold leading-[1.2] tracking-[-0.015em] text-[#1D1D1F] sm:text-[28px]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {title}{" "}
            <span className="font-normal text-[#86868B]">{subtitle}</span>
          </h2>
          {rightSlot}
        </div>
      </div>

      {/* Horizontal rail aligned to container left gutter, bleeding cleanly right on wide viewports */}
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div
          ref={trackRef}
          onScroll={updateScrollState}
          className="no-scrollbar -mx-2 flex snap-x snap-mandatory gap-5 overflow-x-auto px-2 pb-4 pt-1"
        >
          {children}
        </div>

        {/* Apple Store style circular < > navigation arrows */}
        <div className="mt-2 flex items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={() => scrollByAmount(-1)}
            disabled={!canScrollLeft}
            aria-label={`Scroll ${title} left`}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#E8E8ED] text-[#1D1D1F] transition-all duration-200 ease-out hover:scale-105 hover:bg-[#DFDFE5] active:scale-95 disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:scale-100"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => scrollByAmount(1)}
            disabled={!canScrollRight}
            aria-label={`Scroll ${title} right`}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#E8E8ED] text-[#1D1D1F] transition-all duration-200 ease-out hover:scale-105 hover:bg-[#DFDFE5] active:scale-95 disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:scale-100"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}

