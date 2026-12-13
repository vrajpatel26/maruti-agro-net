
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  MapPin,
  Phone,
  Mail,
  Clock3,
  MessageCircle,
  Building2,
} from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import ContactForm from "@/components/contact/ContactForm";
import type { Metadata } from "next";


export const metadata: Metadata = {
  title: "Contact Us | HDPE Shade Net Manufacturer in Gujarat",
  description:
    "Contact Maruti Agro Net Industries in Kadi, Gujarat, for HDPE shade nets, agricultural netting solutions, product enquiries and business opportunities.",

  alternates: {
    canonical: "/contact-us",
  },

  openGraph: {
    title: "Contact Us | Maruti Agro Net Industries",
    description:
      "Get in touch with Maruti Agro Net Industries for HDPE shade net product enquiries and business discussions.",
    url: "/contact-us",
    siteName: "Maruti Agro Net Industries",
    type: "website",
  },
};


const contactDetails = [
  {
    icon: Phone,
    title: "Call Us",
    value: "+91 9898146133",
    description: "+91 9104146133",
  },
  {
    icon: Mail,
    title: "Email Us",
    value: "maruti2022@gmail.com",

  },
  {
    icon: MapPin,
    title: "Visit Our Factory",
    value: "11–12, Rathi Estate, Kadi–Kalyanpura Road, Nani Kadi, Ta. Kadi – 382715, Gujarat, India.",

  },
  {
    icon: Clock3,
    title: "Business Hours",
    value: "Monday-Sunday",
    description: "9:00 AM – 8:00 PM ",
  },
];


const contactPageSchema = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  name: "Contact Maruti Agro Net Industries",
  url: "https://www.marutiagronet.com/contact-us",
  description:
    "Contact Maruti Agro Net Industries in Kadi, Gujarat, for HDPE shade nets, agricultural netting solutions and business enquiries.",
  mainEntity: {
    "@type": "LocalBusiness",
    name: "Maruti Agro Net Industries",
    url: "https://www.marutiagronet.com",
    telephone: ["+91 9898146133", "+91 9104146133"],
    email: "maruti2022@gmail.com",
    address: {
      "@type": "PostalAddress",
      streetAddress: "11–12, Rathi Estate, Kadi–Kalyanpura Road, Nani Kadi",
      addressLocality: "Kadi",
      postalCode: "382715",
      addressRegion: "Gujarat",
      addressCountry: "IN",
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "09:00",
      closes: "20:00",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+91 9898146133",
      email: "maruti2022@gmail.com",
      contactType: "customer service",
      availableLanguage: "English",
    },
  },
};

