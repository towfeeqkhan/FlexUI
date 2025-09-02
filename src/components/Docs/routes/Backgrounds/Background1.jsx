import { useState } from "react";
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import Aurora from '../../../PreviewBackground/Aurora';

function Background1() {
  const [copiedDependencies, setCopiedDependencies] = useState(false);
  const [copiedComponent, setCopiedComponent] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);
  
  const handleCopyDependencies = () => {
    navigator.clipboard.writeText('npm install ogl');
    setCopiedDependencies(true);
    setTimeout(() => setCopiedDependencies(false), 2000);
  };
  
  const handleCopyComponent = () => {
    navigator.clipboard.writeText(`import Aurora from './Aurora'; 
   
<Aurora 
  colorStops={["#3A29FF", "#FF94B4", "#FF3232"]} 
  blend={0.5} 
  amplitude={1.0} 
  speed={0.5} 
/>`);
    setCopiedComponent(true);
    setTimeout(() => setCopiedComponent(false), 2000);
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(`import { Renderer, Program, Mesh, Color, Triangle } from "ogl";
import { useEffect, useRef } from "react";

const VERT = \`#version 300 es
in vec2 position;
void main() {
  gl_Position = vec4(position, 0.0, 1.0);
}
\`;

const FRAG = \`#version 300 es
precision highp float;

uniform float uTime;
uniform float uAmplitude;
uniform vec3 uColorStops[3];
uniform vec2 uResolution;
uniform float uBlend;

out vec4 fragColor;

// Simplex noise function
vec3 permute(vec3 x) {
  return mod(((x * 34.0) + 1.0) * x, 289.0);
}

float snoise(vec2 v){
  // Simplex noise implementation
  // ...
  return 130.0 * dot(m, g);
}

struct ColorStop {
  vec3 color;
  float position;
};

// Color ramp macro
#define COLOR_RAMP(colors, factor, finalColor) { /* ... */ }

void main() {
  vec2 uv = gl_FragCoord.xy / uResolution;
  
  ColorStop colors[3];
  colors[0] = ColorStop(uColorStops[0], 0.0);
  colors[1] = ColorStop(uColorStops[1], 0.5);
  colors[2] = ColorStop(uColorStops[2], 1.0);
  
  vec3 rampColor;
  COLOR_RAMP(colors, uv.x, rampColor);
  
  float height = snoise(vec2(uv.x * 2.0 + uTime * 0.1, uTime * 0.25)) * 0.5 * uAmplitude;
  height = exp(height);
  height = (uv.y * 2.0 - height + 0.2);
  float intensity = 0.6 * height;
  
  float midPoint = 0.20;
  float auroraAlpha = smoothstep(midPoint - uBlend * 0.5, midPoint + uBlend * 0.5, intensity);
  
  vec3 auroraColor = intensity * rampColor;
  
  fragColor = vec4(auroraColor * auroraAlpha, auroraAlpha);
}
\`;

export default function Aurora(props) {
  const {
    colorStops = ["#5227FF", "#7cff67", "#5227FF"],
    amplitude = 1.0,
    blend = 0.5,
    speed = 1.0
  } = props;
  const propsRef = useRef(props);
  propsRef.current = props;

  const ctnDom = useRef(null);

  useEffect(() => {
    const ctn = ctnDom.current;
    if (!ctn) return;

    const renderer = new Renderer({
      alpha: true,
      premultipliedAlpha: true,
      antialias: true
    });
    const gl = renderer.gl;
    gl.clearColor(0, 0, 0, 0);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.canvas.style.backgroundColor = 'transparent';

    let program;

    function resize() {
      if (!ctn) return;
      const width = ctn.offsetWidth;
      const height = ctn.offsetHeight;
      renderer.setSize(width, height);
      if (program) {
        program.uniforms.uResolution.value = [width, height];
      }
    }
    window.addEventListener("resize", resize);

    const geometry = new Triangle(gl);
    if (geometry.attributes.uv) {
      delete geometry.attributes.uv;
    }

    const colorStopsArray = colorStops.map((hex) => {
      const c = new Color(hex);
      return [c.r, c.g, c.b];
    });

    program = new Program(gl, {
      vertex: VERT,
      fragment: FRAG,
      uniforms: {
        uTime: { value: 0 },
        uAmplitude: { value: amplitude },
        uColorStops: { value: colorStopsArray },
        uResolution: { value: [ctn.offsetWidth, ctn.offsetHeight] },
        uBlend: { value: blend }
      }
    });

    const mesh = new Mesh(gl, { geometry, program });
    ctn.appendChild(gl.canvas);

    let animateId = 0;
    const update = (t) => {
      animateId = requestAnimationFrame(update);
      program.uniforms.uTime.value = t * 0.01 * (propsRef.current.speed ?? speed) * 0.1;
      program.uniforms.uAmplitude.value = propsRef.current.amplitude ?? amplitude;
      program.uniforms.uBlend.value = propsRef.current.blend ?? blend;
      const stops = propsRef.current.colorStops ?? colorStops;
      program.uniforms.uColorStops.value = stops.map((hex) => {
        const c = new Color(hex);
        return [c.r, c.g, c.b];
      });
      renderer.render({ scene: mesh });
    };
    animateId = requestAnimationFrame(update);

    resize();

    return () => {
      cancelAnimationFrame(animateId);
      window.removeEventListener("resize", resize);
      if (ctn && gl.canvas.parentNode === ctn) {
        ctn.removeChild(gl.canvas);
      }
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    };
  }, [amplitude, blend, colorStops, speed]);

  return <div ref={ctnDom} className="w-full h-full" />;
}`);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  return (
    <div className="max-w-3xl ml-8">
      <h1 className="text-4xl font-bold mb-4 text-foreground">Aurora</h1>
      <p className="text-lg text-gray-300 mb-6">A beautiful, animated aurora effect using WebGL shaders for creating atmospheric backgrounds.</p>
      
      {/* Box to show component preview */}
      <div className="mb-8 p-6 rounded-lg bg-gray-900 border border-gray-800">
        <h3 className="text-xl font-semibold mb-3 text-foreground">Component Preview</h3>
        <p className="text-gray-300 mb-4">This is how the component looks when rendered:</p>
        <div className="flex justify-center bg-black p-6 rounded-lg" style={{height: '300px', position: 'relative', overflow: 'hidden'}}>
          <Aurora 
            colorStops={["#3A29FF", "#FF94B4", "#FF3232"]} 
            blend={0.5} 
            amplitude={1.0} 
            speed={0.5} 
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
            npm install ogl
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
            {`import Aurora from './Aurora'; 
   
<Aurora 
  colorStops={["#3A29FF", "#FF94B4", "#FF3232"]} 
  blend={0.5} 
  amplitude={1.0} 
  speed={0.5} 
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
      
      {/* Component Code */}
      <div className="mb-8 p-6 rounded-lg bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-semibold mb-3 text-foreground">Component Code</h2>
        <p className="text-gray-300 mb-4">Here's the implementation of the Aurora component:</p>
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
            {`import { Renderer, Program, Mesh, Color, Triangle } from "ogl";
import { useEffect, useRef } from "react";

const VERT = \`#version 300 es
in vec2 position;
void main() {
  gl_Position = vec4(position, 0.0, 1.0);
}
\`;

const FRAG = \`#version 300 es
precision highp float;

uniform float uTime;
uniform float uAmplitude;
uniform vec3 uColorStops[3];
uniform vec2 uResolution;
uniform float uBlend;

out vec4 fragColor;

// Simplex noise function
vec3 permute(vec3 x) {
  return mod(((x * 34.0) + 1.0) * x, 289.0);
}

float snoise(vec2 v){
  // Simplex noise implementation
  // ...
  return 130.0 * dot(m, g);
}

struct ColorStop {
  vec3 color;
  float position;
};

// Color ramp macro
#define COLOR_RAMP(colors, factor, finalColor) { /* ... */ }

void main() {
  vec2 uv = gl_FragCoord.xy / uResolution;
  
  ColorStop colors[3];
  colors[0] = ColorStop(uColorStops[0], 0.0);
  colors[1] = ColorStop(uColorStops[1], 0.5);
  colors[2] = ColorStop(uColorStops[2], 1.0);
  
  vec3 rampColor;
  COLOR_RAMP(colors, uv.x, rampColor);
  
  float height = snoise(vec2(uv.x * 2.0 + uTime * 0.1, uTime * 0.25)) * 0.5 * uAmplitude;
  height = exp(height);
  height = (uv.y * 2.0 - height + 0.2);
  float intensity = 0.6 * height;
  
  float midPoint = 0.20;
  float auroraAlpha = smoothstep(midPoint - uBlend * 0.5, midPoint + uBlend * 0.5, intensity);
  
  vec3 auroraColor = intensity * rampColor;
  
  fragColor = vec4(auroraColor * auroraAlpha, auroraAlpha);
}
\`;

export default function Aurora(props) {
  const {
    colorStops = ["#5227FF", "#7cff67", "#5227FF"],
    amplitude = 1.0,
    blend = 0.5,
    speed = 1.0
  } = props;
  const propsRef = useRef(props);
  propsRef.current = props;

  const ctnDom = useRef(null);

  useEffect(() => {
    const ctn = ctnDom.current;
    if (!ctn) return;

    const renderer = new Renderer({
      alpha: true,
      premultipliedAlpha: true,
      antialias: true
    });
    const gl = renderer.gl;
    gl.clearColor(0, 0, 0, 0);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.canvas.style.backgroundColor = 'transparent';

    let program;

    function resize() {
      if (!ctn) return;
      const width = ctn.offsetWidth;
      const height = ctn.offsetHeight;
      renderer.setSize(width, height);
      if (program) {
        program.uniforms.uResolution.value = [width, height];
      }
    }
    window.addEventListener("resize", resize);

    const geometry = new Triangle(gl);
    if (geometry.attributes.uv) {
      delete geometry.attributes.uv;
    }

    const colorStopsArray = colorStops.map((hex) => {
      const c = new Color(hex);
      return [c.r, c.g, c.b];
    });

    program = new Program(gl, {
      vertex: VERT,
      fragment: FRAG,
      uniforms: {
        uTime: { value: 0 },
        uAmplitude: { value: amplitude },
        uColorStops: { value: colorStopsArray },
        uResolution: { value: [ctn.offsetWidth, ctn.offsetHeight] },
        uBlend: { value: blend }
      }
    });

    const mesh = new Mesh(gl, { geometry, program });
    ctn.appendChild(gl.canvas);

    let animateId = 0;
    const update = (t) => {
      animateId = requestAnimationFrame(update);
      program.uniforms.uTime.value = t * 0.01 * (propsRef.current.speed ?? speed) * 0.1;
      program.uniforms.uAmplitude.value = propsRef.current.amplitude ?? amplitude;
      program.uniforms.uBlend.value = propsRef.current.blend ?? blend;
      const stops = propsRef.current.colorStops ?? colorStops;
      program.uniforms.uColorStops.value = stops.map((hex) => {
        const c = new Color(hex);
        return [c.r, c.g, c.b];
      });
      renderer.render({ scene: mesh });
    };
    animateId = requestAnimationFrame(update);

    resize();

    return () => {
      cancelAnimationFrame(animateId);
      window.removeEventListener("resize", resize);
      if (ctn && gl.canvas.parentNode === ctn) {
        ctn.removeChild(gl.canvas);
      }
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    };
  }, [amplitude, blend, colorStops, speed]);

  return <div ref={ctnDom} className="w-full h-full" />;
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
                <td className="px-6 py-4 font-medium">colorStops</td>
                <td className="px-6 py-4">array</td>
                <td className="px-6 py-4">["#5227FF", "#7cff67", "#5227FF"]</td>
                <td className="px-6 py-4">Array of hex color strings for the aurora gradient</td>
              </tr>
              <tr className="border-b border-gray-800">
                <td className="px-6 py-4 font-medium">amplitude</td>
                <td className="px-6 py-4">number</td>
                <td className="px-6 py-4">1.0</td>
                <td className="px-6 py-4">Controls the height/intensity of the aurora waves</td>
              </tr>
              <tr className="border-b border-gray-800">
                <td className="px-6 py-4 font-medium">blend</td>
                <td className="px-6 py-4">number</td>
                <td className="px-6 py-4">0.5</td>
                <td className="px-6 py-4">Controls the softness/blending of the aurora effect</td>
              </tr>
              <tr className="border-b border-gray-800">
                <td className="px-6 py-4 font-medium">speed</td>
                <td className="px-6 py-4">number</td>
                <td className="px-6 py-4">1.0</td>
                <td className="px-6 py-4">Animation speed multiplier</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Background1;