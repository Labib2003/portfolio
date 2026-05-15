import type { Metadata } from "next";
import ContactContent from "./ContactContent";

export const metadata: Metadata = {
  title: "~/connect — Establish Connection | ROOT@PORTFOLIO",
  description:
    "Get in touch — encrypted messaging, social links, and secure communication channels.",
};

export default function Contact() {
  return <ContactContent />;
}
