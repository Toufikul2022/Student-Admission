import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import {
  HomeClosing,
  HomeFaq,
  HomeInstitutions,
  HomeIntro,
  HomeJourney,
  HomeSop,
  HomeStudyPermit,
} from "@/components/home/HomeGuide";
import { LeadFormSection } from "@/components/forms/LeadFormSection";
import { GuideContentsButton } from "@/components/ui/GuideContentsButton";
import { siteConfig } from "@/config/site";
import { absoluteUrl } from "@/config/site";

export const metadata: Metadata = {
  title: { absolute: `${siteConfig.name} — Study in Canada with expert admission guidance` },
  description: siteConfig.description,
  alternates: { canonical: absoluteUrl("/") },
  openGraph: { url: absoluteUrl("/"), title: `${siteConfig.name} — Study in Canada`, description: siteConfig.description },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      {/* Hero above = photo header + image slider (unchanged). New homepage content below. */}
      <HomeIntro />
      <HomeJourney />
      <HomeInstitutions />
      <HomeStudyPermit />
      <HomeSop />
      <HomeFaq />
      <HomeClosing />
      <GuideContentsButton
        watchId="journey"
        items={[
          ["journey", "From International Student to Permanent Resident"],
          ["find-institution", "Find the Right University or College"],
          ["study-permit", "Prepare a Strong Study Permit Application"],
          ["sop", "Your Statement of Purpose Matters"],
          ["home-faq-title", "Frequently Asked Questions"],
        ]}
      />
      <LeadFormSection card />
    </>
  );
}
