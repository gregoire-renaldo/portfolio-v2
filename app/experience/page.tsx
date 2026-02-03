import Experience from "@/components/Experience";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Experience - Grégoire Renaldo",
  description: "L'expérience professionnelle de Grégoire Renaldo, développeur web full-stack",
};

export default function ExperiencePage() {
  return <Experience />;
}
