import { LuTarget } from "react-icons/lu";

export default function TheChallenge() {
  return (
    <>
      <span className="flex gap-4">
        <LuTarget size={40} color="#155DFC" />
        <h1 className="md:text-4xl text-2xl font-semibold text-gray-900">The Challenge</h1>
      </span>
      <article id="challenge" className="max-w-7xl mt-12">
        <div className="border-l-4 border-l-[#0D91F0] bg-gray-100 py-6 px-9 text-gray-800 text-sm md:text-[16px]">
          Across the world, from Africa to Asia to Latin America;{" "}
          <a
            className="text-gray-400 border-b-2 border-dotted"
            href="https://www.aquaculturealliance.org/advocate/feed-management/"
          >
            fish farmers are fighting the same invisible enemies: poor feed
            efficiency, inconsistent pond conditions, guesswork decisions,
            rising costs, and unreliable markets.
          </a>{" "}
          Most losses don’t come from disease outbreaks or extreme events. They
          come quietly, every day, from inefficiency.{" "}
          <a
            className="text-gray-400 border-b-2 border-dotted"
            href="https://openknowledge.fao.org/server/api/core/bitstreams/cfc893f6-adac-464f-a74c-a6311f421cf9/content"
          >
            Environmental impact report
          </a>{" "}
          shows chronic feed waste as a primary loss driver &{" "}
          <a
            className="text-gray-400 border-b-2 border-dotted"
            href="https://www.fisheries.noaa.gov/feature-story/balancing-aquaculture-feed-and-water-quality"
          >
            on feed waste to oxygen depletion to mortality.
          </a>
        </div>

        <p className="my-12 text-lg font-semibold">We've seen this up close.</p>

        <div>
          A farmer feeds more than necessary because he cannot see what the fish
          are doing{" "}
          <a
            className="text-gray-400 border-b-2 border-dotted"
            href="https://ieeexplore.ieee.org/document/8641126"
          >
            underwater.
          </a>{" "}
          Feed sinks, water quality deteriorates, oxygen drops, growth slows,
          mortality rises and no one knows exactly when things started going
          wrong.
        </div>
        <div>
          <p className="my-12">
            By the time the problem is visible, the damage is already done.
          </p>
          <p>
            Globally, feed accounts for 70% of total aquaculture production
            costs, yet feeding decisions are still largely manual,
            intuition-based and disconnected from real-time pond data. This
            single inefficiency based on the{" "}
            <a
              className="text-gray-400 border-b-2 border-dotted"
              href="https://ieeexplore.ieee.org/document/8641126"
            >
              feeds economic report,
            </a>{" "}
            is one of the biggest reasons aquacultures{" "}
            <a
              className="text-gray-400 border-b-2 border-dotted"
              href="https://ieeexplore.ieee.org/document/8641126"
            >
              underperforms its potential
            </a>{" "}
            .
          </p>
          <p className="mt-8">
            Meanwhile, the world keeps demanding more fish. Global fish
            consumption has more than doubled since the 1990s. Aquaculture
            already supplies over 50% of all fish consumed globally and it must
            grow significantly faster to meet future demand without destroying
            ecosystems or pricing protein out of reach.
          </p>
          <p className="my-12 text-xl font-semibold">
            Africa sits at the center of this tension.
          </p>
          <p>
            The continent imports billions of dollars’ worth of fish every year
            despite having the land, water and labor to produce it locally.
            <a
              className="text-gray-400 border-b-2 border-dotted"
              href="https://ieeexplore.ieee.org/document/8641126"
            >
              Nigeria
            </a>{" "}
            alone spends about{" "}
            <a
              className="text-gray-400 border-b-2 border-dotted"
              href="https://ieeexplore.ieee.org/document/8641126"
            >
              $5 billion annually
            </a>
          &nbsp;
            on fish imports, while domestic farmers struggle with low yields and
            high mortality.
          </p>

          <p className="mt-3">
            This isn’t a capacity problem,{" "}
            <a
              className="text-gray-400 border-b-2 border-dotted"
              href="https://ieeexplore.ieee.org/document/8641126"
            >
            it’s a systems problem
            </a>
          </p>
        </div>
      </article>
    </>
  );
}
