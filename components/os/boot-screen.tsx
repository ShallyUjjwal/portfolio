"use client";

import { useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap/gsap.config";
import { prefersReducedMotion } from "@/lib/gsap/reduced-motion";

interface BootScreenProps {
  onComplete: () => void;
}

export function BootScreen({ onComplete }: BootScreenProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [progressStep, setProgressStep] = useState<number>(0);

  useGSAP(
    () => {
      if (prefersReducedMotion() || sessionStorage.getItem("shally-booted")) {
        onComplete();
        return;
      }

      const el = containerRef.current;
      if (!el) return;

      const finish = () => {
        sessionStorage.setItem("shally-booted", "1");
        onComplete();
      };
      // Any click or key press goes straight to the desktop.
      const skip = () => finish();
      window.addEventListener("pointerdown", skip);
      window.addEventListener("keydown", skip);

      const tl = gsap.timeline({
        onComplete: () => {
          gsap.to(el, {
            opacity: 0,
            duration: 0.25,
            ease: "power2.inOut",
            onComplete: finish,
          });
        },
      });

      // 0ms: Initial state
      tl.set(el, { autoAlpha: 1 });
      tl.set("[data-step]", { opacity: 0 });

      // Step-by-step mechanical timing
      tl.to("[data-step='1']", { opacity: 1, duration: 0.01 }, 0.0);
      tl.to("[data-step='2']", { opacity: 1, duration: 0.01 }, 0.2);
      tl.to("[data-step='3']", { opacity: 1, duration: 0.01 }, 0.35);
      tl.to("[data-step='4']", { opacity: 1, duration: 0.01 }, 0.5);
      tl.to("[data-step='5']", { opacity: 1, duration: 0.01 }, 0.65);
      tl.to("[data-step='6']", { opacity: 1, duration: 0.01 }, 0.8);
      tl.to("[data-step='7']", { opacity: 1, duration: 0.01 }, 0.95);
      tl.to("[data-step='8']", { opacity: 1, duration: 0.01 }, 1.1);
      tl.to("[data-step='9']", { opacity: 1, duration: 0.01 }, 1.25);
      tl.call(() => setProgressStep(1), undefined, 1.25);
      tl.call(() => setProgressStep(2), undefined, 1.33);
      tl.to("[data-step='10']", { opacity: 1, duration: 0.01 }, 1.4);
      tl.to({}, { duration: 0.1 }, 1.5); // hold at 1500ms before fade

      return () => {
        window.removeEventListener("pointerdown", skip);
        window.removeEventListener("keydown", skip);
      };
    },
    { scope: containerRef },
  );

  return (
    <div
      ref={containerRef}
      role="status"
      aria-label="System booting"
      className="absolute inset-0 z-[100] flex flex-col justify-start bg-[#0b2f8a] p-6 font-mono text-xs leading-relaxed text-white select-none"
    >
      <div className="mx-auto flex w-full max-w-lg flex-col gap-1.5 pt-8">
        <p data-step="1" className="font-display text-3xl font-black tracking-tight text-white">
          Loading Shally&apos;s World...
        </p>
        <p data-step="1" className="mb-3 text-[11px] uppercase tracking-widest text-[#bcd4ff]">
          Product Management · AI · Building things
        </p>

        <div className="flex flex-col gap-1">
          <p data-step="2" className="flex justify-between">
            <span>Initializing system................</span>
            <span className="font-bold text-[#7dff5a]">OK</span>
          </p>
          <p data-step="3" className="flex justify-between">
            <span>Checking memory....................</span>
            <span className="font-bold text-[#7dff5a]">OK</span>
          </p>
          <p data-step="4" className="flex justify-between">
            <span>Mounting desktop...................</span>
            <span className="font-bold text-[#7dff5a]">OK</span>
          </p>
          <p data-step="5" className="flex justify-between">
            <span>Loading WORK.......................</span>
            <span className="font-bold text-[#7dff5a]">OK</span>
          </p>
          <p data-step="6" className="flex justify-between">
            <span>Loading PROJECTS...................</span>
            <span className="font-bold text-[#7dff5a]">OK</span>
          </p>
          <p data-step="7" className="flex justify-between">
            <span>Loading APPLICATIONS...............</span>
            <span className="font-bold text-[#7dff5a]">OK</span>
          </p>
        </div>

        <div data-step="8" className="mt-4 text-white">
          <span>Starting workspace...</span>
        </div>

        <div data-step="9" className="mt-2 flex flex-col gap-1 text-[#bcd4ff]">
          <p>Loading desktop...</p>
          <p className="font-mono text-[13px] tracking-tight text-white">
            {progressStep === 0 && "[░░░░░░░░░░░░░░░░░░░░]  0%"}
            {progressStep === 1 && "[██████████████████░░] 92%"}
            {progressStep >= 2 && "[████████████████████] 100%"}
          </p>
        </div>

        <div data-step="10" className="mt-3 flex items-center gap-2 font-bold text-white">
          <span className="text-[#7dff5a]">READY</span>
          <span className="animate-pulse">_</span>
        </div>
      </div>
    </div>
  );
}
