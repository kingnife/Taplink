"use client";

import Reveal from "@/components/reveal";
import { motion } from "framer-motion";

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
};

export default function Feature() {
  return (
    <>
      <section id="feature" className="flex flex-col justify-center items-center py-16 bg-[#FFFFFF]">
        <Reveal>
          <div className="relative right-80 mb-16">
            <h1 className="text-4xl font-bold">The Route to Boarding</h1>
            <p className="mt-2 tracking-widest text-sm uppercase">
              4 SIMPLE STOPS
            </p>
          </div>
        </Reveal>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="relative flex flex-row justify-center items-start gap-16 md:gap-24"
        >
          <div className="absolute left-0 right-0 top-6 border-t-2 border-dashed border-grey -z-0" />

          <motion.div
            variants={item}
            className="relative z-10 flex flex-col items-center text-center max-w-[180px]"
          >
            <span className="h-12 w-12 bg-[#F9FAF3] border-[2px] border-black rounded-[5px] flex items-center justify-center transition hover:bg-yellow-400 transition active:bg-yellow-500">
              <img src="bank.svg" alt="Bank Icon" className="h-5 w-5" />
            </span>
            <h3 className="mt-5 font-semibold">1. Link Bank</h3>
            <p className="mt-2 text-sm text-black/70">
              Connect your local Nigerian bank account securely via BVN.
            </p>
          </motion.div>

          <motion.div
            variants={item}
            className="relative z-10 flex flex-col items-center text-center max-w-[180px]"
          >
            <span className="h-12 w-12 bg-[#F9FAF3] border-[2px] border-black rounded-[5px] flex items-center justify-center transition hover:bg-yellow-400 transition active:bg-yellow-500">
              <img src="wallet.svg" alt="Wallet Icon" className="h-5 w-5" />
            </span>
            <h3 className="mt-5 font-semibold">2. Fund Wallet</h3>
            <p className="mt-2 text-sm text-black/70">
              Top up your Tapline wallet instantly. Zero hidden fees.
            </p>
          </motion.div>

          <motion.div
            variants={item}
            className="relative z-10 flex flex-col items-center text-center max-w-[180px]"
          >
            <span className="h-12 w-12 bg-[#F9FAF3] border-[2px] border-black rounded-[5px] flex items-center justify-center transition hover:bg-yellow-400 transition active:bg-yellow-500">
              <img src="wifi.svg" alt="WiFi Icon" className="h-5 w-5" />
            </span>
            <h3 className="mt-5 font-semibold">3. Tap Reader</h3>
            <p className="mt-2 text-sm text-black/70">
              Hold your phone near any Tapline terminal at stations or buses.
            </p>
          </motion.div>

          <motion.div
            variants={item}
            className="relative z-10 flex flex-col items-center text-center max-w-[180px]"
          >
            <span className="h-12 w-12 bg-[#F9FAF3] border-[2px] border-black rounded-[5px] flex items-center justify-center transition hover:bg-yellow-400 transition active:bg-yellow-500">
              <img src="bus.svg" alt="Bus Icon" className="h-5 w-5" />
            </span>
            <h3 className="mt-5 font-semibold">4. Ride</h3>
            <p className="mt-2 text-sm text-black/70">
              Board immediately. Transactions settle offline if needed.
            </p>
          </motion.div>
        </motion.div>
      </section>

      <section className="flex justify-center items-center gap-6 py-20 bg-[#F9FAF3]">
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="flex gap-6"
        >
          <motion.div
            variants={item}
            className="relative w-[260px] h-95 bg-white border-2 border-black shadow-[6px_6px_0px_0px_#000000]"
          >
            <div className="p-6">
              <p className="text-md tracking-widest uppercase text-black/60">
                Network Scale
              </p>
              <h2 className="text-7xl font-bold mt-2">3M+</h2>
              <p className="mt-3 text-md text-black/70 leading-relaxed">
                Daily Commuters
                <br />
                processing payments via NFC
                <br />
                and QR.
              </p>
            </div>

            <div className="relative flex items-center px-4">
              <div className="absolute top-5 left-1.5 w-4 h-7 rounded-r-lg border-y-none border-black bg-[#F9FAF3] -translate-x-1/2" />
              <div className="w-[210px] border-t-2 absolute top-8 translate-x-2.5 border-dashed border-black" />
              <div className="absolute top-5 -right-1 w-4 h-7 rounded-l-lg border-x-none border-black bg-[#F9FAF3] translate-x-1/2" />
            </div>

            <div className="flex justify-between items-center px-6 py-15">
              <span className="text-xs tracking-widest">STAT-01</span>
              <span className="text-lg">🚌</span>
            </div>
          </motion.div>

          <motion.div
            variants={item}
            className="relative w-[260px] h-95 bg-white border-2 border-black shadow-[6px_6px_0px_0px_#000000]"
          >
            <div className="p-6">
              <p className="text-md tracking-widest uppercase text-black/60">
                Coverage
              </p>
              <h2 className="text-7xl font-bold mt-2">15+</h2>
              <p className="mt-3 text-md text-black/70 leading-relaxed">
                University
                <br />
                Campuses
                <br />
                currently integrated with
                <br />
                student IDs.
              </p>
            </div>

            <div className="relative flex items-center px-4">
              <div className="absolute top-5 left-1.5 w-4 h-7 rounded-r-lg border-y-none border-black bg-[#F9FAF3] -translate-x-1/2" />
              <div className="w-[210px] border-t-2 absolute top-8 translate-x-2.5 border-dashed border-black" />
              <div className="absolute top-5 -right-1 w-4 h-7 rounded-l-lg border-x-none border-black bg-[#F9FAF3] translate-x-1/2" />
            </div>

            <div className="flex justify-between items-center px-6 py-15">
              <span className="text-xs tracking-widest">STAT-02</span>
              <span className="text-lg">🎓</span>
            </div>
          </motion.div>

          <motion.div
            variants={item}
            className="relative w-[260px] h-95 bg-white border-2 border-black shadow-[6px_6px_0px_0px_#000000]"
          >
            <div className="p-6">
              <p className="text-md tracking-widest uppercase text-black/60">
                Reliability
              </p>
              <h2 className="text-7xl font-bold mt-2">99.9%</h2>
              <p className="mt-3 text-md text-black/70 leading-relaxed">
                Up-time with our
                <br />
                proprietary offline-
                <br />
                first syncing 
                <br />
                protocol.
              </p>
            </div>

            <div className="relative flex items-center px-4">
              <div className="absolute top-5 left-1.5 w-4 h-7 rounded-r-lg border-y-none border-black bg-[#F9FAF3] -translate-x-1/2" />
              <div className="w-[210px] border-t-2 absolute top-8 translate-x-2.5 border-dashed border-black" />
              <div className="absolute top-5 -right-1 w-4 h-7 rounded-l-lg border-x-none border-black bg-[#F9FAF3] translate-x-1/2" />
            </div>

            <div className="flex justify-between items-center px-6 py-15">
              <span className="text-xs tracking-widest">STAT-03</span>
              <span className="text-lg">⚡</span>
            </div>
          </motion.div>
        </motion.div>
      </section>
    </>
  );
}
