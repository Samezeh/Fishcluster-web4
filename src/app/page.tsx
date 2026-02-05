import Footer from "@/components/footer";
import { Header } from "@/components/header";
import HeroSection from "@/components/hero";
import Image from "next/image";

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden text-white">
      <div className="">
        {/* Background Video */}
        <Image
          src="/videos/hero-bg.gif"
          alt="Background"
          fill
          priority
          unoptimized
          className="absolute inset-0 object-cover"
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-linear-to-b from-[#005B8D]/80 via-[#005B8D]/50 to-transparent" />

        {/* Foreground Content */}
        <div className="relative z-10 min-h-screen md:p-10 p-5 flex flex-col justify-between ">
          <Header />
          <main className="mt-24 flex justify-center">
            <HeroSection />
          </main>
          <Footer />
        </div>
      </div>
    </div>
  );
}
