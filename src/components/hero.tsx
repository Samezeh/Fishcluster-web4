import Image from "next/image";
export default function HeroSection() {
  return (
    <div className="flex flex-col justify-center gap-9 max-w-3xl text-center">
      <div className="inline-flex items-center bg-white/20 space-x-2.5 rounded-2xl py-1 pl-1 pr-3 text-sm  w-60.75 m-auto">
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
        <span className="font-normal text-sm text-nowrap">
          Fishcluster is coming soon
        </span>
      </div>

      <div className="leading-tight text-center">
        <h1 className="text-4xl md:text-5xl lg:text-8xl font-mono text-nowrap">
          Smarter Ponds.
        </h1>

        <h1 className="text-4xl md:text-5xl lg:text-8xl font-bold text-nowrap">
          Better Yields.
        </h1>
      </div>

      <h1 className="md:text-xl text-sm text-wrap hidden lg:block">
        The AI and Robotics Operating System for fish pond’s
      </h1>
      <div className="lg:hidden">
        <h1 className="md:text-xl text-sm text-wrap my-1">
          The AI and Robotics Operating
        </h1>
        <h1 className="md:text-xl text-sm text-wrap">System for fish pond’s</h1>
      </div>
    </div>
  );
}
