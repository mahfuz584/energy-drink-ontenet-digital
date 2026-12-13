"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

const HEADLINE = ["Since", "2002", "Prod", "ucing"];

export function About() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        gsap.from("[data-photo]", {
          clipPath: "inset(100% 0% 0% 0%)",
          duration: 1.9,
          ease: "power4.inOut",
          scrollTrigger: { trigger: "[data-photo]", start: "top 80%" },
        });

        gsap.fromTo(
          "[data-photo] img",
          { yPercent: -7 },
          {
            yPercent: 7,
            ease: "none",
            scrollTrigger: { trigger: "[data-photo]", scrub: 1 },
          },
        );

        gsap.from("[data-line], [data-about-copy]", {
          yPercent: 115,
          duration: 1.6,
          ease: "power4.out",
          stagger: 0.2,
          scrollTrigger: { trigger: "h2", start: "top 80%" },
        });
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="about"
      className="spotlight relative flex min-h-svh items-center overflow-x-clip py-24 lg:py-28"
    >
      <div className="mx-auto grid w-full max-w-[120rem] items-center gap-12 px-5 sm:px-8 lg:grid-cols-[46%_1fr] lg:gap-0 lg:px-[3.3vw]">
        <div className="relative">
          <div
            data-photo
            className="relative aspect-4/5 overflow-hidden rounded-3xl sm:aspect-5/4 lg:aspect-884/916 lg:rounded-[2.5rem]"
          >
            <Image
              src="/images/player.jpg"
              alt="A footballer driving the ball forward under stadium lights"
              fill
              sizes="(min-width: 64rem) 46vw, 100vw"
              className="scale-[1.16] object-cover object-top grayscale"
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/50 to-transparent" />
          </div>
          <div
            data-can-slot="about"
            data-can-rotation="90"
            className="absolute top-[58%] left-[-4%] aspect-1160/440 w-[108%] -translate-y-1/2 sm:top-1/2 sm:left-[8%] sm:w-[84%] lg:left-[17.6%] lg:w-[172%]"
          />
        </div>

        <div className="lg:justify-self-end">
          <h2
            aria-label="Since 2002 producing"
            className="relative z-30 font-display text-[17vw] leading-[0.92] font-black text-accent uppercase italic light:text-white light:mix-blend-difference light:drop-shadow-none sm:text-[13vw] lg:text-[min(8.4vw,10.2rem)] lg:drop-shadow-[0_0.4rem_1.5rem_rgb(0_0_0/0.55)]"
          >
            {HEADLINE.map((line) => (
              <span
                key={line}
                aria-hidden="true"
                className="mt-[-0.05em] block overflow-hidden pt-[0.05em] pr-[0.14em]"
              >
                <span data-line className="block">
                  {line}
                </span>
              </span>
            ))}
          </h2>
          <div className="mt-6 overflow-hidden lg:hidden">
            <p
              data-about-copy
              className="max-w-md text-base leading-relaxed text-fg/75"
            >
              Two decades of the same obsession: a cleaner, sharper charge for
              people who refuse to slow down.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
