
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";
import { shadeDensities } from "@/data/shadeDensities";
import ScrollReveal from "@/components/ui/ScrollReveal";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "HDPE Shade Nets – 35%, 50%, 75% and 90% Shade Density",
  description:
    "Explore 35%, 50%, 75% and 90% HDPE shade nets manufactured by Maruti Agro Net Industries in Gujarat, India. Made using 100% virgin HDPE raw material with Tape x Tape manufacturing.",
  alternates: {
    canonical: "/products/shade-density",
  },
  openGraph: {
    title: "HDPE Shade Nets – Multiple Shade Density Options",
    description:
      "Explore HDPE shade nets in 35%, 50%, 75% and 90% shade densities from Maruti Agro Net Industries.",
    type: "website",
  },
};

export default function ShadeDensityPage() {
  return (
    <main className="overflow-hidden bg-white">

      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-[#173D25]">
        <div className="absolute inset-0">
          <Image
            src="/images/products/agriculture-nets.png"
            alt="Agricultural shade net installation"
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-30"
          />
        </div>

        <div className="absolute inset-0 bg-gradient-to-r from-[#102D1C]/95 via-[#153D27]/85 to-[#173D25]/60" />

        <div className="relative mx-auto flex min-h-[390px] max-w-7xl items-center px-5 py-16 sm:px-8 lg:min-h-[450px] lg:px-10">
          <div className="max-w-3xl">

            <ScrollReveal>
              <Link
                href="/products"
                className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-[#B9E3B9] transition-colors hover:text-white"
              >
                <ArrowRight className="rotate-180" size={16} />
                Back to Products
              </Link>
            </ScrollReveal>

            <ScrollReveal delay={100}>
              <p className="text-sm font-bold uppercase tracking-[2.5px] text-[#A7D9A9]">
                Explore Our Shade Options
              </p>
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <h1 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
                Shade Nets for
                <span className="mt-2 block text-[#A7D9A9]">
                  Every Requirement.
                </span>
              </h1>
            </ScrollReveal>

            <ScrollReveal delay={300}>
              <p className="mt-6 max-w-2xl text-base leading-8 text-white/80 sm:text-lg">
                Explore our range of Tape x Tape HDPE shade nets,
                manufactured using 100% virgin HDPE raw material and
                available in 35%, 50%, 75% and 90% shade densities.
                Choose a suitable option for agricultural, nursery
                and outdoor shading requirements.
              </p>
            </ScrollReveal>

          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10 lg:py-20">

        <div className="mx-auto max-w-3xl text-center">
          <ScrollReveal>
            <p className="text-sm font-bold uppercase tracking-[2px] text-[#398A42]">
              Our Shade Density Range
            </p>
          </ScrollReveal>

          <ScrollReveal delay={100}>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#263A2A] sm:text-4xl">
              Find the Right Shade Coverage
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <p className="mt-5 leading-8 text-gray-600">
              Different growing environments require different
              levels of shade. Explore our available densities
              and learn more about their features and applications.
            </p>
          </ScrollReveal>
        </div>

        {/* DENSITY CARDS */}
        <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">

          {shadeDensities.map((density, index) => (
            <ScrollReveal
              key={density.slug}
              delay={(index % 4) * 100}
              className="h-full"
            >
              <Link
                href={`/products/shade-density/${density.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E8EDE7] bg-white transition-all duration-500 hover:-translate-y-2 hover:border-[#C8DDC8] hover:shadow-[0_20px_45px_rgba(35,80,40,0.12)]"
              >
                {/* IMAGE */}
                <div className="relative aspect-[4/3] overflow-hidden bg-[#F1F5EF]">

                  <Image
                    src={density.image}
                    alt={`${density.name} - Maruti Agro Net Industries`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />

                  <span className="absolute left-4 top-4 rounded-full bg-white/95 px-4 py-2 text-xs font-bold text-[#286C35] shadow-sm">
                    {density.percentage} Density
                  </span>

                  <div className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#286C35] transition-all duration-300 group-hover:bg-[#286C35] group-hover:text-white">
                    <ArrowUpRight size={19} />
                  </div>
                </div>

                {/* DETAILS */}
                <div className="flex flex-1 flex-col p-6">

                  <h3 className="text-xl font-bold text-[#263A2A] transition-colors group-hover:text-[#398A42]">
                    {density.name}
                  </h3>

                  <p className="mt-2 text-sm font-semibold text-[#398A42]">
                    {density.shadeLevel}
                  </p>

                  <p className="mt-3 flex-1 text-sm leading-7 text-gray-600">
                    {density.subtitle}
                  </p>

                  <div className="mt-5 flex items-center gap-2 border-t border-[#E9EEE7] pt-5 text-sm font-bold text-[#398A42]">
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

      {/* PRODUCT INFORMATION */}
      <section className="bg-[#F5F8F4] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">

            <ScrollReveal>
              <div>
                <p className="text-sm font-bold uppercase tracking-[2px] text-[#398A42]">
                  Manufacturing Quality
                </p>

                <h2 className="mt-4 text-3xl font-extrabold text-[#263A2A] sm:text-4xl">
                  Shade Net Solutions Manufactured with Care
                </h2>

                <p className="mt-5 leading-8 text-gray-600">
                  At Maruti Agro Net Industries, we manufacture Tape x Tape
                  HDPE shade nets using 100% virgin HDPE raw material across
                  all our products. Our range is available in 35%, 50%, 75%
                  and 90% shade densities, with green, beige, black and white
                  colour options, along with custom colours.
                </p>

                <Link
                  href="/contact-us"
                  className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#286C35] px-7 py-4 text-sm font-bold text-white transition-all hover:-translate-y-1 hover:bg-[#1D5429]"
                >
                  Discuss Your Requirements
                  <ArrowUpRight size={17} />
                </Link>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={150}>
              <div className="rounded-3xl border border-[#E4EBE1] bg-white p-7 sm:p-9">

                <h3 className="text-xl font-bold text-[#263A2A]">
                  Our Product Highlights
                </h3>

                <div className="mt-7 space-y-5">
                  {[
                    "100% virgin HDPE raw material across all products",
                    "Four shade density options: 35%, 50%, 75% and 90%",
                    "Tape x Tape manufacturing",
                    "Green, beige, black and white colour options",
                    "Custom colour availability",
                  ].map((feature) => (
                    <div key={feature} className="flex items-start gap-3">
                      <CheckCircle2
                        size={20}
                        className="mt-0.5 shrink-0 text-[#398A42]"
                      />
                      <p className="text-sm leading-6 text-gray-600">
                        {feature}
                      </p>
                    </div>
                  ))}
                </div>

              </div>
            </ScrollReveal>

          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="px-5 py-16 sm:px-8 lg:px-10 lg:py-20">
        <div className="mx-auto max-w-7xl rounded-3xl bg-[#205D2D] px-7 py-14 text-center sm:px-12 lg:py-16">

          <ScrollReveal>
            <p className="text-sm font-bold uppercase tracking-[2px] text-[#B9E3B9]">
              Need Help Choosing?
            </p>

            <h2 className="mx-auto mt-4 max-w-3xl text-3xl font-extrabold text-white sm:text-4xl">
              Find the Right Shade Net for Your Requirements
            </h2>

            <p className="mx-auto mt-5 max-w-2xl leading-8 text-white/80">
              Contact our team to discuss shade densities,
              colour options and your specific requirements.
            </p>

            <Link
              href="/contact-us#contact-form"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-sm font-bold text-[#286C35] transition-all hover:-translate-y-1 hover:bg-[#EAF4E8]"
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
