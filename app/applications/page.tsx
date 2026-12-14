
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { applications } from "@/data/applications";
import ScrollReveal from "@/components/ui/ScrollReveal";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Shade Net Applications | Maruti Agro Net Industries",
  description:
    "Explore shade net applications for agriculture, greenhouses, nurseries, parking areas, construction sites and outdoor spaces. Discover solutions from Maruti Agro Net Industries, Gujarat.",
  alternates: {
    canonical: "/applications",
  },
  openGraph: {
    title: "Shade Net Applications | Maruti Agro Net Industries",
    description:
      "Discover how shade nets can be used in agriculture, greenhouses, parking areas, construction and other applications.",
    url: "/applications",
    siteName: "Maruti Agro Net Industries",
    type: "website",
  },
};

export default function ApplicationsPage() {

  const applicationsSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Shade Net Applications",
    description:
      "Explore shade net applications for agriculture, greenhouses, nurseries, parking areas, construction sites and outdoor spaces.",
    url: "https://www.marutiagronet.com/applications",
    mainEntity: {
      "@type": "ItemList",
      itemListElement: applications.map((application, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: application.title,
        url: `https://www.marutiagronet.com/applications/${application.slug}`,
      })),
    },
  };

  return (
    <main className="overflow-hidden bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(applicationsSchema),
        }}
      />
      
      {/* HERO SECTION */}
      <section

        className="relative isolate overflow-hidden bg-[#173D25]">
        <div className="absolute inset-0 -z-20">
          <Image
            src="/images/hero-farm.png"
            alt="Shade net applications for agriculture and outdoor spaces"
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-35"
          />
        </div>

        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#102D1C]/95 via-[#153D27]/80 to-[#173D25]/40" />

        <div className="mx-auto flex min-h-[390px] max-w-7xl items-center px-5 py-16 sm:min-h-[420px] sm:px-8 sm:py-18 lg:min-h-[460px] lg:px-10 lg:py-20">
          <div className="max-w-2xl">
            <ScrollReveal>
              <span className="inline-flex items-center gap-3 text-sm font-bold uppercase tracking-[0.2em] text-[#A7D9A9]">
                <span className="h-[2px] w-8 bg-[#A7D9A9]" />
                Our Applications
              </span>
            </ScrollReveal>

            <ScrollReveal delay={100}>
              <h1 className="mt-7 text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl md:text-6xl lg:text-6xl">
                Shade Net Solutions
                <span className="mt-2 block text-[#A7D9A9]">
                  For Every Application.
                </span>
              </h1>
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <p className="mt-6 max-w-2xl text-base leading-8 text-white/80 sm:text-lg">
                Discover shade net applications for agriculture, greenhouses, nurseries,
                parking areas, construction sites and outdoor spaces. Explore how
                Maruti Agro Net Industries' HDPE shade nets serve different practical needs.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={300}>
              <Link
                href="#application-categories"
                className="mt-9 inline-flex items-center gap-3 rounded-full bg-white px-7 py-4 text-sm font-bold text-[#205D2D] transition-all duration-300 hover:-translate-y-1 hover:bg-[#EAF4E8]"
              >
                Explore Applications
                <ArrowRight size={18} />
              </Link>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* APPLICATION CATEGORIES */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10 lg:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <ScrollReveal>
            <p className="text-sm font-bold uppercase tracking-[2.5px] text-[#398A42]">
              Explore Our Applications
            </p>
          </ScrollReveal>

          <ScrollReveal delay={100}>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#263A2A] sm:text-4xl lg:text-5xl">
              Applications of Shade Nets
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <p className="mt-5 text-base leading-8 text-gray-600">
              Our shade nets are suitable for a variety of environments.
              Explore each application to learn more about its uses and
              benefits.
            </p>
          </ScrollReveal>
        </div>

        {/* APPLICATION CARDS */}
        <div
          id="application-categories"
          className="mt-14 grid scroll-mt-28 gap-7 sm:grid-cols-2 lg:grid-cols-3"
        >
          {applications.map((application, index) => (
            <ScrollReveal
              key={application.slug}
              delay={(index % 3) * 120}
              className="h-full"
            >
              <Link
                href={`/applications/${application.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E8EDE7] bg-white transition-all duration-500 hover:-translate-y-2 hover:border-[#C8DDC8] hover:shadow-[0_20px_45px_rgba(35,80,40,0.12)]"
              >
                {/* IMAGE */}
                <div className="relative aspect-[5/3] overflow-hidden bg-[#F1F5EF]">
                  <Image
                    src={application.image}
                    alt={`${application.title} shade net application`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-60" />

                  <span className="absolute left-5 top-5 rounded-full border border-white/30 bg-white/90 px-3 py-1.5 text-xs font-bold text-[#286C35] backdrop-blur-sm">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                {/* CARD CONTENT */}
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-xl font-bold leading-snug text-[#263A2A] transition-colors group-hover:text-[#398A42]">
                      {application.title}
                    </h3>

                    <span className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F0F6EE] text-[#398A42] transition-all duration-300 group-hover:bg-[#286C35] group-hover:text-white">
                      <ArrowUpRight size={18} />
                    </span>
                  </div>

                  <p className="mt-3 text-sm leading-7 text-gray-600">
                    {application.shortDescription}
                  </p>

                  <div className="mt-6 flex items-center gap-2 border-t border-[#E9EEE7] pt-5 text-sm font-semibold text-[#398A42]">
                    Explore Application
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
              Looking for the Right Shade Net Solution?
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <p className="mx-auto mt-5 max-w-2xl leading-8 text-white/80">
              Get in touch with Maruti Agro Net Industries to discuss your
              requirements and explore suitable applications.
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
