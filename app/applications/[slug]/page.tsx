
import Image from "next/image";
import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronRight,
} from "lucide-react";
import { applications } from "@/data/applications";
import ScrollReveal from "@/components/ui/ScrollReveal";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;

  const application = applications.find(
    (item) => item.slug === slug
  );

  if (!application) {
    notFound();
  }

  const description =
    application.shortDescription.length > 160
      ? `${application.shortDescription.slice(0, 157).trimEnd()}...`
      : application.shortDescription;

  const canonicalUrl = `https://www.marutiagronet.com/applications/${application.slug}`;

  return {
    title: `${application.title} | Maruti Agro Net Industries`,
    description,
    alternates: {
      canonical: `/applications/${application.slug}`,
    },
    openGraph: {
      title: `${application.title} | Maruti Agro Net Industries`,
      description,
      url: canonicalUrl,
      siteName: "Maruti Agro Net Industries",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `${application.title} | Maruti Agro Net Industries`,
      description,
    },
  };
}

export function generateStaticParams() {
  return applications.map((application) => ({
    slug: application.slug,
  }));
}

export default function ApplicationDetailPage({ params }: Props) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[60vh] items-center justify-center">
          <p className="text-sm font-medium text-[#398A42]">
            Loading application details...
          </p>
        </div>
      }
    >
      <ApplicationDetailContent params={params} />
    </Suspense>
  );
}

