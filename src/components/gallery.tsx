"use client";

import { useRef, type CSSProperties } from "react";
import Image from "next/image";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

const CLOSE_UPS = [
  { id: "green", hue: 0, saturate: 1 },
  { id: "blue", hue: 172, saturate: 1.5 },
];

export function Gallery() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        gsap.from("[data-heading] > *", {
          autoAlpha: 0,
          y: 40,
          duration: 1.4,
          ease: "power3.out",
          stagger: 0.18,
          scrollTrigger: { trigger: "[data-heading]", start: "top 85%" },
        });

        gsap.from("[data-tile]", {
          clipPath: "inset(0% 0% 100% 0%)",
          duration: 1.7,
          ease: "power4.inOut",
          stagger: 0.16,
          scrollTrigger: { trigger: "[data-grid]", start: "top 80%" },
        });
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="gallery"
      className="spotlight relative flex min-h-svh items-center overflow-x-clip pt-28 pb-16 lg:pt-32"
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8 lg:max-w-[min(72rem,calc((100svh-22rem)*2))]">
        <div data-heading className="mb-8 lg:mb-10">
          <p className="text-sm tracking-[0.3em] text-fg/60 uppercase">
            Gallery
          </p>
          <h2 className="mt-2 font-display text-4xl font-black text-fg uppercase italic sm:text-5xl lg:text-6xl">
            Built for <span className="text-accent">match day</span>
          </h2>
        </div>

        <div
          data-grid
          className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4"
        >
          <div
            data-tile
            className="relative col-span-2 aspect-4/3 overflow-hidden rounded-3xl lg:row-span-2 lg:aspect-auto"
          >
            <Image
              src="/images/player.jpg"
              alt="Close-up of a footballer about to strike the ball"
              fill
              sizes="(min-width: 64rem) 36rem, 100vw"
              className="object-cover object-bottom"
            />
          </div>

          <div
            data-tile
            className="relative row-span-2 grid place-items-center overflow-hidden rounded-3xl bg-nitro"
          >
            <div
              data-can-slot="gallery"
              data-can-rotation="14"
              className="aspect-440/1160 h-[74%]"
            />
          </div>

          {CLOSE_UPS.map((tile) => {
            const style: CSSProperties = {
              filter: `hue-rotate(${tile.hue}deg) saturate(${tile.saturate})`,
            };

            return (
              <div
                key={tile.id}
                data-tile
                aria-hidden="true"
                className="relative aspect-square overflow-hidden rounded-3xl bg-black"
              >
                <div
                  className="absolute inset-0 bg-[url('/images/label.jpg')] bg-[length:auto_210%] bg-[position:7%_32%]"
                  style={style}
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
