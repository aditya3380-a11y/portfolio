import{r as s,j as r}from"./index-D_pHsDma.js";import{R as E,e as w,u as z,M as I,C as p,a as h,_ as F,V as _,b as k,c as O,S as V,d as G}from"./extends-CvEOUum5.js";import"./motion-jvYOTx64.js";const T=()=>parseInt(E.replace(/\D+/g,"")),L=T();class N extends V{constructor(){super({uniforms:{time:{value:0},pixelRatio:{value:1}},vertexShader:`
        uniform float pixelRatio;
        uniform float time;
        attribute float size;  
        attribute float speed;  
        attribute float opacity;
        attribute vec3 noise;
        attribute vec3 color;
        varying vec3 vColor;
        varying float vOpacity;

        void main() {
          vec4 modelPosition = modelMatrix * vec4(position, 1.0);
          modelPosition.y += sin(time * speed + modelPosition.x * noise.x * 100.0) * 0.2;
          modelPosition.z += cos(time * speed + modelPosition.x * noise.y * 100.0) * 0.2;
          modelPosition.x += cos(time * speed + modelPosition.x * noise.z * 100.0) * 0.2;
          vec4 viewPosition = viewMatrix * modelPosition;
          vec4 projectionPostion = projectionMatrix * viewPosition;
          gl_Position = projectionPostion;
          gl_PointSize = size * 25. * pixelRatio;
          gl_PointSize *= (1.0 / - viewPosition.z);
          vColor = color;
          vOpacity = opacity;
        }
      `,fragmentShader:`
        varying vec3 vColor;
        varying float vOpacity;
        void main() {
          float distanceToCenter = distance(gl_PointCoord, vec2(0.5));
          float strength = 0.05 / distanceToCenter - 0.1;
          gl_FragColor = vec4(vColor, strength * vOpacity);
          #include <tonemapping_fragment>
          #include <${L>=154?"colorspace_fragment":"encodings_fragment"}>
        }
      `})}get time(){return this.uniforms.time.value}set time(t){this.uniforms.time.value=t}get pixelRatio(){return this.uniforms.pixelRatio.value}set pixelRatio(t){this.uniforms.pixelRatio.value=t}}const g=e=>e&&e.constructor===Float32Array,$=e=>[e.r,e.g,e.b],x=e=>e instanceof _||e instanceof k||e instanceof O,y=e=>Array.isArray(e)?e:x(e)?e.toArray():[e,e,e];function c(e,t,a){return s.useMemo(()=>{if(t!==void 0){if(g(t))return t;if(t instanceof p){const i=Array.from({length:e*3},()=>$(t)).flat();return Float32Array.from(i)}else if(x(t)||Array.isArray(t)){const i=Array.from({length:e*3},()=>y(t)).flat();return Float32Array.from(i)}return Float32Array.from({length:e},()=>t)}return Float32Array.from({length:e},a)},[t])}const H=s.forwardRef(({noise:e=1,count:t=100,speed:a=1,opacity:i=1,scale:f=1,size:n,color:o,children:u,...v},b)=>{s.useMemo(()=>w({SparklesImplMaterial:N}),[]);const l=s.useRef(null),j=z(m=>m.viewport.dpr),d=y(f),A=s.useMemo(()=>Float32Array.from(Array.from({length:t},()=>d.map(I.randFloatSpread)).flat()),[t,...d]),R=c(t,n,Math.random),P=c(t,i),M=c(t,a),S=c(t*3,e),C=c(o===void 0?t*3:t,g(o)?o:new p(o),()=>1);return h(m=>{l.current&&l.current.material&&(l.current.material.time=m.clock.elapsedTime)}),s.useImperativeHandle(b,()=>l.current,[]),s.createElement("points",F({key:`particle-${t}-${JSON.stringify(f)}`},v,{ref:l}),s.createElement("bufferGeometry",null,s.createElement("bufferAttribute",{attach:"attributes-position",args:[A,3]}),s.createElement("bufferAttribute",{attach:"attributes-size",args:[R,1]}),s.createElement("bufferAttribute",{attach:"attributes-opacity",args:[P,1]}),s.createElement("bufferAttribute",{attach:"attributes-speed",args:[M,1]}),s.createElement("bufferAttribute",{attach:"attributes-color",args:[C,3]}),s.createElement("bufferAttribute",{attach:"attributes-noise",args:[S,3]})),u||s.createElement("sparklesImplMaterial",{transparent:!0,pixelRatio:j,depthWrite:!1}))});function B({reducedMotion:e}){const t=s.useRef(null),a=s.useRef(null),i=s.useRef(null);return h(({clock:f},n)=>{if(e)return;const o=f.getElapsedTime();t.current&&(t.current.rotation.y+=n*.13,t.current.rotation.x=Math.sin(o*.35)*.08,t.current.position.y=Math.sin(o*.7)*.08),a.current&&(a.current.rotation.z-=n*.18),i.current&&(i.current.rotation.x+=n*.12)}),r.jsxs(r.Fragment,{children:[r.jsx("ambientLight",{intensity:.8}),r.jsx("directionalLight",{position:[3,4,5],intensity:2.1,color:"#f6f6ed"}),r.jsx("pointLight",{position:[-2.2,1.4,1.8],intensity:9,distance:8,color:"#b7f36a"}),r.jsx("pointLight",{position:[2,-1.5,1.4],intensity:7,distance:7,color:"#ff8a3d"}),r.jsxs("group",{ref:t,children:[r.jsxs("mesh",{children:[r.jsx("icosahedronGeometry",{args:[.78,2]}),r.jsx("meshPhysicalMaterial",{color:"#d9f9b5",emissive:"#9bd84f",emissiveIntensity:.18,metalness:.52,roughness:.2,clearcoat:.8})]}),r.jsxs("mesh",{scale:1.12,children:[r.jsx("icosahedronGeometry",{args:[.78,1]}),r.jsx("meshBasicMaterial",{color:"#f4f4ed",wireframe:!0,transparent:!0,opacity:.34})]}),r.jsxs("mesh",{ref:i,rotation:[.86,.18,.3],children:[r.jsx("torusGeometry",{args:[1.34,.018,12,144]}),r.jsx("meshStandardMaterial",{color:"#ff8a3d",emissive:"#ff6b20",emissiveIntensity:.25,metalness:.76,roughness:.28})]}),r.jsxs("mesh",{ref:a,rotation:[.18,.92,-.5],children:[r.jsx("torusGeometry",{args:[1.72,.012,10,160]}),r.jsx("meshStandardMaterial",{color:"#b7f36a",emissive:"#8fd63d",emissiveIntensity:.22,metalness:.65,roughness:.3})]}),r.jsxs("mesh",{position:[1.18,.7,.2],scale:.12,children:[r.jsx("sphereGeometry",{args:[1,24,24]}),r.jsx("meshStandardMaterial",{color:"#f7f7f0",emissive:"#b7f36a",emissiveIntensity:.3})]}),r.jsxs("mesh",{position:[-1.42,-.2,.3],scale:.09,children:[r.jsx("sphereGeometry",{args:[1,24,24]}),r.jsx("meshStandardMaterial",{color:"#ff8a3d",emissive:"#ff8a3d",emissiveIntensity:.3})]})]}),r.jsx(H,{count:e?0:72,scale:4.8,size:2.2,speed:.28,opacity:.58,color:"#f4f4ed"})]})}function W({reducedMotion:e}){return r.jsx(G,{dpr:[1,1.35],frameloop:e?"demand":"always",camera:{position:[0,0,5.2],fov:36},gl:{alpha:!0,antialias:!0,powerPreference:"high-performance"},onCreated:({gl:t})=>t.setClearColor(0,0),fallback:r.jsx("div",{className:"hero-artwork-fallback"}),children:r.jsx(B,{reducedMotion:e})})}export{W as HeroArtwork};
