import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/animations/Reveal";
import { CTABanner } from "@/components/sections/home/CTABanner";
import { ContactContent } from "./ContactContent";

export const metadata: Metadata = {
  title: "Contact & Appointments",
  description: "Book an appointment with Dr. Asutosh Rout at Sai Shree Health Care. Call +91 7008512773 or visit Ring Road, Mangalabag, Cuttack.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        label="Get in Touch"
        title={<>Visit <em className="font-normal italic">Sai Shree Health Care</em></>}
        subtitle="Book an appointment, ask a question, or find us on Ring Road, Mangalabag, Cuttack."
        bgImage="/images/hero-contact.png"
      />
      <ContactContent />
      <CTABanner />
    </>
  );
}
