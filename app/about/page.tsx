import AboutMe from "@/components/AboutMe";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "A propos - Grégoire Renaldo",
  description: "Présentation de Grégoire Renaldo, développeur web full-stack",
};

export default function AboutPage() {
  return <AboutMe />;
}
