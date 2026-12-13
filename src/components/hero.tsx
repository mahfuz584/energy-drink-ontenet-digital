"use client";

import { SocialLinks } from "@/components/social-links";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
import { useRef } from "react";

const WORDMARK = ["N", "I", "T", "R", "O"];

export function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(MOTION_OK, () => {
        gsap
          .timeline({ defaults: { ease: "expo.out" } })
          .from("[data-letter]", {
            autoAlpha: 0,
            yPercent: 60,
            rotation: 10,
            duration: 2,
            stagger: 0.14,
          })
          .from(
            "[data-hero-item]",
            { autoAlpha: 0, y: 28, duration: 1.3, stagger: 0.18 },
            "-=1.1",
          );

        gsap
          .timeline({
            scrollTrigger: {
              trigger: root.current,
              start: "top top",
              end: "bottom top",
              scrub: 1.2,
            },
          })
          .to("[data-letter]", {
            xPercent: (index) => (index - (WORDMARK.length - 1) / 2) * 28,
            ease: "none",
          })
          .to("h1", { autoAlpha: 0.2, ease: "none" }, 0);
      });

      mm.add(`${MOTION_OK} and (pointer: fine)`, () => {
        const moveX = gsap.quickTo("h1", "x", { duration: 1.4, ease: "power3" });
        const moveY = gsap.quickTo("h1", "y", { duration: 1.4, ease: "power3" });

        const onMove = (event: PointerEvent) => {
          moveX((event.clientX / window.innerWidth - 0.5) * -30);
          moveY((event.clientY / window.innerHeight - 0.5) * -18);
        };

        window.addEventListener("pointermove", onMove);
        return () => window.removeEventListener("pointermove", onMove);
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="home"
      className="spotlight relative flex min-h-svh flex-col overflow-x-clip"
    >
      <div className="mx-auto flex w-full max-w-[120rem] flex-1 flex-col px-5 pt-20 sm:px-8 lg:px-[4.7vw] lg:pt-28">
        <div className="@container relative flex flex-1 items-center justify-center py-10">
          <h1
            aria-label="Nitro"
            className="flex text-[31cqw] leading-[0.8] font-extrabold tracking-[-0.02em] italic select-none sm:text-[29cqw]"
          >
            {WORDMARK.map((letter) => (
              <span
                key={letter}
                data-letter
                aria-hidden="true"
                className="mr-[-0.12em] inline-block bg-linear-to-br from-nitro from-45% to-nitro-deep bg-clip-text light:from-[#cdd400] light:to-[#a2a800] pr-[0.12em] text-transparent"
              >
                {letter}
              </span>
            ))}
          </h1>
          <div
            data-can-slot="hero"
            data-can-rotation="90"
            className="absolute top-1/2 left-1/2 aspect-1160/440 w-[72cqw] -translate-x-1/2 -translate-y-1/2 sm:w-[56cqw] lg:w-[50cqw]"
          />
        </div>

        <div className="grid items-center gap-8 pb-10 text-center lg:grid-cols-[1fr_auto_1fr] lg:pb-[8.5vh] lg:text-left">
          <p
            data-hero-item
            className="mx-auto max-w-sm text-sm leading-relaxed text-fg/90 uppercase lg:mx-0 lg:max-w-108 lg:text-[0.95rem]"
          >
            Zero sugar, full charge. Brewed for the last minute of the match,
            the final rep and every late night in between.
          </p>

          <div
            data-hero-item
            className="flex flex-wrap items-center justify-center gap-4"
          >
            <a
              href="#shop"
              className="inline-flex h-12 min-w-36 items-center justify-center bg-fg px-8 text-sm font-medium text-bg transition-colors duration-200 hover:bg-nitro hover:text-black"
            >
              Buy Now
            </a>
            <a
              href="#about"
              className="inline-flex h-12 min-w-36 items-center justify-center border border-fg/70 px-8 text-sm font-medium text-fg transition-colors duration-200 hover:border-accent hover:text-accent"
            >
              More info
            </a>
          </div>

          <div data-hero-item className="flex justify-center lg:justify-end">
            <SocialLinks />
          </div>
        </div>
      </div>
    </section>
  );
}
