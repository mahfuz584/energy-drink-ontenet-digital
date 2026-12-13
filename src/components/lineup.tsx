"use client";

import { useRef } from "react";
import { Can } from "@/components/can";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
import { FLAVORS, type Flavor } from "@/lib/site";

const CAN_WIDTH: Record<Flavor["size"], string> = {
  sm: "w-[26vw] max-w-36 md:w-[9.4vw] md:max-w-42",
  md: "w-[26vw] max-w-36 md:w-[11.4vw] md:max-w-[12.8rem]",
  lg: "w-[40vw] max-w-56 md:w-[14.2vw] md:max-w-[16.2rem]",
};

function FlavorCard({ flavor }: { flavor: Flavor }) {
  return (
    <li
      data-flavor={flavor.featured ? "featured" : "side"}
      className={`flex flex-col items-center text-center ${flavor.featured ? "order-first col-span-2 md:order-0" : ""}`}
    >
      <a
        href="#contact"
        aria-label={`${flavor.name}, ${flavor.price}`}
        className="can-card group flex flex-col items-center rounded-2xl p-2 md:p-1 lg:p-2"
      >
        <div
          data-tilt={flavor.featured ? undefined : ""}
          className={`relative ${flavor.featured ? "" : "transition-transform duration-700 ease-out group-hover:-translate-y-3 motion-reduce:transition-none motion-reduce:group-hover:translate-y-0"}`}
        >
          {flavor.featured ? (
            <>
              <span
                data-flash
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-1/2 aspect-square w-[260%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgb(225_232_10/0.6),transparent_62%)] opacity-0"
              />
              <div
                data-can-slot="shop"
                data-can-rotation="0"
                className={`aspect-440/1160 ${CAN_WIDTH[flavor.size]}`}
              />
            </>
          ) : (
            <Can
              hue={flavor.hue}
              saturate={flavor.saturate}
              className={CAN_WIDTH[flavor.size]} />
          )}
        </div>
        <span
          data-glow={flavor.featured ? "" : undefined}
          aria-hidden="true"
          className={`mt-[-4%] block h-4 w-[115%] rounded-[100%] blur-md ${flavor.featured ? "bg-nitro/70 shadow-[0_0_2.5rem_0.6rem_rgb(225_232_10/0.35)]" : "bg-fg/20"}`}
        />
        <span className="relative z-30 mt-5 block font-display text-lg leading-tight font-black whitespace-nowrap text-fg uppercase italic md:text-[0.95rem] lg:text-[1.35rem]">
          {flavor.name}
        </span>
        <span className="mt-1 block text-sm text-fg/60">{flavor.note}</span>
        <span className="mt-1 block text-lg font-bold text-fg">
          {flavor.price}
        </span>
      </a>
    </li>
  );
}

export function Lineup() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(MOTION_OK, () => {
        gsap.from("[data-flavor='side']", {
          autoAlpha: 0,
          y: 140,
          rotation: (index) => (index % 2 ? 14 : -14),
          duration: 1.7,
          ease: "back.out(1.5)",
          stagger: { each: 0.18, from: "center" },
          scrollTrigger: { trigger: "ul", start: "top 70%" },
        });

        gsap.to("[data-glow]", {
          scaleX: 1.25,
          opacity: 0.55,
          duration: 2.6,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
        });
      });

      mm.add(`${MOTION_OK} and (pointer: fine)`, () => {
        const cards = gsap.utils.toArray<HTMLElement>("[data-tilt]");

        const onMove = (event: PointerEvent) => {
          const card = event.currentTarget;
          if (!(card instanceof HTMLElement)) return;
          const rect = card.getBoundingClientRect();

          gsap.to(card, {
            rotationY: ((event.clientX - rect.left) / rect.width - 0.5) * 34,
            rotationX: ((event.clientY - rect.top) / rect.height - 0.5) * -14,
            transformPerspective: 700,
            duration: 0.9,
            ease: "power3.out",
          });
        };

        const onLeave = (event: PointerEvent) => {
          gsap.to(event.currentTarget, {
            rotationX: 0,
            rotationY: 0,
            duration: 1.4,
            ease: "elastic.out(1, 0.5)",
          });
        };

        cards.forEach((card) => {
          card.addEventListener("pointermove", onMove);
          card.addEventListener("pointerleave", onLeave);
        });

        return () => {
          cards.forEach((card) => {
            card.removeEventListener("pointermove", onMove);
            card.removeEventListener("pointerleave", onLeave);
          });
        };
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="shop"
      className="spotlight relative flex min-h-svh items-center overflow-x-clip py-24 lg:py-28"
    >
      <div className="mx-auto w-full max-w-[120rem] px-5 sm:px-8 lg:px-[4.7vw]">
        <h2 className="sr-only">Shop the Nitro flavours</h2>
        <ul className="grid grid-cols-2 items-end justify-items-center gap-x-4 gap-y-12 md:flex md:justify-between md:gap-2 lg:gap-4 lg:px-[2vw]">
          {FLAVORS.map((flavor) => (
            <FlavorCard key={flavor.id} flavor={flavor} />
          ))}
        </ul>
      </div>
    </section>
  );
}