export default function ContactUsPage() {
  return (
    <main className="overflow-hidden bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactPageSchema) }}
      />

      {/* CONTACT INFORMATION */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10 lg:py-24">

        <ScrollReveal className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-bold uppercase tracking-[2px] text-[#398A42]">
            Contact Information
          </p>

          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#263A2A] sm:text-4xl">
            Contact Maruti Agro Net Industries
          </h1>

          <p className="mt-5 leading-8 text-gray-600">
            Get in touch with Maruti Agro Net Industries for HDPE shade net
            enquiries, agricultural netting solutions and business opportunities.
            Visit our factory in Kadi, Gujarat, or contact our team to discuss
            your requirements.
          </p>
        </ScrollReveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {contactDetails.map((item, index) => {
            const Icon = item.icon;
            const isFactory = item.title === "Visit Our Factory";

            const cardContent = (
              <>
                {/* Top-right arrow - only for factory location */}
                {isFactory && (
                  <span className="absolute right-6 top-6 flex h-9 w-9 items-center justify-center rounded-full bg-[#EDF5EB] text-[#398A42] transition-all duration-300 group-hover:bg-[#286C35] group-hover:text-white sm:right-7 sm:top-7">
                    <ArrowUpRight
                      size={19}
                      className="transition-transform duration-300"
                    />
                  </span>
                )}

                {/* Icon */}
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#EDF5EB] text-[#398A42] transition-colors duration-300 group-hover:bg-[#286C35] group-hover:text-white">
                  <Icon size={23} />
                </div>

                {/* Title */}
                <h3 className="mt-6 text-lg font-bold text-[#263A2A]">
                  {item.title}
                </h3>


                {/* Value */}
                {item.title === "Call Us" ? (
                  <a
                    href={`tel:${item.value.replace(/\s/g, "")}`}
                    className="mt-3 block break-words text-base font-semibold text-[#398A42] hover:underline"
                  >
                    {item.value}
                  </a>
                ) : item.title === "Email Us" ? (
                  <a
                    href={`mailto:${item.value}`}
                    className="mt-3 block break-words text-base font-semibold text-[#398A42] hover:underline"
                  >
                    {item.value}
                  </a>
                ) : (
                  <p
                    className={`mt-3 break-words text-base font-semibold ${isFactory
                      ? "text-[#398A42] transition-colors group-hover:text-[#205D2D]"
                      : "text-[#398A42]"
                      }`}
                  >
                    {item.value}
                  </p>
                )}


                {/* Description */}
                {item.description && (
                  item.title === "Call Us" ? (
                    <a
                      href={`tel:${item.description.replace(/\s/g, "")}`}
                      className="mt-3 block break-words text-base font-semibold text-[#398A42] hover:underline"
                    >
                      {item.description}
                    </a>
                  ) : (
                    <p className="mt-3 break-words text-base font-semibold text-[#398A42]">
                      {item.description}
                    </p>
                  )
                )}
              </>
            );

            return (
              <ScrollReveal
                key={item.title}
                delay={index * 100}
                className="h-full"
              >
                {isFactory ? (
                  <a
                    href="https://www.google.com/maps/place/Maruti+Agro+net+Industries/@23.2821975,72.3175553,141m/data=!3m1!1e3!4m6!3m5!1s0x395c19fecbe28fcf:0x5dbd51e21dd25ba8!8m2!3d23.2821661!4d72.3181074!16s%2Fg%2F11_0hbmq25?entry=ttu&g_ep=EgoyMDI2MTEzMC4wIKXMDSoASAFQAw%3D%3D"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Open Maruti Agro Net Industries factory location in Google Maps"
                    className="group relative block h-full rounded-2xl border border-[#E7EDE6] bg-white p-6 transition-all duration-300 hover:-translate-y-2 hover:border-[#C8DDC8] hover:shadow-xl sm:p-7"
                  >
                    {cardContent}
                  </a>
                ) : (
                  <div className="group h-full rounded-2xl border border-[#E7EDE6] bg-white p-6 transition-all duration-300 hover:-translate-y-2 hover:border-[#C8DDC8] hover:shadow-xl sm:p-7">
                    {cardContent}
                  </div>
                )}
              </ScrollReveal>
            );
          })}
        </div>
      </section>

      {/* CONTACT FORM */}
      <section
        id="contact-form"
        className="scroll-mt-24 bg-[#F5F8F4] py-20 sm:py-24 lg:py-28"
      >
        <div className="mx-auto grid max-w-7xl items-start gap-14 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20 lg:px-10">

          {/* LEFT CONTENT */}
          <div>
            <ScrollReveal>
              <p className="text-sm font-bold uppercase tracking-[2px] text-[#398A42]">
                Send Us an Enquiry
              </p>
            </ScrollReveal>

            <ScrollReveal delay={100}>
              <h2 className="mt-4 text-3xl font-extrabold leading-tight text-[#263A2A] sm:text-4xl lg:text-5xl">
                Tell Us What
                <span className="block text-[#398A42]">
                  You Need.
                </span>
              </h2>
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <p className="mt-6 leading-8 text-gray-600">
                Share a few details about your requirements. Whether
                you are looking for shade nets, agricultural netting
                or other products, we would be happy to discuss your
                enquiry.
              </p>
            </ScrollReveal>

            <div className="mt-10 space-y-6">

              <ScrollReveal delay={250}>
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#398A42] shadow-sm">
                    <MessageCircle size={21} />
                  </div>
                  <div>
                    <h3 className="font-bold text-[#263A2A]">
                      Product Enquiries
                    </h3>
                    <p className="mt-1 text-sm leading-6 text-gray-600">
                      Discuss product options and your specific requirements.
                    </p>
                  </div>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={350}>
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#398A42] shadow-sm">
                    <Building2 size={21} />
                  </div>
                  <div>
                    <h3 className="font-bold text-[#263A2A]">
                      Business Enquiries
                    </h3>
                    <p className="mt-1 text-sm leading-6 text-gray-600">
                      Connect with us for business and trading opportunities.
                    </p>
                  </div>
                </div>
              </ScrollReveal>

            </div>
          </div>

          {/* FORM */}
          <ScrollReveal delay={150}>
            <div className="rounded-3xl border border-[#E5EBE2] bg-white p-6 shadow-sm sm:p-9 lg:p-10">
              <div className="mb-8">
                <h3 className="text-2xl font-bold text-[#263A2A]">
                  Send Your Message
                </h3>
                <p className="mt-2 text-sm leading-6 text-gray-500">
                  Fill out the form below to share your enquiry.
                </p>
              </div>

              <ContactForm />
            </div>
          </ScrollReveal>

        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="px-5 py-20 sm:px-8 lg:px-10 lg:py-24">
        <ScrollReveal>
          <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 overflow-hidden rounded-3xl bg-[#205D2D] p-8 sm:p-12 lg:flex-row lg:items-center lg:p-16">
            <div className="max-w-2xl">
              <p className="text-sm font-bold uppercase tracking-[2px] text-[#B9E3B9]">
                Maruti Agro Net Industries
              </p>

              <h2 className="mt-4 text-3xl font-extrabold leading-tight text-white sm:text-4xl">
                Let's Build a Stronger Business Relationship
              </h2>

              <p className="mt-5 leading-8 text-white/80">
                We look forward to understanding your requirements
                and exploring how we can work together.
              </p>
            </div>

            <Link
              href="/products"
              className="inline-flex shrink-0 items-center gap-3 rounded-full bg-white px-7 py-4 text-sm font-bold text-[#286C35] transition-all duration-300 hover:-translate-y-1 hover:bg-[#EAF4E8]"
            >
              Explore Products
              <ArrowUpRight size={18} />
            </Link>
          </div>
        </ScrollReveal>
      </section>

    </main>
  );
}
