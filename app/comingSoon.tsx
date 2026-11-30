
import Image from "next/image";
import {
  Leaf,
  ShieldCheck,
  Sprout,
} from "lucide-react";

export default function ComingSoon() {
  return (
    <main className="relative flex min-h-screen flex-col overflow-hidden bg-[#F7FAF6]">

      {/* Background decoration */}
      <div className="pointer-events-none absolute -right-40 -top-40 h-[550px] w-[550px] rounded-full bg-[#DCEEDB]/60 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -left-40 h-[500px] w-[500px] rounded-full bg-[#E5F0E1]/70 blur-3xl" />

      {/* Header */}
      <header className="relative z-10 border-b border-[#E6EDE4] bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 sm:px-10">

          <div className="flex items-center gap-3">
            <Image
              src="/images/maruti-logo.png"
              alt="Maruti Agro Net Industries"
              width={58}
              height={58}
              className="h-12 w-auto object-contain"
              priority
            />

            <div>
              <p className="text-base font-extrabold tracking-tight text-[#214D2A]">
                MARUTI AGRO NET
              </p>
              <p className="text-[10px] font-semibold uppercase tracking-[2.5px] text-[#718471]">
                Industries
              </p>
            </div>
          </div>

          <span className="inline-flex items-center gap-2 rounded-full border border-[#C8E2C6] bg-[#EDF7EB] px-4 py-2 text-xs font-extrabold uppercase tracking-wide text-[#286C35] sm:text-sm">
            <span className="h-2.5 w-2.5 rounded-full bg-[#398A42]" />
            Coming Soon
          </span>

        </div>
      </header>

      {/* Main Content */}
      <section className="relative z-10 flex flex-1 items-center">
        <div className="mx-auto grid w-full max-w-7xl items-center gap-14 px-6 py-20 sm:px-10 lg:grid-cols-2 lg:gap-20 lg:py-28">

          {/* Text Content */}
          <div className="coming-soon-animate animate-[fadeUp_0.9s_ease-out_both]">

            <div className="inline-flex items-center gap-2 rounded-full border border-[#D9E9D5] bg-white px-4 py-2 text-xs font-bold uppercase tracking-[2px] text-[#398A42] shadow-sm">
              <Leaf size={14} />
              Maruti Agro Net Industries
            </div>

            {/* Main Coming Soon Heading */}
            <h1 className="mt-8 text-5xl font-extrabold leading-[1.08] tracking-tight text-[#203D26] sm:text-6xl lg:text-7xl">
              OUR WEBSITE
              <span className="mt-2 block text-[#398A42]">
                IS COMING
              </span>
              <span className="block text-[#203D26]">
                SOON!
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-[#667367] sm:text-lg">
              We are currently developing the official website of
              Maruti Agro Net Industries. Our new website will soon
              showcase our shade net products, manufacturing
              capabilities and netting solutions.
            </p>

            {/* Company Highlights */}
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-[#EAF3E7] px-4 py-2 text-sm font-semibold text-[#286C35]">
                Quality Manufacturing
              </span>

              <span className="rounded-full bg-[#EAF3E7] px-4 py-2 text-sm font-semibold text-[#286C35]">
                Reliable Solutions
              </span>
            </div>

            {/* Prominent Status Card */}
            <div className="mt-10 rounded-2xl border border-[#CFE3CC] bg-white p-5 shadow-sm sm:p-6">
              <div className="flex items-center gap-4">

                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#EAF4E8] text-[#286C35]">
                  <Sprout size={28} />
                </div>

                <div>
                  <p className="text-lg font-extrabold text-[#205D2D]">
                    Website Under Development
                  </p>

                  <p className="mt-1 text-sm leading-6 text-gray-500">
                    Our official website will be available soon.
                    Thank you for your patience!
                  </p>
                </div>

              </div>
            </div>

          </div>

          {/* Visual */}
          <div className="coming-soon-animate relative animate-[fadeUp_1s_ease-out_0.2s_both]">

            <div className="absolute -inset-5 rounded-[35px] bg-[#DDEBDD] blur-2xl" />

            <div className="relative aspect-[5/4] overflow-hidden rounded-[30px] border-[8px] border-white bg-[#E8F0E5] shadow-2xl">

              <Image
                src="/images/hero-farm.png"
                alt="Agricultural shade net solutions"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#102D1C]/80 via-transparent to-transparent" />

              {/* Coming Soon Image Badge */}
              <div className="absolute right-5 top-5 rounded-full border border-white/40 bg-white/95 px-5 py-3 text-sm font-extrabold uppercase tracking-wider text-[#286C35] shadow-lg">
                Coming Soon
              </div>

              {/* Image Caption */}
              <div className="absolute bottom-0 left-0 right-0 p-7 sm:p-9">
                <p className="text-xs font-bold uppercase tracking-[2px] text-[#B9E3B9]">
                  Maruti Agro Net Industries
                </p>

                <h2 className="mt-3 text-2xl font-bold text-white sm:text-3xl">
                  Smarter Shade.
                  <span className="block text-[#A7D9A9]">
                    Stronger Growth.
                  </span>
                </h2>
              </div>

            </div>


          </div>

        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-[#E5EDE2] bg-white/80">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-6 text-center sm:flex-row sm:px-10 sm:text-left">

          <p className="text-xs text-[#758175]">
            © 2026 Maruti Agro Net Industries.
            All rights reserved.
          </p>

          <p className="flex items-center gap-2 text-xs font-semibold text-[#398A42]">
            <span className="h-2 w-2 rounded-full bg-[#398A42]" />
            Official Website – Coming Soon
          </p>

        </div>
      </footer>

    </main>
  );
}
