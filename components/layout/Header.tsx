
"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  ChevronDown,
  Menu,
  X,
  ArrowUpRight,
} from "lucide-react";

const aboutLinks = [
  { label: "Company Overview", href: "/about-us" },
  { label: "Manufacturing", href: "/about-us#manufacturing" },
  { label: "Quality Assurance", href: "/about-us#quality" },
];


const productLinks = [
  {
    label: "HDPE Nets",
    description: "Durable netting solutions for agricultural and industrial needs.",
    href: "/products/hdpe-nets",
    image: "/images/products/hdpe-nets.png",
  },
  {
    label: "Poly House & Greenhouse Nets",
    description: "Shade and protection solutions for controlled growing spaces.",
    href: "/products/poly-house-greenhouse-nets",
    image: "/images/products/greenhouse-nets.jpeg",
  },
  {
    label: "Shade & Agriculture Nets",
    description: "Practical shade solutions for farms, nurseries and crops.",
    href: "/products/shade-agriculture-nets",
    image: "/images/products/agriculture-nets.png",
  },
  {
    label: "Safety Nets",
    description: "Protective netting for construction and industrial applications.",
    href: "/products/safety-nets",
    image: "/images/products/safety-nets.jpeg",
  },
  {
    label: "Parking Shade Nets",
    description: "Shade solutions for vehicle parking and outdoor spaces.",
    href: "/products/parking-shade-nets",
    image: "/images/products/parking-nets.jpeg",
  },
  {
    label: "Shade Density",
    description: "Explore 35%, 50%, 75% and 90% shade net options.",
    href: "/products/shade-density",
    image: "/images/products/shade-net-35.jpeg",
  },
];


