"use client";

import Reveal from "@/components/reveal";



export default function Footer() {
  return (
    <footer id="footer" className="bg-[#0B0F2F] text-white">
      
      <div className="flex justify-between items-center px-20 py-14 border-b border-white/10">
        <Reveal>
          <div>
            <h2 className="text-3xl font-bold">Ready to upgrade your fleet?</h2>
            <p className="mt-3 text-white/70 max-w-md">
              Integrate Tapline terminals and start accepting contactless payments in less than 48 hours.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.2}>
          <button className="bg-yellow-400 border-2 border-black px-8 py-3 font-semibold text-black shadow-[4px_4px_0px_0px_#000000] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_#000000] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-all">
            Contact Sales
          </button>
        </Reveal>
      </div>

      
      <Reveal delay={0.1}>
        <div className="flex justify-between items-center px-20 py-8">
          <div>
            <h3 className="text-yellow-400 font-bold tracking-widest text-lg">TAPLINE</h3>
            <p className="mt-1 text-sm text-white/50">
              © 2024 TapLine Technologies. Securely processed in Lagos.
            </p>
          </div>

          <div className="flex gap-8 text-sm text-white/70">
            <a href="#" className="hover:text-white">Terms</a>
            <a href="#" className="hover:text-white">Privacy</a>
            <a href="#" className="hover:text-white">Network Status</a>
          </div>
        </div>
      </Reveal>
    </footer>
  );
}