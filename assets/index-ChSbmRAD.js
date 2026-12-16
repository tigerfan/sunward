(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=1e3,t=1001,n=1002,r=1003,i=1004,a=1005,o=1006,s=1007,c=1008,l=1009,u=1010,d=1011,f=1012,p=1013,m=1014,h=1015,g=1016,_=1017,v=1018,y=1020,b=35902,x=35899,S=1021,C=1022,w=1023,T=1026,E=1027,D=1028,O=1029,k=1030,A=1031,ee=1033,j=33776,M=33777,N=33778,P=33779,F=35840,I=35841,te=35842,ne=35843,re=36196,ie=37492,ae=37496,oe=37488,L=37489,R=37490,se=37491,ce=37808,le=37809,ue=37810,de=37811,fe=37812,pe=37813,me=37814,he=37815,ge=37816,_e=37817,ve=37818,ye=37819,be=37820,xe=37821,Se=36492,Ce=36494,we=36495,Te=36283,Ee=36284,De=36285,Oe=36286,ke=2300,Ae=2301,z=2302,je=2303,Me=2400,Ne=2401,B=2402,Pe=3200,Fe=3201,Ie=`srgb`,Le=`srgb-linear`,Re=`linear`,ze=`srgb`,Be=7680,Ve=35044,He=35048,Ue=2e3;function We(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Ge(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Ke(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function qe(){let e=Ke(`canvas`);return e.style.display=`block`,e}var Je={};function Ye(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Xe(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function Ze(...e){e=Xe(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function Qe(...e){e=Xe(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function $e(...e){let t=e.join(` `);t in Je||(Je[t]=!0,Ze(...e))}function et(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var tt={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},nt=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},rt=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),it=Math.PI/180,at=180/Math.PI;function ot(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(rt[e&255]+rt[e>>8&255]+rt[e>>16&255]+rt[e>>24&255]+`-`+rt[t&255]+rt[t>>8&255]+`-`+rt[t>>16&15|64]+rt[t>>24&255]+`-`+rt[n&63|128]+rt[n>>8&255]+`-`+rt[n>>16&255]+rt[n>>24&255]+rt[r&255]+rt[r>>8&255]+rt[r>>16&255]+rt[r>>24&255]).toLowerCase()}function st(e,t,n){return Math.max(t,Math.min(n,e))}function ct(e,t){return(e%t+t)%t}function lt(e,t,n){return(1-n)*e+n*t}function ut(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function dt(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ft(e,t){if(t.constructor===Float32Array)return e;let n=dt(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function pt(e,t){if(t.constructor===Float32Array)return e;let n=dt(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var V=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},mt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:Ze(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(st(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(gt.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(gt.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ht.copy(this).projectOnVector(e),this.sub(ht)}reflect(e){return this.sub(ht.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ht=new H,gt=new mt,_t=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return $e(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(vt.makeScale(e,t)),this}rotate(e){return $e(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(vt.makeRotation(-e)),this}translate(e,t){return $e(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(vt.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},vt=new _t,yt=new _t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bt=new _t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function xt(){let e={enabled:!0,workingColorSpace:Le,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Ct(e.r),e.g=Ct(e.g),e.b=Ct(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=wt(e.r),e.g=wt(e.g),e.b=wt(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Re:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[Le]:{primaries:t,whitePoint:r,transfer:Re,toXYZ:yt,fromXYZ:bt,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Ie},outputColorSpaceConfig:{drawingBufferColorSpace:Ie}},[Ie]:{primaries:t,whitePoint:r,transfer:ze,toXYZ:yt,fromXYZ:bt,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Ie}}}),e}var St=xt();function Ct(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function wt(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Tt,Et=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Tt===void 0&&(Tt=Ke(`canvas`)),Tt.width=e.width,Tt.height=e.height;let t=Tt.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Tt}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Ke(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Ct(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Ct(t[e]/255)*255):t[e]=Ct(t[e]);return{data:t,width:e.width,height:e.height}}return Ze(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Dt=0,Ot=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Dt++}),this.uuid=ot(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(kt(r[t].image)):e.push(kt(r[t]))}else e=kt(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function kt(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Et.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(Ze(`Texture: Unable to serialize Texture.`),{})}var At=0,jt=new H,Mt=class r extends nt{constructor(e=r.DEFAULT_IMAGE,n=r.DEFAULT_MAPPING,i=t,a=t,s=o,u=c,d=w,f=l,p=r.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:At++}),this.uuid=ot(),this.name=``,this.source=new Ot(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=s,this.minFilter=u,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new V(0,0),this.repeat=new V(1,1),this.center=new V(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new _t,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(jt).x}get height(){return this.source.getSize(jt).y}get depth(){return this.source.getSize(jt).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ze(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?Ze(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(r){if(this.mapping!==300)return r;if(r.applyMatrix3(this.matrix),r.x<0||r.x>1)switch(this.wrapS){case e:r.x-=Math.floor(r.x);break;case t:r.x=r.x<0?0:1;break;case n:Math.abs(Math.floor(r.x)%2)===1?r.x=Math.ceil(r.x)-r.x:r.x-=Math.floor(r.x)}if(r.y<0||r.y>1)switch(this.wrapT){case e:r.y-=Math.floor(r.y);break;case t:r.y=r.y<0?0:1;break;case n:Math.abs(Math.floor(r.y)%2)===1?r.y=Math.ceil(r.y)-r.y:r.y-=Math.floor(r.y)}return this.flipY&&(r.y=1-r.y),r}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Mt.DEFAULT_IMAGE=null,Mt.DEFAULT_MAPPING=300,Mt.DEFAULT_ANISOTROPY=1;var Nt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this.w=st(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this.w=st(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Pt=class extends nt{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:o,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Nt(0,0,e,t),this.scissorTest=!1,this.viewport=new Nt(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new Mt({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:o,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Ot(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},Ft=class extends Pt{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},It=class extends Mt{constructor(e=null,n=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Lt=class extends Mt{constructor(e=null,n=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Rt=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/zt.setFromMatrixColumn(e,0).length(),i=1/zt.setFromMatrixColumn(e,1).length(),a=1/zt.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Vt,e,Ht)}lookAt(e,t,n){let r=this.elements;return Gt.subVectors(e,t),Gt.lengthSq()===0&&(Gt.z=1),Gt.normalize(),Ut.crossVectors(n,Gt),Ut.lengthSq()===0&&(Math.abs(n.z)===1?Gt.x+=1e-4:Gt.z+=1e-4,Gt.normalize(),Ut.crossVectors(n,Gt)),Ut.normalize(),Wt.crossVectors(Gt,Ut),r[0]=Ut.x,r[4]=Wt.x,r[8]=Gt.x,r[1]=Ut.y,r[5]=Wt.y,r[9]=Gt.y,r[2]=Ut.z,r[6]=Wt.z,r[10]=Gt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],ee=r[10],j=r[14],M=r[3],N=r[7],P=r[11],F=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*N,i[8]=a*C+o*D+s*ee+c*P,i[12]=a*w+o*O+s*j+c*F,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*N,i[9]=l*C+u*D+d*ee+f*P,i[13]=l*w+u*O+d*j+f*F,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*N,i[10]=p*C+m*D+h*ee+g*P,i[14]=p*w+m*O+h*j+g*F,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*N,i[11]=_*C+v*D+y*ee+b*P,i[15]=_*w+v*O+y*j+b*F,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=zt.set(r[0],r[1],r[2]).length(),o=zt.set(r[4],r[5],r[6]).length(),s=zt.set(r[8],r[9],r[10]).length();i<0&&(a=-a),Bt.copy(this);let c=1/a,l=1/o,u=1/s;return Bt.elements[0]*=c,Bt.elements[1]*=c,Bt.elements[2]*=c,Bt.elements[4]*=l,Bt.elements[5]*=l,Bt.elements[6]*=l,Bt.elements[8]*=u,Bt.elements[9]*=u,Bt.elements[10]*=u,t.setFromRotationMatrix(Bt),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=Ue,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Ue,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},zt=new H,Bt=new Rt,Vt=new H(0,0,0),Ht=new H(1,1,1),Ut=new H,Wt=new H,Gt=new H,Kt=new Rt,qt=new mt,Jt=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(st(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-st(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(st(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-st(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(st(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-st(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:Ze(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Kt.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Kt,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return qt.setFromEuler(this),this.setFromQuaternion(qt,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Jt.DEFAULT_ORDER=`XYZ`;var Yt=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Xt=0,Zt=new H,Qt=new mt,$t=new Rt,en=new H,tn=new H,nn=new H,rn=new mt,an=new H(1,0,0),on=new H(0,1,0),sn=new H(0,0,1),cn={type:`added`},ln={type:`removed`},un={type:`childadded`,child:null},dn={type:`childremoved`,child:null},fn=class e extends nt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Xt++}),this.uuid=ot(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new H,n=new Jt,r=new mt,i=new H(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Rt},normalMatrix:{value:new _t}}),this.matrix=new Rt,this.matrixWorld=new Rt,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Yt,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Qt.setFromAxisAngle(e,t),this.quaternion.multiply(Qt),this}rotateOnWorldAxis(e,t){return Qt.setFromAxisAngle(e,t),this.quaternion.premultiply(Qt),this}rotateX(e){return this.rotateOnAxis(an,e)}rotateY(e){return this.rotateOnAxis(on,e)}rotateZ(e){return this.rotateOnAxis(sn,e)}translateOnAxis(e,t){return Zt.copy(e).applyQuaternion(this.quaternion),this.position.add(Zt.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(an,e)}translateY(e){return this.translateOnAxis(on,e)}translateZ(e){return this.translateOnAxis(sn,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4($t.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?en.copy(e):en.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),tn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$t.lookAt(tn,en,this.up):$t.lookAt(en,tn,this.up),this.quaternion.setFromRotationMatrix($t),r&&($t.extractRotation(r.matrixWorld),Qt.setFromRotationMatrix($t),this.quaternion.premultiply(Qt.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(Qe(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(cn),un.child=e,this.dispatchEvent(un),un.child=null):Qe(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ln),dn.child=e,this.dispatchEvent(dn),dn.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),$t.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),$t.multiply(e.parent.matrixWorld)),e.applyMatrix4($t),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(cn),un.child=e,this.dispatchEvent(un),un.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(tn,e,nn),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(tn,rn,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};fn.DEFAULT_UP=new H(0,1,0),fn.DEFAULT_MATRIX_AUTO_UPDATE=!0,fn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var pn=class extends fn{constructor(){super(),this.isGroup=!0,this.type=`Group`}},mn={type:`move`},hn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(mn)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new pn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},gn={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},_n={h:0,s:0,l:0},vn={h:0,s:0,l:0};function yn(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var U=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ie){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,St.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=St.workingColorSpace){return this.r=e,this.g=t,this.b=n,St.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=St.workingColorSpace){if(e=ct(e,1),t=st(t,0,1),n=st(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=yn(i,r,e+1/3),this.g=yn(i,r,e),this.b=yn(i,r,e-1/3)}return St.colorSpaceToWorking(this,r),this}setStyle(e,t=Ie){function n(t){t!==void 0&&parseFloat(t)<1&&Ze(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:Ze(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);Ze(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ie){let n=gn[e.toLowerCase()];return n===void 0?Ze(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ct(e.r),this.g=Ct(e.g),this.b=Ct(e.b),this}copyLinearToSRGB(e){return this.r=wt(e.r),this.g=wt(e.g),this.b=wt(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ie){return St.workingToColorSpace(bn.copy(this),e),Math.round(st(bn.r*255,0,255))*65536+Math.round(st(bn.g*255,0,255))*256+Math.round(st(bn.b*255,0,255))}getHexString(e=Ie){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=St.workingColorSpace){St.workingToColorSpace(bn.copy(this),t);let n=bn.r,r=bn.g,i=bn.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=St.workingColorSpace){return St.workingToColorSpace(bn.copy(this),t),e.r=bn.r,e.g=bn.g,e.b=bn.b,e}getStyle(e=Ie){St.workingToColorSpace(bn.copy(this),e);let t=bn.r,n=bn.g,r=bn.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(_n),this.setHSL(_n.h+e,_n.s+t,_n.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(_n),e.getHSL(vn);let n=lt(_n.h,vn.h,t),r=lt(_n.s,vn.s,t),i=lt(_n.l,vn.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},bn=new U;U.NAMES=gn;var xn=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new U(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Sn=class extends fn{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Jt,this.environmentIntensity=1,this.environmentRotation=new Jt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Cn=new H,wn=new H,Tn=new H,En=new H,Dn=new H,On=new H,kn=new H,An=new H,jn=new H,Mn=new H,Nn=new Nt,Pn=new Nt,Fn=new Nt,In=class e{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Cn.subVectors(e,t),r.cross(Cn);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Cn.subVectors(r,t),wn.subVectors(n,t),Tn.subVectors(e,t);let a=Cn.dot(Cn),o=Cn.dot(wn),s=Cn.dot(Tn),c=wn.dot(wn),l=wn.dot(Tn),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,En)!==null&&En.x>=0&&En.y>=0&&En.x+En.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,En)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,En.x),s.addScaledVector(a,En.y),s.addScaledVector(o,En.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Nn.setScalar(0),Pn.setScalar(0),Fn.setScalar(0),Nn.fromBufferAttribute(e,t),Pn.fromBufferAttribute(e,n),Fn.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Nn,i.x),a.addScaledVector(Pn,i.y),a.addScaledVector(Fn,i.z),a}static isFrontFacing(e,t,n,r){return Cn.subVectors(n,t),wn.subVectors(e,t),Cn.cross(wn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Cn.subVectors(this.c,this.b),wn.subVectors(this.a,this.b),Cn.cross(wn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Dn.subVectors(r,n),On.subVectors(i,n),An.subVectors(e,n);let s=Dn.dot(An),c=On.dot(An);if(s<=0&&c<=0)return t.copy(n);jn.subVectors(e,r);let l=Dn.dot(jn),u=On.dot(jn);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Dn,a);Mn.subVectors(e,i);let f=Dn.dot(Mn),p=On.dot(Mn);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(On,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return kn.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(kn,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Dn,a).addScaledVector(On,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ln=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(zn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(zn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=zn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,zn):zn.fromBufferAttribute(r,t),zn.applyMatrix4(e.matrixWorld),this.expandByPoint(zn);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),Bn.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),Bn.copy(e.boundingBox)),Bn.applyMatrix4(e.matrixWorld),this.union(Bn)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,zn),zn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(qn),Jn.subVectors(this.max,qn),Vn.subVectors(e.a,qn),Hn.subVectors(e.b,qn),Un.subVectors(e.c,qn),Wn.subVectors(Hn,Vn),Gn.subVectors(Un,Hn),Kn.subVectors(Vn,Un);let t=[0,-Wn.z,Wn.y,0,-Gn.z,Gn.y,0,-Kn.z,Kn.y,Wn.z,0,-Wn.x,Gn.z,0,-Gn.x,Kn.z,0,-Kn.x,-Wn.y,Wn.x,0,-Gn.y,Gn.x,0,-Kn.y,Kn.x,0];return!Zn(t,Vn,Hn,Un,Jn)||(t=[1,0,0,0,1,0,0,0,1],!Zn(t,Vn,Hn,Un,Jn))?!1:(Yn.crossVectors(Wn,Gn),t=[Yn.x,Yn.y,Yn.z],Zn(t,Vn,Hn,Un,Jn))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,zn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(zn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Rn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Rn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Rn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Rn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Rn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Rn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Rn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Rn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Rn)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Rn=[new H,new H,new H,new H,new H,new H,new H,new H],zn=new H,Bn=new Ln,Vn=new H,Hn=new H,Un=new H,Wn=new H,Gn=new H,Kn=new H,qn=new H,Jn=new H,Yn=new H,Xn=new H;function Zn(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Xn.fromArray(e,a);let o=i.x*Math.abs(Xn.x)+i.y*Math.abs(Xn.y)+i.z*Math.abs(Xn.z),s=t.dot(Xn),c=n.dot(Xn),l=r.dot(Xn);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Qn=new H,$n=new V,er=0,tr=class extends nt{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:er++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Ve,this.updateRanges=[],this.gpuType=h,this.version=0,this._normalizationScale=e===void 0?void 0:dt(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)$n.fromBufferAttribute(this,t),$n.applyMatrix3(e),this.setXY(t,$n.x,$n.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Qn.fromBufferAttribute(this,t),Qn.applyMatrix3(e),this.setXYZ(t,Qn.x,Qn.y,Qn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Qn.fromBufferAttribute(this,t),Qn.applyMatrix4(e),this.setXYZ(t,Qn.x,Qn.y,Qn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Qn.fromBufferAttribute(this,t),Qn.applyNormalMatrix(e),this.setXYZ(t,Qn.x,Qn.y,Qn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Qn.fromBufferAttribute(this,t),Qn.transformDirection(e),this.setXYZ(t,Qn.x,Qn.y,Qn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?ft(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?pt(e,this.array):Math.round(e*t)}},nr=class extends tr{constructor(e,t,n){super(new Uint16Array(e),t,n)}},rr=class extends tr{constructor(e,t,n){super(new Uint32Array(e),t,n)}},W=class extends tr{constructor(e,t,n){super(new Float32Array(e),t,n)}},ir=new Ln,ar=new H,or=new H,sr=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?ir.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ar.subVectors(e,this.center);let t=ar.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(ar,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(or.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ar.copy(e.center).add(or)),this.expandByPoint(ar.copy(e.center).sub(or))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},cr=0,lr=new Rt,ur=new fn,dr=new H,fr=new Ln,pr=new Ln,mr=new H,hr=class e extends nt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cr++}),this.uuid=ot(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(We(e)?rr:nr)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new _t().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return lr.makeRotationFromQuaternion(e),this.applyMatrix4(lr),this}rotateX(e){return lr.makeRotationX(e),this.applyMatrix4(lr),this}rotateY(e){return lr.makeRotationY(e),this.applyMatrix4(lr),this}rotateZ(e){return lr.makeRotationZ(e),this.applyMatrix4(lr),this}translate(e,t,n){return lr.makeTranslation(e,t,n),this.applyMatrix4(lr),this}scale(e,t,n){return lr.makeScale(e,t,n),this.applyMatrix4(lr),this}lookAt(e){return ur.lookAt(e),ur.updateMatrix(),this.applyMatrix4(ur.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(dr).negate(),this.translate(dr.x,dr.y,dr.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new W(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&Ze(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ln);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)Qe(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];fr.setFromBufferAttribute(n),this.morphTargetsRelative?(mr.addVectors(this.boundingBox.min,fr.min),this.boundingBox.expandByPoint(mr),mr.addVectors(this.boundingBox.max,fr.max),this.boundingBox.expandByPoint(mr)):(this.boundingBox.expandByPoint(fr.min),this.boundingBox.expandByPoint(fr.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qe(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new sr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)Qe(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new H,1/0);else if(e){let n=this.boundingSphere.center;if(fr.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];pr.setFromBufferAttribute(n),this.morphTargetsRelative?(mr.addVectors(fr.min,pr.min),fr.expandByPoint(mr),mr.addVectors(fr.max,pr.max),fr.expandByPoint(mr)):(fr.expandByPoint(pr.min),fr.expandByPoint(pr.max))}fr.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)mr.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(mr));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)mr.fromBufferAttribute(a,t),o&&(dr.fromBufferAttribute(e,t),mr.add(dr)),r=Math.max(r,n.distanceToSquared(mr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Qe(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Qe(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new tr(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new H,s[e]=new H;let l=new H,u=new H,d=new H,f=new V,p=new V,m=new V,h=new H,g=new H;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new H,b=new H,x=new H,S=new H;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new tr(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new H,i=new H,a=new H,o=new H,s=new H,c=new H,l=new H,u=new H;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)mr.fromBufferAttribute(e,t),mr.normalize(),e.setXYZ(t,mr.x,mr.y,mr.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new tr(a,r,i)}if(this.index===null)return Ze(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},gr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=Ve,this.updateRanges=[],this.version=0,this.uuid=ot()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=_r(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=_r(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function _r(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=ot()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var vr=new H,yr=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:dt(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)vr.fromBufferAttribute(this,t),vr.applyMatrix4(e),this.setXYZ(t,vr.x,vr.y,vr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)vr.fromBufferAttribute(this,t),vr.applyNormalMatrix(e),this.setXYZ(t,vr.x,vr.y,vr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)vr.fromBufferAttribute(this,t),vr.transformDirection(e),this.setXYZ(t,vr.x,vr.y,vr.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){Ye(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new tr(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ye(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?ft(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?pt(e,this.data.array):Math.round(e*t)}},br=new H,xr=new H,Sr=new _t,Cr=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=br.subVectors(n,t).cross(xr.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(br),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Sr.getNormalMatrix(e),r=this.coplanarPoint(br).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},wr=0,Tr=class extends nt{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wr++}),this.uuid=ot(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new U(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Be,this.stencilZFail=Be,this.stencilZPass=Be,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ze(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?Ze(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new U().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new Cr().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new V().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new V().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Er=class extends Tr{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new U(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Dr,Or=new H,kr=new H,Ar=new H,jr=new V,Mr=new V,Nr=new Rt,Pr=new H,Fr=new H,Ir=new H,Lr=new V,Rr=new V,zr=new V,Br=class extends fn{constructor(e=new Er){if(super(),this.isSprite=!0,this.type=`Sprite`,Dr===void 0){Dr=new hr;let e=new gr(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);Dr.setIndex([0,1,2,0,2,3]),Dr.setAttribute(`position`,new yr(e,3,0,!1)),Dr.setAttribute(`uv`,new yr(e,2,3,!1))}this.geometry=Dr,this.material=e,this.center=new V(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Qe(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),kr.setFromMatrixScale(this.matrixWorld),Nr.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ar.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&kr.multiplyScalar(-Ar.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;Vr(Pr.set(-.5,-.5,0),Ar,a,kr,r,i),Vr(Fr.set(.5,-.5,0),Ar,a,kr,r,i),Vr(Ir.set(.5,.5,0),Ar,a,kr,r,i),Lr.set(0,0),Rr.set(1,0),zr.set(1,1);let o=e.ray.intersectTriangle(Pr,Fr,Ir,!1,Or);if(o===null&&(Vr(Fr.set(-.5,.5,0),Ar,a,kr,r,i),Rr.set(0,1),o=e.ray.intersectTriangle(Pr,Ir,Fr,!1,Or),o===null))return;let s=e.ray.origin.distanceTo(Or);s<e.near||s>e.far||t.push({distance:s,point:Or.clone(),uv:In.getInterpolation(Or,Pr,Fr,Ir,Lr,Rr,zr,new V),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Vr(e,t,n,r,i,a){jr.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?Mr.copy(jr):(Mr.x=a*jr.x-i*jr.y,Mr.y=i*jr.x+a*jr.y),e.copy(t),e.x+=Mr.x,e.y+=Mr.y,e.applyMatrix4(Nr)}var Hr=new H,Ur=new H,Wr=new H,Gr=new H,Kr=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Hr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Hr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Hr.copy(this.origin).addScaledVector(this.direction,t),Hr.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Ur.copy(e).add(t).multiplyScalar(.5),Wr.copy(t).sub(e).normalize(),Gr.copy(this.origin).sub(Ur);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Wr),o=Gr.dot(this.direction),s=-Gr.dot(Wr),c=Gr.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Ur).addScaledVector(Wr,d),f}intersectSphere(e,t){if(e.radius<0)return null;Hr.subVectors(e.center,this.origin);let n=Hr.dot(this.direction),r=Hr.dot(Hr)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Hr)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,ee,j,M;if(y>=b&&y>=x?(w=s,D=u,A=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,ee=_,j=v):(S=l,C=c,T=f,E=d,O=h,k=m,ee=v,j=_)):b>=x?(w=c,D=d,A=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,ee=v,j=g):(S=s,C=l,T=u,E=f,O=p,k=h,ee=g,j=v)):(w=l,D=f,A=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,ee=g,j=_):(S=c,C=s,T=d,E=u,O=m,k=p,ee=_,j=g)),w===0)return null;let N=S/w,P=C/w,F=1/w,I=T-N*D,te=E-P*D,ne=O-N*A,re=k-P*A,ie=ee-N*M,ae=j-P*M,oe=ie*re-ae*ne,L=I*ae-te*ie,R=ne*te-re*I;if(r){if(oe<0||L<0||R<0)return null}else if((oe<0||L<0||R<0)&&(oe>0||L>0||R>0))return null;let se=oe+L+R;if(se===0)return null;let ce=F*(oe*D+L*A+R*M);return(se>0?ce<0:ce>0)?null:this.at(ce/se,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},qr=class extends Tr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new U(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jt,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Jr=new Rt,Yr=new Kr,Xr=new sr,Zr=new H,Qr=new H,$r=new H,ei=new H,ti=new H,ni=new H,ri=new H,ii=new H,G=class extends fn{constructor(e=new hr,t=new qr){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){ni.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(ti.fromBufferAttribute(s,e),a?ni.addScaledVector(ti,r):ni.addScaledVector(ti.sub(t),r))}t.add(ni)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Xr.copy(n.boundingSphere),Xr.applyMatrix4(i),Yr.copy(e.ray).recast(e.near),Xr.containsPoint(Yr.origin)===!1&&(Yr.intersectSphere(Xr,Zr)===null||Yr.origin.distanceToSquared(Zr)>(e.far-e.near)**2)||(Jr.copy(i).invert(),Yr.copy(e.ray).applyMatrix4(Jr),(n.boundingBox===null||Yr.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Yr)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=oi(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=oi(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=oi(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=oi(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function ai(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;ii.copy(s),ii.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(ii);return l<n.near||l>n.far?null:{distance:l,point:ii.clone(),object:e}}function oi(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,Qr),e.getVertexPosition(c,$r),e.getVertexPosition(l,ei);let u=ai(e,t,n,r,Qr,$r,ei,ri);if(u){let e=new H;In.getBarycoord(ri,Qr,$r,ei,e),i&&(u.uv=In.getInterpolatedAttribute(i,s,c,l,e,new V)),a&&(u.uv1=In.getInterpolatedAttribute(a,s,c,l,e,new V)),o&&(u.normal=In.getInterpolatedAttribute(o,s,c,l,e,new H),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new H,materialIndex:0};In.getNormal(Qr,$r,ei,t.normal),u.face=t,u.barycoord=e}return u}var si=class extends Mt{constructor(e=null,t=1,n=1,i,a,o,s,c,l=r,u=r,d,f){super(null,o,s,c,l,u,i,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ci=class extends tr{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},li=new Rt,ui=new Rt,di=[],fi=new Ln,pi=new Rt,mi=new G,hi=new sr,gi=class extends G{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ci(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,pi)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ln),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,li),fi.copy(e.boundingBox).applyMatrix4(li),this.boundingBox.union(fi)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new sr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,li),hi.copy(e.boundingSphere).applyMatrix4(li),this.boundingSphere.union(hi)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(mi.geometry=this.geometry,mi.material=this.material,mi.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),hi.copy(this.boundingSphere),hi.applyMatrix4(n),e.ray.intersectsSphere(hi)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,li),ui.multiplyMatrices(n,li),mi.matrixWorld=ui,mi.raycast(e,di);for(let e=0,n=di.length;e<n;e++){let n=di[e];n.instanceId=i,n.object=this,t.push(n)}di.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ci(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new si(new Float32Array(r*this.count),r,this.count,D,h));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},_i=new sr,vi=new V(.5,.5),yi=new H,bi=class{constructor(e=new Cr,t=new Cr,n=new Cr,r=new Cr,i=new Cr,a=new Cr){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ue,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),_i.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),_i.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(_i)}intersectsSprite(e){return _i.center.set(0,0,0),_i.radius=.7071067811865476+vi.distanceTo(e.center),_i.applyMatrix4(e.matrixWorld),this.intersectsSphere(_i)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(yi.x=r.normal.x>0?e.max.x:e.min.x,yi.y=r.normal.y>0?e.max.y:e.min.y,yi.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(yi)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},xi=new Rt,Si=class e{constructor(){this.coordinateSystem=Ue,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];xi.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new bi),n[e].setFromProjectionMatrix(xi,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new bi),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},Ci=class extends Tr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new U(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},wi=new H,Ti=new H,Ei=new Rt,Di=new Kr,Oi=new sr,ki=new H,Ai=new H,ji=class extends fn{constructor(e=new hr,t=new Ci){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)wi.fromBufferAttribute(t,e-1),Ti.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=wi.distanceTo(Ti);e.setAttribute(`lineDistance`,new W(n,1))}else Ze(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Oi.copy(n.boundingSphere),Oi.applyMatrix4(r),Oi.radius+=i,e.ray.intersectsSphere(Oi)===!1)return;Ei.copy(r).invert(),Di.copy(e.ray).applyMatrix4(Ei);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=Mi(this,e,Di,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=Mi(this,e,Di,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=Mi(this,e,Di,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=Mi(this,e,Di,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Mi(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(wi.fromBufferAttribute(s,i),Ti.fromBufferAttribute(s,a),n.distanceSqToSegment(wi,Ti,ki,Ai)>r)return;ki.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(ki);if(!(c<t.near||c>t.far))return{distance:c,point:Ai.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var Ni=new H,Pi=new H,Fi=class extends ji{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)Ni.fromBufferAttribute(t,e),Pi.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+Ni.distanceTo(Pi);e.setAttribute(`lineDistance`,new W(n,1))}else Ze(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},Ii=class extends Tr{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new U(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Li=new Rt,Ri=new Kr,zi=new sr,Bi=new H,Vi=class extends fn{constructor(e=new hr,t=new Ii){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),zi.copy(n.boundingSphere),zi.applyMatrix4(r),zi.radius+=i,e.ray.intersectsSphere(zi)===!1)return;Li.copy(r).invert(),Ri.copy(e.ray).applyMatrix4(Li);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);Bi.fromBufferAttribute(l,n),Hi(Bi,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)Bi.fromBufferAttribute(l,a),Hi(Bi,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Hi(e,t,n,r,i,a,o){let s=Ri.distanceSqToPoint(e);if(s<n){let n=new H;Ri.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Ui=class extends Mt{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Wi=class extends Mt{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Gi=class extends Mt{constructor(e,t,n=m,i,a,o,s=r,c=r,l,u=T,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},i,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ot(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ki=class extends Gi{constructor(e,t=m,n=301,i,a,o=r,s=r,c,l=T){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,i,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},qi=class extends Mt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ji=class e extends hr{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new W(c,3)),this.setAttribute(`normal`,new W(l,3)),this.setAttribute(`uv`,new W(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new H;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Yi=class e extends hr{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new H,g=new H;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=.5/r:_===p&&(C=-.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new W(o,3)),this.setAttribute(`normal`,new W(s,3)),this.setAttribute(`uv`,new W(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Xi=class e extends hr{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new H,l=new V;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new W(a,3)),this.setAttribute(`normal`,new W(o,3)),this.setAttribute(`uv`,new W(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Zi=class e extends hr{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new W(u,3)),this.setAttribute(`normal`,new W(d,3)),this.setAttribute(`uv`,new W(f,2));function _(){let a=new H,_=new H,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new V,m=new H,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Qi=class e extends Zi{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},$i=class e extends hr{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new W(i,3)),this.setAttribute(`normal`,new W(i.slice(),3)),this.setAttribute(`uv`,new W(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new H,r=new H,i=new H;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new H;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new H;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new H,t=new H,n=new H,r=new H,o=new V,s=new V,c=new V;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},ea=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ze(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new V:new H);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new H,r=[],i=[],a=[],o=new H,s=new Rt;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new H)}i[0]=new H,a[0]=new H;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(st(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(st(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},ta=class extends ea{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new V){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},na=class extends ta{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function ra(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var ia=new H,aa=new H,oa=new ra,sa=new ra,ca=new ra,la=class extends ea{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new H){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1);let c,l;this.closed||o>0?c=r[(o-1)%i]:(aa.subVectors(r[0],r[1]).add(r[0]),c=aa);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(ia.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=ia),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),oa.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),sa.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),ca.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(oa.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),sa.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),ca.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(oa.calc(s),sa.calc(s),ca.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new H().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function ua(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function da(e,t){let n=1-e;return n*n*t}function fa(e,t){return 2*(1-e)*e*t}function pa(e,t){return e*e*t}function ma(e,t,n,r){return da(e,t)+fa(e,n)+pa(e,r)}function ha(e,t){let n=1-e;return n*n*n*t}function ga(e,t){let n=1-e;return 3*n*n*e*t}function _a(e,t){return 3*(1-e)*e*e*t}function va(e,t){return e*e*e*t}function ya(e,t,n,r,i){return ha(e,t)+ga(e,n)+_a(e,r)+va(e,i)}var ba=class extends ea{constructor(e=new V,t=new V,n=new V,r=new V){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new V){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(ya(e,r.x,i.x,a.x,o.x),ya(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},xa=class extends ea{constructor(e=new H,t=new H,n=new H,r=new H){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new H){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(ya(e,r.x,i.x,a.x,o.x),ya(e,r.y,i.y,a.y,o.y),ya(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Sa=class extends ea{constructor(e=new V,t=new V){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new V){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ca=class extends ea{constructor(e=new H,t=new H){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new H){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wa=class extends ea{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(ma(e,r.x,i.x,a.x),ma(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ta=class extends ea{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(ma(e,r.x,i.x,a.x),ma(e,r.y,i.y,a.y),ma(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ea=Object.freeze({__proto__:null,ArcCurve:na,CatmullRomCurve3:la,CubicBezierCurve:ba,CubicBezierCurve3:xa,EllipseCurve:ta,LineCurve:Sa,LineCurve3:Ca,QuadraticBezierCurve:wa,QuadraticBezierCurve3:Ta,SplineCurve:class extends ea{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new V){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(ua(o,s.x,c.x,l.x,u.x),ua(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new V().fromArray(n))}return this}}}),Da=class e extends $i{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Oa=class e extends hr{constructor(e=[new V(0,-.5),new V(.5,0),new V(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=st(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new H,d=new V,f=new H,p=new H,m=new H,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new W(a,3)),this.setAttribute(`uv`,new W(o,2)),this.setAttribute(`normal`,new W(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},ka=class e extends hr{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new W(p,3)),this.setAttribute(`normal`,new W(m,3)),this.setAttribute(`uv`,new W(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},Aa=class e extends hr{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new H,p=new V;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new W(s,3)),this.setAttribute(`normal`,new W(c,3)),this.setAttribute(`uv`,new W(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},ja=class e extends hr{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new H,d=new H,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new W(p,3)),this.setAttribute(`normal`,new W(m,3)),this.setAttribute(`uv`,new W(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Ma=class e extends hr{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new H,f=new H,p=new H;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new W(c,3)),this.setAttribute(`normal`,new W(l,3)),this.setAttribute(`uv`,new W(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},Na=class e extends hr{constructor(e=new Ta(new H(-1,-1,0),new H(-1,1,0),new H(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new H,s=new H,c=new V,l=new H,u=[],d=[],f=[],p=[];m(),this.setIndex(p),this.setAttribute(`position`,new W(u,3)),this.setAttribute(`normal`,new W(d,3)),this.setAttribute(`uv`,new W(f,2));function m(){for(let e=0;e<t;e++)h(e);h(i===!1?t:0),_(),g()}function h(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}function g(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}function _(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new Ea[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Pa(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(Ia(i))i.isRenderTargetTexture?(Ze(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(Ia(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function Fa(e){let t={};for(let n=0;n<e.length;n++){let r=Pa(e[n]);for(let e in r)t[e]=r[e]}return t}function Ia(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function La(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Ra(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:St.workingColorSpace}var za={clone:Pa,merge:Fa},Ba=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Va=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ha=class extends Tr{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ba,this.fragmentShader=Va,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Pa(e.uniforms),this.uniformsGroups=La(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new U().setHex(r.value);break;case`v2`:this.uniforms[n].value=new V().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new H().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new Nt().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new _t().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new Rt().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ua=class extends Ha{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Wa=class extends Tr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new U(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new U(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new V(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ga=class extends Wa{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new V(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return st(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new U(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new U(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new U(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return $e(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){$e(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Ka=class extends Tr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Pe,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},qa=class extends Tr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ja(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Ya(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Xa=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Za=class extends Xa{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Me,endingEnd:Me}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ne:i=e,o=2*t-n;break;case B:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Ne:a=e,s=2*n-t;break;case B:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Qa=class extends Xa{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},$a=class extends Xa{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},eo=class extends Xa{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=ro(n,t,g,y,r);i[p]=to(x,o,_,b,m)}return i}};function to(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function no(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function ro(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=to(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=no(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var io=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Ja(t,this.TimeBufferType),this.values=Ja(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ja(e.times,Array),values:Ja(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),Ya(e.settings)&&(n.settings={inTangents:Ja(e.settings.inTangents,Array),outTangents:Ja(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new $a(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Qa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Za(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new eo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ke:t=this.InterpolantFactoryMethodDiscrete;break;case Ae:t=this.InterpolantFactoryMethodLinear;break;case z:t=this.InterpolantFactoryMethodSmooth;break;case je:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return Ze(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ke;case this.InterpolantFactoryMethodLinear:return Ae;case this.InterpolantFactoryMethodSmooth:return z;case this.InterpolantFactoryMethodBezier:return je}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Ya(this.settings)&&(ao(this.settings.inTangents,e),ao(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Ya(this.settings)&&(oo(this.settings.inTangents,e),oo(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Qe(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(Qe(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){Qe(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){Qe(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&Ge(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){Qe(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===z,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,Ya(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function ao(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function oo(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}io.prototype.ValueTypeName=``,io.prototype.TimeBufferType=Float32Array,io.prototype.ValueBufferType=Float32Array,io.prototype.DefaultInterpolation=Ae;var so=class extends io{constructor(e,t,n){super(e,t,n)}};so.prototype.ValueTypeName=`bool`,so.prototype.ValueBufferType=Array,so.prototype.DefaultInterpolation=ke,so.prototype.InterpolantFactoryMethodLinear=void 0,so.prototype.InterpolantFactoryMethodSmooth=void 0;var co=class extends io{constructor(e,t,n,r){super(e,t,n,r)}};co.prototype.ValueTypeName=`color`;var lo=class extends io{constructor(e,t,n,r){super(e,t,n,r)}};lo.prototype.ValueTypeName=`number`;var uo=class extends Xa{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)mt.slerpFlat(i,0,a,c-o,a,c,s);return i}},fo=class extends io{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new uo(this.times,this.values,this.getValueSize(),e)}};fo.prototype.ValueTypeName=`quaternion`,fo.prototype.InterpolantFactoryMethodSmooth=void 0;var po=class extends io{constructor(e,t,n){super(e,t,n)}};po.prototype.ValueTypeName=`string`,po.prototype.ValueBufferType=Array,po.prototype.DefaultInterpolation=ke,po.prototype.InterpolantFactoryMethodLinear=void 0,po.prototype.InterpolantFactoryMethodSmooth=void 0;var mo=class extends io{constructor(e,t,n,r){super(e,t,n,r)}};mo.prototype.ValueTypeName=`vector`;var ho=class extends fn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new U(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},go=class extends ho{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new U(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},_o=new Rt,vo=new H,yo=new H,bo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new V(512,512),this.mapType=l,this.map=null,this.mapPass=null,this.matrix=new Rt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new bi,this._frameExtents=new V(1,1),this._viewportCount=1,this._viewports=[new Nt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;vo.setFromMatrixPosition(e.matrixWorld),t.position.copy(vo),yo.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(yo),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){_o.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(_o,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(_o)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},xo=new H,So=new mt,Co=new H,wo=class extends fn{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new Rt,this.projectionMatrix=new Rt,this.projectionMatrixInverse=new Rt,this.coordinateSystem=Ue,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(xo,So,Co),Co.x===1&&Co.y===1&&Co.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xo,So,Co.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(xo,So,Co),Co.x===1&&Co.y===1&&Co.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xo,So,Co.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},To=new H,Eo=new V,Do=new V,Oo=class extends wo{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=at*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(it*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return at*2*Math.atan(Math.tan(it*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){To.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(To.x,To.y).multiplyScalar(-e/To.z),To.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(To.x,To.y).multiplyScalar(-e/To.z)}getViewSize(e,t){return this.getViewBounds(e,Eo,Do),t.subVectors(Do,Eo)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(it*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ko=class extends wo{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ao=class extends bo{constructor(){super(new ko(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},jo=class extends ho{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.target=new fn,this.shadow=new Ao}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Mo=class extends ho{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type=`AmbientLight`}},No=-90,Po=1,Fo=class extends fn{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Oo(No,Po,e,t);r.layers=this.layers,this.add(r);let i=new Oo(No,Po,e,t);i.layers=this.layers,this.add(i);let a=new Oo(No,Po,e,t);a.layers=this.layers,this.add(a);let o=new Oo(No,Po,e,t);o.layers=this.layers,this.add(o);let s=new Oo(No,Po,e,t);s.layers=this.layers,this.add(s);let c=new Oo(No,Po,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Io=class extends Oo{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Lo=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Ro.bind(this),e.addEventListener(`visibilitychange`,this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener(`visibilitychange`,this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e===void 0?performance.now():e)-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Ro(){this._document.hidden===!1&&this.reset()}var zo=`\\[\\]\\.:\\/`,Bo=RegExp(`[\\[\\]\\.:\\/]`,`g`),Vo=`[^\\[\\]\\.:\\/]`,Ho=`[^`+zo.replace(`\\.`,``)+`]`,Uo=`((?:WC+[\\/:])*)`.replace(`WC`,Vo),Wo=`(WCOD+)?`.replace(`WCOD`,Ho),Go=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Vo),Ko=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Vo),qo=RegExp(`^`+Uo+Wo+Go+Ko+`$`),Jo=[`material`,`materials`,`bones`,`map`],Yo=class{constructor(e,t,n){let r=n||Xo.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Xo=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Bo,``)}static parseTrackName(e){let t=qo.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Jo.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ze(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){Qe(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){Qe(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){Qe(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){Qe(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){Qe(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){Qe(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){Qe(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){Qe(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){Qe(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){Qe(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Xo.Composite=Yo,Xo.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Xo.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Xo.prototype.GetterByBindingType=[Xo.prototype._getValue_direct,Xo.prototype._getValue_array,Xo.prototype._getValue_arrayElement,Xo.prototype._getValue_toArray],Xo.prototype.SetterByBindingTypeAndVersioning=[[Xo.prototype._setValue_direct,Xo.prototype._setValue_direct_setNeedsUpdate,Xo.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Xo.prototype._setValue_array,Xo.prototype._setValue_array_setNeedsUpdate,Xo.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Xo.prototype._setValue_arrayElement,Xo.prototype._setValue_arrayElement_setNeedsUpdate,Xo.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Xo.prototype._setValue_fromArray,Xo.prototype._setValue_fromArray_setNeedsUpdate,Xo.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};function Zo(e,t,n,r){let i=Qo(r);switch(n){case S:return e*t;case D:case O:return e*t/i.components*i.byteLength;case k:case A:return e*t*2/i.components*i.byteLength;case C:return e*t*3/i.components*i.byteLength;case w:case ee:return e*t*4/i.components*i.byteLength;case j:case M:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case N:case P:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case I:case ne:return Math.max(e,16)*Math.max(t,8)/4;case F:case te:return Math.max(e,8)*Math.max(t,8)/2;case re:case ie:case oe:case L:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ae:case R:case se:case ce:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case le:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case ue:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case de:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case fe:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case pe:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case me:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case he:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case ge:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case _e:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case ve:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case ye:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case be:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case xe:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Se:case Ce:case we:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Te:case Ee:return Math.ceil(e/4)*Math.ceil(t/4)*8;case De:case Oe:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Qo(e){switch(e){case l:case u:return{byteLength:1,components:1};case f:case d:case g:return{byteLength:2,components:1};case _:case v:return{byteLength:2,components:4};case m:case p:case h:return{byteLength:4,components:1};case b:case x:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?Ze(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function $o(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function es(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var ts={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},K={common:{diffuse:{value:new U(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new _t},alphaMap:{value:null},alphaMapTransform:{value:new _t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new _t}},envmap:{envMap:{value:null},envMapRotation:{value:new _t},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new _t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new _t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new _t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new _t},normalScale:{value:new V(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new _t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new _t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new _t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new _t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new U(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new U(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new _t},alphaTest:{value:0},uvTransform:{value:new _t}},sprite:{diffuse:{value:new U(0xffffff)},opacity:{value:1},center:{value:new V(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new _t},alphaMap:{value:null},alphaMapTransform:{value:new _t},alphaTest:{value:0}}},ns={basic:{uniforms:Fa([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.fog]),vertexShader:ts.meshbasic_vert,fragmentShader:ts.meshbasic_frag},lambert:{uniforms:Fa([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.fog,K.lights,{emissive:{value:new U(0)},envMapIntensity:{value:1}}]),vertexShader:ts.meshlambert_vert,fragmentShader:ts.meshlambert_frag},phong:{uniforms:Fa([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.fog,K.lights,{emissive:{value:new U(0)},specular:{value:new U(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ts.meshphong_vert,fragmentShader:ts.meshphong_frag},standard:{uniforms:Fa([K.common,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.roughnessmap,K.metalnessmap,K.fog,K.lights,{emissive:{value:new U(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ts.meshphysical_vert,fragmentShader:ts.meshphysical_frag},toon:{uniforms:Fa([K.common,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.gradientmap,K.fog,K.lights,{emissive:{value:new U(0)}}]),vertexShader:ts.meshtoon_vert,fragmentShader:ts.meshtoon_frag},matcap:{uniforms:Fa([K.common,K.bumpmap,K.normalmap,K.displacementmap,K.fog,{matcap:{value:null}}]),vertexShader:ts.meshmatcap_vert,fragmentShader:ts.meshmatcap_frag},points:{uniforms:Fa([K.points,K.fog]),vertexShader:ts.points_vert,fragmentShader:ts.points_frag},dashed:{uniforms:Fa([K.common,K.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ts.linedashed_vert,fragmentShader:ts.linedashed_frag},depth:{uniforms:Fa([K.common,K.displacementmap]),vertexShader:ts.depth_vert,fragmentShader:ts.depth_frag},normal:{uniforms:Fa([K.common,K.bumpmap,K.normalmap,K.displacementmap,{opacity:{value:1}}]),vertexShader:ts.meshnormal_vert,fragmentShader:ts.meshnormal_frag},sprite:{uniforms:Fa([K.sprite,K.fog]),vertexShader:ts.sprite_vert,fragmentShader:ts.sprite_frag},background:{uniforms:{uvTransform:{value:new _t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ts.background_vert,fragmentShader:ts.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new _t}},vertexShader:ts.backgroundCube_vert,fragmentShader:ts.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ts.cube_vert,fragmentShader:ts.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ts.equirect_vert,fragmentShader:ts.equirect_frag},distance:{uniforms:Fa([K.common,K.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ts.distance_vert,fragmentShader:ts.distance_frag},shadow:{uniforms:Fa([K.lights,K.fog,{color:{value:new U(0)},opacity:{value:1}}]),vertexShader:ts.shadow_vert,fragmentShader:ts.shadow_frag}};ns.physical={uniforms:Fa([ns.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new _t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new _t},clearcoatNormalScale:{value:new V(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new _t},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new _t},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new _t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new _t},sheen:{value:0},sheenColor:{value:new U(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new _t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new _t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new _t},transmissionSamplerSize:{value:new V},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new _t},attenuationDistance:{value:0},attenuationColor:{value:new U(0)},specularColor:{value:new U(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new _t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new _t},anisotropyVector:{value:new V},anisotropyMap:{value:null},anisotropyMapTransform:{value:new _t}}]),vertexShader:ts.meshphysical_vert,fragmentShader:ts.meshphysical_frag};var rs={r:0,b:0,g:0},is=new Rt,as=new _t;as.set(-1,0,0,0,1,0,0,0,1);function os(e,t,n,r,i,a){let o=new U(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new G(new Ji(1,1,1),new Ha({name:`BackgroundCubeMaterial`,uniforms:Pa(ns.backgroundCube.uniforms),vertexShader:ns.backgroundCube.vertexShader,fragmentShader:ns.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(is.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(as),l.material.toneMapped=St.getTransfer(i.colorSpace)!==ze,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new G(new ka(2,2),new Ha({name:`BackgroundMaterial`,uniforms:Pa(ns.background.uniforms),vertexShader:ns.background.vertexShader,fragmentShader:ns.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=St.getTransfer(i.colorSpace)!==ze,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(rs,Ra(e)),n.buffers.color.setClear(rs.r,rs.g,rs.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function ss(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function cs(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function ls(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(Ze(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&Ze(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&Ze(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function us(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Cr,s=new _t,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var ds=class extends Ft{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Ui(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Ji(5,5,5),i=new Ha({name:`CubemapFromEquirect`,uniforms:Pa(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new G(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=o),new Fo(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},fs=256,ps=3,ms=20,hs=256,gs=16,_s=3,vs=new H,ys=new U,bs=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Fo(1,10,null),this._boxMesh=new G(new Ji(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=vs}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(ys));let h=new Fo(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ds(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Es(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(fs,ut(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?fs:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=xs(e,!1,!1),n=Math.log2(e)-ps;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=xs(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ds()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Es()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Cs(),this._integrationMaterial=ws());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/gs);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-_s)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(hs*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Ts());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function xs(e,t,n){return new ds(e,{minFilter:c,generateMipmaps:t,type:g,colorSpace:Le,depthBuffer:n})}function Ss(e,t,n){return new Ha({name:e,uniforms:t,vertexShader:ts.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Cs(){return Ss(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${hs}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function ws(){return Ss(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:gs}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Ts(){return Ss(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ms}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Es(){return Ss(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Ds(){return Ss(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Os(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new ds(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new bs(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new bs(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function ks(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&$e(`WebGLRenderer: `+e+` extension not supported.`),t}}}function As(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?rr:nr)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function js(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function Ms(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:Qe(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Ns(e,t,n){let r=new WeakMap,i=new Nt;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let g=new Float32Array(p*m*4*u),_=new It(g,p,m,u);_.type=h,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new V(p,m)},r.set(o,d);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function Ps(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var Fs={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Is(e,t,n,r,i,a){let o=new Ft(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new hr;u.setAttribute(`position`,new W([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new W([0,2,0,0,2,0],2));let d=new Ua({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new G(u,d),p=new ko(-1,1,1,-1,0,1),m=null,h=null,_=!1,v,b=null,x=[],S=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new Ft(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}),c=new Ft(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new Gi(t,n),a===!0&&(l.format=E,l.type=y)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(_||e.toneMapping===0&&x.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e,t){e.toneMapping=v,_=!0;let n=o,r=s;for(let i=0;i<x.length;i++){let a=x[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},St.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=Fs[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(b),e.render(f,p),b=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var Ls=new Mt,Rs=new Gi(1,1),zs=new Ki(1),Bs=new It,Vs=new Lt,Hs=new Ui,Us=[],Ws=[],Gs=new Float32Array(16),Ks=new Float32Array(9),qs=new Float32Array(4);function Js(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Us[i];if(a===void 0&&(a=new Float32Array(i),Us[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Ys(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Xs(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Zs(e,t){let n=Ws[t];n===void 0&&(n=new Int32Array(t),Ws[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Qs(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function $s(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ys(n,t))return;e.uniform2fv(this.addr,t),Xs(n,t)}}function ec(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Ys(n,t))return;e.uniform3fv(this.addr,t),Xs(n,t)}}function tc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ys(n,t))return;e.uniform4fv(this.addr,t),Xs(n,t)}}function nc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Ys(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Xs(n,t)}else{if(Ys(n,r))return;qs.set(r),e.uniformMatrix2fv(this.addr,!1,qs),Xs(n,r)}}function rc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Ys(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Xs(n,t)}else{if(Ys(n,r))return;Ks.set(r),e.uniformMatrix3fv(this.addr,!1,Ks),Xs(n,r)}}function ic(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Ys(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Xs(n,t)}else{if(Ys(n,r))return;Gs.set(r),e.uniformMatrix4fv(this.addr,!1,Gs),Xs(n,r)}}function ac(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function oc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ys(n,t))return;e.uniform2iv(this.addr,t),Xs(n,t)}}function sc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Ys(n,t))return;e.uniform3iv(this.addr,t),Xs(n,t)}}function cc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ys(n,t))return;e.uniform4iv(this.addr,t),Xs(n,t)}}function lc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function uc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ys(n,t))return;e.uniform2uiv(this.addr,t),Xs(n,t)}}function dc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Ys(n,t))return;e.uniform3uiv(this.addr,t),Xs(n,t)}}function fc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ys(n,t))return;e.uniform4uiv(this.addr,t),Xs(n,t)}}function pc(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function mc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?pc(Rs):Ls,n.setTexture2D(t||a,i)}function hc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Vs,i)}function gc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?pc(zs):Hs,n.setTextureCube(t||a,i)}function _c(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Bs,i)}function vc(e){switch(e){case 5126:return Qs;case 35664:return $s;case 35665:return ec;case 35666:return tc;case 35674:return nc;case 35675:return rc;case 35676:return ic;case 5124:case 35670:return ac;case 35667:case 35671:return oc;case 35668:case 35672:return sc;case 35669:case 35673:return cc;case 5125:return lc;case 36294:return uc;case 36295:return dc;case 36296:return fc;case 35678:case 36198:case 36298:case 36306:case 35682:return mc;case 35679:case 36299:case 36307:return hc;case 35680:case 36300:case 36308:case 36293:return gc;case 36289:case 36303:case 36311:case 36292:return _c}}function yc(e,t){e.uniform1fv(this.addr,t)}function bc(e,t){let n=Js(t,this.size,2);e.uniform2fv(this.addr,n)}function xc(e,t){let n=Js(t,this.size,3);e.uniform3fv(this.addr,n)}function Sc(e,t){let n=Js(t,this.size,4);e.uniform4fv(this.addr,n)}function Cc(e,t){let n=Js(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function wc(e,t){let n=Js(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Tc(e,t){let n=Js(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Ec(e,t){e.uniform1iv(this.addr,t)}function Dc(e,t){e.uniform2iv(this.addr,t)}function Oc(e,t){e.uniform3iv(this.addr,t)}function kc(e,t){e.uniform4iv(this.addr,t)}function Ac(e,t){e.uniform1uiv(this.addr,t)}function jc(e,t){e.uniform2uiv(this.addr,t)}function Mc(e,t){e.uniform3uiv(this.addr,t)}function Nc(e,t){e.uniform4uiv(this.addr,t)}function Pc(e,t,n){let r=this.cache,i=t.length,a=Zs(n,i);Ys(r,a)||(e.uniform1iv(this.addr,a),Xs(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?pc(Rs):Ls;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Fc(e,t,n){let r=this.cache,i=t.length,a=Zs(n,i);Ys(r,a)||(e.uniform1iv(this.addr,a),Xs(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Vs,a[e])}function Ic(e,t,n){let r=this.cache,i=t.length,a=Zs(n,i);Ys(r,a)||(e.uniform1iv(this.addr,a),Xs(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?pc(zs):Hs;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function Lc(e,t,n){let r=this.cache,i=t.length,a=Zs(n,i);Ys(r,a)||(e.uniform1iv(this.addr,a),Xs(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Bs,a[e])}function Rc(e){switch(e){case 5126:return yc;case 35664:return bc;case 35665:return xc;case 35666:return Sc;case 35674:return Cc;case 35675:return wc;case 35676:return Tc;case 5124:case 35670:return Ec;case 35667:case 35671:return Dc;case 35668:case 35672:return Oc;case 35669:case 35673:return kc;case 5125:return Ac;case 36294:return jc;case 36295:return Mc;case 36296:return Nc;case 35678:case 36198:case 36298:case 36306:case 35682:return Pc;case 35679:case 36299:case 36307:return Fc;case 35680:case 36300:case 36308:case 36293:return Ic;case 36289:case 36303:case 36311:case 36292:return Lc}}var zc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=vc(t.type)}},Bc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Rc(t.type)}},Vc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Hc=/(\w+)(\])?(\[|\.)?/g;function Uc(e,t){e.seq.push(t),e.map[t.id]=t}function Wc(e,t,n){let r=e.name,i=r.length;for(Hc.lastIndex=0;;){let a=Hc.exec(r),o=Hc.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Uc(n,l===void 0?new zc(s,e,t):new Bc(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Vc(s),Uc(n,e)),n=e}}}var Gc=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Wc(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Kc(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var qc=37297,Jc=0;function Yc(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Xc=new _t;function Zc(e){St._getMatrix(Xc,St.workingColorSpace,e);let t=`mat3( ${Xc.elements.map(e=>e.toFixed(4))} )`;switch(St.getTransfer(e)){case Re:return[t,`LinearTransferOETF`];case ze:return[t,`sRGBTransferOETF`];default:return Ze(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Qc(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Yc(e.getShaderSource(t),r)}return i}function $c(e,t){let n=Zc(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var el={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function tl(e,t){let n=el[t];return n===void 0?(Ze(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var nl=new H;function rl(){return St.getLuminanceCoefficients(nl),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${nl.x.toFixed(4)}, ${nl.y.toFixed(4)}, ${nl.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function il(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(sl).join(`
`)}function al(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function ol(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function sl(e){return e!==``}function cl(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ll(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ul=/^[ \t]*#include +<([\w\d./]+)>/gm;function dl(e){return e.replace(ul,fl)}function fl(e,t){let n=ts[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return dl(n)}var pl=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ml(e){return e.replace(pl,hl)}function hl(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function gl(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var _l={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function vl(e){return _l[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var yl={302:`ENVMAP_MODE_REFRACTION`};function bl(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:yl[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var xl={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function Sl(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:xl[e.combine]||`ENVMAP_BLENDING_NONE`}function Cl(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=vl(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=bl(n),d=Sl(n),f=il(n),p=al(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(sl).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(sl).join(`
`),g.length>0&&(g+=`
`)):(h=[gl(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(sl).join(`
`),g=[gl(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:ts.tonemapping_pars_fragment,n.toneMapping===0?``:tl(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,ts.colorspace_pars_fragment,$c(`linearToOutputTexel`,n.outputColorSpace),rl(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(sl).join(`
`)),o=dl(o),o=cl(o,n),o=ll(o,n),s=dl(s),s=cl(s,n),s=ll(s,n),o=ml(o),s=ml(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=Kc(i,i.VERTEX_SHADER,v),x=Kc(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=Qc(i,b,`vertex`),n=Qc(i,x,`fragment`);Qe(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):Ze(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new Gc(i,m),w=ol(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,qc)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Jc++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var wl=0,Tl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new El(e),t.set(e,n)),n}},El=class{constructor(e){this.id=wl++,this.code=e,this.usedTimes=0}};function Dl(e){return e===1030||e===37490||e===36285}function Ol(e,t,n,r,i,a){let o=new Yt,s=new Tl,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&Ze(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=ns[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),j=m.isInstancedMesh===!0,M=m.isBatchedMesh===!0,N=!!i.map,P=!!i.matcap,F=!!b,I=F&&b.isPMREMTexture===!0,te=!!i.aoMap,ne=!!i.lightMap,re=!!i.bumpMap&&i.wireframe===!1,ie=!!i.normalMap,ae=!!i.displacementMap,oe=!!i.emissiveMap,L=!!i.metalnessMap,R=!!i.roughnessMap,se=i.anisotropy>0,ce=i.clearcoat>0,le=i.diffuseRoughness>0,ue=i.dispersion>0,de=i.retroreflectivity>0,fe=i.iridescence>0,pe=i.sheen>0,me=i.transmission>0,he=se&&!!i.anisotropyMap,ge=ce&&!!i.clearcoatMap,_e=ce&&!!i.clearcoatNormalMap,ve=ce&&!!i.clearcoatRoughnessMap,ye=le&&!!i.diffuseRoughnessMap,be=fe&&!!i.iridescenceMap,xe=fe&&!!i.iridescenceThicknessMap,Se=pe&&!!i.sheenColorMap,Ce=pe&&!!i.sheenRoughnessMap,we=!!i.specularMap,Te=!!i.specularColorMap,Ee=!!i.specularIntensityMap,De=me&&!!i.transmissionMap,Oe=me&&!!i.thicknessMap,ke=!!i.gradientMap,Ae=!!i.alphaMap,z=i.alphaTest>0,je=!!i.alphaHash,Me=!!i.extensions,Ne=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Ne=e.toneMapping);let B=I?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Pe={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:M,batchingColor:M&&m._colorsTexture!==null,instancing:j,instancingColor:j&&m.instanceColor!==null,instancingMorph:j&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:St.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:N,matcap:P,envMap:F,envMapMode:F&&b.mapping,envMapPMREM:I,envMapMaxLod:I?B.length-1:null,envMapSize:I?B[0].width:null,aoMap:te,lightMap:ne,bumpMap:re,normalMap:ie,displacementMap:ae,emissiveMap:oe,normalMapObjectSpace:ie&&i.normalMapType===1,normalMapTangentSpace:ie&&i.normalMapType===0,packedNormalMap:ie&&i.normalMapType===0&&Dl(i.normalMap.format),metalnessMap:L,roughnessMap:R,anisotropy:se,anisotropyMap:he,clearcoat:ce,clearcoatMap:ge,clearcoatNormalMap:_e,clearcoatRoughnessMap:ve,diffuseRoughness:le,diffuseRoughnessMap:ye,dispersion:ue,retroreflection:de,iridescence:fe,iridescenceMap:be,iridescenceThicknessMap:xe,sheen:pe,sheenColorMap:Se,sheenRoughnessMap:Ce,specularMap:we,specularColorMap:Te,specularIntensityMap:Ee,transmission:me,transmissionMap:De,thicknessMap:Oe,gradientMap:ke,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Ae,alphaTest:z,alphaHash:je,combine:i.combine,mapUv:N&&p(i.map.channel),aoMapUv:te&&p(i.aoMap.channel),lightMapUv:ne&&p(i.lightMap.channel),bumpMapUv:re&&p(i.bumpMap.channel),normalMapUv:ie&&p(i.normalMap.channel),displacementMapUv:ae&&p(i.displacementMap.channel),emissiveMapUv:oe&&p(i.emissiveMap.channel),metalnessMapUv:L&&p(i.metalnessMap.channel),roughnessMapUv:R&&p(i.roughnessMap.channel),anisotropyMapUv:he&&p(i.anisotropyMap.channel),clearcoatMapUv:ge&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:_e&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ve&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ye&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:be&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Ce&&p(i.sheenRoughnessMap.channel),specularMapUv:we&&p(i.specularMap.channel),specularColorMapUv:Te&&p(i.specularColorMap.channel),specularIntensityMapUv:Ee&&p(i.specularIntensityMap.channel),transmissionMapUv:De&&p(i.transmissionMap.channel),thicknessMapUv:Oe&&p(i.thicknessMap.channel),alphaMapUv:Ae&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(ie||se),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(N||Ae),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&ie===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Ne,decodeVideoTexture:N&&i.map.isVideoTexture===!0&&St.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:oe&&i.emissiveMap.isVideoTexture===!0&&St.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Me&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Me&&i.extensions.multiDraw===!0||M)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Pe.vertexUv1s=c.has(1),Pe.vertexUv2s=c.has(2),Pe.vertexUv3s=c.has(3),c.clear(),Pe}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=ns[t];n=za.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new Cl(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function kl(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function Al(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function jl(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Ml(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||Al),r.length>1&&r.sort(t||jl),i.length>1&&i.sort(t||jl)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function Nl(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Ml,e.set(t,[i])):n>=r.length?(i=new Ml,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function Pl(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new H,color:new U};break;case`SpotLight`:n={position:new H,direction:new H,color:new U,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new H,color:new U,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new H,skyColor:new U,groundColor:new U};break;case`RectAreaLight`:n={color:new U,position:new H,halfWidth:new H,halfHeight:new H}}return e[t.id]=n,n}}}function Fl(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var Il=0;function Ll(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Rl(e){let t=new Pl,n=Fl(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new H);let i=new H,a=new Rt,o=new Rt;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(Ll);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=K.LTC_FLOAT_1,r.rectAreaLTC2=K.LTC_FLOAT_2):(r.rectAreaLTC1=K.LTC_HALF_1,r.rectAreaLTC2=K.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=Il++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function zl(e){let t=new Rl(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function Bl(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new zl(e),t.set(n,[a])):r>=i.length?(a=new zl(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var Vl=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Hl=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Ul=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],Wl=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],Gl=new Rt,Kl=new H,ql=new H;function Jl(e,t,n){let i=new bi,a=new V,s=new V,c=new Nt,l=new Ka,u=new qa,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},_=new Ha({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new V},radius:{value:4}},vertexShader:Vl,fragmentShader:Hl}),v=_.clone();v.defines.HORIZONTAL_PASS=1;let y=new hr;y.setAttribute(`position`,new tr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new G(y,_),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(Ze(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.state;_.setBlending(0),_.buffers.depth.getReversed()===!0?_.buffers.color.setClear(0,0,0,0):_.buffers.color.setClear(1,1,1,1),_.buffers.depth.setTest(!0),_.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){Ze(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),s.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(s.x=Math.floor(f/y.x),a.x=s.x*y.x,p.mapSize.x=s.x),a.y>f&&(s.y=Math.floor(f/y.y),a.y=s.y*y.y,p.mapSize.y=s.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){Ze(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new Ft(a.x,a.y,{format:k,type:g,minFilter:o,magFilter:o,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new Gi(a.x,a.y,h),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=T,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r}else d.isPointLight?(p.map=new ds(a.x),p.map.depthTexture=new Ki(a.x,m)):(p.map=new Ft(a.x,a.y),p.map.depthTexture=new Gi(a.x,a.y,m)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=T,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=o,p.map.depthTexture.magFilter=o):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let r=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Kl.setFromMatrixPosition(d.matrixWorld),e.position.copy(Kl),ql.copy(e.position),ql.add(Ul[t]),e.up.copy(Wl[t]),e.lookAt(ql),e.updateMatrixWorld(),n.makeTranslation(-Kl.x,-Kl.y,-Kl.z),Gl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(Gl,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(s.x*n.x,s.y*n.y,s.x*n.z,s.y*n.w),_.viewport(c)}i=p.getFrustum(t),E(n,l,r,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);_.defines.VSM_SAMPLES!==n.blurSamples&&(_.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,_.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new Ft(a.x,a.y,{format:k,type:g}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),_.uniforms.shadow_pass.value=n.map.depthTexture,_.uniforms.resolution.value.set(n.map.width,n.map.height),_.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,_,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function E(n,r,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(i))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let i=t.update(n),s=n.material;if(Array.isArray(s)){let t=i.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,r,a,i,t,u),e.renderBufferDirect(a,null,i,t,n,u),n.onAfterShadow(e,n,r,a,i,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,r,a,i,t,null),e.renderBufferDirect(a,null,i,t,n,null),n.onAfterShadow(e,n,r,a,i,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)E(l[e],r,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Yl(e,t){function n(){let t=!1,n=new Nt,r=null,i=new Nt(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?L(e.DEPTH_TEST):R(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=tt[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?L(e.STENCIL_TEST):R(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new U(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,ee=null,j=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),M=!1,N=0,P=e.getParameter(e.VERSION);P.indexOf(`WebGL`)===-1?P.indexOf(`OpenGL ES`)!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(P)[1]),M=N>=2):(N=parseFloat(/^WebGL (\d)/.exec(P)[1]),M=N>=1);let F=null,I={},te=e.getParameter(e.SCISSOR_BOX),ne=e.getParameter(e.VIEWPORT),re=new Nt().fromArray(te),ie=new Nt().fromArray(ne);function ae(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let oe={};oe[e.TEXTURE_2D]=ae(e.TEXTURE_2D,e.TEXTURE_2D,1),oe[e.TEXTURE_CUBE_MAP]=ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[e.TEXTURE_2D_ARRAY]=ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),oe[e.TEXTURE_3D]=ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),L(e.DEPTH_TEST),o.setFunc(3),me(!1),he(1),L(e.CULL_FACE),fe(0);function L(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function R(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function se(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function ce(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function le(t){return h!==t&&(e.useProgram(t),h=t,!0)}let ue={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ue[103]=e.MIN,ue[104]=e.MAX;let de={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function fe(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(R(e.BLEND),g=!1);else if(g===!1&&(L(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Qe(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:Qe(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:Qe(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:Qe(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(ue[n],ue[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(de[r],de[i],de[o],de[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function pe(t,n){t.side===2?R(e.CULL_FACE):L(e.CULL_FACE);let r=t.side===1;n&&(r=!r),me(r),t.blending===1&&t.transparent===!1?fe(0):fe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),_e(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?L(e.SAMPLE_ALPHA_TO_COVERAGE):R(e.SAMPLE_ALPHA_TO_COVERAGE)}function me(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function he(t){t===0?R(e.CULL_FACE):(L(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function ge(t){t!==k&&(M&&e.lineWidth(t),k=t)}function _e(t,n,r){t?(L(e.POLYGON_OFFSET_FILL),(A!==n||ee!==r)&&(A=n,ee=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):R(e.POLYGON_OFFSET_FILL)}function ve(t){t?L(e.SCISSOR_TEST):R(e.SCISSOR_TEST)}function ye(t){t===void 0&&(t=e.TEXTURE0+j-1),F!==t&&(e.activeTexture(t),F=t)}function be(t,n,r){r===void 0&&(r=F===null?e.TEXTURE0+j-1:F);let i=I[r];i===void 0&&(i={type:void 0,texture:void 0},I[r]=i),(i.type!==t||i.texture!==n)&&(F!==r&&(e.activeTexture(r),F=r),e.bindTexture(t,n||oe[t]),i.type=t,i.texture=n)}function xe(){let t=I[F];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Se(){try{e.compressedTexImage2D(...arguments)}catch(e){Qe(`WebGLState:`,e)}}function Ce(){try{e.compressedTexImage3D(...arguments)}catch(e){Qe(`WebGLState:`,e)}}function we(){try{e.texSubImage2D(...arguments)}catch(e){Qe(`WebGLState:`,e)}}function Te(){try{e.texSubImage3D(...arguments)}catch(e){Qe(`WebGLState:`,e)}}function Ee(){try{e.compressedTexSubImage2D(...arguments)}catch(e){Qe(`WebGLState:`,e)}}function De(){try{e.compressedTexSubImage3D(...arguments)}catch(e){Qe(`WebGLState:`,e)}}function Oe(){try{e.texStorage2D(...arguments)}catch(e){Qe(`WebGLState:`,e)}}function ke(){try{e.texStorage3D(...arguments)}catch(e){Qe(`WebGLState:`,e)}}function Ae(){try{e.texImage2D(...arguments)}catch(e){Qe(`WebGLState:`,e)}}function z(){try{e.texImage3D(...arguments)}catch(e){Qe(`WebGLState:`,e)}}function je(t){return d[t]===void 0?e.getParameter(t):d[t]}function Me(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Ne(t){re.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),re.copy(t))}function B(t){ie.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ie.copy(t))}function Pe(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function Fe(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function Ie(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},F=null,I={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new U(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,ee=null,re.set(0,0,e.canvas.width,e.canvas.height),ie.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:L,disable:R,bindFramebuffer:se,drawBuffers:ce,useProgram:le,setBlending:fe,setMaterial:pe,setFlipSided:me,setCullFace:he,setLineWidth:ge,setPolygonOffset:_e,setScissorTest:ve,activeTexture:ye,bindTexture:be,unbindTexture:xe,compressedTexImage2D:Se,compressedTexImage3D:Ce,texImage2D:Ae,texImage3D:z,pixelStorei:Me,getParameter:je,updateUBOMapping:Pe,uniformBlockBinding:Fe,texStorage2D:Oe,texStorage3D:ke,texSubImage2D:we,texSubImage3D:Te,compressedTexSubImage2D:Ee,compressedTexSubImage3D:De,scissor:Ne,viewport:B,reset:Ie}}function Xl(l,u,d,f,p,m,h){let g=u.has(`WEBGL_multisampled_render_to_texture`)?u.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new V,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function D(e,t){return T?new OffscreenCanvas(e,t):Ke(`canvas`)}function O(e,t,n){let r=1,i=De(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=D(n,a));let o=t?D(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),Ze(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&Ze(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function k(e){return e.generateMipmaps}function A(e){l.generateMipmap(e)}function ee(e){return e.isWebGLCubeRenderTarget?l.TEXTURE_CUBE_MAP:e.isWebGL3DRenderTarget?l.TEXTURE_3D:e.isWebGLArrayRenderTarget||e.isCompressedArrayTexture?l.TEXTURE_2D_ARRAY:l.TEXTURE_2D}function j(e,t,n,r,i,a=!1){if(e!==null){if(l[e]!==void 0)return l[e];Ze(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+e+`'`)}let o;r&&(o=u.get(`EXT_texture_norm16`),o||Ze(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let s=t;if(t===l.RED&&(n===l.FLOAT&&(s=l.R32F),n===l.HALF_FLOAT&&(s=l.R16F),n===l.UNSIGNED_BYTE&&(s=l.R8),n===l.UNSIGNED_SHORT&&o&&(s=o.R16_EXT),n===l.SHORT&&o&&(s=o.R16_SNORM_EXT)),t===l.RED_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.R8UI),n===l.UNSIGNED_SHORT&&(s=l.R16UI),n===l.UNSIGNED_INT&&(s=l.R32UI),n===l.BYTE&&(s=l.R8I),n===l.SHORT&&(s=l.R16I),n===l.INT&&(s=l.R32I)),t===l.RG&&(n===l.FLOAT&&(s=l.RG32F),n===l.HALF_FLOAT&&(s=l.RG16F),n===l.UNSIGNED_BYTE&&(s=l.RG8),n===l.UNSIGNED_SHORT&&o&&(s=o.RG16_EXT),n===l.SHORT&&o&&(s=o.RG16_SNORM_EXT)),t===l.RG_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RG8UI),n===l.UNSIGNED_SHORT&&(s=l.RG16UI),n===l.UNSIGNED_INT&&(s=l.RG32UI),n===l.BYTE&&(s=l.RG8I),n===l.SHORT&&(s=l.RG16I),n===l.INT&&(s=l.RG32I)),t===l.RGB_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGB8UI),n===l.UNSIGNED_SHORT&&(s=l.RGB16UI),n===l.UNSIGNED_INT&&(s=l.RGB32UI),n===l.BYTE&&(s=l.RGB8I),n===l.SHORT&&(s=l.RGB16I),n===l.INT&&(s=l.RGB32I)),t===l.RGBA_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGBA8UI),n===l.UNSIGNED_SHORT&&(s=l.RGBA16UI),n===l.UNSIGNED_INT&&(s=l.RGBA32UI),n===l.BYTE&&(s=l.RGBA8I),n===l.SHORT&&(s=l.RGBA16I),n===l.INT&&(s=l.RGBA32I)),t===l.RGB&&(n===l.UNSIGNED_SHORT&&o&&(s=o.RGB16_EXT),n===l.SHORT&&o&&(s=o.RGB16_SNORM_EXT),n===l.UNSIGNED_INT_5_9_9_9_REV&&(s=l.RGB9_E5),n===l.UNSIGNED_INT_10F_11F_11F_REV&&(s=l.R11F_G11F_B10F)),t===l.RGBA){let e=a?Re:St.getTransfer(i);n===l.FLOAT&&(s=l.RGBA32F),n===l.HALF_FLOAT&&(s=l.RGBA16F),n===l.UNSIGNED_BYTE&&(s=e===`srgb`?l.SRGB8_ALPHA8:l.RGBA8),n===l.UNSIGNED_SHORT&&o&&(s=o.RGBA16_EXT),n===l.SHORT&&o&&(s=o.RGBA16_SNORM_EXT),n===l.UNSIGNED_SHORT_4_4_4_4&&(s=l.RGBA4),n===l.UNSIGNED_SHORT_5_5_5_1&&(s=l.RGB5_A1)}return(s===l.R16F||s===l.R32F||s===l.RG16F||s===l.RG32F||s===l.RGBA16F||s===l.RGBA32F)&&u.get(`EXT_color_buffer_float`),s}function M(e,t){let n;return e?t===null||t===1014||t===1020?n=l.DEPTH24_STENCIL8:t===1015?n=l.DEPTH32F_STENCIL8:t===1012&&(n=l.DEPTH24_STENCIL8,Ze(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):t===null||t===1014||t===1020?n=l.DEPTH_COMPONENT24:t===1015?n=l.DEPTH_COMPONENT32F:t===1012&&(n=l.DEPTH_COMPONENT16),n}function N(e,t){return k(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function P(e){let t=new WeakRef(e);f.get(e).__ref=t,C.add(t),w.register(e,t,t)}function F(e){let t=f.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function I(e){ne(e.target)}function te(e){re(e.target)}function ne(e){e.removeEventListener(`dispose`,I),F(e),ie(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function re(e){e.removeEventListener(`dispose`,te),F(e),oe(e)}function ie(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=S.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&ae(e),Object.keys(r).length===0&&S.delete(n)}f.remove(e)}function ae(e){let t=f.get(e);l.deleteTexture(t.__webglTexture);let n=e.source,r=S.get(n);delete r[t.__cacheKey],h.memory.textures--}function oe(e){let t=f.get(e);t.__depthDisposeCallback&&t.__depthDisposeCallback();let n=e.depthTexture;if(n&&n.renderTarget===e&&ne(n),e.isWebGLCubeRenderTarget)for(let e=0;e<6;e++){if(Array.isArray(t.__webglFramebuffer[e]))for(let n=0;n<t.__webglFramebuffer[e].length;n++)l.deleteFramebuffer(t.__webglFramebuffer[e][n]);else l.deleteFramebuffer(t.__webglFramebuffer[e]);t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer[e])}else{if(Array.isArray(t.__webglFramebuffer))for(let e=0;e<t.__webglFramebuffer.length;e++)l.deleteFramebuffer(t.__webglFramebuffer[e]);else l.deleteFramebuffer(t.__webglFramebuffer);if(t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer),t.__webglMultisampledFramebuffer&&l.deleteFramebuffer(t.__webglMultisampledFramebuffer),t.__webglColorRenderbuffer)for(let e=0;e<t.__webglColorRenderbuffer.length;e++)t.__webglColorRenderbuffer[e]&&l.deleteRenderbuffer(t.__webglColorRenderbuffer[e]);t.__webglDepthRenderbuffer&&l.deleteRenderbuffer(t.__webglDepthRenderbuffer)}let r=e.textures;for(let e=0,t=r.length;e<t;e++){let t=f.get(r[e]);t.__webglTexture&&(l.deleteTexture(t.__webglTexture),h.memory.textures--),f.remove(r[e])}f.remove(e)}let L=0;function R(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function se(e,t){let n=f.get(e);if(e.isVideoTexture&&Te(e),e.isRenderTargetTexture===!1&&e.isExternalTexture!==!0&&e.version>0&&n.__version!==e.version){let r=e.image;if(r===null)Ze(`WebGLRenderer: Texture marked for update but no image data found.`);else if(r.complete===!1)Ze(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ge(n,e,t);return}}else e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null);d.bindTexture(l.TEXTURE_2D,n.__webglTexture,l.TEXTURE0+t)}function ce(e,t){let n=f.get(e);e.version>0&&n.__version!==e.version?_e(n,e,t):d.bindTexture(l.TEXTURE_CUBE_MAP,n.__webglTexture,l.TEXTURE0+t)}let le={[e]:l.REPEAT,[t]:l.CLAMP_TO_EDGE,[n]:l.MIRRORED_REPEAT},ue={[r]:l.NEAREST,[i]:l.NEAREST_MIPMAP_NEAREST,[a]:l.NEAREST_MIPMAP_LINEAR,[o]:l.LINEAR,[s]:l.LINEAR_MIPMAP_NEAREST,[c]:l.LINEAR_MIPMAP_LINEAR},de={512:l.NEVER,519:l.ALWAYS,513:l.LESS,515:l.LEQUAL,514:l.EQUAL,518:l.GEQUAL,516:l.GREATER,517:l.NOTEQUAL};function fe(e,t){if(t.type===1015&&u.has(`OES_texture_float_linear`)===!1&&(t.magFilter===1006||t.magFilter===1007||t.magFilter===1005||t.magFilter===1008||t.minFilter===1006||t.minFilter===1007||t.minFilter===1005||t.minFilter===1008)&&Ze(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),l.texParameteri(e,l.TEXTURE_WRAP_S,le[t.wrapS]),l.texParameteri(e,l.TEXTURE_WRAP_T,le[t.wrapT]),(e===l.TEXTURE_3D||e===l.TEXTURE_2D_ARRAY)&&l.texParameteri(e,l.TEXTURE_WRAP_R,le[t.wrapR]),l.texParameteri(e,l.TEXTURE_MAG_FILTER,ue[t.magFilter]),l.texParameteri(e,l.TEXTURE_MIN_FILTER,ue[t.minFilter]),t.compareFunction&&(l.texParameteri(e,l.TEXTURE_COMPARE_MODE,l.COMPARE_REF_TO_TEXTURE),l.texParameteri(e,l.TEXTURE_COMPARE_FUNC,de[t.compareFunction])),u.has(`EXT_texture_filter_anisotropic`)===!0){if(t.magFilter===1003||t.minFilter!==1005&&t.minFilter!==1008||t.type===1015&&u.has(`OES_texture_float_linear`)===!1)return;if(t.anisotropy>1||f.get(t).__currentAnisotropy){let n=u.get(`EXT_texture_filter_anisotropic`);l.texParameterf(e,n.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(t.anisotropy,p.getMaxAnisotropy())),f.get(t).__currentAnisotropy=t.anisotropy}}}function pe(e,t){let n=!1;e.__webglInit===void 0&&(e.__webglInit=!0,t.addEventListener(`dispose`,I),P(t));let r=t.source,i=S.get(r);i===void 0&&(i={},S.set(r,i));let a=R(t);if(a!==e.__cacheKey){i[a]===void 0&&(i[a]={texture:l.createTexture(),usedTimes:0},h.memory.textures++,n=!0),i[a].usedTimes++;let r=i[e.__cacheKey];r!==void 0&&(i[e.__cacheKey].usedTimes--,r.usedTimes===0&&ae(t)),e.__cacheKey=a,e.__webglTexture=i[a].texture}return n}function me(e,t,n){return Math.floor(Math.floor(e/n)/t)}function he(e,t,n,r){let i=e.updateRanges;if(i.length===0)d.texSubImage2D(l.TEXTURE_2D,0,0,0,t.width,t.height,n,r,t.data);else{i.sort((e,t)=>e.start-t.start);let a=0;for(let e=1;e<i.length;e++){let n=i[a],r=i[e],o=n.start+n.count,s=me(r.start,t.width,4),c=me(n.start,t.width,4);r.start<=o+1&&s===c&&me(r.start+r.count-1,t.width,4)===s?n.count=Math.max(n.count,r.start+r.count-n.start):(++a,i[a]=r)}i.length=a+1;let o=d.getParameter(l.UNPACK_ROW_LENGTH),s=d.getParameter(l.UNPACK_SKIP_PIXELS),c=d.getParameter(l.UNPACK_SKIP_ROWS);d.pixelStorei(l.UNPACK_ROW_LENGTH,t.width);for(let e=0,a=i.length;e<a;e++){let a=i[e],o=Math.floor(a.start/4),s=Math.ceil(a.count/4),c=o%t.width,u=Math.floor(o/t.width),f=s;d.pixelStorei(l.UNPACK_SKIP_PIXELS,c),d.pixelStorei(l.UNPACK_SKIP_ROWS,u),d.texSubImage2D(l.TEXTURE_2D,0,c,u,f,1,n,r,t.data)}e.clearUpdateRanges(),d.pixelStorei(l.UNPACK_ROW_LENGTH,o),d.pixelStorei(l.UNPACK_SKIP_PIXELS,s),d.pixelStorei(l.UNPACK_SKIP_ROWS,c)}}function ge(e,t,n){let r=l.TEXTURE_2D;(t.isDataArrayTexture||t.isCompressedArrayTexture)&&(r=l.TEXTURE_2D_ARRAY),t.isData3DTexture&&(r=l.TEXTURE_3D);let i=pe(e,t),a=t.source;d.bindTexture(r,e.__webglTexture,l.TEXTURE0+n);let o=f.get(a);if(a.version!==o.__version||i===!0){if(d.activeTexture(l.TEXTURE0+n),!(typeof ImageBitmap<`u`&&t.image instanceof ImageBitmap)){let e=St.getPrimaries(St.workingColorSpace),n=t.colorSpace===``?null:St.getPrimaries(t.colorSpace),r=t.colorSpace===``||e===n?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,r)}d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment);let e=O(t.image,!1,p.maxTextureSize);e=Ee(t,e);let s=m.convert(t.format,t.colorSpace),c=m.convert(t.type),u=j(t.internalFormat,s,c,t.normalized,t.colorSpace,t.isVideoTexture);fe(r,t);let f,h=t.mipmaps,g=t.isVideoTexture!==!0,_=o.__version===void 0||i===!0,v=a.dataReady,y=N(t,e);if(t.isDepthTexture)u=M(t.format===E,t.type),_&&(g?d.texStorage2D(l.TEXTURE_2D,1,u,e.width,e.height):d.texImage2D(l.TEXTURE_2D,0,u,e.width,e.height,0,s,c,null));else if(t.isDataTexture){if(h.length>0){g&&_&&d.texStorage2D(l.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let e=0,t=h.length;e<t;e++)f=h[e],g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,c,f.data):d.texImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,s,c,f.data);t.generateMipmaps=!1}else g?(_&&d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height),v&&he(t,e,s,c)):d.texImage2D(l.TEXTURE_2D,0,u,e.width,e.height,0,s,c,e.data)}else if(t.isCompressedTexture){if(t.isCompressedArrayTexture){g&&_&&d.texStorage3D(l.TEXTURE_2D_ARRAY,y,u,h[0].width,h[0].height,e.depth);for(let n=0,r=h.length;n<r;n++)if(f=h[n],t.format!==1023){if(s!==null){if(g){if(v){if(t.layerUpdates.size>0){let e=Zo(f.width,f.height,t.format,t.type);for(let r of t.layerUpdates){let t=f.data.subarray(r*e/f.data.BYTES_PER_ELEMENT,(r+1)*e/f.data.BYTES_PER_ELEMENT);d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,r,f.width,f.height,1,s,t)}}else d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,0,f.width,f.height,e.depth,s,f.data)}}else d.compressedTexImage3D(l.TEXTURE_2D_ARRAY,n,u,f.width,f.height,e.depth,0,f.data,0,0)}else Ze(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else g?v&&d.texSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,0,f.width,f.height,e.depth,s,c,f.data):d.texImage3D(l.TEXTURE_2D_ARRAY,n,u,f.width,f.height,e.depth,0,s,c,f.data);t.layerUpdates.size>0&&t.clearLayerUpdates()}else{g&&_&&d.texStorage2D(l.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let e=0,n=h.length;e<n;e++)f=h[e],t.format===1023?g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,c,f.data):d.texImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,s,c,f.data):s===null?Ze(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?v&&d.compressedTexSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,f.data):d.compressedTexImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,f.data)}}else if(t.isDataArrayTexture){if(g){if(_&&d.texStorage3D(l.TEXTURE_2D_ARRAY,y,u,e.width,e.height,e.depth),v){if(t.layerUpdates.size>0){let n=Zo(e.width,e.height,t.format,t.type);for(let r of t.layerUpdates){let t=e.data.subarray(r*n/e.data.BYTES_PER_ELEMENT,(r+1)*n/e.data.BYTES_PER_ELEMENT);d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,r,e.width,e.height,1,s,c,t)}t.clearLayerUpdates()}else d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,0,e.width,e.height,e.depth,s,c,e.data)}}else d.texImage3D(l.TEXTURE_2D_ARRAY,0,u,e.width,e.height,e.depth,0,s,c,e.data)}else if(t.isData3DTexture)g?(_&&d.texStorage3D(l.TEXTURE_3D,y,u,e.width,e.height,e.depth),v&&d.texSubImage3D(l.TEXTURE_3D,0,0,0,0,e.width,e.height,e.depth,s,c,e.data)):d.texImage3D(l.TEXTURE_3D,0,u,e.width,e.height,e.depth,0,s,c,e.data);else if(t.isFramebufferTexture){if(_){if(g)d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height);else{let t=e.width,n=e.height;for(let e=0;e<y;e++)d.texImage2D(l.TEXTURE_2D,e,u,t,n,0,s,c,null),t>>=1,n>>=1}}}else if(t.isHTMLTexture){if(`texElementImage2D`in l){let n=l.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),e.parentNode!==n){n.appendChild(e),b.add(t),n.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(l.texElementImage2D.length===3)l.texElementImage2D(l.TEXTURE_2D,l.RGBA8,e);else{let t=l.RGBA,n=l.RGBA,r=l.UNSIGNED_BYTE;l.texElementImage2D(l.TEXTURE_2D,0,t,n,r,e)}l.texParameteri(l.TEXTURE_2D,l.TEXTURE_MIN_FILTER,l.LINEAR),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_S,l.CLAMP_TO_EDGE),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_T,l.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&_){let e=De(h[0]);d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height)}for(let e=0,t=h.length;e<t;e++)f=h[e],g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,s,c,f):d.texImage2D(l.TEXTURE_2D,e,u,s,c,f);t.generateMipmaps=!1}else if(g){if(_){let t=De(e);d.texStorage2D(l.TEXTURE_2D,y,u,t.width,t.height)}v&&d.texSubImage2D(l.TEXTURE_2D,0,0,0,s,c,e)}else d.texImage2D(l.TEXTURE_2D,0,u,s,c,e);k(t)&&t.mipmapsAutoUpdate===!0&&A(r),o.__version=a.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function _e(e,t,n){if(t.image.length!==6)return;let r=pe(e,t),i=t.source;d.bindTexture(l.TEXTURE_CUBE_MAP,e.__webglTexture,l.TEXTURE0+n);let a=f.get(i);if(i.version!==a.__version||r===!0){d.activeTexture(l.TEXTURE0+n);let e=St.getPrimaries(St.workingColorSpace),o=t.colorSpace===``?null:St.getPrimaries(t.colorSpace),s=t.colorSpace===``||e===o?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,s);let c=t.isCompressedTexture||t.image[0].isCompressedTexture,u=t.image[0]&&t.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!c&&!u?f[e]=O(t.image[e],!0,p.maxCubemapSize):f[e]=u?t.image[e].image:t.image[e],f[e]=Ee(t,f[e]);let h=f[0],g=m.convert(t.format,t.colorSpace),_=m.convert(t.type),v=j(t.internalFormat,g,_,t.normalized,t.colorSpace),y=t.isVideoTexture!==!0,b=a.__version===void 0||r===!0,x=i.dataReady,S=N(t,h);fe(l.TEXTURE_CUBE_MAP,t);let C;if(t.isDepthTexture){if(v=M(t.format===E,t.type),b){if(y)d.texStorage2D(l.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let e=0;e<6;e++)d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,h.width,h.height,0,g,_,null)}}else if(c){y&&b&&d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let e=0;e<6;e++){C=f[e].mipmaps;for(let n=0;n<C.length;n++){let r=C[n];t.format===1023?y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,_,r.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,g,_,r.data):g===null?Ze(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&d.compressedTexSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,r.data):d.compressedTexImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,r.data)}}}else{if(C=t.mipmaps,y&&b){C.length>0&&S++;let e=De(f[0]);d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,e.width,e.height)}for(let e=0;e<6;e++)if(u){y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,f[e].width,f[e].height,g,_,f[e].data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,f[e].width,f[e].height,0,g,_,f[e].data);for(let t=0;t<C.length;t++){let n=C[t].image[e].image;y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,n.width,n.height,g,_,n.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,n.width,n.height,0,g,_,n.data)}}else{y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,g,_,f[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,g,_,f[e]);for(let t=0;t<C.length;t++){let n=C[t];y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,g,_,n.image[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,g,_,n.image[e])}}}k(t)&&t.mipmapsAutoUpdate===!0&&A(l.TEXTURE_CUBE_MAP),a.__version=i.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function ve(e,t,n,r,i,a){let o=m.convert(n.format,n.colorSpace),s=m.convert(n.type),c=j(n.internalFormat,o,s,n.normalized,n.colorSpace),u=f.get(t),p=f.get(n);if(p.__renderTarget=t,!u.__hasExternalTextures){let e=Math.max(1,t.width>>a),n=Math.max(1,t.height>>a);i===l.TEXTURE_3D||i===l.TEXTURE_2D_ARRAY?d.texImage3D(i,a,c,e,n,t.depth,0,o,s,null):d.texImage2D(i,a,c,e,n,0,o,s,null)}d.bindFramebuffer(l.FRAMEBUFFER,e),we(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,r,i,p.__webglTexture,0,Ce(t)):(i===l.TEXTURE_2D||i>=l.TEXTURE_CUBE_MAP_POSITIVE_X&&i<=l.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&l.framebufferTexture2D(l.FRAMEBUFFER,r,i,p.__webglTexture,a),d.bindFramebuffer(l.FRAMEBUFFER,null)}function ye(e,t,n){if(l.bindRenderbuffer(l.RENDERBUFFER,e),t.depthBuffer){let r=t.depthTexture,i=r&&r.isDepthTexture?r.type:null,a=M(t.stencilBuffer,i),o=t.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;we(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,Ce(t),a,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,Ce(t),a,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,a,t.width,t.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,o,l.RENDERBUFFER,e)}else{let e=t.textures;for(let r=0;r<e.length;r++){let i=e[r],a=m.convert(i.format,i.colorSpace),o=m.convert(i.type),s=j(i.internalFormat,a,o,i.normalized,i.colorSpace);we(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,Ce(t),s,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,Ce(t),s,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,s,t.width,t.height)}}l.bindRenderbuffer(l.RENDERBUFFER,null)}function be(e,t,n){let r=t.isWebGLCubeRenderTarget===!0;if(d.bindFramebuffer(l.FRAMEBUFFER,e),!(t.depthTexture&&t.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let i=f.get(t.depthTexture);i.__renderTarget=t;let a=r?t.depthTexture.image[0]:t.depthTexture.image;i.__webglTexture&&a.width===t.width&&a.height===t.height||(a.width=t.width,a.height=t.height,t.depthTexture.needsUpdate=!0),r?ce(t.depthTexture,0):se(t.depthTexture,0);let o=i.__webglTexture,s=Ce(t),c=r?l.TEXTURE_CUBE_MAP_POSITIVE_X+n:l.TEXTURE_2D,u=t.depthTexture.format===1027?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;if(t.depthTexture.format===1026)we(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,u,c,o,0,s):l.framebufferTexture2D(l.FRAMEBUFFER,u,c,o,0);else if(t.depthTexture.format===1027)we(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,u,c,o,0,s):l.framebufferTexture2D(l.FRAMEBUFFER,u,c,o,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function xe(e){let t=f.get(e),n=e.isWebGLCubeRenderTarget===!0;if(t.__boundDepthTexture!==e.depthTexture){let n=e.depthTexture;if(t.__depthDisposeCallback&&t.__depthDisposeCallback(),n){let e=()=>{delete t.__boundDepthTexture,delete t.__depthDisposeCallback,n.removeEventListener(`dispose`,e)};n.addEventListener(`dispose`,e),t.__depthDisposeCallback=e}t.__boundDepthTexture=n}if(e.depthTexture&&!t.__autoAllocateDepthBuffer){if(n)for(let n=0;n<6;n++)be(t.__webglFramebuffer[n],e,n);else e.texture.mipmaps.length>0?be(t.__webglFramebuffer[0],e,0):be(t.__webglFramebuffer,e,0)}else if(n){t.__webglDepthbuffer=[];for(let n=0;n<6;n++)if(d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[n]),t.__webglDepthbuffer[n]===void 0)t.__webglDepthbuffer[n]=l.createRenderbuffer(),ye(t.__webglDepthbuffer[n],e,!1);else{let r=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,i=t.__webglDepthbuffer[n];l.bindRenderbuffer(l.RENDERBUFFER,i),l.framebufferRenderbuffer(l.FRAMEBUFFER,r,l.RENDERBUFFER,i)}}else if(e.texture.mipmaps.length>0?d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[0]):d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer),t.__webglDepthbuffer===void 0)t.__webglDepthbuffer=l.createRenderbuffer(),ye(t.__webglDepthbuffer,e,!1);else{let n=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,r=t.__webglDepthbuffer;l.bindRenderbuffer(l.RENDERBUFFER,r),l.framebufferRenderbuffer(l.FRAMEBUFFER,n,l.RENDERBUFFER,r)}d.bindFramebuffer(l.FRAMEBUFFER,null)}let Se=[];function Ce(e){return Math.min(p.maxSamples,e.samples)}function we(e){let t=f.get(e);return e.samples>0&&u.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function Te(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}function Ee(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(St.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&Ze(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):Qe(`WebGLTextures: Unsupported texture color space:`,n)),t}function De(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=L;return e>=p.maxTextures&&Ze(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+p.maxTextures),L+=1,e},this.resetTextureUnits=function(){L=0},this.getTextureUnits=function(){return L},this.setTextureUnits=function(e){L=e},this.setTexture2D=se,this.setTexture2DArray=function(e,t){let n=f.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?ge(n,e,t):(e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null),d.bindTexture(l.TEXTURE_2D_ARRAY,n.__webglTexture,l.TEXTURE0+t))},this.setTexture3D=function(e,t){let n=f.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?ge(n,e,t):d.bindTexture(l.TEXTURE_3D,n.__webglTexture,l.TEXTURE0+t)},this.setTextureCube=ce,this.rebindTextures=function(e,t,n){let r=f.get(e);t!==void 0&&ve(r.__webglFramebuffer,e,e.texture,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,0),n!==void 0&&xe(e)},this.setupRenderTarget=function(e){let t=e.texture,n=f.get(e),r=f.get(t);e.addEventListener(`dispose`,te),P(e);let i=e.textures,a=e.isWebGLCubeRenderTarget===!0,o=i.length>1;if(o||(r.__webglTexture===void 0&&(r.__webglTexture=l.createTexture()),r.__version=t.version,h.memory.textures++),a){n.__webglFramebuffer=[];for(let e=0;e<6;e++)if(t.mipmaps.length>0){n.__webglFramebuffer[e]=[];for(let r=0;r<t.mipmaps.length;r++)n.__webglFramebuffer[e][r]=l.createFramebuffer()}else n.__webglFramebuffer[e]=l.createFramebuffer()}else{if(t.mipmaps.length>0){n.__webglFramebuffer=[];for(let e=0;e<t.mipmaps.length;e++)n.__webglFramebuffer[e]=l.createFramebuffer()}else n.__webglFramebuffer=l.createFramebuffer();if(o)for(let e=0,t=i.length;e<t;e++){let t=f.get(i[e]);t.__webglTexture===void 0&&(t.__webglTexture=l.createTexture(),h.memory.textures++)}if(e.samples>0&&we(e)===!1){n.__webglMultisampledFramebuffer=l.createFramebuffer(),n.__webglColorRenderbuffer=[],d.bindFramebuffer(l.FRAMEBUFFER,n.__webglMultisampledFramebuffer);for(let t=0;t<i.length;t++){let r=i[t];n.__webglColorRenderbuffer[t]=l.createRenderbuffer(),l.bindRenderbuffer(l.RENDERBUFFER,n.__webglColorRenderbuffer[t]);let a=m.convert(r.format,r.colorSpace),o=m.convert(r.type),s=j(r.internalFormat,a,o,r.normalized,r.colorSpace,e.isXRRenderTarget===!0),c=Ce(e);l.renderbufferStorageMultisample(l.RENDERBUFFER,c,s,e.width,e.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+t,l.RENDERBUFFER,n.__webglColorRenderbuffer[t])}l.bindRenderbuffer(l.RENDERBUFFER,null),e.depthBuffer&&(n.__webglDepthRenderbuffer=l.createRenderbuffer(),ye(n.__webglDepthRenderbuffer,e,!0)),d.bindFramebuffer(l.FRAMEBUFFER,null)}}if(a){d.bindTexture(l.TEXTURE_CUBE_MAP,r.__webglTexture),fe(l.TEXTURE_CUBE_MAP,t);for(let r=0;r<6;r++)if(t.mipmaps.length>0)for(let i=0;i<t.mipmaps.length;i++)ve(n.__webglFramebuffer[r][i],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,i);else ve(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,0);k(t)?A(l.TEXTURE_CUBE_MAP):t.mipmaps.length>0&&l.texParameteri(l.TEXTURE_CUBE_MAP,l.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),d.unbindTexture()}else if(o){for(let t=0,r=i.length;t<r;t++){let r=i[t],a=f.get(r),o=l.TEXTURE_2D;(e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(o=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(o,a.__webglTexture),fe(o,r),ve(n.__webglFramebuffer,e,r,l.COLOR_ATTACHMENT0+t,o,0),k(r)&&A(o)}d.unbindTexture()}else{let i=l.TEXTURE_2D;if((e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(i=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(i,r.__webglTexture),fe(i,t),t.mipmaps.length>0)for(let r=0;r<t.mipmaps.length;r++)ve(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,i,r);else ve(n.__webglFramebuffer,e,t,l.COLOR_ATTACHMENT0,i,0);k(t)?A(i):t.mipmaps.length>0&&l.texParameteri(i,l.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),d.unbindTexture()}e.depthBuffer&&xe(e)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(k(r)&&r.mipmapsAutoUpdate===!0){let t=ee(e),n=f.get(r).__webglTexture;d.bindTexture(t,n),A(t),d.unbindTexture()}}},this.updateMultisampleRenderTarget=function(e){if(e.samples>0){if(we(e)===!1){let t=e.textures,n=e.width,r=e.height,i=l.COLOR_BUFFER_BIT,a=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,o=f.get(e),s=t.length>1;if(s)for(let e=0;e<t.length;e++)d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,null),d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,null,0);d.bindFramebuffer(l.READ_FRAMEBUFFER,o.__webglMultisampledFramebuffer),e.texture.mipmaps.length>0?d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer[0]):d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer);for(let c=0;c<t.length;c++){if(e.resolveDepthBuffer&&(e.depthBuffer&&(i|=l.DEPTH_BUFFER_BIT),e.stencilBuffer&&e.resolveStencilBuffer&&(i|=l.STENCIL_BUFFER_BIT)),s){l.framebufferRenderbuffer(l.READ_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.RENDERBUFFER,o.__webglColorRenderbuffer[c]);let e=f.get(t[c]).__webglTexture;l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,e,0)}l.blitFramebuffer(0,0,n,r,0,0,n,r,i,l.NEAREST),_===!0&&(Se.length=0,Se.push(l.COLOR_ATTACHMENT0+c),e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&Se.push(a),l.invalidateFramebuffer(l.READ_FRAMEBUFFER,Se))}if(d.bindFramebuffer(l.READ_FRAMEBUFFER,null),d.bindFramebuffer(l.DRAW_FRAMEBUFFER,null),s)for(let e=0;e<t.length;e++){d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,o.__webglColorRenderbuffer[e]);let n=f.get(t[e]).__webglTexture;d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,n,0)}d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglMultisampledFramebuffer)}else if(e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&_){let t=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;l.invalidateFramebuffer(l.DRAW_FRAMEBUFFER,[t])}}},this.setupDepthRenderbuffer=xe,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=we,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?re(t):ne(t))}C.clear(),b.clear()}}function Zl(e,t){function n(n,r=``){let i,a=St.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var Ql=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$l=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,eu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new qi(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ha({vertexShader:Ql,fragmentShader:$l,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new G(new ka(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},tu=class extends nt{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,u=null,d=null,f=null,p=null,h=null,g=typeof XRWebGLBinding<`u`,_=new eu,v={},b=t.getContextAttributes(),x=null,S=null,C=[],D=[],O=new V,k=null,A=null,ee=new Oo;ee.viewport=new Nt;let j=new Oo;j.viewport=new Nt;let M=[ee,j],N=new Io,P=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new hn,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new hn,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new hn,C[e]=t),t.getHandSpace()};function I(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function te(){r.removeEventListener(`select`,I),r.removeEventListener(`selectstart`,I),r.removeEventListener(`selectend`,I),r.removeEventListener(`squeeze`,I),r.removeEventListener(`squeezestart`,I),r.removeEventListener(`squeezeend`,I),r.removeEventListener(`end`,te),r.removeEventListener(`inputsourceschange`,ne);for(let e=0;e<C.length;e++){let t=D[e];t!==null&&(D[e]=null,C[e].disconnect(t))}P=null,F=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,L.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(O.width,O.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&Ze(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&Ze(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(u){if(r=u,r!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,I),r.addEventListener(`selectstart`,I),r.addEventListener(`selectend`,I),r.addEventListener(`squeeze`,I),r.addEventListener(`squeezestart`,I),r.addEventListener(`squeezeend`,I),r.addEventListener(`end`,te),r.addEventListener(`inputsourceschange`,ne),b.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;b.depth&&(o=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?E:T,a=b.stencil?y:m);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new Ft(f.textureWidth,f.textureHeight,{format:w,type:l,depthTexture:new Gi(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new Ft(p.framebufferWidth,p.framebufferHeight,{format:w,type:l,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),L.setContext(r),L.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function ne(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function re(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),N.near=j.near=ee.near=t,N.far=j.far=ee.far=n,(P!==N.near||F!==N.far)&&(r.updateRenderState({depthNear:N.near,depthFar:N.far}),P=N.near,F=N.far),N.layers.mask=e.layers.mask|6,ee.layers.mask=N.layers.mask&-5,j.layers.mask=N.layers.mask&-3;let i=e.parent,a=N.cameras;re(N,i);for(let e=0;e<a.length;e++)re(a[e],i);N.projectionMatrix.copy(ee.projectionMatrix),N.projectionMatrixInverse.copy(ee.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),ie(e,N,i)};function ie(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=at*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(N)},this.getCameraTexture=function(e){return v[e]};let ae=null;function oe(t,i){if(u=i.getViewerPose(c||a),h=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==N.cameras.length&&(N.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=M[n];o===void 0&&(o=new Oo,o.layers.enable(n),o.viewport=new Nt,M[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(N.matrix.copy(o.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),i===!0&&N.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new qi,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=D[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ae&&ae(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),h=null}let L=new $o;L.setAnimationLoop(oe),this.setAnimationLoop=function(e){ae=e},this.dispose=function(){}}},nu=new Rt,ru=new _t;ru.set(-1,0,0,0,1,0,0,0,1);function iu(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,Ra(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(nu.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(ru),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function au(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?Ze(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):Ze(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var ou=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),su=null;function cu(){return su===null&&(su=new si(ou,16,16,k,g),su.name=`DFG_LUT`,su.minFilter=o,su.magFilter=o,su.wrapS=t,su.wrapT=t,su.generateMipmaps=!1,su.needsUpdate=!0),su}var lu=class{constructor(e={}){let{canvas:t=qe(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:u=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:h=!1,outputBufferType:b=l}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);x=n.getContextAttributes().alpha}else x=a;let S=b,C=new Set([ee,A,O]),w=new Set([l,m,f,y,_,v]),T=new Uint32Array(4),E=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[]},k=null,j=null,M=[],N=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let F=this,I=!1,te=null,ne=null,re=null,ie=null;this._outputColorSpace=Ie;let ae=0,oe=0,L=null,R=-1,se=null,ce=new Nt,le=new Nt,ue=null,de=new U(0),fe=0,pe=t.width,me=t.height,he=1,ge=null,_e=null,ve=new Nt(0,0,pe,me),ye=new Nt(0,0,pe,me),be=!1,xe=new bi,Se=new Si,Ce=!1,we=!1,Te=new Rt,Ee=new H,De=new Nt,Oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ke=!1;function Ae(){return L===null?he:1}let z=n;function je(e,n){return t.getContext(e,n)}let Me,Ne,B,Pe,Fe,Le,Re,ze,Be,Ve,He,We,Ge,Ke,Je,Xe,$e,tt,nt,rt,it,at,ot;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:p};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,lt,!1),t.addEventListener(`webglcontextrestored`,ut,!1),t.addEventListener(`webglcontextcreationerror`,dt,!1),z===null){let t=`webgl2`;if(z=je(t,e),z===null)throw je(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}st()}catch(e){throw t.removeEventListener(`webglcontextlost`,lt,!1),t.removeEventListener(`webglcontextrestored`,ut,!1),t.removeEventListener(`webglcontextcreationerror`,dt,!1),Qe(`WebGLRenderer: `+e.message),e}function st(){Me=new ks(z),Me.init(),it=new Zl(z,Me),Ne=new ls(z,Me,e,it),B=new Yl(z,Me),Ne.reversedDepthBuffer&&h&&B.buffers.depth.setReversed(!0),ne=z.createFramebuffer(),re=z.createFramebuffer(),ie=z.createFramebuffer(),Pe=new Ms(z),Fe=new kl,Le=new Xl(z,Me,B,Fe,Ne,it,Pe),Re=new Os(F),ze=new es(z),at=new ss(z,ze),Be=new As(z,ze,Pe,at),Ve=new Ps(z,Be,ze,at,Pe),tt=new Ns(z,Ne,Le),Je=new us(Fe),He=new Ol(F,Re,Me,Ne,at,Je),We=new iu(F,Fe),Ge=new Nl,Ke=new Bl(Me),$e=new os(F,Re,B,Ve,x,s),Xe=new Jl(F,Ve,Ne),ot=new au(z,Pe,Ne,B),nt=new cs(z,Me,Pe),rt=new js(z,Me,Pe),Pe.programs=He.programs,F.capabilities=Ne,F.extensions=Me,F.properties=Fe,F.renderLists=Ge,F.shadowMap=Xe,F.state=B,F.info=Pe}S!==1009&&(P=new Is(S,t.width,t.height,o,r,i));let ct=new tu(F,z);this.xr=ct,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let e=Me.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Me.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return he},this.setPixelRatio=function(e){e!==void 0&&(he=e,this.setSize(pe,me,!1))},this.getSize=function(e){return e.set(pe,me)},this.setSize=function(e,n,r=!0){ct.isPresenting?Ze(`WebGLRenderer: Can't change size while VR device is presenting.`):(pe=e,me=n,t.width=Math.floor(e*he),t.height=Math.floor(n*he),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(pe*he,me*he).floor()},this.setDrawingBufferSize=function(e,n,r){pe=e,me=n,he=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(S===1009)Qe(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){Ze(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}P.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ce)},this.getViewport=function(e){return e.copy(ve)},this.setViewport=function(e,t,n,r){e.isVector4?ve.set(e.x,e.y,e.z,e.w):ve.set(e,t,n,r),B.viewport(ce.copy(ve).multiplyScalar(Ae()).round())},this.getScissor=function(e){return e.copy(ye)},this.setScissor=function(e,t,n,r){e.isVector4?ye.set(e.x,e.y,e.z,e.w):ye.set(e,t,n,r),B.scissor(le.copy(ye).multiplyScalar(Ae()).round())},this.getScissorTest=function(){return be},this.setScissorTest=function(e){B.setScissorTest(be=e)},this.setOpaqueSort=function(e){ge=e},this.setTransparentSort=function(e){_e=e},this.getClearColor=function(e){return e.copy($e.getClearColor())},this.setClearColor=function(){$e.setClearColor(...arguments)},this.getClearAlpha=function(){return $e.getClearAlpha()},this.setClearAlpha=function(){$e.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(L!==null){let t=L.texture.format;e=C.has(t)}if(e){let e=L.texture.type,t=w.has(e),n=$e.getClearColor(),r=$e.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,z.clearBufferuiv(z.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,z.clearBufferiv(z.COLOR,0,E))}else r|=z.COLOR_BUFFER_BIT}t&&(r|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&z.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),te=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,lt,!1),t.removeEventListener(`webglcontextrestored`,ut,!1),t.removeEventListener(`webglcontextcreationerror`,dt,!1),$e.dispose(),Ge.dispose(),Ke.dispose(),Le.dispose(),Fe.dispose(),Re.dispose(),Ve.dispose(),Be.dispose(),at.dispose(),ot.dispose(),He.dispose(),ct.dispose(),ct.removeEventListener(`sessionstart`,_t),ct.removeEventListener(`sessionend`,vt),yt.stop()};function lt(e){e.preventDefault(),Ye(`WebGLRenderer: Context Lost.`),I=!0}function ut(){Ye(`WebGLRenderer: Context Restored.`),I=!1;let e=Pe.autoReset,t=Xe.enabled,n=Xe.autoUpdate,r=Xe.needsUpdate,i=Xe.type;st(),Pe.autoReset=e,Xe.enabled=t,Xe.autoUpdate=n,Xe.needsUpdate=r,Xe.type=i}function dt(e){Qe(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function ft(e){let t=e.target;t.removeEventListener(`dispose`,ft),pt(t)}function pt(e){V(e),Fe.remove(e)}function V(e){let t=Fe.get(e).programs;t!==void 0&&(t.forEach(function(e){He.releaseProgram(e)}),e.isShaderMaterial&&He.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Oe);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=jt(e,t,n,r,i);B.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Be.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;at.setup(i,r,s,n,c);let h,g=nt;if(c!==null&&(h=ze.get(c),g=rt,g.setIndex(h)),i.isMesh)r.wireframe===!0?(B.setLineWidth(r.wireframeLinewidth*Ae()),g.setMode(z.LINES)):g.setMode(z.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),B.setLineWidth(e*Ae()),i.isLineSegments?g.setMode(z.LINES):i.isLineLoop?g.setMode(z.LINE_LOOP):g.setMode(z.LINE_STRIP)}else i.isPoints?g.setMode(z.POINTS):i.isSprite&&g.setMode(z.TRIANGLES);if(i.isBatchedMesh){if(Me.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?ze.get(c).bytesPerElement:1,o=Fe.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(z,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function mt(e,t,n,r){te!==null&&e.isNodeMaterial&&te.setObject(r,e),Ce===!0&&Je.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Dt(e,t,r),e.side=0,e.needsUpdate=!0,Dt(e,t,r),e.side=2):Dt(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),te!==null&&te.renderStart(e,t,n),j=Ke.get(n),j.init(t),N.push(j),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),j.setupLights(),te!==null&&te.updateLights(j.state.lightsArray),we=this.localClippingEnabled,Ce=Je.init(this.clippingPlanes,we),Ce===!0&&Je.setGlobalState(this.clippingPlanes,t),te!==null&&Xe.render(j.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];mt(o,n,t,e),r.add(o)}else mt(i,n,t,e),r.add(i)}}),j=N.pop(),te!==null&&te.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=Fe.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Me.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let ht=null;function gt(e){ht&&ht(e)}function _t(){yt.stop()}function vt(){yt.start()}let yt=new $o;yt.setAnimationLoop(gt),typeof self<`u`&&yt.setContext(self),this.setAnimationLoop=function(e){ht=e,ct.setAnimationLoop(e),e===null?yt.stop():yt.start()},ct.addEventListener(`sessionstart`,_t),ct.addEventListener(`sessionend`,vt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){Qe(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(I===!0)return;te!==null&&te.renderStart(e,t);let n=ct.enabled===!0&&ct.isPresenting===!0,r=P!==null&&(L===null||n)&&P.begin(F,L);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(t),t=ct.getCamera()),e.isScene===!0&&e.onBeforeRender(F,e,t,L),j=Ke.get(e,N.length),j.init(t),j.state.textureUnits=Le.getTextureUnits(),N.push(j),Te.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?Se.setFromArrayCamera(t):xe.setFromProjectionMatrix(Te,Ue,t.reversedDepth),we=this.localClippingEnabled,Ce=Je.init(this.clippingPlanes,we),k=Ge.get(e,M.length),k.init(),M.push(k),this.info.render.frame++,ct.enabled===!0&&ct.isPresenting===!0){let e=F.xr.getDepthSensingMesh();e!==null&&bt(e,t,-1/0,F.sortObjects)}bt(e,t,0,F.sortObjects),k.finish(),te!==null&&te.updateLights(j.state.lightsArray),F.sortObjects===!0&&k.sort(ge,_e),ke=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,ke&&$e.addToRenderList(k,e),this.info.autoReset===!0&&this.info.reset(),Ce===!0&&Je.beginShadows();let i=j.state.shadowsArray;if(Xe.render(i,e,t),Ce===!0&&Je.endShadows(),(r&&P.hasRenderPass())===!1){let n=k.opaque,r=k.transmissive;if(j.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)Ct(n,r,e,i[t]);ke&&$e.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];xt(k,e,n,n.viewport)}}else r.length>0&&Ct(n,r,e,t),ke&&$e.render(e),xt(k,e,t)}L!==null&&oe===0&&(Le.updateMultisampleRenderTarget(L),Le.updateRenderTargetMipmap(L)),r&&P.end(F),e.isScene===!0&&e.onAfterRender(F,e,t),at.resetDefaultState(),R=-1,se=null,N.pop(),N.length>0?(j=N[N.length-1],Le.setTextureUnits(j.state.textureUnits),Ce===!0&&Je.setGlobalState(F.clippingPlanes,j.state.camera)):j=null,M.pop(),k=M.length>0?M[M.length-1]:null,te!==null&&te.renderEnd()};function bt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)j.pushLight(e),e.castShadow&&j.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Se:xe;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&De.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Te);let i=Ve.update(e),a=e.material;a.visible&&k.push(e,i,a,n,De.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Se:xe;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Ve.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),De.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),De.copy(e.boundingSphere.center)),De.applyMatrix4(e.matrixWorld).applyMatrix4(Te)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&k.push(e,i,c,n,De.z,s,t)}}else a.visible&&k.push(e,i,a,n,De.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)bt(i[e],t,n,r)}function xt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;j.setupLightsView(n),Ce===!0&&Je.setGlobalState(F.clippingPlanes,n),r&&B.viewport(ce.copy(r)),i.length>0&&wt(i,t,n),a.length>0&&wt(a,t,n),o.length>0&&wt(o,t,n),B.buffers.depth.setTest(!0),B.buffers.depth.setMask(!0),B.buffers.color.setMask(!0),B.setPolygonOffset(!1)}function Ct(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(j.state.transmissionRenderTarget[r.id]===void 0){let e=Me.has(`EXT_color_buffer_half_float`)||Me.has(`EXT_color_buffer_float`);j.state.transmissionRenderTarget[r.id]=new Ft(1,1,{generateMipmaps:!0,type:e?g:l,minFilter:c,samples:Math.max(4,Ne.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:St.workingColorSpace})}let a=j.state.transmissionRenderTarget[r.id],o=r.viewport||ce;a.setSize(o.z*F.transmissionResolutionScale,o.w*F.transmissionResolutionScale);let s=F.getRenderTarget(),u=F.getActiveCubeFace(),d=F.getActiveMipmapLevel();F.setRenderTarget(a),F.getClearColor(de),fe=F.getClearAlpha(),fe<1&&F.setClearColor(0xffffff,.5),F.clear(),ke&&$e.render(n);let f=F.toneMapping;F.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),j.setupLightsView(r),Ce===!0&&Je.setGlobalState(F.clippingPlanes,r),wt(e,n,r),Le.updateMultisampleRenderTarget(a),Le.updateRenderTargetMipmap(a),Me.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Tt(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(Le.updateMultisampleRenderTarget(a),Le.updateRenderTargetMipmap(a))}F.setRenderTarget(s,u,d),F.setClearColor(de,fe),p!==void 0&&(r.viewport=p),F.toneMapping=f}function wt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Tt(o,t,n,s,l,c)}}function Tt(e,t,n,r,i,a){te!==null&&i.isNodeMaterial&&te.setObject(e,i),e.onBeforeRender(F,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(F,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,F.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,F.renderBufferDirect(n,t,r,i,e,a),i.side=2):F.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(F,t,n,r,i,a)}function Et(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Dt(e,t,n){t.isScene!==!0&&(t=Oe);let r=Fe.get(e),i=j.state.lights,a=j.state.shadowsArray,o=i.state.version,s=He.getParameters(e,i.state,a,t,n,j.state.lightProbeGridArray),c=He.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Re.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,ft),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return At(e,s),d}else s.uniforms=He.getUniforms(e),te!==null&&e.isNodeMaterial&&te.build(e,n,s),e.onBeforeCompile(s,F),d=He.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Je.uniform),At(e,s),r.needsLights=Pt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Et(j.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Ot(e,t,n,r,i){let a=Fe.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Dt(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function kt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Gc.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function At(e,t){let n=Fe.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function jt(e,t,n,r,i){t.isScene!==!0&&(t=Oe),Le.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=L===null?F.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:St.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Re.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(h=F.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=Fe.get(r),y=j.state.lights;if(Ce===!0&&(we===!0||e!==se)){let t=e===se&&r.id===R;Je.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Je.numPlanes||v.numIntersection!==Je.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===Et(j.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?Ot(r,t,i,s,h):Dt(r,t,i),te&&r.isNodeMaterial&&te.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),O=v.uniforms;if(B.useProgram(S.program)&&(C=!0,w=!0,T=!0),r.id!==R&&(R=r.id,w=!0),C||se!==e){B.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(z,`projectionMatrix`,e.projectionMatrix),E.setValue(z,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(z,Ee.setFromMatrixPosition(e.matrixWorld)),Ne.logarithmicDepthBuffer&&E.setValue(z,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(z,`isOrthographic`,e.isOrthographicCamera===!0),se!==e&&(se=e,w=!0,T=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(z,`sunShadowMap`,y.state.sunShadowMap,Le),y.state.directionalShadowMap.length>0&&E.setValue(z,`directionalShadowMap`,y.state.directionalShadowMap,Le),y.state.spotShadowMap.length>0&&E.setValue(z,`spotShadowMap`,y.state.spotShadowMap,Le),y.state.pointShadowMap.length>0&&E.setValue(z,`pointShadowMap`,y.state.pointShadowMap,Le)),i.isSkinnedMesh){E.setOptional(z,i,`bindMatrix`),E.setOptional(z,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(z,`boneTexture`,e.boneTexture,Le))}i.isBatchedMesh&&(E.setOptional(z,i,`batchingTexture`),E.setValue(z,`batchingTexture`,i._matricesTexture,Le),E.setOptional(z,i,`batchingIdTexture`),E.setValue(z,`batchingIdTexture`,i._indirectTexture,Le),E.setOptional(z,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(z,`batchingColorTexture`,i._colorsTexture,Le));let k=n.morphAttributes;if((k.position!==void 0||k.normal!==void 0||k.color!==void 0)&&tt.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(z,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=cu()),w){if(E.setValue(z,`toneMappingExposure`,F.toneMappingExposure),v.needsLights&&Mt(O,T),a&&r.fog===!0&&We.refreshFogUniforms(O,a),We.refreshMaterialUniforms(O,r,he,me,j.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=D,t=0;for(let n of j.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution}Gc.upload(z,kt(v),O,Le)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Gc.upload(z,kt(v),O,Le),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(z,`center`,i.center),E.setValue(z,`modelViewMatrix`,i.modelViewMatrix),E.setValue(z,`normalMatrix`,i.normalMatrix),E.setValue(z,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];ot.update(n,S),ot.bind(n,S)}}return S}function Mt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function Pt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return ae},this.getActiveMipmapLevel=function(){return oe},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(e,t,n){let r=Fe.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),Fe.get(e.texture).__webglTexture=t,Fe.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=Fe.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){L=e,ae=t,oe=n;let r=null,i=!1,a=!1;if(e){let o=Fe.get(e);if(o.__useDefaultFramebuffer!==void 0){B.bindFramebuffer(z.FRAMEBUFFER,o.__webglFramebuffer),ce.copy(e.viewport),le.copy(e.scissor),ue=e.scissorTest,B.viewport(ce),B.scissor(le),B.setScissorTest(ue),R=-1;return}if(o.__webglFramebuffer===void 0)Le.setupRenderTarget(e);else if(o.__hasExternalTextures)Le.rebindTextures(e,Fe.get(e.texture).__webglTexture,Fe.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&Fe.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);Le.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=Fe.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&Le.useMultisampledRTT(e)===!1?Fe.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ce.copy(e.viewport),le.copy(e.scissor),ue=e.scissorTest}else ce.copy(ve).multiplyScalar(he).floor(),le.copy(ye).multiplyScalar(he).floor(),ue=be;if(n!==0&&(r=ne),B.bindFramebuffer(z.FRAMEBUFFER,r)&&B.drawBuffers(e,r),B.viewport(ce),B.scissor(le),B.setScissorTest(ue),i){let r=Fe.get(e.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=Fe.get(e.textures[t]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=Fe.get(e.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,t.__webglTexture,n)}R=-1};function It(e){let t=Fe.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Ne.textureFormatReadable(e.format),t.__typeReadable=Ne.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){Qe(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=Fe.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){B.bindFramebuffer(z.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+s);let u=It(o);if(u.__formatReadable===!1){Qe(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){Qe(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&z.readPixels(t,n,r,i,it.convert(c),it.convert(l),a)}finally{let e=L===null?null:Fe.get(L).__webglFramebuffer;B.bindFramebuffer(z.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=Fe.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){B.bindFramebuffer(z.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+s);let d=It(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,f),z.bufferData(z.PIXEL_PACK_BUFFER,a.byteLength,z.STREAM_READ),z.readPixels(t,n,r,i,it.convert(l),it.convert(u),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);let p=L===null?null:Fe.get(L).__webglFramebuffer;B.bindFramebuffer(z.FRAMEBUFFER,p);let m=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await et(z,m,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,f),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,a),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(f),z.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;Le.setTexture2D(e,0),z.copyTexSubImage2D(z.TEXTURE_2D,n,0,0,o,s,i,a),B.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=it.convert(t.format),_=it.convert(t.type),v;t.isData3DTexture?(Le.setTexture3D(t,0),v=z.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(Le.setTexture2DArray(t,0),v=z.TEXTURE_2D_ARRAY):(Le.setTexture2D(t,0),v=z.TEXTURE_2D),B.activeTexture(z.TEXTURE0),B.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,t.flipY),B.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),B.pixelStorei(z.UNPACK_ALIGNMENT,t.unpackAlignment);let y=B.getParameter(z.UNPACK_ROW_LENGTH),b=B.getParameter(z.UNPACK_IMAGE_HEIGHT),x=B.getParameter(z.UNPACK_SKIP_PIXELS),S=B.getParameter(z.UNPACK_SKIP_ROWS),C=B.getParameter(z.UNPACK_SKIP_IMAGES);B.pixelStorei(z.UNPACK_ROW_LENGTH,h.width),B.pixelStorei(z.UNPACK_IMAGE_HEIGHT,h.height),B.pixelStorei(z.UNPACK_SKIP_PIXELS,l),B.pixelStorei(z.UNPACK_SKIP_ROWS,u),B.pixelStorei(z.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=Fe.get(e),r=Fe.get(t),h=Fe.get(n.__renderTarget),g=Fe.get(r.__renderTarget);B.bindFramebuffer(z.READ_FRAMEBUFFER,h.__webglFramebuffer),B.bindFramebuffer(z.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Fe.get(e).__webglTexture,i,d+n),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Fe.get(t).__webglTexture,a,m+n)),z.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,z.DEPTH_BUFFER_BIT,z.NEAREST);B.bindFramebuffer(z.READ_FRAMEBUFFER,null),B.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||Fe.has(e)){let n=Fe.get(e),r=Fe.get(t);B.bindFramebuffer(z.READ_FRAMEBUFFER,re),B.bindFramebuffer(z.DRAW_FRAMEBUFFER,ie);for(let e=0;e<c;e++)w?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,n.__webglTexture,i),T?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,r.__webglTexture,a),i===0?T?z.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):z.copyTexSubImage2D(v,a,f,p,l,u,o,s):z.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,z.COLOR_BUFFER_BIT,z.NEAREST);B.bindFramebuffer(z.READ_FRAMEBUFFER,null),B.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?z.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?z.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):z.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):z.texSubImage2D(z.TEXTURE_2D,a,f,p,o,s,g,_,h);B.pixelStorei(z.UNPACK_ROW_LENGTH,y),B.pixelStorei(z.UNPACK_IMAGE_HEIGHT,b),B.pixelStorei(z.UNPACK_SKIP_PIXELS,x),B.pixelStorei(z.UNPACK_SKIP_ROWS,S),B.pixelStorei(z.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&z.generateMipmap(v),B.unbindTexture()},this.initRenderTarget=function(e){Fe.get(e).__webglFramebuffer===void 0&&Le.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?Le.setTextureCube(e,0):e.isData3DTexture?Le.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?Le.setTexture2DArray(e,0):Le.setTexture2D(e,0),B.unbindTexture()},this.resetState=function(){ae=0,oe=0,L=null,B.reset(),at.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Ue}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=St._getDrawingBufferColorSpace(e),t.unpackColorSpace=St._getUnpackColorSpace()}},uu={sunColor:0xffe8b8,sunIntensity:3.85,hemiSkyColor:0xa9d8ff,hemiGroundColor:9082438,hemiIntensity:1.12,ambientColor:0xffe4bd,ambientIntensity:.16,fogColor:0xecd7b0,fogNear:85,fogFar:430,exposure:.94,bloomStrength:.24,bloomRadius:.34,bloomThreshold:1.02,saturation:1.2,vignette:.36,grain:.022,windX:-3.8,windZ:2.6,windGustX:1.4,windGustZ:.9};function q(e,t,n=0){let r=Math.imul(e|0,374761393)^Math.imul(t|0,668265263)^Math.imul(n|0,0x55fdc781);return r=Math.imul(r^r>>>13,0x4bf19f61),r^=r>>>16,(r>>>0)/4294967296}function du(e,t,n=0){let r=Math.floor(e),i=Math.floor(t),a=e-r,o=t-i,s=a*a*a*(a*(a*6-15)+10),c=o*o*o*(o*(o*6-15)+10),l=q(r,i,n),u=q(r+1,i,n),d=q(r,i+1,n),f=q(r+1,i+1,n),p=l+(u-l)*s;return(p+(d+(f-d)*s-p)*c)*2-1}function fu(e,t,n=4,r=0,i=2.03,a=.5){let o=0,s=.5,c=0,l=e,u=t;for(let e=0;e<n;e++)o+=du(l,u,r+e*17)*s,c+=s,l=l*i+13.7,u=u*i-7.1,s*=a;return o/c}function pu(e,t,n=3,r=0){let i=0,a=.5,o=0,s=e,c=t;for(let e=0;e<n;e++){let t=1-Math.abs(du(s,c,r+e*29));i+=t*t*a,o+=a,s=s*2.07+5.3,c=c*2.07+9.1,a*=.5}return i/o}var J=(e,t,n)=>e<t?t:e>n?n:e,mu=(e,t,n)=>e+(t-e)*n,Y=(e,t,n)=>{let r=J((n-e)/(t-e),0,1);return r*r*(3-2*r)},hu=(e,t,n,r)=>e+(t-e)*(1-Math.exp(-n*r)),gu=e=>{for(;e>Math.PI;)e-=Math.PI*2;for(;e<-Math.PI;)e+=Math.PI*2;return e},_u=Math.PI*2,vu=2.45,yu=[[0,0],[20,6],[45,10],[70,8],[100,2],[130,-5],[160,-12],[190,-18],[215,-10],[240,4],[270,18],[300,22],[330,12],[360,-8],[390,-22],[420,-20],[450,-4],[480,14],[510,22],[540,14],[570,-4],[600,-18],[630,-16],[660,0],[690,14],[720,14],[750,4],[780,0]],bu=Math.PI/180;function xu(e){let t=yu;if(e<=0)return 0;if(e>=t[t.length-1][0])return t[t.length-1][1];let n=0;for(;n<t.length-2&&e>t[n+1][0];)n++;let r=t[n][0],i=t[n][1],a=t[n+1][0],o=t[n+1][1],s=n>0?(o-t[n-1][1])/(a-t[n-1][0]):(o-i)/(a-r),c=n<t.length-2?(t[n+2][1]-i)/(t[n+2][0]-r):(o-i)/(a-r),l=a-r,u=(e-r)/l,d=u*u,f=d*u;return(2*f-3*d+1)*i+(f-2*d+u)*l*s+(-2*f+3*d)*o+(f-d)*l*c}function Su(e){let t=e-780;return 17*Math.sin(t*.021)+8.5*Math.sin(t*.044+.9)+4*Math.sin(t*.011+1.7)}function Cu(e){if(e<=0)return 14*Math.sin(e*.03)+8*Math.sin(e*.07);if(e>=860)return Su(e);let t=e<=780?xu(e):0;return t+(Su(e)-t)*Y(720,860,e)}var wu=-2e4,Tu=2e3,Eu=1,Du=Math.round(22e3/Eu)+1,Ou=new Float32Array(Du),ku=2e4;Ou[ku]=0;for(let e=ku;e>0;e--){let t=wu+e*Eu-.5,n=-Math.tan(Cu(-t)*bu);Ou[e-1]=Ou[e]-n}for(let e=ku;e<22e3;e++){let t=wu+e*Eu+.5,n=-Math.tan(Cu(-t)*bu);Ou[e+1]=Ou[e]+n}function Au(e){let t=(e-wu)/Eu;if(t<=0)return Ou[0]+-Math.tan(Cu(2e4)*bu)*(e-wu);if(t>=22e3)return Ou[22e3]+-Math.tan(Cu(-2e3)*bu)*(e-Tu);let n=Math.floor(t),r=t-n;return Ou[n]+(Ou[n+1]-Ou[n])*r}function ju(e){return-Math.tan(Cu(-e)*bu)}function Mu(e){return 6.4+4*Math.sin(e*.0105+.9)+1.9*Math.sin(e*.024+.3)+.85*Math.sin(e*.0062+2)}function Nu(e){return .042*Math.cos(e*.0105+.9)+.0456*Math.cos(e*.024+.3)+.85*.0062*Math.cos(e*.0062+2)}function Pu(e,t){let n=t;for(let r=0;r<3;r++){let r=Au(n),i=ju(n);n=t-(r-e)*i,n=J(n,t-70,t+70)}return n}function Fu(e,t){let n=Pu(e,t),r=e-Au(n),i=t-n;return Math.sqrt(r*r+i*i)}function Iu(e){let t=ju(e),n=Math.sqrt(1+t*t),r=Math.atan2(t,1);return{x:Au(e),y:Mu(e),z:e,yaw:r,forwardX:-t/n,forwardZ:-1/n,rightX:1/n,rightZ:-t/n,slope:-Nu(e)/Math.sqrt(1+t*t+Nu(e)*Nu(e))}}function Lu(e,t){let n=Iu(e);return{x:n.x+n.rightX*t,z:n.z+n.rightZ*t}}function Ru(e,t){return 15.5*fu(e*.0062+11,t*.0062+3,4,21)+6.2*fu(e*.018-4,t*.018+7,3,47)+1.6*fu(e*.058+2,t*.058-3,2,73)}var zu=3.1,Bu=27;function Vu(e,t){let n=Pu(e,t),r=e-Au(n),i=t-n,a=Math.sqrt(r*r+i*i),o=Mu(n)+Y(zu,Bu,a)*Ru(e,t),s=Y(3.3,8,a);return o+=s*(.32*fu(e*.16+4,t*.16-2,2,5)+.1*du(e*.55,t*.55,9))}function Hu(e,t,n,r){let i=.75;return(Vu(e+n*i,t+r*i)-Vu(e-n*i,t-r*i))/(2*i)}function Uu(e,t){let n=-t,r=Y(-55,-5,n)*(1-Y(150,235,n)),i=.55+.45*Math.sin(n*.021+1.3);return Math.max(r,Y(200,280,n)*i*.9)}function Wu(e,t){let n=Pu(e,t),r=e-Au(n),i=t-n,a=Math.sqrt(r*r+i*i),o=fu(e*.0105+31,t*.0105-12,3,101),s=fu(e*.028-5,t*.028+8,2,131),c=o*.78+s*.22,l=Uu(e,t),u=(1-Y(7,58,a))*l;if(c=Math.max(c,u*.95-.1),t>-170&&t<12){let e=Y(-2,18,r)*(1-Y(84,130,a));c=Math.max(c,e*.85)}c-=.22*Y(50,120,a)*(1-l);let d=Y(4.6,7.4,a);return J(Y(.12,.46,c)*d,0,1)}function Gu(e,t,n=Fu(e,t)){let r=.62+.38*fu(e*.03+7,t*.03-4,3,211);return Y(3.05,5.2,n)*J(r,0,1)}function Ku(e,t){let n=Pu(e,t),r=Math.hypot(e-Au(n),t-n),i=fu(e*.017+51,t*.017+23,3,301),a=Y(10,26,r);return Y(.16,.42,i)*a}var qu={x:.48,y:.23,z:-.81};{let e=Math.hypot(qu.x,qu.y,qu.z);qu.x/=e,qu.y/=e,qu.z/=e}var Ju={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`},Yu=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},Xu=new ko(-1,1,1,-1,0,1),Zu=new class extends hr{constructor(){super(),this.setAttribute(`position`,new W([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new W([0,2,0,0,2,0],2))}},Qu=class{constructor(e){this._mesh=new G(Zu,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Xu)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},$u=class extends Yu{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Ha?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=za.clone(e.uniforms),this.material=new Ha({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Qu(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},ed=class extends Yu{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,0xffffffff),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,0xffffffff),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},td=class extends Yu{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},nd=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new V);this._width=n.width,this._height=n.height,t=new Ft(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:g}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new $u(Ju),this.copyPass.material.blending=0,this.timer=new Lo}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,0xffffffff),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,0xffffffff)}this.swapBuffers()}ed!==void 0&&(r instanceof ed?n=!0:r instanceof td&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new V);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},rd=class extends Yu{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new U}render(e,t,n){let r=e.autoClear;e.autoClear=!1;let i,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},id={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new U(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`},ad=class e extends Yu{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new V(256,256):new V(e.x,e.y),this.clearColor=new U(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Ft(i,a,{type:g,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new Ft(i,a,{type:g,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new Ft(i,a,{type:g,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=id;this.highPassUniforms=za.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ha({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new V(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new H(1,1,1),new H(1,1,1),new H(1,1,1),new H(1,1,1),new H(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=za.clone(Ju.uniforms),this.blendMaterial=new Ha({uniforms:this.copyUniforms,vertexShader:Ju.vertexShader,fragmentShader:Ju.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new U,this._oldClearAlpha=1,this._basic=new qr,this._fsQuad=new Qu(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new V(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(r),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new Ha({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new V(.5,.5)},direction:{value:new V(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new Ha({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};ad.BlurDirectionX=new V(1,0),ad.BlurDirectionY=new V(0,1);var od={uniforms:{tDiffuse:{value:null},uTime:{value:0},uExposure:{value:uu.exposure},uSaturation:{value:uu.saturation},uVignette:{value:uu.vignette},uGrain:{value:uu.grain},uChroma:{value:.5}},vertexShader:`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,fragmentShader:`
    precision highp float;
    uniform sampler2D tDiffuse;
    uniform float uTime;
    uniform float uExposure;
    uniform float uSaturation;
    uniform float uVignette;
    uniform float uGrain;
    uniform float uChroma;
    varying vec2 vUv;

    // ACES filmic approximation (Narkowicz), linear in -> linear out.
    vec3 aces(vec3 x) {
      const float a = 2.51, b = 0.03, c = 2.43, d = 0.59, e = 0.14;
      return clamp((x * (a * x + b)) / (x * (c * x + d) + e), 0.0, 1.0);
    }

    vec3 linearToSRGB(vec3 c) {
      return mix(1.055 * pow(max(c, vec3(0.0)), vec3(1.0 / 2.4)) - 0.055, c * 12.92, step(c, vec3(0.0031308)));
    }

    float hash12(vec2 p) {
      vec3 p3 = fract(vec3(p.xyx) * 0.1031);
      p3 += dot(p3, p3.yzx + 33.33);
      return fract((p3.x + p3.y) * p3.z);
    }

    void main() {
      vec2 uv = vUv;
      vec2 c = uv - 0.5;
      float r2 = dot(c, c);

      // Gentle lens chromatic aberration toward the edges.
      vec2 ca = c * r2 * (0.0030 * uChroma);
      vec3 col;
      col.r = texture2D(tDiffuse, uv + ca).r;
      col.g = texture2D(tDiffuse, uv).g;
      col.b = texture2D(tDiffuse, uv - ca).b;

      // Soft highlight roll-off before exposure to keep sun & clouds creamy.
      col = max(col, vec3(0.0));
      col *= uExposure;
      col = aces(col);
      col = linearToSRGB(col);

      // --- Storybook grade: golden highlights, cool lifted shadows, lush mids ---
      float luma = dot(col, vec3(0.2126, 0.7152, 0.0722));
      // Split tone: teal-violet in the shadows, honey gold in the lights.
      vec3 shadowTint = vec3(0.90, 0.97, 1.07);
      vec3 highlightTint = vec3(1.055, 1.012, 0.935);
      vec3 tint = mix(shadowTint, highlightTint, smoothstep(0.08, 0.78, luma));
      col *= tint;
      // Saturation.
      float l2 = dot(col, vec3(0.2126, 0.7152, 0.0722));
      col = mix(vec3(l2), col, uSaturation);
      // Gentle S-curve contrast.
      col = clamp(col, 0.0, 1.0);
      col = mix(col, col * col * (3.0 - 2.0 * col), 0.22);
      // Lift the deepest blacks very slightly for a painterly matte finish.
      col = col * 0.988 + vec3(0.007, 0.008, 0.011);

      // Vignette (wide & soft, weighted toward the corners).
      float vig = smoothstep(0.28, 0.92, length(c * vec2(1.0, 0.92)) * 1.25);
      col *= 1.0 - uVignette * vig;

      // Fine film grain + dither.
      float n = hash12(gl_FragCoord.xy + floor(uTime * 24.0) * 17.0);
      col += (n - 0.5) * uGrain;
      col += (hash12(gl_FragCoord.xy * 1.7) - 0.5) * (1.0 / 255.0);

      gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
    }
  `};function sd(e,t,n){let r=new Ft(4,4,{type:g,samples:4,depthBuffer:!0,stencilBuffer:!1});r.texture.name=`Sunward.Composer`;let i=new nd(e,r);i.setPixelRatio(1);let a=new rd(t,n);a.clearColor=new U(0x9bd0ef),i.addPass(a);let o=new ad(new V(1,1),uu.bloomStrength,uu.bloomRadius,uu.bloomThreshold);o.threshold=uu.bloomThreshold,o.strength=uu.bloomStrength,o.radius=uu.bloomRadius,i.addPass(o);let s=new $u(od);s.uniforms.uExposure.value=uu.exposure,i.addPass(s);let c=2;function l(e,t){let n=e===0?1:e===1?1.25:1.5;return Math.min(t||window.devicePixelRatio||1,n)}return{composer:i,bloomPass:o,finalPass:s,renderPass:a,render(e,t){s.uniforms.uTime.value=t,i.render(e)},setSize(t,n,r=window.devicePixelRatio||1){let a=l(c,r);e.setPixelRatio(a),e.setSize(t,n,!1),i.setPixelRatio(a),i.setSize(t,n)},setQuality(t){c=t;let n=l(t,window.devicePixelRatio||1);e.setPixelRatio(n),e.setSize(window.innerWidth,window.innerHeight,!1),i.setPixelRatio(n),i.setSize(window.innerWidth,window.innerHeight),o.strength=t===0?uu.bloomStrength*.8:uu.bloomStrength,s.uniforms.uGrain.value=t===0?uu.grain*.6:uu.grain},setExposure(e){s.uniforms.uExposure.value=e},dispose(){i.dispose(),r.dispose()}}}var cd=.36;function ld(){let e=Iu(0),t={x:e.x,y:e.y,z:e.z,yaw:e.yaw,speed:0,vy:0,grounded:!0,steer:0,roll:0,slope:0,pitch:0,airPitch:0,pedal:0,distance:0,petals:0,boost:1,boosting:!1,wasBoosting:!1,braking:!1,throttle:0,surface:`path`,onPath:!0,field:0,hopCooldown:0,landedImpact:0,jumpCount:0,fx:e.forwardX,fz:e.forwardZ,time:0,startX:e.x,startZ:e.z};function n(e,n=!1){let r=Iu(e);t.x=r.x,t.z=r.z,t.y=r.y,t.yaw=r.yaw,t.fx=r.forwardX,t.fz=r.forwardZ,t.speed=0,t.vy=0,t.grounded=!0,t.steer=0,t.roll=0,t.slope=0,t.pitch=0,t.airPitch=0,t.pedal=0,t.boosting=!1,t.braking=!1,t.landedImpact=0,t.throttle=0,n&&(t.distance=0,t.petals=0,t.boost=1,t.time=0,t.jumpCount=0,t.startX=r.x,t.startZ=r.z)}function r(){n(0,!0)}function i(){n(Pu(t.x,t.z),!1)}function a(e,n,r={}){e=Math.min(e,.05);let i={landed:0,hopped:!1,boostStarted:!1,boostEnded:!1};t.time+=e;let a=J(n.throttle||0,0,1),o=J(n.brake||0,0,1),s=J(n.steer||0,-1,1);t.throttle=a,t.braking=o>.1;let c=-Math.sin(t.yaw),l=-Math.cos(t.yaw);t.fx=c,t.fz=l;let u=Fu(t.x,t.z);t.onPath=u<vu+.8,t.field=Wu(t.x,t.z),t.surface=t.onPath?`path`:t.field>.55?`field`:`meadow`;let d=Hu(t.x,t.z,c,l);t.slope=d,t.pitch=Math.atan(d),t.steer=hu(t.steer,s,7,e);let f=J(t.speed/9,0,1),p=.16+.84*Y(.15,5,t.speed),m=t.onPath?1:.86,h=t.grounded?1:.38,g=(.42+1.35*f)*m*h*p;t.yaw-=t.steer*g*e;let _=t.steer*J(t.speed/8.5,0,1.15)*.46*(t.grounded?1:.35);t.roll=hu(t.roll,_,6.5,e);let v=(n.boost||!1)&&!t.braking&&t.boost>.015,y=t.boosting;t.boosting=v,t.boosting&&!y&&(i.boostStarted=!0),!t.boosting&&y&&(i.boostEnded=!0),t.boosting?(t.boost=Math.max(0,t.boost-e*.255),t.boost<=.005&&(t.boosting=!1)):r.started&&(t.boost=Math.min(1,t.boost+e*.032));let b=t.boosting?21.5:t.onPath?14.6:t.field>.55?10.2:11.4,x=t.boosting?15.5:t.onPath?8.2:t.field>.55?5.6:6.4,S=b-t.speed,C=0;t.boosting?C=x*J(S/(b*.34+1),.02,1):a>.05&&(C=x*a*J(S/(b*.36+1),0,1));let w=(t.onPath?.25:.88)+.0072*t.speed*t.speed;t.speed<.02&&C===0&&(w=0);let T=t.grounded?-9.2214*d:0,E=C-w+T;o>.05&&t.speed>.02&&(E-=(t.onPath?15.5:11.5)*o),t.speed=J(t.speed+E*e,0,26.5),t.speed<.015&&C===0&&Math.abs(d)<.15&&(t.speed=0),t.hopCooldown=Math.max(0,t.hopCooldown-e),n.hop&&t.grounded&&t.hopCooldown<=0&&(t.vy=5.5,t.grounded=!1,t.hopCooldown=.4,t.jumpCount++,i.hopped=!0),t.x+=c*t.speed*e,t.z+=l*t.speed*e;let D=Vu(t.x,t.z);if(t.grounded)t.y=D,t.airPitch=0;else if(t.vy-=19.5*e,t.y+=t.vy*e,t.airPitch=J(t.vy*.052,-.26,.26),t.y<=D){let e=J(-t.vy/6.5,0,1);t.y=D,t.vy=0,t.grounded=!0,t.airPitch=0,t.landedImpact=e,i.landed=e}let O=t.grounded&&(a>.05||t.boosting)&&t.speed>.25,k=t.grounded&&!t.braking&&!O&&t.speed>.5;return O?t.pedal+=e*(t.speed/cd)*.4:k&&(t.pedal+=e*(t.speed/cd)*.11),r.started&&(t.distance+=t.speed*e),i}function o(e){t.boost=J(t.boost+e,0,1)}return{state:t,update:a,resetToStart:r,resetToPath:i,setAt:n,addBoost:o}}var ud=[{name:`Chase`,label:`Chase`,dist:7.5,elev:.255,side:0,fov:55,lookAhead:6.2,lookUp:2.35,lookSide:0,baseUp:1.65,lambda:6.5},{name:`Cinematic`,label:`Cinematic`,dist:10.4,elev:.295,side:-2.3,fov:47,lookAhead:7.4,lookUp:2.75,lookSide:.6,baseUp:1.82,lambda:3},{name:`Low`,label:`Low & Fast`,dist:5.25,elev:.16,side:.8,fov:63,lookAhead:5.2,lookUp:1.9,lookSide:0,baseUp:1.38,lambda:8},{name:`Vista`,label:`Vista`,dist:13,elev:.45,side:.5,fov:50,lookAhead:8,lookUp:2.85,lookSide:0,baseUp:1.8,lambda:2.6}];function dd(e,t){let n=new H,r=new H,i=new H,a=new H,o=new H,s={modeIndex:0,orbitYaw:0,orbitPitch:0,zoom:1,title:!0,titleTime:0,lastLookAt:-100,currentFov:54,impulse:0,shakeTime:0,fovKick:0,boostVis:0,initialized:!1,dragActive:!1};t&&(n.set(t.x,t.y+4.5,t.z+10),r.set(t.x,t.y+1.5,t.z-6),e.position.copy(n),e.lookAt(r));function c(e,t){s.dragActive=!0,s.lastLookAt=performance.now()/1e3,s.title?(s.orbitYaw=J(s.orbitYaw-e*.004,-1.5,1.5),s.orbitPitch=J(s.orbitPitch+t*.0026,-.22,.35)):(s.orbitYaw=J(s.orbitYaw-e*.0052,-2.7,2.7),s.orbitPitch=J(s.orbitPitch+t*.0032,-.24,.52))}function l(){s.dragActive=!1,s.lastLookAt=performance.now()/1e3}function u(e){s.zoom=J(s.zoom*.999**e,.62,1.65)}function d(e){return s.modeIndex=(e%ud.length+ud.length)%ud.length,s.lastLookAt=performance.now()/1e3,ud[s.modeIndex]}function f(){return d(s.modeIndex+1)}function p(){return ud[s.modeIndex]}function m(){s.title=!1,s.titleTime=0,s.orbitYaw=0,s.orbitPitch=0,s.zoom=1,s.lastLookAt=performance.now()/1e3,s.fovKick=1}function h(){s.title=!0,s.titleTime=0,s.orbitYaw=0,s.orbitPitch=0,s.zoom=1}function g(e){s.impulse=Math.min(1.2,s.impulse+e)}function _(e){s.title=!1,s.orbitYaw=0,s.orbitPitch=0,s.zoom=1,s.impulse=0,s.initialized=!1,v(1,e,0,!1),s.initialized=!0}function v(t,c,l,u=!1){let d=ud[s.modeIndex],f=performance.now()/1e3;s.titleTime+=t,t>0&&!u&&!s.title&&!s.dragActive&&f-s.lastLookAt>2.8&&(s.orbitYaw=hu(s.orbitYaw,0,1.5,t),s.orbitPitch=hu(s.orbitPitch,0,1.5,t));let p=J(c.speed/21.5,0,1),m=+!!c.boosting;if(s.boostVis=hu(s.boostVis,m,4,t),s.impulse=hu(s.impulse,0,5.5,t),s.title){let e=s.titleTime,o=-.2+.1*Math.sin(e*.085)+s.orbitYaw,l=c.yaw+o,u=.205+.025*Math.sin(e*.11)+s.orbitPitch,d=(9.2+.55*Math.sin(e*.06))*s.zoom,f=-Math.sin(c.yaw),p=-Math.cos(c.yaw),m=Math.cos(c.yaw),h=-Math.sin(c.yaw),g=Math.sin(l),_=Math.cos(l),v=-1.35,y=5.6;i.set(c.x+g*d*Math.cos(u)+m*.25,c.y+1.85+d*Math.sin(u),c.z+_*d*Math.cos(u)+h*.25),a.set(c.x+f*y+m*v,c.y+2.35+.12*Math.sin(e*.13),c.z+p*y+h*v),s.currentFov=hu(s.currentFov,53,2.2,t);let b=s.initialized?2:100;n.x=hu(n.x,i.x,b,t),n.y=hu(n.y,i.y,b,t),n.z=hu(n.z,i.z,b,t),r.x=hu(r.x,a.x,3,t),r.y=hu(r.y,a.y,3,t),r.z=hu(r.z,a.z,3,t)}else{let e=-Math.sin(c.yaw),o=-Math.cos(c.yaw),u=Math.cos(c.yaw),f=-Math.sin(c.yaw),m=c.yaw+s.orbitYaw+(d.name===`Cinematic`?.12*Math.sin(l*.11):0),h=Math.sin(m),g=Math.cos(m),_=J(d.elev+s.orbitPitch+(d.name===`Cinematic`?.025*Math.sin(l*.09):0),-.08,.95),v=.9*p+.85*s.boostVis,y=(d.dist+v)*s.zoom,b=d.side+(d.name===`Cinematic`?.55*Math.sin(l*.13):0),x=.05*Math.sin(l*1.7)*(.35+p*.65),S=c.grounded?0:.5;i.set(c.x+h*y*Math.cos(_)+u*b+u*c.roll*.9,c.y+d.baseUp+y*Math.sin(_)+x+s.impulse*.35+S,c.z+g*y*Math.cos(_)+f*b+f*c.roll*.9);let C=J(Math.abs(s.orbitYaw)/1.35,0,1),w=d.lookAhead*(1-.84*C)+1.15*C,T=d.lookSide*(1-.6*C);a.set(c.x+e*(w+p*.9*(1-C))+u*T,c.y+d.lookUp+.12*Math.sin(l*.9)*(.3+p)+s.impulse*.25,c.z+o*(w+p*.9*(1-C))+f*T);let E=d.fov+4.5*p+5.5*s.boostVis+s.fovKick*2;s.fovKick=hu(s.fovKick,0,2,t),s.currentFov=hu(s.currentFov,E,3.2,t);let D=d.lambda;n.x=hu(n.x,i.x,D,t),n.y=hu(n.y,i.y,D,t),n.z=hu(n.z,i.z,D,t),r.x=hu(r.x,a.x,8,t),r.y=hu(r.y,a.y,8,t),r.z=hu(r.z,a.z,8,t)}let h=Vu(n.x,n.z)+.85;n.y<h&&(n.y=hu(n.y,h,18,t>0?t:1)),n.y<Vu(n.x,n.z)+.55&&(n.y=Vu(n.x,n.z)+.55),s.shakeTime+=t;let g=s.impulse*s.impulse,_=Math.sin(s.shakeTime*42)*.045*g,v=Math.sin(s.shakeTime*55+1.3)*.03*g;e.position.set(n.x+v,n.y+_,n.z),o.set(r.x,r.y+_*.5,r.z),e.lookAt(o),Math.abs(e.fov-s.currentFov)>.01&&(e.fov=s.currentFov,e.updateProjectionMatrix()),s.initialized=!0}return{state:s,modes:ud,update:v,onLook:c,onDragEnd:l,onZoom:u,setMode:d,cycleMode:f,getMode:p,startRide:m,enterTitle:h,addImpulse:g,snap:_}}function fd(e,t={}){let n=new Set,r=!1,i=0,a=0,o=null,s=0,c=0,l=0,u=0,d=0,f=!1,p=new Set([`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`,`Space`]);function m(e){let t=e.target;if(!t||!t.tagName)return!1;let n=t.tagName.toUpperCase();return n===`INPUT`||n===`TEXTAREA`||n===`SELECT`||t.isContentEditable}function h(e){if(m(e))return;let r=e.code,i=e.target&&e.target.tagName?e.target.tagName.toUpperCase():``,a=i===`BUTTON`||i===`A`||i===`SELECT`||i===`INPUT`;p.has(r)&&!a&&e.preventDefault(),e.repeat||(n.add(r),t.onKeyDown?.(r,e))}function g(e){n.delete(e.code)}function _(){n.clear()}function v(n){if((n.button===void 0||n.button===0||n.pointerType!==`mouse`)&&!r){r=!0,o=n.pointerId,i=n.clientX,a=n.clientY,n.pointerType===`touch`&&(f=!0);try{e.setPointerCapture(n.pointerId)}catch{}e.classList.add(`is-dragging`),t.onDragStart?.()}}function y(e){if(!r||e.pointerId!==o)return;let n=e.clientX-i,l=e.clientY-a;i=e.clientX,a=e.clientY,s+=n,c+=l,t.onLook?.(n,l)}function b(n){!r||n&&n.pointerId!==o||(r=!1,o=null,e.classList.remove(`is-dragging`),t.onDragEnd?.())}function x(e){e.preventDefault(),l+=e.deltaY,t.onZoom?.(e.deltaY)}function S(e){e.preventDefault()}window.addEventListener(`keydown`,h,{passive:!1}),window.addEventListener(`keyup`,g),window.addEventListener(`blur`,_),e.addEventListener(`pointerdown`,v),window.addEventListener(`pointermove`,y),window.addEventListener(`pointerup`,b),window.addEventListener(`pointercancel`,b),e.addEventListener(`wheel`,x,{passive:!1}),e.addEventListener(`contextmenu`,S);function C(...e){for(let t of e)if(n.has(t))return!0;return!1}return{isDown:e=>n.has(e),get throttle(){return C(`KeyW`,`ArrowUp`)||d>.2?1:0},get brake(){return C(`KeyS`,`ArrowDown`)||d<-.2?1:0},get steer(){let e=0;return C(`KeyA`,`ArrowLeft`)&&--e,C(`KeyD`,`ArrowRight`)&&(e+=1),e+u},get boost(){return C(`ShiftLeft`,`ShiftRight`)},get touchActive(){return f},setTouchControl({steer:e=0,throttle:t=0}){u=e,d=t},consumeLook(){let e={x:s,y:c};return s=0,c=0,e},consumeWheel(){let e=l;return l=0,e},clearKeys:_,dispose(){window.removeEventListener(`keydown`,h),window.removeEventListener(`keyup`,g),window.removeEventListener(`blur`,_),e.removeEventListener(`pointerdown`,v),window.removeEventListener(`pointermove`,y),window.removeEventListener(`pointerup`,b),window.removeEventListener(`pointercancel`,b),e.removeEventListener(`wheel`,x),e.removeEventListener(`contextmenu`,S)}}}var pd=(e,t,n)=>e<t?t:e>n?n:e,md=(e,t)=>`<svg class="sw-ic${t?` `+t:``}" aria-hidden="true" focusable="false"><use href="#${e}"></use></svg>`,hd=[`Low`,`Medium`,`High`],gd=[{caps:[[`W`,`S`],[`↑`,`↓`]],label:`Pedal & brake`},{caps:[[`A`,`D`],[`←`,`→`]],label:`Steer`},{caps:[[`Shift`]],label:`Tailwind boost`},{caps:[[`Space`]],label:`Hop`},{caps:[[`Drag`]],label:`Look around`},{caps:[[`Scroll`]],label:`Zoom`},{caps:[[`C`]],label:`Camera`},{caps:[[`M`]],label:`Sound`},{caps:[[`Esc`]],label:`Pause`},{caps:[[`H`]],label:`Hide HUD`}],_d=[{at:0,name:`Goldenwind Rise`},{at:300,name:`Gullwind Fields`},{at:650,name:`The Old Pylons`},{at:1e3,name:`Larkspur Meadow`},{at:1400,name:`Sunflower Reach`},{at:1800,name:`Castleview Rise`},{at:2300,name:`Windmill Downs`},{at:2800,name:`The Far Hills`},{at:3400,name:`The Floating Castle`},{at:4100,name:`Lark’s Ascent`},{at:4900,name:`The Sunward Sea`}];function vd(e){let t=Math.max(0,e||0),n=_d[_d.length-1].at;if(t>=n){let e=Math.floor((t-n)/780);return _d[(_d.length-1+e)%_d.length].name}let r=_d[0].name;for(let e=0;e<_d.length&&t>=_d[e].at;e++)r=_d[e].name;return r}function yd(e){if(e=Math.max(0,+e||0),e<1e3)return{value:String(Math.floor(e)),unit:`m`};let t=e/1e3;return{value:t<100?t.toFixed(1):String(Math.round(t)),unit:`km`}}function bd(e){if(typeof e==`number`&&isFinite(e))return pd(Math.round(e),0,2);if(typeof e==`string`){let t=e.toLowerCase();if(t===`low`||t===`0`)return 0;if(t===`medium`||t===`med`||t===`1`)return 1;if(t===`high`||t===`2`)return 2;let n=parseInt(t,10);if(isFinite(n))return pd(n,0,2)}return 2}function xd(e){if(e==null||e===``)return`Cinematic`;let t=String(e);return t.charAt(0).toUpperCase()+t.slice(1)}function Sd(){let e=``;for(let t=0;t<16;t++){let n=(t*22.5-90)*Math.PI/180,r=t%2==0,i=r?20.5:22.4,a=r?29:26.6,o=(32+Math.cos(n)*i).toFixed(2),s=(32+Math.sin(n)*i).toFixed(2),c=(32+Math.cos(n)*a).toFixed(2),l=(32+Math.sin(n)*a).toFixed(2);e+=`<path d="M${o} ${s}L${c} ${l}"/>`}return`<symbol id="sw-sun" viewBox="0 0 64 64">
    <g fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round">${e}</g>
    <circle cx="32" cy="32" r="13.4" fill="url(#sw-gold)" stroke="#b37710" stroke-opacity=".55" stroke-width="1"/>
    <path d="M32 24.2a7.8 7.8 0 1 1-6.9 4.2" fill="none" stroke="#fff7dd" stroke-opacity=".85" stroke-width="1.9" stroke-linecap="round"/>
    <circle cx="32" cy="32" r="1.6" fill="#fff7dd" fill-opacity=".85"/>
  </symbol>`}function Cd(){let e=``;for(let t=0;t<=30;t++){let n=t%5==0,r=(135+270*t/30)*Math.PI/180,i=n?69.5:72.5,a=75.5,o=(80+Math.cos(r)*i).toFixed(2),s=(80+Math.sin(r)*i).toFixed(2),c=(80+Math.cos(r)*a).toFixed(2),l=(80+Math.sin(r)*a).toFixed(2);e+=`<line x1="${o}" y1="${s}" x2="${c}" y2="${l}"${n?` class="is-major"`:``}/>`}return e}function wd(){return gd.map(({caps:e,label:t})=>`<li class="sw-key"><span class="sw-key__caps">${e.map(e=>e.map(e=>`<kbd class="sw-kbd">${e}</kbd>`).join(``)).join(`<span class="sw-or">/</span>`)}</span><span class="sw-key__label">${t}</span></li>`).join(``)}function Td(e){return hd.map((t,n)=>`<button class="sw-seg__btn" type="button" role="radio" aria-checked="false" data-q="${n}" id="${e}-q${n}">${t}</button>`).join(``)}function Ed(){return`<svg class="sw-defs" width="0" height="0" aria-hidden="true" focusable="false">
  <defs>
    <linearGradient id="sw-gold" x1="0" y1="0" x2="0.4" y2="1">
      <stop offset="0" stop-color="#ffe98f"/>
      <stop offset="0.42" stop-color="#ffc83d"/>
      <stop offset="1" stop-color="#e9a41b"/>
    </linearGradient>
    <linearGradient id="sw-petal-grad" x1="0.18" y1="0" x2="0.82" y2="1">
      <stop offset="0" stop-color="#fff2b8"/>
      <stop offset="0.34" stop-color="#ffd257"/>
      <stop offset="0.78" stop-color="#f2a71f"/>
      <stop offset="1" stop-color="#d98612"/>
    </linearGradient>
    <linearGradient id="sw-gauge-grad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#ffe89a"/>
      <stop offset="0.5" stop-color="#ffc83d"/>
      <stop offset="1" stop-color="#f39a2a"/>
    </linearGradient>
    <linearGradient id="sw-cta-grad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#ffe071"/>
      <stop offset="0.48" stop-color="#ffc83d"/>
      <stop offset="1" stop-color="#efab1f"/>
    </linearGradient>
    <radialGradient id="sw-gauge-plate" cx="0.35" cy="0.22" r="0.95">
      <stop offset="0" stop-color="#35513d" stop-opacity=".86"/>
      <stop offset="0.55" stop-color="#243c2c" stop-opacity=".84"/>
      <stop offset="1" stop-color="#15281d" stop-opacity=".88"/>
    </radialGradient>
    <filter id="sw-glow" x="-80%" y="-80%" width="260%" height="260%">
      <feGaussianBlur stdDeviation="3" result="b"/>
      <feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
  </defs>
  ${Sd()}
  <symbol id="sw-petal" viewBox="0 0 32 32">
    <g transform="rotate(13 16 16)">
      <path d="M16 2.6c5.7 3.5 9.4 9.5 8.6 16.1-.7 5-4.1 8.7-8.6 10.4-4.5-1.7-7.9-5.4-8.6-10.4C6.6 12.1 10.3 6.1 16 2.6Z" fill="url(#sw-petal-grad)" stroke="#c88614" stroke-opacity=".58" stroke-width=".9"/>
      <path d="M16.2 8.4c2.5 3.5 3.1 8.7.5 13.9" fill="none" stroke="#fff4c8" stroke-opacity=".78" stroke-width="1.15" stroke-linecap="round"/>
      <path d="M12.4 11.2c-1.3 2-1.9 4.3-1.7 6.6" fill="none" stroke="#fff4c8" stroke-opacity=".5" stroke-width="1" stroke-linecap="round"/>
    </g>
  </symbol>
  <symbol id="sw-sparkle" viewBox="0 0 24 24">
    <path d="M12 1.6c.62 5.7 2.95 8.05 8.6 8.7-5.65.65-7.98 3-8.6 8.7-.62-5.7-2.95-8.05-8.6-8.7 5.65-.65 7.98-3 8.6-8.7Z" fill="currentColor"/>
  </symbol>
  <symbol id="sw-wind" viewBox="0 0 24 24">
    <g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
      <path d="M2.6 8.6h9.6a2.9 2.9 0 1 0-2.9-2.9"/>
      <path d="M2.6 12.9h14.6a3.1 3.1 0 1 1-3.1 3.1"/>
      <path d="M4.6 17.2h6.2a2.3 2.3 0 1 1-2.3 2.3"/>
    </g>
  </symbol>
  <symbol id="sw-sound-on" viewBox="0 0 24 24">
    <path d="M4 9.4h3.3L12 5.8v12.4l-4.7-3.6H4a1 1 0 0 1-1-1v-3.2a1 1 0 0 1 1-1Z" fill="currentColor"/>
    <g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round">
      <path d="M15.4 8.7a4.8 4.8 0 0 1 0 6.6"/>
      <path d="M18.3 6.1a8.4 8.4 0 0 1 0 11.8"/>
    </g>
  </symbol>
  <symbol id="sw-sound-off" viewBox="0 0 24 24">
    <path d="M4 9.4h3.3L12 5.8v12.4l-4.7-3.6H4a1 1 0 0 1-1-1v-3.2a1 1 0 0 1 1-1Z" fill="currentColor"/>
    <g fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round">
      <path d="M15.6 9.4l4.9 5.2M20.5 9.4l-4.9 5.2"/>
    </g>
  </symbol>
  <symbol id="sw-camera" viewBox="0 0 24 24">
    <g fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
      <path d="M3.6 8.3h3.1l1.5-2.1h7.6l1.5 2.1h3.1a1.4 1.4 0 0 1 1.4 1.4v8.1a1.4 1.4 0 0 1-1.4 1.4H3.6a1.4 1.4 0 0 1-1.4-1.4V9.7a1.4 1.4 0 0 1 1.4-1.4Z"/>
      <circle cx="12" cy="13.5" r="3.3"/>
    </g>
  </symbol>
  <symbol id="sw-arrow" viewBox="0 0 24 24">
    <g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M4.5 12h14.2"/>
      <path d="M13 5.8l6.2 6.2L13 18.2"/>
    </g>
  </symbol>
  <symbol id="sw-chevron" viewBox="0 0 24 24">
    <path d="M5.5 9.2 12 15.6l6.5-6.4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
  </symbol>
  <symbol id="sw-enter" viewBox="0 0 24 24">
    <g fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
      <path d="M20 4.8v7.4a3.2 3.2 0 0 1-3.2 3.2H5"/>
      <path d="M9.2 11.2 5 15.4l4.2 4.2"/>
    </g>
  </symbol>
  <symbol id="sw-check" viewBox="0 0 24 24">
    <path d="M4.6 12.6 9.8 17.8 19.4 6.8" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
  </symbol>
</svg>`}function Dd(){let e=``;return[[8,18,2.2,0],[14,36,1.4,1.1],[22,12,1.6,2.4],[31,28,1.2,.6],[67,16,1.8,1.8],[76,33,1.3,.2],[86,14,2,2.9],[92,40,1.3,1.4],[42,7,1.2,2.1],[58,9,1.5,.9]].forEach(([t,n,r,i])=>{e+=`<span class="sw-loading__mote" style="left:${t}%;top:${n}%;width:${r*2}px;height:${r*2}px;animation-delay:${i}s"></span>`}),`<section class="sw-loading sw-layer is-active" id="loading-screen" role="status" aria-label="Loading Sunward">
    <div class="sw-loading__bg" aria-hidden="true">
      <div class="sw-loading__sky"></div>
      <div class="sw-loading__sun"><span class="sw-loading__sun-core"></span></div>
      <div class="sw-loading__cloud sw-loading__cloud--a"></div>
      <div class="sw-loading__cloud sw-loading__cloud--b"></div>
      <div class="sw-loading__cloud sw-loading__cloud--c"></div>
      <div class="sw-loading__motes">${e}</div>
      <svg class="sw-loading__hills" viewBox="0 0 1440 380" preserveAspectRatio="none">
        <defs>
          <linearGradient id="sw-lh-back" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8aa94d"/><stop offset="1" stop-color="#5b7f3c"/></linearGradient>
          <linearGradient id="sw-lh-mid" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5d883e"/><stop offset="1" stop-color="#355c32"/></linearGradient>
          <linearGradient id="sw-lh-front" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3d6b35"/><stop offset="1" stop-color="#223f26"/></linearGradient>
        </defs>
        <path fill="url(#sw-lh-back)" d="M0 224 C 160 160, 320 178, 480 204 C 650 232, 780 160, 960 166 C 1130 172, 1290 200, 1440 176 L1440 380 L0 380 Z"/>
        <path fill="url(#sw-lh-mid)" d="M0 286 C 180 236, 360 252, 540 276 C 720 300, 860 240, 1040 246 C 1200 252, 1340 278, 1440 262 L1440 380 L0 380 Z"/>
        <path fill="url(#sw-lh-front)" d="M0 336 C 220 300, 430 316, 660 336 C 900 356, 1120 316, 1440 330 L1440 380 L0 380 Z"/>
        <g fill="#f7c53d" opacity=".92">
          <circle cx="210" cy="306" r="5"/><circle cx="246" cy="318" r="4"/><circle cx="322" cy="312" r="5"/>
          <circle cx="1080" cy="304" r="5"/><circle cx="1132" cy="316" r="4.4"/><circle cx="1210" cy="310" r="5.5"/>
          <circle cx="1282" cy="322" r="4"/><circle cx="760" cy="334" r="4.5"/><circle cx="812" cy="328" r="3.6"/>
        </g>
        <g fill="#2c4a2c">
          <rect x="208" y="310" width="2" height="16"/><rect x="320" y="316" width="2" height="18"/>
          <rect x="1078" y="308" width="2" height="18"/><rect x="1208" y="314" width="2" height="18"/>
        </g>
      </svg>
      <div class="sw-loading__grain"></div>
      <div class="sw-loading__vignette"></div>
    </div>
    <div class="sw-loading__content">
      <div class="sw-loading__emblem" aria-hidden="true">
        <svg class="sw-loading__rays" viewBox="0 0 120 120"><g fill="none" stroke="#ffc83d" stroke-width="2" stroke-linecap="round">${Array.from({length:24},(e,t)=>{let n=(t*15-90)*Math.PI/180,r=t%2==0,i=r?47:49,a=r?58:55;return`<line x1="${(60+Math.cos(n)*i).toFixed(1)}" y1="${(60+Math.sin(n)*i).toFixed(1)}" x2="${(60+Math.cos(n)*a).toFixed(1)}" y2="${(60+Math.sin(n)*a).toFixed(1)}"/>`}).join(``)}</g></svg>
        <svg class="sw-ic sw-loading__sun-ic"><use href="#sw-sun"></use></svg>
      </div>
      <div class="sw-loading__word">SUNWARD</div>
      <div class="sw-loading__sub">An Endless Ride Through the Golden Hills</div>
      <div class="sw-loading__hand" id="loading-label">Waking the hills…</div>
      <div class="sw-loading__barwrap">
        <div class="sw-loading__bar" id="loading-bar" role="progressbar" aria-label="Loading" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">
          <span class="sw-loading__fill" id="loading-fill"></span>
        </div>
        <div class="sw-loading__pct" id="loading-pct">0%</div>
      </div>
    </div>
  </section>`}function Od(){return`<section class="sw-title sw-layer" id="title-screen" aria-label="Sunward — title screen" aria-hidden="true" inert>
    <div class="sw-title__scrim" aria-hidden="true">
      <div class="sw-scrim sw-scrim--left"></div>
      <div class="sw-scrim sw-scrim--glow"></div>
      <div class="sw-scrim sw-scrim--top"></div>
      <div class="sw-scrim sw-scrim--bottom"></div>
      <div class="sw-scrim__grain"></div>
      <div class="sw-title__motes">
        <span style="left:9%;top:64%;--d:0s;--s:1.5"></span>
        <span style="left:17%;top:78%;--d:1.8s;--s:1.1"></span>
        <span style="left:26%;top:58%;--d:3.1s;--s:1.8"></span>
        <span style="left:38%;top:82%;--d:0.9s;--s:1.3"></span>
        <span style="left:44%;top:48%;--d:2.4s;--s:1"></span>
        <span style="left:51%;top:70%;--d:4.2s;--s:1.6"></span>
        <span style="left:33%;top:36%;--d:5s;--s:1.2"></span>
      </div>
    </div>

    <header class="sw-topbar sw-reveal" style="--d:.12s">
      <div class="sw-brand">
        ${md(`sw-sun`,`sw-brand__sun`)}
        <span class="sw-brand__word">SUNWARD</span>
        <span class="sw-brand__rule" aria-hidden="true"></span>
        <span class="sw-brand__tag">Golden hour, endless road</span>
      </div>
      <button class="sw-pill sw-sound-toggle" id="title-sound" data-action="sound" type="button" aria-pressed="true" title="Toggle sound (M)">
        ${md(`sw-sound-on`,`sw-ic--on`)}
        ${md(`sw-sound-off`,`sw-ic--off`)}
        <span class="sw-sound-toggle__label" id="title-sound-label">Sound on</span>
        <kbd class="sw-kbd sw-kbd--mini">M</kbd>
      </button>
    </header>

    <div class="sw-hero">
      <p class="sw-eyebrow sw-reveal" style="--d:.2s">
        <span class="sw-eyebrow__rule" aria-hidden="true"></span>
        <span>A sunlit cycling odyssey</span>
        <span class="sw-eyebrow__spark" aria-hidden="true">${md(`sw-sparkle`)}</span>
      </p>
      <h1 class="sw-logo sw-reveal" style="--d:.28s" aria-label="Sunward">
        <span class="sw-logo__halo" aria-hidden="true"></span>
        <span class="sw-logo__word" aria-hidden="true">SUNWARD</span>
        <span class="sw-logo__star" aria-hidden="true">${md(`sw-sparkle`)}</span>
        <svg class="sw-logo__swash" viewBox="0 0 380 26" preserveAspectRatio="none" aria-hidden="true">
          <path class="sw-logo__swash-a" d="M5 13 C 46 5, 78 17, 118 11 C 158 5, 188 16, 228 11 C 268 6, 304 15, 340 9 C 354 7, 366 8, 375 11"/>
          <path class="sw-logo__swash-b" d="M30 20 C 74 15, 108 21, 148 17 C 190 13, 224 20, 264 16 C 298 13, 330 17, 356 14"/>
        </svg>
      </h1>
      <p class="sw-subtitle sw-reveal" style="--d:.4s">An Endless Ride Through the Golden Hills</p>
      <div class="sw-ornament sw-reveal" style="--d:.48s" aria-hidden="true">
        <span class="sw-ornament__line"></span>
        <span class="sw-ornament__dot"></span>
        <span class="sw-ornament__line"></span>
      </div>
      <p class="sw-copy sw-reveal" style="--d:.54s">Chase the last warm light across the sunflower hills.<br class="sw-br-desk"/> The road is long, the wind is kind, the castle waits ahead.</p>
      <div class="sw-cta-row sw-reveal" style="--d:.64s">
        <button class="sw-cta" id="begin-ride" data-action="start" type="button">
          <span class="sw-cta__sun" aria-hidden="true">${md(`sw-sun`)}</span>
          <span class="sw-cta__label">Begin the Ride</span>
          <span class="sw-cta__arrow" aria-hidden="true">${md(`sw-arrow`)}</span>
          <span class="sw-cta__sheen" aria-hidden="true"></span>
        </button>
        <span class="sw-cta-hint">or press <kbd class="sw-kbd sw-kbd--ink">Enter</kbd> <span class="sw-cta-hint__hand">to set off</span></span>
      </div>
    </div>

    <aside class="sw-guide sw-reveal" id="how-to-ride" style="--d:.76s" aria-label="How to ride">
      <div class="sw-guide__seal" aria-hidden="true">${md(`sw-sun`)}</div>
      <div class="sw-guide__head">
        <div class="sw-guide__heading">
          <h2 class="sw-guide__title">How to ride</h2>
          <span class="sw-guide__hand">a field guide to the hills</span>
        </div>
        <button class="sw-guide__toggle" id="how-to-ride-toggle" type="button" aria-expanded="false" aria-controls="guide-body" aria-label="Toggle controls guide">
          <span>Controls</span>
          ${md(`sw-chevron`,`sw-guide__chev`)}
        </button>
      </div>
      <div class="sw-guide__body" id="guide-body">
        <ul class="sw-keys">${wd()}</ul>
      </div>
    </aside>

    <footer class="sw-title__foot sw-reveal" style="--d:.86s">
      <div class="sw-quality sw-quality--title">
        <span class="sw-quality__label">Quality</span>
        <div class="sw-seg" id="title-quality" role="radiogroup" aria-label="Graphics quality">
          ${Td(`title-quality`)}
        </div>
      </div>
      <p class="sw-credit">Every hill, cloud &amp; sunflower grown procedurally <span class="sw-credit__dot">·</span> Three.js</p>
    </footer>
  </section>`}function kd(){return`<div class="sw-hud" id="hud" aria-hidden="true">
    <div class="sw-hud__wash sw-hud__wash--tl" aria-hidden="true"></div>
    <div class="sw-hud__wash sw-hud__wash--top" aria-hidden="true"></div>
    <div class="sw-hud__wash sw-hud__wash--bottom" aria-hidden="true"></div>

    <div class="sw-hud__tl">
      <div class="sw-hud__brand">
        ${md(`sw-sun`,`sw-hud__brand-sun`)}
        <span class="sw-hud__brand-word">SUNWARD</span>
      </div>
      <div class="sw-hud__dist" aria-label="Distance ridden">
        <span class="sw-hud__dist-val" id="hud-distance">0</span>
        <span class="sw-hud__dist-unit" id="hud-distance-unit">m</span>
      </div>
      <div class="sw-hud__loc" id="hud-location">Goldenwind Rise</div>
      <div class="sw-hud__surf" id="hud-surface" data-surface="path">
        <span class="sw-hud__surf-dot" aria-hidden="true"></span>
        <span id="hud-surface-label">Dirt path</span>
      </div>
    </div>

    <div class="sw-hud__tr">
      <div class="sw-petals" id="hud-petals">
        <span class="sw-petals__icon" aria-hidden="true">${md(`sw-petal`)}</span>
        <span class="sw-petals__count" id="hud-petals-count">0</span>
        <span class="sw-petals__label">sunpetals</span>
      </div>
      <div class="sw-muted" id="hud-muted" hidden>
        ${md(`sw-sound-off`,`sw-muted__ic`)}<span>Sound off</span>
      </div>
    </div>

    <div class="sw-hud__br">
      <div class="sw-gauge" id="hud-gauge">
        <svg class="sw-gauge__svg" viewBox="0 0 160 160" aria-hidden="true">
          <circle class="sw-gauge__shadow" cx="80" cy="80" r="78"/>
          <circle class="sw-gauge__plate" cx="80" cy="80" r="78"/>
          <g class="sw-gauge__ticks">${Cd()}</g>
          <circle class="sw-gauge__arc-bg" cx="80" cy="80" r="64" pathLength="100" transform="rotate(135 80 80)"/>
          <circle class="sw-gauge__arc" id="hud-gauge-arc" cx="80" cy="80" r="64" pathLength="100" transform="rotate(135 80 80)"/>
          <circle class="sw-gauge__knob" id="hud-gauge-knob" cx="80" cy="80" r="3.4"/>
        </svg>
        <div class="sw-gauge__center">
          <div class="sw-gauge__num" id="hud-speed">0</div>
          <div class="sw-gauge__unit">km/h</div>
          <div class="sw-gauge__state" id="hud-gauge-state">${md(`sw-wind`,`sw-gauge__state-ic`)}<span>Tailwind</span></div>
        </div>
      </div>
    </div>

    <div class="sw-hud__bc">
      <div class="sw-wind" id="hud-wind">
        ${md(`sw-wind`,`sw-wind__ic`)}
        <span class="sw-wind__label">Tailwind</span>
        <span class="sw-wind__track"><span class="sw-wind__fill" id="hud-wind-fill"></span></span>
        <kbd class="sw-kbd sw-kbd--hud">Shift</kbd>
      </div>
      <div class="sw-hints" id="hud-hints">
        <span><kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> ride</span>
        <span class="sw-hints__sep">·</span>
        <span><kbd>Shift</kbd> boost</span>
        <span class="sw-hints__sep">·</span>
        <span><kbd>Space</kbd> hop</span>
        <span class="sw-hints__sep">·</span>
        <span><kbd>C</kbd> camera</span>
        <span class="sw-hints__sep">·</span>
        <span><kbd>Esc</kbd> pause</span>
        <span class="sw-hints__sep">·</span>
        <span><kbd>H</kbd> photo</span>
      </div>
    </div>
  </div>`}function Ad(){return`<section class="sw-pause sw-layer" id="pause-overlay" role="dialog" aria-modal="true" aria-labelledby="pause-title" aria-hidden="true" inert>
    <div class="sw-pause__scrim" aria-hidden="true">
      <div class="sw-pause__tint"></div>
      <div class="sw-pause__grain"></div>
    </div>
    <div class="sw-pause__card" id="pause-card" tabindex="-1">
      <div class="sw-pause__crown" aria-hidden="true">
        <span class="sw-pause__wave"></span>
        ${md(`sw-sun`,`sw-pause__sun`)}
        <span class="sw-pause__wave sw-pause__wave--r"></span>
      </div>
      <p class="sw-pause__hand">the road can wait</p>
      <h2 class="sw-pause__title" id="pause-title">A Moment of Stillness</h2>
      <p class="sw-pause__sub">Breathe in the hills. The golden hour will keep.</p>

      <div class="sw-pause__body">
        <div class="sw-pause__actions">
          <button class="sw-btn sw-btn--primary" id="resume-ride" data-action="resume" type="button">
            <span class="sw-btn__ic" aria-hidden="true">${md(`sw-arrow`)}</span>
            <span>Resume the Ride</span>
          </button>
          <div class="sw-pause__grid">
            <button class="sw-btn sw-btn--ghost" id="restart-ride" data-action="restart" type="button">
              ${md(`sw-sun`,`sw-btn__ic`)}<span>Restart ride</span>
            </button>
            <button class="sw-btn sw-btn--ghost" id="pause-sound" data-action="sound" type="button">
              ${md(`sw-sound-on`,`sw-btn__ic sw-btn__ic--on`)}
              ${md(`sw-sound-off`,`sw-btn__ic sw-btn__ic--off`)}
              <span id="pause-sound-label">Sound · On</span>
            </button>
            <button class="sw-btn sw-btn--ghost" id="pause-camera" data-action="camera" type="button">
              ${md(`sw-camera`,`sw-btn__ic`)}<span id="pause-camera-label">Camera · Cinematic</span>
            </button>
            <button class="sw-btn sw-btn--ghost" id="pause-photo" data-action="photo" type="button">
              ${md(`sw-camera`,`sw-btn__ic`)}<span>Photo mode</span><kbd class="sw-kbd sw-kbd--mini">H</kbd>
            </button>
          </div>
          <div class="sw-quality sw-quality--pause">
            <span class="sw-quality__label">Quality</span>
            <div class="sw-seg" id="pause-quality" role="radiogroup" aria-label="Graphics quality">
              ${Td(`pause-quality`)}
            </div>
          </div>
        </div>

        <div class="sw-pause__reference">
          <div class="sw-pause__refhead">
            <h3>How to ride</h3>
            <span class="sw-guide__hand">a field guide</span>
          </div>
          <ul class="sw-keys sw-keys--pause">${wd()}</ul>
        </div>
      </div>

      <div class="sw-pause__foot">
        <span><kbd class="sw-kbd sw-kbd--ink">Esc</kbd> to return to the road</span>
        <span class="sw-pause__foot-dot">·</span>
        <span><kbd class="sw-kbd sw-kbd--ink">H</kbd> photo mode</span>
        <span class="sw-pause__foot-dot">·</span>
        <span class="sw-pause__foot-quote">the sun will keep</span>
      </div>
    </div>
  </section>`}function jd(){return`<div class="sw-photo-hint" id="photo-hint" aria-hidden="true">
    ${md(`sw-camera`,`sw-photo-hint__ic`)}
    <span class="sw-photo-hint__label">Photo mode</span>
    <span class="sw-photo-hint__sep">·</span>
    <span><kbd class="sw-kbd sw-kbd--hud">H</kbd> to exit</span>
  </div>`}function Md(){return`<div class="sw" data-state="loading" data-paused="false" data-muted="false" data-photo="false" data-quality="2" data-camera="Cinematic" data-boosting="false" data-hud-visible="true">
    ${Ed()}
    ${Dd()}
    ${Od()}
    ${kd()}
    ${Ad()}
    ${jd()}
    <div class="sw-toasts" id="toasts" role="status" aria-live="polite" aria-atomic="false"></div>
  </div>`}function Nd(e={}){let t=e||{},n=document.getElementById(`ui-root`);n||(n=document.createElement(`div`),n.id=`ui-root`,document.body.appendChild(n)),n.innerHTML=Md(),n.classList.add(`sw-host`);let r=(e,...n)=>{let r=t[e];if(typeof r==`function`)try{return r(...n)}catch(t){console.error(`[ui] callback ${e} failed:`,t);return}},i=n.querySelector(`.sw`),a=n.querySelector(`#loading-screen`),o=n.querySelector(`#loading-fill`),s=n.querySelector(`#loading-pct`),c=n.querySelector(`#loading-label`),l=n.querySelector(`#loading-bar`),u=n.querySelector(`#title-screen`),d=n.querySelector(`#hud`),f=n.querySelector(`#pause-overlay`),p=n.querySelector(`#pause-card`),m=n.querySelector(`#photo-hint`),h=n.querySelector(`#toasts`);n.querySelector(`#begin-ride`);let g=n.querySelector(`#title-sound`),_=n.querySelector(`#title-sound-label`),v=n.querySelector(`#how-to-ride`),y=n.querySelector(`#how-to-ride-toggle`),b=n.querySelector(`#title-quality`),x=n.querySelector(`#pause-quality`),S=n.querySelector(`#pause-sound`),C=n.querySelector(`#pause-sound-label`),w=n.querySelector(`#pause-camera-label`);n.querySelector(`#resume-ride`);let T=n.querySelector(`#hud-distance`),E=n.querySelector(`#hud-distance-unit`),D=n.querySelector(`#hud-location`),O=n.querySelector(`#hud-surface`),k=n.querySelector(`#hud-surface-label`),A=n.querySelector(`#hud-petals`),ee=n.querySelector(`#hud-petals-count`),j=n.querySelector(`#hud-muted`),M=n.querySelector(`#hud-speed`),N=n.querySelector(`#hud-gauge`),P=n.querySelector(`#hud-gauge-arc`),F=n.querySelector(`#hud-gauge-knob`),I=n.querySelector(`#hud-gauge-state`),te=n.querySelector(`#hud-wind`),ne=n.querySelector(`#hud-wind-fill`),re=n.querySelector(`#hud-hints`);g&&g.querySelectorAll(`.sw-ic--off`),g&&g.querySelectorAll(`.sw-ic--on`);let ie=typeof window.matchMedia==`function`&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,ae=ie?80:720,oe=ie?80:760,L={screen:`loading`,paused:!1,photo:!1,muted:!1,hudVisible:!0,quality:2,camera:`Cinematic`,petals:0,distanceM:0,onPath:!0,boosting:!1,speedKmh:0,boost:0,elapsed:0,location:_d[0].name,hudSeen:!1},R=0,se=0,ce=0,le=0,ue=50,de=-1,fe=0,pe=0,me=0,he=0,ge=0,_e=0,ve=0,ye=0,be=-1e9,xe=-1e9,Se=-1e9,Ce=0,we=(e,t,n)=>{e&&e.getAttribute(t)!==n&&e.setAttribute(t,n)};function Te(e,t){e&&(e.classList.toggle(`is-active`,t),t?(e.removeAttribute(`inert`),e.removeAttribute(`aria-hidden`)):(e.setAttribute(`inert`,``),e.setAttribute(`aria-hidden`,`true`)))}function Ee(){we(i,`data-state`,L.screen),we(i,`data-paused`,String(L.paused)),we(i,`data-muted`,String(L.muted)),we(i,`data-photo`,String(L.photo)),we(i,`data-quality`,String(L.quality)),we(i,`data-camera`,L.camera),we(i,`data-hud-visible`,String(L.hudVisible)),L.screen===`loading`?Te(a,!0):a.classList.contains(`is-leaving`)||Te(a,!1),L.screen===`title`&&!L.photo?(u.classList.remove(`is-leaving`),Te(u,!0)):u.classList.contains(`is-leaving`)||Te(u,!1);let e=L.screen===`riding`&&!L.paused&&!L.photo&&L.hudVisible;d.classList.toggle(`is-active`,e),d.setAttribute(`aria-hidden`,`true`);let t=L.screen===`riding`&&L.paused&&!L.photo,n=f.classList.contains(`is-active`);if(Te(f,t),t&&!n&&(clearTimeout(ye),ye=setTimeout(()=>{if(L.paused&&!L.photo)try{p.focus({preventScroll:!0})}catch{}},ie?0:60)),!t&&n&&f.contains(document.activeElement))try{document.activeElement.blur()}catch{}m.classList.toggle(`is-active`,L.photo),m.setAttribute(`aria-hidden`,`true`)}function De(){let e=L.muted;we(i,`data-muted`,String(e)),g&&g.setAttribute(`aria-pressed`,String(!e)),_&&(_.textContent=e?`Sound off`:`Sound on`),g&&g.classList.toggle(`is-muted`,e),C&&(C.textContent=e?`Sound · Off`:`Sound · On`),S&&S.classList.toggle(`is-muted`,e),j&&(j.hidden=!e)}function Oe(){let e=L.quality;we(i,`data-quality`,String(e)),[b,x].forEach(t=>{t&&t.querySelectorAll(`.sw-seg__btn`).forEach(t=>{let n=+t.dataset.q===e;t.setAttribute(`aria-checked`,String(n)),t.setAttribute(`tabindex`,n?`0`:`-1`),t.classList.toggle(`is-active`,n)})})}function ke(){we(i,`data-camera`,L.camera),w&&(w.textContent=`Camera · ${L.camera}`)}function Ae(e){let t=L.onPath;we(O,`data-surface`,t?`path`:`meadow`),k&&(k.textContent=t?`Dirt path`:`Meadow`),e&&O&&(O.classList.remove(`is-flash`),O.offsetWidth,O.classList.add(`is-flash`),clearTimeout(ve),ve=setTimeout(()=>O&&O.classList.remove(`is-flash`),2400))}let z=``;function je(e){let t=Math.max(0,+e||0);L.distanceM=t;let n=yd(t),r=`${n.value}|${n.unit}`;r!==z&&(z=r,T&&(T.textContent=n.value),E&&(E.textContent=n.unit));let i=vd(t);i!==L.location&&(L.location=i,D&&(D.textContent=i,D.classList.remove(`is-swap`),D.offsetWidth,D.classList.add(`is-swap`)))}function Me(){if(!A)return;be=performance.now(),A.classList.remove(`is-pop`),A.offsetWidth,A.classList.add(`is-pop`),clearTimeout(_e),_e=setTimeout(()=>A.classList.remove(`is-pop`),560);let e=document.createElement(`span`);e.className=`sw-petals__plus`,e.textContent=`+1`,e.style.setProperty(`--dx`,`${(Math.random()*14-7).toFixed(1)}px`),A.appendChild(e);let t=A.querySelectorAll(`.sw-petals__plus`);t.length>4&&t[0].remove(),setTimeout(()=>e.classList.add(`is-out`),620),setTimeout(()=>e.remove(),1080)}function Ne(){let e=L.boosting;we(i,`data-boosting`,String(e)),N.classList.toggle(`is-boosting`,e),te.classList.toggle(`is-boosting`,e),I&&I.classList.toggle(`is-boosting`,e)}function B(){let e=Math.max(0,Math.round(ce));e!==de&&(de=e,M&&(M.textContent=String(e))),ce>ue?ue=Math.ceil((ce+2)/10)*10:ue>50&&ce<32&&(ue=50);let t=pd(ce/ue,0,1);if(P&&(P.style.strokeDashoffset=(75*(1-t)).toFixed(2)),F){let e=(135+270*t)*Math.PI/180;F.setAttribute(`cx`,(80+64*Math.cos(e)).toFixed(2)),F.setAttribute(`cy`,(80+64*Math.sin(e)).toFixed(2)),F.style.opacity=t<.008?`0`:`1`}}function Pe(){let e=pd(le,0,1);ne&&(ne.style.transform=`scaleX(${e.toFixed(3)})`)}function Fe(e){if(pe=0,L.screen!==`riding`)return;let t=typeof e==`number`?e:performance.now(),n=fe?(t-fe)/1e3:.016;fe=t,(!(n>0)||n>.12)&&(n=.016);let r=1-Math.exp(-n*7.5);ce+=(R-ce)*r,Math.abs(R-ce)<.02&&(ce=R);let i=1-Math.exp(-n*(L.boosting?9:5));le+=(se-le)*i,Math.abs(se-le)<.002&&(le=se),B(),Pe(),pe=requestAnimationFrame(Fe)}function Ie(){fe=0,pe||=requestAnimationFrame(Fe)}function Le(){pe&&=(cancelAnimationFrame(pe),0),fe=0}function Re(e){if(e&&typeof e==`object`){if(e.speedKmh!==void 0){let t=+e.speedKmh;isFinite(t)&&(R=pd(t,0,999),L.speedKmh=R)}if(e.boost!==void 0){let t=+e.boost;isFinite(t)&&(se=pd(t,0,1),L.boost=se)}if(e.boosting!==void 0){let t=!!e.boosting;t!==L.boosting&&(L.boosting=t,Ne())}if(e.distanceM!==void 0&&je(e.distanceM),e.elapsed!==void 0&&(L.elapsed=+e.elapsed||0),e.petals!==void 0){let t=Math.max(0,Math.floor(+e.petals||0));if(t!==L.petals){let e=t>L.petals;L.petals=t,ee&&(ee.textContent=String(t)),e&&L.hudSeen&&performance.now()-be>140&&Me()}}if(e.onPath!==void 0){let t=!!e.onPath;t!==L.onPath&&(L.onPath=t,Ae(!0))}L.hudSeen=!0}}function ze(e=12e3){re&&(re.classList.remove(`is-faded`),clearTimeout(ge),e>0&&(ge=setTimeout(()=>{L.screen===`riding`&&!L.paused&&re.classList.add(`is-faded`)},e)))}function Be(){clearTimeout(ge),re&&re.classList.add(`is-faded`)}function Ve(){u.classList.remove(`is-active`),u.offsetWidth,u.classList.add(`is-active`)}function He(e,t){let n=+e;isFinite(n)||(n=0),n>1&&(n/=100),n=pd(n,0,1),o&&(o.style.transform=`scaleX(${Math.max(.03,n).toFixed(3)})`),s&&(s.textContent=`${Math.round(n*100)}%`),l&&l.setAttribute(`aria-valuenow`,String(Math.round(n*100))),t!=null&&c&&(c.textContent=String(t))}function Ue(){L.screen===`loading`?(L.screen=`title`,a.classList.add(`is-leaving`),clearTimeout(he),he=setTimeout(()=>{L.screen!==`loading`&&Te(a,!1)},oe),u.classList.remove(`is-leaving`),u.classList.contains(`is-active`)||(u.offsetWidth,u.classList.add(`is-active`)),Ee()):L.screen===`title`&&(u.classList.remove(`is-leaving`),u.classList.contains(`is-active`)||Ve(),Ee())}function We(){if(clearTimeout(me),L.screen=`title`,L.paused=!1,L.photo=!1,L.hudVisible=!0,Le(),Be(),a.classList.remove(`is-leaving`),Te(a,!1),f.classList.remove(`is-active`),f.setAttribute(`inert`,``),f.setAttribute(`aria-hidden`,`true`),u.contains(document.activeElement))try{document.activeElement.blur()}catch{}u.classList.remove(`is-leaving`),Ve(),Ee()}function Ge(){if(clearTimeout(me),L.screen=`riding`,L.paused=!1,L.hudVisible=!0,je(L.distanceM),Ne(),u.classList.contains(`is-active`)||u.classList.contains(`is-leaving`)){if(u.classList.add(`is-leaving`),u.setAttribute(`inert`,``),u.setAttribute(`aria-hidden`,`true`),u.contains(document.activeElement))try{document.activeElement.blur()}catch{}clearTimeout(me),me=setTimeout(()=>{L.screen!==`title`&&(u.classList.remove(`is-leaving`),Te(u,!1),Ee())},ae)}a.classList.remove(`is-leaving`),Te(a,!1),f.classList.remove(`is-active`),f.setAttribute(`inert`,``),f.setAttribute(`aria-hidden`,`true`),ze(12e3),ce=0,le=0,de=-1,L.hudSeen=!1,B(),Pe(),Ie(),Ee(),requestAnimationFrame(()=>{L.screen===`riding`&&Ie()})}function Ke(e){let t=!!e;L.screen===`riding`?(t===L.paused||(L.paused=t,t?(Se=performance.now(),clearTimeout(ge),re&&re.classList.remove(`is-faded`)):ze(12e3)),Ee()):(L.paused=!1,Ee())}function qe(e){let t=!!e;L.photo===t||(L.photo=t,t?u.classList.contains(`is-active`)&&(u.classList.add(`is-leaving`),u.setAttribute(`inert`,``),u.setAttribute(`aria-hidden`,`true`),clearTimeout(me),me=setTimeout(()=>{L.screen!==`title`&&!L.photo?(u.classList.remove(`is-leaving`),Te(u,!1),Ee()):L.screen!==`title`&&L.photo&&(u.classList.remove(`is-leaving`),Te(u,!1))},ae)):ze(9e3)),Ee()}function Je(e){L.hudVisible=!!e,Ee()}function Ye(e){L.muted=!!e,De()}function Xe(e){L.camera=xd(e),ke()}function Ze(e){L.quality=bd(e),Oe()}function Qe(){(performance.now()-be>60||L.hudSeen===!1)&&Me()}function $e(e){if(!h)return;let t=e==null?``:String(e);if(!t)return;for(;h.children.length>=3;)h.firstElementChild.remove();let n=document.createElement(`div`);n.className=`sw-toast`,n.dataset.toast=String(++Ce),n.innerHTML=`${md(`sw-sparkle`,`sw-toast__spark`)}<span class="sw-toast__text"></span>`,n.querySelector(`.sw-toast__text`).textContent=t,h.appendChild(n),requestAnimationFrame(()=>n.classList.add(`is-in`)),setTimeout(()=>{n.classList.remove(`is-in`),n.classList.add(`is-out`)},2400),setTimeout(()=>n.remove(),2820)}function et(e){let t=e.target instanceof Element?e.target:null;if(!t)return;let n=t.closest(`.sw-seg__btn`);if(n&&n.dataset.q!==void 0){let e=bd(+n.dataset.q);e!==L.quality&&r(`onQualityChange`,e);return}let i=t.closest(`[data-action]`);if(i){let e=i.dataset.action;e===`start`?tt():e===`resume`?performance.now()-Se>80&&r(`onResume`):e===`restart`?r(`onRestart`):e===`sound`?r(`onToggleSound`):e===`camera`?r(`onCycleCamera`):e===`photo`&&r(`onToggleHud`)}else L.paused&&f.classList.contains(`is-active`)&&(t.closest(`.sw-pause__card`)||r(`onResume`))}function tt(){if(L.screen!==`title`||L.photo)return;let e=performance.now();e-xe<450||(xe=e,r(`onStart`))}function nt(){if(!v||!y)return;let e=!v.classList.contains(`is-open`);v.classList.toggle(`is-open`,e),y.setAttribute(`aria-expanded`,String(e))}function rt(e){if(L.screen===`title`&&!L.photo){let t=e.key===`Enter`||e.code===`Enter`||e.code===`NumpadEnter`,n=e.key===` `||e.key===`Spacebar`||e.code===`Space`;if(t||n){let t=e.target;if(t&&t.closest&&t.closest(`button, a[href], input, select, textarea, [role="button"], [role="radio"], [contenteditable="true"]`)||e.repeat)return;e.preventDefault(),tt();return}}if(L.screen===`riding`&&L.paused&&!L.photo&&e.key===`Tab`){let t=Array.from(p.querySelectorAll(`button:not([disabled]):not([tabindex="-1"]), [href], input, select, textarea, [tabindex]:not([tabindex="-1"])`)).filter(e=>e.offsetParent!==null);if(!t.length)return;let n=t[0],r=t[t.length-1],i=document.activeElement;e.shiftKey?i!==n&&i!==p&&p.contains(i)||(e.preventDefault(),r.focus()):(i===r||i===p)&&(e.preventDefault(),n.focus())}}n.addEventListener(`click`,et),window.addEventListener(`keydown`,rt),y&&y.addEventListener(`click`,nt),u.addEventListener(`click`,e=>{if(!v||!v.classList.contains(`is-open`))return;let t=e.target instanceof Element?e.target:null;t&&!t.closest(`#how-to-ride`)&&(v.classList.remove(`is-open`),y&&y.setAttribute(`aria-expanded`,`false`))}),De(),Oe(),ke(),Ae(!1),je(0),B(),Pe(),He(0,`Waking the hills…`),Ee();let it={setLoading:He,ready:Ue,showTitle:We,beginRide:Ge,setPaused:Ke,setMuted:Ye,setCameraMode:Xe,setQuality:Ze,setHud:Re,collectPulse:Qe,toast:$e,setHudVisible:Je,setPhotoMode:qe,getState:()=>({...L}),debug:()=>({...L,dispSpeed:+ce.toFixed(1),dispBoost:+le.toFixed(2),gaugeMax:ue,activeElement:document.activeElement?document.activeElement.id||document.activeElement.tagName:null})};if(typeof window<`u`)try{window.__UI__=it}catch{}return it}var Pd=.75,Fd=Pd*4,Id=.42,Ld=90,Rd=.82,zd=(e,t,n)=>e<t?t:e>n?n:e,Bd=(e,t)=>e+Math.random()*(t-e),Vd=e=>440*2**((e-69)/12),Hd=[{name:`Dmaj9`,bass:38,alt:45,pad:[50,57,61,64,66],arp:[50,54,57,61,64,66,69,73]},{name:`Bm7`,bass:35,alt:42,pad:[47,54,57,62,66],arp:[47,50,54,57,59,62,66,69]},{name:`Gmaj7`,bass:43,alt:47,pad:[50,54,59,62,66],arp:[55,59,62,66,67,71,74,78]},{name:`A6`,bass:45,alt:40,pad:[45,52,57,61,66],arp:[52,57,61,64,66,69,73,76]},{name:`Dmaj9`,bass:38,alt:45,pad:[50,57,61,64,66],arp:[50,54,57,61,64,66,69,73]},{name:`Bm7`,bass:35,alt:42,pad:[47,54,57,62,66],arp:[47,50,54,57,59,62,66,69]},{name:`Em9`,bass:40,alt:47,pad:[52,55,59,62,66],arp:[52,55,59,62,64,66,71,74]},{name:`A7sus4`,bass:45,alt:40,pad:[45,52,57,62,64],arp:[57,62,64,67,69,74,76,79]},{name:`F#m7`,bass:42,alt:49,pad:[49,54,57,61,64],arp:[54,57,61,64,66,69,73,76]},{name:`Bm7`,bass:35,alt:42,pad:[47,54,57,62,66],arp:[47,50,54,57,59,62,66,69]},{name:`Gmaj7`,bass:43,alt:47,pad:[50,54,59,62,66],arp:[55,59,62,66,67,71,74,78]},{name:`A6`,bass:45,alt:40,pad:[45,52,57,61,66],arp:[52,57,61,64,66,69,73,76]},{name:`Dmaj9/F#`,bass:42,alt:38,pad:[54,57,61,64,66],arp:[50,54,57,61,64,66,69,73]},{name:`Bm7`,bass:35,alt:42,pad:[47,54,57,62,66],arp:[47,50,54,57,59,62,66,69]},{name:`Em9`,bass:40,alt:47,pad:[52,55,59,62,66],arp:[52,55,59,62,64,66,71,74]},{name:`A7sus4`,bass:45,alt:40,pad:[45,52,57,62,64],arp:[57,62,64,67,69,74,76,79]}],Ud=[[[0,0,.92],[.5,2,.58],[1,3,.68],[1.5,4,.62],[2,5,.78],[2.5,4,.58],[3,6,.68],[3.5,3,.56]],[[.5,1,.62],[1,2,.68],[1.5,3,.72],[2,4,.78],[2.5,5,.64],[3,4,.66],[3.5,2,.56]],[[0,0,.9],[.5,1,.58],[1,3,.68],[1.5,2,.6],[2,5,.78],[2.5,4,.6],[3,6,.68],[3.5,7,.6]],[[.5,2,.64],[1,3,.68],[1.5,4,.72],[2,5,.78],[2.5,6,.64],[3,4,.62]]],Wd=[2,0,1,0,2,0,1,3,2,0,1,0,2,0,1,3],Gd=[[[.5,81,1,.82],[1.5,78,.5,.62],[2,76,.5,.68],[2.5,78,1,.78],[3.5,81,.5,.72]],[[0,83,1.5,.86],[1.5,81,.5,.66],[2,78,1.5,.8],[3.5,76,.5,.62]],[[0,74,1,.8],[1,76,.5,.66],[1.5,78,.5,.72],[2,81,1.5,.88],[3.5,83,.5,.76]],[[0,81,2,.86],[2.5,76,.5,.62],[3,78,.5,.68],[3.5,81,.5,.72]],[[.5,78,.5,.72],[1,81,.5,.76],[1.5,83,1.5,.88],[3,81,.5,.72],[3.5,78,.5,.66]],[[0,76,1,.82],[1,74,1,.7],[2,78,1.5,.82],[3.5,76,.5,.66]],[[0,79,1,.82],[1,78,.5,.7],[1.5,76,1.5,.82],[3,71,.5,.62],[3.5,74,.5,.66]],[[0,76,1.5,.82],[1.5,78,.5,.66],[2,76,2,.78]],[[.5,81,1,.82],[1.5,78,.5,.66],[2,76,1,.72],[3,73,1,.72]],[[0,74,1.5,.82],[1.5,78,.5,.66],[2,81,1,.82],[3,78,1,.72]],[[.5,83,1,.88],[1.5,81,.5,.66],[2,79,1,.78],[3,78,1,.72]],[[0,76,1.5,.82],[1.5,78,.5,.66],[2,76,1,.72],[3,73,1,.72]],[[.5,81,1,.82],[1.5,78,.5,.66],[2,74,1,.78],[3,76,1,.72]],[[0,78,1.5,.82],[1.5,76,.5,.62],[2,74,1,.72],[3,71,1,.66]],[[.5,76,.5,.66],[1,79,.5,.72],[1.5,83,1.5,.88],[3,81,.5,.72],[3.5,79,.5,.66]],[[0,76,1,.82],[1,74,.5,.66],[1.5,76,1.5,.82],[3,69,1,.72]]],Kd=[86,88,90,93,95,98];function qd(){let e=null,t=!1,n=!1,r=!1,i=null,a=!1,o=null,s=null,c=null,l=null,u=null,d=null,f=null,p=null,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=null,T=null,E=null,D=null,O=null,k=null,A=null,ee=!1,j=null,M=null,N=0,P=0,F=0,I=0,te=0,ne=-999,re=!0,ie=!1,ae=0,oe=!0,L=!1,R=()=>!!(e&&t&&e.state===`running`);function se(){return e?e.currentTime:0}function ce(t,n){if(n&&e.createStereoPanner){let r=e.createStereoPanner();return r.pan.value=zd(n,-1,1),r.connect(t),r}return t}function le(t,n,r,i,a,o,s){let c=e.createOscillator();c.type=n,c.frequency.value=r,s&&(c.detune.value=s);let l=e.createGain();return l.gain.value=i,c.connect(l),l.connect(t),c.start(a),c.stop(o),c}function ue(t){let n=Math.floor(e.sampleRate*t),r=e.createBuffer(1,n,e.sampleRate),i=r.getChannelData(0);for(let e=0;e<n;e++)i[e]=Math.random()*2-1;return r}function de(t){let n=Math.floor(e.sampleRate*t),r=e.createBuffer(2,n,e.sampleRate);for(let e=0;e<2;e++){let t=r.getChannelData(e),i=0,a=0,o=0,s=0,c=0,l=0,u=0;for(let e=0;e<n;e++){let n=Math.random()*2-1;i=.99886*i+n*.0555179,a=.99332*a+n*.0750759,o=.969*o+n*.153852,s=.8665*s+n*.3104856,c=.55*c+n*.5329522,l=-.7616*l-n*.016898,t[e]=(i+a+o+s+c+l+u+n*.5362)*.11,u=n*.115926}}return r}function fe(t,n){let r=e.sampleRate,i=Math.floor(r*t),a=e.createBuffer(2,i,r);for(let e=0;e<2;e++){let t=a.getChannelData(e),o=0;for(let e=0;e<i;e++){let a=(1-e/i)**n*(1-Math.exp(-e/(r*.014))),s=Math.random()*2-1;o+=.36*(s-o),t[e]=o*a*.86}}return a}function pe(){o=e.createGain(),o.gain.value=n?0:Rd,s=e.createDynamicsCompressor(),s.threshold.value=-18,s.knee.value=22,s.ratio.value=3,s.attack.value=.012,s.release.value=.28,c=e.createAnalyser(),c.fftSize=1024,c.smoothingTimeConstant=.15,A=new Float32Array(c.fftSize),o.connect(s),s.connect(c),c.connect(e.destination),l=e.createGain(),l.gain.value=r?.03:1,l.connect(o),u=e.createGain(),u.gain.value=r?.25:1,u.connect(o),d=e.createGain(),d.gain.value=1,d.connect(o),f=e.createGain(),f.gain.value=1,f.connect(o),p=e.createGain(),p.gain.value=1;let t=e.createConvolver();t.buffer=fe(2.6,2.4),m=e.createGain(),m.gain.value=.9,p.connect(t),t.connect(m),m.connect(o);let i=e.createGain();i.gain.value=.3,l.connect(i),i.connect(p);let a=e.createGain();a.gain.value=.55,u.connect(a),a.connect(p);let j=e.createGain();j.gain.value=.32,d.connect(j),j.connect(p),O=de(3.2),k=ue(2),h=e.createBufferSource(),h.buffer=O,h.loop=!0,g=e.createBiquadFilter(),g.type=`lowpass`,g.frequency.value=280,g.Q.value=.6,_=e.createGain(),_.gain.value=1e-4,h.connect(g),g.connect(_),_.connect(f),v=e.createBufferSource(),v.buffer=k,v.loop=!0,y=e.createBiquadFilter(),y.type=`bandpass`,y.frequency.value=1100,y.Q.value=.7,b=e.createGain(),b.gain.value=1e-4,v.connect(y),y.connect(b),b.connect(f),x=e.createOscillator(),x.type=`sine`,x.frequency.value=.07;let M=e.createGain();M.gain.value=.01,x.connect(M),M.connect(_.gain),S=e.createOscillator(),S.type=`sine`,S.frequency.value=.11;let N=e.createGain();N.gain.value=.004,S.connect(N),N.connect(b.gain),C=e.createBufferSource(),C.buffer=k,C.loop=!0,w=e.createBiquadFilter(),w.type=`bandpass`,w.frequency.value=1400,w.Q.value=2.4,T=e.createGain(),T.gain.value=1e-4,C.connect(w),w.connect(T),T.connect(f),E=e.createOscillator(),E.type=`sine`,E.frequency.value=9,D=e.createGain(),D.gain.value=0,E.connect(D),D.connect(T.gain),ee=!1}function me(){if(ee||!e||!h||e.state!==`running`)return;ee=!0;let t=e.currentTime+.02;try{h.start(t),v.start(t),x.start(t),S.start(t),C.start(t),E.start(t)}catch{}}function he(t,n,r,i){if(!R())return;t=Math.max(t,e.currentTime+.004);let a=Vd(n)*(1+(Math.random()-.5)*.0025),o=ce(l,i),s=e.createGain();s.connect(o);let c=.066*r;s.gain.setValueAtTime(1e-4,t),s.gain.linearRampToValueAtTime(c,t+.006),s.gain.exponentialRampToValueAtTime(1e-4,t+1.75);let u=t+1.82;le(s,`triangle`,a,.62,t,u,0),le(s,`sine`,a*1.003,.3,t,u,0),le(s,`sine`,a*2.002,.13,t,u,0)}function ge(t,n,r,i){if(!R())return;t=Math.max(t,e.currentTime+.004);let a=Vd(n)*(1+(Math.random()-.5)*.0018),o=ce(l,i),s=e.createGain(),c=e.createBiquadFilter();c.type=`lowpass`,c.Q.value=.4,c.frequency.setValueAtTime(2700,t),c.frequency.exponentialRampToValueAtTime(680,t+2.1),s.connect(c),c.connect(o);let u=.098*r,d=2.5;s.gain.setValueAtTime(1e-4,t),s.gain.linearRampToValueAtTime(u,t+.011),s.gain.exponentialRampToValueAtTime(1e-4,t+d);let f=t+d+.08;le(s,`triangle`,a,.5,t,f,0),le(s,`sine`,a*1.0015,.52,t,f,0),le(s,`sine`,a*2,.1,t,f,0),le(s,`sine`,a*3,.028,t,f,0)}function _e(t,n,r,i){if(!R())return;t=Math.max(t,e.currentTime+.004);let a=Vd(n),o=ce(l,i),s=e.createGain();s.connect(o);let c=.036*r;s.gain.setValueAtTime(1e-4,t),s.gain.linearRampToValueAtTime(c,t+.014),s.gain.exponentialRampToValueAtTime(1e-4,t+2.7);let u=t+2.78;le(s,`sine`,a,.72,t,u,0),le(s,`sine`,a*2.004,.22,t,u,0),le(s,`sine`,a*3.01,.06,t,u,0)}function ve(t,n,r,i){if(!R())return;i||={};let a=i.bus||d,o=i.decay||.95,s=(i.peak===void 0?.08:i.peak)*r,c=Vd(n);t=Math.max(t+(i.delay||0),e.currentTime+.004);let l=ce(a,i.pan||0),u=[[1,1,o],[2,.34,o*.68],[2.76,.22,o*.46],[5.4,.075,o*.28]];for(let n=0;n<u.length;n++){let r=u[n][0],i=u[n][1],a=u[n][2],o=e.createGain();o.connect(l),o.gain.setValueAtTime(1e-4,t),o.gain.linearRampToValueAtTime(Math.max(2e-4,s*i),t+.005),o.gain.exponentialRampToValueAtTime(1e-4,t+a);let d=t+a+.06,f=e.createOscillator();f.type=`sine`,f.frequency.value=c*r,f.connect(o),f.start(t),f.stop(d)}}function ye(t,n,r,i){if(!R())return;t=Math.max(t,e.currentTime+.004);let a=Vd(n),o=i*Pd,s=e.createGain(),c=e.createBiquadFilter();c.type=`lowpass`,c.frequency.value=320,c.Q.value=.5,s.connect(c),c.connect(l),s.gain.setValueAtTime(1e-4,t),s.gain.linearRampToValueAtTime(.135*r,t+.045),s.gain.setTargetAtTime(.07*r,t+.07,.4),s.gain.setTargetAtTime(1e-4,t+Math.max(.25,o),.13);let u=t+o+.85;le(s,`sine`,a,.8,t,u,0),le(s,`triangle`,a,.34,t,u,0),le(s,`sine`,a*2,.1,t,u,0)}function be(t,n,r){if(!R())return;t=Math.max(t,e.currentTime+.004);let i=t+r+1.5+.15,a=n.length;for(let o=0;o<a;o++){let s=Vd(n[o]),c=a>1?(o/(a-1)-.5)*.62:0,u=ce(l,c),d=e.createGain(),f=e.createBiquadFilter();f.type=`lowpass`,f.Q.value=.55,f.frequency.setValueAtTime(880,t),f.frequency.linearRampToValueAtTime(640,t+r),d.connect(f),f.connect(u);let p=.02;d.gain.setValueAtTime(1e-4,t),d.gain.linearRampToValueAtTime(p,t+.9),d.gain.setValueAtTime(p,t+r-.12),d.gain.setTargetAtTime(1e-4,t+r-.12,.46),le(d,`sawtooth`,s,.42,t,i,-6),le(d,`sawtooth`,s,.42,t,i,7),le(d,`triangle`,s,.34,t,i,0)}}function xe(t,n){if(!R())return;let r=ce(u,n),i=2+Math.floor(Math.random()*3),a=Bd(2350,2900),o=Math.max(t,e.currentTime+.03);for(let t=0;t<i;t++){let t=Bd(.055,.12),n=Bd(.014,.024),i=e.createGain();i.connect(r);let s=e.createOscillator();s.type=`sine`,s.frequency.setValueAtTime(a+Bd(-140,140),o),s.frequency.exponentialRampToValueAtTime(a+Bd(380,900),o+t*.42),s.frequency.exponentialRampToValueAtTime(a+Bd(-350,200),o+t),i.gain.setValueAtTime(1e-4,o),i.gain.linearRampToValueAtTime(n,o+t*.22),i.gain.exponentialRampToValueAtTime(1e-4,o+t),s.connect(i),s.start(o),s.stop(o+t+.03),o+=t+Bd(.035,.085)}}function Se(t,n){if(!R())return;let r=3+Math.floor(Math.random()*3),i=Math.max(t,e.currentTime+.03);for(let e=0;e<r;e++){let t=Kd[Math.floor(Math.random()*Kd.length)];ve(i+e*Bd(.16,.42)+Bd(0,.12),t,Bd(.55,1),{bus:u,decay:Bd(2.2,3),peak:.024,pan:zd((n||0)+Bd(-.25,.25),-.9,.9)})}}function Ce(e,t){let n=t%Hd.length,r=Hd[n];n%8;let i=()=>(Math.random()-.5)*.014;be(e-.05,r.pad,Fd),ye(e+.005,r.bass,.92,1.8),ye(e+2*Pd+i(),r.alt,.62,1.3);let a=Ud[Wd[n]%Ud.length];for(let t=0;t<a.length;t++){let n=a[t][0],o=a[t][1],s=a[t][2];if(o>=r.arp.length)continue;let c=n===0?1.06:1;he(e+n*Pd+i(),r.arp[o],s*c*Bd(.86,1.06),Bd(-.34,.34))}let o=Gd[n];if(o)for(let t=0;t<o.length;t++){let n=o[t][0],r=o[t][1],a=o[t][3];ge(e+n*Pd+i()*.7,r,a*Bd(.9,1.05),Bd(-.18,.18))}n%4==0&&(_e(e+.02,86,.9,-.26),_e(e+.11,93,.62,.3)),Math.random()<.55&&xe(e+Bd(.55,2.5),Bd(-.75,.75)),Math.random()<.18&&xe(e+Bd(1,2.4),Bd(-.85,.85)),Math.random()<.24&&Se(e+Bd(.35,2),Bd(-.6,.6)),F++}function we(){if(!e||!t||e.state!==`running`)return;ee||(me(),Te(!0));let n=e.currentTime;if(N<n-.25){let e=Math.ceil((n-N)/Fd);P+=e,N+=e*Fd}let r=0;for(;N<n+Id&&r++<4;){try{Ce(N,P)}catch{}P++,N+=Fd}}function Te(t){if(!e||!_||e.state===`closed`)return;let n=e.currentTime,i=zd(te/44,0,1),a=+!!L,o=r?.42:1,s=(.02+.088*i+.03*a)*o,c=(.004+.056*i*i+.034*a)*o;_.gain.setTargetAtTime(s,n,.22),b.gain.setTargetAtTime(c,n,.22),g.frequency.setTargetAtTime(290+640*i+230*a,n,.28),y.frequency.setTargetAtTime(1150+1450*i+520*a,n,.28);let l=oe,u=r?.12:1,d=(l?.007+.052*i*(1+.28*a):.003+.02*i)*u;T.gain.setTargetAtTime(d,n,.16),w.frequency.setTargetAtTime(l?1350+2300*i:680+650*i,n,.18),w.Q.setTargetAtTime(l?2.5:1.1,n,.18),E.frequency.setTargetAtTime(9+29*i+6*a,n,.18),D.gain.setTargetAtTime(d*.36,n,.16),ne=te,re=l,ie=L,ae=typeof performance<`u`?performance.now():Date.now()}function Ee(){if(!R())return;let e=se()+.012;ve(e,86,.95,{decay:.95,peak:.085,pan:-.08}),ve(e+.085,93,.9,{decay:1.05,peak:.078,pan:.1}),ve(e+.17,98,.42,{decay:.7,peak:.04,pan:.04})}function De(){if(!R())return;let t=se()+.012,n=e.createBufferSource();n.buffer=k,n.loop=!0;let r=e.createBiquadFilter();r.type=`bandpass`,r.Q.value=1.1,r.frequency.setValueAtTime(420,t),r.frequency.exponentialRampToValueAtTime(2100,t+.34),r.frequency.exponentialRampToValueAtTime(650,t+1.1);let i=e.createGain();i.gain.setValueAtTime(1e-4,t),i.gain.linearRampToValueAtTime(.14,t+.1),i.gain.exponentialRampToValueAtTime(1e-4,t+1.15),n.connect(r),r.connect(i),i.connect(d),n.start(t),n.stop(t+1.2);let a=e.createGain();a.connect(d),a.gain.setValueAtTime(1e-4,t),a.gain.linearRampToValueAtTime(.05,t+.12),a.gain.exponentialRampToValueAtTime(1e-4,t+.75);let o=e.createOscillator();o.type=`sine`,o.frequency.setValueAtTime(170,t),o.frequency.exponentialRampToValueAtTime(430,t+.42),o.connect(a),o.start(t),o.stop(t+.8)}function Oe(){if(!R())return;let t=se()+.008,n=e.createGain();n.connect(d),n.gain.setValueAtTime(1e-4,t),n.gain.linearRampToValueAtTime(.085,t+.02),n.gain.exponentialRampToValueAtTime(1e-4,t+.22);let r=e.createOscillator();r.type=`sine`,r.frequency.setValueAtTime(280,t),r.frequency.exponentialRampToValueAtTime(540,t+.14),r.connect(n),r.start(t),r.stop(t+.25);let i=e.createBufferSource();i.buffer=k;let a=e.createBiquadFilter();a.type=`bandpass`,a.Q.value=1.4,a.frequency.setValueAtTime(1100,t),a.frequency.exponentialRampToValueAtTime(2400,t+.14);let o=e.createGain();o.gain.setValueAtTime(1e-4,t),o.gain.linearRampToValueAtTime(.032,t+.02),o.gain.exponentialRampToValueAtTime(1e-4,t+.16),i.connect(a),a.connect(o),o.connect(d),i.start(t),i.stop(t+.2)}function ke(){if(!R())return;let t=se()+.008,n=e.createGain();n.connect(d),n.gain.setValueAtTime(1e-4,t),n.gain.linearRampToValueAtTime(.17,t+.012),n.gain.exponentialRampToValueAtTime(1e-4,t+.2);let r=e.createOscillator();r.type=`sine`,r.frequency.setValueAtTime(128,t),r.frequency.exponentialRampToValueAtTime(52,t+.16),r.connect(n),r.start(t),r.stop(t+.23);let i=e.createBufferSource();i.buffer=k;let a=e.createBiquadFilter();a.type=`lowpass`,a.frequency.setValueAtTime(420,t),a.frequency.exponentialRampToValueAtTime(140,t+.14);let o=e.createGain();o.gain.setValueAtTime(1e-4,t),o.gain.linearRampToValueAtTime(.075,t+.012),o.gain.exponentialRampToValueAtTime(1e-4,t+.17),i.connect(a),a.connect(o),o.connect(d),i.start(t),i.stop(t+.2)}function Ae(){j&&typeof window<`u`&&(window.removeEventListener(`pointerdown`,j,!0),window.removeEventListener(`keydown`,j,!0),j=null)}function z(){j||typeof window>`u`||(j=()=>{let n=e;if(Ae(),n&&t&&n.state===`suspended`)try{let e=n.resume();e&&e.catch&&e.catch(()=>{})}catch{}},window.addEventListener(`pointerdown`,j,!0),window.addEventListener(`keydown`,j,!0))}function je(){if(e&&e.state===`suspended`){try{let t=e.resume();t&&t.catch&&t.catch(()=>{})}catch{}z()}}function Me(){if(a)return!1;if(t&&e&&e.state!==`closed`)return e.state===`suspended`&&je(),!0;if(typeof window>`u`)return!1;let n=window.AudioContext||window.webkitAudioContext;if(!n)return a=!0,!1;let r=++I;try{if(i){try{i.close().catch(()=>{})}catch{}i=null}return Ae(),e=new n({latencyHint:`interactive`}),t=!0,pe(),P=0,N=e.currentTime+.16,e.onstatechange=()=>{e&&t&&e.state===`running`&&(Ae(),ee||(me(),Te(!0)),we())},e.state===`suspended`&&je(),M&&clearInterval(M),M=setInterval(()=>{I===r&&we()},Ld),we(),!0}catch{t=!1,a=!0;try{e&&e.state!==`closed`&&e.close().catch(()=>{})}catch{}return e=null,!1}}function Ne(){t=!1,Ae(),M&&=(clearInterval(M),null);let n=e;if(!n||n.state===`closed`){e=null;return}let r=++I;i=n;try{if(o){let e=n.currentTime;o.gain.cancelScheduledValues(e),o.gain.setTargetAtTime(1e-4,e,.04)}}catch{}setTimeout(()=>{if(I===r){try{n.state!==`closed`&&n.close().catch(()=>{})}catch{}e===n&&(e=null,ee=!1,o=null,l=null,u=null,d=null,f=null,c=null,s=null,_=null,b=null,T=null,D=null),i===n&&(i=null)}},160)}function B(t){if(n=!!t,e&&o&&e.state!==`closed`)try{let t=e.currentTime;o.gain.cancelScheduledValues(t),o.gain.setTargetAtTime(n?0:Rd,t,.07)}catch{}}function Pe(t){if(r=!!t,e&&l&&e.state!==`closed`)try{let t=e.currentTime;l.gain.cancelScheduledValues(t),l.gain.setTargetAtTime(r?.025:1,t,.13),u.gain.cancelScheduledValues(t),u.gain.setTargetAtTime(r?.22:1,t,.18),Te(!0)}catch{}}function Fe(t){if(!t)return;let n=+t.speed;if((!isFinite(n)||n<0)&&(n=0),n<=25&&(n*=3.6),n>90&&(n=90),te=n,oe=t.onPath!==!1,L=!!t.boosting,!e||e.state!==`running`)return;let r=typeof performance<`u`?performance.now():Date.now();(Math.abs(te-ne)>.7||oe!==re||L!==ie)&&r-ae>85&&Te(!1)}function Ie(){Ee()}function Le(){De()}function Re(){Oe()}function ze(){ke()}function Be(){return t}function Ve(){if(!c||!A)return{rms:0,peak:0};try{c.getFloatTimeDomainData(A);let e=0,t=0;for(let n=0;n<A.length;n++){let r=A[n];e+=r*r;let i=r<0?-r:r;i>t&&(t=i)}return{rms:Math.sqrt(e/A.length),peak:t}}catch{return{rms:0,peak:0}}}function He(){let i={started:t,muted:n,paused:r,failed:a,ctxState:e?e.state:`none`,bars:F,barIndex:P,speedKmh:Math.round(te),musicGain:l?+l.gain.value.toFixed(3):0,natureGain:u?+u.gain.value.toFixed(3):0,windGain:_?+_.gain.value.toFixed(4):0,whirrGain:T?+T.gain.value.toFixed(4):0,master:o?+o.gain.value.toFixed(3):0};if(e&&c){let t=Ve();i.rms=+t.rms.toFixed(4),i.peak=+t.peak.toFixed(4),i.time=+e.currentTime.toFixed(2)}return i}let Ue={start:Me,setMuted:B,setPaused:Pe,setSpeed:Fe,collect:Ie,boostStart:Le,jump:Re,land:ze,stop:Ne,isStarted:Be,debug:He};if(typeof window<`u`)try{window.__AUDIO__=Ue}catch{}return Ue}var Jd=new H(qu.x,qu.y,qu.z).normalize(),Yd=[{steps:20,oct:2,lightSteps:1,covOct:2,billow:1,budget:12e4,detail:0},{steps:32,oct:2,lightSteps:2,covOct:2,billow:1,budget:3e5,detail:0},{steps:46,oct:2,lightSteps:2,covOct:2,billow:1,budget:48e4,detail:1}],Xd=`
float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
float hash13(vec3 p3) {
  p3 = fract(p3 * 0.1031);
  p3 += dot(p3, p3.zyx + 31.32);
  return fract((p3.x + p3.y) * p3.z);
}
float vnoise2(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash12(i);
  float b = hash12(i + vec2(1.0, 0.0));
  float c = hash12(i + vec2(0.0, 1.0));
  float d = hash12(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}
float vnoise3(vec3 p) {
  vec3 i = floor(p);
  vec3 f = fract(p);
  vec3 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  float n000 = hash13(i);
  float n100 = hash13(i + vec3(1.0, 0.0, 0.0));
  float n010 = hash13(i + vec3(0.0, 1.0, 0.0));
  float n110 = hash13(i + vec3(1.0, 1.0, 0.0));
  float n001 = hash13(i + vec3(0.0, 0.0, 1.0));
  float n101 = hash13(i + vec3(1.0, 0.0, 1.0));
  float n011 = hash13(i + vec3(0.0, 1.0, 1.0));
  float n111 = hash13(i + vec3(1.0, 1.0, 1.0));
  return mix(
    mix(mix(n000, n100, u.x), mix(n010, n110, u.x), u.y),
    mix(mix(n001, n101, u.x), mix(n011, n111, u.x), u.y),
    u.z
  );
}
`,Zd=`
varying vec2 vNdc;
void main() {
  vNdc = position.xy;
  gl_Position = vec4(position.xy, 1.0, 1.0);
}
`;function Qd(e){return`
precision highp float;

varying vec2 vNdc;

uniform vec3 uCamPos;
uniform vec3 uCamRight;
uniform vec3 uCamUp;
uniform vec3 uCamFwd;
uniform float uTanHalfFov;
uniform float uAspect;
uniform float uTime;
uniform vec3 uSunDir;

// Tunables (exposed for the dev preview, fixed defaults in production).
uniform float uCovBias;
uniform float uTower;
uniform float uDensity;
uniform float uLightAbsorb;
uniform float uSunPow;
uniform float uAmbPow;
uniform float uSilver;
uniform vec2 uWind;

#define CLOUD_STEPS ${e.steps}
#define CLOUD_OCT ${e.oct}
#define COV_OCT ${e.covOct}
#define LIGHT_STEPS ${e.lightSteps}
#define BILLOW_OCT ${e.billow}
#define USE_DETAIL ${e.detail}

#define Y_BASE 240.0
#define Y_TOP 1700.0
#define SLAB_H (Y_TOP - Y_BASE)
#define MAX_DIST 10500.0
#define SIGMA_EXT 0.0058
#define SIGMA_LIGHT 0.0135

${Xd}

float fbm2c(vec2 p) {
  float s = 0.0;
  float a = 0.5;
  float n = 0.0;
  for (int i = 0; i < COV_OCT; i++) {
    s += a * vnoise2(p);
    n += a;
    p = p * 2.03 + vec2(17.1, 3.7);
    a *= 0.5;
  }
  return s / n;
}

// 3D fbm in [0,1].
float fbm3(vec3 p) {
  float s = 0.0;
  float a = 0.5;
  float n = 0.0;
  for (int i = 0; i < CLOUD_OCT; i++) {
    s += a * vnoise3(p);
    n += a;
    p = p * 2.03 + vec3(17.1, 3.7, 9.2);
    a *= 0.5;
  }
  return s / n;
}

// Cheap 2-sample fbm for the sun-shadow march.
float fbm3Light(vec3 p) {
  float s = 0.64 * vnoise3(p);
  p = p * 2.07 + vec3(11.3, 5.1, 2.9);
  s += 0.36 * vnoise3(p);
  return s;
}

// Billow: puffy cauliflower lobes in [0,1].
float billow3(vec3 p) {
  float s = 0.0;
  float a = 0.5;
  float n = 0.0;
  for (int i = 0; i < BILLOW_OCT; i++) {
    float v = 1.0 - abs(vnoise3(p) * 2.0 - 1.0);
    s += a * v * v;
    n += a;
    p = p * 2.07 + vec3(4.3, 8.1, 2.7);
    a *= 0.5;
  }
  return s / n;
}

// One cheap billow octave for the shadow march.
float billow1(vec3 p) {
  float v = 1.0 - abs(vnoise3(p) * 2.0 - 1.0);
  return v * v;
}

// Hand-placed hero cumulus clusters (km, cloud space before wind drift) so the
// opening composition always has billowing towers framing the sun & castle
// with plenty of azure between them. The procedural field fills the rest of
// the sky in every direction.
float heroCoverage(vec2 q) {
  float c = 0.0;
  // A. Big billowing tower left of centre (chase view hero; title copy sits over it).
  c = max(c, 1.00 * (1.0 - smoothstep(0.30, 1.26, length((q - vec2(-2.10, -4.90)) * vec2(0.92, 1.14)))));
  // B. Medium tower left-centre, further back.
  c = max(c, 0.82 * (1.0 - smoothstep(0.26, 1.02, length((q - vec2(-0.78, -5.25)) * vec2(1.02, 1.08)))));
  // C. Right-of-centre tower between the castle and the sun (warm rim light).
  c = max(c, 0.94 * (1.0 - smoothstep(0.22, 0.84, length((q - vec2(1.58, -4.86)) * vec2(0.94, 1.16)))));
  // D. Low bank behind the castle / centre horizon — gives the island a cloud bed.
  c = max(c, 0.46 * (1.0 - smoothstep(0.30, 1.18, length((q - vec2(0.35, -5.85)) * vec2(1.9, 0.82)))));
  // E. Low sunlit bank to the right of the sun, near the frame edge.
  c = max(c, 0.62 * (1.0 - smoothstep(0.30, 1.18, length((q - vec2(3.72, -4.35)) * vec2(1.05, 1.0)))));
  // F. Low far-left bank.
  c = max(c, 0.60 * (1.0 - smoothstep(0.32, 1.32, length((q - vec2(-4.45, -4.55)) * vec2(1.16, 1.0)))));
  // G. 360° companions behind / beside the rider for turnarounds and wide turns.
  c = max(c, 0.86 * (1.0 - smoothstep(0.30, 1.24, length((q - vec2(2.35, 4.65)) * vec2(1.05, 1.0)))));
  c = max(c, 0.84 * (1.0 - smoothstep(0.30, 1.24, length((q - vec2(-3.25, 4.25)) * vec2(1.0, 1.1)))));
  c = max(c, 0.72 * (1.0 - smoothstep(0.28, 1.18, length((q - vec2(0.20, 6.15)) * vec2(1.5, 1.0)))));
  c = max(c, 0.80 * (1.0 - smoothstep(0.28, 1.2, length((q - vec2(6.15, -0.20)) * vec2(1.1, 1.2)))));
  c = max(c, 0.80 * (1.0 - smoothstep(0.28, 1.2, length((q - vec2(-6.15, -0.95)) * vec2(1.1, 1.2)))));
  return c;
}

// Large-scale coverage in [0,1] for cloud space position q (km).
float coverage(vec2 q) {
  float r = length(q);
  // Keep the zenith open: clouds live in a ring beyond ~3.3 km, only rising
  // above the horizon band once the cloud slab is intersected out there.
  float ring = smoothstep(3.10, 4.45, r) * (1.0 - smoothstep(8.2, 10.4, r));
  if (ring <= 0.0) return 0.0;

  // Scattered fair-weather puffs away from the hand-placed hero clusters.
  float nA = fbm2c(q * 0.50 + vec2(13.7, 5.1));
  float nB = vnoise2(q * 1.35 + vec2(-4.2, 8.9));
  float cov = smoothstep(0.695, 0.875, nA + uCovBias) * (0.28 + 0.72 * smoothstep(0.34, 0.76, nB + nA * 0.28));
  cov *= 0.72;

  // Irregular, organically lobed hero clusters.
  float warp = (vnoise2(q * 2.1 + vec2(7.3, 2.6)) - 0.5) * 0.42;
  float warp2 = (vnoise2(q * 4.3 + vec2(-2.1, 5.8)) - 0.5) * 0.14;
  vec2 hq = q + vec2(warp + warp2, warp * 0.7 - warp2 * 0.6);
  float hero = heroCoverage(hq);
  cov = max(cov, hero);

  // Tear a few gaps / lobes into cloud edges so they read organic, not blobby.
  float tear = vnoise2(q * 2.6 + vec2(2.2, 7.4)) * 0.65 + vnoise2(q * 5.1 + vec2(9.1, 1.3)) * 0.35;
  cov *= mix(0.62, 1.0, smoothstep(0.24, 0.66, tear + hero * 0.42));
  return clamp(cov * ring, 0.0, 1.0);
}

float topHeight(float cov) {
  return clamp((0.10 + 0.94 * pow(cov, 1.6)) * uTower, 0.11, 1.02);
}

// Cumulus profile: rounded, lumpy tops whose height grows with coverage and
// varies with a low-frequency 2D field so towers never read as flat plateaus.
float cloudTop(float cov, vec2 q) {
  float lump = fbm2c(q * 1.12 + vec2(4.1, 8.7)) - 0.5;
  float lump2 = vnoise2(q * 2.35 + vec2(-2.6, 3.4)) - 0.5;
  return clamp((0.24 + 0.70 * cov + lump * 0.80 + lump2 * 0.20) * uTower, 0.15, 1.0);
}

// Primary density. Returns density 0..1; outputs coverage and topH for the
// (reused) sun-shadow march.
float cloudDensity(vec3 p, out float oCov, out float oTopH) {
  vec3 q = p * 0.001;
  q.xz += uWind;
  float h = (p.y - Y_BASE) / SLAB_H;
  oCov = 0.0;
  oTopH = 0.0;
  if (h < 0.0 || h > 1.02) return 0.0;
  float ramp = smoothstep(0.012, 0.085, h);
  if (ramp <= 0.0) return 0.0;
  float cov = coverage(q.xz);
  if (cov < 0.04) return 0.0;
  float top = cloudTop(cov, q.xz);
  oCov = cov;
  oTopH = top;
  if (h > top * 1.08) return 0.0;
  float topFade = 1.0 - smoothstep(top * 0.42, top * 1.02, h);
  float shape = cov * ramp * topFade;
  if (shape < 0.018) return 0.0;

  // Big soft billows carved by low-frequency 3D noise (smooth for the march,
  // but with enough contrast to sculpt cauliflower lobes and shadowed pockets).
  float n = fbm3(q * vec3(0.74, 0.88, 0.74) + vec3(0.0, h * 1.05, 0.0));
  float b = billow3(q * vec3(1.32, 1.58, 1.32) + vec3(3.7, 1.1, 8.3));
  float field = shape * 1.74 + (n - 0.5) * 1.38 + (b - 0.55) * 1.36 - 0.98;
  return smoothstep(0.0, 0.34, field);
}

// Cheap density for the sun-shadow march.
float cloudDensityLight(vec3 p, float cov, float topH) {
  vec3 q = p * 0.001;
  q.xz += uWind;
  float h = (p.y - Y_BASE) / SLAB_H;
  if (h < 0.0 || h > topH * 1.08 || cov < 0.04) return 0.0;
  float ramp = smoothstep(0.012, 0.085, h);
  if (ramp <= 0.0) return 0.0;
  float topFade = 1.0 - smoothstep(topH * 0.42, topH * 1.02, h);
  if (topFade <= 0.0) return 0.0;
  float shape = cov * ramp * topFade;
  float n = fbm3Light(q * vec3(0.74, 0.88, 0.74) + vec3(0.0, h * 1.05, 0.0));
  float b = billow1(q * vec3(1.32, 1.58, 1.32) + vec3(3.7, 1.1, 8.3));
  float field = shape * 1.74 + (n - 0.5) * 1.38 + (b - 0.55) * 1.36 - 0.98;
  return smoothstep(0.0, 0.34, field);
}

// Transmittance to the sun from p.
float sunTransmittance(vec3 p, float cov, float topH) {
  float tau = 0.0;
  tau += cloudDensityLight(p + uSunDir * 70.0, cov, topH) * 70.0;
#if LIGHT_STEPS > 1
  tau += cloudDensityLight(p + uSunDir * 210.0, cov, topH) * 205.0;
#endif
  return exp(-tau * SIGMA_LIGHT * uLightAbsorb);
}

vec3 horizonHaze() {
  return vec3(0.86, 0.62, 0.40);
}

vec3 cloudLight(vec3 p, vec3 rd, float h, float cov, float topH, out float Ts, out float silver) {
  Ts = sunTransmittance(p, cov, topH);
  silver = pow(Ts, 4.0);
  float Ts2 = pow(Ts, 0.42); // cheap multiple-scattering fill
  float cosT = clamp(dot(rd, uSunDir), 0.0, 1.0);
  // Forward scattering: clouds glow when looking toward the sun.
  float phase = 0.62 + 0.58 * pow(cosT, 4.0) + 0.42 * pow(cosT, 14.0);

  float hh = smoothstep(0.06, 0.72, h);
  // Sun colour: warm cream-gold.
  vec3 sunLow = vec3(1.50, 0.98, 0.50);
  vec3 sunHigh = vec3(2.15, 1.72, 1.24);
  vec3 sunCol = mix(sunLow, sunHigh, hh);
  // Soft sky/ambient fill: cool blue in the body, cream lift on the sunlit flank.
  vec3 ambLow = vec3(0.105, 0.135, 0.255);
  vec3 ambHigh = vec3(0.20, 0.25, 0.42);
  vec3 ambCol = mix(ambLow, ambHigh, smoothstep(0.04, 0.72, h));

  vec3 col = ambCol * uAmbPow + sunCol * (Ts * 1.30 + Ts2 * 0.36) * phase * uSunPow;
  // Warm multiple-scattering glow through the body toward the sun.
  col += vec3(0.58, 0.42, 0.27) * (0.30 + 0.70 * phase) * (0.35 + 0.65 * Ts2) * uSunPow;
  // Cool sky fill on the upper lobes so they read as luminous, not gray.
  col += vec3(0.10, 0.145, 0.25) * smoothstep(0.30, 0.90, h);

  // Backlit translucency: thin cloud near the sun glows warm gold through.
  col += vec3(1.28, 0.82, 0.38) * pow(cosT, 7.0) * (1.0 - Ts) * 0.46;

  // Warm underlighting on cloud bases near the sun.
  col += vec3(0.78, 0.40, 0.15) * (1.0 - hh) * Ts * (0.25 + 0.75 * pow(cosT, 2.0)) * 0.70;

  // Deepen the shaded underside so the lit crowns pop with volume.
  col *= mix(0.58, 1.0, smoothstep(0.02, 0.52, h));

  // Silver lining: thin sunlit edges near the sun blaze warm-white.
  float rim = silver * uSilver;
  col += vec3(2.05, 1.68, 1.16) * rim * (0.28 + 1.65 * pow(cosT, 2.6));

  return col;
}

void main() {
  vec2 ndc = vNdc;
  vec3 rdView = normalize(vec3(ndc.x * uTanHalfFov * uAspect, ndc.y * uTanHalfFov, -1.0));
  vec3 rd = normalize(uCamRight * rdView.x + uCamUp * rdView.y + uCamFwd * (-rdView.z));

  vec3 acc = vec3(0.0);
  float T = 1.0;

  if (rd.y > 0.004) {
    float t0 = max((Y_BASE - uCamPos.y) / rd.y, 0.0);
    float t1 = min((Y_TOP - uCamPos.y) / rd.y, 10200.0);
    // Bounded uniform march: every ray spends its budget inside the cloud band
    // (uniform steps resolve billows far better than geometric stepping, which
    // took only 3-4 samples through a 1 km tower). Jitter + 9-tap filter hides
    // the step pattern.
    float tStart = t0;
    float tEnd = min(t1, t0 + 5600.0);
    if (tStart < tEnd && tStart < 9600.0) {
      float jitter = hash12(gl_FragCoord.xy + 17.31);
      float dt = (tEnd - tStart) / float(CLOUD_STEPS);
      float t = tStart + jitter * dt;
      for (int i = 0; i < CLOUD_STEPS; i++) {
        vec3 p = uCamPos + rd * t;
        float cov, topH;
        float dens = cloudDensity(p, cov, topH);
        dens *= (1.0 - smoothstep(8000.0, 9700.0, t)) * uDensity;
        if (dens > 0.004) {
          float h = (p.y - Y_BASE) / SLAB_H;
          float Ts, silver;
          vec3 lit = cloudLight(p, rd, h, cov, topH, Ts, silver);
          // Aerial perspective: distant clouds lift gently toward warm haze.
          float hazeMix = smoothstep(4500.0, 10000.0, t) * 0.26;
          lit = mix(lit, horizonHaze() * (0.66 + 0.34 * uSunPow), hazeMix);
          float a = 1.0 - exp(-dens * dt * SIGMA_EXT);
          acc += T * a * lit;
          T *= 1.0 - a;
          if (T < 0.02) break;
        }
        t += dt;
      }
    }
  }

  gl_FragColor = vec4(acc, clamp(T, 0.0, 1.0));
}
`}var $d=`
varying vec3 vDir;
void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vDir = wp.xyz - cameraPosition;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,ef=`
precision highp float;

varying vec3 vDir;

uniform vec3 uSunDir;
uniform float uTime;
uniform sampler2D uCloudTex;
uniform vec2 uCloudTexel;
uniform mat4 uSkyVP;
uniform vec3 uSkyCamPos;
uniform float uSunDisc;
uniform float uSunHalo;
uniform float uCirrus;
uniform float uDebugView;

${Xd}

float fbm2d(vec2 p, int oct) {
  float s = 0.0;
  float a = 0.5;
  float n = 0.0;
  for (int i = 0; i < oct; i++) {
    s += a * vnoise2(p);
    n += a;
    p = p * 2.03 + vec2(13.1, 7.7);
    a *= 0.5;
  }
  return s / n;
}

vec3 skyGradient(vec3 d) {
  float e = d.y;
  float ee = clamp(e, 0.0, 1.0);
  vec2 dxz = d.xz / max(length(d.xz), 1e-4);
  vec2 sunXZ = normalize(uSunDir.xz);
  float az = max(dot(dxz, sunXZ), 0.0);

  // Horizon: warm cream-peach, heating to gold toward the sun.
  vec3 horCool = vec3(0.80, 0.60, 0.40);
  vec3 horWarm = vec3(1.32, 0.72, 0.30);
  vec3 hor = mix(horCool, horWarm, pow(az, 3.0) * 0.94);

  // Low-mid sky: luminous pale azure.
  vec3 low = mix(vec3(0.155, 0.34, 0.72), vec3(0.24, 0.40, 0.68), pow(az, 2.6) * 0.45);
  // Upper sky: rich saturated azure.
  vec3 mid = mix(vec3(0.040, 0.175, 0.62), vec3(0.065, 0.215, 0.63), pow(az, 2.0) * 0.42);
  // Zenith: deep clear azure.
  vec3 zen = vec3(0.014, 0.070, 0.46);

  vec3 col = mix(hor, low, smoothstep(0.0, 0.095, ee));
  col = mix(col, mid, smoothstep(0.075, 0.32, ee));
  col = mix(col, zen, smoothstep(0.30, 0.88, ee));

  // Below the horizon: warm haze so no seam ever shows under terrain.
  if (e < 0.0) {
    col = mix(hor, vec3(0.58, 0.44, 0.31), clamp(-e * 3.5, 0.0, 1.0));
  }
  return col;
}

float sunRays(vec3 d, float c) {
  vec3 sx = normalize(cross(uSunDir, vec3(0.0, 1.0, 0.0)));
  vec3 sy = cross(uSunDir, sx);
  float a = atan(dot(d, sy), dot(d, sx));
  float r = 1.0 - c;
  float r1 = vnoise2(vec2(a * 4.0 + 3.0, 1.3));
  float r2 = vnoise2(vec2(a * 9.0 - 2.0, 7.9));
  float streak = smoothstep(0.48, 0.88, r1 * 0.62 + r2 * 0.38);
  float falloff = smoothstep(0.0, 0.05, r) * (1.0 - smoothstep(0.11, 0.52, r));
  return streak * falloff;
}

void main() {
  vec3 dir = normalize(vDir);
  vec3 col = skyGradient(dir);

  float c = max(dot(dir, uSunDir), 0.0);

  // --- wispy high cirrus (very subtle, sun-warmed) --------------------------
  {
    float e = dir.y;
    vec2 cuv = dir.xz / max(e + 0.20, 0.06);
    cuv = cuv * vec2(0.50, 1.0);
    cuv += vec2(uTime * 0.005, uTime * 0.002);
    float w1 = fbm2d(cuv * 0.40 + vec2(2.3, 9.1), 3);
    float w2 = fbm2d(cuv * vec2(1.0, 1.5) + vec2(-7.4, 3.2), 2);
    float wisp = smoothstep(0.58, 0.88, w1 * 0.68 + w2 * 0.32);
    float band = smoothstep(0.12, 0.28, e) * (1.0 - smoothstep(0.60, 1.0, e) * 0.6);
    float a = wisp * band * 0.075 * uCirrus;
    vec3 cirrusCol = mix(vec3(0.86, 0.78, 0.70), vec3(1.18, 0.86, 0.60), pow(max(dot(normalize(dir.xz + 1e-4), normalize(uSunDir.xz)), 0.0), 3.0));
    col = mix(col, cirrusCol, a);
  }

  // --- golden-hour sun: warm mix nearby, golden corona, cream disc ----------
  float disc = smoothstep(0.99988, 0.999955, c);
  // Wide warm blend around the sun (mix, not add, so it stays golden instead
  // of turning lavender where it meets the azure).
  float wWide = pow(c, 34.0);
  col = mix(col, vec3(1.38, 0.88, 0.44), wWide * 0.60);
  // Golden glow layers (tight; broad additives wash the sky out).
  col += vec3(1.34, 0.76, 0.30) * pow(c, 80.0) * 0.55 * uSunHalo;
  col += vec3(1.55, 1.12, 0.64) * pow(c, 700.0) * 0.62 * uSunHalo;
  float rays = sunRays(dir, c);
  col += vec3(1.0, 0.74, 0.42) * rays * (0.018 + 0.09 * pow(c, 9.0));
  // --- composite volumetric clouds (5-tap soft sample) ----------------------
  vec4 clip = uSkyVP * vec4(uSkyCamPos + dir * 100.0, 1.0);
  vec2 uv = clip.xy / max(clip.w, 1e-4) * 0.5 + 0.5;
  vec2 tx = uCloudTexel * 1.5;
  vec4 cl = texture2D(uCloudTex, clamp(uv, 0.0, 1.0)) * 0.25;
  cl += texture2D(uCloudTex, clamp(uv + vec2(tx.x, 0.0), 0.0, 1.0)) * 0.125;
  cl += texture2D(uCloudTex, clamp(uv + vec2(-tx.x, 0.0), 0.0, 1.0)) * 0.125;
  cl += texture2D(uCloudTex, clamp(uv + vec2(0.0, tx.y), 0.0, 1.0)) * 0.125;
  cl += texture2D(uCloudTex, clamp(uv + vec2(0.0, -tx.y), 0.0, 1.0)) * 0.125;
  cl += texture2D(uCloudTex, clamp(uv + vec2(tx.x, tx.y), 0.0, 1.0)) * 0.0625;
  cl += texture2D(uCloudTex, clamp(uv + vec2(-tx.x, tx.y), 0.0, 1.0)) * 0.0625;
  cl += texture2D(uCloudTex, clamp(uv + vec2(tx.x, -tx.y), 0.0, 1.0)) * 0.0625;
  cl += texture2D(uCloudTex, clamp(uv + vec2(-tx.x, -tx.y), 0.0, 1.0)) * 0.0625;
  col = col * cl.a + cl.rgb;

  // Soft highlight knee: keep sky, clouds and sun haze just under the bloom
  // threshold so the image stays crisp; only the sun disc (added below) and
  // true emissives in the scene are allowed to bloom.
  {
    float m = max(col.r, max(col.g, col.b));
    const float knee = 0.92;
    if (m > knee) {
      float ex = m - knee;
      float nm = knee + ex / (1.0 + ex * 2.6);
      col *= nm / m;
    }
  }

  // Sun disc + hot inner corona, composited after the knee so they bloom.
  col += vec3(5.2, 3.6, 1.65) * disc * uSunDisc;
  col += vec3(1.6, 1.16, 0.66) * pow(c, 900.0) * 0.95 * uSunHalo;

  if (uDebugView > 0.5) {
    if (uDebugView < 1.5) col = vec3(1.0 - cl.a);
    else if (uDebugView < 2.5) col = cl.rgb * 0.5;
    else col = vec3(0.2 + 0.8 * cl.a, 0.2 + 0.8 * cl.a, 0.2 + 0.8 * cl.a);
  }

  // Dither to defeat banding in the smooth gradients after tone mapping.
  float dth = hash12(gl_FragCoord.xy * 0.7 + 13.0) - 0.5;
  col += dth * (0.0026 + 0.0026 * length(col));

  gl_FragColor = vec4(max(col, vec3(0.0)), 1.0);
}
`;function tf(e,n){let r={quality:2,elapsed:0,hasCloudPass:!1},i={uCovBias:{value:0},uTower:{value:.9},uDensity:{value:1.08},uLightAbsorb:{value:2.15},uSunPow:{value:1.08},uAmbPow:{value:.78},uSilver:{value:.85},uWind:{value:new V(0,0)}},a=new Sn,s=new wo,c=new hr;c.setAttribute(`position`,new tr(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let l=null,u=null,d=0,f=0,p={uCamPos:{value:new H},uCamRight:{value:new H(1,0,0)},uCamUp:{value:new H(0,1,0)},uCamFwd:{value:new H(0,0,-1)},uTanHalfFov:{value:Math.tan(55*Math.PI/360)},uAspect:{value:1.6},uTime:{value:0},uSunDir:{value:Jd.clone()},...i};function m(e){let t=Yd[e]||Yd[2];l&&l.dispose(),l=new Ha({uniforms:p,vertexShader:Zd,fragmentShader:Qd(t),depthTest:!1,depthWrite:!1,fog:!1,toneMapped:!1});let n=new G(c,l);n.frustumCulled=!1,a.clear(),a.add(n)}let h={uSunDir:{value:Jd.clone()},uTime:{value:0},uCloudTex:{value:null},uCloudTexel:{value:new V(1/800,.002)},uSkyVP:{value:new Rt},uSkyCamPos:{value:new H},uSunDisc:{value:1},uSunHalo:{value:1},uCirrus:{value:1},uDebugView:{value:0}},_=new Ha({uniforms:h,vertexShader:$d,fragmentShader:ef,side:1,depthWrite:!1,depthTest:!0,fog:!1,toneMapped:!1}),v=new ja(4e3,48,32),y=new G(v,_);y.name=`SkyDome`,y.renderOrder=-1e3,y.frustumCulled=!1,y.matrixAutoUpdate=!0,e.add(y);let b={pos:new H(0,10,0),world:new Rt,proj:new Rt,valid:!1},x=new V;function S(){let e=Yd[r.quality]||Yd[2];n.getDrawingBufferSize(x);let i=Math.max(2,Math.floor(x.x)),a=Math.max(2,Math.floor(x.y)),s=Math.min(1,Math.sqrt(e.budget/(i*a))),c=Math.max(64,Math.round(i*s)),l=Math.max(64,Math.round(a*s));u&&c===d&&l===f||(d=c,f=l,u&&u.dispose(),u=new Ft(c,l,{type:g,format:w,minFilter:o,magFilter:o,wrapS:t,wrapT:t,depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!1}),u.texture.colorSpace=``,u.texture.name=`SkyCloudRT`,h.uCloudTex.value=u.texture,h.uCloudTexel.value.set(1/c,1/l))}function C(e,t){if(S(),!l||!u)return;e.updateMatrixWorld();let o=e.matrixWorld.elements;p.uCamPos.value.copy(e.position),p.uCamRight.value.set(o[0],o[1],o[2]),p.uCamUp.value.set(o[4],o[5],o[6]),p.uCamFwd.value.set(-o[8],-o[9],-o[10]);let c=e.isPerspectiveCamera?e.fov:55;p.uTanHalfFov.value=Math.tan(c*Math.PI/360),p.uAspect.value=e.isPerspectiveCamera&&e.aspect||1.6,p.uTime.value=t,i.uWind.value.set(-.0075*t,.0032*t),b.pos.copy(e.position),b.world.copy(e.matrixWorld),b.proj.copy(e.projectionMatrix),b.valid=!0,h.uSkyVP.value.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),h.uSkyCamPos.value.copy(e.position),h.uTime.value=t;let d=n.getRenderTarget(),f=n.autoClear;n.autoClear=!0,n.setRenderTarget(u),n.render(a,s),n.setRenderTarget(d),n.autoClear=f,r.hasCloudPass=!0,_.uniformsNeedUpdate=!0}function T(e){if(!b.valid)return!1;let t=e.matrixWorld.elements,n=b.world.elements;for(let e=0;e<16;e++)if(Math.abs(t[e]-n[e])>1e-5)return!1;let r=e.projectionMatrix.elements,i=b.proj.elements;for(let e=0;e<16;e++)if(Math.abs(r[e]-i[e])>1e-6)return!1;return!0}y.onBeforeRender=function(e,t,n,i,a){n&&n.isPerspectiveCamera&&(n.updateMatrixWorld(),T(n)||C(n,r.elapsed),y.position.distanceToSquared(n.position)>4&&(y.position.copy(n.position),y.updateMatrixWorld()))},m(r.quality),S();function E(e){let t=Math.max(0,Math.min(2,Math.round(e??2)));t===r.quality&&l||(r.quality=t,m(t),d=0,f=0,S(),_.uniformsNeedUpdate=!0)}function D(e,t,n){let i=typeof t==`number`?t:r.elapsed+(e||0);r.elapsed=i,n&&(n.updateMatrixWorld(),y.position.copy(n.position),y.updateMatrixWorld(),C(n,i))}return{mesh:y,update:D,setQuality:E,tune:i,domeUniforms:h,get quality(){return r.quality},get cloudRenderTarget(){return u},get cloudSize(){return{w:d,h:f}},dispose(){e.remove(y),v.dispose(),_.dispose(),c.dispose(),l&&l.dispose(),u&&u.dispose()}}}var nf=Math.atan2(qu.x,-qu.z),rf=new V(qu.x,qu.z).normalize(),af=new U(0xf3d8a9);function of(e){let t=e>>>0;return function(){t|=0,t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var sf=[{name:`far`,rInner:2380,rOuter:2880,baseY:-95,peakH:560,segs:240,rows:8,seed:4207,peaks:21,detailAmp:.055,haze:.48,atmo:[.4,.5,.69],bodyDark:[.07,.105,.225],bodyMid:[.125,.17,.32],bodyLit:[.25,.29,.42],forest:[.065,.1,.18],rimWarm:[.6,.46,.31],rimRose:[.42,.27,.27],snowShadow:[.33,.41,.6],snowLit:[.69,.73,.83],rimStrength:.32,snowStart:.84,snowEnd:.99},{name:`mid`,rInner:1700,rOuter:2180,baseY:-95,peakH:470,segs:280,rows:9,seed:9131,peaks:19,detailAmp:.075,haze:.3,atmo:[.31,.41,.61],bodyDark:[.032,.055,.13],bodyMid:[.065,.1,.21],bodyLit:[.18,.22,.33],forest:[.028,.055,.1],rimWarm:[.55,.39,.26],rimRose:[.33,.19,.2],snowShadow:[.23,.29,.48],snowLit:[.67,.69,.81],rimStrength:.38,snowStart:.88,snowEnd:.995},{name:`near`,rInner:1040,rOuter:1480,baseY:-95,peakH:390,segs:320,rows:10,seed:17777,peaks:17,detailAmp:.095,haze:.12,atmo:[.21,.3,.47],bodyDark:[.018,.032,.072],bodyMid:[.036,.06,.12],bodyLit:[.14,.18,.25],forest:[.017,.036,.056],rimWarm:[.55,.36,.22],rimRose:[.27,.14,.15],snowShadow:[.15,.2,.36],snowLit:[.66,.66,.78],rimStrength:.46,snowStart:.91,snowEnd:.995}],cf=`
attribute vec3 aColor;
attribute vec2 aData; // x: height 0..1, y: rim glow
varying vec3 vColor;
varying vec2 vData;
varying vec3 vWorld;
void main() {
  vColor = aColor;
  vData = aData;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorld = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,lf=`
precision highp float;
varying vec3 vColor;
varying vec2 vData;
varying vec3 vWorld;

uniform float uTime;
uniform float uDetail;

float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
float vnoise2(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  return mix(mix(hash12(i), hash12(i + vec2(1.0, 0.0)), u.x), mix(hash12(i + vec2(0.0, 1.0)), hash12(i + vec2(1.0, 1.0)), u.x), u.y);
}

void main() {
  vec3 col = vColor;
  // Painterly brushy tonal variation (forest / rock mottling) far away.
  vec2 p = vec2(vWorld.x, vWorld.z) * 0.0085 + vWorld.y * 0.021;
  float n1 = vnoise2(p);
  float n2 = vnoise2(p * 2.7 + vec2(11.3, 5.1));
  float tex = (n1 * 0.65 + n2 * 0.35) - 0.5;
  col *= 1.0 + tex * 0.26 * uDetail;

  // Soft sun-rim bloom near the sun azimuth.
  col += vec3(0.42, 0.20, 0.07) * vData.y * (0.75 + 0.25 * n1);

  // Gentle vertical glow lift so the peaks catch the low sun.
  col += vec3(0.10, 0.07, 0.045) * smoothstep(0.55, 1.0, vData.x) * vData.y;

  // Dither against banding in the hazy gradients.
  col += (hash12(gl_FragCoord.xy * 0.71 + 3.0) - 0.5) * 0.004;
  gl_FragColor = vec4(max(col, vec3(0.0)), 1.0);
}
`;function uf(e){let t=of(e.seed),n=[],r=e.peaks;for(let e=0;e<r;e++){let i=(e+.15+t()*.7)/r*_u,a=e%3==0?.82+t()*.34:.36+t()*.42,o=.052+t()*.07+a*.045,s=.68+t()*.62;n.push({theta:i,amp:a,width:o,skew:s})}let i=t()*_u,a=t()*_u,o=t()*_u;function s(e){return J(.56+.24*Math.sin(e*2+i)+.15*Math.sin(e*3+a+1.1)+.08*Math.sin(e*5+o+2.3),.26,1)}function c(t){let r=0;for(let e=0;e<n.length;e++){let i=n[e],a=gu(t-i.theta);a=a<0?a*i.skew:a/i.skew;let o=Math.exp(-((Math.abs(a)/i.width)**1.75)),s=i.amp*o;s>r&&(r=s)}let i=s(t)*(.34+.68*r),a=pu(t*7.5,2.3,3,e.seed+13),o=fu(t*3.4+1.7,4.1,3,e.seed+29)*.5+.5;return i*=.82+.18*a,i+=e.detailAmp*(o-.5)*Y(.12,.5,i),i+=e.detailAmp*.35*(a-.55)*Y(.2,.8,i),J(i,.06,1.15)}let l=e.segs,u=e.rows,d=[];for(let e=0;e<u;e++)d.push(e/(u-1));let f=(l+1)*u,p=new Float32Array(f*3),m=new Float32Array(f*2),h=new Float32Array(l+1),g=new Float32Array(l+1),_=new Float32Array(l+1);for(let t=0;t<=l;t++){let n=t/l*_u;h[t]=c(n);let r=fu(n*3.1+4.7,7.9,2,e.seed+61)*.5+.5;g[t]=J(.46+.14*r+.14*h[t],.36,.84),_[t]=.965+.07*r}for(let t=0;t<=l;t++){let n=t/l*_u,r=Math.sin(n),i=Math.cos(n),a=h[t],o=g[t],s=_[t];for(let c=0;c<u;c++){let f=d[c],h;h=f<=o?Y(0,o,f)**1.18:1-.36*Y(o,1,f);let g=fu(n*11+3,f*3.2+1,2,e.seed+97)*.5+.5,_=.13*Math.sin(Math.PI*J(h,0,1))*(.35+.65*g),v=e.baseY+a*e.peakH*h*(1-_),y=mu(e.rInner,e.rOuter,f)*s,b=(t*u+c)*3;p[b]=r*y,p[b+1]=v,p[b+2]=-i*y;let x=(t*u+c)*2;m[x]=t/l,m[x+1]=f}}let v=[];for(let e=0;e<l;e++)for(let t=0;t<u-1;t++){let n=e*u+t,r=(e+1)*u+t,i=e*u+t+1,a=(e+1)*u+t+1;v.push(n,i,r,r,i,a)}let y=new Float32Array(f*3),b=(e,t)=>{let n=Math.min(l,Math.max(0,e)),r=Math.min(u-1,Math.max(0,t)),i=(n*u+r)*3;return[p[i],p[i+1],p[i+2]]},x=[qu.x,qu.y,qu.z];for(let e=0;e<=l;e++)for(let t=0;t<u;t++){let n=b(e-1,t),r=b(e+1,t),i=b(e,t-1),a=b(e,t+1),o=[r[0]-n[0],r[1]-n[1],r[2]-n[2]],s=[a[0]-i[0],a[1]-i[1],a[2]-i[2]],c=o[1]*s[2]-o[2]*s[1],l=o[2]*s[0]-o[0]*s[2],d=o[0]*s[1]-o[1]*s[0],f=Math.hypot(c,l,d)||1;c/=f,l/=f,d/=f,l<0&&(c=-c,l=-l,d=-d);let p=(e*u+t)*3;y[p]=c,y[p+1]=l,y[p+2]=d}let S=new Float32Array(f*3),C=new Float32Array(f*2),w=[af.r,af.g,af.b],T=e.atmo,E=e.bodyDark,D=e.bodyMid,O=e.bodyLit,k=e.forest,A=e.rimWarm,ee=e.rimRose,j=e.snowShadow,M=e.snowLit;e.baseY+e.peakH;let N=[0,0,0];for(let t=0;t<=l;t++){let n=t/l*_u,r=Math.sin(n),i=Math.cos(n),a=gu(n-nf),o=Math.max(0,Math.cos(a)),s=o**1.6,c=o**5,d=r,f=-i;d*rf.x+f*rf.y;for(let r=0;r<u;r++){let i=t*u+r,a=i*3,l=p[a+1],d=y[a],f=y[a+1],m=y[a+2],h=J((l-e.baseY)/e.peakH,0,1),g=Math.max(0,d*x[0]+f*x[1]+m*x[2]),_=Math.max(0,d*rf.x+m*rf.y),v=J(g*.9+_*.55+f*.12,0,1),b=Y(.15,.95,h);N[0]=mu(E[0],D[0],b),N[1]=mu(E[1],D[1],b),N[2]=mu(E[2],D[2],b);let P=(1-Y(.12,.5,h))*(.68+.32*(1-o));N[0]=mu(N[0],k[0],P*.72),N[1]=mu(N[1],k[1],P*.72),N[2]=mu(N[2],k[2],P*.72);let F=v*(.45+.55*s)*Y(.1,.55,h);N[0]=mu(N[0],O[0]*1.25,F*.7),N[1]=mu(N[1],O[1]*1.18,F*.7),N[2]=mu(N[2],O[2]*1.12,F*.7);let I=o**4.2*(.28+.72*Y(.36,.96,h)),te=A,ne=J(I*e.rimStrength*(.22+.78*(.3+_*.85+g*.5)),0,.66);N[0]=mu(N[0],te[0],ne),N[1]=mu(N[1],te[1],ne),N[2]=mu(N[2],te[2],ne),N[0]+=ee[0]*s*.045*Y(.25,.9,h),N[1]+=ee[1]*s*.045*Y(.25,.9,h),N[2]+=ee[2]*s*.045*Y(.25,.9,h);let re=fu(n*16+5,l*.018+2,2,e.seed+131)*.5+.5,ie=Y(e.snowStart,e.snowEnd,h+(re-.5)*.22);ie*=.22+.48*re;let ae=J(.1+.9*(+v+c*.4),0,1);N[0]=mu(N[0],mu(j[0],M[0],ae),ie),N[1]=mu(N[1],mu(j[1],M[1],ae),ie),N[2]=mu(N[2],mu(j[2],M[2],ae),ie);let oe=J(e.haze*(.62+.55*(1-h))+(1-Y(0,.36,h))*.36,0,.86);N[0]=mu(N[0],T[0],oe),N[1]=mu(N[1],T[1],oe),N[2]=mu(N[2],T[2],oe);let L=1-Y(0,.16,h);N[0]=mu(N[0],w[0],L),N[1]=mu(N[1],w[1],L),N[2]=mu(N[2],w[2],L),S[a]=N[0],S[a+1]=N[1],S[a+2]=N[2],C[i*2]=h,C[i*2+1]=J(I*.7+v*.3+c*.35,0,1.4)*e.rimStrength}}let P=new hr;return P.setAttribute(`position`,new tr(p,3)),P.setAttribute(`aColor`,new tr(S,3)),P.setAttribute(`aData`,new tr(C,2)),P.setAttribute(`uv`,new tr(m,2)),P.setAttribute(`normal`,new tr(y,3)),P.setIndex(v),P.boundingSphere=new sr(new H(0,150,0),e.rOuter+700),P}function df(e){let t=new pn;t.name=`Mountains`;let n=[],r=[],i=2,a={uTime:{value:0},uDetail:{value:1}};for(let e of sf){let i=uf(e),o=new Ha({uniforms:{uTime:a.uTime,uDetail:a.uDetail},vertexShader:cf,fragmentShader:lf,side:0,depthWrite:!0,depthTest:!0,fog:!1,toneMapped:!1});o.name=`Mountain_${e.name}`;let s=new G(i,o);s.name=`MountainLayer_${e.name}`,s.frustumCulled=!1,s.renderOrder=-900,s.matrixAutoUpdate=!0,t.add(s),r.push(s),n.push(o)}e.add(t);function o(e,n){e&&(t.position.x=e.x,t.position.z=e.z,t.position.y=0,typeof n==`number`&&(a.uTime.value=n))}function s(e){i=Math.max(0,Math.min(2,Math.round(e??2))),a.uDetail.value=i===0?.55:i===1?.85:1;for(let e=0;e<r.length;e++)r[e].visible=!0;t.visible=!0}return{group:t,update:o,setQuality:s,get quality(){return i},layers:r,dispose(){e.remove(t);for(let e of r)e.geometry.dispose();for(let e of n)e.dispose()}}}var ff={ahead:330,lateral:65,anchorY:61,yawOffset:0,followLambda:3.2,heightLambda:2.2,yawLambda:2.8,bobAmp:1.35,bobSpeed:.34,facePlayer:!0},pf={topY:10,rimY:8.4,bottomY:-42,rx:56.5,rz:47,spireTop:53.2,treeTop:41},X={rockSand:[.5,.335,.155],rockOchre:[.41,.235,.095],rockTerra:[.33,.155,.062],rockUmber:[.16,.082,.042],rockDeep:[.055,.042,.046],rockPale:[.62,.445,.23],rockMoss:[.085,.175,.045],rockViolet:[.085,.068,.11],stoneLight:[.88,.78,.58],stoneMid:[.72,.63,.46],stoneWarm:[.83,.65,.42],stoneShade:[.5,.43,.33],stoneRose:[.66,.47,.37],roofCobalt:[.026,.065,.25],roofMid:[.038,.145,.42],roofTeal:[.045,.255,.4],roofTip:[.085,.3,.58],roofIndigo:[.045,.055,.26],gold:[.95,.68,.21],goldDeep:[.62,.38,.09],wood:[.215,.135,.072],woodDark:[.115,.08,.05],rootGreen:[.1,.13,.055],grassLush:[.155,.365,.068],grassGold:[.44,.4,.09],grassDeep:[.065,.165,.038],canopyDeep:[.085,.2,.04],canopyMid:[.25,.41,.085],canopyBright:[.52,.6,.13],canopyGold:[.88,.7,.17],flowerYellow:[.95,.72,.12],flowerOrange:[.95,.42,.1],flowerWhite:[.95,.9,.78],flowerPink:[.9,.42,.52],flowerViolet:[.52,.38,.82]},mf=new U(.58,.54,.62),hf=.025,Z=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],gf=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],_f=e=>{let t=Math.sin(e*127.1+311.7)*43758.5453;return t-Math.floor(t)},vf=Math.PI*2;function yf(e,t=hf){return e.fog=!1,e.onBeforeCompile=e=>{e.uniforms.uAtmoColor={value:mf},e.uniforms.uAtmoAmt={value:t},e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform vec3 uAtmoColor;
uniform float uAtmoAmt;`).replace(`#include <opaque_fragment>`,`#include <opaque_fragment>
	gl_FragColor.rgb = mix( gl_FragColor.rgb, uAtmoColor, uAtmoAmt );`)},e.customProgramCacheKey=()=>`castle_atmo_`+t.toFixed(3),e}var bf=class{constructor(){this.pos=[],this.nor=[],this.col=[],this.uv=[],this.idx=[],this.hasUv=!1,this.hasNor=!1}add(e,t,n,r){let i=e.attributes.position,a=e.attributes.normal,o=e.attributes.uv,s=this.pos.length/3,c=new H,l=new H,u=t?new _t().getNormalMatrix(t):null;for(let e=0;e<i.count;e++){c.fromBufferAttribute(i,e),t&&c.applyMatrix4(t);let r;r=typeof n==`function`?n(c.x,c.y,c.z,e):n||[1,1,1],this.pos.push(c.x,c.y,c.z),this.col.push(r[0],r[1],r[2]),a?(l.fromBufferAttribute(a,e),u&&l.applyMatrix3(u).normalize(),this.nor.push(l.x,l.y,l.z),this.hasNor=!0):this.nor.push(0,1,0),o?(this.uv.push(o.getX(e),o.getY(e)),this.hasUv=!0):this.uv.push(0,0)}if(e.index){let t=e.index;for(let e=0;e<t.count;e++)this.idx.push(s+t.getX(e))}else for(let e=0;e<i.count;e++)this.idx.push(s+e);return s}build({recomputeNormals:e=!1}={}){let t=new hr;return t.setAttribute(`position`,new W(this.pos,3)),t.setAttribute(`color`,new W(this.col,3)),this.hasNor&&!e&&t.setAttribute(`normal`,new W(this.nor,3)),this.hasUv&&t.setAttribute(`uv`,new W(this.uv,2)),t.setIndex(this.idx.length>65535?new rr(this.idx,1):new nr(this.idx,1)),(!this.hasNor||e)&&t.computeVertexNormals(),t.computeBoundingSphere(),t}get vertexCount(){return this.pos.length/3}get triCount(){return this.idx.length/3}};new Rt;var xf=new mt,Sf=new Jt,Cf=new H,wf=new H;function Tf(e=0,t=0,n=0,r=0,i=0,a=0,o=1,s=1,c=1){return Sf.set(i,r,a,`YXZ`),xf.setFromEuler(Sf),Cf.set(e,t,n),wf.set(o,s,c),new Rt().compose(Cf,xf,wf)}function Ef(e,t,n,r,i,a,o,s,c,l=0){let u=new Zi(a,i,o,s,1,!1);e.add(u,Tf(t,r+o/2,n,l),c),u.dispose()}function Df(e,t,n,r,i,a,o,s,c=0,l=0,u=0){let d=new Ji(i,a,o);e.add(d,Tf(t,n+a/2,r,c,l,u),s),d.dispose()}function Of(e,t,n,r,i,a,o=10,s=8,c=1){let l=new ja(i,o,s);e.add(l,Tf(t,n,r,0,0,0,1,c,1),a),l.dispose()}function kf(e,t,n,r,i,a,o=1,s=0,c=1,l=1,u=1){let d=new Da(i,o);e.add(d,Tf(t,n,r,s,0,0,c,l,u),a),d.dispose()}function Af(e,t,n,r,i,a,o,s,c=0){let l=new Qi(i,a,o,1,!1);e.add(l,Tf(t,r+a/2,n,c),s),l.dispose()}function jf(e,t,n,r,i,a,o){let s=new H(...t),c=new H(...n),l=c.clone().sub(s),u=l.length();if(u<1e-4)return;let d=new Zi(i,r,u,a,1,!1),f=s.clone().add(c).multiplyScalar(.5),p=new mt().setFromUnitVectors(new H(0,1,0),l.normalize()),m=new Rt().compose(f,p,new H(1,1,1));e.add(d,m,o),d.dispose()}function Mf(e,t,n,r,i,a,o,s,c,l=4,u=5){let d=t,f=n,p=r,m=o;for(let h=0;h<l;h++){let g=(h+1)/l,_=t+(a*g+(_f(t*3.1+h*7.7+r)-.5)*1.5)*g,v=r+(_f(r*4.3+h*5.1+t)-.5)*2.2*g,y=n-i*g,b=mu(o,s,g);jf(e,[d,f,p],[_,y,v],m,b,u,c),d=_,f=y,p=v,m=b}}function Nf(){return{rockMat:yf(new Wa({vertexColors:!0,roughness:.94,metalness:0,flatShading:!0,emissive:new U(.035,.02,.01),emissiveIntensity:.6}),.025),grassMat:yf(new Wa({vertexColors:!0,roughness:.96,metalness:0}),.025),stoneMat:yf(new Wa({vertexColors:!0,roughness:.84,metalness:.02}),.028),roofMat:yf(new Wa({vertexColors:!0,roughness:.4,metalness:.28,side:2}),.03),goldMat:yf(new Wa({vertexColors:!0,roughness:.27,metalness:.9,emissive:new U(.22,.13,.03),emissiveIntensity:.8}),.025),woodMat:yf(new Wa({vertexColors:!0,roughness:.93,metalness:0}),.025),canopyMat:yf(new Wa({vertexColors:!0,roughness:.9,metalness:0,emissive:new U(.16,.13,.025),emissiveIntensity:.85}),.02),flowerMat:yf(new Wa({vertexColors:!0,roughness:.7,metalness:0,emissive:new U(.22,.16,.05),emissiveIntensity:.7}),.02),windowMat:new qr({vertexColors:!0,fog:!1,toneMapped:!1,side:2}),bannerMat:yf(new Wa({map:Pf(),side:2,roughness:.82,metalness:.04,alphaTest:.45,emissive:new U(.16,.025,.018),emissiveIntensity:1}),.02),waterMat:yf(new Wa({vertexColors:!0,roughness:.12,metalness:.35,emissive:new U(.015,.06,.08),emissiveIntensity:.8}),.02),orbitRockMat:yf(new Wa({vertexColors:!0,roughness:.95,metalness:0,flatShading:!0}),.025)}}function Pf(){let e=document.createElement(`canvas`);e.width=256,e.height=256;let t=e.getContext(`2d`);t.clearRect(0,0,256,256);let n=`#b31c15`,r=`#7c100d`,i=`#d5341f`,a=`#f4c452`,o=`#c48a22`;function s(e,n,r){t.fillStyle=a,t.beginPath(),t.arc(e,n,r*.46,0,vf),t.fill(),t.strokeStyle=o,t.lineWidth=1.6,t.beginPath(),t.arc(e,n,r*.3,0,vf),t.stroke();for(let i=0;i<12;i++){let o=i/12*vf;t.strokeStyle=i%2?a:`#ffe08a`,t.lineWidth=i%2?2.4:3.2,t.beginPath(),t.moveTo(e+Math.cos(o)*r*.58,n+Math.sin(o)*r*.58),t.lineTo(e+Math.cos(o)*r*(i%2?.88:1.02),n+Math.sin(o)*r*(i%2?.88:1.02)),t.stroke()}}{t.save(),t.beginPath(),t.moveTo(6,6),t.lineTo(122,6),t.lineTo(122,238.9),t.lineTo(64,222),t.lineTo(6,238.9),t.closePath(),t.clip();let e=t.createLinearGradient(6,0,122,0);e.addColorStop(0,r),e.addColorStop(.22,n),e.addColorStop(.55,i),e.addColorStop(.82,n),e.addColorStop(1,r),t.fillStyle=e,t.fillRect(6,6,116,248);for(let e=0;e<4;e++){let n=6+116*(.18+e*.21),r=t.createLinearGradient(n-7,0,n+7,0);r.addColorStop(0,`rgba(60,6,5,0)`),r.addColorStop(.5,`rgba(60,6,5,0.32)`),r.addColorStop(1,`rgba(60,6,5,0)`),t.fillStyle=r,t.fillRect(n-7,6,14,248)}t.strokeStyle=a,t.lineWidth=5,t.strokeRect(11,12,106,226),t.strokeStyle=o,t.lineWidth=1.6,t.strokeRect(16,17,96,216),s(64,78,36),t.strokeStyle=a,t.lineWidth=4;for(let e=0;e<2;e++){let n=186+e*17;t.beginPath(),t.moveTo(24,n),t.lineTo(64,n+16),t.lineTo(104,n),t.stroke()}t.restore()}{t.save(),t.beginPath(),t.moveTo(136,6),t.lineTo(246,6),t.lineTo(205,250),t.closePath(),t.clip();let e=t.createLinearGradient(136,0,246,0);e.addColorStop(0,r),e.addColorStop(.4,i),e.addColorStop(.75,n),e.addColorStop(1,r),t.fillStyle=e,t.fillRect(136,6,110,250),t.strokeStyle=a,t.lineWidth=5,t.beginPath(),t.moveTo(142,10),t.lineTo(240,10),t.stroke(),s(189,46,24),t.restore()}let c=new Wi(e);return c.colorSpace=Ie,c.anisotropy=4,c.needsUpdate=!0,c}function Ff(e){let t=Math.sin(e),n=Math.cos(e),r=1+.1*Math.sin(e*3+.7)+.055*Math.sin(e*5+2.1)+.032*Math.sin(e*8+4.2);return{x:pf.rx*t*r,z:pf.rz*n*r,wob:r}}function If(e,t,n){let r=Math.sin(t*.62+Math.sin(e*.11)*1.7+Math.sin(n*.13)*1.4)*.5+.5,i=Math.sin(t*1.85+e*.075+n*.06+1.3)*.5+.5,a=fu(e*.08+3.1,n*.08+t*.11+7.2,2,91)*.5+.5,o;o=t>=4.5?Z(X.rockMoss,X.rockSand,Y(4.5,8.5,t)):t>=-7?Z(X.rockOchre,X.rockSand,Y(-7,4.5,t)*.75+a*.25):t>=-17?Z(X.rockTerra,X.rockOchre,Y(-17,-7,t)*.8+a*.2):t>=-29?Z(X.rockUmber,X.rockTerra,Y(-29,-17,t)*.75+a*.25):Z(X.rockDeep,X.rockUmber,Y(-40,-29,t)*.7+a*.3);let s=Y(.52,.78,r)*(t>-24?.72:.3);o=Z(o,X.rockPale,s*.62);let c=Y(.56,.84,i);o=Z(o,gf(o,.48),c*.5),o=Z(o,X.rockViolet,Y(-22,-42,t)*.42);let l=Y(.52,.82,a)*Y(-4,6,t)*.9;o=Z(o,X.rockMoss,l);let u=.86+.28*a;return[o[0]*u,o[1]*u,o[2]*u]}function Lf(e,t,n){let r=[],i=[],a=[],o=e=>38.5+4.5*Math.sin(e*2+.4)+3.2*Math.sin(e*3+2.6)+2*Math.sin(e*5+1.2),s=e=>.5+.5*Math.sin(e*3+1.1)*Math.sin(e*2-.5);for(let e=0;e<=22;e++){let t=e/22;t**=.82;for(let e=0;e<=68;e++){let n=e/68*vf,a=Ff(n),c,l;if(t<=.16){let e=t/.16;c=e**.72,l=9.6-1.25*e*e}else if(t<=.5){let e=(t-.16)/.34;c=1-.1*e,l=8.35-20*e}else if(t<=.72){let e=(t-.5)/.22;c=.9-.24*e,l=-11.65-14*e}else{let e=(t-.72)/.28;c=.66*(1-e)**.78;let r=s(n);l=-25.65-(o(n)-25.65)*e**1.12-13*r*Y(.05,.72,e)*(1-e*.3)}let u=Y(.14,.3,t)*(1-Y(.9,1,t)),d=fu(n*2.6+4.1,t*7.2+1.7,2,17)*.5+.5,f=Math.sin(t*27+n*4)*.5+.5;c*=1+u*(.17*(d-.5)+.06*(f-.5)),t>.72&&(c*=1+.26*(d-.5)),a.wob;let p=a.x*c+(t>.16?(d-.5)*4.2*u*Math.sin(n):0),m=a.z*c+(t>.16?(d-.5)*4.2*u*Math.cos(n):0);r.push(p,l,m);let h=If(p,l,m);i.push(h[0],h[1],h[2])}}for(let e=0;e<22;e++)for(let t=0;t<68;t++){let n=e*69+t,r=n+1,i=n+68+1,o=i+1;a.push(n,r,i,r,o,i)}let c=new hr;c.setAttribute(`position`,new W(r,3)),c.setAttribute(`color`,new W(i,3)),c.setIndex(a),c.computeVertexNormals(),e.add(c,null,(e,t,n)=>[0,0,0]);let l=e.pos.length/3-r.length/3;for(let t=0;t<i.length;t++)e.col[l*3+t]=i[t];c.dispose();for(let[t,n,r,i,a,o,s]of[[-17,-31,8,8.5,13,7.5,.6],[14,-28,-11,6.5,11,6,1.8],[2,-38,6,5,10,5,2.7],[-6,-34,-15,4.4,8.5,4.2,.2],[28,-22,6,4,7,4,3.1],[-30,-24,-4,3.8,7.5,3.6,1.1]]){let c=new Da(1,1),l=c.attributes.position;for(let e=0;e<l.count;e++){let t=l.getX(e),n=l.getY(e),r=l.getZ(e),i=.72+.55*(fu(t*2.1+s,r*2.3+n*1.7,2,53)*.5+.5);l.setXYZ(e,t*i,n*i*.88,r*i)}c.computeVertexNormals(),e.add(c,Tf(t,n,r,s,.15,.1,i*.62,a*.6,o*.62),(e,t,r)=>If(e*.6,t+n*.35-8,r*.6)),c.dispose()}for(let[e,r,i,a,o,s]of[[-24,-22,10,22,3.5,1],[-11,-27,14,26,-2.5,.9],[6,-29,18,20,2,.85],[19,-25,12,17,3,.75],[-34,-18,-2,18,-2,.8],[32,-19,-3,16,2.5,.7],[0,-35,-6,24,1.5,.95],[-19,-30,-9,21,-3,.85],[11,-33,-12,18,2.2,.7],[24,-28,-16,14,1.5,.6],[-28,-27,16,13,-2,.6],[15,-34,6,15,-1.5,.65],[-8,-39,2,16,1.2,.7],[3,-41,-3,12,-1.4,.55]]){let c=[X.woodDark[0]*(.8+.3*_f(e)),X.woodDark[1]*(.9+.2*_f(i)),X.woodDark[2]];if(Mf(t,e,r,i,a,o,s*.85,.07,(e,t)=>Z(c,X.rootGreen,Y(r,r-a,t)*.45),5,5),a>14){let t=e+o,s=i;kf(n,t,r-a+.6,s,.75+_f(e+i)*.7,(e,t)=>Z(X.canopyDeep,X.canopyMid,.5+.5*_f(e*3+t)),0,0,1.2,.85,1.2)}}for(let e=0;e<12;e++){let t=Ff(.4+e*.52+(_f(e*9.1)-.5)*.22);Mf(n,t.x*.985,9.2,t.z*.985,5+_f(e*3.7)*9,(_f(e*5.3)-.5)*1.6,.34,.07,(e,t)=>Z(X.rootGreen,X.canopyMid,Y(9,2,t)*.55),4,4)}}var Rf=[[-33,12,1,.2],[-37,-2,.86,.45],[31,17,.92,.35],[36,2,1.02,.15],[24,-18,.88,.5],[-24,-22,.84,.3],[-9,23,.78,.62],[16,25,.72,.4],[-45,9,.72,.52],[44,11,.68,.3]],zf=[[-27,22,7],[-35,14,6],[27,24,6],[20,28,6],[-19,27,7],[-38,2,5],[6,13,5],[21,11,5],[17,23,5]];function Bf(e,t,n,r,i){let a=[],o=[],s=[];for(let e=0;e<=13;e++){let t=e/13;for(let e=0;e<=72;e++){let n=e/72*vf,r=Math.sin(n),i=Math.cos(n),s=1+.06*Math.sin(n*3+1.4)+.04*Math.sin(n*5+.2)+.025*Math.sin(n*9+2.2),c=(pf.rx-2)*s,l=(pf.rz-2)*s,u=c*r*t**.86,d=l*i*t**.86,f=fu(u*.09+3,d*.09-2,2,71)*.55,p=pf.topY+.9*(1-t*t)+f*Y(.1,.7,t);p-=2.6*Y(.82,1,t),a.push(u,p,d);let m=fu(u*.07-4,d*.07+9,2,33)*.5+.5,h=fu(u*.2+8,d*.2-3,2,57)*.5+.5,g=Z(X.grassDeep,X.grassLush,Y(.2,.8,m));g=Z(g,X.grassGold,Y(.42,.86,h)*.55);let _=1-Y(10,17,Math.hypot(u-.5,(d+4)*1.1));g=Z(g,[.4,.33,.18],_*.42);let v=Y(.84,1,t);g=Z(g,Z(X.grassLush,X.grassDeep,.3),v*.38),o.push(g[0],g[1],g[2])}}for(let e=0;e<13;e++)for(let t=0;t<72;t++){let n=e*73+t,r=n+1,i=n+72+1,a=i+1;s.push(n,r,i,r,a,i)}let c=new hr;c.setAttribute(`position`,new W(a,3)),c.setAttribute(`color`,new W(o,3)),c.setIndex(s),c.computeVertexNormals();let l=e.vertexCount;e.add(c,null,(e,t,n)=>[0,0,0]);for(let t=0;t<o.length;t++)e.col[l*3+t]=o[t];c.dispose();{let t=[],n=[],r=[];for(let e=0;e<=4;e++){let r=e/4;for(let e=0;e<=68;e++){let i=e/68*vf,a=Ff(i),o=1+.025*Math.sin(i*11+1.3)*r,s=1.008+.05*Math.sin(Math.PI*Math.min(1,r*1.3))-.035*r,c=a.x*s*o,l=a.z*s*o,u=fu(i*4.5+2,r*3+1,2,61)*.5+.5,d=8.8-4.4*r**1.35-1.1*u*r;t.push(c,d,l);let f=fu(c*.16+1,l*.16+5,2,19)*.5+.5,p=Z(X.grassDeep,X.grassLush,Y(.1,.75,f)*(1-r*.3)*.85+.15);p=Z(p,X.rockMoss,Y(.6,.98,r)*.45+u*.12),p=Z(p,X.grassGold,Y(.62,.9,u)*(1-r)*.35),n.push(p[0],p[1],p[2])}}for(let e=0;e<4;e++)for(let t=0;t<68;t++){let n=e*69+t,i=n+1,a=n+68+1,o=a+1;r.push(n,i,a,i,o,a)}let i=new hr;i.setAttribute(`position`,new W(t,3)),i.setAttribute(`color`,new W(n,3)),i.setIndex(r),i.computeVertexNormals();let a=e.vertexCount;e.add(i,null,(e,t,n)=>[0,0,0]);for(let t=0;t<n.length;t++)e.col[a*3+t]=n[t];i.dispose()}{let e=new Zi(1,1,.5,28,1,!1);t.add(e,Tf(2.8,10.25,5.2,0,0,0,18,1,13.8),(e,t,n)=>Z([.52,.46,.35],[.68,.6,.45],fu(e*.35+2,n*.35-5,2,87)*.5+.5)),e.dispose();for(let e=0;e<4;e++)Df(t,.8,9.15+e*.3,18.3+e*.62,12.5-e*1.3,.42,1.3,(e,t,n)=>Z([.6,.53,.4],[.74,.66,.5],_f(e*3+n)));for(let e of[-1,1])for(let n=0;n<3;n++)Df(t,.8+e*(8.2+n*2.2),9.7,20.2-n*1.4,2.5,1+n*.15,.8,(e,t,n)=>Z([.58,.5,.38],[.72,.64,.48],_f(e*2+n)),.35*e)}for(let[e,t,i]of zf){let a=Math.round(i*2.6);for(let o=0;o<a;o++){let a=_f(e*3.1+o*7.3)*vf,s=Math.sqrt(_f(t*2.7+o*5.9))*i,c=J(e+Math.cos(a)*s,-46,46),l=J(t+Math.sin(a)*s*.85,-28,30);if(Math.hypot(c-2.8,l-5.2)<18.5||Math.hypot(c-14.2,l-6.2)<4||Math.abs(c-.8)<6.5&&Math.abs(l-18.8)<4.5)continue;let u=10.2+.9*(1-Math.min(1,c*c/2704+l*l/1936))-.2,d=[X.flowerYellow,X.flowerWhite,X.flowerOrange,X.flowerPink,X.flowerViolet],f=d[Math.floor(_f(o*3.7+e)*d.length)%d.length],p=.32+_f(o*1.9+t)*.34;kf(r,c,u+p*.6,l,p,()=>f,0,_f(o)*3,1.15,.8,1.15),o%3==0&&kf(n,c,u-.2,l,p*2.1,()=>Z(X.canopyDeep,X.canopyMid,.6),0,0,1.2,.55,1.2)}}for(let[e,t,r,a]of Rf)Vf(n,i,e,t,r,a)}function Vf(e,t,n,r,i=1,a=.3){let o=pf.topY+.15,s=5.4*i,c=(_f(n*2.3+r)-.5)*.7;jf(t,[n,o-.6,r],[n+c*.5,o+s,r+.2],.52*i,.26*i,6,(e,t)=>Z(X.woodDark,X.wood,Y(o,o+s,t)));let l=o+s+1.6*i,u=[[0,0,0,3.3],[1.9,-.7,.8,2.5],[-1.9,-.5,.6,2.5],[.4,1.5,-.5,2.3],[-.5,-.3,1.9,2.1],[.3,-.2,-1.9,2.1]];for(let t=0;t<u.length;t++){let[o,s,d,f]=u[t],p=f*i,m=n+c*.6+o*i,h=l+s*i;kf(e,m,h,r+d*i,p,(e,t,n)=>{let r=J((t-(h-p))/(2*p),0,1),i=_f(e*1.7+t*2.3+n*.9),o=Z(X.canopyDeep,X.canopyMid,Y(.08,.62,r+(i-.5)*.35));return o=Z(o,X.canopyBright,Y(.45,.95,r+(i-.5)*.25)*.8),a>.4&&(o=Z(o,X.canopyGold,Y(.55,.95,r+(i-.5)*.3)*.5)),o},1,_f(t*3.3+n)*3,1.08,.88,1.08)}}function Hf(e,t,n,r,i=14.2,a=6.2){let o=pf.topY+.1,s=[[i-.5,o-1.2,a+.4],[i-.2,o+4.5,a+.1],[i+.3,o+9.5,a-.2],[i-.1,o+13.5,a+.2],[i-.8,26,a-.1]],c=[2.7,2.2,1.8,1.4,.85];for(let e=0;e<s.length-1;e++)jf(t,s[e],s[e+1],c[e],c[e+1],9,(e,t,n)=>{let r=_f(e*2.1+t*1.3+n*1.7);return Z(X.woodDark,[.31,.19,.085],.35+.55*r)});for(let e=0;e<7;e++){let n=e/7*vf+.35,r=5.8+_f(e*3.1)*3.4,s=[i+Math.cos(n)*r,o-.2,a+Math.sin(n)*r*.85];jf(t,[i+Math.cos(n)*1,o+2.3,a+Math.sin(n)*1],[s[0],o-.7,s[2]],1.2,.32,7,(e,t)=>Z([.25,.155,.075],X.woodDark,Y(o+1,o-.8,t)))}for(let[e,n,r]of[[-6,29.5,-1.5],[-1.5,32.5,4],[6,30,1],[2.5,33.5,-5.5],[1,28.5,7],[-7.5,27,3],[7.5,27.5,5]])jf(t,[i-.4,23.8,a],[i+e*.88,n-.6,a+r*.88],.86,.28,7,(e,t)=>Z(X.woodDark,[.28,.175,.08],.45));let l=[[0,32,0,7.6],[-6.2,29.6,-.8,5.6],[5.8,30.4,.8,5.8],[-1.6,35,-2.6,5.6],[3,33.6,4.2,5.5],[-8.8,27.2,2,4.6],[9.2,27.4,-1,4.6],[4.6,26.4,6.2,4.8],[-3.6,26.2,5.6,4.4],[.6,36.6,1.6,4.4],[2.6,30.4,-5.2,4.4],[-7.6,31.6,-3.2,3.8],[8.6,32.2,3.2,3.8],[-1.6,28.6,-5.6,4],[-10.2,29.4,-1,3.4],[10.6,29.6,1.6,3.2]];for(let t=0;t<l.length;t++){let[n,r,o,s]=l[t],c=r-.8,u=s*.9;kf(e,i+n*.9,c,a+o*.9,u,(e,t,n)=>{let r=J((t-(c-u))/(2*u),0,1),i=_f(e*1.3+t*2.7+n*1.1),a=Z(X.canopyDeep,X.canopyMid,Y(.05,.5,r+(i-.5)*.35));return a=Z(a,X.canopyBright,Y(.35,.86,r+(i-.5)*.3)*.9),a=Z(a,X.canopyGold,Y(.66,1,r+(i-.5)*.3)*.72)},1,_f(t*2.7+1.3)*vf,1.08,.86,1.08)}for(let e=0;e<18;e++){let t=_f(e*4.1+2.2)*vf,n=2.2+_f(e*7.3+5.5)*10.8,o=i+Math.cos(t)*n*1.12,s=a+Math.sin(t)*n*.92;Of(r,o,26.5+_f(e*2.9+9.1)*10,s,.44+_f(e*6.7)*.52,()=>[2.3,1.4,.46],8,6)}}function Uf(e=.5,t=.2){return(n,r,i)=>{let a=fu(n*.17+2,r*.33+i*.15,2,41)*.5+.5,o=Math.sin(r*1.15+.7+Math.sin(n*.2)*.8)*.5+.5,s=Z(X.stoneMid,X.stoneLight,.35+.55*a+.2*o);s=Z(s,X.stoneWarm,t*(.35+.65*o)),s=Z(s,X.stoneShade,Y(12,10,r)*.35);let c=Y(.68,.88,fu(n*.4+7,r*.5+i*.3,2,73)*.5+.5);return s=Z(s,X.stoneShade,c*.22*e)}}function Wf(e,t,n){return(t,r,i)=>{let a=J(+r/Math.max(n,.01),0,1),o=fu(t*.33+5,i*.33+r*.22,2,23)*.5+.5,s=Z(e[0],e[1],Y(.02,.42,a));return s=Z(s,e[2],Y(.42,.88,a)),s=gf(s,.86+.3*o)}}function Gf(e,t,n,r,i,a,o=0,s=1){let c=i/2,l=Math.max(.01,a-c),u=[];u.push([-c,0]),u.push([c,0]);for(let e=0;e<=6;e++){let t=e/6*Math.PI;u.push([Math.cos(t)*c,l+Math.sin(t)*c])}let d=l*.52,f=e.vertexCount,p=(t,n,r)=>{e.pos.push(t,n,0),e.nor.push(0,0,1),e.col.push(r[0]*s,r[1]*s,r[2]*s),e.uv.push(0,0)},m=[2.7,1.55,.52],h=[1.25,.46,.1],g=Tf(t,n,r,o),_=new H,v=(e,t,n)=>{_.set(e,t,0).applyMatrix4(g),p(_.x,_.y,n)};v(0,d,m);for(let e=0;e<u.length;e++){let t=u[e],n=J(Math.abs(t[0])/c,0,1);v(t[0],t[1],Z(m,h,n**1.4*.8+.2*(t[1]<1?.4:0)))}for(let t=0;t<u.length-1;t++)e.idx.push(f,f+1+t,f+2+t);e.idx.push(f,f+1+u.length-1,f+1),e.hasNor=!0}function Kf(e,t,n,r,i,a,o,s=1.25,c=1.45,l=.72,u=0){for(let d=0;d<a;d++){let f=u+d/a*vf;Df(e,t+Math.sin(f)*i,r,n+Math.cos(f)*i,s,c,l,o,f)}}function qf(e,t,n,r,i,a,o,s,c,l=2.6){let u=new Oa([new V(a*1.16,0),new V(a*1.02,o*.055),new V(a*.8,o*.24),new V(a*.58,o*.46),new V(a*.38,o*.68),new V(a*.19,o*.87),new V(a*.045,o*.985),new V(0,o)],s);e.add(u,Tf(n,i,r),Wf(c,a,o)),u.dispose();let d=new Ma(a*1.12,Math.max(.13,a*.045),6,Math.max(12,s));t.add(d,Tf(n,i+.16,r,0,Math.PI/2,0),(e,t,n)=>Z(X.goldDeep,X.gold,.45+.55*_f(e*2.1+t*3.3))),d.dispose();let f=i+o;Of(t,n,f+.22,r,Math.max(.32,a*.13),(e,t,n)=>Z(X.gold,[1.55,1.2,.55],.4+.4*Y(f,f+1,t)),10,8),Af(t,n,r,f+.3,Math.max(.14,a*.055),l,7,(e,t)=>Z(X.gold,[1.5,1.15,.5],.5));let p=new Ma(Math.max(.24,a*.1),Math.max(.045,a*.022),5,12);t.add(p,Tf(n,f+l*.62,r,0,.3,.1),()=>Z(X.gold,[1.6,1.25,.58],.6)),p.dispose()}function Jf(e,t,n,r,i,a,o,s,c,l={}){let u=l.baseY??pf.topY,d=l.segs??20,f=l.roofStops||[X.roofCobalt,X.roofMid,X.roofTip],p=l.finialH??2.6,m=Uf(l.weather??.5,l.warm??.22);Ef(e,i,a,u-1.4,o*1.28,o*1.06,3.2,d,m),Ef(e,i,a,u+1.6,o*1.04,o*.9,s-1.6,d,m);let h=Math.max(2,Math.round(s/7.5));for(let t=1;t<=h;t++){let n=u+s*t/(h+.35),r=o*(1.04-.14*(n-u)/s)+.22,c=new Zi(r,r,.62,d,1,!1);e.add(c,Tf(i,n,a),(e,t,n)=>Z(X.stoneWarm,X.stoneRose,.25+.35*_f(e*2+n*3))),c.dispose()}let g=o*.9,_=u+s,v=new Zi(g+.72,g+.38,1.7,d,1,!0);e.add(v,Tf(i,_+.3,a),m),v.dispose();let y=Math.max(8,Math.round(vf*(g+.5)/2.25));Kf(e,i,a,_+1.15,g+.6,y,m,1.15,1.35,.68,l.crenPhase||0),qf(t,n,i,a,_+.7,g*.98,c,l.roofSegs??18,f,p);let b=l.windowRows??Math.max(1,Math.round(s/7)),x=l.windowCount??Math.max(3,Math.round(o*1.2));for(let e=0;e<b;e++){let t=u+4.8+(s-8.2)*e/Math.max(1,b-1||1);s<12&&b===1&&(t=u+s*.56);let n=mu(o*1.04,o*.9,(t-u)/s)+.1,c=(l.windowPhase??0)+e*.16;for(let e=0;e<x;e++){let o=l.windowSpread??2,s=c+(e/Math.max(1,x-1)-.5)*o;if(Math.abs(s)>2.7)continue;let u=i+Math.sin(s)*n,d=a+Math.cos(s)*n;Gf(r,u,t,d,l.winW??1.85,l.winH??3.8,s,l.winBright??1)}}}function Yf(e,t,n,r,i,a,o,s,c={}){let l=r-t,u=i-n,d=Math.hypot(l,u);if(d<.5)return;let f=Math.atan2(l,u),p=(t+r)/2,m=(n+i)/2,h=Uf(c.weather??.42,c.warm??.24);Df(e,p,a,m,s,o,d,h,f),Df(e,p,a+o,m,s+.5,.55,d,(e,t,n)=>Z(X.stoneMid,X.stoneWarm,.45),f);let g=Math.max(2,Math.round(d/2.35));for(let t=0;t<g;t++){let n=(t+.5)/g-.5,r=p+Math.sin(f)*d*n,i=m+Math.cos(f)*d*n;Df(e,r+Math.sin(f)*0,a+o+.55,i+Math.cos(f)*0,s+.32,1.15,1.1,h,f)}let _=Math.max(1,Math.floor(d/6.5)),v=Math.hypot(p,m)||1,y=p/v,b=m/v,x=Math.atan2(y,b);for(let e=0;e<_&&c.windows!==!1;e++){let t=(e+.5)/_-.5,n=p+Math.sin(f)*d*t+y*(s*.5+.05),r=m+Math.cos(f)*d*t+b*(s*.5+.05);Gf(c.window,n,a+o*.52,r,.95,1.9,x,.9)}}function Xf(e,t,n,r,i,a){let o=pf.topY;{let i=.2,a=-8.6,s=Uf(.62,.2);Ef(e,i,a,o-1.8,10.2,8.8,8.8,26,s);let c=new Zi(9.3,9.9,1.3,26,1,!1);e.add(c,Tf(i,o+.55,a),(e,t,n)=>Z(X.stoneWarm,X.stoneRose,.4)),c.dispose(),Ef(e,i,a,o+6.9,7.7,6.9,13.4,26,s);let l=new Zi(7.95,7.2,1.6,26,1,!1);e.add(l,Tf(i,o+20.4,a),(e,t,n)=>Z(X.stoneLight,X.stoneWarm,.5)),l.dispose(),Ef(e,i,a,o+21,6.4,5.8,8,26,s);let u=o+28.9,d=new Zi(6.9,6.45,1.9,26,1,!0);e.add(d,Tf(i,u+.4,a),s),d.dispose(),Kf(e,i,a,u+1.25,6.76,20,s,1.35,1.55,.74,.08);let f=new Zi(8.15,7.7,.6,26,1,!1);e.add(f,Tf(i,o+20,a),(e,t,n)=>Z(X.stoneWarm,X.stoneLight,.5)),f.dispose(),Kf(e,i,a,o+20.3,8,17,(e,t,n)=>Z(X.stoneWarm,X.stoneRose,.3),.98,.98,.56,.2);let p=u+.8;qf(t,n,i,a,p,5.15,10,26,[X.roofCobalt,X.roofMid,X.roofTip],3.3);for(let[e,t]of[[.3,.86],[.55,.58],[.76,.34]]){let r=new Ma(t,.14,6,16);n.add(r,Tf(i,p+10*e,a,0,Math.PI/2,0),()=>Z(X.gold,[1.6,1.25,.55],.6)),r.dispose()}for(let[e,t,n,s,c,l]of[[o+5.3,9,5,2.05,2,4.3],[o+11.6,7.62,5,2,2,4.3],[o+24.9,6.28,3,1.45,1.8,3.9]])for(let o=0;o<n;o++){let u=(o/(n-1)-.5)*s;Gf(r,i+Math.sin(u)*t,e,a+Math.cos(u)*t,c,l,u,1.18)}{let e=o+17.8,t=new Xi(2.45,22);r.add(t,Tf(i,e,-1.3399999999999999,0),(t,n,r)=>{let a=Math.hypot(t-i,n-e)/2.45;return Z([2.9,1.85,.66],[1.35,.5,.12],a*a)}),t.dispose();let s=new Ma(2.58,.23,7,26);n.add(s,Tf(i,e,-1.22),()=>X.gold),s.dispose();let c=new Ma(1.05,.13,6,18);n.add(c,Tf(i,e,-1.2),()=>X.goldDeep),c.dispose();for(let t=0;t<8;t++){let r=t/8*vf;Df(n,i+Math.cos(r)*1.25,e+Math.sin(r)*1.25-.55,-1.22,.17,1.1,.17,()=>X.gold,0,0,r)}Of(n,i,e,-1.15,.46,()=>X.gold,8,6);for(let e of[-1,1]){let t=e*1.05;Gf(r,i+Math.sin(t)*7.28,o+16.4,a+Math.cos(t)*7.28,1.6,3.5,t,1)}}Gf(r,i,o+1.4,.5199999999999996,3.3,5.7,0,.72);for(let t of[-1,1])Df(e,i+t*2.05,o+.8,.37999999999999956,.85,5.9,1,Uf(.5,.25));Df(e,i,o+6.5,.3999999999999996,5.1,.9,1.05,Uf(.5,.25));for(let t=0;t<4;t++)Df(e,i,o+.15-t*.2,1.6199999999999997+t*.72,5.8+t*.75,.34,1.15,(e,t,n)=>Z(X.stoneMid,X.stoneWarm,.45+.2*_f(e*2+n)))}Jf(e,t,n,r,-19.5,1.2,4.4,17.5,9.6,{baseY:o,warm:.26,windowRows:3,windowCount:4,windowPhase:.05,roofStops:[X.roofCobalt,X.roofMid,X.roofTip],finialH:3}),Jf(e,t,n,r,20.8,-2.2,4.7,18.5,9.8,{baseY:o,warm:.34,windowRows:3,windowCount:4,windowPhase:-.05,roofStops:[X.roofTeal,X.roofMid,X.roofTip],finialH:3.1}),Jf(e,t,n,r,27.6,-9.4,3.15,23.5,8.8,{baseY:o,warm:.32,windowRows:4,windowCount:3,windowPhase:0,roofStops:[X.roofCobalt,X.roofMid,X.roofTip],finialH:2.8}),Jf(e,t,n,r,-28.5,-9.8,3.35,20.5,9.2,{baseY:o,warm:.2,windowRows:4,windowCount:3,roofStops:[X.roofIndigo,X.roofMid,X.roofTip],finialH:2.8}),Jf(e,t,n,r,15.2,-17.8,3.8,16,9.4,{baseY:o,warm:.32,windowRows:2,windowCount:3,roofStops:[X.roofCobalt,X.roofMid,X.roofTip],finialH:2.6}),Jf(e,t,n,r,-14.5,-19.2,3.6,13.5,8.8,{baseY:o,warm:.18,windowRows:2,windowCount:3,roofStops:[X.roofIndigo,X.roofMid,X.roofTip],finialH:2.6}),Jf(e,t,n,r,-10.6,-9.6,2.95,20,7.8,{baseY:o,warm:.22,windowRows:3,windowCount:2,roofStops:[X.roofTeal,X.roofMid,X.roofTip],finialH:2.4}),Jf(e,t,n,r,-6.4,1,2.55,15,7,{baseY:o,warm:.28,windowRows:2,windowCount:2,roofStops:[X.roofCobalt,X.roofMid,X.roofTip],finialH:2.2});{let i=.8,a=18.8,s=Uf(.58,.3);Df(e,i,o-.5,a,9.8,8.6,4.4,s),Df(e,i,o+8.1,a,10.6,.6,5,(e,t,n)=>Z(X.stoneWarm,X.stoneLight,.55));for(let t=0;t<5;t++)Df(e,-3.4000000000000004+t*2.1,o+8.7,20.95,1.15,1.3,.7,s),Df(e,-3.4000000000000004+t*2.1,o+8.7,16.650000000000002,1.15,1.3,.7,s);Gf(r,i,o+.3,21.04,3.4,5.5,0,.62);for(let t=0;t<7;t++){let n=t/6*Math.PI;Df(e,i+Math.cos(n)*2.3,o+3.45+Math.sin(n)*2.4-.35,21.12,.88,.9,.8,(e,t)=>Z(X.stoneWarm,X.stoneLight,.5),0,0,n-Math.PI/2)}for(let t of[-1,1])Df(e,i+t*2.35,o,21.12,.92,3.7,.8,(e,t)=>Z(X.stoneWarm,X.stoneLight,.5));for(let e of[-1,1])Of(r,i+e*3.45,o+4.7,21.3,.46,()=>[2.5,1.45,.46],8,6),Af(n,i+e*3.45,21.3,o+5.15,.45,.62,6,()=>X.goldDeep);Jf(e,t,n,r,-4.8,18.9,2.3,11.5,6.4,{baseY:o,warm:.32,windowRows:2,windowCount:2,windowSpread:1.4,roofStops:[X.roofTeal,X.roofMid,X.roofTip],finialH:2,roofSegs:14}),Jf(e,t,n,r,6.4,18.9,2.3,12.5,6.6,{baseY:o,warm:.32,windowRows:2,windowCount:2,windowSpread:1.4,roofStops:[X.roofCobalt,X.roofMid,X.roofTip],finialH:2,roofSegs:14}),Yf(e,-4.3,18.3,-17.6,3.7,o-.4,6.8,2.35,{window:r,weather:.42,warm:.28}),Yf(e,5.9,18.3,12.8,15,o-.4,6.2,2.25,{window:r,weather:.42,warm:.32}),Df(e,13.2,o-.4,14.6,2,7.4,2,Uf(.55,.3),.72),Of(n,13.2,o+7.55,14.6,.62,()=>Z(X.gold,[1.5,1.15,.5],.5),10,8),Af(n,13.2,14.6,o+8,.3,1.2,7,()=>X.gold),Yf(e,-17.2,-1.6,-8.4,-6.4,o-.4,6.4,2.25,{window:r,weather:.4,warm:.26}),Yf(e,9.6,-5,17.6,-2.8,o-.4,6.6,2.25,{window:r,weather:.4,warm:.32}),Yf(e,24.2,-5.3,26.6,-8.2,o-.4,6,2,{window:r,weather:.38,warm:.34,windows:!1}),Yf(e,25.4,-12.4,18.2,-15.8,o-.4,5.8,2,{window:r,weather:.36,warm:.3,windows:!1}),Yf(e,-26.4,-12.6,-18.2,-16.8,o-.4,5.6,2,{window:r,weather:.34,warm:.22,windows:!1}),Yf(e,-11.6,-18,-6.2,-13.8,o-.4,5.6,2,{window:r,weather:.34,warm:.24,windows:!1}),Yf(e,14.6,-15.6,6.4,-13.2,o-.4,5.6,2,{window:r,weather:.34,warm:.3,windows:!1})}{let t=[17.6,20.6,-2.9],n=[7.6,23.2,-6.9],r=[(t[0]+n[0])/2,(t[1]+n[1])/2+3.8,(t[2]+n[2])/2],i=n[0]-t[0],a=n[2]-t[2],o=Math.hypot(i,a),s=Math.atan2(i,a);Df(e,r[0],r[1],r[2],3,.85,o,Uf(.5,.32),s);for(let t of[-1,1])Df(e,r[0]+Math.cos(s)*t*1.35,r[1]+.8,r[2]-Math.sin(s)*t*1.35,.42,1.25,o,(e,t,n)=>Z(X.stoneWarm,X.stoneLight,.5+.2*_f(e*2+n)),s);for(let t of[-.26,.26]){let n=r[0]+Math.sin(s)*o*t,i=r[2]+Math.cos(s)*o*t,a=new Ma(2.5,.34,6,14,Math.PI);e.add(a,Tf(n,r[1]-.2,i,s,0,0,1,1.35,1),(e,t)=>Z(X.stoneMid,X.stoneWarm,.55)),a.dispose()}}Ef(e,-14.2,11.2,o+.3,1.55,1.3,1.5,14,Uf(.4,.3)),Ef(e,-14.2,11.2,o+1.8,1.45,1.25,.45,14,()=>X.stoneWarm);for(let e of[-1,1])Df(i,-14.2+e*1.3,o+2,11.2,.22,2.6,.22,()=>X.wood);Df(i,-14.2,o+4.5,11.2,3.5,.22,1.9,()=>X.woodDark,0,.2);for(let[t,n]of[[-8.8,15.4],[10.8,15],[-16.4,7.6],[8.4,10.6],[-11.2,17.2]])Ef(e,t,n,o+.3,1,1.28,.9,10,()=>Z(X.stoneWarm,X.stoneMid,.4)),kf(a,t,o+1.55,n,1.2,(e,t)=>_f(e*3.1+t*5.2)>.5?X.flowerYellow:X.flowerOrange,0,0,1.1,.75,1.1),kf(a,t+.62,o+1.42,n+.42,.82,()=>X.flowerWhite,0,0,1.1,.75,1.1)}function Zf(){let e=[],t=[],n=[],r=[],i=[],a=[],o=0;function s({x:s,y:c,z:l,w:u,h:d,ry:f=0,phase:p=0,amp:m=1,type:h=`banner`,out:g=0}){let _=h===`pennant`?8:9,v=o,y=a.length;a.push({x:s,y:c,z:l,ry:f,phase:p,amp:m,w:u,h:d,type:h,out:g});for(let r=0;r<=_;r++){let a=r/_;for(let r=0;r<=6;r++){let p=r/6,m=(p-.5)*u,_=-a*d,v=Math.sin(f),b=Math.cos(f),x=Math.cos(f),S=-Math.sin(f),C=s+x*m+v*g,w=c+_,T=l+S*m+b*g;e.push(C,w,T),t.push(1,1,1);let E=h===`pennant`?.5+p*.5:p*.5;n.push(E,1-a),i.push(y,p-.5,a),o++}}for(let e=0;e<_;e++)for(let t=0;t<6;t++){let n=v+e*7+t,i=n+1,a=n+6+1,o=a+1;r.push(n,a,i,i,a,o)}}s({x:-2.6,y:35.2,z:-1.2,w:2.5,h:8.6,ry:0,phase:.3,amp:.9,out:.25}),s({x:3,y:35.2,z:-1.2,w:2.5,h:8.6,ry:0,phase:1.7,amp:.9,out:.25}),s({x:-19.5,y:25.4,z:5.75,w:2.15,h:7.6,ry:.06,phase:2.4,amp:.85,out:.2}),s({x:20.8,y:27.4,z:2.65,w:2.4,h:8.2,ry:-.05,phase:.9,amp:.95,out:.2}),s({x:-4.8,y:20.3,z:21.2,w:1.75,h:5.7,ry:0,phase:3.1,amp:.7,out:.18}),s({x:6.4,y:21,z:21.2,w:1.75,h:5.7,ry:0,phase:1.2,amp:.7,out:.18}),s({x:30.55,y:29.4,z:-7.75,w:1.95,h:7,ry:1.05,phase:2,amp:.9,out:.2}),s({x:.2,y:51,z:-8.6,w:1.55,h:7.8,ry:.15,phase:.5,amp:1.55,type:`pennant`,out:0}),s({x:20.8,y:40.6,z:-2.2,w:1.35,h:6.6,ry:-.1,phase:2.2,amp:1.45,type:`pennant`,out:0}),s({x:27.6,y:44.4,z:-9.4,w:1.25,h:6,ry:.35,phase:4,amp:1.4,type:`pennant`,out:0}),s({x:-19.5,y:35.9,z:1.2,w:1.15,h:5.4,ry:.3,phase:3.3,amp:1.3,type:`pennant`,out:0});let c=new hr;c.setAttribute(`position`,new W(e,3)),c.setAttribute(`color`,new W(t,3)),c.setAttribute(`uv`,new W(n,2)),c.setIndex(r),c.computeVertexNormals(),c.boundingSphere=new sr(new H(0,30,0),80);let l=new Float32Array(e),u=c.attributes.position;function d(e){let t=u.array;for(let n=0;n<o;n++){let r=i[n*3],o=i[n*3+1],s=i[n*3+2],c=a[r],u=Math.sin(c.ry),d=Math.cos(c.ry),f=Math.cos(c.ry),p=-Math.sin(c.ry),m=Math.sin(o*6.4-e*3.3+c.phase+s*1.8)*c.amp*s**1.15,h=Math.sin(o*12-e*5.4+c.phase*1.9+s*4.2)*c.amp*.32*s**1.2,g=Math.sin(o*3-e*2.2+c.phase*.6)*.35*c.amp*s*s,_=m+h*.55+g,v=h*.5,y=Math.abs(m)*.22+h*.18,b=n*3;t[b]=l[b]+u*_+f*v,t[b+1]=l[b+1]+y,t[b+2]=l[b+2]+d*_+p*v}u.needsUpdate=!0,c.computeVertexNormals()}return{geo:c,animate:d,count:a.length}}function Qf(){let e=[[33.2,9,36.2,4.9],[35.6,4.6,39.4,5.8],[37.8,-4.2,42.2,6.6],[39.8,-13.5,44.8,7.2],[41.2,-23,46.6,7.8],[42,-32,47.8,8.4]],t=[],n=[],r=[];function i(t){let n=t*(e.length-1),r=Math.min(e.length-2,Math.floor(n)),i=n-r,a=e[r],o=e[r+1],s=i*i*(3-2*i);return[mu(a[0],o[0],s),mu(a[1],o[1],s),mu(a[2],o[2],s),mu(a[3],o[3],s)]}for(let e=0;e<=22;e++){let r=e/22,[a,o,s,c]=i(r);for(let e=0;e<=4;e++){let i=e/4-.5,l=a+i*c*.92,u=s+i*c*.22,d=o;t.push(l,d,u),n.push(i+.5,r)}}for(let e=0;e<22;e++)for(let t=0;t<4;t++){let n=e*5+t,i=n+1,a=n+4+1,o=a+1;r.push(n,a,i,i,a,o)}let a=new hr;a.setAttribute(`position`,new W(t,3)),a.setAttribute(`uv`,new W(n,2)),a.setIndex(r),a.boundingSphere=new sr(new H(39,-12,43),44);let o=new Ha({uniforms:{uTime:{value:0}},transparent:!0,depthWrite:!1,depthTest:!0,side:2,fog:!1,toneMapped:!1,vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      precision highp float;
      uniform float uTime;
      varying vec2 vUv;
      float hash12(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
      float vnoise2(vec2 p) {
        vec2 i = floor(p), f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        return mix(mix(hash12(i), hash12(i + vec2(1,0)), u.x), mix(hash12(i + vec2(0,1)), hash12(i + vec2(1,1)), u.x), u.y);
      }
      void main() {
        float flow = vUv.y;
        // Multiple falling streaks at different speeds.
        float s1 = vnoise2(vec2(vUv.x * 7.0, vUv.y * 9.0 - uTime * 2.6));
        float s2 = vnoise2(vec2(vUv.x * 15.0 + 3.0, vUv.y * 17.0 - uTime * 4.1));
        float s3 = vnoise2(vec2(vUv.x * 3.0 - 2.0, vUv.y * 4.0 - uTime * 1.4));
        float streak = s1 * 0.5 + s2 * 0.3 + s3 * 0.35;
        float body = smoothstep(0.32, 0.78, streak);
        // Soft edges + top/bottom fades.
        float edge = 1.0 - smoothstep(0.34, 0.5, abs(vUv.x - 0.5));
        float topFade = smoothstep(0.0, 0.06, flow);
        float botFade = 1.0 - smoothstep(0.83, 1.0, flow);
        // Turquoise-white water, brighter core, more spray toward the bottom.
        vec3 col = mix(vec3(0.58, 0.96, 1.16), vec3(1.55, 1.95, 2.1), body + flow * 0.28);
        float alpha = edge * topFade * botFade * (0.5 + 0.52 * body) * (0.78 + 0.22 * flow);
        gl_FragColor = vec4(col, clamp(alpha, 0.0, 1.0));
      }
    `}),s=new G(a,o);return s.name=`CastleWaterfall`,s.frustumCulled=!1,s.renderOrder=7,{mesh:s,mat:o}}function $f(){let e=[],t=[1,.93,.82],n=[1.08,.98,.84],r=[.8,.84,.97],i=[[-52,-30,10,44,21,.64,.2,3.2,r],[-32,-36,28,48,22,.72,1.1,3.6,t],[-6,-39,27,50,21,.68,2.3,3,t],[20,-37,31,48,21,.72,3.4,3.3,n],[46,-32,23,44,20,.66,4.2,3.8,n],[58,-18,-1,42,21,.62,5.1,3.2,t],[45,-29,-25,46,21,.64,.7,3,r],[10,-38,-31,52,23,.68,1.8,3.4,r],[-29,-33,-29,48,22,.66,2.8,3.1,r],[-57,-21,-12,44,21,.62,3.9,3.5,r],[-53,-19,22,34,16,.46,4.6,2.8,t],[50,-17,23,32,15,.48,5.5,2.6,n],[58,-14,8,38,18,.52,.4,3,t],[-58,-15,2,40,19,.54,1.5,2.9,t],[32,-41,39,25,13,.62,6.8,2.2,[.97,.96,.97]],[-37,-41,21,27,13,.56,7.6,2.4,t],[8,-43,37,29,14,.56,8.4,2.2,n]];for(let[t,n,r,a,o,s,c,l,u]of i)e.push({x:t,y:n,z:r,w:a,h:o,a:s,seed:c*3.17+t*.11,phase:c,drift:l,tint:u});for(let[t,n,r,i,a,o,s,c,l]of[[41,-33,47,27,16,.84,6.2,1.7,[.95,.99,1.04]],[45.5,-35,51,23,14,.74,7.4,2,[.9,.94,1.02]],[37,-35,51,25,15,.7,8.1,1.8,[.92,.96,1.02]],[49,-30,42,19,12,.62,9,1.6,[1,1,1.03]]])e.push({x:t,y:n,z:r,w:i,h:a,a:o,seed:s*2.31+r*.13,phase:s,drift:c,tint:l});e.sort((e,t)=>e.z-t.z);let a=e.length,o=[-.5,-.5,.5,-.5,.5,.5,-.5,.5],s=new Float32Array(a*4*3),c=new Float32Array(a*4*3),l=new Float32Array(a*4*2),u=new Float32Array(a*4*4),d=new Float32Array(a*4*3),f=[];for(let t=0;t<a;t++){let n=e[t];for(let e=0;e<4;e++){let r=t*4+e;s[r*3]=o[e*2],s[r*3+1]=o[e*2+1],s[r*3+2]=0,c[r*3]=n.x,c[r*3+1]=n.y,c[r*3+2]=n.z,l[r*2]=n.w,l[r*2+1]=n.h,u[r*4]=n.a,u[r*4+1]=n.seed,u[r*4+2]=n.phase,u[r*4+3]=n.drift,d[r*3]=n.tint[0],d[r*3+1]=n.tint[1],d[r*3+2]=n.tint[2]}let r=t*4;f.push(r,r+1,r+2,r,r+2,r+3)}let p=new hr;p.setAttribute(`position`,new tr(s,3)),p.setAttribute(`aCenter`,new tr(c,3)),p.setAttribute(`aSize`,new tr(l,2)),p.setAttribute(`aData`,new tr(u,4)),p.setAttribute(`aTint`,new tr(d,3)),p.setIndex(f),p.boundingSphere=new sr(new H(0,-15,8),110);let m=new Ha({uniforms:{uTime:{value:0}},transparent:!0,depthWrite:!1,depthTest:!0,fog:!1,toneMapped:!1,vertexShader:`
      attribute vec3 aCenter;
      attribute vec2 aSize;
      attribute vec4 aData;
      attribute vec3 aTint;
      uniform float uTime;
      varying vec2 vUv;
      varying vec3 vTint;
      varying float vAlpha;
      varying float vSeed;
      void main() {
        vUv = position.xy + 0.5;
        vTint = aTint;
        vAlpha = aData.x;
        vSeed = aData.y;
        vec3 c = aCenter;
        c.x += sin(uTime * 0.13 + aData.z) * aData.w;
        c.z += cos(uTime * 0.11 + aData.z * 1.7) * aData.w * 0.7;
        c.y += sin(uTime * 0.19 + aData.z * 2.3) * aData.w * 0.32;
        vec4 mv = viewMatrix * modelMatrix * vec4(c, 1.0);
        float sc = 1.0 + 0.05 * sin(uTime * 0.17 + aData.z * 1.3);
        mv.xy += position.xy * aSize * sc;
        gl_Position = projectionMatrix * mv;
      }
    `,fragmentShader:`
      precision highp float;
      uniform float uTime;
      varying vec2 vUv;
      varying vec3 vTint;
      varying float vAlpha;
      varying float vSeed;
      float hash12(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
      float vnoise2(vec2 p) {
        vec2 i = floor(p), f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        return mix(mix(hash12(i), hash12(i + vec2(1,0)), u.x), mix(hash12(i + vec2(0,1)), hash12(i + vec2(1,1)), u.x), u.y);
      }
      float fbm(vec2 p) {
        float s = 0.0, a = 0.5, n = 0.0;
        for (int i = 0; i < 3; i++) { s += a * vnoise2(p); n += a; p = p * 2.03 + vec2(13.1, 7.7); a *= 0.5; }
        return s / n;
      }
      void main() {
        vec2 p = (vUv - 0.5) * vec2(1.0, 1.46);
        float d = length(p);
        float n = fbm(vUv * vec2(3.0, 2.2) + vSeed * 13.1);
        float n2 = fbm(vUv * vec2(7.5, 5.0) + vSeed * 5.7 + 4.2);
        float lobes = abs(n - 0.5) * 0.55;
        float shape = smoothstep(0.56 + (n - 0.5) * 0.42 - lobes * 0.3, 0.08, d + (n2 - 0.5) * 0.2);
        float alpha = shape * vAlpha;
        if (alpha < 0.006) discard;
        // Warm cream tops, cool blue-violet undersides; brighter toward the sun (right).
        float shade = smoothstep(0.80, 0.14, vUv.y + (n - 0.5) * 0.5);
        vec3 lit = vec3(1.46, 1.35, 1.15);
        vec3 dusky = vec3(0.44, 0.5, 0.76);
        vec3 col = mix(lit, dusky, shade * 0.8) * vTint;
        col *= 0.74 + 0.48 * smoothstep(0.15, 0.9, vUv.x);
        gl_FragColor = vec4(col, alpha);
      }
    `}),h=new G(p,m);return h.name=`CastlePuffs`,h.frustumCulled=!1,h.renderOrder=8,{mesh:h,mat:m}}function ep(){let e=[[29,32,.34,.3,1.05],[33,35,.31,1.7,1],[26,38,.37,2.9,.92],[36,29,.29,4.1,1.08],[31,41,.33,5.2,.9],[38,33,.27,.9,.96]],t=[],n=[],r=[],i=[],a=0;for(let[o,s,c,l,u]of e){for(let[e,i,a]of[[0,0,.55],[-1,0,.05],[-.16,0,-.42],[1,0,.05],[.16,0,-.42]])t.push(e,i,a),n.push(o,s,c,l),r.push(u);i.push(a,a+1,a+2,a,a+4,a+3),a+=5}let o=new hr;o.setAttribute(`position`,new W(t,3)),o.setAttribute(`aBase`,new W(n,4)),o.setAttribute(`aSize`,new W(r,1)),o.setIndex(i),o.boundingSphere=new sr(new H(0,36,0),90);let s=new Ha({uniforms:{uTime:{value:0}},side:2,fog:!1,toneMapped:!1,vertexShader:`
      attribute vec4 aBase;
      attribute float aSize;
      uniform float uTime;
      varying float vShade;
      void main() {
        float ang = aBase.w + uTime * aBase.z;
        float r = aBase.x + sin(uTime * 0.31 + aBase.w * 2.0) * 2.2;
        vec3 center = vec3(3.0 + cos(ang) * r, aBase.y + sin(uTime * 0.55 + aBase.w * 3.1) * 1.8, -2.0 + sin(ang) * r * 0.8);
        vec3 T = vec3(-sin(ang), 0.0, cos(ang));
        vec3 R = vec3(cos(ang), 0.0, sin(ang));
        float flap = sin(uTime * 7.5 + aBase.w * 6.0);
        vec3 p = center + R * position.x * aSize + T * position.z * aSize + vec3(0.0, position.y * aSize + flap * abs(position.x) * 0.55 * aSize, 0.0);
        vShade = 0.82 + 0.3 * abs(position.x);
        gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
      }
    `,fragmentShader:`
      precision highp float;
      varying float vShade;
      void main() {
        gl_FragColor = vec4(vec3(1.38, 1.16, 0.86) * vShade, 1.0);
      }
    `}),c=new G(o,s);return c.name=`CastleBirds`,c.frustumCulled=!1,c.renderOrder=5,{mesh:c,mat:s}}function tp(e){let t=new Da(1,0),n=t.attributes.position;for(let e=0;e<n.count;e++){let t=n.getX(e),r=n.getY(e),i=n.getZ(e),a=.72+.64*_f(t*3.1+r*5.7+i*7.3+1.7),o=.78+.5*(fu(t*2.3+1,i*2.1+r*1.8,2,31)*.5+.5);n.setXYZ(e,t*a*o,r*a*o*.82,i*a*o)}t.computeVertexNormals();let r=new bf;r.add(t,null,(e,t,n)=>{let r=J(t*.55+.5,0,1),i=Z(X.rockUmber,X.rockOchre,Y(.1,.72,r));return i=Z(i,X.rockPale,Y(.6,.9,r+.22*_f(e*3.1+n*4.2))*.55),i=Z(i,X.rockDeep,Y(.36,0,r)*.6),i=Z(i,X.rockMoss,Y(.72,.95,r)*.35)});let i=r.build();t.dispose();let a=new gi(i,e,9);a.name=`CastleOrbitRocks`,a.frustumCulled=!1,a.castShadow=!1,a.receiveShadow=!1;let o=[[69,.45,.045,5,2.6,.4,[1,1.3,.8]],[75,1.15,-.04,-17,3,1.2,[.8,1,1.35]],[65,2.05,.055,15,2.1,.7,[1.25,.8,.9]],[79,2.85,-.035,-9,2.9,.2,[.9,1.25,.95]],[71,3.65,.05,23,1.9,1.5,[1.1,.9,1.2]],[77,4.45,-.05,-23,2.7,.9,[.85,1.35,.9]],[90,5.25,.035,11,2.6,.5,[1.15,1,.8]],[67,5.85,.06,-7,1.7,2,[.9,.85,1.3]],[81,.08,-.045,29,2.2,.8,[1,1.15,.85]]],s=new fn;function c(e){for(let t=0;t<9;t++){let[n,r,i,c,l,u,d]=o[t],f=r+e*i;s.position.set(Math.cos(f)*n,c+Math.sin(e*.23+r*2)*2.4,Math.sin(f)*n*.86+4),s.rotation.set(u+e*i*1.4,f*1.3+e*.17,u*.7+e*i*.9),s.scale.set(l*d[0],l*d[1]*.86,l*d[2]),s.updateMatrix(),a.setMatrixAt(t,s.matrix)}a.instanceMatrix.needsUpdate=!0}return{mesh:a,update:c,count:9}}function np(e){let t={...ff},n={quality:2,elapsed:0,snapped:!1,anchor:new H,yaw:0,target:new H,targetYaw:0},r=new pn;r.name=`FloatingCastle`,e.add(r);let i=new pn;i.name=`FloatingCastleInner`,r.add(i);let a=Nf(),o={rock:new bf,grass:new bf,stone:new bf,roof:new bf,gold:new bf,wood:new bf,canopy:new bf,flower:new bf,window:new bf,water:null};Lf(o.rock,o.wood,o.canopy),Bf(o.grass,o.stone,o.canopy,o.flower,o.wood),Xf(o.stone,o.roof,o.gold,o.window,o.wood,o.flower),Hf(o.canopy,o.wood,o.flower,o.window,12.8,8.2);{let e=(e,t,n)=>Z([.025,.12,.16],[.1,.3,.36],fu(e*.3+2,n*.3-1,2,47)*.5+.5);o.water=new bf;let t=new Xi(1,22);t.rotateX(-Math.PI/2),o.water.add(t,Tf(27.4,10.42,28.4,.45,0,0,5.4,1,4),e),t.dispose();let n=new ka(2.1,6.4,1,1);n.rotateX(-Math.PI/2),o.water.add(n,Tf(30.8,10.12,31.9,-.72,.09,0,1,1,1),e),n.dispose();for(let e=0;e<9;e++){let t=e/9*vf+.2,n=27.4+Math.cos(t)*5.5*Math.cos(.45)-Math.sin(t)*4.1*Math.sin(.45),r=28.4+Math.cos(t)*5.5*Math.sin(.45)+Math.sin(t)*4.1*Math.cos(.45);if(t>2.2&&t<3.9)continue;let i=.7+_f(e*3.3)*.6;kf(o.rock,n,10.32,r,i,(e,t,n)=>If(e,8+t,n),0,t,1.25,.75,1.05)}}let s={};function c(e,t,n,r=0,a={}){if(t.vertexCount===0)return null;let o=new G(t.build({recomputeNormals:!!a.recomputeNormals}),n);return o.name=e,o.frustumCulled=!1,o.castShadow=!1,o.receiveShadow=!1,o.renderOrder=r,i.add(o),s[e]=o,o}c(`CastleRock`,o.rock,a.rockMat),c(`CastleGrass`,o.grass,a.grassMat),c(`CastleStone`,o.stone,a.stoneMat),c(`CastleWood`,o.wood,a.woodMat),c(`CastleCanopy`,o.canopy,a.canopyMat),c(`CastleFlowers`,o.flower,a.flowerMat),c(`CastleRoofs`,o.roof,a.roofMat),c(`CastleGold`,o.gold,a.goldMat),c(`CastleWater`,o.water,a.waterMat),c(`CastleWindows`,o.window,a.windowMat);let l=Zf(),u=new G(l.geo,a.bannerMat);u.name=`CastleBanners`,u.frustumCulled=!1,u.castShadow=!1,u.renderOrder=4,i.add(u);let d=Qf();i.add(d.mesh);let f=$f();i.add(f.mesh);let p=ep();i.add(p.mesh);let m=tp(a.orbitRockMat);i.add(m.mesh),new H;function h(e){let r=e||{x:11.8,y:10.9,z:0},i=r.z-t.ahead,a=Lu(i,t.lateral);Iu(i),n.target.set(a.x,Mu(i)+t.anchorY,a.z);let o=r.x-n.target.x,s=r.z-n.target.z;n.targetYaw=Math.atan2(o,s)+t.yawOffset}function g(e,t){h(e||{x:11.8,y:10.9,z:0}),n.anchor.copy(n.target),n.yaw=n.targetYaw,n.snapped=!0,_(0)}function _(e){let a=Math.sin(e*t.bobSpeed)*t.bobAmp+Math.sin(e*t.bobSpeed*1.73+1.3)*t.bobAmp*.32;r.position.set(n.anchor.x,n.anchor.y+a*.35,n.anchor.z),r.rotation.y=n.yaw,i.position.y=a*.65,i.rotation.z=Math.sin(e*.23)*.007,i.rotation.x=Math.sin(e*.19+.7)*.005,r.updateMatrixWorld(!0)}function v(e,r,i,a){let o=typeof r==`number`?r:n.elapsed+(e||0);n.elapsed=o;let s=i||{x:11.8,y:10.9,z:0};if(h(s),!n.snapped)g(s,a);else{Math.hypot(n.target.x-n.anchor.x,n.target.z-n.anchor.z)>140&&(n.anchor.copy(n.target),n.yaw=n.targetYaw);let r=J(e||0,0,.1);n.anchor.x=hu(n.anchor.x,n.target.x,t.followLambda,r),n.anchor.y=hu(n.anchor.y,n.target.y,t.heightLambda,r),n.anchor.z=hu(n.anchor.z,n.target.z,t.followLambda,r);let i=gu(n.targetYaw-n.yaw);n.yaw=gu(n.yaw+i*(1-Math.exp(-t.yawLambda*r)))}_(o),d.mat.uniforms.uTime.value=o,f.mat.uniforms.uTime.value=o,p.mat.uniforms.uTime.value=o,l.animate(o),m.update(o)}function y(e){n.quality=Math.max(0,Math.min(2,Math.round(e??2))),m.mesh.count=n.quality===0?6:n.quality===1?8:m.count,s.CastleFlowers&&(s.CastleFlowers.visible=n.quality!==0)}function b(e={}){return Object.assign(t,e),e.snap&&(n.snapped=!1),t}function x(e=new H){let t=Math.cos(n.yaw),r=Math.sin(n.yaw);return e.set(n.anchor.x+2*t+4*r,n.anchor.y+26+i.position.y,n.anchor.z-2*r+4*t),e}function S(){let e=0,t=0;return i.traverse(n=>{if(n.isMesh){let r=n.geometry;e+=(r.index?r.index.count:r.attributes.position.count)/3,t+=r.attributes.position.count}}),{tris:Math.round(e),verts:t,drawCalls:i.children.filter(e=>e.isMesh).length}}return g({x:11.8,y:10.9,z:0},-.1),y(n.quality),{group:r,inner:i,update:v,setQuality:y,setLayout:b,getFocusPoint:x,getStats:S,config:t,get anchor(){return n.anchor},dispose(){e.remove(r),i.traverse(e=>{e.isMesh&&e.geometry.dispose()}),Object.values(a).forEach(e=>e.dispose()),d.mat.dispose(),f.mat.dispose(),p.mat.dispose()}}}var rp=26,ip={0:{res:28,radius:4},1:{res:36,radius:4},2:{res:44,radius:4}},ap=new Float32Array(256);for(let e=0;e<256;e++){let t=e/255;ap[e]=t<=.04045?t/12.92:((t+.055)/1.055)**2.4}var op={deepGreen:[48,100,42],lushGreen:[88,150,52],freshGreen:[116,170,58],warmGreen:[152,180,68],goldenOlive:[184,172,78],dryGold:[203,178,92],hollowDark:[38,82,46],ridgeLight:[152,184,76],soilDark:[110,82,52],soilMid:[148,112,70],soilLight:[184,148,96],rockLight:[136,126,106],rockDark:[102,96,84],wildWhite:[238,232,206],wildGold:[246,214,110],wildViolet:[190,172,230]};function sp(e){return function(){e|=0,e=e+0x6d2b79f5|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function cp(e,t,n,r,i,a=0,o=0){let s=e*n+a,c=t*r+o,l=Math.floor(s),u=Math.floor(c),d=s-l,f=c-u;d=d*d*(3-2*d),f=f*f*(3-2*f);let p=(l%n+n)%n,m=(p+1)%n,h=(u%r+r)%r,g=(h+1)%r,_=q(p,h,i),v=q(m,h,i),y=q(p,g,i),b=q(m,g,i);return _+(v-_)*d+(y-_)*f+(_-v-y+b)*d*f}function lp(e,t,n,r,i,a){let o=0,s=.5,c=0,l=n,u=r;for(let n=0;n<i;n++)o+=cp(e,t,l,u,a+n*31,n*5.3,n*2.7)*s,c+=s,s*=.5,l*=2,u*=2;return o/c}function up(){let t=new Uint8Array(1048576),n=sp(9182),r=document.createElement(`canvas`);r.width=512,r.height=512;let i=r.getContext(`2d`);i.fillStyle=`rgb(122,122,122)`,i.fillRect(0,0,512,512);for(let e=0;e<90;e++){let e=n()*512,t=n()*512,r=22+n()*62,a=n()<.52?86:158;for(let n of[-512,0,512])for(let o of[-512,0,512]){if(e+n+r<0||e+n-r>512||t+o+r<0||t+o-r>512)continue;let s=i.createRadialGradient(e+n,t+o,0,e+n,t+o,r);s.addColorStop(0,`rgba(${a},${a},${a},0.34)`),s.addColorStop(1,`rgba(${a},${a},${a},0)`),i.fillStyle=s,i.beginPath(),i.arc(e+n,t+o,r,0,_u),i.fill()}}for(let e=0;e<8600;e++){let e=n()*512,t=n()*512,r;r=n()<.84?-Math.PI*.5+(n()-.5)*1.25:n()*_u;let a=5+n()*17,o=.65+n()*1.5,s=n(),c,l;s<.5?(c=34+n()*66,l=.26+n()*.34):(c=158+n()*92,l=.24+n()*.38);let u=e+Math.cos(r)*a,d=t+Math.sin(r)*a;i.strokeStyle=`rgba(${c|0},${c|0},${c|0},${l.toFixed(2)})`,i.lineWidth=o,i.lineCap=`round`;let f=e<26||e>486||u<26||u>486?[-512,0,512]:[0],p=t<26||t>486||d<26||d>486?[-512,0,512]:[0];for(let n of f)for(let r of p)i.beginPath(),i.moveTo(e+n,t+r),i.lineTo(u+n,d+r),i.stroke()}for(let e=0;e<240;e++){let e=n()*512,t=n()*512,r=.8+n()*1.3,a=206+n()*42;for(let n of[-512,0,512])for(let o of[-512,0,512])i.fillStyle=`rgba(${a|0},${a|0},${a|0},0.55)`,i.beginPath(),i.arc(e+n,t+o,r,0,_u),i.fill()}let a=i.getImageData(0,0,512,512).data;for(let e=0;e<512;e++){let n=e/512;for(let r=0;r<512;r++){let i=r/512,o=(e*512+r)*4,s=Y(.26,.76,lp(i,n,9,9,3,61)),c=J(Y(.28,.76,lp(i,n,3,3,3,71))+(q(r,e,97)-.5)*.1,0,1);t[o]=a[o],t[o+1]=s*255|0,t[o+2]=c*255|0,t[o+3]=0}}for(let e=0;e<21;e++)for(let n=0;n<21;n++){let r=lp((n+.5)/21,(e+.5)/21,4,4,2,131);if(q(n,e,151)>.1+.5*r)continue;let i=1+(q(n,e,163)*3|0);for(let r=0;r<i;r++){let i=(n+q(n*7+r,e*3+r,173))/21*512,a=(e+q(n*5+r,e*11+r,181))/21*512,o=.95+q(n+r,e-r,191)*1.25,s=Math.ceil(o+1);for(let e=-s;e<=s;e++)for(let n=-s;n<=s;n++){let r=(n*n+e*e)/(o*o);if(r>=1)continue;let s=((Math.round(i)+n)%512+512)%512,c=(((Math.round(a)+e)%512+512)%512*512+s)*4+3;t[c]=Math.min(255,t[c]+(1-r)*255)}}}let s=new si(t,512,512,w,l);return s.wrapS=e,s.wrapT=e,s.magFilter=o,s.minFilter=c,s.generateMipmaps=!0,s.anisotropy=8,s.colorSpace=``,s.needsUpdate=!0,s}function dp(e){let t=e+1,n=t*t,r=e*e*6,i=new Float32Array(n*3),a=new Float32Array(n*3),o=new Float32Array(n*4),s=new Uint16Array(r),c=0;for(let n=0;n<e;n++)for(let r=0;r<e;r++){let e=n*t+r,i=e+1,a=e+t,o=a+1;s[c++]=e,s[c++]=a,s[c++]=i,s[c++]=i,s[c++]=a,s[c++]=o}let l=new hr;return l.setAttribute(`position`,new tr(i,3)),l.setAttribute(`normal`,new tr(a,3)),l.setAttribute(`color`,new tr(o,4)),l.setIndex(new tr(s,1)),l.boundingSphere=new sr(new H,80),{geo:l,pos:i,nrm:a,col:o,res:e}}var fp=null;function pp(e,t,n){let r=e.res,i=90/r,a=t*90-45,o=n*90-45,s=r+5,c=fp;c&&c.length===s*s||(c=new Float32Array(s*s),fp=c);for(let e=-2;e<=r+2;e++){let t=o+e*i,n=(e+2)*s;for(let e=-2;e<=r+2;e++)c[n+e+2]=Vu(a+e*i,t)}let{pos:l,nrm:u,col:d}=e,f=1/(2*i),p=1/(4*i*i),m=0,h=0,g=1e9,_=-1e9;for(let e=0;e<=r;e++){let t=o+e*i,n=(e+2)*s;for(let e=0;e<=r;e++){let r=a+e*i,o=c[n+e+2];o<g&&(g=o),o>_&&(_=o);let v=(c[n+e+3]-c[n+e+1])*f,y=(c[n+s+e+2]-c[n-s+e+2])*f,b=-v,x=-y,S=1/Math.sqrt(b*b+1+x*x),C=S;u[m]=b*S,u[m+1]=C,u[m+2]=x*S;let w=(c[n+e+4]+c[n+e]+c[n+2*s+e+2]+c[n-2*s+e+2]-4*o)*p,T=Fu(r,t),E=Wu(r,t),D=1-C,O=fu(r*.024+3.1,t*.024-7.3,3,401),k=fu(r*.0115+50,t*.0115-20,3,409),A=fu(r*.085+13,t*.085+4,2,419),ee=fu(r*.045-11,t*.045+17,2,431),j=fu(r*.11+5,t*.11-9,2,433),M=Y(-.45,.5,O),N=op.deepGreen[0]+(op.lushGreen[0]-op.deepGreen[0])*M,P=op.deepGreen[1]+(op.lushGreen[1]-op.deepGreen[1])*M,F=op.deepGreen[2]+(op.lushGreen[2]-op.deepGreen[2])*M,I=Y(0,.8,A*.6+O*.5);N+=(op.freshGreen[0]-N)*I*.55,P+=(op.freshGreen[1]-P)*I*.55,F+=(op.freshGreen[2]-F)*I*.55;let te=Y(.06,.78,k*.72+A*.16+E*.42+.12)*.72,ne=op.warmGreen[0]+(op.goldenOlive[0]-op.warmGreen[0])*Y(.15,.9,E),re=op.warmGreen[1]+(op.goldenOlive[1]-op.warmGreen[1])*Y(.15,.9,E),ie=op.warmGreen[2]+(op.goldenOlive[2]-op.warmGreen[2])*Y(.15,.9,E);N+=(ne-N)*te,P+=(re-P)*te,F+=(ie-F)*te;let ae=J(ee*.5+.5,0,1);N*=.94+.12*ae,P*=.97+.06*ae,F*=1.02-.1*ae;let oe=J(w*8.2+k*.2,-1,1);if(oe>0){let e=oe*.58;N+=(op.hollowDark[0]-N)*e,P+=(op.hollowDark[1]-P)*e,F+=(op.hollowDark[2]-F)*e}else{let e=-oe*.36;N+=(op.ridgeLight[0]-N)*e,P+=(op.ridgeLight[1]-P)*e,F+=(op.ridgeLight[2]-F)*e}let L=Y(.105,.27,D+A*.02);if(L>.001){let e=op.rockDark[0]+(op.rockLight[0]-op.rockDark[0])*(A*.5+.5),t=op.rockDark[1]+(op.rockLight[1]-op.rockDark[1])*(A*.5+.5),n=op.rockDark[2]+(op.rockLight[2]-op.rockDark[2])*(A*.5+.5);N+=(e-N)*L*.62,P+=(t-P)*L*.62,F+=(n-F)*L*.62}let R=1-Y(2.85,4.7,T+j*.85),se=1;if(R>.001){let e=J(.5+A*.55+k*.25,0,1),t=op.soilDark[0]+(op.soilMid[0]-op.soilDark[0])*e,n=op.soilDark[1]+(op.soilMid[1]-op.soilDark[1])*e,r=op.soilDark[2]+(op.soilMid[2]-op.soilDark[2])*e,i=J(.5+j*.6,0,1);N+=(t+(op.soilLight[0]-t)*i*.6-N)*R,P+=(n+(op.soilLight[1]-n)*i*.6-P)*R,F+=(r+(op.soilLight[2]-r)*i*.6-F)*R,se=1-R}let ce=Y(3.2,4.6,T)*(1-Y(5,8.5,T))*Y(-.4,.4,A);if(N+=(op.dryGold[0]-N)*ce*.24,P+=(op.dryGold[1]-P)*ce*.24,F+=(op.dryGold[2]-F)*ce*.24,se>.75){let e=Math.floor(r/2.3),n=Math.floor(t/2.3);if(q(e,n,811)>.955){let t=q(e,n,823),r=t<.45?op.wildWhite:t<.8?op.wildGold:op.wildViolet,i=.34*se;N+=(r[0]-N)*i,P+=(r[1]-P)*i,F+=(r[2]-F)*i}}let le=J(u[m]*qu.x+C*qu.y+u[m+2]*qu.z,0,1)*.14*se;N+=26*le,P+=22*le,F+=4*le,d[h]=ap[J(N,0,255)|0],d[h+1]=ap[J(P,0,255)|0],d[h+2]=ap[J(F,0,255)|0],d[h+3]=se,h+=4,l[m]=r,l[m+1]=o,l[m+2]=t,m+=3}}e.geo.attributes.position.needsUpdate=!0,e.geo.attributes.normal.needsUpdate=!0,e.geo.attributes.color.needsUpdate=!0;let v=(g+_)*.5;e.geo.boundingSphere.center.set(t*90,v,n*90),e.geo.boundingSphere.radius=Math.hypot(45,(_-g)*.5,45)+1.5}function mp(e){let t=new pn;t.name=`terrain`,e.add(t);let n=up(),r=new Wa({vertexColors:!0,roughness:.96,metalness:0,color:0xffffff,dithering:!0});r.onBeforeCompile=e=>{e.uniforms.uDetail={value:n},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vWPosT;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
	vWPosT = ( modelMatrix * vec4( transformed, 1.0 ) ).xyz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform sampler2D uDetail;
varying vec3 vWPosT;`).replace(`#include <color_fragment>`,`#include <color_fragment>
	{
		vec3 tw = vWPosT;
		vec4 dA = texture2D( uDetail, tw.xz * 0.1720 );
		vec2 ub = vec2( tw.x * 0.86 - tw.z * 0.5, tw.x * 0.5 + tw.z * 0.86 ) * 0.0500 + vec2( 0.31, 0.57 );
		vec4 dB = texture2D( uDetail, ub );
		float grassMask = vColor.a;
		float stroke = dA.r * 0.7 + dB.r * 0.3;
		float clump = dB.g;
		float tone = dB.b * 0.62 + dA.b * 0.38;
		float bright = ( 0.72 + 0.56 * stroke ) * ( 0.88 + 0.24 * clump );
		bright = mix( 1.0, bright, 0.25 + 0.75 * grassMask );
		vec3 hueMul = mix( vec3( 0.94, 1.0, 0.94 ), vec3( 1.12, 1.05, 0.82 ), tone );
		hueMul = mix( vec3( 1.0 ), hueMul, 0.3 + 0.7 * grassMask );
		diffuseColor.rgb *= bright * hueMul;
		float camDist = length( vWPosT - cameraPosition );
		float nearF = 1.0 - smoothstep( 20.0, 50.0, camDist );
		float speck = dA.a * grassMask * nearF;
		vec3 speckCol = mix( vec3( 1.0, 0.95, 0.8 ), vec3( 1.0, 0.82, 0.34 ), smoothstep( 0.42, 0.68, dB.b ) );
		diffuseColor.rgb = mix( diffuseColor.rgb, diffuseColor.rgb * 0.35 + speckCol * 0.8, speck * 0.85 );
	}`)},r.customProgramCacheKey=()=>`sunward-terrain-v1`;let i=new Map,a=new Map,o=[],s=ip[2],c=``,l=new H(11.8,10.9,0),u=!0,d=0;function f(e){let t=i.get(e);return t||(t=[],i.set(e,t)),t.pop()||dp(e)}function p(e,t){let n=i.get(e);n||(n=[],i.set(e,n)),n.length<100&&n.push(t)}function m(e,n){let i=e+`,`+n;if(a.has(i))return;let o=f(s.res);pp(o,e,n);let c=new G(o.geo,r);c.receiveShadow=!0,c.castShadow=!1,c.matrixAutoUpdate=!1,c.frustumCulled=!0,c.name=`terrain-chunk`,t.add(c),a.set(i,{mesh:c,slot:o,cx:e,cz:n,res:s.res})}function h(e){let n=a.get(e);n&&(t.remove(n.mesh),p(n.res,n.slot),a.delete(e))}function g(){for(let e of[...a.keys()])h(e);o=[],c=``}function _(e,t,n){let r=s.radius,i=Math.round(e/90),l=Math.round((t-rp)/90),u=i+`|`+l;if(u!==c){c=u;for(let[e,t]of a){let n=t.cx-i,a=t.cz-l;Math.max(Math.abs(n),Math.abs(a))>r&&h(e)}let e=[];for(let t=-r;t<=r;t++)for(let n=-r;n<=r;n++){let r=i+n,o=l+t,s=r+`,`+o;a.has(s)||e.push({cx:r,cz:o,d:n*n+t*t,cheb:Math.max(Math.abs(n),Math.abs(t))})}e.sort((e,t)=>e.d-t.d);let t=0;if(n)for(;t<e.length&&e[t].cheb<=1;)m(e[t].cx,e[t].cz),t++;o=e.slice(t)}}function v(e){if(!o.length)return;let t=performance.now(),n=0;for(;o.length&&n<4&&(n===0||performance.now()-t<e);){let e=o.shift();a.has(e.cx+`,`+e.cz)||m(e.cx,e.cz),n++}}function y(e,t){e&&l.set(e.x,e.y??0,e.z);let n=l.x,r=l.z,i=c;_(n,r,u),u?(u=!1,v(5)):v(i===c?d<24?6.5:3.2:3),d++}function b(e){let t=ip[e]||ip[2];t!==s&&(s=t,g(),i.clear(),u=!0,_(l.x,l.z,!0),v(5))}return{group:t,update:y,setQuality:b,material:r,detailTex:n}}var hp=6.8,gp=11,_p=2,vp=291,yp=150,bp=9,xp=.07;function Sp(e){return function(){e|=0,e=e+0x6d2b79f5|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var Cp=(e,t,n)=>t+(n-t)*e(),wp=(e,t)=>t[e()*t.length|0],Tp=(e,t)=>`rgba(${e[0]},${e[1]},${e[2]},${t})`,Ep={sandLight:[232,204,152],sand:[214,180,124],ochre:[196,156,98],earth:[168,128,80],darkEarth:[134,98,62],deepEarth:[104,74,46],rust:[186,140,92],dust:[255,236,196]},Dp=[[188,168,136],[164,144,112],[142,124,98],[120,104,82],[176,156,122],[102,88,70]],Op=[[96,138,58],[120,158,66],[76,116,50],[148,170,78],[164,166,84],[62,98,44]];function kp(){let n=1024,r=document.createElement(`canvas`);r.width=n,r.height=n;let i=r.getContext(`2d`),a=Sp(20240607),s=e=>{for(let t of[-1024,0,n])e(t)};i.fillStyle=Tp(Ep.sand,1),i.fillRect(0,0,n,n);for(let e=0;e<90;e++){let e=Cp(a,-60,1084),t=Cp(a,0,n),r=Cp(a,70,230),o=Cp(a,60,200),c=wp(a,[Ep.sandLight,Ep.sand,Ep.ochre,Ep.earth,Ep.rust]),l=Cp(a,.16,.4),u=Tp(c,l),d=Tp(c,0);s(n=>{i.save(),i.translate(e,t+n),i.scale(1,o/r);let a=i.createRadialGradient(0,0,0,0,0,r);a.addColorStop(0,u),a.addColorStop(.6,Tp(c,l*.55)),a.addColorStop(1,d),i.fillStyle=a,i.beginPath(),i.arc(0,0,r,0,_u),i.fill(),i.restore()})}for(let e=0;e<950;e++){let t=Cp(a,0,n),r=Cp(a,0,n),o=Cp(a,5,30),c=Cp(a,4,22),l=wp(a,e%3==0?[Ep.darkEarth,Ep.deepEarth,Ep.earth]:[Ep.sandLight,Ep.sand,Ep.dust]),u=Cp(a,.05,.17);s(e=>{i.save(),i.translate(t,r+e),i.scale(1,c/o);let n=i.createRadialGradient(0,0,0,0,0,o);n.addColorStop(0,Tp(l,u)),n.addColorStop(1,Tp(l,0)),i.fillStyle=n,i.beginPath(),i.arc(0,0,o,0,_u),i.fill(),i.restore()})}function l(e,t,r){let i=r/n*_u;return e+15*Math.sin(i*2+t)+8*Math.sin(i*5+t*1.7+.6)+4.5*Math.sin(i*9+t*2.3+1.9)}function u(e,t,n,r,a,o=-40,s=1064){i.strokeStyle=Tp(r,a),i.lineWidth=n,i.lineCap=`round`,i.lineJoin=`round`,i.beginPath();for(let n=o;n<=s;n+=6){let r=l(e,t,n);n===o?i.moveTo(r,n):i.lineTo(r,n)}i.stroke()}let d=[{xc:n*.32,phase:.7},{xc:n*.68,phase:2.4}];for(let e of d)u(e.xc,e.phase,108,Ep.sandLight,.26),u(e.xc+2,e.phase,78,Ep.earth,.42),u(e.xc,e.phase,50,Ep.darkEarth,.58),u(e.xc-3,e.phase,22,Ep.deepEarth,.56),u(e.xc+15,e.phase,5,Ep.sandLight,.32),u(e.xc-17,e.phase,6,Ep.deepEarth,.26);for(let e=0;e<120;e++){let e=a()<.5?d[0]:d[1],t=Cp(a,0,n),r=l(e.xc,e.phase,t)+Cp(a,-36,36),o=Cp(a,18,62),c=Cp(a,12,44),u=wp(a,[Ep.sand,Ep.sandLight,Ep.earth,Ep.dust]),f=Cp(a,.1,.32);s(e=>{i.save(),i.translate(r,t+e),i.scale(1,c/o);let n=i.createRadialGradient(0,0,0,0,0,o);n.addColorStop(0,Tp(u,f)),n.addColorStop(1,Tp(u,0)),i.fillStyle=n,i.beginPath(),i.arc(0,0,o,0,_u),i.fill(),i.restore()})}s(e=>{i.save(),i.translate(n*.5,e);let t=i.createLinearGradient(-150,0,150,0);t.addColorStop(0,Tp(Ep.sandLight,0)),t.addColorStop(.5,Tp(Ep.sandLight,.22)),t.addColorStop(1,Tp(Ep.sandLight,0)),i.fillStyle=t,i.fillRect(-150,0,300,n),i.restore()});function f(e,t,n){let r=6+(a()*3|0),i=[],o=Cp(a,.62,.9);for(let e=0;e<r;e++){let t=e/r*_u+Cp(a,-.18,.18),s=n*Cp(a,.72,1.12);i.push([Math.cos(t)*s,Math.sin(t)*s*o])}return i}function p(e,t,n,r,a){let o=f(e,t,n),c=o.map(([e,t])=>[e+n*.24,t+n*.34]);s(s=>{i.beginPath(),c.forEach(([n,r],a)=>a?i.lineTo(e+n,t+s+r):i.moveTo(e+n,t+s+r)),i.closePath(),i.fillStyle=`rgba(64,46,28,${.26*a})`,i.fill(),i.beginPath(),o.forEach(([n,r],a)=>a?i.lineTo(e+n,t+s+r):i.moveTo(e+n,t+s+r)),i.closePath(),i.fillStyle=Tp(r,a),i.fill(),i.save(),i.clip(),i.beginPath(),i.ellipse(e-n*.26,t+s-n*.32,n*.62,n*.42,-.5,0,_u),i.fillStyle=Tp([255,240,208],.24*a),i.fill(),i.beginPath(),i.ellipse(e+n*.3,t+s+n*.36,n*.8,n*.36,-.2,0,_u),i.fillStyle=`rgba(60,42,24,${.2*a})`,i.fill(),i.restore()})}for(let e=0;e<150;e++){let e=a(),t,r=Cp(a,0,n),i=Cp(a,1.9,6.8);if(e<.34){let e=d[0];t=l(e.xc,e.phase,r)+Cp(a,-46,46)}else if(e<.7){let e=d[1];t=l(e.xc,e.phase,r)+Cp(a,-46,46)}else t=Cp(a,40,984);let o=wp(a,Dp);p(t,r,i,o,Cp(a,.62,.88))}for(let e=0;e<95;e++)p(Cp(a,30,994),Cp(a,0,n),Cp(a,7,13),wp(a,Dp),Cp(a,.68,.9));for(let e=0;e<950;e++){let e=Cp(a,0,n),t,r=a();if(r<.42){let n=d[0];t=l(n.xc,n.phase,e)+Cp(a,-55,55)}else if(r<.84){let n=d[1];t=l(n.xc,n.phase,e)+Cp(a,-55,55)}else t=Cp(a,20,1004);let o=Cp(a,.8,2.4),c=wp(a,Dp);s(n=>{i.fillStyle=Tp(c,Cp(a,.3,.68)),i.beginPath(),i.ellipse(t,e+n,o*Cp(a,.9,1.5),o*Cp(a,.6,1),Cp(a,0,3),0,_u),i.fill()})}for(let e=0;e<38;e++){let e=Cp(a,140,884),t=Cp(a,0,n),r=Cp(a,40,130),o=Cp(a,20,70),c=Cp(a,.1,.26);s(n=>{i.save(),i.translate(e,t+n),i.scale(1,o/r);let a=i.createRadialGradient(0,0,0,0,0,r);a.addColorStop(0,Tp(Ep.dust,c)),a.addColorStop(1,Tp(Ep.dust,0)),i.fillStyle=a,i.beginPath(),i.arc(0,0,r,0,_u),i.fill(),i.restore()})}for(let e=0;e<170;e++){let e=Cp(a,70,954),t=Cp(a,0,n),r=Cp(a,8,24),o=Cp(a,-.8,.8)+(a()<.2?Math.PI*.5:0),c=a()<.5?[176,148,92]:[122,98,58],l=Cp(a,.35,.7);s(n=>{i.strokeStyle=Tp(c,l),i.lineWidth=Cp(a,1,2.2),i.lineCap=`round`,i.beginPath(),i.moveTo(e,t+n),i.lineTo(e+Math.cos(o)*r,t+n+Math.sin(o)*r*.6),i.stroke()})}function m(e,t,n,r,a,o,s){let c=e+r,l=t-n,u=e+r*.38,d=t-n*.56;i.beginPath(),i.moveTo(e-a,t),i.quadraticCurveTo(u-a*.55,d,c,l),i.quadraticCurveTo(u+a*.55,d,e+a,t),i.closePath(),i.fillStyle=Tp(o,s),i.fill()}for(let e of[0,1]){let t=e===0?0:n,r=e===0?1:-1;for(let e=0;e<420;e++){let e=Cp(a,0,n),i=a()**1.9*175+4,o=t+r*i,c=Cp(a,16,66)*(.65+i/260),l=r*Cp(a,-14,26)+Cp(a,-10,10),u=Cp(a,1.6,4.2),d=wp(a,Op),f=Cp(a,.55,.95);s(t=>m(o,e+t,c,l,u,d,f))}for(let e=0;e<26;e++){let e=Cp(a,0,n),o=t+r*Cp(a,18,140),c=Cp(a,16,42),l=a()<.55?[250,244,218]:[250,214,104];s(t=>{m(o,e+t,c,Cp(a,-6,6),1.3,[104,138,60],.85),i.fillStyle=Tp(l,.95),i.beginPath(),i.arc(o+Cp(a,-4,4),e+t-c,Cp(a,2.2,4),0,_u),i.fill()})}}let h=(e,t,n)=>{let r=e*t,i=Math.floor(r),a=r-i,o=a*a*(3-2*a),s=q((i%t+t)%t,n,7);return s+(q((i+1)%t+t,t,n+3)-s)*o},g=new Float32Array(n),_=new Float32Array(n),v=new Float32Array(n),y=new Float32Array(n);for(let e=0;e<n;e++){let t=e/n,r=h(t,5,11)*.6+h(t,13,17)*.4,i=h(t,7,23)*.55+h(t,19,29)*.45,a=h(t+.37,6,31)*.6+h(t+.37,17,37)*.4,o=h(t+.37,9,41)*.55+h(t+.37,23,43)*.45;g[e]=.142+(r-.5)*.055,_[e]=.036+(i-.5)*.04,v[e]=.142+(a-.5)*.055,y[e]=.036+(o-.5)*.04}let b=i.getImageData(0,0,n,n),x=b.data;for(let e=0;e<n;e++){let t=g[e],r=_[e],i=v[e],a=y[e],o=e*n*4;for(let s=0;s<n;s++){let c=s/n,l=(c-r)/(t-r);l=l<=0?0:l>=1?1:l*l*(3-2*l);let u=c<=1-i?1:c>=1-a?0:1-(c-(1-i))/(i-a);u=u*u*(3-2*u);let d=l*u,f=o+s*4,p=.93+.14*q(s,e,5);x[f]=Math.min(255,x[f]*p),x[f+1]=Math.min(255,x[f+1]*p),x[f+2]=Math.min(255,x[f+2]*p),x[f+3]=d*255}}i.putImageData(b,0,0);let S=new Wi(r);return S.colorSpace=Ie,S.wrapS=t,S.wrapT=e,S.magFilter=o,S.minFilter=c,S.generateMipmaps=!0,S.anisotropy=8,S.needsUpdate=!0,S}function Ap(e){let t=kp(),n=new Wa({map:t,transparent:!0,depthWrite:!0,roughness:.94,metalness:0,color:0xffffff,alphaTest:.015,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,bumpMap:t,bumpScale:.35}),r={value:0},i={value:-580};n.userData.uZTop=r,n.userData.uZBottom=i,n.onBeforeCompile=e=>{e.uniforms.uZTop=r,e.uniforms.uZBottom=i,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying float vRibbonZ;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
	vRibbonZ = ( modelMatrix * vec4( transformed, 1.0 ) ).z;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform float uZTop;
uniform float uZBottom;
varying float vRibbonZ;`).replace(`#include <color_fragment>`,`#include <color_fragment>
	{
		float endFade = ( 1.0 - smoothstep( uZTop - 48.0, uZTop, vRibbonZ ) ) * smoothstep( uZBottom, uZBottom + 60.0, vRibbonZ );
		diffuseColor.a *= endFade;
	}`),n.userData.shader=e,r.value=m,i.value=h},n.customProgramCacheKey=()=>`sunward-ribbon-v1`;let a=vp*gp,o=new Float32Array(a*3),s=new Float32Array(a*2),c=new Uint32Array(17400);{let e=0;for(let t=0;t<290;t++)for(let n=0;n<10;n++){let r=t*gp+n,i=r+1,a=r+gp,o=a+1;c[e++]=r,c[e++]=i,c[e++]=a,c[e++]=i,c[e++]=o,c[e++]=a}}let l=new hr,u=new tr(o,3);u.setUsage(He);let d=new tr(s,2);d.setUsage(He),l.setAttribute(`position`,u),l.setAttribute(`uv`,d),l.setIndex(new tr(c,1));let f=new G(l,n);f.name=`path-ribbon`,f.receiveShadow=!0,f.castShadow=!1,f.frustumCulled=!1,f.renderOrder=2,f.matrixAutoUpdate=!1,e.add(f);let p=NaN,m=0,h=-580,g=!0;function _(e){m=Math.ceil((e+yp)/_p)*_p,h=m-290*_p,p=e;let t=0,n=0;for(let e=0;e<vp;e++){let r=m-e*_p,i=ju(r),a=1/Math.sqrt(1+i*i),c=a,l=-i*a,u=Au(r);for(let e=0;e<gp;e++){let i=(e/10-.5)*hp,a=u+c*i,d=r+l*i,f=.045*(1-(i/(hp*.5))**2),p=Vu(a,d)+xp+f;o[t++]=a,o[t++]=p,o[t++]=d,s[n++]=e/10,s[n++]=d/bp}}u.needsUpdate=!0,d.needsUpdate=!0,l.computeVertexNormals(),l.attributes.normal.needsUpdate=!0,r.value=m,i.value=h,l.boundingSphere=new sr(new H(Au((m+h)*.5),(Mu(m)+Mu(h))*.5,(m+h)*.5),320)}function v(e,t){(g||Math.abs(e-p)>11)&&(_(e),g=!1)}function y(e){n.bumpMap&&e===0?(n.bumpMap=null,n.needsUpdate=!0):!n.bumpMap&&e!==0&&(n.bumpMap=t,n.bumpScale=.35,n.needsUpdate=!0)}function b(){return{builtZ:+p.toFixed(1),zTop:m,zBottom:h,rows:vp,cols:gp}}return{update:v,setQuality:y,mesh:f,material:n,texture:t,debug:b}}var jp=3,Mp=4,Np={2:{grassMul:1,sunMul:1,wfMul:1,bushMul:1,treeMul:1,hiLod:!0,sunShadows:!0,treeShadows:!0},1:{grassMul:.68,sunMul:.72,wfMul:.65,bushMul:.8,treeMul:.85,hiLod:!0,sunShadows:!0,treeShadows:!0},0:{grassMul:.36,sunMul:.44,wfMul:.3,bushMul:.6,treeMul:.65,hiLod:!1,sunShadows:!1,treeShadows:!0}},Pp=new Float32Array(256);for(let e=0;e<256;e++){let t=e/255;Pp[e]=t<=.04045?t/12.92:((t+.055)/1.055)**2.4}var Fp=e=>e<0?0:e>255?255:e|0,Ip=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],Lp=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],Rp=e=>e-Math.floor(e);function zp(e){return function(){e|=0,e=e+0x6d2b79f5|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var Bp={time:{value:0},dir:{value:new V(uu.windX,uu.windZ).normalize()},strength:{value:1}},Vp=`
uniform float uTime;
uniform vec2 uWindDir;
uniform float uWindStrength;
vec3 swWind( vec3 base, float w, float amp, float spd ) {
  float along = base.x * uWindDir.x + base.z * uWindDir.y;
  float across = -base.x * uWindDir.y + base.z * uWindDir.x;
  float t = uTime * spd;
  float g1 = sin( along * 0.16 + across * 0.05 - t * 2.1 );
  float g2 = sin( along * 0.07 - across * 0.10 - t * 1.05 + 1.7 );
  float gust = smoothstep( 0.05, 0.95, 0.5 + 0.5 * sin( along * 0.034 - t * 0.52 + across * 0.022 ) );
  float flut = sin( t * 3.3 + base.x * 0.9 + base.z * 0.7 ) * 0.35 + sin( t * 5.1 + base.z * 1.6 + base.x * 0.4 ) * 0.2;
  float s = ( 0.48 * g1 + 0.32 * g2 + 0.22 * flut ) * ( 0.45 + 0.85 * gust );
  float disp = s * amp * uWindStrength * w;
  float lat = sin( t * 1.8 + along * 0.09 + across * 0.13 + 1.3 ) * 0.32 * amp * w;
  return vec3( uWindDir.x * disp - uWindDir.y * lat, 0.0, uWindDir.y * disp + uWindDir.x * lat );
}
`;function Hp(e){let{heightExpr:t,weightExpr:n,amp:r=.2,speed:i=1,rustle:a=0,reveal:o=null}=e,s=o?`
  float wRnd = fract( sin( dot( wBase.xz, vec2( 12.9898, 78.233 ) ) ) * 43758.5453 );
  float wReveal = ${o[0].toFixed(1)} + wRnd * ${o[1].toFixed(1)};
  float wCamD = distance( wBase, cameraPosition );
  transformed *= 1.0 - smoothstep( wReveal - ${o[2].toFixed(1)}, wReveal, wCamD );`:``,c=a?`
  wDisp.x += sin( uTime * 2.7 + position.x * 1.7 + position.y * 1.1 + position.z * 1.3 ) * ${a.toFixed(3)} * wW * wSy;
  wDisp.z += cos( uTime * 2.3 + position.x * 1.1 + position.y * 1.5 + position.z * 0.9 ) * ${a.toFixed(3)} * wW * wSy;`:``;return{inject:`
#ifdef USE_INSTANCING
{
  vec3 wBase = instanceMatrix[3].xyz;
  vec3 wAx = instanceMatrix[0].xyz;
  vec3 wAz = instanceMatrix[2].xyz;
  float wSx = max( length( wAx ), 1e-4 );
  float wSy = max( length( instanceMatrix[1].xyz ), 1e-4 );
  float wSz = max( length( wAz ), 1e-4 );
  vec3 wLx = wAx / wSx;
  vec3 wLz = wAz / wSz;${s}
  float wH = ${t};
  float wW = ${n};
  vec3 wDisp = swWind( wBase, wW, ${r.toFixed(3)}, ${i.toFixed(3)} );${c}
  wDisp *= mix( 1.0, wSy, 0.7 );
  transformed.x += dot( wDisp, wLx ) / wSx;
  transformed.z += dot( wDisp, wLz ) / wSz;
  transformed.y += wDisp.y / wSy;
}
#endif
`}}function Up(e,t,{roughness:n=.85,side:r=0,glow:i=0}={}){let a=Hp(t),o={value:i},s=new Wa({vertexColors:!0,metalness:0,roughness:n,side:r,dithering:!0});return s.onBeforeCompile=e=>{e.uniforms.uTime=Bp.time,e.uniforms.uWindDir=Bp.dir,e.uniforms.uWindStrength=Bp.strength,e.uniforms.uGlow=o,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
`+Vp).replace(`#include <begin_vertex>`,`#include <begin_vertex>
`+a.inject),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform float uGlow;`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
	totalEmissiveRadiance += vColor.rgb * vColor.a * uGlow;`)},s.customProgramCacheKey=()=>`sunward-veg-`+e,s.userData.glowU=o,s}function Wp(e,t){let n=Hp(t),r=new Ka({depthPacking:Fe});return r.onBeforeCompile=e=>{e.uniforms.uTime=Bp.time,e.uniforms.uWindDir=Bp.dir,e.uniforms.uWindStrength=Bp.strength,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
`+Vp).replace(`#include <begin_vertex>`,`#include <begin_vertex>
`+n.inject)},r.customProgramCacheKey=()=>`sunward-vegd-`+e,r}var Gp=class{constructor(){this.pos=[],this.nrm=[],this.col=[],this.count=0}vert(e,t,n,r,i,a,o,s=0){let c=Math.hypot(r,i,a)||1;return{x:e,y:t,z:n,nx:r/c,ny:i/c,nz:a/c,r:Pp[Fp(o[0])],g:Pp[Fp(o[1])],b:Pp[Fp(o[2])],a:s}}tri(e,t,n){let r=t.x-e.x,i=t.y-e.y,a=t.z-e.z,o=n.x-e.x,s=n.y-e.y,c=n.z-e.z,l=i*c-a*s,u=a*o-r*c,d=r*s-i*o,f=e.nx+t.nx+n.nx,p=e.ny+t.ny+n.ny,m=e.nz+t.nz+n.nz;if(l*f+u*p+d*m<0){let e=t;t=n,n=e}for(let r of[e,t,n])this.pos.push(r.x,r.y,r.z),this.nrm.push(r.nx,r.ny,r.nz),this.col.push(r.r,r.g,r.b,r.a),this.count++}build(){let e=new hr;return e.setAttribute(`position`,new W(this.pos,3)),e.setAttribute(`normal`,new W(this.nrm,3)),e.setAttribute(`color`,new W(this.col,4)),e.computeBoundingSphere(),e.computeBoundingBox(),e}};function Kp(e,t,n,r,i,a,o=0){let s=[];for(let e=0;e<=n;e++)s.push(t(e/n));let c=[];for(let e=0;e<=n;e++){let t=s[Math.max(0,e-1)],a=s[Math.min(n,e+1)],o=a[0]-t[0],l=a[1]-t[1],u=a[2]-t[2],d=Math.hypot(o,l,u)||1;o/=d,l/=d,u/=d;let f=Math.abs(l)>.92?[1,0,0]:[0,1,0],p=l*f[2]-u*f[1],m=u*f[0]-o*f[2],h=o*f[1]-l*f[0],g=Math.hypot(p,m,h)||1;p/=g,m/=g,h/=g;let _=l*h-u*m,v=u*p-o*h,y=o*m-l*p,b=i(e/n),x=[];for(let t=0;t<r;t++){let i=t/r*_u,a=Math.cos(i),o=Math.sin(i),c=p*a+_*o,l=m*a+v*o,u=h*a+y*o;x.push({p:[s[e][0]+c*b,s[e][1]+l*b,s[e][2]+u*b],n:[c,l,u],t:e/n,a:i})}c.push(x)}for(let t=0;t<n;t++)for(let n=0;n<r;n++){let i=(n+1)%r,s=c[t][n],l=c[t][i],u=c[t+1][n],d=c[t+1][i],f=t=>e.vert(t.p[0],t.p[1],t.p[2],t.n[0],t.n[1],t.n[2],a(t.t,t.a,t.n),o),p=f(s),m=f(l),h=f(u),g=f(d);e.tri(p,m,g),e.tri(p,g,h)}}var qp={1:new Da(1,1).attributes.position.array,2:new Da(1,2).attributes.position.array,3:new Da(1,3).attributes.position.array};function Jp(e,t,n,r,i,a,o,s,c,l,u){let d=qp[t];for(let t=0;t<d.length;t+=9){let f=[];for(let p=0;p<3;p++){let m=d[t+p*3],h=d[t+p*3+1],g=d[t+p*3+2],_=Math.hypot(m,h,g)||1;m/=_,h/=_,g/=_;let v=1+.17*Math.sin(m*3.1+l*1.7)*Math.cos(g*2.7+l*.9)+.12*Math.sin(h*3.9+l*.6+1.3)+.08*Math.sin((m+g)*4.7+l*2.1)+.06*Math.sin((m-g)*6.1+h*3.3+l*3.3),y=n+m*a*v*o,b=r+h*a*v*s,x=i+g*a*v*c,S=m/o,C=h/s,w=g/c,{col:T,glow:E}=u(y,b,x,S,C,w,m,h,g,l);f.push(e.vert(y,b,x,S,C,w,T,E))}e.tri(f[0],f[1],f[2])}}function Yp(e){let t=e===0,n=e===2,r=new Gp,i=.46,a=.15,o=Math.cos(i),s=Math.sin(i),c=Math.cos(a),l=Math.sin(a),u=[.055,1.98,.1],d=(e,t,n)=>{let r=t*o+n*s,i=-t*s+n*o;return[e*c+i*l+u[0],r+u[1],-e*l+i*c+u[2]]},f=(e,t,n)=>{let r=t*o+n*s,i=-t*s+n*o;return[e*c+i*l,r,-e*l+i*c]},p=(e,t,n,i,a,o)=>{let s=d(e,t,n),c=f(i[0],i[1],i[2]);return r.vert(s[0],s[1],s[2],c[0],c[1],c[2],a,o)};if(n){let e=[66,104,40],t=[100,146,52],n=[0,.25,.97],i=r.vert(-.07,0,0,n[0],n[1],n[2],e,0),a=r.vert(.07,0,0,n[0],n[1],n[2],e,0),o=r.vert(.02,1.92,.07,n[0],n[1],n[2],t,0),s=r.vert(.12,1.92,.07,n[0],n[1],n[2],t,0);r.tri(i,a,s),r.tri(i,s,o);let c=[],l=[];for(let e=0;e<7;e++){let t=e/7*_u;c.push(p(Math.cos(t)*.42,Math.sin(t)*.42,.05,[Math.cos(t)*.1,Math.sin(t)*.1,1],[252,198,52],.88)),l.push(p(Math.cos(t)*.16,Math.sin(t)*.16,.016,[Math.cos(t)*.25,Math.sin(t)*.25,1],[128,82,40],.1))}let u=p(0,0,.045,[0,0,1],[72,44,22],.04);for(let e=0;e<7;e++){let t=(e+1)%7;r.tri(l[e],l[t],c[e]),r.tri(l[t],c[t],c[e]),r.tri(u,l[e],l[t])}return r.build()}let m={outer:{n:t?14:9,r0:.118,r1:.405,w:t?.12:.135,z:0,cup:.064,base:[216,100,16],mid:[253,172,22],tip:[255,220,76]},inner:{n:t?10:6,r0:.104,r1:.332,w:t?.106:.118,z:.04,cup:.078,base:[198,86,12],mid:[248,156,20],tip:[255,206,60]}},h=0;for(let e of[`outer`,`inner`]){let n=m[e],i=e===`inner`?Math.PI/n.n:0;for(let e=0;e<n.n;e++){let a=h++,o=Rp(Math.sin(a*12.9898+4.7)*43758.5453),s=Rp(Math.sin(a*78.233+1.3)*24634.6345),c=Rp(Math.sin(a*39.425+9.1)*19341.123),l=i+e/n.n*_u+(o-.5)*.07,u=n.r1*(.93+.09*s),d=n.w*(.88+.24*c),f=n.cup*(.82+.4*o),m=Math.cos(l),g=Math.sin(l),_=-g,v=m,y=.94+.12*c,b=Lp(Ip(n.base,n.mid,.16),y),x=Lp(Ip(n.mid,n.tip,.22),y),S=Lp(n.tip,y),C=[m*.14,g*.14,1],w=(e,t,n)=>[m*e+_*t,g*e+v*t,n];if(t){let e=n.r0+(u-n.r0)*.54,t=n.z,i=n.z+f,a=n.z+f*.64,o=p(...w(n.r0,-d*.3,t),C,b,.42),s=p(...w(n.r0,d*.3,t),C,b,.42),c=p(...w(e,-d,i),[m*.2,g*.2,1],x,.74),l=p(...w(e,d,i),[m*.2,g*.2,1],x,.74),h=p(...w(u,0,a),[m*.1,g*.1,1],S,.98);r.tri(o,s,l),r.tri(o,l,c),r.tri(c,l,h)}else{let e=n.z,t=n.z+f,i=n.r0+(u-n.r0)*.58,a=p(...w(n.r0,0,e),C,b,.45),o=p(...w(i,-d,t),C,x,.75),s=p(...w(i,d,t),C,x,.75),c=p(...w(u,0,t*.7),C,S,.95);r.tri(a,o,c),r.tri(a,c,s)}}}let g=t?10:7,_=t?[{r:.15,z:.006,cA:[56,34,18],cB:[66,41,22]},{r:.108,z:.04,cA:[128,80,38],cB:[56,33,16]},{r:.058,z:.072,cA:[150,98,46],cB:[70,42,20]}]:[{r:.15,z:.006,cA:[58,35,19],cB:[68,42,23]},{r:.084,z:.048,cA:[132,84,40],cB:[62,36,18]}],v=_.map((e,t)=>{let n=[];for(let r=0;r<g;r++){let i=r/g*_u,a=Math.cos(i)*e.r,o=Math.sin(i)*e.r,s=(r+t)%2==0?e.cA:e.cB;n.push(p(a,o,e.z,[a*1.5,o*1.5,.85],s,.02))}return n});for(let e=0;e<_.length-1;e++)for(let t=0;t<g;t++){let n=(t+1)%g,i=v[e][t],a=v[e][n],o=v[e+1][t],s=v[e+1][n];r.tri(i,a,s),r.tri(i,s,o)}{let e=v[_.length-1],t=p(0,0,_[_.length-1].z+.012,[0,0,1],[94,58,30],.02);for(let n=0;n<g;n++)r.tri(e[n],e[(n+1)%g],t)}{let e=v[0],t=[];for(let e=0;e<g;e++){let n=e/g*_u;t.push(p(Math.cos(n)*.136,Math.sin(n)*.136,-.04,[Math.cos(n)*.3,Math.sin(n)*.3,-.95],[54,90,38],0))}for(let n=0;n<g;n++){let i=(n+1)%g;r.tri(e[n],e[i],t[i]),r.tri(e[n],t[i],t[n])}let n=p(0,0,-.085,[0,0,-1],[44,74,32],0);for(let e=0;e<g;e++)r.tri(t[e],t[(e+1)%g],n)}{let e=t?8:5;for(let t=0;t<e;t++){let n=t/e*_u+.22,i=Math.cos(n),a=Math.sin(n),o=-a,s=i,c=[i*.3,a*.3,.9],l=(e,t,n)=>[i*e+o*t,a*e+s*t,n],u=p(...l(.118,0,-.02),c,[56,100,38],.03),d=p(...l(.232,.08,-.048),c,[84,134,44],.04),f=p(...l(.38,.012,-.09),c,[116,158,56],.05),m=p(...l(.232,-.08,-.048),c,[78,126,42],.04);r.tri(u,d,f),r.tri(u,f,m)}}let y=[0,0,0],b=[0,1.05,-.06],x=[.05,1.9,.075],S=e=>{let t=1-e;return[t*t*y[0]+2*t*e*b[0]+e*e*x[0],t*t*y[1]+2*t*e*b[1]+e*e*x[1],t*t*y[2]+2*t*e*b[2]+e*e*x[2]]};Kp(r,S,t?5:3,t?5:4,e=>.058*(1-e)+.034*e+.008*Math.sin(Math.PI*e),(e,t,n)=>{let r=Ip([60,102,36],[106,154,56],e),i=J((n[0]*qu.x+n[2]*qu.z)*.55+.35,0,1);return[r[0]+22*i,r[1]+20*i,r[2]+6*i]},.02);let C=t?[{t:.3,ang:2.5,len:.42,w:.19,droop:.13},{t:.5,ang:-.75,len:.47,w:.2,droop:.15},{t:.69,ang:1.05,len:.38,w:.17,droop:.11}]:[{t:.36,ang:2.4,len:.44,w:.19,droop:.14},{t:.62,ang:-.7,len:.4,w:.18,droop:.12}];for(let e of C){let n=S(e.t),i=Math.cos(e.ang),a=Math.sin(e.ang),o=-a,s=i,c=[i*.22,.95,a*.22],l=[54,100,38],u=[90,144,46],d=[134,174,60],f=e.len,p=e.w;if(t){let t=[n[0]+i*.02,n[1]+.02,n[2]+a*.02],m=[n[0]+i*f*.58,n[1]+.03,n[2]+a*f*.58],h=[n[0]+i*f,n[1]-e.droop,n[2]+a*f],g=(e,t,n,i,a)=>r.vert(e[0]+o*t,e[1]+n,e[2]+s*t,c[0],c[1],c[2],i,a),_=g(t,0,.006,l,.04),v=g(m,-p*.5,-.01,u,.08),y=g(m,0,.03,Ip(u,d,.4),.1),b=g(m,p*.5,-.01,u,.08),x=r.vert(h[0],h[1],h[2],c[0],c[1],c[2],d,.14);r.tri(_,v,y),r.tri(_,y,b),r.tri(v,x,y),r.tri(y,x,b)}else{let t=[n[0]+i*f*.55,n[1]+.02,n[2]+a*f*.55],m=[n[0]+i*f,n[1]-e.droop,n[2]+a*f],h=(e,t,n,i)=>r.vert(e[0]+o*t,e[1],e[2]+s*t,c[0],c[1],c[2],n,i),g=h(n,0,l,.05),_=h(t,-p*.5,u,.08),v=h(t,p*.5,u,.08),y=r.vert(m[0],m[1],m[2],c[0],c[1],c[2],d,.12);r.tri(g,_,y),r.tri(g,y,v)}}return r.build()}function Xp(){let e=new Gp,t=zp(77123);for(let n=0;n<7;n++){let r=n/7*_u+t()*1.15,i=.015+t()*.15,a=Math.cos(r)*i,o=Math.sin(r)*i,s=.28+t()*.36,c=r+(t()-.5)*2.4,l=.12+t()*.3,u=.017+t()*.014,d=Math.cos(c),f=Math.sin(c),p=-f,m=d,h=d*.28+(t()-.5)*.16,g=.93,_=f*.28+(t()-.5)*.16,v=Math.hypot(h,g,_);h/=v,g/=v,_/=v;let y=t(),b=y<.24?[180,182,82]:y<.72?[152,180,70]:[128,170,62],x=[64,110,42],S=a+d*l,C=o+f*l,w=(t,n,r,i,a)=>e.vert(t,n,r,h,g,_,i,a),T=w(a-p*u,0,o-m*u,x,0),E=w(a+p*u,0,o+m*u,x,0),D=w(S-p*u*.18,s,C-m*u*.18,b,.07),O=w(S+p*u*.18,s,C+m*u*.18,b,.07);e.tri(T,E,O),e.tri(T,O,D)}return e.build()}function Zp(){let e=new Gp,t=new H(.08,.72,.69).normalize(),n=new H().crossVectors(t,new H(0,1,0)).normalize(),r=new H().crossVectors(t,n).normalize(),i=new H(.02,.3,.03),a=[250,246,232],o=[92,130,58],s=[248,204,84],c=[t.x,t.y,t.z],l=(e,a,o=0)=>[i.x+(n.x*Math.cos(e)+r.x*Math.sin(e))*a+t.x*o,i.y+(n.y*Math.cos(e)+r.y*Math.sin(e))*a+t.y*o,i.z+(n.z*Math.cos(e)+r.z*Math.sin(e))*a+t.z*o];{let t=[.15,.35,.92],n=e.vert(.01,0,0,t[0],t[1],t[2],o,.02),r=e.vert(.03,0,0,t[0],t[1],t[2],o,.02),a=e.vert(i.x+.007,i.y,i.z-.005,t[0],t[1],t[2],o,.03),s=e.vert(i.x-.007,i.y,i.z-.005,t[0],t[1],t[2],o,.03);e.tri(n,r,a),e.tri(n,a,s)}for(let n=0;n<7;n++){let r=n/7*_u+.2,o=e.vert(i.x+t.x*.008,i.y+t.y*.008,i.z+t.z*.008,c[0],c[1],c[2],s,.1),u=l(r,.062,.007),d=l(r-.56,.04,.005),f=l(r+.56,.04,.005),p=e.vert(u[0],u[1],u[2],c[0],c[1],c[2],a,.22),m=e.vert(d[0],d[1],d[2],c[0],c[1],c[2],a,.16),h=e.vert(f[0],f[1],f[2],c[0],c[1],c[2],a,.16);e.tri(o,m,p),e.tri(o,p,h)}for(let t=0;t<6;t++){let n=t/6*_u,r=(t+1)/6*_u,i=l(n,.016,.014),a=l(r,.016,.014),o=l(0,0,.024),u=e.vert(i[0],i[1],i[2],c[0],c[1],c[2],s,.12),d=e.vert(a[0],a[1],a[2],c[0],c[1],c[2],s,.12),f=e.vert(o[0],o[1],o[2],c[0],c[1],c[2],[236,184,62],.1);e.tri(u,d,f)}return e.build()}var Qp={deep:[30,78,40],mid:[62,126,46],lime:[152,196,78],warm:[230,206,106],baseY:4.1,topY:10.6},$p={deep:[26,72,44],mid:[50,112,52],lime:[120,168,66],warm:[214,198,98],baseY:2.4,topY:15.6},em={deep:[32,78,40],mid:[64,122,46],lime:[130,174,64],warm:[206,190,92],baseY:0,topY:1.67};function tm(e){return(t,n,r,i,a,o,s,c,l,u)=>{let d=Math.hypot(i,a,o)||1;i/=d,a/=d,o/=d;let f=J(c*.5+.5,0,1),p=J((n-e.baseY)/(e.topY-e.baseY),0,1),m=J(i*qu.x+a*qu.y+o*qu.z,0,1),h=Math.sin(t*2.9+n*1.9+u*3.1)*Math.cos(r*3.4-t*1.5+u*1.7),g=Math.sin(t*6.3+r*5.4+n*3.9+u*5.3),_=Math.sin(n*8.1-t*5.2+u*2.3)*Math.cos(r*6.8+u*4.1),v=.5+.3*h+.16*g+.1*_,y=.06+.44*f+.35*p+.38*m+(Rp(u*7.31)-.5)*.22+(v-.5)*.44;y=J(y,0,1);let b;b=y<.54?Ip(e.deep,e.mid,y/.54):Ip(e.mid,e.lime,(y-.54)/.46);let x=J(m*1.15+f*.45-.78,0,1)*.6;b=Ip(b,e.warm,x);let S=(.86+.26*Rp(u*3.77+.2))*(.8+.42*v);b=Lp(b,S);let C=.015+.1*f+.07*p+.05*m;return{col:b,glow:C}}}function nm(e,t,n,r=[108,76,46],i=[146,106,64],a=46){let o=Ip(r,i,e),s=J(J(n[0]*qu.x+n[2]*qu.z,-1,1)*.55+.32,0,1);o=[o[0]+a*s,o[1]+a*.72*s,o[2]+a*.36*s];let c=1-.22*(1-Y(0,.16,e));return Lp(o,c)}var rm=[{x:0,y:7.4,z:0,r:2.55,sx:1.12,sy:.88,sz:1.08,seed:1},{x:-2.1,y:6.4,z:.6,r:1.95,sx:1.05,sy:.9,sz:1.05,seed:2},{x:2.15,y:6.2,z:-.4,r:2.05,sx:1.02,sy:.92,sz:1,seed:3},{x:.5,y:6,z:2.1,r:1.85,sx:1.1,sy:.92,sz:1,seed:4},{x:-.6,y:6.2,z:-2,r:1.9,sx:1.08,sy:.9,sz:1.02,seed:5},{x:1.3,y:8.3,z:.9,r:1.7,sx:1.06,sy:.95,sz:1.02,seed:6},{x:-1.4,y:8.2,z:-.9,r:1.65,sx:1.08,sy:.92,sz:1,seed:7},{x:.1,y:9,z:-.2,r:1.55,sx:1.05,sy:.95,sz:1.05,seed:8},{x:-.8,y:5.8,z:1.2,r:1.7,sx:1.05,sy:.86,sz:1,seed:9}],im=[{x:0,y:7.7,z:0,r:2.1,sx:1.14,sy:.88,sz:1.08,seed:1},{x:-2.45,y:6.3,z:.55,r:1.56,sx:1.06,sy:.9,sz:1.05,seed:2},{x:2.55,y:6.2,z:-.35,r:1.66,sx:1.02,sy:.92,sz:1,seed:3},{x:.6,y:6,z:2.35,r:1.52,sx:1.1,sy:.92,sz:1,seed:4},{x:-.7,y:6.15,z:-2.3,r:1.55,sx:1.08,sy:.9,sz:1.02,seed:5},{x:1.75,y:8.65,z:1,r:1.42,sx:1.06,sy:.94,sz:1.02,seed:6},{x:-1.85,y:8.55,z:-1,r:1.36,sx:1.08,sy:.92,sz:1,seed:7},{x:.12,y:9.55,z:-.2,r:1.36,sx:1.05,sy:.95,sz:1.05,seed:8},{x:-1.2,y:5.75,z:1.65,r:1.38,sx:1.05,sy:.86,sz:1,seed:9},{x:1.25,y:5.8,z:-1.75,r:1.34,sx:1.06,sy:.86,sz:1,seed:10},{x:-2.95,y:7.55,z:-1.15,r:1.28,sx:1.05,sy:.92,sz:1.02,seed:11},{x:2.85,y:7.6,z:.85,r:1.26,sx:1.06,sy:.92,sz:1,seed:12},{x:.45,y:8.85,z:2,r:1.16,sx:1.06,sy:.94,sz:1.02,seed:13},{x:-.35,y:8.95,z:-1.9,r:1.16,sx:1.04,sy:.94,sz:1.02,seed:14},{x:-3.35,y:6.55,z:1.25,r:1.12,sx:1.04,sy:.9,sz:1,seed:15},{x:3.25,y:6.6,z:-1.25,r:1.12,sx:1.04,sy:.9,sz:1,seed:16},{x:1.4,y:9.35,z:-1.3,r:1.05,sx:1.05,sy:.94,sz:1.02,seed:17}],am=[{x:0,y:4.4,z:0,r:1.42,sx:1,sy:1.35,sz:1,seed:11},{x:.18,y:5.8,z:.1,r:1.4,sx:1,sy:1.35,sz:1,seed:12},{x:-.16,y:7.3,z:-.08,r:1.34,sx:.98,sy:1.4,sz:.98,seed:13},{x:.12,y:8.8,z:.07,r:1.24,sx:.96,sy:1.45,sz:.96,seed:14},{x:-.1,y:10.3,z:0,r:1.1,sx:.94,sy:1.5,sz:.94,seed:15},{x:.08,y:11.8,z:.02,r:.95,sx:.92,sy:1.55,sz:.92,seed:16},{x:-.05,y:13.2,z:0,r:.78,sx:.9,sy:1.6,sz:.9,seed:17},{x:.02,y:14.4,z:0,r:.6,sx:.88,sy:1.65,sz:.88,seed:18}],om=[{x:-.46,y:.64,z:.12,r:.68,sx:1.16,sy:.86,sz:1.06,seed:31},{x:.48,y:.55,z:-.14,r:.62,sx:1.12,sy:.84,sz:1.06,seed:32},{x:.02,y:.94,z:.16,r:.62,sx:1.14,sy:.92,sz:1.1,seed:33}];function sm(e){let t=e>1?2:1,n=new Gp,r=e=>[.14*Math.sin(e*1.7),e*4.9,.1*Math.sin(e*2.1+.5)];Kp(n,r,5,e>1?7:5,e=>.2+.26*(1-e)+.26*(1-e)**4,(e,t,n)=>nm(e,t,n),.01);for(let[t,i,a]of[[.62,[-1.7,5.9,.5],[-.7,5.1,.2]],[.72,[1.8,5.8,-.2],[.8,5,-.1]],[.66,[.5,5.7,1.9],[.2,5,.9]],[.7,[-.6,5.8,-1.8],[-.3,5.1,-.9]]]){let o=r(t);Kp(n,e=>{let t=1-e;return[t*t*o[0]+2*t*e*a[0]+e*e*i[0],t*t*o[1]+2*t*e*a[1]+e*e*i[1],t*t*o[2]+2*t*e*a[2]+e*e*i[2]]},3,e>1?5:4,e=>.17*(1-e)+.05,(e,t,n)=>nm(.35+e*.35,t,n,[100,70,42],[132,96,58],40),.01)}let i=tm(Qp);for(let e of rm)Jp(n,t,e.x,e.y,e.z,e.r,e.sx,e.sy,e.sz,e.seed,i);return n.build()}function cm(){let e=new Gp,t=e=>[.16*Math.sin(e*1.7),e*5.2,.1*Math.sin(e*2.1+.5)];Kp(e,t,6,8,e=>.22+.3*(1-e)+.34*(1-e)**4,(e,t,n)=>nm(e,t,n,[104,72,42],[150,108,64],52),.01);for(let[n,r,i]of[[.58,[-1.85,5.95,.55],[-.8,5.1,.2]],[.68,[1.95,5.85,-.25],[.85,5,-.1]],[.62,[.55,5.75,2.05],[.2,5,.95]],[.66,[-.65,5.85,-1.95],[-.3,5.1,-.95]],[.84,[.6,8.3,1.1],[.25,7.2,.55]],[.82,[-.8,8.2,-1.15],[-.35,7.1,-.6]]]){let a=t(n);Kp(e,e=>{let t=1-e;return[t*t*a[0]+2*t*e*i[0]+e*e*r[0],t*t*a[1]+2*t*e*i[1]+e*e*r[1],t*t*a[2]+2*t*e*i[2]+e*e*r[2]]},4,6,e=>.16*(1-e)+.045,(e,t,n)=>nm(.35+e*.35,t,n,[100,70,42],[134,98,58],44),.01)}let n=tm(Qp);for(let t of im)Jp(e,3,t.x,t.y,t.z,t.r,t.sx,t.sy,t.sz,t.seed,n);return e.build()}function lm(e){let t=e>1?2:1,n=new Gp;Kp(n,e=>[.08*Math.sin(e*1.9+.4),e*8.4,.06*Math.sin(e*2.3)],5,e>1?6:4,e=>.16+.2*(1-e)+.14*(1-e)**4,(e,t,n)=>nm(e,t,n,[96,72,48],[128,100,66],36),.01);let r=tm($p);for(let e of am)Jp(n,t,e.x,e.y,e.z,e.r,e.sx,e.sy,e.sz,e.seed,r);return n.build()}function um(){let e=new Gp,t=tm(em);for(let n of om)Jp(e,1,n.x,n.y,n.z,n.r,n.sx,n.sy,n.sz,n.seed,t);return e.build()}var dm=[{z:-58,lat:-23,type:`broadleaf`,scale:1.95,seed:11},{z:-76,lat:-30,type:`poplar`,scale:1.5,seed:21},{z:-81,lat:-34,type:`poplar`,scale:1.28,seed:22},{z:-108,lat:40,type:`broadleaf`,scale:2,seed:31},{z:-162,lat:-40,type:`broadleaf`,scale:1.9,seed:41},{z:-190,lat:46,type:`broadleaf`,scale:1.95,seed:51},{z:-224,lat:45,type:`broadleaf`,scale:1.95,seed:61},{z:-396,lat:52,type:`broadleaf`,scale:2,seed:71},{z:-428,lat:-56,type:`broadleaf`,scale:2.05,seed:81},{z:-504,lat:48,type:`broadleaf`,scale:2.2,seed:91}].map((e,t)=>{let n=Lu(e.z,e.lat);return{...e,id:t,x:n.x,z:n.z,y:Vu(n.x,n.z)}}),fm={pos:new H,quat:new mt,scl:new H,euler:new Jt,mat:new Rt};function pm(e,t,n,r,i,a,o,s,c=s,l=s){fm.euler.set(a,i,o,`YXZ`),fm.quat.setFromEuler(fm.euler),fm.pos.set(t,n,r),fm.scl.set(s,c,l),fm.mat.compose(fm.pos,fm.quat,fm.scl);let u=fm.mat.elements;for(let t=0;t<16;t++)e.push(u[t])}function mm(e,t){return{count:t.length/3,mats:new Float32Array(e),cols:new Float32Array(t)}}function hm(e,t,n){let r=e*90-45,i=t*90-45,a=1.86,o=[],s=[],c=0;for(let l=0;l<48;l++)for(let u=0;u<48;u++){let d=e*977+u,f=t*977+l,p=q(d,f,911),m=q(d,f,913),h=q(d,f,917),g=r+(u+.07+.86*m)*a,_=i+(l+.07+.86*h)*a,v=Wu(g,_);if(v<.05)continue;let y=Fu(g,_);if(y<4.75)continue;let b=.5+.5*fu(g*.085+13,_*.085-7,2,601),x=(1-Y(7.5,16,y))*.42*Y(4.6,6.6,y),S=Y(.05,.42,v)*(.25+.62*b)*.76+x,C=Ku(g,_);S*=1-.72*Y(.38,.82,C);let w=!1;for(let e=0;e<dm.length;e++){let t=dm[e],n=g-t.x,r=_-t.z;if(n*n+r*r<16){w=!0;break}}if(w||p>S*n.sunMul)continue;c++;let T=q(d,f,919),E=q(d,f,923),D=q(d,f,929),O=q(d,f,931),k=q(d,f,937),A=Vu(g,_)-.05,ee=(1-Y(7.5,16,y))*Y(4.6,6.6,y),j=(.66+.46*T**1.1)*(1+.09*ee);pm(o,g,A,_,Math.atan(ju(_))*.88+(E-.5)*.74+(D>.86?(D-.86)*3.2*(O>.5?1:-1):0),(O-.5)*.16,(k-.5)*.15,j,j*(.94+.12*D),j);let M=q(d,f,941),N,P,F;if(M<.2)N=1.07+.04*k,P=.86+.05*O,F=.64+.06*D;else if(M<.38)N=.97+.04*k,P=1.05+.03*O,F=.9+.05*D;else{let e=.94+.1*k;N=e,P=e*(.98+.04*O),F=e*(.9+.1*D)}s.push(N,P,F)}return{...mm(o,s),fieldCount:c}}function gm(e,t,n,r){let i=e*90-45,a=t*90-45,o=zp((Math.imul(e,73856093)^Math.imul(t,19349663)^20973)>>>0),s=[],c=[],l=r.grassMul;if(n>=2||l<=.01)return mm(s,c);function u(e,t,n,r,l=1){if(n<3.12||e<i-.8||e>i+90+.8||t<a-.8||t>a+90+.8)return;let u=Vu(e,t)-.02,d=o(),f=o(),p=o(),m=o(),h=(.72+.4*d)*l,g=h*(.88+.4*f),_=p*_u,v=(m-.5)*.24,y=(d-.5)*.22;pm(s,e,u,t,_,v,y,h,g,h);let b=J((f-.62)*1.9+(1-r)*.28,0,1),x=.92+.2*m;c.push(x*(.95+.14*b),x*(1+.02*b),x*(.92-.1*b))}let d=n===0?1.12:1.58,f=Math.ceil(90/d);for(let e=0;e<f;e++)for(let t=0;t<f;t++){let r=i+(t+o())*d,s=a+(e+o())*d,c=Fu(r,s);if(c<3.12)continue;let f=Gu(r,s,c);if(f<.03)continue;let p=.5+.5*fu(r*.09+7,s*.06-3,2,571),m;m=n===0?f*(.42+.44*p)*l:f*(.3+.38*p)*.7*l,o()>m||u(r,s,c,f)}{let e=n===0?.62:.95,t=n===0?[3.2,3.36,3.54,3.76,4.02,4.34,4.72,5.2,5.8,6.6,7.6]:[3.3,3.68,4.15,4.8,5.6,6.7,8],r=n===0?.66:.5,s=Math.floor(90/e);for(let n=0;n<s;n++){let s=a+(n+o())*e;for(let e of[-1,1])for(let n of t){let t=n+(o()-.5)*.32;if(t<3.12||o()>r*l)continue;let a=Lu(s+(o()-.5)*.4,t*e);if(a.x<i||a.x>i+90)continue;let c=Fu(a.x,a.z);c<3.12||u(a.x,a.z,c,.95,.9+.2*o())}}}if(n===0)for(let e=0;e<94;e++){let t=a+(e+o())*.95;for(let e of[-1,1])for(let n of[6.6,7.5,8.5,9.7,11,12.6]){if(o()>.58*l)continue;let r=n+(o()-.5)*.8,a=Lu(t+(o()-.5)*.9,r*e);if(a.x<i||a.x>i+90)continue;let s=Fu(a.x,a.z);s<3.12||u(a.x,a.z,s,.92,.92+.2*o())}}return mm(s,c)}var _m=[[1,.95,.82],[1,.83,.28],[.68,.52,1],[1,.28,.16]];function vm(e,t){let n=q(Math.floor(e/7.3),Math.floor(t/7.3),733);return n<.3?0:n<.62?1:n<.82?2:3}function ym(e,t,n,r){let i=e*90-45,a=t*90-45,o=zp((Math.imul(e,83492791)^Math.imul(t,2938471)^30634)>>>0),s=[],c=[],l=r.wfMul,u=n===0?1:n===1?.48:0;if(u<=0)return mm(s,c);function d(e,t,n,r){let i=Vu(e,t)-.015,a=o(),l=o(),u=.62+.46*a,d=l*_u,f=(o()-.5)*.28;pm(s,e,i,t,d,f,(o()-.5)*.24,u);let p=_m[r],m=.9+.18*o();c.push(p[0]*m,p[1]*m,p[2]*m)}let f=2.15;for(let e=0;e<42;e++)for(let t=0;t<42;t++){let n=i+(t+o())*f,r=a+(e+o())*f,s=Fu(n,r);if(s<3.9)continue;let c=Gu(n,r,s);if(c<.05)continue;let p=c*(.06+.16*(.5+.5*fu(n*.075+14,r*.075-6,2,587)))*l*u;o()>p||d(n,r,s,vm(n,r))}if(n===0)for(let e=0;e<60;e++){let t=a+(e+o())*1.5;for(let e of[-1,1])for(let n of[3.8,4.7,5.9,7.6]){if(o()>.36*l)continue;let r=n+(o()-.5)*.6;if(r<3.7)continue;let a=Lu(t+(o()-.5)*.8,r*e);if(a.x<i||a.x>i+90)continue;let s=Fu(a.x,a.z);s<3.7||d(a.x,a.z,s,vm(a.x,a.z))}}return mm(s,c)}function bm(e,t,n){let r=e*90-45,i=t*90-45,a=zp((Math.imul(e,19349663)^Math.imul(t,83492791)^13260)>>>0),o=[],s=[],c=9.6;for(let e=0;e<10;e++)for(let t=0;t<10;t++){let l=r+(t+.12+.76*a())*c,u=i+(e+.12+.76*a())*c,d=Fu(l,u);if(d<5.2)continue;let f=Ku(l,u),p=.5+.5*fu(l*.075+41,u*.075-23,2,617),m=(.04+.3*((1-Y(6,15,d))*Y(5,6.6,d))+.34*Y(.3,.82,f)+.12*p)*.7*n.bushMul;if(a()>m)continue;let h=Vu(l,u)-.08,g=.62+.9*a()**1.2;if(pm(o,l,h,u,a()*_u,(a()-.5)*.1,(a()-.5)*.1,g,g*(.82+.3*a()),g),a()<.22)s.push(1.08+.08*a(),.98+.04*a(),.7+.06*a());else{let e=.88+.22*a();s.push(e,e*(.96+.08*a()),e*(.84+.12*a()))}}return mm(o,s)}function xm(e,t,n){let r=e*90-45,i=t*90-45,a=zp((Math.imul(e,2938471)^Math.imul(t,73856093)^39518)>>>0),o={mats:[],cols:[]},s={mats:[],cols:[]},c={mats:[],cols:[]};function l(e,t,n,r,i,a=!1){let l=Vu(e,t)-.12*r,u=i*_u,d=(Rp(i*7.13)-.5)*.09,f=(Rp(i*3.71)-.5)*.09,p=r*(.94+.13*Rp(i*5.3)),m=n===`poplar`?s:a?c:o;pm(m.mats,e,l,t,u,d,f,r,p,r);let h=Rp(i*11.7),g=Rp(i*17.3),_=Rp(i*23.9);n===`poplar`?m.cols.push(.86+.14*h,.93+.1*g,.88+.15*_):a?m.cols.push(.98+.06*h,.99+.05*g,.9+.08*_):h>.86?m.cols.push(1.1+.08*g,.99+.06*_,.74+.08*h):m.cols.push(.88+.2*h,.93+.14*g,.82+.2*_)}for(let n of dm){let r=Math.floor((n.x+45)/90),i=Math.floor((n.z+45)/90);r===e&&i===t&&l(n.x,n.z,n.type,n.scale,Rp(Math.sin(n.seed*12.345)*43758.5453),!0)}for(let e=0;e<6;e++)for(let t=0;t<6;t++){let o=r+(t+.16+.68*a())*15,s=i+(e+.16+.68*a())*15;if(Fu(o,s)<11.5)continue;let c=!1;for(let e of dm){let t=o-e.x,n=s-e.z;if(t*t+n*n<64){c=!0;break}}if(c)continue;let u=Ku(o,s),d=Wu(o,s),f=.5+.5*fu(o*.032+31,s*.032-17,2,647),p=Y(.18,.6,u)*(.36+.52*f)*.66;if(p*=1-.45*Y(.55,.95,d),p*=n.treeMul,a()>p)continue;let m=fu(o*.027+21,s*.027-9,2,653)>.08?a()<.78:a()<.12,h=m?.78+.52*a():.74+.62*a()**1.1;l(o,s,m?`poplar`:`broadleaf`,h,a())}return{broad:mm(o.mats,o.cols),poplar:mm(s.mats,s.cols),hero:mm(c.mats,c.cols)}}function Sm(e){let t=new pn;t.name=`vegetation`,e.add(t);let n=Yp(0),r=Yp(1),i=Yp(2),a=Xp(),o=Zp(),s=sm(2),c=sm(1),l=cm(),u=lm(2),d=lm(1),f=um(),p={heightExpr:`clamp( ( position.y - 0.12 ) / 1.9, 0.0, 1.0 )`,weightExpr:`wH * wH * ( 0.55 + 0.45 * wH )`,amp:.17,speed:1,rustle:0,reveal:[268,10,55]},m={heightExpr:`clamp( position.y / 0.7, 0.0, 1.0 )`,weightExpr:`wH * wH * 0.6 + wH * 0.4`,amp:.105,speed:1.35,rustle:0,reveal:[264,9,42]},h={heightExpr:`clamp( position.y / 0.45, 0.0, 1.0 )`,weightExpr:`wH * wH`,amp:.075,speed:1.3,rustle:0,reveal:null},g={heightExpr:`clamp( position.y / 1.6, 0.0, 1.0 )`,weightExpr:`wH * 0.65 + wH * wH * 0.35`,amp:.06,speed:.9,rustle:.025,reveal:[268,10,55]},_={heightExpr:`clamp( ( position.y - 2.0 ) / 7.6, 0.0, 1.0 )`,weightExpr:`wH * wH * ( 0.5 + 0.5 * wH )`,amp:.34,speed:.72,rustle:.055,reveal:[350,20,26]},v={heightExpr:`clamp( ( position.y - 2.4 ) / 12.6, 0.0, 1.0 )`,weightExpr:`wH * wH * ( 0.45 + 0.55 * wH )`,amp:.42,speed:.68,rustle:.05,reveal:[350,20,26]},y=Up(`sun`,p,{roughness:.72,side:2,glow:.46}),b=Wp(`sun`,p),x=Up(`grass`,m,{roughness:.88,side:2,glow:.62}),S=Up(`wild`,h,{roughness:.82,side:2,glow:.32}),C=Up(`bush`,g,{roughness:.9,side:0,glow:.8}),w=Wp(`bush`,g),T=Up(`broad`,_,{roughness:.9,side:0,glow:.95}),E=Wp(`broad`,_),D=Wp(`hero`,_),O=Up(`poplar`,v,{roughness:.9,side:0,glow:.95}),k=Wp(`poplar`,v),A=Np[2],ee=2,j=new Map,M=[],N=1e9,P=1e9,F=new H(11.8,10.9,0),I=!0,te=0,ne=0,re=0,ie=new H;function ae(e,t){return e+`,`+t}function oe(e,t){let n=ae(e,t),r=j.get(n);return r||(r={key:n,cx:e,cz:t,underTier:-1,bushBuilt:!1,treeLod:-1,sun:null,grass:null,wild:null,bush:null,broad:null,poplar:null,hero:null,sunData:null,treeData:null,counts:{sun:0,grass:0,wild:0,bush:0,broad:0,poplar:0,hero:0},tris:0},j.set(n,r)),r}function L(e,n){let r=e[n];r&&(t.remove(r),r.dispose(),e[n]=null,r.customDepthMaterial&&=null)}function R(e){for(let t of[`sun`,`grass`,`wild`,`bush`,`broad`,`poplar`,`hero`])L(e,t);e.underTier=-1,e.bushBuilt=!1,e.treeLod=-1,e.counts={sun:0,grass:0,wild:0,bush:0,broad:0,poplar:0,hero:0},e.tris=0}function se(e){R(e),j.delete(e.key)}function ce(e,t,n,r,i,a,o,s){if(!r||r.count===0)return null;let c=new gi(t,n,r.count);c.instanceMatrix.array.set(r.mats),c.instanceMatrix.needsUpdate=!0,c.instanceColor=new ci(new Float32Array(r.cols),3),c.instanceColor.needsUpdate=!0,c.frustumCulled=!0,c.matrixAutoUpdate=!1,c.castShadow=o,c.receiveShadow=!0;let l=1e9,u=-1e9,d=1e9,f=-1e9,p=r.mats;for(let e=0;e<r.count;e++){let t=p[e*16+12],n=p[e*16+14];t<l&&(l=t),t>u&&(u=t),n<d&&(d=n),n>f&&(f=n)}let m=(u-l)*.5,h=(f-d)*.5,g=Mu(e.cz*90)+i;return ie.set((l+u)*.5,g,(d+f)*.5),c.boundingSphere=new sr(ie.clone(),Math.hypot(m,h,a)+1),s&&(c.customDepthMaterial=s),c}function le(e,a){e.sun&&L(e,`sun`);let o=e.sunData||=hm(e.cx,e.cz,A),s=a===0?A.hiLod?n:r:a===1?r:i,c=Math.max(Math.abs(e.cx-N),Math.abs(e.cz-P)),l=A.sunShadows&&c<=1;e.sun=ce(e,s,y,o,7,4,l,l?b:null),e.sun?(e.sun.name=`sunflowers`,e.sun.receiveShadow=a<=1,t.add(e.sun),e.counts.sun=o.count):e.counts.sun=0}function ue(e,n){e.sun&&L(e,`sun`),e.grass&&L(e,`grass`),e.wild&&L(e,`wild`);let r=performance.now();le(e,n);let i=gm(e.cx,e.cz,n,A);if(e.grass=ce(e,a,x,i,4,2,!1,null),e.grass&&(e.grass.name=`grass`,e.grass.receiveShadow=n<=1,t.add(e.grass)),e.counts.grass=i.count,n<=1){let r=ym(e.cx,e.cz,n,A);e.wild=ce(e,o,S,r,3,1.2,!1,null),e.wild&&(e.wild.name=`wildflowers`,e.wild.receiveShadow=n===0,t.add(e.wild)),e.counts.wild=r.count}else e.counts.wild=0;e.underTier=n,e.tris=0,ne+=performance.now()-r,re++}function de(e){e.bush&&L(e,`bush`);let n=performance.now(),r=bm(e.cx,e.cz,A);e.bush=ce(e,f,C,r,4,3,!0,w),e.bush&&(e.bush.name=`bushes`,t.add(e.bush)),e.counts.bush=r.count,e.bushBuilt=!0,ne+=performance.now()-n,re++}function fe(e,n){e.broad&&L(e,`broad`),e.poplar&&L(e,`poplar`),e.hero&&L(e,`hero`);let r=performance.now();e.treeData||=xm(e.cx,e.cz,A);let i=e.treeData,a=n===0&&A.hiLod,o=a?s:c,f=a?u:d,p=Math.max(Math.abs(e.cx-N),Math.abs(e.cz-P)),m=A.treeShadows&&p<=2;e.broad=ce(e,o,T,i.broad,13,14,m,m?E:null),e.broad&&(e.broad.name=`broadleaf`,t.add(e.broad)),e.poplar=ce(e,f,O,i.poplar,16,17,m,m?k:null),e.poplar&&(e.poplar.name=`poplar`,t.add(e.poplar)),e.hero=ce(e,a?l:n===0?s:c,T,i.hero,16,24,m,a?D:E),e.hero&&(e.hero.name=`hero-trees`,t.add(e.hero)),e.counts.broad=i.broad.count,e.counts.poplar=i.poplar.count,e.counts.hero=i.hero.count,e.treeLod=n,ne+=performance.now()-r,re++}function pe(e,t){let n=Math.round(e/90),r=Math.round(t/90);if(n!==N||r!==P){N=n,P=r;for(let e of[...j.values()]){let t=Math.max(Math.abs(e.cx-n),Math.abs(e.cz-r));t>Mp?se(e):t>jp&&(e.sun&&L(e,`sun`),e.grass&&L(e,`grass`),e.wild&&L(e,`wild`),e.bush&&L(e,`bush`),e.underTier=-1,e.bushBuilt=!1,e.counts.sun=0,e.counts.grass=0,e.counts.wild=0,e.counts.bush=0)}M=[];for(let e=-4;e<=Mp;e++)for(let t=-4;t<=Mp;t++){let i=n+t,a=r+e,o=Math.max(Math.abs(t),Math.abs(e)),s=oe(i,a),c=t*t+e*e,l=o<=1?0:o===2?1:o===3?2:-1;l>=0&&(s.underTier<0||s.underTier>l)&&M.push({kind:`under`,rec:s,tier:l,cheb:o,dist2:c}),o<=jp&&!s.bushBuilt&&M.push({kind:`bush`,rec:s,cheb:o,dist2:c+.2});let u=o<=1?0:1;(s.treeLod<0||s.treeLod>u)&&M.push({kind:`trees`,rec:s,tier:u,cheb:o,dist2:c+.1})}M.sort((e,t)=>e.cheb-t.cheb||e.dist2-t.dist2||(e.kind===`under`?-1:0)-(t.kind===`under`?-1:0))}}function me(e){let t=e.rec;if(e.kind===`under`){let e=Math.max(Math.abs(t.cx-N),Math.abs(t.cz-P)),n=e<=1?0:e===2?1:e===3?2:-1;if(n<0||t.underTier===n||t.underTier>=0&&t.underTier<n)return;ue(t,n)}else if(e.kind===`bush`){if(Math.max(Math.abs(t.cx-N),Math.abs(t.cz-P))>jp||t.bushBuilt)return;de(t)}else if(e.kind===`trees`){let e=Math.max(Math.abs(t.cx-N),Math.abs(t.cz-P));if(e>Mp)return;let n=e<=1?0:1;if(t.treeLod>=0&&t.treeLod<=n)return;fe(t,n)}}function he(e,t){if(!M.length)return;let n=performance.now(),r=0;for(;M.length&&r<t&&(me(M.shift()),r++,!(performance.now()-n>=e)););}function ge(){for(let e of[...j.values()])se(e);j.clear(),M=[],N=1e9,P=1e9,I=!0}function _e(e,t,n){if(e&&F.set(e.x,e.y??0,e.z),typeof n==`number`?Bp.time.value=n:Bp.time.value+=t||.016,pe(F.x,F.z),I){I=!1;let e=[];for(let t of M)t.cheb<=1?me(t):e.push(t);M=e,he(6,4)}else he(te<40?7:4,4);te++}function ve(e){let t=Np[e]||Np[2];e!==ee&&(ee=e,A=t,ge(),_e(F,0))}function ye(){let e=0,t=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0,S=0,C=0,w=0,T=e=>e.geometry.attributes.position.count/3,E=e=>e.attributes.position.count/3;for(let n of j.values())e+=n.counts.sun,t+=n.counts.grass,p+=n.counts.wild,m+=n.counts.bush,h+=n.counts.broad,g+=n.counts.poplar,_+=n.counts.hero||0,n.underTier>=0&&C++,n.treeLod>=0&&w++,n.sun&&(v+=n.counts.sun*T(n.sun)),n.grass&&(y+=n.counts.grass*T(n.grass)),n.wild&&(b+=n.counts.wild*T(n.wild)),n.bush&&(x+=n.counts.bush*T(n.bush)),n.broad&&(S+=n.counts.broad*T(n.broad)),n.poplar&&(S+=n.counts.poplar*T(n.poplar)),n.hero&&(S+=(n.counts.hero||0)*T(n.hero));let D=e=>Math.round(e);return{chunks:j.size,underChunks:C,treeChunks:w,pending:M.length,sun:e,grass:t,wild:p,bush:m,broad:h,poplar:g,hero:_,tris:D(v+y+b+x+S),trisBy:{sun:D(v),grass:D(y),wild:D(b),bush:D(x),trees:D(S)},geo:{sunHi:E(n),sunMid:E(r),sunFar:E(i),grass:E(a),wild:E(o),broadHi:E(s),broadLo:E(c),hero:E(l),poplarHi:E(u),poplarLo:E(d),bush:E(f)},genMs:+ne.toFixed(0),genCount:re}}return{update:_e,setQuality:ve,debug:ye,group:t,materials:{sunMat:y,grassMat:x,wildMat:S,bushMat:C,broadMat:T,poplarMat:O},wind:Bp}}var Cm=-32,wm=102,Tm=26,Em=2,Dm=4,Om=440,km=440,Am=12,jm=12,Mm=3.6,Nm=35.7,Pm=[[0,3.6],[6,3.15],[12,2.65],[18,2.15],[23.5,1.72],[27.5,1.42],[30.5,1.18],[32.8,.92],[34.4,.62],[35.6,.14]],Fm=[{yArm:30.2,rootBot:28.6,rootTop:31.9,wRoot:1.22,tipX:8.8,tipY:30.5,insLen:1.7},{yArm:25,rootBot:23.5,rootTop:26.6,wRoot:1.62,tipX:7.2,tipY:25.3,insLen:1.65},{yArm:20.2,rootBot:18.7,rootTop:21.8,wRoot:1.98,tipX:5.6,tipY:20.5,insLen:1.55}],Im=[];for(let e of Fm)for(let t of[-1,1])Im.push({x:t*e.tipX,y:e.tipY-e.insLen,r:.08,sag:6+(30.2-e.yArm)*.24,bump:1});Im.push({x:0,y:Nm,r:.045,sag:3.6,bump:.55});var Lm=new U(4014151),Rm=new U(6051408),zm=new U(8149056),Bm=new U(0xe6dcc2),Vm=new U(9413775),Hm=new U(0xc9a25a);function Um(){let e=[],t=[],n=[],r=[];function i(r,i,a,o,s,c,l){return e.push(r,i,a),t.push(o,s,c),n.push(l.r,l.g,l.b),e.length/3-1}function a(e,t,n,a,o,s,c,l){let u=t[0]-e[0],d=t[1]-e[1],f=t[2]-e[2],p=n[0]-e[0],m=n[1]-e[1],h=n[2]-e[2],g=d*h-f*m,_=f*p-u*h,v=u*m-d*p,y=Math.hypot(g,_,v)||1;g/=y,_/=y,v/=y;let b=!1;s!==void 0&&g*s+_*c+v*l<0&&(b=!0);let x=i(e[0],e[1],e[2],g,_,v,o),S=i(t[0],t[1],t[2],g,_,v,o),C=i(n[0],n[1],n[2],g,_,v,o),w=i(a[0],a[1],a[2],g,_,v,o);b?r.push(x,C,S,x,w,C):r.push(x,S,C,x,C,w)}function o(e,t,n,r,i=!1){let o=t[0]-e[0],s=t[1]-e[1],c=t[2]-e[2],l=Math.hypot(o,s,c);if(l<1e-4)return;let u=o/l,d=s/l,f=c/l,p=0,m=1,h=0;Math.abs(d)>.92&&(p=1,m=0,h=0);let g=d*h-f*m,_=f*p-u*h,v=u*m-d*p,y=Math.hypot(g,_,v)||1;g/=y,_/=y,v/=y;let b=d*v-f*_,x=f*g-u*v,S=u*_-d*g,C=n*.5,w=[[g+b,_+x,v+S],[-g+b,-_+x,-v+S],[-g-b,-_-x,-v-S],[g-b,_-x,v-S]],T=w.map(t=>[e[0]+t[0]*C,e[1]+t[1]*C,e[2]+t[2]*C]),E=w.map(e=>[t[0]+e[0]*C,t[1]+e[1]*C,t[2]+e[2]*C]);for(let e=0;e<4;e++){let t=e+1&3,n=w[e][0]+w[t][0],i=w[e][1]+w[t][1],o=w[e][2]+w[t][2];a(T[e],T[t],E[t],E[e],r,n,i,o)}i&&(a(T[0],T[1],T[2],T[3],r,-u,-d,-f),a(E[0],E[1],E[2],E[3],r,u,d,f))}function s(t,n,a,o,s,c,l,u,d=!0){if(a<n){let e=n;n=a,a=e;let t=s;s=c,c=t}let f=e.length/3;for(let e=0;e<=l;e++){let r=e/l*Math.PI*2,d=Math.cos(r),f=Math.sin(r),p=d,m=f;i(t+d*s,n,o+f*s,p,0,m,u),i(t+d*c,a,o+f*c,p,0,m,u)}for(let e=0;e<l;e++){let t=f+e*2,n=t+2;r.push(t,t+1,n+1,t,n+1,n)}if(d){let e=i(t,a,o,0,1,0,u),s=i(t,n,o,0,-1,0,u);for(let t=0;t<l;t++){let n=f+t*2,i=n+2;r.push(e,n+1,i+1),r.push(s,i,n)}}}function c(e,t,n,r,i,o,s){let c=e-r/2,l=e+r/2,u=t-i/2,d=t+i/2,f=n-o/2,p=n+o/2;a([c,u,p],[l,u,p],[l,d,p],[c,d,p],s,0,0,1),a([l,u,f],[c,u,f],[c,d,f],[l,d,f],s,0,0,-1),a([l,u,p],[l,u,f],[l,d,f],[l,d,p],s,1,0,0),a([c,u,f],[c,u,p],[c,d,p],[c,d,f],s,-1,0,0),a([c,d,p],[l,d,p],[l,d,f],[c,d,f],s,0,1,0),a([c,u,f],[l,u,f],[l,u,p],[c,u,p],s,0,-1,0)}function l(){let i=new hr;return i.setAttribute(`position`,new W(e,3)),i.setAttribute(`normal`,new W(t,3)),i.setAttribute(`color`,new W(n,3)),i.setIndex(r),i.computeBoundingSphere(),i}return{bar:o,cylinder:s,box:c,build:l}}function Wm(e,t,n){let r=q(e|0,t*13.7|0,311),i=q(e*3.1|0,7,517);n.copy(Lm).lerp(Rm,.25+.55*r);let a=J(J(1-t/26,0,1)**1.7*(.25+.55*i)+(i>.8?.18:0),0,.62);return n.lerp(zm,a),n}function Gm(){let e=Um(),t=Um(),n=new U,r=1;for(let t of[-1,1])for(let i of[-1,1])for(let a=0;a<Pm.length-1;a++){let[o,s]=Pm[a],[c,l]=Pm[a+1],u=.4-o/Nm*.16;Wm(r++,o,n),e.bar([t*s,o,i*s],[t*l,c,i*l],u,n)}for(let t=0;t<Pm.length;t++){let[i,a]=Pm[t],o=.15-i/Nm*.05;Wm(r++,i,n),e.bar([-a,i,a],[a,i,a],o,n),e.bar([a,i,a],[a,i,-a],o,n),e.bar([a,i,-a],[-a,i,-a],o,n),e.bar([-a,i,-a],[-a,i,a],o,n)}for(let t=0;t<Pm.length-1;t++){let[i,a]=Pm[t],[o,s]=Pm[t+1],c=.115-i/Nm*.03,l=t===Pm.length-2;for(let t of[0,1,2,3]){let u=(e,n)=>{switch(t){case 0:return[e===0?-n:n,n];case 1:return[n,e===0?n:-n];case 2:return[e===0?n:-n,-n];default:return[-n,e===0?-n:n]}},[d,f]=u(0,a),[p,m]=u(1,a),[h,g]=u(1,s),[_,v]=u(0,s);Wm(r++,i+2,n),l?e.bar([d,i,f],[h,o,g],c,n):(e.bar([d,i,f],[h,o,g],c,n),Wm(r++,i+4,n),e.bar([p,i,m],[_,o,v],c,n))}}for(let t of Fm)for(let i of[-1,1]){let a=i*t.wRoot,o=[i*t.tipX,t.tipY,0],s=.55,c=[.3,.62];for(let i of[-1,1]){let l=[a,t.rootTop,i*s],u=[a,t.rootBot,i*s];Wm(r++,t.yArm+1,n),e.bar(l,o,.2,n),Wm(r++,t.yArm-1,n),e.bar(u,o,.2,n);let d=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],f=.115;for(let i=0;i<c.length;i++){let a=c[i],s=d(l,o,a),p=d(u,o,a);if(Wm(r++,t.yArm+i,n),e.bar(s,p,f,n),e.bar(u,s,f,n),i>0){let a=d(u,o,c[i-1]);Wm(r++,t.yArm+i+3,n),e.bar(a,s,f,n)}}let p=d(u,o,c[c.length-1]);Wm(r++,t.yArm+2,n),e.bar(p,o,f,n)}for(let i of[.3,.62]){let c=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],l=c([a,t.rootTop,0],o,i),u=c([a,t.rootBot,0],o,i);Wm(r++,t.yArm+5,n),e.bar([l[0],l[1],s],[l[0],l[1],-.55],.11,n),Wm(r++,t.yArm+6,n),e.bar([u[0],u[1],s],[u[0],u[1],-.55],.11,n)}Wm(r++,t.yArm,n),e.bar([i*t.tipX,t.tipY+.12,0],[i*t.tipX,t.tipY-.2,0],.26,n,!0)}for(let t of[-1,1])for(let i of[-1,1])Wm(r++,0,n),e.box(t*Mm,.12,i*Mm,.72,.24,.72,n);for(let e of Fm)for(let n of[-1,1]){let r=n*e.tipX,i=e.tipY-.16,a=e.tipY-e.insLen,o=i-a;t.cylinder(r,a,i,0,.035,.04,6,Vm,!1);for(let e=0;e<4;e++){let n=i-o*(.17+.68*e/3),a=Bm.clone().lerp(Vm,.12+.1*e);t.cylinder(r,n-.075,n+.075,0,.085,.21,8,a,!1),t.cylinder(r,n+.075,n+.075,0,.21,.09,8,a,!0),t.cylinder(r,n-.075,n-.075,0,.21,.09,8,a,!0)}t.cylinder(r,a-.16,a+.06,0,.11,.11,6,Lm,!0)}return t.cylinder(0,35.6,36.040000000000006,0,.2,.06,8,Hm,!0),t.cylinder(0,36,36.160000000000004,0,.11,.11,8,Hm,!0),{steel:e.build(),accessories:t.build()}}var Km=18,qm=5;function Jm(){let e=95*Im.length,t=540*Im.length,n=e*jm,r=new Uint16Array(t*jm),i=0;for(let t=0;t<jm;t++)for(let n=0;n<Im.length;n++){let a=t*e+n*95;for(let e=0;e<Km;e++)for(let t=0;t<qm;t++){let n=a+e*qm+t,o=a+e*qm+(t+1)%qm,s=n+qm,c=o+qm;r[i++]=n,r[i++]=s,r[i++]=o,r[i++]=o,r[i++]=s,r[i++]=c}}return{vertsPerCable:95,vertsPerSpan:e,indicesPerSpan:t,maxVerts:n,indexArr:r}}function Ym(){let e=Jm(),t=new hr,n=new Float32Array(e.maxVerts*3),r=new Float32Array(e.maxVerts*3);t.setAttribute(`position`,new tr(n,3).setUsage(He)),t.setAttribute(`normal`,new tr(r,3).setUsage(He)),t.setIndex(new tr(e.indexArr,1)),t.setDrawRange(0,0),t.boundingSphere=new sr(new H,1e6);let i=new Wa({color:3880241,roughness:.42,metalness:.38,emissive:1380107,emissiveIntensity:.5,side:2,fog:!0});Xm(i,.34,2,1,.68,.38);let a=new G(t,i);return a.frustumCulled=!1,a.castShadow=!1,a.receiveShadow=!1,a.name=`powerline-cables`,{mesh:a,geo:t,pos:n,nor:r,mat:i,layout:e}}function Xm(e,t,n,r,i,a){e.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <opaque_fragment>`,`{
        vec3 rimN = normalize(normal);
        vec3 rimV = normalize(vViewPosition);
        float rimF = pow(1.0 - clamp(dot(rimN, rimV), 0.0, 1.0), ${n.toFixed(2)});
        outgoingLight += vec3(${r.toFixed(2)}, ${i.toFixed(2)}, ${a.toFixed(2)}) * rimF * ${t.toFixed(2)};
      }
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>`pylon-rim-${t}-${n}`}function Zm(e){let t=new pn;t.name=`powerlines`,e.add(t);let{steel:n,accessories:r}=Gm(),i=new Wa({vertexColors:!0,roughness:.52,metalness:.32,color:0xffffff,emissive:1708814,emissiveIntensity:.55,fog:!0});Xm(i,.62,2.4,1,.64,.34);let a=new Wa({vertexColors:!0,roughness:.34,metalness:.12,color:0xffffff,emissive:1708814,emissiveIntensity:.35,fog:!0});Xm(a,.4,2.6,1,.7,.4);let o=new Wa({color:0x9a8f7b,roughness:.95,metalness:0,fog:!0}),s=new gi(n,i,Am);s.name=`pylon-steel`,s.frustumCulled=!1,s.castShadow=!0,s.receiveShadow=!0,s.instanceMatrix.setUsage(He),s.count=0,t.add(s);let c=new gi(r,a,Am);c.name=`pylon-insulators`,c.frustumCulled=!1,c.castShadow=!1,c.receiveShadow=!1,c.instanceMatrix.setUsage(He),c.count=0,t.add(c);let l=new gi(new Ji(1,1,1),o,48);l.name=`pylon-footings`,l.frustumCulled=!1,l.castShadow=!1,l.receiveShadow=!0,l.instanceMatrix.setUsage(He),l.count=0,t.add(l);let u=Ym();t.add(u.mesh);let d=new Map;function f(e){let t=d.get(e);if(t)return t;let n=q(e,11,901),r=q(e,29,902),i=q(e,47,903),a=Cm-e*wm+(n-.5)*2*Dm,o=Lu(a,Tm+(r-.5)*2*Em),s=Iu(a).yaw,c=.94+.1*i,l=Math.cos(s),u=Math.sin(s),f=[[-1,-1],[1,-1],[1,1],[-1,1]],p=-1/0,m=[];for(let[e,t]of f){let n=e*Mm*c,r=t*Mm*c,i=o.x+n*l+r*u,a=o.z-n*u+r*l,s=Vu(i,a);s>p&&(p=s),m.push({x:i,z:a,th:s})}return t={k:e,x:o.x,z:o.z,y:p+.14,yaw:s,scale:c,foots:m,quat:new mt().setFromAxisAngle(new H(0,1,0),s)},d.size>96&&d.clear(),d.set(e,t),t}function p(e,t,n){let r=Math.cos(e.yaw),i=Math.sin(e.yaw),a=t.x*e.scale;return n[0]=e.x+a*r,n[1]=e.y+t.y*e.scale,n[2]=e.z-a*i,n}let m=2,h=1/0,g=new Rt,_=new H,v=new H,y=new H,b=new mt;new H(1,1,1);let x=[0,0,0],S=[0,0,0];function C(e){return{kMin:Math.ceil((Cm-(e+km))/wm),kMax:Math.floor((Cm-(e-Om))/wm)}}function w(e){let{kMin:t,kMax:n}=C(e),r=0,i=0;for(let e=t-1;e<=n+1&&r<Am;e++){let t=f(e);_.set(t.x,t.y,t.z),v.set(t.scale,t.scale,t.scale),g.compose(_,t.quat,v),s.setMatrixAt(r,g),c.setMatrixAt(r,g),r++,Math.cos(t.yaw),Math.sin(t.yaw);for(let e of t.foots){if(i>=48)break;let n=t.y+.24,r=e.th-.9,a=Math.max(.6,n-r);y.set(e.x,(n+r)*.5,e.z),b.setFromAxisAngle(new H(0,1,0),t.yaw),v.set(.92,a,.92),g.compose(y,b,v),l.setMatrixAt(i++,g)}}s.count=r,c.count=r,l.count=i,s.instanceMatrix.needsUpdate=!0,c.instanceMatrix.needsUpdate=!0,l.instanceMatrix.needsUpdate=!0}function T(e){let{kMin:t,kMax:n}=C(e),r=t-1,i=n+1,{pos:a,nor:o,layout:s}=u,{vertsPerCable:c,vertsPerSpan:l}=s,d=0,h=m<=0?4:qm;for(let e=r;e<=i&&d<jm;e++){let t=f(e),n=f(e+1),r=n.x-t.x,i=n.z-t.z,s=Math.hypot(r,i)/wm,u=d*l;for(let r=0;r<Im.length;r++){let i=Im[r];p(t,i,x),p(n,i,S);let l=q(e,r*37+5,771),d=i.sag*s*(.88+.24*l),f=.5*i.bump*(.4+.6*l),g=(r*1.7+e*.4)%6.283,_=Math.cos(g)*f,v=Math.sin(g)*f*.5,y=i.r*(m<=0?1.15:1);for(let e=0;e<=Km;e++){let t=e/Km,n=4*t*(1-t),r=x[0]+(S[0]-x[0])*t+_*n,i=x[1]+(S[1]-x[1])*t-d*n,s=x[2]+(S[2]-x[2])*t+v*n,c=S[0]-x[0]+_*4*(1-2*t),l=S[1]-x[1]-d*4*(1-2*t),f=S[2]-x[2]+v*4*(1-2*t),p=Math.hypot(c,l,f)||1,m=c/p,g=l/p,b=f/p,C=+b-g*0,w=m*0-b*0,T=m*0-g;C=-b,w=0,T=m;let E=Math.hypot(C,w,T);E<.001&&(C=1,w=0,T=0,E=1),C/=E,w/=E,T/=E;let D=w*b-T*g,O=T*m-C*b,k=C*g-w*m;for(let t=0;t<h;t++){let n=t/h*Math.PI*2,c=Math.cos(n),l=Math.sin(n),d=C*c+D*l,f=w*c+O*l,p=T*c+k*l,m=(u+e*h+t)*3;a[m]=r+d*y,a[m+1]=i+f*y,a[m+2]=s+p*y,o[m]=d,o[m+1]=f,o[m+2]=p}}u+=c}d++}u.geo.attributes.position.needsUpdate=!0,u.geo.attributes.normal.needsUpdate=!0,u.geo.setDrawRange(0,d*s.indicesPerSpan)}function E(e,t,n){Number.isFinite(e)&&(w(e),(!Number.isFinite(h)||Math.abs(e-h)>9)&&(T(e),h=e))}function D(e){m=J(e|0,0,2),s.castShadow=m>0,u.mesh.castShadow=m>=2,h=1/0}return E(0,0,0),{update:E,setQuality:D,group:t,towerMesh:s,cables:u.mesh}}var Qm=uu.windX,$m=uu.windZ,eh=170,th=24,nh=16,rh=34,ih=32,ah=160,oh=44,sh=new Rt,ch=new H,lh=new H,uh=new mt,dh=new mt,fh=new mt,ph=new H(1,0,0),mh=new H(0,1,0),hh=new H(0,0,1),gh={pollen:[70,120,170],seeds:[8,16,24],petals:[8,12,16],butterflies:[14,24,32],streaks:[20,32,44]},_h=[{ahead:86,dx:-38,alt:23,yaw:.08,driftA:16,driftB:11,rate:.045,circle:0},{ahead:120,dx:38,alt:34,yaw:.14,driftA:18,driftB:13,rate:.038,circle:0},{ahead:62,dx:-16,alt:18,yaw:-.04,driftA:12,driftB:9,rate:.055,circle:0},{ahead:320,dx:-48,alt:96,yaw:0,driftA:8,driftB:8,rate:.03,circle:15}],vh=[[6,5,0,5],[8,7,6,6],[9,8,7,7]],yh=[0xfff3d6,0xffe08a,0xffc24d,0xff9a3c,0xfff7ea,0x9fd0ff,0xc7b6ff,0xffa68f,0xffe9a8,0xbfe6ff];function bh(e,t,n){let r=n*.5,i=(e-t+r)%n;return i<0&&(i+=n),t+i-r}function xh(){let e=document.createElement(`canvas`);e.width=e.height=64;let t=e.getContext(`2d`),n=t.createRadialGradient(32,32,0,32,32,31);n.addColorStop(0,`rgba(255,253,244,0.95)`),n.addColorStop(.28,`rgba(255,249,226,0.5)`),n.addColorStop(1,`rgba(255,244,210,0)`),t.fillStyle=n,t.fillRect(0,0,64,64),t.strokeStyle=`rgba(255,251,236,0.72)`,t.lineWidth=1.5;for(let e=0;e<15;e++){let n=e/15*_u+.15,r=22+e%3*4;t.beginPath(),t.moveTo(32+Math.cos(n)*7,32+Math.sin(n)*7),t.lineTo(32+Math.cos(n)*r,32+Math.sin(n)*r),t.stroke()}t.fillStyle=`rgba(255,255,250,0.95)`,t.beginPath(),t.arc(32,32,2.7,0,_u),t.fill();let r=new Wi(e);return r.colorSpace=Ie,r.needsUpdate=!0,r}function Sh(e){let t=new hr,n=new Float32Array(e*3),r=new Float32Array(e*3),i=new Float32Array(e);t.setAttribute(`position`,new tr(n,3).setUsage(He)),t.setAttribute(`aColor`,new tr(r,3).setUsage(He)),t.setAttribute(`aSize`,new tr(i,1).setUsage(He)),t.setDrawRange(0,0),t.boundingSphere=new sr(new H,1e6);let a=new Ha({uniforms:{uPx:{value:900}},vertexShader:`
      attribute vec3 aColor;
      attribute float aSize;
      uniform float uPx;
      varying vec3 vColor;
      void main() {
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mv;
        float dist = max(0.5, -mv.z);
        gl_PointSize = clamp(aSize * uPx / dist, 1.0, 300.0);
        vColor = aColor;
      }
    `,fragmentShader:`
      precision highp float;
      varying vec3 vColor;
      void main() {
        vec2 c = gl_PointCoord - 0.5;
        float d = length(c) * 2.0;
        if (d > 1.0) discard;
        float halo = exp(-d * d * 5.0) * (1.0 - d);
        float core = exp(-d * d * 28.0);
        float a = clamp(halo * 0.72 + core * 0.65, 0.0, 1.0);
        gl_FragColor = vec4(vColor * a, 1.0);
      }
    `,transparent:!0,depthWrite:!1,depthTest:!0,blending:2,fog:!1}),o=new Vi(t,a);return o.frustumCulled=!1,o.renderOrder=13,o.name=`ambient-burst`,{points:o,geo:t,mat:a,pos:n,col:r,size:i,maxPoints:e}}function Ch(){let e=new hr,t=new Float32Array(510),n=new Float32Array(680);for(let e=0;e<eh;e++){let r=q(e,1,4101),i=q(e,2,4103),a=q(e,3,4105),o=q(e,4,4107);t[e*3]=r,t[e*3+1]=i,t[e*3+2]=a,n[e*4]=.09+o*.2,n[e*4+1]=q(e,5,4109),n[e*4+2]=.35+q(e,6,4111)*.9,n[e*4+3]=q(e,7,4113)}e.setAttribute(`position`,new tr(new Float32Array(510),3)),e.setAttribute(`aSeed`,new tr(t,3)),e.setAttribute(`aParam`,new tr(n,4)),e.boundingSphere=new sr(new H,1e6);let r=new Ha({uniforms:{uTime:{value:0},uPlayer:{value:new H},uWind:{value:new V(Qm,$m)},uPx:{value:900}},vertexShader:`
      attribute vec3 aSeed;
      attribute vec4 aParam;
      uniform float uTime;
      uniform vec3 uPlayer;
      uniform vec2 uWind;
      uniform float uPx;
      varying vec3 vColor;
      varying float vFade;
      void main() {
        vec3 box = vec3(62.0, 10.5, 66.0);
        vec3 base = aSeed * box;
        float t = uTime;
        float sp = 0.35 + 0.75 * aParam.z;
        vec3 drift;
        drift.x = uWind.x * t * sp + sin(t * 0.42 + aSeed.z * 31.0 + aSeed.x * 7.0) * 1.7;
        drift.z = uWind.y * t * sp + cos(t * 0.37 + aSeed.x * 27.0 + aSeed.y * 5.0) * 1.7;
        drift.y = sin(t * 0.55 + aSeed.y * 23.0 + aSeed.x * 11.0) * 0.9 + sin(t * 0.21 + aSeed.z * 17.0) * 0.5;
        vec3 p = base + drift;
        vec3 center = vec3(uPlayer.x, uPlayer.y + 3.5, uPlayer.z - 8.0);
        p = mod(p - center + box * 0.5, box) - box * 0.5 + center;
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mv;
        float dist = max(0.4, -mv.z);
        float tw = 0.35 + 0.65 * pow(0.5 + 0.5 * sin(t * (1.3 + 1.7 * aSeed.y) + aParam.y * 6.2831), 2.0);
        gl_PointSize = clamp(aParam.x * uPx / dist * (0.7 + 0.3 * tw), 1.0, 54.0);
        vColor = mix(vec3(1.0, 0.84, 0.48), vec3(1.0, 0.62, 0.24), aParam.w) * (0.36 + 0.72 * tw);
        vFade = smoothstep(0.5, 2.3, dist);
      }
    `,fragmentShader:`
      precision highp float;
      varying vec3 vColor;
      varying float vFade;
      void main() {
        vec2 c = gl_PointCoord - 0.5;
        float d = length(c) * 2.0;
        if (d > 1.0) discard;
        float a = exp(-d * d * 5.5) * (1.0 - d);
        gl_FragColor = vec4(vColor * a * vFade, 1.0);
      }
    `,transparent:!0,depthWrite:!1,depthTest:!0,blending:2,fog:!1}),i=new Vi(e,r);return i.frustumCulled=!1,i.renderOrder=10,i.name=`ambient-pollen`,{points:i,geo:e,mat:r,count:eh}}function wh(){let e=new hr,t=new Float32Array(72),n=new Float32Array(96);for(let e=0;e<th;e++)t[e*3]=q(e,11,4201),t[e*3+1]=q(e,12,4203),t[e*3+2]=q(e,13,4205),n[e*4]=.46+q(e,14,4207)*.46,n[e*4+1]=q(e,15,4209)*6.283,n[e*4+2]=.45+q(e,16,4211)*.6,n[e*4+3]=q(e,17,4213);e.setAttribute(`position`,new tr(new Float32Array(72),3)),e.setAttribute(`aSeed`,new tr(t,3)),e.setAttribute(`aParam`,new tr(n,4)),e.boundingSphere=new sr(new H,1e6);let r=xh(),i=new Ha({uniforms:{uTime:{value:0},uPlayer:{value:new H},uWind:{value:new V(Qm,$m)},uPx:{value:900},uMap:{value:r}},vertexShader:`
      attribute vec3 aSeed;
      attribute vec4 aParam;
      uniform float uTime;
      uniform vec3 uPlayer;
      uniform vec2 uWind;
      uniform float uPx;
      varying float vAlpha;
      void main() {
        vec3 box = vec3(46.0, 11.0, 54.0);
        vec3 base = aSeed * box;
        float t = uTime;
        float sp = 0.3 + 0.55 * aParam.z;
        vec3 drift;
        drift.x = uWind.x * t * sp + sin(t * 0.31 + aSeed.z * 23.0) * 2.4 + sin(t * 0.7 + aSeed.x * 17.0) * 0.8;
        drift.z = uWind.y * t * sp + cos(t * 0.27 + aSeed.x * 19.0) * 2.4;
        drift.y = sin(t * 0.38 + aSeed.y * 21.0 + aSeed.x * 9.0) * 1.2 - 0.12 * t * 0.2;
        vec3 p = base + drift;
        vec3 center = vec3(uPlayer.x, uPlayer.y + 3.9, uPlayer.z - 9.0);
        p = mod(p - center + box * 0.5, box) - box * 0.5 + center;
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mv;
        float dist = max(0.5, -mv.z);
        float rot = aParam.y + t * (0.25 + 0.5 * aParam.w);
        float c = cos(rot), s = sin(rot);
        // rotate the sprite via gl_PointCoord trick in fragment? keep simple: spin
        gl_PointSize = clamp(aParam.x * uPx / dist, 2.0, 84.0);
        vAlpha = smoothstep(1.6, 4.6, dist) * (0.36 + 0.28 * aParam.w);
        c += 0.0; s += 0.0;
      }
    `,fragmentShader:`
      precision highp float;
      uniform sampler2D uMap;
      varying float vAlpha;
      void main() {
        vec4 t = texture2D(uMap, gl_PointCoord);
        float a = t.a * vAlpha;
        if (a < 0.01) discard;
        gl_FragColor = vec4(vec3(1.0, 0.97, 0.88) * t.rgb, a);
      }
    `,transparent:!0,depthWrite:!1,depthTest:!0,blending:1,fog:!1}),a=new Vi(e,i);return a.frustumCulled=!1,a.renderOrder=11,a.name=`ambient-seeds`,{points:a,geo:e,mat:i,tex:r,count:th}}function Th(){let e=[0,0,-.26,-.23,.015,-.04,-.17,.05,.28,0,.08,.66,.17,.05,.28,.23,.015,-.04],t=[],n=new U,r=[.62,.82,1,1,1,.82];for(let e=0;e<6;e++)n.setRGB(r[e],r[e]*.97,r[e]*.92,Le),t.push(n.r,n.g,n.b);let i=[0,1,2,0,2,5,5,2,3,5,3,4],a=new hr;return a.setAttribute(`position`,new W(e,3)),a.setAttribute(`color`,new W(t,3)),a.setIndex(i),a.computeVertexNormals(),a}var Eh=[0xffd05a,0xffe4a0,0xffb85a,0xfff0cc,0xf2a25a,0xf0cf72,0xffc86a,0xe8b45a];function Dh(){let e=new gi(Th(),new Wa({vertexColors:!0,roughness:.72,metalness:0,side:2,color:0xffffff,fog:!0}),nh);e.name=`ambient-petals`,e.frustumCulled=!1,e.castShadow=!1,e.receiveShadow=!1,e.instanceMatrix.setUsage(He),e.count=0;let t=[],n=new U;for(let r=0;r<nh;r++)t.push({sx:q(r,21,4301),sy:q(r,22,4303),sz:q(r,23,4305),ph:q(r,24,4307)*_u,speed:.4+q(r,25,4309)*.7,size:.38+q(r,26,4311)*.38,rx:(q(r,27,4313)-.5)*3.4,ry:(q(r,28,4315)-.5)*2.6,rz:(q(r,29,4317)-.5)*3,color:Eh[Math.floor(q(r,30,4319)*Eh.length)]}),n.setHex(t[r].color,Ie),e.setColorAt(r,n);return e.instanceColor&&(e.instanceColor.needsUpdate=!0),{mesh:e,data:t,count:nh}}function Oh(){let e=[[.02,0,0],[.05,.01,.17],[.22,.02,.25],[.46,.06,.13],[.35,.03,-.07],[.21,0,-.23],[.05,0,-.13]],t=[],n=[],r=[],i=[.74,.95,1,1,.94,.84,.72];for(let r=0;r<e.length;r++)t.push(e[r][0],e[r][1],e[r][2]),n.push(i[r],i[r],i[r]);for(let t=1;t<e.length-1;t++)r.push(0,t,t+1);let a=new hr;return a.setAttribute(`position`,new W(t,3)),a.setAttribute(`color`,new W(n,3)),a.setIndex(r),a.computeVertexNormals(),a}function kh(){let e=new gi(Oh(),new qr({vertexColors:!0,side:2,color:0xffffff,fog:!0}),68);e.name=`ambient-butterfly-wings`,e.frustumCulled=!1,e.castShadow=!1,e.instanceMatrix.setUsage(He),e.count=0;let t=new Yi(.03,.2,2,5);t.rotateX(Math.PI/2);let n=new gi(t,new qr({color:3812386,fog:!0}),rh);n.name=`ambient-butterfly-bodies`,n.frustumCulled=!1,n.castShadow=!1,n.instanceMatrix.setUsage(He),n.count=0;let r=[],i=new U;for(let t=0;t<rh;t++){r.push({init:!1,spawns:0,homeX:0,homeZ:0,groundY:0,alt:1.5,r1:2,r2:2,ph:0,flapRate:20,size:1,age:2});let n=Math.floor(q(t,77,3303)*yh.length);i.setHex(yh[n],Ie),e.setColorAt(t*2,i),e.setColorAt(t*2+1,i)}e.instanceColor&&(e.instanceColor.needsUpdate=!0);let a=new pn;return a.add(e,n),{group:a,wings:e,bodies:n,data:r,count:0}}function Ah(){let e=[[0,0,0],[.26,0,.16],[.68,.04,.34],[1.16,.1,.64],[.92,.05,.5],[.44,.01,.22],[.06,0,.08]],t=[],n=[];for(let n of e)t.push(n[0],n[1],n[2]);for(let t=1;t<e.length-1;t++)n.push(0,t,t+1);let r=new hr;return r.setAttribute(`position`,new W(t,3)),r.setIndex(n),r.computeVertexNormals(),r}function jh(){let e=new gi(Ah(),new qr({color:2367260,side:2,fog:!0}),64);return e.name=`ambient-birds`,e.frustumCulled=!1,e.castShadow=!1,e.instanceMatrix.setUsage(He),e.count=0,{mesh:e,list:[],count:0}}function Mh(){let e=new hr,t=new Float32Array(264),n=new Float32Array(88);for(let e=0;e<oh;e++){let r=q(e,41,4401),i=q(e,42,4403),a=q(e,43,4405);for(let o=0;o<2;o++){let s=(e*2+o)*3;t[s]=r,t[s+1]=i,t[s+2]=a,n[e*2+o]=o}}e.setAttribute(`position`,new tr(t,3)),e.setAttribute(`aEnd`,new tr(n,1)),e.boundingSphere=new sr(new H,1e6);let r=new Ha({uniforms:{uTime:{value:0},uPlayer:{value:new H},uForward:{value:new V(0,-1)},uRight:{value:new V(1,0)},uBoost:{value:0}},vertexShader:`
      attribute float aEnd;
      uniform float uTime;
      uniform vec3 uPlayer;
      uniform vec2 uForward;
      uniform vec2 uRight;
      uniform float uBoost;
      varying float vAlpha;
      void main() {
        float ang = position.x * 6.28318;
        float rad = 1.6 + position.y * 5.8;
        float phase = fract(position.z + uTime * (0.72 + 0.55 * position.y));
        float along = mix(-30.0, 14.0, phase);
        float len = (1.3 + 3.0 * position.y) * (0.22 + 0.78 * uBoost);
        vec3 fwd = vec3(uForward.x, 0.0, uForward.y);
        vec3 rgt = vec3(uRight.x, 0.0, uRight.y);
        vec3 base = uPlayer + vec3(0.0, 1.4, 0.0);
        vec3 p = base
          + rgt * (cos(ang) * rad)
          + vec3(0.0, 1.0, 0.0) * (0.2 + 0.45 * sin(ang * 2.0) + position.y * 0.5)
          + fwd * (along + aEnd * len);
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mv;
        float edge = smoothstep(0.0, 0.1, phase) * (1.0 - smoothstep(0.8, 1.0, phase));
        vAlpha = uBoost * edge * (0.5 + 0.5 * position.y) * smoothstep(1.2, 3.2, -mv.z);
      }
    `,fragmentShader:`
      precision highp float;
      varying float vAlpha;
      void main() {
        gl_FragColor = vec4(vec3(1.0, 0.95, 0.82) * vAlpha * 0.85, 1.0);
      }
    `,transparent:!0,depthWrite:!1,depthTest:!0,blending:2,fog:!1}),i=new Fi(e,r);return i.frustumCulled=!1,i.renderOrder=14,i.name=`ambient-boost-streaks`,i.visible=!1,{lines:i,geo:e,mat:r,count:0}}function Nh(e){let t=new pn;t.name=`ambient`,e.add(t);let n=Ch(),r=wh(),i=Dh(),a=kh(),o=jh(),s=Mh(),c=Sh(ah);t.add(n.points,r.points,i.mesh,a.group,o.mesh,s.lines,c.points);let l=2,u=gh,d=32,f=[],p=[],m=0;new H;let h=0,g=0,_=0,v=!1,y=900;function b(){let e=vh[l];f=[];for(let t=0;t<_h.length;t++)for(let n=0;n<e[t]&&f.length<ih;n++)f.push({f:t,j:n});o.count=f.length,o.mesh.count=f.length*2}function x(e){l=J(e|0,0,2),u={pollen:gh.pollen[l],seeds:gh.seeds[l],petals:gh.petals[l],butterflies:gh.butterflies[l],streaks:gh.streaks[l]},n.geo.setDrawRange(0,u.pollen),r.geo.setDrawRange(0,u.seeds),i.mesh.count=0,d=u.butterflies,a.count=d,a.wings.count=d*2,a.bodies.count=d,s.geo.setDrawRange(0,u.streaks*2),s.count=u.streaks,b()}function S(e,t,n){let r=a.data[e],i=q(e+r.spawns*37,5,3301),o=q(e+r.spawns*53,9,3307),s=q(e+r.spawns*71,13,3313),c=q(e+r.spawns*89,17,3319),l=t-(n?5+i*46:44+i*30),u=null,d=-1;for(let t=0;t<2;t++){let n=((e+r.spawns)%2==0?1:-1)*(t===0?1:-1)*(4.8+o*11.5),i=Lu(l+(t===0?0:c*6-3),n),a=Wu(i.x,i.z)+s*.25;a>d&&(d=a,u=i)}r.homeX=u.x,r.homeZ=u.z,r.groundY=Vu(u.x,u.z),r.alt=1.3+s*1.15,r.r1=1+c*2.2,r.r2=1+i*2.2,r.ph=o*_u,r.flapRate=15+s*11,r.size=.92+c*.38,r.age=n?2:0,r.spawns++,r.init=!0}function C(e){if(!e)return;let t=e.x??0,n=e.y??0,r=e.z??0;p.push({x:t,y:n,z:r,vx:0,vy:.38,vz:0,life:.27,maxLife:.27,s0:1,s1:3.3,r:1.55,g:1,b:.38});for(let e=0;e<15;e++){let e=Math.random(),i=Math.random(),a=Math.random(),o=e*_u,s=.15+i*.9,c=1.5+a*4.2,l=Math.sqrt(Math.max(.05,1-s*s*.55));p.push({x:t,y:n,z:r,vx:Math.cos(o)*c*l,vy:s*c+.95,vz:Math.sin(o)*c*l,life:.48+i*.42,maxLife:.9,s0:.32+a*.24,s1:.1,r:1.75+e*.6,g:1.12+i*.45,b:.36+a*.5})}p.length>136&&p.splice(0,p.length-136)}function w(e,t,l,b,x){if(!l)return;e=J(e||0,0,.06);let C=t||0;h=l.x,g=l.y,_=l.z,v=!0,y=(typeof window<`u`&&window.innerHeight||900)*Math.min(typeof window<`u`&&window.devicePixelRatio||1,1.5)*.93,n.mat.uniforms.uTime.value=C,n.mat.uniforms.uPlayer.value.set(h,g,_),n.mat.uniforms.uPx.value=y,r.mat.uniforms.uTime.value=C,r.mat.uniforms.uPlayer.value.set(h,g,_),r.mat.uniforms.uPx.value=y;{let e=u.petals,t={x:44,y:10,z:50},n=h,r=g+3.6,a=_-8,o=x&&Number.isFinite(x.yaw)?x.yaw:0,s=h+Math.sin(o)*8,c=_+Math.cos(o)*8;for(let o=0;o<e;o++){let e=i.data[o],l=e.speed,u=e.sx*t.x+Qm*C*.55*l+Math.sin(C*.7+e.ph)*1.8,d=e.sz*t.z+$m*C*.55*l+Math.cos(C*.53+e.ph*1.3)*1.8,f=e.sy*t.y+Math.sin(C*.9+e.ph*2)*.9;u=bh(u,n,t.x),d=bh(d,a,t.z),f=bh(f,r,t.y);let p=Y(3,6,Math.hypot(u-s,(f-(g+2.2))*1.4,d-c)),m=e.size*p;ch.set(u,f,d),uh.setFromEuler(D.set(C*e.rx+e.ph,C*e.ry+e.ph*1.7,C*e.rz+e.ph*.6)),lh.set(m,m,m),sh.compose(ch,uh,lh),i.mesh.setMatrixAt(o,sh)}i.mesh.count=e,i.mesh.instanceMatrix.needsUpdate=!0}{let t=mh;for(let n=0;n<d;n++){let r=a.data[n];r.init||S(n,_,r.spawns===0),(r.homeZ>_+42||r.homeZ<_-90)&&S(n,_,!1),r.age+=e;let i=r.ph,o=Math.sin(C*.52+i)*r.r1+Math.sin(C*.21+i*2)*r.r1*.55,s=Math.cos(C*.44+i*1.7)*r.r2+Math.sin(C*.18+i)*r.r2*.45,c=r.homeX+o,l=r.homeZ+s,u=r.groundY+r.alt+Math.sin(C*.8+i*2.3)*.32+Math.sin(C*1.9+i)*.07,d=Math.cos(C*.52+i)*r.r1*.52+Math.cos(C*.21+i*2)*r.r1*.55*.21,f=-Math.sin(C*.44+i*1.7)*r.r2*.44-Math.sin(C*.18+i)*r.r2*.45*.18,p=Math.cos(C*.8+i*2.3)*.26,m=Math.atan2(-d,-f),h=J(Math.atan2(p,Math.hypot(d,f)+.4)*.55,-.35,.35),g=J(.28*Math.sin(C*.83+i*1.9),-.35,.35),v=r.size*Y(0,.9,r.age),y=.16+.92*(.5+.5*Math.sin(C*r.flapRate+i*3));uh.setFromAxisAngle(t,m),dh.setFromAxisAngle(ph,h),uh.multiply(dh),dh.setFromAxisAngle(hh,g),uh.multiply(dh),ch.set(c,u,l),dh.setFromAxisAngle(hh,y),fh.copy(uh).multiply(dh),lh.set(v,v,v),sh.compose(ch,fh,lh),a.wings.setMatrixAt(n*2,sh),dh.setFromAxisAngle(hh,-y),fh.copy(uh).multiply(dh),lh.set(-v,v,v),sh.compose(ch,fh,lh),a.wings.setMatrixAt(n*2+1,sh),lh.set(v*1.25,v*1.25,v*1.25),sh.compose(ch,uh,lh),a.bodies.setMatrixAt(n,sh)}a.wings.count=d*2,a.bodies.count=d,a.wings.instanceMatrix.needsUpdate=!0,a.bodies.instanceMatrix.needsUpdate=!0}{let e=mh,t=f.length;for(let n=0;n<t;n++){let{f:t,j:r}=f[n],i=_h[t],a,s,c,l,u=0,d=0;if(i.circle>0){let e=C*.17+r*.86+t*1.3,n=i.circle*(.62+r%3*.26)+2.2*Math.sin(C*.21+r),o=h+i.dx+Math.sin(C*.05+1)*6,u=g+i.alt+3*Math.sin(C*.13+t),f=_-i.ahead+Math.cos(C*.04+t)*6;a=o+Math.cos(e)*n,c=f+Math.sin(e)*n*.72,s=u+2.4*Math.sin(C*.5+r*1.1)+r%2*1.2;let p=-Math.sin(e),m=Math.cos(e)*.72;l=Math.atan2(-p,-m),d=.22}else{let e=Math.ceil(r/2),n=r===0?0:r%2==1?1:-1,o=(q(t*17+r,3,4501)-.5)*2.6,f=(q(t*17+r,7,4503)-.5)*2.2,p=1+.1*Math.sin(C*.27+t*1.7+r*.3),m=h+i.dx+i.driftA*Math.sin(C*i.rate+t*1.7),v=g+i.alt+3.5*Math.sin(C*i.rate*1.4+t*2.1),y=_-i.ahead-.25*i.driftB*Math.sin(C*i.rate*.7+t);a=m+n*(e*4.4+1.4)*p+o,c=y+e*3.7*p+f,s=v+e*.42+Math.sin(C*1.1+r*1.9+t)*.65,l=i.yaw+.1*Math.sin(C*.21+t+r*.22),u=.04*Math.sin(C*.5+r),d=.12*Math.sin(C*.33+r*.7+t)}let p=1.5+q(t*13+r,11,4511)*.55,m=.24+.66*J((.5+.5*Math.sin(C*.4+t*1.9+r*.37))*1.5-.1,0,1),v=5+r%3*.55+ +(t===3),y=.05+m*(.5+.5*Math.sin(C*v+r*1.7+t*2.3));uh.setFromAxisAngle(e,l),dh.setFromAxisAngle(ph,u),uh.multiply(dh),dh.setFromAxisAngle(hh,d),uh.multiply(dh),ch.set(a,s,c),dh.setFromAxisAngle(hh,y),fh.copy(uh).multiply(dh),lh.set(p,p,p),sh.compose(ch,fh,lh),o.mesh.setMatrixAt(n*2,sh),dh.setFromAxisAngle(hh,-y),fh.copy(uh).multiply(dh),lh.set(-p,p,p),sh.compose(ch,fh,lh),o.mesh.setMatrixAt(n*2+1,sh)}o.mesh.count=t*2,o.mesh.instanceMatrix.needsUpdate=!0}{let t=x&&(x.boosting||x.boostVis!==void 0&&x.boostVis>.7&&x.speed>12)?1:0;m+=(t-m)*(1-Math.exp(-6*e));let n=x&&Number.isFinite(x.yaw)?x.yaw:0;s.mat.uniforms.uForward.value.set(-Math.sin(n),-Math.cos(n)),s.mat.uniforms.uRight.value.set(Math.cos(n),-Math.sin(n)),s.mat.uniforms.uPlayer.value.set(h,g,_),s.mat.uniforms.uTime.value=C,s.mat.uniforms.uBoost.value=m,s.lines.visible=m>.015}{for(let t=p.length-1;t>=0;t--){let n=p[t];n.life-=e,n.life<=0?p.splice(t,1):(n.x+=n.vx*e,n.y+=n.vy*e,n.z+=n.vz*e,n.vy-=3.4*e,n.vx*=1-1.1*e,n.vz*=1-1.1*e)}let t=c.pos,n=c.col,r=c.size,i=Math.min(p.length,ah);for(let e=0;e<i;e++){let i=p[e],a=J(i.life/i.maxLife,0,1),o=a*a*(3-2*a)*.55+a*.45,s=e*3;t[s]=i.x,t[s+1]=i.y,t[s+2]=i.z,n[s]=i.r*o,n[s+1]=i.g*o,n[s+2]=i.b*o,r[e]=i.s1+(i.s0-i.s1)*a}c.geo.setDrawRange(0,i),c.geo.attributes.position.needsUpdate=!0,c.geo.attributes.aColor.needsUpdate=!0,c.geo.attributes.aSize.needsUpdate=!0,c.mat.uniforms.uPx.value=y}}function T(e){x(e);for(let e=0;e<rh;e++)e>=d?a.data[e].init=!1:!a.data[e].init&&v&&S(e,_,!0)}function E(){p.length=0,m=0;for(let e=0;e<rh;e++)a.data[e].init=!1,a.data[e].spawns=0;v=!1}let D=new Jt;return x(2),{update:w,setQuality:T,burst:C,reset:E,group:t}}var Ph=-18,Fh=56,Ih=108,Lh=108,Rh=48,zh=2.38,Bh=-.7,Vh=3.1,Hh=.36,Uh=352,Wh=new mt;new mt;var Gh=new Jt,Kh=new Rt,qh=new H,Jh=new H;new H(0,1,0);function Yh(e){let t=Ph-e*Fh,n=[],r,i=q(e,7,2401);r=e===0?`opening`:i<.3?`weave`:i<.54?`arc`:i<.66?`cluster`:i<.84?`detour`:`slalom`;let a=(r,i,a,o)=>{let s=Lu(t-i,a),c=Vu(s.x,s.z);n.push({id:e*64+r+1e5,x:s.x,y:c+o,z:s.z,phase:q(e,r*13+3,2417)*Math.PI*2})};if(r===`opening`){let e=[0,11,22,33.5,45],t=[0,1.35,-1.35,1.45,-1.05],n=[1.55,1.68,1.72,1.82,1.7];for(let r=0;r<e.length;r++)a(r,e[r],t[r],n[r])}else if(r===`weave`){let t=10.6+q(e,13,2413)*1.9,n=q(e,17,2419)>.5?1:-1,r=1.3+q(e,19,2421)*.5;for(let i=0;i<4;i++){let o=Math.sin(i*1.2+(n>0?0:Math.PI))*r+(q(e,i,2423)-.5)*.25;a(i,i*t,J(o,-1.85,1.85),1.52+.16*Math.sin(i*.8+1)+.12*q(e,i+9,2429))}}else if(r===`arc`){let t=9.6+q(e,29,2437)*1.4,n=(q(e,31,2439)-.5)*1.2,r=q(e,37,2441)>.5?1:-1,i=[1.34,1.98,2.32,2.02];for(let e=0;e<4;e++){let o=n+Math.sin(e/3*Math.PI)*.85*r;a(e,e*t,J(o,-1.8,1.8),i[e])}}else if(r===`cluster`){let t=(q(e,41,2443)-.5)*2,n=1.6+q(e,43,2447)*.28;a(0,0,J(t,-1.6,1.6),n),a(1,9.2,J(t+.85,-1.8,1.8),n+.38),a(2,18.4,J(t-.8,-1.8,1.8),n+.16),q(e,47,2451)>.42&&a(3,33.5,J(t+.3,-1.6,1.6),1.62+q(e,49,2453)*.26)}else if(r===`detour`){let n=t-22,r=Lu(n,9.5),i=Lu(n,-9.5),o=Wu(r.x,r.z)>=Wu(i.x,i.z)?1:-1;q(e,61,2467)>.8&&(o=-o),a(0,0,.55,1.58),a(1,11,-1.05,1.72),a(2,22,.9,1.66),a(3,34,-.8,1.74),a(4,45.5,.5,1.64);let s=[[12.5,4.8,2.35],[22.5,8.8,2.85],[32.5,10.8,3.05],[42,8.4,2.8]];for(let e=0;e<s.length;e++){let[t,n,r]=s[e];a(5+e,t,n*o,r)}}else{let t=10+q(e,67,2473)*1.6,n=1.45+q(e,71,2477)*.35;for(let r=0;r<5;r++){let i=(r%2==0?1:-1)*n*(.82+.18*((r*7+e)%3)/2);a(r,r*t,J(i,-1.85,1.85),1.55+.15*Math.sin(r*1.3+q(e,73,2479)*3))}}return n}function Xh(){let e=[],t=[],n=[],r=new U,i=(i,a,o,s,c,l,u)=>{for(let d=0;d<i;d++){let f=u+d/i*Math.PI*2,p=Math.cos(f),m=Math.sin(f),h=e.length/3;for(let n=0;n<=5;n++){let i=n/5,u=Math.sin(Math.PI*i**.68)**.82*s,d=a+i*o;for(let n=0;n<=2;n++){let a=n/2*2-1,o=a*u,s=p*d-m*o,f=m*d+p*o,h=c+.045*Math.sin(Math.PI*i)*(1-.55*a*a)-.045*i*i;e.push(s,f,h);let g=i**1.25,_=l*(.74+.26*(1-.4*a*a));r.setRGB((.5+.98*g)*_,(.18+.62*g)*_,(.02+.11*g)*_,Le),t.push(r.r,r.g,r.b)}}for(let e=0;e<5;e++)for(let t=0;t<2;t++){let r=h+e*3+t,i=r+1,a=r+3,o=a+1;n.push(r,a,i,i,a,o)}}};i(8,.055,.2,.115,0,1,0),i(5,.028,.125,.074,.036,1.1,Math.PI/5);let a=new hr;return a.setAttribute(`position`,new W(e,3)),a.setAttribute(`color`,new W(t,3)),a.setIndex(n),a.computeVertexNormals(),a}function Zh(e){let t=new hr,n=new Float32Array(e*3),r=new Float32Array(e*3),i=new Float32Array(e);t.setAttribute(`position`,new tr(n,3).setUsage(He)),t.setAttribute(`aColor`,new tr(r,3).setUsage(He)),t.setAttribute(`aSize`,new tr(i,1).setUsage(He)),t.setDrawRange(0,0),t.boundingSphere=new sr(new H,1e6);let a=new Ha({uniforms:{uPx:{value:900}},vertexShader:`
      attribute vec3 aColor;
      attribute float aSize;
      uniform float uPx;
      varying vec3 vColor;
      varying float vFade;
      void main() {
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mv;
        float dist = max(0.5, -mv.z);
        gl_PointSize = clamp(aSize * uPx / dist, 1.0, 260.0);
        vColor = aColor;
        vFade = smoothstep(0.8, 4.2, dist);
      }
    `,fragmentShader:`
      precision highp float;
      varying vec3 vColor;
      varying float vFade;
      void main() {
        vec2 c = gl_PointCoord - 0.5;
        float d = length(c) * 2.0;
        if (d > 1.0) discard;
        float halo = exp(-d * d * 4.8) * (1.0 - d);
        float core = exp(-d * d * 30.0);
        float a = clamp(halo * 0.68 + core * 0.55, 0.0, 1.0) * vFade;
        gl_FragColor = vec4(vColor * a, 1.0);
      }
    `,transparent:!0,depthWrite:!1,depthTest:!0,blending:2,fog:!1}),o=new Vi(t,a);return o.frustumCulled=!1,o.renderOrder=12,o.name=`sunpetal-glow`,{points:o,geo:t,mat:a,pos:n,col:r,size:i,maxPoints:e}}function Qh(e){let t=new pn;t.name=`collectibles`,e.add(t);let n=new gi(Xh(),new qr({vertexColors:!0,toneMapped:!1,side:2,fog:!0}),Rh);n.name=`sunpetal-blossoms`,n.frustumCulled=!1,n.castShadow=!1,n.instanceMatrix.setUsage(He),n.count=0,t.add(n);let r=new ja(.072,10,8);r.translate(0,0,.062);let i=new gi(r,new qr({color:new U(2.05,1.15,.32),toneMapped:!1,fog:!0}),Rh);i.name=`sunpetal-cores`,i.frustumCulled=!1,i.castShadow=!1,i.instanceMatrix.setUsage(He),i.count=0,t.add(i);let a=Zh(Uh);t.add(a.points);let o=2,s=3,c=14,l=new Set,u=new Map,d=[],f=new Map,p=0;function m(e){let t=f.get(e);return t||(t=Yh(e),f.size>48&&f.clear(),f.set(e,t)),t}function h(e,t,n,r){d.push({x:e,y:t,z:n,vx:0,vy:.35,vz:0,life:.26,maxLife:.26,s0:.9,s1:3,r:1.55,g:1,b:.36});for(let i=0;i<r;i++){let r=Math.random(),i=Math.random(),a=Math.random(),o=r*Math.PI*2,s=.22+i*.9,c=1.3+a*3.8,l=Math.sqrt(Math.max(.05,1-s*s*.6));d.push({x:e,y:t,z:n,vx:Math.cos(o)*c*l,vy:s*c+.85,vz:Math.sin(o)*c*l,life:.44+i*.32,maxLife:.76,s0:.3+a*.22,s1:.09,r:1.75+r*.6,g:1.12+i*.45,b:.36+a*.45})}d.length>140&&d.splice(0,d.length-140)}function g(e,t){l.add(e.id),u.set(e.id,{x:e.x,y:e.y,z:e.z,t:0,phase:e.phase}),h(e.x,e.y,e.z,c),t&&t({position:new H(e.x,e.y,e.z),value:1})}function _(e,t,r,o){if(!r)return;e=J(e||0,0,.06);let c=r.x,f=r.y,h=r.z;for(let[t,n]of u)n.t+=e,n.t>=Hh&&u.delete(t);for(let t=d.length-1;t>=0;t--){let n=d[t];n.life-=e,n.life<=0?d.splice(t,1):(n.x+=n.vx*e,n.y+=n.vy*e,n.z+=n.vz*e,n.vy-=3.4*e,n.vx*=1-1.2*e,n.vz*=1-1.2*e)}let _=h-Ih,v=h+Lh,y=Math.ceil((Ph-(v+46))/Fh),b=Math.floor((Ph-_)/Fh),x=0,S=0,C=a.pos,w=a.col,T=a.size,E=t,D=(e,t,r,a,o)=>{if(x>=Rh)return;let c=o>=0?J(o/Hh,0,1):-1,l=c>=0?c:0,u=.12*Math.sin(E*1.65+a),d=(1+.14*Math.sin(a*3.7))*(c>=0?(1+.8*l)*(1-l*l):1),f=t+u+(c>=0?.85*l:0),p=E*.55+a+l*5,m=.24+.36*Math.sin(E*.52+a*1.3),h=-.22+.09*Math.sin(E*1.05+a*2);if(Gh.set(h,m,p,`YXZ`),Wh.setFromEuler(Gh),qh.set(e,f,r),Jh.set(d,d,d),Kh.compose(qh,Wh,Jh),n.setMatrixAt(x,Kh),i.setMatrixAt(x,Kh),S<Uh){let t=.5+.5*Math.sin(E*2.4+a*2),n=(1.12+.26*t)*(c>=0?1+1.5*l:1),i=c>=0?(1-l)**1.35:1,o=S*3;C[o]=e,C[o+1]=f,C[o+2]=r;let u=(.5+.18*t)*i;w[o]=1.2*u,w[o+1]=.64*u,w[o+2]=.18*u,T[S]=n,S++;for(let t=0;t<s&&!(S>=Uh);t++){let n=E*1.9+a+t*2.094,o=(.36+.07*Math.sin(E*2.1+t*1.3+a))*(c>=0?1+2.4*l:1),s=f+.24*Math.sin(E*2.7+t*2.1+a)+(c>=0?.55*l:0),u=S*3;C[u]=e+Math.cos(n)*o,C[u+1]=s,C[u+2]=r+Math.sin(n)*o*.8;let d=(.5+.5*Math.sin(E*5.2+t*2.7+a*3))*i;w[u]=1.9*d,w[u+1]=1.28*d,w[u+2]=.55*d,T[S]=.11+.05*Math.sin(E*3.3+t*1.7+a),S++}}x++};for(let e=y;e<=b;e++){let t=m(e);for(let e=0;e<t.length;e++){let n=t[e];if(!l.has(n.id)){if(Math.abs(n.z-h)<6.5){let e=n.x-c,t=n.z-h;if(e*e+t*t<=zh*zh&&n.y-f>=Bh&&n.y-f<=Vh){g(n,o);continue}}D(n.x,n.y,n.z,n.phase,-1)}}}for(let e of u.values())D(e.x,e.y,e.z,e.phase,e.t);p=x,n.count=x,i.count=x,n.instanceMatrix.needsUpdate=!0,i.instanceMatrix.needsUpdate=!0;for(let e=0;e<d.length&&S<Uh;e++){let t=d[e],n=J(t.life/t.maxLife,0,1),r=n*n*(3-2*n)*.55+n*.45,i=S*3;C[i]=t.x,C[i+1]=t.y,C[i+2]=t.z,w[i]=t.r*r,w[i+1]=t.g*r,w[i+2]=t.b*r,T[S]=t.s1+(t.s0-t.s1)*n,S++}a.geo.setDrawRange(0,S),a.geo.attributes.position.needsUpdate=!0,a.geo.attributes.aColor.needsUpdate=!0,a.geo.attributes.aSize.needsUpdate=!0;let O=(typeof window<`u`&&window.innerHeight||900)*Math.min(typeof window<`u`&&window.devicePixelRatio||1,1.5);a.mat.uniforms.uPx.value=O*.93}function v(){l.clear(),u.clear(),d.length=0,p=0,n.count=0,i.count=0,a.geo.setDrawRange(0,0)}function y(e){o=J(e|0,0,2),s=o===0?0:o===1?2:3,c=o===0?7:o===1?11:14}return y(2),{update:_,reset:v,setQuality:y,group:t,get activeCount(){return p},get collectedCount(){return l.size}}}var $h=-64,eg=-21,tg=-140,ng=48,rg=114,ig=-200,ag=350,og=440,sg=150,cg=5,lg=13.55,ug=3.08,Q={stone:0x9d8e77,stoneDark:8352867,stoneLight:0xb3a48b,plaster:0xead9b6,plasterShade:0xd9c39a,woodDark:5914411,wood:8018235,woodLight:0x9c7750,canvas:0xe9dabc,canvasWarm:0xdfc99c,gold:0xc9a25a,red:0xb83a2c,grass:7310908,grassDark:5798452,leaves:5208630,leavesLight:7115842,door:5979431,iron:3814704},dg=[0xf2b21e,0xf7ecd2,0xe86a4a,0x9a7ad0,0xf08a2e,0xffd76a,0xe98a9a];function fg(){let e=[],t=[],n=[],r=[],i=new Rt,a=new _t,o=new H,s=new H,c=new U;function l(e){c=e&&e.isColor?e:new U(e)}let u=(e,t,n)=>new U(e,t,n);function d(r,l,u,d,f,p){return o.set(r,l,u).applyMatrix4(i),s.set(d,f,p).applyMatrix3(a).normalize(),e.push(o.x,o.y,o.z),t.push(s.x,s.y,s.z),n.push(c.r,c.g,c.b),e.length/3-1}function f(e,t,n,i){if(i){let r=t[0]-e[0],a=t[1]-e[1],o=t[2]-e[2],s=n[0]-e[0],c=n[1]-e[1],l=n[2]-e[2],u=a*l-o*c,d=o*s-r*l,f=r*c-a*s;if(u*i[0]+d*i[1]+f*i[2]<0){let e=t;t=n,n=e}}let a=t[0]-e[0],o=t[1]-e[1],s=t[2]-e[2],c=n[0]-e[0],l=n[1]-e[1],u=n[2]-e[2],f=o*u-s*l,p=s*c-a*u,m=a*l-o*c,h=Math.hypot(f,p,m);if(h<1e-8)return;f/=h,p/=h,m/=h;let g=d(e[0],e[1],e[2],f,p,m),_=d(t[0],t[1],t[2],f,p,m),v=d(n[0],n[1],n[2],f,p,m);r.push(g,_,v)}function p(e,t,n,i,a,o){if(l(a),o){let r=t[0]-e[0],a=t[1]-e[1],s=t[2]-e[2],c=n[0]-e[0],l=n[1]-e[1],u=n[2]-e[2],d=a*u-s*l,f=s*c-r*u,p=r*l-a*c;if(d*o[0]+f*o[1]+p*o[2]<0){let e=t;t=i,i=e}}let s=t[0]-e[0],c=t[1]-e[1],u=t[2]-e[2],f=n[0]-e[0],p=n[1]-e[1],m=n[2]-e[2],h=c*m-u*p,g=u*f-s*m,_=s*p-c*f,v=Math.hypot(h,g,_);if(v<1e-8)return;h/=v,g/=v,_/=v;let y=d(e[0],e[1],e[2],h,g,_),b=d(t[0],t[1],t[2],h,g,_),x=d(n[0],n[1],n[2],h,g,_),S=d(i[0],i[1],i[2],h,g,_);r.push(y,b,x,y,x,S)}function m(e,t,n,r,i,a,s,c=0,u=0,d=0){l(s);let f=r*.5,m=i*.5,h=a*.5,g=new Jt(c,u,d),_=new Rt().makeRotationFromEuler(g),v=(r,i,a)=>(o.set(r,i,a).applyMatrix4(_),[o.x+e,o.y+t,o.z+n]),y=(e,t,n)=>(o.set(e,t,n).applyMatrix4(_),[o.x,o.y,o.z]),b=[v(-f,-m,h),v(f,-m,h),v(f,m,h),v(-f,m,h),v(-f,-m,-h),v(f,-m,-h),v(f,m,-h),v(-f,m,-h)],x=[[0,1,2,3,y(0,0,1)],[5,4,7,6,y(0,0,-1)],[1,5,6,2,y(1,0,0)],[4,0,3,7,y(-1,0,0)],[3,2,6,7,y(0,1,0)],[4,5,1,0,y(0,-1,0)]];for(let[e,t,n,r,i]of x)p(b[e],b[t],b[n],b[r],s,i)}function h(u,f,p,m={}){let h=e.length/3,g=u.length,_=[];for(let e=0;e<g;e++){let t=u[Math.max(0,e-1)],n=u[Math.min(g-1,e+1)],r=n[0]-t[0],i=n[1]-t[1],a=Math.hypot(r,i)||1;_.push([i/a,-r/a])}for(let r=0;r<g;r++){let[d,m]=u[r];for(let u=0;u<=f;u++){let h=u/f*_u,g=Math.cos(h),v=Math.sin(h),y=_[r][0]*g,b=_[r][1],x=_[r][0]*v;l(typeof p==`function`?p(m,h,r):p),o.set(g*d,m,v*d).applyMatrix4(i),s.set(y,b,x).applyMatrix3(a).normalize(),e.push(o.x,o.y,o.z),t.push(s.x,s.y,s.z),n.push(c.r,c.g,c.b)}}let v=f+1;for(let e=0;e<g-1;e++)for(let t=0;t<f;t++){let n=h+e*v+t,i=n+1,a=n+v,o=a+1;r.push(n,a,i,i,a,o)}let y=(t,n)=>{let[i,a]=u[t];if(i<1e-4)return;l(typeof p==`function`?p(a,0,t):p);let o=d(0,a,0,0,n?1:-1,0),s=e.length/3;for(let e=0;e<=f;e++){let t=e/f*_u;d(Math.cos(t)*i,a,Math.sin(t)*i,0,n?1:-1,0)}for(let e=0;e<f;e++)n?r.push(o,s+e,s+e+1):r.push(o,s+e+1,s+e)};m.capBottom&&y(0,!1),m.capTop&&y(g-1,!0)}function g(u,d,f,p,m,h=5,g=8,_=1,v=1,y=1){l(m);let b=e.length/3;for(let r=0;r<=h;r++){let l=r/h*Math.PI,p=Math.sin(l),m=Math.cos(l);for(let r=0;r<=g;r++){let l=r/g*_u,h=p*Math.cos(l)*v,b=m*_,x=p*Math.sin(l)*y,S=p*Math.cos(l)/v,C=m/_,w=p*Math.sin(l)/y,T=Math.hypot(S,C,w)||1;o.set(h+u,b+d,x+f).applyMatrix4(i),s.set(S/T,C/T,w/T).applyMatrix3(a).normalize(),e.push(o.x,o.y,o.z),t.push(s.x,s.y,s.z),n.push(c.r,c.g,c.b)}}let x=g+1;for(let e=0;e<h;e++)for(let t=0;t<g;t++){let n=b+e*x+t,i=n+1,a=n+x,o=a+1;r.push(n,a,i,i,a,o)}}function _(e){i.copy(e),a.getNormalMatrix(e)}function v(){i.identity(),a.identity()}function y(){let i=new hr;return i.setAttribute(`position`,new W(e,3)),i.setAttribute(`normal`,new W(t,3)),i.setAttribute(`color`,new W(n,3)),i.setIndex(r),i.computeBoundingSphere(),i}return{box:m,quad:p,tri:f,lathe:h,sphere:g,setMatrix:_,identity:v,build:y,setColor:l,hdr:u}}function pg(){let e=fg(),t=new U,n=(e,n,r)=>t.copy(new U(e)).lerp(new U(n),J(r,0,1));e.lathe([[5.6,-2.2],[5.4,-1.2],[5,-.35],[4.4,.18],[3.7,.46],[3.15,.52]],16,(e,t)=>{let r=.5+.5*Math.sin(t*5+e*2);return n(Q.grassDark,Q.grass,.35+.5*r+.15*Math.sin(t*11))},{capTop:!0}),e.lathe([[3.35,.25],[3.3,.9],[3.02,1.05]],16,(e,t)=>n(Q.stoneDark,Q.stone,.35+.35*Math.sin(t*7+e*3)),{capTop:!0}),e.lathe([[3.02,.95],[2.9,2],[2.82,3.2],[2.78,3.9],[2.68,5.4],[2.55,7],[2.4,8.6],[2.24,10.2],[2.08,11.5],[1.98,12.35]],16,(e,t)=>{let r=.5+.5*Math.sin(t*6+e*1.7);if(e<3.9){let i=.5+.5*Math.sin(e*4.4+Math.sin(t*3)*.9);return n(Q.stoneDark,Q.stoneLight,.25+.42*i+.2*r)}return n(Q.plasterShade,Q.plaster,.55+.3*r+.12*Math.sin(e*.9))},{capTop:!1});for(let[t,n]of[[1.25,2.98],[2.35,2.9],[3.75,2.8]])e.lathe([[n,t-.09],[n+.08,t],[n,t+.09]],16,Q.stoneLight);e.lathe([[2.5,6.78],[2.54,6.9],[2.54,7.1],[2.48,7.2]],16,Q.woodDark),e.lathe([[3.1,6.92],[3.16,7.02],[3.1,7.12],[2.45,7.14]],16,(e,t)=>n(Q.wood,Q.woodDark,.4+.3*Math.sin(t*9)));for(let t=0;t<12;t++){let n=t/12*_u+.13,r=Math.cos(n)*2.98,i=Math.sin(n)*2.98;e.box(r,7.55,i,.09,.72,.09,Q.woodDark,0,-n,0),e.box(Math.cos(n)*2.65,6.78,Math.sin(n)*2.65,.08,.42,.08,Q.woodDark,.5*Math.sin(n),0,.5*Math.cos(n))}e.lathe([[2.96,7.86],[3.02,7.92],[2.96,7.98],[2.9,7.92]],16,Q.wood),e.lathe([[2.55,12.22],[2.62,12.36],[2.56,12.52]],16,Q.woodDark),e.lathe([[2.48,12.5],[2.42,13.15],[2.2,13.85],[1.78,14.55],[1.18,15.15],[.5,15.62],[.16,15.82]],16,(e,t)=>{let r=.5+.5*Math.sin(e*9);return n(Q.woodDark,Q.wood,.28+.38*r+.16*Math.sin(t*8))},{capTop:!1});for(let t=0;t<8;t++){let n=t/8*_u+.2,r=Math.cos(n),i=Math.sin(n);e.box(r*2.16,13.2,i*2.16,.1,1.1,.12,Q.woodDark,0,-n,.42)}e.lathe([[.22,15.8],[.18,16.2],[.06,16.45]],8,Q.gold),e.sphere(0,16.5,0,.17,Q.gold,5,8),e.box(0,17.15,0,.07,1.45,.07,Q.iron);{let t=[.03,17.82,0],n=[.86,17.72,.08],r=[.58,17.58,.05],i=[.9,17.45,-.02],a=[.03,17.48,0];e.quad(t,n,r,a,Q.red,[0,0,1]),e.quad(t,a,r,n,Q.red,[0,0,-1]),e.quad(a,r,i,[.04,17.4,0],Q.red,[0,0,1]),e.quad(a,[.04,17.4,0],i,r,Q.red,[0,0,-1])}e.box(0,1.62,2.86,1.22,2.16,.32,Q.woodDark),e.box(0,2.74,2.86,1.22,.42,.34,Q.woodDark),e.sphere(0,2.74,2.86,.61,Q.woodDark,5,10,1,1,.26),e.box(0,1.56,3.04,.94,1.86,.07,Q.door),e.box(0,1.56,3.08,.07,1.9,.05,Q.woodDark),e.box(-.38,1.56,3.08,.07,1.9,.05,Q.woodDark),e.box(.38,1.56,3.08,.07,1.9,.05,Q.woodDark),e.box(0,1.34,3.1,.62,.1,.05,Q.iron),e.sphere(.26,1.5,3.12,.065,Q.gold,4,6),e.box(0,.42,3.42,1.9,.3,.9,Q.stoneLight),e.box(0,.26,4,2.3,.26,.8,Q.stone),e.box(.95,2.35,2.9,.06,.06,.5,Q.iron),e.box(.95,2.26,3.12,.04,.24,.04,Q.iron);let r=[{a:0,y:5.5,w:.62,h:.84},{a:-.52,y:9.3,w:.58,h:.78},{a:.98,y:8.4,w:.56,h:.76},{a:2.15,y:6.2,w:.56,h:.76}],i=[];for(let t of r){let n=2.66-(t.y-4)*.075,r=Math.sin(t.a)*n,a=Math.cos(t.a)*n;e.box(r,t.y,a,t.w+.24,t.h+.26,.2,Q.woodDark,0,t.a,0),e.box(r,t.y-t.h*.5-.2,a,t.w+.4,.1,.3,Q.stoneLight,0,t.a,0);let o=n+.11,s=Math.sin(t.a)*o,c=Math.cos(t.a)*o;e.box(s,t.y,c,.06,t.h,.08,Q.woodDark,0,t.a,0),e.box(s,t.y+.05,c,t.w,.06,.08,Q.woodDark,0,t.a,0),i.push({x:Math.sin(t.a)*(n+.06),y:t.y,z:Math.cos(t.a)*(n+.06),w:t.w,h:t.h,a:t.a})}let a=[0,.16,-.14,.1];for(let t=0;t<4;t++){let n=t/3,r=4.55-n*.4,i=a[t];e.box(Math.sin(i)*r,.48+n*.03,Math.cos(i)*r,.72,.12,.56,t%2?Q.stoneLight:Q.stone,.04,i,0)}[[.52,4.15,.95,.62],[.82,3.95,.72,.5],[1.12,4.05,1,.64],[2.42,4,.86,.56],[2.72,3.85,.66,.46],[3.72,3.95,.9,.58],[4.02,4.1,.68,.48],[5.35,4.05,1.05,.66],[5.72,3.9,.8,.54],[4.55,4.25,.72,.5],[1.75,4.3,.78,.52]].forEach(([t,n,r,i],a)=>{let o=Math.sin(t)*n,s=Math.cos(t)*n,c=a%3==0?Q.leavesLight:Q.leaves;e.sphere(o,.55+i*.32,s,r*.8,c,5,8,.78,1,1),e.sphere(o+r*.5,.52+i*.28,s-r*.3,r*.55,Q.leaves,4,7,.8,1,1)});let o=[];for(let t=0;t<46;t++){let n=q(t,3,5101),r=q(t,7,5103),i=q(t,11,5105),a=n*_u,s=3.35+r*1.15,c=Math.sin(a)*s,l=Math.cos(a)*s;if(l>2.4&&Math.abs(c)<1.25)continue;let u=.34+i*.34,d=dg[Math.floor(q(t,17,5107)*dg.length)];e.box(c,.5+u*.5,l,.055,u,.055,Q.leaves),e.sphere(c,.56+u,l,.1+i*.08,d,4,7),o.push({x:c,z:l,h:u})}for(let[t,n,r]of[[-.55,4.3,2.2],[-.8,4.6,2.5],[.9,4.35,2.05],[2.5,4.4,2.3]]){let i=Math.sin(t)*n,a=Math.cos(t)*n;e.box(i,.45+r*.5,a,.09,r,.09,Q.leaves);let o=[Math.sin(t)*-.35,.42,.84],s=Math.hypot(...o),c=o[0]/s,l=o[1]/s,u=o[2]/s,d=i+c*.06,f=.45+r,p=a+u*.06,m=u,h=-c,g=Math.hypot(m,h)||1,_=[m/g,0,h/g],v=[l*_[2]-u*_[1],u*_[0]-c*_[2],c*_[1]-l*_[0]],y=(e,t)=>{let n=Math.cos(t)*e,r=Math.sin(t)*e;return[d+_[0]*n+v[0]*r,f+_[1]*n+v[1]*r,p+_[2]*n+v[2]*r]};for(let t=0;t<10;t++){let n=t/10*_u,r=(t+1)/10*_u;e.setColor(t%2?0xffc233:0xffb11f),e.tri(y(.13,n),y(.44,n+.16),y(.44,r-.16),[c,l,u]),e.setColor(t%2?0xffb11f:0xffc233),e.tri(y(.13,n),y(.44,r-.16),y(.13,r),[c,l,u])}e.sphere(d+c*.03,f+l*.03,p+u*.03,.16,4860950,4,8,1,1,.45)}e.box(0,lg,2.42,.56,.56,.75,Q.woodDark),e.box(0,lg,2.96,.5,.5,.34,Q.wood),e.box(0,lg,3.12,.24,.24,.24,Q.iron),e.sphere(0,lg,3.22,.15,Q.gold,4,8);let s=fg();for(let e of i)s.box(e.x,e.y,e.z,e.w,e.h,.09,s.hdr(2.35,1.52,.6),0,e.a,0);return s.sphere(.95,2.14,3.12,.115,s.hdr(2.9,1.85,.72),4,7),{body:e.build(),glow:s.build()}}function mg(){let e=fg();for(let t=0;t<4;t++){let n=new Rt().makeRotationZ(t/4*_u);e.setMatrix(n),e.box(0,3.55,0,.22,7.1,.18,Q.woodDark),e.box(0,.1,.02,.34,.5,.26,Q.iron),e.box(-.76,4.05,.02,.1,5.6,.1,Q.wood),e.box(.76,4.05,.02,.1,5.6,.1,Q.wood);for(let t=0;t<9;t++){let n=1.35+t*.67;e.box(0,n,.02,1.56,.085,.085,Q.woodLight)}e.box(0,5.7,.02,1.9,.07,.07,Q.wood,0,0,.72),e.box(0,6.45,.02,1.9,.07,.07,Q.wood,0,0,-.72),e.box(0,2,.02,1.9,.07,.07,Q.wood,0,0,.72);let r=t%2==0?Q.canvas:Q.canvasWarm;e.box(0,4.55,-.045,1.42,4.2,.05,r),e.box(0,6.86,-.02,1.56,.16,.14,Q.woodDark),e.box(0,7.12,.02,.3,.22,.22,Q.woodDark),e.sphere(0,7.28,.02,.11,Q.gold,4,6),e.identity()}return e.build()}function hg(){let e=fg();e.box(0,.62,0,1.9,1.2,1.9,Q.wood),e.box(0,1.26,0,2.08,.16,2.08,Q.woodDark),e.box(0,.1,0,1.8,.16,1.8,Q.woodDark);for(let[t,n]of[[-1,-1],[1,-1],[1,1],[-1,1]])e.box(t*.78,2.1,n*.78,.055,1.9,.055,Q.iron,n*.2,0,-t*.2);let t=[0xf4e3bd,0xf0ad3e,0xf4e3bd,0xd9603e],n=[[1.55,2.8],[2.7,3.25],[3.9,4.3],[4.9,5.9],[5.35,7.6],[5.15,9.25],[4.35,10.65],[3.15,11.65],[1.8,12.25],[.55,12.55]];for(let r=0;r<12;r++){let i=r/12*_u,a=(r+1)/12*_u,o=t[r%t.length];for(let t=0;t<n.length-1;t++){let[r,s]=n[t],[c,l]=n[t+1],u=[Math.cos(i)*r,s,Math.sin(i)*r],d=[Math.cos(a)*r,s,Math.sin(a)*r],f=[Math.cos(a)*c,l,Math.sin(a)*c],p=[Math.cos(i)*c,l,Math.sin(i)*c],m=(i+a)*.5,h=[Math.cos(m),.35,Math.sin(m)];e.quad(u,d,f,p,o,h)}}e.lathe([[1.55,2.72],[1.7,2.86],[1.55,2.98]],12,Q.woodDark),e.box(0,2.45,0,.24,.7,.24,Q.iron);let r=fg();return r.sphere(0,2.55,0,.3,r.hdr(3,1.75,.6),4,7),{body:e.build(),glow:r.build()}}function gg(e){if(e===0){let e=Lu($h,eg),t=Lu(-30,0);return{x:e.x,z:e.z,yaw:Math.atan2(t.x-e.x,t.z-e.z),scale:.86,speed:.66,phase:.6,hero:!1}}if(e===1){let e=Lu(tg,ng),t=Lu(-60,0);return{x:e.x,z:e.z,yaw:Math.atan2(t.x-e.x,t.z-e.z),scale:.96,speed:.5,phase:1.4,hero:!0}}if(e===2){let e=Lu(-70,0);return{x:rg,z:ig,yaw:Math.atan2(e.x-rg,e.z-ig),scale:.78,speed:.6,phase:2.3,hero:!1}}let t=e>=3?-190-(e-2)*ag:$h-e*ag,n=Lu(t,e%2==0?46:-46),r=Lu(t+80,0),i=q(e,3,5001);return{x:n.x,z:n.z,yaw:Math.atan2(r.x-n.x,r.z-n.z),scale:.88+.14*i,speed:.45+.2*q(e,5,5003),phase:e*1.7,hero:!1}}function _g(e){return e===0?$h:e===1?tg:e===2?-190:e>=3?-190-(e-2)*ag:$h-e*ag}function vg(e){let t=new pn;t.name=`landmarks`,e.add(t);let{body:n,glow:r}=pg(),i=mg(),a=new Wa({vertexColors:!0,roughness:.84,metalness:.02,fog:!0}),o=new qr({vertexColors:!0,toneMapped:!1,fog:!0}),s=new Wa({vertexColors:!0,roughness:.78,metalness:.02,fog:!0}),c=[];for(let e=0;e<cg;e++){let e=new pn;e.name=`windmill`;let l=new G(n,a);l.castShadow=!0,l.receiveShadow=!0;let u=new G(r,o),d=new G(i,s);d.position.set(0,lg,ug),d.castShadow=!0,d.receiveShadow=!1,e.add(l,u,d),e.visible=!1,t.add(e),c.push({group:e,sails:d,slot:null})}let l=(()=>{let{body:e,glow:n}=hg(),r=new pn;r.name=`hotair-balloon`;let i=new G(e,new Wa({vertexColors:!0,roughness:.72,metalness:0,fog:!0}));i.castShadow=!1,i.receiveShadow=!1;let a=new G(n,new qr({vertexColors:!0,toneMapped:!1,fog:!1}));return r.add(i,a),r.scale.setScalar(1),t.add(r),r})(),u=new Map;function d(e){let t=u.get(e);return t||(t=gg(e),t.y=Vu(t.x,t.z),u.size>40&&u.clear(),u.set(e,t),t)}let f=2,p=cg,m=NaN,h=[];function g(e){let t=[],n=e<-190?Math.round((-190-e)/ag)+2:0,r=Math.min(-4,n-3),i=Math.max(8,n+3);for(let n=r;n<=i;n++){let r=_g(n);if(r<e-og-100||r>e+sg+100)continue;let i=d(n);i.z>=e-og&&i.z<=e+sg&&t.push({k:n,s:i})}t.sort((t,n)=>{let r=+!!t.s.hero,i=+!!n.s.hero;return r===i?Math.abs(t.s.z-e)-Math.abs(n.s.z-e):i-r}),h=t.slice(0,p)}function _(){for(let e=0;e<c.length;e++){let t=c[e],n=h[e];if(!n){t.group.visible=!1,t.slot=null;continue}let r=n.s;t.slot!==n.k&&(t.slot=n.k,t.group.position.set(r.x,r.y+.12,r.z),t.group.rotation.y=r.yaw,t.group.scale.setScalar(r.scale)),t.group.visible=!0,t.sails.rotation.z=r.speed*0+0,t.sails.userData.speed=r.speed,t.sails.userData.phase=r.phase}}function v(e,t,n){let r=n?.z??0,i=n?.x??0,a=n?.y??0;(!Number.isFinite(m)||Math.abs(r-m)>6)&&(g(r),_(),m=r);for(let e of c){if(!e.group.visible)continue;let n=e.sails.userData.speed??.55,r=e.sails.userData.phase??0;e.sails.rotation.z=-(t*n+r)}let o=t||0;l.position.set(i-42+10*Math.sin(o*.045+.4),a+46+3*Math.sin(o*.13+1.2),r-180+9*Math.cos(o*.038)),l.rotation.y=o*.06,l.rotation.z=.045*Math.sin(o*.21)}function y(e){f=J(e|0,0,2),p=f===0?2:cg,m=NaN}return v(0,0,{x:11.8,y:10.9,z:0}),{update:v,setQuality:y,group:t}}function yg(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new hr;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=bg(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=bg(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function bg(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new tr(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}var xg=11,Sg=16,Cg=176,wg=.47,Tg=1.5,Eg=.1,Dg=.086,Og=.036,kg=1/120;function Ag(e){return(wg+1.03*(e/15)**1.16)/10}function jg(e){return Eg*(.93+e/15*.14)}var Mg=new Float32Array(Sg),Ng=new Float32Array(15);for(let e=0;e<Sg;e++)Mg[e]=Ag(e);for(let e=0;e<15;e++)Ng[e]=jg(e);var Pg=[],Fg=[],Ig=[],Lg=[];function Rg(e,t,n,r){Pg.push(e),Fg.push(t),Ig.push(n),Lg.push(r)}for(let e=0;e<Sg;e++)for(let t=0;t<xg;t++){let n=e*xg+t;if(t<10&&Rg(n,n+1,Mg[e],1),e<15&&Rg(n,n+xg,Ng[e],.98),e<15&&t<10){let t=Math.hypot(Mg[e],Ng[e]);Rg(n,n+xg+1,t,.44),Rg(n+1,n+xg,t,.44)}t<9&&Rg(n,n+2,Mg[e]*2,.22),e<14&&Rg(n,n+22,Ng[e]+Ng[e+1],.1)}var zg=Pg.length,Bg=new Int16Array(Pg),Vg=new Int16Array(Fg),Hg=new Float32Array(Ig),Ug=new Float32Array(Lg),Wg=new U(9047060),Gg=new U(0xbc121b),Kg=new U(0xd4181e),qg=new U(0xe62425),Jg=new U(4392460),Yg=new U(0xffd67a),Xg=new U(0xe5a632),Zg=new U(0xa5641a),Qg=new U(7291149),$g=new H,e_=new H,t_=new H;function n_(e,t={}){let n={level:2},r=new pn;r.name=`cape`,r.frustumCulled=!1;let i=new Float32Array(528),a=new Float32Array(528),o=new Float32Array(352),s=[];for(let e=0;e<Sg;e++)for(let t=0;t<xg;t++){let n=e*xg+t;if(o[n*2]=t/10,o[n*2+1]=1-e/15,e<15&&t<10){let e=n,t=n+1,r=n+xg,i=n+xg+1;s.push(e,r,t,t,r,i)}}let c=new hr,l=new tr(i,3);l.setUsage(He),c.setAttribute(`position`,l);let u=new tr(a,3);u.setUsage(He),c.setAttribute(`color`,u),c.setAttribute(`uv`,new tr(o,2)),c.setIndex(s);let d=new Ga({color:0xffffff,vertexColors:!0,roughness:.86,metalness:0,sheen:.12,sheenColor:new U(0xff4a22),sheenRoughness:.7,side:2,envMapIntensity:.25});d.shadowSide=2;let f=new G(c,d);f.name=`cape-cloth`,f.frustumCulled=!1,f.castShadow=!0,f.receiveShadow=!0,f.renderOrder=1;let p=new Float32Array(258),m=new Float32Array(258),h=new Float32Array(172),g=[];function _(e,t){for(let n=0;n<t;n++){let r=e+n*2;if(h[r*2]=0,h[r*2+1]=n/(t-1),h[(r+1)*2]=1,h[(r+1)*2+1]=n/(t-1),n<t-1){let e=r+1,t=r+2,n=r+3;g.push(r,t,e,e,t,n)}}}_(0,xg),_(22,Sg),_(54,Sg);let v=new hr;v.setAttribute(`position`,new tr(p,3).setUsage(He)),v.setAttribute(`color`,new tr(m,3).setUsage(He)),v.setAttribute(`uv`,new tr(h,2)),v.setIndex(g);let y=new Wa({color:0xffffff,vertexColors:!0,metalness:.62,roughness:.36,side:2,emissive:new U(5911560),emissiveIntensity:.42,envMapIntensity:1.2});y.shadowSide=2;let b=new G(v,y);b.name=`cape-trim`,b.frustumCulled=!1,b.castShadow=!0,b.receiveShadow=!0,b.renderOrder=2,r.add(f,b),e.add(r);let x=i,S=new Float32Array(528),C={left:new H(-.2,1.5,0),center:new H(0,1.55,.1),right:new H(.2,1.5,0)},w={left:new H(-.2,1.5,0),center:new H(0,1.55,.1),right:new H(.2,1.5,0)},T=!1,E=!0,D=0,O=[],k=0,A=0,ee=0,j=0,M=0,N=0,P={h:kg,t:0,airX:0,airY:0,airZ:0,rightX:1,rightZ:0,dragK:.32,gravity:-9.8,lift:0,swing:0,swirl:1,spread:0,flutter:0,floorY:0,yaw:0,guideK:0,gRise:.92,gBack:.5,boostLat:1,gTurn:0},F=new Float32Array(33);function I(e){C.left.copy(e.left),C.center.copy(e.center),C.right.copy(e.right)}function te(e,t,n,r,i){let a=e/10;if(a<=.5){let e=a*2;t.x=n.x+(r.x-n.x)*e,t.y=n.y+(r.y-n.y)*e,t.z=n.z+(r.z-n.z)*e}else{let e=(a-.5)*2;t.x=r.x+(i.x-r.x)*e,t.y=r.y+(i.y-r.y)*e,t.z=r.z+(i.z-r.z)*e}}function ne(e){let t=w.left,n=w.center,r=w.right,i=Math.sin(e||0),a=Math.cos(e||0),o=i,s=a,c=a,l=-i,u=n.x,d=n.y,f=n.z,p={x:0,y:0,z:0};for(let e=0;e<Sg;e++){let i=e/15,a=mu(wg/2,Tg/2,i**1.16),m=.07+.5*i**1.35,h=1.2*i,g=.04*Math.sin(i*Math.PI);for(let _=0;_<xg;_++){let v=e*xg+_,y=_/10;if(e===0)te(_,p,t,n,r),x[v*3]=p.x,x[v*3+1]=p.y,x[v*3+2]=p.z;else{let e=(y-.5)*2*a;x[v*3]=u+c*e+o*m,x[v*3+1]=d-h+g+.02*Math.sin(y*Math.PI*3+i*4),x[v*3+2]=f+l*e+s*m}S[v*3]=x[v*3],S[v*3+1]=x[v*3+1],S[v*3+2]=x[v*3+2]}}T=!0,E=!1}function re(e,t){e&&(C.left.copy(e.left),C.center.copy(e.center),C.right.copy(e.right)),w.left.copy(C.left),w.center.copy(C.center),w.right.copy(C.right),ne(t??P.yaw??0),k=40,D=0}function ie(e,n,r,i,a,o,s){let c=Math.sin(a),l=Math.cos(a),u=-c,d=-l,f=l,p=-c;if(i>1e-4){let t=J((e-A)/i,-22,22);ee=mu(ee,t,1-Math.exp(-6*i))}A=e,j=mu(j,n,1-Math.exp(-5*i)),M=mu(M,r,1-Math.exp(-5*i));let m=t.windX??uu.windX,h=t.windZ??uu.windZ,g=P.t,_=fu(g*.33,2.7,2,91),v=fu(g*.47+11.3,8.1,2,37),y=_*uu.windGustX*2.1+v*1.1,b=_*uu.windGustZ*2-v*.9,x=mu(1,.32,Y(2,11,e)),S=m*x-u*(e+ee*.3),C=h*x-d*(e+ee*.3),w=.16+.84*Y(3,8,Math.hypot(S,C));P.airX=(S+y)*w,P.airZ=(C+b)*w;let T=-(.3+.12*J(e/17,0,1)+.44*Y(10.5,15.5,e))*e*Y(1.5,7,e);P.airX+=f*T*w,P.airZ+=p*T*w;let E=J(e/17,0,1),D=Y(1.5,7,e),O=+!!o;P.airY=((.16+.08*E)*e*D+O*1.5)*w+(.6*_-.4*v)*w,P.lift=(2.2*D+O*2.5)*(.9+.1*E),P.gravity=-9.8+8.2*D;let k=J(j*.85+M*1.55,-1.6,1.6);P.swing=-k*J(e,0,18)*2,P.guideK=62*D,P.gRise=1+.16*O,P.gBack=.52-.08*O,P.boostLat=1+.16*O,P.gTurn=-k*.34,P.spread=8*Y(3,11,e)+O*3,P.flutter=.95+e*.16,P.swirl=.62+J(e,0,20)*.13,P.rightX=f,P.rightZ=p,P.yaw=a}function ae(e){let t=P.t,r=P._steps||1,i=((P._stepIndex||0)+1)/r;$g.lerpVectors(w.left,C.left,i),e_.lerpVectors(w.center,C.center,i),t_.lerpVectors(w.right,C.right,i);{let e=C.center.x-w.center.x,t=C.center.y-w.center.y,n=C.center.z-w.center.z,r={x:0,y:0,z:0};for(let a=0;a<xg;a++){let o=a*3;te(a,r,$g,e_,t_),F[o]=r.x,F[o+1]=r.y,F[o+2]=r.z,x[o]=r.x,x[o+1]=r.y,x[o+2]=r.z,S[o]=r.x-e*i*.5,S[o+1]=r.y-t*i*.5,S[o+2]=r.z-n*i*.5}}let a=1/e,o=e*e,s=.9945,c=P.airX,l=P.airY,u=P.airZ,d=P.dragK,f=P.gravity,p=P.lift,m=P.swing,h=P.swirl,g=P.spread,_=P.flutter,v=P.rightX,y=P.rightZ,b=Math.sin(P.yaw),T=Math.cos(P.yaw),E=P.guideK,D=P.gRise,k=P.gBack,A=P.boostLat,ee=P.gTurn,j=t*5,M=t*2.3;for(let e=1;e<Sg;e++){let t=e/15,n=.2+.8*t,r=t**1.15,i=t**1.1,C=t**1.08;for(let w=0;w<xg;w++){let O=(e*xg+w)*3,N=w/10*2-1,P=1+.12*N*N,I=.5+.5*((1-N)*.5),te=x[O],ne=x[O+1],re=x[O+2],ie=(te-S[O])*a,ae=(ne-S[O+1])*a,oe=(re-S[O+2])*a,L=(Math.sin(j-e*.7+w*.5)*.75+Math.sin(j*.43+w*1.25+1.1)*.5)*h,R=(Math.sin(j*1.07-e*.62+w*.42+2.1)*.9+Math.sin(j*.57+e*.45+.5)*.45)*h,se=Math.cos(j*.91-e*.55+w*.58)*.6*h,ce=c+L-ie,le=l*(.45+.55*I)+R-ae,ue=u+se-oe,de=Math.sqrt(ce*ce+le*le+ue*ue+1e-8),fe=de>28?28/de:1,pe=d*de*fe,me=ce*pe,he=le*pe+f+p*n*P*(.35+.65*I),ge=ue*pe,_e=N,ve=Math.sin(t*3.4-M*1.3+_e*1.4)*1.6*_*r,ye=m*n+g*r*_e*(.55+.45*Math.abs(_e))+ve;me+=v*ye,ge+=y*ye;let be=Math.sin(_e*3.9+t*2.4-M*1.65+.6)*2.8*_*r*(.3+.7*I),xe=Math.sin(j*1.37-e*.85+w*.62)*1.9*_*r*(.35+.65*I);if(he+=be+xe,E>.01){let e=w*3,n=_e*_e,r=Math.sin(M*1.7-t*3.1+_e*2.2),a=(1-_e)*.5,o=.3+.7*a,s=(-.56+.42*_e+.18*_e*_e)*A*t**1.05+ee,c=D*(.3+1.02*a)*i*(1+.04*r)+.1*(1-n)*t*o+.085*Math.sin(_e*5+t*2.3-M*2.1+.8)*t*o,l=k*C+.24*(1-n)*t**1.5+.075*Math.cos(_e*4.2-t*2.9+M*1.9)*t*o,u=F[e]+v*s+b*l,d=F[e+1]+c+.05*Math.sin(j*1.1-t*4.2+_e*1.8)*t,f=F[e+2]+y*s+T*l;me+=(u-te)*E,he+=(d-ne)*E,ge+=(f-re)*E}let Se=Math.sqrt(me*me+he*he+ge*ge);if(Se>210){let e=210/Se;me*=e,he*=e,ge*=e}let Ce=te+(te-S[O])*s+me*o,we=ne+(ne-S[O+1])*s+he*o,Te=re+(re-S[O+2])*s+ge*o;S[O]=te,S[O+1]=ne,S[O+2]=re,x[O]=Ce,x[O+1]=we,x[O+2]=Te}}let N=n.level<=0?3:n.level===1?5:6;for(let e=0;e<N;e++)for(let e=0;e<zg;e++){let t=Bg[e]*3,n=Vg[e]*3,r=x[n]-x[t],i=x[n+1]-x[t+1],a=x[n+2]-x[t+2],o=r*r+i*i+a*a;if(o<1e-10)continue;let s=Math.sqrt(o),c=(s-Hg[e])/s*Ug[e],l=t<33,u=n<33;if(!(l&&u)){if(l)x[n]-=r*c,x[n+1]-=i*c,x[n+2]-=a*c;else if(u)x[t]+=r*c,x[t+1]+=i*c,x[t+2]+=a*c;else{let e=r*c*.5,o=i*c*.5,s=a*c*.5;x[t]+=e,x[t+1]+=o,x[t+2]+=s,x[n]-=e,x[n+1]-=o,x[n+2]-=s}}}for(let e=1;e<Sg;e++)for(let t=0;t<xg;t++){let n=(e*xg+t)*3;for(let e=0;e<O.length;e++){let t=O[e],r=x[n]-t.x,i=x[n+1]-t.y,a=x[n+2]-t.z,o=t.r+.025,s=r*r+i*i+a*a;if(s<o*o&&s>1e-8){let e=Math.sqrt(s),t=(o-e)/e;x[n]+=r*t,x[n+1]+=i*t,x[n+2]+=a*t,S[n]+=r*t*.55,S[n+1]+=i*t*.55,S[n+2]+=a*t*.55}}}let I=P.floorY;for(let e=1;e<Sg;e++)for(let t=0;t<xg;t++){let n=(e*xg+t)*3;if(x[n+1]<I+1.2){let e=Vu(x[n],x[n+2])+.14;if(x[n+1]<e){let t=e-x[n+1];x[n+1]=e,S[n]+=(x[n]-S[n])*.35*Math.min(1,t*30),S[n+2]+=(x[n+2]-S[n+2])*.35*Math.min(1,t*30),S[n+1]=x[n+1]-(x[n+1]-S[n+1])*.2}}}}function oe(e){D+=e;let t=Math.floor(D/kg);t<1&&(t=1),t>6&&(t=6),D-=t*kg,D>kg*2&&(D=0),P._steps=t;for(let e=0;e<t;e++)P._stepIndex=e,P.t+=kg,ae(kg)}let L=new U,R=new U;function se(){for(let e=0;e<Sg;e++){let t=e/15;for(let n=0;n<xg;n++){let r=(e*xg+n)*3,i=x[r],o=x[r+1],s=x[r+2],c=0,l=0;if(n>0){let t=r-3;c+=(Mg[e]-Math.hypot(i-x[t],o-x[t+1],s-x[t+2]))/Mg[e],l++}if(n<10){let t=r+3;c+=(Mg[e]-Math.hypot(i-x[t],o-x[t+1],s-x[t+2]))/Mg[e],l++}c/=l||1;let u=0,d=0;if(e>0){let t=r-33;u+=(Ng[e-1]-Math.hypot(i-x[t],o-x[t+1],s-x[t+2]))/Ng[e-1],d++}if(e<15){let t=r+33;u+=(Ng[e]-Math.hypot(i-x[t],o-x[t+1],s-x[t+2]))/Ng[e],d++}u/=d||1;let f=n/10,p=Math.abs(f-.5)*2,m=J(u*2.1+c*1.1,0,1),h=fu(n*.55+3.1,e*.4-1.7,2,77);t<.4?L.copy(Wg).lerp(Gg,Y(0,.4,t)):L.copy(Gg).lerp(Kg,Y(.4,.95,t)),L.lerp(qg,Y(.72,1,p)*.34+Y(.82,1,t)*.2),R.copy(Jg),L.lerp(R,J(+m+.04,0,.86));let g=.76+.24*Y(0,.2,t);g*=1+h*.11,g*=.94+.06*p,L.multiplyScalar(g),a[r]=L.r,a[r+1]=L.g,a[r+2]=L.b}}u.needsUpdate=!0}function ce(){for(let e=0;e<xg;e++){let t=(165+e)*3,n=(154+e)*3,r=x[t]-x[n],i=x[t+1]-x[n+1],a=x[t+2]-x[n+2],o=Math.hypot(r,i,a)||1;r/=o,i/=o,a/=o;let s=(0+e*2)*3;p[s]=x[t],p[s+1]=x[t+1],p[s+2]=x[t+2],p[s+3]=x[t]+r*Dg,p[s+4]=x[t+1]+i*Dg,p[s+5]=x[t+2]+a*Dg;let c=e/10,l=Math.abs(c-.5)*2;L.copy(Xg).lerp(Yg,.35+.4*(1-l)),R.copy(Qg).lerp(Zg,.6+.4*(1-l));let u=(0+e*2)*3;m[u]=R.r,m[u+1]=R.g,m[u+2]=R.b,m[u+3]=L.r,m[u+4]=L.g,m[u+5]=L.b}for(let e=0;e<2;e++){let t=e===0?22:54;for(let n=0;n<Sg;n++){let r=e===0?0:10,i=e===0?1:9,a=(n*xg+r)*3,o=(n*xg+i)*3,s=x[a]-x[o],c=x[a+1]-x[o+1],l=x[a+2]-x[o+2],u=Math.hypot(s,c,l)||1;s/=u,c/=u,l/=u;let d=n/15,f=Og*(.55+.45*Y(0,.25,d)),h=(t+n*2)*3;p[h]=x[a],p[h+1]=x[a+1],p[h+2]=x[a+2],p[h+3]=x[a]+s*f,p[h+4]=x[a+1]+c*f,p[h+5]=x[a+2]+l*f,L.copy(Xg).lerp(Yg,.3+.45*d),R.copy(Qg).lerp(Zg,.5+.4*d);let g=(t+n*2)*3;m[g]=R.r,m[g+1]=R.g,m[g+2]=R.b,m[g+3]=L.r,m[g+4]=L.g,m[g+5]=L.b}}v.attributes.position.needsUpdate=!0,v.attributes.color.needsUpdate=!0,v.computeVertexNormals()}function le(e){let t=e.dt,n=Number.isFinite(t)?J(t,0,.05):1/60,r=Number.isFinite(e.elapsed)?e.elapsed:N+n;N=r,P.t=r;let i=Number.isFinite(e.speed)?e.speed:0,a=Number.isFinite(e.steer)?e.steer:0,o=Number.isFinite(e.roll)?e.roll:0,s=Number.isFinite(e.yaw)?e.yaw:0,u=e.grounded!==!1;P.floorY=Number.isFinite(e.baseY)?e.baseY:0;let d=e.anchors,f=T&&d&&(C.center.distanceToSquared(d.center)>9||Math.abs(C.center.y-d.center.y)>2.4);if(d&&(w.left.copy(C.left),w.center.copy(C.center),w.right.copy(C.right),I(d)),e.spheres){O.length=0;for(let t=0;t<e.spheres.length;t++){let n=e.spheres[t];O.push({x:n.x,y:n.y,z:n.z,r:n.r})}}if(ie(i,a,o,n,s,!!e.boosting,u),(E||f||!T)&&re(C,s),k>0){let e=Math.min(k,44);P._steps=1;for(let t=0;t<e;t++)P._stepIndex=0,P.t+=kg,ae(kg);k-=e,D=0}else n>0&&oe(n);let p=!1;for(let e=0;e<528;e++)if(!Number.isFinite(x[e])){p=!0;break}(p||C.center.distanceToSquared(e_.set(x[15],x[16],x[17]))>64)&&re(C,s),l.needsUpdate=!0,c.computeVertexNormals(),se(),ce()}function ue(e){n.level=J(Math.round(e??2),0,2)}function de(){e.remove(r),c.dispose(),d.dispose(),v.dispose(),y.dispose()}return{group:r,mesh:f,trim:b,update:le,reset:re,setQuality:ue,dispose:de,getParticleCount:()=>Cg,getBounds:()=>{let e=1/0,t=-1/0,n=1/0,r=-1/0,i=1/0,a=-1/0;for(let o=0;o<Cg;o++){let s=x[o*3],c=x[o*3+1],l=x[o*3+2];c<e&&(e=c),c>t&&(t=c),s<n&&(n=s),s>r&&(r=s),l<i&&(i=l),l>a&&(a=l)}return{minY:e,maxY:t,minX:n,maxX:r,minZ:i,maxZ:a}}}}var r_=.36,i_=.327,a_=.033,o_=new H(0,.36,.575),s_=new H(0,.36,-.575),c_=new H(0,.31,.07),l_=.16,u_=.135;new H(0,.84,.235);var d_=new H(0,.95,-.385),f_=new H(0,.7,-.47),p_=new H(0,.78,-.443),m_=new H(.322,1.048,-.245),h_=new H(-.322,1.048,-.245),g_=new H(.098,1,.25),__=new H(-.098,1,.25),v_=new H(0,1,.25),y_=.435,b_=.43,x_=.315,S_=.305,C_=.105,w_=.085,T_=.03,E_=new H(0,1,0),D_=new H,O_=new H;new H,new H;var k_=new mt,A_=new Jt,j_=Math.PI*2;function M_(e,t,n,r,i,a,o,s=o,c=10){let l=r-e,u=i-t,d=a-n,f=Math.hypot(l,u,d)||1e-5,p=new Zi(s,o,f,c,1,!1);return p.translate(0,f/2,0),D_.set(l/f,u/f,d/f),k_.setFromUnitVectors(E_,D_),p.applyQuaternion(k_),p.translate(e,t,n),p}function N_(e,t,n=26,r=8){return new Na(new la(e.map(e=>new H(e[0],e[1],e[2]))),n,t,r,!1)}function P_(e,t,n,r,i=1,a=1,o=1,s=12,c=9){let l=new ja(r,s,c);return l.scale(i,a,o),l.translate(e,t,n),l}function F_(e,t,n,r,i,a,o=0,s=0,c=0){let l=new Ji(r,i,a);return(o||s||c)&&(A_.set(o,s,c),l.applyQuaternion(k_.setFromEuler(A_))),l.translate(e,t,n),l}function I_(e,t,n=9,r=40){let i=new Ma(e,t,n,r);return i.rotateY(Math.PI/2),i}function L_(e,t,n,r,i,a,o,s=36){let c=[],l=a*10;for(let o=0;o<=l;o++){let s=o/l,u=s*j_*a;c.push(new H(e+Math.cos(u)*r,t+s*i,n+Math.sin(u)*r))}return new Na(new la(c),s,o,6,!1)}var R_=[[0,.007],[.52,.006],[1,-.008],[1,-.024],[.55,-.021],[0,-.019],[-.55,-.021],[-1,-.024],[-1,-.008],[-.52,.006]];function z_(e,t,n,r,i=34){let a=R_,o=a.length,s=[],c=[],l=[];for(let l=0;l<=i;l++){let u=l/i,d=n+(r-n)*u,f=Math.cos(d),p=Math.sin(d);for(let n=0;n<o;n++){let r=a[n][0]*t,i=e+a[n][1];s.push(r,i*f,i*p),c.push(u*8,n/o)}}for(let e=0;e<i;e++)for(let t=0;t<o;t++){let n=(t+1)%o,r=e*o+t,i=e*o+n,a=(e+1)*o+t,s=(e+1)*o+n;l.push(r,i,a,i,s,a)}let u=new hr;return u.setAttribute(`position`,new W(s,3)),u.setAttribute(`uv`,new W(c,2)),u.setIndex(l),u.computeVertexNormals(),u}function B_(e=.132,t=.425,n=7,r=40){let i=[],a=[],o=[];for(let o=0;o<=n;o++){let s=o/n,c=e+(t-e)*s;for(let e=0;e<=r;e++){let t=e/r*j_,n=Math.sin(t*5+.75)*.55+Math.sin(t*3-.5)*.45,o=.032-.088*s**1.75+.04*s*s*n,l=-.022*Math.cos(t);i.push(Math.cos(t)*c,o+l*s,Math.sin(t)*c),a.push(e/r*12,s*3.2)}}for(let e=0;e<n;e++)for(let t=0;t<r;t++){let n=e*(r+1)+t,i=n+1,a=n+r+1,s=a+1;o.push(n,a,i,i,a,s)}let s=new hr;return s.setAttribute(`position`,new W(i,3)),s.setAttribute(`uv`,new W(a,2)),s.setIndex(o),s.computeVertexNormals(),s}function V_(e,t=28){return new Oa(e.map(([e,t])=>new V(e,t)),t)}function H_(e,t,n,r,i=!0,a=!0){if(!t||!t.length)return null;let o;if(t.length===1)o=t[0];else{o=yg(t,!1);for(let e of t)e.dispose();if(!o)return console.warn(`[cyclist] merge failed for`,r),null}let s=new G(o,n);return s.name=r,s.castShadow=i,s.receiveShadow=a,e.add(s),s}function U_(t,n,r=[1,1]){let i=document.createElement(`canvas`);i.width=i.height=t,n(i.getContext(`2d`),t);let a=new Wi(i);return a.wrapS=a.wrapT=e,a.repeat.set(r[0],r[1]),a.colorSpace=Ie,a.anisotropy=4,a}function W_(){return U_(128,(e,t)=>{e.fillStyle=`#d8b160`,e.fillRect(0,0,t,t);for(let n=0;n<t;n+=8){let r=n/8;e.fillStyle=r%2?`rgba(182,142,72,0.42)`:`rgba(246,220,150,0.35)`,e.fillRect(0,n,t,4),e.fillStyle=`rgba(118,86,38,0.34)`,e.fillRect(0,n+4,t,2);for(let i=0;i<t;i+=8)e.fillStyle=(i/8+r)%2?`rgba(110,80,36,0.28)`:`rgba(252,232,174,0.3)`,e.fillRect(i+r%2*4,n,2.5,6)}})}function G_(){return U_(128,(e,t)=>{e.fillStyle=`#b07c42`,e.fillRect(0,0,t,t);let n=t/8;for(let r=0;r<8;r++){let i=r*n;for(let a=0;a<t;a+=16){let t=r%2*8,o=e.createLinearGradient(a+t,i,a+t+16,i);o.addColorStop(0,`#8a5f30`),o.addColorStop(.25,`#d2a361`),o.addColorStop(.6,`#c4924e`),o.addColorStop(1,`#7d5429`),e.fillStyle=o,e.fillRect(a+t,i+2,15,n-4)}for(let a=0;a<t;a+=8)e.fillStyle=r%2?`rgba(70,45,20,0.34)`:`rgba(240,206,150,0.24)`,e.fillRect(a,i+n*.34,4,n*.38);e.fillStyle=`rgba(58,36,14,0.5)`,e.fillRect(0,i+n-2,t,2.5)}})}function K_(){return U_(128,(e,t)=>{let n=e.createRadialGradient(t/2,t/2,0,t/2,t/2,t/2);n.addColorStop(0,`rgba(255,244,210,1)`),n.addColorStop(.18,`rgba(255,214,130,0.85)`),n.addColorStop(.45,`rgba(255,170,70,0.32)`),n.addColorStop(1,`rgba(255,140,40,0)`),e.fillStyle=n,e.fillRect(0,0,t,t)})}function q_(e,t,n,r,i,a,o,s,c,l,u,d){let f=r-e,p=i-t,m=a-n,h=Math.hypot(f,p,m);h<1e-4&&(f=0,p=-1,m=0,h=1e-4);let g=o+s-.004,_=Math.abs(o-s)+.02,v=J(h,_,g),y=f/h,b=p/h,x=m/h,S=c-y*(c*y+l*b+u*x),C=l-b*(c*y+l*b+u*x),w=u-x*(c*y+l*b+u*x),T=Math.hypot(S,C,w)||1;S/=T,C/=T,w/=T;let E=J((o*o+v*v-s*s)/(2*o*v),-1,1),D=Math.sqrt(Math.max(0,1-E*E));d.kx=e+y*o*E+S*o*D,d.ky=t+b*o*E+C*o*D,d.kz=n+x*o*E+w*o*D,d.ex=e+y*v,d.ey=t+b*v,d.ez=n+x*v}function J_(e,t,n,r,i,a,o){let s=i-t,c=a-n,l=o-r,u=Math.hypot(s,c,l)||1e-5;e.position.set(t,n,r),D_.set(s/u,c/u,l/u),e.quaternion.setFromUnitVectors(E_,D_),e.scale.set(1,u,1)}function Y_(e,t,n=12){let r=new Zi(t,e,1,n,1,!1);return r.translate(0,.5,0),r}function X_(e){let t=new pn;t.name=`cyclist`,t.rotation.order=`YXZ`,e.add(t);let n=W_(),r=n.clone();r.repeat.set(5,2.2),r.needsUpdate=!0;let i=G_();i.repeat.set(4,2);let a=K_(),o={frame:new Ga({color:1404261,metalness:.55,roughness:.3,clearcoat:.75,clearcoatRoughness:.22,envMapIntensity:1.1}),frameDeep:new Ga({color:937803,metalness:.55,roughness:.34,clearcoat:.6,clearcoatRoughness:.25,envMapIntensity:1}),cream:new Ga({color:0xf2e3c1,metalness:.08,roughness:.36,clearcoat:.55,clearcoatRoughness:.25,envMapIntensity:.95}),creamFender:new Ga({color:0xf2e3c1,metalness:.08,roughness:.38,clearcoat:.5,clearcoatRoughness:.28,envMapIntensity:.95,side:2}),chrome:new Wa({color:0xd8dde2,metalness:.95,roughness:.2,envMapIntensity:1.5}),brass:new Wa({color:0xdaa84c,metalness:.88,roughness:.26,emissive:2759172,emissiveIntensity:.55,envMapIntensity:1.5}),leather:new Ga({color:9786668,metalness:.02,roughness:.58,clearcoat:.28,clearcoatRoughness:.5,sheen:.25,sheenColor:new U(0xffc18a),envMapIntensity:.8}),leatherDark:new Ga({color:7618591,metalness:.02,roughness:.62,clearcoat:.22,clearcoatRoughness:.55,envMapIntensity:.8}),rubber:new Wa({color:2039844,metalness:0,roughness:.9}),whitewall:new Wa({color:0xf2ead6,metalness:0,roughness:.72,side:2}),darkSteel:new Wa({color:3487804,metalness:.75,roughness:.46}),wicker:new Wa({map:i,color:0xffffff,roughness:.84,metalness:0,side:2}),strawCrown:new Wa({map:r,color:0xffffff,roughness:.82,metalness:0}),strawBrim:new Wa({map:n,color:0xffffff,roughness:.84,metalness:0,side:2}),shirt:new Ga({color:0xf7eed8,metalness:0,roughness:.82,sheen:.7,sheenColor:new U(0xffeccb),sheenRoughness:.55,envMapIntensity:.6}),shirtShade:new Ga({color:0xeadcbd,metalness:0,roughness:.84,sheen:.5,sheenColor:new U(0xffe9c4),sheenRoughness:.6,envMapIntensity:.6}),trousers:new Wa({color:1982277,metalness:0,roughness:.86}),boots:new Ga({color:8013863,metalness:.02,roughness:.52,clearcoat:.35,clearcoatRoughness:.4,envMapIntensity:.85}),bootSole:new Wa({color:3351322,roughness:.88}),skin:new Wa({color:0xe9b78e,roughness:.66,metalness:0}),skinWarm:new Wa({color:0xe3a67b,roughness:.68,metalness:0}),blush:new Wa({color:0xe89a7c,roughness:.75,metalness:0}),hair:new Wa({color:3810840,roughness:.72,metalness:0}),eye:new Wa({color:2365200,roughness:.22,metalness:0}),mouth:new Wa({color:0x9c4d3c,roughness:.6}),ribbon:new Ga({color:0xd62f2a,roughness:.56,metalness:0,sheen:.9,sheenColor:new U(0xff9d62),sheenRoughness:.42,side:2,envMapIntensity:.8}),ribbonVertex:new Ga({color:0xffffff,vertexColors:!0,roughness:.56,metalness:0,sheen:.9,sheenColor:new U(0xff9d62),sheenRoughness:.42,side:2,envMapIntensity:.8}),lens:new Wa({color:0xfff0c2,emissive:0xffc76a,emissiveIntensity:2.6,roughness:.18,metalness:.1}),reflectorRed:new Wa({color:0xc41c14,emissive:0xb0160f,emissiveIntensity:.75,roughness:.28,metalness:.1}),reflectorAmber:new Wa({color:0xffa32e,emissive:0xff8a18,emissiveIntensity:.85,roughness:.3,metalness:.05}),petal:new Wa({color:0xf7b82c,emissive:3810304,emissiveIntensity:.5,roughness:.58,metalness:0,side:2}),flowerCenter:new Wa({color:5189396,roughness:.92,metalness:0}),stem:new Wa({color:5014071,roughness:.75,metalness:0}),linen:new Wa({color:0xefe2c6,roughness:.88,side:2}),gold:new Wa({color:0xe6b44e,metalness:.86,roughness:.24,emissive:4860934,emissiveIntensity:.65,envMapIntensity:1.5})};o.ribbon.shadowSide=2,o.ribbonVertex.shadowSide=2,o.creamFender.shadowSide=2,o.strawBrim.shadowSide=2,o.wicker.shadowSide=2,o.linen.shadowSide=2;let s=new pn;s.name=`bicycle`,t.add(s);function c(e){let t=new pn,n=new G(I_(i_,a_,10,40),o.rubber);n.castShadow=!0,n.receiveShadow=!0,t.add(n);let r=[];for(let e of[1,-1]){let t=new Aa(.288,.322,36);t.rotateY(Math.PI/2),t.translate(e*.0305,0,0),r.push(t)}let i=H_(t,r,o.whitewall,`whitewall`);i.castShadow=!1;let a=[],s=I_(.281,.011,7,36);a.push(s);let c=I_(.293,.005,5,28);a.push(c),H_(t,a,o.chrome,`rim`);let l=[];for(let e=0;e<18;e++){let t=e/18*j_+.12,n=e%2==0?1:-1,r=t+.55,i=n*.036,a=Math.cos(r)*.026,o=Math.sin(r)*.026,s=n*.006,c=Math.cos(t)*.283,u=Math.sin(t)*.283;l.push(M_(i,a,o,s,c,u,.0032,.0026,5))}H_(t,l,o.chrome,`spokes`);let u=[],d=new Zi(.028,.028,.1,10,1);d.rotateZ(Math.PI/2),u.push(d);for(let e of[1,-1]){let t=new Zi(.043,.043,.012,12,1);t.rotateZ(Math.PI/2),t.translate(e*.037,0,0),u.push(t);let n=new Zi(.015,.015,.02,6,1);n.rotateZ(Math.PI/2),n.translate(e*.072,0,0),u.push(n)}H_(t,u,o.chrome,`hub`);let f=new G(F_(.05,-.17,.205,.016,.05,.032),o.reflectorAmber);f.castShadow=!1,t.add(f);let p=new G(M_(0,.15,.235,0,.235,.16,.0045,.0045,6),o.chrome);if(p.castShadow=!1,t.add(p),e){let e=[],n=new Ma(.042,.0065,5,18);n.rotateY(Math.PI/2),n.translate(.082,0,0),e.push(n);let r=new Zi(.036,.036,.006,14,1);r.rotateZ(Math.PI/2),r.translate(.082,0,0),e.push(r);for(let t=0;t<12;t++){let n=t/12*j_;e.push(F_(.082,Math.cos(n)*.047,Math.sin(n)*.047,.008,.016,.011,n,0,0))}H_(t,e,o.darkSteel,`sprocket`)}return t}let l=c(!0);l.position.copy(o_),s.add(l);let u=new pn;u.name=`steering`,u.position.copy(p_),s.add(u);let d=new pn;d.position.copy(p_).multiplyScalar(-1),u.add(d);let f=c(!1);f.position.copy(s_),d.add(f);{let e=[];e.push(M_(f_.x,f_.y,f_.z,d_.x+.01,d_.y-.03,d_.z-.005,.03,.028,12)),e.push(N_([[0,.852,.215],[0,.862,.05],[0,.878,-.13],[0,.9,-.33],[0,.905,-.385]],.024,22,10)),e.push(N_([[0,.735,-.443],[0,.63,-.33],[0,.47,-.13],[0,.345,.035],[0,.318,.065]],.026,22,10)),e.push(M_(0,.315,.068,0,.855,.235,.025,.024,12));for(let t of[-1,1])e.push(M_(t*.02,.842,.235,t*.062,.365,.565,.0115,.009,8)),e.push(M_(t*.04,.315,.082,t*.064,.36,.565,.013,.011,8)),e.push(F_(t*.068,.36,.57,.012,.06,.055));let t=new Zi(.036,.036,.12,12,1);t.rotateZ(Math.PI/2),t.translate(c_.x,c_.y,c_.z),e.push(t),H_(s,e,o.frame,`frame-tubes`)}{let e=z_(.402,.052,-.76,1.93,36);e.translate(0,o_.y,o_.z),H_(s,[e],o.creamFender,`rear-fender`);let t=[];t.push(M_(0,.875,-.39,0,.9,-.383,.0335,.0335,14)),t.push(M_(0,.715,-.458,0,.74,-.452,.0335,.0335,14)),H_(s,t,o.cream,`cream-bands`);let n=[];n.push(M_(0,.845,.232,0,.95,.282,.0125,.0125,10));let r=new Zi(.019,.019,.075,10,1);r.rotateZ(Math.PI/2),r.translate(0,.948,.282),n.push(r);for(let e of[-1,1])n.push(M_(e*.07,.36,.575,e*.062,.3,.965,.0055,.0055,6)),n.push(M_(e*.07,.36,.575,e*.062,.63,.3,.0055,.0055,6));n.push(M_(.082,.393,.07,.082,.401,.575,.0058,.0058,6)),n.push(M_(.082,.227,.07,.082,.319,.575,.0058,.0058,6)),n.push(F_(0,.278,.982,.082,.062,.014,-.18,0,0)),H_(s,n,o.chrome,`frame-chrome`);let i=[];for(let e of[-1,1])i.push(L_(e*.072,.895,.375,.018,.085,3.2,.0048,26)),i.push(M_(e*.072,.9,.375,e*.045,.948,.3,.006,.006,6));i.push(M_(-.07,.985,.395,.07,.985,.395,.008,.008,6)),H_(s,i,o.chrome,`saddle-springs`);let a=new G(F_(0,.278,.99,.06,.044,.012,-.18,0,0),o.reflectorRed);a.castShadow=!1,s.add(a);let c=new pn,l=new Zi(.03,.03,.008,16,1);l.rotateX(Math.PI/2);let u=new G(l,o.brass);u.position.set(0,.825,-.446),c.add(u);for(let e=0;e<8;e++){let t=e/8*j_,n=new G(F_(0,0,0,.008,.018,.006),o.brass);n.position.set(Math.cos(t)*.038,.825+Math.sin(t)*.038,-.444),n.rotation.z=t-Math.PI/2,c.add(n)}s.add(c)}{let e=[];e.push(P_(0,.98,.345,1,.113,.043,.115,14,9)),e.push(P_(0,.978,.275,1,.09,.039,.125,12,8)),e.push(P_(0,.972,.185,1,.053,.035,.115,11,7)),e.push(P_(0,.962,.125,1,.037,.028,.06,9,6)),H_(s,e,o.leather,`saddle`);let t=[];for(let e=0;e<6;e++){let n=Math.PI*.18+e/5*Math.PI*.64;t.push(P_(Math.cos(n)*.098,.99,.43-Math.sin(n)*.075,.0085,1,1,1,5,4))}H_(s,t,o.brass,`saddle-rivets`,!1,!1),H_(s,[F_(0,.94,.32,.14,.018,.16)],o.leatherDark,`saddle-base`)}let p=new pn;p.position.copy(c_),t.add(p);{let e=[],t=new Zi(.017,.017,.22,12,1);t.rotateZ(Math.PI/2),e.push(t),e.push(M_(.095,0,0,.115,l_,0,.014,.011,8)),e.push(P_(.115,l_,0,.016,1,1,1,8,6)),e.push(M_(-.095,0,0,-.115,-.16,0,.014,.011,8)),e.push(P_(-.115,-.16,0,.016,1,1,1,8,6));let n=new Ma(.082,.0085,7,32);n.rotateY(Math.PI/2),n.translate(.082,0,0),e.push(n);for(let t=0;t<5;t++){let n=t/5*j_+.2;e.push(M_(.082,0,0,.082,Math.cos(n)*.08,Math.sin(n)*.08,.0075,.006,6))}H_(p,e,o.chrome,`crank`);let r=[];for(let e=0;e<22;e++){let t=e/22*j_;r.push(F_(.082,Math.cos(t)*.093,Math.sin(t)*.093,.009,.017,.011,t,0,0))}H_(p,r,o.darkSteel,`chainring-teeth`),H_(s,[F_(.104,.345,.07,.008,.022,.12,0,0,0)],o.cream,`chain-guard`,!0,!0)}function m(){let e=new pn,t=[],n=new Zi(.007,.007,.09,8,1);n.rotateZ(Math.PI/2),n.translate(-.02,0,0),t.push(n),t.push(F_(0,0,0,.088,.012,.062)),H_(e,t,o.chrome,`pedal-cage`);let r=[];r.push(F_(0,.011,0,.074,.009,.052)),r.push(F_(0,-.011,0,.074,.009,.052));for(let e=-2;e<=2;e++)r.push(F_(e*.016,.012,0,.006,.014,.064));H_(e,r,o.rubber,`pedal-rubber`);let i=[];return i.push(F_(0,0,.034,.06,.022,.008)),i.push(F_(0,0,-.034,.06,.022,.008)),H_(e,i,o.reflectorAmber,`pedal-reflector`,!1,!1),e}let h=m(),g=m();t.add(h,g);let _=[];{let e=[],t=new Zi(.02,.02,.125,10,1);t.rotateZ(Math.PI/2),t.translate(0,.715,-.462),e.push(t);for(let t of[-1,1])e.push(N_([[t*.056,.715,-.462],[t*.062,.63,-.487],[t*.064,.52,-.525],[t*.062,.43,-.555],[t*.06,s_.y,s_.z]],.0135,20,9));H_(d,e,o.frame,`fork`);let n=[];n.push(M_(0,.94,-.39,0,1.002,-.43,.015,.015,10)),n.push(M_(0,1.002,-.43,0,1.012,-.445,.016,.016,10));let r=new Zi(.022,.022,.075,12,1);r.rotateZ(Math.PI/2),r.translate(0,1.012,-.445),n.push(r),n.push(N_([[-.342,1.046,-.185],[-.322,1.052,-.265],[-.262,1.052,-.342],[-.162,1.035,-.412],[-.06,1.018,-.44],[0,1.012,-.446],[.06,1.018,-.44],[.162,1.035,-.412],[.262,1.052,-.342],[.322,1.052,-.265],[.342,1.046,-.185]],.0135,44,9));for(let e of[-1,1])n.push(M_(e*.068,.36,-.575,e*.054,.27,-.945,.0055,.0055,6)),n.push(M_(e*.068,.36,-.575,e*.054,.62,-.29,.0055,.0055,6));for(let e of[-1,1])n.push(M_(e*.075,.795,-.76,e*.066,.37,-.575,.006,.006,6)),n.push(M_(e*.14,1,-.57,e*.13,1.02,-.44,.006,.006,6));n.push(M_(0,1,-.82,0,.99,-.855,.008,.008,6)),n.push(M_(-.155,1.04,-.412,-.155,1.055,-.412,.018,.018,8)),H_(d,n,o.chrome,`steer-chrome`);let i=z_(.402,.052,-1.78,.86,34);i.translate(0,s_.y,s_.z),H_(d,[i],o.creamFender,`front-fender`);let s=[];for(let e of[-1,1]){let t=[e*.285,1.051,-.34],n=[e*.347,1.045,-.178];s.push(M_(t[0],t[1],t[2],n[0],n[1],n[2],.0235,.0225,10)),s.push(P_(n[0],n[1],n[2],.0235,1,1,1,8,6));for(let r=1;r<=3;r++){let i=r/4,a=mu(t[0],n[0],i),o=mu(t[1],n[1],i),c=mu(t[2],n[2],i),l=new Ma(.0245,.005,5,10);l.rotateX(Math.PI/2),l.rotateY(-e*.32),l.translate(a,o,c),s.push(l)}}H_(d,s,o.leather,`grips`);let c=[],l=new ja(.038,14,8,0,j_,0,Math.PI*.56);l.scale(1,.95,1),l.translate(-.155,1.062,-.412),c.push(l);let u=new Zi(.036,.04,.012,12,1);u.translate(-.155,1.058,-.412),c.push(u),c.push(P_(-.155,1.095,-.412,.009,1,1,1,6,4)),c.push(M_(-.192,1.062,-.42,-.212,1.052,-.43,.005,.004,6)),c.push(P_(-.214,1.05,-.432,.009,1,1,1,6,4)),H_(d,c,o.brass,`bell`);let f=new pn;f.position.set(0,0,0),d.add(f);let p=[],m=new Zi(.2,.152,.24,22,2,!0);m.scale(1,1,.68),m.translate(0,.905,-.688),p.push(m);let h=new Zi(.152,.146,.018,18,1,!1);h.scale(1,1,.68),h.translate(0,.79,-.688),p.push(h);let g=new Ma(.203,.017,7,26);g.rotateX(Math.PI/2),g.scale(1,1,.68),g.translate(0,1.025,-.688),p.push(g);let v=new Ma(.155,.012,6,22);v.rotateX(Math.PI/2),v.scale(1,1,.68),v.translate(0,.798,-.688),p.push(v),H_(d,p,o.wicker,`basket`);let y=new Zi(.188,.168,.075,18,1,!0);y.scale(1,1,.68),y.translate(0,1.005,-.688),H_(d,[y],o.linen,`basket-liner`);let b=[];for(let e of[-1,1])for(let t of[-.045,.045]){let n=new Ma(.028,.007,5,10);n.rotateY(Math.PI/2),n.translate(e*.195,1.035,-.688+t),b.push(n)}H_(d,b,o.leatherDark,`basket-loops`);let x=[],S=new Zi(.056,.044,.105,18,1);S.rotateX(Math.PI/2),S.scale(1,1.08,1),S.translate(0,.99,-.868),x.push(S);let C=new Ma(.055,.008,7,20);C.translate(0,.99,-.922),x.push(C);let w=new Zi(.04,.046,.03,12,1);w.rotateX(Math.PI/2),w.translate(0,.99,-.808),x.push(w),H_(d,x,o.brass,`headlamp`);let T=new G(new Xi(.05,24),o.lens);T.position.set(0,.99,-.925),T.rotation.y=Math.PI,T.scale.set(1,1.08,1),d.add(T);let E=new Br(new Er({map:a,color:0xffd88f,transparent:!0,opacity:.85,blending:2,depthWrite:!1,toneMapped:!1}));E.position.set(0,.99,-.96),E.scale.set(.62,.62,1),d.add(E);let D=_;for(let e of[{base:[-.08,.86,-.69],head:[-.19,1.18,-.65],face:[-.35,.28,.9],size:1.04,phase:0},{base:[.085,.86,-.7],head:[.205,1.22,-.67],face:[.42,.22,.88],size:1.12,phase:1.9},{base:[0,.86,-.72],head:[.03,1.32,-.73],face:[.06,.42,.9],size:1.2,phase:3.6},{base:[.03,.86,-.6],head:[.1,1.07,-.74],face:[.18,.28,.94],size:.92,phase:5.1}]){let t=new pn,n=e.base,r=e.head,i=[[n[0],n[1],n[2]],[mu(n[0],r[0],.35),mu(n[1],r[1],.35),mu(n[2],r[2],.35)-.025],[mu(n[0],r[0],.72),mu(n[1],r[1],.72),mu(n[2],r[2],.72)-.015],[r[0],r[1]-.02,r[2]+.025]],a=[];a.push(N_(i,.0085,12,5));for(let[t,i,o]of[[.42,.5,1],[.62,2.3,-1]]){let s=mu(n[0],r[0],t),c=mu(n[1],r[1],t),l=mu(n[2],r[2],t)-.02,u=new ja(1,6,4);u.scale(.042*e.size,.007,.02*e.size),u.rotateZ(o*.55),u.rotateY(i*o),u.translate(s+o*.035,c+.018,l),a.push(u)}H_(t,a,o.stem,`flower-stem`);let s=new pn;s.position.set(r[0],r[1],r[2]);let c=new H(e.face[0],e.face[1],e.face[2]).normalize(),l=new mt().setFromUnitVectors(new H(0,0,1),c);s.quaternion.copy(l),s.scale.setScalar(e.size);let u=[];for(let e=0;e<11;e++){let t=e/11*j_,n=new ja(1,6,4);n.scale(.04,.016,.0068),n.translate(.052,0,0),n.rotateZ(t),n.translate(0,0,.004),u.push(n)}for(let e=0;e<6;e++){let t=e/6*j_+.3,n=new ja(1,6,4);n.scale(.033,.014,.0065),n.translate(.044,0,0),n.rotateZ(t),n.translate(0,0,.011),u.push(n)}H_(s,u,o.petal,`flower-petals`);let d=[];d.push(P_(0,0,.012,.043,1,1,.42,10,6)),d.push(P_(0,0,.024,.03,1,1,.35,8,5)),H_(s,d,o.flowerCenter,`flower-centre`);let p=[];for(let e=0;e<5;e++){let t=e/5*j_,n=new ja(1,5,3);n.scale(.028,.011,.005),n.translate(.032,0,0),n.rotateZ(t),n.translate(0,0,-.008),p.push(n)}H_(s,p,o.stem,`flower-calyx`),t.add(s),f.add(t),D.push({group:t,head:s,baseQ:l,phase:e.phase})}}let v=new pn;v.name=`rider`,t.add(v);{let e=[];e.push(P_(0,1,.255,1,.168,.115,.145,14,9)),e.push(P_(0,.955,.3,1,.14,.085,.11,11,7)),H_(v,e,o.trousers,`pelvis`)}let y=new pn;y.position.copy(v_),y.name=`torso`,v.add(y);{let e=V_([[.155,-.075],[.195,-.055],[.185,-.015],[.168,.05],[.17,.12],[.186,.2],[.203,.29],[.214,.37],[.208,.44],[.186,.5],[.145,.54],[.09,.575],[0,.595]],26);e.scale(1,1,.74);let t=e.attributes.position;for(let e=0;e<t.count;e++){let n=t.getX(e),r=t.getY(e),i=t.getZ(e);if(r<.06){let a=Math.atan2(i/.74,n),o=(.06-r)/.135,s=1+.075*Math.sin(a*6+.7)*o;t.setX(e,n*s),t.setZ(e,i*s)}}e.computeVertexNormals();let n=new G(e,o.shirt);n.name=`shirt`,n.castShadow=!0,n.receiveShadow=!0,y.add(n);let r=new Ma(.078,.022,7,18);r.rotateX(Math.PI/2),r.scale(1,1,.86),r.translate(0,.592,-.008);let i=new G(r,o.shirtShade);i.castShadow=!0,y.add(i);let a=[];for(let[e,t]of[[.475,-.138],[.4,-.155],[.32,-.152],[.235,-.143],[.155,-.129]]){let n=new Zi(.0125,.0125,.008,8,1);n.rotateX(Math.PI/2),n.translate(0,e,t),a.push(n)}H_(y,a,o.gold,`buttons`,!1,!1);let s=new Ma(.171,.021,7,22);s.rotateX(Math.PI/2),s.scale(1,1.3,.74),s.translate(0,.085,.004);let c=new G(s,o.leatherDark);c.castShadow=!0,y.add(c);let l=new G(F_(0,.085,-.134,.05,.048,.014),o.gold);l.castShadow=!0,y.add(l);let u=new G(N_([[.15,.53,-.015],[.15,.47,-.115],[.11,.38,-.16],[.04,.28,-.168],[-.04,.2,-.158],[-.115,.13,-.132],[-.168,.06,-.075],[-.185,.01,.02],[-.16,0,.085]],.017,24,6),o.leather);u.castShadow=!0,y.add(u);let d=new pn;d.position.set(-.235,-.015,.055),d.rotation.set(.05,.28,.14);let f=new G(P_(0,0,0,1,.075,.105,.055,12,8),o.leather);f.castShadow=!0,d.add(f);let p=new G(P_(0,.028,-.02,1,.079,.062,.052,10,7),o.leatherDark);p.castShadow=!0,d.add(p);let m=new G(F_(0,-.005,-.066,.028,.03,.012),o.gold);m.castShadow=!0,d.add(m);let h=new G(M_(-.02,.09,.01,-.1,.14,.02,.011,.011,6),o.leatherDark);d.add(h),y.add(d);for(let e of[-1,1]){let t=new G(P_(e*.195,.462,0,.088,1,.95,1,12,9),o.shirt);t.castShadow=!0,y.add(t)}}let b=new pn;b.position.set(0,.775,-.03),y.add(b);let x=null,S=null,C=null;{let e=new G(M_(0,.52,-.012,0,.69,-.024,.054,.05,12),o.skin);e.castShadow=!0,y.add(e);let t=new G(P_(0,0,0,.12,.96,1.02,.96,22,14),o.skin);t.castShadow=!0,t.name=`head`,b.add(t);let n=[];for(let e of[-1,1])n.push(P_(e*.112,-.004,.008,.028,.72,1,.8,7,5));H_(b,n,o.skin,`ears`);let r=[];r.push(P_(0,.016,.036,.125,1.02,1,.98,16,10)),r.push(P_(0,-.082,.072,.07,1.15,.8,.7,9,6));for(let e of[-1,1])r.push(P_(e*.098,-.01,-.018,.034,.72,1.5,.9,7,5)),r.push(P_(e*.085,-.055,.03,.036,.8,1.1,.9,7,5));r.push(P_(-.062,.088,-.072,.045,1.1,.55,.6,7,5)),r.push(P_(-.005,.098,-.086,.05,1.2,.52,.6,7,5)),r.push(P_(.058,.086,-.074,.044,1.05,.55,.6,7,5)),r.push(P_(.088,.045,-.04,.032,.7,1,.9,7,5)),r.push(P_(-.09,.045,-.038,.032,.7,1,.9,7,5)),H_(b,r,o.hair,`hair`);let i=[];for(let e of[-1,1])i.push(P_(e*.044,.008,-.103,.0145,.82,1.12,.55,9,7));H_(b,i,o.eye,`eyes`,!1,!1);let a=[];for(let e of[-1,1]){let t=new Ji(.04,.0075,.008);t.rotateZ(e*-.1),t.translate(e*.046,.046,-.101),a.push(t)}H_(b,a,o.hair,`brows`,!1,!1);let s=new G(P_(0,-.012,-.113,.018,.82,.88,.9,9,7),o.skinWarm);s.castShadow=!1,b.add(s);let c=[];for(let e of[-1,1]){let t=new ja(.03,8,5);t.scale(1,.62,.22),t.rotateY(e*.5),t.translate(e*.068,-.032,-.086),c.push(t)}H_(b,c,o.blush,`cheeks`,!1,!1);let l=new Ma(.024,.0042,6,14,Math.PI);l.rotateZ(Math.PI),l.rotateX(.35),l.translate(0,-.052,-.103);let u=new G(l,o.mouth);b.add(u),x=new pn,x.position.set(0,.112,0),x.rotation.set(.1,0,.045),b.add(x);let d=new G(B_(.132,.43,6,36),o.strawBrim);d.position.y=.008,d.castShadow=!0,d.receiveShadow=!0,x.add(d);let f=new G(V_([[.148,0],[.156,.04],[.16,.095],[.156,.155],[.146,.205],[.126,.25],[.092,.283],[.045,.3],[0,.304]],26),o.strawCrown);f.position.y=.004,f.castShadow=!0,f.receiveShadow=!0,x.add(f);let p=new G(new Zi(.1635,.166,.062,24,1,!0),o.ribbon);p.position.y=.062,p.castShadow=!0,x.add(p);let m=[];for(let e of[.031,.094]){let t=new Ma(.165,.0055,5,22);t.rotateX(Math.PI/2),t.translate(0,e,0),m.push(t)}H_(x,m,o.gold,`hat-piping`,!1,!1);let h=new pn;h.position.set(-.015,.075,.158);let g=new G(P_(0,0,0,.029,1,.95,.9,9,6),o.ribbon);g.castShadow=!0,h.add(g);for(let e of[-1,1]){let t=new G(P_(e*.055,.012,.012,1,.06,.028,.018,9,6),o.ribbon);t.rotation.set(.1,e*-.35,e*.35),t.castShadow=!0,h.add(t)}x.add(h);let _=[{x:-.035,len:.66,phase:0,sway:1},{x:.025,len:.54,phase:1.4,sway:-.85}],v=20*_.length,w=new Float32Array(v*3),T=new Float32Array(v*3),E=new Float32Array(v*2),D=[];for(let e=0;e<_.length;e++){let t=e*20;for(let e=0;e<10;e++){let n=t+e*2,r=n+1,i=n+2,a=n+3;e<9&&D.push(n,i,r,r,i,a),E[n*2]=0,E[n*2+1]=e/9,E[r*2]=1,E[r*2+1]=e/9}}C=new hr,C.setAttribute(`position`,new tr(w,3).setUsage(He)),C.setAttribute(`color`,new tr(T,3).setUsage(He)),C.setAttribute(`uv`,new tr(E,2)),C.setIndex(D),S=new G(C,o.ribbonVertex),S.frustumCulled=!1,S.castShadow=!0,S.name=`hat-ribbon-tails`,x.add(S)}let w=[];for(let e of[1,-1]){let n=new G(Y_(.088,.07,10),o.shirt);n.castShadow=!0,n.name=`sleeve`,t.add(n);let r=new G(P_(0,0,0,.068,1,1,1,10,7),o.shirtShade);r.castShadow=!0,t.add(r);let i=new G(Y_(.047,.056,9),o.skin);i.castShadow=!0,t.add(i);let a=new pn,s=new G(P_(0,0,0,.047,.95,.9,1.15,10,7),o.skin);s.castShadow=!0,a.add(s);let c=new G(P_(e*-.03,.012,-.028,.021,1.1,.9,1,7,5),o.skinWarm);c.castShadow=!0,a.add(c),t.add(a),w.push({side:e,sleeve:n,elbow:r,forearm:i,hand:a})}let T=[];for(let e of[1,-1]){let n=new H().copy(e>0?g_:__),r=new G(P_(n.x,n.y,n.z,.096,1,.95,1,12,8),o.trousers);r.castShadow=!0,t.add(r);let i=new G(Y_(.09,.068,10),o.trousers);i.castShadow=!0,t.add(i);let a=new G(P_(0,0,0,.07,1,1,1,10,7),o.trousers);a.castShadow=!0,t.add(a);let s=new G(Y_(.064,.046,9),o.trousers);s.castShadow=!0,t.add(s);let c=new pn,l=[];l.push(P_(0,-.045,-.06,1,.052,.045,.12,12,8)),l.push(P_(0,-.048,-.16,1,.05,.042,.055,10,7)),l.push(P_(0,-.036,.032,1,.053,.05,.052,10,7)),l.push(M_(0,-.02,.022,0,.128,.018,.062,.07,12)),H_(c,l,o.boots,`boot`);let u=new Ma(.07,.015,6,14);u.rotateX(Math.PI/2),u.translate(0,.126,.018),H_(c,[u],o.leather,`boot-cuff`);let d=[];d.push(F_(0,-.089,-.058,.098,.022,.275)),d.push(F_(0,-.1,.05,.092,.03,.075)),d.push(P_(0,-.084,-.185,1,.048,.024,.04,9,5)),H_(c,d,o.bootSole,`boot-sole`);let f=new Ma(.061,.011,5,14);f.rotateX(Math.PI/2),f.translate(0,-.004,.014),H_(c,[f],o.leatherDark,`boot-strap`);let p=new G(F_(e*.056,-.004,.014,.022,.026,.014),o.gold);p.castShadow=!1,c.add(p),t.add(c),T.push({side:e,hip:n,hipBall:r,thigh:i,knee:a,shin:s,boot:c})}let E=new fn;E.position.set(-.205,.505,.018);let D=new fn;D.position.set(0,.55,.112);let O=new fn;O.position.set(.205,.505,.018),y.add(E,D,O);let k=new fn;k.position.set(0,.45,.03);let A=new fn;A.position.set(0,.2,.02),y.add(k,A);let ee=new fn;ee.position.set(0,1,.29);let j=new fn;j.position.set(0,.965,.36);let M=new fn;M.position.set(0,.37,.575),t.add(ee,j,M);let N=[{obj:k,r:.17},{obj:A,r:.155},{obj:ee,r:.215},{obj:j,r:.15},{obj:M,r:.39}];{let e=new G(N_([[-.215,.495,.012],[-.15,.53,.045],[-.075,.55,.085],[0,.558,.106],[.075,.55,.085],[.15,.53,.045],[.215,.495,.012]],.032,20,7),o.ribbon);e.castShadow=!0,e.receiveShadow=!0,y.add(e);let t=new pn;t.position.set(0,.56,.128),t.rotation.x=-.18;let n=new G(new Zi(.036,.036,.014,14,1),o.gold);n.rotation.x=Math.PI/2,n.castShadow=!0,t.add(n);let r=new G(P_(0,0,.012,.02,1,1,.7,9,6),o.gold);r.castShadow=!0,t.add(r);for(let e=0;e<8;e++){let n=e/8*j_,r=new G(new Qi(.0085,.034,4,1),o.gold);r.position.set(Math.cos(n)*.05,Math.sin(n)*.05,0),r.rotation.z=n-Math.PI/2,r.scale.z=.6,r.castShadow=!0,t.add(r)}y.add(t);for(let e of[-1,1]){let t=new G(P_(e*.205,.505,.03,.02,1,1,.8,7,5),o.gold);t.castShadow=!0,y.add(t)}}let P=n_(e),F=2,I={pitch:0,roll:0,steer:0,lean:.26,sway:0,twist:0,wheelAngle:0,crank:Math.PI/2,crankVel:0,crankOffset:0,pedalAmt:0,breath:0,accel:0,prevSpeed:0,prevPedal:null,havePrev:!1,time:0,lift:0};new H,new H;let te=new H,ne=new H,re=new H,ie=new H;new H,new H;let ae={kx:0,ky:0,kz:0,ex:0,ey:0,ez:0},oe=new H,L=new H,R={left:new H,center:new H,right:new H},se=N.map(()=>({x:0,y:0,z:0,r:0})),ce=new U(0xd62f2a),le=new U(0xa3201f),ue=new U(0xef4a34),de=new U(0xe9b64e),fe=new U;function pe(e,t,n){let r=e.x-p_.x,i=e.z-p_.z,a=Math.cos(t),o=Math.sin(t);n.set(p_.x+r*a+i*o,e.y,p_.z-r*o+i*a)}function me(e,t,n,r){if(!C)return;let i=C.attributes.position.array,a=C.attributes.color.array,o=Y(1.2,9.5,t),s=r?1.1:0,c=[{x:-.03,y:.058,z:.165,len:.68,phase:0,sway:1},{x:.03,y:.075,z:.16,len:.56,phase:1.5,sway:-.9}],l=0;for(let t=0;t<c.length;t++){let u=c[t],d=[];for(let t=0;t<10;t++){let i=t/9,a=7.5+o*4.5+(r?2:0),c=(.024+.036*o)*(.35+.65*i),l=(1-o)*.34*i**1.35,f=u.len*(.16+.84*i)*(.42+.58*o+.18*o),p=o*(.05+.1*s)*Math.sin(i*Math.PI*.85)*(.7+.3*Math.sin(u.phase)),m=u.y+p-l+c*Math.sin(e*a-i*5.2+u.phase)*(.55+.45*o),h=u.x+u.sway*(.025+.075*o)*i*i+(.018+.03*o)*Math.sin(a*.64*e-i*3.8+u.phase+1)*i-n*.14*i*(.4+.6*o),g=u.z+f+(.02+.04*o)*Math.sin(a*.82*e-i*4.6+u.phase+2.2)*i,_=mu(.03,.02,i),v=.35+.85*Math.sin(a*.52*e-i*4.2+u.phase)*i*(.35+.65*o),y=Math.cos(v)*_,b=Math.sin(v)*_;d.push([h-y,m-b,g,h+y,m+b,g])}for(let e=0;e<10;e++){let t=e/9,n=d[e][0];d[e][1];let r=Y(.82,1,t);fe.copy(ce).lerp(ue,J(t*.7+.2*Math.sin(t*5+u.phase),0,1)*.6),fe.lerp(le,J(.08+.2*Math.abs(Math.sin(t*6+u.phase)),0,1)),fe.lerp(de,r);for(let t=0;t<2;t++)i[l*3]=t===0?n:d[e][3],i[l*3+1]=t===0?d[e][1]:d[e][4],i[l*3+2]=t===0?d[e][2]:d[e][5],a[l*3]=fe.r,a[l*3+1]=fe.g,a[l*3+2]=fe.b,l++}}C.attributes.position.needsUpdate=!0,C.attributes.color.needsUpdate=!0,C.computeVertexNormals()}function he(e={},n=1/60,r){let i=J(Number.isFinite(n)?n:1/60,0,.06);I.time+=i;let a=Number.isFinite(r)?r:I.time,s=Number.isFinite(e.speed)?e.speed:0,c=Math.abs(s),d=J(Number.isFinite(e.steer)?e.steer:0,-1,1),m=Number.isFinite(e.roll)?e.roll:0,v=Number.isFinite(e.yaw)?e.yaw:0,S=Number.isFinite(e.slope)?e.slope:0,C=e.grounded!==!1,k=!!e.boosting,A=!!e.braking,ee=Number.isFinite(e.airPitch)?e.airPitch:0,j=Number.isFinite(e.x)?e.x:0,M=Number.isFinite(e.y)?e.y:0,ce=Number.isFinite(e.z)?e.z:0;t.position.set(j,M,ce),t.rotation.y=v;let le=C?Math.atan(S):ee;I.pitch=hu(I.pitch,le,11,i),I.roll=hu(I.roll,m,9,i);let ue=d*J(c/9,0,1)*.1;t.rotation.x=I.pitch,t.rotation.z=-(I.roll+ue);let de=d*.46;I.steer=hu(I.steer,de,11,i),u.rotation.y=-I.steer,I.wheelAngle-=s/r_*i,l.rotation.x=I.wheelAngle,f.rotation.x=I.wheelAngle;let fe=Number.isFinite(e.pedal),he=A||!C||c<.45;if(fe){if(I.havePrev||(I.crank=e.pedal),!he)I.crank=e.pedal+I.crankOffset;else{let t=Math.PI/2,n=t+Math.round((I.crank-t)/Math.PI)*Math.PI;I.crank=hu(I.crank,n,6.5,i),I.crankOffset=I.crank-e.pedal}I.prevPedal=e.pedal}else if(he){let e=Math.PI/2,t=e+Math.round((I.crank-e)/Math.PI)*Math.PI;I.crank=hu(I.crank,t,6.5,i)}else{let e=c/(r_*3.3);I.crank+=Math.sign(s||1)*e*i}I.havePrev=!0;let ge=I.crank;p.rotation.x=-ge;let _e=Math.cos(ge),ve=Math.sin(ge);oe.set(u_,c_.y+l_*_e,c_.z-l_*ve),L.set(-.135,c_.y-l_*_e,c_.z+l_*ve);let ye=he?0:J(c/2.5,0,1)*(k?1:.9);I.pedalAmt=hu(I.pedalAmt,ye,6,i);let be=-.06+.12*Math.sin(ge+.6)*I.pedalAmt+(he?.03:0),xe=-.06+.12*Math.sin(ge+Math.PI+.6)*I.pedalAmt+(he?.03:0);h.position.copy(oe),g.position.copy(L),h.rotation.x=be*.75,g.rotation.x=xe*.75,i>1e-5&&(I.accel=hu(I.accel,J((s-I.prevSpeed)/i,-25,25),8,i)),I.prevSpeed=s;let Se=J(c/17,0,1),Ce=1-Y(.15,1.6,c),we=.255+.085*Y(4,12,c)+(k?.2:0)-(A?.07:0)+(C?0:-.05),Te=Math.sin(ge+.55),Ee=Math.sin(2*ge+.2);we+=.018*Ee*I.pedalAmt,I.lean=hu(I.lean,we,6.5,i);let De=Math.sin(a*1.65)*Ce,Oe=.05*Te*I.pedalAmt-d*.075*J(c/8,0,1)-I.roll*.12+.012*Math.sin(a*.9)*Ce;I.sway=hu(I.sway,Oe,7,i);let ke=.04*Te*I.pedalAmt+d*.07*J(c/8,0,1)-I.roll*.08;I.twist=hu(I.twist,ke,7,i),y.rotation.x=-I.lean-.012*De,y.rotation.y=I.twist,y.rotation.z=I.sway,y.scale.y=1+.008*De,y.updateMatrix(),b.rotation.x=.16+(I.lean-.25)*.55-.03*I.accel*.1+.012*Math.sin(a*1.3)*Ce,b.rotation.y=-d*.3*J(c/6,0,1)-I.twist*.5,b.rotation.z=-I.roll*.18+I.sway*.35,x&&(x.rotation.x=.1+.012*Math.sin(a*1.9)*Ce-.05*Se+(k?-.04:0),x.rotation.z=.045+.018*Math.sin(a*1.3)*Ce+I.sway*.6),me(a,c,d,k),te.set(.195,.462,0).applyMatrix4(y.matrix),ne.set(-.195,.462,0).applyMatrix4(y.matrix),pe(m_,-I.steer,re),pe(h_,-I.steer,ie),re.y+=.004*Math.sin(a*3.1)*Ce,ie.y+=.004*Math.sin(a*3.1+.7)*Ce;for(let e of w){let t=e.side,n=t>0?te:ne,r=t>0?re:ie,i=r.x,a=r.y+.038,o=r.z+.04;q_(n.x,n.y,n.z,i,a,o,x_,S_,+t,-.55,.5,ae),J_(e.sleeve,n.x,n.y,n.z,ae.kx,ae.ky,ae.kz),e.elbow.position.set(ae.kx,ae.ky,ae.kz),J_(e.forearm,ae.kx,ae.ky,ae.kz,ae.ex,ae.ey,ae.ez),e.hand.position.set(r.x,r.y+.006,r.z+.008),e.hand.rotation.set(.25,-I.steer*.8+t*.12,t*-.18)}for(let e of T){let t=e.side,n=t>0?oe:L,r=n.x,i=n.y+C_,a=n.z+w_,o=t>0?be:xe;e.boot.position.set(r,i,a),e.boot.rotation.x=o;let s=r,c=i+T_,l=a+.02,u=e.hip.x+I.sway*.04,d=e.hip.y-.008+.008*Math.sin(2*ge+t*.4)*I.pedalAmt,f=e.hip.z+.006*Math.sin(ge+t*.5)*I.pedalAmt;q_(u,d,f,s,c,l,y_,b_,t*.32,.42,-1,ae),J_(e.thigh,u,d,f,ae.kx,ae.ky,ae.kz),e.knee.position.set(ae.kx,ae.ky,ae.kz);let p=ae.ex,m=ae.ey,h=ae.ez;J_(e.shin,ae.kx,ae.ky,ae.kz,p,m,h)}for(let e=0;e<_.length;e++){let t=_[e],n=.05+.035*Math.sin(a*2.3+t.phase)+.05*Se*Math.sin(a*7+t.phase*1.7);k_.setFromEuler(A_.set(n,.03*Math.sin(a*1.7+t.phase),.035*Math.sin(a*2.9+t.phase+.8))),t.head.quaternion.copy(t.baseQ).multiply(k_),t.group.position.y=.004*Math.sin(a*9+t.phase)*Se}let Ae=.86+.08*Math.sin(a*3.1)+.05*Math.sin(a*7.7+1.2)+(k?.12:0);o.lens.emissiveIntensity=2.4*Ae,t.updateMatrixWorld(!0),E.getWorldPosition(R.left),D.getWorldPosition(R.center),O.getWorldPosition(R.right);for(let e=0;e<N.length;e++){let t=N[e];t.obj.getWorldPosition(O_),se[e].x=O_.x,se[e].y=O_.y,se[e].z=O_.z,se[e].r=t.r}P.update({dt:i,elapsed:a,anchors:R,spheres:se,speed:s,steer:d,roll:m,yaw:v,boosting:k,braking:A,grounded:C,baseY:M,quality:F})}he({x:0,y:0,z:0,yaw:0,slope:0,roll:0,speed:0,steer:0,pedal:Math.PI/2,grounded:!0,boosting:!1,braking:!1,airPitch:0},0,0);function ge(){t.updateMatrixWorld(!0),E.getWorldPosition(R.left),D.getWorldPosition(R.center),O.getWorldPosition(R.right),P.reset(R,t.rotation.y)}function _e(e){F=J(Math.round(e??2),0,2),P.setQuality(F)}function ve(){return 2.2}function ye(){P.dispose(),e.remove(t),t.traverse(e=>{e.isMesh&&e.geometry&&e.geometry.dispose()})}return{root:t,update:he,resetCape:ge,setQuality:_e,getRiderHeight:ve,dispose:ye,cape:P}}var Z_=e=>e===0||e===1||e===2?e:2,Q_=new URLSearchParams(location.search),$={phase:`loading`,quality:Z_(Q_.has(`quality`)?Number(Q_.get(`quality`)):2),muted:!1,photoMode:!1,cameraMode:0,elapsed:0,frame:0,fps:60,ready:!1,error:null},$_=document.getElementById(`scene`),e1=Nd({onStart:()=>j1(),onResume:()=>M1(!1),onRestart:()=>N1(),onToggleSound:()=>I1(),onCycleCamera:()=>L1(),onQualityChange:e=>z1(e),onToggleHud:()=>R1()}),t1;try{t1=new lu({canvas:$_,antialias:!1,alpha:!1,stencil:!1,powerPreference:`high-performance`,preserveDrawingBuffer:!1})}catch(e){throw $.error=`WebGL is unavailable in this browser.`,e1.setLoading(1,`WebGL is unavailable in this browser.`),e}t1.outputColorSpace=Ie,t1.toneMapping=0,t1.shadowMap.enabled=!0,t1.shadowMap.type=1,t1.setClearColor(0x9bd0ef,1),t1.info.autoReset=!1;var n1=new Sn;n1.fog=new xn(uu.fogColor,uu.fogNear,uu.fogFar);var r1=new Oo(57,window.innerWidth/window.innerHeight,.12,6500);r1.position.set(25,18,16);var i1=new H(qu.x,qu.y,qu.z).normalize(),a1=new jo(uu.sunColor,uu.sunIntensity);a1.castShadow=!0,a1.shadow.mapSize.set(2048,2048),a1.shadow.camera.left=-68,a1.shadow.camera.right=68,a1.shadow.camera.top=68,a1.shadow.camera.bottom=-68,a1.shadow.camera.near=12,a1.shadow.camera.far=380,a1.shadow.bias=-35e-5,a1.shadow.normalBias=.055,n1.add(a1),n1.add(a1.target);var o1=new go(uu.hemiSkyColor,uu.hemiGroundColor,uu.hemiIntensity);n1.add(o1);var s1=new Mo(uu.ambientColor,uu.ambientIntensity);n1.add(s1);var c1=new jo(0x9ec9ff,.42);c1.castShadow=!1,n1.add(c1),n1.add(c1.target);var l1=ld(),u1=dd(r1,l1.state),d1=null,f1=null,p1=null,m1=null,h1=null,g1=null,_1=null,v1=null,y1=null,b1=null,x1=null,S1=null,C1=null,w1=null,T1=new H(l1.state.x,l1.state.y,l1.state.z),E1=new H;new H;var D1=new H,O1=performance.now(),k1=[{at:300,name:`Gullwind Fields`},{at:650,name:`The Old Pylons`},{at:1e3,name:`Larkspur Meadow`},{at:1400,name:`Sunflower Reach`},{at:1800,name:`Castleview Rise`},{at:2300,name:`Windmill Downs`},{at:2800,name:`The Far Hills`}],A1=0;function j1(){if($.phase===`title`){$.phase=`riding`,$.photoMode=!1,document.activeElement&&document.activeElement.blur&&document.activeElement.blur();try{C1?.start?.()}catch(e){console.warn(`audio start`,e)}C1?.setMuted?.($.muted),l1.state.distance=0,l1.state.petals=0,l1.state.boost=1,l1.state.time=0,l1.state.wasBoosting=!1,A1=0,b1?.reset?.(),u1.startRide(),u1.state.modeIndex=0,e1.setCameraMode(u1.getMode().label),e1.setMuted($.muted),e1.beginRide(),U1(!0)}}function M1(e){if(e){if($.phase!==`riding`)return;$.phase=`paused`,w1?.clearKeys?.(),$.hopQueued=!1,e1.setPaused(!0),C1?.setPaused?.(!0)}else{if($.phase!==`paused`)return;$.phase=`riding`,document.activeElement&&document.activeElement.blur&&document.activeElement.blur(),e1.setPaused(!1),C1?.setPaused?.(!1),O1=performance.now()}}function N1(){P1()}function P1(){$.phase,$.phase=`riding`,$.photoMode=!1,document.activeElement&&document.activeElement.blur&&document.activeElement.blur();try{C1?.start?.()}catch(e){console.warn(`audio start`,e)}C1?.setMuted?.($.muted),C1?.setPaused?.(!1),l1.resetToStart(),A1=0,b1?.reset?.(),S1?.resetCape?.(),$.hopQueued=!1,u1.startRide(),u1.state.modeIndex=0,u1.snap(l1.state),e1.setPaused(!1),e1.setCameraMode(u1.getMode().label),e1.setPhotoMode(!1),e1.setHudVisible(!0),e1.beginRide(),U1(!0),O1=performance.now()}function F1(){$.phase===`riding`&&(l1.resetToPath(),S1?.resetCape?.(),u1.snap(l1.state),e1.toast(`Back on the trail`))}function I1(){$.muted=!$.muted,C1?.setMuted?.($.muted),e1.setMuted($.muted),$.phase!==`title`&&e1.toast($.muted?`Sound off`:`Sound on`)}function L1(){let e=u1.cycleMode();$.cameraMode=u1.state.modeIndex,e1.setCameraMode(e.label),$.phase!==`title`&&e1.toast(`Camera · ${e.label}`)}function R1(){$.phase===`riding`&&($.photoMode=!$.photoMode,e1.setPhotoMode($.photoMode),e1.setHudVisible(!$.photoMode))}function z1(e){e=Z_(e),$.quality=e,d1?.setQuality?.(e),h1?.setQuality?.(e),g1?.setQuality?.(e),_1?.setQuality?.(e),v1?.setQuality?.(e),y1?.setQuality?.(e),b1?.setQuality?.(e),x1?.setQuality?.(e),f1?.setQuality?.(e),p1?.setQuality?.(e),m1?.setQuality?.(e),S1?.setQuality?.(e),e1.setQuality(e),e1.toast(`Quality · ${e===0?`Low`:e===1?`Medium`:`High`}`);try{localStorage.setItem(`sunward-quality`,String(e))}catch{}}function B1(e){if($.phase!==`riding`)return;let t=l1.state,n=e?.value??1;t.petals+=n,l1.addBoost(.16),e1.collectPulse(),C1?.collect?.();let r=e?.position;r&&(E1.set(r.x,r.y??t.y+1.5,r.z),y1?.burst?.(E1))}function V1(e){let t=e.z-9,n=Au(t),r=J(-gu(Math.atan2(-(n-e.x),-(t-e.z))-e.yaw)*2.7,-1,1);return{throttle:+(e.speed<4.4),brake:+(e.speed>5.5),steer:r,boost:!1,hop:!1}}function H1(e,t){if(Math.abs(t)>.08||e.speed<.6)return t;let n=Fu(e.x,e.z);if(n>5.6)return t;let r=e.z-7.2,i=Au(r);return J(t+J(-gu(Math.atan2(-(i-e.x),-(r-e.z))-e.yaw)*1.7,-.7,.7)*(1-J((n-3.4)/2.2,0,1)),-1,1)}function U1(e=!1){if(!e&&$.phase===`title`)return;let t=l1.state;e1.setHud({speedKmh:t.speed*3.6,distanceM:t.distance,petals:t.petals,boost:t.boost,boosting:t.boosting,onPath:t.onPath,elapsed:$.elapsed}),$.phase===`riding`&&A1<k1.length&&t.distance>=k1[A1].at&&(e1.toast(`· ${k1[A1].name} ·`),A1++)}function W1(e){let t=Math.round((e.x+e.fx*10)/1.5)*1.5,n=Math.round((e.z+e.fz*10)/1.5)*1.5,r=Vu(t,n);D1.set(t,r,n),a1.position.copy(D1).addScaledVector(i1,170),a1.target.position.copy(D1),a1.target.updateMatrixWorld(),c1.position.set(t-i1.x*90,r+55,n-i1.z*90),c1.target.position.set(t,r,n),c1.target.updateMatrixWorld()}function G1(e,t){let n=t&&t.target&&t.target.tagName?t.target.tagName.toUpperCase():``,r=n===`BUTTON`||n===`A`||n===`INPUT`||n===`SELECT`||n===`TEXTAREA`;$.phase===`title`?e===`Enter`||e===`NumpadEnter`||e===`Space`?r||j1():e===`KeyM`?I1():e===`KeyC`&&L1():$.phase===`paused`?e===`Escape`||e===`KeyP`?(t?.preventDefault?.(),M1(!1)):e===`Enter`||e===`NumpadEnter`||e===`Space`?r||(t?.preventDefault?.(),M1(!1)):e===`KeyM`?I1():e===`KeyC`&&L1():$.phase===`riding`&&(e===`KeyH`?R1():$.photoMode&&(e===`Escape`||e===`KeyP`)?(t?.preventDefault?.(),$.photoMode=!1,e1.setPhotoMode(!1),e1.setHudVisible(!0)):e===`Space`?$.hopQueued=!0:e===`Escape`||e===`KeyP`?(t?.preventDefault?.(),M1(!0)):e===`KeyM`?I1():e===`KeyC`?L1():e===`KeyR`&&F1())}function K1(){let e=window.innerWidth,t=window.innerHeight;r1.aspect=e/Math.max(1,t),r1.updateProjectionMatrix(),d1?d1.setSize(e,t,Math.min(window.devicePixelRatio||1,2)):(t1.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),t1.setSize(e,t,!1))}var q1=()=>new Promise(e=>requestAnimationFrame(()=>e()));async function J1(){e1.setLoading(.04,`Waking the hills…`),await q1(),await q1(),h1=mp(n1),e1.setLoading(.12,`Shaping the rolling hills…`),await q1(),f1=tf(n1,t1),p1=df(n1),e1.setLoading(.24,`Painting the sky…`),await q1(),g1=Ap(n1),_1=Sm(n1),e1.setLoading(.4,`Planting sunflowers…`),await q1(),v1=Zm(n1),x1=vg(n1),y1=Nh(n1),b1=Qh(n1),e1.setLoading(.58,`Stringing the power lines…`),await q1(),S1=X_(n1),e1.setLoading(.68,`Waking the rider…`),await q1(),m1=np(n1),e1.setLoading(.78,`Raising the floating castle…`),await q1(),d1=sd(t1,n1,r1),K1(),e1.setLoading(.86,`Hanging the last cloud…`),await q1(),C1=qd(),w1=fd($_,{onKeyDown:G1,onLook:(e,t)=>u1.onLook(e,t),onDragEnd:()=>u1.onDragEnd(),onZoom:e=>u1.onZoom(e)}),d1.setQuality($.quality),[h1,g1,_1,v1,y1,b1,x1,f1,p1,m1,S1].forEach(e=>e?.setQuality?.($.quality));let e=l1.state;T1.set(e.x,e.y,e.z);for(let t=0;t<8;t++)h1.update(T1,1/60),g1.update(e.z,1/60),_1.update(T1,1/60,t/60),v1.update(e.z,t/60,1/60),x1.update(1/60,t/60,T1),m1.update(1/60,t/60,T1,e.yaw),b1.update(1/60,t/60,T1,()=>{}),await q1();e1.setLoading(.94,`Finding the sun…`),await q1(),u1.enterTitle(),u1.update(.016,l1.state,.016,!1),W1(l1.state),f1.update(.016,.016,r1),p1.update(r1.position,.016),y1.update(.016,.016,T1,r1,l1.state),S1.update(l1.state,.016,.016),d1.render(.016,.016),O1=performance.now(),$.phase=`title`,$.ready=!0,e1.ready(),e1.setQuality($.quality),e1.setMuted($.muted),e1.setCameraMode(u1.getMode().label),requestAnimationFrame(Y1)}function Y1(e){requestAnimationFrame(Y1);let t=Math.min(Math.max((e-O1)/1e3,1e-4),.05);O1=e,t1.info.reset(),$.frame++,$.fps=hu($.fps,1/t,2.5,t);let n=$.phase===`paused`;n||($.elapsed+=t);let r=$.elapsed,i=w1?w1.consumeLook():{x:0,y:0},a=w1?w1.consumeWheel():0;n||((i.x||i.y)&&u1.onLook(i.x,i.y),a&&u1.onZoom(a));let o=l1.state;if(n)$.hopQueued=!1;else{let e;if($.phase===`title`)e=V1(o);else{let t=w1?w1.steer:0;e={throttle:w1?w1.throttle:0,brake:w1?w1.brake:0,steer:H1(o,t),boost:w1?w1.boost:!1,hop:$.hopQueued}}$.hopQueued=!1;let n=l1.update(t,e,{started:$.phase===`riding`});n.hopped&&(C1?.jump?.(),u1.addImpulse(.12)),n.landed>0&&(C1?.land?.(n.landed),u1.addImpulse(.22+.6*n.landed)),n.boostStarted&&C1?.boostStart?.()}T1.set(o.x,o.y,o.z),n?(u1.update(0,o,r,!0),f1?.update(0,r,r1),p1?.update(r1.position,r),W1(o)):(S1?.update(o,t,r),h1?.update(T1,t),g1?.update(o.z,t),_1?.update(T1,t,r),v1?.update(o.z,r,t),y1?.update(t,r,T1,r1,o),b1?.update(t,r,T1,B1),m1?.update(t,r,T1,o.yaw),u1.update(t,o,r,!1),f1?.update(t,r,r1),p1?.update(r1.position,r),W1(o),C1?.setSpeed?.({speed:o.speed,onPath:o.onPath,boosting:o.boosting}),$.phase===`riding`&&U1()),d1.render(t,r)}window.__SUNWARD__={stats(){let e=l1.state;return{phase:$.phase,ready:$.ready,fps:Number($.fps.toFixed(1)),drawCalls:t1.info.render.calls,triangles:t1.info.render.triangles,geometries:t1.info.memory.geometries,textures:t1.info.memory.textures,pos:{x:+e.x.toFixed(1),y:+e.y.toFixed(1),z:+e.z.toFixed(1)},speedKmh:+(e.speed*3.6).toFixed(1),petals:e.petals,distance:+e.distance.toFixed(1),boost:+e.boost.toFixed(2),cameraMode:u1.getMode().label,quality:$.quality,photoMode:$.photoMode,muted:$.muted,modules:{sky:!!f1,castle:!!m1,terrain:!!h1,path:!!g1,vegetation:!!_1,powerlines:!!v1,ambient:!!y1,collectibles:!!b1,landmarks:!!x1,cyclist:!!S1,audio:!!C1}}},start:()=>j1(),restart:()=>P1(),pause:()=>M1(!0),resume:()=>M1(!1),setQuality:e=>z1(e),setCamera:e=>{u1.setMode(e),$.cameraMode=u1.state.modeIndex,e1.setCameraMode(u1.getMode().label)},cycleCamera:L1,teleport(e){l1.setAt(e),b1?.reset?.(),S1?.resetCape?.(),u1.startRide(),$.phase===`riding`&&u1.snap(l1.state),O1=performance.now()},get player(){return l1.state},get state(){return $},get cam(){return u1},get scene(){return n1},get camera(){return r1},get modules(){return{sky:f1,mountains:p1,castle:m1,terrain:h1,pathRibbon:g1,vegetation:_1,powerlines:v1,ambient:y1,collectibles:b1,landmarks:x1,cyclist:S1,audio:C1,post:d1}}},window.addEventListener(`resize`,K1),document.addEventListener(`visibilitychange`,()=>{document.hidden&&$.phase===`riding`&&M1(!0)}),J1().catch(e=>{console.error(`[SUNWARD] boot failed`,e),$.error=String(e?.message||e);try{e1.setLoading(1,`The trail could not be loaded. Please refresh.`)}catch{}});