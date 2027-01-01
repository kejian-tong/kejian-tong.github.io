import type { Metadata } from "next";
import HeroSection from "@/components/sections/hero";
import AboutSection from "@/components/sections/about";
import SkillsSection from "@/components/sections/skills";
import ProjectsSection from "@/components/sections/projects";
import PublicationsSection from "@/components/sections/publications";
import EducationSection from "@/components/sections/education";
import ExperienceSection from "@/components/sections/experience";
import ContactSection from "@/components/sections/contact";
import BlogSection from "@/components/sections/blog";
import { fetchBlogPosts, parseBlogPosts, type BlogPost } from "@/lib/devto";
import { personalData } from "@/content/personal";
import { siteConfig } from "@/config/site";
import devtoFallback from "@/content/devto-fallback.json";

export const metadata: Metadata = {
  alternates: {
    canonical: siteConfig.url,
  },
  openGraph: {
    url: siteConfig.url,
  },
};

async function getBlogPosts(username: string): Promise<BlogPost[]> {
  if (!username) return [];
  const fallbackPosts = parseBlogPosts(devtoFallback);
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 4000);
  try {
    return await fetchBlogPosts(username, controller.signal);
  } catch {
    return fallbackPosts;
  } finally {
    clearTimeout(timeout);
  }
}

export default async function HomePage() {
  const shouldShowBlog = Boolean(
    personalData.showBlog && personalData.devUsername,
  );
  const initialPosts = shouldShowBlog
    ? await getBlogPosts(personalData.devUsername)
    : [];
  return (
    <div className="space-y-24">
      <HeroSection />
      <AboutSection />
      <ExperienceSection />
      <SkillsSection />
      <ProjectsSection />
      <PublicationsSection />
      <EducationSection />
      {shouldShowBlog && (
        <BlogSection
          username={personalData.devUsername}
          initialPosts={initialPosts}
        />
      )}
      <ContactSection />
    </div>
  );
}
