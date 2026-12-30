import React from "react";
import type { Metadata } from "next";
import { AmbientBackground } from "@/components/AmbientBackground";
import { RecruiterView } from "@/components/RecruiterView";

export const metadata: Metadata = {
  title: "Recruiter Mode — Adhil | AI/ML Engineer & Software Developer",
  description:
    "Concise recruiter-focused profile for Adhil: B.E. CSE (2026, CGPA 8.5/10), internships at Pentagon Space and Flyrank AI, flagship AI/ML projects, technical skills, and instant resume access.",
};

export default function RecruiterPage() {
  return (
    <div className="relative min-h-screen">
      <AmbientBackground />
      <RecruiterView />
    </div>
  );
}
