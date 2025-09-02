import FlexLogo from "../assets/Flexui-logo.png";
import LinkedinLogo from "../assets/linkedin-logo.png";
import GithubLogo from "../assets/github-logo.png";
import TwitterLogo from "../assets/twitter-logo.png";
import { NavLink } from "react-router";
import { useState } from "react";

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <>
      <header className="absolute top-0 left-0 w-full py-8 px-6 md:px-14 flex justify-between items-center z-20">
        <div className="flex items-center gap-2">
          <img src={FlexLogo} alt="Flex UI Logo" className="h-8 w-8 max-sm:h-6 max-sm:w-6"/>
          <span className="text-xl text-white font-bold max-sm:text-lg">Flex UI</span>
        </div>
        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center">
          <nav className="mr-8">
            <ul className="flex gap-8">
              <li>
                <NavLink
                  to="/"
                  className={({ isActive }) =>
                    `${isActive ? "text-purple-500" : "text-gray-400"}`
                  }
                >
                  Home
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/docs/getting-started/installation"
                  end
                  className={({ isActive }) =>
                    `${isActive ? "text-purple-500" : "text-gray-400"}`
                  }
                >
                  Docs
                </NavLink>
              </li>
              <li>
                <NavLink to="/docs/components/component-1" className={({ isActive }) =>
                    `${isActive ? "text-purple-500" : "text-gray-400"}`
                  }>
                  Components
                </NavLink>
              </li>
            </ul>
          </nav>
          <div className="flex gap-4">
            <a
              href="https://www.linkedin.com/in/Towfeeqkhan/"
              target="_blank"
              className="hover:opacity-80 transition-opacity"
            >
              <img src={LinkedinLogo} alt="LinkedIn" className="h-5 w-5" />
            </a>
            <a
              href="https://github.com/towfeeqkhan"
              target="_blank"
              className="hover:opacity-80 transition-opacity"
            >
              <img src={GithubLogo} alt="GitHub" className="h-5 w-5" />
            </a>
            <a
              href="https://x.com/Towfeeqkhan_7"
              target="_blank"
              className="hover:opacity-80 transition-opacity"
            >
              <img src={TwitterLogo} alt="Twitter" className="h-5 w-5" />
            </a>
          </div>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={toggleMenu}
          className="md:hidden text-white focus:outline-none"
          aria-label="Toggle menu"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            {isMenuOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </header>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden fixed top-0 left-0 w-full h-full bg-black bg-opacity-95 z-30 pt-24">
          {/* Close Button */}
          <button
            onClick={() => setIsMenuOpen(false)}
            className="absolute top-8 right-6 text-white hover:text-gray-300 transition-colors"
            aria-label="Close menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
          <div className="flex flex-col items-center space-y-8">
            <nav>
              <ul className="flex flex-col items-center gap-6">
                <li>
                  <NavLink
                    to="/"
                    onClick={() => setIsMenuOpen(false)}
                    className={({ isActive }) =>
                      `text-lg ${isActive ? "text-purple-500" : "text-gray-400"}`
                    }
                  >
                    Home
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    to="/docs/getting-started/installation"
                    end
                    onClick={() => setIsMenuOpen(false)}
                    className={({ isActive }) =>
                      `text-lg ${isActive ? "text-purple-500" : "text-gray-400"}`
                    }
                  >
                    Docs
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    to="/docs/components/component-1"
                    onClick={() => setIsMenuOpen(false)}
                    className={({ isActive }) =>
                      `text-lg ${isActive ? "text-purple-500" : "text-gray-400"}`
                    }
                  >
                    Components
                  </NavLink>
                </li>
              </ul>
            </nav>
            <div className="flex gap-6 mt-8">
              <a
                href="https://www.linkedin.com/in/Towfeeqkhan/"
                target="_blank"
                className="hover:opacity-80 transition-opacity"
              >
                <img src={LinkedinLogo} alt="LinkedIn" className="h-6 w-6" />
              </a>
              <a
                href="https://github.com/towfeeqkhan"
                target="_blank"
                className="hover:opacity-80 transition-opacity"
              >
                <img src={GithubLogo} alt="GitHub" className="h-6 w-6" />
              </a>
              <a
                href="https://x.com/Towfeeqkhan_7"
                target="_blank"
                className="hover:opacity-80 transition-opacity"
              >
                <img src={TwitterLogo} alt="Twitter" className="h-6 w-6" />
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Header;
