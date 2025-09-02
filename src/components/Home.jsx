import DarkVeil from "./DarkVeil";
import BrowseIcon from "../assets/browse-components-icon.png";
import { Link } from "react-router";

function Home() {
  return (
    <div className="relative w-full h-[99vh] text-white">
      <DarkVeil />

      {/* Main Content */}
      <main className="absolute top-0 left-0 w-full h-full flex flex-col justify-center items-start md:px-16 px-8 z-10">
        <div className="max-w-5xl">
          <h1 className="text-5xl font-bold md:mb-4 mb-1 max-md:text-4xl">Animated React Components</h1>
          <h1 className="text-5xl font-bold mb-4 max-md:text-4xl">
            to Make your website look 10x{" "}
            <span className="bg-purple-600 px-4 py-1 rounded inline-block max-lg:mt-3">
              Modern
            </span>
          </h1>
          <p className="text-xl text-gray-300 mt-4">
            Beautiful, animated React components built with Tailwind, Framer
            Motion & GSAP.
          </p>
          <div className="mt-12">
            <Link to="/docs/components/component-1">
              <button className="btn  rounded-full px-6 py-3 flex items-center gap-2 shadow-lg shadow-purple-600/50 hover:shadow-purple-600/70 border-2 border-purple-600">
              <span>Browse Components</span>
              <div>
                <img src={BrowseIcon} alt="Browse" className="h-6 w-6" />
              </div>
            </button>
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Home;
