import Image from "next/image";
import Link from "next/link";
import {
    ArrowRight,
    ArrowUpRight,
    CheckCircle2,
} from "lucide-react";
import { products } from "@/data/products";
import ScrollReveal from "@/components/ui/ScrollReveal";
import type { Metadata } from "next";


export const metadata: Metadata = {
    title: "HDPE Shade Nets & Agricultural Netting Products",
    description:
        "Explore HDPE shade nets and agricultural netting products from Maruti Agro Net Industries, a manufacturer in Gujarat, India. Discover shade densities, product options and colours.",
    alternates: {
        canonical: "/products",
    },
    openGraph: {
        title: "HDPE Shade Nets & Agricultural Netting Products | Maruti Agro Net Industries",
        description:
            "Explore shade net products manufactured by Maruti Agro Net Industries in Gujarat, India, with multiple shade densities and colour options.",
        type: "website",
    },
};


const shadeOptions = [
    {
        percentage: "35%",
        title: "Light Shade",
        image: "/images/products/shade-net-35.jpeg",
    },
    {
        percentage: "50%",
        title: "Moderate Shade",
        image: "/images/products/shade-net-50.jpeg",
    },
    {
        percentage: "75%",
        title: "High Shade",
        image: "/images/products/shade-net-75.jpeg",
    },
    {
        percentage: "90%",
        title: "Maximum Shade",
        image: "/images/products/shade-net-90.jpeg",
    },
];

const colours = [
    { name: "Green", color: "#278344" },
    { name: "Beige", color: "#D7C49A" },
    { name: "Black", color: "#252525" },
    { name: "White", color: "#F5F5F2" },
];

