import Navbar from "@/app/ure/navbar";  
import Hero from "@/app/ure/hero";
import Stats from "@/app/ure/stats";
import Services from "@/app/ure/services";
import Process from "@/app/ure/process";
import Testimonials from "@/app/ure/testimonials";
import Footer from "@/app/ure/footer";

export default function Home() {
  return (
    <div>
      <Navbar />
      <Hero />
      <Stats />
      <Services />
      <Process />
      <Testimonials />
      <Footer />
    </div>
  );
}
