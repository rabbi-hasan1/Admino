import Community from "@/components/common/Community";
import Comparison from "@/components/common/Comparison";
import StudentsRevews from "@/components/common/StudentsRevews";
import FAQSection from "@/components/FAQ/FAQSection";
import HeroSection from "@/components/hero/HeroSection";

export default function Home() {
  return (
    <div>
      <HeroSection />
      <Comparison />
      <StudentsRevews />
      <FAQSection />
      <Community />
    </div>
  );
}
