import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import "./globals.css";
import type { Metadata } from "next";
import AppDownloadSection from "@/components/home/Appdownload";
import PricingSection from "@/components/home/PricingSection";
import EmployerCandidateBanner from "@/components/home/EmployerCandidateBanner";
import CvBannerSection from "@/components/home/CvBannerSection";
import JobsHighlightSection from "@/components/home/JobsHighlightSection";
import HowItWorksSection from "@/components/home/HowItWorksSection";
import CategoriesSection from "@/components/home/CategoriesSection";
import HeroBanner from "@/components/home/HeroBanner";

export const metadata: Metadata = {
  title: "Kaniz Job Portal",
  description: "Job portal built with Next.js",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">
        <Navbar />

        <main className="flex-1">
          {children}
          {/* <HeroBanner></HeroBanner> */}
          <AppDownloadSection />
          <PricingSection></PricingSection>
          <EmployerCandidateBanner></EmployerCandidateBanner>
          <CvBannerSection></CvBannerSection>
          <JobsHighlightSection></JobsHighlightSection>
          <HowItWorksSection></HowItWorksSection>
          <CategoriesSection></CategoriesSection>
        </main>

        <Footer />
      </body>
    </html>
  );
}