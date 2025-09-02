import { useState } from "react";
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { PillNav } from '../../../PreviewComponents';
import './Component3.css';
import FlexIcon from "../../../.././assets/Flexui-logo.png"

function Component3() {
  const [copiedDependencies, setCopiedDependencies] = useState(false);
  const [copiedComponent, setCopiedComponent] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);
  
  const handleCopyDependencies = () => {
    navigator.clipboard.writeText('npm install gsap react-router-dom');
    setCopiedDependencies(true);
    setTimeout(() => setCopiedDependencies(false), 2000);
  };

  const handleCopyComponent = () => {
    navigator.clipboard.writeText(`import PillNav from './PillNav';
import logo from '/path/to/logo.svg';

<PillNav 
  logo={logo} 
  logoAlt="Company Logo" 
  items={[ 
    { label: 'Home', href: '/' }, 
    { label: 'About', href: '/about' }, 
    { label: 'Services', href: '/services' }, 
    { label: 'Contact', href: '/contact' } 
  ]} 
  activeHref="/" 
  className="custom-nav" 
  ease="power2.easeOut" 
  baseColor="#000000" 
  pillColor="#ffffff" 
  hoveredPillTextColor="#ffffff" 
  pillTextColor="#000000" 
/>`);
    setCopiedComponent(true);
    setTimeout(() => setCopiedComponent(false), 2000);
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(`import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { gsap } from "gsap";

const PillNav = ({
  logo,
  logoAlt = "Logo",
  items,
  activeHref,
  className = "",
  ease = "power3.easeOut",
  baseColor = "#fff",
  pillColor = "#060010",
  hoveredPillTextColor = "#060010",
  pillTextColor,
  onMobileMenuClick,
  initialLoadAnimation = true,
}) => {
  const resolvedPillTextColor = pillTextColor ?? baseColor;
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const circleRefs = useRef([]);
  const tlRefs = useRef([]);
  const activeTweenRefs = useRef([]);
  const logoImgRef = useRef(null);
  const logoTweenRef = useRef(null);
  const hamburgerRef = useRef(null);
  const mobileMenuRef = useRef(null);
  const navItemsRef = useRef(null);
  const logoRef = useRef(null);

  const handleMouseEnter = (index) => {
    // Implementation details
  };

  const handleMouseLeave = (index) => {
    // Implementation details
  };

  const handleClick = (index) => {
    // Implementation details
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
    if (onMobileMenuClick) onMobileMenuClick(!isMobileMenuOpen);
  };

  // Component implementation...
  
  return (
    <nav
      className={\`pill-nav relative flex items-center justify-between py-4 px-6 \${className}\`}
      style={{ color: baseColor }}
    >
      {logo && (
        <div className="flex-shrink-0 mr-8" ref={logoRef}>
          <img
            ref={logoImgRef}
            src={logo}
            alt={logoAlt}
            className="h-8 w-auto"
          />
        </div>
      )}

      <div
        ref={navItemsRef}
        className="hidden md:flex items-center space-x-6 text-sm font-medium"
      >
        {items.map((item, i) => (
          <div
            key={i}
            className="pill-container relative"
            onMouseEnter={() => handleMouseEnter(i)}
            onMouseLeave={() => handleMouseLeave(i)}
            onClick={() => handleClick(i)}
          >
            <div
              className={\`pill relative px-4 py-2 rounded-full overflow-hidden \${activeHref === item.href ? "active" : ""}\`}
            >
              <div
                className="pill-bg absolute inset-0 rounded-full"
                style={{ backgroundColor: pillColor }}
                ref={(el) => (circleRefs.current[i] = el)}
              ></div>
              <div
                className="pill-label relative z-10 transition-colors duration-300"
                style={{
                  color:
                    activeHref === item.href
                      ? hoveredPillTextColor
                      : baseColor,
                }}
              >
                {item.label}
              </div>
              <div
                className="pill-label-hover absolute z-10 whitespace-nowrap"
                style={{ color: hoveredPillTextColor }}
              >
                {item.label}
              </div>
            </div>
            {item.href && (
              <Link
                to={item.href}
                className="absolute inset-0 z-20"
                aria-label={item.label}
              />
            )}
          </div>
        ))}
      </div>

      <button
        ref={hamburgerRef}
        className="md:hidden flex flex-col justify-center items-center w-8 h-8"
        onClick={toggleMobileMenu}
        aria-label="Toggle menu"
      >
        <span
          className={\`block w-6 h-0.5 mb-1.5 transition-transform duration-300 \${isMobileMenuOpen ? "rotate-45 translate-y-2" : ""}\`}
          style={{ backgroundColor: baseColor }}
        ></span>
        <span
          className={\`block w-6 h-0.5 mb-1.5 transition-opacity duration-300 \${isMobileMenuOpen ? "opacity-0" : ""}\`}
          style={{ backgroundColor: baseColor }}
        ></span>
        <span
          className={\`block w-6 h-0.5 transition-transform duration-300 \${isMobileMenuOpen ? "-rotate-45 -translate-y-2" : ""}\`}
          style={{ backgroundColor: baseColor }}
        ></span>
      </button>

      <div
        ref={mobileMenuRef}
        className={\`md:hidden absolute top-full left-0 right-0 bg-black bg-opacity-90 overflow-hidden transition-all duration-300 \${isMobileMenuOpen ? "max-h-96 py-4" : "max-h-0 py-0"}\`}
      >
        <div className="px-6 space-y-4">
          {items.map((item, i) => (
            <div key={i} className="block">
              {item.href ? (
                <Link
                  to={item.href}
                  className={\`block py-2 \${activeHref === item.href ? "font-bold" : ""}\`}
                  style={{ color: baseColor }}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ) : (
                <span
                  className="block py-2"
                  style={{ color: baseColor }}
                  onClick={() => {
                    if (item.onClick) item.onClick();
                    setIsMobileMenuOpen(false);
                  }}
                >
                  {item.label}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default PillNav;`);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  return (
    <div className="max-w-3xl ml-8">
      <h1 className="text-4xl font-bold mb-4 text-foreground">Pill Nav</h1>
      <p className="text-lg text-gray-300 mb-6">A stylish navigation component with pill-shaped animated buttons.</p>
      
      {/* Box to show component preview */}
      <div className="mb-8 p-6 rounded-lg bg-gray-900 border border-gray-800">
        <h3 className="text-xl font-semibold mb-3 text-foreground">Component Preview</h3>
        <p className="text-gray-300 mb-4">This is how the component looks when rendered:</p>
        <div className="bg-black p-6 rounded-lg component-preview-container" style={{ height: '100px', maxHeight: '100px' }}>
          <div className="pill-nav">
            <PillNav 
              logo={FlexIcon}
              logoAlt="Company Logo" 
              items={[ 
                { label: 'Home', href: '#' }, 
                { label: 'About', href: '#about' }, 
                { label: 'Services', href: '#services' }, 
                { label: 'Contact', href: '#contact' } 
              ]} 
              activeHref="" 
              className="w-full" 
              baseColor="#000000" 
              pillColor="#ffffff" 
              hoveredPillTextColor="#ffffff" 
              pillTextColor="#000000" 
            />
          </div>
        </div>
      </div>
      
      {/* Installation */}
      <div className="mb-8 p-6 rounded-lg bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-semibold mb-3 text-foreground">Installation</h2>
        <p className="text-gray-300 mb-4">Install the required dependencies:</p>
        <div className="relative">
          <SyntaxHighlighter 
            language="bash"
            style={vscDarkPlus}
            className="rounded-md overflow-x-auto border border-gray-700"
            customStyle={{
              padding: '1rem',
              borderRadius: '0.375rem',
              backgroundColor: 'var(--color-gray-900)',
              marginBottom: 0
            }}
          >
            {`npm install gsap`}
          </SyntaxHighlighter>
          <div className="absolute top-2 right-2">
            {copiedDependencies ? (
              <div className="bg-purple-600 text-white text-xs px-2 py-1 rounded-md">
                Copied!
              </div>
            ) : (
              <button 
                className="p-1.5 rounded-md bg-gray-800 hover:bg-gray-700 transition-colors"
                onClick={handleCopyDependencies}
                aria-label="Copy to clipboard"
              >
                <svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-gray-300">
                  <path d="M5 2V1H10V2H5ZM4.75 0C4.33579 0 4 0.335786 4 0.75V1H3.5C2.67157 1 2 1.67157 2 2.5V12.5C2 13.3284 2.67157 14 3.5 14H11.5C12.3284 14 13 13.3284 13 12.5V2.5C13 1.67157 12.3284 1 11.5 1H11V0.75C11 0.335786 10.6642 0 10.25 0H4.75ZM11 2V2.25C11 2.66421 10.6642 3 10.25 3H4.75C4.33579 3 4 2.66421 4 2.25V2H3.5C3.22386 2 3 2.22386 3 2.5V12.5C3 12.7761 3.22386 13 3.5 13H11.5C11.7761 13 12 12.7761 12 12.5V2.5C12 2.22386 11.7761 2 11.5 2H11Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd"></path>
                </svg>
              </button>
            )}
          </div>
        </div>
      </div>
      
      {/* Usage */}
      <div className="mb-8 p-6 rounded-lg bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-semibold mb-3 text-foreground">Usage</h2>
        <p className="text-gray-300 mb-4">Import and use the component:</p>
        <div className="relative">
          <SyntaxHighlighter 
            language="jsx"
            style={vscDarkPlus}
            className="rounded-md overflow-x-auto border border-gray-700"
            customStyle={{
              padding: '1rem',
              borderRadius: '0.375rem',
              backgroundColor: 'var(--color-gray-900)',
              marginBottom: 0
            }}
          >
            {`import PillNav from './PillNav';
import logo from '/path/to/logo.svg';

<PillNav 
  logo={logo} 
  logoAlt="Company Logo" 
  items={[ 
    { label: 'Home', href: '/' }, 
    { label: 'About', href: '/about' }, 
    { label: 'Services', href: '/services' }, 
    { label: 'Contact', href: '/contact' } 
  ]} 
  activeHref="/" 
  className="custom-nav" 
  ease="power2.easeOut" 
  baseColor="#000000" 
  pillColor="#ffffff" 
  hoveredPillTextColor="#ffffff" 
  pillTextColor="#000000" 
/>`}
          </SyntaxHighlighter>
          <div className="absolute top-2 right-2">
            {copiedComponent ? (
              <div className="bg-purple-600 text-white text-xs px-2 py-1 rounded-md">
                Copied!
              </div>
            ) : (
              <button 
                className="p-1.5 rounded-md bg-gray-800 hover:bg-gray-700 transition-colors"
                onClick={handleCopyComponent}
                aria-label="Copy to clipboard"
              >
                <svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-gray-300">
                  <path d="M5 2V1H10V2H5ZM4.75 0C4.33579 0 4 0.335786 4 0.75V1H3.5C2.67157 1 2 1.67157 2 2.5V12.5C2 13.3284 2.67157 14 3.5 14H11.5C12.3284 14 13 13.3284 13 12.5V2.5C13 1.67157 12.3284 1 11.5 1H11V0.75C11 0.335786 10.6642 0 10.25 0H4.75ZM11 2V2.25C11 2.66421 10.6642 3 10.25 3H4.75C4.33579 3 4 2.66421 4 2.25V2H3.5C3.22386 2 3 2.22386 3 2.5V12.5C3 12.7761 3.22386 13 3.5 13H11.5C11.7761 13 12 12.7761 12 12.5V2.5C12 2.22386 11.7761 2 11.5 2H11Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd"></path>
                </svg>
              </button>
            )}
          </div>
        </div>
      </div>
      
      {/* Code */}
      <div className="mb-8 p-6 rounded-lg bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-semibold mb-3 text-foreground">Code</h2>
        <p className="text-gray-300 mb-4">Full component implementation:</p>
        <div className="relative">
          <SyntaxHighlighter 
            language="jsx"
            style={vscDarkPlus}
            className="rounded-md overflow-x-auto border border-gray-700"
            customStyle={{
              padding: '1rem',
              borderRadius: '0.375rem',
              backgroundColor: 'var(--color-gray-900)',
              marginBottom: 0
            }}
          >
            {`import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { gsap } from "gsap";

const PillNav = ({
  logo,
  logoAlt = "Logo",
  items,
  activeHref,
  className = "",
  ease = "power3.easeOut",
  baseColor = "#fff",
  pillColor = "#060010",
  hoveredPillTextColor = "#060010",
  pillTextColor,
  onMobileMenuClick,
  initialLoadAnimation = true,
}) => {
  const resolvedPillTextColor = pillTextColor ?? baseColor;
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const circleRefs = useRef([]);
  const tlRefs = useRef([]);
  const activeTweenRefs = useRef([]);
  const logoImgRef = useRef(null);
  const logoTweenRef = useRef(null);
  const hamburgerRef = useRef(null);
  const mobileMenuRef = useRef(null);
  const navItemsRef = useRef(null);
  const logoRef = useRef(null);

  // Component implementation...
  
  return (
    <nav
      className={\`pill-nav relative flex items-center justify-between py-4 px-6 \${className}\`}
      style={{ color: baseColor }}
    >
      {logo && (
        <div className="flex-shrink-0 mr-8" ref={logoRef}>
          <img
            ref={logoImgRef}
            src={logo}
            alt={logoAlt}
            className="h-8 w-auto"
          />
        </div>
      )}

      <div
        ref={navItemsRef}
        className="hidden md:flex items-center space-x-6 text-sm font-medium"
      >
        {items.map((item, i) => (
          <div
            key={i}
            className="pill-container relative"
            onMouseEnter={() => handleMouseEnter(i)}
            onMouseLeave={() => handleMouseLeave(i)}
            onClick={() => handleClick(i)}
          >
            <div
              className={\`pill relative px-4 py-2 rounded-full overflow-hidden \${activeHref === item.href ? "active" : ""}\`}
            >
              <div
                className="pill-bg absolute inset-0 rounded-full"
                style={{ backgroundColor: pillColor }}
                ref={(el) => (circleRefs.current[i] = el)}
              ></div>
              <div
                className="pill-label relative z-10 transition-colors duration-300"
                style={{
                  color:
                    activeHref === item.href
                      ? hoveredPillTextColor
                      : baseColor,
                }}
              >
                {item.label}
              </div>
              <div
                className="pill-label-hover absolute z-10 whitespace-nowrap"
                style={{ color: hoveredPillTextColor }}
              >
                {item.label}
              </div>
            </div>
            {item.href && (
              <Link
                to={item.href}
                className="absolute inset-0 z-20"
                aria-label={item.label}
              />
            )}
          </div>
        ))}
      </div>

      <button
        ref={hamburgerRef}
        className="md:hidden flex flex-col justify-center items-center w-8 h-8"
        onClick={toggleMobileMenu}
        aria-label="Toggle menu"
      >
        <span
          className={\`block w-6 h-0.5 mb-1.5 transition-transform duration-300 \${isMobileMenuOpen ? "rotate-45 translate-y-2" : ""}\`}
          style={{ backgroundColor: baseColor }}
        ></span>
        <span
          className={\`block w-6 h-0.5 mb-1.5 transition-opacity duration-300 \${isMobileMenuOpen ? "opacity-0" : ""}\`}
          style={{ backgroundColor: baseColor }}
        ></span>
        <span
          className={\`block w-6 h-0.5 transition-transform duration-300 \${isMobileMenuOpen ? "-rotate-45 -translate-y-2" : ""}\`}
          style={{ backgroundColor: baseColor }}
        ></span>
      </button>

      <div
        ref={mobileMenuRef}
        className={\`md:hidden absolute top-full left-0 right-0 bg-black bg-opacity-90 overflow-hidden transition-all duration-300 \${isMobileMenuOpen ? "max-h-96 py-4" : "max-h-0 py-0"}\`}
      >
        <div className="px-6 space-y-4">
          {items.map((item, i) => (
            <div key={i} className="block">
              {item.href ? (
                <Link
                  to={item.href}
                  className={\`block py-2 \${activeHref === item.href ? "font-bold" : ""}\`}
                  style={{ color: baseColor }}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ) : (
                <span
                  className="block py-2"
                  style={{ color: baseColor }}
                  onClick={() => {
                    if (item.onClick) item.onClick();
                    setIsMobileMenuOpen(false);
                  }}
                >
                  {item.label}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default PillNav;`}
          </SyntaxHighlighter>
          <div className="absolute top-2 right-2">
            {copiedCode ? (
              <div className="bg-purple-600 text-white text-xs px-2 py-1 rounded-md">
                Copied!
              </div>
            ) : (
              <button 
                className="p-1.5 rounded-md bg-gray-800 hover:bg-gray-700 transition-colors"
                onClick={handleCopyCode}
                aria-label="Copy to clipboard"
              >
                <svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-gray-300">
                  <path d="M5 2V1H10V2H5ZM4.75 0C4.33579 0 4 0.335786 4 0.75V1H3.5C2.67157 1 2 1.67157 2 2.5V12.5C2 13.3284 2.67157 14 3.5 14H11.5C12.3284 14 13 13.3284 13 12.5V2.5C13 1.67157 12.3284 1 11.5 1H11V0.75C11 0.335786 10.6642 0 10.25 0H4.75ZM11 2V2.25C11 2.66421 10.6642 3 10.25 3H4.75C4.33579 3 4 2.66421 4 2.25V2H3.5C3.22386 2 3 2.22386 3 2.5V12.5C3 12.7761 3.22386 13 3.5 13H11.5C11.7761 13 12 12.7761 12 12.5V2.5C12 2.22386 11.7761 2 11.5 2H11Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd"></path>
                </svg>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Component3;