
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import "react-country-state-city/dist/react-country-state-city.css";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import WhatsAppButton from "@/components/layout/WhatsAppButton";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.marutiagronet.com"),

  title: {
    default:
      "Maruti Agro Net Industries | Shade Net Manufacturer in Gujarat",
    template: "%s | Maruti Agro Net Industries",
  },

  description:
    "Maruti Agro Net Industries manufactures HDPE shade nets and agricultural netting solutions in Gujarat, India. Explore shade nets for agriculture, greenhouses, parking and more.",

  applicationName: "Maruti Agro Net Industries",

  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Maruti Agro Net Industries",
    title:
      "Maruti Agro Net Industries | Shade Net Manufacturer in Gujarat",
    description:
      "Explore HDPE shade nets and agricultural netting solutions for farming, greenhouses, parking and other applications.",
  },

  twitter: {
    card: "summary",
    title:
      "Maruti Agro Net Industries | Shade Net Manufacturer in Gujarat",
    description:
      "HDPE shade nets and agricultural netting solutions from Gujarat, India.",
  },

  robots: {
    index: true,
    follow: true,
  },
};


const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Maruti Agro Net Industries",
  url: "https://www.marutiagronet.com",
  logo: "https://www.marutiagronet.com/images/final-logo.png",
  description:
    "Maruti Agro Net Industries manufactures Tape x Tape HDPE shade nets and agricultural netting solutions in Gujarat, India.",
  foundingDate: "2022",
  address: {
    "@type": "PostalAddress",
    addressRegion: "Gujarat",
    addressCountry: "IN",
  },
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Maruti Agro Net Industries",
  alternateName: "Maruti Agro Net",
  url: "https://www.marutiagronet.com/",
};


export default function RootLayout({ children }: LayoutProps<"/">) {
  const isComingSoon = process.env.SITE_MODE === "coming-soon";

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteSchema),
          }}
        />

        {!isComingSoon && <Header />}

        {children}

        {!isComingSoon && <Footer />}

        <WhatsAppButton />

        <ToastContainer
          position="top-right"
          autoClose={3000}
          hideProgressBar={false}
          newestOnTop
          closeOnClick
          pauseOnHover
          draggable
          theme="light"
          toastClassName="maruti-toast"
        />
      </body>
    </html>
  );
}
