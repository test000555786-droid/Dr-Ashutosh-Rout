import Link from "next/link";
import { ArrowRight, Wind, Shield, Activity, Zap, Layers, AlertCircle } from "lucide-react";
import { Reveal, StaggerParent, StaggerChild } from "@/components/animations/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { services } from "@/data/site";

const iconMap: Record<string, React.ElementType> = {
  shield: Shield,
  wind: Wind,
  activity: Activity,
  zap: Zap,
  layers: Layers,
  "alert-circle": AlertCircle,
};

const colorMap: Record<string, string> = {
  blue: "bg-azure/8 text-azure border-azure/15",
  teal: "bg-teal-50 text-teal border-teal-100",
};

const iconBgMap: Record<string, string> = {
  blue: "bg-azure/10",
  teal: "bg-teal-100",
};

export function ServicesOverview() {
  return (
    <section className="py-24 lg:py-32 bg-slate-50">
      <div className="max-w-[1240px] mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">
          <Reveal>
            <SectionLabel>Services</SectionLabel>
            <h2 className="font-display text-[clamp(30px,3.5vw,46px)] font-semibold text-ink leading-[1.1] max-w-[400px]">
              Comprehensive
              <br />
              <em className="font-normal text-azure">Pulmonary Care</em>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-slate-500 text-[15px] font-light leading-relaxed max-w-[380px]">
              Expert diagnosis and treatment for the full range of chest and
              respiratory conditions — delivered with precision and compassion.
            </p>
          </Reveal>
        </div>

        <StaggerParent className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => {
            const Icon = iconMap[service.icon] || Shield;
            return (
              <StaggerChild key={service.id}>
                <Link
                  href={`/services#${service.id}`}
                  className="group block bg-white rounded-[24px] p-7 border border-slate-200/70 hover:border-azure/20 hover:shadow-card transition-all duration-300 hover:-translate-y-1.5 card-hover"
                >
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 ${iconBgMap[service.color]}`}
                  >
                    <Icon
                      className={`w-5.5 h-5.5 ${service.color === "blue" ? "text-azure" : "text-teal"}`}
                    />
                  </div>

                  <h3 className="font-display text-[19px] font-semibold text-ink mb-3 group-hover:text-azure transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-slate-500 text-[13.5px] font-light leading-relaxed line-clamp-3 mb-5">
                    {service.desc}
                  </p>

                  <span className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-azure group-hover:gap-2.5 transition-all">
                    Learn more
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              </StaggerChild>
            );
          })}
        </StaggerParent>

        <Reveal delay={0.2}>
          <div className="text-center mt-12">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 px-6 py-3 border border-slate-200 rounded-2xl text-[14px] font-medium text-ink hover:border-azure hover:text-azure transition-all"
            >
              View All Services
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
