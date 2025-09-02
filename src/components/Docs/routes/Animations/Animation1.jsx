import { useState } from "react";
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { LogoLoop } from '../../../PreviewAnimation/LogoLoop';
import { SiReact, SiNextdotjs, SiTypescript, SiTailwindcss } from 'react-icons/si';

function Animation1() {
  const [copiedDependencies, setCopiedDependencies] = useState(false);
  const [copiedComponent, setCopiedComponent] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);
  
  const handleCopyDependencies = () => {
    navigator.clipboard.writeText('npm install');
    setCopiedDependencies(true);
    setTimeout(() => setCopiedDependencies(false), 2000);
  };
  
  const handleCopyComponent = () => {
    navigator.clipboard.writeText(`import LogoLoop from './LogoLoop'; 
import { SiReact, SiNextdotjs, SiTypescript, SiTailwindcss } from 'react-icons/si'; 
 
const techLogos = [ 
  { node: <SiReact />, title: "React", href: "https://react.dev" }, 
  { node: <SiNextdotjs />, title: "Next.js", href: "https://nextjs.org" }, 
  { node: <SiTypescript />, title: "TypeScript", href: "https://www.typescriptlang.org" }, 
  { node: <SiTailwindcss />, title: "Tailwind CSS", href: "https://tailwindcss.com" }, 
]; 
 
// Alternative with image sources 
const imageLogos = [ 
  { src: "/logos/company1.png", alt: "Company 1", href: "https://company1.com" }, 
  { src: "/logos/company2.png", alt: "Company 2", href: "https://company2.com" }, 
  { src: "/logos/company3.png", alt: "Company 3", href: "https://company3.com" }, 
]; 
 
function App() { 
  return ( 
    <div style={{ height: '200px', position: 'relative', overflow: 'hidden'}}> 
      <LogoLoop 
        logos={techLogos} 
        speed={120} 
        direction="left" 
        logoHeight={48} 
        gap={40} 
        pauseOnHover 
        scaleOnHover 
        fadeOut 
        fadeOutColor="#ffffff" 
        ariaLabel="Technology partners" 
      /> 
    </div> 
  ); 
}`);
    setCopiedComponent(true);
    setTimeout(() => setCopiedComponent(false), 2000);
  };

  const techLogos = [ 
    { node: <SiReact />, title: "React", href: "https://react.dev" }, 
    { node: <SiNextdotjs />, title: "Next.js", href: "https://nextjs.org" }, 
    { node: <SiTypescript />, title: "TypeScript", href: "https://www.typescriptlang.org" }, 
    { node: <SiTailwindcss />, title: "Tailwind CSS", href: "https://tailwindcss.com" }, 
  ];

  const handleCopyCode = () => {
    navigator.clipboard.writeText(`import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  memo
} from "react";

const ANIMATION_CONFIG = {
  SMOOTH_TAU: 0.25,
  MIN_COPIES: 2,
  COPY_HEADROOM: 2,
};

const toCssLength = (value) =>
  typeof value === "number" ? \`\${value}px\` : (value ?? undefined);

const cx = (...parts) =>
  parts.filter(Boolean).join(" ");

const useResizeObserver = (
  callback,
  elements,
  dependencies
) => {
  useEffect(() => {
    if (!window.ResizeObserver) {
      const handleResize = () => callback();
      window.addEventListener("resize", handleResize);
      callback();
      return () => window.removeEventListener("resize", handleResize);
    }

    const observers = elements.map((ref) => {
      if (!ref.current) return null;
      const observer = new ResizeObserver(callback);
      observer.observe(ref.current);
      return observer;
    });

    callback();

    return () => {
      observers.forEach((observer) => observer?.disconnect());
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, dependencies);
};

// More code here...

export const LogoLoop = memo(
  ({
    logos,
    speed = 120,
    direction = "left",
    width = "100%",
    logoHeight = 28,
    gap = 32,
    pauseOnHover = true,
    fadeOut = false,
    fadeOutColor,
    scaleOnHover = false,
    ariaLabel = "Partner logos",
    className,
    style,
  }) => {
    // Component implementation
    // ...

    return (
      <div
        ref={containerRef}
        className={rootClasses}
        style={{ width: toCssLength(width), ...cssVariables, ...style }}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        aria-label={ariaLabel}
      >
        {/* Component rendering */}
      </div>
    );
  }
);`);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  return (
    <div className="max-w-3xl ml-8">
      <h1 className="text-4xl font-bold mb-4 text-foreground">Logo Loop</h1>
      <p className="text-lg text-gray-300 mb-6">A smooth, customizable logo carousel component for showcasing partners, technologies, or brands.</p>
      
      {/* Box to show component preview */}
      <div className="mb-8 p-6 rounded-lg bg-gray-900 border border-gray-800">
        <h3 className="text-xl font-semibold mb-3 text-foreground">Component Preview</h3>
        <p className="text-gray-300 mb-4">This is how the component looks when rendered:</p>
        <div className="flex justify-center bg-black p-6 rounded-lg" style={{height: '200px', position: 'relative', overflow: 'hidden'}}>
          <LogoLoop 
            logos={techLogos} 
            speed={120} 
            direction="left" 
            logoHeight={48} 
            gap={40} 
            pauseOnHover 
            scaleOnHover 
            fadeOut 
            fadeOutColor="#000000" 
            ariaLabel="Technology partners" 
          />
        </div>
      </div>
      
      {/* Installation */}
      <div className="mb-8 p-6 rounded-lg bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-semibold mb-3 text-foreground">Installation</h2>
        <p className="text-gray-300 mb-4">No additional dependencies required for this component.</p>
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
            npm install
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
            {`import LogoLoop from './LogoLoop'; 
import { SiReact, SiNextdotjs, SiTypescript, SiTailwindcss } from 'react-icons/si'; 
 
const techLogos = [ 
  { node: <SiReact />, title: "React", href: "https://react.dev" }, 
  { node: <SiNextdotjs />, title: "Next.js", href: "https://nextjs.org" }, 
  { node: <SiTypescript />, title: "TypeScript", href: "https://www.typescriptlang.org" }, 
  { node: <SiTailwindcss />, title: "Tailwind CSS", href: "https://tailwindcss.com" }, 
]; 
 
// Alternative with image sources 
const imageLogos = [ 
  { src: "/logos/company1.png", alt: "Company 1", href: "https://company1.com" }, 
  { src: "/logos/company2.png", alt: "Company 2", href: "https://company2.com" }, 
  { src: "/logos/company3.png", alt: "Company 3", href: "https://company3.com" }, 
]; 
 
function App() { 
  return ( 
    <div style={{ height: '200px', position: 'relative', overflow: 'hidden'}}> 
      <LogoLoop 
        logos={techLogos} 
        speed={120} 
        direction="left" 
        logoHeight={48} 
        gap={40} 
        pauseOnHover 
        scaleOnHover 
        fadeOut 
        fadeOutColor="#ffffff" 
        ariaLabel="Technology partners" 
      /> 
    </div> 
  ); 
}`}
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
      
      {/* Component Code */}
      <div className="mb-8 p-6 rounded-lg bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-semibold mb-3 text-foreground">Component Code</h2>
        <p className="text-gray-300 mb-4">Here's the implementation of the LogoLoop component:</p>
        <div className="relative">
          <SyntaxHighlighter 
            language="jsx"
            style={vscDarkPlus}
            className="rounded-md overflow-x-auto border border-gray-700"
            customStyle={{
              padding: '1rem',
              borderRadius: '0.375rem',
              backgroundColor: 'var(--color-gray-900)',
              marginBottom: 0,
              maxHeight: '400px'
            }}
          >
            {`import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  memo
} from "react";

const ANIMATION_CONFIG = {
  SMOOTH_TAU: 0.25,
  MIN_COPIES: 2,
  COPY_HEADROOM: 2,
};

const toCssLength = (value) =>
  typeof value === "number" ? \`\${value}px\` : (value ?? undefined);

const cx = (...parts) =>
  parts.filter(Boolean).join(" ");

const useResizeObserver = (
  callback,
  elements,
  dependencies
) => {
  useEffect(() => {
    if (!window.ResizeObserver) {
      const handleResize = () => callback();
      window.addEventListener("resize", handleResize);
      callback();
      return () => window.removeEventListener("resize", handleResize);
    }

    const observers = elements.map((ref) => {
      if (!ref.current) return null;
      const observer = new ResizeObserver(callback);
      observer.observe(ref.current);
      return observer;
    });

    callback();

    return () => {
      observers.forEach((observer) => observer?.disconnect());
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, dependencies);
};

// More code here...

export const LogoLoop = memo(
  ({
    logos,
    speed = 120,
    direction = "left",
    width = "100%",
    logoHeight = 28,
    gap = 32,
    pauseOnHover = true,
    fadeOut = false,
    fadeOutColor,
    scaleOnHover = false,
    ariaLabel = "Partner logos",
    className,
    style,
  }) => {
    // Component implementation
    // ...

    return (
      <div
        ref={containerRef}
        className={rootClasses}
        style={{ width: toCssLength(width), ...cssVariables, ...style }}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        aria-label={ariaLabel}
      >
        {/* Component rendering */}
      </div>
    );
  }
);`}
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
      
      {/* Props */}
      <div className="mb-8 p-6 rounded-lg bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-semibold mb-3 text-foreground">Props</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left text-gray-300">
            <thead className="text-xs uppercase bg-gray-800 text-gray-400">
              <tr>
                <th scope="col" className="px-6 py-3">Prop</th>
                <th scope="col" className="px-6 py-3">Type</th>
                <th scope="col" className="px-6 py-3">Default</th>
                <th scope="col" className="px-6 py-3">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-800">
                <td className="px-6 py-4 font-medium">logos</td>
                <td className="px-6 py-4">array</td>
                <td className="px-6 py-4">required</td>
                <td className="px-6 py-4">Array of logo objects with either node or src properties</td>
              </tr>
              <tr className="border-b border-gray-800">
                <td className="px-6 py-4 font-medium">speed</td>
                <td className="px-6 py-4">number</td>
                <td className="px-6 py-4">120</td>
                <td className="px-6 py-4">Animation speed in pixels per second</td>
              </tr>
              <tr className="border-b border-gray-800">
                <td className="px-6 py-4 font-medium">direction</td>
                <td className="px-6 py-4">string</td>
                <td className="px-6 py-4">'left'</td>
                <td className="px-6 py-4">Animation direction ('left' or 'right')</td>
              </tr>
              <tr className="border-b border-gray-800">
                <td className="px-6 py-4 font-medium">logoHeight</td>
                <td className="px-6 py-4">number</td>
                <td className="px-6 py-4">28</td>
                <td className="px-6 py-4">Height of each logo in pixels</td>
              </tr>
              <tr className="border-b border-gray-800">
                <td className="px-6 py-4 font-medium">gap</td>
                <td className="px-6 py-4">number</td>
                <td className="px-6 py-4">32</td>
                <td className="px-6 py-4">Gap between logos in pixels</td>
              </tr>
              <tr className="border-b border-gray-800">
                <td className="px-6 py-4 font-medium">pauseOnHover</td>
                <td className="px-6 py-4">boolean</td>
                <td className="px-6 py-4">true</td>
                <td className="px-6 py-4">Whether to pause animation on hover</td>
              </tr>
              <tr className="border-b border-gray-800">
                <td className="px-6 py-4 font-medium">scaleOnHover</td>
                <td className="px-6 py-4">boolean</td>
                <td className="px-6 py-4">false</td>
                <td className="px-6 py-4">Whether to scale logos on hover</td>
              </tr>
              <tr className="border-b border-gray-800">
                <td className="px-6 py-4 font-medium">fadeOut</td>
                <td className="px-6 py-4">boolean</td>
                <td className="px-6 py-4">false</td>
                <td className="px-6 py-4">Whether to fade out logos at the edges</td>
              </tr>
              <tr className="border-b border-gray-800">
                <td className="px-6 py-4 font-medium">fadeOutColor</td>
                <td className="px-6 py-4">string</td>
                <td className="px-6 py-4">undefined</td>
                <td className="px-6 py-4">Background color for fade effect</td>
              </tr>
              <tr className="border-b border-gray-800">
                <td className="px-6 py-4 font-medium">ariaLabel</td>
                <td className="px-6 py-4">string</td>
                <td className="px-6 py-4">'Partner logos'</td>
                <td className="px-6 py-4">Accessibility label for the component</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Animation1;