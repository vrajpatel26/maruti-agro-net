
"use client";

import { useState } from "react";
import { ChevronDown, MessageCircle } from "lucide-react";

const faqs = [
    {
        question: "What types of nets does Maruti Agro Net Industries manufacture?",
        answer:
            "We manufacture a range of netting solutions, including HDPE Nets, Poly House & Greenhouse Nets, Shade & Agriculture Nets, Safety Nets and Parking Shade Nets.",
    },
    {
        question: "Are your products manufactured using 100% virgin HDPE?",
        answer: "Yes. All products manufactured by Maruti Agro Net Industries use 100% virgin HDPE raw material.",
    },
    {
        question: "What shade percentages are available?",
        answer:
            "Our shade nets are available in 35%, 50%, 75% and 90% shade densities to suit different farming, gardening and outdoor shading requirements.",
    },
    {
        question: "Are shade nets available in different colours?",
        answer:
            "Yes. We produce shade nets in green, black, beige and white. Custom colour requirements can also be discussed with our team.",
    },
    {
        question: "Where can your shade nets be used?",
        answer:
            "Our netting solutions can be used in agriculture, farms, greenhouses, nurseries, car parking areas, construction sites, floriculture, boundary fencing and other outdoor applications.",
    },
    {
        question: "How do I choose the right shade percentage?",
        answer:
            "The right shade percentage depends on the application, crop or plants being protected, and the amount of sunlight you want to reduce. Contact our team to discuss your specific requirements.",
    },
    {
        question: "Can I enquire about bulk orders and business requirements?",
        answer:
            "Yes. We welcome product enquiries and business discussions. Contact our team with your requirements to discuss suitable products and order details.",
    },
    {
        question: "How can I request a quotation?",
        answer:
            "Use the Request a Quote option on our website or visit our Contact Us page. Submit your contact details and product requirements, and our team can discuss your enquiry.",
    },
];

export default function FAQSection() {
    const [activeIndex, setActiveIndex] = useState<number | null>(null);

    return (
        <section className="relative overflow-hidden bg-[#F5F8F4] py-20 sm:py-14 lg:py-18">
            {/* Decorative background */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-32 top-10 h-72 w-72 rounded-full bg-[#DCEBD8]/50 blur-3xl"
            />
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-32 -left-32 h-72 w-72 rounded-full bg-[#E2EEDF]/60 blur-3xl"
            />

            <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
                {/* Heading */}
                <div className="mx-auto mb-12 max-w-3xl text-center sm:mb-16">

                    <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-[#263A2A] sm:text-4xl lg:text-5xl">
                        Frequently Asked
                        <span className="block text-[#398A42]">
                            Questions
                        </span>
                    </h2>

                    <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#68756A] sm:text-base sm:leading-8">
                        Find answers to common questions about our products, shade nets,
                        applications and business enquiries.
                    </p>
                </div>

                {/* FAQ accordion */}
                <div className="mx-auto max-w-4xl space-y-4">
                    {faqs.map((faq, index) => {
                        const isOpen = activeIndex === index;

                        return (
                            <div
                                key={faq.question}
                                className={`overflow-hidden rounded-2xl border bg-white transition-all duration-300 ${isOpen
                                    ? "border-[#BFD8BB] shadow-[0_12px_35px_rgba(38,80,40,0.08)]"
                                    : "border-[#E5EBE2] hover:border-[#C9DCC5] hover:shadow-md"
                                    }`}
                            >
                                <button
                                    type="button"
                                    onClick={() =>
                                        setActiveIndex(isOpen ? null : index)
                                    }
                                    aria-expanded={isOpen}
                                    aria-controls={`faq-answer-${index}`}
                                    className="flex w-full items-center justify-between gap-5 px-5 py-5 text-left sm:px-7 sm:py-6"
                                >
                                    <span className="flex items-start gap-4">
                                        <span
                                            className={`mt-0.5 text-sm font-bold tabular-nums transition-colors duration-300 ${isOpen ? "text-[#398A42]" : "text-[#A2ADA1]"
                                                }`}
                                        >
                                            {String(index + 1).padStart(2, "0")}
                                        </span>

                                        <span
                                            className={`text-sm font-bold leading-6 transition-colors duration-300 sm:text-base ${isOpen ? "text-[#286C35]" : "text-[#303A32]"
                                                }`}
                                        >
                                            {faq.question}
                                        </span>
                                    </span>

                                    <span
                                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${isOpen
                                            ? "rotate-180 bg-[#286C35] text-white"
                                            : "bg-[#F0F5EE] text-[#398A42]"
                                            }`}
                                    >
                                        <ChevronDown size={19} />
                                    </span>
                                </button>

                                {/* Animated answer */}
                                <div
                                    id={`faq-answer-${index}`}
                                    aria-hidden={!isOpen}
                                    className={`grid transition-[grid-template-rows,opacity] duration-500 ease-in-out ${isOpen
                                        ? "grid-rows-[1fr] opacity-100"
                                        : "grid-rows-[0fr] opacity-0"
                                        }`}
                                >
                                    <div className="overflow-hidden">
                                        <div className="border-t border-[#EDF1EA] px-5 pb-6 pt-4 sm:px-7 sm:pb-7 sm:pl-[4.65rem]">
                                            <p className="text-sm leading-7 text-[#68756A] sm:text-[15px] sm:leading-8">
                                                {faq.answer}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Bottom contact prompt */}
                <div className="mt-12 text-center sm:mt-14">
                    <p className="text-sm text-[#68756A]">
                        Still have questions about our products?
                    </p>

                    <a
                        href="/contact-us#contact-form"
                        className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#286C35] px-7 py-3.5 text-sm font-bold text-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:bg-[#1D5429] hover:shadow-lg"
                    >
                        Talk to Our Team
                        <MessageCircle size={17} />
                    </a>
                </div>
            </div>
        </section>
    );
}
