
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CheckCircle2, Download } from "lucide-react";
import { products } from "@/data/products";
import ScrollReveal from "@/components/ui/ScrollReveal";
import HorizontalTableScroll from "@/components/ui/HorizontalTableScroll";
import type { Metadata } from "next";

type Props = { params: Promise<{ slug: string }> };

const gsmOptions = [80, 90, 100, 120, 140, 160, 180, 200, 220, 240];

const standardRollSizes = [
    { width: 1, length: 50, area: 50 },
    { width: 1.5, length: 50, area: 75 },
    { width: 2, length: 50, area: 100 },
    { width: 2.5, length: 50, area: 125 },
    { width: 3, length: 50, area: 150 },
    { width: 4, length: 50, area: 200 },
    { width: 5, length: 50, area: 250 },
    { width: 6, length: 50, area: 300 },
];

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const product = products.find((item) => item.slug === slug);
    if (!product) return { title: "Product Not Found" };

    return {
        title: `${product.name} Manufacturer in Gujarat`,
        description: product.description,
        alternates: { canonical: `/products/${product.slug}` },
        openGraph: {
            title: `${product.name} | Maruti Agro Net Industries`,
            description: product.description,
            type: "website",
            images: [{ url: product.image, alt: product.name }],
        },
    };
}

export function generateStaticParams() {
    return products.map((product) => ({ slug: product.slug }));
}

export default function ProductDetailPage({ params }: Props) {
    return (
        <Suspense fallback={<div className="flex min-h-[60vh] items-center justify-center"><p className="text-sm font-medium text-[#398A42]">Loading product details...</p></div>}>
            <ProductDetailContent params={params} />
        </Suspense>
    );
}