export default function ProductsPage() {
    return (
        <main className="overflow-hidden bg-white">

            {/* HERO SECTION */}
            <section className="relative isolate overflow-hidden bg-[#173D25]">
                <div className="absolute inset-0 -z-20">
                    <Image
                        src="/images/products/agriculture-nets.png"
                        alt="Agricultural shade net installation"
                        fill
                        priority
                        sizes="100vw"
                        className="object-cover opacity-35"
                    />
                </div>

                <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#102D1C]/95 via-[#153D27]/80 to-[#173D25]/40" />

                <div className="mx-auto flex min-h-[430px] max-w-7xl items-center px-5 py-20 sm:px-8 lg:min-h-[510px] lg:px-10">
                    <div className="max-w-3xl">

                        <ScrollReveal>
                            <span className="inline-flex items-center gap-3 text-sm font-bold uppercase tracking-[0.2em] text-[#A7D9A9]">
                                <span className="h-[2px] w-8 bg-[#A7D9A9]" />
                                Our Range Of Products
                            </span>
                        </ScrollReveal>

                        <ScrollReveal delay={100}>
                            <h1 className="mt-7 text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl md:text-6xl lg:text-6xl">
                                HDPE Shade Nets
                                <span className="mt-2 block text-[#A7D9A9]">
                                    & Agricultural Netting Solutions
                                </span>
                            </h1>
                        </ScrollReveal>

                        <ScrollReveal delay={200}>
                            <p className="mt-6 max-w-2xl text-base leading-8 text-white/80 sm:text-lg">
                                Discover HDPE shade nets manufactured by Maruti Agro Net
                                Industries in Gujarat, India. Explore our Tape x Tape
                                shade nets, multiple shade densities and agricultural
                                netting solutions for different applications.
                            </p>
                        </ScrollReveal>

                        <ScrollReveal delay={300}>
                            <Link
                                href="#product-categories"
                                className="mt-9 inline-flex items-center gap-3 rounded-full bg-white px-7 py-4 text-sm font-bold text-[#205D2D] transition-all duration-300 hover:-translate-y-1 hover:bg-[#EAF4E8]"
                            >
                                Explore Products
                                <ArrowRight size={18} />
                            </Link>
                        </ScrollReveal>

                    </div>
                </div>
            </section>

            {/* INTRODUCTION */}
            <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10 lg:py-24">
                <div className="mx-auto max-w-3xl text-center">

                    <ScrollReveal>
                        <p className="text-sm font-bold uppercase tracking-[2.5px] text-[#398A42]">
                            Explore Our Collection
                        </p>
                    </ScrollReveal>

                    <ScrollReveal delay={100}>
                        <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#263A2A] sm:text-4xl lg:text-5xl">
                            Our Product Categories
                        </h2>
                    </ScrollReveal>

                    <ScrollReveal delay={200}>
                        <p className="mt-5 text-base leading-8 text-gray-600">
                            Explore our range of HDPE shade nets and agricultural
                            netting products. Each product category offers different
                            features and applications to help you find a suitable
                            netting solution for your requirements.
                        </p>
                    </ScrollReveal>

                </div>

                {/* PRODUCT CARDS */}
                <div
                    id="product-categories"
                    className="mt-14 grid scroll-mt-28 gap-7 sm:grid-cols-2 lg:grid-cols-3"
                >
                    {products.map((product, index) => (
                        <ScrollReveal
                            key={product.slug}
                            delay={(index % 3) * 120}
                            className="h-full"
                        >
                            <Link
                                href={`/products/${product.slug}`}
                                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E8EDE7] bg-white transition-all duration-500 hover:-translate-y-2 hover:border-[#C8DDC8] hover:shadow-[0_20px_45px_rgba(35,80,40,0.12)]"
                            >
                                <div className="relative aspect-[5/3] overflow-hidden bg-[#F1F5EF]">
                                    <Image
                                        src={product.image}
                                        alt={product.name}
                                        fill
                                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                                    />

                                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-60" />

                                    <span className="absolute left-5 top-5 rounded-full border border-white/30 bg-white/90 px-3 py-1.5 text-xs font-bold text-[#286C35] backdrop-blur-sm">
                                        0{index + 1}
                                    </span>
                                </div>

                                <div className="flex flex-1 flex-col p-6 sm:p-7">
                                    <div className="flex items-start justify-between gap-3">
                                        <h3 className="text-xl font-bold leading-snug text-[#263A2A] transition-colors group-hover:text-[#398A42]">
                                            {product.name}
                                        </h3>

                                        <span className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F0F6EE] text-[#398A42] transition-all duration-300 group-hover:bg-[#286C35] group-hover:text-white">
                                            <ArrowUpRight size={18} />
                                        </span>
                                    </div>

                                    <p className="mt-3 text-sm leading-7 text-gray-600">
                                        {product.subtitle}
                                    </p>

                                    <div className="mt-6 flex items-center gap-2 border-t border-[#E9EEE7] pt-5 text-sm font-semibold text-[#398A42]">
                                        Explore Product
                                        <ArrowRight
                                            size={16}
                                            className="transition-transform duration-300 group-hover:translate-x-1"
                                        />
                                    </div>
                                </div>
                            </Link>
                        </ScrollReveal>
                    ))}
                </div>
            </section>



            {/* SHADE DENSITIES */}
            <section className="bg-[#F5F8F4] py-16 sm:py-20 lg:py-24">
                <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">

                    {/* SECTION HEADING */}
                    <div className="mx-auto max-w-3xl text-center">

                        <ScrollReveal>
                            <p className="text-sm font-bold uppercase tracking-[2px] text-[#398A42]">
                                Shade Options
                            </p>
                        </ScrollReveal>

                        <ScrollReveal delay={100}>
                            <h2 className="mt-4 text-3xl font-extrabold text-[#263A2A] sm:text-4xl">
                                Choose Your Shade Density
                            </h2>
                        </ScrollReveal>

                        <ScrollReveal delay={200}>
                            <p className="mt-5 leading-8 text-gray-600">
                                Our Tape x Tape HDPE shade nets are available in 35%,
                                50%, 75% and 90% shade densities. Manufactured using
                                100% virgin HDPE raw material, these options provide
                                different levels of shade coverage for agricultural
                                and other applications.
                            </p>
                        </ScrollReveal>

                    </div>

                    {/* SHADE DENSITY CARDS */}
                    <div className="mx-auto mt-12 grid max-w-6xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">

                        {shadeOptions.map((option, index) => {
                            const densitySlug = `${option.percentage.replace("%", "")}-shade-net`;

                            return (
                                <ScrollReveal
                                    key={option.percentage}
                                    delay={index * 100}
                                    className="h-full"
                                >
                                    <Link
                                        href={`/products/shade-density/${densitySlug}`}
                                        aria-label={`Explore ${option.percentage} shade net`}
                                        className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E4EBE1] bg-white p-4 transition-all duration-300 hover:-translate-y-2 hover:border-[#BBD5B9] hover:shadow-[0_18px_40px_rgba(38,88,45,0.12)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#398A42] focus-visible:ring-offset-4 sm:p-5"
                                    >

                                        {/* IMAGE */}
                                        <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-[#F1F5EF]">
                                            <Image
                                                src={option.image}
                                                alt={`${option.percentage} HDPE shade net by Maruti Agro Net Industries`}
                                                fill
                                                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                                                className="object-cover transition-transform duration-700 group-hover:scale-105"
                                            />

                                            <div className="absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/5" />
                                        </div>

                                        {/* CONTENT */}
                                        <div className="flex flex-1 flex-col items-center pt-5 text-center">

                                            <h3 className="text-3xl font-extrabold text-[#286C35]">
                                                {option.percentage}
                                            </h3>

                                            <p className="mt-2 text-sm font-semibold text-[#455347]">
                                                {option.title}
                                            </p>

                                            <span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-[#398A42] transition-all duration-300 group-hover:gap-3">
                                                Explore Product
                                                <ArrowUpRight size={16} />
                                            </span>

                                        </div>

                                    </Link>
                                </ScrollReveal>
                            );
                        })}

                    </div>

                </div>
            </section>


            {/* AVAILABLE COLOURS */}
            <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10 lg:py-24">
                <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">

                    <div>
                        <ScrollReveal>
                            <p className="text-sm font-bold uppercase tracking-[2px] text-[#398A42]">
                                Colour Options
                            </p>
                        </ScrollReveal>

                        <ScrollReveal delay={100}>
                            <h2 className="mt-4 text-3xl font-extrabold text-[#263A2A] sm:text-4xl">
                                Available in Multiple Colours
                            </h2>
                        </ScrollReveal>

                        <ScrollReveal delay={200}>
                            <p className="mt-5 leading-8 text-gray-600">
                                Our HDPE shade nets are available in four standard
                                colours: green, beige, black and white. Custom colour
                                options are also available to meet specific product
                                and project requirements.
                            </p>
                        </ScrollReveal>

                        <div className="mt-8 space-y-4">
                            {[
                                "Green, beige, black and white shade nets",
                                "Custom colour options available",
                                "Available in 35%, 50%, 75% and 90% shade densities",
                            ].map((item, index) => (
                                <ScrollReveal key={item} delay={index * 100}>
                                    <div className="flex items-center gap-3">
                                        <CheckCircle2
                                            size={19}
                                            className="shrink-0 text-[#398A42]"
                                        />
                                        <span className="text-sm text-gray-700">
                                            {item}
                                        </span>
                                    </div>
                                </ScrollReveal>
                            ))}
                        </div>
                    </div>

                    <div className="rounded-3xl bg-[#F5F8F4] p-7 sm:p-10">

                        <ScrollReveal>
                            <h3 className="text-xl font-bold text-[#263A2A]">
                                Standard Colour Range
                            </h3>
                        </ScrollReveal>

                        <div className="mt-8 grid grid-cols-2 gap-5">
                            {colours.map((colour, index) => (
                                <ScrollReveal
                                    key={colour.name}
                                    delay={index * 100}
                                >
                                    <div className="rounded-2xl border border-[#E5EBE2] bg-white p-5">
                                        <div
                                            className="h-16 w-full rounded-xl border border-black/5"
                                            style={{ backgroundColor: colour.color }}
                                        />
                                        <p className="mt-3 text-sm font-semibold text-[#344437]">
                                            {colour.name}
                                        </p>
                                    </div>
                                </ScrollReveal>
                            ))}
                        </div>

                        <ScrollReveal delay={300}>
                            <div className="mt-5 rounded-xl border border-dashed border-[#B8CEB6] p-4 text-center">
                                <p className="text-sm font-semibold text-[#398A42]">
                                    Custom Colours Available
                                </p>
                            </div>
                        </ScrollReveal>

                    </div>
                </div>
            </section>

            {/* FINAL CTA */}
            <section className="px-5 pb-20 sm:px-8 lg:px-10 lg:pb-24">
                <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl bg-[#205D2D] px-7 py-14 text-center sm:px-12 lg:py-20">

                    <ScrollReveal>
                        <p className="text-sm font-bold uppercase tracking-[2px] text-[#B9E3B9]">
                            Let's Discuss Your Requirements
                        </p>
                    </ScrollReveal>

                    <ScrollReveal delay={100}>
                        <h2 className="mx-auto mt-4 max-w-3xl text-3xl font-extrabold text-white sm:text-4xl lg:text-5xl">
                            Looking for the Right Netting Solution?
                        </h2>
                    </ScrollReveal>

                    <ScrollReveal delay={200}>
                        <p className="mx-auto mt-5 max-w-2xl leading-8 text-white/80">
                            Contact Maruti Agro Net Industries to enquire about
                            our HDPE shade nets, available shade densities,
                            colour options and agricultural netting products.
                        </p>
                    </ScrollReveal>

                    <ScrollReveal delay={300}>
                        <Link
                            href="/contact-us#contact-form"
                            className="mt-9 inline-flex items-center gap-3 rounded-full bg-white px-8 py-4 text-sm font-bold text-[#286C35] transition-all duration-300 hover:-translate-y-1 hover:bg-[#EAF4E8]"
                        >
                            Request a Quote
                            <ArrowUpRight size={18} />
                        </Link>
                    </ScrollReveal>

                </div>
            </section>

        </main>
    );
}
