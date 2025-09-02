import { useState } from "react";
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';

function Installation() {
  const [copiedDependencies, setCopiedDependencies] = useState(false);
  const [copiedComponent, setCopiedComponent] = useState(false);
  
  const handleCopyDependencies = () => {
    navigator.clipboard.writeText('npm install motion');
    setCopiedDependencies(true);
    setTimeout(() => setCopiedDependencies(false), 2000);
  };
  
  const handleCopyComponent = () => {
    navigator.clipboard.writeText(`import AnimatedList from './AnimatedList'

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

  return (
    <div className="max-w-3xl ml-8">
      <h1 className="text-4xl font-bold mb-4 text-foreground">Installation</h1>
      <p className="text-lg text-gray-300 mb-6">Using components is very straightforward, anyone can do it.</p>
      
      <h2 className="text-2xl font-semibold mt-8 mb-4 text-foreground">Steps</h2>
      <p className="text-gray-300 mb-6">Follow these steps to manually install components:</p>
      
      <div className="mb-8 p-6 rounded-lg bg-gray-900 border border-gray-800">
        <h3 className="text-xl font-semibold mb-3 text-foreground">1. Pick a component</h3>
        <p className="text-gray-300">Preview components and find something you like, then head to the Code section.</p>
      </div>
      
      <div className="mb-8 p-6 rounded-lg bg-gray-900 border border-gray-800">
        <h3 className="text-xl font-semibold mb-3 text-foreground">2. Install dependencies</h3>
        <p className="text-gray-300 mb-4">Components may use external libraries, don't forget to install them. For example, the Animated List component requires Framer Motion for smooth animations.</p>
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
        <h3 className="text-xl font-semibold mb-3 text-foreground">3. Copy the code</h3>
        <p className="text-gray-300">The Code section contains all the code you need to copy.</p>
      </div>
      
      <div className="mb-8 p-6 rounded-lg bg-gray-900 border border-gray-800">
        <h3 className="text-xl font-semibold mb-3 text-foreground">4. Use the component</h3>
        <p className="text-gray-300 mb-4">A basic usage example is provided for every component.</p>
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
    </div>
  );
}

export default Installation;