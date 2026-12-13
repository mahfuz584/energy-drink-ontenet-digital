"use client";

import { useRef } from "react";
import { Can } from "@/components/can";
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { restingScroll } from "@/lib/resting-scroll";

const CAN_RATIO = 440 / 1160;
const BOLT_STEP = 559 / 1705;

type Stop = {
  at: number;
  box: {
    x: number;
    y: number;
    width: number;
    height: number;
    rotation: number;
    "--spin": number;
  };
};

function measure(slots: HTMLElement[], spin: boolean): Stop[] {
  let previousAt = -1;

  return slots.map((slot, index) => {
    const rect = slot.getBoundingClientRect();
    const rotation = Number(slot.dataset.canRotation ?? 0);
    const height = rotation === 90 ? rect.width : rect.height;
    const width = height * CAN_RATIO;
    const top = rect.top + window.scrollY;
    const section = slot.closest("section") ?? slot;
    const at = Math.max(restingScroll(section), previousAt + 1);
    previousAt = at;

    return {
      at,
      box: {
        x: rect.left + window.scrollX + (rect.width - width) / 2,
        y: top + (rect.height - height) / 2,
        width,
        height,
        rotation,
        "--spin": spin ? Math.floor(index / 3) + (index % 3) * BOLT_STEP : 0,
      },
    };
  });
}

function journeyAt(stops: Stop[], scroll: number) {
  let position = 0;

  for (let index = 0; index < stops.length - 1; index += 1) {
    const from = stops[index];
    const to = stops[index + 1];
    if (!from || !to || scroll < from.at) break;
    const progress = (scroll - from.at) / (to.at - from.at);
    position = index + gsap.utils.clamp(0, 1, progress);
  }

  return position;
}

export function TravellingCan() {
  const can = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const slots = gsap.utils.toArray<HTMLElement>("[data-can-slot]");
    if (!can.current || slots.length === 0) return;

    const motionOk = window.matchMedia(MOTION_OK).matches;
    const state = { journey: 0 };
    let stops = measure(slots, motionOk);

    const render = () => {
      const last = Math.max(stops.length - 2, 0);
      const leg = Math.min(Math.floor(state.journey), last);
      const from = stops[leg];
      const to = stops[leg + 1] ?? from;
      if (!from || !to) return;

      gsap.set(
        can.current,
        gsap.utils.interpolate(from.box, to.box, state.journey - leg),
      );
    };

    const glide = gsap.quickTo(state, "journey", {
      duration: 0.8,
      ease: "power3",
      onUpdate: render,
    });

    const follow = () => {
      const target = journeyAt(stops, window.scrollY);

      if (motionOk) {
        glide(target);
      } else {
        state.journey = target;
        render();
      }
    };

    const remeasure = () => {
      stops = measure(slots, motionOk);
      render();
      follow();
    };

    state.journey = journeyAt(stops, window.scrollY);
    render();

    ScrollTrigger.create({ start: 0, end: "max", onUpdate: follow });
    ScrollTrigger.addEventListener("refresh", remeasure);

    gsap.set(can.current, { autoAlpha: 1 });

    if (motionOk) {
      gsap.from(inner.current, {
        autoAlpha: 0,
        scale: 0.35,
        rotation: -50,
        duration: 2.4,
        delay: 0.5,
        ease: "elastic.out(1, 0.65)",
      });

      const rocking = gsap.fromTo(
        can.current,
        { "--rock": -0.035 },
        {
          "--rock": 0.035,
          duration: 7,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
        },
      );

      ScrollTrigger.create({
        start: () => measure(slots, motionOk).at(-1)?.at ?? 0,
        end: "max",
        onToggle: ({ isActive }) => {
          if (isActive) {
            rocking.pause();
            gsap.to(can.current, { "--rock": 0, duration: 0.8 });
            gsap.fromTo(
              "[data-flash]",
              { autoAlpha: 0.9, scale: 0.3 },
              { autoAlpha: 0, scale: 1, duration: 1.6, ease: "power2.out" },
            );
          } else {
            rocking.resume();
          }
        },
      });
    }

    document.fonts.ready.then(() => ScrollTrigger.refresh());

    const cleanup = () => ScrollTrigger.removeEventListener("refresh", remeasure);
    if (!motionOk || !window.matchMedia("(pointer: fine)").matches) {
      return cleanup;
    }

    const nudgeX = gsap.quickTo(inner.current, "x", { duration: 1.2 });
    const nudgeY = gsap.quickTo(inner.current, "y", { duration: 1.2 });

    const onMove = (event: PointerEvent) => {
      nudgeX((event.clientY / window.innerHeight - 0.5) * 22);
      nudgeY((event.clientX / window.innerWidth - 0.5) * -22);
    };

    window.addEventListener("pointermove", onMove);
    return () => {
      cleanup();
      window.removeEventListener("pointermove", onMove);
    };
  });

  return (
    <div ref={can} className="travelling-can">
      <div ref={inner} className="h-full w-full">
        <Can live className="h-full w-full" />
      </div>
    </div>
  );
}
