import { ContactSection } from "@/components/section/contact-section";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Sanjai for AI engineering internships, full-stack consulting, and collaborations.",
};

export default function ContactPage() {
  return (
    <main className="flex min-h-dvh flex-col justify-center py-6">
      <ContactSection />
    </main>
  );
}
