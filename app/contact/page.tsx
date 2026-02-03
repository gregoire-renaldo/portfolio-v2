import Contact from "@/components/Contact";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact - Grégoire Renaldo",
  description: "Contactez Grégoire Renaldo, développeur web full-stack freelance",
};

export default function ContactPage() {
  return <Contact />;
}
