import type { Metadata } from "next";
import ProjectsContent from "./ProjectsContent";

export const metadata: Metadata = {
  title: "~/lab — Technical Repository | ROOT@PORTFOLIO",
  description:
    "Documentation of R&D efforts, architectural patterns, and low-level engineering snippets across Avionics, ROS, and Distributed Systems.",
};

export default function Projects() {
  return <ProjectsContent />;
}
