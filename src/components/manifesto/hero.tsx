import Image from "next/image";
export default function M_HeroSection() {
  return (
    <div className="flex flex-col gap-9 max-w-3xl">
      <div className="inline-flex items-center bg-white/20 space-x-2.5 rounded-2xl py-1 pl-1 pr-3 text-sm  w-60.75">
        <div className="bg-white p-1 rounded-full">
        <div className="relative w-5 h-5 px-1 rounded-full overflow-hidden ">
          <Image
            src="/icon.png"
            alt="Fishcluster logo"
            fill
            className="object-contain"
            priority
          />
        </div>
        </div>
        <span className="font-normal text-md text-nowrap">Fishcluster is coming soon</span>
      </div>

      <div className="leading-tight">
        <h1 className="text-4xl md:text-5xl lg:text-8xl font-mono">The Fishcluster</h1>
        <h1 className="text-4xl md:text-5xl lg:text-8xl font-bold ">Manifesto.</h1>
      </div>
      <h1 className="md:text-xl text-sm">Smarter ponds. Better yields. A food system that actually works.</h1>
    </div>
  );
}
