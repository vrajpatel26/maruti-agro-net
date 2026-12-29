
"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent,
  type ReactNode,
} from "react";

type Props = {
  children: ReactNode;
};

export default function HorizontalTableScroll({ children }: Props) {
  const tableRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const [overflow, setOverflow] = useState(false);
  const [thumbWidth, setThumbWidth] = useState(0);
  const [position, setPosition] = useState(0);

  const updateScrollbar = useCallback(() => {
    const table = tableRef.current;
    const track = trackRef.current;

    if (!table) return;

    const hasOverflow = table.scrollWidth > table.clientWidth + 1;
    setOverflow(hasOverflow);

    if (!hasOverflow || !track) {
      setPosition(0);
      setThumbWidth(0);
      return;
    }

    const width = Math.max(
      48,
      (table.clientWidth / table.scrollWidth) * track.clientWidth
    );

    const maxScroll = table.scrollWidth - table.clientWidth;
    const maxPosition = track.clientWidth - width;

    setThumbWidth(width);
    setPosition(
      maxScroll > 0 ? (table.scrollLeft / maxScroll) * maxPosition : 0
    );
  }, []);

  useEffect(() => {
    const table = tableRef.current;
    if (!table) return;

    updateScrollbar();

    const observer = new ResizeObserver(updateScrollbar);
    observer.observe(table);

    if (table.firstElementChild) {
      observer.observe(table.firstElementChild);
    }

    window.addEventListener("resize", updateScrollbar);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateScrollbar);
    };
  }, [updateScrollbar]);

  useEffect(() => {
    if (overflow) updateScrollbar();
  }, [overflow, updateScrollbar]);

  const handleScroll = () => updateScrollbar();

  const scrollToPointer = (clientX: number) => {
    const table = tableRef.current;
    const track = trackRef.current;

    if (!table || !track || thumbWidth === 0) return;

    const rect = track.getBoundingClientRect();
    const maxScroll = table.scrollWidth - table.clientWidth;
    const maxPosition = track.clientWidth - thumbWidth;

    const nextPosition = Math.max(
      0,
      Math.min(
        maxPosition,
        clientX - rect.left - thumbWidth / 2
      )
    );

    table.scrollLeft =
      maxPosition > 0 ? (nextPosition / maxPosition) * maxScroll : 0;
  };

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    scrollToPointer(event.clientX);
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      scrollToPointer(event.clientX);
    }
  };

  return (
    <div>
      <div
        ref={tableRef}
        onScroll={handleScroll}
        className="overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {children}
      </div>

      {overflow && (
        <div className="bg-white px-4 py-3 sm:px-6">
          <div
            ref={trackRef}
            role="scrollbar"
            aria-label="Horizontal GSM table navigation"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={
              thumbWidth > 0 && trackRef.current
                ? Math.round(
                    (position /
                      Math.max(
                        1,
                        trackRef.current.clientWidth - thumbWidth
                      )) *
                      100
                  )
                : 0
            }
            tabIndex={0}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onKeyDown={(event) => {
              const table = tableRef.current;
              if (!table) return;

              if (event.key === "ArrowRight") {
                table.scrollBy({ left: 150, behavior: "smooth" });
              }

              if (event.key === "ArrowLeft") {
                table.scrollBy({ left: -150, behavior: "smooth" });
              }

              if (event.key === "Home") {
                table.scrollTo({ left: 0, behavior: "smooth" });
              }

              if (event.key === "End") {
                table.scrollTo({
                  left: table.scrollWidth,
                  behavior: "smooth",
                });
              }
            }}
            className="relative h-2.5 w-full touch-pan-y cursor-pointer rounded-full bg-[#E8EFE6] outline-none focus-visible:ring-2 focus-visible:ring-[#398A42]"
          >
            <div
              className="absolute left-0 top-0 h-2.5 rounded-full bg-[#398A42] shadow-sm"
              style={{
                width: `${thumbWidth}px`,
                transform: `translateX(${position}px)`,
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
}
