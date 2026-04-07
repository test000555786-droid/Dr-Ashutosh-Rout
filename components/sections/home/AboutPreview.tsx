import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { doctor } from "@/data/site";

const highlights = [
  "MBBS, MD (Pulmonary Medicine) — SCB Medical College",
  "10+ years of focused clinical practice in chest medicine",
  "Expert in TB, Asthma, COPD, Pneumonia & Bronchiectasis",
  "Patient-centred approach with evidence-based treatment",
];

export function AboutPreview() {
  return (
    <section className="py-24 lg:py-32 bg-[#FAFAF7]">
      <div className="max-w-[1240px] mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 xl:gap-24 items-center">
          {/* Image stack */}
          <Reveal direction="left">
            <div className="relative h-[540px] lg:h-[600px]">
              {/* Main image */}
              <div className="absolute top-0 left-0 w-[72%] h-[80%] rounded-[28px] overflow-hidden shadow-card-lg">
                <Image
                  src="/images/doctor-clinic.webp"
                  alt="Dr. Asutosh Rout at Sai Shree Health Care"
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 768px) 80vw, 400px"
                />
              </div>

              {/* Secondary image */}
              <div className="absolute bottom-0 right-0 w-[52%] h-[52%] rounded-[20px] overflow-hidden shadow-card-lg border-4 border-[#FAFAF7]">
                <Image
                  src="/images/doctor-about.webp"
                  alt="Dr. Rout during consultation"
                  fill
                  className="object-cover object-top"
                  sizes="250px"
                />
              </div>

              {/* Experience card */}
              <div className="absolute bottom-[22%] left-[60%] -translate-x-1/2 bg-ink text-white rounded-2xl px-5 py-4 shadow-card-lg text-center z-10">
                <div className="font-display text-[38px] font-semibold leading-none text-white">
                  10+
                </div>
                <div className="text-[10px] uppercase tracking-widest text-white/50 mt-1">
                  Years of Excellence
                </div>
              </div>

              {/* Floating tag */}
              <div className="absolute top-6 right-0 bg-white rounded-xl px-4 py-2.5 shadow-card border border-slate-100">
                <div className="text-[11px] text-slate-400 mb-0.5">Clinic</div>
                <div className="text-[13px] font-semibold text-ink">
                  Sai Shree Health Care
                </div>
              </div>
            </div>
          </Reveal>

          {/* Content */}
          <Reveal delay={0.15}>
            <SectionLabel>About Dr. Rout</SectionLabel>

            <h2 className="font-display text-[clamp(30px,3.5vw,46px)] font-semibold text-ink leading-[1.1] mb-5">
              Dedicated to Your
              <br />
              <em className="font-normal text-azure">Respiratory Wellbeing</em>
            </h2>

            <p className="text-slate-600 text-[16px] font-light leading-relaxed mb-6">
              {doctor.bio}
            </p>

            <ul className="space-y-3 mb-8">
              {highlights.map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle2 className="w-4.5 h-4.5 text-teal mt-0.5 shrink-0" />
                  <span className="text-[14.5px] text-slate-700 font-light">
                    {item}
                  </span>
                </li>
              ))}
            </ul>

            <Link
              href="/about"
              className="group inline-flex items-center gap-2 text-azure font-medium text-[14px] hover:gap-3 transition-all"
            >
              Read Full Biography
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
