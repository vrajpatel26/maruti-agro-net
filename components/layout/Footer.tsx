
import Image from "next/image";
import Link from "next/link";
import {
    ArrowUpRight,
    Mail,
    MapPin,
    Phone,
} from "lucide-react";

const quickLinks = [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about-us" },
    { label: "Products", href: "/products" },
    { label: "Applications", href: "/applications" },
    { label: "Contact Us", href: "/contact-us" },
];

const productLinks = [
    { label: "HDPE Nets", href: "/products/hdpe-nets" },
    {
        label: "Poly House & Greenhouse Nets",
        href: "/products/poly-house-greenhouse-nets",
    },
    {
        label: "Shade & Agriculture Nets",
        href: "/products/shade-agriculture-nets",
    },
    { label: "Safety Nets", href: "/products/safety-nets" },
    { label: "Parking Shade Nets", href: "/products/parking-shade-nets" },
];

const applicationLinks = [
    {
        label: "Agriculture & Farming",
        href: "/applications/agriculture-farming",
    },
    {
        label: "Greenhouses & Nurseries",
        href: "/applications/greenhouses-nurseries",
    },
    {
        label: "Car Parking Shade",
        href: "/applications/car-parking-shade",
    },
    {
        label: "Construction Sites",
        href: "/applications/construction-sites",
    },
    {
        label: "Ornamental Plants & Floriculture",
        href: "/applications/ornamental-plants-floriculture",
    },
    {
        label: "Boundary & Privacy Fencing",
        href: "/applications/boundary-privacy-fencing",
    },
    {
        label: "Terrace & Balcony Gardens",
        href: "/applications/terrace-balcony-gardens",
    },
];

