import Image from "next/image";
import Link from "next/link";
import { IconType } from "react-icons";
import {
  BsInstagram,
  BsLinkedin,
  BsTiktok,
  BsTwitterX,
  BsYoutube,
} from "react-icons/bs";

interface socialProps {
  icon: IconType;
  link: string;
}

export default function Footer() {
  const socials: socialProps[] = [
    {
      icon: BsTwitterX,
      link: "https://x.com/fishclusterhq?s=21&t=dqwlkrA9AtbyX4v-5m1E9Q",
    },
    {
      icon: BsInstagram,
      link: "https://www.instagram.com/fishclusterhq?igsh=Y21kc3ZseDJraWpm&utm_source=qr",
    },
    {
      icon: BsLinkedin,
      link: "https://www.linkedin.com/company/fishcluster/",
    },
    {
      icon: BsYoutube,
      link: "#",
    },
    {
      icon: BsTiktok,
      link: "#",
    },
  ];
  return (
    <>
      <footer className="bg-[#003761]  ">
        <div className="max-w-[1440px] m-auto md:flex md:flex-row flex flex-col justify-between min-h-60 md:items-center md:p-10 p-6">

        <div className="flex flex-col gap-2">
          <div className="flex items-center space-x-3 font-semibold my-9">
            <div className="relative w-8 h-8 rounded-md overflow-hidden ">
              <Image
                src="/icon.png"
                alt="Fishcluster logo"
                fill
                className="object-contain"
                priority
              />
            </div>
            <span className="tracking-wide md:text-xl">FISHCLUSTER</span>
          </div>
          <p className="text-sm text-gray-400 hidden md:block">© Fishcluster · Coming soon</p>
        </div>

        <div className="flex flex-col gap-2">
          <p className="font-normal text-sm my-9 text-gray-400">Connect with us:</p>
          <nav className="flex space-x-6 justify-between md:justify-end">
            {socials.map((s, i) => (
              <Link href={s.link} key={i}>
                <s.icon size={30} className="text-white/80" />
              </Link>
            ))}
          </nav>
        </div>

        <p className="text-sm text-gray-400 my-9 md:hidden text-center">© Fishcluster · Coming soon</p>
        </div>
      </footer>
    </>
  );
}
