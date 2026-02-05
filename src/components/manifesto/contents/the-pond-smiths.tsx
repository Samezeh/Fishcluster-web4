import { LuTarget } from "react-icons/lu";

export default function ThePondSmiths() {
  return (
    <>
      <span className="flex gap-4">
        <LuTarget size={40} color="#155DFC" />
        <h1 className="md:text-4xl text-2xl font-semibold text-gray-900">The PondSmiths</h1>
      </span>
      <article className="mt-12">
        <p className="mb-12">
          Fishcluster is built by high agency Pondsmiths. Engineers, operators,
          and system builders working where theory meets water, power, feed and
          biology. Our Pondsmiths include:
        </p>
        <div className="flex flex-col space-y-5 w-full">
          <div className="border-l-4 border-[#0D91F0] bg-gray-200 p-5 w-full md:flex items-center">
            <h1 className="text-xl font-semibold">Hardware Engineers</h1>
            <p className="ml-auto text-left max-w-lg">
              designing systems that survive heat, moisture, and unreliable
              power.
            </p>
          </div>

          <div className="border-l-4 border-[#1CCE92] bg-gray-200 p-5 w-full md:flex justify-between ">
            <h1 className="text-xl font-semibold">Software Builders</h1>
            <p className="ml-auto text-left max-w-lg">
              creating platforms that function with limited connectivity and
              noisy, real-world data.
            </p>
          </div>
          <div className="border-l-4 border-[#9810FA] bg-gray-200 p-5 w-full md:flex justify-between items-start">
            <h1 className="text-xl font-semibold">Aquaculture Operators</h1>
              <p className="ml-auto text-left max-w-lg">
                who understand mortality, feed conversion and offtake from lived
                experience; not spreadsheets.
              </p>
         
          </div>
        </div>

        <p className="my-12">
          We don’t optimize for credentials. We optimize for judgment, ownership
          and execution under constraint. Every Pondsmith is accountable to one
          outcome: Ponds Under Management (PUM).
        </p>
        <p className="text-lg font-semibold my-12">
          Not activity. Not effort. Not hype.
        </p>
        <p className="md:text-lg my-12">But Ownership.</p>
        <p className="md:text-lg my-12">by Samuel Eze</p>

        <p className="md:text-7xl text-3xl my-12 font-['Bastila']">Samuel Eze</p>
      </article>
    </>
  );
}
