"use client";

import { useEffect } from "react";
import { gsap, MOTION_OK } from "@/lib/gsap";
import { restingScroll } from "@/lib/resting-scroll";
import { NAV_LINKS } from "@/lib/site";

const PX_PER_SECOND = 420;
const PAUSE = 0.35;

function sectionStops() {
  return NAV_LINKS.flatMap((link) => {
    const element = document.getElementById(link.href.slice(1));
    return element ? [{ id: element.id, top: restingScroll(element) }] : [];
  });
}

export function AnchorScroll() {
  useEffect(() => {
    let journey: gsap.core.Timeline | null = null;

    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey) return;
      if (!(event.target instanceof Element)) return;

      const hash = event.target.closest("a")?.getAttribute("href");
      if (!hash?.startsWith("#")) return;

      const stops = sectionStops();
      const to = stops.findIndex((stop) => stop.id === hash.slice(1));
      if (to === -1) return;

      event.preventDefault();
      journey?.kill();
      history.pushState(null, "", hash);

      const here = window.scrollY;
      const destination = stops[to];
      if (!destination) return;

      if (!window.matchMedia(MOTION_OK).matches) {
        window.scrollTo(0, destination.top);
        return;
      }

      const direction = Math.sign(destination.top - here);
      const route = stops.filter((stop) =>
        direction > 0
          ? stop.top > here + 1 && stop.top <= destination.top
          : stop.top < here - 1 && stop.top >= destination.top,
      );
      if (direction < 0) route.reverse();

      const timeline = gsap.timeline();
      journey = timeline;
      let from = here;

      route.forEach((stop, index) => {
        const distance = Math.abs(stop.top - from);

        timeline.to(
          window,
          {
            scrollTo: {
              y: stop.top,
              autoKill: true,
              onAutoKill: () => timeline.kill(),
            },
            duration: gsap.utils.clamp(1.6, 3, distance / PX_PER_SECOND),
            ease: "power2.inOut",
          },
          index === 0 ? 0 : `+=${PAUSE}`,
        );

        from = stop.top;
      });
    };

    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("click", onClick);
      journey?.kill();
    };
  }, []);

  return null;
}
