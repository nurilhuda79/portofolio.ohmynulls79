import React, { useState, useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Preloader from '../components/Preloader';
import CustomCursor from '../components/CustomCursor';
import DynamicIslandNav from '../components/DynamicIslandNav';
import HeroSection from '../components/HeroSection';
import AboutSection from '../components/AboutSection';
import ServicesSection from '../components/ServicesSection';
import SkillsDockSection from '../components/SkillsDockSection';
import ExperienceSection from '../components/ExperienceSection';
import DesignsSection from '../components/DesignsSection';
import ProjectsSection from '../components/ProjectsSection';
import TestimonialsSection from '../components/TestimonialsSection';
import FAQSection from '../components/FAQSection';
import ContactSection from '../components/ContactSection';
import Footer from '../components/Footer';
import defaultSiteData from '../data/defaultSiteData.json';

export default function HomePage() {
  const [loading, setLoading] = useState(true);
  const [siteData, setSiteData] = useState(defaultSiteData);

  // Fetch live site data from backend
  useEffect(() => {
    fetch('/api/public/data')
      .then((res) => res.json())
      .then((data) => {
        if (data && data.content) {
          setSiteData(data);
        }
      })
      .catch((err) => {
        console.warn('Using default static fallback content:', err);
      });

    // Record page view
    fetch('/api/public/analytics', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ path: '/', referrer: document.referrer })
    }).catch(() => {});
  }, []);

  // Initialize Lenis smooth scroll on desktop pointer devices; keep native touch scroll on mobile
  useEffect(() => {
    const isTouchOrSmall =
      window.matchMedia('(pointer: coarse)').matches || window.innerWidth < 768;
    if (isTouchOrSmall) return;

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    });

    window.__lenis = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      delete window.__lenis;
    };
  }, []);

  const isSectionEnabled = (key) => {
    if (!siteData.sections || siteData.sections.length === 0) return true;
    const sec = siteData.sections.find((s) => s.section_key === key);
    return sec ? !!sec.is_enabled : true;
  };

  return (
    <div className="relative min-h-screen bg-black text-white selection:bg-neon selection:text-black">
      {/* Multilingual Opening Preloader */}
      {loading && (
        <Preloader
          finalWord={siteData.content?.preloader_final_word || 'Nuril.'}
          onComplete={() => setLoading(false)}
        />
      )}

      {/* Interactive Custom Follower Cursor */}
      <CustomCursor />

      {/* Floating Dynamic Island Header */}
      <DynamicIslandNav content={siteData.content} />

      {/* Main Single-Page Content: Home -> About -> What I Do (Services & Skills) -> Projects -> Design */}
      <main className="relative z-10">
        {isSectionEnabled('hero') && <HeroSection content={siteData.content} />}
        {isSectionEnabled('about') && <AboutSection content={siteData.content} />}
        {isSectionEnabled('services') && <ServicesSection content={siteData.content} />}
        {isSectionEnabled('skills') && <SkillsDockSection content={siteData.content} />}
        {isSectionEnabled('experience') && <ExperienceSection content={siteData.content} />}
        {isSectionEnabled('works') && <ProjectsSection projects={siteData.projects} content={siteData.content} />}
        {isSectionEnabled('designs') && <DesignsSection designs={siteData.designs} content={siteData.content} />}
        {isSectionEnabled('testimonials') && <TestimonialsSection testimonials={siteData.testimonials} content={siteData.content} />}
        {isSectionEnabled('faq') && <FAQSection faqs={siteData.faqs} content={siteData.content} />}
        {isSectionEnabled('contact') && <ContactSection content={siteData.content} />}
        {isSectionEnabled('footer') && <Footer content={siteData.content} />}
      </main>
    </div>
  );
}
