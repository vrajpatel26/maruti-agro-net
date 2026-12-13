
"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Download,
  Eye,
  Target,
  ShieldCheck,
  Handshake,
  HeartHandshake,
  Building2,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import ManufacturingGallery from "@/components/about/ManufacturingGallery";

/* ---------------------------------
   REVEAL ANIMATION
---------------------------------- */

function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{
        transitionDelay: visible ? `${delay}ms` : "0ms",
      }}
      className={`transition-all duration-1000 ${visible
        ? "translate-y-0 opacity-100"
        : "translate-y-10 opacity-0"
        } ${className}`}
    >
      {children}
    </div>
  );
}

/* ---------------------------------
   CORE VALUES
---------------------------------- */

const values = [
  {
    icon: ShieldCheck,
    title: "Quality Commitment",
    description:
      "We use 100% virgin HDPE raw material across our products and focus on meeting the product requirements discussed with our customers.",
  },
  {
    icon: Handshake,
    title: "Trust & Relationships",
    description:
      "We believe in building long-term relationships with customers, traders and business partners through transparent business practices.",
  },
  {
    icon: HeartHandshake,
    title: "Customer Focus",
    description:
      "We understand different customer requirements and offer shade net options across multiple densities and colours.",
  },
];

/* ---------------------------------
   LEADERSHIP
---------------------------------- */

const leaders = [
  {
    name: "Vasant Patel",
    role: "Founder",
    image: "/images/leadership/vasant-patel-founder-1.jpeg",
    description:
      "Founder of Maruti Agro Net Industries, guiding the company's business development and long-term direction in the shade net manufacturing industry.",
  },
  {
    name: "Saurabh Patel",
    role: "Co-Founder",
    image: "/images/leadership/saurabh-patel-co-founder-2.jpeg",
    description:
      "Co-Founder of Maruti Agro Net Industries, contributing to the company's operations, business development and continued growth.",
  },
];


/* ---------------------------------
   ABOUT US PAGE
---------------------------------- */

