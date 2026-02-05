"use client";

import { useEffect, useState } from "react";
import Footer from "@/components/manifesto/footer";
import { Header } from "@/components/header";
import M_HeroSection from "@/components/manifesto/hero";
import Intro from "@/components/manifesto/contents/Introduction";
import Solution from "@/components/manifesto/contents/our-solution";
import TheChallenge from "@/components/manifesto/contents/the-challenge";
import ThePondSmiths from "@/components/manifesto/contents/the-pond-smiths";

const SECTIONS = [
  { id: "introduction", label: "Introduction" },
  { id: "challenge", label: "The Challenge" },
  { id: "solution", label: "Our Solution" },
  { id: "pondsmiths", label: "The PondSmiths" },
];

export default function Manifesto() {
  const [activeSection, setActiveSection] = useState<string>("introduction");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-40% 0px -50% 0px",
        threshold: 0,
      }
    );

    SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative min-h-screen text-white m-auto ">
      {/* HERO SECTION */}
      <section className="relative min-h-screen bg-[#1CCE92] overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-[120%] bg-linear-to-b from-[#005B8D] via-[#005B8D] to-transparent z-0" />

        <div className="relative z-10 flex flex-col max-h- md:p-8 pt-8 px-5 max-w-360 m-auto">
          <Header />
          <main className="mt-32 md:mt-40 lg:mt-48">
            <M_HeroSection />
          </main>
        </div>
      </section>

      {/* CONTENT + ASIDE */}
      <section className="flex flex-col lg:flex-row gap-10 px-8 py-20 bg-white text-black items-start max-w-[1440px] m-auto">
        {/* Main Content */}
        <div className="flex-1 flex flex-col gap-24">
          <Intro />

          <div id="challenge" className="scroll-mt-32">
            <TheChallenge />
          </div>

          <div id="solution" className="scroll-mt-32">
            <Solution />
          </div>

          <div id="pondsmiths" className="scroll-mt-32">
            <ThePondSmiths />
          </div>
        </div>

        {/* Sticky Aside */}
       <aside className="hidden lg:block sticky top-32 w-64 border-l border-gray-300 pl-6 self-start">
          <h2 className="text-sm font-semibold text-gray-500 mb-6 tracking-wide">
            CONTENTS
          </h2>

          <ul className="flex flex-col gap-4 text-sm">
            {SECTIONS.map(({ id, label }) => {
              const isActive = activeSection === id;

              return (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    className={`block pl-4 border-l-2 transition-all duration-200 ${
                      isActive
                        ? "border-[#1CCE92] text-black font-semibold"
                        : "border-transparent text-gray-500 hover:text-black"
                    }`}
                  >
                    {label}
                  </a>
                </li>
              );
            })}
          </ul>
        </aside>
      </section>

      <Footer />
    </div>
  );
}
