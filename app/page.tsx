import type { Metadata } from "next";
import HomeContent from "./HomeContent";

export const metadata: Metadata = {
  title: "~/home | ROOT@PORTFOLIO",
  description:
    "Alex Rivera — Staff Software Engineer specializing in high-throughput distributed systems, event-driven architectures, and cloud infrastructure.",
};

export default function Home() {
  return <HomeContent />;
}
