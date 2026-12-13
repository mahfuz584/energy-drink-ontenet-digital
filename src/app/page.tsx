import { About } from "@/components/about";
import { AnchorScroll } from "@/components/anchor-scroll";
import { Contact } from "@/components/contact";
import { Gallery } from "@/components/gallery";
import { Hero } from "@/components/hero";
import { Lineup } from "@/components/lineup";
import { SiteHeader } from "@/components/site-header";
import { TravellingCan } from "@/components/travelling-can";

export default function Home() {
  return (
    <>
      <a
        href="#shop"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-60 focus:bg-nitro focus:px-4 focus:py-2 focus:text-black"
      >
        {" "}
        Skip to the flavours
      </a>
      <SiteHeader />
      <main>
        <Hero />
        <About />
        <Gallery />
        <Lineup />
      </main>
      <Contact />
      <TravellingCan />
      <AnchorScroll />
    </>
  );
}
