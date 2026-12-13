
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

export default function AboutUsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
