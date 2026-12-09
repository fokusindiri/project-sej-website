"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

interface AnimatedCounterProps {
  target: number;
  suffix?: string;
  useGrouping?: boolean;
}

function AnimatedCounter({
  target,
  suffix = "",
  useGrouping = false,
}: AnimatedCounterProps) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });

  useEffect(() => {
    if (!isInView) return;

    const duration = 1600;
    const startTime = performance.now();

    const updateCounter = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const currentVal = Math.floor(eased * target);
      setCount(currentVal);

      if (progress < 1) {
        requestAnimationFrame(updateCounter);
      } else {
        setCount(target);
      }
    };

    requestAnimationFrame(updateCounter);
  }, [isInView, target]);

  return (
    <span ref={ref}>
      {useGrouping ? count.toLocaleString("id-ID") : count}
      {suffix}
    </span>
  );
}

export default function Stats() {
  return (
    <section
      aria-label="Statistik dan Kepercayaan Project SEJ"
      className="relative z-20 -mt-10 pb-12"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-2xl shadow-elevated border border-slate-100 p-6 sm:p-10"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 divide-y sm:divide-y-0 sm:divide-x divide-slate-200/80">
            {/* Stat 1 */}
            <div className="pt-4 sm:pt-0 sm:px-4 first:pt-0 first:pl-0 text-center sm:text-left">
              <p className="text-3xl sm:text-4xl font-extrabold text-brand-primary tracking-tight">
                <AnimatedCounter target={250} suffix="+" />
              </p>
              <p className="mt-2 text-sm font-semibold text-brand-dark">
                Bangunan Telah Dibangun
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Hunian, komersial, & proyek konstruksi
              </p>
            </div>

            {/* Stat 2 */}
            <div className="pt-6 sm:pt-0 sm:px-6 text-center sm:text-left">
              <p className="text-3xl sm:text-4xl font-extrabold text-brand-primary tracking-tight">
                <AnimatedCounter target={1997} />
              </p>
              <p className="mt-2 text-sm font-semibold text-brand-dark">
                Awal Perjalanan
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Dimulai melalui PT. Surya Endar Jaya
              </p>
            </div>

            {/* Stat 3 */}
            <div className="pt-6 sm:pt-0 sm:px-6 text-center sm:text-left">
              <p className="text-3xl sm:text-4xl font-extrabold text-brand-accent tracking-tight">
                <AnimatedCounter target={2024} />
              </p>
              <p className="mt-2 text-sm font-semibold text-brand-dark">
                Transformasi Menjadi Project SEJ
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Pembaruan identitas & standar layanan
              </p>
            </div>

            {/* Stat 4 */}
            <div className="pt-6 sm:pt-0 sm:pl-6 text-center sm:text-left">
              <p className="text-3xl sm:text-4xl font-extrabold text-brand-primary tracking-tight">
                Makassar
              </p>
              <p className="mt-2 text-sm font-semibold text-brand-dark">
                Area Layanan
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Melayani Makassar dan sekitarnya
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
