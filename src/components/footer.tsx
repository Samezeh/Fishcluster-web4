import Link from "next/link";
import { IconType } from "react-icons";
import {
  BsInstagram,
  BsLinkedin,
  BsTiktok,
  BsTwitterX,
  BsYoutube,
} from "react-icons/bs";

interface Social {
  icon: IconType;
  link: string;
  label: string;
}

export default function Footer() {
  const socials: Social[] = [
    {
      icon: BsTwitterX,
      link: "https://x.com/fishclusterhq?s=21&t=dqwlkrA9AtbyX4v-5m1E9Q",
      label: "Twitter / X",
    },
    {
      icon: BsInstagram,
      link: "https://www.instagram.com/fishclusterhq?igsh=Y21kc3ZseDJraWpm&utm_source=qr",
      label: "Instagram",
    },
    {
      icon: BsLinkedin,
      link: "https://www.linkedin.com/company/fishcluster/",
      label: "LinkedIn",
    },
    {
      icon: BsYoutube,
      link: "https://youtube.com/",
      label: "YouTube",
    },
    {
      icon: BsTiktok,
      link: "https://tiktok.com/",
      label: "TikTok",
    },
  ];

  return (
    <footer className="grid gap-6 md:flex md:items-center md:justify-between">
      {/* Social icons */}
      <nav className="flex justify-center md:justify-start gap-6">
        {socials.map(({ icon: Icon, link, label }) => (
          <Link
            key={label}
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            className="group"
          >
            <Icon
              className="
                text-white/70
                transition-all
                group-hover:text-white
                group-hover:scale-110
                focus-visible:outline-none
                focus-visible:ring-2
                focus-visible:ring-white/60
                text-[20px]
                md:text-[24px]
                lg:text-[28px]
              "
            />
          </Link>
        ))}
      </nav>

      {/* Footer text */}
      <div className="text-white/80 text-center md:text-right">
        <h1 className="text-sm tracking-wide">GRINDING IN AFRICA</h1>
      </div>
    </footer>
  );
}
