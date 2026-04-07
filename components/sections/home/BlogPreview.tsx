import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { Reveal, StaggerParent, StaggerChild } from "@/components/animations/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { blogs } from "@/data/site";

const categoryColors: Record<string, string> = {
  Tuberculosis: "bg-blue-50 text-blue-700",
  Asthma: "bg-teal-50 text-teal-700",
  COPD: "bg-amber-50 text-amber-700",
  Pneumonia: "bg-rose-50 text-rose-700",
};

export function BlogPreview() {
  return (
    <section className="py-24 lg:py-32 bg-slate-50">
      <div className="max-w-[1240px] mx-auto px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
          <Reveal>
            <SectionLabel>Health Insights</SectionLabel>
            <h2 className="font-display text-[clamp(28px,3.5vw,42px)] font-semibold text-ink leading-[1.1]">
              Latest Health Tips
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <Link
              href="/blogs"
              className="group inline-flex items-center gap-2 text-azure font-medium text-[14px] hover:gap-3 transition-all shrink-0"
            >
              All Articles
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Reveal>
        </div>

        <StaggerParent className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {blogs.map((blog) => (
            <StaggerChild key={blog.slug}>
              <Link
                href={`/blogs/${blog.slug}`}
                className="group block bg-white rounded-[22px] p-6 border border-slate-200/70 hover:shadow-card hover:border-azure/15 transition-all duration-300 hover:-translate-y-1 h-full flex flex-col"
              >
                <div className="flex items-center justify-between mb-5">
                  <span
                    className={`text-[11px] font-semibold px-3 py-1 rounded-full ${
                      categoryColors[blog.category] || "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {blog.category}
                  </span>
                  <span className="flex items-center gap-1 text-[11px] text-slate-400">
                    <Clock className="w-3 h-3" />
                    {blog.readTime}
                  </span>
                </div>

                <h3 className="font-display text-[16px] font-semibold text-ink leading-snug mb-3 group-hover:text-azure transition-colors flex-1 line-clamp-3">
                  {blog.title}
                </h3>

                <p className="text-slate-500 text-[13px] font-light line-clamp-2 mb-5">
                  {blog.excerpt}
                </p>

                <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                  <span className="text-[11.5px] text-slate-400">{blog.date}</span>
                  <ArrowRight className="w-4 h-4 text-azure opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </Link>
            </StaggerChild>
          ))}
        </StaggerParent>
      </div>
    </section>
  );
}
