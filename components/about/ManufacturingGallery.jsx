
"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const machineImages = [
  { src: "/images/machinery/machine-1.jpeg", alt: "Industrial press machine" },
  { src: "/images/machinery/machine-2.jpeg", alt: "Shade net processing machine" },
  { src: "/images/machinery/machine-3.jpeg", alt: "Industrial production machinery" },
  { src: "/images/machinery/machine-4.jpeg", alt: "Shade net manufacturing machine" },
  { src: "/images/machinery/machine-5.jpeg", alt: "Shade net production equipment" },
  { src: "/images/machinery/machine-6.jpeg", alt: "Industrial manufacturing equipment" },
];

export default function ManufacturingGallery() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      setActiveIndex((current) => (current + 1) % machineImages.length);
    }, 1500);

    return () => clearInterval(interval);
  }, [isPaused]);

  return (
    <div
      className="group relative w-full overflow-hidden rounded-2xl"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-gray-100">
        {machineImages.map((machine, index) => (
          <div
            key={machine.src}
            className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
              activeIndex === index ? "z-10 opacity-100" : "z-0 opacity-0"
            }`}
          >
            <Image
              src={machine.src}
              alt={machine.alt}
              fill
              priority={index === 0}
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
          </div>
        ))}
      </div>

      <div className="absolute bottom-4 left-1/2 z-20 flex -translate-x-1/2 gap-2">
        {machineImages.map((_, index) => (
          <button
            key={index}
            type="button"
            aria-label={`Show machine image ${index + 1}`}
            onClick={() => setActiveIndex(index)}
            className={`h-2 rounded-full transition-all duration-300 ${
              activeIndex === index
                ? "w-7 bg-white"
                : "w-2 bg-white/60 hover:bg-white"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
