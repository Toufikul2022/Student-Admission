import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { Faq } from "@/components/home/Faq";
import {
  HomeClosing,
  HomeInstitutions,
  HomeIntro,
  HomeJourney,
  HomeSop,
  HomeStudyPermit,
  homeGuideFaqs,
} from "@/components/home/HomeGuide";
import { LeadFormSection } from "@/components/forms/LeadFormSection";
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
      <div className="border-t border-line bg-mist">
        <Faq faqs={homeGuideFaqs} title="Frequently Asked Questions" id="home-faq" />
      </div>
      <HomeClosing />
      <LeadFormSection />
    </>
  );
}
