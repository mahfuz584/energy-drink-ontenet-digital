"use client";

import { useRef } from "react";
import { Logo } from "@/components/logo";
import { SocialLinks } from "@/components/social-links";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

export function Contact() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        gsap.from("[data-contact-item]", {
          autoAlpha: 0,
          y: 50,
          duration: 1.5,
          ease: "power3.out",
          stagger: 0.2,
          scrollTrigger: { trigger: root.current, start: "top 60%" },
        });
      });
    },
    { scope: root },
  );

  return (
    <footer
      ref={root}
      id="contact"
      className="spotlight relative flex min-h-svh flex-col overflow-x-clip"
    >
      <div className="mx-auto flex w-full max-w-[120rem] flex-1 flex-col items-center justify-center px-5 pt-28 pb-16 text-center sm:px-8">
        <p
          data-contact-item
          className="text-sm tracking-[0.3em] text-fg/60 uppercase"
        >
          Contact
        </p>
        <h2
          data-contact-item
          className="mt-4 font-display text-[15vw] leading-[0.95] font-black text-accent uppercase italic sm:text-[11vw] lg:text-[min(8.4vw,10.2rem)]"
        >
          Let&apos;s talk
        </h2>
        <p
          data-contact-item
          className="mt-6 max-w-md text-base leading-relaxed text-fg/75"
        >
          Stockists, sponsorship or just a question about what is in the can.
          We answer every message.
        </p>
        <a
          data-contact-item
          href="mailto:hello@nitro.example"
          className="mt-8 inline-flex h-12 items-center justify-center bg-nitro px-10 text-sm font-medium text-black transition-colors duration-200 hover:bg-fg hover:text-bg"
        >
          hello@nitro.example
        </a>
        <div data-contact-item className="mt-10">
          <SocialLinks />
        </div>
      </div>

      <div className="border-t border-fg/10">
        <div className="mx-auto flex max-w-[120rem] flex-col items-center justify-between gap-4 px-5 py-6 sm:flex-row sm:px-8 lg:px-[4.7vw]">
          <Logo />
          <p className="text-sm text-fg/50">
            © 2026 Nitro Energy. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
