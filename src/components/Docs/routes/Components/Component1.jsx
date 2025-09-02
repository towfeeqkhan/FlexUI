import { useState } from "react";
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { AnimatedList } from '../../../PreviewComponents';

function Component1() {
  const [copiedDependencies, setCopiedDependencies] = useState(false);
  const [copiedComponent, setCopiedComponent] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);
  
  const handleCopyDependencies = () => {
    navigator.clipboard.writeText('npm install motion');
    setCopiedDependencies(true);
    setTimeout(() => setCopiedDependencies(false), 2000);
  };
  
  const handleCopyComponent = () => {
    navigator.clipboard.writeText(`import { AnimatedList } from '../components/PreviewComponents';

const items = ['Item 1', 'Item 2', 'Item 3', 'Item 4', 'Item 5', 'Item 6', 'Item 7', 'Item 8', 'Item 9', 'Item 10'];
  
<AnimatedList 
  items={items} 
  onItemSelect={(item, index) => console.log(item, index)} 
  showGradients={true} 
  enableArrowNavigation={true} 
  displayScrollbar={true} 
/>`);
    setCopiedComponent(true);
    setTimeout(() => setCopiedComponent(false), 2000);
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(`import { useRef, useState, useEffect } from 'react'; 
import { motion, useInView } from 'motion/react'; 

const AnimatedItem = ({ children, delay = 0, index, onMouseEnter, onClick }) => { 
  const ref = useRef(null); 
  const inView = useInView(ref, { amount: 0.5, triggerOnce: false }); 
  return ( 
    <motion.div 
      ref={ref} 
      data-index={index} 
      onMouseEnter={onMouseEnter} 
      onClick={onClick} 
      initial={{ scale: 0.7, opacity: 0 }} 
      animate={inView ? { scale: 1, opacity: 1 } : { scale: 0.7, opacity: 0 }} 
      transition={{ duration: 0.2, delay }} 
      className="mb-4 cursor-pointer" 
    > 
      {children} 
    </motion.div> 
  ); 
}; 

const AnimatedList = ({ 
  items = [ 
    'Item 1', 'Item 2', 'Item 3', 'Item 4', 'Item 5', 
    'Item 6', 'Item 7', 'Item 8', 'Item 9', 'Item 10', 
    'Item 11', 'Item 12', 'Item 13', 'Item 14', 'Item 15' 
  ], 
  onItemSelect, 
  showGradients = true, 
  enableArrowNavigation = true, 
  className = '', 
  itemClassName = '', 
  displayScrollbar = true, 
  initialSelectedIndex = -1, 
}) => { 
  const listRef = useRef(null); 
  const [selectedIndex, setSelectedIndex] = useState(initialSelectedIndex); 
  const [keyboardNav, setKeyboardNav] = useState(false); 
  const [topGradientOpacity, setTopGradientOpacity] = useState(0); 
  const [bottomGradientOpacity, setBottomGradientOpacity] = useState(1); 

  const handleScroll = (e) => { 
    const { scrollTop, scrollHeight, clientHeight } = e.target; 
    setTopGradientOpacity(Math.min(scrollTop / 50, 1)); 
    const bottomDistance = scrollHeight - (scrollTop + clientHeight); 
    setBottomGradientOpacity( 
      scrollHeight <= clientHeight ? 0 : Math.min(bottomDistance / 50, 1) 
    ); 
  }; 

  useEffect(() => { 
    if (!enableArrowNavigation) return; 
    const handleKeyDown = (e) => { 
      if (e.key === 'ArrowDown' || (e.key === 'Tab' && !e.shiftKey)) { 
        e.preventDefault(); 
        setKeyboardNav(true); 
        setSelectedIndex((prev) => Math.min(prev + 1, items.length - 1)); 
      } else if (e.key === 'ArrowUp' || (e.key === 'Tab' && e.shiftKey)) { 
        e.preventDefault(); 
        setKeyboardNav(true); 
        setSelectedIndex((prev) => Math.max(prev - 1, 0)); 
      } else if (e.key === 'Enter') { 
        if (selectedIndex >= 0 && selectedIndex < items.length) { 
          e.preventDefault(); 
          if (onItemSelect) { 
            onItemSelect(items[selectedIndex], selectedIndex); 
          } 
        } 
      } 
    }; 

    window.addEventListener('keydown', handleKeyDown); 
    return () => window.removeEventListener('keydown', handleKeyDown); 
  }, [items, selectedIndex, onItemSelect, enableArrowNavigation]); 

  useEffect(() => { 
    if (!keyboardNav || selectedIndex < 0 || !listRef.current) return; 
    const container = listRef.current; 
    const selectedItem = container.querySelector(\`[data-index="\${selectedIndex}"]\`); 
    if (selectedItem) { 
      const extraMargin = 50; 
      const containerScrollTop = container.scrollTop; 
      const containerHeight = container.clientHeight; 
      const itemTop = selectedItem.offsetTop; 
      const itemBottom = itemTop + selectedItem.offsetHeight; 
      if (itemTop < containerScrollTop + extraMargin) { 
        container.scrollTo({ top: itemTop - extraMargin, behavior: 'smooth' }); 
      } else if (itemBottom > containerScrollTop + containerHeight - extraMargin) { 
        container.scrollTo({ 
          top: itemBottom - containerHeight + extraMargin, 
          behavior: 'smooth', 
        }); 
      } 
    } 
    setKeyboardNav(false); 
  }, [selectedIndex, keyboardNav]); 

  return ( 
    <div className=\`relative w-[500px] \${className}\`> 
      <div 
        ref={listRef} 
        className=\`max-h-[400px] overflow-y-auto p-4 \${ 
          displayScrollbar 
            ? "[&::-webkit-scrollbar]:w-[8px] [&::-webkit-scrollbar-track]:bg-[#060010] [&::-webkit-scrollbar-thumb]:bg-[#222] [&::-webkit-scrollbar-thumb]:rounded-[4px]" 
            : "scrollbar-hide" 
        }\` 
        onScroll={handleScroll} 
        style={{ 
          scrollbarWidth: displayScrollbar ? "thin" : "none", 
          scrollbarColor: "#222 #060010", 
        }} 
      > 
        {items.map((item, index) => ( 
          <AnimatedItem 
            key={index} 
            delay={0.1} 
            index={index} 
            onMouseEnter={() => setSelectedIndex(index)} 
            onClick={() => { 
              setSelectedIndex(index); 
              if (onItemSelect) { 
                onItemSelect(item, index); 
              } 
            }} 
          > 
            <div className=\`p-4 bg-[#111] rounded-lg \${selectedIndex === index ? 'bg-[#222]' : ''} \${itemClassName}\`> 
              <p className="text-white m-0">{item}</p> 
            </div> 
          </AnimatedItem> 
        ))} 
      </div> 
      {showGradients && ( 
        <> 
          <div 
            className="absolute top-0 left-0 right-0 h-[50px] bg-gradient-to-b from-[#060010] to-transparent pointer-events-none transition-opacity duration-300 ease" 
            style={{ opacity: topGradientOpacity }} 
          ></div> 
          <div 
            className="absolute bottom-0 left-0 right-0 h-[100px] bg-gradient-to-t from-[#060010] to-transparent pointer-events-none transition-opacity duration-300 ease" 
            style={{ opacity: bottomGradientOpacity }} 
          ></div> 
        </> 
      )} 
    </div> 
  )
}
  
export default AnimatedList;`);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  return (
    <div className="max-w-3xl ml-8">
      <h1 className="text-4xl font-bold mb-4 text-foreground">Animated List</h1>
      <p className="text-lg text-gray-300 mb-6">A customizable animated list component with keyboard navigation and scroll effects.</p>
      
      <div className="mb-8 p-6 rounded-lg bg-gray-900 border border-gray-800">
        <h3 className="text-xl font-semibold mb-3 text-foreground">Component Preview</h3>
        <p className="text-gray-300 mb-4">This is how the component looks when rendered:</p>
        <div className="flex justify-center bg-black p-6 rounded-lg">
          <AnimatedList 
            items={[
              'AnimatedList Demo Item 1', 
              'AnimatedList Demo Item 2', 
              'AnimatedList Demo Item 3', 
              'AnimatedList Demo Item 4', 
              'AnimatedList Demo Item 5',
              'AnimatedList Demo Item 6',
              'AnimatedList Demo Item 7',
              'AnimatedList Demo Item 9',
              'AnimatedList Demo Item 10',
              'AnimatedList Demo Item 11',
              'AnimatedList Demo Item 12',
              'AnimatedList Demo Item 13',
            ]} 
            onItemSelect={(item, index) => console.log(item, index)} 
            showGradients={false} 
            enableArrowNavigation={true} 
            displayScrollbar={true} 
          />
        </div>
      </div>
      
      <div className="mb-8 p-6 rounded-lg bg-gray-900 border border-gray-800">
        <h3 className="text-xl font-semibold mb-3 text-foreground">Installation</h3>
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
            npm install motion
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
      
      <div className="mb-8 p-6 rounded-lg bg-gray-900 border border-gray-800">
        <h3 className="text-xl font-semibold mb-3 text-foreground">Usage</h3>
        <p className="text-gray-300 mb-4">Here's how to use the component:</p>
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
            {`import AnimatedList from './AnimatedList'

const items = ['Item 1', 'Item 2', 'Item 3', 'Item 4', 'Item 5', 'Item 6', 'Item 7', 'Item 8', 'Item 9', 'Item 10'];
  
<AnimatedList 
  items={items} 
  onItemSelect={(item, index) => console.log(item, index)} 
  showGradients={true} 
  enableArrowNavigation={true} 
  displayScrollbar={true} 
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
      
      <div className="mb-8 p-6 rounded-lg bg-gray-900 border border-gray-800">
        <h3 className="text-xl font-semibold mb-3 text-foreground">Code</h3>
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
            {`import { useRef, useState, useEffect } from 'react'; 
import { motion, useInView } from 'motion/react'; 

const AnimatedItem = ({ children, delay = 0, index, onMouseEnter, onClick }) => { 
  const ref = useRef(null); 
  const inView = useInView(ref, { amount: 0.5, triggerOnce: false }); 
  return ( 
    <motion.div 
      ref={ref} 
      data-index={index} 
      onMouseEnter={onMouseEnter} 
      onClick={onClick} 
      initial={{ scale: 0.7, opacity: 0 }} 
      animate={inView ? { scale: 1, opacity: 1 } : { scale: 0.7, opacity: 0 }} 
      transition={{ duration: 0.2, delay }} 
      className="mb-4 cursor-pointer" 
    > 
      {children} 
    </motion.div> 
  ); 
}; 

const AnimatedList = ({ 
  items = [ 
    'Item 1', 'Item 2', 'Item 3', 'Item 4', 'Item 5', 
    'Item 6', 'Item 7', 'Item 8', 'Item 9', 'Item 10', 
    'Item 11', 'Item 12', 'Item 13', 'Item 14', 'Item 15' 
  ], 
  onItemSelect, 
  showGradients = true, 
  enableArrowNavigation = true, 
  className = '', 
  itemClassName = '', 
  displayScrollbar = true, 
  initialSelectedIndex = -1, 
}) => { 
  const listRef = useRef(null); 
  const [selectedIndex, setSelectedIndex] = useState(initialSelectedIndex); 
  const [keyboardNav, setKeyboardNav] = useState(false); 
  const [topGradientOpacity, setTopGradientOpacity] = useState(0); 
  const [bottomGradientOpacity, setBottomGradientOpacity] = useState(1); 

  const handleScroll = (e) => { 
    const { scrollTop, scrollHeight, clientHeight } = e.target; 
    setTopGradientOpacity(Math.min(scrollTop / 50, 1)); 
    const bottomDistance = scrollHeight - (scrollTop + clientHeight); 
    setBottomGradientOpacity( 
      scrollHeight <= clientHeight ? 0 : Math.min(bottomDistance / 50, 1) 
    ); 
  }; 

  useEffect(() => { 
    if (!enableArrowNavigation) return; 
    const handleKeyDown = (e) => { 
      if (e.key === 'ArrowDown' || (e.key === 'Tab' && !e.shiftKey)) { 
        e.preventDefault(); 
        setKeyboardNav(true); 
        setSelectedIndex((prev) => Math.min(prev + 1, items.length - 1)); 
      } else if (e.key === 'ArrowUp' || (e.key === 'Tab' && e.shiftKey)) { 
        e.preventDefault(); 
        setKeyboardNav(true); 
        setSelectedIndex((prev) => Math.max(prev - 1, 0)); 
      } else if (e.key === 'Enter') { 
        if (selectedIndex >= 0 && selectedIndex < items.length) { 
          e.preventDefault(); 
          if (onItemSelect) { 
            onItemSelect(items[selectedIndex], selectedIndex); 
          } 
        } 
      } 
    }; 

    window.addEventListener('keydown', handleKeyDown); 
    return () => window.removeEventListener('keydown', handleKeyDown); 
  }, [items, selectedIndex, onItemSelect, enableArrowNavigation]); 

  useEffect(() => { 
    if (!keyboardNav || selectedIndex < 0 || !listRef.current) return; 
    const container = listRef.current; 
    const selectedItem = container.querySelector(\`[data-index="\${selectedIndex}"]\`); 
    if (selectedItem) { 
      const extraMargin = 50; 
      const containerScrollTop = container.scrollTop; 
      const containerHeight = container.clientHeight; 
      const itemTop = selectedItem.offsetTop; 
      const itemBottom = itemTop + selectedItem.offsetHeight; 
      if (itemTop < containerScrollTop + extraMargin) { 
        container.scrollTo({ top: itemTop - extraMargin, behavior: 'smooth' }); 
      } else if (itemBottom > containerScrollTop + containerHeight - extraMargin) { 
        container.scrollTo({ 
          top: itemBottom - containerHeight + extraMargin, 
          behavior: 'smooth', 
        }); 
      } 
    } 
    setKeyboardNav(false); 
  }, [selectedIndex, keyboardNav]); 

  return ( 
    <div className={\`relative w-[500px] \${className}\`}> 
      <div 
        ref={listRef} 
        className={\`max-h-[400px] overflow-y-auto p-4 \${ 
          displayScrollbar 
            ? "[&::-webkit-scrollbar]:w-[8px] [&::-webkit-scrollbar-track]:bg-[#060010] [&::-webkit-scrollbar-thumb]:bg-[#222] [&::-webkit-scrollbar-thumb]:rounded-[4px]" 
            : "scrollbar-hide" 
        }\`} 
        onScroll={handleScroll} 
        style={{ 
          scrollbarWidth: displayScrollbar ? "thin" : "none", 
          scrollbarColor: "#222 #060010", 
        }} 
      > 
        {items.map((item, index) => ( 
          <AnimatedItem 
            key={index} 
            delay={0.1} 
            index={index} 
            onMouseEnter={() => setSelectedIndex(index)} 
            onClick={() => { 
              setSelectedIndex(index); 
              if (onItemSelect) { 
                onItemSelect(item, index); 
              } 
            }} 
          > 
            <div className={\`p-4 bg-[#111] rounded-lg \${selectedIndex === index ? 'bg-[#222]' : ''} \${itemClassName}\`}> 
              <p className="text-white m-0">{item}</p> 
            </div> 
          </AnimatedItem> 
        ))} 
      </div> 
      {showGradients && ( 
        <> 
          <div 
            className="absolute top-0 left-0 right-0 h-[50px] bg-gradient-to-b from-[#060010] to-transparent pointer-events-none transition-opacity duration-300 ease" 
            style={{ opacity: topGradientOpacity }} 
          ></div> 
          <div 
            className="absolute bottom-0 left-0 right-0 h-[100px] bg-gradient-to-t from-[#060010] to-transparent pointer-events-none transition-opacity duration-300 ease" 
            style={{ opacity: bottomGradientOpacity }} 
          ></div> 
        </> 
      )} 
    </div> 
  ); 
}; 

export default AnimatedList;`}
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

export default Component1;