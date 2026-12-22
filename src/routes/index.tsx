import { createFileRoute } from "@tanstack/react-router";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import TableOfContentsSection from "@/components/TableOfContentsSection";
import EditorialIntroSection from "@/components/EditorialIntroSection";
import EducationSection from "@/components/EducationSection";
import SkillsExperienceSection from "@/components/SkillsExperienceSection";
import HomeAuthorityHub from "@/components/HomeAuthorityHub";
import ProjectsShowcaseSection from "@/components/ProjectsShowcaseSection";
import BrandsSection from "@/components/BrandsSection";
import CampaignProofSection from "@/components/CampaignProofSection";
import RecentProjectsSection from "@/components/RecentProjectsSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import { buildFaqSchema, buildPageHead, buildWebPageSchema } from "@/lib/seo";
import { coreAeoFaqs } from "@/data/blog";

const homeTitle =
  "Ashim Shrestha | Digital Marketing Expert, SEO Specialist, Graphic Designer & Business Growth Consultant in Nepal";
const homeDescription =
  "Official website of Ashim Shrestha — Digital Marketing Expert, SEO/GEO Specialist, Graphic Designer, WordPress Developer, and Business Growth Consultant in Nepal helping businesses grow leads and sales.";

export const Route = createFileRoute("/")({
  head: () => {
    const base = buildPageHead({
      title: homeTitle,
      description: homeDescription,
      path: "/",
      type: "website",
    });
    return {
      meta: base.meta,
      links: [
        ...base.links,
        {
          rel: "preload",
          as: "image",
          href: "/media/pdf/portraits/hero-suit-768.avif",
          type: "image/avif",
          imageSrcSet:
            "/media/pdf/portraits/hero-suit-480.avif 480w, /media/pdf/portraits/hero-suit-768.avif 768w",
          imageSizes: "(min-width: 1024px) 410px, 72vw",
          fetchPriority: "high",
        },
      ],
    };
  },
  component: Index,
});

function Index() {
  return (
    <>
      <JsonLd
        graph={[
          buildWebPageSchema({
            path: "/",
            title: homeTitle,
            description: homeDescription,
            type: "ProfilePage",
          }),
          buildFaqSchema(coreAeoFaqs),
        ]}
      />
      <Navbar />
      <main id="main-content">
        <HeroSection />
        <TableOfContentsSection />
        <EditorialIntroSection />
        <EducationSection />
        <SkillsExperienceSection />
        <ProjectsShowcaseSection />
        <BrandsSection />
        <CampaignProofSection />
        <RecentProjectsSection />
        <HomeAuthorityHub />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
