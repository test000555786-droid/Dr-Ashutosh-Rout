import type { Metadata } from "next";
import Link from "next/link";
import { Wind, Shield, Activity, Zap, Layers, AlertCircle, CheckCircle2, Phone } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal, StaggerParent, StaggerChild } from "@/components/animations/Reveal";
import { CTABanner } from "@/components/sections/home/CTABanner";
import { services, doctor } from "@/data/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Comprehensive pulmonary care by Dr. Asutosh Rout — specialising in Tuberculosis, Asthma, COPD, Pneumonia, Bronchiectasis and Asphyxia management.",
};

const iconMap: Record<string, React.ElementType> = {
  shield: Shield, wind: Wind, activity: Activity,
  zap: Zap, layers: Layers, "alert-circle": AlertCircle,
};

const colorConfig: Record<string, { bg: string; icon: string; badge: string; border: string }> = {
  blue: {
    bg: "bg-azure/6",
    icon: "text-azure",
    badge: "bg-azure/8 text-azure border-azure/15",
    border: "border-azure/20",
  },
  teal: {
    bg: "bg-teal-50",
    icon: "text-teal",
    badge: "bg-teal-50 text-teal border-teal-100",
    border: "border-teal-200",
  },
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        label="Our Services"
        title={<>Comprehensive <em className="font-normal italic">Pulmonary Care</em></>}
        subtitle="Expert diagnosis and treatment for the full range of chest and respiratory conditions — from common to complex."
      />

      {/* Services grid */}
      <section className="py-24 bg-[#FAFAF7]">
        <div className="max-w-[1240px] mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-7">
            {services.map((service) => {
              const Icon = iconMap[service.icon] || Shield;
              const colors = colorConfig[service.color];
              return (
                <Reveal key={service.id} delay={0.05}>
                  <div
                    id={service.id}
                    className={`bg-white rounded-[28px] border border-slate-200/70 hover:${colors.border} hover:shadow-card p-8 lg:p-10 transition-all duration-300 scroll-mt-24`}
                  >
                    <div className="flex items-start gap-5 mb-7">
                      <div className={`w-14 h-14 rounded-2xl ${colors.bg} flex items-center justify-center shrink-0`}>
                        <Icon className={`w-7 h-7 ${colors.icon}`} />
                      </div>
                      <div>
                        <span className={`inline-block text-[10.5px] font-semibold uppercase tracking-widest px-3 py-1 rounded-full border mb-2 ${colors.badge}`}>
                          Specialization
                        </span>
                        <h2 className="font-display text-[24px] font-semibold text-ink leading-tight">
                          {service.title}
                        </h2>
                      </div>
                    </div>

                    <p className="text-slate-600 text-[15px] font-light leading-relaxed mb-7">
                      {service.desc}
                    </p>

                    <div className="border-t border-slate-100 pt-6">
                      <h3 className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-4">
                        What We Offer
                      </h3>
                      <ul className="grid sm:grid-cols-2 gap-2.5">
                        {service.details.map((detail, i) => (
                          <li key={i} className="flex items-center gap-2.5">
                            <CheckCircle2 className={`w-4 h-4 shrink-0 ${colors.icon}`} />
                            <span className="text-[13.5px] text-slate-600 font-light">{detail}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-7 pt-6 border-t border-slate-100">
                      <a
                        href={`tel:${doctor.phone}`}
                        className="inline-flex items-center gap-2 text-[13px] font-medium text-azure hover:gap-3 transition-all"
                      >
                        <Phone className="w-3.5 h-3.5" />
                        Book a Consultation for {service.shortTitle}
                      </a>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process section */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-[1240px] mx-auto px-6">
          <Reveal>
            <div className="text-center mb-14">
              <h2 className="font-display text-[clamp(26px,3vw,38px)] font-semibold text-ink mb-3">
                How a Consultation Works
              </h2>
              <p className="text-slate-500 text-[15px] font-light max-w-[440px] mx-auto">
                A clear, structured process from first contact to ongoing care.
              </p>
            </div>
          </Reveal>
          <StaggerParent className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { step: "01", title: "Book Appointment", desc: "Call or fill the online form. We confirm your slot within hours." },
              { step: "02", title: "Clinical Assessment", desc: "Dr. Rout conducts a thorough history and physical examination." },
              { step: "03", title: "Investigations", desc: "Appropriate tests ordered — spirometry, X-ray, sputum, or more." },
              { step: "04", title: "Treatment Plan", desc: "A personalised plan with clear goals, medications, and follow-up schedule." },
            ].map((step, i) => (
              <StaggerChild key={i}>
                <div className="bg-white rounded-2xl p-6 border border-slate-200/70 relative overflow-hidden">
                  <div className="font-display text-[64px] font-bold text-slate-100 leading-none absolute -top-2 -right-2 select-none">
                    {step.step}
                  </div>
                  <div className="relative z-10">
                    <div className="w-9 h-9 rounded-xl bg-azure flex items-center justify-center mb-4">
                      <span className="text-white text-[13px] font-bold">{step.step}</span>
                    </div>
                    <h3 className="text-[15px] font-semibold text-ink mb-2">{step.title}</h3>
                    <p className="text-[13px] text-slate-500 font-light leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              </StaggerChild>
            ))}
          </StaggerParent>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
