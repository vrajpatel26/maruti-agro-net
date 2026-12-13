
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "About Us | Shade Net Manufacturer in Gujarat",
    description:
        "Learn about Maruti Agro Net Industries, established in 2022. Discover our Tape x Tape shade net manufacturing, products and company values.",

    alternates: {
        canonical: "/about-us",
    },

    openGraph: {
        title: "About Us | Maruti Agro Net Industries",
        description:
            "Discover Maruti Agro Net Industries, our shade net manufacturing journey, products and commitment to quality.",
        url: "/about-us",
        siteName: "Maruti Agro Net Industries",
        type: "website",
    },
};


const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
        {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: "https://www.marutiagronet.com/",
        },
        {
            "@type": "ListItem",
            position: 2,
            name: "About Us",
            item: "https://www.marutiagronet.com/about-us",
        },
    ],
};


export default function AboutUsLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(breadcrumbSchema),
                }}
            />

            {children}
        </>
    );
}
