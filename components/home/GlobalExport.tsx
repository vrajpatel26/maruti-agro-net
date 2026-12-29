
"use client";

import Image from "next/image";
import Link from "next/link";
import {
    ArrowUpRight,
    Globe2,
    ShieldCheck,
    Handshake,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

const exportHighlights = [
    {
        icon: Globe2,
        title: "International Reach",
        description: "Connecting with international markets.",
    },
    {
        icon: ShieldCheck,
        title: "Quality Focus",
        description: "HDPE netting solutions made with 100% virgin material.",
    },
    {
        icon: Handshake,
        title: "Global Partnerships",
        description: "Building lasting business relationships.",
    },
];

export default function GlobalExport() {
    const sectionRef = useRef<HTMLElement>(null);
    const [isVisible, setIsVisible] = useState(false);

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

    return (
        <section
            ref={sectionRef}
            className="overflow-hidden bg-[#F5F8F4] py-16 sm:py-20 lg:py-24"
        >
            <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">

                <div className="grid items-center gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-6 xl:gap-10">

                    {/* Export Content */}
                    <div
                        className={`relative z-10 transition-all duration-1000 ${
                            isVisible
                                ? "translate-y-0 opacity-100"
                                : "translate-y-8 opacity-0"
                        }`}
                    >
                        <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-green-700 sm:text-sm">
                            <span className="h-[2px] w-7 bg-green-600" />
                            Global Export Network
                        </span>

                        <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-[#263A2A] sm:text-4xl lg:text-[2.65rem] xl:text-5xl">
                            Connecting Quality
                            <span className="block text-green-700">
                                 Across Global Markets
                            </span>
                        </h2>

                        <p className="mt-5 max-w-xl text-sm leading-7 text-gray-600 sm:text-base sm:leading-8">
                            Maruti Agro Net Industries extends its reach beyond
                            India, supplying HDPE shade netting solutions to
                            international markets and serving customers across
                            different regions.
                        </p>

                        {/* Export Highlights */}
                        <div className="mt-8 grid grid-cols-3 gap-3 sm:gap-5">
                            {exportHighlights.map((item) => {
                                const Icon = item.icon;

                                return (
                                    <div key={item.title} className="min-w-0">
                                        <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-green-100 text-green-700 sm:h-11 sm:w-11">
                                            <Icon className="h-5 w-5" />
                                        </div>

                                        <h3 className="text-xs font-bold leading-5 text-[#263A2A] sm:text-sm">
                                            {item.title}
                                        </h3>

                                        <p className="mt-1 text-[11px] leading-5 text-gray-500 sm:text-xs">
                                            {item.description}
                                        </p>
                                    </div>
                                );
                            })}
                        </div>

                        {/* CTA */}
                        <Link
                            href="/contact-us#contact-form"
                            className="group mt-9 inline-flex min-h-12 items-center gap-3 rounded-lg bg-green-700 px-6 py-3.5 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-green-800 hover:shadow-lg"
                        >
                            Discuss Export Enquiry
                            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                        </Link>
                    </div>

                    {/* Animated Global Export Map */}
                    <div
                        className={`relative min-w-0 transition-all delay-200 duration-1000 ${
                            isVisible
                                ? "translate-x-0 opacity-100"
                                : "translate-x-8 opacity-0"
                        }`}
                    >
                      

                        {/* Map Image */}
                        <div className="relative flex min-h-[240px] items-center justify-center sm:min-h-[350px] lg:min-h-[480px] xl:min-h-[540px]">
                            <Image
                                src="/images/global/home-export-light-animated.svg"
                                alt="Animated world map illustrating Maruti Agro Net Industries' global export connections from India"
                                width={1920}
                                height={900}
                                unoptimized
                                priority={false}
                                className="relative z-10 h-auto w-full object-contain lg:w-[125%] lg:max-w-none lg:-ml-[12.5%] xl:w-[130%] xl:-ml-[15%]"
                                sizes="(max-width: 1024px) 100vw, 70vw"
                            />
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
