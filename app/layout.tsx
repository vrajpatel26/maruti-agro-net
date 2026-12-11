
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
  title: "Maruti Agro Net Industries",
  description:
    "Maruti Agro Net Industries is a manufacturer of HDPE shade nets and agricultural netting solutions in Gujarat, India.",
  icons: {
    icon: "/images/final-logo.png",
    shortcut: "/images/final-logo.png",
    apple: "/images/final-logo.png",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const isComingSoon = process.env.SITE_MODE === "coming-soon";

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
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
