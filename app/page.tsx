import About from "@/components/sections/About";
import Capabilities from "@/components/sections/Capabilities";
import CtaBand from "@/components/sections/CtaBand";
import Hero from "@/components/sections/Hero";
import Industries from "@/components/sections/Industries";
import Process from "@/components/sections/Process";
import ProductRange from "@/components/sections/ProductRange";
import Marquee from "@/components/ui/Marquee";
import { allProductNames } from "@/content/products";
import { capabilities } from "@/content/capabilities";

/**
 * Home — one long scroll.
 *
 * Section order and numbering come from content/home.ts, so the sequence can
 * be rearranged without touching the components.
 */
export default function HomePage() {
  return (
    <>
      <Hero />

      <Marquee items={allProductNames} seconds={64} />

      <div className="pt-section">
        <Industries />
      </div>

      <ProductRange />

      <Marquee
        items={capabilities.map((capability) => capability.name)}
        seconds={28}
      />

      <Capabilities />

      <Process />

      <About />

      <CtaBand />
    </>
  );
}
