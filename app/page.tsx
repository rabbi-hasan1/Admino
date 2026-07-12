import Community from "@/components/common/Community";
import Comparison from "@/components/common/Comparison";
import StudentsRevews from "@/components/common/StudentsRevews";
import FAQSection from "@/components/FAQ/FAQSection";
import Link from "next/link";

export default function Home() {
  return (
    <div>
      <Link href="/login" className="text-center mt-12">
        login
      </Link>
      <Comparison />
      <StudentsRevews />
      <FAQSection />
      <Community />
    </div>
  );
}
