
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
    ArrowLeft,
    ArrowRight,
    ArrowUpRight,
    CheckCircle2,
} from "lucide-react";
import { Suspense } from "react";
import { shadeDensities } from "@/data/shadeDensities";
import ScrollReveal from "@/components/ui/ScrollReveal";
import type { Metadata } from "next";

type Props = {
    params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
    return shadeDensities.map((density) => ({
        slug: density.slug,
    }));
}

export async function generateMetadata({
    params,
}: Props): Promise<Metadata> {
    const { slug } = await params;

    const density = shadeDensities.find((item) => item.slug === slug);

    if (!density) {
        return {
            title: "Shade Net Not Found",
        };
    }

    return {
        title: `${density.percentage} Shade Net Manufacturer in Gujarat`,
        description: `${density.subtitle}. Maruti Agro Net Industries manufactures ${density.percentage} shade nets using 100% virgin HDPE raw material with Tape x Tape manufacturing.`,
        alternates: {
            canonical: `/products/shade-density/${density.slug}`,
        },
        openGraph: {
            title: `${density.percentage} Shade Net | Maruti Agro Net Industries`,
            description: density.subtitle,
            type: "website",
        },
    };
}


export default function ShadeDensityDetailPage({ params }: Props) {
    return (
        <Suspense
            fallback={
                <div className="flex min-h-[60vh] items-center justify-center">
                    <p className="text-sm font-medium text-[#398A42]">
                        Loading shade net details...
                    </p>
                </div>
            }
        >
            <ShadeDensityDetailContent params={params} />
        </Suspense>
    );
}

