import Navbar from "@/components/ui/Navbar";
import Hero from "@/components/sections/Hero";
import AboutPreview from "@/components/sections/AboutPreview";
import FacultyPreview from "@/components/sections/FacultyPreview";
import CommitteePreview from "@/components/sections/CommitteePreview";
import Footer from "@/components/ui/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <AboutPreview />
      <FacultyPreview />
      <CommitteePreview />
      <Footer />
    </main>
  );
}
