"use client";

import Image from "next/image";
import Link from "next/link";
import { Phone, ArrowRight, Shield, Award, Star } from "lucide-react";
import { motion } from "framer-motion";
import { doctor } from "@/data/site";

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 32 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: "easeOut" as const },
});

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-ink">
      {/* Background mesh */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0B1C2C] via-[#0F2D4A] to-[#0B1C2C]" />
        <div className="absolute top-0 right-0 w-[70vw] h-[70vh] bg-azure/[0.07] rounded-full blur-[120px] -translate-y-1/4 translate-x-1/4" />
        <div className="absolute bottom-0 left-0 w-[50vw] h-[50vh] bg-teal/[0.06] rounded-full blur-[100px] translate-y-1/4 -translate-x-1/4" />
        {/* Grid lines */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
            backgroundSize: "80px 80px",
          }}
        />
      </div>

      <div className="relative z-10 max-w-[1240px] mx-auto px-6 pt-24 pb-16 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Content */}
          <div>
            {/* Badge */}
            <motion.div {...fadeUp(0.1)}>
              <span className="inline-flex items-center gap-2 bg-white/[0.07] border border-white/[0.12] text-white/80 text-[11px] font-medium uppercase tracking-[0.16em] px-4 py-2 rounded-full mb-8">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Accepting New Patients
              </span>
            </motion.div>

            {/* Main heading */}
            <motion.h1 {...fadeUp(0.2)} className="font-display text-[clamp(36px,5vw,64px)] font-semibold text-white leading-[1.05] tracking-tight mb-4">
              Expert Care for
              <br />
              <span className="italic font-normal text-azure-200">
                Chest, Asthma
              </span>
              <br />& Respiratory Health
            </motion.h1>

            <motion.p {...fadeUp(0.3)} className="text-white/55 text-[17px] font-light leading-relaxed mb-8 max-w-[480px]">
              Specialized pulmonary care by{" "}
              <span className="text-white font-medium">{doctor.name}</span> —
              MBBS, MD (Pulmonary Medicine), SCB Medical College. Trusted by
              thousands of patients across Odisha.
            </motion.p>

            {/* CTAs */}
            <motion.div {...fadeUp(0.4)} className="flex flex-wrap items-center gap-4 mb-12">
              <Link
                href="/contact"
                className="group flex items-center gap-2.5 px-6 py-3.5 bg-azure text-white rounded-2xl text-[14px] font-medium shadow-blue hover:shadow-blue hover:bg-azure-dark transition-all hover:-translate-y-0.5"
              >
                Book Appointment
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </Link>
              <a
                href={`tel:${doctor.phone}`}
                className="flex items-center gap-2.5 px-6 py-3.5 bg-white/[0.08] border border-white/[0.15] text-white rounded-2xl text-[14px] font-medium hover:bg-white/[0.13] transition-all"
              >
                <Phone className="w-4 h-4" />
                {doctor.phoneDisplay}
              </a>
            </motion.div>

            {/* Stats row */}
            <motion.div
              {...fadeUp(0.5)}
              className="flex items-center gap-8 pt-8 border-t border-white/[0.08]"
            >
              {doctor.stats.slice(0, 3).map((stat, i) => (
                <div key={i}>
                  <div className="font-display text-[28px] font-semibold text-white leading-none">
                    {stat.value}
                  </div>
                  <div className="text-[11px] text-white/45 mt-1 uppercase tracking-wider">
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right: Doctor image + floating cards */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.3, ease: "easeOut" as const }}
            className="relative flex justify-center lg:justify-end"
          >
            {/* Main image frame */}
            <div className="relative w-full max-w-[420px]">
              {/* Decorative ring */}
              <div className="absolute -inset-4 rounded-[40px] border border-white/[0.06]" />
              <div className="absolute -inset-8 rounded-[48px] border border-white/[0.03]" />

              {/* Image */}
              <div className="relative rounded-[32px] overflow-hidden aspect-[3/4]">
                <Image
                  src="/images/doctor-hero.webp"
                  alt="Dr. Asutosh Rout – T.B. Chest & Asthma Specialist"
                  fill
                  className="object-cover object-top"
                  priority
                  sizes="(max-width: 768px) 100vw, 420px"
                />
                {/* Gradient overlay at bottom */}
                <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-ink/60 to-transparent" />
              </div>

              {/* Floating card: qualifications */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.7 }}
                className="absolute -left-6 top-12 bg-white rounded-2xl p-4 shadow-card-lg w-[180px]"
              >
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-7 h-7 rounded-lg bg-azure/10 flex items-center justify-center">
                    <Award className="w-3.5 h-3.5 text-azure" />
                  </div>
                  <span className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">
                    Qualified
                  </span>
                </div>
                <div className="text-[13px] font-semibold text-ink leading-tight">
                  MBBS, MD
                </div>
                <div className="text-[11px] text-slate-400 font-light mt-0.5">
                  Pulmonary Medicine
                </div>
                <div className="text-[10px] text-azure font-medium mt-1">
                  SCB Medical College
                </div>
              </motion.div>

              {/* Floating card: rating */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.85 }}
                className="absolute -right-4 bottom-20 bg-white rounded-2xl p-4 shadow-card-lg"
              >
                <div className="flex items-center gap-1 mb-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3 h-3 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <div className="text-[13px] font-semibold text-ink">
                  5,000+ Patients
                </div>
                <div className="text-[11px] text-slate-400 font-light">
                  Successfully treated
                </div>
              </motion.div>

              {/* Floating badge: experience */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1 }}
                className="absolute -right-4 top-8 bg-azure rounded-2xl p-4 shadow-blue"
              >
                <div className="font-display text-3xl font-bold text-white leading-none">
                  10+
                </div>
                <div className="text-[10px] text-white/70 uppercase tracking-wider mt-1">
                  Years Exp.
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom curve */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 60V30C360 0 720 0 1440 30V60H0Z" fill="#FAFAF7" />
        </svg>
      </div>
    </section>
  );
}
