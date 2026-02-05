import { LuTarget } from "react-icons/lu";

export default function Intro() {
  return (
    <div id="introduction" className="flex flex-col gap-6 scroll-mt-32">
      <span className="flex gap-4">
        <LuTarget size={40} color="#155DFC" />
        <h1 className="md:text-4xl text-2xl font-semibold text-gray-900">Introduction</h1>
      </span>

      <article className="text-gray-700 mt-12 leading-relaxed max-w-7xl">
        Fish is the most consumed animal protein on earth.{" "}
        <a
          className="text-gray-400 border-b-2 border-dotted"
          href="https://documents.worldbank.org/en/publication/documents-reports/documentdetail/458631468152376668/fish-to-2030-prospects-for-fisheries-and-aquaculture"
        >
          The World Bank Group
        </a>
        &nbsp; confirms fish is the most traded and one of the most consumed
        animal proteins globally. Yet the way we produce it today is
        fundamentally broken. Low productivity, poor feed efficiency, and
        environmental stress are{" "}
        <a
          href="https://documents.worldbank.org/en/publication/documents-reports/documentdetail/458631468152376668/fish-to-2030-prospects-for-fisheries-and-aquaculture"
          className="text-gray-400 border-b-2 border-dotted"
        >
          core challenges.
        </a>
      </article>

      <div className="w-full mt-12">
        <img
          src="/fish.png"
          alt="Illustration of fish farming"
          className="w-full h-auto object-cover"
        />
      </div>
    </div>
  );
}
