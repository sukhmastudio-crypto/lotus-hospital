"use client";

import { MapPin, Phone, Clock, Siren } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import AppointmentForm from "@/components/forms/AppointmentForm";
import { siteConfig } from "@/lib/data";

const details = [
  {
    icon: MapPin,
    title: "Address",
    lines: [
      siteConfig.address.line1,
      `${siteConfig.address.line2}, ${siteConfig.address.city}`,
      `${siteConfig.address.state} – ${siteConfig.address.pincode}`
    ]
  },
  {
    icon: Clock,
    title: "Hours",
    lines: [`OPD: ${siteConfig.hours.opd}`, `Emergency: ${siteConfig.hours.emergency}`]
  },
  {
    icon: Phone,
    title: "Phone",
    lines: [siteConfig.phone, siteConfig.email]
  }
];

export default function Contact() {
  return (
    <section id="contact" className="section-padding mx-auto max-w-content">
      <SectionHeading
        eyebrow="Get In Touch"
        title="Book your appointment today"
        description="Share a few details and our care team will confirm your visit — or call our emergency line any time, day or night."
      />

      <div className="mt-14 grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="space-y-6">
          {details.map((detail) => (
            <div key={detail.title} className="flex gap-4 rounded-2xl bg-white p-6 shadow-glass">
              <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-brick/8 text-brick">
                <detail.icon size={18} strokeWidth={1.75} />
              </div>
              <div>
                <p className="font-medium text-brick-dark">{detail.title}</p>
                {detail.lines.map((line) => (
                  <p key={line} className="mt-0.5 text-sm text-ink/60">
                    {line}
                  </p>
                ))}
              </div>
            </div>
          ))}

          <div className="flex items-center gap-4 rounded-2xl bg-brick-dark p-6 text-white">
            <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-gold/20 text-gold">
              <Siren size={18} strokeWidth={1.75} />
            </div>
            <div>
              <p className="font-medium">24×7 Emergency Line</p>
              <a href={`tel:${siteConfig.emergencyPhone}`} className="mt-0.5 block text-sm text-white/70 hover:text-white">
                {siteConfig.emergencyPhone}
              </a>
            </div>
          </div>

          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-brick/5 sm:aspect-video">
            <iframe
              title="Lotus Hospital location map"
              src="https://maps.google.com/maps?q=Sector%2024%20Bypass%2C%20Panipat%2C%20Haryana%20132103&t=&z=14&ie=UTF8&iwloc=&output=embed"
              className="h-full w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

        <AppointmentForm />
      </div>
    </section>
  );
}