export default function Header() {
  const pathname = usePathname();
  const [currentHash, setCurrentHash] = useState("");

  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileAboutOpen, setMobileAboutOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);

  const [headerVisible, setHeaderVisible] = useState(true);
  const previousScrollY = useRef(0);
  const headerRef = useRef<HTMLElement | null>(null);

  const scrollToTopIfCurrentPage = (href: string) => {
    const [targetPath, hash] = href.split("#");

    // Preserve anchor navigation such as /about-us#quality
    if (hash) return;

    // If the user clicks a link to the current page, scroll to top.
    if (pathname === targetPath) {
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: "smooth",
      });
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const previousY = previousScrollY.current;

      // Always show navbar near the top
      if (currentScrollY <= 80) {
        setHeaderVisible(true);
      }
      // Hide when scrolling down
      else if (currentScrollY > previousY + 5) {
        setHeaderVisible(false);
      }
      // Show when scrolling up
      else if (currentScrollY < previousY - 5) {
        setHeaderVisible(true);
      }

      previousScrollY.current = currentScrollY;
    };

    previousScrollY.current = window.scrollY;

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    const updateHash = () => {
      setCurrentHash(window.location.hash);
    };

    updateHash();

    window.addEventListener("hashchange", updateHash);

    return () => {
      window.removeEventListener("hashchange", updateHash);
    };
  }, [pathname]);

  useEffect(() => {
    setMobileOpen(false);
    setActiveDropdown(null);
    setMobileAboutOpen(false);
    setMobileProductsOpen(false);

    // Scroll to the top when navigating to a new page.
    // Preserve anchor navigation such as /about-us#manufacturing.
    if (!window.location.hash) {
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: "smooth",
      });

      previousScrollY.current = 0;
      setHeaderVisible(true);
    }
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const isActive = (href: string) => {
    const [path, hash] = href.split("#");

    const pathMatches =
      path === "/"
        ? pathname === "/"
        : pathname === path || pathname.startsWith(`${path}/`);

    if (!pathMatches) return false;

    if (hash) {
      return currentHash === `#${hash}`;
    }

    return !currentHash && pathname === path;
  };


  useEffect(() => {
    if (!mobileOpen) return;

    const handleOutsideClick = (event: PointerEvent) => {
      const target = event.target as Node;

      if (headerRef.current && !headerRef.current.contains(target)) {
        setMobileOpen(false);
        setMobileAboutOpen(false);
        setMobileProductsOpen(false);
      }
    };

    document.addEventListener("pointerdown", handleOutsideClick);

    return () => {
      document.removeEventListener("pointerdown", handleOutsideClick);
    };
  }, [mobileOpen]);

  const isAboutActive = pathname === "/about-us";

  const desktopDropdown = (
    title: string,
    links: typeof aboutLinks,
    active: boolean
  ) => (
    <div
      className="relative"
      onMouseEnter={() => setActiveDropdown(title)}
      onMouseLeave={() => setActiveDropdown(null)}
    >
      <button
        type="button"
        onClick={() =>
          setActiveDropdown(activeDropdown === title ? null : title)
        }
        aria-expanded={activeDropdown === title}
        aria-haspopup="true"
        className={`flex items-center gap-1.5 py-3 text-[15px] font-semibold transition-colors ${activeDropdown === title || active
          ? "text-[#398A42]"
          : "text-[#303A32] hover:text-[#398A42]"
          }`}
      >
        {title}
        <ChevronDown
          size={15}
          className={`transition-transform duration-200 ${activeDropdown === title ? "rotate-180" : ""
            }`}
        />
      </button>

      {activeDropdown === title && (
        <div className="absolute left-0 top-full z-50 w-72 pt-3">
          <div className="overflow-hidden rounded-xl border border-[#E7EDE6] bg-white p-2 shadow-[0_16px_45px_rgba(20,50,20,0.13)]">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => {
                  scrollToTopIfCurrentPage(link.href);

                  setCurrentHash(
                    link.href.includes("#")
                      ? `#${link.href.split("#")[1]}`
                      : ""
                  );

                  setActiveDropdown(null);
                }}
                className={`block rounded-lg px-4 py-3 text-sm font-medium transition-colors ${isActive(link.href)
                  ? "bg-[#F1F7EF] text-[#398A42]"
                  : "text-[#38443A] hover:bg-[#F1F7EF] hover:text-[#398A42]"
                  }`}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );



  const desktopProductsDropdown = () => (
    <div
      className="relative"
      onMouseEnter={() => setActiveDropdown("Products")}
      onMouseLeave={() => setActiveDropdown(null)}
    >
      <button
        type="button"
        onClick={() =>
          setActiveDropdown(
            activeDropdown === "Products" ? null : "Products"
          )
        }
        aria-expanded={activeDropdown === "Products"}
        aria-haspopup="true"
        className={`flex items-center gap-1.5 py-3 text-[15px] font-semibold transition-colors ${activeDropdown === "Products" || isActive("/products")
          ? "text-[#398A42]"
          : "text-[#303A32] hover:text-[#398A42]"
          }`}
      >
        Products
        <ChevronDown
          size={15}
          className={`transition-transform duration-200 ${activeDropdown === "Products" ? "rotate-180" : ""
            }`}
        />
      </button>

      {activeDropdown === "Products" && (
        <div className="absolute left-1/2 top-full z-50 w-[min(760px,calc(100vw-32px))] -translate-x-1/2 pt-4">
          <div className="overflow-hidden rounded-2xl border border-[#E7EDE6] bg-white p-5 shadow-[0_20px_60px_rgba(20,50,20,0.15)] sm:p-6">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-[2px] text-[#398A42]">
                  Explore Our Range
                </p>
                <h3 className="mt-1 text-lg font-bold text-[#263A2A]">
                  Netting Solutions
                </h3>
              </div>
              <span className="rounded-full bg-[#F1F7EF] px-3 py-1 text-xs font-semibold text-[#398A42]">
                6 Categories
              </span>
            </div>

            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-3">
              {productLinks.map((product) => (
                <Link
                  key={product.href}
                  href={product.href}
                  onClick={() => scrollToTopIfCurrentPage(product.href)}
                  className="group flex items-center gap-3 rounded-xl p-3 transition-all duration-300 hover:bg-[#F1F7EF]"
                >
                  <div className="relative h-[72px] w-[78px] shrink-0 overflow-hidden rounded-lg bg-[#EAF1E8]">
                    <Image
                      src={product.image}
                      alt={product.label}
                      fill
                      sizes="78px"
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>

                  <div className="min-w-0">
                    <h4 className="text-sm font-semibold text-[#263A2A] transition-colors group-hover:text-[#398A42]">
                      {product.label}
                    </h4>
                    <p className="mt-1 line-clamp-2 text-xs leading-5 text-[#718071]">
                      {product.description}
                    </p>
                  </div>

                  <ArrowUpRight
                    size={16}
                    className="ml-auto shrink-0 text-[#9AA99A] opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#398A42] group-hover:opacity-100"
                  />
                </Link>
              ))}
            </div>

            <div className="mt-5 border-t border-[#E9EEE7] pt-4">
              <Link
                href="/products"
                className="group flex items-center justify-between rounded-xl bg-[#F1F7EF] px-5 py-4 transition-colors duration-300 hover:bg-[#E5F0E2]"
              >
                <div>
                  <span className="block text-sm font-bold text-[#286C35]">
                    Discover All Products
                  </span>
                  <span className="mt-1 block text-xs text-[#718071]">
                    Explore our complete range of netting solutions
                  </span>
                </div>
                <ArrowUpRight
                  size={20}
                  className="text-[#286C35] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );



  const mobileDropdown = (
    title: string,
    links: typeof aboutLinks,
    open: boolean,
    setOpen: (value: boolean) => void,
    active: boolean,
    footerLink?: { label: string; href: string }
  ) => (
    <div className="border-b border-[#EEF1EC]">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className={`flex w-full items-center justify-between py-4 text-sm font-semibold ${active ? "text-[#398A42]" : "text-[#303A32]"
          }`}
      >
        {title}
        <ChevronDown
          size={18}
          className={`transition-transform duration-200 ${open ? "rotate-180" : ""
            }`}
        />
      </button>

      {open && (
        <div className="space-y-1 pb-3 pl-4">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`block rounded-lg px-3 py-3 text-sm transition-colors ${isActive(link.href)
                ? "bg-[#F1F7EF] font-semibold text-[#398A42]"
                : "text-[#647067] hover:bg-[#F1F7EF] hover:text-[#398A42]"
                }`}
              onClick={() => {
                scrollToTopIfCurrentPage(link.href);
                setCurrentHash(
                  link.href.includes("#")
                    ? `#${link.href.split("#")[1]}`
                    : ""
                );
                setMobileOpen(false);
              }}
            >
              {link.label}
            </Link>
          ))}

          {footerLink && (
            <Link
              href={footerLink.href}
              onClick={() => {
                scrollToTopIfCurrentPage(footerLink.href);
                setCurrentHash("");
                setMobileOpen(false);
                setMobileProductsOpen(false);
              }}
              className="mt-2 flex items-center justify-between rounded-xl bg-[#F1F7EF] px-4 py-3 transition-colors hover:bg-[#E5F0E2]"
            >
              <span className="text-sm font-bold text-[#286C35]">
                {footerLink.label}
              </span>
              <ArrowUpRight size={18} className="text-[#286C35]" />
            </Link>
          )}
        </div>
      )}
    </div>
  );


  return (
    <>
      <header
        ref={headerRef}
        className={`fixed left-0 top-0 z-50 w-full border-b border-[#E9EEE7] bg-white transition-transform duration-300 ease-in-out ${headerVisible || mobileOpen
          ? "translate-y-0"
          : "-translate-y-full"
          }`}
      >
        <div className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:h-[88px] lg:px-10 xl:px-14">

          {/* Company Branding */}
          <Link
            href="/"
            onClick={() => scrollToTopIfCurrentPage("/")}
            className="flex min-w-0 items-center gap-2.5 sm:gap-3"
            aria-label="Maruti Agro Net Industries - Home"
          >
            <div className="relative h-[48px] w-[48px] shrink-0 sm:h-[58px] sm:w-[58px]">
              <Image
                src="/images/final-logo.png"
                alt="Maruti Agro Net Industries logo"
                fill
                priority
                sizes="58px"
                className="object-contain"
              />
            </div>

            <div className="min-w-0">
              <span className="block whitespace-nowrap text-[14px] font-extrabold tracking-[-0.5px] text-[#263A2A] sm:text-[18px] lg:text-[19px]">
                MARUTI AGRO NET
              </span>
              <span className="mt-0.5 block text-[10px] font-semibold tracking-[2.5px] text-[#679B45] sm:text-[11px]">
                INDUSTRIES
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-5 xl:flex 2xl:gap-7"
          >
            <Link
              href="/"
              onClick={() => scrollToTopIfCurrentPage("/")}
              className={`text-[15px] font-semibold transition-colors ${isActive("/")
                ? "text-[#398A42]"
                : "text-[#303A32] hover:text-[#398A42]"
                }`}
            >
              Home
            </Link>

            {desktopDropdown("About Us", aboutLinks, isAboutActive)}

            {desktopProductsDropdown()}

            <Link
              href="/applications"
              onClick={() => scrollToTopIfCurrentPage("/applications")}
              className={`text-[15px] font-semibold transition-colors ${isActive("/applications")
                ? "text-[#398A42]"
                : "text-[#303A32] hover:text-[#398A42]"
                }`}
            >
              Applications
            </Link>

            <Link
              href="/contact-us"
              onClick={() => scrollToTopIfCurrentPage("/contact-us")}
              className={`text-[15px] font-semibold transition-colors ${isActive("/contact-us")
                ? "text-[#398A42]"
                : "text-[#303A32] hover:text-[#398A42]"
                }`}
            >
              Contact
            </Link>
          </nav>

          {/* Desktop CTA */}
          <Link
            href="/contact-us#contact-form"
            onClick={() => scrollToTopIfCurrentPage("/contact-us#contact-form")}
            className="hidden shrink-0 items-center gap-2 rounded-full bg-[#286C35] px-5 py-3 text-[14px] font-bold text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1D5429] hover:shadow-lg xl:flex"
          >
            Request a Quote
            <ArrowUpRight size={16} />
          </Link>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#E4EBE2] text-[#286C35] transition-colors hover:bg-[#F1F7EF] xl:hidden"
          >
            {mobileOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileOpen && (
          <div className="absolute left-0 top-full z-50 max-h-[calc(100dvh-76px)] w-full overflow-y-auto border-t border-[#E9EEE7] bg-white shadow-xl xl:hidden">
            <nav
              aria-label="Mobile navigation"
              className="mx-auto flex max-w-[1440px] flex-col px-5 py-5 sm:px-8"
            >
              <Link
                href="/"
                onClick={() => {
                  scrollToTopIfCurrentPage("/");
                  setMobileOpen(false);
                  setMobileAboutOpen(false);
                  setMobileProductsOpen(false);
                }}
                className={`border-b border-[#EEF1EC] py-4 text-sm font-semibold ${isActive("/") ? "text-[#398A42]" : "text-[#303A32]"
                  }`}
              >
                Home
              </Link>

              {mobileDropdown(
                "About Us",
                aboutLinks,
                mobileAboutOpen,
                setMobileAboutOpen,
                isAboutActive
              )}

              {mobileDropdown(
                "Products",
                productLinks,
                mobileProductsOpen,
                setMobileProductsOpen,
                isActive("/products"),
                {
                  label: "Discover All Products",
                  href: "/products",
                }
              )}

              <Link
                href="/applications"
                onClick={() => {
                  scrollToTopIfCurrentPage("/applications");
                  setMobileOpen(false);
                  setMobileAboutOpen(false);
                  setMobileProductsOpen(false);
                }}
                className={`border-b border-[#EEF1EC] py-4 text-sm font-semibold ${isActive("/applications")
                  ? "text-[#398A42]"
                  : "text-[#303A32]"
                  }`}
              >
                Applications
              </Link>

              <Link
                href="/contact-us"
                onClick={() => {
                  scrollToTopIfCurrentPage("/contact-us");
                  setMobileOpen(false);
                  setMobileAboutOpen(false);
                  setMobileProductsOpen(false);
                }}
                className={`border-b border-[#EEF1EC] py-4 text-sm font-semibold ${isActive("/contact-us")
                  ? "text-[#398A42]"
                  : "text-[#303A32]"
                  }`}
              >
                Contact
              </Link>

              <Link
                href="/contact-us#contact-form"
                onClick={() => {
                  scrollToTopIfCurrentPage("/contact-us#contact-form");
                  setMobileOpen(false);
                  setMobileAboutOpen(false);
                  setMobileProductsOpen(false);
                }}
                className="mt-5 flex items-center justify-center gap-2 rounded-full bg-[#286C35] px-5 py-4 text-sm font-bold text-white transition-colors hover:bg-[#1D5429]"
              >
                Request a Quote
                <ArrowUpRight size={17} />
              </Link>
            </nav>
          </div>
        )}
      </header >
      <div
        aria-hidden="true"
        className="h-[76px] lg:h-[88px]"
      />
    </>
  );
}
