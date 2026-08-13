"use client";

import Reveal from "@/components/reveal";
import AnimatedButton from "@/components/ui/animated-button";
import Phonelink from "@/public/Phonelink.svg";

export default function Herosection() {
  return (
    <section className="relative -top-5 px-4 py-30">
      <div className="max-w-7xl mx-auto px-22">
        <Reveal>
          <h1 className="text-6xl font-bold">
            Lagos, just
            <br />
            tap to board
          </h1>
        </Reveal>

        <Reveal delay={0.15}>
          <p className="text-lg mt-4">
            The contactless payment layer for
            <br />
            Nigeria's transit networks and
            <br />
            university campuses. Secure,
            <br />
            offline-first, and built for the speed of
            <br />
            the street.
          </p>
        </Reveal>

        <Reveal delay={0.3}>
          <div className="flex gap-4 mt-8">
            <AnimatedButton className="bg-yellow-400 border-2 border-black rounded-none px-8 py-3 font-semibold text-black shadow-[4px_4px_0px_0px_#000000] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_#000000] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-all">
              Patner With Us
            </AnimatedButton>

            <AnimatedButton className="bg-transparent border-2 border-black rounded-none px-8 py-3 font-semibold text-black shadow-[4px_4px_0px_0px_#000000] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_#000000] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-all">
              Read Docs
            </AnimatedButton>
          </div>
        </Reveal>
      </div>

      <Reveal delay={0.4} y={0} x={0}>
        <div className="absolute top-1/2 left-210 transform -translate-y-1/2">
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <span className="absolute w-40 h-40 rounded-full border-2 border-yellow-400/60 animate-ping" />
            <span className="absolute w-44 h-44 rounded-full border-1 border-yellow-400/40 animate-ping [animation-delay:0.2s]" />
            <span className="absolute w-56 h-56 rounded-full border-3 border-yellow-400/20 animate-ping [animation-delay:0.3s]" />
          </div>

          <div className="relative h-45 w-45 cursor-pointer transition hover:-rotate-11 hover:scale-115 active:scale-95">
            <img
              src="Phonelink.svg"
              alt="Hero Section"
              className="relative left-5 z-10"
            />
          </div>
        </div>
      </Reveal>
    </section>
  );
}
