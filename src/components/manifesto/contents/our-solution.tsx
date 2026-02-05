import { IconType } from "react-icons";
import { TbActivityHeartbeat } from "react-icons/tb";
import { FaArrowTrendUp } from "react-icons/fa6";
import { LuDroplet, LuTarget } from "react-icons/lu";
import { GoDatabase } from "react-icons/go";

interface CardProps {
  icon: IconType;
  iconColor: string;
  title: string;
  desc: string;
  color: string;
}
export default function Solution() {
  const cardData: CardProps[] = [
    {
      icon: TbActivityHeartbeat,
      title: "IN REALTIME",
      desc: "Measure what matters",
      color: "#EFF6FF",
      iconColor: "#155DFC",
    },
    {
      icon: LuDroplet,
      title: "OPTIMIZE TIMING AND QUANTITY",
      desc: "Feed only when fish are ready",
      color: "#F0FDF4",
      iconColor: "#00A63E",
    },
    {
      icon: FaArrowTrendUp,
      title: "DATA DRIVEN FORCASTING",
      desc: "Predict growth, not guess it",
      color: "#FAF5FF",
      iconColor: "#9810FA",
    },
    {
      icon: GoDatabase,
      title: "NO BLACK BOXES",
      desc: "Turn ponds into data access",
      color: "#FFFBEB",
      iconColor: "#E17100",
    },
  ];
  return (
    <>
      <span className="flex gap-4">
        <LuTarget size={40} color="#155DFC" />
        <h1 className="md:text-4xl text-2xl font-semibold text-gray-900">Our Solution</h1>
      </span>
      <article className="max-w-7xl mt-12">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-80 object-fill"
        >
          <source src="/videos/our-solution.mp4" type="video/mp4" />
        </video>
        <p className="my-12 text-[#155DFC] text-lg">
          Fishcluster exists to fix the system.
        </p>
        <p>
          We are building the AI operating system for fish ponds - a unified
          infrastructure layer that connects hardware, software, data, and
          intelligence to one goal:{" "}
          <a
            className="text-gray-400 border-b-2 border-dotted"
            href="https://ieeexplore.ieee.org/document/8641126"
          >
            maximize feed efficiency
          </a>{" "}
          and pond productivity, predictably and at scale.
        </p>
        <p className="mt-12 mb-9 font-bold text-lg">
          Our approach is simple but radical:
        </p>
        <div className="md:grid md:grid-cols-2 gap-4 flex flex-col">
          {cardData.map((c, i) => (
            <div
              style={{ backgroundColor: c.color }}
              className="rounded-3xl p-6 h-41.5"
              key={i}
            >
              <div className="flex flex-col gap-3">
                <c.icon size={40} style={{ color: c.iconColor }} />
                <span className="text-xs font-mono text-gray-500">
                  {c.title}
                </span>
                <p className="font-semibold">{c.desc}</p>
              </div>
            </div>
          ))}
        </div>
        <p className="my-9 text-center font-mono text-sm">
          Sources:{" "}
          <a
            className="text-gray-400 border-b-2 border-dotted"
            href="https://ieeexplore.ieee.org/document/8641126"
          >
            Elsevier, 2019{" "}
          </a>
          ;{" "}
          <a
            className="text-gray-400 border-b-2 border-dotted"
            href="https://ieeexplore.ieee.org/document/8641126"
          >
            Global Aquaculture Alliance, 2020
          </a>{" "}
          ;{" "}
          <a
            className="text-gray-400 border-b-2 border-dotted"
            href="https://ieeexplore.ieee.org/document/8641126"
          >
            McKinsey, 2019
          </a>{" "}
          ;{" "}
          <a
            className="text-gray-400 border-b-2 border-dotted"
            href="https://ieeexplore.ieee.org/document/8641126"
          >
            GSMA, 2020
          </a>
        </p>

        <section className="my-8 bg-[#0F172B] rounded-[14px] text-white p-8">
          <h1 className="mb-6 text-[#51A2FF] text-lg">
            By combining smart feeding hardware, pond-level sensing, AI and
            cloud intelligence, Fishcluster helps farmers:
          </h1>
          <ul className="list-disc list-inside gap-6 grid marker:text-blue-400">
            <li>Improve feed conversion ratios (FCR)</li>
            <li>Stabilize water quality</li>
            <li>Increase survival rates</li>
            <li>Predict harvest timing with confidence</li>
          </ul>
        </section>

        <section className="my-12">
          <h1 className="mb-8 text-[#51A2FF] text-lg">
            But technology alone is not the end goal
          </h1>
          <div className="flex flex-col space-y-5 w-full">
            <div className="border-l-4 border-[#0D91F0] bg-gray-200 p-5 w-full">
              When ponds become predictive, farmers become{" "}
              <a
                className="text-gray-400 border-b-2 border-dotted"
                href="https://www.ifc.org/wps/wcm/connect/industry_ext_content/ifc_external_corporate_site/agribusiness"
              >
                bankable.
              </a>
            </div>
            <div className="border-l-4 border-[#1CCE92] bg-gray-200 p-5 w-full">
              When production becomes visible, risk becomes measurable.
            </div>
            <div className="border-l-4 border-[#9810FA] bg-gray-200 p-5 w-full">
              When outcomes are consistent, offtake, financing and insurance
              become possible.
            </div>
          </div>

          <p className="my-12">
            This is how food systems scale, not through isolated tools but{" "}
            <a
              className="text-gray-400 border-b-2 border-dotted"
              href="https://www.weforum.org/reports/innovation-with-a-purpose-the-role-of-technology-innovation-in-accelerating-food-systems-transformation"
            >
              through infrastructure
            </a>
            . Fishcluster is not building for one country or one species. We are
            building for the global aquaculture economy, starting where
            inefficiency hurts the most and impact compounds the fastest. We
            believe:
          </p>

          <div className="flex flex-col space-y-5 w-full">
            <div className="border-l-4 border-[#0D91F0] bg-gray-200 p-5 w-full">
              Food security is an infrastructure problem.
            </div>
            <div className="border-l-4 border-[#1CCE92] bg-gray-200 p-5 w-full">
              Data belongs at the pond level.
            </div>
            <div className="border-l-4 border-[#9810FA] bg-gray-200 p-5 w-full">
              Smallholder farmers deserve the same intelligence as{" "}
              <a
                className="text-gray-400 border-b-2 border-dotted"
                href="https://www.worldfishcenter.org/content/feed-efficiency"
              >
                industrial producers
              </a>.
            </div>
            <div className="border-l-4 border-[#E17100] bg-gray-200 p-5 w-full">
              Sustainable growth comes from efficiency, not over-extraction.
            </div>
          </div>

          <p className="my-8">
            The future of aquaculture will not be louder feeding, more guesswork
            or bigger ponds. It will be smarter ponds and better yields,
            everywhere.
          </p>
        </section>
      </article>
    </>
  );
}
