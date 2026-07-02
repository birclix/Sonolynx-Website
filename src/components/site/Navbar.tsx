import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { LogOut, Menu, UserCircle, X } from "lucide-react";
import { Logo } from "./Logo";
import { cn } from "@/lib/utils";
import { useModals } from "@/hooks/useModals";
import { supabase } from "@/lib/supabase";

const NAV_LINKS = [
  { href: "/#workflow", label: "Workflow" },
  { href: "/#product", label: "Product" },
  { href: "/#features", label: "Features" },
  { href: "/#security", label: "Security" },
  { href: "/#pricing", label: "Pricing" },
  { href: "/contact", label: "Contact" },
  { href: "/#faq", label: "FAQ" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");
  const menuRef = useRef<HTMLDivElement>(null);
  const { openDemo, openSignIn, session } = useModals();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sectionIds = ["workflow", "product", "features", "security", "pricing", "faq"];
      const scrollPosition = window.scrollY + 120; // Offset for navbar

      if (window.scrollY < 100) {
        setActiveSection("");
        return;
      }

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const { top, bottom } = el.getBoundingClientRect();
          const offsetTop = top + window.scrollY;
          const offsetBottom = bottom + window.scrollY;

          if (scrollPosition >= offsetTop && scrollPosition < offsetBottom) {
            setActiveSection(id);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Initial check
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const onClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setUserMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setUserMenuOpen(false);
  };

  const shellClassName = scrolled
    ? "w-[min(88vw,920px)] rounded-full border-slate-200/55 bg-white/55 shadow-[0_18px_50px_-28px_rgba(15,23,42,0.24)]"
    : "w-[min(96vw,1240px)] rounded-[2rem] border-white/25 bg-white/12 shadow-[0_12px_40px_-28px_rgba(15,23,42,0.14)]";

  const innerClassName = scrolled
    ? "h-[68px] px-4 sm:h-[72px] sm:px-5 lg:px-6"
    : "h-[76px] px-4 sm:h-[80px] sm:px-6 lg:px-8";

  return (
    <nav
      aria-label="Primary"
      className="fixed left-0 right-0 top-0 z-[100] flex justify-center px-3 pt-3 transition-[padding] duration-500 sm:px-4 sm:pt-4 lg:px-6"
    >
      <div
        className={cn(
          "relative mx-auto border backdrop-blur-2xl transition-[width,background-color,border-color,box-shadow,border-radius] duration-500 ease-out",
          shellClassName,
        )}
      >
        <div
          className={cn(
            "flex items-center justify-between gap-16 transition-[height,padding] duration-500 ease-out",
            innerClassName,
          )}
        >
          <Link to="/" className="shrink-0">
            <Logo
              showText={false}
              textClassName={scrolled ? "text-slate-900" : "text-white"}
            />
          </Link>

          <div className="hidden min-w-0 flex-1 items-center justify-center md:flex">
            <ul
              className={cn(
                "flex items-center gap-1 rounded-full border px-2 py-1 shadow-inner transition-[background-color,border-color,padding] duration-500 ease-out",
                scrolled
                  ? "border-slate-200/65 bg-white/50 shadow-slate-100/70"
                  : "border-white/35 bg-white/14 shadow-white/20",
              )}
            >
              {NAV_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className={cn(
                      "relative rounded-full px-4 py-2 text-[12px] font-semibold transition-all duration-200",
                      activeSection && link.href.endsWith(`#${activeSection}`)
                        ? "bg-slate-900 text-white shadow-lg"
                        : "text-slate-600 hover:bg-white/40 hover:text-teal-600",
                    )}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative hidden items-center gap-3 md:flex" ref={menuRef}>
            {session ? (
              <div className="relative">
                <button
                  onClick={() => setUserMenuOpen((prev) => !prev)}
                  className={cn(
                    "inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors",
                    scrolled
                      ? "border-slate-200 bg-white/55 text-slate-700 hover:border-slate-300 hover:text-slate-900"
                      : "border-white/35 bg-white/12 text-slate-700 hover:border-white/60 hover:text-slate-900",
                  )}
                  aria-label="Open user menu"
                  aria-haspopup="menu"
                  aria-expanded={userMenuOpen}
                >
                  <UserCircle className="h-6 w-6" />
                </button>

                {userMenuOpen && (
                  <div className="absolute right-0 top-[calc(100%+12px)] z-50 w-48 animate-in fade-in slide-in-from-top-2 rounded-2xl border border-slate-100 bg-white py-2 shadow-xl">
                    <div className="mb-2 border-b border-slate-50 px-4 py-2">
                      <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
                        Signed in as
                      </p>
                      <p className="truncate text-[13px] font-semibold text-slate-900">
                        {session.user?.email}
                      </p>
                    </div>
                    <button
                      onClick={handleLogout}
                      className="flex w-full items-center gap-2 px-4 py-2 text-left text-[13px] font-bold text-red-600 transition-colors hover:bg-red-50"
                    >
                      <LogOut className="h-4 w-4" />
                      Log Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <button
                onClick={openSignIn}
                aria-label="Sign in to Sonolynx"
                className={cn(
                  "inline-flex items-center justify-center rounded-full border px-4 py-2 text-[12px] font-semibold transition-colors",
                  scrolled
                    ? "border-slate-200/70 bg-white/55 text-slate-700 hover:border-slate-300 hover:text-slate-900"
                    : "border-white/35 bg-white/12 text-slate-700 hover:border-white/60 hover:text-slate-900",
                )}
              >
                Sign In
              </button>
            )}
            <button
              onClick={openDemo}
              aria-label="Request a demo"
              className="inline-flex items-center justify-center rounded-full bg-gradient-primary px-5 py-2.5 text-[12px] font-black text-white shadow-[0_10px_20px_-10px_rgba(13,41,93,0.55)] transition-all hover:shadow-[0_14px_26px_-10px_rgba(13,41,93,0.65)] active:scale-[0.98]"
            >
              Request Demo
            </button>
          </div>

          <button
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-900 shadow-sm transition-colors hover:border-slate-300 hover:bg-slate-50 md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-primary-menu"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div
          id="mobile-primary-menu"
          className="mx-auto mt-3 max-w-7xl px-3 sm:px-4 lg:px-6 md:hidden"
        >
          <div className="rounded-3xl border border-slate-200/60 bg-white/88 p-5 shadow-[0_18px_50px_-24px_rgba(15,23,42,0.28)] backdrop-blur-2xl animate-in slide-in-from-top-4 duration-300">
            <div className="flex flex-col gap-4">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="rounded-2xl px-3 py-2 text-[15px] font-semibold text-slate-800 transition-colors hover:bg-slate-50 hover:text-teal-600"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <div className="mt-2 flex flex-col gap-3 border-t border-slate-100 pt-4">
                {session ? (
                  <button
                    onClick={handleLogout}
                    className="flex h-12 items-center justify-center gap-2 rounded-full border border-red-200 text-sm font-bold text-red-600 transition-colors hover:bg-red-50"
                  >
                    <LogOut className="h-4 w-4" />
                    Log Out
                  </button>
                ) : (
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      openSignIn();
                    }}
                    className="flex h-12 items-center justify-center rounded-full border border-slate-200 bg-white text-sm font-semibold text-slate-800 transition-colors hover:border-slate-300 hover:bg-slate-50"
                  >
                    Sign In
                  </button>
                )}
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    openSignIn();
                  }}
                  className="flex h-12 items-center justify-center rounded-full bg-gradient-primary text-sm font-black text-white shadow-[0_10px_20px_-10px_rgba(13,41,93,0.55)]"
                >
                  Get Started
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
