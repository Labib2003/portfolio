import type { Metadata } from "next";
import HobbiesContent from "./HobbiesContent";

export const metadata: Metadata = {
  title: "~/explore — Creative Archive | ROOT@PORTFOLIO",
  description:
    "Beyond the code — literature, cinema, music, and the analog artifacts that inspire technical creativity.",
};

export default function Hobbies() {
  return <HobbiesContent />;
}
