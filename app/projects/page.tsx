import Projects from "@/components/Projects";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projets - Grégoire Renaldo",
  description: "Les projets de Grégoire Renaldo, développeur web full-stack",
};

export default function ProjectsPage() {
  return <Projects />;
}
