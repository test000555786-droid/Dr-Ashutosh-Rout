interface PageHeaderProps {
  label: string;
  title: React.ReactNode;
  subtitle?: string;
}

export function PageHeader({ label, title, subtitle }: PageHeaderProps) {
  return (
    <section className="pt-32 pb-16 bg-ink relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[#0B1C2C] via-[#0F2D4A] to-[#0B1C2C]" />
      <div className="absolute top-0 right-0 w-[600px] h-[400px] bg-azure/[0.07] rounded-full blur-[100px]" />
      <div
        className="absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />
      <div className="relative z-10 max-w-[1240px] mx-auto px-6 text-center">
        <span className="inline-flex items-center gap-2 bg-white/[0.07] border border-white/[0.12] text-white/70 text-[11px] font-medium uppercase tracking-[0.16em] px-4 py-1.5 rounded-full mb-6">
          <span className="w-1.5 h-1.5 rounded-full bg-azure-400" />
          {label}
        </span>
        <h1 className="font-display text-[clamp(32px,5vw,58px)] font-semibold text-white leading-[1.05] mb-4">
          {title}
        </h1>
        {subtitle && (
          <p className="text-white/50 text-[16px] font-light max-w-[520px] mx-auto leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 40" fill="none">
          <path d="M0 40V20C360 0 1080 0 1440 20V40H0Z" fill="#FAFAF7" />
        </svg>
      </div>
    </section>
  );
}
