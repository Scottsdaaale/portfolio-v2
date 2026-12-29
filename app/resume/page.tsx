import { Resume } from "@/components/resume";
import { Site } from "@/components/site";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Scotty Peterson - Resume | Lifecycle Marketing Engineer",
  description: "Resume of Scotty Peterson, lifecycle marketing engineer and marketing technologist. Marketing automation, API and webhook orchestration, email programs, and internal tooling.",
  alternates: {
    canonical: "/resume",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function ResumePage() {
  return (
    <Site>
      <Resume />
    </Site>
  );
}
