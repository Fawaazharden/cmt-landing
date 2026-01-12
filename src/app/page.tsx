import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ProblemSection from "@/components/ProblemSection";
import ToolkitSection from "@/components/ToolkitSection";
import WorkflowTimeline from "@/components/WorkflowTimeline";
import ComparisonSection from "@/components/ComparisonSection";
import Testimonials from "@/components/Testimonials";
import FreeValueSection from "@/components/FreeValueSection";
import FAQSection from "@/components/FAQSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <ProblemSection />
      <ToolkitSection />
      <WorkflowTimeline />
      <ComparisonSection />
      <Testimonials />
      <FreeValueSection />
      <FAQSection />
      <CTASection />
      <Footer />
    </main>
  );
}