export default function AboutUsPage() {
  return (
    <main className="overflow-hidden bg-white">


      {/* =================================
    PAGE HERO
================================== */}

      <section className="relative flex min-h-[480px] items-center bg-[#10251b] sm:min-h-[540px] lg:min-h-[600px]">

        {/* DESKTOP IMAGE */}
        <Image
          src="/images/cover-image.png"
          alt="Maruti Agro Net Industries - HDPE shade net manufacturer in Gujarat"
          fill
          priority
          sizes="100vw"
          className="hidden object-cover lg:block"
        />

        {/* MOBILE AND TABLET IMAGE */}
        <Image
          src="/images/cover-image-mobile.png"
          alt="Maruti Agro Net Industries - HDPE shade net manufacturer in Gujarat"
          fill
          priority
          sizes="100vw"
          className="object-cover lg:hidden"
        />

        {/* IMAGE OVERLAY */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#071b12]/95 via-[#071b12]/75 to-[#071b12]/35" />

        <div className="relative mx-auto w-full max-w-[1440px] px-6 py-20 sm:px-10 sm:py-24 lg:px-16 lg:py-28">
          <Reveal className="max-w-3xl">

            <span className="inline-flex items-center gap-3 text-sm font-bold uppercase tracking-[0.2em] text-green-400">
              <span className="h-[2px] w-8 bg-green-400" />
              Who We Are
            </span>

            <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl md:text-6xl lg:text-6xl">
              About
              <span className="block text-green-400">
                Maruti Agro Net
              </span>
              <span className="block">Industries</span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-white/80 sm:text-lg">
              Maruti Agro Net Industries is a shade net manufacturer
              based in Gujarat, India. Since 2022, we have focused on
              Tape x Tape HDPE shade net manufacturing for agricultural
              and other practical applications.
            </p>

          </Reveal>
        </div>
      </section>



      {/* =================================
          OUR JOURNEY
          Desktop: Image Left | Content Right
      ================================== */}

      <section className="py-16 sm:py-20 lg:py-24">
        <div className="mx-auto grid max-w-[1440px] items-center gap-10 px-6 sm:px-10 lg:grid-cols-2 lg:gap-16 lg:px-16">

          {/* Image - Left */}

          <Reveal delay={150} className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
              <Image
                src="/images/machinery/machine-2.jpeg"
                alt="Shade net manufacturing machinery at Maruti Agro Net Industries"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>

            <div className="absolute -bottom-6 -left-3 rounded-2xl bg-green-700 p-6 text-white shadow-xl sm:-left-7">
              <p className="text-3xl font-bold">2022</p>
              <p className="mt-1 text-sm text-white/80">
                Our Beginning
              </p>
            </div>
          </Reveal>

          {/* Content - Right */}

          <Reveal>
            <span className="text-sm font-bold uppercase tracking-[0.18em] text-green-700">
              Our Journey
            </span>

            <h2 className="mt-4 text-3xl font-bold leading-tight text-gray-900 sm:text-4xl lg:text-5xl">
              A Journey Built on
              <span className="block text-green-700">
                Purpose and Progress
              </span>
            </h2>

            <p className="mt-6 text-base leading-8 text-gray-600">
              Established in 2022, Maruti Agro Net Industries is a
              Gujarat-based shade net manufacturer specialising in{" "}
              <Link href="/products" className="font-medium text-green-700 hover:underline">
                Tape x Tape shade net manufacturing.
              </Link>{" "}We manufacture
              shade nets using 100% virgin HDPE raw material across
              our product range.
            </p>


            <p className="mt-4 text-base leading-8 text-gray-600">
              With total sales exceeding ₹25 crore, a team of more
              than 40 members and a network of 50+ traders, we
              continue to develop our manufacturing capabilities
              and serve customers across different markets.
            </p>
          </Reveal>

        </div>
      </section>


      {/* =================================
          MANUFACTURING
          Desktop: Content Left | Image Right
      ================================== */}

      <section
        id="manufacturing"
        className="scroll-mt-24 bg-[#f5f8f5] py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto grid max-w-[1440px] items-center gap-10 px-6 sm:px-10 lg:grid-cols-2 lg:gap-16 lg:px-16">

          {/* Content - Left */}

          <Reveal>
            <span className="text-sm font-bold uppercase tracking-[0.18em] text-green-700">
              Our Manufacturing
            </span>

            <h2 className="mt-4 text-3xl font-bold leading-tight text-gray-900 sm:text-4xl lg:text-5xl">
              Dedicated to
              <span className="block text-green-700">
                Shade Net Production
              </span>
            </h2>

            <p className="mt-6 text-base leading-8 text-gray-600">
              Maruti Agro Net Industries specialises in Tape x Tape
              HDPE shade net manufacturing. We use 100% virgin HDPE
              raw material across our products and operate dedicated
              machinery for different stages of the manufacturing
              process, from film production to net finishing.
            </p>

            <h3 className="mt-7 text-lg font-bold text-gray-900">
              Our Manufacturing Machinery
            </h3>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {[
                "Blown Film Machine",
                "Shade Net Warping Machine",
                "Roll and Thappi Folding Machine",
                "Bell Press Machine",
              ].map((machine) => (
                <div key={machine} className="flex items-start gap-3">
                  <Building2 className="mt-1 h-5 w-5 shrink-0 text-green-700" />

                  <span className="text-sm font-medium leading-6 text-gray-700">
                    {machine}
                  </span>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Image - Right */}

          <Reveal delay={150}>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
              <ManufacturingGallery />
            </div>
          </Reveal>

        </div>
      </section>


      {/* =================================
          QUALITY ASSURANCE
          Desktop: Image Left | Content Right
      ================================== */}

      <section
        id="quality"
        className="scroll-mt-24 py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto grid max-w-[1440px] items-center gap-10 px-6 sm:px-10 lg:grid-cols-2 lg:gap-16 lg:px-16">

          {/* Image - Left */}

          <Reveal>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-gray-100">
              <Image
                src="/images/machinery/machine-1.jpeg"
                alt="HDPE shade net production machinery at Maruti Agro Net Industries"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
          </Reveal>

          {/* Content - Right */}

          <Reveal delay={150}>
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-green-100 text-green-700">
              <ShieldCheck className="h-7 w-7" />
            </div>

            <span className="mt-6 block text-sm font-bold uppercase tracking-[0.18em] text-green-700">
              Quality Assurance
            </span>

            <h2 className="mt-4 text-3xl font-bold leading-tight text-gray-900 sm:text-4xl lg:text-5xl">
              Focused on
              <span className="block text-green-700">
                Product Quality
              </span>
            </h2>

            <p className="mt-6 text-base leading-8 text-gray-600">
              Product quality begins with the materials and
              manufacturing processes used to produce it. At
              Maruti Agro Net Industries, we use 100% virgin HDPE
              raw material across all our products and focus on
              manufacturing shade nets according to customer
              requirements.
            </p>

            <p className="mt-4 text-base leading-8 text-gray-600">
              Our Tape x Tape shade nets are available in {" "} 
              <Link
                href="/products/shade-density"
                className="font-medium text-green-700 hover:underline"
              >
                35%, 50%, 75% and 90% shade densities.
              </Link> Customers can choose
              from green, beige, black and white, with custom
              colour options also available.
            </p>

            <Link
              href="/contact-us#contact-form"
              className="group mt-7 inline-flex items-center gap-3 font-bold text-green-700 transition-colors hover:text-green-900"
            >
              Discuss Your Requirements
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>

        </div>
      </section>


      {/* =================================
          COMPANY BROCHURE
      ================================== */}

      <section className="px-6 py-10 sm:px-10 sm:py-14 lg:px-16">
        <Reveal>
          <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-7 rounded-3xl bg-[#10251b] p-8 sm:p-10 lg:flex-row lg:items-center lg:p-12">

            <div className="max-w-2xl">

              <span className="text-sm font-bold uppercase tracking-[0.18em] text-green-400">
                Explore Our Company
              </span>

              <h2 className="mt-4 text-2xl font-bold leading-tight text-white sm:text-3xl lg:text-4xl">
                Discover More About Maruti Agro Net Industries
              </h2>

              <p className="mt-4 leading-7 text-white/75">
                Learn more about Maruti Agro Net Industries, our
                manufacturing capabilities, HDPE shade net products,
                available shade densities and colour options in our
                company brochure.
              </p>

            </div>

            <a
              href="/brochure/maruti-agro-net-brochure.pdf"
              download="Maruti-Agro-Net-Company-Brochure.pdf"
              className="inline-flex shrink-0 items-center justify-center gap-3 rounded-lg bg-green-600 px-7 py-4 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-green-500 hover:shadow-xl"
            >
              <Download className="h-5 w-5" />
              Download Brochure
            </a>

          </div>
        </Reveal>
      </section>


      {/* =================================
          VISION AND MISSION
      ================================== */}

      <section className="py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16">

          <Reveal className="mx-auto max-w-3xl text-center">

            <span className="text-sm font-bold uppercase tracking-[0.18em] text-green-700">
              Our Purpose
            </span>

            <h2 className="mt-4 text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
              What Guides Our Journey
            </h2>

            <p className="mt-5 leading-8 text-gray-600">
              Our vision and mission reflect the direction we want
              to take and the principles that guide our work.
            </p>

          </Reveal>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">

            {/* Vision */}

            <Reveal>
              <div className="h-full rounded-3xl border border-gray-100 bg-[#f5f8f5] p-8 transition-all duration-500 hover:-translate-y-2 hover:shadow-xl sm:p-10 lg:p-12">

                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-green-700 text-white">
                  <Eye className="h-8 w-8" />
                </div>

                <h3 className="mt-7 text-2xl font-bold text-gray-900 sm:text-3xl">
                  Our Vision
                </h3>

                <p className="mt-5 text-lg font-semibold leading-8 text-green-800">
                  To become a trusted HDPE shade net manufacturer through quality-focused production and lasting customer relationships.
                </p>

                <p className="mt-5 leading-8 text-gray-600">
                  We aim to strengthen our manufacturing capabilities,
                  expand our product range and build lasting relationships
                  with customers and business partners in the shade net
                  industry.
                </p>

              </div>
            </Reveal>

            {/* Mission */}

            <Reveal delay={150}>
              <div className="h-full rounded-3xl border border-gray-100 bg-[#f5f8f5] p-8 transition-all duration-500 hover:-translate-y-2 hover:shadow-xl sm:p-10 lg:p-12">

                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-green-700 text-white">
                  <Target className="h-8 w-8" />
                </div>

                <h3 className="mt-7 text-2xl font-bold text-gray-900 sm:text-3xl">
                  Our Mission
                </h3>

                <p className="mt-5 text-lg font-semibold leading-8 text-green-800">
                  To manufacture quality HDPE shade nets using 100% virgin HDPE raw material and meet diverse customer requirements.
                </p>

                <p className="mt-5 leading-8 text-gray-600">
                  We focus on Tape x Tape manufacturing, a range of shade
                  density options and customer-oriented product solutions
                  while continuously developing our manufacturing
                  capabilities.
                </p>

              </div>
            </Reveal>

          </div>
        </div>
      </section>


      {/* =================================
          CORE VALUES
      ================================== */}

      <section className="bg-[#f5f8f5] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16">

          <Reveal className="mx-auto max-w-3xl text-center">

            <span className="text-sm font-bold uppercase tracking-[0.18em] text-green-700">
              What We Believe In
            </span>

            <h2 className="mt-4 text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
              Our Core Values
            </h2>

            <p className="mt-5 leading-8 text-gray-600">
              The principles that shape our decisions, relationships
              and approach to business.
            </p>

          </Reveal>

          <div className="mt-10 grid gap-6 md:grid-cols-3">

            {values.map((value, index) => {
              const Icon = value.icon;

              return (
                <Reveal key={value.title} delay={(index % 3) * 100}>
                  <div className="group h-full rounded-2xl border border-gray-100 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-green-200 hover:shadow-xl sm:p-9">

                    <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-green-100 text-green-700 transition-all duration-300 group-hover:bg-green-700 group-hover:text-white">
                      <Icon className="h-7 w-7" />
                    </div>

                    <h3 className="mt-6 text-xl font-bold text-gray-900">
                      {value.title}
                    </h3>

                    <p className="mt-4 text-sm leading-7 text-gray-600">
                      {value.description}
                    </p>

                  </div>
                </Reveal>
              );
            })}

          </div>
        </div>
      </section>


      {/* =================================
          LEADERSHIP
      ================================== */}

      <section className="py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16">

          <Reveal className="mx-auto max-w-3xl text-center">

            <span className="text-sm font-bold uppercase tracking-[0.18em] text-green-700">
              The People Behind Our Company
            </span>

            <h2 className="mt-4 text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
              Meet Our Leadership
            </h2>

            <p className="mt-5 leading-8 text-gray-600">
              Meet the people leading the journey of Maruti Agro
              Net Industries.
            </p>

          </Reveal>

          <div className="mx-auto mt-10 grid max-w-4xl gap-8 sm:grid-cols-2 sm:gap-10">

            {leaders.map((leader, index) => (
              <Reveal key={leader.name} delay={index * 150}>

                <div className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-xl">

                  <div className="relative aspect-[4/4.2] overflow-hidden bg-gray-100">
                    <Image
                      src={leader.image}
                      alt={`${leader.name} - ${leader.role}`}
                      fill
                      sizes="(max-width: 640px) 100vw, 50vw"
                      className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>

                  <div className="p-7 text-center sm:p-9">

                    <h3 className="text-2xl font-bold text-gray-900">
                      {leader.name}
                    </h3>

                    <p className="mt-2 text-sm font-bold uppercase tracking-[0.15em] text-green-700">
                      {leader.role}
                    </p>

                    <p className="mt-5 text-sm leading-7 text-gray-600">
                      {leader.description}
                    </p>

                  </div>
                </div>

              </Reveal>
            ))}

          </div>
        </div>
      </section>


      {/* =================================
          FINAL CTA
      ================================== */}

      <section className="px-6 pb-16 sm:px-10 sm:pb-20 lg:px-16 lg:pb-24">
        <Reveal>

          <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-8 overflow-hidden rounded-3xl bg-green-700 p-8 sm:p-10 lg:flex-row lg:items-center lg:p-14">

            <div className="max-w-2xl">

              <span className="text-sm font-bold uppercase tracking-[0.18em] text-green-100">
                Let's Connect
              </span>

              <h2 className="mt-4 text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
                Looking for HDPE Shade Net Manufacturing Solutions?
              </h2>

              <p className="mt-5 leading-8 text-white/80">
                Connect with Maruti Agro Net Industries to discuss
                Tape x Tape HDPE shade nets, available shade densities,
                colour options and your manufacturing requirements.
              </p>

            </div>

            <Link
              href="/contact-us#contact-form"
              className="group inline-flex shrink-0 items-center gap-3 rounded-lg bg-white px-7 py-4 text-sm font-bold text-green-800 transition-all duration-300 hover:-translate-y-1 hover:bg-green-50 hover:shadow-xl"
            >
              Contact Us
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>

          </div>

        </Reveal>
      </section>

    </main>
  );
}
