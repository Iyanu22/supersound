import Footer from "@/components/ui/footer";
import Hero from "@/components/ui/Hero";
import Navbar from "@/components/ui/Navbar";
import SlideDots from "@/components/ui/SlideDots";

export default function Home() {
  return (
    <main className="min-h-screen relative">
      <Navbar />
      <Hero />
      <Footer />
      {/* Vertical dot switcher — fixed to right edge */}
      <div className="fixed right-6 top-1/2 -translate-y-1/2 z-50">
        
        <SlideDots />
        
        
      </div>
    </main>
  );
}