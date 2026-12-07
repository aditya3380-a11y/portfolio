import{r as p,c as Rt,j}from"./index-D_pHsDma.js";import{u as J,a as We,b as T,_ as He,D as It,V as F,P as je,O as Te,R as Ut,f as ve,T as xe,g as ct,Q as ut,h as Nt,i as Bt,I as kt,F as ft,j as et,k as we,W as Ht,B as nt,l as St,S as Wt,U as dt,m as ht,n as Ft,c as Ee,L as Yt,o as Vt,M as Mt,C as Pt,d as Gt,A as Zt}from"./extends-CvEOUum5.js";import"./motion-jvYOTx64.js";const De=new T,ot=new T,$t=new T,pt=new F;function Xt(r,t,o){const e=De.setFromMatrixPosition(r.matrixWorld);e.project(t);const i=o.width/2,s=o.height/2;return[e.x*i+i,-(e.y*s)+s]}function qt(r,t){const o=De.setFromMatrixPosition(r.matrixWorld),e=ot.setFromMatrixPosition(t.matrixWorld),i=o.sub(e),s=t.getWorldDirection($t);return i.angleTo(s)>Math.PI/2}function Kt(r,t,o,e){const i=De.setFromMatrixPosition(r.matrixWorld),s=i.clone();s.project(t),pt.set(s.x,s.y),o.setFromCamera(pt,t);const g=o.intersectObjects(e,!0);if(g.length){const l=g[0].distance;return i.distanceTo(o.ray.origin)<l}return!0}function Qt(r,t){if(t instanceof Te)return t.zoom;if(t instanceof je){const o=De.setFromMatrixPosition(r.matrixWorld),e=ot.setFromMatrixPosition(t.matrixWorld),i=t.fov*Math.PI/180,s=o.distanceTo(e);return 1/(2*Math.tan(i/2)*s)}else return 1}function Jt(r,t,o){if(t instanceof je||t instanceof Te){const e=De.setFromMatrixPosition(r.matrixWorld),i=ot.setFromMatrixPosition(t.matrixWorld),s=e.distanceTo(i),g=(o[1]-o[0])/(t.far-t.near),l=o[1]-g*t.far;return Math.round(g*s+l)}}const tt=r=>Math.abs(r)<1e-10?0:r;function At(r,t,o=""){let e="matrix3d(";for(let i=0;i!==16;i++)e+=tt(t[i]*r.elements[i])+(i!==15?",":")");return o+e}const en=(r=>t=>At(t,r))([1,-1,1,1,1,-1,1,1,1,-1,1,1,1,-1,1,1]),tn=(r=>(t,o)=>At(t,r(o),"translate(-50%,-50%)"))(r=>[1/r,1/r,1/r,1,-1/r,-1/r,-1/r,-1,1/r,1/r,1/r,1,1,1,1,1]);function nn(r){return r&&typeof r=="object"&&"current"in r}const mt=p.forwardRef(({children:r,eps:t=.001,style:o,className:e,prepend:i,center:s,fullscreen:g,portal:l,distanceFactor:d,sprite:D=!1,transform:u=!1,occlude:f,onOcclude:c,castShadow:b,receiveShadow:x,material:M,geometry:m,zIndexRange:E=[16777271,0],calculatePosition:C=Xt,as:y="div",wrapperClass:P,pointerEvents:A="auto",...w},Y)=>{const{gl:R,camera:O,scene:S,size:z,raycaster:Fe,events:te,viewport:Se}=J(),[U]=p.useState(()=>document.createElement(y)),me=p.useRef(),H=p.useRef(null),ne=p.useRef(0),ae=p.useRef([0,0]),Z=p.useRef(null),fe=p.useRef(null),oe=l?.current||te.connected||R.domElement.parentNode,V=p.useRef(null),de=p.useRef(!1),ge=p.useMemo(()=>f&&f!=="blending"||Array.isArray(f)&&f.length&&nn(f[0]),[f]);p.useLayoutEffect(()=>{const W=R.domElement;f&&f==="blending"?(W.style.zIndex=`${Math.floor(E[0]/2)}`,W.style.position="absolute",W.style.pointerEvents="none"):(W.style.zIndex=null,W.style.position=null,W.style.pointerEvents=null)},[f]),p.useLayoutEffect(()=>{if(H.current){const W=me.current=Rt.createRoot(U);if(S.updateMatrixWorld(),u)U.style.cssText="position:absolute;top:0;left:0;pointer-events:none;overflow:hidden;";else{const L=C(H.current,O,z);U.style.cssText=`position:absolute;top:0;left:0;transform:translate3d(${L[0]}px,${L[1]}px,0);transform-origin:0 0;`}return oe&&(i?oe.prepend(U):oe.appendChild(U)),()=>{oe&&oe.removeChild(U),W.unmount()}}},[oe,u]),p.useLayoutEffect(()=>{P&&(U.className=P)},[P]);const Me=p.useMemo(()=>u?{position:"absolute",top:0,left:0,width:z.width,height:z.height,transformStyle:"preserve-3d",pointerEvents:"none"}:{position:"absolute",transform:s?"translate3d(-50%,-50%,0)":"none",...g&&{top:-z.height/2,left:-z.width/2,width:z.width,height:z.height},...o},[o,s,g,z,u]),Ye=p.useMemo(()=>({position:"absolute",pointerEvents:A}),[A]);p.useLayoutEffect(()=>{if(de.current=!1,u){var W;(W=me.current)==null||W.render(p.createElement("div",{ref:Z,style:Me},p.createElement("div",{ref:fe,style:Ye},p.createElement("div",{ref:Y,className:e,style:o,children:r}))))}else{var L;(L=me.current)==null||L.render(p.createElement("div",{ref:Y,style:Me,className:e,children:r}))}});const le=p.useRef(!0);We(W=>{if(H.current){O.updateMatrixWorld(),H.current.updateWorldMatrix(!0,!1);const L=u?ae.current:C(H.current,O,z);if(u||Math.abs(ne.current-O.zoom)>t||Math.abs(ae.current[0]-L[0])>t||Math.abs(ae.current[1]-L[1])>t){const $=qt(H.current,O);let G=!1;ge&&(Array.isArray(f)?G=f.map(X=>X.current):f!=="blending"&&(G=[S]));const ce=le.current;if(G){const X=Kt(H.current,O,Fe,G);le.current=X&&!$}else le.current=!$;ce!==le.current&&(c?c(!le.current):U.style.display=le.current?"block":"none");const be=Math.floor(E[0]/2),Ve=f?ge?[E[0],be]:[be-1,0]:E;if(U.style.zIndex=`${Jt(H.current,O,Ve)}`,u){const[X,Pe]=[z.width/2,z.height/2],ye=O.projectionMatrix.elements[5]*Pe,{isOrthographicCamera:ze,top:Ge,left:Re,bottom:Ae,right:he}=O,Ze=en(O.matrixWorldInverse),$e=ze?`scale(${ye})translate(${tt(-(he+Re)/2)}px,${tt((Ge+Ae)/2)}px)`:`translateZ(${ye}px)`;let q=H.current.matrixWorld;D&&(q=O.matrixWorldInverse.clone().transpose().copyPosition(q).scale(H.current.scale),q.elements[3]=q.elements[7]=q.elements[11]=0,q.elements[15]=1),U.style.width=z.width+"px",U.style.height=z.height+"px",U.style.perspective=ze?"":`${ye}px`,Z.current&&fe.current&&(Z.current.style.transform=`${$e}${Ze}translate(${X}px,${Pe}px)`,fe.current.style.transform=tn(q,1/((d||10)/400)))}else{const X=d===void 0?1:Qt(H.current,O)*d;U.style.transform=`translate3d(${L[0]}px,${L[1]}px,0) scale(${X})`}ae.current=L,ne.current=O.zoom}}if(!ge&&V.current&&!de.current)if(u){if(Z.current){const L=Z.current.children[0];if(L!=null&&L.clientWidth&&L!=null&&L.clientHeight){const{isOrthographicCamera:$}=O;if($||m)w.scale&&(Array.isArray(w.scale)?w.scale instanceof T?V.current.scale.copy(w.scale.clone().divideScalar(1)):V.current.scale.set(1/w.scale[0],1/w.scale[1],1/w.scale[2]):V.current.scale.setScalar(1/w.scale));else{const G=(d||10)/400,ce=L.clientWidth*G,be=L.clientHeight*G;V.current.scale.set(ce,be,1)}de.current=!0}}}else{const L=U.children[0];if(L!=null&&L.clientWidth&&L!=null&&L.clientHeight){const $=1/Se.factor,G=L.clientWidth*$,ce=L.clientHeight*$;V.current.scale.set(G,ce,1),de.current=!0}V.current.lookAt(W.camera.position)}});const Ce=p.useMemo(()=>({vertexShader:u?void 0:`
          /*
            This shader is from the THREE's SpriteMaterial.
            We need to turn the backing plane into a Sprite
            (make it always face the camera) if "transfrom"
            is false.
          */
          #include <common>

          void main() {
            vec2 center = vec2(0., 1.);
            float rotation = 0.0;

            // This is somewhat arbitrary, but it seems to work well
            // Need to figure out how to derive this dynamically if it even matters
            float size = 0.03;

            vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
            vec2 scale;
            scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
            scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );

            bool isPerspective = isPerspectiveMatrix( projectionMatrix );
            if ( isPerspective ) scale *= - mvPosition.z;

            vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale * size;
            vec2 rotatedPosition;
            rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
            rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
            mvPosition.xy += rotatedPosition;

            gl_Position = projectionMatrix * mvPosition;
          }
      `,fragmentShader:`
        void main() {
          gl_FragColor = vec4(0.0, 0.0, 0.0, 0.0);
        }
      `}),[u]);return p.createElement("group",He({},w,{ref:H}),f&&!ge&&p.createElement("mesh",{castShadow:b,receiveShadow:x,ref:V},m||p.createElement("planeGeometry",null),M||p.createElement("shaderMaterial",{side:It,vertexShader:Ce.vertexShader,fragmentShader:Ce.fragmentShader})))}),_t=parseInt(Ut.replace(/\D+/g,"")),Ot=_t>=125?"uv1":"uv2";var on=Object.defineProperty,sn=(r,t,o)=>t in r?on(r,t,{enumerable:!0,configurable:!0,writable:!0,value:o}):r[t]=o,rn=(r,t,o)=>(sn(r,t+"",o),o);class an{constructor(){rn(this,"_listeners")}addEventListener(t,o){this._listeners===void 0&&(this._listeners={});const e=this._listeners;e[t]===void 0&&(e[t]=[]),e[t].indexOf(o)===-1&&e[t].push(o)}hasEventListener(t,o){if(this._listeners===void 0)return!1;const e=this._listeners;return e[t]!==void 0&&e[t].indexOf(o)!==-1}removeEventListener(t,o){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const s=i.indexOf(o);s!==-1&&i.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const e=this._listeners[t.type];if(e!==void 0){t.target=this;const i=e.slice(0);for(let s=0,g=i.length;s<g;s++)i[s].call(this,t);t.target=null}}}var ln=Object.defineProperty,cn=(r,t,o)=>t in r?ln(r,t,{enumerable:!0,configurable:!0,writable:!0,value:o}):r[t]=o,h=(r,t,o)=>(cn(r,typeof t!="symbol"?t+"":t,o),o);const Ue=new Nt,gt=new Bt,un=Math.cos(70*(Math.PI/180)),bt=(r,t)=>(r%t+t)%t;let fn=class extends an{constructor(t,o){super(),h(this,"object"),h(this,"domElement"),h(this,"enabled",!0),h(this,"target",new T),h(this,"minDistance",0),h(this,"maxDistance",1/0),h(this,"minZoom",0),h(this,"maxZoom",1/0),h(this,"minPolarAngle",0),h(this,"maxPolarAngle",Math.PI),h(this,"minAzimuthAngle",-1/0),h(this,"maxAzimuthAngle",1/0),h(this,"enableDamping",!1),h(this,"dampingFactor",.05),h(this,"enableZoom",!0),h(this,"zoomSpeed",1),h(this,"enableRotate",!0),h(this,"rotateSpeed",1),h(this,"enablePan",!0),h(this,"panSpeed",1),h(this,"screenSpacePanning",!0),h(this,"keyPanSpeed",7),h(this,"zoomToCursor",!1),h(this,"autoRotate",!1),h(this,"autoRotateSpeed",2),h(this,"reverseOrbit",!1),h(this,"reverseHorizontalOrbit",!1),h(this,"reverseVerticalOrbit",!1),h(this,"keys",{LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"}),h(this,"mouseButtons",{LEFT:ve.ROTATE,MIDDLE:ve.DOLLY,RIGHT:ve.PAN}),h(this,"touches",{ONE:xe.ROTATE,TWO:xe.DOLLY_PAN}),h(this,"target0"),h(this,"position0"),h(this,"zoom0"),h(this,"_domElementKeyEvents",null),h(this,"getPolarAngle"),h(this,"getAzimuthalAngle"),h(this,"setPolarAngle"),h(this,"setAzimuthalAngle"),h(this,"getDistance"),h(this,"getZoomScale"),h(this,"listenToKeyEvents"),h(this,"stopListenToKeyEvents"),h(this,"saveState"),h(this,"reset"),h(this,"update"),h(this,"connect"),h(this,"dispose"),h(this,"dollyIn"),h(this,"dollyOut"),h(this,"getScale"),h(this,"setScale"),this.object=t,this.domElement=o,this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this.getPolarAngle=()=>u.phi,this.getAzimuthalAngle=()=>u.theta,this.setPolarAngle=n=>{let a=bt(n,2*Math.PI),v=u.phi;v<0&&(v+=2*Math.PI),a<0&&(a+=2*Math.PI);let _=Math.abs(a-v);2*Math.PI-_<_&&(a<v?a+=2*Math.PI:v+=2*Math.PI),f.phi=a-v,e.update()},this.setAzimuthalAngle=n=>{let a=bt(n,2*Math.PI),v=u.theta;v<0&&(v+=2*Math.PI),a<0&&(a+=2*Math.PI);let _=Math.abs(a-v);2*Math.PI-_<_&&(a<v?a+=2*Math.PI:v+=2*Math.PI),f.theta=a-v,e.update()},this.getDistance=()=>e.object.position.distanceTo(e.target),this.listenToKeyEvents=n=>{n.addEventListener("keydown",Xe),this._domElementKeyEvents=n},this.stopListenToKeyEvents=()=>{this._domElementKeyEvents.removeEventListener("keydown",Xe),this._domElementKeyEvents=null},this.saveState=()=>{e.target0.copy(e.target),e.position0.copy(e.object.position),e.zoom0=e.object.zoom},this.reset=()=>{e.target.copy(e.target0),e.object.position.copy(e.position0),e.object.zoom=e.zoom0,e.object.updateProjectionMatrix(),e.dispatchEvent(i),e.update(),d=l.NONE},this.update=(()=>{const n=new T,a=new T(0,1,0),v=new ut().setFromUnitVectors(t.up,a),_=v.clone().invert(),I=new T,ie=new ut,ue=2*Math.PI;return function(){const lt=e.object.position;v.setFromUnitVectors(t.up,a),_.copy(v).invert(),n.copy(lt).sub(e.target),n.applyQuaternion(v),u.setFromVector3(n),e.autoRotate&&d===l.NONE&&Se(Fe()),e.enableDamping?(u.theta+=f.theta*e.dampingFactor,u.phi+=f.phi*e.dampingFactor):(u.theta+=f.theta,u.phi+=f.phi);let se=e.minAzimuthAngle,re=e.maxAzimuthAngle;isFinite(se)&&isFinite(re)&&(se<-Math.PI?se+=ue:se>Math.PI&&(se-=ue),re<-Math.PI?re+=ue:re>Math.PI&&(re-=ue),se<=re?u.theta=Math.max(se,Math.min(re,u.theta)):u.theta=u.theta>(se+re)/2?Math.max(se,u.theta):Math.min(re,u.theta)),u.phi=Math.max(e.minPolarAngle,Math.min(e.maxPolarAngle,u.phi)),u.makeSafe(),e.enableDamping===!0?e.target.addScaledVector(b,e.dampingFactor):e.target.add(b),e.zoomToCursor&&O||e.object.isOrthographicCamera?u.radius=V(u.radius):u.radius=V(u.radius*c),n.setFromSpherical(u),n.applyQuaternion(_),lt.copy(e.target).add(n),e.object.matrixAutoUpdate||e.object.updateMatrix(),e.object.lookAt(e.target),e.enableDamping===!0?(f.theta*=1-e.dampingFactor,f.phi*=1-e.dampingFactor,b.multiplyScalar(1-e.dampingFactor)):(f.set(0,0,0),b.set(0,0,0));let _e=!1;if(e.zoomToCursor&&O){let Oe=null;if(e.object instanceof je&&e.object.isPerspectiveCamera){const Le=n.length();Oe=V(Le*c);const Ie=Le-Oe;e.object.position.addScaledVector(Y,Ie),e.object.updateMatrixWorld()}else if(e.object.isOrthographicCamera){const Le=new T(R.x,R.y,0);Le.unproject(e.object),e.object.zoom=Math.max(e.minZoom,Math.min(e.maxZoom,e.object.zoom/c)),e.object.updateProjectionMatrix(),_e=!0;const Ie=new T(R.x,R.y,0);Ie.unproject(e.object),e.object.position.sub(Ie).add(Le),e.object.updateMatrixWorld(),Oe=n.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),e.zoomToCursor=!1;Oe!==null&&(e.screenSpacePanning?e.target.set(0,0,-1).transformDirection(e.object.matrix).multiplyScalar(Oe).add(e.object.position):(Ue.origin.copy(e.object.position),Ue.direction.set(0,0,-1).transformDirection(e.object.matrix),Math.abs(e.object.up.dot(Ue.direction))<un?t.lookAt(e.target):(gt.setFromNormalAndCoplanarPoint(e.object.up,e.target),Ue.intersectPlane(gt,e.target))))}else e.object instanceof Te&&e.object.isOrthographicCamera&&(_e=c!==1,_e&&(e.object.zoom=Math.max(e.minZoom,Math.min(e.maxZoom,e.object.zoom/c)),e.object.updateProjectionMatrix()));return c=1,O=!1,_e||I.distanceToSquared(e.object.position)>D||8*(1-ie.dot(e.object.quaternion))>D?(e.dispatchEvent(i),I.copy(e.object.position),ie.copy(e.object.quaternion),_e=!1,!0):!1}})(),this.connect=n=>{e.domElement=n,e.domElement.style.touchAction="none",e.domElement.addEventListener("contextmenu",rt),e.domElement.addEventListener("pointerdown",Re),e.domElement.addEventListener("pointercancel",he),e.domElement.addEventListener("wheel",q)},this.dispose=()=>{var n,a,v,_,I,ie;e.domElement&&(e.domElement.style.touchAction="auto"),(n=e.domElement)==null||n.removeEventListener("contextmenu",rt),(a=e.domElement)==null||a.removeEventListener("pointerdown",Re),(v=e.domElement)==null||v.removeEventListener("pointercancel",he),(_=e.domElement)==null||_.removeEventListener("wheel",q),(I=e.domElement)==null||I.ownerDocument.removeEventListener("pointermove",Ae),(ie=e.domElement)==null||ie.ownerDocument.removeEventListener("pointerup",he),e._domElementKeyEvents!==null&&e._domElementKeyEvents.removeEventListener("keydown",Xe)};const e=this,i={type:"change"},s={type:"start"},g={type:"end"},l={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6};let d=l.NONE;const D=1e-6,u=new ct,f=new ct;let c=1;const b=new T,x=new F,M=new F,m=new F,E=new F,C=new F,y=new F,P=new F,A=new F,w=new F,Y=new T,R=new F;let O=!1;const S=[],z={};function Fe(){return 2*Math.PI/60/60*e.autoRotateSpeed}function te(){return Math.pow(.95,e.zoomSpeed)}function Se(n){e.reverseOrbit||e.reverseHorizontalOrbit?f.theta+=n:f.theta-=n}function U(n){e.reverseOrbit||e.reverseVerticalOrbit?f.phi+=n:f.phi-=n}const me=(()=>{const n=new T;return function(v,_){n.setFromMatrixColumn(_,0),n.multiplyScalar(-v),b.add(n)}})(),H=(()=>{const n=new T;return function(v,_){e.screenSpacePanning===!0?n.setFromMatrixColumn(_,1):(n.setFromMatrixColumn(_,0),n.crossVectors(e.object.up,n)),n.multiplyScalar(v),b.add(n)}})(),ne=(()=>{const n=new T;return function(v,_){const I=e.domElement;if(I&&e.object instanceof je&&e.object.isPerspectiveCamera){const ie=e.object.position;n.copy(ie).sub(e.target);let ue=n.length();ue*=Math.tan(e.object.fov/2*Math.PI/180),me(2*v*ue/I.clientHeight,e.object.matrix),H(2*_*ue/I.clientHeight,e.object.matrix)}else I&&e.object instanceof Te&&e.object.isOrthographicCamera?(me(v*(e.object.right-e.object.left)/e.object.zoom/I.clientWidth,e.object.matrix),H(_*(e.object.top-e.object.bottom)/e.object.zoom/I.clientHeight,e.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),e.enablePan=!1)}})();function ae(n){e.object instanceof je&&e.object.isPerspectiveCamera||e.object instanceof Te&&e.object.isOrthographicCamera?c=n:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),e.enableZoom=!1)}function Z(n){ae(c/n)}function fe(n){ae(c*n)}function oe(n){if(!e.zoomToCursor||!e.domElement)return;O=!0;const a=e.domElement.getBoundingClientRect(),v=n.clientX-a.left,_=n.clientY-a.top,I=a.width,ie=a.height;R.x=v/I*2-1,R.y=-(_/ie)*2+1,Y.set(R.x,R.y,1).unproject(e.object).sub(e.object.position).normalize()}function V(n){return Math.max(e.minDistance,Math.min(e.maxDistance,n))}function de(n){x.set(n.clientX,n.clientY)}function ge(n){oe(n),P.set(n.clientX,n.clientY)}function Me(n){E.set(n.clientX,n.clientY)}function Ye(n){M.set(n.clientX,n.clientY),m.subVectors(M,x).multiplyScalar(e.rotateSpeed);const a=e.domElement;a&&(Se(2*Math.PI*m.x/a.clientHeight),U(2*Math.PI*m.y/a.clientHeight)),x.copy(M),e.update()}function le(n){A.set(n.clientX,n.clientY),w.subVectors(A,P),w.y>0?Z(te()):w.y<0&&fe(te()),P.copy(A),e.update()}function Ce(n){C.set(n.clientX,n.clientY),y.subVectors(C,E).multiplyScalar(e.panSpeed),ne(y.x,y.y),E.copy(C),e.update()}function W(n){oe(n),n.deltaY<0?fe(te()):n.deltaY>0&&Z(te()),e.update()}function L(n){let a=!1;switch(n.code){case e.keys.UP:ne(0,e.keyPanSpeed),a=!0;break;case e.keys.BOTTOM:ne(0,-e.keyPanSpeed),a=!0;break;case e.keys.LEFT:ne(e.keyPanSpeed,0),a=!0;break;case e.keys.RIGHT:ne(-e.keyPanSpeed,0),a=!0;break}a&&(n.preventDefault(),e.update())}function $(){if(S.length==1)x.set(S[0].pageX,S[0].pageY);else{const n=.5*(S[0].pageX+S[1].pageX),a=.5*(S[0].pageY+S[1].pageY);x.set(n,a)}}function G(){if(S.length==1)E.set(S[0].pageX,S[0].pageY);else{const n=.5*(S[0].pageX+S[1].pageX),a=.5*(S[0].pageY+S[1].pageY);E.set(n,a)}}function ce(){const n=S[0].pageX-S[1].pageX,a=S[0].pageY-S[1].pageY,v=Math.sqrt(n*n+a*a);P.set(0,v)}function be(){e.enableZoom&&ce(),e.enablePan&&G()}function Ve(){e.enableZoom&&ce(),e.enableRotate&&$()}function X(n){if(S.length==1)M.set(n.pageX,n.pageY);else{const v=qe(n),_=.5*(n.pageX+v.x),I=.5*(n.pageY+v.y);M.set(_,I)}m.subVectors(M,x).multiplyScalar(e.rotateSpeed);const a=e.domElement;a&&(Se(2*Math.PI*m.x/a.clientHeight),U(2*Math.PI*m.y/a.clientHeight)),x.copy(M)}function Pe(n){if(S.length==1)C.set(n.pageX,n.pageY);else{const a=qe(n),v=.5*(n.pageX+a.x),_=.5*(n.pageY+a.y);C.set(v,_)}y.subVectors(C,E).multiplyScalar(e.panSpeed),ne(y.x,y.y),E.copy(C)}function ye(n){const a=qe(n),v=n.pageX-a.x,_=n.pageY-a.y,I=Math.sqrt(v*v+_*_);A.set(0,I),w.set(0,Math.pow(A.y/P.y,e.zoomSpeed)),Z(w.y),P.copy(A)}function ze(n){e.enableZoom&&ye(n),e.enablePan&&Pe(n)}function Ge(n){e.enableZoom&&ye(n),e.enableRotate&&X(n)}function Re(n){var a,v;e.enabled!==!1&&(S.length===0&&((a=e.domElement)==null||a.ownerDocument.addEventListener("pointermove",Ae),(v=e.domElement)==null||v.ownerDocument.addEventListener("pointerup",he)),Ct(n),n.pointerType==="touch"?Tt(n):Ze(n))}function Ae(n){e.enabled!==!1&&(n.pointerType==="touch"?Dt(n):$e(n))}function he(n){var a,v,_;zt(n),S.length===0&&((a=e.domElement)==null||a.releasePointerCapture(n.pointerId),(v=e.domElement)==null||v.ownerDocument.removeEventListener("pointermove",Ae),(_=e.domElement)==null||_.ownerDocument.removeEventListener("pointerup",he)),e.dispatchEvent(g),d=l.NONE}function Ze(n){let a;switch(n.button){case 0:a=e.mouseButtons.LEFT;break;case 1:a=e.mouseButtons.MIDDLE;break;case 2:a=e.mouseButtons.RIGHT;break;default:a=-1}switch(a){case ve.DOLLY:if(e.enableZoom===!1)return;ge(n),d=l.DOLLY;break;case ve.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(e.enablePan===!1)return;Me(n),d=l.PAN}else{if(e.enableRotate===!1)return;de(n),d=l.ROTATE}break;case ve.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(e.enableRotate===!1)return;de(n),d=l.ROTATE}else{if(e.enablePan===!1)return;Me(n),d=l.PAN}break;default:d=l.NONE}d!==l.NONE&&e.dispatchEvent(s)}function $e(n){if(e.enabled!==!1)switch(d){case l.ROTATE:if(e.enableRotate===!1)return;Ye(n);break;case l.DOLLY:if(e.enableZoom===!1)return;le(n);break;case l.PAN:if(e.enablePan===!1)return;Ce(n);break}}function q(n){e.enabled===!1||e.enableZoom===!1||d!==l.NONE&&d!==l.ROTATE||(n.preventDefault(),e.dispatchEvent(s),W(n),e.dispatchEvent(g))}function Xe(n){e.enabled===!1||e.enablePan===!1||L(n)}function Tt(n){switch(at(n),S.length){case 1:switch(e.touches.ONE){case xe.ROTATE:if(e.enableRotate===!1)return;$(),d=l.TOUCH_ROTATE;break;case xe.PAN:if(e.enablePan===!1)return;G(),d=l.TOUCH_PAN;break;default:d=l.NONE}break;case 2:switch(e.touches.TWO){case xe.DOLLY_PAN:if(e.enableZoom===!1&&e.enablePan===!1)return;be(),d=l.TOUCH_DOLLY_PAN;break;case xe.DOLLY_ROTATE:if(e.enableZoom===!1&&e.enableRotate===!1)return;Ve(),d=l.TOUCH_DOLLY_ROTATE;break;default:d=l.NONE}break;default:d=l.NONE}d!==l.NONE&&e.dispatchEvent(s)}function Dt(n){switch(at(n),d){case l.TOUCH_ROTATE:if(e.enableRotate===!1)return;X(n),e.update();break;case l.TOUCH_PAN:if(e.enablePan===!1)return;Pe(n),e.update();break;case l.TOUCH_DOLLY_PAN:if(e.enableZoom===!1&&e.enablePan===!1)return;ze(n),e.update();break;case l.TOUCH_DOLLY_ROTATE:if(e.enableZoom===!1&&e.enableRotate===!1)return;Ge(n),e.update();break;default:d=l.NONE}}function rt(n){e.enabled!==!1&&n.preventDefault()}function Ct(n){S.push(n)}function zt(n){delete z[n.pointerId];for(let a=0;a<S.length;a++)if(S[a].pointerId==n.pointerId){S.splice(a,1);return}}function at(n){let a=z[n.pointerId];a===void 0&&(a=new F,z[n.pointerId]=a),a.set(n.pageX,n.pageY)}function qe(n){const a=n.pointerId===S[0].pointerId?S[1]:S[0];return z[a.pointerId]}this.dollyIn=(n=te())=>{fe(n),e.update()},this.dollyOut=(n=te())=>{Z(n),e.update()},this.getScale=()=>c,this.setScale=n=>{ae(n),e.update()},this.getZoomScale=()=>te(),o!==void 0&&this.connect(o),this.update()}};const yt=new nt,Ne=new T;class it extends kt{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";const t=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],o=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],e=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(e),this.setAttribute("position",new ft(t,3)),this.setAttribute("uv",new ft(o,2))}applyMatrix4(t){const o=this.attributes.instanceStart,e=this.attributes.instanceEnd;return o!==void 0&&(o.applyMatrix4(t),e.applyMatrix4(t),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(t){let o;t instanceof Float32Array?o=t:Array.isArray(t)&&(o=new Float32Array(t));const e=new et(o,6,1);return this.setAttribute("instanceStart",new we(e,3,0)),this.setAttribute("instanceEnd",new we(e,3,3)),this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(t,o=3){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));const i=new et(e,o*2,1);return this.setAttribute("instanceColorStart",new we(i,o,0)),this.setAttribute("instanceColorEnd",new we(i,o,o)),this}fromWireframeGeometry(t){return this.setPositions(t.attributes.position.array),this}fromEdgesGeometry(t){return this.setPositions(t.attributes.position.array),this}fromMesh(t){return this.fromWireframeGeometry(new Ht(t.geometry)),this}fromLineSegments(t){const o=t.geometry;return this.setPositions(o.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new nt);const t=this.attributes.instanceStart,o=this.attributes.instanceEnd;t!==void 0&&o!==void 0&&(this.boundingBox.setFromBufferAttribute(t),yt.setFromBufferAttribute(o),this.boundingBox.union(yt))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new St),this.boundingBox===null&&this.computeBoundingBox();const t=this.attributes.instanceStart,o=this.attributes.instanceEnd;if(t!==void 0&&o!==void 0){const e=this.boundingSphere.center;this.boundingBox.getCenter(e);let i=0;for(let s=0,g=t.count;s<g;s++)Ne.fromBufferAttribute(t,s),i=Math.max(i,e.distanceToSquared(Ne)),Ne.fromBufferAttribute(o,s),i=Math.max(i,e.distanceToSquared(Ne));this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}applyMatrix(t){return console.warn("THREE.LineSegmentsGeometry: applyMatrix() has been renamed to applyMatrix4()."),this.applyMatrix4(t)}}class Lt extends it{constructor(){super(),this.isLineGeometry=!0,this.type="LineGeometry"}setPositions(t){const o=t.length-3,e=new Float32Array(2*o);for(let i=0;i<o;i+=3)e[2*i]=t[i],e[2*i+1]=t[i+1],e[2*i+2]=t[i+2],e[2*i+3]=t[i+3],e[2*i+4]=t[i+4],e[2*i+5]=t[i+5];return super.setPositions(e),this}setColors(t,o=3){const e=t.length-o,i=new Float32Array(2*e);if(o===3)for(let s=0;s<e;s+=o)i[2*s]=t[s],i[2*s+1]=t[s+1],i[2*s+2]=t[s+2],i[2*s+3]=t[s+3],i[2*s+4]=t[s+4],i[2*s+5]=t[s+5];else for(let s=0;s<e;s+=o)i[2*s]=t[s],i[2*s+1]=t[s+1],i[2*s+2]=t[s+2],i[2*s+3]=t[s+3],i[2*s+4]=t[s+4],i[2*s+5]=t[s+5],i[2*s+6]=t[s+6],i[2*s+7]=t[s+7];return super.setColors(i,o),this}fromLine(t){const o=t.geometry;return this.setPositions(o.attributes.position.array),this}}class st extends Wt{constructor(t){super({type:"LineMaterial",uniforms:dt.clone(dt.merge([ht.common,ht.fog,{worldUnits:{value:1},linewidth:{value:1},resolution:{value:new F(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}}])),vertexShader:`
				#include <common>
				#include <fog_pars_vertex>
				#include <logdepthbuf_pars_vertex>
				#include <clipping_planes_pars_vertex>

				uniform float linewidth;
				uniform vec2 resolution;

				attribute vec3 instanceStart;
				attribute vec3 instanceEnd;

				#ifdef USE_COLOR
					#ifdef USE_LINE_COLOR_ALPHA
						varying vec4 vLineColor;
						attribute vec4 instanceColorStart;
						attribute vec4 instanceColorEnd;
					#else
						varying vec3 vLineColor;
						attribute vec3 instanceColorStart;
						attribute vec3 instanceColorEnd;
					#endif
				#endif

				#ifdef WORLD_UNITS

					varying vec4 worldPos;
					varying vec3 worldStart;
					varying vec3 worldEnd;

					#ifdef USE_DASH

						varying vec2 vUv;

					#endif

				#else

					varying vec2 vUv;

				#endif

				#ifdef USE_DASH

					uniform float dashScale;
					attribute float instanceDistanceStart;
					attribute float instanceDistanceEnd;
					varying float vLineDistance;

				#endif

				void trimSegment( const in vec4 start, inout vec4 end ) {

					// trim end segment so it terminates between the camera plane and the near plane

					// conservative estimate of the near plane
					float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
					float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column
					float nearEstimate = - 0.5 * b / a;

					float alpha = ( nearEstimate - start.z ) / ( end.z - start.z );

					end.xyz = mix( start.xyz, end.xyz, alpha );

				}

				void main() {

					#ifdef USE_COLOR

						vLineColor = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

					#endif

					#ifdef USE_DASH

						vLineDistance = ( position.y < 0.5 ) ? dashScale * instanceDistanceStart : dashScale * instanceDistanceEnd;
						vUv = uv;

					#endif

					float aspect = resolution.x / resolution.y;

					// camera space
					vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
					vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

					#ifdef WORLD_UNITS

						worldStart = start.xyz;
						worldEnd = end.xyz;

					#else

						vUv = uv;

					#endif

					// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
					// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
					// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
					// perhaps there is a more elegant solution -- WestLangley

					bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

					if ( perspective ) {

						if ( start.z < 0.0 && end.z >= 0.0 ) {

							trimSegment( start, end );

						} else if ( end.z < 0.0 && start.z >= 0.0 ) {

							trimSegment( end, start );

						}

					}

					// clip space
					vec4 clipStart = projectionMatrix * start;
					vec4 clipEnd = projectionMatrix * end;

					// ndc space
					vec3 ndcStart = clipStart.xyz / clipStart.w;
					vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

					// direction
					vec2 dir = ndcEnd.xy - ndcStart.xy;

					// account for clip-space aspect ratio
					dir.x *= aspect;
					dir = normalize( dir );

					#ifdef WORLD_UNITS

						// get the offset direction as perpendicular to the view vector
						vec3 worldDir = normalize( end.xyz - start.xyz );
						vec3 offset;
						if ( position.y < 0.5 ) {

							offset = normalize( cross( start.xyz, worldDir ) );

						} else {

							offset = normalize( cross( end.xyz, worldDir ) );

						}

						// sign flip
						if ( position.x < 0.0 ) offset *= - 1.0;

						float forwardOffset = dot( worldDir, vec3( 0.0, 0.0, 1.0 ) );

						// don't extend the line if we're rendering dashes because we
						// won't be rendering the endcaps
						#ifndef USE_DASH

							// extend the line bounds to encompass  endcaps
							start.xyz += - worldDir * linewidth * 0.5;
							end.xyz += worldDir * linewidth * 0.5;

							// shift the position of the quad so it hugs the forward edge of the line
							offset.xy -= dir * forwardOffset;
							offset.z += 0.5;

						#endif

						// endcaps
						if ( position.y > 1.0 || position.y < 0.0 ) {

							offset.xy += dir * 2.0 * forwardOffset;

						}

						// adjust for linewidth
						offset *= linewidth * 0.5;

						// set the world position
						worldPos = ( position.y < 0.5 ) ? start : end;
						worldPos.xyz += offset;

						// project the worldpos
						vec4 clip = projectionMatrix * worldPos;

						// shift the depth of the projected points so the line
						// segments overlap neatly
						vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;
						clip.z = clipPose.z * clip.w;

					#else

						vec2 offset = vec2( dir.y, - dir.x );
						// undo aspect ratio adjustment
						dir.x /= aspect;
						offset.x /= aspect;

						// sign flip
						if ( position.x < 0.0 ) offset *= - 1.0;

						// endcaps
						if ( position.y < 0.0 ) {

							offset += - dir;

						} else if ( position.y > 1.0 ) {

							offset += dir;

						}

						// adjust for linewidth
						offset *= linewidth;

						// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
						offset /= resolution.y;

						// select end
						vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

						// back to clip space
						offset *= clip.w;

						clip.xy += offset;

					#endif

					gl_Position = clip;

					vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

					#include <logdepthbuf_vertex>
					#include <clipping_planes_vertex>
					#include <fog_vertex>

				}
			`,fragmentShader:`
				uniform vec3 diffuse;
				uniform float opacity;
				uniform float linewidth;

				#ifdef USE_DASH

					uniform float dashOffset;
					uniform float dashSize;
					uniform float gapSize;

				#endif

				varying float vLineDistance;

				#ifdef WORLD_UNITS

					varying vec4 worldPos;
					varying vec3 worldStart;
					varying vec3 worldEnd;

					#ifdef USE_DASH

						varying vec2 vUv;

					#endif

				#else

					varying vec2 vUv;

				#endif

				#include <common>
				#include <fog_pars_fragment>
				#include <logdepthbuf_pars_fragment>
				#include <clipping_planes_pars_fragment>

				#ifdef USE_COLOR
					#ifdef USE_LINE_COLOR_ALPHA
						varying vec4 vLineColor;
					#else
						varying vec3 vLineColor;
					#endif
				#endif

				vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

					float mua;
					float mub;

					vec3 p13 = p1 - p3;
					vec3 p43 = p4 - p3;

					vec3 p21 = p2 - p1;

					float d1343 = dot( p13, p43 );
					float d4321 = dot( p43, p21 );
					float d1321 = dot( p13, p21 );
					float d4343 = dot( p43, p43 );
					float d2121 = dot( p21, p21 );

					float denom = d2121 * d4343 - d4321 * d4321;

					float numer = d1343 * d4321 - d1321 * d4343;

					mua = numer / denom;
					mua = clamp( mua, 0.0, 1.0 );
					mub = ( d1343 + d4321 * ( mua ) ) / d4343;
					mub = clamp( mub, 0.0, 1.0 );

					return vec2( mua, mub );

				}

				void main() {

					#include <clipping_planes_fragment>

					#ifdef USE_DASH

						if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

						if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

					#endif

					float alpha = opacity;

					#ifdef WORLD_UNITS

						// Find the closest points on the view ray and the line segment
						vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
						vec3 lineDir = worldEnd - worldStart;
						vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

						vec3 p1 = worldStart + lineDir * params.x;
						vec3 p2 = rayEnd * params.y;
						vec3 delta = p1 - p2;
						float len = length( delta );
						float norm = len / linewidth;

						#ifndef USE_DASH

							#ifdef USE_ALPHA_TO_COVERAGE

								float dnorm = fwidth( norm );
								alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

							#else

								if ( norm > 0.5 ) {

									discard;

								}

							#endif

						#endif

					#else

						#ifdef USE_ALPHA_TO_COVERAGE

							// artifacts appear on some hardware if a derivative is taken within a conditional
							float a = vUv.x;
							float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
							float len2 = a * a + b * b;
							float dlen = fwidth( len2 );

							if ( abs( vUv.y ) > 1.0 ) {

								alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

							}

						#else

							if ( abs( vUv.y ) > 1.0 ) {

								float a = vUv.x;
								float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
								float len2 = a * a + b * b;

								if ( len2 > 1.0 ) discard;

							}

						#endif

					#endif

					vec4 diffuseColor = vec4( diffuse, alpha );
					#ifdef USE_COLOR
						#ifdef USE_LINE_COLOR_ALPHA
							diffuseColor *= vLineColor;
						#else
							diffuseColor.rgb *= vLineColor;
						#endif
					#endif

					#include <logdepthbuf_fragment>

					gl_FragColor = diffuseColor;

					#include <tonemapping_fragment>
					#include <${_t>=154?"colorspace_fragment":"encodings_fragment"}>
					#include <fog_fragment>
					#include <premultiplied_alpha_fragment>

				}
			`,clipping:!0}),this.isLineMaterial=!0,this.onBeforeCompile=function(){this.transparent?this.defines.USE_LINE_COLOR_ALPHA="1":delete this.defines.USE_LINE_COLOR_ALPHA},Object.defineProperties(this,{color:{enumerable:!0,get:function(){return this.uniforms.diffuse.value},set:function(o){this.uniforms.diffuse.value=o}},worldUnits:{enumerable:!0,get:function(){return"WORLD_UNITS"in this.defines},set:function(o){o===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}},linewidth:{enumerable:!0,get:function(){return this.uniforms.linewidth.value},set:function(o){this.uniforms.linewidth.value=o}},dashed:{enumerable:!0,get:function(){return"USE_DASH"in this.defines},set(o){!!o!="USE_DASH"in this.defines&&(this.needsUpdate=!0),o===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}},dashScale:{enumerable:!0,get:function(){return this.uniforms.dashScale.value},set:function(o){this.uniforms.dashScale.value=o}},dashSize:{enumerable:!0,get:function(){return this.uniforms.dashSize.value},set:function(o){this.uniforms.dashSize.value=o}},dashOffset:{enumerable:!0,get:function(){return this.uniforms.dashOffset.value},set:function(o){this.uniforms.dashOffset.value=o}},gapSize:{enumerable:!0,get:function(){return this.uniforms.gapSize.value},set:function(o){this.uniforms.gapSize.value=o}},opacity:{enumerable:!0,get:function(){return this.uniforms.opacity.value},set:function(o){this.uniforms.opacity.value=o}},resolution:{enumerable:!0,get:function(){return this.uniforms.resolution.value},set:function(o){this.uniforms.resolution.value.copy(o)}},alphaToCoverage:{enumerable:!0,get:function(){return"USE_ALPHA_TO_COVERAGE"in this.defines},set:function(o){!!o!="USE_ALPHA_TO_COVERAGE"in this.defines&&(this.needsUpdate=!0),o===!0?(this.defines.USE_ALPHA_TO_COVERAGE="",this.extensions.derivatives=!0):(delete this.defines.USE_ALPHA_TO_COVERAGE,this.extensions.derivatives=!1)}}}),this.setValues(t)}}const Ke=new Ee,vt=new T,xt=new T,N=new Ee,B=new Ee,K=new Ee,Qe=new T,Je=new Vt,k=new Yt,wt=new T,Be=new nt,ke=new St,Q=new Ee;let ee,pe;function Et(r,t,o){return Q.set(0,0,-t,1).applyMatrix4(r.projectionMatrix),Q.multiplyScalar(1/Q.w),Q.x=pe/o.width,Q.y=pe/o.height,Q.applyMatrix4(r.projectionMatrixInverse),Q.multiplyScalar(1/Q.w),Math.abs(Math.max(Q.x,Q.y))}function dn(r,t){const o=r.matrixWorld,e=r.geometry,i=e.attributes.instanceStart,s=e.attributes.instanceEnd,g=Math.min(e.instanceCount,i.count);for(let l=0,d=g;l<d;l++){k.start.fromBufferAttribute(i,l),k.end.fromBufferAttribute(s,l),k.applyMatrix4(o);const D=new T,u=new T;ee.distanceSqToSegment(k.start,k.end,u,D),u.distanceTo(D)<pe*.5&&t.push({point:u,pointOnLine:D,distance:ee.origin.distanceTo(u),object:r,face:null,faceIndex:l,uv:null,[Ot]:null})}}function hn(r,t,o){const e=t.projectionMatrix,s=r.material.resolution,g=r.matrixWorld,l=r.geometry,d=l.attributes.instanceStart,D=l.attributes.instanceEnd,u=Math.min(l.instanceCount,d.count),f=-t.near;ee.at(1,K),K.w=1,K.applyMatrix4(t.matrixWorldInverse),K.applyMatrix4(e),K.multiplyScalar(1/K.w),K.x*=s.x/2,K.y*=s.y/2,K.z=0,Qe.copy(K),Je.multiplyMatrices(t.matrixWorldInverse,g);for(let c=0,b=u;c<b;c++){if(N.fromBufferAttribute(d,c),B.fromBufferAttribute(D,c),N.w=1,B.w=1,N.applyMatrix4(Je),B.applyMatrix4(Je),N.z>f&&B.z>f)continue;if(N.z>f){const y=N.z-B.z,P=(N.z-f)/y;N.lerp(B,P)}else if(B.z>f){const y=B.z-N.z,P=(B.z-f)/y;B.lerp(N,P)}N.applyMatrix4(e),B.applyMatrix4(e),N.multiplyScalar(1/N.w),B.multiplyScalar(1/B.w),N.x*=s.x/2,N.y*=s.y/2,B.x*=s.x/2,B.y*=s.y/2,k.start.copy(N),k.start.z=0,k.end.copy(B),k.end.z=0;const M=k.closestPointToPointParameter(Qe,!0);k.at(M,wt);const m=Mt.lerp(N.z,B.z,M),E=m>=-1&&m<=1,C=Qe.distanceTo(wt)<pe*.5;if(E&&C){k.start.fromBufferAttribute(d,c),k.end.fromBufferAttribute(D,c),k.start.applyMatrix4(g),k.end.applyMatrix4(g);const y=new T,P=new T;ee.distanceSqToSegment(k.start,k.end,P,y),o.push({point:P,pointOnLine:y,distance:ee.origin.distanceTo(P),object:r,face:null,faceIndex:c,uv:null,[Ot]:null})}}}class jt extends Ft{constructor(t=new it,o=new st({color:Math.random()*16777215})){super(t,o),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){const t=this.geometry,o=t.attributes.instanceStart,e=t.attributes.instanceEnd,i=new Float32Array(2*o.count);for(let g=0,l=0,d=o.count;g<d;g++,l+=2)vt.fromBufferAttribute(o,g),xt.fromBufferAttribute(e,g),i[l]=l===0?0:i[l-1],i[l+1]=i[l]+vt.distanceTo(xt);const s=new et(i,2,1);return t.setAttribute("instanceDistanceStart",new we(s,1,0)),t.setAttribute("instanceDistanceEnd",new we(s,1,1)),this}raycast(t,o){const e=this.material.worldUnits,i=t.camera;i===null&&!e&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');const s=t.params.Line2!==void 0&&t.params.Line2.threshold||0;ee=t.ray;const g=this.matrixWorld,l=this.geometry,d=this.material;pe=d.linewidth+s,l.boundingSphere===null&&l.computeBoundingSphere(),ke.copy(l.boundingSphere).applyMatrix4(g);let D;if(e)D=pe*.5;else{const f=Math.max(i.near,ke.distanceToPoint(ee.origin));D=Et(i,f,d.resolution)}if(ke.radius+=D,ee.intersectsSphere(ke)===!1)return;l.boundingBox===null&&l.computeBoundingBox(),Be.copy(l.boundingBox).applyMatrix4(g);let u;if(e)u=pe*.5;else{const f=Math.max(i.near,Be.distanceToPoint(ee.origin));u=Et(i,f,d.resolution)}Be.expandByScalar(u),ee.intersectsBox(Be)!==!1&&(e?dn(this,o):hn(this,i,o))}onBeforeRender(t){const o=this.material.uniforms;o&&o.resolution&&(t.getViewport(Ke),this.material.uniforms.resolution.value.set(Ke.z,Ke.w))}}class pn extends jt{constructor(t=new Lt,o=new st({color:Math.random()*16777215})){super(t,o),this.isLine2=!0,this.type="Line2"}}const mn=p.forwardRef(function({points:t,color:o=16777215,vertexColors:e,linewidth:i,lineWidth:s,segments:g,dashed:l,...d},D){var u,f;const c=J(E=>E.size),b=p.useMemo(()=>g?new jt:new pn,[g]),[x]=p.useState(()=>new st),M=(e==null||(u=e[0])==null?void 0:u.length)===4?4:3,m=p.useMemo(()=>{const E=g?new it:new Lt,C=t.map(y=>{const P=Array.isArray(y);return y instanceof T||y instanceof Ee?[y.x,y.y,y.z]:y instanceof F?[y.x,y.y,0]:P&&y.length===3?[y[0],y[1],y[2]]:P&&y.length===2?[y[0],y[1],0]:y});if(E.setPositions(C.flat()),e){o=16777215;const y=e.map(P=>P instanceof Pt?P.toArray():P);E.setColors(y.flat(),M)}return E},[t,g,e,M]);return p.useLayoutEffect(()=>{b.computeLineDistances()},[t,b]),p.useLayoutEffect(()=>{l?x.defines.USE_DASH="":delete x.defines.USE_DASH,x.needsUpdate=!0},[l,x]),p.useEffect(()=>()=>{m.dispose(),x.dispose()},[m]),p.createElement("primitive",He({object:b,ref:D},d),p.createElement("primitive",{object:m,attach:"geometry"}),p.createElement("primitive",He({object:x,attach:"material",color:o,vertexColors:!!e,resolution:[c.width,c.height],linewidth:(f=i??s)!==null&&f!==void 0?f:1,dashed:l,transparent:M===4},d)))}),gn=p.forwardRef(({makeDefault:r,camera:t,regress:o,domElement:e,enableDamping:i=!0,keyEvents:s=!1,onChange:g,onStart:l,onEnd:d,...D},u)=>{const f=J(w=>w.invalidate),c=J(w=>w.camera),b=J(w=>w.gl),x=J(w=>w.events),M=J(w=>w.setEvents),m=J(w=>w.set),E=J(w=>w.get),C=J(w=>w.performance),y=t||c,P=e||x.connected||b.domElement,A=p.useMemo(()=>new fn(y),[y]);return We(()=>{A.enabled&&A.update()},-1),p.useEffect(()=>(s&&A.connect(s===!0?P:s),A.connect(P),()=>void A.dispose()),[s,P,o,A,f]),p.useEffect(()=>{const w=O=>{f(),o&&C.regress(),g&&g(O)},Y=O=>{l&&l(O)},R=O=>{d&&d(O)};return A.addEventListener("change",w),A.addEventListener("start",Y),A.addEventListener("end",R),()=>{A.removeEventListener("start",Y),A.removeEventListener("end",R),A.removeEventListener("change",w)}},[g,l,d,A,f,M]),p.useEffect(()=>{if(r){const w=E().controls;return m({controls:A}),()=>m({controls:w})}},[r,A]),p.createElement("primitive",He({ref:u,object:A,enableDamping:i},D))});function bn({edges:r,positionedByKey:t,selectedCategory:o,activeNodeKey:e,relatedNodeKeys:i,reducedMotion:s,inView:g}){const l=p.useRef(null),d=p.useMemo(()=>{const b=[];return r.forEach((x,M)=>{const m=t.get(x.from),E=t.get(x.to);if(!m||!E)return;const C=o!==null&&m.category!==o&&E.category!==o,y=e===null||i.has(m.key)||i.has(E.key),P=C?.035:e===null?1.15:y?1.6:.2;for(let A=0;A<3;A+=1)b.push({from:m,to:E,phase:(M/Math.max(r.length,1)+A/3)%1,color:new Pt(m.color).multiplyScalar(P)})}),b},[e,r,t,i,o]),D=p.useMemo(()=>new Float32Array(d.length*3),[d.length]),u=p.useMemo(()=>{const b=new Float32Array(d.length*3);return d.forEach((x,M)=>x.color.toArray(b,M*3)),b},[d]),f=p.useMemo(()=>new T,[]),c=p.useMemo(()=>new T,[]);return We(b=>{if(!g||s||!l.current)return;const x=l.current.geometry.getAttribute("position"),M=b.clock.elapsedTime;d.forEach((m,E)=>{const C=(M*.34+m.phase)%1;f.set(...m.from.position).lerp(c.set(...m.to.position),C),f.y+=Math.sin(C*Math.PI*2+m.phase*8)*.11,f.z+=Math.sin(C*Math.PI)*.1,x.setXYZ(E,f.x,f.y,f.z)}),x.needsUpdate=!0}),s?null:j.jsxs("points",{ref:l,visible:g,renderOrder:2,children:[j.jsxs("bufferGeometry",{children:[j.jsx("bufferAttribute",{attach:"attributes-position",args:[D,3]}),j.jsx("bufferAttribute",{attach:"attributes-color",args:[u,3]})]}),j.jsx("pointsMaterial",{size:.12,sizeAttenuation:!0,vertexColors:!0,transparent:!0,opacity:.94,depthWrite:!1,blending:Zt})]})}function yn({nodes:r,edges:t,selectedCategory:o,activeNodeKey:e,relatedNodeKeys:i,reducedMotion:s,inView:g,onHoverNode:l,onSelectNode:d}){const D=p.useRef(null),u=p.useMemo(()=>{const c=[...new Set(r.map(m=>m.category))],b=new Map(c.map(m=>[m,r.filter(E=>E.category===m).length])),x=new Map,M=new Map;return r.forEach(m=>{const E=c.indexOf(m.category),C=c.length,y=E/Math.max(C,1)*Math.PI*2,P=x.get(m.category)??0;x.set(m.category,P+1);const A=b.get(m.category)??1,w=P-(A-1)/2,Y=[Math.cos(y)*4.35,Math.sin(y)*2.25,Math.sin(y*2)*.38],R=[-Math.sin(y),Math.cos(y),0],O=[Y[0]+R[0]*w*.86,Y[1]+R[1]*w*.86,Y[2]+R[2]*w*.86],S=P%2===0?1:-1,z=Math.abs(R[1])>.72?[.18+S*.16,.1,.05]:[.18,.1+S*.5,.05];M.set(m.key,{...m,position:O,categoryPosition:Y,labelOffset:z})}),[...M.values()]},[r]),f=p.useMemo(()=>new Map(u.map(c=>[c.key,c])),[u]);return We((c,b)=>{if(s||!g||!D.current)return;const x=c.clock.elapsedTime;D.current.rotation.y=Mt.damp(D.current.rotation.y,Math.sin(x*.15)*.12,1.4,b)}),j.jsxs(j.Fragment,{children:[j.jsx("color",{attach:"background",args:["#111219"]}),j.jsx("ambientLight",{intensity:1.05}),j.jsx("directionalLight",{position:[-3,5,6],intensity:1.65,color:"#dcecff"}),j.jsx("pointLight",{position:[0,1,4],intensity:18,distance:13,color:"#b7f36a"}),j.jsx("pointLight",{position:[-4,-2,-1],intensity:9,distance:11,color:"#ff8a3d"}),j.jsx("pointLight",{position:[4,-1,2],intensity:7,distance:12,color:"#ff8a3d"}),j.jsxs("group",{ref:D,children:[t.map(c=>{const b=f.get(c.from),x=f.get(c.to);if(!b||!x)return null;const M=i.has(b.key)||i.has(x.key),m=o!==null&&b.category!==o&&x.category!==o;return j.jsx(mn,{points:[b.position,x.position],color:M?b.color:"#64717f",transparent:!0,opacity:m?.015:e===null?.2:M?.62:.06,lineWidth:M?1.15:.7},`${c.from}-${c.to}`)}),j.jsx(bn,{edges:t,positionedByKey:f,selectedCategory:o,activeNodeKey:e,relatedNodeKeys:i,reducedMotion:s,inView:g}),u.map(c=>{const b=e===c.key,x=o!==null&&c.category!==o,M=e===null||i.has(c.key),m=x?.14:M?1:.32;return j.jsxs("group",{position:c.position,onPointerOver:E=>{E.stopPropagation(),l(c.key)},onPointerOut:E=>{E.stopPropagation(),l(null)},onClick:E=>{E.stopPropagation(),d(c.key)},children:[j.jsxs("mesh",{scale:b?1.65:1,children:[j.jsx("sphereGeometry",{args:[.075,18,18]}),j.jsx("meshStandardMaterial",{color:c.color,emissive:c.color,emissiveIntensity:b?1.2:.42,transparent:!0,opacity:m})]}),j.jsx(mt,{center:!0,position:c.labelOffset,transform:!0,distanceFactor:8,sprite:!0,style:{pointerEvents:"none"},children:j.jsx("span",{className:"skills-3d-label",style:{color:b?"#ffffff":"#b9c3cf",opacity:m},children:c.name})})]},c.key)}),[...new Set(u.map(c=>c.category))].map(c=>{const b=u.find(M=>M.category===c);if(!b)return null;const x=o!==null&&o!==c;return j.jsx(mt,{center:!0,position:[b.categoryPosition[0]*1.2,b.categoryPosition[1]*1.2+(b.categoryPosition[1]>0?.6:b.categoryPosition[1]<0?-.6:0),b.categoryPosition[2]],transform:!0,distanceFactor:7,sprite:!0,style:{pointerEvents:"none"},children:j.jsx("span",{className:"skills-3d-category",style:{color:b.color,opacity:x?.18:.9},children:c})},c)})]}),j.jsx(gn,{makeDefault:!0,enableZoom:!1,enablePan:!1,enableDamping:!0,dampingFactor:.08,rotateSpeed:.48,autoRotate:!s&&g,autoRotateSpeed:.18,minPolarAngle:Math.PI/2-.58,maxPolarAngle:Math.PI/2+.58})]})}function Mn(r){return j.jsx(Gt,{"aria-label":"Interactive three-dimensional skills network",dpr:[1,1.3],camera:{position:[0,0,10.8],fov:40},frameloop:r.inView&&!r.reducedMotion?"always":"demand",gl:{alpha:!1,antialias:!0,powerPreference:"low-power"},onCreated:({gl:t})=>t.setClearColor("#111219",1),children:j.jsx(yn,{...r})})}export{Mn as default};
