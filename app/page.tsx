
import type { Metadata } from "next";

import CompanyIntro from "@/components/home/CompanyIntro";
import FAQSection from "@/components/home/FAQSection";
import Hero from "@/components/home/Hero";
import ProductCategories from "@/components/home/ProductCategories";
import GlobalExport from "@/components/home/GlobalExport";

export const metadata: Metadata = {
  title: "Shade Net Manufacturer in Gujarat, India",
  description:
    "Maruti Agro Net Industries is a shade net manufacturer in Gujarat, India, offering HDPE shade nets and agricultural netting solutions for farming, greenhouses, parking and more.",
  alternates: {
    canonical: "/",
  },
};

export default function Home() {
  return (
    <main>
      <Hero />
      <CompanyIntro />
      <GlobalExport />
      <ProductCategories />
      <FAQSection />
    </main>
  );
}
