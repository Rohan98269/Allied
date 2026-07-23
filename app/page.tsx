
import HeroCarousel from "./shared/HeroCarousel";
import AboutSection from "./shared/AboutSection";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import LatestProjectSection from "./shared/Section3(1)";
import IndustrialApplication from "./shared/IndustrialApplication";
import WhatMakeUs from "./shared/WhatMakeUs";
import TopFooter from "./shared/TopFooter";
import Section3 from "./shared/Section3";

export default function Home() {
  return (
    <main className="flex-1">
      {/* ── Full-width hero carousel ── */}
      <HeroCarousel />
      <AboutSection />
      <Section3></Section3>
      <LatestProjectSection></LatestProjectSection>
      <IndustrialApplication></IndustrialApplication>
      <WhatMakeUs></WhatMakeUs>
      <TopFooter></TopFooter>
    </main>
  );
}