async function ApplicationDetailContent({ params }: Props) {
  const { slug } = await params;

  const application = applications.find(
    (item) => item.slug === slug
  );

  if (!application) notFound();

  const applicationUrl = `https://www.marutiagronet.com/applications/${application.slug}`;

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "name": `${application.title} | Maruti Agro Net Industries`,
        "description": application.shortDescription,
        "url": applicationUrl,
        "isPartOf": {
          "@type": "WebSite",
          "name": "Maruti Agro Net Industries",
          "url": "https://www.marutiagronet.com",
        },
        "breadcrumb": {
          "@id": `${applicationUrl}#breadcrumb`,
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${applicationUrl}#breadcrumb`,
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": "https://www.marutiagronet.com",
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Applications",
            "item": "https://www.marutiagronet.com/applications",
          },
          {
            "@type": "ListItem",
            "position": 3,
            "name": application.title,
            "item": applicationUrl,
          },
        ],
      },
    ],
  };

  return (
    <main className="bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
 
      {/* APPLICATION HERO */}
      <section className="overflow-hidden bg-[#F5F8F4]">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:px-10 lg:py-24">
          {/* APPLICATION CONTENT */}
          <div>
            <ScrollReveal>
              <Link
                href="/applications"
                className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-[#398A42] transition-all duration-300 hover:gap-3"
              >
                <ArrowLeft size={16} />
                Back to Applications
              </Link>
            </ScrollReveal>

            <ScrollReveal delay={100}>
              <p className="text-sm font-bold uppercase tracking-[2.5px] text-[#398A42]">
                Maruti Agro Net Industries
              </p>
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <h1 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight text-[#263A2A] sm:text-5xl lg:text-6xl">
                {application.title}
              </h1>
            </ScrollReveal>

            <ScrollReveal delay={300}>
              <p className="mt-5 text-lg leading-8 text-gray-600">
                {application.shortDescription}
              </p>
            </ScrollReveal>

            <ScrollReveal delay={400}>
              <p className="mt-5 max-w-xl text-base leading-8 text-gray-600">
                {application.description}
              </p>
            </ScrollReveal>

            <ScrollReveal delay={500}>
              <Link
                href="/contact-us#contact-form"
                className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#286C35] px-7 py-4 text-sm font-bold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-[#1D5429]"
              >
                Request a Quote
                <ArrowUpRight size={18} />
              </Link>
            </ScrollReveal>
          </div>

          {/* APPLICATION MAIN IMAGE */}
          <ScrollReveal delay={150}>
            <div className="group relative aspect-[5/4] overflow-hidden rounded-3xl shadow-xl">
              <Image
                src={application.image}
                alt={application.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* OVERVIEW AND FEATURES */}
      <section className="mx-auto grid max-w-7xl gap-14 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:px-10 lg:py-24">
        {/* OVERVIEW */}
        <div>
          <ScrollReveal>
            <p className="text-sm font-bold uppercase tracking-[2px] text-[#398A42]">
              Application Overview
            </p>
          </ScrollReveal>

          <ScrollReveal delay={100}>
            <h2 className="mt-3 text-3xl font-bold text-[#263A2A]">
              Shade Net Solutions for Different Needs
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <p className="mt-5 leading-8 text-gray-600">
              {application.description}
            </p>
          </ScrollReveal>
        </div>

        {/* KEY FEATURES */}
        <div>
          <ScrollReveal>
            <p className="text-sm font-bold uppercase tracking-[2px] text-[#398A42]">
              Key Features
            </p>
          </ScrollReveal>

          <ScrollReveal delay={100}>
            <h2 className="mt-3 text-3xl font-bold text-[#263A2A]">
              Application Highlights
            </h2>
          </ScrollReveal>

          <div className="mt-7 space-y-4">
            {application.benefits.map((benefit, index) => (
              <ScrollReveal key={benefit} delay={index * 100}>
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    size={21}
                    className="mt-0.5 shrink-0 text-[#398A42]"
                  />
                  <p className="text-gray-600">{benefit}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* APPLICATION USES */}
      <section className="bg-[#F5F8F4] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <ScrollReveal>
            <p className="text-sm font-bold uppercase tracking-[2px] text-[#398A42]">
              Where It Can Be Used
            </p>
          </ScrollReveal>

          <ScrollReveal delay={100}>
            <h2 className="mt-3 text-3xl font-bold text-[#263A2A] sm:text-4xl">
              Common Applications
            </h2>
          </ScrollReveal>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {application.uses.map((use, index) => (
              <ScrollReveal
                key={use}
                delay={(index % 4) * 100}
                className="h-full"
              >
                <div className="h-full rounded-2xl border border-[#E6EDE3] bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                  <span className="text-sm font-bold text-[#398A42]">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <h3 className="mt-4 text-lg font-semibold leading-snug text-[#263A2A]">
                    {use}
                  </h3>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* IMAGE GALLERY */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10 lg:py-24">
        <ScrollReveal>
          <p className="text-sm font-bold uppercase tracking-[2px] text-[#398A42]">
            Visual Gallery
          </p>
        </ScrollReveal>

        <ScrollReveal delay={100}>
          <div className="mt-3 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-3xl font-bold text-[#263A2A] sm:text-4xl">
                Explore {application.title}
              </h2>

              <p className="mt-4 max-w-2xl leading-8 text-gray-600">
                Take a closer look at different views and examples of this
                application.
              </p>
            </div>

          </div>
        </ScrollReveal>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {application.gallery.map((image, index) => (
            <ScrollReveal
              key={`${application.slug}-gallery-${index}`}
              delay={(index % 4) * 100}
              className="h-full"
            >
              <div className="group relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#F1F5EF]">
                <Image
                  src={image}
                  alt={`${application.title} image ${index + 1}`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                <span className="absolute bottom-4 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-[#286C35] opacity-0 transition-all duration-300 group-hover:opacity-100">
                  <ArrowUpRight size={18} />
                </span>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* EXPLORE OTHER APPLICATIONS */}
      <section className="bg-[#F5F8F4] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <ScrollReveal>
            <p className="text-sm font-bold uppercase tracking-[2px] text-[#398A42]">
              Explore More
            </p>
          </ScrollReveal>

          <ScrollReveal delay={100}>
            <h2 className="mt-3 text-3xl font-bold text-[#263A2A] sm:text-4xl">
              Other Applications
            </h2>
          </ScrollReveal>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {applications
              .filter((item) => item.slug !== application.slug)
              .slice(0, 3)
              .map((item, index) => (
                <ScrollReveal
                  key={item.slug}
                  delay={index * 100}
                  className="h-full"
                >
                  <Link
                    href={`/applications/${item.slug}`}
                    className="group flex h-full items-center justify-between gap-4 rounded-2xl border border-[#E6EDE3] bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                  >
                    <div>
                      <h3 className="font-bold text-[#263A2A] transition-colors group-hover:text-[#398A42]">
                        {item.title}
                      </h3>

                      <p className="mt-2 line-clamp-2 text-sm leading-6 text-gray-600">
                        {item.shortDescription}
                      </p>
                    </div>

                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F0F6EE] text-[#398A42] transition-all duration-300 group-hover:bg-[#286C35] group-hover:text-white">
                      <ArrowUpRight size={18} />
                    </span>
                  </Link>
                </ScrollReveal>
              ))}
          </div>

          <ScrollReveal delay={200}>
            <Link
              href="/applications"
              className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-[#398A42] transition-all hover:gap-3"
            >
              View All Applications
              <ArrowRight size={17} />
            </Link>
          </ScrollReveal>
        </div>
      </section>

      {/* CTA */}
      <section className="px-5 pb-20 pt-20 sm:px-8 lg:px-10 lg:pb-24">
        <ScrollReveal>
          <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl bg-[#205D2D] px-7 py-14 text-center sm:px-12 lg:py-16">
            <ScrollReveal>
              <h2 className="text-3xl font-bold text-white sm:text-4xl">
                Looking for the Right Shade Net Solution?
              </h2>
            </ScrollReveal>

            <ScrollReveal delay={100}>
              <p className="mx-auto mt-4 max-w-2xl leading-7 text-white/80">
                Contact our team to discuss your requirements and explore
                suitable application options.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <Link
                href="/contact-us"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-7 py-4 text-sm font-bold text-[#286C35] transition-all duration-300 hover:-translate-y-1 hover:bg-[#F1F7EF]"
              >
                Contact Us
                <ArrowUpRight size={17} />
              </Link>
            </ScrollReveal>
          </div>
        </ScrollReveal>
      </section>
    </main>
  );
}