async function ProductDetailContent({ params }: Props) {
    const { slug } = await params;
    const product = products.find((item) => item.slug === slug);
    if (!product) notFound();

    return (
        <main className="bg-white">

            {/* Product Hero */}
            <section className="overflow-hidden bg-[#F5F8F4]">
                <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:px-10 lg:py-24">
                    <div>
                        <ScrollReveal>
                            <Link href="/products" className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-[#398A42] hover:gap-3">
                                <ArrowLeft size={16} /> Back to Products
                            </Link>
                        </ScrollReveal>

                        <ScrollReveal delay={100}>
                            <p className="text-sm font-bold uppercase tracking-[2.5px] text-[#398A42]">Maruti Agro Net Industries</p>
                        </ScrollReveal>

                        <ScrollReveal delay={200}>
                            <h1 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight text-[#263A2A] sm:text-5xl lg:text-6xl">{product.name}</h1>
                        </ScrollReveal>

                        <ScrollReveal delay={300}>
                            <p className="mt-5 text-lg leading-8 text-gray-600">{product.subtitle}</p>
                        </ScrollReveal>

                        <ScrollReveal delay={400}>
                            <p className="mt-5 max-w-xl text-base leading-8 text-gray-600">{product.description}</p>
                        </ScrollReveal>

                        <ScrollReveal delay={500}>
                            <Link href="/contact-us#contact-form" className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#286C35] px-7 py-4 text-sm font-bold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-[#1D5429]">
                                Request a Quote <ArrowUpRight size={18} />
                            </Link>
                        </ScrollReveal>
                    </div>

                    <ScrollReveal delay={150}>
                        <div className="relative aspect-[5/4] overflow-hidden rounded-3xl shadow-xl">
                            <Image src={product.image} alt={`${product.name} manufactured by Maruti Agro Net Industries in Gujarat`} fill priority sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover transition-transform duration-700 hover:scale-105" />
                        </div>
                    </ScrollReveal>
                </div>
            </section>

            {/* Overview and Features */}
            <section className="mx-auto grid max-w-7xl gap-14 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:px-10 lg:py-24">
                <div>
                    <ScrollReveal>
                        <p className="text-sm font-bold uppercase tracking-[2px] text-[#398A42]">Product Overview</p>
                    </ScrollReveal>

                    <ScrollReveal delay={100}>
                        <h2 className="mt-3 text-3xl font-bold text-[#263A2A]">About {product.name}</h2>
                    </ScrollReveal>

                    <ScrollReveal delay={200}>
                        <p className="mt-5 leading-8 text-gray-600">Explore the key features, applications and specifications of our {product.name.toLowerCase()}, manufactured by Maruti Agro Net Industries.</p>
                    </ScrollReveal>
                </div>

                <div>
                    <ScrollReveal>
                        <p className="text-sm font-bold uppercase tracking-[2px] text-[#398A42]">Key Features</p>
                    </ScrollReveal>

                    <ScrollReveal delay={100}>
                        <h2 className="mt-3 text-3xl font-bold text-[#263A2A]">Product Highlights</h2>
                    </ScrollReveal>

                    <div className="mt-7 space-y-4">
                        {product.features.map((feature, index) => (
                            <ScrollReveal key={feature} delay={index * 100}>
                                <div className="flex items-start gap-3">
                                    <CheckCircle2 size={21} className="mt-0.5 shrink-0 text-[#398A42]" />
                                    <p className="text-gray-600">{feature}</p>
                                </div>
                            </ScrollReveal>
                        ))}
                    </div>
                </div>
            </section>



            {/* Technical Specifications */}
            <section className="bg-[#F5F8F4] px-5 py-20 sm:px-8 lg:py-24">
                <div className="mx-auto max-w-7xl">
                    <ScrollReveal>
                        <p className="text-sm font-bold uppercase tracking-[2px] text-[#398A42]">
                            Product Information
                        </p>
                    </ScrollReveal>

                    <ScrollReveal delay={100}>
                        <h2 className="mt-3 text-3xl font-bold text-[#263A2A]">
                            {product.name} – Technical Specifications
                        </h2>
                    </ScrollReveal>

                    <div className="mt-8 overflow-hidden rounded-2xl border border-[#E1E9DF] bg-white shadow-sm">
                        {product.specifications.map((specification, index) => (
                            <ScrollReveal key={specification.label}>
                                <div
                                    className={`grid grid-cols-1 gap-2 px-5 py-5 sm:grid-cols-2 sm:items-center sm:gap-4 sm:px-7 ${index % 2 === 0 ? "bg-white" : "bg-[#F5F8F4]"
                                        } ${index !== product.specifications.length - 1 ? "border-b border-[#E9EEE7]" : ""}`}
                                >
                                    <span className="text-sm font-semibold text-[#263A2A]">
                                        {specification.label}
                                    </span>

                                    <span className="text-sm leading-6 text-gray-600">
                                        {specification.value}
                                    </span>
                                </div>
                            </ScrollReveal>
                        ))}
                    </div>
                </div>
            </section>


            {/* Green Shade Net GSM and Weight Reference */}
            <section className="bg-white py-20 lg:py-24">
                <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

                    {/* Section Heading */}
                    <ScrollReveal>
                        <p className="text-sm font-bold uppercase tracking-[2px] text-[#398A42]">
                            GSM & Weight Reference
                        </p>

                        <h2 className="mt-3 text-3xl font-bold text-[#263A2A] sm:text-4xl">
                            Standard 50-Metre Green Shade Net Roll Chart
                        </h2>

                        <p className="mt-4 max-w-3xl leading-7 text-gray-600">
                            Our Green Shade Nets are available in GSM options ranging from 80 to 240.
                            The chart below provides the standard roll-weight details for 50-metre
                            rolls across different widths. Custom roll lengths are also available
                            as per requirements, with a maximum manufacturing width of 6 metres.
                        </p>
                    </ScrollReveal>

                    {/* GSM Weight Table */}
                    <div className="mt-8 overflow-hidden rounded-2xl border border-[#DCE7DA] bg-white">
                        <HorizontalTableScroll>
                            <table
                                id="gsm-weight-table"
                                className="w-full min-w-[920px] border-collapse text-left text-sm"
                            >
                                <thead className="bg-[#286C35] text-white">
                                    <tr>
                                        <th className="whitespace-nowrap px-4 py-4 font-semibold">
                                            Roll size (W × L)
                                        </th>

                                        <th className="whitespace-nowrap px-4 py-4 font-semibold">
                                            Area (m²)
                                        </th>

                                        {gsmOptions.map((gsm) => (
                                            <th
                                                key={gsm}
                                                className="whitespace-nowrap px-3 py-4 text-center font-semibold"
                                            >
                                                {gsm}
                                            </th>
                                        ))}
                                    </tr>
                                </thead>

                                <tbody>
                                    {standardRollSizes.map((size, index) => (
                                        <tr
                                            key={size.width}
                                            className={
                                                index % 2 === 0 ? "bg-[#F5F8F4]" : "bg-white"
                                            }
                                        >
                                            <th className="whitespace-nowrap px-4 py-3 font-semibold text-[#263A2A]">
                                                {size.width} m × {size.length} m
                                            </th>

                                            <td className="whitespace-nowrap px-4 py-3 text-gray-600">
                                                {size.area}
                                            </td>

                                            {gsmOptions.map((gsm) => (
                                                <td
                                                    key={gsm}
                                                    className="whitespace-nowrap px-3 py-3 text-center text-gray-600"
                                                >
                                                    {((size.area * gsm) / 1000).toFixed(3)}
                                                </td>
                                            ))}
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </HorizontalTableScroll>

                        <p className="border-t border-[#E7EDE6] px-4 py-3 text-xs text-gray-500">
                            All weights are in kilograms (kg). GSM values are shown in the
                            column headings. Scroll horizontally to view all GSM options.
                        </p>
                    </div>

                    {/* PDF Download */}
                    <div className="mt-8 flex flex-col gap-5 rounded-2xl border border-[#DCE7DA] bg-white p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
                        <div>
                            <h3 className="text-lg font-semibold text-[#263A2A]">
                                Green Shade Net GSM & Weight Chart
                            </h3>

                            <p className="mt-2 text-sm leading-6 text-gray-600">
                                Download the detailed GSM specifications and standard roll-weight chart for Green Shade Nets.
                            </p>
                        </div>

                        <a
                            href="/downloads/green-shade-net-gsm-weight-chart.pdf"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#286C35] px-7 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#1D5429]"
                        >
                            <Download size={17} />
                            View PDF
                        </a>
                    </div>

                </div>
            </section>

            {/* Applications */}
            <section className="bg-[#F5F8F4] py-20 lg:py-24">
                <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
                    <ScrollReveal>
                        <p className="text-sm font-bold uppercase tracking-[2px] text-[#398A42]">Where It Can Be Used</p>
                    </ScrollReveal>

                    <ScrollReveal delay={100}>
                        <h2 className="mt-3 text-3xl font-bold text-[#263A2A] sm:text-4xl">Applications of {product.name}</h2>
                    </ScrollReveal>

                    <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                        {product.applications.map((application, index) => (
                            <ScrollReveal key={application} delay={(index % 4) * 100} className="h-full">
                                <div className="h-full rounded-2xl border border-[#E6EDE3] bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                                    <span className="text-sm font-bold text-[#398A42]">0{index + 1}</span>
                                    <h3 className="mt-4 text-lg font-semibold text-[#263A2A]">{application}</h3>
                                </div>
                            </ScrollReveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="mt-16 px-5 pb-20 sm:mt-18 sm:px-8 lg:mt-20 lg:px-10 lg:pb-24">
                <ScrollReveal>
                    <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl bg-[#205D2D] px-7 py-14 text-center sm:px-12 lg:py-16">

                        <h2 className="text-3xl font-bold text-white sm:text-4xl">
                            Interested in Our {product.name}?
                        </h2>

                        <p className="mx-auto mt-4 max-w-2xl leading-7 text-white/80">
                            Contact Maruti Agro Net Industries to enquire about{" "}
                            {product.name.toLowerCase()} and discuss your product requirements.
                        </p>

                        <Link
                            href="/contact-us#contact-form"
                            className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-7 py-4 text-sm font-bold text-[#286C35] transition-all hover:-translate-y-1 hover:bg-[#F1F7EF]"
                        >
                            Contact Us
                            <ArrowUpRight size={17} />
                        </Link>

                    </div>
                </ScrollReveal>
            </section>

        </main>
    );
}