async function ShadeDensityDetailContent({ params }: Props) {
    const { slug } = await params;

    const density = shadeDensities.find(
        (item) => item.slug === slug
    );

    if (!density) {
        notFound();
    }

    const otherDensities = shadeDensities.filter(
        (item) => item.slug !== density.slug
    );

    return (
        <main className="overflow-hidden bg-white">

            {/* PRODUCT HERO */}
            <section className="bg-[#F5F8F4]">
                <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:px-10 lg:py-24">

                    {/* PRODUCT CONTENT */}
                    <div>
                        <ScrollReveal>
                            <Link
                                href="/products/shade-density"
                                className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-[#398A42] transition-all hover:gap-3"
                            >
                                <ArrowLeft size={16} />
                                Back to Shade Densities
                            </Link>
                        </ScrollReveal>


                        <ScrollReveal delay={200}>
                            {/* <span className="mt-2 inline-flex rounded-full bg-[#E3F0E1] px-4 py-2 text-sm font-bold text-[#286C35]">
                {density.percentage} Shade Density
              </span> */}

                            <h1 className="mt-3 text-4xl font-extrabold leading-tight tracking-tight text-[#263A2A] sm:text-5xl lg:text-6xl">
                                {density.name}
                            </h1>
                        </ScrollReveal>

                        <ScrollReveal delay={300}>
                            <p className="mt-4 text-lg font-semibold text-[#398A42]">
                                {density.shadeLevel}
                            </p>

                            <p className="mt-4 text-lg leading-8 text-gray-600">
                                {density.subtitle}
                            </p>
                        </ScrollReveal>

                        <ScrollReveal delay={400}>
                            <p className="mt-5 max-w-xl text-base leading-8 text-gray-600">
                                {density.description}
                            </p>
                        </ScrollReveal>

                        <ScrollReveal delay={500}>
                            <div className="mt-9 flex flex-wrap gap-4">
                                <Link
                                    href="/contact-us#contact-form"
                                    className="inline-flex items-center gap-3 rounded-full bg-[#286C35] px-7 py-4 text-sm font-bold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-[#1D5429]"
                                >
                                    Request a Quote
                                    <ArrowUpRight size={18} />
                                </Link>

                                <a
                                    href="https://wa.me/919104146133?text=Hello%20Maruti%20Agro%20Net%20Industries%2C%20I%20am%20interested%20in%20your%20shade%20net%20products."
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 rounded-full border border-[#286C35] px-7 py-4 text-sm font-bold text-[#286C35] transition-all hover:bg-[#EAF4E8]"
                                >
                                    WhatsApp Enquiry
                                </a>
                            </div>
                        </ScrollReveal>
                    </div>

                    {/* PRODUCT IMAGE */}
                    <ScrollReveal delay={150}>
                        <div className="relative aspect-[5/4] overflow-hidden rounded-3xl shadow-xl">
                            <Image
                                src={density.image}
                                alt={`${density.percentage} HDPE shade net manufactured by Maruti Agro Net Industries in Gujarat`}
                                fill
                                priority
                                quality={75}
                                sizes="(max-width: 1024px) 100vw, 50vw"
                                className="object-cover transition-transform duration-700 hover:scale-105"
                            />

                            <div className="absolute bottom-5 left-5 rounded-xl border border-white/30 bg-white/95 px-5 py-3 shadow-lg backdrop-blur-sm">
                                <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                                    Shade Coverage
                                </p>
                                <p className="mt-1 text-2xl font-extrabold text-[#286C35]">
                                    {density.percentage}
                                </p>
                            </div>
                        </div>
                    </ScrollReveal>

                </div>
            </section>

            {/* PRODUCT OVERVIEW AND FEATURES */}
            <section className="mx-auto grid max-w-7xl gap-14 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:px-10 lg:py-24">

                <div>
                    <ScrollReveal>
                        <p className="text-sm font-bold uppercase tracking-[2px] text-[#398A42]">
                            Product Overview
                        </p>

                        <h2 className="mt-3 text-3xl font-bold text-[#263A2A]">
                            Understanding {density.percentage} Shade Coverage
                        </h2>

                        <p className="mt-5 leading-8 text-gray-600">
                            {density.description}
                        </p>
                    </ScrollReveal>
                </div>

                <div>
                    <ScrollReveal>
                        <p className="text-sm font-bold uppercase tracking-[2px] text-[#398A42]">
                            Key Features
                        </p>

                        <h2 className="mt-3 text-3xl font-bold text-[#263A2A]">
                            Product Highlights
                        </h2>
                    </ScrollReveal>

                    <div className="mt-7 space-y-4">
                        {density.features.map((feature, index) => (
                            <ScrollReveal key={feature} delay={index * 80}>
                                <div className="flex items-start gap-3">
                                    <CheckCircle2
                                        size={21}
                                        className="mt-0.5 shrink-0 text-[#398A42]"
                                    />
                                    <p className="text-gray-600">{feature}</p>
                                </div>
                            </ScrollReveal>
                        ))}
                    </div>
                </div>

            </section>

            {/* APPLICATIONS */}
            <section className="bg-[#F5F8F4] py-20 lg:py-24">
                <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

                    <ScrollReveal>
                        <p className="text-sm font-bold uppercase tracking-[2px] text-[#398A42]">
                            Practical Applications
                        </p>

                        <h2 className="mt-3 text-3xl font-bold text-[#263A2A] sm:text-4xl">
                            Where Can You Use {density.percentage} Shade Nets?
                        </h2>

                        <p className="mt-5 max-w-3xl leading-8 text-gray-600">
                            Explore applications where this level of shade coverage
                            may be suitable, depending on the growing environment
                            and specific requirements.
                        </p>
                    </ScrollReveal>

                    <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                        {density.applications.map((application, index) => (
                            <ScrollReveal
                                key={application}
                                delay={(index % 4) * 100}
                                className="h-full"
                            >
                                <div className="h-full rounded-2xl border border-[#E6EDE3] bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                                    <span className="text-sm font-bold text-[#398A42]">
                                        0{index + 1}
                                    </span>

                                    <h3 className="mt-4 text-lg font-semibold leading-7 text-[#263A2A]">
                                        {application}
                                    </h3>
                                </div>
                            </ScrollReveal>
                        ))}
                    </div>

                </div>
            </section>

            {/* SPECIFICATIONS */}
            <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10 lg:py-24">

                <ScrollReveal>
                    <p className="text-sm font-bold uppercase tracking-[2px] text-[#398A42]">
                        Product Information
                    </p>

                    <h2 className="mt-3 text-3xl font-bold text-[#263A2A]">
                        Technical Specifications
                    </h2>
                </ScrollReveal>

                <div className="mt-8 overflow-hidden rounded-2xl border border-[#E7EDE6]">
                    {density.specifications.map((specification, index) => (
                        <div
                            key={specification.label}
                            className={`grid grid-cols-2 gap-4 px-5 py-5 sm:px-7 ${index % 2 === 0 ? "bg-[#F5F8F4]" : "bg-white"
                                }`}
                        >
                            <span className="text-sm font-semibold text-[#38443A]">
                                {specification.label}
                            </span>

                            <span className="text-sm text-gray-600">
                                {specification.value}
                            </span>
                        </div>
                    ))}
                </div>

            </section>

            {/* OTHER SHADE DENSITIES */}
            <section className="bg-[#F5F8F4] py-20 lg:py-24">
                <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

                    <ScrollReveal>
                        <p className="text-sm font-bold uppercase tracking-[2px] text-[#398A42]">
                            Explore More
                        </p>

                        <h2 className="mt-3 text-3xl font-bold text-[#263A2A] sm:text-4xl">
                            Explore Other Shade Densities
                        </h2>
                    </ScrollReveal>

                    <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                        {otherDensities.map((item) => (
                            <Link
                                key={item.slug}
                                href={`/products/shade-density/${item.slug}`}
                                className="group flex items-center justify-between gap-4 rounded-2xl border border-[#E5EBE2] bg-white p-5 transition-all hover:-translate-y-1 hover:shadow-lg"
                            >
                                <div>
                                    <p className="text-xl font-bold text-[#263A2A] group-hover:text-[#398A42]">
                                        {item.name}
                                    </p>

                                    <p className="mt-1 text-sm text-gray-500">
                                        {item.shadeLevel}
                                    </p>
                                </div>

                                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F0F6EE] text-[#398A42] transition-colors group-hover:bg-[#286C35] group-hover:text-white">
                                    <ArrowUpRight size={19} />
                                </span>
                            </Link>
                        ))}
                    </div>

                    <div className="mt-8">
                        <Link
                            href="/products/shade-density"
                            className="inline-flex items-center gap-2 text-sm font-bold text-[#398A42] hover:gap-3"
                        >
                            <ArrowLeft size={16} />
                            View All Shade Densities
                        </Link>
                    </div>

                </div>
            </section>

            {/* FINAL CTA */}
            <section className="px-5 py-20 sm:px-8 lg:px-10">
                <div className="mx-auto max-w-7xl rounded-3xl bg-[#205D2D] px-7 py-14 text-center sm:px-12 lg:py-20">

                    <ScrollReveal>
                        <p className="text-sm font-bold uppercase tracking-[2px] text-[#B9E3B9]">
                            Let's Discuss Your Requirements
                        </p>

                        <h2 className="mx-auto mt-4 max-w-3xl text-3xl font-extrabold text-white sm:text-4xl">
                            Looking for the Right Shade Net?
                        </h2>

                        <p className="mx-auto mt-5 max-w-2xl leading-8 text-white/80">
                            Contact Maruti Agro Net Industries to discuss your
                            shade density, colour preferences and product requirements.
                        </p>

                        <Link
                            href="/contact-us#contact-form"
                            className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-sm font-bold text-[#286C35] transition-all hover:-translate-y-1 hover:bg-[#EAF4E8]"
                        >
                            Request a Quote
                            <ArrowRight size={17} />
                        </Link>
                    </ScrollReveal>

                </div>
            </section>

        </main>
    );
}