export default function Footer() {
    return (
        <footer className="overflow-hidden bg-[#102D1C] text-white">
            {/* MAIN FOOTER */}
            <div className="mx-auto max-w-7xl px-5 pb-14 pt-16 sm:px-8 lg:px-10 lg:pb-16 lg:pt-20">
                <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10">
                    {/* COMPANY INFORMATION */}
                    <div className="lg:col-span-4">
                        <Link href="/" className="inline-flex items-center">
                            <Image
                                src="/images/maruti-logo.png"
                                alt="Maruti Agro Net Industries"
                                width={190}
                                height={75}
                                className="h-auto w-[170px] object-contain"
                            />
                        </Link>

                        <p className="mt-6 max-w-sm text-sm leading-7 text-white/70">
                            Maruti Agro Net Industries is a manufacturer of HDPE shade nets
                            and agro netting solutions, serving different agricultural,
                            commercial and outdoor requirements.
                        </p>

                        <div className="mt-7 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2">
                            <span className="h-2 w-2 rounded-full bg-[#8CD49A]" />
                            <span className="text-xs font-semibold tracking-wide text-white/85">
                                Quality Netting Solutions
                            </span>
                        </div>
                    </div>

                    {/* QUICK LINKS */}
                    <div className="lg:col-span-2">
                        <h3 className="text-base font-bold text-white">
                            Quick Links
                        </h3>

                        <div className="mt-6 space-y-4">
                            {quickLinks.map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className="group flex w-fit items-center gap-2 text-sm text-white/65 transition-colors duration-300 hover:text-[#A7D9A9]"
                                >
                                    <span>{link.label}</span>
                                    <ArrowUpRight
                                        size={13}
                                        className="opacity-0 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
                                    />
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* PRODUCTS */}
                    <div className="lg:col-span-3">
                        <h3 className="text-base font-bold text-white">
                            Our Products
                        </h3>

                        <div className="mt-6 space-y-4">
                            {productLinks.map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className="group flex w-fit items-center gap-2 text-sm leading-6 text-white/65 transition-colors duration-300 hover:text-[#A7D9A9]"
                                >
                                    <span>{link.label}</span>
                                    <ArrowUpRight
                                        size={13}
                                        className="shrink-0 opacity-0 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
                                    />
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* CONTACT INFORMATION */}
                    <div className="lg:col-span-3">
                        <h3 className="text-base font-bold text-white">
                            Get In Touch
                        </h3>

                        <div className="mt-6 space-y-6">
                            {/* ADDRESS */}

                            <div className="flex items-start gap-3">

                                <div>

                                    <a
                                        href="https://www.google.com/maps/place/Maruti+Agro+net+Industries/@23.2821975,72.3175553,141m/data=!3m1!1e3!4m6!3m5!1s0x395c19fecbe28fcf:0x5dbd51e21dd25ba8!8m2!3d23.2821661!4d72.3181074!16s%2Fg%2F11_0hbmq25?entry=ttu&g_ep=EgoyMDI2MTEzMC4wIKXMDSoASAFQAw%3D%3D"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label="View factory location on Google Maps"
                                        className="group flex items-start gap-3 rounded-xl transition-colors"
                                    >
                                        <span className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#A7D9A9] transition-colors group-hover:bg-white/20">
                                            <MapPin size={20} />
                                        </span>

                                        <span className="min-w-0">
                                            <span className="flex items-center gap-2 text-base font-semibold text-white">
                                                Our Location
                                                <ArrowUpRight
                                                    size={16}
                                                    className="text-[#A7D9A9] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                                                />
                                            </span>

                                            <span className="mt-2 block text-sm leading-6 text-white/65 transition-colors group-hover:text-white">
                                                11-12, Rathi Estate, Kadi-Kalyanpura Road,
                                                Nanikadi, Ta. Kadi-382715, Gujarat, India.
                                            </span>


                                        </span>
                                    </a>

                                </div>
                            </div>


                            {/* PHONE */}
                            <div className="flex items-start gap-3">
                                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#A7D9A9]">
                                    <Phone size={18} />
                                </span>

                                <div>
                                    <p className="text-sm font-semibold text-white">
                                        Phone
                                    </p>

                                    <div className="mt-2 space-y-2">
                                        <a
                                            href="tel:+919898146133"
                                            className="block text-sm text-white/65 transition-colors hover:text-[#A7D9A9]"
                                        >
                                            +91 98981 46133
                                        </a>

                                        <a
                                            href="tel:+919104146133"
                                            className="block text-sm text-white/65 transition-colors hover:text-[#A7D9A9]"
                                        >
                                            +91 91041 46133
                                        </a>
                                    </div>
                                </div>
                            </div>

                            {/* EMAIL */}
                            <div className="flex items-start gap-3">
                                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#A7D9A9]">
                                    <Mail size={18} />
                                </span>

                                <div>
                                    <p className="text-sm font-semibold text-white">
                                        Email
                                    </p>

                                    <a
                                        href="mailto:marutiagronet2022@gmail.com"
                                        className="mt-2 block break-all text-sm text-white/65 transition-colors hover:text-[#A7D9A9]"
                                    >
                                        marutiagronet2022@gmail.com
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* APPLICATION LINKS */}
                <div className="mt-16 border-t border-white/10 pt-9">
                    <h3 className="text-sm font-bold uppercase tracking-[1.5px] text-white/90">
                        Applications
                    </h3>

                    <div className="mt-5 flex flex-wrap gap-x-7 gap-y-4">
                        {applicationLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className="text-xs text-white/55 transition-colors duration-300 hover:text-[#A7D9A9] sm:text-sm"
                            >
                                {link.label}
                            </Link>
                        ))}
                    </div>
                </div>
            </div>

            {/* BOTTOM FOOTER */}
            <div className="border-t border-white/10 bg-[#0B2417]">
                <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 py-6 text-center sm:px-8 md:flex-row md:text-left lg:px-10">
                    <p className="text-xs leading-6 text-white/55 sm:text-sm">
                        © 2026 Maruti Agro Net Industries.
                        All rights reserved.
                    </p>

                    <Link
                        href="/"
                        className="group inline-flex items-center gap-2 text-xs font-medium text-white/65 transition-colors hover:text-[#A7D9A9] sm:text-sm"
                    >
                        Manufactured with commitment to quality
                        <ArrowUpRight
                            size={14}
                            className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        />
                    </Link>
                </div>
            </div>
        </footer>
    );
}
