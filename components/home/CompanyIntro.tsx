
"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Users,
  Store,
  TrendingUp,
  CalendarDays,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

const companyStats = [
  {
    target: 2022,
    prefix: "",
    suffix: "",
    label: "Established",
    icon: CalendarDays,
  },
  {
    target: 25,
    prefix: "₹",
    suffix: " Cr+",
    label: "Total Sales",
    icon: TrendingUp,
  },
  {
    target: 40,
    prefix: "",
    suffix: "+",
    label: "Team Members",
    icon: Users,
  },
  {
    target: 50,
    prefix: "",
    suffix: "+",
    label: "Traders Network",
    icon: Store,
  },
];

const features = [
  "Tape x Tape HDPE shade net manufacturing",
  "100% virgin HDPE raw material across all products",
  "Multiple shade net colours and options",
  "Dedicated machinery for shade net production",
];

const colours = [
  { name: "Green", color: "#25833c" },
  { name: "Black", color: "#171717" },
  { name: "Beige", color: "#d7c29a" },
  { name: "White", color: "#f5f5f5" },
];

function AnimatedCounter({
  target,
  prefix = "",
  suffix = "",
  start,
}: {
  target: number;
  prefix?: string;
  suffix?: string;
  start: boolean;
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) {
      setCount(0);
      return;
    }

    const duration = 2000;
    const startTime = performance.now();
    let animationFrame: number;

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);

      const easedProgress = 1 - Math.pow(1 - progress, 4);
      setCount(Math.floor(target * easedProgress));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      } else {
        setCount(target);
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationFrame);
  }, [target, start]);

  return (
    <>
      {prefix}
      {count.toLocaleString("en-IN")}
      {suffix}
    </>
  );
}

export default function CompanyIntro() {
  const sectionRef = useRef<HTMLElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  const [isVisible, setIsVisible] = useState(false);
  const [isStatsVisible, setIsStatsVisible] = useState(false);

  useEffect(() => {
    const element = sectionRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);


  useEffect(() => {
    const element = statsRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsStatsVisible(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.3,
      }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);


  return (
    <section
      ref={sectionRef}
      className="overflow-hidden bg-white py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">

        {/* Main Introduction */}
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14 xl:gap-16">

          {/* Factory Image */}
          <div
            className={`relative isolate transition-all duration-1000 ${isVisible
              ? "translate-x-0 opacity-100"
              : "-translate-x-10 opacity-0"
              }`}
          >
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-gray-100 shadow-lg">
              <Image
                src="/images/machinery/machine-2.jpeg"
                alt="Shade net manufacturing machinery at Maruti Agro Net Industries"
                fill
                priority={false}
                className="object-cover transition-transform duration-700 hover:scale-105"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />

              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-5 sm:p-6">
                <p className="text-lg font-semibold text-white">
                  Maruti Agro Net Industries
                </p>
                <p className="mt-1 text-sm text-white/80">
                  Shade Net Manufacturing
                </p>
              </div>
            </div>

            <div className="absolute -bottom-4 -right-3 -z-10 h-28 w-28 rounded-2xl bg-green-100 sm:-right-5 sm:h-36 sm:w-36" />
          </div>

          {/* Company Content */}
          <div
            className={`transition-all delay-200 duration-1000 ${isVisible
              ? "translate-y-0 opacity-100"
              : "translate-y-10 opacity-0"
              }`}
          >
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-green-700 sm:text-sm">
              <span className="h-[2px] w-7 bg-green-600" />
              About Our Company
            </span>

            <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-gray-900 sm:text-4xl lg:text-[2.65rem] xl:text-5xl">
              Manufacturing Quality
              <span className="block text-green-700">
                Shade Nets Since 2022
              </span>
            </h2>

            <p className="mt-5 text-sm leading-7 text-gray-600 sm:text-base sm:leading-8">
              Founded in 2022, Maruti Agro Net Industries is a shade net
              manufacturer in Gujarat, India, specialising in Tape x Tape
              HDPE shade nets for agricultural and other applications.
              We provide netting solutions for farming, greenhouses and
              various practical requirements.
            </p>

            {/* Features */}
            <div className="mt-6 space-y-3">
              {features.map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-green-600" />
                  <span className="text-sm font-medium leading-6 text-gray-700 sm:text-base">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            {/* Colour Options */}
            <div className="mt-6">
              <p className="mb-3 text-sm font-bold text-gray-900">
                Available Shade Net Colours
              </p>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
                {colours.map((item) => (
                  <div key={item.name} className="flex items-center gap-2">
                    <span
                      className="h-4 w-4 rounded-full border border-gray-300 shadow-sm"
                      style={{ backgroundColor: item.color }}
                    />
                    <span className="text-sm text-gray-600">
                      {item.name}
                    </span>
                  </div>
                ))}

                <span className="text-sm font-semibold text-green-700">
                  + Custom Colours
                </span>
              </div>
            </div>

            <Link
              href="/about-us"
              className="group mt-7 inline-flex items-center gap-2.5 rounded-lg bg-green-700 px-6 py-3.5 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-green-800 hover:shadow-lg"
            >
              Discover Our Company
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

        {/* Company Statistics */}
        <div
          ref={statsRef}
          className={`mt-16 grid grid-cols-2 gap-3 transition-all delay-300 duration-1000 sm:mt-20 sm:grid-cols-4 sm:gap-5 lg:mt-20 ${isVisible
            ? "translate-y-0 opacity-100"
            : "translate-y-10 opacity-0"
            }`}
        >
          {companyStats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.label}
                className="group rounded-xl border border-gray-100 bg-gray-50 p-4 transition-all duration-300 hover:-translate-y-1 hover:border-green-200 hover:bg-green-50 hover:shadow-lg sm:rounded-2xl sm:p-6 lg:p-7"
              >
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-green-100 text-green-700 transition-colors duration-300 group-hover:bg-green-700 group-hover:text-white sm:mb-4 sm:h-11 sm:w-11">
                  <Icon className="h-5 w-5" />
                </div>

                <h3 className="text-xl font-bold tracking-tight text-gray-900 sm:text-2xl lg:text-3xl">
                  <AnimatedCounter
                    target={stat.target}
                    prefix={stat.prefix}
                    suffix={stat.suffix}
                    start={isStatsVisible}
                  />
                </h3>

                <p className="mt-1.5 text-xs font-medium text-gray-500 sm:text-sm">
                  {stat.label}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
