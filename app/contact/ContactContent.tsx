"use client";

import { useState } from "react";
import Image from "next/image";
import { Phone, MapPin, Clock, Mail, CheckCircle2, Send } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import { doctor } from "@/data/site";
import { motion } from "framer-motion";

const conditions = [
  "Tuberculosis (T.B.)", "Asthma", "COPD", "Pneumonia",
  "Bronchiectasis", "Breathing Difficulty", "Chronic Cough",
  "Other / General Consultation",
];

function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setLoading(false); setSubmitted(true); }, 1000);
  };

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col items-center justify-center py-12 text-center"
      >
        <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center mb-5">
          <CheckCircle2 className="w-8 h-8 text-emerald-500" />
        </div>
        <h3 className="font-display text-[24px] font-semibold text-ink mb-3">Request Received!</h3>
        <p className="text-slate-500 text-[15px] font-light leading-relaxed max-w-[300px] mb-6">
          We will call you shortly to confirm your appointment at Sai Shree Health Care.
        </p>
        <a
          href={`tel:${doctor.phone}`}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-azure text-white rounded-xl text-[14px] font-medium"
        >
          <Phone className="w-4 h-4" /> Call: {doctor.phoneDisplay}
        </a>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-[11.5px] font-semibold text-slate-500 mb-1.5 uppercase tracking-wider">First Name *</label>
          <input type="text" required placeholder="Ramesh"
            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-[14px] text-ink placeholder:text-slate-300 focus:outline-none focus:border-azure focus:bg-white transition-colors" />
        </div>
        <div>
          <label className="block text-[11.5px] font-semibold text-slate-500 mb-1.5 uppercase tracking-wider">Last Name</label>
          <input type="text" placeholder="Panda"
            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-[14px] text-ink placeholder:text-slate-300 focus:outline-none focus:border-azure focus:bg-white transition-colors" />
        </div>
      </div>
      <div>
        <label className="block text-[11.5px] font-semibold text-slate-500 mb-1.5 uppercase tracking-wider">Phone Number *</label>
        <input type="tel" required placeholder="+91 98765 43210"
          className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-[14px] text-ink placeholder:text-slate-300 focus:outline-none focus:border-azure focus:bg-white transition-colors" />
      </div>
      <div>
        <label className="block text-[11.5px] font-semibold text-slate-500 mb-1.5 uppercase tracking-wider">Condition / Reason</label>
        <select className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-[14px] text-ink focus:outline-none focus:border-azure focus:bg-white transition-colors">
          <option value="">Select a condition...</option>
          {conditions.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>
      <div>
        <label className="block text-[11.5px] font-semibold text-slate-500 mb-1.5 uppercase tracking-wider">Preferred Date</label>
        <input type="date"
          className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-[14px] text-ink focus:outline-none focus:border-azure focus:bg-white transition-colors" />
      </div>
      <div>
        <label className="block text-[11.5px] font-semibold text-slate-500 mb-1.5 uppercase tracking-wider">Message (Optional)</label>
        <textarea rows={3} placeholder="Brief description of your symptoms..."
          className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-[14px] text-ink placeholder:text-slate-300 focus:outline-none focus:border-azure focus:bg-white transition-colors resize-none" />
      </div>
      <button type="submit" disabled={loading}
        className="w-full flex items-center justify-center gap-2.5 py-4 bg-azure text-white rounded-xl text-[15px] font-semibold hover:bg-azure-dark disabled:opacity-60 transition-all shadow-blue-sm hover:shadow-blue hover:-translate-y-0.5 disabled:translate-y-0">
        {loading ? (
          <><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />Sending...</>
        ) : (
          <><Send className="w-4 h-4" />Request Appointment</>
        )}
      </button>
      <p className="text-center text-[12px] text-slate-400 font-light">
        Or call: <a href={`tel:${doctor.phone}`} className="text-azure font-medium">{doctor.phoneDisplay}</a>
      </p>
    </form>
  );
}

export function ContactContent() {
  const infoItems = [
    { icon: MapPin, label: "Address", content: <span className="text-slate-600 text-[15px] font-light leading-relaxed">{doctor.clinicName}<br />{doctor.address}</span> },
    { icon: Phone, label: "Phone", content: <a href={`tel:${doctor.phone}`} className="text-azure text-[15px] font-medium hover:underline">{doctor.phoneDisplay}</a> },
    { icon: Clock, label: "Clinic Hours", content: <span className="text-slate-600 text-[15px] font-light">Mon – Sat: 9:00 AM – 7:00 PM<br />Sunday: By Appointment Only</span> },
    { icon: Mail, label: "Email", content: <span className="text-slate-600 text-[15px] font-light">{doctor.email}</span> },
  ];

  return (
    <section className="py-24 bg-[#FAFAF7]">
      <div className="max-w-[1240px] mx-auto px-6">
        <div className="grid lg:grid-cols-[1fr_460px] gap-14 xl:gap-20">
          {/* Info side */}
          <div>
            <Reveal>
              <h2 className="font-display text-[clamp(26px,3.5vw,38px)] font-semibold text-ink leading-[1.1] mb-8">
                Clinic Information
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="space-y-5 mb-10">
                {infoItems.map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="w-11 h-11 rounded-xl bg-azure/8 flex items-center justify-center shrink-0 mt-0.5">
                      <item.icon className="w-5 h-5 text-azure" />
                    </div>
                    <div>
                      <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-1">{item.label}</div>
                      {item.content}
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="relative rounded-[24px] overflow-hidden h-[260px] mb-6">
                <Image src="/images/doctor-practice.webp" alt="Sai Shree Health Care" fill
                  className="object-cover object-top" sizes="(max-width: 768px) 100vw, 600px" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/50 to-transparent" />
                <div className="absolute bottom-5 left-5 text-white">
                  <div className="text-[10px] uppercase tracking-wider text-white/60 mb-1">Our Clinic</div>
                  <div className="font-display text-[18px] font-semibold">{doctor.clinicName}</div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="rounded-[20px] overflow-hidden border border-slate-200 h-[180px] bg-slate-50 flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="w-7 h-7 text-azure mx-auto mb-2" />
                  <p className="text-[13px] text-slate-500 font-light">Near Shreema Hospital, Ring Road<br />Mangalabag, Cuttack, Odisha</p>
                  <a href="https://maps.google.com/?q=Mangalabag+Cuttack+Odisha" target="_blank" rel="noopener noreferrer"
                    className="inline-block mt-2.5 text-[12px] text-azure font-medium hover:underline">
                    Open in Google Maps →
                  </a>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Form side */}
          <Reveal delay={0.15} direction="right">
            <div className="bg-white rounded-[28px] border border-slate-200/70 p-8 shadow-card-sm sticky top-24">
              <h3 className="font-display text-[26px] font-semibold text-ink mb-1">Book Appointment</h3>
              <p className="text-slate-400 text-[13px] font-light mb-7">Fill in your details — we'll confirm your slot promptly.</p>
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
