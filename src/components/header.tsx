"use client";
import { GoArrowUpRight } from "react-icons/go";
import Link from "next/link";
import Image from "next/image";
import { MdClose, MdMenu } from "react-icons/md";
import { useState } from "react";

export function Header() {
  const [openMenu, setOpenMenu] = useState<boolean>(false);

  const toggle = () => setOpenMenu(!openMenu);

  return (
    <header className="relative z-20">
      <div className="flex justify-between items-center">
        <Link href={`/`} className="flex items-center space-x-3 font-semibold cursor-default">
          <div className="relative w-8 h-8 rounded-md overflow-hidden ">
            <Image
              src="/icon.png"
              alt="Fishcluster logo"
              fill
              className="object-contain"
              priority
            />
          </div>
          <span className="tracking-wide md:text-xl text-sm">FISHCLUSTER</span>
        </Link>

        <nav className="md:flex space-x-6 items-center hidden">
          <Link
            href="mailto:admin@fishcluster.com"
            className="hover:opacity-80 hover:border-b-white/80 line-clamp-2"
          >
            Careers
          </Link>
          <Link  href="mailto:admin@fishcluster.com" className="hover:opacity-80 hover:border-b-white/80">
            Contact
          </Link>

          <Link
            href="/our-manifesto"
            className="flex items-center gap-1 bg-[#1CCE92] text-black rounded-xl px-4 py-3 font-semibold hover:bg-white/90 transition"
          >
            <span>Our Manifesto</span>
            <GoArrowUpRight size={30} className=""/>
          </Link>
        </nav>
        {/* mobile Nav */}
        <button onClick={toggle} className="md:hidden">
          {openMenu ? (
            <MdClose size={34} className="font-bold" />
          ) : (
            <MdMenu size={34} className="font-bold" />
          )}
        </button>
      </div>

      {openMenu && (
        <nav className="absolute top-full left-0 mt-4 w-56 rounded-2xl backdrop-blur-md p-5 flex flex-col gap-5 md:hidden animate-in fade-in slide-in-from-top-2 transition">
          <Link
            href="/"
            className="hover:opacity-80 hover:border-b-white/80 line-clamp-2"
          >
            Careers
          </Link>
          <Link href="/" className="hover:opacity-80 hover:border-b-white/80">
            Contact
          </Link>

          <Link
            href="/our-manifesto"
            className="flex items-center gap-1 bg-[#1CCE92] text-black rounded-xl px-4 py-3 font-bold hover:bg-white/90 transition"
          >
            <span>Our Manifesto</span>
            <GoArrowUpRight size={30} />
          </Link>
        </nav>
      )}
    </header>
  );
}
