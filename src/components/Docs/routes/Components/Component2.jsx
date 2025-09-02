import { useState } from "react";
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { InfiniteScroll } from '../../../PreviewComponents';

function Component2() {
  const [copiedDependencies, setCopiedDependencies] = useState(false);
  const [copiedComponent, setCopiedComponent] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);
  
  const handleCopyDependencies = () => {
    navigator.clipboard.writeText('npm install gsap');
    setCopiedDependencies(true);
    setTimeout(() => setCopiedDependencies(false), 2000);
  };
  
  const handleCopyComponent = () => {
    navigator.clipboard.writeText(`import { InfiniteScroll } from '../components/PreviewComponents';

// Keep the items array small for better performance
const items = [ 
  { content: "Text Item 1" }, 
  { content: <p>Paragraph Item 2</p> }, 
  { content: "Text Item 3" }, 
  { content: <p>Paragraph Item 4</p> }, 
  { content: "Text Item 5" }, 
  { content: <p>Paragraph Item 6</p> }
]; 
  
<div style={{height: '500px', position: 'relative'}}> 
  <InfiniteScroll 
    items={items} 
    isTilted={true} 
    tiltDirection='left' 
    autoplay={true} 
    autoplaySpeed={0.05} // Lower speed for smoother animation
    autoplayDirection="down" 
    pauseOnHover={true} 
  /> 
</div>`);
    setCopiedComponent(true);
    setTimeout(() => setCopiedComponent(false), 2000);
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(`import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { Observer } from "gsap/Observer";

gsap.registerPlugin(Observer);

export default function InfiniteScroll({
  width = "30rem",
  maxHeight = "100%",
  negativeMargin = "-0.5em",
  items = [],
  itemMinHeight = 150,
  isTilted = false,
  tiltDirection = "left",
  autoplay = false,
  autoplaySpeed = 0.5,
  autoplayDirection = "down",
  pauseOnHover = false,
}) {
  const wrapperRef = useRef(null);
  const containerRef = useRef(null);

  const getTiltTransform = () => {
    if (!isTilted) return "none";
    return tiltDirection === "left"
      ? "rotateX(20deg) rotateZ(-20deg) skewX(20deg)"
      : "rotateX(20deg) rotateZ(20deg) skewX(-20deg)";
  };

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    if (items.length === 0) return;

    const divItems = gsap.utils.toArray(container.children);
    if (!divItems.length) return;

    const firstItem = divItems[0];
    const itemStyle = getComputedStyle(firstItem);
    const itemHeight = firstItem.offsetHeight;
    const itemMarginTop = parseFloat(itemStyle.marginTop) || 0;
    const totalItemHeight = itemHeight + itemMarginTop;
    const totalHeight =
      itemHeight * items.length + itemMarginTop * (items.length - 1);

    const wrapFn = gsap.utils.wrap(-totalHeight, totalHeight);

    divItems.forEach((child, i) => {
      const y = i * totalItemHeight;
      gsap.set(child, { y });
    });

    const observer = Observer.create({
      target: container,
      type: "wheel,touch,pointer",
      preventDefault: true,
      onPress: ({ target }) => {
        target.style.cursor = "grabbing";
      },
      onRelease: ({ target }) => {
        target.style.cursor = "grab";
      },
      onChange: ({ deltaY, isDragging, event }) => {
        const d = event.type === "wheel" ? -deltaY : deltaY;
        const distance = isDragging ? d * 5 : d * 10;
        divItems.forEach((child) => {
          gsap.to(child, {
            duration: 0.5,
            ease: "expo.out",
            y: \`+=$\{distance}\`,
            modifiers: {
              y: gsap.utils.unitize(wrapFn),
            },
          });
        });
      },
    });

    let rafId;
    if (autoplay) {
      const directionFactor = autoplayDirection === "down" ? 1 : -1;
      const speedPerFrame = autoplaySpeed * directionFactor;

      const tick = () => {
        divItems.forEach((child) => {
          gsap.set(child, {
            y: \`+=$\{speedPerFrame}\`,
            modifiers: {
              y: gsap.utils.unitize(wrapFn),
            },
          });
        });
        rafId = requestAnimationFrame(tick);
      };

      rafId = requestAnimationFrame(tick);

      if (pauseOnHover) {
        const stopTicker = () => rafId && cancelAnimationFrame(rafId);
        const startTicker = () => (rafId = requestAnimationFrame(tick));

        container.addEventListener("mouseenter", stopTicker);
        container.addEventListener("mouseleave", startTicker);

        return () => {
          container.removeEventListener("mouseenter", stopTicker);
          container.removeEventListener("mouseleave", startTicker);
          rafId && cancelAnimationFrame(rafId);
          observer.kill();
        };
      }

      return () => {
        rafId && cancelAnimationFrame(rafId);
        observer.kill();
      };
    }

    return () => {
      observer.kill();
    };
  }, [items, autoplay, autoplayDirection, autoplaySpeed, pauseOnHover]);

  return (
    <div
      ref={wrapperRef}
      style={{
        width,
        maxHeight,
        overflow: "hidden",
        position: "relative",
        transform: getTiltTransform(),
        transformStyle: "preserve-3d",
        perspective: "1000px",
      }}
    >
      <div
        ref={containerRef}
        style={{
          position: "relative",
          cursor: "grab",
          marginTop: negativeMargin,
          marginBottom: negativeMargin,
        }}
      >
        {items.map((item, index) => (
          <div
            key={index}
            style={{
              minHeight: itemMinHeight,
              padding: "1rem",
              background: "#111",
              color: "#fff",
              borderRadius: "0.5rem",
              marginBottom: "1rem",
              boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
              position: "relative",
            }}
          >
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}`);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  return (
    <div className="max-w-3xl ml-8">
      <h1 className="text-4xl font-bold mb-4 text-foreground">Infinite Scroll</h1>
      <p className="text-lg text-gray-300 mb-6">A smooth infinite scrolling component with tilt effects, autoplay, and interactive controls.</p>
      
      {/* Box to show component preview */}
      <div className="mb-8 p-6 rounded-lg bg-gray-900 border border-gray-800">
        <h3 className="text-xl font-semibold mb-3 text-foreground">Component Preview</h3>
        <p className="text-gray-300 mb-4">This is how the component looks when rendered:</p>
        <div className="flex justify-center bg-black p-6 rounded-lg" style={{height: '500px'}}>
        <InfiniteScroll 
          items={[
            { content: "Text Item 1" }, 
            { content: <p>Paragraph Item 2</p> }, 
            { content: "Text Item 3" }, 
            { content: <p>Paragraph Item 4</p> }, 
            { content: "Text Item 5" }, 
            { content: <p>Paragraph Item 6</p> }
          ]}
          width="30rem"
          itemMinHeight={150}
          isTilted={true}
          tiltDirection="left"
          autoplay={true}
          autoplaySpeed={1}
          autoplayDirection="down"
          pauseOnHover={true}
         />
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
            npm install gsap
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
            {`import { InfiniteScroll } from '../components/PreviewComponents';

const items = [ 
  { content: "Text Item 1" }, 
  { content: <p>Paragraph Item 2</p> }, 
  { content: "Text Item 3" }, 
  { content: <p>Paragraph Item 4</p> }, 
  { content: "Text Item 5" }, 
  { content: <p>Paragraph Item 6</p> }, 
  { content: "Text Item 7" }, 
  { content: <p>Paragraph Item 8</p> }, 
  { content: "Text Item 9" }, 
  { content: <p>Paragraph Item 10</p> }, 
  { content: "Text Item 11" }, 
  { content: <p>Paragraph Item 12</p> }, 
  { content: "Text Item 13" }, 
  { content: <p>Paragraph Item 14</p> }, 
]; 
  
<div style={{height: '500px', position: 'relative'}}> 
  <InfiniteScroll 
    items={items} 
    isTilted={true} 
    tiltDirection='left' 
    autoplay={true} 
    autoplaySpeed={0.1} 
    autoplayDirection="down" 
    pauseOnHover={true} 
  /> 
</div>`}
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
        <p className="text-gray-300 mb-4">Full source code of the component:</p>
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
            {`import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { Observer } from "gsap/Observer";

gsap.registerPlugin(Observer);

export default function InfiniteScroll({
  width = "30rem",
  maxHeight = "100%",
  negativeMargin = "-0.5em",
  items = [],
  itemMinHeight = 150,
  isTilted = false,
  tiltDirection = "left",
  autoplay = false,
  autoplaySpeed = 0.5,
  autoplayDirection = "down",
  pauseOnHover = false,
}) {
  const wrapperRef = useRef(null);
  const containerRef = useRef(null);

  const getTiltTransform = () => {
    if (!isTilted) return "none";
    return tiltDirection === "left"
      ? "rotateX(20deg) rotateZ(-20deg) skewX(20deg)"
      : "rotateX(20deg) rotateZ(20deg) skewX(-20deg)";
  };

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    if (items.length === 0) return;

    const divItems = gsap.utils.toArray(container.children);
    if (!divItems.length) return;

    const firstItem = divItems[0];
    const itemStyle = getComputedStyle(firstItem);
    const itemHeight = firstItem.offsetHeight;
    const itemMarginTop = parseFloat(itemStyle.marginTop) || 0;
    const totalItemHeight = itemHeight + itemMarginTop;
    const totalHeight =
      itemHeight * items.length + itemMarginTop * (items.length - 1);

    const wrapFn = gsap.utils.wrap(-totalHeight, totalHeight);

    divItems.forEach((child, i) => {
      const y = i * totalItemHeight;
      gsap.set(child, { y });
    });

    const observer = Observer.create({
      target: container,
      type: "wheel,touch,pointer",
      preventDefault: true,
      onPress: ({ target }) => {
        target.style.cursor = "grabbing";
      },
      onRelease: ({ target }) => {
        target.style.cursor = "grab";
      },
      onChange: ({ deltaY, isDragging, event }) => {
        const d = event.type === "wheel" ? -deltaY : deltaY;
        const distance = isDragging ? d * 5 : d * 10;
        divItems.forEach((child) => {
          gsap.to(child, {
            duration: 0.5,
            ease: "expo.out",
            y: \`+=$\{distance}\`,
            modifiers: {
              y: gsap.utils.unitize(wrapFn),
            },
          });
        });
      },
    });

    let rafId;
    if (autoplay) {
      const directionFactor = autoplayDirection === "down" ? 1 : -1;
      const speedPerFrame = autoplaySpeed * directionFactor;

      const tick = () => {
        divItems.forEach((child) => {
          gsap.set(child, {
            y: \`+=$\{speedPerFrame}\`,
            modifiers: {
              y: gsap.utils.unitize(wrapFn),
            },
          });
        });
        rafId = requestAnimationFrame(tick);
      };

      rafId = requestAnimationFrame(tick);

      if (pauseOnHover) {
        const stopTicker = () => rafId && cancelAnimationFrame(rafId);
        const startTicker = () => (rafId = requestAnimationFrame(tick));

        container.addEventListener("mouseenter", stopTicker);
        container.addEventListener("mouseleave", startTicker);

        return () => {
          container.removeEventListener("mouseenter", stopTicker);
          container.removeEventListener("mouseleave", startTicker);
          rafId && cancelAnimationFrame(rafId);
          observer.kill();
        };
      }

      return () => {
        rafId && cancelAnimationFrame(rafId);
        observer.kill();
      };
    }

    return () => {
      observer.kill();
    };
  }, [items, autoplay, autoplayDirection, autoplaySpeed, pauseOnHover]);

  return (
    <div
      ref={wrapperRef}
      style={{
        width,
        maxHeight,
        overflow: "hidden",
        position: "relative",
        transform: getTiltTransform(),
        transformStyle: "preserve-3d",
        perspective: "1000px",
      }}
    >
      <div
        ref={containerRef}
        style={{
          position: "relative",
          cursor: "grab",
          marginTop: negativeMargin,
          marginBottom: negativeMargin,
        }}
      >
        {items.map((item, index) => (
          <div
            key={index}
            style={{
              minHeight: itemMinHeight,
              padding: "1rem",
              background: "#111",
              color: "#fff",
              borderRadius: "0.5rem",
              marginBottom: "1rem",
              boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
              position: "relative",
            }}
          >
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}`}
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

export default Component2;