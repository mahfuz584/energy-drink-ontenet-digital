"use client";

import { useEffect, useRef, useState } from "react";
import { Logo } from "@/components/logo";
import { ThemeToggle } from "@/components/theme-toggle";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
import { NAV_LINKS } from "@/lib/site";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const bar = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.matchMedia().add(MOTION_OK, () => {
      gsap.from(bar.current, {
        autoAlpha: 0,
        yPercent: -100,
        duration: 1.3,
        delay: 0.3,
        ease: "power3.out",
        clearProps: "all",
      });
    });
  });

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const desktop = window.matchMedia("(min-width: 64rem)");
    const onDesktop = () => {
      if (desktop.matches) setOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", onDesktop);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onDesktop);
    };
  }, [open]);

  return (
    <header
      className="fixed inset-x-0 top-0 z-50"
      onClick={(event) => {
        if (event.target instanceof Element && event.target.closest("a")) {
          setOpen(false);
        }
      }}
    >
      <div className="absolute inset-0 -z-10 bg-linear-to-b from-bg/85 to-transparent" />
      <div
        ref={bar}
        className="mx-auto flex h-20 max-w-[120rem] items-center justify-between gap-6 px-5 sm:px-8 lg:h-28 lg:px-[4.7vw]"
      >
        <Logo className="relative z-10" />

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-[clamp(2.5rem,7.5vw,9.5rem)]">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="text-base text-fg/90 transition-colors duration-200 hover:text-accent"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#shop"
            className="relative z-10 inline-flex h-11 items-center bg-nitro px-6 text-sm font-medium text-black transition-colors duration-200 hover:bg-fg hover:text-bg sm:px-10"
          >
            Buy Now
          </a>
          <ThemeToggle />
          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
            className="relative z-10 grid size-11 place-items-center border border-fg/25 text-fg lg:hidden"
          >
            <span className="relative block h-3.5 w-5">
              <span
                className={`absolute inset-x-0 top-0 h-0.5 bg-current transition-transform duration-300 ${open ? "translate-y-1.5 rotate-45" : ""}`}
              />
              <span
                className={`absolute inset-x-0 bottom-0 h-0.5 bg-current transition-transform duration-300 ${open ? "-translate-y-1.5 -rotate-45" : ""}`}
              />
            </span>
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        inert={!open}
        className={`fixed inset-0 -z-10 flex flex-col justify-center bg-bg/95 px-8 backdrop-blur-md transition-opacity duration-300 lg:hidden ${open ? "opacity-100" : "pointer-events-none opacity-0"}`}
      >
        <nav aria-label="Mobile">
          <ul className="flex flex-col gap-2">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="block py-3 font-display text-4xl font-black text-fg uppercase italic transition-colors duration-200 hover:text-accent"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
