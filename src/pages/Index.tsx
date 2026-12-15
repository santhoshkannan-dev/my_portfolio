import { Suspense, lazy, useCallback, useEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import GlobalParticlesBackground from "@/components/GlobalParticlesBackground";
import ScrollProgress from "@/components/ScrollProgress";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import TechStrip from "@/components/TechStrip";
import AboutSection from "@/components/AboutSection";
import SharedProfileCard from "@/components/SharedProfileCard";
import SmoothScroll from "@/components/SmoothScroll";
import LoadingScreen from "@/components/LoadingScreen";

gsap.registerPlugin(ScrollTrigger);

// Code-split below-the-fold sections so initial Hero & splash stay silky smooth
const CapabilitiesSection = lazy(() => import("@/components/CapabilitiesSection"));
const EngineeringProcess = lazy(() => import("@/components/EngineeringProcess"));
const ProjectsSection = lazy(() => import("@/components/ProjectsSection"));
const VercelDeploymentsGallery = lazy(() => import("@/components/VercelDeploymentsGallery"));
const SkillsSection = lazy(() => import("@/components/SkillsSection"));
const ExperienceSection = lazy(() => import("@/components/ExperienceSection"));
const ResumeCTA = lazy(() => import("@/components/ResumeCTA"));
const ContactSection = lazy(() => import("@/components/ContactSection"));
const Footer = lazy(() => import("@/components/Footer"));

const Index = () => {
  const [loading, setLoading] = useState(true);
  const [mountContent, setMountContent] = useState(false);

  // Yield first paint to LoadingScreen, then initialize Hero & WebGL behind splash
  useEffect(() => {
    const timer = window.setTimeout(() => {
      setMountContent(true);
    }, 120);
    return () => window.clearTimeout(timer);
  }, []);

  const handleSplashFinished = useCallback(() => {
    setLoading(false);
    requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
  }, []);

  return (
    <>
      {loading && <LoadingScreen onFinished={handleSplashFinished} />}

      {mountContent && (
        <SmoothScroll>
          <div className="min-h-screen bg-background text-foreground relative selection:bg-emerald-500 selection:text-black">
            <GlobalParticlesBackground />
            <ScrollProgress />
            <Navbar />
            <main className="relative">
              {/* 1. Hero Section */}
              <HeroSection />

              {/* 2. Technology Strip */}
              <TechStrip />

              {/* 3. About Me & ProfileCard */}
              <AboutSection />

              {/* Continuous Shared-Element Profile Card (Hero -> About) */}
              <SharedProfileCard />

              {/* Below-the-fold lazy sections */}
              <Suspense fallback={null}>
                {/* 4. Capabilities (What I Build) */}
                <CapabilitiesSection />

                {/* 5. Engineering Approach (How I Build) */}
                <EngineeringProcess />

                {/* 6. Featured Projects Case Studies */}
                <ProjectsSection />

                {/* 7. Vercel Cloud Deployments & 3D Interactive Lab */}
                <VercelDeploymentsGallery />

                {/* 8. Technology Stack Grid */}
                <SkillsSection />

                {/* 9. Journey & Career Timeline */}
                <ExperienceSection />

                {/* 10. Resume Banner CTA */}
                <ResumeCTA />

                {/* 11. Contact Form Section */}
                <ContactSection />
              </Suspense>
            </main>

            {/* 12. Corporate Footer */}
            <Suspense fallback={null}>
              <Footer />
            </Suspense>
          </div>
        </SmoothScroll>
      )}
    </>
  );
};

export default Index;
