var AeroPod3D=(()=>{var eA=Object.defineProperty;var qh=Object.getOwnPropertyDescriptor;var jh=Object.getOwnPropertyNames;var $h=Object.prototype.hasOwnProperty;var tu=(i,t)=>{for(var e in t)eA(i,e,{get:t[e],enumerable:!0})},eu=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of jh(t))!$h.call(i,s)&&s!==e&&eA(i,s,{get:()=>t[s],enumerable:!(n=qh(t,s))||n.enumerable});return i};var nu=i=>eu(eA({},"__esModule",{value:!0}),i);var Nm={};tu(Nm,{mount:()=>Pm});var yi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Qi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},ml=0,GA=1,wl=2;var Qr=1,ea=2,vs=3,_i=0,qe=1,un=2,Oi=0,Ds=1,PA=2,NA=3,HA=4,El=5;var ki=100,Cl=101,Ml=102,xl=103,Sl=104,yl=200,Ql=201,_l=202,vl=203,OA=204,kA=205,Dl=206,Il=207,bl=208,Fl=209,Tl=210,Rl=211,Ul=212,Ll=213,Gl=214,Eo=0,Co=1,Mo=2,hs=3,xo=4,So=5,yo=6,Qo=7,VA=0,Pl=1,Nl=2,Yn=0,YA=1,zA=2,WA=3,_r=4,JA=5,KA=6,XA=7;var ZA=300,Ai=301,vi=302,vr=303,Dr=304,ni=1e3,On=1001,_o=1002,Ue=1003,na=1004;var qA=1005;var an=1006,Hl=1007;var Vi=1008;var fn=1009,jA=1010,$A=1011,Is=1012,ia=1013,Un=1014,dn=1015,Ln=1016,sa=1017,ra=1018,Yi=1020,tc=35902,ec=35899,nc=1021,ic=1022,Gn=1023,kn=1026,zn=1027,oa=1028,aa=1029,Di=1030,Aa=1031;var ca=1033,Ir=33776,br=33777,Fr=33778,Tr=33779,la=35840,ha=35841,ua=35842,da=35843,fa=36196,ga=37492,pa=37496,Ba=37488,ma=37489,Rr=37490,wa=37491,Ea=37808,Ca=37809,Ma=37810,xa=37811,Sa=37812,ya=37813,Qa=37814,_a=37815,va=37816,Da=37817,Ia=37818,ba=37819,Fa=37820,Ta=37821,Ra=36492,Ua=36494,La=36495,Ga=36283,Pa=36284,Ur=36285,Na=36286;var Zs=2300,vo=2301,mo=2302,_A=2303,vA=2400,DA=2401,IA=2402;var Ol=3200;var Ha=0,kl=1,ci="",en="srgb",qs="srgb-linear",js="linear",Qe="srgb";var wo=7680;var Vl=519,Yl=512,zl=513,Wl=514,sc=515,Jl=516,Kl=517,rc=518,oc=519,Xl=35044,ac=35048;var Ac="300 es",yn=2e3,us=2001;function iu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var su={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(su.Float16Array=Float16Array);function ru(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function $s(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Zl(){let i=$s("canvas");return i.style.display="block",i}var Gc={},ds=null;function cc(...i){let t="THREE."+i.shift();ds?ds("log",t,...i):console.log(t,...i)}function ql(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function qt(...i){i=ql(i);let t="THREE."+i.shift();if(ds)ds("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Zt(...i){i=ql(i);let t="THREE."+i.shift();if(ds)ds("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Qn(...i){let t=i.join(" ");t in Gc||(Gc[t]=!0,qt(...i))}function jl(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var $l={[Eo]:Eo,[Mo]:yo,[xo]:xo,[hs]:So,[Co]:Co,[yo]:Mo,[Qo]:Qo,[So]:hs},Fn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},$e=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Pc=1234567,Ws=Math.PI/180,fs=180/Math.PI;function zi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return($e[i&255]+$e[i>>8&255]+$e[i>>16&255]+$e[i>>24&255]+"-"+$e[t&255]+$e[t>>8&255]+"-"+$e[t>>16&15|64]+$e[t>>24&255]+"-"+$e[e&63|128]+$e[e>>8&255]+"-"+$e[e>>16&255]+$e[e>>24&255]+$e[n&255]+$e[n>>8&255]+$e[n>>16&255]+$e[n>>24&255]).toLowerCase()}function se(i,t,e){return Math.max(t,Math.min(e,i))}function lc(i,t){return(i%t+t)%t}function ou(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function au(i,t,e){return i!==t?(e-i)/(t-i):0}function Js(i,t,e){return(1-e)*i+e*t}function Au(i,t,e,n){return Js(i,t,1-Math.exp(-e*n))}function cu(i,t=1){return t-Math.abs(lc(i,t*2)-t)}function lu(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function hu(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function uu(i,t){return i+Math.floor(Math.random()*(t-i+1))}function du(i,t){return i+Math.random()*(t-i)}function fu(i){return i*(.5-Math.random())}function gu(i){i!==void 0&&(Pc=i);let t=Pc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function pu(i){return i*Ws}function Bu(i){return i*fs}function mu(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function wu(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Lr(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Eu(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),A=o(e/2),c=r((t+n)/2),l=o((t+n)/2),u=r((t-n)/2),h=o((t-n)/2),d=r((n-t)/2),f=o((n-t)/2);switch(s){case"XYX":i.set(a*l,A*u,A*h,a*c);break;case"YZY":i.set(A*h,a*l,A*u,a*c);break;case"ZXZ":i.set(A*u,A*h,a*l,a*c);break;case"XZX":i.set(a*l,A*f,A*d,a*c);break;case"YXY":i.set(A*d,a*l,A*f,a*c);break;case"ZYZ":i.set(A*f,A*d,a*l,a*c);break;default:qt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function hc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function th(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=hc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function eh(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=hc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Oa={DEG2RAD:Ws,RAD2DEG:fs,generateUUID:zi,clamp:se,euclideanModulo:lc,mapLinear:ou,inverseLerp:au,lerp:Js,damp:Au,pingpong:cu,smoothstep:lu,smootherstep:hu,randInt:uu,randFloat:du,randFloatSpread:fu,seededRandom:gu,degToRad:pu,radToDeg:Bu,isPowerOfTwo:mu,ceilPowerOfTwo:wu,floorPowerOfTwo:Lr,setQuaternionFromProperEuler:Eu,normalize:eh,denormalize:th},Bc=class Bc{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Bc.prototype.isVector2=!0;var rt=Bc,An=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let A=n[s+0],c=n[s+1],l=n[s+2],u=n[s+3],h=r[o+0],d=r[o+1],f=r[o+2],E=r[o+3];if(u!==E||A!==h||c!==d||l!==f){let p=A*h+c*d+l*f+u*E;p<0&&(h=-h,d=-d,f=-f,E=-E,p=-p);let g=1-a;if(p<.9995){let M=Math.acos(p),_=Math.sin(M);g=Math.sin(g*M)/_,a=Math.sin(a*M)/_,A=A*g+h*a,c=c*g+d*a,l=l*g+f*a,u=u*g+E*a}else{A=A*g+h*a,c=c*g+d*a,l=l*g+f*a,u=u*g+E*a;let M=1/Math.sqrt(A*A+c*c+l*l+u*u);A*=M,c*=M,l*=M,u*=M}}t[e]=A,t[e+1]=c,t[e+2]=l,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],A=n[s+1],c=n[s+2],l=n[s+3],u=r[o],h=r[o+1],d=r[o+2],f=r[o+3];return t[e]=a*f+l*u+A*d-c*h,t[e+1]=A*f+l*h+c*u-a*d,t[e+2]=c*f+l*d+a*h-A*u,t[e+3]=l*f-a*u-A*h-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,A=Math.sin,c=a(n/2),l=a(s/2),u=a(r/2),h=A(n/2),d=A(s/2),f=A(r/2);switch(o){case"XYZ":this._x=h*l*u+c*d*f,this._y=c*d*u-h*l*f,this._z=c*l*f+h*d*u,this._w=c*l*u-h*d*f;break;case"YXZ":this._x=h*l*u+c*d*f,this._y=c*d*u-h*l*f,this._z=c*l*f-h*d*u,this._w=c*l*u+h*d*f;break;case"ZXY":this._x=h*l*u-c*d*f,this._y=c*d*u+h*l*f,this._z=c*l*f+h*d*u,this._w=c*l*u-h*d*f;break;case"ZYX":this._x=h*l*u-c*d*f,this._y=c*d*u+h*l*f,this._z=c*l*f-h*d*u,this._w=c*l*u+h*d*f;break;case"YZX":this._x=h*l*u+c*d*f,this._y=c*d*u+h*l*f,this._z=c*l*f-h*d*u,this._w=c*l*u-h*d*f;break;case"XZY":this._x=h*l*u-c*d*f,this._y=c*d*u-h*l*f,this._z=c*l*f+h*d*u,this._w=c*l*u+h*d*f;break;default:qt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],A=e[9],c=e[2],l=e[6],u=e[10],h=n+a+u;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(l-A)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(l-A)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(A+l)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(A+l)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(se(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,A=e._y,c=e._z,l=e._w;return this._x=n*l+o*a+s*c-r*A,this._y=s*l+o*A+r*a-n*c,this._z=r*l+o*c+n*A-s*a,this._w=o*l-n*a-s*A-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let A=1-e;if(a<.9995){let c=Math.acos(a),l=Math.sin(c);A=Math.sin(A*c)/l,e=Math.sin(e*c)/l,this._x=this._x*A+n*e,this._y=this._y*A+s*e,this._z=this._z*A+r*e,this._w=this._w*A+o*e,this._onChangeCallback()}else this._x=this._x*A+n*e,this._y=this._y*A+s*e,this._z=this._z*A+r*e,this._w=this._w*A+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},mc=class mc{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Nc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Nc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,A=t.w,c=2*(o*s-a*n),l=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+A*c+o*u-a*l,this.y=n+A*l+a*c-r*u,this.z=s+A*u+r*l-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,A=e.z;return this.x=s*A-r*a,this.y=r*o-n*A,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return nA.copy(this).projectOnVector(t),this.sub(nA)}reflect(t){return this.sub(nA.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};mc.prototype.isVector3=!0;var L=mc,nA=new L,Nc=new An,wc=class wc{constructor(t,e,n,s,r,o,a,A,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,A,c)}set(t,e,n,s,r,o,a,A,c){let l=this.elements;return l[0]=t,l[1]=s,l[2]=a,l[3]=e,l[4]=r,l[5]=A,l[6]=n,l[7]=o,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],A=n[6],c=n[1],l=n[4],u=n[7],h=n[2],d=n[5],f=n[8],E=s[0],p=s[3],g=s[6],M=s[1],_=s[4],S=s[7],Q=s[2],C=s[5],B=s[8];return r[0]=o*E+a*M+A*Q,r[3]=o*p+a*_+A*C,r[6]=o*g+a*S+A*B,r[1]=c*E+l*M+u*Q,r[4]=c*p+l*_+u*C,r[7]=c*g+l*S+u*B,r[2]=h*E+d*M+f*Q,r[5]=h*p+d*_+f*C,r[8]=h*g+d*S+f*B,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],A=t[6],c=t[7],l=t[8];return e*o*l-e*a*c-n*r*l+n*a*A+s*r*c-s*o*A}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],A=t[6],c=t[7],l=t[8],u=l*o-a*c,h=a*A-l*r,d=c*r-o*A,f=e*u+n*h+s*d;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let E=1/f;return t[0]=u*E,t[1]=(s*c-l*n)*E,t[2]=(a*n-s*o)*E,t[3]=h*E,t[4]=(l*e-s*A)*E,t[5]=(s*r-a*e)*E,t[6]=d*E,t[7]=(n*A-c*e)*E,t[8]=(o*e-n*r)*E,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let A=Math.cos(r),c=Math.sin(r);return this.set(n*A,n*c,-n*(A*o+c*a)+o+t,-s*c,s*A,-s*(-c*o+A*a)+a+e,0,0,1),this}scale(t,e){return Qn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(iA.makeScale(t,e)),this}rotate(t){return Qn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(iA.makeRotation(-t)),this}translate(t,e){return Qn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(iA.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};wc.prototype.isMatrix3=!0;var ne=wc,iA=new ne,Hc=new ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Oc=new ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Cu(){let i={enabled:!0,workingColorSpace:qs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Qe&&(s.r=ei(s.r),s.g=ei(s.g),s.b=ei(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Qe&&(s.r=ls(s.r),s.g=ls(s.g),s.b=ls(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ci?js:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[qs]:{primaries:t,whitePoint:n,transfer:js,toXYZ:Hc,fromXYZ:Oc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:en},outputColorSpaceConfig:{drawingBufferColorSpace:en}},[en]:{primaries:t,whitePoint:n,transfer:Qe,toXYZ:Hc,fromXYZ:Oc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:en}}}),i}var pe=Cu();function ei(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ls(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Zi,Do=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Zi===void 0&&(Zi=$s("canvas")),Zi.width=t.width,Zi.height=t.height;let s=Zi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Zi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=$s("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ei(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ei(e[n]/255)*255):e[n]=ei(e[n]);return{data:e,width:t.width,height:t.height}}else return qt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Mu=0,gs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Mu++}),this.uuid=zi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(sA(s[o].image)):r.push(sA(s[o]))}else r=sA(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function sA(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Do.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(qt("Texture: Unable to serialize Texture."),{})}var xu=0,rA=new L,cn=class i extends Fn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=On,s=On,r=an,o=Vi,a=Gn,A=fn,c=i.DEFAULT_ANISOTROPY,l=ci){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xu++}),this.uuid=zi(),this.name="",this.source=new gs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=A,this.offset=new rt(0,0),this.repeat=new rt(1,1),this.center=new rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ne,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(rA).x}get height(){return this.source.getSize(rA).y}get depth(){return this.source.getSize(rA).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){qt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){qt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ZA)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ni:t.x=t.x-Math.floor(t.x);break;case On:t.x=t.x<0?0:1;break;case _o:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ni:t.y=t.y-Math.floor(t.y);break;case On:t.y=t.y<0?0:1;break;case _o:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};cn.DEFAULT_IMAGE=null;cn.DEFAULT_MAPPING=ZA;cn.DEFAULT_ANISOTROPY=1;var Ec=class Ec{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=se(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,A=t.elements,c=A[0],l=A[4],u=A[8],h=A[1],d=A[5],f=A[9],E=A[2],p=A[6],g=A[10];if(Math.abs(l-h)<.01&&Math.abs(u-E)<.01&&Math.abs(f-p)<.01){if(Math.abs(l+h)<.1&&Math.abs(u+E)<.1&&Math.abs(f+p)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,S=(d+1)/2,Q=(g+1)/2,C=(l+h)/4,B=(u+E)/4,x=(f+p)/4;return _>S&&_>Q?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=C/n,r=B/n):S>Q?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=C/s,r=x/s):Q<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(Q),n=B/r,s=x/r),this.set(n,s,r,e),this}let M=Math.sqrt((p-f)*(p-f)+(u-E)*(u-E)+(h-l)*(h-l));return Math.abs(M)<.001&&(M=1),this.x=(p-f)/M,this.y=(u-E)/M,this.z=(h-l)/M,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this.w=se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this.w=se(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Ec.prototype.isVector4=!0;var ve=Ec,Io=class extends Fn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:an,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ve(0,0,t,e),this.scissorTest=!1,this.viewport=new ve(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new cn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:an,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],A=a.images?a.images[0]:a.image;A.width=t,A.height=e,A.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=A.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new gs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},En=class extends Io{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},tr=class extends cn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ue,this.minFilter=Ue,this.wrapR=On,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var bo=class extends cn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ue,this.minFilter=Ue,this.wrapR=On,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ta=class ta{constructor(t,e,n,s,r,o,a,A,c,l,u,h,d,f,E,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,A,c,l,u,h,d,f,E,p)}set(t,e,n,s,r,o,a,A,c,l,u,h,d,f,E,p){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=A,g[2]=c,g[6]=l,g[10]=u,g[14]=h,g[3]=d,g[7]=f,g[11]=E,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ta().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/qi.setFromMatrixColumn(t,0).length(),r=1/qi.setFromMatrixColumn(t,1).length(),o=1/qi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),A=Math.cos(s),c=Math.sin(s),l=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let h=o*l,d=o*u,f=a*l,E=a*u;e[0]=A*l,e[4]=-A*u,e[8]=c,e[1]=d+f*c,e[5]=h-E*c,e[9]=-a*A,e[2]=E-h*c,e[6]=f+d*c,e[10]=o*A}else if(t.order==="YXZ"){let h=A*l,d=A*u,f=c*l,E=c*u;e[0]=h+E*a,e[4]=f*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*l,e[9]=-a,e[2]=d*a-f,e[6]=E+h*a,e[10]=o*A}else if(t.order==="ZXY"){let h=A*l,d=A*u,f=c*l,E=c*u;e[0]=h-E*a,e[4]=-o*u,e[8]=f+d*a,e[1]=d+f*a,e[5]=o*l,e[9]=E-h*a,e[2]=-o*c,e[6]=a,e[10]=o*A}else if(t.order==="ZYX"){let h=o*l,d=o*u,f=a*l,E=a*u;e[0]=A*l,e[4]=f*c-d,e[8]=h*c+E,e[1]=A*u,e[5]=E*c+h,e[9]=d*c-f,e[2]=-c,e[6]=a*A,e[10]=o*A}else if(t.order==="YZX"){let h=o*A,d=o*c,f=a*A,E=a*c;e[0]=A*l,e[4]=E-h*u,e[8]=f*u+d,e[1]=u,e[5]=o*l,e[9]=-a*l,e[2]=-c*l,e[6]=d*u+f,e[10]=h-E*u}else if(t.order==="XZY"){let h=o*A,d=o*c,f=a*A,E=a*c;e[0]=A*l,e[4]=-u,e[8]=c*l,e[1]=h*u+E,e[5]=o*l,e[9]=d*u-f,e[2]=f*u-d,e[6]=a*l,e[10]=E*u+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Su,t,yu)}lookAt(t,e,n){let s=this.elements;return Bn.subVectors(t,e),Bn.lengthSq()===0&&(Bn.z=1),Bn.normalize(),di.crossVectors(n,Bn),di.lengthSq()===0&&(Math.abs(n.z)===1?Bn.x+=1e-4:Bn.z+=1e-4,Bn.normalize(),di.crossVectors(n,Bn)),di.normalize(),Vr.crossVectors(Bn,di),s[0]=di.x,s[4]=Vr.x,s[8]=Bn.x,s[1]=di.y,s[5]=Vr.y,s[9]=Bn.y,s[2]=di.z,s[6]=Vr.z,s[10]=Bn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],A=n[8],c=n[12],l=n[1],u=n[5],h=n[9],d=n[13],f=n[2],E=n[6],p=n[10],g=n[14],M=n[3],_=n[7],S=n[11],Q=n[15],C=s[0],B=s[4],x=s[8],F=s[12],D=s[1],G=s[5],N=s[9],T=s[13],H=s[2],Y=s[6],X=s[10],k=s[14],nt=s[3],K=s[7],tt=s[11],pt=s[15];return r[0]=o*C+a*D+A*H+c*nt,r[4]=o*B+a*G+A*Y+c*K,r[8]=o*x+a*N+A*X+c*tt,r[12]=o*F+a*T+A*k+c*pt,r[1]=l*C+u*D+h*H+d*nt,r[5]=l*B+u*G+h*Y+d*K,r[9]=l*x+u*N+h*X+d*tt,r[13]=l*F+u*T+h*k+d*pt,r[2]=f*C+E*D+p*H+g*nt,r[6]=f*B+E*G+p*Y+g*K,r[10]=f*x+E*N+p*X+g*tt,r[14]=f*F+E*T+p*k+g*pt,r[3]=M*C+_*D+S*H+Q*nt,r[7]=M*B+_*G+S*Y+Q*K,r[11]=M*x+_*N+S*X+Q*tt,r[15]=M*F+_*T+S*k+Q*pt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],A=t[9],c=t[13],l=t[2],u=t[6],h=t[10],d=t[14],f=t[3],E=t[7],p=t[11],g=t[15],M=A*d-c*h,_=a*d-c*u,S=a*h-A*u,Q=o*d-c*l,C=o*h-A*l,B=o*u-a*l;return e*(E*M-p*_+g*S)-n*(f*M-p*Q+g*C)+s*(f*_-E*Q+g*B)-r*(f*S-E*C+p*B)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],A=t[2],c=t[6],l=t[10];return e*(o*l-a*c)-n*(r*l-a*A)+s*(r*c-o*A)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],A=t[6],c=t[7],l=t[8],u=t[9],h=t[10],d=t[11],f=t[12],E=t[13],p=t[14],g=t[15],M=e*a-n*o,_=e*A-s*o,S=e*c-r*o,Q=n*A-s*a,C=n*c-r*a,B=s*c-r*A,x=l*E-u*f,F=l*p-h*f,D=l*g-d*f,G=u*p-h*E,N=u*g-d*E,T=h*g-d*p,H=M*T-_*N+S*G+Q*D-C*F+B*x;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Y=1/H;return t[0]=(a*T-A*N+c*G)*Y,t[1]=(s*N-n*T-r*G)*Y,t[2]=(E*B-p*C+g*Q)*Y,t[3]=(h*C-u*B-d*Q)*Y,t[4]=(A*D-o*T-c*F)*Y,t[5]=(e*T-s*D+r*F)*Y,t[6]=(p*S-f*B-g*_)*Y,t[7]=(l*B-h*S+d*_)*Y,t[8]=(o*N-a*D+c*x)*Y,t[9]=(n*D-e*N-r*x)*Y,t[10]=(f*C-E*S+g*M)*Y,t[11]=(u*S-l*C-d*M)*Y,t[12]=(a*F-o*G-A*x)*Y,t[13]=(e*G-n*F+s*x)*Y,t[14]=(E*_-f*Q-p*M)*Y,t[15]=(l*Q-u*_+h*M)*Y,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,A=t.z,c=r*o,l=r*a;return this.set(c*o+n,c*a-s*A,c*A+s*a,0,c*a+s*A,l*a+n,l*A-s*o,0,c*A-s*a,l*A+s*o,r*A*A+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,A=e._w,c=r+r,l=o+o,u=a+a,h=r*c,d=r*l,f=r*u,E=o*l,p=o*u,g=a*u,M=A*c,_=A*l,S=A*u,Q=n.x,C=n.y,B=n.z;return s[0]=(1-(E+g))*Q,s[1]=(d+S)*Q,s[2]=(f-_)*Q,s[3]=0,s[4]=(d-S)*C,s[5]=(1-(h+g))*C,s[6]=(p+M)*C,s[7]=0,s[8]=(f+_)*B,s[9]=(p-M)*B,s[10]=(1-(h+E))*B,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=qi.set(s[0],s[1],s[2]).length(),a=qi.set(s[4],s[5],s[6]).length(),A=qi.set(s[8],s[9],s[10]).length();r<0&&(o=-o),vn.copy(this);let c=1/o,l=1/a,u=1/A;return vn.elements[0]*=c,vn.elements[1]*=c,vn.elements[2]*=c,vn.elements[4]*=l,vn.elements[5]*=l,vn.elements[6]*=l,vn.elements[8]*=u,vn.elements[9]*=u,vn.elements[10]*=u,e.setFromRotationMatrix(vn),n.x=o,n.y=a,n.z=A,this}makePerspective(t,e,n,s,r,o,a=yn,A=!1){let c=this.elements,l=2*r/(e-t),u=2*r/(n-s),h=(e+t)/(e-t),d=(n+s)/(n-s),f,E;if(A)f=r/(o-r),E=o*r/(o-r);else if(a===yn)f=-(o+r)/(o-r),E=-2*o*r/(o-r);else if(a===us)f=-o/(o-r),E=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=E,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=yn,A=!1){let c=this.elements,l=2/(e-t),u=2/(n-s),h=-(e+t)/(e-t),d=-(n+s)/(n-s),f,E;if(A)f=1/(o-r),E=o/(o-r);else if(a===yn)f=-2/(o-r),E=-(o+r)/(o-r);else if(a===us)f=-1/(o-r),E=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=f,c[14]=E,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};ta.prototype.isMatrix4=!0;var Me=ta,qi=new L,vn=new Me,Su=new L(0,0,0),yu=new L(1,1,1),di=new L,Vr=new L,Bn=new L,kc=new Me,Vc=new An,ii=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],A=s[1],c=s[5],l=s[9],u=s[2],h=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-l,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-se(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(A,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(se(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(A,r));break;case"ZYX":this._y=Math.asin(-se(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(A,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(se(A,-1,1)),Math.abs(A)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-l,d),this._y=0);break;default:qt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return kc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(kc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Vc.setFromEuler(this),this.setFromQuaternion(Vc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ii.DEFAULT_ORDER="XYZ";var er=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Qu=0,Yc=new L,ji=new An,Zn=new Me,Yr=new L,Ns=new L,_u=new L,vu=new An,zc=new L(1,0,0),Wc=new L(0,1,0),Jc=new L(0,0,1),Kc={type:"added"},Du={type:"removed"},$i={type:"childadded",child:null},oA={type:"childremoved",child:null},aA=!0,AA=!0,ln=class i extends Fn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Qu++}),this.uuid=zi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new L,e=new ii,n=new An,s=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Me},normalMatrix:{value:new ne}}),this.matrix=new Me,this.matrixWorld=new Me,this.matrixAutoUpdate=aA,this.matrixWorldAutoUpdate=AA,this.matrixWorldNeedsUpdate=!1,this.layers=new er,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ji.setFromAxisAngle(t,e),this.quaternion.multiply(ji),this}rotateOnWorldAxis(t,e){return ji.setFromAxisAngle(t,e),this.quaternion.premultiply(ji),this}rotateX(t){return this.rotateOnAxis(zc,t)}rotateY(t){return this.rotateOnAxis(Wc,t)}rotateZ(t){return this.rotateOnAxis(Jc,t)}translateOnAxis(t,e){return Yc.copy(t).applyQuaternion(this.quaternion),this.position.add(Yc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(zc,t)}translateY(t){return this.translateOnAxis(Wc,t)}translateZ(t){return this.translateOnAxis(Jc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Zn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Yr.copy(t):Yr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ns.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zn.lookAt(Ns,Yr,this.up):Zn.lookAt(Yr,Ns,this.up),this.quaternion.setFromRotationMatrix(Zn),s&&(Zn.extractRotation(s.matrixWorld),ji.setFromRotationMatrix(Zn),this.quaternion.premultiply(ji.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Zt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Kc),$i.child=t,this.dispatchEvent($i),$i.child=null):Zt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Du),oA.child=t,this.dispatchEvent(oA),oA.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Zn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Zn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Zn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Kc),$i.child=t,this.dispatchEvent($i),$i.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ns,t,_u),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ns,vu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,A){return a[A.uuid]===void 0&&(a[A.uuid]=A.toJSON(t)),A.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let A=a.shapes;if(Array.isArray(A))for(let c=0,l=A.length;c<l;c++){let u=A[c];r(t.shapes,u)}else r(t.shapes,A)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let A=0,c=this.material.length;A<c;A++)a.push(r(t.materials,this.material[A]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let A=this.animations[a];s.animations.push(r(t.animations,A))}}if(e){let a=o(t.geometries),A=o(t.materials),c=o(t.textures),l=o(t.images),u=o(t.shapes),h=o(t.skeletons),d=o(t.animations),f=o(t.nodes);a.length>0&&(n.geometries=a),A.length>0&&(n.materials=A),c.length>0&&(n.textures=c),l.length>0&&(n.images=l),u.length>0&&(n.shapes=u),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),f.length>0&&(n.nodes=f)}return n.object=s,n;function o(a){let A=[];for(let c in a){let l=a[c];delete l.metadata,A.push(l)}return A}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Qn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),aA}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Qn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),aA=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Qn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),AA}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Qn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),AA=t}};ln.DEFAULT_UP=new L(0,1,0);var Ye=class extends ln{constructor(){super(),this.isGroup=!0,this.type="Group"}},Iu={type:"move"},ps=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ye,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ye,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ye,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,A=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let E of t.hand.values()){let p=e.getJointPose(E,n),g=this._getHandJoint(c,E);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let l=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],h=l.position.distanceTo(u.position),d=.02,f=.005;c.inputState.pinching&&h>d+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=d-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else A!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(A.matrix.fromArray(r.transform.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale),A.matrixWorldNeedsUpdate=!0,r.linearVelocity?(A.hasLinearVelocity=!0,A.linearVelocity.copy(r.linearVelocity)):A.hasLinearVelocity=!1,r.angularVelocity?(A.hasAngularVelocity=!0,A.angularVelocity.copy(r.angularVelocity)):A.hasAngularVelocity=!1,A.eventsEnabled&&A.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Iu)))}return a!==null&&(a.visible=s!==null),A!==null&&(A.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ye;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},nh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Dn={h:0,s:0,l:0},Fi={h:0,s:0,l:0};function cA(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ee=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=en){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,pe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=pe.workingColorSpace){return this.r=t,this.g=e,this.b=n,pe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=pe.workingColorSpace){if(t=lc(t,1),e=se(e,0,1),n=se(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=cA(o,r,t+1/3),this.g=cA(o,r,t),this.b=cA(o,r,t-1/3)}return pe.colorSpaceToWorking(this,s),this}setStyle(t,e=en){function n(r){r!==void 0&&parseFloat(r)<1&&qt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:qt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);qt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=en){let n=nh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):qt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ei(t.r),this.g=ei(t.g),this.b=ei(t.b),this}copyLinearToSRGB(t){return this.r=ls(t.r),this.g=ls(t.g),this.b=ls(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=en){return pe.workingToColorSpace(tn.copy(this),t),Math.round(se(tn.r*255,0,255))*65536+Math.round(se(tn.g*255,0,255))*256+Math.round(se(tn.b*255,0,255))}getHexString(t=en){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=pe.workingColorSpace){pe.workingToColorSpace(tn.copy(this),e);let n=tn.r,s=tn.g,r=tn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),A,c,l=(a+o)/2;if(a===o)A=0,c=0;else{let u=o-a;switch(c=l<=.5?u/(o+a):u/(2-o-a),o){case n:A=(s-r)/u+(s<r?6:0);break;case s:A=(r-n)/u+2;break;case r:A=(n-s)/u+4;break}A/=6}return t.h=A,t.s=c,t.l=l,t}getRGB(t,e=pe.workingColorSpace){return pe.workingToColorSpace(tn.copy(this),e),t.r=tn.r,t.g=tn.g,t.b=tn.b,t}getStyle(t=en){pe.workingToColorSpace(tn.copy(this),t);let e=tn.r,n=tn.g,s=tn.b;return t!==en?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Dn),this.setHSL(Dn.h+t,Dn.s+e,Dn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Dn),t.getHSL(Fi),Dn.s===0&&(Dn.h=Fi.h),Fi.s===0&&(Fi.h=Dn.h);let n=Js(Dn.h,Fi.h,e),s=Js(Dn.s,Fi.s,e),r=Js(Dn.l,Fi.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},tn=new ee;ee.NAMES=nh;var nr=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new ee(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Bs=class extends ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ii,this.environmentIntensity=1,this.environmentRotation=new ii,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},In=new L,qn=new L,lA=new L,jn=new L,ts=new L,es=new L,Xc=new L,hA=new L,uA=new L,dA=new L,fA=new ve,gA=new ve,pA=new ve,ir=class i{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),In.subVectors(t,e),s.cross(In);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){In.subVectors(s,e),qn.subVectors(n,e),lA.subVectors(t,e);let o=In.dot(In),a=In.dot(qn),A=In.dot(lA),c=qn.dot(qn),l=qn.dot(lA),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let h=1/u,d=(c*A-a*l)*h,f=(o*l-a*A)*h;return r.set(1-d-f,f,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,jn)===null?!1:jn.x>=0&&jn.y>=0&&jn.x+jn.y<=1}static getInterpolation(t,e,n,s,r,o,a,A){return this.getBarycoord(t,e,n,s,jn)===null?(A.x=0,A.y=0,"z"in A&&(A.z=0),"w"in A&&(A.w=0),null):(A.setScalar(0),A.addScaledVector(r,jn.x),A.addScaledVector(o,jn.y),A.addScaledVector(a,jn.z),A)}static getInterpolatedAttribute(t,e,n,s,r,o){return fA.setScalar(0),gA.setScalar(0),pA.setScalar(0),fA.fromBufferAttribute(t,e),gA.fromBufferAttribute(t,n),pA.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(fA,r.x),o.addScaledVector(gA,r.y),o.addScaledVector(pA,r.z),o}static isFrontFacing(t,e,n,s){return In.subVectors(n,e),qn.subVectors(t,e),In.cross(qn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return In.subVectors(this.c,this.b),qn.subVectors(this.a,this.b),In.cross(qn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;ts.subVectors(s,n),es.subVectors(r,n),hA.subVectors(t,n);let A=ts.dot(hA),c=es.dot(hA);if(A<=0&&c<=0)return e.copy(n);uA.subVectors(t,s);let l=ts.dot(uA),u=es.dot(uA);if(l>=0&&u<=l)return e.copy(s);let h=A*u-l*c;if(h<=0&&A>=0&&l<=0&&A-l>0)return o=A/(A-l),e.copy(n).addScaledVector(ts,o);dA.subVectors(t,r);let d=ts.dot(dA),f=es.dot(dA);if(f>=0&&d<=f)return e.copy(r);let E=d*c-A*f;if(E<=0&&c>=0&&f<=0)return a=c/(c-f),e.copy(n).addScaledVector(es,a);let p=l*f-d*u;if(p<=0&&u-l>=0&&d-f>=0)return Xc.subVectors(r,s),a=(u-l)/(u-l+(d-f)),e.copy(s).addScaledVector(Xc,a);let g=1/(p+E+h);return o=E*g,a=h*g,e.copy(n).addScaledVector(ts,o).addScaledVector(es,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Vn=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(bn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(bn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=bn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,bn):bn.fromBufferAttribute(r,o),bn.applyMatrix4(t.matrixWorld),this.expandByPoint(bn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),zr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),zr.copy(n.boundingBox)),zr.applyMatrix4(t.matrixWorld),this.union(zr)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,bn),bn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Hs),Wr.subVectors(this.max,Hs),ns.subVectors(t.a,Hs),is.subVectors(t.b,Hs),ss.subVectors(t.c,Hs),!BA(bu,ns,is,ss,Wr)))return!1;fi.subVectors(is,ns),gi.subVectors(ss,is),Ti.subVectors(ns,ss);let e=[0,-fi.z,fi.y,0,-gi.z,gi.y,0,-Ti.z,Ti.y,fi.z,0,-fi.x,gi.z,0,-gi.x,Ti.z,0,-Ti.x,-fi.y,fi.x,0,-gi.y,gi.x,0,-Ti.y,Ti.x,0];return BA(e,ns,is,ss,Wr)?(Jr.crossVectors(fi,gi),e=[Jr.x,Jr.y,Jr.z],BA(e,ns,is,ss,Wr)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,bn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(bn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:($n[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),$n[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),$n[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),$n[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),$n[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),$n[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),$n[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),$n[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints($n),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},$n=[new L,new L,new L,new L,new L,new L,new L,new L],bn=new L,zr=new Vn,ns=new L,is=new L,ss=new L,fi=new L,gi=new L,Ti=new L,Hs=new L,Wr=new L,Jr=new L,Ri=new L,bu=[1,0,0,0,1,0,0,0,1];function BA(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ri.fromArray(i,r);let a=s.x*Math.abs(Ri.x)+s.y*Math.abs(Ri.y)+s.z*Math.abs(Ri.z),A=t.dot(Ri),c=e.dot(Ri),l=n.dot(Ri);if(Math.max(-Math.max(A,c,l),Math.min(A,c,l))>a)return!1}return!0}var ke=new L,Kr=new rt,Fu=0,Ze=class extends Fn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Fu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Xl,this.updateRanges=[],this.gpuType=dn,this.version=0,this._normalizationScale=t!==void 0?hc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Kr.fromBufferAttribute(this,e),Kr.applyMatrix3(t),this.setXY(e,Kr.x,Kr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix3(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix4(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyNormalMatrix(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.transformDirection(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):th(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):eh(t,this.array)}};var ms=class extends Ze{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ws=class extends Ze{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ce=class extends Ze{constructor(t,e,n){super(new Float32Array(t),e,n)}},Tu=new Vn,Os=new L,mA=new L,Bi=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Tu.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Os.subVectors(t,this.center);let e=Os.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Os,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(mA.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Os.copy(t.center).add(mA)),this.expandByPoint(Os.copy(t.center).sub(mA))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Ru=0,Sn=new Me,wA=new ln,rs=new L,mn=new Vn,ks=new Vn,Nn=new L,Xr=new L,Zr=new L,Pe=class i extends Fn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ru++}),this.uuid=zi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(iu(t)?ws:ms)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ne().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Sn.makeRotationFromQuaternion(t),this.applyMatrix4(Sn),this}rotateX(t){return Sn.makeRotationX(t),this.applyMatrix4(Sn),this}rotateY(t){return Sn.makeRotationY(t),this.applyMatrix4(Sn),this}rotateZ(t){return Sn.makeRotationZ(t),this.applyMatrix4(Sn),this}translate(t,e,n){return Sn.makeTranslation(t,e,n),this.applyMatrix4(Sn),this}scale(t,e,n){return Sn.makeScale(t,e,n),this.applyMatrix4(Sn),this}lookAt(t){return wA.lookAt(t),wA.updateMatrix(),this.applyMatrix4(wA.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(rs).negate(),this.translate(rs.x,rs.y,rs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ce(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&qt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Zt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];mn.setFromBufferAttribute(r),this.morphTargetsRelative?(Xr.addVectors(this.boundingBox.min,mn.min),Zr.addVectors(this.boundingBox.max,mn.max),this.boundingBox.expandByPoint(Xr),this.boundingBox.expandByPoint(Zr)):(this.boundingBox.expandByPoint(mn.min),this.boundingBox.expandByPoint(mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Zt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Zt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let n=this.boundingSphere.center;if(mn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];ks.setFromBufferAttribute(a),this.morphTargetsRelative?(Xr.addVectors(mn.min,ks.min),Zr.addVectors(mn.max,ks.max),mn.expandByPoint(Xr),mn.expandByPoint(Zr)):(mn.expandByPoint(ks.min),mn.expandByPoint(ks.max))}mn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Nn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Nn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],A=this.morphTargetsRelative;for(let c=0,l=a.count;c<l;c++)Nn.fromBufferAttribute(a,c),A&&(rs.fromBufferAttribute(t,c),Nn.add(rs)),s=Math.max(s,n.distanceToSquared(Nn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Zt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Zt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Ze(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],A=[],c=new Uint8Array(n.count);for(let F=0;F<n.count;F++)a[F]=new L,A[F]=new L;let l=new L,u=new L,h=new L,d=new rt,f=new rt,E=new rt,p=new L,g=new L;function M(F,D,G){c[F]=c[D]=c[G]=1,l.fromBufferAttribute(n,F),u.fromBufferAttribute(n,D),h.fromBufferAttribute(n,G),d.fromBufferAttribute(r,F),f.fromBufferAttribute(r,D),E.fromBufferAttribute(r,G),u.sub(l),h.sub(l),f.sub(d),E.sub(d);let N=1/(f.x*E.y-E.x*f.y);isFinite(N)&&(p.copy(u).multiplyScalar(E.y).addScaledVector(h,-f.y).multiplyScalar(N),g.copy(h).multiplyScalar(f.x).addScaledVector(u,-E.x).multiplyScalar(N),a[F].add(p),a[D].add(p),a[G].add(p),A[F].add(g),A[D].add(g),A[G].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let F=0,D=_.length;F<D;++F){let G=_[F],N=G.start,T=G.count;for(let H=N,Y=Math.min(t.count,N+T);H<Y;H+=3)M(t.getX(H+0),t.getX(H+1),t.getX(H+2))}let S=new L,Q=new L,C=new L,B=new L;function x(F){C.fromBufferAttribute(s,F),B.copy(C);let D=a[F];S.copy(D),S.sub(C.multiplyScalar(C.dot(D))).normalize(),S.lengthSq()===0&&(Math.abs(B.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(B,S).normalize()),Q.crossVectors(B,D);let N=Q.dot(A[F])<0?-1:1;o.setXYZW(F,S.x,S.y,S.z,N)}for(let F=0,D=n.count;F<D;++F)c[F]&&x(F);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ze(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);let s=new L,r=new L,o=new L,a=new L,A=new L,c=new L,l=new L,u=new L;if(t)for(let h=0,d=t.count;h<d;h+=3){let f=t.getX(h+0),E=t.getX(h+1),p=t.getX(h+2);s.fromBufferAttribute(e,f),r.fromBufferAttribute(e,E),o.fromBufferAttribute(e,p),l.subVectors(o,r),u.subVectors(s,r),l.cross(u),a.fromBufferAttribute(n,f),A.fromBufferAttribute(n,E),c.fromBufferAttribute(n,p),a.add(l),A.add(l),c.add(l),n.setXYZ(f,a.x,a.y,a.z),n.setXYZ(E,A.x,A.y,A.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let h=0,d=e.count;h<d;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),o.fromBufferAttribute(e,h+2),l.subVectors(o,r),u.subVectors(s,r),l.cross(u),n.setXYZ(h+0,l.x,l.y,l.z),n.setXYZ(h+1,l.x,l.y,l.z),n.setXYZ(h+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Nn.fromBufferAttribute(t,e),Nn.normalize(),t.setXYZ(e,Nn.x,Nn.y,Nn.z)}toNonIndexed(){function t(a,A){let c=a.array,l=a.itemSize,u=a.normalized,h=new c.constructor(A.length*l),d=0,f=0;for(let E=0,p=A.length;E<p;E++){a.isInterleavedBufferAttribute?d=A[E]*a.data.stride+a.offset:d=A[E]*l;for(let g=0;g<l;g++)h[f++]=c[d++]}return new Ze(h,l,u)}if(this.index===null)return qt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let A=s[a],c=t(A,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let A=[],c=r[a];for(let l=0,u=c.length;l<u;l++){let h=c[l],d=t(h,n);A.push(d)}e.morphAttributes[a]=A}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,A=o.length;a<A;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let A=this.parameters;for(let c in A)A[c]!==void 0&&(t[c]=A[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let A in n){let c=n[A];t.data.attributes[A]=c.toJSON(t.data)}let s={},r=!1;for(let A in this.morphAttributes){let c=this.morphAttributes[A],l=[];for(let u=0,h=c.length;u<h;u++){let d=c[u];l.push(d.toJSON(t.data))}l.length>0&&(s[A]=l,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let l=s[c];this.setAttribute(c,l.clone(e))}let r=t.morphAttributes;for(let c in r){let l=[],u=r[c];for(let h=0,d=u.length;h<d;h++)l.push(u[h].clone(e));this.morphAttributes[c]=l}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,l=o.length;c<l;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let A=t.boundingSphere;return A!==null&&(this.boundingSphere=A.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var EA=new L,Uu=new L,Lu=new ne,wn=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=EA.subVectors(n,e).cross(Uu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(EA),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Lu.getNormalMatrix(t),s=this.coplanarPoint(EA).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Gu=0,mi=class extends Fn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Gu++}),this.uuid=zi(),this.name="",this.type="Material",this.blending=Ds,this.side=_i,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=OA,this.blendDst=kA,this.blendEquation=ki,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ee(0,0,0),this.blendAlpha=0,this.depthFunc=hs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=wo,this.stencilZFail=wo,this.stencilZPass=wo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){qt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){qt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let A=r[a];delete A.metadata,o.push(A)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ee().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new wn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new rt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new rt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ti=new L,CA=new L,qr=new L,jr=new L,Es=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ti)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ti.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ti.copy(this.origin).addScaledVector(this.direction,e),ti.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){CA.copy(t).add(e).multiplyScalar(.5),qr.copy(e).sub(t).normalize(),jr.copy(this.origin).sub(CA);let r=t.distanceTo(e)*.5,o=-this.direction.dot(qr),a=jr.dot(this.direction),A=-jr.dot(qr),c=jr.lengthSq(),l=Math.abs(1-o*o),u,h,d,f;if(l>0)if(u=o*A-a,h=o*a-A,f=r*l,u>=0)if(h>=-f)if(h<=f){let E=1/l;u*=E,h*=E,d=u*(u+o*h+2*a)+h*(o*u+h+2*A)+c}else h=r,u=Math.max(0,-(o*h+a)),d=-u*u+h*(h+2*A)+c;else h=-r,u=Math.max(0,-(o*h+a)),d=-u*u+h*(h+2*A)+c;else h<=-f?(u=Math.max(0,-(-o*r+a)),h=u>0?-r:Math.min(Math.max(-r,-A),r),d=-u*u+h*(h+2*A)+c):h<=f?(u=0,h=Math.min(Math.max(-r,-A),r),d=h*(h+2*A)+c):(u=Math.max(0,-(o*r+a)),h=u>0?r:Math.min(Math.max(-r,-A),r),d=-u*u+h*(h+2*A)+c);else h=o>0?-r:r,u=Math.max(0,-(o*h+a)),d=-u*u+h*(h+2*A)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(CA).addScaledVector(qr,h),d}intersectSphere(t,e){if(t.radius<0)return null;ti.subVectors(t.center,this.origin);let n=ti.dot(this.direction),s=ti.dot(ti)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,A=n+o;return A<0?null:a<0?this.at(A,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,A,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),l>=0?(r=(t.min.y-h.y)*l,o=(t.max.y-h.y)*l):(r=(t.max.y-h.y)*l,o=(t.min.y-h.y)*l),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-h.z)*u,A=(t.max.z-h.z)*u):(a=(t.max.z-h.z)*u,A=(t.min.z-h.z)*u),n>A||a>s)||((a>n||n!==n)&&(n=a),(A<s||s!==s)&&(s=A),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ti)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,A=a.x,c=a.y,l=a.z,u=t.x-o.x,h=t.y-o.y,d=t.z-o.z,f=e.x-o.x,E=e.y-o.y,p=e.z-o.z,g=n.x-o.x,M=n.y-o.y,_=n.z-o.z,S=Math.abs(A),Q=Math.abs(c),C=Math.abs(l),B,x,F,D,G,N,T,H,Y,X,k,nt;if(S>=Q&&S>=C?(F=A,N=u,Y=f,nt=g,A>=0?(B=c,x=l,D=h,G=d,T=E,H=p,X=M,k=_):(B=l,x=c,D=d,G=h,T=p,H=E,X=_,k=M)):Q>=C?(F=c,N=h,Y=E,nt=M,c>=0?(B=l,x=A,D=d,G=u,T=p,H=f,X=_,k=g):(B=A,x=l,D=u,G=d,T=f,H=p,X=g,k=_)):(F=l,N=d,Y=p,nt=_,l>=0?(B=A,x=c,D=u,G=h,T=f,H=E,X=g,k=M):(B=c,x=A,D=h,G=u,T=E,H=f,X=M,k=g)),F===0)return null;let K=B/F,tt=x/F,pt=1/F,_t=D-K*N,Yt=G-tt*N,q=T-K*Y,xt=H-tt*Y,vt=X-K*nt,ot=k-tt*nt,Ct=vt*xt-ot*q,kt=_t*ot-Yt*vt,Be=q*Yt-xt*_t;if(s){if(Ct<0||kt<0||Be<0)return null}else if((Ct<0||kt<0||Be<0)&&(Ct>0||kt>0||Be>0))return null;let Vt=Ct+kt+Be;if(Vt===0)return null;let re=pt*(Ct*N+kt*Y+Be*nt);return(Vt>0?re<0:re>0)?null:this.at(re/Vt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Tn=class extends mi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.combine=VA,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Zc=new Me,Ui=new Es,$r=new Bi,qc=new L,to=new L,eo=new L,no=new L,jc=new L,$c=new L,tl=new L,io=new rt,so=new rt,ro=new rt,MA=new ve,oo=new ve,el=new L,ao=new L,Te=class extends ln{constructor(t=new Pe,e=new Tn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let A=this.morphTargetInfluences;if(o&&A){oo.setScalar(0);for(let c=0,l=o.length;c<l;c++){let u=A[c];u!==0&&(MA.fromBufferAttribute(o[c],e),a?oo.addScaledVector(MA,u):oo.addScaledVector(MA.sub(n),u))}n.add(oo)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),$r.copy(n.boundingSphere),$r.applyMatrix4(r),Ui.copy(t.ray).recast(t.near),!($r.containsPoint(Ui.origin)===!1&&(Ui.intersectSphere($r,qc)===null||Ui.origin.distanceToSquared(qc)>(t.far-t.near)**2))&&(Zc.copy(r).invert(),Ui.copy(t.ray).applyMatrix4(Zc),!(n.boundingBox!==null&&Ui.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ui)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,A=r.attributes.position,c=r.attributes.uv,l=r.attributes.uv1,u=r.attributes.normal,h=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let f=0,E=h.length;f<E;f++){let p=h[f],g=o[p.materialIndex],M=Math.max(p.start,d.start),_=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let S=M,Q=_;S<Q;S+=3){let C=a.getX(S),B=a.getX(S+1),x=a.getX(S+2);s=Ao(this,g,t,n,c,l,u,C,B,x),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let f=Math.max(0,d.start),E=Math.min(a.count,d.start+d.count);for(let p=f,g=E;p<g;p+=3){let M=a.getX(p),_=a.getX(p+1),S=a.getX(p+2);s=Ao(this,o,t,n,c,l,u,M,_,S),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(A!==void 0)if(Array.isArray(o))for(let f=0,E=h.length;f<E;f++){let p=h[f],g=o[p.materialIndex],M=Math.max(p.start,d.start),_=Math.min(A.count,Math.min(p.start+p.count,d.start+d.count));for(let S=M,Q=_;S<Q;S+=3){let C=S,B=S+1,x=S+2;s=Ao(this,g,t,n,c,l,u,C,B,x),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let f=Math.max(0,d.start),E=Math.min(A.count,d.start+d.count);for(let p=f,g=E;p<g;p+=3){let M=p,_=p+1,S=p+2;s=Ao(this,o,t,n,c,l,u,M,_,S),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Pu(i,t,e,n,s,r,o,a){let A;if(t.side===qe?A=n.intersectTriangle(o,r,s,!0,a):A=n.intersectTriangle(s,r,o,t.side===_i,a),A===null)return null;ao.copy(a),ao.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ao);return c<e.near||c>e.far?null:{distance:c,point:ao.clone(),object:i}}function Ao(i,t,e,n,s,r,o,a,A,c){i.getVertexAttribute("position",a,to),i.getVertexAttribute("position",A,eo),i.getVertexAttribute("position",c,no);let l=Pu(i,t,e,n,to,eo,no,el);if(l){let u=new L;ir.getBarycoord(el,to,eo,no,u),s&&(i.getVertexAttribute("uv",a,io),i.getVertexAttribute("uv",A,so),i.getVertexAttribute("uv",c,ro),l.uv=new rt().addScaledVector(io,u.x).addScaledVector(so,u.y).addScaledVector(ro,u.z)),r&&(i.getVertexAttribute("uv1",a,io),i.getVertexAttribute("uv1",A,so),i.getVertexAttribute("uv1",c,ro),l.uv1=new rt().addScaledVector(io,u.x).addScaledVector(so,u.y).addScaledVector(ro,u.z)),o&&(i.getVertexAttribute("normal",a,jc),i.getVertexAttribute("normal",A,$c),i.getVertexAttribute("normal",c,tl),l.normal=new L().addScaledVector(jc,u.x).addScaledVector($c,u.y).addScaledVector(tl,u.z),l.normal.dot(n.direction)>0&&l.normal.multiplyScalar(-1));let h={a,b:A,c,normal:new L,materialIndex:0};ir.getNormal(to,eo,no,h.normal),l.face=h,l.barycoord=u}return l}var sr=class extends cn{constructor(t=null,e=1,n=1,s,r,o,a,A,c=Ue,l=Ue,u,h){super(null,o,a,A,c,l,s,r,u,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Cs=class extends Ze{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},os=new Me,nl=new Me,co=[],il=new Vn,Nu=new Me,Vs=new Te,Ys=new Bi,rr=class extends Te{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Cs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Nu)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Vn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,os),il.copy(t.boundingBox).applyMatrix4(os),this.boundingBox.union(il)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Bi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,os),Ys.copy(t.boundingSphere).applyMatrix4(os),this.boundingSphere.union(Ys)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Vs.geometry=this.geometry,Vs.material=this.material,Vs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ys.copy(this.boundingSphere),Ys.applyMatrix4(n),t.ray.intersectsSphere(Ys)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,os),nl.multiplyMatrices(n,os),Vs.matrixWorld=nl,Vs.raycast(t,co);for(let o=0,a=co.length;o<a;o++){let A=co[o];A.instanceId=r,A.object=this,e.push(A)}co.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Cs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new sr(new Float32Array(s*this.count),s,this.count,oa,dn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,A=s*t;return r[A]=a,r.set(n,A+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Li=new Bi,Hu=new rt(.5,.5),lo=new L,wi=class{constructor(t=new wn,e=new wn,n=new wn,s=new wn,r=new wn,o=new wn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=yn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],A=r[2],c=r[3],l=r[4],u=r[5],h=r[6],d=r[7],f=r[8],E=r[9],p=r[10],g=r[11],M=r[12],_=r[13],S=r[14],Q=r[15];if(s[0].setComponents(c-o,d-l,g-f,Q-M).normalize(),s[1].setComponents(c+o,d+l,g+f,Q+M).normalize(),s[2].setComponents(c+a,d+u,g+E,Q+_).normalize(),s[3].setComponents(c-a,d-u,g-E,Q-_).normalize(),n)s[4].setComponents(A,h,p,S).normalize(),s[5].setComponents(c-A,d-h,g-p,Q-S).normalize();else if(s[4].setComponents(c-A,d-h,g-p,Q-S).normalize(),e===yn)s[5].setComponents(c+A,d+h,g+p,Q+S).normalize();else if(e===us)s[5].setComponents(A,h,p,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Li.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Li.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Li)}intersectsSprite(t){Li.center.set(0,0,0);let e=Hu.distanceTo(t.center);return Li.radius=.7071067811865476+e,Li.applyMatrix4(t.matrixWorld),this.intersectsSphere(Li)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(lo.x=s.normal.x>0?t.max.x:t.min.x,lo.y=s.normal.y>0?t.max.y:t.min.y,lo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(lo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},sl=new Me,Fo=class i{constructor(){this.coordinateSystem=yn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];sl.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new wi),n[s].setFromProjectionMatrix(sl,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new wi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var or=class extends cn{constructor(t=[],e=Ai,n,s,r,o,a,A,c,l){super(t,e,n,s,r,o,a,A,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ms=class extends cn{constructor(t,e,n,s,r,o,a,A,c){super(t,e,n,s,r,o,a,A,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var si=class extends cn{constructor(t,e,n=Un,s,r,o,a=Ue,A=Ue,c,l=kn,u=1){if(l!==kn&&l!==zn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:u};super(h,s,r,o,a,A,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new gs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ar=class extends si{constructor(t,e=Un,n=Ai,s,r,o=Ue,a=Ue,A,c=kn){let l={width:t,height:t,depth:1},u=[l,l,l,l,l,l];super(t,t,e,n,s,r,o,a,A,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ar=class extends cn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},hn=class i extends Pe{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let A=[],c=[],l=[],u=[],h=0,d=0;f("z","y","x",-1,-1,n,e,t,o,r,0),f("z","y","x",1,-1,n,e,-t,o,r,1),f("x","z","y",1,1,t,n,e,s,o,2),f("x","z","y",1,-1,t,n,-e,s,o,3),f("x","y","z",1,-1,t,e,n,s,r,4),f("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(A),this.setAttribute("position",new ce(c,3)),this.setAttribute("normal",new ce(l,3)),this.setAttribute("uv",new ce(u,2));function f(E,p,g,M,_,S,Q,C,B,x,F){let D=S/B,G=Q/x,N=S/2,T=Q/2,H=C/2,Y=B+1,X=x+1,k=0,nt=0,K=new L;for(let tt=0;tt<X;tt++){let pt=tt*G-T;for(let _t=0;_t<Y;_t++){let Yt=_t*D-N;K[E]=Yt*M,K[p]=pt*_,K[g]=H,c.push(K.x,K.y,K.z),K[E]=0,K[p]=0,K[g]=C>0?1:-1,l.push(K.x,K.y,K.z),u.push(_t/B),u.push(1-tt/x),k+=1}}for(let tt=0;tt<x;tt++)for(let pt=0;pt<B;pt++){let _t=h+pt+Y*tt,Yt=h+pt+Y*(tt+1),q=h+(pt+1)+Y*(tt+1),xt=h+(pt+1)+Y*tt;A.push(_t,Yt,xt),A.push(Yt,q,xt),nt+=6}a.addGroup(d,nt,F),d+=nt,h+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var cr=class i extends Pe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],A=[],c=new L,l=new rt;o.push(0,0,0),a.push(0,0,1),A.push(.5,.5);for(let u=0,h=3;u<=e;u++,h+=3){let d=n+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),l.x=(o[h]/t+1)/2,l.y=(o[h+1]/t+1)/2,A.push(l.x,l.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ce(o,3)),this.setAttribute("normal",new ce(a,3)),this.setAttribute("uv",new ce(A,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ri=class i extends Pe{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,A=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:A};let c=this;s=Math.floor(s),r=Math.floor(r);let l=[],u=[],h=[],d=[],f=0,E=[],p=n/2,g=0;M(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(l),this.setAttribute("position",new ce(u,3)),this.setAttribute("normal",new ce(h,3)),this.setAttribute("uv",new ce(d,2));function M(){let S=new L,Q=new L,C=0,B=(e-t)/n;for(let x=0;x<=r;x++){let F=[],D=x/r,G=D*(e-t)+t;for(let N=0;N<=s;N++){let T=N/s,H=T*A+a,Y=Math.sin(H),X=Math.cos(H);Q.x=G*Y,Q.y=-D*n+p,Q.z=G*X,u.push(Q.x,Q.y,Q.z),S.set(Y,B,X).normalize(),h.push(S.x,S.y,S.z),d.push(T,1-D),F.push(f++)}E.push(F)}for(let x=0;x<s;x++)for(let F=0;F<r;F++){let D=E[F][x],G=E[F+1][x],N=E[F+1][x+1],T=E[F][x+1];(t>0||F!==0)&&(l.push(D,G,T),C+=3),(e>0||F!==r-1)&&(l.push(G,N,T),C+=3)}c.addGroup(g,C,0),g+=C}function _(S){let Q=f,C=new rt,B=new L,x=0,F=S===!0?t:e,D=S===!0?1:-1;for(let N=1;N<=s;N++)u.push(0,p*D,0),h.push(0,D,0),d.push(.5,.5),f++;let G=f;for(let N=0;N<=s;N++){let H=N/s*A+a,Y=Math.cos(H),X=Math.sin(H);B.x=F*X,B.y=p*D,B.z=F*Y,u.push(B.x,B.y,B.z),h.push(0,D,0),C.x=Y*.5+.5,C.y=X*.5*D+.5,d.push(C.x,C.y),f++}for(let N=0;N<s;N++){let T=Q+N,H=G+N;S===!0?l.push(H,H+1,T):l.push(H+1,H,T),x+=3}c.addGroup(g,x,S===!0?1:2),g+=x}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Cn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){qt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,A=r-1,c;for(;a<=A;)if(s=Math.floor(a+(A-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)A=s-1;else{A=s;break}if(s=A,n[s]===o)return s/(r-1);let l=n[s],h=n[s+1]-l,d=(o-l)/h;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),A=e||(o.isVector2?new rt:new L);return A.copy(a).sub(o).normalize(),A}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new L,s=[],r=[],o=[],a=new L,A=new Me;for(let d=0;d<=t;d++){let f=d/t;s[d]=this.getTangentAt(f,new L)}r[0]=new L,o[0]=new L;let c=Number.MAX_VALUE,l=Math.abs(s[0].x),u=Math.abs(s[0].y),h=Math.abs(s[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),h<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let f=Math.acos(se(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(A.makeRotationAxis(a,f))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(se(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let f=1;f<=t;f++)r[f].applyMatrix4(A.makeRotationAxis(s[f],d*f)),o[f].crossVectors(s[f],r[f])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},xs=class extends Cn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,A=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=A}getPoint(t,e=new rt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,A=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let l=Math.cos(this.aRotation),u=Math.sin(this.aRotation),h=A-this.aX,d=c-this.aY;A=h*l-d*u+this.aX,c=h*u+d*l+this.aY}return n.set(A,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},To=class extends xs{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function uc(){let i=0,t=0,e=0,n=0;function s(r,o,a,A){i=r,t=a,e=-3*r+3*o-2*a-A,n=2*r-2*o+a+A}return{initCatmullRom:function(r,o,a,A,c){s(o,a,c*(a-r),c*(A-o))},initNonuniformCatmullRom:function(r,o,a,A,c,l,u){let h=(o-r)/c-(a-r)/(c+l)+(a-o)/l,d=(a-o)/l-(A-o)/(l+u)+(A-a)/u;h*=l,d*=l,s(o,a,h,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var rl=new L,ol=new L,xA=new uc,SA=new uc,yA=new uc,Pi=class extends Cn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new L){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),A=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:A===0&&a===r-1&&(a=r-2,A=1);let c,l;this.closed||a>0?c=s[(a-1)%r]:(ol.subVectors(s[0],s[1]).add(s[0]),c=ol);let u=s[a%r],h=s[(a+1)%r];if(this.closed||a+2<r?l=s[(a+2)%r]:(rl.subVectors(s[r-1],s[r-2]).add(s[r-1]),l=rl),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,f=Math.pow(c.distanceToSquared(u),d),E=Math.pow(u.distanceToSquared(h),d),p=Math.pow(h.distanceToSquared(l),d);E<1e-4&&(E=1),f<1e-4&&(f=E),p<1e-4&&(p=E),xA.initNonuniformCatmullRom(c.x,u.x,h.x,l.x,f,E,p),SA.initNonuniformCatmullRom(c.y,u.y,h.y,l.y,f,E,p),yA.initNonuniformCatmullRom(c.z,u.z,h.z,l.z,f,E,p)}else this.curveType==="catmullrom"&&(xA.initCatmullRom(c.x,u.x,h.x,l.x,this.tension),SA.initCatmullRom(c.y,u.y,h.y,l.y,this.tension),yA.initCatmullRom(c.z,u.z,h.z,l.z,this.tension));return n.set(xA.calc(A),SA.calc(A),yA.calc(A)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function al(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,A=i*a;return(2*e-2*n+r+o)*A+(-3*e+3*n-2*r-o)*a+r*i+e}function Ou(i,t){let e=1-i;return e*e*t}function ku(i,t){return 2*(1-i)*i*t}function Vu(i,t){return i*i*t}function Ks(i,t,e,n){return Ou(i,t)+ku(i,e)+Vu(i,n)}function Yu(i,t){let e=1-i;return e*e*e*t}function zu(i,t){let e=1-i;return 3*e*e*i*t}function Wu(i,t){return 3*(1-i)*i*i*t}function Ju(i,t){return i*i*i*t}function Xs(i,t,e,n,s){return Yu(i,t)+zu(i,e)+Wu(i,n)+Ju(i,s)}var lr=class extends Cn{constructor(t=new rt,e=new rt,n=new rt,s=new rt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new rt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Xs(t,s.x,r.x,o.x,a.x),Xs(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ro=class extends Cn{constructor(t=new L,e=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Xs(t,s.x,r.x,o.x,a.x),Xs(t,s.y,r.y,o.y,a.y),Xs(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},hr=class extends Cn{constructor(t=new rt,e=new rt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new rt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new rt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Uo=class extends Cn{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ur=class extends Cn{constructor(t=new rt,e=new rt,n=new rt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new rt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ks(t,s.x,r.x,o.x),Ks(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},dr=class extends Cn{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ks(t,s.x,r.x,o.x),Ks(t,s.y,r.y,o.y),Ks(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fr=class extends Cn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new rt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,A=s[o===0?o:o-1],c=s[o],l=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(al(a,A.x,c.x,l.x,u.x),al(a,A.y,c.y,l.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new rt().fromArray(s))}return this}},Lo=Object.freeze({__proto__:null,ArcCurve:To,CatmullRomCurve3:Pi,CubicBezierCurve:lr,CubicBezierCurve3:Ro,EllipseCurve:xs,LineCurve:hr,LineCurve3:Uo,QuadraticBezierCurve:ur,QuadraticBezierCurve3:dr,SplineCurve:fr}),Go=class extends Cn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Lo[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],A=a.getLength(),c=A===0?0:1-o/A;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,A=o.getPoints(a);for(let c=0;c<A.length;c++){let l=A[c];n&&n.equals(l)||(e.push(l),n=l)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Lo[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},oi=class extends Go{constructor(t){super(),this.type="Path",this.currentPoint=new rt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new hr(this.currentPoint.clone(),new rt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new ur(this.currentPoint.clone(),new rt(t,e),new rt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new lr(this.currentPoint.clone(),new rt(t,e),new rt(n,s),new rt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new fr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,A=this.currentPoint.y;return this.absarc(t+a,e+A,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,A){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(t+c,e+l,n,s,r,o,a,A),this}absellipse(t,e,n,s,r,o,a,A){let c=new xs(t,e,n,s,r,o,a,A);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ai=class extends oi{constructor(t){super(t),this.uuid=zi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new oi().fromJSON(s))}return this}};function Ku(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=ih(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,A,c;if(n&&(r=$u(i,t,r,e)),i.length>80*e){a=i[0],A=i[1];let l=a,u=A;for(let h=e;h<s;h+=e){let d=i[h],f=i[h+1];d<a&&(a=d),f<A&&(A=f),d>l&&(l=d),f>u&&(u=f)}c=Math.max(l-a,u-A),c=c!==0?32767/c:0}return gr(r,o,e,a,A,c,0),o}function ih(i,t,e,n,s){let r;if(s===ld(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Al(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Al(o/n|0,i[o],i[o+1],r);return r&&Ss(r,r.next)&&(Br(r),r=r.next),r}function Ni(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Ss(e,e.next)||Re(e.prev,e,e.next)===0)){if(Br(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function gr(i,t,e,n,s,r,o){if(!i)return;!o&&r&&sd(i,n,s,r);let a=i;for(;i.prev!==i.next;){let A=i.prev,c=i.next;if(r?Zu(i,n,s,r):Xu(i)){t.push(A.i,i.i,c.i),Br(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=qu(Ni(i),t),gr(i,t,e,n,s,r,2)):o===2&&ju(i,t,e,n,s,r):gr(Ni(i),t,e,n,s,r,1);break}}}function Xu(i){let t=i.prev,e=i,n=i.next;if(Re(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,A=e.y,c=n.y,l=Math.min(s,r,o),u=Math.min(a,A,c),h=Math.max(s,r,o),d=Math.max(a,A,c),f=n.next;for(;f!==t;){if(f.x>=l&&f.x<=h&&f.y>=u&&f.y<=d&&zs(s,a,r,A,o,c,f.x,f.y)&&Re(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function Zu(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Re(s,r,o)>=0)return!1;let a=s.x,A=r.x,c=o.x,l=s.y,u=r.y,h=o.y,d=Math.min(a,A,c),f=Math.min(l,u,h),E=Math.max(a,A,c),p=Math.max(l,u,h),g=bA(d,f,t,e,n),M=bA(E,p,t,e,n),_=i.prevZ,S=i.nextZ;for(;_&&_.z>=g&&S&&S.z<=M;){if(_.x>=d&&_.x<=E&&_.y>=f&&_.y<=p&&_!==s&&_!==o&&zs(a,l,A,u,c,h,_.x,_.y)&&Re(_.prev,_,_.next)>=0||(_=_.prevZ,S.x>=d&&S.x<=E&&S.y>=f&&S.y<=p&&S!==s&&S!==o&&zs(a,l,A,u,c,h,S.x,S.y)&&Re(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;_&&_.z>=g;){if(_.x>=d&&_.x<=E&&_.y>=f&&_.y<=p&&_!==s&&_!==o&&zs(a,l,A,u,c,h,_.x,_.y)&&Re(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;S&&S.z<=M;){if(S.x>=d&&S.x<=E&&S.y>=f&&S.y<=p&&S!==s&&S!==o&&zs(a,l,A,u,c,h,S.x,S.y)&&Re(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function qu(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Ss(n,s)&&rh(n,e,e.next,s)&&pr(n,s)&&pr(s,n)&&(t.push(n.i,e.i,s.i),Br(e),Br(e.next),e=i=s),e=e.next}while(e!==i);return Ni(e)}function ju(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&ad(o,a)){let A=oh(o,a);o=Ni(o,o.next),A=Ni(A,A.next),gr(o,t,e,n,s,r,0),gr(A,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function $u(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,A=r<o-1?t[r+1]*n:i.length,c=ih(i,a,A,n,!1);c===c.next&&(c.steiner=!0),s.push(od(c))}s.sort(td);for(let r=0;r<s.length;r++)e=ed(s[r],e);return e}function td(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function ed(i,t){let e=nd(i,t);if(!e)return t;let n=oh(e,i);return Ni(n,n.next),Ni(e,e.next)}function nd(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Ss(i,e))return e;do{if(Ss(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,A=o.x,c=o.y,l=1/0;e=o;do{if(n>=e.x&&e.x>=A&&n!==e.x&&sh(s<c?n:r,s,A,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);pr(e,i)&&(u<l||u===l&&(e.x>o.x||e.x===o.x&&id(o,e)))&&(o=e,l=u)}e=e.next}while(e!==a);return o}function id(i,t){return Re(i.prev,i,t.prev)<0&&Re(t.next,i,i.next)<0}function sd(i,t,e,n){let s=i;do s.z===0&&(s.z=bA(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,rd(s)}function rd(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let A=e;for(;a>0||A>0&&o;)a!==0&&(A===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,A--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function bA(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function od(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function sh(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function zs(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&sh(i,t,e,n,s,r,o,a)}function ad(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Ad(i,t)&&(pr(i,t)&&pr(t,i)&&cd(i,t)&&(Re(i.prev,i,t.prev)||Re(i,t.prev,t))||Ss(i,t)&&Re(i.prev,i,i.next)>0&&Re(t.prev,t,t.next)>0)}function Re(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Ss(i,t){return i.x===t.x&&i.y===t.y}function rh(i,t,e,n){let s=uo(Re(i,t,e)),r=uo(Re(i,t,n)),o=uo(Re(e,n,i)),a=uo(Re(e,n,t));return!!(s!==r&&o!==a||s===0&&ho(i,e,t)||r===0&&ho(i,n,t)||o===0&&ho(e,i,n)||a===0&&ho(e,t,n))}function ho(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function uo(i){return i>0?1:i<0?-1:0}function Ad(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&rh(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function pr(i,t){return Re(i.prev,i,i.next)<0?Re(i,t,i.next)>=0&&Re(i,i.prev,t)>=0:Re(i,t,i.prev)<0||Re(i,i.next,t)<0}function cd(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function oh(i,t){let e=FA(i.i,i.x,i.y),n=FA(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Al(i,t,e,n){let s=FA(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Br(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function FA(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ld(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var TA=class{static triangulate(t,e,n=2){return Ku(t,e,n)}},Gi=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];cl(t),ll(n,t);let o=t.length;e.forEach(cl);for(let A=0;A<e.length;A++)s.push(o),o+=e[A].length,ll(n,e[A]);let a=TA.triangulate(n,s);for(let A=0;A<a.length;A+=3)r.push(a.slice(A,A+3));return r}};function cl(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function ll(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ei=class i extends Pe{constructor(t=new ai([new rt(.5,.5),new rt(-.5,.5),new rt(-.5,-.5),new rt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,A=t.length;a<A;a++){let c=t[a];o(c)}this.setAttribute("position",new ce(s,3)),this.setAttribute("uv",new ce(r,2)),this.computeVertexNormals();function o(a){let A=[],c=e.curveSegments!==void 0?e.curveSegments:12,l=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,h=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,f=e.bevelSize!==void 0?e.bevelSize:d-.1,E=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:hd,_,S=!1,Q,C,B,x;if(g){_=g.getSpacedPoints(l),S=!0,h=!1;let it=g.isCatmullRomCurve3?g.closed:!1;Q=g.computeFrenetFrames(l,it),C=new L,B=new L,x=new L}h||(p=0,d=0,f=0,E=0);let F=a.extractPoints(c),D=F.shape,G=F.holes;!Gi.isClockWise(D)&&(D=D.reverse());for(let it=0,At=G.length;it<At;it++){let ut=G[it];Gi.isClockWise(ut)&&(G[it]=ut.reverse())}function T(it){let ut=10000000000000001e-36,Ft=it[0];for(let yt=1;yt<=it.length;yt++){let $t=yt%it.length,Ot=it[$t],te=Ot.x-Ft.x,fe=Ot.y-Ft.y,me=te*te+fe*fe,U=Math.max(Math.abs(Ot.x),Math.abs(Ot.y),Math.abs(Ft.x),Math.abs(Ft.y)),Ge=ut*U*U;if(me<=Ge){it.splice($t,1),yt--;continue}Ft=Ot}}T(D),G.forEach(T);let H=G.length,Y=D;for(let it=0;it<H;it++){let At=G[it];D=D.concat(At)}function X(it,At,ut){return At||Zt("ExtrudeGeometry: vec does not exist"),it.clone().addScaledVector(At,ut)}let k=D.length;function nt(it,At,ut){let Ft,yt,$t,Ot=it.x-At.x,te=it.y-At.y,fe=ut.x-it.x,me=ut.y-it.y,U=Ot*Ot+te*te,Ge=Ot*me-te*fe;if(Math.abs(Ge)>Number.EPSILON){let he=Math.sqrt(U),oe=Math.sqrt(fe*fe+me*me),mt=At.x-te/he,be=At.y+Ot/he,zt=ut.x-me/oe,Jt=ut.y+fe/oe,v=((zt-mt)*me-(Jt-be)*fe)/(Ot*me-te*fe);Ft=mt+Ot*v-it.x,yt=be+te*v-it.y;let m=Ft*Ft+yt*yt;if(m<=2)return new rt(Ft,yt);$t=Math.sqrt(m/2)}else{let he=!1;Ot>Number.EPSILON?fe>Number.EPSILON&&(he=!0):Ot<-Number.EPSILON?fe<-Number.EPSILON&&(he=!0):Math.sign(te)===Math.sign(me)&&(he=!0),he?(Ft=-te,yt=Ot,$t=Math.sqrt(U)):(Ft=Ot,yt=te,$t=Math.sqrt(U/2))}return new rt(Ft/$t,yt/$t)}let K=[];for(let it=0,At=Y.length,ut=At-1,Ft=it+1;it<At;it++,ut++,Ft++)ut===At&&(ut=0),Ft===At&&(Ft=0),K[it]=nt(Y[it],Y[ut],Y[Ft]);let tt=[],pt,_t=K.concat();for(let it=0,At=H;it<At;it++){let ut=G[it];pt=[];for(let Ft=0,yt=ut.length,$t=yt-1,Ot=Ft+1;Ft<yt;Ft++,$t++,Ot++)$t===yt&&($t=0),Ot===yt&&(Ot=0),pt[Ft]=nt(ut[Ft],ut[$t],ut[Ot]);tt.push(pt),_t=_t.concat(pt)}let Yt;if(p===0)Yt=Gi.triangulateShape(Y,G);else{let it=[],At=[];for(let ut=0;ut<p;ut++){let Ft=ut/p,yt=d*Math.cos(Ft*Math.PI/2),$t=f*Math.sin(Ft*Math.PI/2)+E;for(let Ot=0,te=Y.length;Ot<te;Ot++){let fe=X(Y[Ot],K[Ot],$t);kt(fe.x,fe.y,-yt),Ft===0&&it.push(fe)}for(let Ot=0,te=H;Ot<te;Ot++){let fe=G[Ot];pt=tt[Ot];let me=[];for(let U=0,Ge=fe.length;U<Ge;U++){let he=X(fe[U],pt[U],$t);kt(he.x,he.y,-yt),Ft===0&&me.push(he)}Ft===0&&At.push(me)}}Yt=Gi.triangulateShape(it,At)}let q=Yt.length,xt=f+E;for(let it=0;it<k;it++){let At=h?X(D[it],_t[it],xt):D[it];S?(B.copy(Q.normals[0]).multiplyScalar(At.x),C.copy(Q.binormals[0]).multiplyScalar(At.y),x.copy(_[0]).add(B).add(C),kt(x.x,x.y,x.z)):kt(At.x,At.y,0)}for(let it=1;it<=l;it++)for(let At=0;At<k;At++){let ut=h?X(D[At],_t[At],xt):D[At];S?(B.copy(Q.normals[it]).multiplyScalar(ut.x),C.copy(Q.binormals[it]).multiplyScalar(ut.y),x.copy(_[it]).add(B).add(C),kt(x.x,x.y,x.z)):kt(ut.x,ut.y,u/l*it)}for(let it=p-1;it>=0;it--){let At=it/p,ut=d*Math.cos(At*Math.PI/2),Ft=f*Math.sin(At*Math.PI/2)+E;for(let yt=0,$t=Y.length;yt<$t;yt++){let Ot=X(Y[yt],K[yt],Ft);kt(Ot.x,Ot.y,u+ut)}for(let yt=0,$t=G.length;yt<$t;yt++){let Ot=G[yt];pt=tt[yt];for(let te=0,fe=Ot.length;te<fe;te++){let me=X(Ot[te],pt[te],Ft);S?kt(me.x,me.y+_[l-1].y,_[l-1].x+ut):kt(me.x,me.y,u+ut)}}}vt(),ot();function vt(){let it=s.length/3;if(h){let At=0,ut=k*At;for(let Ft=0;Ft<q;Ft++){let yt=Yt[Ft];Be(yt[2]+ut,yt[1]+ut,yt[0]+ut)}At=l+p*2,ut=k*At;for(let Ft=0;Ft<q;Ft++){let yt=Yt[Ft];Be(yt[0]+ut,yt[1]+ut,yt[2]+ut)}}else{for(let At=0;At<q;At++){let ut=Yt[At];Be(ut[2],ut[1],ut[0])}for(let At=0;At<q;At++){let ut=Yt[At];Be(ut[0]+k*l,ut[1]+k*l,ut[2]+k*l)}}n.addGroup(it,s.length/3-it,0)}function ot(){let it=s.length/3,At=0;Ct(Y,At),At+=Y.length;for(let ut=0,Ft=G.length;ut<Ft;ut++){let yt=G[ut];Ct(yt,At),At+=yt.length}n.addGroup(it,s.length/3-it,1)}function Ct(it,At){let ut=it.length;for(;--ut>=0;){let Ft=ut,yt=ut-1;yt<0&&(yt=it.length-1);for(let $t=0,Ot=l+p*2;$t<Ot;$t++){let te=k*$t,fe=k*($t+1),me=At+Ft+te,U=At+yt+te,Ge=At+yt+fe,he=At+Ft+fe;Vt(me,U,Ge,he)}}}function kt(it,At,ut){A.push(it),A.push(At),A.push(ut)}function Be(it,At,ut){re(it),re(At),re(ut);let Ft=s.length/3,yt=M.generateTopUV(n,s,Ft-3,Ft-2,Ft-1);le(yt[0]),le(yt[1]),le(yt[2])}function Vt(it,At,ut,Ft){re(it),re(At),re(Ft),re(At),re(ut),re(Ft);let yt=s.length/3,$t=M.generateSideWallUV(n,s,yt-6,yt-3,yt-2,yt-1);le($t[0]),le($t[1]),le($t[3]),le($t[1]),le($t[2]),le($t[3])}function re(it){s.push(A[it*3+0]),s.push(A[it*3+1]),s.push(A[it*3+2])}function le(it){r.push(it.x),r.push(it.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return ud(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Lo[s.type]().fromJSON(s)),new i(n,t.options)}},hd={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],A=t[n*3+1],c=t[s*3],l=t[s*3+1];return[new rt(r,o),new rt(a,A),new rt(c,l)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],A=t[e*3+2],c=t[n*3],l=t[n*3+1],u=t[n*3+2],h=t[s*3],d=t[s*3+1],f=t[s*3+2],E=t[r*3],p=t[r*3+1],g=t[r*3+2];return Math.abs(a-l)<Math.abs(o-c)?[new rt(o,1-A),new rt(c,1-u),new rt(h,1-f),new rt(E,1-g)]:[new rt(a,1-A),new rt(l,1-u),new rt(d,1-f),new rt(p,1-g)]}};function ud(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Hi=class i extends Pe{constructor(t=[new rt(0,-.5),new rt(.5,0),new rt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=se(s,0,Math.PI*2);let r=[],o=[],a=[],A=[],c=[],l=1/e,u=new L,h=new rt,d=new L,f=new L,E=new L,p=0,g=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:p=t[M+1].x-t[M].x,g=t[M+1].y-t[M].y,d.x=g*1,d.y=-p,d.z=g*0,E.copy(d),d.normalize(),A.push(d.x,d.y,d.z);break;case t.length-1:E.normalize(),A.push(E.x,E.y,E.z);break;default:p=t[M+1].x-t[M].x,g=t[M+1].y-t[M].y,d.x=g*1,d.y=-p,d.z=g*0,f.copy(d),d.x+=E.x,d.y+=E.y,d.z+=E.z,d.normalize(),A.push(d.x,d.y,d.z),E.copy(f)}for(let M=0;M<=e;M++){let _=n+M*l*s,S=Math.sin(_),Q=Math.cos(_);for(let C=0;C<=t.length-1;C++){u.x=t[C].x*S,u.y=t[C].y,u.z=t[C].x*Q,o.push(u.x,u.y,u.z),h.x=M/e,h.y=C/(t.length-1),a.push(h.x,h.y);let B=A[3*C+0]*S,x=A[3*C+1],F=A[3*C+0]*Q;c.push(B,x,F)}}for(let M=0;M<e;M++)for(let _=0;_<t.length-1;_++){let S=_+M*t.length,Q=S,C=S+t.length,B=S+t.length+1,x=S+1;r.push(Q,C,x),r.push(B,x,C)}this.setIndex(r),this.setAttribute("position",new ce(o,3)),this.setAttribute("uv",new ce(a,2)),this.setAttribute("normal",new ce(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Rn=class i extends Pe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),A=Math.floor(s),c=a+1,l=A+1,u=t/a,h=e/A,d=[],f=[],E=[],p=[];for(let g=0;g<l;g++){let M=g*h-o;for(let _=0;_<c;_++){let S=_*u-r;f.push(S,-M,0),E.push(0,0,1),p.push(_/a),p.push(1-g/A)}}for(let g=0;g<A;g++)for(let M=0;M<a;M++){let _=M+c*g,S=M+c*(g+1),Q=M+1+c*(g+1),C=M+1+c*g;d.push(_,S,C),d.push(S,Q,C)}this.setIndex(d),this.setAttribute("position",new ce(f,3)),this.setAttribute("normal",new ce(E,3)),this.setAttribute("uv",new ce(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},mr=class i extends Pe{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],A=[],c=[],l=[],u=t,h=(e-t)/s,d=new L,f=new rt;for(let E=0;E<=s;E++){for(let p=0;p<=n;p++){let g=r+p/n*o;d.x=u*Math.cos(g),d.y=u*Math.sin(g),A.push(d.x,d.y,d.z),c.push(0,0,1),f.x=(d.x/e+1)/2,f.y=(d.y/e+1)/2,l.push(f.x,f.y)}u+=h}for(let E=0;E<s;E++){let p=E*(n+1);for(let g=0;g<n;g++){let M=g+p,_=M,S=M+n+1,Q=M+n+2,C=M+1;a.push(_,S,C),a.push(S,Q,C)}}this.setIndex(a),this.setAttribute("position",new ce(A,3)),this.setAttribute("normal",new ce(c,3)),this.setAttribute("uv",new ce(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Ci=class i extends Pe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let A=Math.min(o+a,Math.PI),c=0,l=[],u=new L,h=new L,d=[],f=[],E=[],p=[];for(let g=0;g<=n;g++){let M=[],_=g/n,S=o+_*a,Q=t*Math.cos(S),C=Math.sqrt(t*t-Q*Q),B=0;g===0&&o===0?B=.5/e:g===n&&A===Math.PI&&(B=-.5/e);for(let x=0;x<=e;x++){let F=x/e,D=s+F*r;u.x=-C*Math.cos(D),u.y=Q,u.z=C*Math.sin(D),f.push(u.x,u.y,u.z),h.copy(u).normalize(),E.push(h.x,h.y,h.z),p.push(F+B,1-_),M.push(c++)}l.push(M)}for(let g=0;g<n;g++)for(let M=0;M<e;M++){let _=l[g][M+1],S=l[g][M],Q=l[g+1][M],C=l[g+1][M+1];(g!==0||o>0)&&d.push(_,S,C),(g!==n-1||A<Math.PI)&&d.push(S,Q,C)}this.setIndex(d),this.setAttribute("position",new ce(f,3)),this.setAttribute("normal",new ce(E,3)),this.setAttribute("uv",new ce(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ys=class i extends Pe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let A=[],c=[],l=[],u=[],h=new L,d=new L,f=new L;for(let E=0;E<=n;E++){let p=o+E/n*a;for(let g=0;g<=s;g++){let M=g/s*r;d.x=(t+e*Math.cos(p))*Math.cos(M),d.y=(t+e*Math.cos(p))*Math.sin(M),d.z=e*Math.sin(p),c.push(d.x,d.y,d.z),h.x=t*Math.cos(M),h.y=t*Math.sin(M),f.subVectors(d,h).normalize(),l.push(f.x,f.y,f.z),u.push(g/s),u.push(E/n)}}for(let E=1;E<=n;E++)for(let p=1;p<=s;p++){let g=(s+1)*E+p-1,M=(s+1)*(E-1)+p-1,_=(s+1)*(E-1)+p,S=(s+1)*E+p;A.push(g,M,S),A.push(M,_,S)}this.setIndex(A),this.setAttribute("position",new ce(c,3)),this.setAttribute("normal",new ce(l,3)),this.setAttribute("uv",new ce(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var wr=class i extends Pe{constructor(t=new dr(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new L,A=new L,c=new rt,l=new L,u=[],h=[],d=[],f=[];E(),this.setIndex(f),this.setAttribute("position",new ce(u,3)),this.setAttribute("normal",new ce(h,3)),this.setAttribute("uv",new ce(d,2));function E(){for(let _=0;_<e;_++)p(_);p(r===!1?e:0),M(),g()}function p(_){l=t.getPointAt(_/e,l);let S=o.normals[_],Q=o.binormals[_];for(let C=0;C<=s;C++){let B=C/s*Math.PI*2,x=Math.sin(B),F=-Math.cos(B);A.x=F*S.x+x*Q.x,A.y=F*S.y+x*Q.y,A.z=F*S.z+x*Q.z,A.normalize(),h.push(A.x,A.y,A.z),a.x=l.x+n*A.x,a.y=l.y+n*A.y,a.z=l.z+n*A.z,u.push(a.x,a.y,a.z)}}function g(){for(let _=1;_<=e;_++)for(let S=1;S<=s;S++){let Q=(s+1)*(_-1)+(S-1),C=(s+1)*_+(S-1),B=(s+1)*_+S,x=(s+1)*(_-1)+S;f.push(Q,C,x),f.push(C,B,x)}}function M(){for(let _=0;_<=e;_++)for(let S=0;S<=s;S++)c.x=_/e,c.y=S/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Lo[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Wi(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(hl(s))s.isRenderTargetTexture?(qt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(hl(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function sn(i){let t={};for(let e=0;e<i.length;e++){let n=Wi(i[e]);for(let s in n)t[s]=n[s]}return t}function hl(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function dd(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function dc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:pe.workingColorSpace}var ah={clone:Wi,merge:sn},fd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Mn=class extends mi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=fd,this.fragmentShader=gd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Wi(t.uniforms),this.uniformsGroups=dd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new ee().setHex(s.value);break;case"v2":this.uniforms[n].value=new rt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new L().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ve().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ne().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Me().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Po=class extends Mn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},nn=class extends mi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ee(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ha,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Er=class extends nn{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new rt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ee(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ee(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ee(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return se(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Qn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Qn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var No=class extends mi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ol,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ho=class extends mi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function as(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function fo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Mi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let A=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===A)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Oo=class extends Mi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:vA,endingEnd:vA}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],A=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case DA:r=t,a=2*e-n;break;case IA:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(A===void 0)switch(this.getSettings_().endingEnd){case DA:o=t,A=2*n-e;break;case IA:o=1,A=n+s[1]-s[0];break;default:o=t-1,A=e}let c=(n-e)*.5,l=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(A-n),this._offsetPrev=r*l,this._offsetNext=o*l}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,A=t*a,c=A-a,l=this._offsetPrev,u=this._offsetNext,h=this._weightPrev,d=this._weightNext,f=(n-e)/(s-e),E=f*f,p=E*f,g=-h*p+2*h*E-h*f,M=(1+h)*p+(-1.5-2*h)*E+(-.5+h)*f+1,_=(-1-d)*p+(1.5+d)*E+.5*f,S=d*p-d*E;for(let Q=0;Q!==a;++Q)r[Q]=g*o[l+Q]+M*o[c+Q]+_*o[A+Q]+S*o[u+Q];return r}},ko=class extends Mi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,A=t*a,c=A-a,l=(n-e)/(s-e),u=1-l;for(let h=0;h!==a;++h)r[h]=o[c+h]*u+o[A+h]*l;return r}},Vo=class extends Mi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Yo=class extends Mi{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,A=t*a,c=A-a,l=this.inTangents,u=this.outTangents;if(!l||!u){let f=(n-e)/(s-e),E=1-f;for(let p=0;p!==a;++p)r[p]=o[c+p]*E+o[A+p]*f;return r}let h=a*2,d=t-1;for(let f=0;f!==a;++f){let E=o[c+f],p=o[A+f],g=d*h+f*2,M=u[g],_=u[g+1],S=t*h+f*2,Q=l[S],C=l[S+1],B=Bd(n,e,M,Q,s);r[f]=Ah(B,E,_,C,p)}return r}};function Ah(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function pd(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Bd(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=Ah(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let A=pd(r,t,e,n,s);if(Math.abs(A)<1e-10)break;r=Math.max(0,Math.min(1,r-a/A))}return r}var xn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=as(e,this.TimeBufferType),this.values=as(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:as(t.times,Array),values:as(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),fo(t.settings)&&(n.settings={inTangents:as(t.settings.inTangents,Array),outTangents:as(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Vo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ko(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Oo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Yo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Zs:e=this.InterpolantFactoryMethodDiscrete;break;case vo:e=this.InterpolantFactoryMethodLinear;break;case mo:e=this.InterpolantFactoryMethodSmooth;break;case _A:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return qt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Zs;case this.InterpolantFactoryMethodLinear:return vo;case this.InterpolantFactoryMethodSmooth:return mo;case this.InterpolantFactoryMethodBezier:return _A}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;fo(this.settings)&&(ul(this.settings.inTangents,t),ul(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;fo(this.settings)&&(dl(this.settings.inTangents,t),dl(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Zt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Zt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let A=n[a];if(typeof A=="number"&&isNaN(A)){Zt("KeyframeTrack: Time is not a valid number.",this,a,A),t=!1;break}if(o!==null&&o>A){Zt("KeyframeTrack: Out of order keys.",this,a,A,o),t=!1;break}o=A}if(s!==void 0&&ru(s))for(let a=0,A=s.length;a!==A;++a){let c=s[a];if(isNaN(c)){Zt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===mo,r=t.length-1,o=1;for(let a=1;a<r;++a){let A=!1,c=t[a],l=t[a+1];if(c!==l&&(a!==1||c!==t[0]))if(s)A=!0;else{let u=a*n,h=u-n,d=u+n;for(let f=0;f!==n;++f){let E=e[u+f];if(E!==e[h+f]||E!==e[d+f]){A=!0;break}}}if(A){if(a!==o){t[o]=t[a];let u=a*n,h=o*n;for(let d=0;d!==n;++d)e[h+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,A=o*n,c=0;c!==n;++c)e[A+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,fo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function ul(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function dl(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}xn.prototype.ValueTypeName="";xn.prototype.TimeBufferType=Float32Array;xn.prototype.ValueBufferType=Float32Array;xn.prototype.DefaultInterpolation=vo;var xi=class extends xn{constructor(t,e,n){super(t,e,n)}};xi.prototype.ValueTypeName="bool";xi.prototype.ValueBufferType=Array;xi.prototype.DefaultInterpolation=Zs;xi.prototype.InterpolantFactoryMethodLinear=void 0;xi.prototype.InterpolantFactoryMethodSmooth=void 0;var zo=class extends xn{constructor(t,e,n,s){super(t,e,n,s)}};zo.prototype.ValueTypeName="color";var Wo=class extends xn{constructor(t,e,n,s){super(t,e,n,s)}};Wo.prototype.ValueTypeName="number";var Jo=class extends Mi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,A=(n-e)/(s-e),c=t*a;for(let l=c+a;c!==l;c+=4)An.slerpFlat(r,0,o,c-a,o,c,A);return r}},Cr=class extends xn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Jo(this.times,this.values,this.getValueSize(),t)}};Cr.prototype.ValueTypeName="quaternion";Cr.prototype.InterpolantFactoryMethodSmooth=void 0;var Si=class extends xn{constructor(t,e,n){super(t,e,n)}};Si.prototype.ValueTypeName="string";Si.prototype.ValueBufferType=Array;Si.prototype.DefaultInterpolation=Zs;Si.prototype.InterpolantFactoryMethodLinear=void 0;Si.prototype.InterpolantFactoryMethodSmooth=void 0;var Ko=class extends xn{constructor(t,e,n,s){super(t,e,n,s)}};Ko.prototype.ValueTypeName="vector";var Xo=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,A,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(l){a++,r===!1&&s.onStart!==void 0&&s.onStart(l,o,a),r=!0},this.itemEnd=function(l){o++,s.onProgress!==void 0&&s.onProgress(l,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(l){s.onError!==void 0&&s.onError(l)},this.resolveURL=function(l){return l=l.normalize("NFC"),A?A(l):l},this.setURLModifier=function(l){return A=l,this},this.addHandler=function(l,u){return c.push(l,u),this},this.removeHandler=function(l){let u=c.indexOf(l);return u!==-1&&c.splice(u,2),this},this.getHandler=function(l){for(let u=0,h=c.length;u<h;u+=2){let d=c[u],f=c[u+1];if(d.global&&(d.lastIndex=0),d.test(l))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ch=new Xo,Zo=class{constructor(t){this.manager=t!==void 0?t:ch,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Zo.DEFAULT_MATERIAL_NAME="__DEFAULT";var qo=class extends ln{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ee(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var QA=new Me,fl=new L,gl=new L,jo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new rt(512,512),this.mapType=fn,this.map=null,this.mapPass=null,this.matrix=new Me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new wi,this._frameExtents=new rt(1,1),this._viewportCount=1,this._viewports=[new ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;fl.setFromMatrixPosition(t.matrixWorld),e.position.copy(fl),gl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(gl),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){QA.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(QA,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,A=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===us||t.reversedDepth?e.set(.5*o,0,0,.5*o+A,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+A,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(QA)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},go=new L,po=new An,Hn=new L,Mr=class extends ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Me,this.projectionMatrix=new Me,this.projectionMatrixInverse=new Me,this.coordinateSystem=yn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(go,po,Hn),Hn.x===1&&Hn.y===1&&Hn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(go,po,Hn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(go,po,Hn),Hn.x===1&&Hn.y===1&&Hn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(go,po,Hn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},pi=new L,pl=new rt,Bl=new rt,on=class extends Mr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=fs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ws*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return fs*2*Math.atan(Math.tan(Ws*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(pi.x,pi.y).multiplyScalar(-t/pi.z),pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(pi.x,pi.y).multiplyScalar(-t/pi.z)}getViewSize(t,e){return this.getViewBounds(t,pl,Bl),e.subVectors(Bl,pl)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ws*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let A=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/A,e-=o.offsetY*n/c,s*=o.width/A,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var xr=class extends Mr{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,A=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=l*this.view.offsetY,A=a-l*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,A,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},RA=class extends jo{constructor(){super(new xr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Sr=class extends qo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.target=new ln,this.shadow=new RA}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var As=-90,cs=1,Qs=class extends ln{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new on(As,cs,t,e);s.layers=this.layers,this.add(s);let r=new on(As,cs,t,e);r.layers=this.layers,this.add(r);let o=new on(As,cs,t,e);o.layers=this.layers,this.add(o);let a=new on(As,cs,t,e);a.layers=this.layers,this.add(a);let A=new on(As,cs,t,e);A.layers=this.layers,this.add(A);let c=new on(As,cs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,A]=e;for(let c of e)this.remove(c);if(t===yn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),A.up.set(0,1,0),A.lookAt(0,0,-1);else if(t===us)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),A.up.set(0,-1,0),A.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,A,c,l]=this.children,u=t.getRenderTarget(),h=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),f=t.xr.enabled;t.xr.enabled=!1;let E=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,A),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=E,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(u,h,d),t.xr.enabled=f,n.texture.needsPMREMUpdate=!0}},$o=class extends on{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var fc="\\[\\]\\.:\\/",md=new RegExp("["+fc+"]","g"),gc="[^"+fc+"]",wd="[^"+fc.replace("\\.","")+"]",Ed=/((?:WC+[\/:])*)/.source.replace("WC",gc),Cd=/(WCOD+)?/.source.replace("WCOD",wd),Md=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",gc),xd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",gc),Sd=new RegExp("^"+Ed+Cd+Md+xd+"$"),yd=["material","materials","bones","map"],Bo=["__proto__","constructor","prototype"],UA=class{constructor(t,e,n){let s=n||Fe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Fe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(md,"")}static parseTrackName(t){let e=Sd.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);yd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let A=n(a.children);if(A)return A}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){qt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Bo.includes(n)||Bo.includes(e.objectIndex)||Bo.includes(s)||Bo.includes(r)){Zt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Zt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Zt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let l=0;l<t.length;l++)if(t[l].name===c){c=l;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Zt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Zt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Zt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Zt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let A=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){Zt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}A=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(A=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(A=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[A],this.setValue=this.SetterByBindingTypeAndVersioning[A][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Fe.Composite=UA;Fe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Fe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Fe.prototype.GetterByBindingType=[Fe.prototype._getValue_direct,Fe.prototype._getValue_array,Fe.prototype._getValue_arrayElement,Fe.prototype._getValue_toArray];Fe.prototype.SetterByBindingTypeAndVersioning=[[Fe.prototype._setValue_direct,Fe.prototype._setValue_direct_setNeedsUpdate,Fe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_array,Fe.prototype._setValue_array_setNeedsUpdate,Fe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_arrayElement,Fe.prototype._setValue_arrayElement_setNeedsUpdate,Fe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_fromArray,Fe.prototype._setValue_fromArray_setNeedsUpdate,Fe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Om=new Float32Array(1);var _s=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=se(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(se(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Cc=class Cc{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Cc.prototype.isMatrix2=!0;var LA=Cc;var yr=class extends Fn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function pc(i,t,e,n){let s=Qd(n);switch(e){case nc:return i*t;case oa:return i*t/s.components*s.byteLength;case aa:return i*t/s.components*s.byteLength;case Di:return i*t*2/s.components*s.byteLength;case Aa:return i*t*2/s.components*s.byteLength;case ic:return i*t*3/s.components*s.byteLength;case Gn:return i*t*4/s.components*s.byteLength;case ca:return i*t*4/s.components*s.byteLength;case Ir:case br:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Fr:case Tr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ha:case da:return Math.max(i,16)*Math.max(t,8)/4;case la:case ua:return Math.max(i,8)*Math.max(t,8)/2;case fa:case ga:case Ba:case ma:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case pa:case Rr:case wa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ea:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ca:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ma:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case xa:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Sa:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ya:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Qa:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case _a:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case va:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Da:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ia:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ba:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Fa:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ta:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ra:case Ua:case La:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ga:case Pa:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ur:case Na:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Qd(i){switch(i){case fn:case jA:return{byteLength:1,components:1};case Is:case $A:case Ln:return{byteLength:2,components:1};case sa:case ra:return{byteLength:2,components:4};case Un:case ia:case dn:return{byteLength:4,components:1};case tc:case ec:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?qt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function bh(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Td(i){let t=new WeakMap;function e(A,c){let l=A.array,u=A.usage,h=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,u),A.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:A.version,size:h}}function n(A,c,l){let u=c.array,h=c.updateRanges;if(i.bindBuffer(l,A),h.length===0)i.bufferSubData(l,0,u);else{h.sort(s);let d=0;for(let f=1;f<h.length;f++){let E=h[d],p=h[f];p.start<=E.start+E.count+1?E.count=Math.max(E.count,p.start+p.count-E.start):(++d,h[d]=p)}h.length=d+1;for(let f=0,E=h.length;f<E;f++){let p=h[f];i.bufferSubData(l,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(A,c){return A.start-c.start}function r(A){return A.isInterleavedBufferAttribute&&(A=A.data),t.get(A)}function o(A){A.isInterleavedBufferAttribute&&(A=A.data);let c=t.get(A);c&&(i.deleteBuffer(c.buffer),t.delete(A))}function a(A,c){if(A.isInterleavedBufferAttribute&&(A=A.data),A.isGLBufferAttribute){let u=t.get(A);(!u||u.version<A.version)&&t.set(A,{buffer:A.buffer,type:A.type,bytesPerElement:A.elementSize,version:A.version});return}let l=t.get(A);if(l===void 0)t.set(A,e(A,c));else if(l.version<A.version){if(l.size!==A.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,A,c),l.version=A.version}}return{get:r,remove:o,update:a}}var Rd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ud=`#ifdef USE_ALPHAHASH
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
#endif`,Ld=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Gd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Pd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Nd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Hd=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Od=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,kd=`#ifdef USE_BATCHING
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
#endif`,Vd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Yd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,zd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Wd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Jd=`#ifdef USE_IRIDESCENCE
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
#endif`,Kd=`#ifdef USE_BUMPMAP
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
#endif`,Xd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Zd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,qd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,jd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$d=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,tf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ef=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,nf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,sf=`#define PI 3.141592653589793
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
} // validated`,rf=`vec3 transformedNormal = objectNormal;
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
#endif`,of=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,af=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Af=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,cf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,lf="gl_FragColor = linearToOutputTexel( gl_FragColor );",hf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,uf=`#ifdef USE_ENVMAP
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
#endif`,df=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ff=`#ifdef USE_ENVMAP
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
#endif`,gf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,pf=`#ifdef USE_ENVMAP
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
#endif`,Bf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,mf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,wf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ef=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Cf=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Mf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,xf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Sf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,yf=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Qf=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,_f=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,vf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Df=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,If=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,bf=`PhysicalMaterial material;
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
#endif`,Ff=`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Tf=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Rf=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,Uf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Lf=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,Gf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Pf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Nf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Of=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,kf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Vf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Yf=`#if defined( USE_POINTS_UV )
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
#endif`,zf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Wf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Jf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Kf=`#if defined( USE_MORPHCOLORS )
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
#endif`,Xf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zf=`#ifdef USE_MORPHTARGETS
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
#endif`,qf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$f=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,tg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,eg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ng=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ig=`#ifdef USE_NORMALMAP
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
#endif`,sg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,rg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,og=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ag=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ag=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,cg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,lg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,hg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ug=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,fg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,gg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,pg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Bg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,wg=`float getShadowMask() {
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
}`,Eg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Cg=`#ifdef USE_SKINNING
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
#endif`,Mg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,xg=`#ifdef USE_SKINNING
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
#endif`,Sg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,yg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Qg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_g=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,vg=`#ifdef USE_TRANSMISSION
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
#endif`,Dg=`#ifdef USE_TRANSMISSION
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
#endif`,Ig=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Rg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ug=`uniform sampler2D t2D;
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
}`,Lg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gg=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ng=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hg=`#include <common>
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
}`,Og=`#if DEPTH_PACKING == 3200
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
}`,kg=`#define DISTANCE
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
}`,Vg=`#define DISTANCE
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
}`,Yg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,zg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wg=`uniform float scale;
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
}`,Jg=`uniform vec3 diffuse;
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
}`,Kg=`#include <common>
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
}`,Xg=`uniform vec3 diffuse;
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
}`,Zg=`#define LAMBERT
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
}`,qg=`#define LAMBERT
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
}`,jg=`#define MATCAP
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
}`,$g=`#define MATCAP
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
}`,tp=`#define NORMAL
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
}`,ep=`#define NORMAL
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
}`,np=`#define PHONG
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
}`,ip=`#define PHONG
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
}`,sp=`#define STANDARD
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
}`,rp=`#define STANDARD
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
}`,op=`#define TOON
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
}`,ap=`#define TOON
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
}`,Ap=`uniform float size;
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
}`,cp=`uniform vec3 diffuse;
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
}`,lp=`#include <common>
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
}`,hp=`uniform vec3 color;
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
}`,up=`uniform float rotation;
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
}`,dp=`uniform vec3 diffuse;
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
}`,de={alphahash_fragment:Rd,alphahash_pars_fragment:Ud,alphamap_fragment:Ld,alphamap_pars_fragment:Gd,alphatest_fragment:Pd,alphatest_pars_fragment:Nd,aomap_fragment:Hd,aomap_pars_fragment:Od,batching_pars_vertex:kd,batching_vertex:Vd,begin_vertex:Yd,beginnormal_vertex:zd,bsdfs:Wd,iridescence_fragment:Jd,bumpmap_pars_fragment:Kd,clipping_planes_fragment:Xd,clipping_planes_pars_fragment:Zd,clipping_planes_pars_vertex:qd,clipping_planes_vertex:jd,color_fragment:$d,color_pars_fragment:tf,color_pars_vertex:ef,color_vertex:nf,common:sf,defaultnormal_vertex:rf,displacementmap_pars_vertex:of,displacementmap_vertex:af,emissivemap_fragment:Af,emissivemap_pars_fragment:cf,colorspace_fragment:lf,colorspace_pars_fragment:hf,envmap_fragment:uf,envmap_common_pars_fragment:df,envmap_pars_fragment:ff,envmap_pars_vertex:gf,envmap_physical_pars_fragment:Qf,envmap_vertex:pf,fog_vertex:Bf,fog_pars_vertex:mf,fog_fragment:wf,fog_pars_fragment:Ef,gradientmap_pars_fragment:Cf,lightmap_pars_fragment:Mf,lights_lambert_fragment:xf,lights_lambert_pars_fragment:Sf,lights_pars_begin:yf,lights_toon_fragment:_f,lights_toon_pars_fragment:vf,lights_phong_fragment:Df,lights_phong_pars_fragment:If,lights_physical_fragment:bf,lights_physical_pars_fragment:Ff,lights_fragment_begin:Tf,lights_fragment_maps:Rf,lights_fragment_end:Uf,lightprobes_pars_fragment:Lf,logdepthbuf_fragment:Gf,logdepthbuf_pars_fragment:Pf,logdepthbuf_pars_vertex:Nf,logdepthbuf_vertex:Hf,map_fragment:Of,map_pars_fragment:kf,map_particle_fragment:Vf,map_particle_pars_fragment:Yf,metalnessmap_fragment:zf,metalnessmap_pars_fragment:Wf,morphinstance_vertex:Jf,morphcolor_vertex:Kf,morphnormal_vertex:Xf,morphtarget_pars_vertex:Zf,morphtarget_vertex:qf,normal_fragment_begin:jf,normal_fragment_maps:$f,normal_pars_fragment:tg,normal_pars_vertex:eg,normal_vertex:ng,normalmap_pars_fragment:ig,clearcoat_normal_fragment_begin:sg,clearcoat_normal_fragment_maps:rg,clearcoat_pars_fragment:og,iridescence_pars_fragment:ag,opaque_fragment:Ag,packing:cg,premultiplied_alpha_fragment:lg,project_vertex:hg,dithering_fragment:ug,dithering_pars_fragment:dg,roughnessmap_fragment:fg,roughnessmap_pars_fragment:gg,shadowmap_pars_fragment:pg,shadowmap_pars_vertex:Bg,shadowmap_vertex:mg,shadowmask_pars_fragment:wg,skinbase_vertex:Eg,skinning_pars_vertex:Cg,skinning_vertex:Mg,skinnormal_vertex:xg,specularmap_fragment:Sg,specularmap_pars_fragment:yg,tonemapping_fragment:Qg,tonemapping_pars_fragment:_g,transmission_fragment:vg,transmission_pars_fragment:Dg,uv_pars_fragment:Ig,uv_pars_vertex:bg,uv_vertex:Fg,worldpos_vertex:Tg,background_vert:Rg,background_frag:Ug,backgroundCube_vert:Lg,backgroundCube_frag:Gg,cube_vert:Pg,cube_frag:Ng,depth_vert:Hg,depth_frag:Og,distance_vert:kg,distance_frag:Vg,equirect_vert:Yg,equirect_frag:zg,linedashed_vert:Wg,linedashed_frag:Jg,meshbasic_vert:Kg,meshbasic_frag:Xg,meshlambert_vert:Zg,meshlambert_frag:qg,meshmatcap_vert:jg,meshmatcap_frag:$g,meshnormal_vert:tp,meshnormal_frag:ep,meshphong_vert:np,meshphong_frag:ip,meshphysical_vert:sp,meshphysical_frag:rp,meshtoon_vert:op,meshtoon_frag:ap,points_vert:Ap,points_frag:cp,shadow_vert:lp,shadow_frag:hp,sprite_vert:up,sprite_frag:dp},Nr=class extends En{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new or(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new hn(5,5,5),r=new Mn({name:"CubemapFromEquirect",uniforms:Wi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:qe,blending:Oi});r.uniforms.tEquirect.value=e;let o=new Te(s,r),a=e.minFilter;return e.minFilter===Vi&&(e.minFilter=an),new Qs(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Ya=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Qs(1,10,null),this._boxMesh=new Te(new hn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Ai||t.mapping===vi?(this._cubemapMaterial===null&&(this._cubemapMaterial=hh(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=lh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=lh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function za(i,t,e){return new Nr(i,{minFilter:Vi,generateMipmaps:t,type:Ln,colorSpace:qs,depthBuffer:e})}function Ts(i,t,e){return new Mn({name:i,uniforms:t,vertexShader:de.cube_vert,fragmentShader:e,side:qe,blending:Oi,depthTest:!1,depthWrite:!1})}function lh(i){return Ts(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function hh(i){return Ts(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var fp=256,uh=256,gp=512,Sc=class{constructor(t){this._cubeMapGenerator=new Ya(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Lr(6/r),16),fp),a=Math.min(2*o,uh),A=2/a,c=2/o,l=Math.max(Math.sqrt(Math.max(r*r-c*c/3-A*A/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=za(o,!1,!1),n.texture.minFilter=an);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=pp());let h=this._blurMaterial.uniforms;return h.envMap.value=u.texture,h.falloff.value=-.5/(l*l),h.level.value=Math.log2(u.width/a),h.sourceSize.value=a,h.radius.value=o>16?Math.ceil(4*l/A):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Ai||t.mapping===vi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Lr(s),uh),gp);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=za(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function pp(){return Ts("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var bt={common:{diffuse:{value:new ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ne}},envmap:{envMap:{value:null},envMapRotation:{value:new ne},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ne},normalScale:{value:new rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ee(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0},uvTransform:{value:new ne}},sprite:{diffuse:{value:new ee(16777215)},opacity:{value:1},center:{value:new rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}}},Jn={basic:{uniforms:sn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.fog]),vertexShader:de.meshbasic_vert,fragmentShader:de.meshbasic_frag},lambert:{uniforms:sn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new ee(0)},envMapIntensity:{value:1}}]),vertexShader:de.meshlambert_vert,fragmentShader:de.meshlambert_frag},phong:{uniforms:sn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new ee(0)},specular:{value:new ee(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:de.meshphong_vert,fragmentShader:de.meshphong_frag},standard:{uniforms:sn([bt.common,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.roughnessmap,bt.metalnessmap,bt.fog,bt.lights,{emissive:{value:new ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag},toon:{uniforms:sn([bt.common,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.gradientmap,bt.fog,bt.lights,{emissive:{value:new ee(0)}}]),vertexShader:de.meshtoon_vert,fragmentShader:de.meshtoon_frag},matcap:{uniforms:sn([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,{matcap:{value:null}}]),vertexShader:de.meshmatcap_vert,fragmentShader:de.meshmatcap_frag},points:{uniforms:sn([bt.points,bt.fog]),vertexShader:de.points_vert,fragmentShader:de.points_frag},dashed:{uniforms:sn([bt.common,bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:de.linedashed_vert,fragmentShader:de.linedashed_frag},depth:{uniforms:sn([bt.common,bt.displacementmap]),vertexShader:de.depth_vert,fragmentShader:de.depth_frag},normal:{uniforms:sn([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,{opacity:{value:1}}]),vertexShader:de.meshnormal_vert,fragmentShader:de.meshnormal_frag},sprite:{uniforms:sn([bt.sprite,bt.fog]),vertexShader:de.sprite_vert,fragmentShader:de.sprite_frag},background:{uniforms:{uvTransform:{value:new ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:de.background_vert,fragmentShader:de.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ne}},vertexShader:de.backgroundCube_vert,fragmentShader:de.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:de.cube_vert,fragmentShader:de.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:de.equirect_vert,fragmentShader:de.equirect_frag},distance:{uniforms:sn([bt.common,bt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:de.distance_vert,fragmentShader:de.distance_frag},shadow:{uniforms:sn([bt.lights,bt.fog,{color:{value:new ee(0)},opacity:{value:1}}]),vertexShader:de.shadow_vert,fragmentShader:de.shadow_frag}};Jn.physical={uniforms:sn([Jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ne},clearcoatNormalScale:{value:new rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ne},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ne},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ne},sheen:{value:0},sheenColor:{value:new ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ne},transmissionSamplerSize:{value:new rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ne},attenuationDistance:{value:0},attenuationColor:{value:new ee(0)},specularColor:{value:new ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ne},anisotropyVector:{value:new rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ne}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag};var ka={r:0,b:0,g:0},Bp=new Me,Fh=new ne;Fh.set(-1,0,0,0,1,0,0,0,1);function mp(i,t,e,n,s,r){let o=new ee(0),a=s===!0?0:1,A,c,l=null,u=0,h=null,d=new WeakMap,f=null;function E(Q){let C=Q.isScene===!0?Q.background:null;if(C&&C.isTexture){let B=C.mapping;(B===Ai||B===vi||B===vr||B===Dr)&&Q.backgroundBlurriness>0&&C.isPMREMTexture===!1?C=p(Q):C=t.get(C)}return C}function p(Q){let C=Q.background,B=d.get(Q);B===void 0&&(B={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){B.texture.removeEventListener("dispose",B.onTextureDispose),B.texture=null,B.renderTarget.dispose(),B.renderTarget=null}},d.set(Q,B));let x=Q.backgroundBlurriness;if(B.texture!==C||B.version!==C.pmremVersion||B.blurriness!==x){let F=C.image;if(!(F&&(C.isCubeTexture===!0?F.length===6&&F.includes(void 0)===!1:F.height>0)))return null;f===null&&(f=new Sc(i)),B.renderTarget=f.fromTexture(C,x,B.renderTarget),B.texture!==C&&(B.texture!==null&&B.texture.removeEventListener("dispose",B.onTextureDispose),C.addEventListener("dispose",B.onTextureDispose),B.texture=C),B.version=C.pmremVersion,B.blurriness=x}return B.renderTarget.texture}function g(Q){let C=!1,B=E(Q);B===null?_(o,a):B&&B.isColor&&(_(B,1),C=!0);let x=i.xr.getEnvironmentBlendMode();x==="additive"?e.buffers.color.setClear(0,0,0,1,r):x==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||C)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(Q,C){let B=E(C);B&&B.isCubeTexture?(c===void 0&&(c=new Te(new hn(1,1,1),new Mn({name:"BackgroundCubeMaterial",uniforms:Wi(Jn.backgroundCube.uniforms),vertexShader:Jn.backgroundCube.vertexShader,fragmentShader:Jn.backgroundCube.fragmentShader,side:qe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(x,F,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=B,c.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Bp.makeRotationFromEuler(C.backgroundRotation)).transpose(),B.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Fh),c.material.toneMapped=pe.getTransfer(B.colorSpace)!==Qe,(l!==B||u!==B.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,l=B,u=B.version,h=i.toneMapping),c.layers.enableAll(),Q.unshift(c,c.geometry,c.material,0,0,null)):B&&B.isTexture&&(A===void 0&&(A=new Te(new Rn(2,2),new Mn({name:"BackgroundMaterial",uniforms:Wi(Jn.background.uniforms),vertexShader:Jn.background.vertexShader,fragmentShader:Jn.background.fragmentShader,side:_i,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),A.geometry.deleteAttribute("normal"),Object.defineProperty(A.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(A)),A.material.uniforms.t2D.value=B,A.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,A.material.toneMapped=pe.getTransfer(B.colorSpace)!==Qe,B.matrixAutoUpdate===!0&&B.updateMatrix(),A.material.uniforms.uvTransform.value.copy(B.matrix),(l!==B||u!==B.version||h!==i.toneMapping)&&(A.material.needsUpdate=!0,l=B,u=B.version,h=i.toneMapping),A.layers.enableAll(),Q.unshift(A,A.geometry,A.material,0,0,null))}function _(Q,C){Q.getRGB(ka,dc(i)),e.buffers.color.setClear(ka.r,ka.g,ka.b,C,r)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),A!==void 0&&(A.geometry.dispose(),A.material.dispose(),A=void 0),d=new WeakMap,f!==null&&(f.dispose(),f=null)}return{getClearColor:function(){return o},setClearColor:function(Q,C=1){o.set(Q),a=C,_(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(Q){a=Q,_(o,a)},render:g,addToRenderList:M,dispose:S}}function wp(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,o=!1;function a(G,N,T,H,Y){let X=!1,k=u(G,H,T,N);r!==k&&(r=k,c(r.object)),X=d(G,H,T,Y),X&&f(G,H,T,Y),Y!==null&&t.update(Y,i.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,S(G,N,T,H),Y!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(Y).buffer))}function A(){return i.createVertexArray()}function c(G){return i.bindVertexArray(G)}function l(G){return i.deleteVertexArray(G)}function u(G,N,T,H){let Y=H.wireframe===!0,X=n[N.id];X===void 0&&(X={},n[N.id]=X);let k=G.isInstancedMesh===!0?G.id:0,nt=X[k];nt===void 0&&(nt={},X[k]=nt);let K=nt[T.id];K===void 0&&(K={},nt[T.id]=K);let tt=K[Y];return tt===void 0&&(tt=h(A()),K[Y]=tt),tt}function h(G){let N=[],T=[],H=[];for(let Y=0;Y<e;Y++)N[Y]=0,T[Y]=0,H[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:T,attributeDivisors:H,object:G,attributes:{},index:null}}function d(G,N,T,H){let Y=r.attributes,X=N.attributes,k=0,nt=T.getAttributes();for(let K in nt)if(nt[K].location>=0){let pt=Y[K],_t=X[K];if(_t===void 0&&(K==="instanceMatrix"&&G.instanceMatrix&&(_t=G.instanceMatrix),K==="instanceColor"&&G.instanceColor&&(_t=G.instanceColor)),pt===void 0||pt.attribute!==_t||_t&&pt.data!==_t.data)return!0;k++}return r.attributesNum!==k||r.index!==H}function f(G,N,T,H){let Y={},X=N.attributes,k=0,nt=T.getAttributes();for(let K in nt)if(nt[K].location>=0){let pt=X[K];pt===void 0&&(K==="instanceMatrix"&&G.instanceMatrix&&(pt=G.instanceMatrix),K==="instanceColor"&&G.instanceColor&&(pt=G.instanceColor));let _t={};_t.attribute=pt,pt&&pt.data&&(_t.data=pt.data),Y[K]=_t,k++}r.attributes=Y,r.attributesNum=k,r.index=H}function E(){let G=r.newAttributes;for(let N=0,T=G.length;N<T;N++)G[N]=0}function p(G){g(G,0)}function g(G,N){let T=r.newAttributes,H=r.enabledAttributes,Y=r.attributeDivisors;T[G]=1,H[G]===0&&(i.enableVertexAttribArray(G),H[G]=1),Y[G]!==N&&(i.vertexAttribDivisor(G,N),Y[G]=N)}function M(){let G=r.newAttributes,N=r.enabledAttributes;for(let T=0,H=N.length;T<H;T++)N[T]!==G[T]&&(i.disableVertexAttribArray(T),N[T]=0)}function _(G,N,T,H,Y,X,k){k===!0?i.vertexAttribIPointer(G,N,T,Y,X):i.vertexAttribPointer(G,N,T,H,Y,X)}function S(G,N,T,H){E();let Y=H.attributes,X=T.getAttributes(),k=N.defaultAttributeValues;for(let nt in X){let K=X[nt];if(K.location>=0){let tt=Y[nt];if(tt===void 0&&(nt==="instanceMatrix"&&G.instanceMatrix&&(tt=G.instanceMatrix),nt==="instanceColor"&&G.instanceColor&&(tt=G.instanceColor)),tt!==void 0){let pt=tt.normalized,_t=tt.itemSize,Yt=t.get(tt);if(Yt===void 0)continue;let q=Yt.buffer,xt=Yt.type,vt=Yt.bytesPerElement,ot=xt===i.INT||xt===i.UNSIGNED_INT||tt.gpuType===ia;if(tt.isInterleavedBufferAttribute){let Ct=tt.data,kt=Ct.isInterleavedBuffer===!0?Ct.stride:Ct.itemSize,Be=tt.offset;if(Ct.isInstancedInterleavedBuffer||Ct.isInstancedBufferAttribute){for(let Vt=0;Vt<K.locationSize;Vt++)g(K.location+Vt,Ct.meshPerAttribute);G.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=Ct.meshPerAttribute*Ct.count)}else for(let Vt=0;Vt<K.locationSize;Vt++)p(K.location+Vt);i.bindBuffer(i.ARRAY_BUFFER,q);for(let Vt=0;Vt<K.locationSize;Vt++)_(K.location+Vt,_t/K.locationSize,xt,pt,kt*vt,(Be+_t/K.locationSize*Vt)*vt,ot)}else{if(tt.isInstancedBufferAttribute){for(let Ct=0;Ct<K.locationSize;Ct++)g(K.location+Ct,tt.meshPerAttribute);G.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let Ct=0;Ct<K.locationSize;Ct++)p(K.location+Ct);i.bindBuffer(i.ARRAY_BUFFER,q);for(let Ct=0;Ct<K.locationSize;Ct++)_(K.location+Ct,_t/K.locationSize,xt,pt,_t*vt,_t/K.locationSize*Ct*vt,ot)}}else if(k!==void 0){let pt=k[nt];if(pt!==void 0)switch(pt.length){case 2:i.vertexAttrib2fv(K.location,pt);break;case 3:i.vertexAttrib3fv(K.location,pt);break;case 4:i.vertexAttrib4fv(K.location,pt);break;default:i.vertexAttrib1fv(K.location,pt)}}}}M()}function Q(){F();for(let G in n){let N=n[G];for(let T in N){let H=N[T];for(let Y in H){let X=H[Y];for(let k in X)l(X[k].object),delete X[k];delete H[Y]}}delete n[G]}}function C(G){if(n[G.id]===void 0)return;let N=n[G.id];for(let T in N){let H=N[T];for(let Y in H){let X=H[Y];for(let k in X)l(X[k].object),delete X[k];delete H[Y]}}delete n[G.id]}function B(G){for(let N in n){let T=n[N];for(let H in T){let Y=T[H];if(Y[G.id]===void 0)continue;let X=Y[G.id];for(let k in X)l(X[k].object),delete X[k];delete Y[G.id]}}}function x(G){for(let N in n){let T=n[N],H=G.isInstancedMesh===!0?G.id:0,Y=T[H];if(Y!==void 0){for(let X in Y){let k=Y[X];for(let nt in k)l(k[nt].object),delete k[nt];delete Y[X]}delete T[H],Object.keys(T).length===0&&delete n[N]}}}function F(){D(),o=!0,r!==s&&(r=s,c(r.object))}function D(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:F,resetDefaultState:D,dispose:Q,releaseStatesOfGeometry:C,releaseStatesOfObject:x,releaseStatesOfProgram:B,initAttributes:E,enableAttribute:p,disableUnusedAttributes:M}}function Ep(i,t,e){let n;function s(A){n=A}function r(A,c){i.drawArrays(n,A,c),e.update(c,n,1)}function o(A,c,l){l!==0&&(i.drawArraysInstanced(n,A,c,l),e.update(c,n,l))}function a(A,c,l){if(l===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,A,0,c,0,l);let h=0;for(let d=0;d<l;d++)h+=c[d];e.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Cp(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let B=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(B.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(B){return!(B!==Gn&&n.convert(B)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(B){let x=B===Ln&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(B!==fn&&B!==dn&&!x&&n.convert(B)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function A(B){if(B==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";B="mediump"}return B==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",l=A(c);l!==c&&(qt("WebGLRenderer:",c,"not supported, using",l,"instead."),c=l);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&qt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&qt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),E=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),Q=i.getParameter(i.MAX_SAMPLES),C=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:A,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:f,maxTextureSize:E,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:M,maxVaryings:_,maxFragmentUniforms:S,maxSamples:Q,samples:C}}function Mp(i){let t=this,e=null,n=0,s=!1,r=!1,o=new wn,a=new ne,A={value:null,needsUpdate:!1};this.uniform=A,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){let d=u.length!==0||h||n!==0||s;return s=h,n=u.length,d},this.beginShadows=function(){r=!0,l(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,h){e=l(u,h,0)},this.setState=function(u,h,d){let f=u.clippingPlanes,E=u.clipIntersection,p=u.clipShadows,g=i.get(u);if(!s||f===null||f.length===0||r&&!p)r?l(null):c();else{let M=r?0:n,_=M*4,S=g.clippingState||null;A.value=S,S=l(f,h,_,d);for(let Q=0;Q!==_;++Q)S[Q]=e[Q];g.clippingState=S,this.numIntersection=E?this.numPlanes:0,this.numPlanes+=M}};function c(){A.value!==e&&(A.value=e,A.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function l(u,h,d,f){let E=u!==null?u.length:0,p=null;if(E!==0){if(p=A.value,f!==!0||p===null){let g=d+E*4,M=h.matrixWorldInverse;a.getNormalMatrix(M),(p===null||p.length<g)&&(p=new Float32Array(g));for(let _=0,S=d;_!==E;++_,S+=4)o.copy(u[_]).applyMatrix4(M,a),o.normal.toArray(p,S),p[S+3]=o.constant}A.value=p,A.needsUpdate=!0}return t.numPlanes=E,t.numIntersection=0,p}}var dh=256,xp=3,Sp=20,Th=256,Rh=16,yp=3,Qp=new L,_p=new ee,Fs=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ya(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Qp}=r,A=this._renderer;this._setSize(o);let c=this._allocateTarget(),l=this._getSourceTarget(!0);e>0&&(l.texture.mipmapsAutoUpdate=!1);let u=A.autoClear,h=A.autoClearColor,d=A.autoClearDepth,f=A.autoClearStencil,E=t.background;A.autoClear=!0,A.autoClearColor=!0,A.autoClearDepth=!0,A.autoClearStencil=!0,E===null&&(t.background=A.getClearColor(_p));let p=new Qs(n,s,l);return p.position.copy(a),p.update(A,t),A.autoClear=u,A.autoClearColor=h,A.autoClearDepth=d,A.autoClearStencil=f,t.background=E,e>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(dh,Lr(t))}_fromTexture(t,e){t.mapping===Ai||t.mapping===vi?this._setSize(t.image.length===0?dh:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=za(t,!1,!1),n=Math.log2(t)-xp;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=za(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=vp(),this._integrationMaterial=Dp());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Rh);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-yp)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let A=a>0?Math.log2(e)+.5*Math.log2(6/(Th*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=A,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Ip());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function vp(){return Ts("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Th}u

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
	`)}function Dp(){return Ts("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Rh}},`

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
	`)}function Ip(){return Ts("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Sp}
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
	`)}function bp(i){let t=new WeakMap,e=new WeakMap,n=null;function s(h,d=!1){return h==null?null:d?o(h):r(h)}function r(h){if(h&&h.isTexture){let d=h.mapping;if(d===vr||d===Dr)if(t.has(h)){let f=t.get(h).texture;return a(f,h.mapping)}else{let f=h.image;if(f&&f.height>0){let E=new Nr(f.height);return E.fromEquirectangularTexture(i,h),t.set(h,E),h.addEventListener("dispose",c),a(E.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let d=h.mapping,f=d===vr||d===Dr,E=d===Ai||d===vi;if(f||E){let p=e.get(h),g=p!==void 0?p.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return n===null&&(n=new Fs(i)),p=f?n.fromEquirectangular(h,p):n.fromCubemap(h,p),p.texture.pmremVersion=h.pmremVersion,e.set(h,p),p.texture;if(p!==void 0)return p.texture;{let M=h.image;return f&&M&&M.height>0||E&&M&&A(M)?(n===null&&(n=new Fs(i)),p=f?n.fromEquirectangular(h):n.fromCubemap(h),p.texture.pmremVersion=h.pmremVersion,e.set(h,p),h.addEventListener("dispose",l),p.texture):null}}}return h}function a(h,d){return d===vr?h.mapping=Ai:d===Dr&&(h.mapping=vi),h}function A(h){let d=0,f=6;for(let E=0;E<f;E++)h[E]!==void 0&&d++;return d===f}function c(h){let d=h.target;d.removeEventListener("dispose",c);let f=t.get(d);f!==void 0&&(t.delete(d),f.dispose())}function l(h){let d=h.target;d.removeEventListener("dispose",l);let f=e.get(d);f!==void 0&&(e.delete(d),f.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Fp(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Qn("WebGLRenderer: "+n+" extension not supported."),s}}}function Tp(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(f=>delete s[f]);function a(f){A(f.target)}function A(f){f.index!==null&&t.remove(f.index);for(let p in f.attributes)t.remove(f.attributes[p]);f.removeEventListener("dispose",a),delete s[f.id],o.unregister(f);let E=r.get(f);E&&(t.remove(E),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function c(f,E){return s[E.id]!==void 0||(E.addEventListener("dispose",a),s[E.id]=new WeakRef(E),o.register(E,E.id,E),e.memory.geometries++),E}function l(f){let E=f.attributes;for(let p in E)t.update(E[p],i.ARRAY_BUFFER)}function u(f){let E=f.index,p=f.attributes.position,g=0;if(p===void 0)return;let M=E!==null?E.count:p.count-1,_=p.count>=65535?ws:ms,S=new _(Math.ceil(M/3)*6,1),Q=S.array;if(E!==null){let B=E.array;g=E.version;for(let x=0,F=0;x<M;x+=3){let D=B[x+0],G=B[x+1],N=B[x+2];Q[F++]=D,Q[F++]=G,Q[F++]=G,Q[F++]=N,Q[F++]=N,Q[F++]=D}}else{g=p.version;for(let B=0,x=0;B<M;B+=3){let F=B+0,D=B+1,G=B+2;Q[x++]=F,Q[x++]=D,Q[x++]=D,Q[x++]=G,Q[x++]=G,Q[x++]=F}}S.version=g;let C=r.get(f);C&&t.remove(C),r.set(f,S)}function h(f){let E=r.get(f);if(E){let p=f.index;p!==null&&E.version<p.version&&u(f)}else u(f);return r.get(f)}function d(){for(let f in s){let E=s[f].deref();E!==void 0&&A(E)}}return{get:c,update:l,getWireframeAttribute:h,dispose:d}}function Rp(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function A(u,h){i.drawElements(n,h,r,u*o),e.update(h,n,1)}function c(u,h,d){d!==0&&(i.drawElementsInstanced(n,h,r,u*o,d),e.update(h,n,d))}function l(u,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,u,0,d);let E=0;for(let p=0;p<d;p++)E+=h[p];e.update(E,n,1)}this.setMode=s,this.setIndex=a,this.render=A,this.renderInstances=c,this.renderMultiDraw=l}function Up(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Zt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Lp(i,t,e){let n=new WeakMap,s=new ve;function r(o,a,A){let c=o.morphTargetInfluences,l=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=l!==void 0?l.length:0,h=n.get(a);if(h===void 0||h.count!==u){let F=function(){B.dispose(),n.delete(a),a.removeEventListener("dispose",F)};h!==void 0&&h.texture.dispose();let d=a.morphAttributes.position!==void 0,f=a.morphAttributes.normal!==void 0,E=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],_=0;d===!0&&(_=1),f===!0&&(_=2),E===!0&&(_=3);let S=a.attributes.position.count*_,Q=1;S>t.maxTextureSize&&(Q=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let C=new Float32Array(S*Q*4*u),B=new tr(C,S,Q,u);B.type=dn,B.needsUpdate=!0;let x=_*4;for(let D=0;D<u;D++){let G=p[D],N=g[D],T=M[D],H=S*Q*4*D;for(let Y=0;Y<G.count;Y++){let X=Y*x;d===!0&&(s.fromBufferAttribute(G,Y),C[H+X+0]=s.x,C[H+X+1]=s.y,C[H+X+2]=s.z,C[H+X+3]=0),f===!0&&(s.fromBufferAttribute(N,Y),C[H+X+4]=s.x,C[H+X+5]=s.y,C[H+X+6]=s.z,C[H+X+7]=0),E===!0&&(s.fromBufferAttribute(T,Y),C[H+X+8]=s.x,C[H+X+9]=s.y,C[H+X+10]=s.z,C[H+X+11]=T.itemSize===4?s.w:1)}}h={count:u,texture:B,size:new rt(S,Q)},n.set(a,h),a.addEventListener("dispose",F)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)A.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let E=0;E<c.length;E++)d+=c[E];let f=a.morphTargetsRelative?1:1-d;A.getUniforms().setValue(i,"morphTargetBaseInfluence",f),A.getUniforms().setValue(i,"morphTargetInfluences",c)}A.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),A.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function Gp(i,t,e,n,s){let r=new WeakMap;function o(c){let l=s.render.frame,u=c.geometry,h=t.get(c,u);if(r.get(h)!==l&&(t.update(h),r.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",A)===!1&&c.addEventListener("dispose",A),r.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==l&&(d.update(),r.set(d,l))}return h}function a(){r=new WeakMap}function A(c){let l=c.target;l.removeEventListener("dispose",A),n.releaseStatesOfObject(l),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:o,dispose:a}}var Pp={[YA]:"LINEAR_TONE_MAPPING",[zA]:"REINHARD_TONE_MAPPING",[WA]:"CINEON_TONE_MAPPING",[_r]:"ACES_FILMIC_TONE_MAPPING",[KA]:"AGX_TONE_MAPPING",[XA]:"NEUTRAL_TONE_MAPPING",[JA]:"CUSTOM_TONE_MAPPING"};function Np(i,t,e,n,s,r){let o=new En(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,A=null,c=null,l=new Pe;l.setAttribute("position",new ce([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new ce([0,2,0,0,2,0],2));let u=new Po({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Te(l,u),d=new xr(-1,1,1,-1,0,1),f=null,E=null,p=!1,g,M=null,_=[],S=!1,Q=performance.now();this.setSize=function(C,B){o.setSize(C,B),a!==null&&a.setSize(C,B),A!==null&&A.setSize(C,B);for(let x=0;x<_.length;x++){let F=_[x];F.setSize&&F.setSize(C,B)}},this.setEffects=function(C){_=C,S=_.length>0&&_[0].isRenderPass===!0;let B=o.width,x=o.height;_.length>0&&a===null&&(a=new En(B,x,{type:Ln,depthBuffer:!1,stencilBuffer:!1}),A=new En(B,x,{type:Ln,depthBuffer:!1,stencilBuffer:!1}));let F=s===!0&&_.some(D=>D.needsDepthTexture===!0);F!==(o.depthTexture!==null)&&(F===!0&&c===null&&(c=new si(B,x),r===!0&&(c.format=zn,c.type=Yi)),o.dispose(),o.depthTexture=F?c:null,o.resolveDepthBuffer=F,o.storeMultisampledDepthBuffer=F);for(let D=0;D<_.length;D++){let G=_[D];G.setSize&&G.setSize(B,x),F&&G.needsDepthTexture===!0&&G.setDepthTexture&&G.setDepthTexture(c)}},this.begin=function(C,B){if(p||C.toneMapping===Yn&&_.length===0)return!1;if(M=B,B!==null){let x=B.width,F=B.height;(o.width!==x||o.height!==F)&&this.setSize(x,F)}return S===!1&&C.setRenderTarget(o),g=C.toneMapping,C.toneMapping=Yn,!0},this.hasRenderPass=function(){return S},this.end=function(C){C.toneMapping=g,p=!0;let B=performance.now(),x=(B-Q)/1e3;Q=B;let F=o,D=a;for(let G=0;G<_.length;G++){let N=_[G];N.enabled!==!1&&(N.render(C,D,F,x),N.needsSwap!==!1&&(F=D,D=D===a?A:a))}if(f!==C.outputColorSpace||E!==C.toneMapping){f=C.outputColorSpace,E=C.toneMapping,u.defines={},pe.getTransfer(f)===Qe&&(u.defines.SRGB_TRANSFER="");let G=Pp[E];G&&(u.defines[G]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=F.texture,C.setRenderTarget(M),C.render(h,d),M=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),A!==null&&A.dispose(),c!==null&&c.dispose(),l.dispose(),u.dispose()}}var Uh=new cn,Lh=new si(1,1),Gh=new ar(1),Ph=new tr,Nh=new bo,Hh=new or,fh=[],gh=[],ph=new Float32Array(16),Bh=new Float32Array(9),mh=new Float32Array(4);function Rs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=fh[s];if(r===void 0&&(r=new Float32Array(s),fh[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function ze(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function We(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ja(i,t){let e=gh[t];e===void 0&&(e=new Int32Array(t),gh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Hp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Op(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;i.uniform2fv(this.addr,t),We(e,t)}}function kp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ze(e,t))return;i.uniform3fv(this.addr,t),We(e,t)}}function Vp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;i.uniform4fv(this.addr,t),We(e,t)}}function Yp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),We(e,t)}else{if(ze(e,n))return;mh.set(n),i.uniformMatrix2fv(this.addr,!1,mh),We(e,n)}}function zp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),We(e,t)}else{if(ze(e,n))return;Bh.set(n),i.uniformMatrix3fv(this.addr,!1,Bh),We(e,n)}}function Wp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),We(e,t)}else{if(ze(e,n))return;ph.set(n),i.uniformMatrix4fv(this.addr,!1,ph),We(e,n)}}function Jp(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Kp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;i.uniform2iv(this.addr,t),We(e,t)}}function Xp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;i.uniform3iv(this.addr,t),We(e,t)}}function Zp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;i.uniform4iv(this.addr,t),We(e,t)}}function qp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function jp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;i.uniform2uiv(this.addr,t),We(e,t)}}function $p(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;i.uniform3uiv(this.addr,t),We(e,t)}}function tB(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;i.uniform4uiv(this.addr,t),We(e,t)}}function Ka(i){return i.version===0&&(i.compareFunction=oc,i.needsUpdate=!0),i}function eB(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ka(Lh):r=Uh,e.setTexture2D(t||r,s)}function nB(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Nh,s)}function iB(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ka(Gh):r=Hh,e.setTextureCube(t||r,s)}function sB(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Ph,s)}function rB(i){switch(i){case 5126:return Hp;case 35664:return Op;case 35665:return kp;case 35666:return Vp;case 35674:return Yp;case 35675:return zp;case 35676:return Wp;case 5124:case 35670:return Jp;case 35667:case 35671:return Kp;case 35668:case 35672:return Xp;case 35669:case 35673:return Zp;case 5125:return qp;case 36294:return jp;case 36295:return $p;case 36296:return tB;case 35678:case 36198:case 36298:case 36306:case 35682:return eB;case 35679:case 36299:case 36307:return nB;case 35680:case 36300:case 36308:case 36293:return iB;case 36289:case 36303:case 36311:case 36292:return sB}}function oB(i,t){i.uniform1fv(this.addr,t)}function aB(i,t){let e=Rs(t,this.size,2);i.uniform2fv(this.addr,e)}function AB(i,t){let e=Rs(t,this.size,3);i.uniform3fv(this.addr,e)}function cB(i,t){let e=Rs(t,this.size,4);i.uniform4fv(this.addr,e)}function lB(i,t){let e=Rs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function hB(i,t){let e=Rs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function uB(i,t){let e=Rs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function dB(i,t){i.uniform1iv(this.addr,t)}function fB(i,t){i.uniform2iv(this.addr,t)}function gB(i,t){i.uniform3iv(this.addr,t)}function pB(i,t){i.uniform4iv(this.addr,t)}function BB(i,t){i.uniform1uiv(this.addr,t)}function mB(i,t){i.uniform2uiv(this.addr,t)}function wB(i,t){i.uniform3uiv(this.addr,t)}function EB(i,t){i.uniform4uiv(this.addr,t)}function CB(i,t,e){let n=this.cache,s=t.length,r=Ja(e,s);ze(n,r)||(i.uniform1iv(this.addr,r),We(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Ka(Lh):o=Uh;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function MB(i,t,e){let n=this.cache,s=t.length,r=Ja(e,s);ze(n,r)||(i.uniform1iv(this.addr,r),We(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Nh,r[o])}function xB(i,t,e){let n=this.cache,s=t.length,r=Ja(e,s);ze(n,r)||(i.uniform1iv(this.addr,r),We(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Ka(Gh):o=Hh;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function SB(i,t,e){let n=this.cache,s=t.length,r=Ja(e,s);ze(n,r)||(i.uniform1iv(this.addr,r),We(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Ph,r[o])}function yB(i){switch(i){case 5126:return oB;case 35664:return aB;case 35665:return AB;case 35666:return cB;case 35674:return lB;case 35675:return hB;case 35676:return uB;case 5124:case 35670:return dB;case 35667:case 35671:return fB;case 35668:case 35672:return gB;case 35669:case 35673:return pB;case 5125:return BB;case 36294:return mB;case 36295:return wB;case 36296:return EB;case 35678:case 36198:case 36298:case 36306:case 35682:return CB;case 35679:case 36299:case 36307:return MB;case 35680:case 36300:case 36308:case 36293:return xB;case 36289:case 36303:case 36311:case 36292:return SB}}var yc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=rB(e.type)}},Qc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=yB(e.type)}},_c=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Mc=/(\w+)(\])?(\[|\.)?/g;function wh(i,t){i.seq.push(t),i.map[t.id]=t}function QB(i,t,e){let n=i.name,s=n.length;for(Mc.lastIndex=0;;){let r=Mc.exec(n),o=Mc.lastIndex,a=r[1],A=r[2]==="]",c=r[3];if(A&&(a=a|0),c===void 0||c==="["&&o+2===s){wh(e,c===void 0?new yc(a,i,t):new Qc(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new _c(a),wh(e,u)),e=u}}}var bs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),A=t.getUniformLocation(e,a.name);QB(a,A,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],A=n[a.id];A.needsUpdate!==!1&&a.setValue(t,A.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Eh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var _B=37297,vB=0;function DB(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Ch=new ne;function IB(i){pe._getMatrix(Ch,pe.workingColorSpace,i);let t=`mat3( ${Ch.elements.map(e=>e.toFixed(4))} )`;switch(pe.getTransfer(i)){case js:return[t,"LinearTransferOETF"];case Qe:return[t,"sRGBTransferOETF"];default:return qt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Mh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+DB(i.getShaderSource(t),a)}else return r}function bB(i,t){let e=IB(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var FB={[YA]:"Linear",[zA]:"Reinhard",[WA]:"Cineon",[_r]:"ACESFilmic",[KA]:"AgX",[XA]:"Neutral",[JA]:"Custom"};function TB(i,t){let e=FB[t];return e===void 0?(qt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Va=new L;function RB(){pe.getLuminanceCoefficients(Va);let i=Va.x.toFixed(4),t=Va.y.toFixed(4),e=Va.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function UB(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Pr).join(`
`)}function LB(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function GB(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Pr(i){return i!==""}function xh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Sh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var PB=/^[ \t]*#include +<([\w\d./]+)>/gm;function vc(i){return i.replace(PB,NB)}function NB(i,t){let e=de[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return vc(e)}var HB=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yh(i){return i.replace(HB,OB)}function OB(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Qh(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var kB={[Qr]:"SHADOWMAP_TYPE_PCF",[vs]:"SHADOWMAP_TYPE_VSM"};function VB(i){return kB[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var YB={[vi]:"ENVMAP_MODE_REFRACTION"};function zB(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":YB[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var WB={[VA]:"ENVMAP_BLENDING_MULTIPLY",[Pl]:"ENVMAP_BLENDING_MIX",[Nl]:"ENVMAP_BLENDING_ADD"};function JB(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":WB[i.combine]||"ENVMAP_BLENDING_NONE"}function KB(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,A=VB(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",l=zB(e),u=JB(e),h=UB(e),d=LB(r),f=s.createProgram(),E,p,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(E=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Pr).join(`
`),E.length>0&&(E+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Pr).join(`
`),p.length>0&&(p+=`
`)):(E=[Qh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+A:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Pr).join(`
`),p=[Qh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+A:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Yn?"#define TONE_MAPPING":"",e.toneMapping!==Yn?de.tonemapping_pars_fragment:"",e.toneMapping!==Yn?TB("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",de.colorspace_pars_fragment,bB("linearToOutputTexel",e.outputColorSpace),RB(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Pr).join(`
`)),o=vc(o),o=xh(o,e),o=Sh(o,e),a=vc(a),a=xh(a,e),a=Sh(a,e),o=yh(o),a=yh(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,E=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+E,p=["#define varying in",e.glslVersion===Ac?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ac?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=g+E+o,_=g+p+a,S=Eh(s,s.VERTEX_SHADER,M),Q=Eh(s,s.FRAGMENT_SHADER,_);s.attachShader(f,S),s.attachShader(f,Q),e.index0AttributeName!==void 0?s.bindAttribLocation(f,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(f,0,"position"),s.linkProgram(f);function C(D){if(i.debug.checkShaderErrors){let G=s.getProgramInfoLog(f)||"",N=s.getShaderInfoLog(S)||"",T=s.getShaderInfoLog(Q)||"",H=G.trim(),Y=N.trim(),X=T.trim(),k=!0,nt=!0;if(s.getProgramParameter(f,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,f,S,Q);else{let K=Mh(s,S,"vertex"),tt=Mh(s,Q,"fragment");Zt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(f,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+H+`
`+K+`
`+tt)}else H!==""?qt("WebGLProgram: Program Info Log:",H):(Y===""||X==="")&&(nt=!1);nt&&(D.diagnostics={runnable:k,programLog:H,vertexShader:{log:Y,prefix:E},fragmentShader:{log:X,prefix:p}})}s.deleteShader(S),s.deleteShader(Q),B=new bs(s,f),x=GB(s,f)}let B;this.getUniforms=function(){return B===void 0&&C(this),B};let x;this.getAttributes=function(){return x===void 0&&C(this),x};let F=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=s.getProgramParameter(f,_B)),F},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(f),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=vB++,this.cacheKey=t,this.usedTimes=1,this.program=f,this.vertexShader=S,this.fragmentShader=Q,this}var XB=0,Dc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Ic(t),e.set(t,n)),n}},Ic=class{constructor(t){this.id=XB++,this.code=t,this.usedTimes=0}};function ZB(i){return i===Di||i===Rr||i===Ur}function qB(i,t,e,n,s,r){let o=new er,a=new Dc,A=new Set,c=[],l=new Map,u=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(B){return A.add(B),B===0?"uv":`uv${B}`}function f(B,x,F,D,G,N){let T=D.fog,H=G.geometry,Y=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?D.environment:null,X=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap,k=t.get(B.envMap||Y,X),nt=h[B.type],K=n.precision;B.precision!==null&&(K=n.getMaxPrecision(B.precision),K!==B.precision&&qt("WebGLProgram.getParameters:",B.precision,"not supported, using",K,"instead."));let tt=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,pt=tt!==void 0?tt.length:0,_t=0;H.morphAttributes.position!==void 0&&(_t=1),H.morphAttributes.normal!==void 0&&(_t=2),H.morphAttributes.color!==void 0&&(_t=3);let Yt,q,xt,vt;if(nt){let Dt=Jn[nt];Yt=Dt.vertexShader,q=Dt.fragmentShader}else{Yt=B.vertexShader,q=B.fragmentShader;let Dt=a.getVertexShaderStage(B),Ae=a.getFragmentShaderStage(B);a.update(B,Dt,Ae),xt=Dt.id,vt=Ae.id}let ot=i.getRenderTarget(),Ct=i.state.buffers.depth.getReversed(),kt=G.isInstancedMesh===!0,Be=G.isBatchedMesh===!0,Vt=!!B.map,re=!!B.matcap,le=!!k,it=le&&k.isPMREMTexture===!0,At=!!B.aoMap,ut=!!B.lightMap,Ft=!!B.bumpMap&&B.wireframe===!1,yt=!!B.normalMap,$t=!!B.displacementMap,Ot=!!B.emissiveMap,te=!!B.metalnessMap,fe=!!B.roughnessMap,me=B.anisotropy>0,U=B.clearcoat>0,Ge=B.diffuseRoughness>0,he=B.dispersion>0,oe=B.retroreflectivity>0,mt=B.iridescence>0,be=B.sheen>0,zt=B.transmission>0,Jt=me&&!!B.anisotropyMap,v=U&&!!B.clearcoatMap,m=U&&!!B.clearcoatNormalMap,O=U&&!!B.clearcoatRoughnessMap,ct=Ge&&!!B.diffuseRoughnessMap,et=mt&&!!B.iridescenceMap,Bt=mt&&!!B.iridescenceThicknessMap,wt=be&&!!B.sheenColorMap,j=be&&!!B.sheenRoughnessMap,$=!!B.specularMap,ft=!!B.specularColorMap,Rt=!!B.specularIntensityMap,I=zt&&!!B.transmissionMap,Z=zt&&!!B.thicknessMap,at=!!B.gradientMap,dt=!!B.alphaMap,Mt=B.alphaTest>0,Qt=!!B.alphaHash,Gt=!!B.extensions,lt=Yn;B.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(lt=i.toneMapping);let ae=it?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Pt={shaderID:nt,shaderType:B.type,shaderName:B.name,vertexShader:Yt,fragmentShader:q,defines:B.defines,customVertexShaderID:xt,customFragmentShaderID:vt,isRawShaderMaterial:B.isRawShaderMaterial===!0,glslVersion:B.glslVersion,precision:K,batching:Be,batchingColor:Be&&G._colorsTexture!==null,instancing:kt,instancingColor:kt&&G.instanceColor!==null,instancingMorph:kt&&G.morphTexture!==null,outputColorSpace:ot===null?i.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:pe.workingColorSpace,alphaToCoverage:!!B.alphaToCoverage,map:Vt,matcap:re,envMap:le,envMapMode:le&&k.mapping,envMapPMREM:it,envMapMaxLod:it?ae.length-1:null,envMapSize:it?ae[0].width:null,aoMap:At,lightMap:ut,bumpMap:Ft,normalMap:yt,displacementMap:$t,emissiveMap:Ot,normalMapObjectSpace:yt&&B.normalMapType===kl,normalMapTangentSpace:yt&&B.normalMapType===Ha,packedNormalMap:yt&&B.normalMapType===Ha&&ZB(B.normalMap.format),metalnessMap:te,roughnessMap:fe,anisotropy:me,anisotropyMap:Jt,clearcoat:U,clearcoatMap:v,clearcoatNormalMap:m,clearcoatRoughnessMap:O,diffuseRoughness:Ge,diffuseRoughnessMap:ct,dispersion:he,retroreflection:oe,iridescence:mt,iridescenceMap:et,iridescenceThicknessMap:Bt,sheen:be,sheenColorMap:wt,sheenRoughnessMap:j,specularMap:$,specularColorMap:ft,specularIntensityMap:Rt,transmission:zt,transmissionMap:I,thicknessMap:Z,gradientMap:at,opaque:B.transparent===!1&&B.blending===Ds&&B.alphaToCoverage===!1,alphaMap:dt,alphaTest:Mt,alphaHash:Qt,combine:B.combine,mapUv:Vt&&d(B.map.channel),aoMapUv:At&&d(B.aoMap.channel),lightMapUv:ut&&d(B.lightMap.channel),bumpMapUv:Ft&&d(B.bumpMap.channel),normalMapUv:yt&&d(B.normalMap.channel),displacementMapUv:$t&&d(B.displacementMap.channel),emissiveMapUv:Ot&&d(B.emissiveMap.channel),metalnessMapUv:te&&d(B.metalnessMap.channel),roughnessMapUv:fe&&d(B.roughnessMap.channel),anisotropyMapUv:Jt&&d(B.anisotropyMap.channel),clearcoatMapUv:v&&d(B.clearcoatMap.channel),clearcoatNormalMapUv:m&&d(B.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:O&&d(B.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ct&&d(B.diffuseRoughnessMap.channel),iridescenceMapUv:et&&d(B.iridescenceMap.channel),iridescenceThicknessMapUv:Bt&&d(B.iridescenceThicknessMap.channel),sheenColorMapUv:wt&&d(B.sheenColorMap.channel),sheenRoughnessMapUv:j&&d(B.sheenRoughnessMap.channel),specularMapUv:$&&d(B.specularMap.channel),specularColorMapUv:ft&&d(B.specularColorMap.channel),specularIntensityMapUv:Rt&&d(B.specularIntensityMap.channel),transmissionMapUv:I&&d(B.transmissionMap.channel),thicknessMapUv:Z&&d(B.thicknessMap.channel),alphaMapUv:dt&&d(B.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(yt||me),vertexNormals:!!H.attributes.normal,vertexColors:B.vertexColors,vertexAlphas:B.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!H.attributes.uv&&(Vt||dt),fog:!!T,useFog:B.fog===!0,fogExp2:!!T&&T.isFogExp2,flatShading:B.wireframe===!1&&(B.flatShading===!0||H.attributes.normal===void 0&&yt===!1&&(B.isMeshLambertMaterial||B.isMeshPhongMaterial||B.isMeshStandardMaterial||B.isMeshPhysicalMaterial)),sizeAttenuation:B.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Ct,skinning:G.isSkinnedMesh===!0,hasPositionAttribute:H.attributes.position!==void 0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:pt,morphTextureStride:_t,numSunLights:x.sun.length,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numSunLightShadows:x.sunShadowMap.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(Dt=>Dt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:B.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:lt,decodeVideoTexture:Vt&&B.map.isVideoTexture===!0&&pe.getTransfer(B.map.colorSpace)===Qe,decodeVideoTextureEmissive:Ot&&B.emissiveMap.isVideoTexture===!0&&pe.getTransfer(B.emissiveMap.colorSpace)===Qe,premultipliedAlpha:B.premultipliedAlpha,doubleSided:B.side===un,flipSided:B.side===qe,useDepthPacking:B.depthPacking>=0,depthPacking:B.depthPacking||0,index0AttributeName:B.index0AttributeName,extensionClipCullDistance:Gt&&B.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Gt&&B.extensions.multiDraw===!0||Be)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:B.customProgramCacheKey()};return Pt.vertexUv1s=A.has(1),Pt.vertexUv2s=A.has(2),Pt.vertexUv3s=A.has(3),A.clear(),Pt}function E(B){let x=[];if(B.shaderID?x.push(B.shaderID):(x.push(B.customVertexShaderID),x.push(B.customFragmentShaderID)),B.defines!==void 0)for(let F in B.defines)x.push(F),x.push(B.defines[F]);return B.isRawShaderMaterial===!1&&(p(x,B),g(x,B)),x.push(B.customProgramCacheKey),x.join()}function p(B,x){B.push(x.precision),B.push(x.outputColorSpace),B.push(x.envMapMode),B.push(x.envMapPMREM),B.push(x.envMapMaxLod),B.push(x.envMapSize),B.push(x.mapUv),B.push(x.alphaMapUv),B.push(x.lightMapUv),B.push(x.aoMapUv),B.push(x.bumpMapUv),B.push(x.normalMapUv),B.push(x.displacementMapUv),B.push(x.emissiveMapUv),B.push(x.metalnessMapUv),B.push(x.roughnessMapUv),B.push(x.anisotropyMapUv),B.push(x.clearcoatMapUv),B.push(x.clearcoatNormalMapUv),B.push(x.clearcoatRoughnessMapUv),B.push(x.diffuseRoughnessMapUv),B.push(x.iridescenceMapUv),B.push(x.iridescenceThicknessMapUv),B.push(x.sheenColorMapUv),B.push(x.sheenRoughnessMapUv),B.push(x.specularMapUv),B.push(x.specularColorMapUv),B.push(x.specularIntensityMapUv),B.push(x.transmissionMapUv),B.push(x.thicknessMapUv),B.push(x.combine),B.push(x.fogExp2),B.push(x.sizeAttenuation),B.push(x.morphTargetsCount),B.push(x.numSunLights),B.push(x.numDirLights),B.push(x.numPointLights),B.push(x.numSpotLights),B.push(x.numSpotLightMaps),B.push(x.numHemiLights),B.push(x.numRectAreaLights),B.push(x.numSunLightShadows),B.push(x.numDirLightShadows),B.push(x.numPointLightShadows),B.push(x.numSpotLightShadows),B.push(x.numSpotLightShadowsWithMaps),B.push(x.numLightProbeGrids),B.push(x.shadowMapType),B.push(x.toneMapping),B.push(x.numClippingPlanes),B.push(x.numClipIntersection),B.push(x.depthPacking)}function g(B,x){o.disableAll(),x.instancing&&o.enable(0),x.instancingColor&&o.enable(1),x.instancingMorph&&o.enable(2),x.matcap&&o.enable(3),x.envMap&&o.enable(4),x.normalMapObjectSpace&&o.enable(5),x.normalMapTangentSpace&&o.enable(6),x.clearcoat&&o.enable(7),x.iridescence&&o.enable(8),x.alphaTest&&o.enable(9),x.vertexColors&&o.enable(10),x.vertexAlphas&&o.enable(11),x.vertexUv1s&&o.enable(12),x.vertexUv2s&&o.enable(13),x.vertexUv3s&&o.enable(14),x.vertexTangents&&o.enable(15),x.anisotropy&&o.enable(16),x.alphaHash&&o.enable(17),x.batching&&o.enable(18),x.dispersion&&o.enable(19),x.retroreflection&&o.enable(24),x.diffuseRoughness&&o.enable(25),x.batchingColor&&o.enable(20),x.gradientMap&&o.enable(21),x.packedNormalMap&&o.enable(22),x.vertexNormals&&o.enable(23),B.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reversedDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),x.numLightProbeGrids>0&&o.enable(22),x.hasPositionAttribute&&o.enable(23),B.push(o.mask)}function M(B){let x=h[B.type],F;if(x){let D=Jn[x];F=ah.clone(D.uniforms)}else F=B.uniforms;return F}function _(B,x){let F=l.get(x);return F!==void 0?++F.usedTimes:(F=new KB(i,x,B,s),c.push(F),l.set(x,F)),F}function S(B){if(--B.usedTimes===0){let x=c.indexOf(B);c[x]=c[c.length-1],c.pop(),l.delete(B.cacheKey),B.destroy()}}function Q(B){a.remove(B)}function C(){a.dispose()}return{getParameters:f,getProgramCacheKey:E,getUniforms:M,acquireProgram:_,releaseProgram:S,releaseShaderCache:Q,programs:c,dispose:C}}function jB(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,A){i.get(o)[a]=A}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function $B(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function _h(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function vh(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function a(h,d,f,E,p,g){let M=i[t];return M===void 0?(M={id:h.id,object:h,geometry:d,material:f,materialVariant:o(h),groupOrder:E,renderOrder:h.renderOrder,z:p,group:g},i[t]=M):(M.id=h.id,M.object=h,M.geometry=d,M.material=f,M.materialVariant=o(h),M.groupOrder=E,M.renderOrder=h.renderOrder,M.z=p,M.group=g),t++,M}function A(h,d,f,E,p,g,M){M.reversedDepth===!0&&(p=-p);let _=a(h,d,f,E,p,g);f.transmission>0?n.push(_):f.transparent===!0?s.push(_):e.push(_)}function c(h,d,f,E,p,g){let M=a(h,d,f,E,p,g);f.transmission>0?n.unshift(M):f.transparent===!0?s.unshift(M):e.unshift(M)}function l(h,d){e.length>1&&e.sort(h||$B),n.length>1&&n.sort(d||_h),s.length>1&&s.sort(d||_h)}function u(){for(let h=t,d=i.length;h<d;h++){let f=i[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:A,unshift:c,finish:u,sort:l}}function tm(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new vh,i.set(n,[o])):s>=r.length?(o=new vh,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function em(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new L,color:new ee};break;case"SpotLight":e={position:new L,direction:new L,color:new ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new ee,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new ee,groundColor:new ee};break;case"RectAreaLight":e={color:new ee,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function nm(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var im=0;function sm(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function rm(i){let t=new em,e=nm(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new L,r=new Me,o=new Me;function a(c){let l=0,u=0,h=0,d=0,f=0,E=0,p=0,g=0,M=0,_=0,S=0,Q=0,C=0,B=0,x=0,F=0;c.sort(sm);for(let G=0,N=c.length;G<N;G++){let T=c[G],H=T.color,Y=T.intensity,X=T.distance,k=null;if(T.shadow&&T.shadow.map&&(T.shadow.map.texture.format===Di?k=T.shadow.map.texture:k=T.shadow.map.depthTexture||T.shadow.map.texture),T.isAmbientLight)l+=H.r*Y,u+=H.g*Y,h+=H.b*Y;else if(T.isSunLight){let nt=t.get(T);if(nt.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let K=T.shadow,tt=e.get(T);tt.shadowIntensity=K.intensity,tt.shadowBias=K.bias,tt.shadowNormalBias=K.normalBias,tt.shadowRadius=K.radius,tt.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),n.sunShadow[f]=tt,n.sunShadowMap[f]=k;let pt=K.getViewportCount();for(let _t=0;_t<pt;_t++)n.sunShadowMatrix[E+_t]=K.getMatrix(_t),n.sunShadowCascade[E+_t]=K._cascadeData[_t];E+=pt,f++}n.sun[d]=nt,d++}else if(T.isDirectionalLight){let nt=t.get(T);if(nt.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let K=T.shadow,tt=e.get(T);tt.shadowIntensity=K.intensity,tt.shadowBias=K.bias,tt.shadowNormalBias=K.normalBias,tt.shadowRadius=K.radius,tt.shadowMapSize=K.mapSize,n.directionalShadow[p]=tt,n.directionalShadowMap[p]=k,n.directionalShadowMatrix[p]=T.shadow.matrix,Q++}n.directional[p]=nt,p++}else if(T.isSpotLight){let nt=t.get(T);nt.position.setFromMatrixPosition(T.matrixWorld),nt.color.copy(H).multiplyScalar(Y),nt.distance=X,nt.coneCos=Math.cos(T.angle),nt.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),nt.decay=T.decay,n.spot[M]=nt;let K=T.shadow;if(T.map&&(n.spotLightMap[x]=T.map,x++,K.updateMatrices(T),T.castShadow&&F++),n.spotLightMatrix[M]=K.matrix,T.castShadow){let tt=e.get(T);tt.shadowIntensity=K.intensity,tt.shadowBias=K.bias,tt.shadowNormalBias=K.normalBias,tt.shadowRadius=K.radius,tt.shadowMapSize=K.mapSize,n.spotShadow[M]=tt,n.spotShadowMap[M]=k,B++}M++}else if(T.isRectAreaLight){let nt=t.get(T);nt.color.copy(H).multiplyScalar(Y),nt.halfWidth.set(T.width*.5,0,0),nt.halfHeight.set(0,T.height*.5,0),n.rectArea[_]=nt,_++}else if(T.isPointLight){let nt=t.get(T);if(nt.color.copy(T.color).multiplyScalar(T.intensity),nt.distance=T.distance,nt.decay=T.decay,T.castShadow){let K=T.shadow,tt=e.get(T);tt.shadowIntensity=K.intensity,tt.shadowBias=K.bias,tt.shadowNormalBias=K.normalBias,tt.shadowRadius=K.radius,tt.shadowMapSize=K.mapSize,tt.shadowCameraNear=K.camera.near,tt.shadowCameraFar=K.camera.far,n.pointShadow[g]=tt,n.pointShadowMap[g]=k,n.pointShadowMatrix[g]=T.shadow.matrix,C++}n.point[g]=nt,g++}else if(T.isHemisphereLight){let nt=t.get(T);nt.skyColor.copy(T.color).multiplyScalar(Y),nt.groundColor.copy(T.groundColor).multiplyScalar(Y),n.hemi[S]=nt,S++}}_>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=bt.LTC_FLOAT_1,n.rectAreaLTC2=bt.LTC_FLOAT_2):(n.rectAreaLTC1=bt.LTC_HALF_1,n.rectAreaLTC2=bt.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=u,n.ambient[2]=h;let D=n.hash;(D.sunLength!==d||D.directionalLength!==p||D.pointLength!==g||D.spotLength!==M||D.rectAreaLength!==_||D.hemiLength!==S||D.numSunShadows!==f||D.numDirectionalShadows!==Q||D.numPointShadows!==C||D.numSpotShadows!==B||D.numSpotMaps!==x)&&(n.sun.length=d,n.directional.length=p,n.spot.length=M,n.rectArea.length=_,n.point.length=g,n.hemi.length=S,n.sunShadow.length=f,n.sunShadowMap.length=f,n.sunShadowMatrix.length=E,n.sunShadowCascade.length=E,n.directionalShadow.length=Q,n.directionalShadowMap.length=Q,n.directionalShadowMatrix.length=Q,n.pointShadow.length=C,n.pointShadowMap.length=C,n.pointShadowMatrix.length=C,n.spotShadow.length=B,n.spotShadowMap.length=B,n.spotLightMatrix.length=B+x-F,n.spotLightMap.length=x,n.numSpotLightShadowsWithMaps=F,D.sunLength=d,D.directionalLength=p,D.pointLength=g,D.spotLength=M,D.rectAreaLength=_,D.hemiLength=S,D.numSunShadows=f,D.numDirectionalShadows=Q,D.numPointShadows=C,D.numSpotShadows=B,D.numSpotMaps=x,n.version=im++)}function A(c,l){let u=0,h=0,d=0,f=0,E=0,p=0,g=l.matrixWorldInverse;for(let M=0,_=c.length;M<_;M++){let S=c[M];if(S.isSunLight){let Q=n.sun[u];Q.direction.setFromMatrixPosition(S.matrixWorld),Q.direction.transformDirection(g),u++}else if(S.isDirectionalLight){let Q=n.directional[h];Q.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),Q.direction.sub(s),Q.direction.transformDirection(g),h++}else if(S.isSpotLight){let Q=n.spot[f];Q.position.setFromMatrixPosition(S.matrixWorld),Q.position.applyMatrix4(g),Q.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),Q.direction.sub(s),Q.direction.transformDirection(g),f++}else if(S.isRectAreaLight){let Q=n.rectArea[E];Q.position.setFromMatrixPosition(S.matrixWorld),Q.position.applyMatrix4(g),o.identity(),r.copy(S.matrixWorld),r.premultiply(g),o.extractRotation(r),Q.halfWidth.set(S.width*.5,0,0),Q.halfHeight.set(0,S.height*.5,0),Q.halfWidth.applyMatrix4(o),Q.halfHeight.applyMatrix4(o),E++}else if(S.isPointLight){let Q=n.point[d];Q.position.setFromMatrixPosition(S.matrixWorld),Q.position.applyMatrix4(g),d++}else if(S.isHemisphereLight){let Q=n.hemi[p];Q.direction.setFromMatrixPosition(S.matrixWorld),Q.direction.transformDirection(g),p++}}}return{setup:a,setupView:A,state:n}}function Dh(i){let t=new rm(i),e=[],n=[],s=[];function r(u){l.camera=u,e.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function a(u){n.push(u)}function A(){t.setup(e),s.sort((u,h)=>u.priority-h.priority||u.id-h.id)}function c(u){t.setupView(e,u)}let l={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:l,setupLights:A,setupLightsView:c,pushLight:o,pushShadow:a}}function om(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Dh(i),t.set(s,[a])):r>=o.length?(a=new Dh(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var am=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Am=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,cm=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],lm=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],Ih=new Me,Gr=new L,xc=new L;function hm(i,t,e){let n=new wi,s=new rt,r=new rt,o=new ve,a=new No,A=new Ho,c={},l=e.maxTextureSize,u={[_i]:qe,[qe]:_i,[un]:un},h=new Mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new rt},radius:{value:4}},vertexShader:am,fragmentShader:Am}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let f=new Pe;f.setAttribute("position",new Ze(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let E=new Te(f,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qr;let g=this.type;this.render=function(C,B,x){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||C.length===0)return;this.type===ea&&(qt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Qr);let F=i.getRenderTarget(),D=i.getActiveCubeFace(),G=i.getActiveMipmapLevel(),N=i.state;N.setBlending(Oi),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let T=g!==this.type;T&&B.traverse(function(H){H.material&&(Array.isArray(H.material)?H.material.forEach(Y=>Y.needsUpdate=!0):H.material.needsUpdate=!0)});for(let H=0,Y=C.length;H<Y;H++){let X=C[H],k=X.shadow;if(k===void 0){qt("WebGLShadowMap:",X,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let nt=k.getFrameExtents();s.multiply(nt),r.copy(k.mapSize),(s.x>l||s.y>l)&&(s.x>l&&(r.x=Math.floor(l/nt.x),s.x=r.x*nt.x,k.mapSize.x=r.x),s.y>l&&(r.y=Math.floor(l/nt.y),s.y=r.y*nt.y,k.mapSize.y=r.y));let K=i.state.buffers.depth.getReversed();if(k.camera._reversedDepth=K,k.map===null||T===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===vs){if(X.isPointLight){qt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new En(s.x,s.y,{format:Di,type:Ln,minFilter:an,magFilter:an,generateMipmaps:!1}),k.map.texture.name=X.name+".shadowMap",k.map.depthTexture=new si(s.x,s.y,dn),k.map.depthTexture.name=X.name+".shadowMapDepth",k.map.depthTexture.format=kn,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Ue,k.map.depthTexture.magFilter=Ue}else X.isPointLight?(k.map=new Nr(s.x),k.map.depthTexture=new ar(s.x,Un)):(k.map=new En(s.x,s.y),k.map.depthTexture=new si(s.x,s.y,Un)),k.map.depthTexture.name=X.name+".shadowMap",k.map.depthTexture.format=kn,this.type===Qr?(k.map.depthTexture.compareFunction=K?rc:sc,k.map.depthTexture.minFilter=an,k.map.depthTexture.magFilter=an):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Ue,k.map.depthTexture.magFilter=Ue);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let tt=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();X.isPointLight!==!0&&k.updateMatrices(X,x);let pt=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:x.layers;for(let _t=0;_t<tt;_t++){let Yt=k.getCamera(_t);if(X.isPointLight){let q=k.camera,xt=k.matrix,vt=X.distance||q.far;vt!==q.far&&(q.far=vt,q.updateProjectionMatrix()),Gr.setFromMatrixPosition(X.matrixWorld),q.position.copy(Gr),xc.copy(q.position),xc.add(cm[_t]),q.up.copy(lm[_t]),q.lookAt(xc),q.updateMatrixWorld(),xt.makeTranslation(-Gr.x,-Gr.y,-Gr.z),Ih.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),k._frustum.setFromProjectionMatrix(Ih,q.coordinateSystem,q.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)i.setRenderTarget(k.map,_t),i.clear();else{_t===0&&(i.setRenderTarget(k.map),i.clear());let q=k.getViewport(_t);o.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),N.viewport(o)}n=k.getFrustum(_t),S(B,x,Yt,X,pt,this.type)}k.isPointLightShadow!==!0&&this.type===vs&&M(k,x),k.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(F,D,G)};function M(C,B){let x=t.update(E);h.defines.VSM_SAMPLES!==C.blurSamples&&(h.defines.VSM_SAMPLES=C.blurSamples,d.defines.VSM_SAMPLES=C.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),C.mapPass===null?C.mapPass=new En(s.x,s.y,{format:Di,type:Ln}):(C.mapPass.width!==C.map.width||C.mapPass.height!==C.map.height)&&C.mapPass.setSize(C.map.width,C.map.height),h.uniforms.shadow_pass.value=C.map.depthTexture,h.uniforms.resolution.value.set(C.map.width,C.map.height),h.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(B,null,x,h,E,null),d.uniforms.shadow_pass.value=C.mapPass.texture,d.uniforms.resolution.value.set(C.map.width,C.map.height),d.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(B,null,x,d,E,null)}function _(C,B,x,F){let D=null,G=x.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(G!==void 0)D=G;else if(D=x.isPointLight===!0?A:a,i.localClippingEnabled&&B.clipShadows===!0&&Array.isArray(B.clippingPlanes)&&B.clippingPlanes.length!==0||B.displacementMap&&B.displacementScale!==0||B.alphaMap&&B.alphaTest>0||B.map&&B.alphaTest>0||B.alphaToCoverage===!0){let N=D.uuid,T=B.uuid,H=c[N];H===void 0&&(H={},c[N]=H);let Y=H[T];Y===void 0&&(Y=D.clone(),H[T]=Y,B.addEventListener("dispose",Q)),D=Y}if(D.visible=B.visible,D.wireframe=B.wireframe,F===vs?D.side=B.shadowSide!==null?B.shadowSide:B.side:D.side=B.shadowSide!==null?B.shadowSide:u[B.side],D.alphaMap=B.alphaMap,D.alphaTest=B.alphaToCoverage===!0?.5:B.alphaTest,D.map=B.map,D.clipShadows=B.clipShadows,D.clippingPlanes=B.clippingPlanes,D.clipIntersection=B.clipIntersection,D.displacementMap=B.displacementMap,D.displacementScale=B.displacementScale,D.displacementBias=B.displacementBias,D.wireframeLinewidth=B.wireframeLinewidth,D.linewidth=B.linewidth,x.isPointLight===!0&&D.isMeshDistanceMaterial===!0){let N=i.properties.get(D);N.light=x}return D}function S(C,B,x,F,D,G){if(C.visible===!1)return;if(C.layers.test(D)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&G===vs)&&(!C.frustumCulled||C.intersectsFrustum(n))){C.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,C.matrixWorld);let H=t.update(C),Y=C.material;if(Array.isArray(Y)){let X=H.groups;for(let k=0,nt=X.length;k<nt;k++){let K=X[k],tt=Y[K.materialIndex];if(tt&&tt.visible){let pt=_(C,tt,F,G);C.onBeforeShadow(i,C,B,x,H,pt,K),i.renderBufferDirect(x,null,H,pt,C,K),C.onAfterShadow(i,C,B,x,H,pt,K)}}}else if(Y.visible){let X=_(C,Y,F,G);C.onBeforeShadow(i,C,B,x,H,X,null),i.renderBufferDirect(x,null,H,X,C,null),C.onAfterShadow(i,C,B,x,H,X,null)}}let T=C.children;for(let H=0,Y=T.length;H<Y;H++)S(T[H],B,x,F,D,G)}function Q(C){C.target.removeEventListener("dispose",Q);for(let x in c){let F=c[x],D=C.target.uuid;D in F&&(F[D].dispose(),delete F[D])}}}function um(i,t){function e(){let I=!1,Z=new ve,at=null,dt=new ve(0,0,0,0);return{setMask:function(Mt){at!==Mt&&!I&&(i.colorMask(Mt,Mt,Mt,Mt),at=Mt)},setLocked:function(Mt){I=Mt},setClear:function(Mt,Qt,Gt,lt,ae){ae===!0&&(Mt*=lt,Qt*=lt,Gt*=lt),Z.set(Mt,Qt,Gt,lt),dt.equals(Z)===!1&&(i.clearColor(Mt,Qt,Gt,lt),dt.copy(Z))},reset:function(){I=!1,at=null,dt.set(-1,0,0,0)}}}function n(){let I=!1,Z=!1,at=null,dt=null,Mt=null;return{setReversed:function(Qt){if(Z!==Qt){let Gt=t.get("EXT_clip_control");Qt?Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.ZERO_TO_ONE_EXT):Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.NEGATIVE_ONE_TO_ONE_EXT),Z=Qt;let lt=Mt;Mt=null,this.setClear(lt)}},getReversed:function(){return Z},setTest:function(Qt){Qt?Ct(i.DEPTH_TEST):kt(i.DEPTH_TEST)},setMask:function(Qt){at!==Qt&&!I&&(i.depthMask(Qt),at=Qt)},setFunc:function(Qt){if(Z&&(Qt=$l[Qt]),dt!==Qt){switch(Qt){case Eo:i.depthFunc(i.NEVER);break;case Co:i.depthFunc(i.ALWAYS);break;case Mo:i.depthFunc(i.LESS);break;case hs:i.depthFunc(i.LEQUAL);break;case xo:i.depthFunc(i.EQUAL);break;case So:i.depthFunc(i.GEQUAL);break;case yo:i.depthFunc(i.GREATER);break;case Qo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}dt=Qt}},setLocked:function(Qt){I=Qt},setClear:function(Qt){Mt!==Qt&&(Mt=Qt,Z&&(Qt=1-Qt),i.clearDepth(Qt))},reset:function(){I=!1,at=null,dt=null,Mt=null,Z=!1}}}function s(){let I=!1,Z=null,at=null,dt=null,Mt=null,Qt=null,Gt=null,lt=null,ae=null;return{setTest:function(Pt){I||(Pt?Ct(i.STENCIL_TEST):kt(i.STENCIL_TEST))},setMask:function(Pt){Z!==Pt&&!I&&(i.stencilMask(Pt),Z=Pt)},setFunc:function(Pt,Dt,Ae){(at!==Pt||dt!==Dt||Mt!==Ae)&&(i.stencilFunc(Pt,Dt,Ae),at=Pt,dt=Dt,Mt=Ae)},setOp:function(Pt,Dt,Ae){(Qt!==Pt||Gt!==Dt||lt!==Ae)&&(i.stencilOp(Pt,Dt,Ae),Qt=Pt,Gt=Dt,lt=Ae)},setLocked:function(Pt){I=Pt},setClear:function(Pt){ae!==Pt&&(i.clearStencil(Pt),ae=Pt)},reset:function(){I=!1,Z=null,at=null,dt=null,Mt=null,Qt=null,Gt=null,lt=null,ae=null}}}let r=new e,o=new n,a=new s,A={},c=new WeakMap,l={},u={},h={},d=new WeakMap,f=[],E=null,p=!1,g=null,M=null,_=null,S=null,Q=null,C=null,B=null,x=new ee(0,0,0),F=0,D=!1,G=null,N=null,T=null,H=null,Y=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,nt=0,K=i.getParameter(i.VERSION);K.indexOf("WebGL")!==-1?(nt=parseFloat(/^WebGL (\d)/.exec(K)[1]),k=nt>=1):K.indexOf("OpenGL ES")!==-1&&(nt=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),k=nt>=2);let tt=null,pt={},_t=i.getParameter(i.SCISSOR_BOX),Yt=i.getParameter(i.VIEWPORT),q=new ve().fromArray(_t),xt=new ve().fromArray(Yt);function vt(I,Z,at,dt){let Mt=new Uint8Array(4),Qt=i.createTexture();i.bindTexture(I,Qt),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Gt=0;Gt<at;Gt++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(Z,0,i.RGBA,1,1,dt,0,i.RGBA,i.UNSIGNED_BYTE,Mt):i.texImage2D(Z+Gt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Mt);return Qt}let ot={};ot[i.TEXTURE_2D]=vt(i.TEXTURE_2D,i.TEXTURE_2D,1),ot[i.TEXTURE_CUBE_MAP]=vt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ot[i.TEXTURE_2D_ARRAY]=vt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ot[i.TEXTURE_3D]=vt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Ct(i.DEPTH_TEST),o.setFunc(hs),yt(!1),$t(GA),Ct(i.CULL_FACE),ut(Oi);function Ct(I){l[I]!==!0&&(i.enable(I),l[I]=!0)}function kt(I){l[I]!==!1&&(i.disable(I),l[I]=!1)}function Be(I,Z){return I===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===Z&&h[i.READ_FRAMEBUFFER]===Z?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Z),h[i.DRAW_FRAMEBUFFER]=Z,h[i.READ_FRAMEBUFFER]=Z,!0):h[I]===Z?!1:(i.bindFramebuffer(I,Z),h[I]=Z,!0)}function Vt(I){return I===i.FRAMEBUFFER&&(I=i.DRAW_FRAMEBUFFER),h[I]||null}function re(I,Z){let at=f,dt=!1;if(I){at=d.get(Z),at===void 0&&(at=[],d.set(Z,at));let Mt=I.textures;if(at.length!==Mt.length||at[0]!==i.COLOR_ATTACHMENT0){for(let Qt=0,Gt=Mt.length;Qt<Gt;Qt++)at[Qt]=i.COLOR_ATTACHMENT0+Qt;at.length=Mt.length,dt=!0}}else at[0]!==i.BACK&&(at[0]=i.BACK,dt=!0);dt&&i.drawBuffers(at)}function le(I){return E!==I?(i.useProgram(I),E=I,!0):!1}let it={[ki]:i.FUNC_ADD,[Cl]:i.FUNC_SUBTRACT,[Ml]:i.FUNC_REVERSE_SUBTRACT};it[xl]=i.MIN,it[Sl]=i.MAX;let At={[yl]:i.ZERO,[Ql]:i.ONE,[_l]:i.SRC_COLOR,[OA]:i.SRC_ALPHA,[Tl]:i.SRC_ALPHA_SATURATE,[bl]:i.DST_COLOR,[Dl]:i.DST_ALPHA,[vl]:i.ONE_MINUS_SRC_COLOR,[kA]:i.ONE_MINUS_SRC_ALPHA,[Fl]:i.ONE_MINUS_DST_COLOR,[Il]:i.ONE_MINUS_DST_ALPHA,[Rl]:i.CONSTANT_COLOR,[Ul]:i.ONE_MINUS_CONSTANT_COLOR,[Ll]:i.CONSTANT_ALPHA,[Gl]:i.ONE_MINUS_CONSTANT_ALPHA};function ut(I,Z,at,dt,Mt,Qt,Gt,lt,ae,Pt){if(I===Oi){p===!0&&(kt(i.BLEND),p=!1);return}if(p===!1&&(Ct(i.BLEND),p=!0),I!==El){if(I!==g||Pt!==D){if((M!==ki||Q!==ki)&&(i.blendEquation(i.FUNC_ADD),M=ki,Q=ki),Pt)switch(I){case Ds:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case PA:i.blendFunc(i.ONE,i.ONE);break;case NA:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case HA:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Zt("WebGLState: Invalid blending: ",I);break}else switch(I){case Ds:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case PA:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case NA:Zt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case HA:Zt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Zt("WebGLState: Invalid blending: ",I);break}_=null,S=null,C=null,B=null,x.set(0,0,0),F=0,g=I,D=Pt}return}Mt=Mt||Z,Qt=Qt||at,Gt=Gt||dt,(Z!==M||Mt!==Q)&&(i.blendEquationSeparate(it[Z],it[Mt]),M=Z,Q=Mt),(at!==_||dt!==S||Qt!==C||Gt!==B)&&(i.blendFuncSeparate(At[at],At[dt],At[Qt],At[Gt]),_=at,S=dt,C=Qt,B=Gt),(lt.equals(x)===!1||ae!==F)&&(i.blendColor(lt.r,lt.g,lt.b,ae),x.copy(lt),F=ae),g=I,D=!1}function Ft(I,Z){I.side===un?kt(i.CULL_FACE):Ct(i.CULL_FACE);let at=I.side===qe;Z&&(at=!at),yt(at),I.blending===Ds&&I.transparent===!1?ut(Oi):ut(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),o.setFunc(I.depthFunc),o.setTest(I.depthTest),o.setMask(I.depthWrite),r.setMask(I.colorWrite);let dt=I.stencilWrite;a.setTest(dt),dt&&(a.setMask(I.stencilWriteMask),a.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),a.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),te(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?Ct(i.SAMPLE_ALPHA_TO_COVERAGE):kt(i.SAMPLE_ALPHA_TO_COVERAGE)}function yt(I){G!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),G=I)}function $t(I){I!==ml?(Ct(i.CULL_FACE),I!==N&&(I===GA?i.cullFace(i.BACK):I===wl?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):kt(i.CULL_FACE),N=I}function Ot(I){I!==T&&(k&&i.lineWidth(I),T=I)}function te(I,Z,at){I?(Ct(i.POLYGON_OFFSET_FILL),(H!==Z||Y!==at)&&(H=Z,Y=at,o.getReversed()&&(Z=-Z,at=-at),i.polygonOffset(Z,at))):kt(i.POLYGON_OFFSET_FILL)}function fe(I){I?Ct(i.SCISSOR_TEST):kt(i.SCISSOR_TEST)}function me(I){I===void 0&&(I=i.TEXTURE0+X-1),tt!==I&&(i.activeTexture(I),tt=I)}function U(I,Z,at){at===void 0&&(tt===null?at=i.TEXTURE0+X-1:at=tt);let dt=pt[at];dt===void 0&&(dt={type:void 0,texture:void 0},pt[at]=dt),(dt.type!==I||dt.texture!==Z)&&(tt!==at&&(i.activeTexture(at),tt=at),i.bindTexture(I,Z||ot[I]),dt.type=I,dt.texture=Z)}function Ge(){let I=pt[tt];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function he(){try{i.compressedTexImage2D(...arguments)}catch(I){Zt("WebGLState:",I)}}function oe(){try{i.compressedTexImage3D(...arguments)}catch(I){Zt("WebGLState:",I)}}function mt(){try{i.texSubImage2D(...arguments)}catch(I){Zt("WebGLState:",I)}}function be(){try{i.texSubImage3D(...arguments)}catch(I){Zt("WebGLState:",I)}}function zt(){try{i.compressedTexSubImage2D(...arguments)}catch(I){Zt("WebGLState:",I)}}function Jt(){try{i.compressedTexSubImage3D(...arguments)}catch(I){Zt("WebGLState:",I)}}function v(){try{i.texStorage2D(...arguments)}catch(I){Zt("WebGLState:",I)}}function m(){try{i.texStorage3D(...arguments)}catch(I){Zt("WebGLState:",I)}}function O(){try{i.texImage2D(...arguments)}catch(I){Zt("WebGLState:",I)}}function ct(){try{i.texImage3D(...arguments)}catch(I){Zt("WebGLState:",I)}}function et(I){return u[I]!==void 0?u[I]:i.getParameter(I)}function Bt(I,Z){u[I]!==Z&&(i.pixelStorei(I,Z),u[I]=Z)}function wt(I){q.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),q.copy(I))}function j(I){xt.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),xt.copy(I))}function $(I,Z){let at=c.get(Z);at===void 0&&(at=new WeakMap,c.set(Z,at));let dt=at.get(I);dt===void 0&&(dt=i.getUniformBlockIndex(Z,I.name),i.uniformBlockBinding(Z,dt,dt),at.set(I,dt))}function ft(I,Z,at){let Mt=c.get(Z).get(I);A[Mt]!==at&&(i.bindBufferBase(i.UNIFORM_BUFFER,Mt,at),A[Mt]=at)}function Rt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),l={},u={},tt=null,pt={},h={},A={},d=new WeakMap,f=[],E=null,p=!1,g=null,M=null,_=null,S=null,Q=null,C=null,B=null,x=new ee(0,0,0),F=0,D=!1,G=null,N=null,T=null,H=null,Y=null,q.set(0,0,i.canvas.width,i.canvas.height),xt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Ct,disable:kt,bindFramebuffer:Be,getBoundFramebuffer:Vt,drawBuffers:re,useProgram:le,setBlending:ut,setMaterial:Ft,setFlipSided:yt,setCullFace:$t,setLineWidth:Ot,setPolygonOffset:te,setScissorTest:fe,activeTexture:me,bindTexture:U,unbindTexture:Ge,compressedTexImage2D:he,compressedTexImage3D:oe,texImage2D:O,texImage3D:ct,pixelStorei:Bt,getParameter:et,updateUBOMapping:$,uniformBlockBinding:ft,texStorage2D:v,texStorage3D:m,texSubImage2D:mt,texSubImage3D:be,compressedTexSubImage2D:zt,compressedTexSubImage3D:Jt,scissor:wt,viewport:j,reset:Rt}}function dm(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,A=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new rt,l=new WeakMap,u=new Set,h,d=new WeakMap,f=new Set,E=new FinalizationRegistry(v=>f.delete(v)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(v,m){return p?new OffscreenCanvas(v,m):$s("canvas")}function M(v,m,O){let ct=1,et=Jt(v);if((et.width>O||et.height>O)&&(ct=O/Math.max(et.width,et.height)),ct<1)if(typeof HTMLImageElement<"u"&&v instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&v instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&v instanceof ImageBitmap||typeof VideoFrame<"u"&&v instanceof VideoFrame){let Bt=Math.floor(ct*et.width),wt=Math.floor(ct*et.height);h===void 0&&(h=g(Bt,wt));let j=m?g(Bt,wt):h;return j.width=Bt,j.height=wt,j.getContext("2d").drawImage(v,0,0,Bt,wt),qt("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+Bt+"x"+wt+")."),j}else return"data"in v&&qt("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),v;return v}function _(v){return v.type===dn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:v.generateMipmaps}function S(v){i.generateMipmap(v)}function Q(v){return v.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:v.isWebGL3DRenderTarget?i.TEXTURE_3D:v.isWebGLArrayRenderTarget||v.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function C(v,m,O,ct,et,Bt=!1){if(v!==null){if(i[v]!==void 0)return i[v];qt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+v+"'")}let wt;ct&&(wt=t.get("EXT_texture_norm16"),wt||qt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=m;if(m===i.RED&&(O===i.FLOAT&&(j=i.R32F),O===i.HALF_FLOAT&&(j=i.R16F),O===i.UNSIGNED_BYTE&&(j=i.R8),O===i.UNSIGNED_SHORT&&wt&&(j=wt.R16_EXT),O===i.SHORT&&wt&&(j=wt.R16_SNORM_EXT)),m===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(j=i.R8UI),O===i.UNSIGNED_SHORT&&(j=i.R16UI),O===i.UNSIGNED_INT&&(j=i.R32UI),O===i.BYTE&&(j=i.R8I),O===i.SHORT&&(j=i.R16I),O===i.INT&&(j=i.R32I)),m===i.RG&&(O===i.FLOAT&&(j=i.RG32F),O===i.HALF_FLOAT&&(j=i.RG16F),O===i.UNSIGNED_BYTE&&(j=i.RG8),O===i.UNSIGNED_SHORT&&wt&&(j=wt.RG16_EXT),O===i.SHORT&&wt&&(j=wt.RG16_SNORM_EXT)),m===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(j=i.RG8UI),O===i.UNSIGNED_SHORT&&(j=i.RG16UI),O===i.UNSIGNED_INT&&(j=i.RG32UI),O===i.BYTE&&(j=i.RG8I),O===i.SHORT&&(j=i.RG16I),O===i.INT&&(j=i.RG32I)),m===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(j=i.RGB8UI),O===i.UNSIGNED_SHORT&&(j=i.RGB16UI),O===i.UNSIGNED_INT&&(j=i.RGB32UI),O===i.BYTE&&(j=i.RGB8I),O===i.SHORT&&(j=i.RGB16I),O===i.INT&&(j=i.RGB32I)),m===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),O===i.UNSIGNED_INT&&(j=i.RGBA32UI),O===i.BYTE&&(j=i.RGBA8I),O===i.SHORT&&(j=i.RGBA16I),O===i.INT&&(j=i.RGBA32I)),m===i.RGB&&(O===i.UNSIGNED_SHORT&&wt&&(j=wt.RGB16_EXT),O===i.SHORT&&wt&&(j=wt.RGB16_SNORM_EXT),O===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),O===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),m===i.RGBA){let $=Bt?js:pe.getTransfer(et);O===i.FLOAT&&(j=i.RGBA32F),O===i.HALF_FLOAT&&(j=i.RGBA16F),O===i.UNSIGNED_BYTE&&(j=$===Qe?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT&&wt&&(j=wt.RGBA16_EXT),O===i.SHORT&&wt&&(j=wt.RGBA16_SNORM_EXT),O===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function B(v,m){let O;return v?m===null||m===Un||m===Yi?O=i.DEPTH24_STENCIL8:m===dn?O=i.DEPTH32F_STENCIL8:m===Is&&(O=i.DEPTH24_STENCIL8,qt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):m===null||m===Un||m===Yi?O=i.DEPTH_COMPONENT24:m===dn?O=i.DEPTH_COMPONENT32F:m===Is&&(O=i.DEPTH_COMPONENT16),O}function x(v,m){return _(v)===!0||v.isFramebufferTexture&&v.minFilter!==Ue&&v.minFilter!==an?Math.log2(Math.max(m.width,m.height))+1:v.mipmaps.length>0?v.mipmaps.length:v.isCompressedTexture&&Array.isArray(v.image)?m.mipmaps.length:1}function F(v){let m=new WeakRef(v);n.get(v).__ref=m,f.add(m),E.register(v,m,m)}function D(v){let m=n.get(v).__ref;m!==void 0&&(f.delete(m),E.unregister(m))}function G(v){T(v.target)}function N(v){H(v.target)}function T(v){v.removeEventListener("dispose",G),D(v),X(v),v.isVideoTexture&&l.delete(v),v.isHTMLTexture&&u.delete(v)}function H(v){v.removeEventListener("dispose",N),D(v),nt(v)}function Y(){for(let v of f){let m=v.deref();m!==void 0&&(m.isRenderTarget===!0?H(m):T(m))}f.clear(),u.clear()}function X(v){let m=n.get(v);if(m.__webglInit===void 0)return;let O=v.source,ct=d.get(O);if(ct){let et=ct[m.__cacheKey];et.usedTimes--,et.usedTimes===0&&k(v),Object.keys(ct).length===0&&d.delete(O)}n.remove(v)}function k(v){let m=n.get(v);i.deleteTexture(m.__webglTexture);let O=v.source,ct=d.get(O);delete ct[m.__cacheKey],o.memory.textures--}function nt(v){let m=n.get(v);m.__depthDisposeCallback&&m.__depthDisposeCallback();let O=v.depthTexture;if(O&&O.renderTarget===v&&T(O),v.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(m.__webglFramebuffer[et]))for(let Bt=0;Bt<m.__webglFramebuffer[et].length;Bt++)i.deleteFramebuffer(m.__webglFramebuffer[et][Bt]);else i.deleteFramebuffer(m.__webglFramebuffer[et]);m.__webglDepthbuffer&&i.deleteRenderbuffer(m.__webglDepthbuffer[et])}else{if(Array.isArray(m.__webglFramebuffer))for(let et=0;et<m.__webglFramebuffer.length;et++)i.deleteFramebuffer(m.__webglFramebuffer[et]);else i.deleteFramebuffer(m.__webglFramebuffer);if(m.__webglDepthbuffer&&i.deleteRenderbuffer(m.__webglDepthbuffer),m.__webglMultisampledFramebuffer&&i.deleteFramebuffer(m.__webglMultisampledFramebuffer),m.__webglColorRenderbuffer)for(let et=0;et<m.__webglColorRenderbuffer.length;et++)m.__webglColorRenderbuffer[et]&&i.deleteRenderbuffer(m.__webglColorRenderbuffer[et]);m.__webglDepthRenderbuffer&&i.deleteRenderbuffer(m.__webglDepthRenderbuffer)}let ct=v.textures;for(let et=0,Bt=ct.length;et<Bt;et++){let wt=n.get(ct[et]);wt.__webglTexture&&(i.deleteTexture(wt.__webglTexture),o.memory.textures--),n.remove(ct[et])}n.remove(v)}let K=0;function tt(){K=0}function pt(){return K}function _t(v){K=v}function Yt(){let v=K;return v>=s.maxTextures&&qt("WebGLTextures: Trying to use "+(v+1)+" texture units while this GPU supports only "+s.maxTextures),K+=1,v}function q(v){let m=[];return m.push(v.wrapS),m.push(v.wrapT),m.push(v.wrapR||0),m.push(v.magFilter),m.push(v.minFilter),m.push(v.anisotropy),m.push(v.internalFormat),m.push(v.format),m.push(v.type),m.push(v.generateMipmaps),m.push(v.mipmapsAutoUpdate),m.push(v.premultiplyAlpha),m.push(v.flipY),m.push(v.unpackAlignment),m.push(v.colorSpace),m.join()}function xt(v,m){let O=n.get(v);if(v.isVideoTexture&&be(v),v.isRenderTargetTexture===!1&&v.isExternalTexture!==!0&&v.version>0&&O.__version!==v.version){let ct=v.image;if(ct===null)qt("WebGLRenderer: Texture marked for update but no image data found.");else if(ct.complete===!1)qt("WebGLRenderer: Texture marked for update but image is incomplete");else{ut(O,v,m);return}}else v.isExternalTexture&&(O.__webglTexture=v.sourceTexture?v.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+m)}function vt(v,m){let O=n.get(v);if(v.isRenderTargetTexture===!1&&v.version>0&&O.__version!==v.version){ut(O,v,m);return}else v.isExternalTexture&&(O.__webglTexture=v.sourceTexture?v.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+m)}function ot(v,m){let O=n.get(v);if(v.isRenderTargetTexture===!1&&v.version>0&&O.__version!==v.version){ut(O,v,m);return}e.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+m)}function Ct(v,m){let O=n.get(v);if(v.version>0&&O.__version!==v.version){Ft(O,v,m);return}e.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+m)}let kt={[ni]:i.REPEAT,[On]:i.CLAMP_TO_EDGE,[_o]:i.MIRRORED_REPEAT},Be={[Ue]:i.NEAREST,[na]:i.NEAREST_MIPMAP_NEAREST,[qA]:i.NEAREST_MIPMAP_LINEAR,[an]:i.LINEAR,[Hl]:i.LINEAR_MIPMAP_NEAREST,[Vi]:i.LINEAR_MIPMAP_LINEAR},Vt={[Yl]:i.NEVER,[oc]:i.ALWAYS,[zl]:i.LESS,[sc]:i.LEQUAL,[Wl]:i.EQUAL,[rc]:i.GEQUAL,[Jl]:i.GREATER,[Kl]:i.NOTEQUAL};function re(v,m){let O=m.magFilter,ct=m.minFilter;if(m.type===dn&&m.format!==kn&&m.format!==zn&&t.has("OES_texture_float_linear")===!1&&((O!==Ue||ct!==Ue&&ct!==na)&&Qn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),O=Ue,ct=ct!==Ue&&ct!==an&&m.mipmaps.length>0?na:Ue),i.texParameteri(v,i.TEXTURE_WRAP_S,kt[m.wrapS]),i.texParameteri(v,i.TEXTURE_WRAP_T,kt[m.wrapT]),(v===i.TEXTURE_3D||v===i.TEXTURE_2D_ARRAY)&&i.texParameteri(v,i.TEXTURE_WRAP_R,kt[m.wrapR]),i.texParameteri(v,i.TEXTURE_MAG_FILTER,Be[O]),i.texParameteri(v,i.TEXTURE_MIN_FILTER,Be[ct]),m.compareFunction&&(i.texParameteri(v,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(v,i.TEXTURE_COMPARE_FUNC,Vt[m.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(m.magFilter===Ue||m.minFilter!==qA&&m.minFilter!==Vi||m.type===dn&&t.has("OES_texture_float_linear")===!1)return;if(m.anisotropy>1||n.get(m).__currentAnisotropy){let et=t.get("EXT_texture_filter_anisotropic");i.texParameterf(v,et.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(m.anisotropy,s.getMaxAnisotropy())),n.get(m).__currentAnisotropy=m.anisotropy}}}function le(v,m){let O=!1;v.__webglInit===void 0&&(v.__webglInit=!0,m.addEventListener("dispose",G),F(m));let ct=m.source,et=d.get(ct);et===void 0&&(et={},d.set(ct,et));let Bt=q(m);if(Bt!==v.__cacheKey){et[Bt]===void 0&&(et[Bt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,O=!0),et[Bt].usedTimes++;let wt=et[v.__cacheKey];wt!==void 0&&(et[v.__cacheKey].usedTimes--,wt.usedTimes===0&&k(m)),v.__cacheKey=Bt,v.__webglTexture=et[Bt].texture}return O}function it(v,m,O){return Math.floor(Math.floor(v/O)/m)}function At(v,m,O,ct){let Bt=v.updateRanges;if(Bt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,m.width,m.height,O,ct,m.data);else{Bt.sort((Rt,I)=>Rt.start-I.start);let wt=0;for(let Rt=1;Rt<Bt.length;Rt++){let I=Bt[wt],Z=Bt[Rt],at=I.start+I.count,dt=it(Z.start,m.width,4),Mt=it(I.start,m.width,4);Z.start<=at+1&&dt===Mt&&it(Z.start+Z.count-1,m.width,4)===dt?I.count=Math.max(I.count,Z.start+Z.count-I.start):(++wt,Bt[wt]=Z)}Bt.length=wt+1;let j=e.getParameter(i.UNPACK_ROW_LENGTH),$=e.getParameter(i.UNPACK_SKIP_PIXELS),ft=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,m.width);for(let Rt=0,I=Bt.length;Rt<I;Rt++){let Z=Bt[Rt],at=Math.floor(Z.start/4),dt=Math.ceil(Z.count/4),Mt=at%m.width,Qt=Math.floor(at/m.width),Gt=dt,lt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Mt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Qt),e.texSubImage2D(i.TEXTURE_2D,0,Mt,Qt,Gt,lt,O,ct,m.data)}v.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,j),e.pixelStorei(i.UNPACK_SKIP_PIXELS,$),e.pixelStorei(i.UNPACK_SKIP_ROWS,ft)}}function ut(v,m,O){let ct=i.TEXTURE_2D;(m.isDataArrayTexture||m.isCompressedArrayTexture)&&(ct=i.TEXTURE_2D_ARRAY),m.isData3DTexture&&(ct=i.TEXTURE_3D);let et=le(v,m),Bt=m.source;e.bindTexture(ct,v.__webglTexture,i.TEXTURE0+O);let wt=n.get(Bt);if(Bt.version!==wt.__version||et===!0){if(e.activeTexture(i.TEXTURE0+O),(typeof ImageBitmap<"u"&&m.image instanceof ImageBitmap)===!1){let lt=pe.getPrimaries(pe.workingColorSpace),ae=m.colorSpace===ci?null:pe.getPrimaries(m.colorSpace),Pt=m.colorSpace===ci||lt===ae?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,m.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,m.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt)}e.pixelStorei(i.UNPACK_ALIGNMENT,m.unpackAlignment);let $=M(m.image,!1,s.maxTextureSize);$=zt(m,$);let ft=r.convert(m.format,m.colorSpace),Rt=r.convert(m.type),I=C(m.internalFormat,ft,Rt,m.normalized,m.colorSpace,m.isVideoTexture);re(ct,m);let Z,at=m.mipmaps,dt=m.isVideoTexture!==!0,Mt=wt.__version===void 0||et===!0,Qt=Bt.dataReady,Gt=x(m,$);if(m.isDepthTexture)I=B(m.format===zn,m.type),Mt&&(dt?e.texStorage2D(i.TEXTURE_2D,1,I,$.width,$.height):e.texImage2D(i.TEXTURE_2D,0,I,$.width,$.height,0,ft,Rt,null));else if(m.isDataTexture)if(at.length>0){dt&&Mt&&e.texStorage2D(i.TEXTURE_2D,Gt,I,at[0].width,at[0].height);for(let lt=0,ae=at.length;lt<ae;lt++)Z=at[lt],dt?Qt&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,Z.width,Z.height,ft,Rt,Z.data):e.texImage2D(i.TEXTURE_2D,lt,I,Z.width,Z.height,0,ft,Rt,Z.data);m.generateMipmaps=!1}else dt?(Mt&&e.texStorage2D(i.TEXTURE_2D,Gt,I,$.width,$.height),Qt&&At(m,$,ft,Rt)):e.texImage2D(i.TEXTURE_2D,0,I,$.width,$.height,0,ft,Rt,$.data);else if(m.isCompressedTexture)if(m.isCompressedArrayTexture){dt&&Mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Gt,I,at[0].width,at[0].height,$.depth);for(let lt=0,ae=at.length;lt<ae;lt++)if(Z=at[lt],m.format!==Gn)if(ft!==null)if(dt){if(Qt)if(m.layerUpdates.size>0){let Pt=pc(Z.width,Z.height,m.format,m.type);for(let Dt of m.layerUpdates){let Ae=Z.data.subarray(Dt*Pt/Z.data.BYTES_PER_ELEMENT,(Dt+1)*Pt/Z.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,Dt,Z.width,Z.height,1,ft,Ae)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,0,Z.width,Z.height,$.depth,ft,Z.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,lt,I,Z.width,Z.height,$.depth,0,Z.data,0,0);else qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else dt?Qt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,0,Z.width,Z.height,$.depth,ft,Rt,Z.data):e.texImage3D(i.TEXTURE_2D_ARRAY,lt,I,Z.width,Z.height,$.depth,0,ft,Rt,Z.data);m.layerUpdates.size>0&&m.clearLayerUpdates()}else{dt&&Mt&&e.texStorage2D(i.TEXTURE_2D,Gt,I,at[0].width,at[0].height);for(let lt=0,ae=at.length;lt<ae;lt++)Z=at[lt],m.format!==Gn?ft!==null?dt?Qt&&e.compressedTexSubImage2D(i.TEXTURE_2D,lt,0,0,Z.width,Z.height,ft,Z.data):e.compressedTexImage2D(i.TEXTURE_2D,lt,I,Z.width,Z.height,0,Z.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):dt?Qt&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,Z.width,Z.height,ft,Rt,Z.data):e.texImage2D(i.TEXTURE_2D,lt,I,Z.width,Z.height,0,ft,Rt,Z.data)}else if(m.isDataArrayTexture)if(dt){if(Mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Gt,I,$.width,$.height,$.depth),Qt)if(m.layerUpdates.size>0){let lt=pc($.width,$.height,m.format,m.type);for(let ae of m.layerUpdates){let Pt=$.data.subarray(ae*lt/$.data.BYTES_PER_ELEMENT,(ae+1)*lt/$.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ae,$.width,$.height,1,ft,Rt,Pt)}m.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,ft,Rt,$.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,I,$.width,$.height,$.depth,0,ft,Rt,$.data);else if(m.isData3DTexture)dt?(Mt&&e.texStorage3D(i.TEXTURE_3D,Gt,I,$.width,$.height,$.depth),Qt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,ft,Rt,$.data)):e.texImage3D(i.TEXTURE_3D,0,I,$.width,$.height,$.depth,0,ft,Rt,$.data);else if(m.isFramebufferTexture){if(Mt)if(dt)e.texStorage2D(i.TEXTURE_2D,Gt,I,$.width,$.height);else{let lt=$.width,ae=$.height;for(let Pt=0;Pt<Gt;Pt++)e.texImage2D(i.TEXTURE_2D,Pt,I,lt,ae,0,ft,Rt,null),lt>>=1,ae>>=1}}else if(m.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let lt=i.canvas;if(lt.getAttribute("content")!=="drawable"&&lt.setAttribute("content","drawable"),$.hasAttribute("drawable")||$.setAttribute("drawable",""),$.parentNode!==lt){lt.appendChild($),u.add(m),lt.onpaint=Ae=>{let He=Ae.changedElements;for(let je of u)He.includes(je.image)&&(je.needsUpdate=!0)},lt.requestPaint();return}let ae;try{ae=lt.getElementImageDefaultSize($)}catch(Ae){if(Ae.name!=="InvalidStateError")throw Ae;lt.requestPaint();return}let Pt=Math.ceil(ae.width),Dt=Math.ceil(ae.height);if(Pt===0||Dt===0)return;(Mt||v.__width!==Pt||v.__height!==Dt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Pt,Dt,0,i.RGBA,i.UNSIGNED_BYTE,null),v.__width=Pt,v.__height=Dt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,$,{width:Pt,height:Dt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(at.length>0){if(dt&&Mt){let lt=Jt(at[0]);e.texStorage2D(i.TEXTURE_2D,Gt,I,lt.width,lt.height)}for(let lt=0,ae=at.length;lt<ae;lt++)Z=at[lt],dt?Qt&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,ft,Rt,Z):e.texImage2D(i.TEXTURE_2D,lt,I,ft,Rt,Z);m.generateMipmaps=!1}else if(dt){if(Mt){let lt=Jt($);e.texStorage2D(i.TEXTURE_2D,Gt,I,lt.width,lt.height)}Qt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ft,Rt,$)}else e.texImage2D(i.TEXTURE_2D,0,I,ft,Rt,$);_(m)&&m.mipmapsAutoUpdate===!0&&S(ct),wt.__version=Bt.version,m.onUpdate&&m.onUpdate(m)}v.__version=m.version}function Ft(v,m,O){if(m.image.length!==6)return;let ct=le(v,m),et=m.source;e.bindTexture(i.TEXTURE_CUBE_MAP,v.__webglTexture,i.TEXTURE0+O);let Bt=n.get(et);if(et.version!==Bt.__version||ct===!0){e.activeTexture(i.TEXTURE0+O);let wt=pe.getPrimaries(pe.workingColorSpace),j=m.colorSpace===ci?null:pe.getPrimaries(m.colorSpace),$=m.colorSpace===ci||wt===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,m.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,m.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,m.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let ft=m.isCompressedTexture||m.image[0].isCompressedTexture,Rt=m.image[0]&&m.image[0].isDataTexture,I=[];for(let Dt=0;Dt<6;Dt++)!ft&&!Rt?I[Dt]=M(m.image[Dt],!0,s.maxCubemapSize):I[Dt]=Rt?m.image[Dt].image:m.image[Dt],I[Dt]=zt(m,I[Dt]);let Z=I[0],at=r.convert(m.format,m.colorSpace),dt=r.convert(m.type),Mt=C(m.internalFormat,at,dt,m.normalized,m.colorSpace),Qt=m.isVideoTexture!==!0,Gt=Bt.__version===void 0||ct===!0,lt=et.dataReady,ae=x(m,Z);re(i.TEXTURE_CUBE_MAP,m);let Pt;if(m.isDepthTexture){if(Mt=B(m.format===zn,m.type),Gt)if(Qt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Mt,Z.width,Z.height);else for(let Dt=0;Dt<6;Dt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,Mt,Z.width,Z.height,0,at,dt,null)}else if(ft){Qt&&Gt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ae,Mt,Z.width,Z.height);for(let Dt=0;Dt<6;Dt++){Pt=I[Dt].mipmaps;for(let Ae=0;Ae<Pt.length;Ae++){let He=Pt[Ae];m.format!==Gn?at!==null?Qt?lt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Ae,0,0,He.width,He.height,at,He.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Ae,Mt,He.width,He.height,0,He.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Qt?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Ae,0,0,He.width,He.height,at,dt,He.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Ae,Mt,He.width,He.height,0,at,dt,He.data)}}}else{if(Pt=m.mipmaps,Qt&&Gt){Pt.length>0&&ae++;let Dt=Jt(I[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ae,Mt,Dt.width,Dt.height)}for(let Dt=0;Dt<6;Dt++)if(Rt){Qt?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,0,0,I[Dt].width,I[Dt].height,at,dt,I[Dt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,Mt,I[Dt].width,I[Dt].height,0,at,dt,I[Dt].data);for(let Ae=0;Ae<Pt.length;Ae++){let je=Pt[Ae].image[Dt].image;Qt?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Ae+1,0,0,je.width,je.height,at,dt,je.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Ae+1,Mt,je.width,je.height,0,at,dt,je.data)}}else{Qt?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,0,0,at,dt,I[Dt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,Mt,at,dt,I[Dt]);for(let Ae=0;Ae<Pt.length;Ae++){let He=Pt[Ae];Qt?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Ae+1,0,0,at,dt,He.image[Dt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Ae+1,Mt,at,dt,He.image[Dt])}}}_(m)&&m.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),Bt.__version=et.version,m.onUpdate&&m.onUpdate(m)}v.__version=m.version}function yt(v,m,O,ct,et,Bt){let wt=r.convert(O.format,O.colorSpace),j=r.convert(O.type),$=C(O.internalFormat,wt,j,O.normalized,O.colorSpace),ft=n.get(m),Rt=n.get(O);if(Rt.__renderTarget=m,!ft.__hasExternalTextures){let I=Math.max(1,m.width>>Bt),Z=Math.max(1,m.height>>Bt);et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?e.texImage3D(et,Bt,$,I,Z,m.depth,0,wt,j,null):e.texImage2D(et,Bt,$,I,Z,0,wt,j,null)}e.bindFramebuffer(i.FRAMEBUFFER,v),mt(m)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,et,Rt.__webglTexture,0,oe(m)):(et===i.TEXTURE_2D||et>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ct,et,Rt.__webglTexture,Bt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function $t(v,m,O){if(i.bindRenderbuffer(i.RENDERBUFFER,v),m.depthBuffer){let ct=m.depthTexture,et=ct&&ct.isDepthTexture?ct.type:null,Bt=B(m.stencilBuffer,et),wt=m.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;mt(m)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,oe(m),Bt,m.width,m.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,oe(m),Bt,m.width,m.height):i.renderbufferStorage(i.RENDERBUFFER,Bt,m.width,m.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,wt,i.RENDERBUFFER,v)}else{let ct=m.textures;for(let et=0;et<ct.length;et++){let Bt=ct[et],wt=r.convert(Bt.format,Bt.colorSpace),j=r.convert(Bt.type),$=C(Bt.internalFormat,wt,j,Bt.normalized,Bt.colorSpace);mt(m)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,oe(m),$,m.width,m.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,oe(m),$,m.width,m.height):i.renderbufferStorage(i.RENDERBUFFER,$,m.width,m.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ot(v,m,O){let ct=m.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,v),!(m.depthTexture&&m.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let et=n.get(m.depthTexture);et.__renderTarget=m;let Bt=ct?m.depthTexture.image[0]:m.depthTexture.image;(!et.__webglTexture||Bt.width!==m.width||Bt.height!==m.height)&&(Bt.width=m.width,Bt.height=m.height,m.depthTexture.needsUpdate=!0),ct?Ct(m.depthTexture,0):xt(m.depthTexture,0);let wt=et.__webglTexture,j=oe(m),$=ct?i.TEXTURE_CUBE_MAP_POSITIVE_X+O:i.TEXTURE_2D,ft=m.depthTexture.format===zn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(m.depthTexture.format===kn)mt(m)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ft,$,wt,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,ft,$,wt,0);else if(m.depthTexture.format===zn)mt(m)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ft,$,wt,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,ft,$,wt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function te(v){let m=n.get(v),O=v.isWebGLCubeRenderTarget===!0;if(m.__boundDepthTexture!==v.depthTexture){let ct=v.depthTexture;if(m.__depthDisposeCallback&&m.__depthDisposeCallback(),ct){let et=()=>{delete m.__boundDepthTexture,delete m.__depthDisposeCallback,ct.removeEventListener("dispose",et)};ct.addEventListener("dispose",et),m.__depthDisposeCallback=et}m.__boundDepthTexture=ct}if(v.depthTexture&&!m.__autoAllocateDepthBuffer)if(O)for(let ct=0;ct<6;ct++)Ot(m.__webglFramebuffer[ct],v,ct);else v.texture.mipmaps.length>0?Ot(m.__webglFramebuffer[0],v,0):Ot(m.__webglFramebuffer,v,0);else if(O){m.__webglDepthbuffer=[];for(let ct=0;ct<6;ct++)if(e.bindFramebuffer(i.FRAMEBUFFER,m.__webglFramebuffer[ct]),m.__webglDepthbuffer[ct]===void 0)m.__webglDepthbuffer[ct]=i.createRenderbuffer(),$t(m.__webglDepthbuffer[ct],v,!1);else{let et=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Bt=m.__webglDepthbuffer[ct];i.bindRenderbuffer(i.RENDERBUFFER,Bt),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,Bt)}}else if(v.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,m.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,m.__webglFramebuffer),m.__webglDepthbuffer===void 0)m.__webglDepthbuffer=i.createRenderbuffer(),$t(m.__webglDepthbuffer,v,!1);else{let et=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Bt=m.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Bt),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,Bt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function fe(v,m,O){let ct=n.get(v);m!==void 0&&yt(ct.__webglFramebuffer,v,v.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&te(v)}function me(v){let m=v.texture,O=n.get(v),ct=n.get(m);v.addEventListener("dispose",N),F(v);let et=v.textures,Bt=v.isWebGLCubeRenderTarget===!0,wt=et.length>1;if(wt||(ct.__webglTexture===void 0&&(ct.__webglTexture=i.createTexture()),ct.__version=m.version,o.memory.textures++),Bt){O.__webglFramebuffer=[];for(let j=0;j<6;j++)if(m.mipmaps.length>0){O.__webglFramebuffer[j]=[];for(let $=0;$<m.mipmaps.length;$++)O.__webglFramebuffer[j][$]=i.createFramebuffer()}else O.__webglFramebuffer[j]=i.createFramebuffer()}else{if(m.mipmaps.length>0){O.__webglFramebuffer=[];for(let j=0;j<m.mipmaps.length;j++)O.__webglFramebuffer[j]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(wt)for(let j=0,$=et.length;j<$;j++){let ft=n.get(et[j]);ft.__webglTexture===void 0&&(ft.__webglTexture=i.createTexture(),o.memory.textures++)}if(v.samples>0&&mt(v)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let j=0;j<et.length;j++){let $=et[j];O.__webglColorRenderbuffer[j]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[j]);let ft=r.convert($.format,$.colorSpace),Rt=r.convert($.type),I=C($.internalFormat,ft,Rt,$.normalized,$.colorSpace,v.isXRRenderTarget===!0),Z=oe(v);i.renderbufferStorageMultisample(i.RENDERBUFFER,Z,I,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,O.__webglColorRenderbuffer[j])}i.bindRenderbuffer(i.RENDERBUFFER,null),v.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),$t(O.__webglDepthRenderbuffer,v,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Bt){e.bindTexture(i.TEXTURE_CUBE_MAP,ct.__webglTexture),re(i.TEXTURE_CUBE_MAP,m);for(let j=0;j<6;j++)if(m.mipmaps.length>0)for(let $=0;$<m.mipmaps.length;$++)yt(O.__webglFramebuffer[j][$],v,m,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,$);else yt(O.__webglFramebuffer[j],v,m,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);_(m)?S(i.TEXTURE_CUBE_MAP):m.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,m.mipmaps.length-1),e.unbindTexture()}else if(wt){for(let j=0,$=et.length;j<$;j++){let ft=et[j],Rt=n.get(ft),I=i.TEXTURE_2D;(v.isWebGL3DRenderTarget||v.isWebGLArrayRenderTarget)&&(I=v.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(I,Rt.__webglTexture),re(I,ft),yt(O.__webglFramebuffer,v,ft,i.COLOR_ATTACHMENT0+j,I,0),_(ft)&&S(I)}e.unbindTexture()}else{let j=i.TEXTURE_2D;if((v.isWebGL3DRenderTarget||v.isWebGLArrayRenderTarget)&&(j=v.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(j,ct.__webglTexture),re(j,m),m.mipmaps.length>0)for(let $=0;$<m.mipmaps.length;$++)yt(O.__webglFramebuffer[$],v,m,i.COLOR_ATTACHMENT0,j,$);else yt(O.__webglFramebuffer,v,m,i.COLOR_ATTACHMENT0,j,0);_(m)?S(j):m.mipmaps.length>0&&i.texParameteri(j,i.TEXTURE_MAX_LEVEL,m.mipmaps.length-1),e.unbindTexture()}v.depthBuffer&&te(v)}function U(v){let m=v.textures;for(let O=0,ct=m.length;O<ct;O++){let et=m[O];if(_(et)&&et.mipmapsAutoUpdate===!0){let Bt=Q(v),wt=n.get(et).__webglTexture;e.bindTexture(Bt,wt),S(Bt),e.unbindTexture()}}}let Ge=[];function he(v){if(v.samples>0){if(mt(v)===!1){let m=v.textures,O=v.width,ct=v.height,et=i.COLOR_BUFFER_BIT,Bt=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=n.get(v),j=m.length>1;if(j)for(let ft=0;ft<m.length;ft++)e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer),v.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let ft=0;ft<m.length;ft++){if(v.resolveDepthBuffer&&(v.depthBuffer&&(et|=i.DEPTH_BUFFER_BIT),v.stencilBuffer&&v.resolveStencilBuffer&&(et|=i.STENCIL_BUFFER_BIT)),j){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,wt.__webglColorRenderbuffer[ft]);let Rt=n.get(m[ft]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Rt,0)}i.blitFramebuffer(0,0,O,ct,0,0,O,ct,et,i.NEAREST),A===!0&&(Ge.length=0,Ge.push(i.COLOR_ATTACHMENT0+ft),v.depthBuffer&&v.storeMultisampledDepthBuffer===!1&&Ge.push(Bt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ge))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),j)for(let ft=0;ft<m.length;ft++){e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,wt.__webglColorRenderbuffer[ft]);let Rt=n.get(m[ft]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,Rt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(v.depthBuffer&&v.storeMultisampledDepthBuffer===!1&&A){let m=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[m])}}}function oe(v){return Math.min(s.maxSamples,v.samples)}function mt(v){let m=n.get(v);return v.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&m.__useRenderToTexture!==!1}function be(v){let m=o.render.frame;l.get(v)!==m&&(l.set(v,m),v.update())}function zt(v,m){let O=v.colorSpace,ct=v.format,et=v.type;return v.isCompressedTexture===!0||v.isVideoTexture===!0||O!==qs&&O!==ci&&(pe.getTransfer(O)===Qe?(ct!==Gn||et!==fn)&&qt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Zt("WebGLTextures: Unsupported texture color space:",O)),m}function Jt(v){return typeof HTMLImageElement<"u"&&v instanceof HTMLImageElement?(c.width=v.naturalWidth||v.width,c.height=v.naturalHeight||v.height):typeof VideoFrame<"u"&&v instanceof VideoFrame?(c.width=v.displayWidth,c.height=v.displayHeight):(c.width=v.width,c.height=v.height),c}this.allocateTextureUnit=Yt,this.resetTextureUnits=tt,this.getTextureUnits=pt,this.setTextureUnits=_t,this.setTexture2D=xt,this.setTexture2DArray=vt,this.setTexture3D=ot,this.setTextureCube=Ct,this.rebindTextures=fe,this.setupRenderTarget=me,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=he,this.setupDepthRenderbuffer=te,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=mt,this.dispose=Y}function fm(i,t){function e(n,s=ci){let r,o=pe.getTransfer(s);if(n===fn)return i.UNSIGNED_BYTE;if(n===sa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ra)return i.UNSIGNED_SHORT_5_5_5_1;if(n===tc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ec)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===jA)return i.BYTE;if(n===$A)return i.SHORT;if(n===Is)return i.UNSIGNED_SHORT;if(n===ia)return i.INT;if(n===Un)return i.UNSIGNED_INT;if(n===dn)return i.FLOAT;if(n===Ln)return i.HALF_FLOAT;if(n===nc)return i.ALPHA;if(n===ic)return i.RGB;if(n===Gn)return i.RGBA;if(n===kn)return i.DEPTH_COMPONENT;if(n===zn)return i.DEPTH_STENCIL;if(n===oa)return i.RED;if(n===aa)return i.RED_INTEGER;if(n===Di)return i.RG;if(n===Aa)return i.RG_INTEGER;if(n===ca)return i.RGBA_INTEGER;if(n===Ir||n===br||n===Fr||n===Tr)if(o===Qe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ir)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Tr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ir)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===br)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Fr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Tr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===la||n===ha||n===ua||n===da)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===la)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ha)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ua)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===da)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===fa||n===ga||n===pa||n===Ba||n===ma||n===Rr||n===wa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===fa||n===ga)return o===Qe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===pa)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ba)return r.COMPRESSED_R11_EAC;if(n===ma)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Rr)return r.COMPRESSED_RG11_EAC;if(n===wa)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ea||n===Ca||n===Ma||n===xa||n===Sa||n===ya||n===Qa||n===_a||n===va||n===Da||n===Ia||n===ba||n===Fa||n===Ta)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ea)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ca)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ma)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===xa)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Sa)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ya)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Qa)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===_a)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===va)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Da)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ia)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ba)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Fa)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ta)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ra||n===Ua||n===La)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ra)return o===Qe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ua)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===La)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ga||n===Pa||n===Ur||n===Na)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ga)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Pa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ur)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Na)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Yi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var gm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,pm=`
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

}`,bc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ar(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Mn({vertexShader:gm,fragmentShader:pm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Te(new Rn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Fc=class extends Fn{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",A=1,c=null,l=null,u=null,h=null,d=null,f=null,E=typeof XRWebGLBinding<"u",p=new bc,g={},M=e.getContextAttributes(),_=null,S=null,Q=[],C=[],B=new rt,x=null,F=null,D=new on;D.viewport=new ve;let G=new on;G.viewport=new ve;let N=[D,G],T=new $o,H=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let xt=Q[q];return xt===void 0&&(xt=new ps,Q[q]=xt),xt.getTargetRaySpace()},this.getControllerGrip=function(q){let xt=Q[q];return xt===void 0&&(xt=new ps,Q[q]=xt),xt.getGripSpace()},this.getHand=function(q){let xt=Q[q];return xt===void 0&&(xt=new ps,Q[q]=xt),xt.getHandSpace()};function X(q){let xt=C.indexOf(q.inputSource);if(xt===-1)return;let vt=Q[xt];vt!==void 0&&(vt.update(q.inputSource,q.frame,c||o),vt.dispatchEvent({type:q.type,data:q.inputSource}))}function k(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",nt);for(let q=0;q<Q.length;q++){let xt=C[q];xt!==null&&(C[q]=null,Q[q].disconnect(xt))}H=null,Y=null,p.reset();for(let q in g)delete g[q];if(t.setRenderTarget(_),d=null,h=null,u=null,s=null,S=null,Yt.stop(),n.isPresenting=!1,t.setPixelRatio(x),t.setSize(B.width,B.height,!1),F!==null){let q=F.camera;q.fov=F.fov,q.zoom=F.zoom,q.updateProjectionMatrix(),F=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&qt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,n.isPresenting===!0&&qt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return u===null&&E&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return f},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(_=t.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",k),s.addEventListener("inputsourceschange",nt),M.xrCompatible!==!0&&await e.makeXRCompatible(),x=t.getPixelRatio(),t.getSize(B),E&&"createProjectionLayer"in XRWebGLBinding.prototype){let vt=null,ot=null,Ct=null;M.depth&&(Ct=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,vt=M.stencil?zn:kn,ot=M.stencil?Yi:Un);let kt={colorFormat:e.RGBA8,depthFormat:Ct,scaleFactor:r};u=this.getBinding(),h=u.createProjectionLayer(kt),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),S=new En(h.textureWidth,h.textureHeight,{format:Gn,type:fn,depthTexture:new si(h.textureWidth,h.textureHeight,ot,void 0,void 0,void 0,void 0,void 0,void 0,vt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let vt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,vt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new En(d.framebufferWidth,d.framebufferHeight,{format:Gn,type:fn,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(A),c=null,o=await s.requestReferenceSpace(a),Yt.setContext(s),Yt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function nt(q){for(let xt=0;xt<q.removed.length;xt++){let vt=q.removed[xt],ot=C.indexOf(vt);ot>=0&&(C[ot]=null,Q[ot].disconnect(vt))}for(let xt=0;xt<q.added.length;xt++){let vt=q.added[xt],ot=C.indexOf(vt);if(ot===-1){for(let kt=0;kt<Q.length;kt++)if(kt>=C.length){C.push(vt),ot=kt;break}else if(C[kt]===null){C[kt]=vt,ot=kt;break}if(ot===-1)break}let Ct=Q[ot];Ct&&Ct.connect(vt)}}function K(q,xt){xt===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(xt.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let xt=q.near,vt=q.far;p.texture!==null&&(p.depthNear>0&&(xt=p.depthNear),p.depthFar>0&&(vt=p.depthFar)),T.near=G.near=D.near=xt,T.far=G.far=D.far=vt,(H!==T.near||Y!==T.far)&&(s.updateRenderState({depthNear:T.near,depthFar:T.far}),H=T.near,Y=T.far),T.layers.mask=q.layers.mask|6,D.layers.mask=T.layers.mask&-5,G.layers.mask=T.layers.mask&-3;let ot=q.parent,Ct=T.cameras;K(T,ot);for(let kt=0;kt<Ct.length;kt++)K(Ct[kt],ot);T.projectionMatrix.copy(D.projectionMatrix),T.projectionMatrixInverse.copy(D.projectionMatrixInverse),F===null&&q.isPerspectiveCamera&&(F={camera:q,fov:q.fov,zoom:q.zoom}),tt(q,T,ot)};function tt(q,xt,vt){vt===null?q.matrix.copy(xt.matrixWorld):(q.matrix.copy(vt.matrixWorld),q.matrix.invert(),q.matrix.multiply(xt.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(xt.projectionMatrix),q.projectionMatrixInverse.copy(xt.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=fs*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return T},this.getFoveation=function(){if(!(h===null&&d===null))return A},this.setFoveation=function(q){A=q,h!==null&&(h.fixedFoveation=q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=q)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(T)},this.getCameraTexture=function(q){return g[q]};let pt=null;function _t(q,xt){if(l=xt.getViewerPose(c||o),f=xt,l!==null){let vt=l.views;d!==null&&(t.setRenderTargetFramebuffer(S,d.framebuffer),t.setRenderTarget(S));let ot=!1;vt.length!==T.cameras.length&&(T.cameras.length=0,ot=!0);for(let Vt=0;Vt<vt.length;Vt++){let re=vt[Vt],le=null;if(d!==null)le=d.getViewport(re);else{let At=u.getViewSubImage(h,re);le=At.viewport,Vt===0&&(t.setRenderTargetTextures(S,At.colorTexture,At.depthStencilTexture),t.setRenderTarget(S))}let it=N[Vt];it===void 0&&(it=new on,it.layers.enable(Vt),it.viewport=new ve,N[Vt]=it),it.matrix.fromArray(re.transform.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale),it.projectionMatrix.fromArray(re.projectionMatrix),it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),it.viewport.set(le.x,le.y,le.width,le.height),Vt===0&&(T.matrix.copy(it.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale)),ot===!0&&T.cameras.push(it)}let Ct=s.enabledFeatures;if(Ct&&Ct.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&E){u=n.getBinding();let Vt=u.getDepthInformation(vt[0]);Vt&&Vt.isValid&&Vt.texture&&p.init(Vt,s.renderState)}if(Ct&&Ct.includes("camera-access")&&E){t.state.unbindTexture(),u=n.getBinding();for(let Vt=0;Vt<vt.length;Vt++){let re=vt[Vt].camera;if(re){let le=g[re];le||(le=new Ar,g[re]=le);let it=u.getCameraImage(re);le.sourceTexture=it}}}}for(let vt=0;vt<Q.length;vt++){let ot=C[vt],Ct=Q[vt];ot!==null&&Ct!==void 0&&Ct.update(ot,xt,c||o)}pt&&pt(q,xt),xt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:xt}),f=null}let Yt=new bh;Yt.setAnimationLoop(_t),this.setAnimationLoop=function(q){pt=q},this.dispose=function(){}}},Bm=new Me,Oh=new ne;Oh.set(-1,0,0,0,1,0,0,0,1);function mm(i,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,dc(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,M,_,S){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),u(p,g)):g.isMeshPhongMaterial?(r(p,g),l(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),h(p,g),g.isMeshPhysicalMaterial&&d(p,g,S)):g.isMeshMatcapMaterial?(r(p,g),f(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),E(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(o(p,g),g.isLineDashedMaterial&&a(p,g)):g.isPointsMaterial?A(p,g,M,_):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===qe&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===qe&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let M=t.get(g),_=M.envMap,S=M.envMapRotation;_&&(p.envMap.value=_,p.envMapRotation.value.setFromMatrix4(Bm.makeRotationFromEuler(S)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Oh),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function o(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function A(p,g,M,_){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*M,p.scale.value=_*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function l(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function u(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function h(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function d(p,g,M){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===qe&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function f(p,g){g.matcap&&(p.matcap.value=g.matcap)}function E(p,g){let M=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function wm(i,t,e,n){let s={},r={};function o(M,_){let S=_.program;n.uniformBlockBinding(M,S,s[M.id])}function a(M,_){let S=s[M.id];S===void 0&&(f(M),S=A(M),s[M.id]=S,M.addEventListener("dispose",p));let Q=_.program;n.updateUBOMapping(M,Q);let C=t.render.frame;r[M.id]!==C&&(c(M),r[M.id]=C)}function A(M){let _=i.createBuffer(),S=M.__size,Q=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,S,Q),i.bindBuffer(i.UNIFORM_BUFFER,null),_}function c(M){let _=s[M.id],S=M.uniforms,Q=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let C=0,B=S.length;C<B;C++){let x=S[C];if(Array.isArray(x))for(let F=0,D=x.length;F<D;F++)l(x[F],C,F,Q);else l(x,C,0,Q)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function l(M,_,S,Q){if(h(M,_,S,Q)===!0){let C=M.__offset,B=M.value;if(Array.isArray(B)){let x=0;for(let F=0;F<B.length;F++){let D=B[F],G=E(D,!0);u(D,M.__data,x),x+=G.storage/Float32Array.BYTES_PER_ELEMENT}}else u(B,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,C,M.__data)}}function u(M,_,S){typeof M=="number"||typeof M=="boolean"?_[S]=M:M.isMatrix3?(_[S]=M.elements[0],_[S+1]=M.elements[1],_[S+2]=M.elements[2],_[S+3]=0,_[S+4]=M.elements[3],_[S+5]=M.elements[4],_[S+6]=M.elements[5],_[S+7]=0,_[S+8]=M.elements[6],_[S+9]=M.elements[7],_[S+10]=M.elements[8],_[S+11]=0):ArrayBuffer.isView(M)?_.set(M.subarray(0,_.length-S),S):M.toArray(_,S)}function h(M,_,S,Q){let C=M.value,B=_+"_"+S;if(Array.isArray(C)){Q[B]===void 0&&(Q[B]=[]);let x=Q[B],F=!1;for(let D=0;D<C.length;D++)d(C[D],x,D)===!0&&(F=!0);return F}return d(C,Q,B)}function d(M,_,S){if(_[S]===void 0)return typeof M=="number"||typeof M=="boolean"?_[S]=M:ArrayBuffer.isView(M)?_[S]=M.slice():_[S]=M.clone(),!0;{let Q=_[S];if(typeof M=="number"||typeof M=="boolean"){if(Q!==M)return _[S]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(Q.equals(M)===!1)return Q.copy(M),!0}}return!1}function f(M){let _=M.uniforms,S=0,Q=16;for(let B=0,x=_.length;B<x;B++){let F=Array.isArray(_[B])?_[B]:[_[B]];for(let D=0,G=F.length;D<G;D++){let N=F[D],T=Array.isArray(N.value)?N.value:[N.value],H=Array.isArray(_[B])||Array.isArray(N.value),Y=S;for(let k=0,nt=T.length;k<nt;k++){let K=T[k],tt=E(K,H),pt=S%Q,_t=pt%tt.boundary,Yt=pt+_t;S+=_t,Yt!==0&&Q-Yt<tt.storage&&(S+=Q-Yt),k===0&&(Y=S),S+=tt.storage}let X=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new X((S-Y)/Float32Array.BYTES_PER_ELEMENT),N.__offset=Y}}let C=S%Q;return C>0&&(S+=Q-C),M.__size=S,M.__cache={},this}function E(M,_){let S={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(S.boundary=4,S.storage=4):M.isVector2?(S.boundary=8,S.storage=8):M.isVector3||M.isColor?(S.boundary=16,S.storage=12):M.isVector4?(S.boundary=16,S.storage=16):M.isMatrix3?(S.boundary=16,S.storage=48):M.isMatrix4?(S.boundary=16,S.storage=64):M.isTexture?qt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(S.boundary=16,S.storage=M.byteLength):qt("WebGLRenderer: Unsupported uniform value type.",M),_===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function p(M){let _=M.target;_.removeEventListener("dispose",p),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function g(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:o,update:a,dispose:g}}var Em=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Wn=null;function Cm(){return Wn===null&&(Wn=new sr(Em,16,16,Di,Ln),Wn.name="DFG_LUT",Wn.minFilter=an,Wn.magFilter=an,Wn.wrapS=On,Wn.wrapT=On,Wn.generateMipmaps=!1,Wn.needsUpdate=!0),Wn}var Wa=class{constructor(t={}){let{canvas:e=Zl(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:A=!0,preserveDrawingBuffer:c=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:h=!1,outputBufferType:d=fn}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let E=d,p=new Set([ca,Aa,aa]),g=new Set([fn,Un,Is,Yi,sa,ra]),M=new Uint32Array(4),_=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},Q=null,C=null,B=[],x=[],F=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Yn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let D=this,G=!1,N=null,T=null,H=null,Y=null;this._outputColorSpace=en;let X=0,k=0,nt=null,K=-1,tt=null,pt=new ve,_t=new ve,Yt=null,q=new ee(0),xt=0,vt=e.width,ot=e.height,Ct=1,kt=null,Be=null,Vt=new ve(0,0,vt,ot),re=new ve(0,0,vt,ot),le=!1,it=new wi,At=new Fo,ut=!1,Ft=!1,yt=new Me,$t=new L,Ot=new ve,te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},fe=!1;function me(){return nt===null?Ct:1}let U=n;function Ge(w,R){return e.getContext(w,R)}let he,oe,mt,be,zt,Jt,v,m,O,ct,et,Bt,wt,j,$,ft,Rt,I,Z,at,dt,Mt,Qt;try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:A,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ae,!1),e.addEventListener("webglcontextrestored",Pt,!1),e.addEventListener("webglcontextcreationerror",Dt,!1),U===null){let R="webgl2";if(U=Ge(R,w),U===null)throw Ge(R)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Gt()}catch(w){throw e.removeEventListener("webglcontextlost",ae,!1),e.removeEventListener("webglcontextrestored",Pt,!1),e.removeEventListener("webglcontextcreationerror",Dt,!1),Zt("WebGLRenderer: "+w.message),w}function Gt(){he=new Fp(U),he.init(),dt=new fm(U,he),oe=new Cp(U,he,t,dt),mt=new um(U,he),oe.reversedDepthBuffer&&h&&mt.buffers.depth.setReversed(!0),T=U.createFramebuffer(),H=U.createFramebuffer(),Y=U.createFramebuffer(),be=new Up(U),zt=new jB,Jt=new dm(U,he,mt,zt,oe,dt,be),v=new bp(D),m=new Td(U),Mt=new wp(U,m),O=new Tp(U,m,be,Mt),ct=new Gp(U,O,m,Mt,be),I=new Lp(U,oe,Jt),$=new Mp(zt),et=new qB(D,v,he,oe,Mt,$),Bt=new mm(D,zt),wt=new tm,j=new om(he),Rt=new mp(D,v,mt,ct,f,A),ft=new hm(D,ct,oe),Qt=new wm(U,be,oe,mt),Z=new Ep(U,he,be),at=new Rp(U,he,be),be.programs=et.programs,D.capabilities=oe,D.extensions=he,D.properties=zt,D.renderLists=wt,D.shadowMap=ft,D.state=mt,D.info=be}E!==fn&&(F=new Np(E,e.width,e.height,a,s,r));let lt=new Fc(D,U);this.xr=lt,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let w=he.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=he.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return Ct},this.setPixelRatio=function(w){w===void 0||w===Ct||(Ct=w,this.setSize(vt,ot,!1))},this.getSize=function(w){return w.set(vt,ot)},this.setSize=function(w,R,J=!0){if(lt.isPresenting){qt("WebGLRenderer: Can't change size while VR device is presenting.");return}vt=w,ot=R,e.width=Math.floor(w*Ct),e.height=Math.floor(R*Ct),J===!0&&(e.style.width=w+"px",e.style.height=R+"px"),F!==null&&F.setSize(e.width,e.height),this.setViewport(0,0,w,R)},this.getDrawingBufferSize=function(w){return w.set(vt*Ct,ot*Ct).floor()},this.setDrawingBufferSize=function(w,R,J){vt=w,ot=R,Ct=J,e.width=Math.floor(w*J),e.height=Math.floor(R*J),F!==null&&F.setSize(e.width,e.height),this.setViewport(0,0,w,R)},this.setEffects=function(w){if(E===fn){Zt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let R=0;R<w.length;R++)if(w[R].isOutputPass===!0){qt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}F.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(pt)},this.getViewport=function(w){return w.copy(Vt)},this.setViewport=function(w,R,J,P){w.isVector4?Vt.set(w.x,w.y,w.z,w.w):Vt.set(w,R,J,P),mt.viewport(pt.copy(Vt).multiplyScalar(me()).round())},this.getScissor=function(w){return w.copy(re)},this.setScissor=function(w,R,J,P){w.isVector4?re.set(w.x,w.y,w.z,w.w):re.set(w,R,J,P),mt.scissor(_t.copy(re).multiplyScalar(me()).round())},this.getScissorTest=function(){return le},this.setScissorTest=function(w){mt.setScissorTest(le=w)},this.setOpaqueSort=function(w){kt=w},this.setTransparentSort=function(w){Be=w},this.getClearColor=function(w){return w.copy(Rt.getClearColor())},this.setClearColor=function(){Rt.setClearColor(...arguments)},this.getClearAlpha=function(){return Rt.getClearAlpha()},this.setClearAlpha=function(){Rt.setClearAlpha(...arguments)},this.clear=function(w=!0,R=!0,J=!0){let P=0;if(w){let V=!1;if(nt!==null){let gt=nt.texture.format;V=p.has(gt)}if(V){let gt=nt.texture.type,Ut=g.has(gt),Et=Rt.getClearColor(),It=Rt.getClearAlpha(),Nt=Et.r,Kt=Et.g,ue=Et.b;Ut?(M[0]=Nt,M[1]=Kt,M[2]=ue,M[3]=It,U.clearBufferuiv(U.COLOR,0,M)):(_[0]=Nt,_[1]=Kt,_[2]=ue,_[3]=It,U.clearBufferiv(U.COLOR,0,_))}else P|=U.COLOR_BUFFER_BIT}R&&(P|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(P|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P!==0&&U.clear(P)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),N=w},this.dispose=function(){e.removeEventListener("webglcontextlost",ae,!1),e.removeEventListener("webglcontextrestored",Pt,!1),e.removeEventListener("webglcontextcreationerror",Dt,!1),F!==null&&F.dispose(),Rt.dispose(),wt.dispose(),j.dispose(),Jt.dispose(),zt.dispose(),v.dispose(),ct.dispose(),O.dispose(),Mt.dispose(),Qt.dispose(),et.dispose(),lt.dispose(),lt.removeEventListener("sessionstart",bi),lt.removeEventListener("sessionend",ja),_n.stop()};function ae(w){w.preventDefault(),cc("WebGLRenderer: Context Lost."),G=!0}function Pt(){cc("WebGLRenderer: Context Restored."),G=!1;let w=be.autoReset,R=ft.enabled,J=ft.autoUpdate,P=ft.needsUpdate,V=ft.type;Gt(),be.autoReset=w,ft.enabled=R,ft.autoUpdate=J,ft.needsUpdate=P,ft.type=V}function Dt(w){Zt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Ae(w){let R=w.target;R.removeEventListener("dispose",Ae),He(R)}function He(w){je(w),zt.remove(w)}function je(w){let R=zt.get(w).programs;R!==void 0&&(R.forEach(function(J){et.releaseProgram(J)}),(w.isShaderMaterial||w.isNodeMaterial)&&et.releaseShaderCache(w))}this.renderBufferDirect=function(w,R,J,P,V,gt){R===null&&(R=te);let Ut=V.isMesh&&V.matrixWorld.determinantAffine()<0,Et=Xi(w,R,J,P,V);mt.setMaterial(P,Ut);let It=J.index,Nt=1;if(P.wireframe===!0){if(It=O.getWireframeAttribute(J),It===void 0)return;Nt=2}let Kt=J.drawRange,ue=J.attributes.position,Lt=Kt.start*Nt,ie=(Kt.start+Kt.count)*Nt;gt!==null&&(Lt=Math.max(Lt,gt.start*Nt),ie=Math.min(ie,(gt.start+gt.count)*Nt)),It!==null?(Lt=Math.max(Lt,0),ie=Math.min(ie,It.count)):ue!=null&&(Lt=Math.max(Lt,0),ie=Math.min(ie,ue.count));let Ie=ie-Lt;if(Ie<0||Ie===1/0)return;Mt.setup(V,P,Et,J,It);let _e,we=Z;if(It!==null&&(_e=m.get(It),we=at,we.setIndex(_e)),V.isMesh)P.wireframe===!0?(mt.setLineWidth(P.wireframeLinewidth*me()),we.setMode(U.LINES)):we.setMode(U.TRIANGLES);else if(V.isLine){let y=P.linewidth;y===void 0&&(y=1),mt.setLineWidth(y*me()),V.isLineSegments?we.setMode(U.LINES):V.isLineLoop?we.setMode(U.LINE_LOOP):we.setMode(U.LINE_STRIP)}else V.isPoints?we.setMode(U.POINTS):V.isSprite&&we.setMode(U.TRIANGLES);if(V.isBatchedMesh)if(he.get("WEBGL_multi_draw"))we.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let y=V._multiDrawStarts,b=V._multiDrawCounts,z=V._multiDrawCount,W=It?m.get(It).bytesPerElement:1,st=zt.get(P).currentProgram.getUniforms();for(let ht=0;ht<z;ht++)st.setValue(U,"_gl_DrawID",ht),we.render(y[ht]/W,b[ht])}else if(V.isInstancedMesh)we.renderInstances(Lt,Ie,V.count);else if(J.isInstancedBufferGeometry){let y=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,b=Math.min(J.instanceCount,y);we.renderInstances(Lt,Ie,b)}else we.render(Lt,Ie)};function Ve(w,R,J,P){N!==null&&w.isNodeMaterial&&N.setObject(P,w),ut===!0&&$.setState(w,J,!1),w.transparent===!0&&w.side===un&&w.forceSinglePass===!1?(w.side=qe,w.needsUpdate=!0,Kn(w,R,P),w.side=_i,w.needsUpdate=!0,Kn(w,R,P),w.side=un):Kn(w,R,P)}this.compile=function(w,R,J=null){J===null&&(J=w),N!==null&&N.renderStart(w,R,J),C=j.get(J),C.init(R),x.push(C),J.traverseVisible(function(V){V.isLight&&V.layers.test(R.layers)&&(C.pushLight(V),V.castShadow&&C.pushShadow(V))}),w!==J&&w.traverseVisible(function(V){V.isLight&&V.layers.test(R.layers)&&(C.pushLight(V),V.castShadow&&C.pushShadow(V))}),C.setupLights(),N!==null&&N.updateLights(C.state.lightsArray),Ft=this.localClippingEnabled,ut=$.init(this.clippingPlanes,Ft),ut===!0&&$.setGlobalState(this.clippingPlanes,R),N!==null&&ft.render(C.state.shadowsArray,J,R);let P=new Set;return w.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let gt=V.material;if(gt)if(Array.isArray(gt))for(let Ut=0;Ut<gt.length;Ut++){let Et=gt[Ut];Ve(Et,J,R,V),P.add(Et)}else Ve(gt,J,R,V),P.add(gt)}),C=x.pop(),N!==null&&N.renderEnd(),P},this.compileAsync=function(w,R,J=null){let P=this.compile(w,R,J);return new Promise(V=>{function gt(){if(P.forEach(function(Ut){let It=zt.get(Ut).currentProgram;(It===void 0||It.isReady())&&P.delete(Ut)}),P.size===0){V(w);return}setTimeout(gt,10)}he.get("KHR_parallel_shader_compile")!==null?gt():setTimeout(gt,10)})};let hi=null;function qa(w){hi&&hi(w)}function bi(){_n.stop()}function ja(){_n.start()}let _n=new bh;_n.setAnimationLoop(qa),typeof self<"u"&&_n.setContext(self),this.setAnimationLoop=function(w){hi=w,lt.setAnimationLoop(w),w===null?_n.stop():_n.start()},lt.addEventListener("sessionstart",bi),lt.addEventListener("sessionend",ja),this.render=function(w,R){if(R!==void 0&&R.isCamera!==!0){Zt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(G===!0)return;N!==null&&N.renderStart(w,R);let J=lt.enabled===!0&&lt.isPresenting===!0,P=F!==null&&(nt===null||J)&&F.begin(D,nt);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),R.parent===null&&R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(R),R=lt.getCamera()),w.isScene===!0&&w.onBeforeRender(D,w,R,nt),C=j.get(w,x.length),C.init(R),C.state.textureUnits=Jt.getTextureUnits(),x.push(C),yt.multiplyMatrices(R.projectionMatrix,R.matrixWorldInverse),R.isArrayCamera?At.setFromArrayCamera(R):it.setFromProjectionMatrix(yt,yn,R.reversedDepth),Ft=this.localClippingEnabled,ut=$.init(this.clippingPlanes,Ft),Q=wt.get(w,B.length),Q.init(),B.push(Q),this.info.render.frame++,lt.enabled===!0&&lt.isPresenting===!0){let Ut=D.xr.getDepthSensingMesh();Ut!==null&&Ls(Ut,R,-1/0,D.sortObjects)}Ls(w,R,0,D.sortObjects),Q.finish(),N!==null&&N.updateLights(C.state.lightsArray),D.sortObjects===!0&&Q.sort(kt,Be),fe=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,fe&&Rt.addToRenderList(Q,w),this.info.autoReset===!0&&this.info.reset(),ut===!0&&$.beginShadows();let V=C.state.shadowsArray;if(ft.render(V,w,R),ut===!0&&$.endShadows(),(P&&F.hasRenderPass())===!1){let Ut=Q.opaque,Et=Q.transmissive;if(C.setupLights(),R.isArrayCamera){let It=R.cameras;if(Et.length>0)for(let Nt=0,Kt=It.length;Nt<Kt;Nt++){let ue=It[Nt];Ji(Ut,Et,w,ue)}fe&&Rt.render(w);for(let Nt=0,Kt=It.length;Nt<Kt;Nt++){let ue=It[Nt];Gs(Q,w,ue,ue.viewport)}}else Et.length>0&&Ji(Ut,Et,w,R),fe&&Rt.render(w),Gs(Q,w,R)}nt!==null&&k===0&&(Jt.updateMultisampleRenderTarget(nt),Jt.updateRenderTargetMipmap(nt)),P&&F.end(D),w.isScene===!0&&w.onAfterRender(D,w,R),Mt.resetDefaultState(),K=-1,tt=null,x.pop(),x.length>0?(C=x[x.length-1],Jt.setTextureUnits(C.state.textureUnits),ut===!0&&$.setGlobalState(D.clippingPlanes,C.state.camera)):C=null,B.pop(),B.length>0?Q=B[B.length-1]:Q=null,N!==null&&N.renderEnd()};function Ls(w,R,J,P){if(w.visible===!1)return;if(w.layers.test(R.layers)){if(w.isGroup)J=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(R);else if(w.isLight)C.pushLight(w),w.castShadow&&C.pushShadow(w);else if(w.isSprite){let Ut=R.isArrayCamera?At:it;if(!w.frustumCulled||w.intersectsFrustum(Ut)){P&&Ot.setFromMatrixPosition(w.matrixWorld).applyMatrix4(yt);let Et=ct.update(w),It=w.material;It.visible&&Q.push(w,Et,It,J,Ot.z,null,R)}}else if(w.isMesh||w.isLine||w.isPoints){let Ut=R.isArrayCamera?At:it;if(!w.frustumCulled||w.intersectsFrustum(Ut)){let Et=ct.update(w),It=w.material;if(P&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ot.copy(w.boundingSphere.center)):(Et.boundingSphere===null&&Et.computeBoundingSphere(),Ot.copy(Et.boundingSphere.center)),Ot.applyMatrix4(w.matrixWorld).applyMatrix4(yt)),Array.isArray(It)){let Nt=Et.groups;for(let Kt=0,ue=Nt.length;Kt<ue;Kt++){let Lt=Nt[Kt],ie=It[Lt.materialIndex];ie&&ie.visible&&Q.push(w,Et,ie,J,Ot.z,Lt,R)}}else It.visible&&Q.push(w,Et,It,J,Ot.z,null,R)}}}let gt=w.children;for(let Ut=0,Et=gt.length;Ut<Et;Ut++)Ls(gt[Ut],R,J,P)}function Gs(w,R,J,P){let{opaque:V,transmissive:gt,transparent:Ut}=w;C.setupLightsView(J),ut===!0&&$.setGlobalState(D.clippingPlanes,J),P&&mt.viewport(pt.copy(P)),V.length>0&&Ke(V,R,J),gt.length>0&&Ke(gt,R,J),Ut.length>0&&Ke(Ut,R,J),mt.buffers.depth.setTest(!0),mt.buffers.depth.setMask(!0),mt.buffers.color.setMask(!0),mt.setPolygonOffset(!1)}function Ji(w,R,J,P){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(C.state.transmissionRenderTarget[P.id]===void 0){let Lt=he.has("EXT_color_buffer_half_float")||he.has("EXT_color_buffer_float");C.state.transmissionRenderTarget[P.id]=new En(1,1,{generateMipmaps:!0,type:Lt?Ln:fn,minFilter:Vi,samples:Math.max(4,oe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:pe.workingColorSpace})}let gt=C.state.transmissionRenderTarget[P.id],Ut=P.viewport||pt;gt.setSize(Ut.z*D.transmissionResolutionScale,Ut.w*D.transmissionResolutionScale);let Et=D.getRenderTarget(),It=D.getActiveCubeFace(),Nt=D.getActiveMipmapLevel();D.setRenderTarget(gt),D.getClearColor(q),xt=D.getClearAlpha(),xt<1&&D.setClearColor(16777215,.5),D.clear(),fe&&Rt.render(J);let Kt=D.toneMapping;D.toneMapping=Yn;let ue=P.viewport;if(P.viewport!==void 0&&(P.viewport=void 0),C.setupLightsView(P),ut===!0&&$.setGlobalState(D.clippingPlanes,P),Ke(w,J,P),Jt.updateMultisampleRenderTarget(gt),Jt.updateRenderTargetMipmap(gt),he.has("WEBGL_multisampled_render_to_texture")===!1){let Lt=!1;for(let ie=0,Ie=R.length;ie<Ie;ie++){let _e=R[ie],{object:we,geometry:y,material:b,group:z}=_e;if(b.side===un&&we.layers.test(P.layers)){let W=b.side;b.side=qe,b.needsUpdate=!0,Or(we,J,P,y,b,z),b.side=W,b.needsUpdate=!0,Lt=!0}}Lt===!0&&(Jt.updateMultisampleRenderTarget(gt),Jt.updateRenderTargetMipmap(gt))}D.setRenderTarget(Et,It,Nt),D.setClearColor(q,xt),ue!==void 0&&(P.viewport=ue),D.toneMapping=Kt}function Ke(w,R,J){let P=R.isScene===!0?R.overrideMaterial:null;for(let V=0,gt=w.length;V<gt;V++){let Ut=w[V],{object:Et,geometry:It,group:Nt}=Ut,Kt=Ut.material;Kt.allowOverride===!0&&P!==null&&(Kt=P),Et.layers.test(J.layers)&&Or(Et,R,J,It,Kt,Nt)}}function Or(w,R,J,P,V,gt){N!==null&&V.isNodeMaterial&&N.setObject(w,V),w.onBeforeRender(D,R,J,P,V,gt),w.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),V.onBeforeRender(D,R,J,P,w,gt),V.transparent===!0&&V.side===un&&V.forceSinglePass===!1?(V.side=qe,V.needsUpdate=!0,D.renderBufferDirect(J,R,P,V,w,gt),V.side=_i,V.needsUpdate=!0,D.renderBufferDirect(J,R,P,V,w,gt),V.side=un):D.renderBufferDirect(J,R,P,V,w,gt),w.onAfterRender(D,R,J,P,V,gt)}function pn(w){let R=0;for(let J of w)J.texture!==null&&R++;return R}function Kn(w,R,J){R.isScene!==!0&&(R=te);let P=zt.get(w),V=C.state.lights,gt=C.state.shadowsArray,Ut=V.state.version,Et=et.getParameters(w,V.state,gt,R,J,C.state.lightProbeGridArray),It=et.getProgramCacheKey(Et),Nt=P.programs;P.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?R.environment:null,P.fog=R.fog;let Kt=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;P.envMap=v.get(w.envMap||P.environment,Kt),P.envMapRotation=P.environment!==null&&w.envMap===null?R.environmentRotation:w.envMapRotation,Nt===void 0&&(w.addEventListener("dispose",Ae),Nt=new Map,P.programs=Nt,P.programVariants=new Map);let ue=Nt.get(It);if(ue!==void 0){if(P.currentProgram===ue&&P.lightsStateVersion===Ut)return Ki(w,Et),ue}else Et.uniforms=et.getUniforms(w),N!==null&&w.isNodeMaterial&&N.build(w,J,Et),w.onBeforeCompile(Et,D),ue=et.acquireProgram(Et,It),Nt.set(It,ue),P.uniforms=Et.uniforms;let Lt=P.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Lt.clippingPlanes=$.uniform),Ki(w,Et),P.needsLights=Xt(w),P.lightsStateVersion=Ut,P.needsLights&&(Lt.ambientLightColor.value=V.state.ambient,Lt.sunLights.value=V.state.sun,Lt.sunLightShadows.value=V.state.sunShadow,Lt.directionalLights.value=V.state.directional,Lt.directionalLightShadows.value=V.state.directionalShadow,Lt.spotLights.value=V.state.spot,Lt.spotLightShadows.value=V.state.spotShadow,Lt.rectAreaLights.value=V.state.rectArea,Lt.ltc_1.value=V.state.rectAreaLTC1,Lt.ltc_2.value=V.state.rectAreaLTC2,Lt.pointLights.value=V.state.point,Lt.pointLightShadows.value=V.state.pointShadow,Lt.hemisphereLights.value=V.state.hemi,Lt.sunShadowMatrix.value=V.state.sunShadowMatrix,Lt.sunShadowCascade.value=V.state.sunShadowCascade,Lt.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Lt.spotLightMatrix.value=V.state.spotLightMatrix,Lt.spotLightMap.value=V.state.spotLightMap,Lt.pointShadowMatrix.value=V.state.pointShadowMatrix),P.numLightProbeGrids=pn(C.state.lightProbeGridArray),P.currentProgram=ue,P.uniformsList=null,ue}function Ps(w,R,J,P,V){let gt=zt.get(w),Ut=gt.currentProgram.id+","+P+","+V,Et=gt.programVariants.get(Ut);return Et===void 0?(Et=Kn(w,R,J),gt.programVariants.set(Ut,Et)):(gt.currentProgram=Et,gt.uniformsList=null,gt.outputColorSpace=P,gt.toneMapping=V),Et}function ui(w){if(w.uniformsList===null){let R=w.currentProgram.getUniforms();w.uniformsList=bs.seqWithValue(R.seq,w.uniforms)}return w.uniformsList}function Ki(w,R){let J=zt.get(w);J.outputColorSpace=R.outputColorSpace,J.batching=R.batching,J.batchingColor=R.batchingColor,J.instancing=R.instancing,J.instancingColor=R.instancingColor,J.instancingMorph=R.instancingMorph,J.skinning=R.skinning,J.morphTargets=R.morphTargets,J.morphNormals=R.morphNormals,J.morphColors=R.morphColors,J.morphTargetsCount=R.morphTargetsCount,J.numClippingPlanes=R.numClippingPlanes,J.numIntersection=R.numClipIntersection,J.vertexAlphas=R.vertexAlphas,J.vertexTangents=R.vertexTangents,J.toneMapping=R.toneMapping}function Xi(w,R,J,P,V){R.isScene!==!0&&(R=te),Jt.resetTextureUnits();let gt=R.fog,Ut=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?R.environment:null,Et=nt===null?D.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:pe.workingColorSpace,It=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap,Nt=v.get(P.envMap||Ut,It),Kt=P.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,ue=!!J.attributes.tangent&&(!!P.normalMap||P.anisotropy>0),Lt=!!J.morphAttributes.position,ie=!!J.morphAttributes.normal,Ie=!!J.morphAttributes.color,_e=Yn;P.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(_e=D.toneMapping);let we=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,y=we!==void 0?we.length:0,b=zt.get(P),z=C.state.lights;if(ut===!0&&(Ft===!0||w!==tt)){let ye=w===tt&&P.id===K;$.setState(P,w,ye)}let W=!1,st=!1;P.version===b.__version?b.needsLights&&b.lightsStateVersion!==z.state.version||V.isBatchedMesh&&b.batching===!1||!V.isBatchedMesh&&b.batching===!0||V.isBatchedMesh&&b.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&b.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&b.instancing===!1||!V.isInstancedMesh&&b.instancing===!0||V.isSkinnedMesh&&b.skinning===!1||!V.isSkinnedMesh&&b.skinning===!0||V.isInstancedMesh&&b.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&b.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&b.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&b.instancingMorph===!1&&V.morphTexture!==null||b.envMap!==Nt||P.fog===!0&&b.fog!==gt||b.numClippingPlanes!==void 0&&(b.numClippingPlanes!==$.numPlanes||b.numIntersection!==$.numIntersection)||b.vertexAlphas!==Kt||b.vertexTangents!==ue||b.morphTargets!==Lt||b.morphNormals!==ie||b.morphColors!==Ie||b.morphTargetsCount!==y||b.numLightProbeGrids!==pn(C.state.lightProbeGridArray)?W=!0:(b.outputColorSpace!==Et||b.toneMapping!==_e)&&(st=!0):(W=!0,b.__version=P.version);let ht=b.currentProgram;(W===!0||st===!0)&&(ht=st===!0?Ps(P,R,V,Et,_e):Kn(P,R,V),N&&P.isNodeMaterial&&N.onUpdateProgram(P,ht,b));let Ht=!1,St=!1,jt=!1,Tt=ht.getUniforms(),Ee=b.uniforms;if(mt.useProgram(ht.program)&&(Ht=!0,St=!0,jt=!0),P.id!==K&&(K=P.id,St=!0),Ht||tt!==w){mt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Tt.setValue(U,"projectionMatrix",w.projectionMatrix),Tt.setValue(U,"viewMatrix",w.matrixWorldInverse);let Wt=Tt.map.cameraPosition;Wt!==void 0&&Wt.setValue(U,$t.setFromMatrixPosition(w.matrixWorld)),oe.logarithmicDepthBuffer&&Tt.setValue(U,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(P.isMeshPhongMaterial||P.isMeshToonMaterial||P.isMeshLambertMaterial||P.isMeshBasicMaterial||P.isMeshStandardMaterial||P.isShaderMaterial)&&Tt.setValue(U,"isOrthographic",w.isOrthographicCamera===!0),tt!==w&&(tt=w,St=!0,jt=!0)}if(b.needsLights&&(z.state.sunShadowMap.length>0&&Tt.setValue(U,"sunShadowMap",z.state.sunShadowMap,Jt),z.state.directionalShadowMap.length>0&&Tt.setValue(U,"directionalShadowMap",z.state.directionalShadowMap,Jt),z.state.spotShadowMap.length>0&&Tt.setValue(U,"spotShadowMap",z.state.spotShadowMap,Jt),z.state.pointShadowMap.length>0&&Tt.setValue(U,"pointShadowMap",z.state.pointShadowMap,Jt)),V.isSkinnedMesh){Tt.setOptional(U,V,"bindMatrix"),Tt.setOptional(U,V,"bindMatrixInverse");let ye=V.skeleton;ye&&(ye.boneTexture===null&&ye.computeBoneTexture(),Tt.setValue(U,"boneTexture",ye.boneTexture,Jt))}V.isBatchedMesh&&(Tt.setOptional(U,V,"batchingTexture"),Tt.setValue(U,"batchingTexture",V._matricesTexture,Jt),Tt.setOptional(U,V,"batchingIdTexture"),Tt.setValue(U,"batchingIdTexture",V._indirectTexture,Jt),Tt.setOptional(U,V,"batchingColorTexture"),V._colorsTexture!==null&&Tt.setValue(U,"batchingColorTexture",V._colorsTexture,Jt));let Xe=J.morphAttributes;if((Xe.position!==void 0||Xe.normal!==void 0||Xe.color!==void 0)&&I.update(V,J,ht),(St||b.receiveShadow!==V.receiveShadow)&&(b.receiveShadow=V.receiveShadow,Tt.setValue(U,"receiveShadow",V.receiveShadow)),(P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial)&&P.envMap===null&&R.environment!==null&&(Ee.envMapIntensity.value=R.environmentIntensity),Ee.dfgLUT!==void 0&&(Ee.dfgLUT.value=Cm()),St){if(Tt.setValue(U,"toneMappingExposure",D.toneMappingExposure),b.needsLights&&kr(Ee,jt),gt&&P.fog===!0&&Bt.refreshFogUniforms(Ee,gt),Bt.refreshMaterialUniforms(Ee,P,Ct,ot,C.state.transmissionRenderTarget[w.id]),b.needsLights&&b.numLightProbeGrids>0){let ye=S,Wt=0;for(let Ce of C.state.lightProbeGridArray)Ce.texture!==null&&(ye.textures[Wt]=Ce.texture,ye.min[Wt]=Ce.boundingBox.min,ye.max[Wt]=Ce.boundingBox.max,ye.resolution[Wt]=Ce.resolution,ye.intensity[Wt]=Ce.intensity,Wt++);for(let Ce in ye)ye[Ce].length=Wt;Ee.probesSH.value=ye.textures,Ee.probesMin.value=ye.min,Ee.probesMax.value=ye.max,Ee.probesResolution.value=ye.resolution,Ee.probesIntensity.value=ye.intensity}bs.upload(U,ui(b),Ee,Jt)}if(P.isShaderMaterial&&P.uniformsNeedUpdate===!0&&(bs.upload(U,ui(b),Ee,Jt),P.uniformsNeedUpdate=!1),P.isSpriteMaterial&&Tt.setValue(U,"center",V.center),Tt.setValue(U,"modelViewMatrix",V.modelViewMatrix),Tt.setValue(U,"normalMatrix",V.normalMatrix),Tt.setValue(U,"modelMatrix",V.matrixWorld),P.uniformsGroups!==void 0){let ye=P.uniformsGroups;for(let Wt=0,Ce=ye.length;Wt<Ce;Wt++){let Oe=ye[Wt];Qt.update(Oe,ht),Qt.bind(Oe,ht)}}return ht}function kr(w,R){w.ambientLightColor.needsUpdate=R,w.sunLights.needsUpdate=R,w.sunLightShadows.needsUpdate=R,w.directionalLights.needsUpdate=R,w.directionalLightShadows.needsUpdate=R,w.pointLights.needsUpdate=R,w.pointLightShadows.needsUpdate=R,w.spotLights.needsUpdate=R,w.spotLightShadows.needsUpdate=R,w.rectAreaLights.needsUpdate=R,w.hemisphereLights.needsUpdate=R}function Xt(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return nt},this.setRenderTargetTextures=function(w,R,J){let P=zt.get(w);P.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,P.__autoAllocateDepthBuffer===!1&&(P.__useRenderToTexture=!1),zt.get(w.texture).__webglTexture=R,zt.get(w.depthTexture).__webglTexture=P.__autoAllocateDepthBuffer?void 0:J,P.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,R){let J=zt.get(w);J.__webglFramebuffer=R,J.__useDefaultFramebuffer=R===void 0},this.setRenderTarget=function(w,R=0,J=0){nt=w,X=R,k=J;let P=null,V=!1,gt=!1;if(w){let Et=zt.get(w);if(Et.__useDefaultFramebuffer!==void 0){mt.bindFramebuffer(U.FRAMEBUFFER,Et.__webglFramebuffer),pt.copy(w.viewport),_t.copy(w.scissor),Yt=w.scissorTest,mt.viewport(pt),mt.scissor(_t),mt.setScissorTest(Yt),K=-1;return}else if(Et.__webglFramebuffer===void 0)Jt.setupRenderTarget(w);else if(Et.__hasExternalTextures)Jt.rebindTextures(w,zt.get(w.texture).__webglTexture,zt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Kt=w.depthTexture;if(Et.__boundDepthTexture!==Kt){if(Kt!==null&&zt.has(Kt)&&(w.width!==Kt.image.width||w.height!==Kt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Jt.setupDepthRenderbuffer(w)}}let It=w.texture;(It.isData3DTexture||It.isDataArrayTexture||It.isCompressedArrayTexture)&&(gt=!0);let Nt=zt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Nt[R])?P=Nt[R][J]:P=Nt[R],V=!0):w.samples>0&&Jt.useMultisampledRTT(w)===!1?P=zt.get(w).__webglMultisampledFramebuffer:Array.isArray(Nt)?P=Nt[J]:P=Nt,pt.copy(w.viewport),_t.copy(w.scissor),Yt=w.scissorTest}else pt.copy(Vt).multiplyScalar(Ct).round(),_t.copy(re).multiplyScalar(Ct).round(),Yt=le;if(J!==0&&(P=T),mt.bindFramebuffer(U.FRAMEBUFFER,P)&&mt.drawBuffers(w,P),mt.viewport(pt),mt.scissor(_t),mt.setScissorTest(Yt),V){let Et=zt.get(w.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+R,Et.__webglTexture,J)}else if(gt){let Et=R;for(let It=0;It<w.textures.length;It++){let Nt=zt.get(w.textures[It]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+It,Nt.__webglTexture,J,Et)}}else if(w!==null&&J!==0){let Et=zt.get(w.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Et.__webglTexture,J)}K=-1};function De(w){let R=zt.get(w);return(R.__readFormat!==w.format||R.__readType!==w.type)&&(R.__readFormat=w.format,R.__readType=w.type,R.__formatReadable=oe.textureFormatReadable(w.format),R.__typeReadable=oe.textureTypeReadable(w.type)),R}this.readRenderTargetPixels=function(w,R,J,P,V,gt,Ut,Et=0){if(!(w&&w.isWebGLRenderTarget)){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=zt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ut!==void 0&&(It=It[Ut]),Array.isArray(It)&&(It=It[0]),It){let Nt=mt.getBoundFramebuffer(U.READ_FRAMEBUFFER);mt.bindFramebuffer(U.READ_FRAMEBUFFER,It);try{let Kt=w.textures[Et],ue=Kt.format,Lt=Kt.type;w.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Et);let ie=De(Kt);if(ie.__formatReadable===!1){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ie.__typeReadable===!1){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}R>=0&&R<=w.width-P&&J>=0&&J<=w.height-V&&U.readPixels(R,J,P,V,dt.convert(ue),dt.convert(Lt),gt)}finally{mt.bindFramebuffer(U.READ_FRAMEBUFFER,Nt)}}},this.readRenderTargetPixelsAsync=async function(w,R,J,P,V,gt,Ut,Et=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=zt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ut!==void 0&&(It=It[Ut]),Array.isArray(It)&&(It=It[0]),It)if(R>=0&&R<=w.width-P&&J>=0&&J<=w.height-V){let Nt=mt.getBoundFramebuffer(U.READ_FRAMEBUFFER);mt.bindFramebuffer(U.READ_FRAMEBUFFER,It);let Kt=w.textures[Et],ue=Kt.format,Lt=Kt.type;w.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Et);let ie=De(Kt);if(ie.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ie.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ie=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Ie),U.bufferData(U.PIXEL_PACK_BUFFER,gt.byteLength,U.STREAM_READ),U.readPixels(R,J,P,V,dt.convert(ue),dt.convert(Lt),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),mt.bindFramebuffer(U.READ_FRAMEBUFFER,Nt);let _e=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await jl(U,_e,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Ie),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,gt),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(Ie),U.deleteSync(_e),gt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,R=null,J=0){let P=Math.pow(2,-J),V=Math.floor(w.image.width*P),gt=Math.floor(w.image.height*P),Ut=R!==null?R.x:0,Et=R!==null?R.y:0;Jt.setTexture2D(w,0),mt.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,J,0,0,Ut,Et,V,gt),mt.unbindTexture()},this.copyTextureToTexture=function(w,R,J=null,P=null,V=0,gt=0){let Ut,Et,It,Nt,Kt,ue,Lt,ie,Ie,_e=w.isCompressedTexture?w.mipmaps[gt]:w.image;if(J!==null)Ut=J.max.x-J.min.x,Et=J.max.y-J.min.y,It=J.isBox3?J.max.z-J.min.z:1,Nt=J.min.x,Kt=J.min.y,ue=J.isBox3?J.min.z:0;else{let Tt=Math.pow(2,-V);Ut=Math.floor(w.width*Tt),Et=Math.floor(w.height*Tt),w.isDataArrayTexture?It=_e.depth:w.isData3DTexture?It=Math.floor(_e.depth*Tt):It=1,Nt=0,Kt=0,ue=0}P!==null?(Lt=P.x,ie=P.y,Ie=P.z):(Lt=0,ie=0,Ie=0);let we=dt.convert(R.format),y=dt.convert(R.type),b;R.isData3DTexture?(Jt.setTexture3D(R,0),b=U.TEXTURE_3D):R.isDataArrayTexture||R.isCompressedArrayTexture?(Jt.setTexture2DArray(R,0),b=U.TEXTURE_2D_ARRAY):(Jt.setTexture2D(R,0),b=U.TEXTURE_2D),mt.activeTexture(U.TEXTURE0),mt.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,R.flipY),mt.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),mt.pixelStorei(U.UNPACK_ALIGNMENT,R.unpackAlignment);let z=mt.getParameter(U.UNPACK_ROW_LENGTH),W=mt.getParameter(U.UNPACK_IMAGE_HEIGHT),st=mt.getParameter(U.UNPACK_SKIP_PIXELS),ht=mt.getParameter(U.UNPACK_SKIP_ROWS),Ht=mt.getParameter(U.UNPACK_SKIP_IMAGES);mt.pixelStorei(U.UNPACK_ROW_LENGTH,_e.width),mt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,_e.height),mt.pixelStorei(U.UNPACK_SKIP_PIXELS,Nt),mt.pixelStorei(U.UNPACK_SKIP_ROWS,Kt),mt.pixelStorei(U.UNPACK_SKIP_IMAGES,ue);let St=w.isDataArrayTexture||w.isData3DTexture,jt=R.isDataArrayTexture||R.isData3DTexture;if(w.isDepthTexture){let Tt=zt.get(w),Ee=zt.get(R),Xe=zt.get(Tt.__renderTarget),ye=zt.get(Ee.__renderTarget);mt.bindFramebuffer(U.READ_FRAMEBUFFER,Xe.__webglFramebuffer),mt.bindFramebuffer(U.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let Wt=0;Wt<It;Wt++)St&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,zt.get(w).__webglTexture,V,ue+Wt),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,zt.get(R).__webglTexture,gt,Ie+Wt)),U.blitFramebuffer(Nt,Kt,Nt+Ut,Kt+Et,Lt,ie,Lt+Ut,ie+Et,U.DEPTH_BUFFER_BIT,U.NEAREST);mt.bindFramebuffer(U.READ_FRAMEBUFFER,null),mt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(V!==0||w.isRenderTargetTexture||zt.has(w)){let Tt=zt.get(w),Ee=zt.get(R);mt.bindFramebuffer(U.READ_FRAMEBUFFER,H),mt.bindFramebuffer(U.DRAW_FRAMEBUFFER,Y);for(let Xe=0;Xe<It;Xe++)St?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Tt.__webglTexture,V,ue+Xe):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Tt.__webglTexture,V),jt?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ee.__webglTexture,gt,Ie+Xe):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ee.__webglTexture,gt),V!==0?U.blitFramebuffer(Nt,Kt,Nt+Ut,Kt+Et,Lt,ie,Lt+Ut,ie+Et,U.COLOR_BUFFER_BIT,U.NEAREST):jt?U.copyTexSubImage3D(b,gt,Lt,ie,Ie+Xe,Nt,Kt,Ut,Et):U.copyTexSubImage2D(b,gt,Lt,ie,Nt,Kt,Ut,Et);mt.bindFramebuffer(U.READ_FRAMEBUFFER,null),mt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else jt?w.isDataTexture||w.isData3DTexture?U.texSubImage3D(b,gt,Lt,ie,Ie,Ut,Et,It,we,y,_e.data):R.isCompressedArrayTexture?U.compressedTexSubImage3D(b,gt,Lt,ie,Ie,_e.width,_e.height,It,we,_e.data):U.texSubImage3D(b,gt,Lt,ie,Ie,Ut,Et,It,we,y,_e):w.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,gt,Lt,ie,Ut,Et,we,y,_e.data):w.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,gt,Lt,ie,_e.width,_e.height,we,_e.data):U.texSubImage2D(U.TEXTURE_2D,gt,Lt,ie,Ut,Et,we,y,_e);mt.pixelStorei(U.UNPACK_ROW_LENGTH,z),mt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,W),mt.pixelStorei(U.UNPACK_SKIP_PIXELS,st),mt.pixelStorei(U.UNPACK_SKIP_ROWS,ht),mt.pixelStorei(U.UNPACK_SKIP_IMAGES,Ht),gt===0&&R.generateMipmaps===!0&&R.mipmapsAutoUpdate===!0&&U.generateMipmap(b),mt.unbindTexture()},this.initRenderTarget=function(w){zt.get(w).__webglFramebuffer===void 0&&Jt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Jt.setTextureCube(w,0):w.isData3DTexture?Jt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Jt.setTexture2DArray(w,0):Jt.setTexture2D(w,0),mt.unbindTexture()},this.resetState=function(){X=0,k=0,nt=null,mt.reset(),Mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=pe._getDrawingBufferColorSpace(t),e.unpackColorSpace=pe._getUnpackColorSpace()}};var kh={type:"change"},Rc={type:"start"},Yh={type:"end"},Xa=new Es,Vh=new wn,xm=Math.cos(70*Oa.DEG2RAD),Je=new L,gn=2*Math.PI,xe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Tc=1e-6,Za=class extends yr{constructor(t,e=null){super(t,e),this.state=xe.NONE,this.target=new L,this.cursor=new L,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:yi.ROTATE,MIDDLE:yi.DOLLY,RIGHT:yi.PAN},this.touches={ONE:Qi.ROTATE,TWO:Qi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new L,this._lastQuaternion=new An,this._lastTargetPosition=new L,this._quat=new An().setFromUnitVectors(t.up,new L(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new _s,this._sphericalDelta=new _s,this._scale=1,this._panOffset=new L,this._rotateStart=new rt,this._rotateEnd=new rt,this._rotateDelta=new rt,this._panStart=new rt,this._panEnd=new rt,this._panDelta=new rt,this._dollyStart=new rt,this._dollyEnd=new rt,this._dollyDelta=new rt,this._dollyDirection=new L,this._mouse=new rt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=ym.bind(this),this._onPointerDown=Sm.bind(this),this._onPointerUp=Qm.bind(this),this._onContextMenu=Tm.bind(this),this._onMouseWheel=Dm.bind(this),this._onKeyDown=Im.bind(this),this._onTouchStart=bm.bind(this),this._onTouchMove=Fm.bind(this),this._onMouseDown=_m.bind(this),this._onMouseMove=vm.bind(this),this._interceptControlDown=Rm.bind(this),this._interceptControlUp=Um.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=xe.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(kh),this.update(),this.state=xe.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;Je.copy(e).sub(this.target),Je.applyQuaternion(this._quat),this._spherical.setFromVector3(Je),this.autoRotate&&this.state===xe.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=gn:n>Math.PI&&(n-=gn),s<-Math.PI?s+=gn:s>Math.PI&&(s-=gn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Je.setFromSpherical(this._spherical),Je.applyQuaternion(this._quatInverse),e.copy(this.target).add(Je),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Je.length();o=this._clampDistance(a*this._scale);let A=a-o;this.object.position.addScaledVector(this._dollyDirection,A),this.object.updateMatrixWorld(),r=!!A}else if(this.object.isOrthographicCamera){let a=new L(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let A=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=A!==this.object.zoom;let c=new L(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Je.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Xa.origin.copy(this.object.position),Xa.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Xa.direction))<xm?this.object.lookAt(this.target):(Vh.setFromNormalAndCoplanarPoint(this.object.up,this.target),Xa.intersectPlane(Vh,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Tc||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Tc||this._lastTargetPosition.distanceToSquared(this.target)>Tc?(this.dispatchEvent(kh),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?gn/60*this.autoRotateSpeed*t:gn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Je.setFromMatrixColumn(e,0),Je.multiplyScalar(-t),this._panOffset.add(Je)}_panUp(t,e){this.screenSpacePanning===!0?Je.setFromMatrixColumn(e,1):(Je.setFromMatrixColumn(e,0),Je.crossVectors(this.object.up,Je)),Je.multiplyScalar(t),this._panOffset.add(Je)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Je.copy(s).sub(this.target);let r=Je.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(gn*this._rotateDelta.x/e.clientHeight),this._rotateUp(gn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(gn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-gn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(gn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-gn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(gn*this._rotateDelta.x/e.clientHeight),this._rotateUp(gn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new rt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Sm(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function ym(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Qm(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Yh),this.state=xe.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function _m(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case yi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=xe.DOLLY;break;case yi.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=xe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=xe.ROTATE}break;case yi.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=xe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=xe.PAN}break;default:this.state=xe.NONE}this.state!==xe.NONE&&this.dispatchEvent(Rc)}function vm(i){switch(this.state){case xe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case xe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case xe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Dm(i){this.enabled===!1||this.enableZoom===!1||this.state!==xe.NONE||(i.preventDefault(),this.dispatchEvent(Rc),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Yh))}function Im(i){this.enabled!==!1&&this._handleKeyDown(i)}function bm(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Qi.ROTATE:if(this.enableRotate===!1){this.state=xe.NONE;break}this._handleTouchStartRotate(i),this.state=xe.TOUCH_ROTATE;break;case Qi.PAN:if(this.enablePan===!1){this.state=xe.NONE;break}this._handleTouchStartPan(i),this.state=xe.TOUCH_PAN;break;default:this.state=xe.NONE}break;case 2:switch(this.touches.TWO){case Qi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=xe.TOUCH_DOLLY_PAN;break;case Qi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=xe.TOUCH_DOLLY_ROTATE;break;default:this.state=xe.NONE}break;default:this.state=xe.NONE}this.state!==xe.NONE&&this.dispatchEvent(Rc)}function Fm(i){switch(this._trackPointer(i),this.state){case xe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case xe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case xe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case xe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=xe.NONE}}function Tm(i){this.enabled!==!1&&i.preventDefault()}function Rm(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Um(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Pn(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,A=new Pe;A.morphTargetsRelative=a;let c=0;for(let l=0;l<i.length;++l){let u=i[l],h=0,d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[f].length!==i[0].morphAttributes[f].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+'. All geometries must have the same number of morph targets for the "'+f+'" morph attribute.'),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". Make sure all geometries have the same number of morph attributes."),null;if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". The geometry must have either an index or a position attribute"),null;A.addGroup(c,f,l),c+=f}}if(e){let l=0,u=[];for(let h=0;h<i.length;++h){let d=i[h].index;for(let f=0;f<d.count;++f)u.push(d.getX(f)+l);l+=i[h].attributes.position.count}A.setIndex(u)}for(let l in r){let u=zh(r[l]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" attribute."),null;A.setAttribute(l,u)}for(let l in o){let u=o[l][0].length;if(u!==0){A.morphAttributes=A.morphAttributes||{},A.morphAttributes[l]=[];for(let h=0;h<u;++h){let d=[];for(let E=0;E<o[l].length;++E)d.push(o[l][E][h]);let f=zh(d);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" morphAttribute."),null;A.morphAttributes[l].push(f)}}}return A}function zh(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let l=i[c];if(t===void 0&&(t=l.array.constructor),t!==l.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=l.itemSize),e!==l.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=l.normalized),n!==l.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=l.isInterleavedBufferAttribute?dn:l.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=l.count*e}let o=new t(r),a=new Ze(o,e,n),A=0;for(let c=0;c<i.length;++c){let l=i[c];if(l.isInterleavedBufferAttribute){let u=A/e;for(let h=0,d=l.count;h<d;h++)for(let f=0;f<e;f++){let E=l.getComponent(h,f);a.setComponent(h+u,f,E)}}else o.set(l.array,A);A+=l.count*e}return s!==void 0&&(a.gpuType=s),a}var Lm=new Float64Array(1),zE=new Int32Array(Lm.buffer);function Wh(i,t=Math.PI/3,e=1e-4){e=Math.max(e,Number.EPSILON);let n=i.index?i.toNonIndexed():i,s=n.attributes.position,r=s.count,o;if(s.isBufferAttribute===!0&&s.itemSize===3&&s.normalized===!1)o=s.array;else{o=new Float64Array(r*3);for(let Q=0;Q<r;Q++)o[3*Q+0]=s.getX(Q),o[3*Q+1]=s.getY(Q),o[3*Q+2]=s.getZ(Q)}let a=Math.cos(t),A=(1+1e-10)/e,c=r/3,l=new Float64Array(c*3);for(let Q=0;Q<c;Q++){let C=9*Q,B=o[C+0],x=o[C+1],F=o[C+2],D=o[C+3],G=o[C+4],N=o[C+5],T=o[C+6],H=o[C+7],Y=o[C+8],X=T-D,k=H-G,nt=Y-N,K=B-D,tt=x-G,pt=F-N,_t=k*pt-nt*tt,Yt=nt*K-X*pt,q=X*tt-k*K,xt=1/(Math.sqrt(_t*_t+Yt*Yt+q*q)||1);l[3*Q+0]=_t*xt,l[3*Q+1]=Yt*xt,l[3*Q+2]=q*xt}let u=new Int32Array(r),h=new Float64Array(r*3),d=1;for(;d<r*2;)d<<=1;let f=d-1,E=new Int32Array(d),p=0;for(let Q=0;Q<r;Q++){let C=3*Q,B=Math.trunc(o[C+0]*A),x=Math.trunc(o[C+1]*A),F=Math.trunc(o[C+2]*A),D=(Math.imul(B,73856093)^Math.imul(x,19349663)^Math.imul(F,83492791))&f;for(;;){let G=E[D];if(G===0){let T=3*p;h[T+0]=B,h[T+1]=x,h[T+2]=F,E[D]=p+1,u[Q]=p++;break}let N=3*(G-1);if(h[N+0]===B&&h[N+1]===x&&h[N+2]===F){u[Q]=G-1;break}D=D+1&f}}let g=new Int32Array(p+1);for(let Q=0;Q<r;Q++)g[u[Q]+1]++;for(let Q=0;Q<p;Q++)g[Q+1]+=g[Q];let M=new Int32Array(r),_=g.slice(0,p);for(let Q=0;Q<c;Q++){let C=3*Q;M[_[u[C+0]]++]=Q,M[_[u[C+1]]++]=Q,M[_[u[C+2]]++]=Q}let S=new Float32Array(r*3);for(let Q=0;Q<c;Q++){let C=3*Q,B=l[C+0],x=l[C+1],F=l[C+2];for(let D=0;D<3;D++){let G=C+D,N=u[G],T=0,H=0,Y=0;for(let k=g[N],nt=g[N+1];k<nt;k++){let K=3*M[k],tt=l[K+0],pt=l[K+1],_t=l[K+2];B*tt+x*pt+F*_t>a&&(T+=tt,H+=pt,Y+=_t)}let X=1/(Math.sqrt(T*T+H*H+Y*Y)||1);S[3*G+0]=T*X,S[3*G+1]=H*X,S[3*G+2]=Y*X}}return n.setAttribute("normal",new Ze(S,3,!1)),n}var Jh={battery:{o:[-12.4907,-82.4977,-51.8],s:.0005339945773288188,p:"/LAjAAAA/LAjAJMkvwYAAJMkvwYAAAAAvwb//wAA/LDc/wAA3LIx/wAAzASX/wAAv7WA/AAAkwFR/QAAiras+gAAAACy+QAA0LZMBwAAv7V/AwAAAABNBgAA3LLOAAAAigBiBAAABwNSAQAAzARoAAAAvwb//5Mk3LIx/5Mk/LDc/5MkBwOt/pMkv7WA/JMkigCd+5Mkiras+pMkAACy+ZMk0LZMB5MkAABNBpMkv7V/A5MkkwGuApMk3LLOAJMkzARoAJMk",i:"AAABAAIAAAACAAMABAAFAAYABAAGAAcABwAGAAgABwAIAAkACQAIAAoACQAKAAsACwAKAAwACwAMAA0ACwANAA4ADgANAA8ADgAPABAAEAAPAAAAEAAAABEAEQAAABIAEgAAAAMAEwAUABUAEwAWABQAFgAXABQAFgAYABcAGAAZABcAGAAaABkAGgAbABkAGgAcABsAHAAdABsAHAAeAB0AHgAfAB0AHgABAB8AHgAgAAEAIAACAAEAAAAPAAEAHwABAA8AHQAfAA8ADwANAB0AGwAdAA0ADQAMABsAGwAKABkAGwAMAAoAFQAUAAUABgAFABQACAAGABQAFAAXAAgAFwAZAAgACgAIABkABQATABUABQAEABMABAAHABMAFgATAAcABwAJABYAGAAWAAkACQALABgAGgAYAAsAHAAaAAsAHAALAA4AAgAgAAMAEgADACAAEQASACAAIAAeABEAEAARAB4AHgAcABAADgAQABwA"},board:{o:[-14.9907,-89.9791,-45],s:.0007702615065169733,p:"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",i:"AAABAAIAAAACAAMABAAFAAYABgAFAAcABwAFAAMAAAADAAgACAADAAkACQADAAoACQAKAAsADAALAAoABQANAA4ABQAOAA8ABQAPABAABQAQAAMAAwAQABEAAwARABIAEgARABMAAwASABQAEwARABUAAwAUABYAAwAWABcAFQARABgAAwAXABkAAwAZABoAGAARABsAAwAaABwAGwARAB0AHQARAB4AHgARAB8AHwARACAAIQAfACAAIgAhACAAHAAiACAAAwAcACAAIAARACMAAwAgACQAIwARACUAAwAkACYAJQARACcAAwAmACgAJwARACkAKQARACoAKwAsAAoALAAtAAoALQAqAAoAKgARAAoALgArAAoALwAuAAoAMAAvAAoAMQAwAAoAKAAxAAoAAwAoAAoAEQAQADIAMgAQADMAEQAyADQAMwAQADUANQAQADYAEQA0ADcANgAQADgAEQA3ADkAOAAQADoAOgAQADsAEQA5ADwAOwAQAD0APQAQAD4AEQA8AD8AEQA/AEAAQABBAEIAQQA+AEIAPgAQAEIAEQBAAEIAQgAQAEMAEQBCAEQAEQBEAEUAQwAQAEYAEQBFAEcARgAQAEgAEQBHAEkASgBLAEwASwBNAEwATQBOAEwATgBIAEwASAAQAEwATwBKAEwATwBMAFAATwBQAFEATwBRAFIATwBSAAwATwAMAAoAUwBPAAoASQBTAAoAEQBJAAoAVABVAFYAAgABAFcAAQBYAFcAWABZAFcAWgBUAFYAVgBbAFoAVgBcAFsAVgBdAFwAVgACAF0AAgBeAF0AAgBfAF4AAgBgAF8AAgBhAGAAXwBiAF4AAgBjAGEAYgBkAF4AAgBlAGMAAgBmAGUAZABnAF4AAgBoAGYAZwBpAF4AaQBqAF4AagBrAF4AawBsAF4AbABtAF4AaQBuAGoAbgBvAGoAbQBwAF4AbgBxAG8AcAByAF4AcABzAHIAcQB0AG8AdQB0AHEAcAB2AHMAdQB3AHQAdgB4AHMAeQB6AHsAdwB6AHkAdQB6AHcAegB8AHsAewB8AHgAeAB8AHMAfAB9AHMAdQB+AHoAfQB/AHMAdQCAAH4AfwCBAHMAdQBXAIAAggBXAHUAaABXAIIAAgBXAGgAgwCEAIEAgQCEAHMAhQBzAIQAVwCGAIAAgwCHAIQAhwCIAIQAhgCIAIcAVwCIAIYAiACJAIQAiQCKAIQAVwCLAIgAigCMAIQAjACFAIQAVwCNAIsAVwCOAI0AjQCPAIsAhQCQAJEAjACQAIUAjQCSAI8AVwCTAI4AkgCUAI8AkACVAJEAlACWAI8AlQCXAJEAVwCYAJMAlgCZAJcAlACZAJYAmQCaAJcAmgCbAJcAmwCcAJcAnABZAJcAnQBZAJwAngBZAJ0AnwBZAJ4AoABZAJ8AoQBZAKAAmABZAKEAVwBZAJgAWQCiAJcAlwCiAJEAowCFAJEAXgCkAF0AXgClAKQApACmAF0AXgCnAKUApgCoAF0AqACpAF0AXgCqAKcAqQCrAF0AXgCsAKoAqwCtAF0ArQCuAF0AXgCvAKwArgCwAF0AsACxAF0AXgCyAK8AsgByALMAXgByALIAswByALQAtAByALEAsQByAF0AkQC1AKMAkQC2ALUAkQC3ALYAtQC4AKMAuAC5AKMAkQC6ALcAuQC7AKMAkQC8ALoAuwC9AKMAkQC+ALwAvQC/AKMAvwDAAKMAkQDBAL4AkQDCAMEAwwDEAMUAxQDEAMYAxgDEAMcAxwDEAMAAwADEAKMAwgDEAMMAkQDEAMIAkQDIAMQAkQDJAMgAkQCiAMkAAAAIAAEAWAABAAgACAAJAFgAWQBYAAkACQALAFkAWQAMAKIAWQALAAwAxADIAEwAUABMAMgAUQBQAMgAyADJAFEAUgBRAMkADABSAMkAyQCiAAwAXQByABAAcgDKABAAywDKAHIAygDMABAAzADNABAAzQCjABAAowDEABAAxABMABAAXABdABAAEAAPAFwAWwBcAA8ADwAOAFsAWgBbAA4ADgANAFoAVABaAA0AVAANAAUAAgBWAAMABwADAFYABgAHAFYAVgBVAAYABAAGAFUAVQBUAAQABQAEAFQAcQBuAB8AHgAfAG4AHQAeAG4AbgBpAB0AGwAdAGkAaQBnABsAGAAbAGcAZwBkABgAFQAYAGQAZABiABUAYgBfABUAEwAVAF8AEgATAF8AXwBgABIAYABhABIAFAASAGEAYQBjABQAFgAUAGMAYwBlABYAFwAWAGUAZQBmABcAGQAXAGYAZgBoABkAGgAZAGgAHAAaAGgAaACCABwAggB1ABwAIgAcAHUAIQAiAHUAdQBxACEAHwAhAHEALAArAJwAnACbACwALQAsAJsAKgAtAJsAmwCaACoAKQAqAJoAmgCZACkAJwApAJkAmQCUACcAJQAnAJQAlACSACUAkgCNACUAIwAlAI0AIAAjAI0AjQCOACAAJAAgAI4AjgCTACQAJgAkAJMAkwCYACYAKAAmAJgAmAChACgAoQCgACgAMQAoAKAAoACfADEAMAAxAJ8AnwCeADAALwAwAJ4AngCdAC8ALgAvAJ0AnQCcAC4AKwAuAJwAQQBAALMAswC0AEEAtACxAEEAPgBBALEAsQCwAD4AsACuAD4APQA+AK4ArgCtAD0AOwA9AK0ArQCrADsAOgA7AKsAqwCpADoAOAA6AKkAqQCoADgANgA4AKgAqACmADYANQA2AKYApgCkADUAMwA1AKQAMgAzAKQApAClADIANAAyAKUApQCnADQANwA0AKcApwCqADcAOQA3AKoAqgCsADkAPAA5AKwArACvADwAPwA8AK8ArwCyAD8AQAA/ALIAsgCzAEAAwwDFAEoASwBKAMUAxQDGAEsATQBLAMYAxgDHAE0AxwDAAE0ATgBNAMAAwAC/AE4AvwC9AE4ASABOAL0AvQC7AEgAuwC5AEgARgBIALkAuQC4AEYAQwBGALgAuAC1AEMAQgBDALUAtQC2AEIAtgC3AEIARABCALcARQBEALcAtwC6AEUARwBFALoAugC8AEcAvAC+AEcASQBHAL4AvgDBAEkAUwBJAMEAwQDCAFMATwBTAMIAwgDDAE8ASgBPAMMAhQDOAM8AhQDPAHMAzwDLAHIAzwByAHMAzgCjAM0AzgCFAKMAzwDQAMsA0ADRAMsA0QDSAMsA0gDTAMsA0QDUANIA0wDVAMsA0QDWANQA1QDKAMsA0QDXANYA0QDYANcA0QDZANgA0QDaANkA0QDbANoAzwDcANAA3QDeAN8A4ADeAN0A4QDeAOAA4gDeAOEA4wDeAOIA2wDeAOMA0QDeANsA3gDOAN8A3ADOAN4AzwDOANwAzgDNAN8A3wDNAOQA5ADNAMwA3ADlAOYA3ADmANAA5gDnANEA5gDRANAA5QDeAOgA5QDcAN4A3gDnAOgA3gDRAOcA5wDlAOgA5wDmAOUA2wDpAOoA2wDqANoA6gDrANoA2QDaAOsA6wDsANkA2ADZAOwA7ADtANgA1wDYAO0A1gDXAO0A7QDuANYA1ADWAO4A7gDvANQA0gDUAO8A2wDjAOkA8ADpAOMA4wDiAPAA4gDhAPAA8QDwAOEA4QDgAPEA4ADdAPEA8gDxAN0A8gDfAPMA8gDdAN8A9AD1APYA9wD2APUA9QD4APcAzAD3APgA+AD5AMwA5ADMAPkA+QDzAOQA3wDkAPMA7wD6ANMA7wDTANIA+wD8AP0A/gD9APwA/AD/AP4AAAH+AP8A/wDKAAABAQEAAcoAygDVAAEB+gABAdUA1QDTAPoA+wD2APcA+wD3APwA/AD3AP8A/wD3AMwA/wDMAMoA/QD1APQA/QD+APUA/gD4APUA/gAAAfgAAAH5APgAAAEBAfkAAQHzAPkAAQH6APMA+gDyAPMA+gDvAPIA7wDxAPIA7wDuAPEA7gDwAPEA7gDtAPAA7QDpAPAA7QDsAOkA7ADrAOkA6wDqAOkA9gD9APQA9gD7AP0AdAACAQMBdAADAW8AagBvAAMBAwEEAWoABAEFAWoABgEHAXkAdwB5AAcBBwECAXcAdAB3AAIBBgF7AAgBBgF5AHsACQEIAXsAewB4AAkBCgEJAXgAeAB2AAoBdgALAQoBdgBwAAsBcABtAAsBDAELAW0AbQBsAAwBbABrAAwBDQEMAWsABQENAWsABQFrAGoAgAAOAQ8BgAAPAX4AegB+AA8BDwEQAXoAEAERAXoAEgEOAYAAgACGABIBEwESAYYAEwGHABQBEwGGAIcAFQEWAYEAgwCBABYBFgEXAYMAhwCDABcBFwEUAYcAgQAYARUBgQB/ABgBfwB9ABgBGQEYAX0AfQB8ABkBGgEZAXwAEQEaAXwAEQF8AHoAGwEcAYsAGwGLAI8AHQEeAYgAHAEdAYgAiACLABwBHwEbAY8AjwCWAB8BIAEfAZYAIAGXACEBIAGWAJcAlQCQACIBIgEjAZUAlwCVACMBIwEhAZcAIgGMACQBIgGQAIwAJQEmAYkAigCJACYBJgEkAYoAjACKACQBHgElAYkAHgGJAIgABQEEAQ0BBAEMAQ0BBAEDAQwBAwELAQwBAwEnAQsBJwEoAQsBAwEpAScBJwEqASgBKAErAQsBAwEsASkBJwEtASoBLQEuASoBKwEvAQsBAwEwASwBLQExAS4BLwEyAQsBAwEzATABMQE0AS4BNAE1AS4BMgE2AQsBAwE3ATMBNAE4ATUBNgE5AQsBAwE6ATcBNAE7ATgBOQE8AQsBOwE9ATgBPQE+ATgBPAE/AQsBPQFAAT4BQAFBAT4BQAFCAUEBQAFDAUIBQwFEAUIBQwECAUQBRQECAUMBRgECAUUBRwECAUYBOgECAUcBAwECAToBAgEKAUQBRAEKAUgBSAEKAT8BPwEKAQsBAgEHAQoBBwEJAQoBBwEGAQkBBgEIAQkBEQEQARoBEAEZARoBEAEPARkBDwEYARkBDwFJARgBSQFKARgBDwFLAUkBSQFMAUoBSgFNARgBDwFOAUsBSQFPAUwBTwFQAUwBTQFRARgBDwFSAU4BTwFTAVABUQFUARgBDwFVAVIBUwFWAVABVAFXARgBDwFYAVUBUwFZAVYBVwFaARgBDwFbAVgBWQFcAVYBWgFdARgBWQFeAVwBXQFfARgBXgFgAVwBXgFhAWABYQFiAWABYQFjAWIBYwFkAWIBYwEOAWQBZQEOAWMBZgEOAWUBZwEOAWYBWwEOAWcBDwEOAVsBDgEVAWQBZAEVAWgBaAEVAV8BXwEVARgBDgESARUBEgEWARUBEgEXARYBEgETARcBEwEUARcBHgEdASUBHQEmASUBHQEcASYBHAEkASYBHAFpASQBaQFqASQBHAFrAWkBaQFsAWoBagFtASQBHAFuAWsBaQFvAWwBbwFwAWwBbQFxASQBHAFyAW4BbwFzAXABcQF0ASQBHAF1AXIBcwF2AXABdAF3ASQBHAF4AXUBcwF5AXYBeQF6AXYBdwF7ASQBHAF8AXgBewF9ASQBeQF+AXoBfgF/AXoBfQGAASQBfgGBAX8BgQGCAX8BgQGDAYIBgQGEAYMBhAGFAYMBhAEbAYUBhgEbAYQBhwEbAYYBiAEbAYcBfAEbAYgBHAEbAXwBGwEiAYUBhQEiAYkBiQEiAYABgAEiASQBGwEfASIBHwEjASIBHwEgASMBIAEhASMBigGLAUMBRQFDAYsBiwGMAUUBRgFFAYwBjAGNAUYBRwFGAY0BjQGOAUcBOgFHAY4BjgGPAToBNwE6AY8BjwGQATcBMwE3AZABkAGRATMBMAEzAZEBkQGSATABLAEwAZIBkgGTASwBKQEsAZMBkwGUASkBJwEpAZQBlAGVAScBlQGWAScBLQEnAZYBlgGXAS0BMQEtAZcBNAExAZcBlwGYATQBOwE0AZgBmAGZATsBPQE7AZkBmQGaAT0BmgGbAT0BQAE9AZsBmwGcAUABnAGKAUABQwFAAYoBnQGeAWMBZQFjAZ4BngGfAWUBZgFlAZ8BnwGgAWYBZwFmAaABWwFnAaABoAGhAVsBWAFbAaEBoQGiAVgBVQFYAaIBogGjAVUBUgFVAaMBowGkAVIBTgFSAaQBpAGlAU4BSwFOAaUBpQGmAUsBSQFLAaYBpgGnAUkBpwGoAUkBTwFJAagBqAGpAU8BUwFPAakBqQGqAVMBqgGrAVMBWQFTAasBqwGsAVkBXgFZAawBrAGtAV4BrQGuAV4BYQFeAa4BrgGvAWEBrwGdAWEBYwFhAZ0BsAGxAYQBhgGEAbEBsQGyAYYBhwGGAbIBsgGzAYcBiAGHAbMBswG0AYgBfAGIAbQBtAG1AXwBeAF8AbUBtQG2AXgBdQF4AbYBtgG3AXUBcgF1AbcBtwG4AXIBbgFyAbgBuAG5AW4BawFuAbkBuQG6AWsBaQFrAboBugG7AWkBuwG8AWkBbwFpAbwBvAG9AW8BcwFvAb0BvQG+AXMBvgG/AXMBeQFzAb8BvwHAAXkBfgF5AcABwAHBAX4BwQHCAX4BgQF+AcIBwgHDAYEBwwGwAYEBhAGBAbABxAHFAUQBQgFEAcUBxQHGAUIBQQFCAcYBxgHHAUEBPgFBAccBxwHIAT4BOAE+AcgByAHJATgByQHKATgBNQE4AcoBygHLATUBLgE1AcsBywHMAS4BzAHNAS4BKgEuAc0BzQHOASoBKAEqAc4BzgHPASgBKwEoAc8BzwHQASsBLwErAdAB0AHRAS8BMgEvAdEB0QHSATIBNgEyAdIBOQE2AdIB0gHTATkBPAE5AdMBPwE8AdMB0wHUAT8B1AHVAT8BSAE/AdUB1QHWAUgBRAFIAdYB1gHEAUQB1wHYAWQBYgFkAdgB2AHZAWIBYAFiAdkB2QHaAWABXAFgAdoB2gHbAVwBVgFcAdsB2wHcAVYB3AHdAVYBUAFWAd0B3QHeAVAB3gHfAVABTAFQAd8B3wHgAUwBSgFMAeAB4AHhAUoBTQFKAeEB4QHiAU0BUQFNAeIB4gHjAVEBVAFRAeMB4wHkAVQBVwFUAeQB5AHlAVcBWgFXAeUBXQFaAeUB5QHmAV0BXwFdAeYB5gHnAV8B5wHoAV8BaAFfAegB6AHpAWgBZAFoAekB6QHXAWQB6gHrAYUBgwGFAesB6wHsAYMBggGDAewB7AHtAYIBfwGCAe0B7QHuAX8BegF/Ae4B7gHvAXoB7wHwAXoBdgF6AfAB8AHxAXYBcAF2AfEB8QHyAXAB8gHzAXABbAFwAfMB8wH0AWwBagFsAfQB9AH1AWoBbQFqAfUB9QH2AW0BcQFtAfYB9gH3AXEBdAFxAfcB9wH4AXQBdwF0AfgBewF3AfgB+AH5AXsBfQF7AfkB+QH6AX0BgAF9AfoB+gH7AYABiQGAAfsB+wH8AYkBhQGJAfwB/AHqAYUBnAGLAYoBnAGbAYsBmwGMAYsBmwGaAYwBmgGNAYwBmgGZAY0BmQGOAY0BmQGYAY4BmAGPAY4BmAGXAY8BlwGQAY8BlwGRAZABlwGWAZEBlgGSAZEBlgGVAZIBlQGTAZIBlQGUAZMBrwGeAZ0BrwGuAZ4BrgGfAZ4BrgGtAZ8BrQGgAZ8BrQGsAaABrAGhAaABrAGrAaEBqwGqAaEBqgGiAaEBqgGpAaIBqQGjAaIBqQGoAaMBqAGkAaMBqAGnAaQBpwGlAaQBpwGmAaUBwwGxAbABwwHCAbEBwgGyAbEBwgHBAbIBwQGzAbIBwQHAAbMBwAG0AbMBwAG/AbQBvwG1AbQBvwG+AbUBvgG2AbUBvgG9AbYBvQG3AbYBvQG8AbcBvAG4AbcBvAG7AbgBuwG5AbgBuwG6AbkB1gHFAcQB1gHVAcUB1QHGAcUB1QHUAcYB1AHHAcYB1AHTAccB0wHIAccB0wHSAcgB0gHJAcgB0gHKAckB0gHRAcoB0QHLAcoB0QHQAcsB0AHMAcsB0AHPAcwBzwHNAcwBzwHOAc0B6QHYAdcB6QHoAdgB6AHZAdgB6AHnAdkB5wHaAdkB5wHmAdoB5gHlAdoB5QHbAdoB5QHkAdsB5AHcAdsB5AHjAdwB4wHdAdwB4wHiAd0B4gHeAd0B4gHhAd4B4QHfAd4B4QHgAd8B/AHrAeoB/AH7AesB+wHsAesB+wH6AewB+gHtAewB+gHuAe0B+gH5Ae4B+QH4Ae4B+AHvAe4B+AHwAe8B+AH3AfAB9wHxAfAB9wH2AfEB9gHyAfEB9gH1AfIB9QHzAfIB9QH0AfMB"},body:{o:[-22,-121.9984,-54],s:.0014038061489909375,p:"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zxsm7CELKBun7iELKBvz7yELYRs78SELcRyW8yELPB509SELiyCe9iELHCPy9iELyybR9SELvSgc9CEL/yna8SELUyqY8CELtSZf7ow7tSY78Iw7tSY78CELYyYc8Yw7YyYc8SELMSWJ8iELMSWJ8ow7fCNG8yELfCNG84w7jCJU84w7oCEq8yELxCDL8ow7xCDL8iELaR+E8SELaR+E8Yw7xh7F7yELxh7F74w7xh7V7iEL/h7s7Yw7/h7s7SELaR8V7Yw7BCBe7CELxCDO64w7xCDO6yELoCFv6yELjCJG64w7fCNU6yELYSSY64w7MSUQ7CELMSUQ7Iw7YyZ97SELYyZ97Yw7tSZf7iELMl8C7iELVV6S6yELm11+6iELqlvJ6CEL+leo5yELaVX85yELIVIB6iELUFEE6yELP1Bf7SELB1Cn7iELP1A78SELUFGW8yELGlN09SELNVQi9iELrlbk9iELRFnI9iELqlvR9SELm10c9CEL3l7a8SELMl+Y8CELsFtN74w7Qlsc8Yw7lFs78CELQlsc8SELvlrl8Yw7EFqJ8iELQFkB84w7WlhG8yELa1dU84w7a1dU8yELo1XL8iELo1XL8ow7SFSE8SELSFSE8Yw73FOu8Iw7pVPF7yELpVPV7ow7pVPV7iELSFQV7SELSFQV7Yw7o1XO6yELo1XO64w7f1Zv6yELa1dG64w7WlhU6yELWlhU64w7QFmY6yELEFoQ7Iw7vlq17CELQlt97Yw7lFtf7iELvRkgSyELoRnVSSELxBhlRyELGRacRCELsxOlQyELHRGJQyELpA5LRCELkAzVRSELHQv5RyELdgp6SiELrwoOTSELvwtpTyELiQ1HUSEL2Q9xUiELsxObUiELGRakUSELChjvTyELTRmtTSELAxYySow7AxYPTIw7AxYPTCELsRXwTIw7LhW4TSELfxRdTow7fxRdTiELyhIaTyELyhIaT4w72hEnT4w77hD+TiELEhCfTow7EhCfTiELtw5YTSELtw5YTYw7FA6YSyELFA6YS4w7FA6oSiELTA6/SYw7tw7pSCELUQ8xSIw7EhCiRyELEhCiR4w72hEZRyEL2hEZR4w7yhInRyELrxNsR4w7fxTkRyELLhWISIw7sRVRSSELAxYySiELAHAgSyELkG+USCELB29lRyELZ21iRSELXGycRCEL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",i:"AAABAAIAAQADAAIAAwAEAAIAAAAFAAEABAAGAAIABgAHAAIAAAAIAAUABwAJAAIAAAAKAAgACQALAAIADAANAA4ADwANAAwAEAANAA8ACgANABAAAAANAAoADQARAA4ADgARABIAEgARABMAEwARAAsACwARAAIAEQAUAAIAFAAVAAIAFAAWABUAFgAXABUAFgAYABcAGAAZABcAGAAaABkAGgAbABkAGgAcABsAGgAdABwAGgAeAB0AHQAfABwAHQAgAB8AHwAgACEAIAAiACEAIAAjACIAIwAkACIAJAAlACIAJAAmACUAJgAnACUAJwAoACUAJwApACgAKQAqACgAKQArACoAKwAsACoAKwAtACwALQAuACwALQAvAC4ALwAwAC4AMAAxAC4AMgAzADQAMgA0ADUANAA2ADUANgA3ADUANwA4ADUANwA5ADgAOQA6ADgAOQA7ADoAOwA8ADoAPAA9ADoAPAA+AD0APAA/AD4APwBAAD4AQABBAD4AQABCAEEAQgBDAEEAQgBEAEMAQwBFAEEARQBGAEEARQBHAEYARwBIAEYARwBJAEgASQBKAEgASgBLAEgASgBMAEsATABNAEsATABOAE0ATgBPAE0ATgBQAE8ATwBRAE0AUgBLAE0ATQBRAFIAUwBSAFEAVABIAEsASwBSAFQAVQBUAFIAUgBTAFUAVgBVAFMASABUAEYAVwBGAFQAVABVAFcAVgBXAFUAWABWAFMAVwBWAFkAWgBBAEYARgBXAFoAWQBaAFcAWQBWAFsAWABbAFYAXABaAFkAWQBbAFwAXQBbAFgAQQBaAD4AXgA+AFoAWgBcAF4AXwBeAFwAXABbAF8AYABfAFsAWwBdAGAAYQBgAF0AYgA+AF4AXgBfAGIAYwBiAF8AXwBgAGMAZABjAGAAYABhAGQAZQBkAGEAZgA9AD4APgBiAGYAZwBmAGIAYgBjAGcAaABnAGMAYwBkAGgAZQBoAGQAZwBoAGkAagBoAGUAPQBmADoAawA6AGYAZgBnAGsAbABrAGcAZwBpAGwAbQBpAGgAaABqAG0AbQBqAG4AbwA4ADoAOgBrAG8AcABvAGsAawBsAHAAcQBwAGwAbABpAHEAcgBxAGkAaQBtAHIAcwByAG0AbQBuAHMAcgBwAHEAdABzAG4AOABvADUAdQA1AG8AbwBwAHUAdgB1AHAAdwB2AHAAcAByAHcAeAB3AHIAcgBzAHgAeQB4AHMAcwB0AHkAegB5AHQAewB8AH0AewB+AHwAfgB/AHwAfwCAAHwAfwCBAIAAfwCCAIEAggCDAIEAggCEAIMAggCFAIQAhQCGAIQAhQCHAIYAiACJAIcAhwCKAIgAigCLAIgAigCMAIsAigCNAIwAjQCOAIwAjQCPAI4AjQCQAI8AkACRAI8AkACSAJEAkgCTAJEAkgCUAJMAkgCVAJQAlgCXAJUAlQCSAJYAmACXAJYAkACYAJYAlgCSAJAAmQCaAJcAlwCYAJkAmwCZAJgAmACQAJsAmgCZAJwAnQCZAJsAjQCdAJsAmwCQAI0AngCcAJkAmQCdAJ4AnwCgAJwAnACeAJ8AoQCfAJ4AngCdAKEAogChAJ0AnQCNAKIAigCiAI0AoQCiAKMAhwCjAKIAogCKAIcAoACfAKQApQCkAJ8AnwChAKUAowClAKEApQCjAKYApwCmAKMAowCHAKcApAClAKgAqQClAKYAqgCpAKYApgCnAKoAhQCqAKcApwCHAIUAqwCoAKUApQCpAKsAqwCsAKgArQCrAKkAqQCqAK0AqgCFAK0ArgCtAIUAggCuAIUArACrAK8AqwCtALAArgCwAK0ArACvALEAsgCvAKsAqwCwALIAswCyALAAtACwAK4ArgCCALQAtQCxAK8ArwCyALUAtgCyALMAswCwALYAtAC2ALAAtACCAH8AsQC1ALcAuAC3ALUAtQCyALgAtgC4ALIAuQC2ALQAtAB/ALkAtwC4ALoAuwC6ALgAuAC2ALsAvAC7ALYAtgC5ALwAvQC5AH8AugC+ALcAugC7AL8AwAC/ALsAuwC8AMAAuQC9ALwAfgC9AH8AwQC+ALoAugC/AMEAwgDBAL8AvwDAAMIAwwDAALwAewDDALwAvAC9AHsAvQB+AHsAvgDBAMQAxQB7AH0AxgDHAMgAxwDJAMgAxwDKAMkAygDLAMkAywDMAMkAywDNAMwAywDOAM0AzgDPAM0AzwDQAM0AzwDRANAAzwDSANEA0gDTANEA0gDUANMA1ADVANMA1ADWANUA1gDXANUA1gDYANcA2ADZANcA2ADaANkA2gDbANkA2gDcANsA3ADdANsA3ADeAN0A3gDfAN0A3gDgAN8A4ADhAN8A4ADiAOEA4gDjAOEA4gDkAOMA5ADlAOMA5ADmAOUA5gDnAOUA5gDoAOcA6ADpAOcA6ADqAOkA6gDrAOkA6gDsAOsA6gDtAOwA7QDuAOwA7QDvAO4A7wDwAO4A7wDxAPAA8QDyAPAA8QDzAPIA8wD0APIA8wDGAPQAxgDIAPQA9QD2APcA9wD2APgA+AD2APkA+AD5APoA+AD6APsA+wD6APwA+wD8ANQA+wDUANIA/AD6AP0A1AD8ANYA/QD6AP4A1gD8AP8A1gD/ANgA2AD/ANoA2gD/AAAB2gAAAQEB2gABAdwA3AABAQIB3AACAd4A3gACAQMB3gADAeAA4AADAQQB4AAEAQUB4AAFAeIA4gAFAQYBAwEHAQgBAwECAQcBAgEBAQcBAQEJAQcBAQEAAQkBAAH/AAkB/wAKAQkB/wALAQoB/wD8AAsB/AAMAQsB/AANAQwB/AD9AA0B/QAOAQ0B/QD+AA4B/gAPAQ4B/gAQAQ8BEAERAQ8BEAESAREBEgETAREBEgEUARMBFAEVARMBFAEWARUBFAEXARYBFwEYARYBFwEZARgBGQEaARgBGQEbARoBGwEcARoBGwEdARwBHQEeARwBHQEfAR4BHwEgAR4BIAEhAR4BIAEiASEBIgEjASEBIgEkASMBJAElASMBJQEmASMBJQEnASYBJQEoAScBKAEpAScBKAEGASkBBgEqASkBBgEFASoBBQErASoBBQEEASsBBAEsASsBBAEDASwBAwEIASwBfQB8AC0BLQF8AC4BfACAAC4BLgGAAC8BLwGAADABgACBADABgQCDADABMAGDADEBgwCEADEBMQGEADIBhACGADIBLgEvATMBMgGGADQBhgCJADQBLQEuATUBNQEuATMBMwEvATYBLwEwATYBNgEwATcBMAExATcBNQEzATgBOAEzATkBMwE2ATkBNgE3ATkBNwExAToBOgExATsBMQEyATwBMgE0ATwBPQE1ATgBOQE3AT4BNwE6AT4BMQE8ATsBOAE5AT8BOwE8AUABPAE0AUABQAE0AUEBPQE4AUIBQgE4AUMBOAE/AUMBOQE+AT8BPwE+AUQBPgE6AUQBRAE6AUUBOgE7AUUBQwE/AUYBPwFEAUYBOwFAAUUBRQFAARgAGABAARoAGgBAAR4AQAFBAR4AQgFDAREAEQBDARQAQwFGARQAFABGARYARgFEARYARAFFARYARQEYABYAhgCHAIkAfQBHAcUAfQAtAUcBLQFIAUcBLQE1AUgBNQE9AUgBPQFJAUgBPQFCAUkBQgENAEkBQgERAA0AGwAcAEoBAgAVAEsBTAECAE0BAgBLAU0BFQAXAE4BTgEXAE8BFwAZAE8BGQAbAFABTQFLAVEBSwEVAFEBUQEVAE4BTwEZAFABUAEbAFIBGwBKAVIBTAFNAVMBTQFRAVMBUQFOAVQBTgFPAVQBSgFVAVIBTAFTAVYBUwFRAVcBUQFUAVcBVAFPAVgBWAFPAVkBTwFQAVkBVgFTAVoBWQFQAVsBWwFQAVIBUgFVAVwBWgFTAV0BUwFXAV0BVAFYAVcBWAFZAVsBWwFSAV4BUgFcAV4BXAFVAV8BVgFaAWABYAFaAWEBWgFdAWEBXQFXAWIBVwFYAWIBYgFYAWMBWAFbAWMBYwFbAV4BXgFcAV8BXQFiAWEBYQFiATkAOQBiATsAYgFjATsAYwFeATwANABgATYAYAFhATYAPABeAT8AXgFfAUAAYQE5ADcAYQE3ADYAXgFAAD8AOwBjATwAZAEcAB8AZAFlARwAZQFKARwAZQFVAUoBXwFmAUAAZgFCAEAAQgBmAV8BIQBVAWUBIQBlAWQBIQBkAR8AIgBnASEAIQBnAWgBIQBoAVUBVQFoAV8BXwFoAWkBXwFpAUIAaQFEAEIAAgBMAQAATAFqAQAATAFrAWoBTAFWAWsBVgFsAWsBVgFgAWwBYAE0AGwBNAAzAGwBNAFtAUEBbQEeAEEBbQEdAB4AbQFuAR0AbgEgAB0AIABuAW0BIABtAW8BbwFtATQBNAGJAIgAiwBwAYgAiABwATQBNAFwAXEBNAFxAW8BbwFxASMAbwEjACAAcgFPAHMBdAF1AXYBdgF1AXcBcwFPAHgBdgF3AXkBeAFPAHoBdgF5AXoBegFPAHYBdgFPAHsBewFPAHwBfAFPAH0BfQFPAH4BfAF9AX8BfwF9AYABfAF/AYEBfwGAAYIBfgFPAIMBfAGBAYQBggGAAYUBggGFAYYBfAGEAYcBhgGFAYgBgwFPAIkBhgGIAYoBfAGHAYsBigGIAYwBigGMAY0BjQGMAY4BjgGMAY8BjgGPAZABjgGQAZEBkgGOAZEBkwGSAZEBiwGTAZEBfAGLAZEBkQGQATAAkAGUATAAlAGVATAAlQGJATAAiQFPADAAkQEwAJYBlgEwAJcBlgGXAZgBlwEwAJkBlgGYAZoBmQEwAJsBlgGaAZwBmwEwAJ0BnQEwAJUATwBQAJ4BTwCeATEATwAxADAAMACUAJUAnwGgAaEBogGfAaEBoQGjAaIBpAGiAaMBpQGjAaYBpgGnAaUBqAGlAacBpwGpAagBqgGrAawBrAGtAaoBrgGtAa8BrwGwAa4BsQGuAbABsAGyAbEBswGxAbIBsgG0AbMBtQGzAbQBtAG2AbUBtwG1AbYBtgG4AbcBuQG3AbgBuAG6AbkBugG7AbwBvQG8AbsBuwG+Ab0BvwG9Ab4BvgHAAb8BwQG/AcABwAHCAcEBwwHCAcQBxAHFAcMBxgHFAccBxwHIAcYByQHGAcgByAHKAckBywHKAcwBzAHNAcsBzgHLAc0BzQHPAc4B0AHOAc8BzwHRAdAB0gHTAdQB1AHVAdIB1gHSAdUB1wHWAdUB1QHYAdcB2AHZAdcB2gHXAdkBnwHbAaABowGlAaQBqAGpAdwB3QHcAakBqQGrAd0BqgHdAasB3gGqAa0BrQGuAd4B3wG5AboBugG8Ad8BwwHBAcIBwwHFAeABxQHGAeAB4QHJAcoB4gHhAcoBygHLAeIB4wHQAdEB0QHTAeMB5AHjAdMB0wHSAeQB5QHWAdcB1wHaAeUB5gGiAaQBpAGlAeYB5wHmAaUB6AHnAaUBpQGoAegBqAHcAegB6QHdAaoB6gGuAbEBsQGzAeoB6wHqAbMBswG1AesB7AHrAbUBtQG3AewB7QHsAbcBtwG5Ae0B3wHtAbkB3wG8Ae4B7wHuAbwBvAG9Ae8B8AHvAb0BvQG/AfAB8QHwAb8BvwHBAfEB8gHxAcEBwQHDAfIB8wHyAcMBwwHgAfMB9AHzAeAB4AHGAfQB9QHGAckByQHhAfUB9gHiAcsBywHOAfYB9wH2Ac4BzgHQAfcB+AH3AdAB0AHjAfgB5AH4AeMB5AHSAfkB+gH5AdIB0gHWAfoB5QH6AdYB2wGfAfsB/AH7AZ8BnwGiAfwB/QH8AaIBogHmAf0B/gHoAdwB3AHdAf4B6QH+Ad0B6QGqAf8BqgHeAf8BAALeAa4BrgHqAQACAQIAAuoB6gHrAQECAgIBAusB6wHsAQICAwICAuwB7AHtAQMCBAIDAu0B7QHfAQQC7gEEAt8B7wHwAQUCBgIFAvAB8AHxAQYC8gEGAvEBBwL0AcYB9QEHAsYBCAL1AeEB4QHiAQgC9gEIAuIB9gH3AQkCCgL6AeUB5QHaAQoCCwIKAtoBDAL9AeYB5gHnAQwCDQIMAucB5wHoAQ0CDgINAugB6AH+AQ4CDwIOAv4B/gHpAQ8CEAIPAukB6QH/ARACEQIQAv8B/wHeARECEgIRAt4B3gEAAhICEwIDAgQCBALuARMCFAIFAgYCBgLyARQCFQIUAvIB8gHzARUC8wH0ARUCBwL1ARYCFwIWAvUB9QEIAhcCGAIXAggCCAL2ARgCCQIYAvYB9wH4ARkCGgIZAvgB+AHkARoCGwIaAuQB5AH5ARsCHAIbAvkB+QH6ARwCCgIcAvoB+wH8AR0C/AH9AR4CHwIMAg0CDQIOAh8CIAIfAg4CDwIgAg4CEgIAAiECIgIhAgACAAIBAiICIwIiAgECAQICAiMCJAIjAgICAgIDAiQCEwIkAgMCEwLuASUCJgIlAu4B7gHvASYC7wEFAiYCJwImAgUCBQIUAicCFAIVAigCKQIoAhUCFQL0ASkCKgIpAvQB9AEHAioCFgIqAgcCFwIYAisCLAIrAhgCGAIJAiwCLQIsAgkCCQL3AS0CGQItAvcBHAIKAi4CCwIuAgoCHQL8AS8C/AEeAi8CMAIeAv0B/QEMAjACMQIwAgwCDAIfAjECIAIPAjICMwIyAg8CDwIQAjMCNAIzAhACEAIRAjQCEQISAjQCNQISAiECIQIiAjUCKAInAhQCNgIoAikCNwI2AikCKQIqAjcCOAI3AioCKgIWAjgCOQI4AhYCFgIXAjkCKwI5AhcCLQIZAjoCOwI6AhkCGQIaAjsCPAI7AhoCGgIbAjwCPQI8AhsCGwIcAj0CLgI9AhwCLgILAj4CMAIvAh4CPwIfAiACIAIyAj8CNAISAkACQQJAAhICEgI1AkECQgJBAjUCNQIiAkICQwJCAiICIgIjAkMCRAJDAiMCIwIkAkQCRQJEAiQCJAITAkUCRgJFAhMCEwIlAkYCJgJGAiUCRwI5AisCKwIsAkcCSAJHAiwCLAItAkgCSQItAjoCOgI7AkkCSgJJAjsCOwI8AkoCHQIvAksCTAJLAi8CLwIwAkwCTQJMAjACTgJNAjACMAIxAk4CMQIfAk4CTwJOAh8CHwI/Ak8CUAJPAj8CPwIyAlACUQJQAjICMgIzAlECMwI0AlECUgJRAjQCNAJAAlICUwJSAkACQAJBAlMCVAJDAkQCRAJFAlQCVQJUAkUCRQJGAlUCVgJGAiYCJgInAlYCVwJWAicCJwIoAlcCWAJXAigCKAI2AlgCWQJYAjYCNgI3AlkCWgJZAjcCNwI4AloCOQJHAlsCXAJIAi0CLQJJAlwCXQJJAkoCSgI8Al0CXgJdAjwCPAI9Al4CXwJeAj0CPQIuAl8CYAJfAi4CYQJgAi4CLgI+AmECYgJNAk4CYwJiAk4CTgJPAmMCZAJjAk8CTwJQAmQCUAJRAmUCZgJlAlECUQJSAmYCQgJTAkECQgJDAmcCVAJnAkMCVQJGAmgCRgJWAmgCaQJaAjgCOAI5AmkCOQJbAmkCagJbAkcCRwJIAmoCXAJqAkgCXAJJAmsCXQJrAkkCSwJMAmwCTQJsAkwCZAJiAmMCbQJkAlACUAJlAm0CbgJtAmUCZQJmAm4CbwJuAmYCZgJSAm8CcAJvAlICUgJTAnACcQJwAlMCUwJCAnECcgJxAkICQgJnAnICcwJyAmcCZwJUAnMCdAJzAlQCVAJVAnQCdQJ0AlUCVQJoAnUCVgJ1AmgCdgJXAlgCWAJZAnYCdwJ2AlkCWQJaAncCeAJ3AloCWgJpAngCeQJ4AmkCaQJbAnkCagJ5AlsCegJqAlwCXAJrAnoCYAJeAl8CYAJhAnsCbAJNAnwCfQJ8Ak0CTQJiAn0CfgJ9AmICYgJkAn4CfwJ+AmQCZAJtAn8CbwJtAm4CdQJWAoACgQKAAlYCVgJXAoECdgKBAlcCdgJ3AoICeQJqAoMChAKDAmoCagJ6AoQChQJ6AmsCawJdAoUChgKFAl0CXQJeAoYChwKGAl4CXgJgAocCewKHAmACbAJ8AogCiQJ/Am0CbQJvAokCigJvAnACcAJxAooCiwKKAnECcQJyAosCjAKLAnICcgJzAowCjQKMAnMCcwJ0Ao0CjgKNAnQCdAJ1Ao4CgAKOAnUCgAKBAo8CkAKPAoECgQJ2ApACkQKQAnYCdgKCApECkgKRAoICggJ3ApICeAKSAncChAJ6ApMChQKTAnoClAKVAogCiAJ8ApQClgKUAnwCfAJ9ApYClwKWAn0CfQJ+ApcCfgJ/ApcCmAKXAn8CfwKJApgCmQKYAokCiQJvApkCigKZAm8CjgKAApoCgAKPApoCmwKSAngCeAJ5ApsCnAKbAnkCeQKDApwCnQKcAoMCgwKEAp0CkwKdAoQCkwKFAp4CnwKeAoUChQKGAp8CoAKfAoYChgKHAqAChwJ7AqACoQKgAnsCmAKZAqICowKiApkCmQKKAqMCpAKjAooCigKLAqQCpQKkAosCiwKMAqUCjQKlAowCjQKOAqYCmgKmAo4CpwKaAo8CjwKQAqcCqAKnApACkAKRAqgCqQKoApECkQKSAqkCmwKpApICqgKdApMCkwKeAqoCqwKUApYClgKXAqsCrAKrApcClwKYAqwCogKsApgCpAKlAq0CrgKtAqUCpQKNAq4CrwKuAo0CjQKmAq8CsAKoAqkCsQKwAqkCqQKbArECsgKxApsCmwKcArICswKyApwCnAKdArMCqgKzAp0CqgKeArQCtQK0Ap4CngKfArUCtgK1Ap8CnwKgArYCtwK2AqACoAKhArcClQKUArgClAKrArgCrAKiArkCogKjArkCpAK5AqMCugKvAqYCpgKaAroCmgKnAroCuwK6AqcCpwKoArsCvAK7AqgCqAKwArwCtAKzAqoCvQK4AqsCqwKsAr0CrAK5Ar0CvgK9ArkCuQKkAr4CvwK+AqQCwAK/AqQCpAKtAsACwQLAAq0CrQKuAsECrgKvAsECwgLBAq8CrwK6AsICuwLCAroCsQK8ArACswK0AsMCtAK1AsMCxALDArUCtQK2AsQCxQLEArYCtgK3AsUCxgLHArgCuAK9AsYCyALGAr0CvQK+AsgCvALCArsCewG8ArECsQKyAnsByQJ7AbICsgKzAskCswLDAskCxALJAsMCygLHAsYCxgLIAsoClgHKAsgCyAK+ApYBvgK/ApYBvwLAApYBkQGWAcACwALBApEBwQLCApEBfAGRAcICwgK8AnwBewF8AbwCdgF7AckCyQLEAnYBdAHEAsUCygKcAccCdAF2AcQClgGcAcoC2QHYAcsC2AHMAssC2AHVAcwC1QHNAswC1QHUAc0C1AHOAs0C1AHTAc4C0wHRAc4C0QHPAs4C0QHPAc8CzwHQAs8CzwHRAtACzwHNAdECzQHMAdECzAHSAtECzAHTAtICzAHKAdMCygHUAtMCygHIAdQCyAHVAtQCyAHHAdUCxwHWAtUCxwHFAdYCxQHEAdYCxAHXAtYCxAHYAtcCxAHCAdgCwgHZAtgCwgHAAdkCwAHaAtkC2gLbAtkC2wLcAtkCwAHdAtoCwAG+Ad0C3ALeAtkCvgHfAt0CvgHgAt8CvgHhAuACvgG7AeECuwHiAuECuwHjAuICuwHkAuMCuwHlAuQCuwG6AeUCugHmAuUCugHnAuYC6ALpAuoCugHrAucC6ALrAukCugHpAusCugG4AekCuAG2AekCtgHsAukCtgG0AewCtAHtAuwCtAGyAe0CsgHuAu0CsgGwAe4CsAHvAu4CsAGvAe8CrwHwAu8CrwGtAfACrQGsAfACrAHxAvACrAGrAfECqwGpAfECqQHyAvECqQHzAvICqQGnAfMCpwH0AvMCpwGmAfQCpgGjAfQCowH1AvQCowH2AvUCowGhAfYCoQH3AvYCoQGgAfcC9wLEAPgC9wKgAcQAoAG+AMQAoAHbAb4A2wG3AL4A2wH7AbcA+wGxALcA+wEdArEAHQKsALEAHQKoAKwAHQJLAqgASwKkAKgASwJsAqQAbAKgAKQAbAKIAqAAiAL5AqAAiAL6AvkC+QL7AqAAiAL8AvoC+wL9AqAAiAKVAvwC/QKcAKAAlQL+AvwC/QL/ApwA/wKaAJwAlQIAA/4C/wIBA5oAlQK4AgADuAICAwADuALHAgIDAQOXAJoAxwIDAwIDAQMEA5cABAOVAJcAxwKcAQMDBAOdAZUAxQAFA3sAwwB7AAUDBQMGA8MAwADDAAYDwgDAAAYDBgMHA8IABwMIA8IAwQDCAAgDCAP4AsEAxADBAPgCNQB1ADIACQMyAHUAdQB2AAkDCgMJA3YAdgB3AAoDdwB4AAoDCwMKA3gADAMLA3gAeAB5AAwDeQB6AAwDDQMMA3oAywINA3oAywJ6ANkBegB0ANkBdADaAdkBdABuANoBbgALAtoBbgBqAAsCagBlAAsCZQA+AgsCZQBhAD4CYQBhAj4CYQBdAGECXQB7AmECXQBYAHsCWAAOA3sCDgMPA3sCWAAQAw4DDwMRA3sCEQOhAnsCWAASAxADEQMTA6ECWABTABIDEwMUA6ECFAO3AqECUwAVAxIDFAMWA7cCUwBRABUDFgPFArcCFgMXA8UCUQAYAxUDUQAZAxgDFwN0AcUCUQByARkDUQBPAHIBGgMbAxwDGgMcAx0DGgMdAx4DHgMdAx8DHgMfAxIBEgEfAxQBHgMSARABFAEfAxcBGQEgAxsBGwEgAx0BHQEgAyEDIQMgAyIDHQEhAyMDHQEjAyQDIgMgAyUDHQEkAx8BHwEkAyYDHwEmAycDHwEnAyABIAEnAygDIAEoAykDIAEpAyIBIgEpAyQBJAEpAyUBJQEpAyoDKwMbAywDKwMcAxsDLQMuAy8DMAMxAzIDMQMzAzIDNAM1AzYDNwMwAzgDMAMyAzgDMgMzAzkDNQMtAzYDLQMvAzoDOAMyAzsDMwM8Az0DPAM0Az4DMgM5AzsDPQM8Az8DPAM+Az8DMwM9AzkDOwM5A0ADNAM2Az4DNwM4A0EDOQM9Az8DPgM2A0IDQQM4A0MDOAM7A0MDOQM/A0QDQAM5A0QDQwM7A0UDOgMvA0YDNgMtA0cDLQM6A0cDRQM7A0gDOwNAA0gDSQNBA0oDQQNDA0oDRAM/A0sDPwM+A0wDPgNCA0wDQgM2A0cDSANAA00DQANEA00DRANLA00DPwNMA0sDSgNDA04DQwNFA04DQgNHA0wDRwM6A08DOgNGA08DRQNIA04DTgNIA1ADSANNA1ADTQNLA1EDUANNA1EDSgNOA1IDUgNOA1MDSwNMA1QDUQNLA1QDTANHA1UDRwNPA1UDTgNQA1MDRgNWA1cDTwNGA1cDVANMA1UDUwNQA1gDVANVAyADVQNPA1kDUwNYAx0DWANQAx8DUANRAx8DUgNTAxwDUQNUAyADHwNRAxcBHANTAx0DUQMgAxkBMQNaAzMDWQMlA1UDJQMgA1UDGQEXAVEDHwMdA1gDUgMcAysDKwNbA1IDSgNSA1sDWwNcA0oDSQNKA1wDXANdA0kDQQNJA10DNwNBA10DXQNeAzcDNwNfAzADMANfA2ADMANgAzEDMQNgA1oDMwNaA2EDMwNhA2IDYgNhA2MDMwNiA2QDYwNhA2UDMwNkAzwDZQNhA2YDPANkA2cDZQNmA2gDaANmA2kDPANnA2oDaANpA2sDPANqAzQDawNpA2wDbANpA20DNANqA24DNANuAzUDbANtA28DNQNuA3ADNQNwAy0DbwNtA3EDbwNxA3IDLQNwAy4DcgNxA3MDcgNzA3QDLwMuA3UDLwN1A3YDdQMuA3cDLwN2A3gDdwMuA3kDdANzA3oDdwN5A3sDegNzA3wDfQM3A14DfQNfAzcDfgN/A4ADgQOCA4MDhAOFA4IDhAN8A4YDcwOGA3wDhwOAA38DhAOGA4gDiQN+A4oDiwOKA34DgAOLA34DjAOAA4cDjQOMA4cDhwN/A40DjgONA38DjwOOA38DfwOBA48DkAOPA4EDgQODA5ADkQOQA4MDkgORA4MDgwOCA5IDkwOSA4IDlAOTA4IDggOFA5QDlQOUA4UDhQOEA5UDlgOVA4QDlwOWA4QDhAOIA5cDmAOIA4YDmQOYA4YDhgNzA5kDcQOZA3MDmgOKA4sDmwOaA4sDiwOAA5sDnAObA4ADjAOcA4ADnQOXA4gDiAOYA50DmgOeA4oDnwOMA40DjQOOA58DoAOfA44DjgOPA6ADoQORA5IDogOhA5IDkgOTA6IDlAOiA5MDlAOVA6MDpAOVA5YDpQOkA5YDlgOXA6UDnQOlA5cDnQOYA6YDpwOmA5gDmAOZA6cDqAOnA5kDmQNxA6gDbQOoA3EDqQOqA54DngOaA6kDqwOaA5sDmwOcA6sDrAOrA5wDnAOMA6wDrQOsA4wDnwOtA4wDoAOPA64DrwOuA48DjwOQA68DsAOvA5ADkAORA7ADkQOhA7ADowOiA5QDowOVA7EDsgOxA5UDlQOkA7IDswOpA5oDmgOrA7MDtAOzA6sDtQO0A6sDqwOsA7UDtgO1A6wDrAOtA7YDtwOtA58DnwOgA7cDrgO3A6ADrwOwA7gDuQO4A7ADsAOhA7kDogOjA7oDuwO6A6MDowOxA7sDvAO7A7EDsQOyA7wDvQOyA6QDpAOlA70DvgO9A6UDpQOdA74DvwO+A50DnQOmA78DwAO/A6YDpgOnA8ADwQPAA6cDpwOoA8EDbQPBA6gDqQPCA6oDswO0A8MDxAPFA7cDtwOuA8QDxgPEA64DrgOvA8YDxwPGA68DrwO4A8cDyAO5A6EDoQOiA8gDyQPIA6IDogO6A8kDygPJA7oDugO7A8oDywO7A7wDzAPLA7wDvAOyA8wDvQPMA7IDvQO+A80DzgPNA74DvgO/A84DwAPOA78DwQNtA88DaQPPA20DwgOpA9ADswPQA6kDwwO0A9EDtQPRA7QDtQO2A9ID0wPSA7YDtgOtA9MD1APTA60DrQO3A9QDtwPFA9QD1QPHA7gDuAO5A9UD1gPVA7kDuQPIA9YDyQPWA8gDygO7A9cDuwPLA9cDywPMA9gD2QPYA8wDzAO9A9kD2gPZA70DzQPaA70DzQPOA9sD3APbA84DzgPAA9wD3QPcA8ADwAPBA90D3gPdA8EDwQPPA94D0APfA8ID0AOzA+AD4QPgA7MDswPDA+ED4gPhA8MDwwPRA+ID4wPiA9ED0QO1A+MD0gPjA7UD0wPUA+QD5QPUA8UDxQPEA+UDxgPlA8QDxwPVA+YD1gPmA9UD1gPJA+cD6APnA8kDyQPKA+gD6QPoA8oDygPXA+kD2APXA8sD6gPaA80DzQPbA+oD3APqA9sD3gPPA+sDZgPrA88DzwNpA2YD4gPgA+ED4gPjA+wD7QPjA9ID0gPTA+0D5APtA9MD5APUA+4D7wPuA9QD1APlA+8D8APvA+UD5QPGA/AD8QPwA8YD8gPxA8YDxgPHA/ID5gPyA8cD5gPWA/MD5wPzA9YD9APpA9cD1wPYA/QD2APZA/UD9gP1A9kD2QPaA/YD9wP2A9oD2gPqA/cD6gPcA/gD+QP4A9wD3APdA/kD+gP5A90D3QPeA/oD6wP6A94D6wNmA/sDYQP7A2YD3wPQA/wD/QP8A9AD0APgA/0D4APiA/4D/wP+A+ID4gPsA/8DAATsA+MD4wPtAwAE7QPkAwEE7gMBBOQD7gPvAwIEAwTyA+YD5gPzAwMEBAQDBPMD8wPnAwQEBQQEBOcD5wPoAwUEBgQFBOgD6APpAwYE9AMGBOkD9APYAwcE9QMHBNgD9gP3AwgECQQIBPcD9wPqAwkE+AMJBOoD+gPrAwoE+wMKBOsD/AP9AwsEDAQLBP0D/QPgAwwE/gMMBOAD/gP/Aw0E7AMNBP8DAATtAw4EAQQOBO0DAQTuAw8E7gMCBA8EEAQCBO8D7wPwAxAE8APxAxAEEQQFBAYEBgT0AxEEEgQRBPQD9AMHBBIEEwQHBPUD9QP2AxMECAQTBPYDCQT4AxQEFQQUBPgD+AP5AxUEFgQVBPkD+QP6AxYECgQWBPoDCgT7AxcEGAQXBPsD+wNhAxgEWgMYBGED/AMLBBkEGgQZBAsEDAQaBAsEGwQMBP4D/gMNBBsEHAQNBOwD7AMABBwEHQQABA4EDgQBBB0EHgQdBAEEAQQPBB4EHwQeBA8EDwQCBB8EIAQfBAIEAgQQBCAEIQQgBBAEIgQhBBAEEATxAyIEIwQiBPED8QPyAyMEJAQjBPID8gMDBCQEJQQkBAMEAwQEBCUEJgQlBAQEJwQmBAQEBAQFBCcEKAQnBAUEKQQoBAUEBQQRBCkEKgQpBBEEEQQSBCoEKwQSBAcEBwQTBCsELAQrBBMEEwQIBCwELQQsBAgECAQJBC0ELgQtBAkECQQUBC4ELwQWBAoECgQXBC8EGgQMBDAEMQQwBAwEDAQbBDEEMgQxBBsEGwQNBDIEDQQcBDIEMwQcBAAEAAQdBDMEHgQfBDQEIAQ0BB8ENQQqBBIEEgQrBDUENgQ1BCsELAQ2BCsEFQQuBBQEFQQWBDcEOAQ3BBYEFgQvBDgEGAQvBBcEGARaA2ADOQQ6BBkEGQQaBDkEOwQ5BBoEGgQwBDsEMgQcBDwEHAQzBDwEHgQ0BD0EPgQ9BDQENAQgBD4EPwQ+BCAEIAQhBD8EIgQ/BCEEIgQjBEAEQQRABCMEIwQkBEEEQgRBBCQEJAQlBEIEQwRCBCUEJQQmBEMEJwRDBCYERAQoBCkEKQQqBEQERQREBCoEKgQ1BEUERgRFBDUENQQ2BEYERwQ2BCwELAQtBEcESARHBC0ELgRIBC0ESQQuBBUEFQQ3BEkESgQ4BC8ELwQYBEoEGARgA0oESwQwBDEEMQQyBEsETARLBDIEMgQ8BEwETQRMBDwEPAQzBE0ETgRNBDMEMwQdBE4ETwROBB0EHQQeBE8EHgQ9BE8EPgQ/BFAEUQQ/BCIEIgRABFEEUgRDBCcEJwQoBFIEUwRSBCgEKAREBFMEVARTBEQERARFBFQEVQRIBC4EVgRVBC4ELgRJBFYEVwRWBEkESQQ3BFcEWARXBDcENwQ4BFgEWQRYBDgEOARKBFkEWgRZBEoESgRgA1oEOgQ5BFsEXARbBDkEOQQ7BFwEXQRcBDsEOwQwBF0EXgRdBDAEMARLBF4EXwRLBEwETQRfBEwEYARPBD0EPQQ+BGAEUARgBD4EYQRQBD8EYgRhBD8EPwRRBGIEYwRRBEAEQARBBGMEQQRCBGMEZARjBEIEQgRDBGQEZQRkBEMEQwRSBGUEZgRlBFIEZwRmBFIEUgRTBGcEVARFBGgERQRGBGgEaQRoBEYERgQ2BGkEagRpBDYENgRHBGoEawRqBEcERwRIBGsEVQRrBEgEbARVBFYEbQRsBFYEVgRXBG0EWgRgA24EXwNuBGADXwN9A24EbgR9A28EbgRvBHAEbgRwBFoEWgRwBHEEWgRxBFkEWQRxBHIEWQRyBFgEWARyBHMEWARzBFcEVwRzBG0EbQRzBHQEbQR0BGwEbAR0BFUEVQR0BHUEVQR1BHYEVQR2BGsEawR2BHcEawR3BGoEagR3BHgEagR4BGkEaQR4BHkEaQR5BGgEaAR5BHoEaAR6BFQEVAR6BFMEUwR6BHsEewR6BHwEUwR7BH0EUwR9BH4EfAR6BH8EfwR6BIAEUwR+BIEEUwSBBGcEZwSBBIIEZwSCBGYEZgSCBIMEhASFBIYEgwSEBIYEZgSDBIYEhgSFBIcEZgSGBIgEhwSFBIkEhwSJBIoEZgSIBGUEZQSIBIsEigSJBIwEZQSLBI0EZQSNBI4EZQSOBI8EZQSPBGQEZASPBJAEZASQBJEEZASRBGMEYwSRBJIEkwSUBJUEYwSSBJYElQSUBJcEYwSWBJgElQSXBJkEmASZBJoEmQSXBJoEYwSYBJoEmgSXBJsEmwSXBJwEYwSaBFEEUQSaBJ0EUQSdBJ4EnwSgBKEEUQSeBKIEoQSgBKMEoQSjBKQEpQRiBKIEpASjBKUEYgRRBKIEpQSjBGIEYgSjBGEEYQSjBKYEYQSmBFAEUASmBKcEUASnBKgEUASoBGAEYASoBKkEYASpBKoEYASqBE8ETwSqBKsETwSrBE4ETgSrBKwETgSsBE0ETQSsBK0ETQStBF8EXwStBK4EXwSuBEsESwSuBF4EXgSuBK8EXgSvBLAEXgSwBF0EXQSwBLEEXQSxBFwEXASxBLIEXASyBLMEXASzBFsEWwS0BLUEWwS1BDoEOgS1BLYEOgS2BBkEGQS2BLcEGQS3BPwD/AO4BLkEuQS4BLoE/AO5BLsE/AO7BN8DugS4BLwE3wO7BL0EvAS4BL4E3wO9BMIDwgO9BL8EvgTABMEEwgO/BKoDwQTABMIEqgO/BMMEwQTCBMQEqgPDBMUEqgPFBJ4DxATCBMYEngPFBMcExATGBMgEngPHBIoDyATGBMkEigPHBIkDyATJBMoEygTJBMsEywTJBMwEiQPNBH4DzATJBM4EygTLBM8EzATOBNAEfgPNBNEEygTPBNIE0gTPBNMEswTUBLQEswS0BFsE1QTWBNcE1wTYBNkE2QTYBNoE2wTGANwE3ATdBN4E2QTaBNcE2wTcBN4E3wTgBOEE4gThBOAE1QTXBOME4wTXBOQE1wTaBOQE2gTbBOUE2gTlBOYE5ATaBOcE2gTmBOcE3QTiBOgE4gTgBOgE3gTdBOkE5QTbBOoE2wTeBOoE6QTdBOgE3gTpBOoE5wTmBOsE4wTkBOwE7ATkBOcE5gTlBOsE5wTrBO0E4ATfBO4E6ATgBO4E7QTrBO8E7ATnBO0E6wTlBO8E7wTlBPAE5QTqBPAE6gTpBPEE6ATuBPIE3wTzBO4E7ATtBPQE8ATqBPUE6gTxBPUE6QToBPIE8wT2BM4E7QTvBPQE7wTwBPcE8QTpBPgE6QTyBPgE7AT0BPkE9ATvBPcE9AT3BPoE9wTwBPsE8AT1BPsE8gTuBMYE9QTxBPgE7gTzBMkE8wTOBMkE+QT0BPwE9AT6BPwE8gTGBP0ExgTuBMkE+QT8BP4E+ATyBP0E+gT3BLcE9wT7BLcE/AT6BLYE+gS3BLYE+wT1BLgE9QT4BLgE/gT8BLUEtQT8BLYE/gS1BLQEuAT4BMAE+AT9BMAE+wS4BLcE/QTGBMIEwAT9BMIEtwS4BPwDuATABL4E1gTYBNcE2gTHANsExwDGANsExgDzANwE3ATxAN0E1QTjBP8EAAX/BOME4wTsBAAFAQUABewE7AT5BAEFAgUBBfkEAwUCBfkE+QT+BAMF1AQDBf4E/gS0BNQE2AQEBdoE2gQEBcsA2gTLAMoA2gTKAMcA3ATzAPEA3QTxAAUFBQXxAAYFBgXxAAcF3QQFBeIEBwXxAO8ABwXvAAgFCAXvAAkFCQXvAO0ACQXtAOoACQXqAAoFCgXqAAsFCwXqAAwF/wQNBdYE/wTWBNUEeAMOBS8DeQMPBXsDDwUQBXsDDgURBS8DDwUSBRAFfAOEAxMFEgUUBRAFFAUVBRAFEQUWBS8DhAMXBRMFFAUYBRUFhAMYBRcFhAMVBRgFFgUZBS8DGQUaBS8DhAMbBRUFhAMcBRsFhAMdBRwFHAUeBRsFHgUfBRsFIAUhBRoFhAMiBR0FHgUjBR8FhAMkBSIFIwUlBR8FJQUmBR8FIQUnBRoFJwUoBRoFJQUpBSYFhAMqBSQFJQUrBSkFKwUsBSkFKQUsBSgFhAMtBSoFLAUuBSgFKAUuBRoFhAOCAy0FggMvBS0FLgUwBRoFggMxBS8FggMyBTEFMAUzBRoFggM0BTIFMwU1BRoFggM2BTQFggM3BTYFNgU3BTgFggM5BTcFNwU6BTgFggM7BTkFOgU8BTgFggM9BTsFPAU+BTgFggM/BT0FPgVABTgFQAVBBTgFQgWBA0EFQQWBAzgFOAWBAzUFNQWBAxoFQwWBA0IFRAWBA0MFPwWBA0QFggOBAz8FgQNFBRoFGQUgBRoFGgVGBS8DGgVHBUYFGgVIBUcFRgVJBS8DGgVKBUgFSQVLBS8DGgVMBUoFSwVNBS8DGgVFBUwFRQVOBU8FTwVOBVAFUAVOBU0FTQVOBS8DfwN+A4EDfgNRBYEDfgNSBVEFfgPRBFIFgQNTBUUFgQNUBVMFgQNVBVQFUwVWBUUFVgVXBUUFgQNYBVUFVwVZBUUFgQNaBVgFWQVbBUUFgQNcBVoFWwVdBUUFXQVeBUUFgQNfBVwFXgVgBUUFYAVhBUUFYQViBUUFYgVjBUUFYQVkBWIFYwVlBUUFYQVmBWQFZgVnBWQFZQVoBUUFZgVpBWcFaQVqBWcFaQVrBWoFaAVsBUUFawVtBWoFbgVtBWsFbAVvBUUFbgVwBW0FcQVwBW4FbwVyBUUFcQVzBXAFdAVzBXEFdQVzBXQFdgVzBXUFXwVzBXYFgQNzBV8FgQN3BXMFcwV4BXAFgQNRBXcFeAV5BXAFeQV6BXAFcgV7BUUFeQV8BXoFeQXSBHwF0gTTBHwFfQXOBHsFewXOBEUFfQXQBM4ERQX2BE4FRQXOBPYELwNWA0YDLwN+BVYDLwN/BX4FLwOABX8FLwOBBYAFggUlAYMFgwUlASoDhAUlAYIFhAUoASUBhAUGASgBhAVOBQYBhQVOBYQFgQVOBYUFLwNOBYEFTgXiAAYBTgXkAOIATgXmAOQATgXoAOYATgXqAOgATgWGBeoATgWHBYYFTgWIBYcFhgWJBeoAiQUMBeoATgWKBYgFTgWLBYoFTgWMBYsFTgWNBYwFTgX2BI0FywTMBI4FzASPBY4FzASQBY8FzATQBJAF0ASRBZAF0AR9BZEFfQWSBZEFfQV7BZIFewWTBZIFewWUBZMFewVyBZQFcgWVBZQFcgVvBZUFbwWWBZUFbwVsBZYFbAWXBZYFbAVoBZcFaAWYBZcFaAVlBZgFZQWZBZgFZQVjBZkFYwWaBZkFYwViBZoFYgWbBZoFYgVkBZsFZAWcBZsFZAVnBZwFZwWdBZwFZwVqBZ0FagWeBZ0FagVtBZ4FbQWfBZ4FbQVwBZ8FcAWgBZ8FcAV6BaAFegWhBaAFegV8BaEFfAWiBaEFfAXTBKIF0wSjBaIF0wTPBKMFzwSOBaMFzwTLBI4FKQUoBaQFKAWlBaQFKAUnBaUFJwWmBaUFJwUhBaYFIQWnBaYFIQUgBacFIAWoBacFIAWpBagFIAUZBakFGQUWBakFFgWqBakFFgURBaoFEQWrBaoFEQUOBasFDgWsBasFDgV4A6wFeAOtBawFeAN2A60FdgN1A60FdQOuBa0FdQOvBa4FdQN3A68FdwOwBa8FdwOxBbAFdwN7A7EFewOyBbEFewMQBbIFEAWzBbIFEAUVBbMFFQW0BbMFFQW1BbQFFQUbBbUFGwW2BbUFGwW3BbYFGwUfBbcFHwW4BbcFHwUmBbgFJgW5BbgFJgUpBbkFKQWkBbkF4gQFBboFBQW7BboFBQUGBbsFBgW8BbsFBgUHBbwFBwW9BbwFBwUIBb0FCAW+Bb0FCAUJBb4FCQW/Bb4FCQUKBb8FCgXABb8FCgULBcAFCwUMBcAFDAXBBcAFDAWJBcEFiQXCBcEFiQWGBcIFhgXDBcIFhgWHBcMFhwXEBcMFhwWIBcQFiAXFBcQFiAWKBcUFigWLBcUFiwXGBcUFiwWMBcYFjAXHBcYFjAWNBccFjQXIBccFjQX2BMgF9gTJBcgF9gTzBMkF8wTKBckF8wTfBMoF3wTLBcoF3wTMBcsF3wThBMwF4QTiBMwF4gS6BcwFggXNBc4FggWDBc0FgwXPBc0FgwUqA88FKgPQBc8FKgMpA9AFKQPRBdAFKQPSBdEFKQMoA9IFKAMnA9IFJwPTBdIFJwMmA9MFJgPUBdMFJgMkA9QFJAPVBdQFJAMjA9UFIwMhA9UFIQPWBdUFIQMiA9YFIgPXBdYFIgMlA9cFJQPYBdcFJQPZBdgFJQNZA9kFWQPaBdkFWQNPA9oFTwPbBdoFTwNXA9sFVwNWA9sFVgPcBdsFVgN+BdwFfgXdBdwFfgV/Bd0FfwXeBd0FfwWABd4FgAXfBd4FgAWBBd8FgQXgBd8FgQWFBeAFhQXhBeAFhQWEBeEFhAXOBeEFhAWCBc4F9gDiBeMF9gDjBeQF5AXjBeUF5AXlBRsDGwPlBSwD9gDmBfkA+QDnBfoA5gXnBfkA5wX+APoA5AXoBfYA9gDoBeYF5wXpBf4A6AXqBeYF5gXqBecF6gXpBecF5AUbA+gF6AUbA+oF6QUQAf4AGwMeA+oF6gUeA+kF6QUeAxABGwMaAx4D4gX2AOsF6wX2AOwF4gXrBe0F7AX2AO4F4gXtBe8F7gX2APAF4gXvBfEF8AX2APIF4gXxBfMF8gX2APQF4gXzBfUF9gX3BfgF+QX2BfgF9QX5BfgF4gX1BfgF+AX3BfUA9wX6BfUA+gX7BfUA+wX0BfUA9AX2APUA1gQNBfwF/AUNBf0F/AX9Bf4F/gX9Bf8F/gX/BQAGAAb/BfgFAAb4BfUAzgDLAAQF1gQBBtgE/AUBBtYEAQYCBgQF/AX+BQEG/gUCBgEGAgYDBgQFBAUDBs4AzgADBs8AAAb3AP4F/gX3AAIGAgb4AAMG+ADPAAMG9wD4AAIGAAb1APcA+AD7AM8AzwD7ANIABAXYBAEGGAUEBgUGGAUUBQQGFAUGBgQGFAUSBQYGEgUHBgYGEgUPBQcGDwV5AwcGeQMIBgcGeQMuAwgGLgMJBggGLgMKBgkGLgNwAwoGcAMLBgoGcANuAwsGbgMMBgsGbgNqAwwGagMNBgwGagNnAw0GZwMOBg0GZwNkAw4GZAMPBg4GZANiAw8GYgMQBg8GYgNjAxAGYwNlAxAGZQMRBhAGZQNoAxEGaAMSBhEGaANrAxIGawMTBhIGawNsAxMGbAMUBhMGbANvAxQGbwMVBhQGbwNyAxUGcgMWBhUGcgN0AxYGdAN6AxYGegMXBhYGegN8AxcGfAMYBhcGfAMTBRgGEwUZBhgGEwUXBRkGFwUFBhkGFwUYBQUGuQS6BBoGugQbBhoGugS8BBsGvAQcBhsGvAS+BBwGvgQdBhwGvgTBBB0GwQQeBh0GwQTEBB4GxAQfBh4GxATIBB8GyAQgBh8GyATKBCAGygQhBiAGygTSBCEG0gQiBiEG0gR5BSIGeQUjBiIGeQV4BSMGeAUkBiMGeAVzBSQGcwUlBiQGcwV3BSUGdwUmBiUGdwUnBiYGdwVRBScGUQUoBicGUQVSBSgGUgUpBigGUgXRBCkG0QTNBCkGzQQqBikGzQSJAyoGiQMrBioGiQPHBCsGxwTFBCsGxQTDBCsGwwQsBisGwwS/BCwGvwQtBiwGvwS9BC0GvQQuBi0GvQS7BC4GuwQvBi4GuwS5BC8GuQQaBi8GrwWtBa4FrwWwBa0FsAWxBa0FsQWsBa0FsQWyBawFsgUwBqwFsgUxBjAGMAYyBqwFMgYzBqwFsgWzBTEGMwarBawFswU0BjEGMwY1BqsFswU2BjQGswW0BTYGNQaqBasFNQY3BqoFtAW1BTYGtQU4BjYGNwY5BqoFOQapBaoFtQU6BjgGtQW2BToGOQY7BqkFtgW3BToGOwaoBakFtwU8BjoGtwU9BjwGOwY+BqgFPgY/BqgFPQa3BT8GtwWnBT8GPwanBagFtwW4BacFuAWmBacFuAW5BaYFuQWlBaYFuQWkBaUFmwWZBZoFmwWcBZkFnAWdBZkFnQWYBZkFnQVABpgFnQVBBkAGQAZCBpgFQgZDBpgFnQWeBUEGQwaXBZgFngVEBkEGQwZFBpcFRQaWBZcFngVGBkQGngWfBUYGRQZHBpYFnwWgBUYGRwaVBZYFoAVIBkYGRwZJBpUFoAVKBkgGoAWhBUoGSQaUBZUFSQZLBpQFoQWiBUoGSwaTBZQFogVMBkoGogVNBkwGSwZOBpMFTgZPBpMFTQaiBU8GogWSBU8GTwaSBZMFogWjBZIFowWRBZIFowWQBZEFowWOBZAFjgWPBZAF2QXXBdgF2QXaBdcF2gXbBdcF2wXWBdcF2wXVBdYF2wVQBtUFUAZRBtUFUQZSBtUF2wVTBlAG2wXcBVMGUgbUBdUF3AVUBlMGUgZVBtQF3AVWBlQGVQZXBtQF3AXdBVYGVwbTBdQF3QVYBlYGVwZZBtMFWQbSBdMF3QVaBlgGWQZbBtIF3QXeBVoG3gVcBloGWwZdBtIF3gXfBVwGXQbRBdIFXQZeBtEF3wVfBlwGXgZgBtEFXwbfBWAG3wXQBWAGYAbQBdEF3wXgBdAF4AXhBdAF4QXPBdAF4QXOBc8FzgXNBc8FxAXCBcMFxAXFBcIFxQXBBcIFxQXABcEFxQVhBsAFxQViBmEGYQZjBsAFxQXGBWIGxgVkBmIGYwZlBsAFZQa/BcAFxgVmBmQGZQZnBr8FxgXHBWYGZwa+Bb8FxwVoBmYGZwZpBr4FaQZqBr4FxwXIBWgGyAVrBmgGagZsBr4FyAXJBWsGbAa9Bb4FyQVtBmsGbAZuBr0FyQVvBm0GyQXKBW8GygW8BW8Gbwa8BW4Gbga8Bb0FygXLBbwFywW7BbwFywXMBbsFzAW6BbsFcAZxBjYFNAU2BXEGcQZyBjQFMgU0BXIGcgZzBjIFMQUyBXMGcwZ0BjEFLwUxBXQGdAZ1Bi8FLQUvBXUGdQZ2Bi0FdgZ3Bi0FKgUtBXcGdwZ4BioFJAUqBXgGeAZ5BiQFIgUkBXkGHQUiBXkGeQZ6Bh0FegZ7Bh0FHAUdBXsGHgUcBXsGewZ8Bh4FIwUeBXwGfAZ9BiMFJQUjBX0GfQZ+BiUFKwUlBX4GLAUrBX4GfgZ/BiwFLgUsBX8GfwaABi4FMAUuBYAGgAaBBjAFgQaCBjAFMwUwBYIGggaDBjMFNQUzBYMGOAU1BYMGgwZwBjgFNgU4BXAGhAaFBmsFbgVrBYUGcQVuBYUGhQaGBnEFdAVxBYYGdQV0BYYGhgaHBnUFdgV1BYcGhwaIBnYFXwV2BYgGiAaJBl8FXAVfBYkGiQaKBlwFigaLBlwFWgVcBYsGiwaMBloFWAVaBYwGjAaNBlgFVQVYBY0GjQaOBlUFVAVVBY4GjgaPBlQFUwVUBY8GjwaQBlMFVgVTBZAGVwVWBZAGkAaRBlcFWQVXBZEGkQaSBlkFWwVZBZIGkgaTBlsFXQVbBZMGkwaUBl0FXgVdBZQGlAaVBl4FYAVeBZUGlQaWBmAFYQVgBZYGlgaXBmEFZgVhBZcGlwaYBmYFmAaZBmYFaQVmBZkGmQaEBmkFawVpBYQGegZ5BnsGeQZ8BnsGeQZ4BnwGeAZ9BnwGeAaaBn0GeAabBpoGmgacBn0GnAadBn0GeAZ3BpsGnQZ+Bn0GdwaeBpsGnQafBn4GdwagBp4GdwZ2BqAGnwZ/Bn4GnwahBn8GdgZ1BqAGdQaiBqAGoQajBn8GowaABn8GdQakBqIGdQZ0BqQGowalBoAGdAZzBqQGpQaBBoAGcwamBqQGcwanBqYGpQaoBoEGqAapBoEGpwZzBqkGcwaCBqkGqQaCBoEGcwZyBoIGcgaDBoIGcgZxBoMGcQZwBoMGjgaNBo8GjQaQBo8GjQaMBpAGjAaRBpAGjAaqBpEGjAarBqoGqgasBpEGrAatBpEGjAaLBqsGrQaSBpEGiwauBqsGrQavBpIGiwawBq4GiwaKBrAGrwaTBpIGrwaxBpMGigaJBrAGsQaUBpMGiQayBrAGsQazBpQGiQa0BrIGswa1BpQGiQaIBrQGtQaVBpQGiAaHBrQGtQaWBpUGhwa2BrQGtQa3BpYGhwa4BrYGtwa5BpYGhwaXBrgGuAaXBrkGuQaXBpYGhwaGBpcGhgaYBpcGhgaFBpgGhQaZBpgGhQaEBpkGhASDBLoGhAS6BrsGugaDBLwGvAaDBL0GhAS7Br4GvAa9Br8Gvwa9BsAGwAa9BsEGwAbBBsIGwgbBBsMGwgbDBsQGwgbEBsUGxQbEBsYGxgbEBscGxgbHBsgGyAbHBskGyQbHBsoGyQbKBssGywbKBswGzQbMBpoEzAbKBpoEzQaaBJsEzgbNBpsEzwbOBpsE0AZ8BH8E0AbRBnwE0QZ7BHwE0QbSBnsE0gbTBnsE0wZ9BHsE0wbUBn0E1AZ+BH0E1AaBBH4E1AbVBoEE1QbWBoEE1gaCBIEE1gbXBoIE1waDBIIE1wa9BoME1wbYBr0G2AbZBr0G2QbBBr0G2QbaBsEG2QbbBtoG2gbcBsEG2QbdBtsG3AbeBsEG2QbfBt0G3gbDBsEG3gbgBsMG3wbhBt0G4AbEBsMG4QbiBt0G4AbjBsQG4QbkBuIG4wblBsQG4QbmBuQG4QbnBuYG5QbHBsQG5QboBscG5wboBuYG6AbnBscG5wbpBscG6QbKBscG6QbqBsoG6gaaBMoG6gbrBpoE6wadBJoE6wbsBp0E7AbtBp0E7QaeBJ0E7QbuBp4E7gaiBJ4E7gbvBqIE7walBKIE7wbwBqUE8AakBKUE8AahBKQE8AbxBqEE8QafBKEEQgVBBY4BQQVABY4BjQGOAUAFigGNAUAFQAU+BYoBhgGKAT4FPgU8BYYBggGGATwFPAU6BYIBfwGCAToFOgU3BX8BNwU5BX8BgQF/ATkFOQU7BYEBhAGBATsFOwU9BYQBhwGEAT0FPQU/BYcBiwGHAT8FPwVEBYsBkwGLAUQFRAVDBZMBkgGTAUMFQwVCBZIBjgGSAUIF6AbyBuYG5gbyBvMG5gbzBvQG5gb0BuQG5Ab0BvUG5Ab1BuIG4gb1BvYG4gb2Bt0G3Qb2BvcG3Qb3BvgG3Qb4BtsG2wb4BvkG2wb5BtoG2gb5BvoG2gb6BtwG3Ab6Bt4G3gb6BvsG3gb7BuAG4Ab7BvwG4Ab8BuMG4wb8Bv0G4wb9BuUG5Qb9Bv4G5Qb+BvIG5QbyBugG8wbyBvQG9AbyBv4G9Ab+BvUG9Qb+Bv0G9Qb9BvYG9gb9BvwG9gb8BvcG9wb8BvsG9wb7BvgG+Ab7BvoG+Ab6BvkG8QXvBQgABQAIAO8F7wXtBQUAAQAFAO0F7QXrBQEA6wUDAAEA6wXsBQMACQAHAPIF8AXyBQcABwAGAPAF7gXwBQYABgAEAO4F7AXuBQQABAADAOwFCQD0BQsACQDyBfQFEwALAPQF9AX7BRMAEgATAPsF+wX6BRIA+gX3BRIADgASAPcF9gUMAA4A9gUOAPcF9QXzBQoACgAQAPUF+QX1BRAAEAAPAPkF9gX5BQ8ADwAMAPYFCAAKAPMFCADzBfEFlAGQAU8FTwVQBZQBlQGUAVAFUAVNBZUBiQGVAU0FTQVLBYkBgwGJAUsFSwVJBYMBfgGDAUkFSQVGBX4BfQF+AUYFRgVHBX0BRwVIBX0BgAF9AUgFSAVKBYABhQGAAUoFSgVMBYUBiAGFAUwFjAGIAUwFTAVFBYwBjwGMAUUFRQVPBY8BkAGPAU8F/wYsAC4A/wYuAAAHAAcuAAEHAQcuADEAAQcxAAIHAgcxAJ4BAgeeAQMHAweeAVAAAwdQAAQHBAdQAE4ABAdOAAUHBQdOAEwABQdMAAYHBgdMAAcHBwdMAEoABwdKAAgHCAdKAEkACAdJAEcACAdHAAkHCQdHAEUACQdFAAoHCgdFAAsHCwdFAEMACwdDAAwHDAdDAEQADAdEAGkBDAdpAQ0HDQdpAWgBDQdoAQ4HDgdoAWcBDgdnAQ8HDwdnASIADwciABAHEAciACUAEAclABEHEQclACgAEQcoABIHEgcoACoAEgcqABMHEwcqACwAEwcsAP8GFAcVBxYHFQcXBxYHGAcWBxcHGQcYBxcHFwcaBxkHGwcZBxoHGgccBxsHHAcdBxsHHgcbBx0HHQcfBx4HIAceBx8HIQcgBx8HHwciByEHIwchByIHIgckByMHJQcjByQHJAcmByUHJwclByYHJgcoBycHKQcnBygHKAcqBykHKwcpByoHLAcrByoHKgctBywHLgcsBy0HLQcvBy4HMAcuBy8HLwcxBzAHMgcwBzEHMQczBzIHMwcUBzIHNAcyBxQHFgc0BxQHCQcKBwsHCQcLBwgHCAcLBwwHCAcMBwcHBwcMBw0HBwcNByUHJQcNByMHBwclBycHBwcnBwYHIwcNBw4HBgcnBykHIwcOByEHBgcpBwUHBQcpBysHIQcOByAHBQcrBywHIAcOBx4HHgcOBw8HBQcsBy4HBQcuBwQHHgcPBxsHBAcuBzAHGwcPBxkHBAcwBwMHGQcPBxAHAwcwBzIHGQcQBxgHAwcyBzQHGAcQBxYHAwc0BxYHFgcQBwIHAwcWBwIHAgcQBxEHAgcRBwEHAQcRBxIHAQcSBwAHAAcSBxMHAAcTB/8GNQeMAI4ANQeOADYHNgeOAI8ANgePADcHNwePAJEANweRADgHOAeRAJMAOAeTADkHOQeTAJQAOQeUADoHOgeUADAAOgcwADsHOwcwADwHPAcwAC8APAcvAD0HPQcvAC0APQctAD4HPgctACsAPgcrAD8HPwcrACkAPwcpAEAHQAcpACcAQAcnAEEHQQcnACYAQQcmAEIHQgcmACQAQgckAEMHQwckACMAQwcjAEQHRAcjAHEBRAdxAUUHRQdxAXABRQdwAUYHRgdwAYsARgeLAEcHRweLAEgHSAeLAIwASAeMADUHSQdKB0sHTAdLB0oHSgdNB0wHTgdMB00HTQdPB04HUAdOB08HTwdRB1AHUgdQB1EHUwdSB1EHUQdUB1MHVQdTB1QHVAdWB1UHVgdXB1UHWAdVB1cHVwdZB1gHWgdYB1kHWwdaB1kHWQdcB1sHXQdbB1wHXAdeB10HXwddB14HXgdgB18HYQdfB2AHYAdiB2EHYwdhB2IHYgdkB2MHZQdjB2QHZAdmB2UHZwdlB2YHZgdJB2cHSwdnB0kHPgc/Bz0HPQc/B0AHPQdABzwHPAdABzsHOwdAB0EHOwdBB1oHWgdBB1gHOwdaB1sHOwdbBzoHWAdBB0IHWAdCB1UHOgdbB10HVQdCB0MHVQdDB1MHOgddB18HOgdfB2EHUwdDB1IHOgdhBzkHUgdDB0QHUgdEB1AHOQdhB2MHOQdjB2UHUAdEB04HOQdlBzgHTgdEB0UHOAdlB2cHTgdFB0wHTAdFB0sHOAdnB0sHSwdFBzcHOAdLBzcHNwdFB0YHNwdGBzYHNgdGB0cHNgdHBzUHNQdHB0gHaAd6AWkHaQd6AXkBaQd5AWoHagd5AXcBagd3AWsHawd3AXUBawd1AXQBawd0AWwHbAd0ARcDbAcXA20HbQcXAxYDbQcWA24HbgcWAxQDbgcUA28HbwcUAxMDbwcTAxEDbwcRA3AHcAcRAw8DcAcPA3EHcQcPAw4DcQcOA3IHcgcOAxADcgcQA3MHcwcQAxIDcwcSA3QHdAcSA3UHdQcSAxUDdQcVAxgDdQcYA3YHdgcYAxkDdgcZA3cHdwcZA3IBdwdyAXMBdwdzAXgHeAdzAXgBeAd4AXkHeQd4AXoBeQd6AWgHegd7B3wHewd9B3wHfgd8B30HfQd/B34HgAd+B38HgQeAB38HfweCB4EHggeDB4EHhAeBB4MHgweFB4QHhgeEB4UHhweGB4UHhQeIB4cHiQeHB4gHiAeKB4kHiweJB4oHigeMB4sHjQeLB4wHjAeOB40HjweNB44HjgeQB48HkQePB5AHkAeSB5EHkweRB5IHkgeUB5MHlQeTB5QHlAeWB5UHlweVB5YHlgd6B5cHmAeXB3oHfAeYB3oHcQdyB3AHcAdyB3MHcAdzB28HbwdzB3QHbwd0B4sHiwd0B4kHbweLB40HbweNB24HiQd0B3UHiQd1B4cHbgeNB48Hhwd1B4YHbgePB5EHhgd1B4QHbgeRB20HhAd1B3YHbQeRB5MHhAd2B4EHbQeTB5UHbQeVB2wHgQd2B4AHgAd2B3cHbAeVB5cHgAd3B34HbAeXB5gHfgd3B3wHbAeYB2sHaweYB3wHfAd3B2sHawd3B2oHagd3B3gHagd4B2kHaQd4B3kHaQd5B2gHmQf5AvoCmQf6ApoHmgf6AvwCmgf8ApsHmwf8ApwHnAf8Av4CnAf+Ap0HnQf+AgADnQcAA54HngcAAwIDngcCA58HnwcCAwMDnwcDA6AHoAcDA5wBoAecAaEHoQecAZoBoQeaAaIHogeaAaMHoweaAZgBoweYAaQHpAeYAZcBpAeXAaUHpQeXAZkBpQeZAaYHpgeZAZsBpgebAacHpwebAZ0BpwedAagHqAedAQQDqAcEA6kHqQcEAwEDqQcBA/8CqQf/AqoHqgf/Av0Cqgf9AqsHqwf9AvsCqwf7AqwHrAf7AvkCrAf5ApkHrQeuB68HrgewB68HsQevB7AHsgexB7AHsAezB7IHtAeyB7MHswe1B7QHtge0B7UHtwe2B7UHtQe4B7cHuAe5B7cHuge3B7kHuQe7B7oHvAe6B7sHuwe9B7wHvge8B70HvQe/B74HwAe+B78HvwfBB8AHwgfAB8EHwQfDB8IHxAfCB8MHwwfFB8QHxgfEB8UHxQfHB8YHyAfGB8cHxwfJB8gHygfIB8kHyQfLB8oHywetB8oHzAfKB60HrwfMB60HowekB6UHowelB6IHogelB6YHogemB6EHoQemB6cHoQenB74HoQe+B8AHvgenB7wHoQfAB6AHvAenB6gHoAfAB8IHvAeoB7oHoAfCB8QHugeoB7cHoAfEB58HnwfEB8YHtweoB6kHtwepB7YHnwfGB8gHtgepB7QHnwfIB54HngfIB8oHtAepB7IHsgepB7EHngfKB8wHsQepB68HngfMB50HrwepB6oHnQfMB68HrweqB5wHnQevB5wHnAeqB6sHnAerB5sHmwerB5oHmgerB6wHmgesB5kHzQfOBz8GPwY+Bs0HPgY7Bs0HzwfNBzsGOwY5Bs8H0AfPBzkGOQY3BtAH0QfQBzcGNwY1BtEH0gfRBzUG0wfSBzUGNQYzBtMH1AfTBzMGMwYyBtQHMgYwBtQH1QfUBzAGMAYxBtUH1gfVBzEGMQY0BtYH1wfWBzQGNAY2BtcH2AfXBzYGNgY4BtgH2QfYBzgGOAY6BtkH2gfZBzoGOgY8BtoH2wfaBzwGPAY9BtsHzgfbBz0GPQY/Bs4H3AfdB08GTwZOBtwH3gfcB04GTgZLBt4H3wfeB0sGSwZJBt8H4AffB0kGSQZHBuAH4QfgB0cGRwZFBuEH4gfhB0UGRQZDBuIH4wfiB0MGQwZCBuMH5AfjB0IGQgZABuQH5QfkB0AGQAZBBuUH5gflB0EGQQZEBuYH5wfmB0QGRAZGBucH6AfnB0YGRgZIBugH6QfoB0gGSAZKBukH6gfpB0oGSgZMBuoH6wfqB0wGTAZNBusH3QfrB00GTQZPBt0H7AftB2AGYAZeBuwH7gfsB14GXgZdBu4HXQZbBu4H7wfuB1sGWwZZBu8H8AfvB1kGWQZXBvAHVwZVBvAH8QfwB1UGVQZSBvEH8gfxB1IGUgZRBvIH8wfyB1EGUQZQBvMH9AfzB1AGUAZTBvQHUwZUBvQH9Qf0B1QGVAZWBvUH9gf1B1YGVgZYBvYH9wf2B1gGWAZaBvcH+Af3B1oGWgZcBvgH+Qf4B1wG+gf5B1wGXAZfBvoH7Qf6B18GXwZgBu0HbwZuBvsH/Af7B24GbgZsBvwH/Qf8B2wGbAZqBv0H/gf9B2oGagZpBv4H/wf+B2kGaQZnBv8HAAj/B2cGZwZlBgAIAQgACGUGZQZjBgEIAggBCGMGYwZhBgIIAwgCCGEGYQZiBgMIBAgDCGIGYgZkBgQIBQgECGQGZAZmBgUIBggFCGYGZgZoBgYIBwgGCGgGaAZrBgcICAgHCGsGawZtBggICQgICG0GbQZvBgkI+wcJCG8GzQfbB84HzQfPB9sHzwfaB9sHzwfQB9oH0AfZB9oH0AfRB9kH0QfYB9kH0QfSB9gH0gfTB9gH0wfXB9gH0wfUB9cH1AfWB9cH1AfVB9YH3AfeB90H3gfrB90H3gffB+sH3wfqB+sH3wfgB+oH4AfpB+oH4AfhB+kH4QfoB+kH4QfiB+gH4gfnB+gH4gfjB+cH4wfmB+cH4wfkB+YH5AflB+YH7Af6B+0H7AfuB/oH7gf5B/oH7gfvB/kH7wf4B/kH7wf3B/gH7wfwB/cH8Af2B/cH8AfxB/YH8Qf1B/YH8QfyB/UH8gf0B/UH8gfzB/QH/AcJCPsH/Af9BwkI/QcICAkI/Qf+BwgI/gcHCAgI/gf/BwcI/wcGCAcI/wcACAYIAAgFCAYIAAgBCAUIAQgECAUIAQgCCAQIAggDCAQICggLCKkGqQaoBgoIDAgKCKgGqAalBgwIDQgMCKUGpQajBg0IDggNCKMGowahBg4IDwgOCKEGoQafBg8IEAgPCJ8GnwadBhAIEQgQCJ0GnQacBhEIEggRCJwGnAaaBhIIEwgSCJoGmgabBhMIFAgTCJsGmwaeBhQIFQgUCJ4GngagBhUIFggVCKAGoAaiBhYIFwgWCKIGogakBhcIGAgXCKQGpAamBhgIGQgYCKYGpganBhkICwgZCKcGpwapBgsIuAa5BhoIGwgaCLkGuQa3BhsIHAgbCLcGtwa1BhwIHQgcCLUGtQazBh0IswaxBh0IHggdCLEGHwgeCLEGsQavBh8IIAgfCK8GrwatBiAIIQggCK0GrQasBiEIrAaqBiEIIgghCKoGqgarBiIIIwgiCKsGJAgjCKsGqwauBiQIJQgkCK4GrgawBiUIJgglCLAGsAayBiYIJwgmCLIGsga0BicIKAgnCLQGtAa2BigIKQgoCLYGtga4BikIGggpCLgGCggMCAsIDAgZCAsIDAgNCBkIDQgYCBkIDQgOCBgIDggXCBgIDggPCBcIDwgWCBcIDwgQCBYIEAgVCBYIEAgRCBUIEQgUCBUIEQgSCBQIEggTCBQIGwgpCBoIGwgcCCkIHAgoCCkIHAgdCCgIHQgnCCgIHQgeCCcIHggmCCcIHggfCCYIHwglCCYIHwggCCUIIAgkCCUIIAghCCQIIQgjCCQIIQgiCCMIKggrCM8GzgbPBisIKwgsCM4GzQbOBiwILAgtCM0GzAbNBi0ILQguCMwGywbMBi4IyQbLBi4ILggvCMkGyAbJBi8ILwgwCMgGMAgxCMgGxgbIBjEIxQbGBjEIMQgyCMUGwgbFBjIIMggzCMIGwAbCBjMIMwg0CMAGvwbABjQINAg1CL8GvAa/BjUINQg2CLwGNgg3CLwGuga8BjcINwg4CLoGuwa6BjgIOAg5CLsGvga7BjkIOQg6CL4G0QbTBtIG0QbQBtMG0AbUBtMG0AbVBtQG0AbWBtUG0AbXBtYG0AY3CNcG0AY4CDcINwg2CNcG0AY5CDgINgg1CNcG0AY6CDkINQg0CNcGNAjYBtcGNAjZBtgGNAgzCNkGMwjfBtkGMwgyCN8GMgjhBt8GMggxCOEGMQjnBuEGMQgwCOcGMAgvCOcGLwguCOcGLgjpBucGLggtCOkGLAjqBi0ILQjqBukGLAjrBuoGLAjsBusGKwjsBiwIKwjtBuwGKwjuBu0GKgjuBisIKgjxBu4G8QbwBu4G8AbvBu4G6gKTBJUE6gKVBOgC6AKVBJkE6AKZBOsC6wKZBJgE6wKYBOcC5wKYBOYC5gKYBJYE5gKWBJIE5gKSBOUC5QKSBJEE5QKRBJAE5QKQBOQC5AKQBOMC4wKQBI8E4wKPBOIC4gKPBOEC4QKPBI4E4QKOBOAC4AKOBI0E4AKNBN8C3wKNBIsE3wKLBN0C3QKLBIgE3QKIBNoC2gKIBIYE2gKGBNsC2wKGBIcE2wKHBNwC3AKHBIoE3AKKBN4C3gKKBIwE0QLSAjsI0gI8CDsI0gLTAjwI0wI9CDwI0wLUAj0I1ALVAj0I1QI+CD0I1QLWAj4I1gI/CD4I1gJACD8I1gLXAkAI1wLYAkAI2AJBCEAI2AJ/BEEI2ALZAn8E2QJCCH8EQgiEBH8E2QJDCEII2QLeAkMI3gKMBEMI6gJECJME6gLpAkQI6QJFCEQIRQjpApsE6QJGCJ8E6QLsAkYI7AJHCEYI7ALtAkcI7QJICEcI7QJJCEgI7QLuAkkI7gJKCEkI7gLvAkoI7wLwAkoI8AJLCEoI8ALxAksI8QJMCEsIKgjPBpsEywIMAw0DywLMAgwDzALNAgwDzQJNCAwDTQhOCAwDzQJPCE0IzQLOAk8IzgJQCE8IzgJRCFAIzgLPAlEIzwJSCFEIzwLQAlII0ALRAlII0QJTCFII0QI7CFMIfwSEBNAGhAQ6CNAGmwTpAioI6QLxBioI8gJUCEwI8gLzAlQI8wJVCFQI8wJWCFUI8wL0AlYI9AJXCFYI9AJYCFcI9AJZCFgIWQj1AloI9AL1AlkI9QL2AloI9gL3AloI9wIIA1oIWggIAwUD9wL4AggDvgY6CIQEnwTxBukC8QLyAkwIWwhaCAUDDAMKAwsDDANcCAoDXAgJAwoDXAhdCAkDXQgyAAkDXQheCDIAXghfCDIAXwgzADIAXwhsATMAXwhgCGwBYAhrAWwBYAhhCGsBYQhiCGsBYghqAWsBYghjCGoBYwgAAGoBYwhkCAAAZAgNAAAAZAhlCA0AZQhJAQ0AZQhmCEkBZghnCEkBZwhIAUkBZwhHAUgBZwjFAEcBZwhoCMUAaAhpCMUAaQhqCMUAaggFA8UAaghbCAUDBQMHAwYDBQMIAwcDTghcCAwD4QDdAN8A4QDjAN0A4wDbAN0A4wDlANsA5QDZANsA5QBrCNkA5QBsCGsIawhtCNkA5QDnAGwIbQjXANkA5wBuCGwIbQhvCNcA5wDpAG4IbwjVANcA6QBwCG4IbwhxCNUAcQhyCNUA6QDrAHAIcgjTANUA6wBzCHAIcgh0CNMAdAjRANMA6wDsAHMI7AB1CHMIdAh2CNEA7ADuAHUIdgjQANEA7gB3CHUIdgh4CNAA7gB5CHcIeAjNANAAeAh5CM0AeQjwAM0A7gDwAHkI8ADMAM0A8ADyAMwA8gDJAMwA8gD0AMkA9ADIAMkAGAEaARYBGgEVARYBGgEcARUBHAETARUBHAEeARMBHgERARMBHgF6CBEBHgF7CHoIegh8CBEBHgEhAXsIfAgPAREBIQF9CHsIfAh+CA8BfggOAQ8BIQF/CH0IIQEjAX8IfgiACA4BIwGBCH8IgAgNAQ4BgAiCCA0BIwEmAYEIJgGDCIEIgggMAQ0BggiECAwBJgEnAYMIhAgLAQwBJwGFCIMIhAiGCAsBJwGHCIUIhgiICAsBJwGJCIcIJwEpAYkIiAgKAQsBiAiJCAoBiQgqAQoBKQEqAYkIKgEJAQoBKgErAQkBKwEHAQkBKwEsAQcBLAEIAQcBJgYkBiUGJgYnBiQGJwYjBiQGJwYoBiMGKAYiBiMGKAaKCCIGKAaLCIoIigiMCCIGKAYpBosIKQaNCIsIKQaOCI0IjAghBiIGjAiPCCEGKQYqBo4IKgaQCI4IjwiRCCEGkQggBiEGKgaSCJAIKgYrBpIIkQgfBiAGkQiTCB8GKwaUCJIIkwiVCB8GKwYsBpQIlQgeBh8GLAaWCJQIlQiXCB4GLAaYCJYILAYtBpgIlwgdBh4GlwiYCB0GmAgtBh0GLQYuBh0GLgYcBh0GLgYvBhwGLwYbBhwGLwYaBhsGEAYRBg8GEQYOBg8GEQYSBg4GEgYNBg4GEgaZCA0GEgaaCJkImQibCA0GEgYTBpoImwgMBg0GEwacCJoIEwadCJwIEwYUBp0ImwieCAwGnggLBgwGFAafCJ0IngigCAsGFAYVBp8IoAgKBgsGFQahCJ8IFQYWBqEIoAgJBgoGFgaiCKEIoAijCAkGowgIBgkGowikCAgGFgYXBqIIFwalCKIIpAimCAgGFwanCKUIpggHBggGpginCAcGpwgYBgcGFwYYBqcIGAYGBgcGGAYZBgYGGQYEBgYGGQYFBgQGqAipCEQIRAhFCKgIQAhBCKoIqgirCEAIPwhACKsIqwisCD8IPgg/CKwIrAitCD4IPQg+CK0IrQiuCD0IPAg9CK4IrgivCDwIOwg8CK8IrwiwCDsIUwg7CLAIsAixCFMIUghTCLEIsQiyCFIIUQhSCLIIsgizCFEIUAhRCLMITwhQCLMIswi0CE8ITQhPCLQItAi1CE0Itgi3CEYIRghHCLYIRwhICLYIuAi2CEgIuQi4CEgISAhJCLkIugi5CEkISQhKCLoIuwi6CEoISghLCLsIvAi7CEsISwhMCLwIvQi8CEwITAhUCL0Ivgi9CFQIVAhVCL4Ivwi+CFUIVQhWCL8IwAi/CFYIVghXCMAIVwhYCMAIwQjACFgIWAhZCMEIwQhaCMIIwQhZCFoIwwjECGgIaQhoCMQIaghpCMQIxAjFCGoIWwhqCMUIxQjGCFsIWghbCMYIxgjCCFoIwwhnCMcIwwhoCGcIyAjJCGQIZQhkCMkIyQjKCGUIZghlCMoIygjHCGYIZwhmCMcIZAjLCMgIZAhjCMsIzAjLCGMIYwhiCMwIzQjMCGIIYghhCM0IzgjNCGEIYQhgCM4IzwjOCGAIzwhgCF8ItQjQCE4ItQhOCE0I0QjPCF8IXwheCNEIXghdCNEI0gjRCF0IXQhcCNII0wjSCFwI0AjTCFwIXAhOCNAI1AjVCEMIQghDCNUI1AiMBIkE1AhDCIwEqQiUBJMEqQiTBEQI1QiFBIQE1QiEBEIIqAibBJwEqAhFCJsEqgh/BIAEqghBCH8EtwigBJ8EtwifBEYI1QiJBIUE1QjUCIkEtQi0CNAItAizCNAIswh9A9AIfQNeA9AIswhvBH0DswhwBG8EswiyCHAEsghxBHAEsghyBHEEsgixCHIEsQhzBHIEsQiwCHMEsAh0BHMEsAivCHQErwh1BHQErwh2BHUErwiuCHYErgitCHYErQh3BHYErQisCHcErAh4BHcErAh5BHgErAirCHkEqwh6BHkEqwiqCHoEqgiABHoEoAS3CKMEtwi2CKMEtgimBKMEtgi4CKYEuAinBKYEuAi5CKcEuQioBKcEuQipBKgEuQiqBKkEuQi6CKoEugirBKoEugi7CKsEuwisBKsEuwi8CKwEvAitBKwEvAi9CK0EvQiuBK0EvQi+CK4EvgivBK4EvgiwBK8Evgi/CLAEvwixBLAEvwiyBLEEvwizBLIEswTACNQEvwjACLMEwAjBCNQEwQjGCNQEwQjCCMYI0AjSCNMI0AhdA9IIXQPRCNIIXQNcA9EIXAPPCNEIXANbA88IWwMrA88IKwPOCM8IKwMsA84ILAPNCM4ILAPlBc0I5QXjBc0I4wXMCM0I4wXLCMwI4wXiBcsI4gX4BcsI+AXICMsI+AXJCMgI+AX/BckI/wX9BckI/QUNBckIDQXKCMkIDQXHCMoIDQX/BMcI/wTDCMcI/wQABcMIAAXECMMIAAUBBcQIAQUCBcQIAgUDBcQIAwXUBMQI1ATFCMQI1ATGCMUIXgNdA9AIqQiXBJQEqQioCJcEqAicBJcEeQh4CNYI1wjWCHgI2AjXCHgIeAh2CNgI2QjYCHYIdgh0CNkI2gjZCHQIdAhyCNoI2wjaCHIIcghxCNsIcQhvCNsI3AjbCG8IbwhtCNwI3QjcCG0IbQhrCN0I3gjdCGsIawhsCN4I3wjeCGwI4AjfCGwIbAhuCOAI4QjgCG4I4gjhCG4IbghwCOII4wjiCHAIcAhzCOMI5AjjCHMIcwh1COQI5QjkCHUIdQh3COUI5gjlCHcIdwh5COYI1gjmCHkI3wjgCN4I4AjdCN4I4AhZB90IWQdXB90I4AjhCFkHVwfcCN0I4QhcB1kHVwdWB9wI4QjiCFwHVgdUB9wIVAfbCNwI4gheB1wHVAdRB9sI4gjjCF4H4whgB14HUQfaCNsI4whiB2AHUQdPB9oI4wjkCGIHTwfZCNoI5AhkB2IHTwdNB9kI5AjlCGQH5QhmB2QHTQdKB9kISgdJB9kI5QhJB2YHSQfmCNkI5QjmCEkH5gjYCNkI5gjWCNgI1gjXCNgIiQiICOcI6AjnCIgIiAiGCOgI6QjoCIYIhgiECOkI6gjpCIQI6wjqCIQIhAiCCOsIggiACOsI7AjrCIAIgAh+COwI7QjsCH4I7gjtCH4Ifgh8CO4I7wjuCHwIfAh6CO8I8AjvCHoIegh7CPAI8QjwCHsIewh9CPEI8gjxCH0IfQh/CPII8wjyCH8IfwiBCPMI9AjzCIEIgQiDCPQI9Qj0CIMIgwiFCPUI9gj1CIUIhQiHCPYI9wj2CIcIhwiJCPcI5wj3CIkI8QjvCPAI8QjyCO8I8gjuCO8I8ggkB+4I8ggmByQHJAciB+4I8ggoByYH8gjzCCgHIgftCO4IIgcfB+0IHwfsCO0I8wgqBygHHwcdB+wI8wj0CCoH9AgtByoHHQfrCOwIHQccB+sI9Aj1CC0H9QgvBy0HHAcaB+sI9QgxBy8HGgcXB+sI9Qj2CDEHFwfqCOsI9ggzBzEH9ggUBzMHFwcVB+oIFQfpCOoIFQcUB+kIFAf3COkI9gj3CBQH9wjoCOkI9wjnCOgImAiXCPgI+Qj4CJcIlwiVCPkI+gj5CJUIlQiTCPoI+wj6CJMIkwiRCPsI/Aj7CJEIkQiPCPwI/Qj8CI8IjwiMCP0I/gj9CIwIjAiKCP4I/wj+CIoIigiLCP8IAAn/CIsIiwiNCAAJAQkACY0IjQiOCAEJjgiQCAEJAgkBCZAIkAiSCAIJAwkCCZIIBAkDCZIIkgiUCAQJBQkECZQIlAiWCAUJBgkFCZYIlgiYCAYJ+AgGCZgIAAn+CP8IAAkBCf4IAQm9B/4IvQf9CP4IAQm/B70HvQe7B/0IAQnBB78Huwe5B/0IAQkCCcEHAgnDB8EHuQe4B/0IuAf8CP0IAgnFB8MHuAe1B/wIAgkDCcUHtQf7CPwIAwnHB8UHtQezB/sIAwkECccHBAnJB8cHswewB/sIsAf6CPsIBAnLB8kHBAmtB8sHsAeuB/oIBAkFCa0HrgetB/oIrQcGCfoIBQkGCa0HBgn5CPoIBgn4CPkIpwimCAcJCAkHCaYIpgikCAgJCQkICaQIpAijCAkJCgkJCaMIowigCAoJCwkKCaAIoAieCAsJDAkLCZ4IngibCAwJDQkMCZsImwiZCA0JDgkNCZkImQiaCA4JDwkOCZoImgicCA8JEAkPCZwInAidCBAJnQifCBAJEQkQCZ8InwihCBEJEgkRCaEIoQiiCBIJEwkSCaIIFAkTCaIIogilCBQJFQkUCaUIpQinCBUJBwkVCacIDwkNCQ4JDwkQCQ0JEAmKBw0JigcMCQ0JEAmMB4oHigeIBwwJEAmOB4wHiAeFBwwJEAkRCY4HEQmQB44HhQeDBwwJgwcLCQwJEQmSB5AHEQkSCZIHgweCBwsJggcKCQsJEgmUB5IHggd/BwoJEgkTCZQHEwmWB5QHfwd9BwoJfQcJCQoJEwl6B5YHfQd7BwkJEwkUCXoHewd6BwkJegcVCQkJFAkVCXoHFQkICQkJFQkHCQgJ"},cap_c:{o:[-.5,-242,-34.5],s:.0023270008392462043,p:"rgH//9cAnQH//ykBrgEAANcAnQEAACkBbwH//28BbwEAAG8BKQH//50BKQEAAJ0B1wD//64B1wAAAK4BhQD//50BhQAAAJ0BPwD//28BPwAAAG8BEAD//ykBEAAAACkBAAD//9cAAAAAANcAEAD//4UAEAAAAIUAPwD//z8APwAAAD8AhQD//xAAhQAAABAA1wD//wAA1wAAAAAAKQH//xAAKQEAABAAbwH//z8AbwEAAD8AnQH//4UAnQEAAIUAWgD///YAWgD//7gAdgD//ywBdgD//4EAqQD//08BqQD//14A5gD//1cB5gD//1cAIAH//0EBIAH//20ASQH//xMBSQH//5sAWAH//9cAWgAAAPYAWgAAALgAdgAAACwBdgAAAIEAqQAAAE8BqQAAAF4A5gAAAFcB5gAAAFcAIAEAAEEBIAEAAG0ASQEAABMBSQEAAJsAWAEAANcA",i:"AAABAAIAAwACAAEAAQAEAAMABQADAAQABAAGAAUABwAFAAYABgAIAAcACQAHAAgACAAKAAkACwAJAAoACgAMAAsADQALAAwADAAOAA0ADwANAA4ADgAQAA8AEQAPABAAEAASABEAEwARABIAEgAUABMAFQATABQAFAAWABUAFwAVABYAFgAYABcAGQAXABgAGAAaABkAGwAZABoAGgAcABsAHQAbABwAHAAeAB0AHwAdAB4AHgAAAB8AAgAfAAAADgASABAADgAMABIADAAUABIADAAgABQAIAAhABQADAAiACAAIQAjABQADAAKACIAIwAWABQACgAkACIAIwAlABYACgAIACQAJQAYABYACAAmACQAJQAnABgACAAoACYAJwApABgACAAGACgAKQAaABgABgAqACgAKQArABoABgAsACoAKwAsABoABgAEACwABAAcACwALAAcABoABAABABwAAQAeABwAAQAAAB4ADwARABMADwATAA0ADQATABUADQAVAC0ALQAVAC4ADQAtAC8ALgAVADAADQAvAAsAMAAVABcACwAvADEAMAAXADIACwAxAAkAMgAXABkACQAxADMAMgAZADQACQAzADUANAAZADYACQA1AAcANgAZABsABwA1ADcANgAbADgABwA3ADkAOAAbADkABwA5AAUABQA5AB0AOQAbAB0ABQAdAAMAAwAdAB8AAwAfAAIALAArADkAOAA5ACsAKwApADgANgA4ACkAKQAnADYANAA2ACcAJwAlADQAMgA0ACUAJQAjADIAMAAyACMAIwAhADAALgAwACEAIQAgAC4ALQAuACAAIAAiAC0ALwAtACIAIgAkAC8AMQAvACQAJAAmADEAMwAxACYAJgAoADMANQAzACgAKAAqADUANwA1ACoAKgAsADcAOQA3ACwA"},lid:{o:[-22,-121.9999,-32],s:.0014038281518224994,p:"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",i:"AAABAAIAAAACAAMAAwACAAQAAwAEAAUAAwAFAAYAAwAGAAcAAwAHAAgABgAFAAkAAwAIAAoACQAFAAsAAwAKAAwACwAFAA0AAwAMAA4ADQAFAA8AEAARABIAEwAQABIAFAATABIADgAUABIAAwAOABIAEgARABUAEQAWABUAFgAPABUADwAFABUAEgAVABcAEgAXABgAEgAYABkAGQAYABoAGQAaABsAGQAbABwAHQAeAB8AHgAgAB8AIQAiACMAHgAkACAAIgAkACMAJAAlACMAHgAlACQAJQAmACMAJgAnACMAJQAoACYAKAApACYAJwAqACMAKQAoACoAKAArACoAKwAsACoAKgAsACMAKAAtACsALAAuACMALQAoAC4AKAAvAC4ALwAwAC4AMAAxAC4AMQAyAC4AMAAzADEAMgA0AC4ANAA1AC4ALgA1ACMAIwA2ADcAIwADADYAAwASADYAIwA4AAMAIwA5ADgAOAA6AAMAIwA7ADkAOgA8AAMAIwA9ADsAPAA+AAMAIwA/AD0APgBAAAMAQQBCAEMAQwBCAEAAQABCAAMARABCAEEARQBCAEQARQA1AEIAPwA1AEUAIwA1AD8AQgBGAEcARgBIAEcAEgBJADYAEgBKAEkASABLAEcAEgAZAEoASABMAEsAGQBNAEoASwBNABkATABNAEsATQBOAEoATQBPAE4ATwBQAE4ATwBRAFAAUQBSAFAAUQBTAFIAUwBUAFIAUwBVAFQAVQBWAFQAVQBXAFYAVQBYAFcAWABZAFcAWQBaAFcAWQBbAFoAWQBcAFsAXABdAFsAXQBeAFsAXgBfAFsAXgBgAF8AYABhAF8AYABiAGEAYgBjAGEAYgBkAGMAZABlAGMAZABmAGUAZgBnAGUAZwBoAGUAaQBoAGcAagBrADYAagBsAGsAbABtAGsAbQBuAGsAbQBvAG4AbwBwAG4AcABxAG4AcQByAG4AcQBzAHIAcwB0AHIAdAB1AHIAdQB2AHIAdQB3AHYAdwB4AHYAeAB5AHYAeAB6AHkAegB7AHkAegB8AHsAfAB9AHsAfAB+AH0AfgB/AH0AfwCAAH0AfwCBAIAAgACBAIIAgACCAIMAawA3ADYAIwA3AIQAhQCEADcANwBrAIUAhgCHAIQAhACFAIYAhQBrAIYAbgCGAGsAiACHAIYAiQCKAIcAhwCIAIkAbgCIAIYAiwCJAIgAiABuAIsAcgCLAG4AjACNAIoAigCJAIwAjgCMAIkAiQCLAI4AjwCOAIsAiwByAI8AdgCPAHIAkACRAI0AjQCMAJAAkgCQAIwAjACOAJIAjgCPAJIAkwCUAJEAkQCQAJMAlQCTAJAAkACSAJUAlgCVAJIAkgCPAJYAlwCWAI8AjwB2AJcAeQCXAHYAmACZAJQAlACTAJgAmgCYAJMAkwCVAJoAmwCaAJUAlQCWAJsAnACbAJYAlgCXAJwAlwB5AJwAewCcAHkAnQCZAJgAmACaAJ0AngCfAJkAmQCdAJ4AoACdAJoAmgCbAKAAoQCgAJsAmwCcAKEAewChAJwAfQChAHsAogCjAJ8AnwCeAKIApACiAJ4AngCdAKQApQCkAJ0AnQCgAKUApgClAKAAoAChAKYApwCkAKUApQCmAKcAfQCmAKEAowCiAKgAqQCiAKQAqgCpAKQApACnAKoAqwCnAKYApgB9AKsAgACrAH0ArACoAKIAogCpAKwArQCqAKcApwCrAK0AqACsAK4ArwCsAKkAqQCqAK8ArQCrALAANQBGAEIANQCxAEYANQCyALEANQCzALIAswC0ALIAtAC1ALYAtQC3ALYAtQC4ALcAtQC5ALgAuQC6ALgAuQC7ALoAuQC8ALsAvAC9ALsAvAC+AL0AvAC/AL4AvwDAAL4AvwDBAMAAwQDCAMAAwQDDAMIAwwDEAMIAwwDFAMQAxQDGAMQAxQDHAMYAxwDIAMYAyQCzADUANQDKAMkAywDJAMoAtACzALUAzAC1ALMAswDJAMwAzQDMAMkAzgDNAMkAyQDLAM4AtQDMALkAzwC5AMwAzADNAM8A0ADPAM0AzQDOANAA0QDQAM4AuQDPALwA0gC8AM8AzwDQANIA0wDQANEAvADSANQA1QDUANIA0gDQANUA1gDVANAA0ADTANYAvADUANcA1QDXANQA1QDWANgA2QDYANYA1gDTANkA2gC/ALwAvADXANoA2wDXANUA1QDYANsA3ADbANgA2ADZANwA3QDcANkAvwDaAMEA3gDBANoA2gDXAN4A3wDeANcA1wDbAN8A4ADfANsA4QDgANsA2wDcAOEA3QDhANwA4gDDAMEA4wDBAN4A3gDfAOMA5ADgAOEA4QDdAOQA5QDkAN0AwQDjAOIA5gDiAOMA4wDfAOYA5wDmAN8A3wDgAOcA6ADnAOAA4ADkAOgA6QDDAOIA4gDmAOkA6ADkAOoA5ADlAOoA6wDqAOUAwwDpAMUA5wDoAOwA7QDsAOgA6ADqAO0A7gDFAOkA6QDmAO4A5gDnAO4A7wDuAOcA5wDsAO8A8ADtAOoA6gDrAPAA8QDwAOsA7gDHAMUA7ADtAO8A8gDvAO0A7QDwAPIA7gDvAPMA8ADxAPQAyAD1AMYA9QD2APcA9gD4APkA9gD6APgA+gD7APgA+gBpAPsAaQBnAPsAuwC9AL4AvgDAAPwA/ADAAP0AwgDEAP4AxgD1APcA/QDCAP8AwgD+AP8AxADGAAABxgD3AAABuwC+AAEBAQG+APwA/AD9AAIB/QD/AAIB/wD+AAMB/gDEAAMBAwHEAAQBxAAAAQQBAgH/AAUBBQH/AAYB/wADAQYBAwEEAQYBBAEAAfkAAAH3APkA9wD2APkAAQH8AAcB/AACAQUBBgEEAQgBBAH5AAgBCAH5AAkBBwH8AAoB/AAFAQoBCgEFAQsBBQEGAQsBCwEGAQwBDAEGAQ0BBgEIAQ0BCAEJAQ0BAQEHAVgACQH5APgADAENAQ4BDQEJAfgABwEKAV0ACgELAQ8BDwELARABCwEMARABDAEOAREBDgENAREBEQENARIBDQH4ABIBEgH4APsAWAAHAV0AXQAKAQ8BEAEMARMBDAERARMBEQESAWYAEgH7AGYAWABdAFwAXQAPAV4AXgAPAWAADwEQAWAAYAAQAWIAYgAQARMBEwERARQBEQFmABQBEwEUAWQAFAFmAGQAZgD7AGcAwADCAP0AZABiABMBWgBbABUBWwAWARUBWwAXARYBWwBfABgBaAAZAWUAYQAYAV8AFwFbABgBYQBjABoBGgFjABsBGwFjABwBHAFlAB0BZQAZAR0BGAFhAB4BYQAaAR4BGwEcAR8BHAEdAR8BHQEZASABIAEhASIBFwEYASMBGAEeASMBHgEaASQBGgEbASQBJAEbAR8BHQEgAR8BIwEeASUBJQEeASYBHgEkASYBJAEfAScBJwEfASgBKAEfASkBHwEgASkBIAEiASkBJQEmASoBJgEkASsBJAEnASsBFwEjAXUAKgEmASsBKwEnASwBLAEnASgBIwElAXUAJQEqAXoAegAqAS0BKgErAS0BKwEsAS0BLAEoAS4BKAEpAS4BLgEpAS8BdQAlAXgAeAAlAXoALQEsATABLAEuATABLgEvAYEALQEwAXwAMAEuAX8ALgGBAH8AegAtAXwAfAAwAX4AMAF/AH4AdQB4AHcAYwBlABwBVgBXABcBVgAXATEBMQEXATIBMgEXAXQAdAAXAXUAVwAWARcBVwAVARYBVwBaABUBaAAhARkBIQEgARkBIQEzASIBMwEpASIBMwE0ASkBNAEvASkBNAGBAC8BNAGCAIEAMAAvADUBNgE1AS8AHgA3ASUAHgAdADgBOQEwADoBMAA1AToBOwE2AS8APAE7AS8APQE8AS8ALwAoAD0BPgE9ASgAPwE+ASgAKAAlAD8BNwFAASUANwEeAEEBQgE6ATUBNQE2AUIBOwFCATYBPwElAEMBJQBAAUMBQAE3AUQBRQFEATcBQQFFATcBRgFBAR4AHgA4AUYBRwE6AUgBSQFIAToBSgFJAToBOgFCAUoBQgE7AUsBTAFLATsBTQFMATsBOwE8AU0BTgFNATwBPAE9AU4BTwFOAT0BPQE+AU8BUAFPAT4BPgE/AVABUQFQAT8BUgFRAT8BPwFDAVIBUwFSAUMBQwFAAVMBVAFTAUABQAFEAVQBVQFUAUQBRAFFAVUBVgFFAUEBVwFWAUEBQQFGAVcBWAFXAUYBRgE4AVgBWQFYATgBSgFCAVoBSwFaAUIBWwFRAVIBXAFbAVIBUgFTAVwBXQFVAUUBRQFWAV0BSQFeAUgBSQFKAV8BWgFfAUoBWgFLAWABTAFNAWEBTQFOAWEBYgFhAU4BTgFPAWIBTwFQAWMBZAFjAVABUAFRAWQBZQFkAVEBUQFbAWUBZgFcAVMBUwFUAWYBVQFmAVQBZwFdAVYBaAFnAVYBVgFXAWgBaQFoAVcBVwFYAWkBagFpAVgBWAFZAWoBawFqAVkBbAFeAUkBSQFfAWwBYAFfAVoBYAFLAW0BbgFtAUsBSwFMAW4BYQFuAUwBYgFPAW8BYwFvAU8BcAFkAWUBcQFwAWUBZQFbAXEBcgFxAVsBWwFcAXIBcwFyAVwBXAFmAXMBdAFmAVUBdQF0AVUBVQFdAXUBXQFnAXUBdgF3AV4BXgFsAXYBeAFsAV8BXwFgAXgBbQF4AWABbgFhAXkBegFhAWIBbwF6AWIBbwFjAXsBfAFjAWQBcAF8AWQBfQFzAWYBZgF0AX0BdQFnAX4BfwF+AWcBZwFoAX8BgAF/AWgBaAFpAYABgQFpAWoBagFrAYEBdgFsAYIBgwGCAWwBbAF4AYMBhAGDAXgBeAFtAYQBhQGEAW0BbQFuAYUBeQGFAW4BeQFhAYYBhwGGAWEBYQF6AYcBewF6AW8BewFjAYgBfAGIAWMBfAFwAYkBigGJAXABcAFxAYoBiwGKAXEBcQFyAYsBjAGLAXIBcgFzAYwBjQGMAXMBcwF9AY0BjgGNAX0BjwF9AXQBdAF1AY8BkAGPAXUBfgGQAXUBgAFpAZEBkgGRAWkBaQGBAZIBkwGSAYEBdwF2AZQBlQGDAYQBhAGFAZUBlgGFAXkBeQGGAZYBhwF6AZcBegF7AZcBiAF8AZgBiQGYAXwBiQGKAZkBmgGZAYoBigGLAZoBjAGaAYsBmwGOAX0BfQGPAZsBkAF+AZwBnQGcAX4BfgF/AZ0BngGdAX8BfwGAAZ4BkQGeAYABlAF2AZ8BggGfAXYBggGDAaABgwGVAaABoQGgAZUBlQGFAaEBogGhAYUBhQGWAaIBhgGiAZYBhgGHAaMBpAGjAYcBhwGXAaQBlwF7AaUBewGIAaUBpgGlAYgBiAGYAaYBpwGYAYkBmQGnAYkBmgGMAagBqQGoAYwBjAGNAakBjgGpAY0BjgGbAaoBqwGbAY8BjwGQAasBnAGrAZABnAGdAawBrQGsAZ0BnQGeAa0BrgGtAZ4BngGRAa4BrwGuAZEBkQGSAa8BsAGvAZIBkgGTAbABsQGwAZMBnwGCAbIBswGyAYIBggGgAbMBtAGzAaABoAGhAbQBtQG0AaEBoQGiAbUBogGGAbYBtwG2AYYBhgGjAbcBpAG3AaMBlwGlAbgBmQGaAbkBmgGoAbkBugG5AagBqAGpAboBuwG6AakBqQGOAbsBqgG7AY4BvAGrAZwBnAGsAbwBvQG8AawBrAGtAb0BnwG+AZQBswG0Ab8BtQGiAcABtgHAAaIBwQG2AbcBtwGkAcEBwgHBAaQBpAGXAcIBuAHCAZcBuAGlAcMBxAHDAaUBpQGmAcQBxQHEAaYBpgGYAcUBpwHFAZgBxgGnAZkBmQG5AcYBuQG6AccByAHHAboBugG7AcgByQHIAbsBygHJAbsBuwGqAcoBywHKAaoBqgGbAcsBzAHLAZsBmwGrAcwBzQHMAasBqwG8Ac0BzgG8Ab0BvQGtAc4BzwHOAa0BrQGuAc8B0AGuAa8BrwGwAdAB0QHQAbABsAGxAdEBvgGfAdIBnwGyAdIB0wHSAbIBswHTAbIBtAG1AdQBtQHAAdQB1QHUAcABwAG2AdUB1gHVAbYBwQHWAbYBwQHCAdcB2AHXAcIBwgG4AdgB2QHYAbgBuAHDAdkB2gHZAcMBwwHEAdoB2wHFAacBpwHGAdsB3AHbAcYBxgG5AdwBxwHcAbkBywHJAcoBzQG8Ad0B3gHdAbwBvAHOAd4B3wHeAc4BzgHPAd8B4AHfAc8BzwGuAeAB4QHgAa4BrgHQAeEB4gHQAdEBvgHSAeMB5AHjAdIB0wHkAdIB0wGzAeUBswG/AeUB5gG/AbQBtAHUAeYB1AHVAecB1gHnAdUB6AHWAcEBwQHXAegB6QHoAdcB1wHYAekB2QHpAdgB2gHEAeoBxAHFAeoB6wHqAcUBxQHbAesB3AHHAewBxwHIAe0ByQHtAcgByQHLAe4B7wHuAcsBywHMAe8B8AHvAcwBzAHNAfAB8QHwAc0BzQHdAfEB8gHhAdAB4gHyAdAB5AHzAeMB5AHTAfQB5QH0AdMB5QG/AfUB5gH1Ab8B5gHUAfYB1AHnAfYB5wHWAfcB+AH3AdYB1gHoAfgB+QH4AegB6AHpAfkB+gH5AekB+wH6AekB6QHZAfsB/AH7AdkB2QHaAfwB/QH8AdoB2gHqAf0B/gH9AeoB6gHrAf4B/wHrAdsBAAL/AdsB2wHcAQACAQIAAtwB3AHsAQECAgIBAuwB7AHHAQICAwICAscBxwHtAQMCBAIDAu0B7QHJAQQCBQIEAskByQHuAQUC7wEFAu4B8gHiAQYCBwIGAuIB8wHkAQgC9AEIAuQB9AHlAQkC9QEJAuUB9QHmAQoC9gEKAuYB9gHnAQsC9wELAucB/gHrAQwC/wEMAusBAwIEAg0CDgINAgQCBAIFAg4CDwIOAgUCBQLvAQ8CEAIPAu8B7wHwARACEQIQAvAB8AHxARECEgIRAvEB8QHdARICEwISAt0B3QHeARMCFAITAt4B3gHfARQCFQIUAt8B3wHgARUCFgIVAuAB4AHhARYCFwIWAuEB4QHyARcCGAIXAvIB8gEGAhgCBwIYAgYCGQIaAvMB8wEIAhkCCAL0ARsCCQIbAvQBHAIJAvUB9QEKAhwCHQIcAgoCCgL2AR0CHgIdAvYB9gELAh4CHwIeAgsCCwL3AR8CIAIfAvcB9wH4ASACIQIgAvgB+AH5ASECIgIhAvkB+QH6ASICIwIiAvoB+gH7ASMCJAIjAvsB+wH8ASQCJQIkAvwB/AH9ASUCJgIlAv0B/QH+ASYCJwImAv4B/gEMAicCKAInAgwCDAL/ASgCAAIoAv8BEAIRAikCKgIpAhECEQISAioCKwIYAgcCCAIbAhkCLAIbAgkCCQIcAiwCLQInAigCKAIAAi0CAAIBAi0CLgItAgECAQICAi4CLwIuAgICAgIDAi8CMAIvAgMCAwINAjACDQIOAjACMQIwAg4CDgIPAjECMgIxAg8CDwIQAjICMwIyAhACEAIpAjMCEwIqAhICNAITAhQCFAIVAjQCFgI0AhUCFgIXAjUCNgI1AhcCFwIYAjYCGAIrAjYCGgIZAjcCOAI5AhkCGQIbAjgCLAIcAjoCOwI6AhwCHAIdAjsCPAI7Ah0CPQIdAh4CHgIfAj0CPgI9Ah8CHwIgAj4CPwI+AiACQAI/AiACIAIhAkACIgJAAiECIgIjAkECQgJBAiMCIwIkAkICQwJCAiQCJAIlAkMCLQIuAkQCRQIvAjACMQJFAjACMQIyAkYCMwJGAjICRwIqAhMCEwI0AkcCNAIWAkgCFgI1AkgCNgIrAkkCSgJJAisCNwIZAksCGQI5AksCTAI4AhsCGwIsAkwCTQJMAiwCLAI6Ak0COwJNAjoCTgI8Ah0CHQI9Ak4CTwJOAj0CPQI+Ak8CUAJAAiICIgJBAlACUQJCAkMCUgJDAiUCJQImAlICUwJSAiYCJgInAlMCVAJTAicCJwItAlQCVQJUAi0CLQJEAlUCVgJEAi4CLgIvAlYCVwJWAi8CRQJXAi8CWAJFAjECMQJGAlgCRgIzAlkCWgJZAjMCMwIpAloCWwJaAikCKQIqAlsCXAJbAioCXQJcAioCKgJHAl0CRwI0Al4CXwJeAjQCNAJIAl8CYAJfAkgCSAI1AmACYQJgAjUCNQI2AmECNgJJAmECQQJCAlECYgJhAkkCSQJKAmICSwI5AmMCZAI5AjgCZQJMAk0CZgJNAjsCZwI8Ak4CTgJPAmcCTwI+AmgCaQI+Aj8CagJiAkoCagJrAmICawJhAmICawJsAmECbAJgAmECbAJtAmACbQJuAmACbgJfAmACbgJvAl8CbwJeAl8CbwJHAl4CbwJwAkcCcAJdAkcCcAJcAl0CcAJxAlwCcQJbAlwCcQJyAlsCcgJaAlsCcgJZAloCcgJzAlkCcwJGAlkCcwJYAkYCcwJ0AlgCdAJFAlgCdAJ1AkUCdQJXAkUCdQJ2AlcCdgJWAlcCdgJEAlYCdgJ3AkQCdwJ4AkQCeAJ5AkQCeQJVAkQCeQJ6AlUCegJ7AlUCewJ8AlUCfAJUAlUCfAJ9AlQCfQJ+AlQCfgJTAlQCfgJ/AlMCfwJSAlMCfwJDAlICfwKAAkMCgAJRAkMCgAKBAlECgQJBAlECgQJQAkECgQKCAlACggJAAlACggJpAkACaQI/AkACaQJoAj4CaAJnAk8CZwI7AjwCZwJmAjsCZgJlAk0CZQJkAkwCZAI4AkwCZAJjAjkCMAA5ATMANACDAjUAgwLKADUAgwKEAsoAOQE6AYUCOgFHAYUChALLAMoAhAKGAssASAGHAkcBSAGIAocChgLOAMsAhgKJAs4ASAGKAogCSAFeAYoCiQKLAs4AXgGMAooCiwKMAs4AjAJeAc4AXgHRAM4AXgF3AdEAdwHTANEAdwGUAdMAlAHZANMAlAG+AdkAvgHdANkAvgHjAd0A4wHlAN0A4wHzAeUA8wEaAuUAGgLrAOUAGgI3AusANwLxAOsANwJLAvEASwL0APEASwJjAvQAjQLIAMcAxwDuAI0C7gDzAI0CjgLzAO8A7wDyAI4CjwKOAvIA8gDwAI8C8AD0AI8CqwCAAIMAsACrAIMAgwCQArAArQCwAJACkAKRAq0AqgCtAJECrwCqAJECkQKSAq8ArACvAJICkgKTAqwArgCsAJMCkwKUAq4AIwCVAiEAIwCWApUCHQCXAjgBIwCEAJYChACYApYClwKZAjgBhACaApgChACHAJoCmQJZATgBhwCbApoCmQKcAlkBhwCdApsCnAKeAlkBhwCfAp0ChwCKAJ8CngJrAVkBngKgAmsBigChAp8CoAKhAmsBigBrAaECigCNAGsBjQCBAWsBjQCTAYEBjQCRAJMBkQCxAZMBkQCUALEBlADRAbEBlACZANEBmQDiAdEBmQCfAOIBnwAHAuIBnwCjAAcCowArAgcCowCoACsCqABKAisCqACuAEoCSgKuAJQCSgKUAmoCWABcAKICXABZAKICWQCjAqICugC7AKQCpAK7AAEBpAIBAaUCpQIBAVgApgKlAlgApgJYAFUAWQCiAqMCWQBYAKICpwKoAqkCqgKrAqwCrQKuAq8CrwKpAqgCsAKxAq4CrgKyAq8CsgKzAq8CswKpAq8CrgKxArICsgK0ArMCtAKrArMCswKrAqkCqwKqAqkCqQKqAqcCsQK1ArICtQK0ArICtQK2ArQCtAK2AqsCtwK1ArECtgK4AqsCqwK4AqwCtQK4ArYCuAK1ArkCugK7ArwCvAK7Ar0CvAK9Ar4CvgK9Ar8CvgK/AsACwAK/AsECwALBAsICwgLBAsMCwgLDAsQCxALDAsUCxALFAsYCxgLFAscCxgLHAsgCyALHAskCyALJAsoCygLJAssCywKwAq4CygLLAq4CygKuAq0CrQKvAswCzAKvAs0CzQKvAqgCvALOAroCzwLQAs4CzgK8As8CvgLPArwC0ALPAtEC0gLRAs8CzwK+AtIC0wLSAr4CwALTAr4CwgLTAsAC1ALVAtEC0QLSAtQC1gLUAtIC0gLTAtYC1wLWAtMC0wLCAtcCxALXAsIC1QLUAtgC1ALWAtkC2gLZAtYC1gLXAtoC2ALUAtsC2QLbAtQCxgLaAtcC1wLEAsYC2ALbAtwC2QLaAt0C3gLdAtoC2gLGAt4CyALeAsYC3wLcAtsC2wLZAt8C3QLfAtkC3ALfAuAC4QLfAt0C3QLeAuEC4gLhAt4C3gLIAuICygLiAsgC4ALfAuMC4QLjAt8C4QLiAuQCrQLiAsoC4ALjAuUC5gLlAuMC5wLmAuMC4wLhAucC4QLkAucC6ALnAuQC6QLoAuQC5ALiAukCzALpAuIC4gKtAswC5QLmAuoC6wLqAuYC5gLnAusC7ALrAucC5wLoAuwC7QLsAugC6ALpAu0C7gLtAukC7wLqAusC6wLsAu8C7QLvAuwC6QLMAu4CzQLuAswC7wLtAvAC8QLtAu4CzQLxAu4CzQKoAvEC8QLyAu0C8gLwAu0C6gLvAvAC8ALzAuoC9AK6AvUC9QK6As4C9QLOAvYC9gLOAtAC9gLQAtEC9gLRAvcC9wLRAvgC+ALRAtUC+ALVAvkC+QLVAtgC+QLYAvoC+wL8Av0C/QL8Av4C+gLYAtwC+gLcAv8C/wLcAgAD/gL/AgADAAPcAuACAAPgAgEDAQPgAuUCAQPlAgIDAgPlAuoCAgPqAgMDAwPqAvMCBAMFAwYDBwMIAwkDCQMIAwoDCQMKAwsDCwMKAwwDCwMMAw0DDQMMAw4DDQMOAw8DDwMOAxADDwMQAxEDEgMTAxQDEQMQAxUDFAMTAxYDEQMVAxcDEQMXAxgDGAMXAxkDFwMWAxkDGAMZAxoDGgMZAxsDGgMbAxwDHAMdAx4DHgMdAx8DHgMfAyADIAMfAyEDIgMjAyQDJAMHAyIDCQMiAwcDJQMjAyIDCQMlAyIDJgMnAyMDIwMlAyYDCwMlAwkDJgMlAygDJQMLAygDJwMmAykDKgMpAyYDJgMoAyoDDQMoAwsDKQMqAysDLAMrAyoDKgMoAywDDQMsAygDKwMtAykDLAMNAy4DDwMuAw0DLQMrAy8DMAMvAysDKwMsAzADLAMuAzADLQMvAzEDMgMvAzADMwMyAzADMAMuAzMDEQMzAy4DLgMPAxEDMQMvAzQDLwMyAzQDNQM0AzIDMgMzAzUDNgM1AzMDMwMRAzYDGAM2AxEDMQM0AzcDOAM3AzQDNAM1AzgDOQM4AzUDNQM2AzkDOgM5AzYDNgMYAzoDGgM6AxgDNwM4AzsDPAM7AzgDOAM5AzwDPQM+AzcDNwM7Az0DPwM9AzsDOwM8Az8DQAM8AzkDOQM6A0ADQQNAAzoDOgMaA0EDHANBAxoDPgM9A0IDQwM/AzwDPANAA0MDHANAA0EDRANCAz0DPQM/A0QDRQNEAz8DPwNDA0UDRgNFA0MDQwNAA0YDHgNGA0ADQAMcAx4DRANFA0cDRQNGA0gDRgMeA0kDQgNEA0oDRwNKA0QDSANHA0UDSQNIA0YDHgMgA0kDSwMkA0wDTAMkAyMDTAMjAycDTAMnA00DTQMnAykDTQMpA04DTgMpAy0DTgMtA08DTwMtAzEDTwMxA1ADUAMxA1EDUQMxAzcDUQM3A1IDUgM3A1MDVANSA1MDUwM3Az4DVQM+A0IDVQNCA1YDSgNXA0IDCAMHA1gDWQMEA1oDWQNaA1sDWAMHA1wDWQNbA10DXAMHA14DXgMHA18DWQNdA18DWQNfA2ADXwMHA2ADYAMHA2EDYQMHA2IDYgMHA2MDYwMHA2QDYgNjA2UDZAMHA2YDYgNlA2cDYgNnA2gDZgMHA/QCaANnA2kD9AIHA7oCBwMkA0sDBwNLA2oDBwNqA2sDBwNrA2wDbANrA20DBwNsA24DbQNrA28DBwNuA3ADbwNrA3EDcQNrA3IDcwN0A3UDdANyA3UDcgNrA3UDdgNzA3UDdgN1A3cDdgN3A3gDdgN4A7sCdgO7AroCeQN2A7oCcAN5A7oCBwNwA7oCegN7A3wD+wL9An0DfgN/A4ADewN+A4ADAAMBA4ED/gIAA/0CAQMCA4IDfwN9A4ADAQOCA4MDAQODA4ED/QIAA4QDAAOBA4QDggMCA4UDfQP9AoYDgAN9A4cDewOAA4gDgQODA4kDhAOBA4kDgwOCA4oDggOFA4oDigOFA4sDfQOGA4cDhgP9AoQDfAN7A4gDiQODA4wDgwOKA4wDiQOMA40DjgOKA48DigOLA48DhAOJA5ADhgOEA5ADhwOGA5EDhgOQA5EDkAOJA40DjAOKA44DaQN8A2gDgAOHA5IDhwORA5IDiAOAA5MDgAOSA5MDfAOIA5QDjgOPA5UDlQOPA5YDfAOUA2gDkAONA5cDjQOMA5gDjAOOA5gDkQOQA5cDjQOYA5kDjgOVA5gDlwONA5kDmQOYA5oDkgORA5sDmwORA5wDmAOVA50DnQOVA5YDkQOXA5wDkwOSA5sDnAOXA54DmgOYA50DnQOWA58DiAOTA5QDlwOZA6ADlwOgA54DkwObA6EDmwOiA6EDoAOZA6MDmQOaA6MDmgOdA6QDnQOfA6QDlAOTA6EDngOgA6MDmgOkA6MDmwOcA6IDogOcA6UDnAOeA6UDpgOiA6UDngOjA6cDowOkA6gDpAOfA6gDqAOfA6kDnwOqA6kDpQOeA6sDngOnA6sDoQOiA6YDrAOUA60DlAOhA60DaAOUA6wDYgNoA6wDpQOrA6YDqAOpA64DrgOpA68DowOoA7ADpwOjA7ADqwOnA7EDpwOwA7EDsAOoA7IDrQOhA7MDoQOmA7MDqwOxA7QDswOmA7UDqAOuA7IDpgOrA7QDrAOtA7YDtQOmA7QDsQOwA7cDsAOyA7gDsgOuA7kDrQOzA7YDtwOwA7oDsAO4A7oDtAOxA7sDtQO0A7wDtAO7A7wDuAOyA70DsgO5A70DrAO2A74DsQO3A7sDtgOzA78DswO1A78DuwO3A8ADtQO8A78DugO4A70DuQPBA70DtwO6A8ADvAO7A8IDvQPBA8MDvgO2A8QDwgO7A8UDuwPAA8UDrAO+A2IDwAO6A8YDugO9A8YDtgO/A8QDvwO8A8cDxgO9A8gDvQPDA8gDyQPDA8oDvAPCA8cDxwPCA8sDwgPFA8sDwwPJA8gDxQPAA8wDwAPGA8wDxgPIA8wDywPFA80DxAO/A84DzgO/A88DvwPHA88DxQPMA80DxwPLA9ADvgPEA9EDxwPQA88DzAPIA9IDyAPJA9ID0gPJA9MDxAPOA9EDywPNA9ADzQPMA9QD1APMA9UDzAPSA9UDYgO+A9YDvgPRA9YD0APNA9QDzwPQA9cDzgPPA9gD1QPSA9kD1APVA9oD1QPZA9oD0APUA9cD0QPOA9gD1wPUA9sDzwPXA9wD2APPA9wD2QPSA90D0gPTA90D1APaA9sD2gPZA94D2QPdA94D3gPdA98D2wPaA+AD2gPeA+AD2APcA+ED3APXA+ID1wPbA+MD1gPRA+QD0QPYA+QD4wPbA+UD1wPjA+ID4APeA+YD5gPeA+cD3gPfA+cD2wPgA+UD4APmA+gD3APiA+ED2APhA+QD5QPgA+gD6APmA+kD6QPmA+oD5gPnA+oD6gPnA+sD5wPsA+sDYgPWA+0D4wPlA+4D4QPiA+8D1gPkA+0D5QPoA+4D8APiA/ED4gPjA/ED6APpA/ID5APhA+8DYgPtA/MD4wPuA/ED7wPiA/AD7gPoA/ID6QPqA/QD5APvA/UD8gPpA/QD8QPuA/YD7gPyA/YD8gP0A/cD8APxA/gD5AP1A+0D+APxA/kD7wPwA/gD8QP2A/kD8gP3A/YD9QPvA/oD7wP4A/oD9gP3A/sD7QP1A/wD9QP6A/wD+AP5A/0D9gP7A/4D+QP2A/8D9gP+A/8D/QP5A/8D+gP4AwAEYgPzAwEE/gP7AwIE+AP9AwAE8wPtAwME7QP8AwME/QP/AwQEAAT9AwQEAAQEBAUE/wP+AwYE/gMCBAYEBAT/AwYE/AP6AwcE+gMABAcECAQJBAoE8wMDBAEEBwQABAUECQQCBAoEBgQCBAkEBAQGBAsEAwT8AwcEBAQLBAwEBgQJBA0EAwQHBAEEBgQNBAsEBQQEBAwEBQQMBA4ECQQIBA8EDQQJBBAECQQPBBAEBwQFBBEECAQSBA8EEgQTBBQEDAQLBBUECwQNBBUEBwQRBBYEBQQOBBEEDAQVBBcEDwQSBBgEEgQUBBgEAQQHBBYEDgQMBBkEDAQXBBkEYgMBBGEDEAQPBBoEEQQOBBkEDQQQBBsEDwQYBBoEFQQNBBsEGwQQBBwEEAQaBBwEGgQYBB0EHQQYBB4EFgQRBB8EFwQVBCAEFQQbBCAEAQQWBCEEHAQaBCIEAQQhBGEDGgQdBCIEFgQfBCEEEQQZBCMEEQQjBB8EGQQXBCAEIwQZBCQEGQQgBCQEIAQbBCUEGwQcBCUEHAQiBCYEHAQmBCcEIAQlBCgEIgQdBCYEJgQdBCkEKQQdBCoEJQQcBCcEIQQfBCsEYQMhBCwEJAQgBCgEIwQkBC0EYQMsBC4EHwQjBC0EIQQrBCwEHwQtBCsELQQkBC8EJAQoBC8EKAQlBDAEJQQnBDAEJwQmBDEEJwQxBDIEJgQpBDEEMQQpBDMEKQQqBDMEJwQyBDAELwQoBDQEKAQwBDQELAQrBDUELQQvBDYEMgQxBDcEYQMuBGADLgQsBDgEKwQtBDYENgQvBDQENwQxBDkEMQQzBDkEOQQzBDoEMAQyBDsEKwQ2BDUELAQ1BDgEOwQyBDcEOQQ6BDwENAQwBD0EMAQ7BD0ENAQ9BD4ENwQ5BD8EPwQ5BEAEOQQ8BEAENgQ0BD4EPQQ7BEEEOwQ3BEEEOAQ1BEIENQQ2BEMENgQ+BEMENwQ/BEEEQAQ8BEQELgQ4BEUENQRDBEIEYAMuBFkDLgRFBFkDPgQ9BEYEOARCBEUEPgRGBEcEPwRABEgEPQRBBEYERgRBBEkEQQQ/BEoEPwRIBEoEQwQ+BEsESwQ+BEcEQQRKBEkESARABEwEQAREBEwEQgRDBE0EQwRLBE0ERQRCBE0ERwRGBE4ESgRIBE8ESARMBE8ETgRGBFAERgRJBFAEWQNFBFEESQRKBFIESgRPBFIERQRNBFEEUARJBFMESQRSBFMETwRMBFQETARVBFQETQRLBFYESwRHBFYEVgRHBE4EUgRPBFcETgRQBFgEUwRSBFcEUARTBFgEUQRNBFkEVwRPBFQEWARTBFoEUwRXBFoETgRYBFsETQRWBFkEVgROBFwETgRbBFwEUQRZBF0EVwRUBF4EXgRUBF8EWQNRBF0EXwRUBGAEWwRYBGEEWgRXBGIEVwReBGIEXARbBGMEWARaBGEEWQRWBFwEWgRiBGEEWwRhBGMEXQRZBGQEYgReBGUEXgRfBGUEZQRfBGYEXARjBGcEWQRcBGQEYQRiBGUEYwRhBGgEaARhBGkEZgRfBGoEagRfBGsEXQRkBGwEYQRlBGkEZwRjBGgEWQNdBAUDZARcBGcEZQRmBG0EZgRqBG0EBQNdBGwEZwRoBG4EaQRlBG8EZQRtBG8EaARpBHAEagRrBG0EaQRvBHAEZARnBHEEbgRoBHIEcgRoBHMEaARwBHMEbwRtBHQEdARtBHUEbQRrBHUEbARkBHYEZwRuBHEEZARxBHYEcARvBBsDbwR0BBsDdAR1BCEDbgRyBHcEcwRwBBsDWQMFAwQDBQNsBHgEbAR2BHgEcQRuBHcEdwRyBBMDcgRzBBMDGwN0BB0DHQN0BB8DdAQhAx8DBQN4BAYDeAR2BHkEcQR3BHoEegR3BBIDdwQTAxIDEwNzBBYDFgNzBBkDcwQbAxkDdgRxBHsEcQR6BHsEfwP7An0DaQN6A3wDewR5BHYEHAMbAx0DfAR9BH4EfARWA1cDVwNWA0IDfwSABIEEggR9BIMEhASFBH8EfwSFBIAEhQSGBIAEhgSHBIAEgASHBIIEhwSIBIIEggSIBH0EhQSJBIYEhwR+BIgEiAR+BH0EhQRUA4kEiQRTA4YEhgRTA4cEiQRUA1MDhwRTA34EfgRWA3wEUwNVA34EVgN+BFUDUwM+A1UDggSBBIAEdQNrA4oEigRrA4sEigSLBIwEjASLBI0EjASNBI4EjgSNBI8EjgSPBJAEkASPBJEEkASRBJIEkgSRBJMEkgSTBJQElASTBJUElASVBJYElgSVBJcElgSXBJgEmASXBJkEmQSXBJoEmQSaBLUCtwKZBLUCtQKaBH8EmgSEBH8EtQJ/BLkCuQJ/BIEEuQKBBLgCuAKBBIIEuAKCBKwCrAKCBIMEmwSRBI8EmwScBJEEnASTBJEEnASdBJMEnQSVBJMEnQSeBJUEngSfBJUEnwSgBJUEoASXBJUEoAShBJcEoQSiBJcEogSaBJcEogSjBJoEowSEBJoEowSkBIQEpASFBIQEpASlBIUEpQRUA4UEpQSmBFQDpgRSA1QDpgSnBFIDpwRRA1IDpwSoBFEDqASpBFEDqQRQA1EDqQSqBFADqwSqBKkEqgRPA1ADqgSsBE8DrAROA08DrAStBE4DrQRNA04DrQSuBE0DrgRMA00DrgSvBEwDrwSwBEwDsARLA0wDsASxBEsDsQSyBEsDsgRqA0sDsgSzBGoDswRrA2oDswS0BGsDtASLBGsDtAS1BIsEtQS2BIsEtgSNBIsEtgSPBI0EtgSbBI8EtwS4BMkCuATLAskCuAS5BMsCuQSwAssCuQS6BLACugSxArACugS7BLECuwS3ArECuwS8BLcCvASZBLcCvAS9BJkEvQSYBJkEvQS+BJgEvgSWBJgEvgS/BJYEvwTABJYEwASUBJYEwQSUBMAEwQTCBJQEwgSSBJQEwgTDBJIEwwSQBJIEwwTEBJAExASOBJAExATFBI4ExQSMBI4ExQSKBIwExQTGBIoExgR1A4oExgTHBHUDxwTIBHUDyAR3A3UDyATJBHcDyQR4A3cDyQTKBHgDygS7AngDygTLBLsCywS9ArsCywTMBL0CzAS/Ar0CzATNBL8CzQTBAr8CzQTOBMECzgTDAsECzgTPBMMCzwTFAsMCzwTQBMUC0ATHAsUC0AS3BMcCtwTJAscC0QTSBF8D0gReA18D0gTTBF4D0wRcA14D0wTUBFwD1ARYA1wD1ATVBFgD1QQIA1gD1QTWBAgD1gQKAwgD1gTXBAoD1wQMAwoD1wTYBAwD2ATZBAwD2QQOAwwD2QQQAw4D2QTaBBAD2gTbBBAD2wQVAxAD2wTcBBUD3ATdBBUD3QQXAxUD3QTeBBcD3gQWAxcD3gTfBBYD3wQUAxYD4AQUA98E4AThBBQD4QQSAxQD4QTiBBID4gR6BBID4gTjBHoE4wR7BHoE4wTkBHsE5AR5BHsE5AR4BHkE5ATlBHgE5QQGA3gE5QTmBAYD5gQEAwYD5gRaAwQD5gTnBFoD5wRbA1oD5wToBFsD6ARdA1sD6ATRBF0D0QRfA10D6QT6Av8C6QTqBPoC6wT6AuoE6wTsBPoC7AT5AvoC7ATtBPkC7QT4AvkC7QT3AvgC7QTuBPcC7gT2AvcC7gTvBPYC7wT1AvYC7wTwBPUC8AT0AvUC8ATxBPQC8QRmA/QC8QTyBGYD8gTzBGYD8wRkA2YD8wT0BGQD9AT1BGQD9QT2BGQD9gRjA2QD9gT3BGMD9wRlA2MD9wT4BGUD+ARnA2UD+AT5BGcD+QRpA2cD+QT6BGkD+gT7BGkD+wR6A2kD+wR7A3oD+wT8BHsD/AR+A3sD/AT9BH4D/QR/A34D/QT7An8D/QT+BPsC/gT8AvsC/gT/BPwC/wQABfwCAAX+AvwCAAUBBf4CAQX/Av4CAQXpBP8CAgUDBQQFAgUEBQUFBgUCBQcFAgUFBQcFBwUFBQgFBgUHBQkFCQUHBQgFCQUIBQoFCgULBQwFDAUNBQkFCgUMBQkFCQUNBQ4FCQUOBQ8FCQUPBQYFBgUPBRAFBgUQBREFBgURBRIFBgUSBQIFAgUSBRMFAgUTBRQFFAUTBRUFAgUUBQMFFgUXBRgFFgUZBRcFGgUXBRsFFwXsAxsFGQXsAxcFGQUcBewDHAXrA+wDHAXqA+sDHAUdBeoDHQX0A+oDHQUeBfQDHgX3A/QDHgUfBfcDHwX7A/cDHwUgBfsDIAUCBPsDIAUhBQIEIQUKBAIEIQUIBAoEIQUiBQgEIgUSBAgEIgUjBRIEIwUkBRIEJAUTBBIEJAUlBRMEJQUmBRMEJgUnBRMEJQUoBSYFKAUpBSYF7APnAxsFGwXnAxoF3wPdA9MD0wPJA8oDygPDA8EDwQO5A68DrwO5A64DrwOpA6oDqgOfA5YDlgOPA4sDiwOFAwMDAwOFAwIDJgAqBSsFJgArBSwFJgAsBS0FJgAtBS4FJgAuBS8FJgAvBTAFJgAwBTEFJgAxBTIFJgAyBTMFMQUwBTQFJgAzBTUFNAUwBTYFNgUwBTcFNgU3BTgFJgA1BTkFOAU3BToFJgA5BTsFOgU3BTwFJgA7BT0FPAU3BT4FPAU+BT8FJgA9BUAFPwU+BUEFQQU+BUIFQgU+BUMFQgVDBUQFRAVDBUUFRgVEBUUFRwVGBUUFRwVFBUgFRwVIBUkFRwVJBUoFQAVHBUoFQAVKBUsFJgBABUsFJgBLBUwFJgBMBScAKQBNBU4FKQBPBU0FKQBQBU8FKQBRBVAFKQBSBVEFKQBTBVIFKQBUBVMFUwVVBVIFKQBWBVQFVQVXBVIFVwVYBVIFKQBZBVYFVwVaBVgFKQBbBVkFWgVcBVgFKQBdBVsFXAVeBVgFXgVfBVgFKQBgBV0FXgVhBV8FKQBiBWAFYQVjBV8FYwVkBV8FZAVlBV8FZQVmBV8FZQVnBWYFaAVnBWUFaAVpBWcFaAVqBWkFYgVqBWgFYgVrBWoFKQBrBWIFKQBsBWsFKQAqAGwFKgBMBWwFKgAnAEwFKQBOBSoFKQAqBSYAKwUqBU4FTgVNBSsFLAUrBU0FTQVPBSwFLQUsBU8FTwVQBS0FLgUtBVAFUAVRBS4FLwUuBVEFUQVSBS8FMAUvBVIFUgVYBTAFNwUwBVgFWAVfBTcFPgU3BV8FXwVmBT4FQwU+BWYFZgVnBUMFRQVDBWcFSAVFBWcFZwVpBUgFSQVIBWkFaQVqBUkFSgVJBWoFagVrBUoFSwVKBWsFawVsBUsFTAVLBWwFbQUsAG4FbQUuACwAbwVwBSsAbwUrAC0AKwBwBXEFKwBxBXIFKwByBXMFKwBzBXQFKwB0BXUFKwB1BXYFKwB2BXcFdwV2BXgFKwB3BXkFeAV2BXoFKwB5BXsFegV2BXwFfAV2BX0FfAV9BX4FKwB7BX8FfgV9BYAFKwB/BYEFgAV9BYIFKwCBBYMFgAWCBYQFKwCDBYUFhAWCBYYFKwCFBYcFhgWCBYgFhgWIBYkFiQWIBYoFigWIBYsFiwWIBYwFjAWIBY0FjgWMBY0FjgWNBY8FjgWPBZAFjgWQBZEFhwWOBZEFhwWRBZIFKwCHBZIFKwCSBW4FKwBuBSwALQCTBW8FLQCUBZMFLQCVBZQFLQCWBZUFLQCXBZYFLQCYBZcFLQCZBZgFLQCaBZkFmQWbBZgFLQCcBZoFmwWdBZgFnQWeBZgFLQCfBZwFnQWgBZ4FLQChBZ8FoAWiBZ4FogWjBZ4FLQCkBaEFogWlBaMFLQCmBaQFpQWnBaMFLQCoBaYFLQCpBagFpwWqBaMFqgWrBaMFqgWsBasFrAWtBasFrQWuBasFrwWuBa0FrwWwBa4FrwWxBbAFqQWxBa8FqQWyBbEFLQCyBakFLQAuALIFLgBtBbIFsgVtBW4FbgWSBbIFkgWRBbIFsQWyBZEFkQWQBbEFsAWxBZAFkAWPBbAFrgWwBY8FjwWNBa4FjQWIBa4FqwWuBYgFiAWCBasFowWrBYIFggV9BaMFngWjBX0FfQV2BZ4FmAWeBXYFdgV1BZgFlwWYBXUFdQV0BZcFlgWXBXQFdAVzBZYFlQWWBXMFlAWVBXMFcwVyBZQFkwWUBXIFcgVxBZMFcQVwBZMFbwWTBXAFQgVEBWUFZQVkBUIFZAVjBUIFQQVCBWMFPwVBBWMFYwVhBT8FPAU/BWEFYQVeBTwFOgU8BV4FXgVcBToFOAU6BVwFXAVaBTgFNgU4BVoFWgVXBTYFNAU2BVcFVwVVBTQFVQVTBTQFMQU0BVMFUwVUBTEFMgUxBVQFMwUyBVQFVAVWBTMFNQUzBVYFVgVZBTUFWQVbBTUFOQU1BVsFWwVdBTkFOwU5BV0FXQVgBTsFPQU7BWAFYAViBT0FQAU9BWIFYgVoBUAFRwVABWgFRgVHBWgFaAVlBUYFRAVGBWUFrwWtBYwFjAWOBa8FjgWHBa8FqQWvBYcFhwWFBakFqAWpBYUFhQWDBagFpgWoBYMFgwWBBaYFpAWmBYEFgQV/BaQFoQWkBX8FfwV7BaEFnwWhBXsFnAWfBXsFewV5BZwFmgWcBXkFeQV3BZoFmQWaBXcFdwV4BZkFmwWZBXgFeAV6BZsFnQWbBXoFegV8BZ0FoAWdBXwFfAV+BaAFogWgBX4FfgWABaIFpQWiBYAFgAWEBaUFpwWlBYQFhAWGBacFqgWnBYYFhgWJBaoFiQWKBaoFrAWqBYoFigWLBawFrQWsBYsFiwWMBa0FswVCALQFQgC1BbQFQgC2BbUFQgC3BbYFQgC4BbcFQgC5BbgFQgC6BbkFuQW7BbgFQgC8BboFuwW9BbgFQgC+BbwFvQW/BbgFQgDABb4FQgDBBcAFvwXCBbgFwgXDBbgFxAVHAMUFxgVHAMQFxwVHAMYFwQVHAMcFQgBHAMEFRwDIBcUFxQXIBckFyQXIBcMFwwXIBbgFRwDKBcgFRwBLAMoFSwDLBcoFSwDMBcsFzAXNBcsFzAXOBc0FzgXPBc0FAAADAEIAQgCzBQAAzgXMBRwAGQAcAMwFzAVLABkAzgUbAM8FzgUcABsAyAXKBRUAFwAVAMoFGAAXAMoFygXLBRgAGgAYAMsFywXNBRoAGwAaAM0FzQXPBRsAFQC4BcgFFQAFALgFtAW1BQEAAgABALUFtQW2BQIABAACALYFtgW3BQQABQAEALcFtwW4BQUAswW0BQEAswUBAAAAEQAQAMUFxQXJBREAFgARAMkFyQXDBRYADwAWAMMFwwXCBQ8ADQAPAMIFwgW/BQ0ACwANAL8FvwW9BQsACQALAL0FvQW7BQkABgAJALsFuwW5BQYAuQW6BQYABwAGALoFCAAHALoFugW8BQgAvAW+BQgACgAIAL4FvgXABQoADAAKAMAFwAXBBQwADgAMAMEFwQXHBQ4AFAAOAMcFxwXGBRQAxgXEBRQAEwAUAMQFxAXFBRMAEAATAMUFdANzA0EAQQBDAHQDcgN0A0MAQwBAAHIDQAA+AHIDcQNyAz4APgA8AHEDbwNxAzwAPAA6AG8DbQNvAzoAOgA4AG0DbANtAzgAOAA5AGwDOQA7AGwDbgNsAzsAOwA9AG4DcANuAz0APQA/AHADPwBFAHADeQNwA0UAdgN5A0UARQBEAHYDcwN2A0QARABBAHMDCwUKBdAF0QXQBdIF0gXQBQgF0AUKBQgF0gUIBdMF0wUIBdQF1AUIBQUF1AUFBdUF1QUFBdYF1gUFBdcF1wUFBdgF2AUFBQQFIQN1BGsEawRfBGAEYARUBFUEVQRMBEQERAQ8BDoEOgQzBCoEKgQdBB4EHgQYBBQEJwUUBBME2QXaBdsF2wXaBQ4FDQXbBQ4FDgXaBdwFDgXcBQ8FDwXcBd0FDwXdBRAFEAXdBd4FEAXeBREFEQXeBRIFEgXeBd8FEgXfBRMFEwXfBeAFEwXgBeEFEwXhBeIFEwXiBRUF4gXhBeMFJQUkBSgFJAUjBSgFIwUiBSgFIgXaBSgFIgUhBdoFIQXcBdoFIQXdBdwFIQUgBd0FIAXeBd0FIAUfBd4FHwXfBd4FHwXgBd8FHwUeBeAFHgXhBeAFHgUdBeEFHQUcBeEFHAUZBeEFGQUWBeEFdwLRBdIFdwLSBXgCeALSBdMFeALTBXkCeQLTBdQFeQLUBXoCegLUBXsCewLUBdUFewLVBXwCfALVBdYFfALWBX0CfQLWBdcFfQLXBX4CfgLXBdgFcALkBXECcQLkBXICcgLkBeUFcgLlBeYFcgLmBXMCcwLmBecFcwLnBXQCdALnBegFdALoBekFdALpBXUCdQLpBScFdQInBeoFdQLqBXYCdgLqBesF6wXqBewFdgLrBe0F7AXqBdkFdgLtBXcCdwLtBdEFfgLYBe4FfgLuBe8F4wXwBfEF8QXwBe8F7wXwBX8CfgLvBX8CfwLwBRoFfwIaBfIFfwLyBYACgALyBfMFgALzBYECgQLzBfQFgQL0BYICggL0BfUFggL1BfYFggL2BWkCaQL2BfcFaQL3BWgCaAL3BfgFaAL4BWcC2gXZBeoFFgUYBfAFagKUApMCagKTAmsCawKTAmwCbAKTAvkF+QWTAvoFbAL5BfsFbAL7BW0CbQL7BfwFbQL8BW4CbgL8Bf0FbgL9BW8CbwL9Bf4FbwL+Bf8FbwL/BXACcAL/BeQF6gUoBdoF8AXhBRYFZwL4BQAGZwIABgEGZwIBBmYCZgIBBgIGZgICBmUCZQICBgMGZQIDBgQGBAYFBmUCZQIFBmQCZAIFBmMCYwIFBo8CBQYGBo8CYwKPAvQAKQUoBeoF4wXhBfAFkwKSApECkwKRAvoF+gWRAgcGBwaRApACBwaQAggGCAaQAoMACAaDAAkGCQaDAAoGCgaDAIIACgaCADQBCgY0AQsGCwY0ATMBCwYzAQwGDAYzASEBDAYhAQ0GDQYhAWgADQZoAA4GDgZoAGkADgZpAPoADgb6AA8GDwb6APYADwb2ABAGEAb2APUAEAb1ABEGEQb1ABIGEgb1AMgAEgbIAI0CEgaNAhMGEwaNAvMAEwbzAAYGBgbzAI4CBgaOAo8CFAbZBdsFFAYVBtkFFQbsBdkFFgYXBvEFFwbjBfEFFwbiBeMF7AUVBusFFQYLBesFCwUYBusFGQbQBdEFGQbRBe0FFwUaBfAFGgYaBecDGgbyBRoFGwbYBQQFGwbuBdgF8QXvBRYGFgbvBQMFAwXvBRwGHQYUBCcFHQYnBekFJgXqBScFqgSrBKwErASrBK0ErQSrBK4ErgSrBB4GHgarBB8GrgQeBiAGHwarBCEGIQarBCIGIQYiBiMGrgQgBiQGIQYjBiUGrgQkBq8ErwQkBrAEJQYjBiYGsAQkBicGJgYjBigGsAQnBikGsAQpBrEEKAYjBioGsQQpBisGKgYjBiwGsQQrBrIEsgQrBi0GsgQtBrMEswQtBi4GLwYwBp4EMAYxBp4EMQYsBp4ELAYjBp4EswQuBjIGLwaeBDMGMwaeBDIGMgaeBLQEswQyBrQEtASeBJ0EtASdBLUEtQSdBJwEtQScBLYEtgScBJsEngQ0Bp8EngQjBjQGxQTEBMYExgTEBMMExgTDBMIExgTCBMcExwTCBMEExwTBBDUGxwQ1BjYGNQbBBDcGxwQ2BsgEyAQ2BjgGNwbBBDkGyAQ4BskEyQQ4BjoGOQbBBDsGOwbBBDwGyQQ6Bj0GyQQ9BsoEPAbBBD4GygQ9BssEywQ9Bj8GywQ/BswEzAQ/BkAGQQZCBkMGQgY+BkMGPgbBBEMGQQZDBkQGzARABs0EzQRABkUGQQZEBkYGzQRFBkcGRgZEBkgGzQRHBkkGSQZIBs4ESAZEBs4EzQRJBs4EzgREBs8EzwREBtAESgbBBMAESgZDBsEEDgZLBkwGDgZMBg0GSgZNBkMGRAZDBk0GDgYPBksGTgZLBg8GTwZOBg8GDwYQBk8GUAZPBhAGUQY0BiMGIwYiBlEGTAZSBg0GDAYNBlIGUgZTBgwGCwYMBlMG9gT1BPQE9gT0BPcE9wT0BPME9wTzBPgE+ATzBPIE+ATyBPEE+ATxBFQG+ARUBlUGVAbxBFYG+ARVBvkE+QRVBlcG+QRXBvoEVgbxBPAE+gRXBlgGVgbwBFkG+gRYBvsEWQbwBFoG+wRYBlsGWgbwBO8EWgbvBFwG+wRbBvwE/ARbBl0GXAbvBF4GXgbvBO4E/ARdBl8GXgbuBGAGYAbuBGEG/ARfBv0EYQbuBO0E/QRfBmIG/QRiBmMGYQbtBGQG/QRjBmUGZAbtBGYGZgbtBGUGZQbtBP4E/QRlBv4E/gTtBOwE/gTsBP8E/wTsBOsEAAXrBOoEAAX/BOsEZwZoBgUGZwYFBgQGEQYSBmkGagZpBhIGEgYTBmoGawZqBhMGEwYGBmsGbAZrBgYGaAZsBgYGBgYFBmgGtwREBk0GtwTQBEQGaQZQBhAGaQYQBhEGqQRRBiIGqQQiBqsEbQYLBlMGbQYKBgsGbQZuBgoGCQYKBm4GbgZvBgkGCAYJBm8GbwZwBggGBwYIBnAGcAZxBgcG+gUHBnEGcQZyBvoF4ATcBOEE4QTcBNsE4QTbBOIE4gTbBNoE4gTaBHMG4gRzBnQGcwbaBHUG4gR0BuMEdQbaBNkE4wR0BnYGdQbZBHcG4wR2BngG4wR4BuQEdwbZBNgE5AR4BnkGdwbYBHoGegbYBNcE5AR5BnsGegbXBHwG5AR7BuUE5QR7Bn0GfAbXBNYEfAbWBH4G5QR9BuYE5gR9Bn8GfgbWBIAGgAbWBNUE5gR/BoEGgAbVBIIG5gSBBoMGggbVBNQEggbUBIMGgwbUBOcE5gSDBucE5wTUBNME5wTTBOgE6ATTBNIE6ATSBNEE3wTdBNwE3wTcBOAEhAb6BXIGhAb5BfoFJgUpBeoFFwXwBRgF7QXrBRkGGAYZBusFhQYdBukF6QXoBYUG6AXnBYUGhgaFBucF5wXmBYYGhwaGBuYF5gXlBYcGiAaHBuUF5QXkBYgGiQaIBuQFigaJBuQF5AX/BYoGiwaKBv8F/wX+BYsGjAaLBv4F/gX9BYwGjQaMBv0F/QX8BY0G/AX7BY0GjgaNBvsF+wX5BY4GhAaOBvkF8wXyBRoGGgaPBvMF9AXzBY8GjwaQBvQFkAaRBvQF9QX0BZEG9gX1BZEGkQaSBvYF9wX2BZIGkgaTBvcFkwaUBvcF+AX3BZQGlAaVBvgFAAb4BZUGlQaWBgAGAQYABpYGlgaXBgEGAgYBBpcGlwaYBgIGAwYCBpgGmAZnBgMGBAYDBmcGGwYcBu4F7wXuBRwGwAS/BL4EwAS+BL0EwAS9BLwEwAS8BEoGSga8BE0GTQa8BLsETQa7BLoETQa6BLkETQa5BLgETQa4BLcEqQSoBKcEqQSnBKYEqQSmBKUEqQSlBFEGUQalBDQGNAalBKQENAakBKMENAajBKIENAaiBKEENAahBKAENAagBJ8E4gUXBhUFFwYUBRUF2wUNBRQGFAYNBQwFhAZyBnAGhAZwBo4GjgZwBo0GjQZwBiEDIQNwBiADIANwBkkDjQYhA4wGjAYhA2sEjAZrBGAEjAZgBIsGiwZgBFUEiwZVBIoGigZVBEQEigZEBIkGiQZEBIgGiAZEBDoEiAY6BIcGhwY6BCoEhwYqBIYGhgYqBB4EhgYeBIUGhQYeBBQEhQYUBB0GGgbnA98DGgbfA48GjwbfA9MDjwbTA5AGkAbTA8oDkAbKA5EGkQbKA8EDkQbBA5IGkgbBA68DkgavA5MGkwavA5QGlAavA6oDlAaqA5UGlQaqA5YDlQaWA5YGlgaWA4sDlgaLAwMDAwPzApcGlgYDA5cGlwbzApgGmAbzAmgG8wLwAmgGmAZoBmcGcAZvBm4GcAZuBkkDSQNuBkgDSANuBkcDRwNuBm0GRwNtBkoDSgNtBlMGSgNTBlcDVwNTBlIGVwNSBnwEfARSBkwGfARMBn0EfQRMBoMEgwRMBqwCrAJMBksGrAJLBqoCqgJLBk4GqgJOBqcCpwJOBk8GpwJPBqgCqAJPBlAGqAJQBvEC8QJQBmkG8QJpBvIC8gJpBvAC8AJpBmoG8AJqBmsG8AJrBmwG8AJsBmgGcgZxBnAGGwYEBRwGHAYEBQMFGAYLBRkGGQYLBdAFAAXqBOkEAAXpBAEF3QTfBN4ECwUVBhQGCwUUBgwFFAUXBhYGFAUWBgMFtwBJBkcGtwBHBrYAtgBHBkUGtgBFBrQAtABFBkAGtABABrIAsgBABj8GsgA/BrEAsQA/Bj0GsQA9BjoGsQA6BkYARgA6BjgGRgA4BkgASAA4BjYGSAA2BkwATAA2Bk0ATQA2BjUGTQA1BjcGTQA3Bk8ATwA3BjkGTwA5BlEAUQA5BjsGUQA7BlMAUwA7BjwGUwA8BlUAVQA8Bj4GVQA+BqYCpgI+BkIGpgJCBqUCpQJCBkEGpQJBBqQCpAJBBroAugBBBkYGugBGBkgGugBIBrgAuABIBrcAtwBIBkkGTgAyBkoASgAyBi4GSgAuBkkASQAuBi0GSQAtBjYANgAtBisGKwZqADYAagArBikGagApBmwAbAApBicGbAAnBm0AbQAnBiQGbQAkBm8AbwAkBiAGbwAgBnAAcAAgBh4GcAAeBnEAcQAeBh8GcQAfBnMAcwAfBiEGcwAhBnQAdAAhBjIBMgEhBiUGMgElBjEBMQElBiYGMQEmBlYAVgAmBigGVgAoBlQAVAAoBioGVAAqBiwGVAAsBlIAUgAsBjEGUgAxBlAAUAAxBjAGUAAwBi8GUAAvBk4ATgAvBjMGTgAzBjIGjAJlBmMGjAJjBooCigJjBmIGigJiBogCiAJiBl8GiAJfBocChwJfBl0GhwJdBkcBRwFdBlsGRwFbBoUChQJbBlgGhQJYBjkBOQFYBlcGOQFXBjMAMwBXBlUGMwBVBjEAMQBVBlQGMQBUBjIAMgBUBlYGMgBWBjQANABWBoMCgwJWBlkGgwJZBloGgwJaBoQChAJaBlwGhAJcBl4GhAJeBoYChgJeBmAGhgJgBokCiQJgBmEGiQJhBosCiwJhBmQGiwJkBmYGiwJmBowCjAJmBmUGJACDBiAAIACDBoEGIACBBh8AHwCBBn8GHwB/Bh0AHQB/Bn0GHQB9BpcClwJ9BnsGlwJ7BpkCmQJ7BnkGmQJ5BpwCnAJ5BngGnAJ4BnYGnAJ2Bp4CngJ2BqACoAJ2BnQGoAJ0BqECoQJ0BnMGoQJzBp8CnwJzBnUGnwJ1Bp0CnQJ1BncGnQJ3BpsCmwJ3BnoGmwJ6BpoCmgJ6BpgCmAJ6BnwGmAJ8BpYClgJ8Bn4GlgJ+BpUClQJ+BoAGlQKABiEAIQCABoIGIQCCBiIAIgCCBiQAJACCBoMG"},lid_screws0:{o:[-2.2419,-2.248,-2.5],s:.00037384603646906236,p:"mS52GwAA7y59FwAAmS6EEwAAmC1SHwAAmC2oDwAA8yv0IgAA8ysGDAAA9SbXBQAA9SYjKQAAMSCtAQAAMSBOLQAAbBgAAAAAbBj6LgAAihACAQAAihD4LQAAcgmWBAAAcglkKgAA8gNTCgAA8gOnJAAAAQLODQAArQBqHQAArQCREQAAAAB8GQAAAAB/FQAA7y59Fx8amS6EEx8amC2oDx8atym4CB8awCN4Ax8aMSCtAR8abBgAAB8acBQrAB8a1wx/Ah8acgmWBB8a8gNTCh8aAQLODR8arQCRER8aAAB/FR8aAAB8GR8arQBqHR8aAQIsIR8adAbCJx8a1wx7LB8acBTPLh8abBj6Lh8aMSBOLR8awCOCKx8atylCJh8amC1SHx8amS52Gx8atgoBFh8atgr6GB8aZgscEx8aZgveGx8auwx0EB8auwyGHh8apA4uDh8apA7NIB8aBhFnDB8aBhGTIh8awRM6Cx8awRPAIx8arha2Ch8arhZEJB8aphniCh8aphkYJB8afxy8Cx8afxw+Ix8aEh85DR8aEh/BIR8aOyFDDx8aOyG3Hx8a3SK+ER8a3SI8HR8a4SOJFB8a4SNxGh8aOiR9Fx8aOiR9F///4SNxGv//3SI8Hf//OyG3H///Eh/BIf//fxw+I///phkYJP//rhZEJP//wRPAI///BhGTIv//pA7NIP//uwyGHv//ZgveG///tgr6GP//tgoBFv//ZgscE///uwx0EP//pA4uDv//BhFnDP//wRM6C///rha2Cv//phniCv//fxy8C///Eh85Df//OyFDD///3SK+Ef//4SOJFP//",i:"AAABAAIAAAACAAMAAwACAAQAAwAEAAUABQAEAAYABQAGAAcABQAHAAgACAAHAAkACAAJAAoACgAJAAsACgALAAwADAALAA0ADAANAA4ADgANAA8ADgAPABAAEAAPABEAEAARABIAEgARABMAEgATABQAFAATABUAFAAVABYAFgAVABcAGAAZAAEAAgABABkAGQAaAAIABAACABoABgAEABoAGgAbAAYABwAGABsAGwAcAAcACQAHABwAHAAdAAkACwAJAB0AHQAeAAsAHgAfAAsADQALAB8AHwAgAA0ADwANACAAIAAhAA8AEQAPACEAIQAiABEAIgAjABEAEwARACMAIwAkABMAFQATACQAJAAlABUAFwAVACUAJQAmABcAFgAXACYAJgAnABYAFAAWACcAJwAoABQAEgAUACgAKAApABIAEAASACkAKQAqABAADgAQACoAKgArAA4ADAAOACsAKwAsAAwACgAMACwALAAtAAoALQAuAAoACAAKAC4ALgAvAAgABQAIAC8ALwAwAAUAAwAFADAAMAAxAAMAAAADADEAMQAYAAAAAQAAABgAJQAkACYAJAAnACYAJAAjACcAIwAoACcAIwAiACgAIgAhACgAIQApACgAIQAyACkAMgAzACkAIQA0ADIAMwA1ACkAIQA2ADQANQA3ACkAIQAgADYANwAqACkAIAA4ADYANwA5ACoAIAAfADgAHwA6ADgAOQA7ACoAHwA8ADoAOwA9ACoAPQArACoAHwA+ADwAPQA/ACsAHwAeAD4APwAsACsAHgBAAD4APwBBACwAHgAdAEAAHQBCAEAAQQBDACwAHQBEAEIAQwBFACwARQAtACwAHQBGAEQARQBHAC0AHQBIAEYARwBJAC0AHQAcAEgASQAuAC0AHABKAEgASQBLAC4AHABMAEoASwBMAC4ATAAbAC4AHAAbAEwAGwAvAC4AGwAaAC8AGgAwAC8AGgAZADAAGQAxADAAGQAYADEATABLAE0ATgBNAEsASwBJAE4ATwBOAEkASQBHAE8AUABPAEcARwBFAFAAUQBQAEUARQBDAFEAUgBRAEMAQwBBAFIAUwBSAEEAQQA/AFMAVABTAD8APwA9AFQAVQBUAD0APQA7AFUAVgBVADsAOwA5AFYAVwBWADkAOQA3AFcAWABXADcANwA1AFgAWQBYADUANQAzAFkAWgBZADMAMwAyAFoAWwBaADIAMgA0AFsAXABbADQANAA2AFwAXQBcADYANgA4AF0AXgBdADgAOAA6AF4AXwBeADoAOgA8AF8AYABfADwAPAA+AGAAYQBgAD4APgBAAGEAYgBhAEAAQABCAGIAYwBiAEIAQgBEAGMAZABjAEQARABGAGQAZQBkAEYARgBIAGUAZgBlAEgASABKAGYAZwBmAEoASgBMAGcATQBnAEwATgBnAE0ATgBPAGcATwBmAGcATwBQAGYAUABlAGYAUABRAGUAUQBkAGUAUQBSAGQAUgBjAGQAUgBTAGMAUwBiAGMAUwBUAGIAVABhAGIAVABVAGEAVQBgAGEAVQBWAGAAVgBfAGAAVgBXAF8AVwBeAF8AVwBYAF4AWABdAF4AWABZAF0AWQBcAF0AWQBaAFwAWgBbAFwA"},manifold:{o:[-11.4903,-96,-40],s:.00035080905727166153,p:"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",i:"AAABAAIAAgABAAMAAwABAAQAAAACAAUABAABAAYAAAAFAAcABgABAAgAAAAHAAkACAABAAoAAAAJAAsACgABAAwAAAALAA0ADAABAA4AAAANAA8ADgABABAAAAAPABEAEAABABIAAAARABMAEgABABQAAAATABUAFAABABYAFwAYABkAGAAaABkAGgAbABkAGwAcABkAHAAdABkAHgAXABkAHwAeABkAIAAfABkAIQAgABkAIgAhABkAIwAiABkAJAAjABkAFQAkABkAAAAVABkAGQAdACUAHQAmACUAJgAnACUAJwAWACUAFgABACUAKAApACoAKgApACsAKgArACwALAArAC0ALAAtAC4ALgAtAC8ALgAvADAAMAAvADEAMAAxADIAMgAxADMAMgAzADQANAAzADUANAA1ADYANgA1ADcANgA3ADgANgA4ADkAOAA3ADoANgA5ADsAOgA3ADwAOwA5AD0AOgA8AD4AOwA9AD8APgA8AEAAOwA/AAEAAQA/AEEAQAA8AEIAQgA8AEMAAQBBAEQAQgBDAEUAAQBEAEYARQBDAEcAAQBGAEgARwBDAEkAAQBIAEoASQBDAEsAAQBKAEwASwBDAE0ATQBDAE4ATwBOAFAATgBDAFAAUQBPAFAATABRAFAAAQBMAFAAUABDAFIAAQBQAFMAUgBDAFQAAQBTAFUAVABDAFYAAQBVAFcAVgBDAFgAAQBXAFkAWABDAFoAAQBZAFsAWgBDAFwAWwBdACUAAQBbACUAXABDAF4AJQBdAF8AXABeAGAAJQBfAGEAYABeAGIAJQBhAGMAYgBeAGQAJQBjAGUAZABeAGYAJQBlAGcAZgBeAGcAZwBeAGgAJQBnAGgAaABeAGkAaABpAGoAagBpAGsAagBrAGwAbABrAG0AbABtAG4AbgBtAG8AbgBvAHAAcABvAHEAcABxAHIAcgBxAHMAcgBzAHQAdABzAHUAdAB1AHYAdgB1AHcAdgB3AHgAeAB3AHkAegAZACUAJQBoAHoAewB6AGgAaABqAHsAfAB7AGoAagBsAHwAfQB8AGwAbABuAH0AfgB9AG4AbgBwAH4AfwB+AHAAcAByAH8AgAB/AHIAcgB0AIAAgQCAAHQAdAB2AIEAggCBAHYAdgB4AIIAggB5AIMAggB4AHkAaQBeAIQAhACFAGkAawBpAIUAhQCGAGsAbQBrAIYAhgCHAG0AbwBtAIcAhwCIAG8AcQBvAIgAiACJAHEAcwBxAIkAiQCKAHMAdQBzAIoAigCLAHUAdwB1AIsAiwCDAHcAeQB3AIMAjACNAEMAjQCOAEMAjgCPAEMAjwCQAEMAkACRAEMAkQCSAEMAkwCSAJEAlACSAJMAkgCVAEMAkgCWAJUAkgCXAJYAlgCYAJUAkgCZAJcAmACaAJUAkgCbAJkAmgCcAJUAkgCdAJsAnACeAJUAkgCfAJ0AngCgAJUAkgChAJ8AoACiAJUAkgCjAKEAogCkAJUAkgClAKMApgCnAKgAqQCnAKYApQCnAKkAkgCnAKUApwCqAKgAqgCrAKgAqACrAKwArACrAKQApACrAJUAqgCtAKsAqwCuAJUAkgCvAKcAqgCwAK0AsACxAK0ArgCyAJUAsACzALEAswC0ALEAsgC1AJUAswC2ALQAtgC3ALQAtQC4AJUAtgC5ALcAuQC6ALcAuAC7AJUAuQC8ALoAvAC9ALoAuwC+AJUAvAC/AL0AvwDAAL0AvwDBAMAAwQDCAMAAwQDDAMIAwwDEAMIAwwDFAMQAxQDGAMQAxQDHAMYAxgDIAMkAyQDIAMoAygDIAMsAywDIAMwAzADIAL4AxwDIAMYAzQDIAMcAzgDIAM0AzgDPAMgAyADQAL4AzgDRAM8A0ADSAL4AvgDSAJUAzgDTANEAzgDUANMA0gDVAJUAzgDWANQA1QDXAJUAzgDYANYAzgDZANgA2gDbANwA3ADbAN0A3QDbAN4A3gDbAN8A3wDbANcA1wDbAJUA4ADbANoA4QDbAOAA2QDbAOEA2QCEANsAzgCEANkAlACvAJIAlQDiAEMAlQDjAOIA4gDkAEMAlQDlAOMA5ADmAEMAlQDnAOUA5gDoAEMAlQDpAOcA6ADqAEMAlQDrAOkA6gDsAEMA7ADtAEMA7gDbAO8A7wDbAPAA8ADbAPEA8gDbAO4A8wDbAPIA9ADbAPMA9QDbAPQA6wDbAPUAlQDbAOsA2wBeAPEA8QBeAO0A7QBeAEMAhABeANsAQwD2AIwAQwA8APYAPAD3APYAPAD4APcA+QD6APsA+wD6APwA+QD4APoAPAD6APgAPAA3APoANwD9APoANwA1AP0ANQD+AP0ANQAzAP4AMwD/AP4AMwAxAP8AMQAvAP8ALwAAAf8ALwAtAAABLQABAQABLQArAAEBKwACAQEBKwApAAIBAwECASkAAwEpACgAAAAEAQEAOwABAAQBBAEFATsANgA7AAUBBQEGATYANAA2AAYBBgEHATQAMgA0AAcBBwEIATIAMAAyAAgBCAEJATAACQEKATAALgAwAAoBCgELAS4ALAAuAAsBCwEMASwADAENASwAKgAsAA0BDQEDASoAKAAqAAMBDgEPAZEAkwCRAA8BlACTAA8BDwEQAZQAEAERAZQAEgGUABEBEQETARIBFAESARMBEwEVARQBFgEUARUBFQEXARYBGAEWARcBFwEZARgBGgEYARkBGQEbARoBHAEaARsBGwEdARwBHgEcAR0BHQEfAR4BIAEeAR8BHwEhASABIgEgASEBIQEjASIBJAEiASMBIwElASQBJgEkASUBJQEnASYBKAEmAScBJwEpASgBKgEoASkBKQErASoBLAEqASsBKwEtASwBjAAsAS0BLQEuAYwALgEvAYwAjQCMAC8BLwEwAY0AjgCNADABMAExAY4AjwCOADEBMQEyAY8AkACPADIBMgEOAZAAkQCQAA4BMwE0ATUBNAE2ATUBNgE3ATUBNgE4ATcBOAE5ATcBOQE6ATcBOgE7ATcBOwE8ATcBPAE9ATcBPQE+ATcBPwFAAT4BPgFAATcBQQFAAT8BQAFCATcBQQFDAUABQgFEATcBRAFFATcBRQFGATcBRgFHATcBRwFIATcBRwFJAUgBSQFKAUgBSgFLAUgBSgFMAUsBSgFNAUwBTQFOAUwBTgFPAUwBTwFQAUwBTwFRAVABUQFSAVABUgFTAVABUgFUAVMBVAFVAVMBVAFWAVUBVgFXAVUBVgGDAFcBVgGCAIMASAFLAVgBWQFYAUsBWgFZAUsBSwFMAVoBUAFaAUwBWAFbAUgBXAFYAVkBWQFaAVwBXQFcAVoBWgFQAV0BXgFfAVsBWwFYAV4BYAFeAVgBWAFcAWABYQFcAV0BXQFQAWEBUwFhAVABYgFjAV8BXwFeAWIBZAFiAV4BXgFgAWQBZQFkAWABYAFcAWUBZgFlAVwBXAFhAWYBZwFoAWMBYwFiAWcBaQFnAWIBYgFkAWkBagFpAWQBZAFlAWoBZgFqAWUBZgFhAWsBYQFTAWsBVQFrAVMBbAFtAWgBaAFnAWwBbgFsAWcBZwFpAW4BaQFqAW4BbwFuAWoBagFmAW8BcAFvAWYBZgFrAXABcQFwAWsBawFVAXEBVwFxAVUBbQFsAXIBcwFyAWwBbAFuAXMBdAFzAW4BbgFvAXQBdQF0AW8BdgF1AW8BbwFwAXYBcAFxAXYBgwBxAVcBcgFzAYQAhQCEAHMBhgCFAHMBcwF0AYYAhwCGAHQBdAF1AYcAiACHAHUBdQF2AYgAiQCIAHYBigCJAHYBdgFxAYoAiwCKAHEBcQGDAIsASAF3ATcBSAFbAXcBWwF4AXcBWwFfAXgBXwFjAXgBYwF5AXgBYwFoAXkBaAF6AXkBaAFtAXoBbQF7AXoBbQFyAXsBcgF8AXsBcgGEAHwBhAB9AXwBhADOAH0BzgCvAH0BrwCUAH0BlAD8AH0BrwDOAH4BfgHOAH8BfgF/AYABfgGAAYEBgQGAAYIBgQGCAYMB/AD6AH0BfQH6AHwB+gD9AHwBhAF8Af0A/QD+AIQBhQGEAf4A/gD/AIUBhgGFAf8A/wAAAYYBhwGGAQABAAEBAYcBAQECAYcBiAGHAQIBiQF7AXwBfAGEAYkBigGJAYQBhAGFAYoBiwGKAYUBhQGGAYsBjAGLAYYBhgGHAYwBjQGMAYcBhwGIAY0BjgGNAYgBewGJAXoBjwF6AYkBiQGKAY8BkAGPAYoBigGLAZABkQGQAYsBkgGRAYsBiwGMAZIBkwGSAYwBjAGNAZMBlAGTAY0BjQGOAZQBegGPAXkBlQF5AY8BjwGQAZUBkQGVAZABkQGSAZYBlwGWAZIBkgGTAZcBmAGXAZMBkwGUAZgBmQF4AXkBeQGVAZkBmgGZAZUBlQGRAZoBmwGaAZEBkQGWAZsBnAGbAZYBlgGXAZwBnQGcAZcBlwGYAZ0BngGaAZsBmwGcAZ4BnwGeAZwBnAGdAZ8BeAGZAXcBoAF3AZkBmQGaAaABmgGeAaABNQGeAZ8BdwGgATcBngE3AaABNQE3AZ4BNQGhATMBNQGfAaEBnwGdAaEBnQGiAaEBnQGYAaIBmAGUAaIBlAGjAaIBlAGOAaMBjgGIAaMBiAEDAaMBiAECAQMBQQGkAUMBpAGlAUMBpQGmAUMBpQGnAaYBpwGoAaYBpwGpAagBqQGqAagBqwGqAakBqgGsAagBqAGsAa0BqgGuAawBrgGvAawBrwGwAawBrwEAALABAAAZALABsQGyAc4AzgDNALEBzQDHALEBswGxAccAxwDFALMBtAGzAcUAxQDDALQBtQG0AcMAwwDBALUBtgG1AcEAwQC/ALYBtwG2Ab8AvwC8ALcBuAG3AbwAvAC5ALgBuQG4AbkAuQC2ALkBugG5AbYAtgCzALoBuwG6AbMAswCwALsBvAG7AbAAsACqALwBvQG8AaoAvgG9AaoAqgCnAL4BvwG+AacAwAG/AacApwCvAMABwQHAAa8ArwB+AcEBwgHBAX4BfgGBAcIBwwHCAYEBgQGDAcMBxAHDAYMBgwGCAcQBxQHEAYIBggGAAcUBxgHFAYABgAF/AcYBxwHGAX8BfwHOAMcBsgHHAc4AIgEkASABIAEkASYBIAEmAR4BHgEmASgBHgEoARwBHAEoASoBHAEqAcgByAEqAckBHAHIAcoByQEqAcsBHAHKARoBywEqASwBGgHKAfwAywEsAcwBGgH8ABgBzAEsAfYA9gAsAYwAGAH8ABYBFgH8ABQBFAH8ABIBEgH8AJQAvwHAAb4BwAG9Ab4BwAHBAb0BwQG8Ab0BwQHCAbwBwgG7AbwBwgHNAbsBzQHOAbsBwgHPAc0BzgHQAbsBwgHDAc8B0AG6AbsBwwHRAc8B0AHSAboBwwHEAdEB0gG5AboBxAHTAdEB0gHUAbkBxAHVAdMB1AHWAbkBxAHFAdUB1gG4AbkBxQHXAdUB1gHYAbgBxQHZAdcB2AHaAbgB2QHGAdsBxQHGAdkBxgG3AdsB2wG3AdoB2gG3AbgBxgHHAbcBxwG2AbcBxwGyAbYBsgG1AbYBsgGxAbUBsQG0AbUBsQGzAbQBIQEfASMBHwElASMBHwEdASUBHQEnASUBHQEbAScBGwEpAScBGwHcASkB3AHdASkBGwHeAdwB3QHfASkBGwEZAd4B3wErASkBGQHgAd4B3wHhASsBGQEXAeAB4QEtASsBFwHiAeAB4QHjAS0BFwHkAeIB4wHlAS0BFwEVAeQB5QEuAS0BFQHmAeQB5QHnAS4BFQHoAeYB5wHpAS4B6AETAeoBFQETAegBEwEvAeoB6gEvAekB6QEvAS4BEwERAS8BEQEwAS8BEQEQATABEAExATABEAEPATEBDwEyATEBDwEOATIB6wHsARcAGAAXAOwB7AHtARgAGgAYAO0B7QHuARoAGwAaAO4B7gHvARsAHAAbAO8B7wHwARwAHQAcAPAB8AHxAR0AJgAdAPEB8QHyASYAJwAmAPIB8gHzAScAFgAnAPMB8wH0ARYA9AH1ARYAFAAWAPUB9QH2ARQAEgAUAPYB9gH3ARIAEAASAPcB9wH4ARAADgAQAPgB+AH5AQ4ADAAOAPkB+QH6AQwACgAMAPoB+gH7AQoACAAKAPsB+wH8AQgABgAIAPwB/AH9AQYABAAGAP0B/QH+AQQAAwAEAP4B/gH/AQMAAgADAP8B/wEAAgIAAAIBAgIABQACAAECAQICAgUABwAFAAICAgIDAgcACQAHAAMCAwIEAgkACwAJAAQCBAIFAgsADQALAAUCBQIGAg0ADwANAAYCBgIHAg8AEQAPAAcCBwIIAhEAEwARAAgCCAIJAhMAFQATAAkCCQIKAhUACgILAhUAJAAVAAsCCwIMAiQAIwAkAAwCDAINAiMAIgAjAA0CDQIOAiIAIQAiAA4CDgIPAiEAIAAhAA8CDwIQAiAAHwAgABACEAIRAh8AHgAfABECEQLrAR4AFwAeAOsBEgITAhQCEwIVAhQCEwIWAhUCFgIXAhUCFgIYAhcCGAIZAhcCGAIaAhkCGgL/ARkC/wH+ARkCGgIAAv8B/gH9ARkCGgIbAgAC/QEcAhkCGwIBAgAC/QH8ARwCGwICAgEC/AH7ARwCGwIDAgIC+wH6ARwC+gEdAhwCGwIEAgMC+gH5AR0CGwIFAgQC+QH4AR0CGwIeAgUCHgIGAgUC+AH3AR0CHgIfAgYC9wEgAh0CHwIHAgYC9wH2ASACHwIhAgcC9gEiAiACIQIIAgcC9gH1ASICIQIjAggC9QEkAiICIwIJAggC9QH0ASQCIwIlAgkC9AEmAiQCJQIKAgkC9AHzASYC8wEnAiYCJQILAgoC8wHyAScCJQIMAgsC8gHxAScCJQIoAgwCKAINAgwC8QHwAScCKAIpAg0C8AEqAicCKQIOAg0C8AHvASoCKQIrAg4C7wEsAioCKwIPAg4C7wHuASwCKwIQAg8C7gHtASwCKwIRAhAC7QHsASwCEQItAusBKwItAhECLQIuAusB6wEuAuwB7AEuAiwCLQIvAi4CLwIwAi4CLwIxAjACMQIyAjACMQIzAjICMwI0AjICMwI1AjQCNQI2AjQCNAI2AjcCNAI3AjICMgI3AjgCMgI4AjACMAI4AjkCMAI5Ai4CLgI5AjoCLgI6AjsCLgI7AiwCLAI7AjwCLAI8AioCKgI8Aj0CKgI9AicCJwI9Aj4CJwI+Aj8CJwI/AiYCJgI/AiQCJAI/AkACJAJAAiICIgJAAkECIgJBAiACIAJBAkICIAJCAh0CHQJCAkMCHQJDAhwCHAJDAkQCHAJEAhkCGQJEAkUCGQJFAkYCGQJGAhcCFwJGAkcCFwJHAhUCFQJHAkgCFQJIAhQCFAJIAkkCFAJJAhICEgJJAkoCEgJKAhMCEwJKAksCEwJLAhYCFgJLAkwCFgJMAhgCGAJMAk0CGAJNAhoCGgJNAk4CGgJOAk8CGgJPAhsCGwJPAlACUAJRAhsCGwJRAlICGwJSAh4CHgJSAh8CHwJSAlMCHwJTAiECIQJTAlQCIQJUAiMCIwJUAiUCJQJUAlUCJQJVAlYCJQJWAigCKAJWAikCKQJWAlcCKQJXAisCKwJXAi0CLQJXAlgCLQJYAlkCLQJZAi8CLwJZAloCLwJaAjECMQJaAlsCMQJbAjMCMwJbAjYCMwI2AjUCSgJJAksCSwJJAkgCSwJIAkwCTAJIAkcCTAJHAk0CTQJHAkYCTQJGAlwCXAJGAkUCTQJcAl0CXQJcAl4CXgJcAl8CYAJfAlICXwJcAlICUQJgAlICUgJcAmECUgJhAmICUgJiAmMCUgJjAlMCUwJjAmQCZQJTAmYCZgJTAmcCZgJnAmgCUwJlAlQCVAJlAmkCaAJnAmoCagJnAmsCVAJpAmwCagJrAm0CbQJrAm4CVAJsAm8CbQJuAnACcAJuAnECcAJxAnICcgJxAnMCVAJvAnQCcgJzAnUCdQJzAnYCVAJ0AncCdQJ2AngCeAJ2AnkCeAJ5AnoCVAJ3AnoCVAJ6AlUCVQJ7AlYCVgJ7AnwCVgJ8An0CVgJ9An4CVgJ+An8CVgJ/AlcCWAJXAlkCWQJXAloCWgJXAlsCWwJXAjYCgAJ7AlUCXAJFAkQCXAJEAkMCXAJDAoECgQJDAoICggJDAoMCgwJDAkICgwJCAoQChAJCAoUChQJCAoYChgJCAmcCUwKGAmcCZwJCAocChwJCAogChwKIAokCiQKIAooCiAJCAosCiwJCAkECiQKKAowCjAKKAo0CjAKNAo4CjgKNAo8CiwJBApACjgKPApECkQKPApICkAJBAkACkQKSApMCkwKSApQCkAJAApUCkwKUApYClgKUApcClQJAApgClgKXApkCmQKXApoCmAJAApsCmQKaApwCmwJAApwCnAJAAj8CmQKcAj8CmQI/AoACegKZAoACegKAAlUCgAI/Ap0CnQI/Ap4CngI/Ap8CnwI/AqACoAI/Aj4CoAI+AqECoQI+Aj0CoQI9AjwCVwKhAjwCVwI8AjsCVwI7AjoCVwI6AjkCVwI5AjgCVwI4AjcCVwI3AjYCZAKGAlMCeQKZAnoCfwKhAlcCnAKiApsCmwKiAqMCmwKjApgCmAKjAqQCmAKkAqUCmAKlApUClQKlApACkAKlAqYCkAKmAqcCkAKnAosCiwKnAqgCiwKoAogCiAKoAqkCiAKpAqoCiAKqAooCigKqAqsCigKrAo0CjQKrAqwCjQKsAo8CjwKsAq0CjwKtApICkgKtAq4CkgKuApQClAKuAq8ClAKvApcClwKvArAClwKwApoCmgKwArECmgKxApwCnAKxAqIChgKyAoUChQKyArMChQKzArQChQK0AoQChAK0ArUChAK1AoMCgwK1ArYCgwK2ArcCgwK3AoICggK3ArgCggK4AoECgQK4ArkCgQK5AlwCXAK5AroCXAK6ArsCXAK7AmECYQK7ArwCYQK8Ar0CYQK9AmICYgK9Ar4CYgK+AmMCYwK+Ar8CYwK/AsACYwLAAmQCZALAAsECZALBAoYChgLBArICwgLDApkCwwLEApkClgKZAsQCxALFApYCkwKWAsUCxQLGApMCkQKTAsYCxgLHApECjgKRAscCxwLIAo4CjAKOAsgCyALJAowCiQKMAskCyQLKAokChwKJAsoCygLLAocCZwKHAssCywLMAmcCzALNAmcCawJnAs0CzQLOAmsCbgJrAs4CzgLPAm4CcQJuAs8CzwLQAnECcwJxAtAC0ALRAnMCdgJzAtEC0QLSAnYCeQJ2AtIC0gLCAnkCmQJ5AsICoQLTAtQCoQLUAtUCoQLVAqACoALVAtYCoALWAp8CnwLWAtcCnwLXAp4CngLXAtgCngLYAtkCngLZAp0CnQLZAtoCnQLaAoACgALaAtsCgALbAtwCgALcAnsCewLcAt0CewLdAt4CewLeAnwCfALeAt8CfALfAuACfALgAn0CfQLgAuECfQLhAuICfQLiAn4CfgLiAtMCfgLTAn8CfwLTAqECegLjAngCeALjAuQCeALkAnUCdQLkAuUCdQLlAnICcgLlAuYCcgLmAnACcALmAucCcALnAm0CbQLnAugCbQLoAmoCagLoAukCagLpAmgCaALpAuoCaALqAmYCZgLqAusCZgLrAmUCZQLrAuwCZQLsAu0CZQLtAmkCaQLtAu4CaQLuAu8CaQLvAmwCbALvAm8CbwLvAvACbwLwAnQCdALwAvECdALxAncCdwLxAvICdwLyAnoCegLyAuMCywLKAswCzALKAskCzALJAvMC8wLJAvQCzALzAvUC9ALJAvYCzAL1As0C9gLJAsgCzQL1AvcC9gLIAvgCzQL3As4C+ALIAscCzgL3AvkC+ALHAvoCzgL5As8C+gLHAsYCzwL5AvsC+gLGAvwCzwL7AtAC/ALGAsUC0AL7Av0C/ALFAv4C0AL9AtEC/gLFAsQC0QL9Av8C/gLEAgAD0QL/AgEDAAPEAgEDAQPEAtIC0QIBA9IC0gLEAsMC0gLDAsICAgMDA+4A8gDuAAMDAwMEA/IA8wDyAAQDBAMFA/MA9ADzAAUDBQMGA/QA9QD0AAYDBgMHA/UA6wD1AAcDBwMIA+sACAMJA+sA6QDrAAkDCQMKA+kA5wDpAAoDCgMLA+cA5QDnAAsDCwMMA+UA4wDlAAwDDAMNA+MA4gDjAA0DDQMOA+IADgMPA+IA5ADiAA8DDwMQA+QA5gDkABADEAMRA+YA6ADmABEDEQMSA+gA6gDoABIDEgMTA+oA7ADqABMDEwMUA+wA7QDsABQDFAMVA+0A8QDtABUDFQMWA/EAFgMXA/EA8ADxABcDFwMYA/AA7wDwABgDGAMCA+8A7gDvAAIDGQMaA6YAqQCmABoDGgMbA6kApQCpABsDGwMcA6UAHAMdA6UAowClAB0DHQMeA6MAoQCjAB4DHgMfA6EAnwChAB8DHwMgA58AnQCfACADIAMhA50AmwCdACEDIQMiA5sAmQCbACIDIgMjA5kAlwCZACMDIwMkA5cAlgCXACQDJAMlA5YAJQMmA5YAmACWACYDJgMnA5gAmgCYACcDJwMoA5oAnACaACgDKAMpA5wAngCcACkDKQMqA54AoACeACoDKgMrA6AAogCgACsDKwMsA6IApACiACwDLAMtA6QArACkAC0DLQMuA6wAqACsAC4DLgMvA6gALwMZA6gApgCoABkDMAMxA8YAMQMyA8YAxADGADIDMgMzA8QAwgDEADMDMwM0A8IAwADCADQDNAM1A8AAvQDAADUDNQM2A70AugC9ADYDNgM3A7oAtwC6ADcDNwM4A7cAtAC3ADgDOAM5A7QAsQC0ADkDOQM6A7EArQCxADoDOgM7A60AqwCtADsDOwM8A6sAPAM9A6sArgCrAD0DPQM+A64AsgCuAD4DPgM/A7IAtQCyAD8DPwNAA7UAuAC1AEADQANBA7gAuwC4AEEDQQNCA7sAvgC7AEIDQgNDA74AzAC+AEMDQwNEA8wAywDMAEQDRANFA8sAygDLAEUDRQNGA8oAyQDKAEYDRgMwA8kAxgDJADADRwNIA9oA4ADaAEgDSANJA+AA4QDgAEkDSQNKA+EA2QDhAEoDSgNLA9kASwNMA9kA2ADZAEwDTANNA9gA1gDYAE0DTQNOA9YA1ADWAE4DTgNPA9QA0wDUAE8DTwNQA9MA0QDTAFADUANRA9EAzwDRAFEDUQNSA88AyADPAFIDUgNTA8gAUwNUA8gA0ADIAFQDVANVA9AA0gDQAFUDVQNWA9IAVgNXA9IA1QDSAFcDVwNYA9UA1wDVAFgDWANZA9cAWQNaA9cA3wDXAFoDWgNbA98A3gDfAFsDWwNcA94A3QDeAFwDXANdA90A3ADdAF0DXQNHA9wA2gDcAEcDDQMMAw4DDAMPAw4DDAMLAw8DCwMQAw8DCwMKAxADCgMRAxADCgNeAxEDXgNfAxEDCgNgA14DXwNhAxEDCgMJA2ADYQMSAxEDCQNiA2ADYQNjAxIDCQMIA2IDYwMTAxIDCANkA2IDYwNlAxMDCANmA2QDZQNnAxMDCAMHA2YDZwMUAxMDBwNoA2YDZwNpAxQDBwNqA2gDaQNrAxQDagMGA2wDBwMGA2oDBgMVA2wDbAMVA2sDawMVAxQDBgMFAxUDBQMWAxUDBQMEAxYDBAMXAxYDBAMDAxcDAwMYAxcDAwMCAxgDJAMjAyUDIwMmAyUDIwMiAyYDIgMnAyYDIgMhAycDIQMoAycDIQNtAygDbQNuAygDIQNvA20DbgNwAygDIQMgA28DcAMpAygDIANxA28DcANyAykDIAMfA3EDcgMqAykDHwNzA3EDcgN0AyoDHwN1A3MDdAN2AyoDHwMeA3UDdgMrAyoDHgN3A3UDdgN4AysDHgN5A3cDeAN6AysDeQMdA3sDHgMdA3kDHQMsA3sDewMsA3oDegMsAysDHQMcAywDHAMtAywDHAMbAy0DGwMuAy0DGwMaAy4DGgMvAy4DGgMZAy8DOwM6AzwDOgM9AzwDOgM5Az0DOQM+Az0DOQM4Az4DOAM/Az4DOAN8Az8DfAN9Az8DOAN+A3wDfQN/Az8DOAM3A34DfwNAAz8DNwOAA34DfwOBA0ADNwM2A4ADgQNBA0ADNgOCA4ADgQODA0EDNgOEA4IDgwOFA0EDNgM1A4QDhQNCA0EDNQOGA4QDhQOHA0IDNQOIA4YDhwOJA0IDiAM0A4oDNQM0A4gDNANDA4oDigNDA4kDiQNDA0IDNAMzA0MDMwNEA0MDMwMyA0QDMgNFA0QDMgMxA0UDMQNGA0UDMQMwA0YDUgNRA1MDUQNUA1MDUQNQA1QDUANVA1QDUANPA1UDTwNWA1UDTwOLA1YDiwOMA1YDTwONA4sDjAOOA1YDTwNOA40DjgNXA1YDTgOPA40DjgOQA1cDTgNNA48DkANYA1cDTQORA48DkAOSA1gDTQOTA5EDkgOUA1gDTQNMA5MDlANZA1gDTAOVA5MDlAOWA1kDTAOXA5UDlgOYA1kDlwNLA5kDTANLA5cDSwNaA5kDmQNaA5gDmANaA1kDSwNKA1oDSgNbA1oDSgNJA1sDSQNcA1sDSQNIA1wDSANdA1wDSANHA10DigOJAwEDAAMBA4kDiQOHAwAD/gIAA4cDhwOFA/4C/AL+AoUDhQODA/wC+gL8AoMDgwOBA/oC+AL6AoEDgQN/A/gC9gL4An8DfwN9A/YC9AL2An0DfQN8A/QC8wL0AnwDfAN+A/MC9QLzAn4DfgOAA/UC9wL1AoADgAOCA/cC+QL3AoIDggOEA/kC+wL5AoQDhAOGA/sC/QL7AoYDhgOIA/0C/wL9AogDiAOKA/8CAQP/AooDmgN7A3oDmgN6A5sDmwN6A3gDmwN4A5wDnAN4A3YDnAN2A50DnQN2A3QDnQN0A54DngN0A3IDngNyA3ADngNwA58DnwNwA24DnwNuA6ADoANuA20DoANtA6EDoQNtA28DoQNvA6IDogNvA3EDogNxA6MDowNxA3MDowNzA3UDowN1A6QDpAN1A6UDpQN1A3cDpQN3A3kDpQN5A5oDmgN5A3sDvQK8AqYDuAK3AqcDvQKmA74CpwO3ArYCpwO2AqgDpgOoA78CvgKmA78CvwKoA7UCqAO2ArUCvwK1AsACwAK1ArQCwAK0AsECwQK0ArMCwQKzArICqAOmA6kDqAOpA6oDqgOpA6sDqgOrA6wDrAOrA60DrQOaA6wDrAOaA5sDrAObA6oDqgObA5wDqgOcA6gDqAOcA6cDpwOdA7gCuAKdA64DuAKuA68DuAKvA7kCuQKvA7ADuQKwA7oCugKwA7EDugKxA7sCuwKxA7IDuwKyA7wCvAKyA6MDvAKjA6YDpgOjA6QDpgOkA6UDpgOlA6kDqQOlA6sDqwOlA60DrQOlA5oDpwOcA50DogOjA7IDsQOiA7IDnwOwA68DrwOuA58DoQOiA7EDsQOwA6EDoAOhA7ADnwOgA7ADngOfA64DrgOdA54DswOLA7QDtAOLA7UDtQOLA40DtQONA48DtQOPA7YDtgOPA5EDtgORA7cDtwORA5MDtwOTA7gDuAOTA5UDuAOVA7kDuQOVA5cDuQOXA7oDugOXA5kDugOZA7sDuwOZA5gDuwOYA7wDvAOYA5YDvAOWA70DvQOWA5QDvQOUA74DvgOUA5IDvgOSA78DvwOSA5ADvwOQA44DvwOOA8ADwAOOA4wDwAOMA7MDswOMA4sD3ALbAt0C3QLbAtoC3QLaAt4C3gLaAtkC3gLZAt8C3wLZAtgC3wLYAsEDwQPYAsID3wLBA8MDwgPYAsQD3wLDA+ACxAPYAtcC4ALDA+ECxAPXAtYC4QLDA+ICwgPFA8EDwgPGA8UDxgPHA8UDxgPIA8cDyAO0A8cDxwO0A8UDxQO0A7YDxQO2A8EDwQO2A8MDwwO2A7cDwwO3A8kDwwPJA+IC4gLJA8oD4gLKA9MC0wLKA8sD0wLLA9QC1ALLA8wD1ALMA9UC1QLMA80D1QLNA84D1QLOA9YC1gLOA8QDxAPOA74DxAO+A8IDvgO/A8IDwgO/A8YDxgO/A8ADxgPAA7MDxgOzA8gDyAOzA7QDvQO+A84DzQO9A84DywPKA8wDygPJA7gDtQO2A7QDvAO9A80DzQPMA7wDuwO8A8wDugO7A8wDzAPKA7oDuQO6A8oDygO4A7kDyQO3A7gDzwPUAdAD0APUAdIB0APSAdAB0APQAdED0QPQAc4B0QPOAc0B0gPNAc8B0gPPAdMD0wPPAdEB0wPRAdMB0wPTAdQD1APTAdUB1APVAdUD1QPVAdcB1QPXAdYD1gPXAdkB1gPZAdcD1wPZAdsB2wHaAdgD2APaAdgB2APYAc8DzwPYAdYBzwPWAdQB7ALrAtkD7ALZA+0C2QPrAuoC2QPqAtoD7QLZA+4C2gPqAukC2gPpAugC2gPoAucC2gPnAuYC2gPmAuUC2gPlAtsD3APbA/IC2wPlAvIC8QLcA/IC8gLlAuQC8gLkAuMC3QPaA9sD3QPeA9oD3gPfA9oD3wPgA9oD3wPPA9AD3wPQA+AD4APQA9oD2gPQA9ED2gPRA9kD2QPRA9ID2QPSA+ED2QPhA+4C4QPiA+4C7gLiA+8C7wLiA+MD7wLjA+QD7wLkA/AC8ALkA+UD8ALlA+YD8ALmA/EC8QLmA9cD8QLXA9wD3APXA9sD2wPXA9gD2wPYA90D3QPYA88D3QPPA94D3gPPA98D1gPXA+YD1QPWA+YD5gPlA9UD1APVA+UD5QPkA9QD5APjA9QD0wPUA+MD4wPiA9MD4gPhA9MD4QPSA9MD2wHYA9cD0gPRA80B5wNkA2YD5wNmA+gD6ANmA2gD6ANoA+kD6QNoA2oD6QNqA+oD6gNqA2wD6gNsA2sD6gNrA+sD6wNrA2kD6wNpA+wD7ANpA2cD7ANnA2UD7ANlA+0D7QNlA2MD7QNjA+4D7gNjA2ED7gNhA+8D7wNhA18D7wNfA/AD8ANfA14D8ANeA/ED8QNeA2AD8QNgA2ID8QNiA+cD5wNiA2QDqgKpAvIDqgLyA6sC8gOpAqgC8gOoAvMDqwLyA/QDqwL0A6wC8wOoAqcCrAL0A60CrQL0A64CrgL0A68CrwL0A7ACsAL0A/UD9QP2A7ECsAL1A7ECsQL2A6MC9gOkAqMCsQKjAqIC9AP3A/UD9AP4A/cD9AP5A/gD+QP6A/gD+gPnA/gD+APnA+gD+APoA/cD9wPoA+kD9wPpA/UD9QPpA+oD9QPqA/YD9gPqA6QCpALqA/sDpAL7A6UCpQL7A/wDpQL8A/0DpQL9A6YCpgL9A/4DpgL+A6cCpwL+A/8DpwL/A/MD8wP/A/AD8wPwA/ID8gPwA/ED8gPxA/QD9APxA/kD+QPxA+cD+QPnA/oD8AP/A+8D7gPvA/8D/wP+A+4D7QPuA/4D/gP9A+0D7APtA/0D/QP8A+wD/AP7A+wD6wPsA/sD+wPqA+sDAATpAQEEAQTpAecBAQTnAeUBAQTlAfYA9gDlAeMBAgT2APcA9gDjAcwBzAHjAeEBAgT3AAMEzAHhAcsBywHhAd8BAwT3APgAAwT4AAQEywHfAckByQHfAd0BBAT4AAUEyQHdAcgByAHdAdwBBQT4AAYEBgT4APkABgT5AAcEyAHcAcoBygHcAd4BBwT5APsABwT7AAgEygHeAfwA/ADeAeABCAT7AAkECQT7APwA/ADgAeIB4gHkAfwACQT8AAoE5AEKBPwACgTkAQsECwTkAeYBCwTmAegBCwToAQwEDAToAeoBXwIABF4CXgIABAEEXgIBBF0CXQIBBAIEXQICBE0CTQICBA0ETQINBE4CTgINBA4ETgIOBA8ETgIPBE8CTwIPBBAETwIQBBEETwIRBBIEEgQRBAoEEgQKBFACUAIKBAsEUAILBFECUQILBGACYAILBAwEYAIMBF8CXwIMBAAEUAJPAhIECAQKBBEEEQQQBAgEEwQIBBAEEAQPBBMEDwQOBBMEFAQTBA4EDgQNBBQEAwQNBAIECQQKBAgEBwQIBBMEBgQHBBMEEwQUBAYEBQQGBBQEBAQFBBQEFAQNBAQEAwQEBA0EAgQBBPYArwEEAQAArgEVBK8BqgEWBK4BrgEWBBUEqwEXBKoBFQQYBK8BrwEYBAQBGAQFAQQBFwQZBKoBqgEZBBYEGAQGAQUBGQQaBBYEFgQaBBUEGgQbBBUEFQQbBBgEGwQcBBgEGAQcBAYBHQQeBBcEFwQeBBkEHAQHAQYBHgQfBBkEGQQfBBoEGgQgBBsEGwQgBBwEHAQgBAcBIAQIAQcBHwQhBBoEGgQhBCAEIAQJAQgBHQQiBB4EIQQjBCAEHgQkBB8EHwQkBCEEIwQlBCAEIAQlBAkBJQQKAQkBHQQmBCIEHgQiBCQEJAQnBCEEIQQnBCMEIgQoBCQEJAQoBCcEJQQLAQoBJwQpBCMEIwQpBCUEKQQqBCUEJQQqBAsBKgQMAQsBJgShASIEKAQrBCcEJwQrBCkEKgQNAQwBoQErBCIEIgQrBCgEKwQsBCkEKQQsBCoEJgQzAaEBKgQsBA0BLAQDAQ0BKwSjASwEoQGiASsEowErBKIBowEDASwELQQ/AS4ELgQ/AT4BLgQ+AS8ELwQ+ATAEMAQ+AT0BMAQ9ATEEMQQ9ATwBMQQ8ATIEMgQ8ATsBMgQ7ATMEMwQ7AToBMwQ6ATQENAQ6ATUENQQ6ATkBNQQ5ATYENgQ5ATcENwQ5ATgBNwQ4ATgEOAQ4ATkEOQQ4ATYBOQQ2AToEOgQ2ATsEOwQ2ATQBOwQ0ATwEPAQ0ATMBPAQzAT0EPQQzAT4EPgQzASYEPgQmBD8EPwQmBB0EPwQdBEAEQAQdBEEEQQQdBBcEQQQXBEIEQgQXBEMEQwQXBKsBQwSrAUQERASrAUUERQSrAakBRQSpAUYERgSpAacBRgSnAUcERwSnAaUBRwSlAUgESASlAaQBSASkAUkESQSkAUoESgSkAUEBSgRBAUsESwRBAUwETARBAT8BTAQ/AS0ETQROBE8ATgBPAE4ETgRPBE4ATwRQBE4ATQBOAFAEUARRBE0ASwBNAFEEUQRSBEsASQBLAFIEUgRTBEkARwBJAFMEUwRUBEcARQBHAFQEVARVBEUAQgBFAFUEVQRWBEIAQABCAFYEVgRXBEAAPgBAAFcEVwRYBD4AOgA+AFgEWARZBDoAOAA6AFkEWQRaBDgAOQA4AFoEWgRbBDkAPQA5AFsEWwRcBD0APwA9AFwEXARdBD8AQQA/AF0EXQReBEEARABBAF4EXgRfBEQARgBEAF8EXwRgBEYASABGAGAEYARhBEgASgBIAGEEYQRiBEoATABKAGIEYgRjBEwAYwRkBEwAUQBMAGQEZARNBFEATwBRAE0EPgQ8BD0EPgQ/BDwEPwQ7BDwEPwRABDsEQAQ6BDsEQARBBDoEQQQ5BDoEQQRZBDkEQQRCBFkEWQQ4BDkEQgRaBFkEWQRYBDgEQgRbBFoEWARXBDgEQgRcBFsEVwRWBDgEQgRDBFwEVgQ3BDgEQwRdBFwEVgRVBDcEQwREBF0EVQQ2BDcERAReBF0EVQRUBDYERARFBF4ERQRfBF4EVARTBDYEUwQ1BDYERQRgBF8EUwRSBDUERQRGBGAEUgQ0BDUERgRhBGAEUgRRBDQERgRHBGEEUQQzBDQERwRiBGEEUQRQBDMERwRjBGIEUARPBDMERwRkBGMETwROBDMERwRIBGQETgQyBDMESARNBGQETgRNBDIETQRJBDIESARJBE0ESQQxBDIESQRKBDEESgQwBDEESgRLBDAESwQvBDAESwRMBC8ETAQuBC8ETAQtBC4EZQROAWYEZgROAU0BZgRNAWcEZwRNAWgEaARNAUoBaARKAWkEaQRKAWoEagRKAUkBagRJAWsEawRJAWwEbARJAUcBbARHAW0EbQRHAW4EbgRHAUYBbgRGAW8EbwRGAUUBbwRFAXAEcARFAXEEcQRFAUQBcQREAXIEcgREAXMEcwREAUIBcwRCAXQEdARCAXUEdQRCAUABdQRAAXYEdgRAAXcEdwRAAUMBdwRDAXgEeARDAXkEeQRDAaYBeQSmAXoEegSmAXsEewSmAagBewSoAXwEfASoAX0EfQSoAa0BfQStAX4EfgStAX8EfwStAYAEfwSABIEEgQSABIIEgQSCBIMEgwSCBIQEgwSEBIUEhQSEBIYEhQSGBIcEhwSGBIgEhwSIBIkEiQSIBGUEZQSIBE4BVAGKBFYBTwGLBFEBUQGMBFIBigSNBFYBVgGNBIIAjQSBAIIAUgGOBFQBVAGOBIoEiwSMBFEBjASPBFIBUgGPBI4EjQSAAIEATgGIBE8BjgSQBIoEigSQBI0EkASRBI0EjQSRBIAAjwSSBI4EjgSSBJAEjASTBI8ETwGIBIsEkQR/AIAAkwSUBI8EjwSUBJIEkgSVBJAEkASVBJEEiwSWBIwEjASWBJMElQSXBJEEkQSXBH8AlwR+AH8AiASGBIsEiwSGBJYElASYBJIEkgSYBJUElwR9AH4AhgSEBJYEkwSZBJQElASZBJgElQSaBJcElwSaBH0AlgSZBJMEmASbBJUElQSbBJoEmQScBJgEmAScBJsEhASZBJYEmgR8AH0AhASCBJkEmwSdBJoEmgSdBHwAnQR7AHwAmQSeBJwEnASfBJsEmwSfBJ0EggSABJkEmQSABJ4EnASeBJ8EnwR6AJ0EnQR6AHsAgAStAZ4EnwSwAXoAsAEZAHoAngSsAZ8ErAGwAZ8ErQGsAZ4EoAShBGcAZgBnAKEEoQSiBGYAZABmAKIEogSjBGQAYgBkAKMEowSkBGIAYABiAKQEpASlBGAAXABgAKUEpQSmBFwApgSnBFwAWgBcAKcEpwSoBFoAWABaAKgEqASpBFgAVgBYAKkEqQSqBFYAVABWAKoEqgSrBFQAUgBUAKsEqwSsBFIAUABSAKwErAStBFAArQSuBFAAUwBQAK4ErgSvBFMAVQBTAK8ErwSwBFUAVwBVALAEsASxBFcAWQBXALEEsQSyBFkAWwBZALIEsgSzBFsAXQBbALMEswS0BF0AXwBdALQEtAS1BF8AYQBfALUEtQS2BGEAYwBhALYEtgS3BGMAZQBjALcEtwSgBGUAZwBlAKAEdgR0BHUEdgR3BHQEdwRzBHQEdwR4BHMEeARyBHMEeAR5BHIEeQRxBHIEeQSsBHEEeQR6BKwErARwBHEEegStBKwErASrBHAEegSuBK0EqwSqBHAEegSvBK4EqgSpBHAEegR7BK8EqQRvBHAEewSwBK8EqQSoBG8EewR8BLAEqARuBG8EfASxBLAEqASnBG4EfAR9BLEEfQSyBLEEpwSmBG4EpgRtBG4EfQSzBLIEpgSlBG0EfQR+BLMEpQRsBG0EfgS0BLMEpQSkBGwEfgR/BLQEpARrBGwEfwS1BLQEpASjBGsEfwS2BLUEowSiBGsEfwS3BLYEogShBGsEfwSBBLcEoQRqBGsEgQSgBLcEoQSgBGoEoASDBGoEgQSDBKAEgwRpBGoEgwSFBGkEhQRoBGkEhQSHBGgEhwRnBGgEhwSJBGcEiQRmBGcEiQRlBGYEDATqAQAEAATqAekB"},mount:{o:[-14.7905,-85.9955,-22],s:.0019225679564787066,p:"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",i:"AAABAAIAAwACAAEAAQAEAAMABQADAAQABAAGAAUABwAFAAYACAAHAAYABgAJAAgACgAIAAkACQALAAoADAAKAAsACwANAAwADgAMAA0ADQAPAA4AEAARABIAEAASABMAEAATABQAEAAUABUAEAAVABYAEAAWABcAEAAXABgAEAAYABkAGAAXABoAEAAZABsAEAAbABwAGgAXAB0AHQAXAB4AEAAcAB8AHgAXACAAEAAfACEAIAAXACIAEAAhACMAEAAjACQAIgAXACUAEAAkACYAEAAmACcAJQAXACgAEAAnACkAKAAXACoAKgAXACsAKwAXACwALAAXAC0ALgAtAAIALQAXAAIALgACAAMALgADAAUALgAFAAcALgAHAAgALgAIAAoALgAKAAwALgAMAA4ALgAOAC8AMAAuAC8AMQAwAC8AMgAxAC8AKQAyAC8AEAApAC8AMwA0ADUAMwA2ADQAMwA3ADYAMwA4ADcAMwA5ADgAMwA6ADkAMwA7ADoAMwA8ADsAMwA9ADwAMwA+AD0APAA/ADsAMwBAAD4APwBBADsAMwBCAEAAMwBDAEIAQQBEADsAMwBFAEMAMwBGAEUARABHADsAMwBIAEYARwBJADsASQBKADsASgBLADsASwBMADsATABNADsATQBOADsATgAAADsATgABAAAATgAEAAEATgAGAAQATgAJAAYATgALAAkATgANAAsATgBPAA0AUABPAE4AUQBPAFAAUgBPAFEAUwBPAFIAVABPAFMAVQBPAFQASABPAFUAMwBPAEgATwAPAA0AAgA7AAAAAgAXADsAOgA7ABcAOQA6ABcAFwAWADkAOAA5ABYAFgAVADgANwA4ABUAFQAUADcANgA3ABQAFAATADYAEwASADYANAA2ABIAEgARADQANQA0ABEALwBWAFcALwBXABAATwBYAFkATwAzAFgAWgBbAFwAWgBcAFcAEABXADMAMwBXAFgAVwBcAFgAEAAzABEAEQAzADUAXQBeAF8AXQBWAF4ALwBPAFYATwBZAFYAVgBZAF4ALwAOAE8ADgAPAE8AWgBXAGAAYABXAGEAWgBgAGIAYQBXAGMAYwBXAGQAYgBjAGQAZABXAGUAYgBkAGYAZQBXAGcAYgBmAGgAZwBXAGkAYgBoAGoAaQBXAGsAYgBqAGwAWgBiAGwAbABqAG0AbQBqAG4AawBXAG8AbQBuAHAAbwBXAHEAcQBXAHIAbQBwAHMAcgBXAHQAbQBzAHUAdABXAHYAbQB1AHcAdgBXAHgAbQB3AHkAbQB5AHoAWgBsAHsAbQB6AHwAewB8AHoAewB6AH0AewB9AH4AewB+AH8AewB/AIAAWgB7AIAAgAB/AIEAWgCAAIIAgQB/AIMAfwCEAIMAggCDAF0AWgCCAF0AXQCDAFYAgwCEAFYAhACFAFYAhQCGAFYAhgCHAFYAhwB4AFYAeABXAFYAXACIAFgAiACJAFgAiQCKAFgAigCLAFgAiwCMAFgAjACNAFgAjQCOAFgAjgCPAFgAjwCQAFgAkACRAFgAkACSAJEAkQCTAFgAkwCUAFgAkACVAJIAlACWAFgAkACXAJUAlgCYAFgAmACZAFgAkACaAJcAmgCbAJcAmQCcAFgAnACdAFgAmgCeAJsAnQCfAFgAmgCgAJ4AnwChAFgAoQCiAFgAmgCjAKAAowCkAKAAogClAFgApQCmAFgAowCnAKQApwCoAKQApgCpAFgApwCqAKgApwCrAKoApwCsAKsApwCtAKwArQCuAKwArACuAK8ArgCwAK8AsACxAK8AsQCyAK8AsgCzAK8AswC0AK8AtAC1AK8AXgBZALYAtgBZALUAtQBZAK8ArwBZALcAtwBZAKkAqQBZAFgAWwC4AF8AWwC5ALgAuQC6ALgAugC7ALgAugC8ALsAvAC9ALsAvAC+AL0AvgC/AL0AvgDAAL8AwADBAL8AwADCAMEAwgDDAMEAwgDEAMMAxADFAMMAxADGAMUAxgDHAMUAxgDIAMcAyADJAMcAygDLAMkAygDJAMgAyADGAMoAxgDMAMoAxgDEAMwAxADNAMwAxADCAM0AwgDOAM0AwgDAAM4AwADPAM4AwAC+AM8AvgDQAM8AvgC8ANAAvAC6ANAAugDRANAAugC5ANEAuQDSANEAuQBbANIAWwBaANIAXwC4AF0AuADTAF0AuAC7ANMAuwDUANMAuwC9ANQAvQDVANQAvQC/ANUAvwDWANUAvwDBANYAwQDXANYAwQDDANcAwwDYANcAwwDFANgAxQDZANgAxQDHANkAxwDJANkAyQDLANkAygDMAMsAzADZAMsAzADNANkAzQDYANkAzQDOANgAzgDXANgAzgDPANcAzwDWANcAzwDQANYA0ADVANYA0ADUANUA0ADRANQA0QDTANQA0QDSANMA0gBdANMA0gBaAF0A2gDbAE4ATgBNANoA3ADaAE0ATQBMANwA3QDcAEwA3gDdAEwATABLAN4A3wDeAEsASwBKAN8A4ADfAEoASgBJAOAA4QDgAEkASQBHAOEA4gDhAEcA4wDiAEcARwBEAOMA5ADjAEQA5QDkAEQARABBAOUA5gDlAEEA5wDmAEEAQQA/AOcA6ADnAD8APwA8AOgA6QDoADwA6gDpADwAPAA9AOoA6wDqAD0APQA+AOsA7ADrAD4APgBAAOwA7QDsAEAAQABCAO0A7gDtAEIAQgBDAO4A7wDuAEMAQwBFAO8A8ADvAEUARQBGAPAA8QDwAEYARgBIAPEA8gDxAEgA8wDyAEgASABVAPMA9ADzAFUAVQBUAPQA9QD0AFQAVABTAPUA9gD1AFMAUwBSAPYA9wD2AFIAUgBRAPcA+AD3AFEAUQBQAPgA+QD4AFAAUABOAPkA+gD5AE4A2wD6AE4A+wD8AC4ALQAuAPwA/AD9AC0A/QD+AC0ALAAtAP4A/gD/ACwAKwAsAP8A/wAAASsAKgArAAABAAEBASoAKAAqAAEBAQECASgAJQAoAAIBAgEDASUAAwEEASUAIgAlAAQBBAEFASIAIAAiAAUBBQEGASAAHgAgAAYBBgEHAR4ABwEIAR4AHQAeAAgBCAEJAR0AGgAdAAkBCQEKARoACgELARoAGAAaAAsBCwEMARgADAENARgADQEOARgAGQAYAA4BDgEPARkADwEQARkAGwAZABABEAERARsAHAAbABEBEQESARwAHwAcABIBEgETAR8AIQAfABMBEwEUASEAIwAhABQBFAEVASMAJAAjABUBFQEWASQAJgAkABYBFgEXASYAJwAmABcBFwEYAScAKQAnABgBGAEZASkAGQEaASkAMgApABoBGgEbATIAMQAyABsBGwEcATEAMAAxABwBHAEdATAAHQEeATAALgAwAB4BHgH7AC4ADQEMAQ4BDgEMAQsBDgELAQ8BDwELAQoBDwEKARABEAEKAQkBEAEJAREBEQEJAQgBEQEIARIBEgEIAQcBEgEHAQYBEgEGAeoAEgHqAOsA6gAGAekAEgHrAOwA6QAGAegAEgHsABMBEwHsAO0A6AAGAecAEwHtAO4A5wAGAeYA5gAGAQUBEwHuAO8A5gAFAeUAEwHvAPAA5QAFAeQAEwHwABQBFAHwAPEA5AAFAeMA4wAFAQQBFAHxAPIA4wAEAeIAFAHyABUB4gAEAQMBFQHyAPMA4gADAeEAFQHzAPQA4QADAeAAFQH0ABYB4AADAQIBFgH0APUA4AACAd8AFgH1ABcBFwH1APYAFwH2APcA3wACAd4AFwH3ABgB3gACAQEBGAH3APgA3gABAd0AGAH4APkA3QABAdwAGAH5APoA3AABAdoAGAH6ABkBGQH6ANsA2gABAdsA2wABARoBGQHbABoBGgEBAQABGgEAARsBGwEAAf8AGwH/ABwBHAH/AP4AHAH+AB0BHQH+AP0AHQH9AB4BHgH9APwAHgH8APsAfwB+AKwAqwCsAH4AfgB9AKsAqgCrAH0AfQB6AKoAqACqAHoApACoAHoAegB5AKQAeQB3AKQAoACkAHcAdwB1AKAAdQBzAKAAngCgAHMAcwBwAJ4AmwCeAHAAcABuAJsAlwCbAG4AbgBqAJcAagBoAJcAlQCXAGgAaABmAJUAkgCVAGYAZgBkAJIAkQCSAGQAZABlAJEAkwCRAGUAZQBnAJMAlACTAGcAZwBpAJQAlgCUAGkAaQBrAJYAmACWAGsAawBvAJgAmQCYAG8AbwBxAJkAnACZAHEAcQByAJwAnQCcAHIAcgB0AJ0AnwCdAHQAdAB2AJ8AoQCfAHYAdgB4AKEAogChAHgApQCiAHgAeACHAKUApgClAIcAhwCGAKYAqQCmAIYAhgCFAKkAtwCpAIUAhQCEALcArwC3AIQAhAB/AK8ArACvAH8AXgC2AB8BIAEfAbYAtgC1ACABIQEgAbUAIgEhAbUAtQC0ACIBIwEiAbQAtACzACMBJAEjAbMAswCyACQBJQEkAbIAsgCxACUBJgElAbEAJwEmAbEAsQCwACcBKAEnAbAAKQEoAbAAsACuACkBKgEpAa4ArgCtACoBKwEqAa0ALAErAa0ArQCnACwBLQEsAacALgEtAacApwCjAC4BLwEuAaMAowCaAC8BMAEvAZoAMQEwAZoAmgCQADEBMgExAZAAMwEyAZAAkACPADMBNAEzAY8ANQE0AY8AjwCOADUBNgE1AY4AjgCNADYBNwE2AY0AOAE3AY0AjQCMADgBOQE4AYwAjACLADkBOgE5AYsAOwE6AYsAiwCKADsBPAE7AYoAPQE8AYoAigCJAD0BPgE9AYkAiQCIAD4BPwE+AYgAiABcAD8BQAE/AVwAQQFAAVwAXABCAUEBQwFBAUIBQgFEAUMBRQFDAUQBRAFGAUUBRwFFAUYBRgFIAUcBSQFHAUgBSAFKAUkBSwFJAUoBSgFMAUsBTQFLAUwBTAFOAU0BTwFNAU4BTgFQAU8BUAFRAU8BUgFPAVEBUQFTAVIBVAFSAVMBUwFVAVQBVgFUAVUBVQFXAVYBWAFWAVcBVwFZAVgBWgFYAVkBWQFbAVoBXAFaAVsBWwFdAVwBXgFcAV0BXQFfAV4BYAFeAV8BXwFhAWABYgFgAWEBYQFjAWIBZAFiAWMBYwFlAWQBZgFkAWUBZwFmAWUBZQFoAWcBaQFnAWgBaAFqAWkBawFpAWoBagFsAWsBbQFrAWwBbAFuAW0BbwFtAW4BbgFwAW8BcQFvAXABcAFyAXEBcwFxAXIBcgF0AXMBdQFzAXQBdAF2AXUBdwF1AXYBdgF4AXcBeQF3AXgBeAF6AXkBewF5AXoBegF8AXsBfQF7AXwBfAF+AX0BfwF9AX4BfgGAAX8BgQF/AYABgAGCAYEBgwGBAYIBggFeAIMBHwGDAV4AWwBCAVwAWwBEAUIBWwBGAUQBWwBIAUYBWwBKAUgBWwBMAUoBWwBOAUwBWwBQAU4BWwBRAVABWwBTAVEBWwBVAVMBWwBXAVUBWwBZAVcBWwBbAVkBWwBdAVsBWwBfAV0BWwBhAV8BWwBjAWEBWwBlAWMBgAFfAIIBfgFfAIABfAFfAH4BegFfAHwBeAFfAHoBdgFfAHgBdAFfAHYBcgFfAHQBcAFfAHIBbgFfAHABbAFfAG4BagFfAGwBaAFfAGoBZQFfAGgBWwBfAGUBXwBeAIIBhAGFAVYBhAFWAYYBhgFWAVgBhgFYAYcBhwFYAVoBhwFaAYgBiAFaAVwBiAFcAYkBiQFcAV4BiQFeAYoBigFeAWABigFgAYsBiwFgAWIBiwFiAWQBiwFkAYwBjAFkAWYBjAFmAY0BjQFmAWcBjQFnAY4BjgFnAWkBjgFpAY8BjwFpAWsBjwFrAZABkAFrAW0BkAFtAZEBkQFtAW8BkQFvAZIBkgFvAZMBVAFWAYUBlAGVAZYBlgGVAZcBlgGXAZgBmAGXAZkBmAGZAZoBmAGaAZsBmwGaAZwBnAGaAZ0BnAGdAZ4BngGdAZ8BngGfAaABoAGfAaEBoAGhAUEBQQGhAUABoAFBAUMBQAGhAT8BoAFDAUUBPwGhAT4BoAFFAaIBPgGhAaMBogFFAUcBPgGjAT0BogFHAUkBPQGjATwBogFJAaQBPAGjAaUBpAFJAUsBPAGlATsBpAFLAaYBOwGlAacBpgFLAU0BOwGnAToBpgFNAU8BOgGnATkBpgFPAagBOQGnAakBOQGpATgBOAGpAaoBhQFPAVIBhQGoAU8BhQFSAVQBOAGrATcBNwGrAawBNwGsATYBNgGsAa0BNgGtATUBNQGtAa4BNQGuATQBNAGuAa8BNAGvATMBMwGvAbABMwGwATIBMgGwAbEBMgGxATEBMQGxAbIBMQGyATABMAGyAS8BLwGyAbMBLwGzAS4BLgGzAbQBLgG0AS0BLQG0AbUBLQG1ASwBLAG1AbYBLAG2ASsBKwG2AbcBKwG3ASoBKgG3AbgBKgG4ASkBKQG4AbkBKQG5ASgBKAG5AboBKAG6AScBJwG6AbsBJwG7ASYBcwF1AZMBcQFzAZMBbwFxAZMBkwF1AXcBJgG7ASUBkwF3AbwBJQG7Ab0BvAF3AXkBJQG9ASQBvAF5Ab4BJAG9Ab8BvgF5AXsBvgF7AcABqgGrATgBJAHBASMBwAF9AX8BIwHBASIBwAF/AYEBIgHBASEBwAGBAcIBIQHBAcMBwgGBAYMBIQHDASABwgGDAR8BIAHDAR8BHwHDAcQBwgEfAcQBxAHDAcUBxAHFAcYBxgHFAccBxwHFAcgBxwHIAckByQHIAcoByQHKAcsByQHLAcwBzAHLAc0BzAHNAc4BzgHNAc8BzgHPAdAB0AHPAdEBewF9AcABvwHBASQBnAGeAdIBnAHSAdMB1AHVAdYB1QHXAdYB1QHYAdcB2AHZAdcB2AHaAdkB2gHbAdkB2gHTAdsB0wHcAdsB0wHSAdwB0gHdAdwB0gHeAd0B3gHfAd0B3gHgAd8B4AHhAd8B4AHiAeEB4gHjAeEB4gHkAeMB4gHlAeQB5QHmAeQB5QHnAeYB5wHoAeYB5wHpAegB6QHqAegB6QHrAeoB6wHsAeoB6wHtAewB7QHuAewB7QHvAe4B7wHwAe4B7wHxAfAB8QHyAfAB8QHzAfIB8wH0AfIB8wH1AfQB9QH2AfQB9QH3AfYB9wH4AfYB9wH5AfgB+QH6AfgB+QH7AfoB+wH8AfoB+wH9AfwB/QH+AfwB/QH/Af4B/QEAAv8BAAIBAv8BAAICAgECAgIDAgECAgIEAgMCBAIFAgMCBAIGAgUCBgIHAgUCxAHGAf0B/QH7AcQBwgHEAfsBwAHCAfsB+wH5AcABvgHAAfkBvAG+AfkB+QH3AbwBkwG8AfcB9wH1AZMBkgGTAfUB9QHzAZIBkQGSAfMBkAGRAfMB8wHxAZABjwGQAfEB8QHvAY8BjgGPAe8BjQGOAe8B7wHtAY0BjAGNAe0BiwGMAe0B7QHrAYsBigGLAesBiQGKAesB6wHpAYkBiAGJAekBhwGIAekB6QHnAYcBhgGHAecB5wHlAYYBhAGGAeUBhQGEAeUB5QHiAYUBqAGFAeIB4gHgAagBpgGoAeABpAGmAeAB4AHeAaQBogGkAd4BoAGiAd4B3gHSAaABngGgAdIB/QHGAccB/QHHAQACxwHJAQACAgIAAskByQHMAQICBAICAswBzAHOAQQCzgHQAQQCBgIEAtABBwLQAdEBBwIGAtABygHIAQECywHKAQECAQIDAssBzQHLAQMCAwIFAs0BzwHNAQUCBQIHAs8B0QHPAQcC/wHIAcUB/wEBAsgB/gH/AcUBxQHDAf4B/AH+AcMBwwHBAfwBwQG/AfwB+gH8Ab8BvwG9AfoBvQG7AfoB+AH6AbsBuwG6AfgB9gH4AboBugG5AfYBuQG4AfYB9AH2AbgBuAG3AfQBtwG2AfQB8gH0AbYBtgG1AfIB8AHyAbUBtQG0AfABtAGzAfAB7gHwAbMBswGyAe4B7AHuAbIBsgGxAewBsQGwAewB6gHsAbABsAGvAeoBrwGuAeoB6AHqAa4BrgGtAegBrQGsAegB5gHoAawBrAGrAeYB5AHmAasBqwGqAeQBqgGpAeQB4wHkAakBqQGnAeMB4QHjAacBpwGlAeEBpQGjAeEB3wHhAaMBowGhAd8BoQGfAd8B3QHfAZ8BnQHdAZ8BnQHcAd0BnQGaAdwB2wHcAZoBmgGZAdsB2QHbAZkBmQGXAdkB1wHZAZcBlwGVAdcB1gHXAZUB1gGVAZQB1gGUAdQB0wHaAZwBmwGcAdoBmAGbAdoB2gHYAZgB2AHVAZgBlgGYAdUB1QHUAZYBlAGWAdQBCAJgAAkCCQJgAAoCCgJgAAsCCwJgAAwCDAJgAA0CDQJgAA4CDgJgAA8CDwJgABACEAJgABECEQJgABICEgJgABMCEQISAhQCEwJgABUCEQIUAhYCFQJgABcCEQIWAhgCGAIWAhkCFwJgABoCGAIZAhsCGgJgABwCGAIbAh0CHAJgAB4CGAIdAh8CHgJgACACHwIdAiECIAJgACICIgJgACMCHwIhAiQCIwJgACUCHwIkAiYCJQJgACcCJgIkAigCJwJgACkCJgIoAioCJgIqAisCJgIrAiwCLAIrAi0CLAItAi4CLAIuAi8CLwIuAjACLgIxAjACMAIxAjICMQIzAjICMgIzAjQCNAIzAjUCMwI2AjUCNQI2AjcCNwI2AjgCNgIpAjgCOAIpAjkCKQJgADkCOQJgADoCOgJgADsCOwJgAGEAPAI9AmIAPQI+AmIAPgI/AmIAPwJAAmIAQAJBAmIAQQJCAmIAQgJDAmIAQwJEAmIARAJFAmIARQJGAmIARgJHAmIARgJIAkcCRwJJAmIARgJKAkgCSQJLAmIARgJMAkoCSwJNAmIARgJOAkwCTQJPAmIARgJQAk4CTwJRAmIARgJSAlACUgJTAlACUQJUAmIAVAJVAmIAUgJWAlMCVQJXAmIAUgJYAlYCWAJZAlYCVwJaAmIAWgJbAmIAWAJcAlkCWwJdAmIAWAJeAlwCXQJfAmIAWAJgAl4CYAJhAl4CXwJiAmIAYAJjAmECYAJkAmMCYAJlAmQCYAJmAmUCZgJnAmUCZQJnAmgCZwJpAmgCaQJqAmgCagJrAmgCaAJrAmwCawJtAmwCbQJuAmwCbAJuAmICbgJvAmICYgJvAmIAbwJwAmIAcAJjAGIAcAJhAGMAcAI7AmEAPAJiAGAAPAJgAAgCOgI7AnACcAJvAjoCOQI6Am8CbwJuAjkCOAI5Am4CbgJtAjgCNwI4Am0CbQJrAjcCNQI3AmsCawJqAjUCNAI1AmoCagJpAjQCMgI0AmkCaQJnAjICMAIyAmcCZwJmAjACLwIwAmYCZgJgAi8CLAIvAmACJgIsAmACYAJYAiYCHwImAlgCWAJSAh8CGAIfAlICUgJGAhgCEQIYAkYCRgJFAhECEAIRAkUCRQJEAhACDwIQAkQCRAJDAg8CQwJCAg8CDgIPAkICQgJBAg4CDQIOAkECQQJAAg0CDAINAkACQAI/AgwCCwIMAj8CPwI+AgsCCgILAj4CPgI9AgoCCQIKAj0CPQI8AgkCCAIJAjwCcQJtAHwAcQJyAm0AcwJ7AGwAcwJsAHQCdAJsAHUCdQJsAHYCdgJsAHcCdwJsAHgCeAJsAHkCeQJsAHoCegJsAHsCewJsAHwCfAJsAH0CfQJsAH4CfgJsAH8CfQJ+AoACfwJsAIECfQKAAoICgQJsAIMCfQKCAoQChAKCAoUCgwJsAIYChAKFAocChgJsAIgChAKHAokChAKJAooCiAJsAIsChAKKAowCiwJsAI0CjAKKAo4CjQJsAI8CjwJsAJACjAKOApECkAJsAJICjAKRApMCkgJsAJQCkwKRApUClAJsAJYCkwKVApcCkwKXApgCkwKYApkCmQKYApoCmQKaApsCmQKbApwCnAKbAp0CmwKeAp0CnQKeAp8CngKgAp8CnwKgAqECoQKgAqICoAKjAqICogKjAqQCpAKjAqUCowKWAqUCpQKWAqYClgJsAKYCpgJsAKcCpwJsAHICcgJsAG0AcwKoAnsAqAKpAnsAqQKqAnsAqgKrAnsAqwKsAnsArAKtAnsArQKuAnsArgKvAnsArwKwAnsAsAKxAnsAsQKyAnsAsQKzArICsgK0AnsAsQK1ArMCtAK2AnsAtgK3AnsAsQK4ArUCtwK5AnsAuQK6AnsAsQK7ArgCuwK8ArgCugK9AnsAvQK+AnsAuwK/ArwCvgLAAnsAwALBAnsAuwLCAr8CwgLDAr8CwQLEAnsAxALFAnsAwgLGAsMCxQLHAnsAwgLIAsYCxwLJAnsAwgLKAsgCygLLAsgCyQLMAnsAygLNAssCygLOAs0CygLPAs4CygLQAs8C0ALRAs8CzwLRAtIC0QLTAtIC0wLUAtIC1ALVAtIC0gLVAtYC1QLXAtYC1wLYAtYC1gLYAswC2ALZAswCzALZAnsA2QJxAnsAcQJ8AHsApwJyAnECcQLZAqcCpgKnAtkC2QLYAqYCpQKmAtgC2ALXAqUCpAKlAtcC1wLVAqQCogKkAtUC1QLUAqICoQKiAtQC1ALTAqECnwKhAtMC0wLRAp8CnQKfAtEC0QLQAp0CnAKdAtAC0ALKApwCmQKcAsoCkwKZAsoCygLCApMCjAKTAsICwgK7AowChAKMArsCuwKxAoQCfQKEArECsQKwAn0CfAJ9ArACsAKvAnwCrwKuAnwCewJ8Aq4CrgKtAnsCegJ7Aq0CrQKsAnoCeQJ6AqwCrAKrAnkCeAJ5AqsCqwKqAngCdwJ4AqoCqgKpAncCdgJ3AqkCqQKoAnYCdQJ2AqgCqAJzAnUCdAJ1AnMCgwDaAoEAgwDbAtoCggCAANwCggDcAt0C3AKAAN4C3gKAAN8C3wKAAOAC4AKAAOEC4QKAAOIC4gKAAOMC4wKAAOQC5AKAAOUC5QKAAOYC5gKAAOcC5wKAAOgC6AKAAOkC5wLoAuoC5wLqAusC6QKAAOwC5wLrAu0C7QLrAu4C7AKAAO8C7QLuAvAC8ALuAvEC7wKAAPIC8ALxAvMC8gKAAPQC8ALzAvUC9QLzAvYC9AKAAPcC9QL2AvgC+AL2AvkC9wKAAPoC+AL5AvsC+AL7AvwC+AL8Av0C/QL8Av4C/gL8Av8C/AIAA/8C/wIAAwEDAQMAAwIDAgMAAwMDAwMAAwQDBAMAAwUDAAP6AgUDBQP6AgYD+gKAAAYDBgOAAAcDBwOAANoC2gKAAIEA3QIIA4IACAMJA4IACQMKA4IACgMLA4IACwMMA4IADAMNA4IADQMOA4IADgMPA4IADwMQA4IADwMRAxADEQMSAxADEgMTAxADEAMUA4IAEgMVAxMDFQMWAxMDFgMXAxMDFwMYAxMDGAMZAxMDGQMaAxMDFAMbA4IAGQMcAxoDHAMdAxoDHQMeAxoDHgMfAxoDHgMgAx8DIAMhAx8DIQMiAx8DIgMjAx8DHwMjAxsDIwMkAxsDJAMlAxsDJQMmAxsDJgPbAhsDGwPbAoIA2wKDAIIA3ALeAt0CCAPdAt4C3gLfAggDCQMIA98C3wLgAgkDCgMJA+AC4ALhAgoDCwMKA+EC4QLiAgsDDAMLA+IC4gLjAgwDDQMMA+MC4wLkAg0DDgMNA+QC5ALlAg4DDwMOA+UC5QLmAg8D5gLnAg8DEQMPA+cCEgMRA+cC5wLtAhID7QLwAhIDFQMSA/ACFgMVA/AC8AL1AhYDFwMWA/UC9QL4AhcDGAMXA/gCGQMYA/gC+AL9AhkD/QL+AhkDHAMZA/4C/gL/AhwDHQMcA/8C/wIBAx0DHgMdAwEDAQMCAx4DAgMDAx4DIAMeAwMDAwMEAyADIQMgAwQDBAMFAyEDIgMhAwUDBQMGAyIDIwMiAwYDJAMjAwYDBgMHAyQDJQMkAwcDBwPaAiUDJgMlA9oC2wImA9oCZQJoAi4CMQIuAmgCMwIxAmgCaAJsAjMCNgIzAmwCbAJiAjYCKQI2AmICYgJfAikCXwJdAikCJwIpAl0CXQJbAicCJQInAlsCWwJaAiUCIwIlAloCWgJXAiMCIgIjAlcCVwJVAiICIAIiAlUCHgIgAlUCVQJUAh4CHAIeAlQCVAJRAhwCUQJPAhwCGgIcAk8CTwJNAhoCFwIaAk0CTQJLAhcCFQIXAksCSwJJAhUCEwIVAkkCSQJHAhMCEgITAkcCRwJIAhICSAJKAhICFAISAkoCSgJMAhQCFgIUAkwCTAJOAhYCGQIWAk4CTgJQAhkCGwIZAlACUAJTAhsCHQIbAlMCUwJWAh0CIQIdAlYCVgJZAiECJAIhAlkCWQJcAiQCXAJeAiQCKAIkAl4CXgJhAigCYQJjAigCKgIoAmMCYwJkAioCKwIqAmQCZAJlAisCLQIrAmUCLgItAmUCzwLSApsCngKbAtICoAKeAtIC0gLWAqACowKgAtYC1gLMAqMClgKjAswCzALJApYCyQLHApYClAKWAscCxwLFApQCkgKUAsUCxQLEApICkAKSAsQCxALBApACjwKQAsECwQLAAo8CjQKPAsACwAK+Ao0CiwKNAr4CvgK9AosCiAKLAr0CvQK6AogCugK5AogChgKIArkCuQK3AoYCgwKGArcCtwK2AoMCgQKDArYCtgK0AoECfwKBArQCtAKyAn8CfgJ/ArICsgKzAn4CswK1An4CgAJ+ArUCggKAArUCtQK4AoIChQKCArgChwKFArgCuAK8AocCiQKHArwCigKJArwCvAK/AooCjgKKAr8CvwLDAo4CkQKOAsMCwwLGApECxgLIApEClQKRAsgCyALLApUCywLNApUClwKVAs0CzQLOApcCmAKXAs4CzgLPApgCmgKYAs8CmwKaAs8CJwMoA/wCKQMnA/wC/AL7AikDKgMpA/sC+wL5AioDKwMqA/kC+QL2AisDLAMrA/YC9gLzAiwDLQMsA/MCLgMtA/MC8wLxAi4DLwMuA/EC8QLuAi8DMAMvA+4C7gLrAjADMQMwA+sC6wLqAjEDMgMxA+oC6gLoAjIDMwMyA+gC6ALpAjMDNAMzA+kC6QLsAjQDNQM0A+wC7ALvAjUDNgM1A+8C7wLyAjYDNwM2A/IC8gL0AjcDOAM3A/QC9AL3AjgDOQM4A/cCOgM5A/cC9wL6AjoDOwM6A/oC+gIAAzsDPAM7AwADPQM8AwADAAP8Aj0DKAM9A/wCPgMyAzMDMwM0Az4DPgM/AzIDNANAAz4DPwMxAzIDNAM1A0ADPwMwAzEDNQM2A0ADPwMvAzADNgM3A0ADPwMuAy8DNwM4A0ADPwMtAy4DPwMsAy0DOAM5A0ADOQM6A0ADKwNBAyoDLANBAysDPwNBAywDPANCAzsDOwNCAzoDOgNCA0ADQQMpAyoDQQMnAykDPAM9A0IDQQMoAycDPQMoA0IDKANDA0IDQQNDAygDPgMTAz8DPgMQAxMDPwMaA0EDPwMTAxoDPgNAAxQDPgMUAxADQANCAxsDQAMbAxQDQgNDAx8DQgMfAxsDQQMfA0MDQQMaAx8D"},nut:{o:[5.2,-72.6188,-16],s:.00014095683296839833,p:"AADUOuVqAAAAANluAAC7O6p6AAAvQOFTAAAAQAAAAAAAQLPdAAAvQNKJAAD1TAFAAADzR5KXAADlWKk1AAChUjWjAADdZkouAACrXyCsAAAjdkYqAABjbtuxAADthdMpAAAFfhq0AABolfYsAABolb2wAADGo4UzAABIumVJAABAwZFXAAD/vwAAAABIsCo9AABIuk6UAABIsIigAAD/v7PdAADGoy6qAABAwSKGAADUxPRmAADUxL92AABHxdluAAD//9lugkIAQAAAgkIAANlugkIAQLPdgkJHxdlugkLUxPRmgkJAwZFXgkJIumVJgkJIsCo9gkLGo4UzgkJolfYsgkIFfpkpgkJjbtgrgkKrX5MxgkKhUn46gkLzRyFGgkIvQOFTgkK7OwljgkLUOs5ygkIvQNKJgkLzR5KXgkKhUjWjgkKrXyCsgkJjbtuxgkIFfhq0gkLCjcCygkLGoy6qgkJIsIiggkJIuk6UgkJAwSKGgkLUxL92gkL/vwAAgkL/v7PdgkL//9lu",i:"AAABAAIAAQAAAAMAAQADAAQAAgABAAUAAgAFAAYABAADAAcABgAFAAgABAAHAAkACAAFAAoABAAJAAsACgAFAAwABAALAA0ADAAFAA4ABAANAA8ADgAFABAABAAPABEAEAAFABIABAARABMAFAAVABYAFwAUABYAEwAXABYABAATABYAGAAZABoAGQAbABoAGwASABoAEgAFABoAGAAaABwAFgAVAB0AHAAaAB4AFgAdAB8AHgAaAB8AHwAaACAAFgAfACAAAQAEACEAAQAhACIAAQAjAAUAAQAiACMAHwAdACQAJQAkAB0AJgAlAB0AHQAVACYAJwAmABUAFQAUACcAKAAnABQAFAAXACgAKQAoABcAFwATACkAKgApABMAEwARACoAEQAPACoAKwAqAA8ADwANACsALAArAA0ADQALACwALQAsAAsACwAJAC0ALgAtAAkACQAHAC4ALwAuAAcABwADAC8AMAAvAAMAMQAwAAMAAwAAADEAMgAxAAAAAAACADIAMwAyAAIAAgAGADMANAAzAAYABgAIADQANQA0AAgACAAKADUANgA1AAoACgAMADYANwA2AAwADAAOADcAOAA3AA4ADgAQADgAOQA4ABAAEAASADkAOgA5ABIAEgAbADoAOwA6ABsAGwAZADsAPAA7ABkAGQAYADwAPQA8ABgAGAAcAD0APgA9ABwAHAAeAD4AHgAfAD4AJAA+AB8ABAAWAD8ABAA/ACEABQBAABoABQAjAEAAFgAgAEEAFgBBAD8AGgBBACAAGgBAAEEAIgAxADIAMgAzACIAIgAhADEAMwAjACIAIQAwADEAMwA0ACMAIQAvADAANAA1ACMAIQAuAC8ANQA2ACMAIQAtAC4ANgA3ACMAIQAsAC0ANwA4ACMAIQArACwAOAA5ACMAIQAqACsAOQA6ACMAKAA/ACcAKQA/ACgAKgA/ACkAIQA/ACoAPQBAADwAPABAADsAOwBAADoAOgBAACMAPwAmACcAPQA+AEAAPwAlACYAPwAkACUAPgAkAEAAJABBAEAAPwBBACQA"},plug:{o:[-7.7438,-32.8,-46.5485],s:.00023642078893557742,p:"WSDJPgYDtSzJPjQAtSxDLjQAWSBDLgYDGxXJPuMIGxVDLuMIuQvJPmkRuQtDLmkRzwTJPgkczwRDLgkc0ADJPhEoAABDLl4uAABDLoxubAJDLv167AdDLmmGJBBDLhCQ9RdDLmtr9RdDLn8xxRhDLmhwxRhDLoIstxxDLqx5ihpDLlGXtxxDLj4jwB9DLrZ9jSdDLhSEZSNDLrQbcCZDLrKbjSdDLtUY+DBDLqaH+DBDLkMVdzFDLvCc/DVDLkKIbsxDLg6IbsxDLtsUV9ZDLk2cV9ZDLpwAYdFDLgyHYdFDLt4Ve9pDLrqCe9pDLi8afuJDLjgEZN5DLoh/ZN5DLmEdceRDLnt3IOhDLsKVceRDLm4loudDLu5tbOZDLhQqCuhDLgU0Ve1DLsoKCfJDLtuNJ/ZDLuUTnvlDLrKDYPxDLvEel/9DLrVxl/9DLjQrAADJPoxutSzJPrWccCbJPrKbihrJPlGXJBDJPhCQ7AfJPmmGbALJPv16BNDJPuqcfuLJPrKYVe3JPiCSJ/bJPgSJYPzJPvl9l//JPrVx///JPosxYP7JPvgknvnJPjgZCfLJPg8PIOjJPigHiNzJPgYCBNDJPgAA/DUAAKcU+DAAAEMVjScAANUYwB8AADQfXhoAALcn9RcAAH8xbswAAA6I+DAAAKaHYdEAAAyHe9oAALqCjScAABSEvuEAAMB7wB8AALZ9oucAAO5tXhoAADJ19RcAAGtroucAAPwuceQAAG4lZN4AAGEdG9YAAKkXbswAANsU",i:"AAABAAIAAgADAAAABAAAAAMAAwAFAAQABgAEAAUABQAHAAYACAAGAAcABwAJAAgACgAIAAkACQALAAoADAALAA0ADQALAAkADQAJAA4ADgAJAAcADgAHAA8ADwAHAAUADwAFABAAEAAFABEADwAQABIAEQAFABMADwASABQADwAUABUAEwAFAAMAEwADABYAFQAUABcAFQAXABgAFgADABkAFQAYABoAGQADAAIAGQACABsAGgAYABwAGwACAB0AGgAcAB4AHgAcAB8AHgAfACAAHQACACEAHgAgACIAIQACACMAIgAgACQAIQAjACUAIgAkACYAJQAjACcAJwAjACgAIgAmACkAJwAoACoAIgApACsAIgArACwAKgAoAC0ALAArAC4ALQAoAC8ALgAwACwALAAwADEAMAAvADEALwAoADEALAAxADIAMgAxADMAMgAzADQANAAzADUANAA1ADYANgA1ADcADAA4AAoADAAKAAsAGgAeADkAOQA6ABoAFQAaADoAOgA7ABUADwAVADsAOwA8AA8ADgAPADwAPAA9AA4ADQAOAD0APQA+AA0ADAANAD4APgA4AAwAPwBAADkAQAA6ADkAQABBADoAQQA7ADoAQQBCADsAQgA8ADsAQgBDADwAQwA9ADwAQwBEAD0ARAA+AD0ARAA4AD4ARABFADgARQBGADgARgAKADgARgBHAAoARwBIAAoASAAIAAoASABJAAgASQAGAAgASQBKAAYASgAEAAYASgBLAAQASwAAAAQASwABAAAATABNAB0AGwAdAE0ATQBOABsAGQAbAE4ATgBPABkAFgAZAE8ATwBQABYAEwAWAFAAUABRABMAEQATAFEAUgBTAFQAVABTAFUAVQBTAFYAVQBWAFcAVwBWAFgAVwBYAFkAWQBYAFoAWQBaAFsAWQBbAFwAXABbAFEAXABRAF0AXQBRAFAAXQBQAF4AXgBQAE8AXgBPAF8AXwBPAE4AXwBOAGAAYABOAE0AYABNAEwAWwAQABEAWwARAFEAHwAcAFMAVgBTABwAHAAYAFYAWABWABgAGAAXAFgAFwAUAFgAWgBYABQAFAASAFoAWwBaABIAEgAQAFsAAQBLACMAAQAjAAIAOQAiAD8AOQAeACIAHQAhAGAAHQBgAEwAHwBSACAAHwBTAFIAIQAlAGAAXwBgACUAJQAnAF8AXgBfACcAJwAqAF4AXQBeACoAKgAtAF0ALQAvAF0AXABdAC8ALwAwAFwAUgBUACAAJAAgAFQAJgAkAFQAVABVACYAKQAmAFUAVQBXACkAKwApAFcAVwBZACsALgArAFkASwBKACMAKAAjAEoASgBJACgAMQAoAEkASQBIADEAMwAxAEgASABHADMANQAzAEcARwBGADUANwA1AEYARgBFADcAQAA/ACIAIgAsAEAAQQBAACwALAAyAEEAQgBBADIAMgA0AEIAQwBCADQANAA2AEMARABDADYAWQAwAC4AWQBcADAANgBFAEQANgA3AEUA"},sheath:{o:[-2.9999,-237,-36.9999],s:.002212558175020981,p:"lAr7SeQElwq9SXMFmAoAAEwFmAr//0wFlApSSrQFlQprSvIEhgr//yUGhgoAACUGUgr///kGUgoAAPkG/An//8IH/AkAAMIHiAn//3oIiAkAAHoI9wj//x4J9wgAAB4JTgj//6gJTggAAKgJkQf//xUKkQcAABUKxQb//2IKxQYAAGIK7wX//44K7wUAAI4KtQX+SZQKWgWXSpgKcwW9SZcK5AT7SZQKFQX//5cKFQUAAJcKPQT//3wKPQQAAHwKawP//0AKawMAAEAKpgL//+IJpgIAAOIJ8gH//2YJ8gEAAGYJVQH//88IVQEAAM8I0gD//yEI0gAAACEIbAD//18HbAAAAF8HJwD//5AGJwAAAJAGBAD+SbUFBAD//7kFBAAAALkFAgB+SpQFAAC2SVcFAgB+SgQFAwDfSfQEBAD//98EBAAAAN8EJwD//wcEJwAAAAcEbAD//zgDbAAAADgD0gD//3cC0gAAAHcCVQH//8kBVQEAAMkB8gH//zIB8gEAADIBpgL//7YApgIAALYAawP//1gAawMAAFgAPQT//xsAPQQAABsA5AT7SQQA8gRrSgMAFQX//wEAFQUAAAEAWgWXSgAAVwW2SQAAtQX+SQQA7wX//woA7wUAAAoAxQb//zUAxQYAADUAkQf//4MAkQcAAIMATgj///AATggAAPAA9wj//3oB9wgAAHoBiAn//x0CiAkAAB0C/An//9YC/AkAANYCUgr//54DUgoAAJ4Dhgr//3IEhgoAAHIE4gD//0wF8wD//xAG8wD//4gEJgH//84GJgH//8kDeQH//4EHeQH//xcD6gH//yII6gH//3YCdgL//60IdgL//+oBFwP//x4JFwP//3kByQP//3IJyQP//yYBiAT//6UJiAT///MATAX//7YJTAX//+IAEAb//6UJEAb///MAzgb//3IJzgb//yYBgQf//x4JgQf//3kBIgj//60IIgj//+oBrQj//yIIrQj//3YCHgn//4EHHgn//xcDcgn//84Gcgn//8kDpQn//xAGpQn//4gEtgn//0wF4gAAAEwF8wAAABAG8wAAAIgEJgEAAM4GJgEAAMkDeQEAAIEHeQEAABcD6gEAACII6gEAAHYCdgIAAK0IdgIAAOoBFwMAAB4JFwMAAHkByQMAAHIJyQMAACYBiAQAAKUJiAQAAPMATAUAALYJTAUAAOIAEAYAAKUJEAYAAPMAzgYAAHIJzgYAACYBgQcAAB4JgQcAAHkBIggAAK0IIggAAOoBrQgAACIIrQgAAHYCHgkAAIEHHgkAABcDcgkAAM4GcgkAAMkDpQkAABAGpQkAAIgEtgkAAEwFsgnfSfQEsgniSaYFtgmXSloFsAk5SrsFtQX+SbEJqAVpSrIJjwXLSbQJJAW9SbUJBAV+SrMJ5AT7SbEJ5wA5SrsF5gDiSaYF4gC3ST0F5AB+SgQF3AQ5SucA9ATfSeUAWgWXSuIAVwW2SeIApgXiSeYAuwU5SucAsAk5StwE",i:"AAABAAIAAwAEAAUAAQAEAAIAAwAGAAQABgAHAAQABAAHAAIABgAIAAcACAAJAAcACAAKAAkACgALAAkACgAMAAsADAANAAsADAAOAA0ADgAPAA0ADgAQAA8AEAARAA8AEAASABEAEgATABEAEgAUABMAFAAVABMAFAAWABUAFgAXABUAFgAYABcAFgAZABgAGAAaABcAGgAbABcAFgAcABkAGwAdABcAGwAZABwAHgAfABsAHAAeABsAHwAdABsAHgAgAB8AIAAhAB8AIAAiACEAIgAjACEAIgAkACMAJAAlACMAJAAmACUAJgAnACUAJgAoACcAKAApACcAKAAqACkAKgArACkAKgAsACsALAAtACsALAAuAC0ALAAvAC4ALgAwAC0ALwAxAC4ALgAyADAALwAzADEAMgA0ADAALwA1ADMANgAwADQANQA0ADMANAA3ADYANQA3ADQANwA4ADYANwA5ADgAOQA6ADgAOQA7ADoAOwA8ADoAOwA9ADwAPQA+ADwAPQA/AD4APwBAAD4APwBBAEAAQQBCAEAAQQBDAEIAQwBEAEIAQwBFAEQARQBGAEQARwBGAEUASABHAEUASQBIAEUARwBKAEYASQBLAEgARwBMAEoATABNAEoASQBNAEsASQBOAE0ATgBPAE0ATwBKAE0ATgBQAE8AUABRAE8AUABSAFEAUgBTAFEAUgBUAFMAVABVAFMAVABWAFUAVgBXAFUAVgBYAFcAWABZAFcAWABaAFkAWgBbAFkAWgBcAFsAXABdAFsAXABeAF0AXgBfAF0AXgAAAF8AXgAFAAAAXgADAAUAAAACAF8ALwAsADUALAA3ADUALAAqADcAKgA5ADcAKgAoADkAKAA7ADkAKABgADsAKABhAGAAYABiADsAKABjAGEAYgBkADsAKAAmAGMAZAA9ADsAJgBlAGMAZABmAD0AJgBnAGUAZgBoAD0AJgAkAGcAaAA/AD0AJABpAGcAaABqAD8AJAAiAGkAagBBAD8AIgBrAGkAagBsAEEAIgAgAGsAbABDAEEAIABtAGsAbABuAEMAIAAeAG0AbgBFAEMAHgBvAG0AbgBwAEUAHgAcAG8AcABJAEUAHABxAG8AcAByAEkAHAAWAHEAcgBOAEkAFgBzAHEAcgB0AE4AFgAUAHMAdABQAE4AFAB1AHMAdAB2AFAAFAB3AHUAdgB4AFAAFAASAHcAeABSAFAAEgB5AHcAeAB6AFIAEgAQAHkAegBUAFIAEAB7AHkAegB8AFQAEAAOAHsAfABWAFQADgB9AHsAfAB+AFYADgB/AH0AfgCAAFYADgAMAH8AgABYAFYADACBAH8AgACCAFgADACDAIEAggCDAFgAgwAKAFgADAAKAIMACgBaAFgACgAIAFoACABcAFoACAAGAFwABgBeAFwABgADAF4AMAA2AC0ALQA2ADgALQA4ACsAKwA4ADoAKwA6ACkAKQA6ADwAKQA8AIQAKQCEAIUAhAA8AIYAKQCFAIcAhgA8AIgAKQCHACcAiAA8AD4AJwCHAIkAiAA+AIoAJwCJAIsAigA+AIwAJwCLACUAjAA+AEAAJQCLAI0AjABAAI4AJQCNACMAjgBAAEIAIwCNAI8AjgBCAJAAIwCPACEAkABCAEQAIQCPAJEAkABEAJIAIQCRAB8AkgBEAEYAHwCRAJMAkgBGAJQAHwCTAB0AlABGAEoAHQCTAJUAlABKAJYAHQCVABcAlgBKAE8AFwCVAJcAlgBPAJgAFwCXABUAmABPAFEAFQCXAJkAmABRAJoAFQCZAJsAmgBRAJwAFQCbABMAnABRAFMAEwCbAJ0AnABTAJ4AEwCdABEAngBTAFUAEQCdAJ8AngBVAKAAEQCfAA8AoABVAFcADwCfAKEAoABXAKIADwChAKMAogBXAKQADwCjAA0ApABXAFkADQCjAKUApABZAKYADQClAKcApgBZAKcApwBZAAsADQCnAAsACwBZAFsACwBbAAkACQBbAF0ACQBdAAcABwBdAF8ABwBfAAIAqACnAKkAgwCqAKsApwClAKkAgQCDAKsAgQCrAKUApQCrAKkAgQClAH8AfwClAKMAfwCjAH0AfQCjAKEAfQChAHsAewChAJ8AewCfAHkAeQCfAJ0AeQCdAHcAdwCdAJsAdwCbAHUAdQCbAJkAdQCZAHMAcwCZAJcAcwCXAKwAcwCsAK0ArACXAK4AcwCtAHEArgCXAJUArgCVAK8AcQCtALAArwCVALEAsACxAHEAsQBvAHEAlQCTALEAbwCxAJMAbwCTAG0AbQCTAJEAbQCRAGsAawCRAI8AawCPAGkAaQCPAI0AaQCNAGcAZwCNAIsAZwCLAGUAZQCLAIkAZQCJAGMAYwCJAIcAYwCHAGEAYQCHAIUAYQCFALIAsgCFALMAswCFALQAYQCyAGAAtACFAIQAYACyALUAtQBiAGAAhACGALQAYgC1AIYAhgC1ALQAYgCGAGQAZACGAIgAZACIAGYAZgCIAIoAZgCKAGgAaACKAIwAaACMAGoAagCMAI4AagCOAGwAbACOAJAAbACQAG4AbgCQAJIAbgCSAHAAcACSAJQAlAC2AHAAtgCUALcAtgC4AHAAtwCUALkAcAC4AHIAuQCUAJYAuQCWALoAcgC4ALsAlgCYALoAdAByALsAdAC7AJgAmAC7ALoAdACYAHYAdgCYAJoAdgCaAHgAeACaAJwAeACcAHoAegCcAJ4AegCeAHwAfACeAKAAfACgAH4AfgCgAKIAfgCiAIAAgACiAKQAgACkAIIAggCkAKYApgC8AIIAvACmAKgAvACqAIIAggCqAIMAqACmAKcAGACsAK4AGACuABoAGgCuABsAGwCuAK8AGwCvALEAGwCxALAAGwCwABkAGQCwAK0AGQCtABgAGACtAKwAuwBNALoAugBNAEwAugBMALkAuQBMALcAtwBMAEcAtwBHALYAtgBHAEgAtgBIALgAuABIAEsAuABLALsAuwBLAE0AMQCyAC4ALgCyALMALgCzADIAMgCzALQAMgC0ADQANAC0ALUANAC1ADMAMwC1ADEAMQC1ALIAqgAFAAQAqgAEAKsAqwAEAKkAqQAEAAEAqQABAKgAqAABAAAAqAAAALwAvAAAAAUAqgC8AAUA"},thumb:{o:[-15,-74.9901,-18.9975],s:.0003509575036240177,p:"AABGmypWAAC3m+JNAABGm5pFAAD0mVpeAAD0mWo9AADFl1tmAADFl2o1AADAlBRuAADAlLEtAADtkHB1AADtkFUmAABYjFl8AABYjGwfAAANh7yCAAANhwkZAAAbgYWIAAAbgUATAACWeqSNAACWeiEOAACOcwqSAACOc7sJAAAYbKqVAAAYbBoGAABLZHuYAABLZEoDAAAFVDkAAAAFVIybAAB2Q6kAAAB2QxubAABQO5KZAABQOzMCAABfMy2XAABfM5gEAAC7K/STAAC7K9EHAAB6JO+PAAB6JNYLAACwHSqLAACwHZoQAABzF7SFAABzFxAWAADSEZx/AADSESgcAADgDPR4AADgDNEiAACrCM9xAACrCPYpAAA9BUJqAAA9BYMxAACiAmJiAACiAmM5AADiAEdaAADiAH5BAAAAAAhSAAAAAL1J6U23m+JN6U1Gm5pF6U30mWo96U3Fl2o16U3AlLEt6U3tkFUm6U1YjGwf6U0NhwkZ6U0bgUAT6U2WeiEO6U2Oc7sJ6U0YbBoG6U1LZEoD6U09XFIB6U0FVDkA6U26SwAA6U12Q6kA6U1QOzMC6U1fM5gE6U16JNYL6U2wHZoQ6U1zFxAW6U3SESgc6U3gDNEi6U2rCPYp6U09BYMx6U2iAmM56U3iAH5B6U0AAL1J6U0AAAhS6U3iAEda6U2iAmJi6U09BUJq6U2rCM9x6U3gDPR46U3SEZx/6U1zF7SF6U2wHSqL6U16JO+P6U27K/ST6U1fMy2X6U1QO5KZ6U12Qxub6U26S8Wb6U0FVIyb6U09XHKa6U1LZHuY6U0YbKqV6U2OcwqS6U2WeqSN6U0bgYWI6U0Nh7yC6U1YjFl86U3tkHB16U3AlBRu6U3Fl1tm6U30mVpe6U1GmypW6U2kMnFL6U2kMlRQ6U2EM6FG6U2EMyRV6U08NQ1C6U08NbdZ6U29N9s96U29N+pd6U31Oi066U31Ophh6U3HPiA36U3HPqRk6U0VQ8806U0VQ/Vm6U28R0wz6U28R3ho6U2UTKQy6U2UTCBp6U12Ud0y6U12Ueho6U06VvMz6U06VtJn6U25Wt816U25WuZl6U3OXpA46U3OXjRj6U1WYvE76U1WYtNf6U02ZeY/6U02Zd9b6U1VZ01E6U1VZ3dX6U2iaARJ6U2iaMFS6U0SaeJN//8SaeJN//+iaARJ//9VZ01E//82ZeY///9WYvE7///OXpA4//+5Wt81//86VvMz//92Ud0y//+UTKQy//+8R0wz//8VQ880///HPiA3///1Oi06//+9N9s9//88NQ1C//+EM6FG//+kMnFL//+kMlRQ//+EMyRV//88NbdZ//+9N+pd///1Ophh///HPqRk//8VQ/Vm//+8R3ho//+UTCBp//92Ueho//86VtJn//+5WuZl///OXjRj//9WYtNf//82Zd9b//9VZ3dX//+iaMFS",i:"AAABAAIAAAACAAMAAwACAAQAAwAEAAUABQAEAAYABQAGAAcABwAGAAgABwAIAAkACQAIAAoACQAKAAsACwAKAAwACwAMAA0ADQAMAA4ADQAOAA8ADwAOABAADwAQABEAEQAQABIAEQASABMAEwASABQAEwAUABUAFQAUABYAFQAWABcAFwAWABgAFwAYABkAFwAZABoAGgAZABsAGgAbABwAHAAbAB0AHQAbAB4AHQAeAB8AHwAeACAAHwAgACEAIQAgACIAIQAiACMAIwAiACQAIwAkACUAJQAkACYAJQAmACcAJwAmACgAJwAoACkAKQAoACoAKQAqACsAKwAqACwAKwAsAC0ALQAsAC4ALQAuAC8ALwAuADAALwAwADEAMQAwADIAMQAyADMAMwAyADQAMwA0ADUANQA0ADYANwA4AAEAAgABADgAOAA5AAIABAACADkAOQA6AAQABgAEADoAOgA7AAYACAAGADsAOwA8AAgACgAIADwAPAA9AAoADAAKAD0APQA+AAwADgAMAD4APgA/AA4AEAAOAD8APwBAABAAEgAQAEAAQABBABIAFAASAEEAQQBCABQAFgAUAEIAQgBDABYAGAAWAEMAQwBEABgAGQAYAEQARABFABkARQBGABkAGwAZAEYARgBHABsARwBIABsAHgAbAEgASABJAB4AIAAeAEkAIgAgAEkASQBKACIAJAAiAEoASgBLACQAJgAkAEsASwBMACYAKAAmAEwATABNACgAKgAoAE0ATQBOACoALAAqAE4ATgBPACwALgAsAE8ATwBQAC4AMAAuAFAAUABRADAAMgAwAFEAUQBSADIANAAyAFIAUgBTADQANgA0AFMAUwBUADYANQA2AFQAVABVADUAMwA1AFUAVQBWADMAMQAzAFYAVgBXADEALwAxAFcAVwBYAC8ALQAvAFgAWABZAC0AKwAtAFkAWQBaACsAKQArAFoAWgBbACkAJwApAFsAWwBcACcAJQAnAFwAXABdACUAIwAlAF0AXQBeACMAIQAjAF4AXgBfACEAHwAhAF8AXwBgAB8AHQAfAGAAYABhAB0AHAAdAGEAYQBiABwAGgAcAGIAYgBjABoAYwBkABoAFwAaAGQAZABlABcAZQBmABcAFQAXAGYAZgBnABUAEwAVAGcAZwBoABMAEQATAGgAaABpABEADwARAGkAaQBqAA8ADQAPAGoAagBrAA0ACwANAGsAawBsAAsACQALAGwAbABtAAkABwAJAG0AbQBuAAcABQAHAG4AbgBvAAUAAwAFAG8AbwBwAAMAAAADAHAAcAA3AAAAAQAAADcAUwBSAFQAUgBVAFQAUgBRAFUAUQBWAFUAUQBQAFYAUABXAFYAUABPAFcATwBYAFcATwBOAFgATgBZAFgATgBNAFkATQBaAFkATQBMAFoATABbAFoATABLAFsASwBcAFsASwBKAFwASgBdAFwASgBJAF0ASQBeAF0ASQBxAF4AcQByAF4AcgBfAF4ASQBzAHEAcgB0AF8ASQB1AHMAdAB2AF8ASQB3AHUAdgB4AF8ASQB5AHcAeAB6AF8ASQBIAHkAegBgAF8ASAB7AHkAegB8AGAASAB9AHsAfAB+AGAASABHAH0AfgBhAGAARwB/AH0AfgCAAGEARwBGAH8AgABiAGEARgCBAH8AgACCAGIARgCDAIEAggCEAGIARgBFAIMAhABjAGIARQCFAIMAhACGAGMARQCHAIUAhgCIAGMARQBEAIcAiABkAGMARACJAIcAiACKAGQARACLAIkAigCMAGQARABDAIsAjABlAGQAQwCNAIsAjACOAGUAQwCPAI0AjgCQAGUAQwCRAI8AkACSAGUAQwCTAJEAkgCTAGUAQwBCAJMAQgBmAJMAkwBmAGUAQgBBAGYAQQBnAGYAQQBAAGcAQABoAGcAQAA/AGgAPwBpAGgAPwA+AGkAPgBqAGkAPgA9AGoAPQBrAGoAPQA8AGsAPABsAGsAPAA7AGwAOwBtAGwAOwA6AG0AOgBuAG0AOgA5AG4AOQBvAG4AOQA4AG8AOABwAG8AOAA3AHAAlACVAJMAkQCTAJUAlQCWAJEAjwCRAJYAlgCXAI8AjQCPAJcAlwCYAI0AiwCNAJgAmACZAIsAiQCLAJkAmQCaAIkAhwCJAJoAmgCbAIcAhQCHAJsAmwCcAIUAgwCFAJwAnACdAIMAgQCDAJ0AnQCeAIEAfwCBAJ4AngCfAH8AfQB/AJ8AnwCgAH0AewB9AKAAoAChAHsAeQB7AKEAoQCiAHkAdwB5AKIAogCjAHcAdQB3AKMAowCkAHUAcwB1AKQApAClAHMAcQBzAKUApQCmAHEAcgBxAKYApgCnAHIAdAByAKcApwCoAHQAdgB0AKgAqACpAHYAeAB2AKkAqQCqAHgAegB4AKoAqgCrAHoAfAB6AKsAqwCsAHwAfgB8AKwArACtAH4AgAB+AK0ArQCuAIAAggCAAK4ArgCvAIIAhACCAK8ArwCwAIQAhgCEALAAsACxAIYAiACGALEAsQCyAIgAigCIALIAsgCzAIoAjACKALMAswC0AIwAjgCMALQAtAC1AI4AkACOALUAtQC2AJAAkgCQALYAtgCUAJIAkwCSAJQAtgCVAJQAtgC1AJUAtQCWAJUAtQC0AJYAtACXAJYAtACzAJcAswCYAJcAswCyAJgAsgCZAJgAsgCxAJkAsQCaAJkAsQCwAJoAsACbAJoAsACvAJsArwCcAJsArwCuAJwArgCdAJwArgCtAJ0ArQCeAJ0ArQCsAJ4ArACfAJ4ArACrAJ8AqwCgAJ8AqwCqAKAAqgChAKAAqgCpAKEAqQCiAKEAqQCoAKIAqACjAKIAqACnAKMApwCkAKMApwCmAKQApgClAKQA"},tip:{o:[-2.9907,-244.9537,-36.9811],s:.00018240184380841345,p:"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3nJVquRMGnRVqkQ5hHT//9g/3nL//+RMB27//x9ZS2b//8NjKVz//yVsQ1D//75xV0P//zV0Nzb//2Jz7yP//yVsmRX//69eQw///yhT/gv//2tG/gv//0Q5Qw///4csmRX//wEhmh7//2oXtSn//14QNzb//04MV0P//3oLQ1D///ENKVz//4sTS2b//+0bB27//5Em3nL//8syNRf//8FCNRf//+88HRr//8tHHRr//+U3MDX//7xgMDX//+paGTj//8ZlMDX//8FCIz3//69o9UL//69o/0f//8Zl6Er//7xg6Er//+paKB///7RKKB////w0+iT//7RK+iT///w0BCr//8tHBCr//+U37Sz//+88MDX//+887Sz//8FCMDX//8UkMDX///MeGTj//9ApbTr//xZUGTj//8tHbTr//xs2GTj//+kZIz3//7ksIz3//7RKDED//5o0DED//54WDED//5VS9UL//7ks9UL//7RKq0X//xs2q0X//xZU/0f//9Apq0X//yAY/0f//8tHyUn//zk66Er//8Uk6Er///MeSkv//9g/K1P//8FCS1T//zk6FFb//8tHHlv//7RKaFj//xs28GD//7RKB17//5o0+2X//8tHp2P//xs25Gj//+885Gj//8FC",i:"AAABAAIAAgABAAMABAAFAAYABQAHAAYABgAHAAgABwAJAAgAAAAKAAEAAQALAAMAAwAMAAQABAAMAAUADQAOAA8ACgAQAAEAAQAQAAsACwARAAMACAAJABIAAwARAAwACQATABIAEgATAA4ABQAMAAcADAAUAAcABwAUAAkACgAVABAAEAAWAAsACwAWABEAFgAXABEAEQAXAAwAFAAYAAkAFwAZAAwADAAZABQAFQAaABAAGgAbABAAEAAbABYAGAATAAkAEwAcAA4AFgAdABcAGQAeABQAFAAeABgAGAAfABMAEwAgABwAGgAhABsAIQAiABsAGwAiABYAIgAdABYADgAjAA8AGAAkAB8AHQAlABcAFwAlABkAHAAmAA4AHwAgABMAGQAlAB4AHQAnACUAHgAoABgAGAAoACQADgAmACMAIQApACIAIgApAB0AKQAnAB0AJQAqAB4AJgArACMAIQAsACkAHgAqACgAJwAtACUALAAuACkAKQAuACcAKAAvACQAJQAtACoALQAwACoAMQAyACwALAAyAC4AMgAzAC4ALgAzACcAKgAvACgAJwAzAC0AKgAwAC8AMwA0AC0ALQA0ADAAMQA1ADIANQA2ADIAMgA2ADMANgA3ADMAKwA4ACMAMwA3ADQAMAA5AC8ALwA5ADoANwA7ADQANAA7ADAAOAA8ACMAOgA9AD4ANQA/ADYAPwA3ADYAOABAADwAPgBBAEIANwBDADsAOwBEADAAMABEADkAPwBFADcARQBDADcAQwBGADsAOQA9ADoAOQBEAD0AOwBGAEQAPQBBAD4ARABHAD0APwBIAEUASABJAEUARQBJAEMAQwBJAEYARgBKAEQASABLAEkASwBMAEkASQBMAEYARABKAEcARgBNAEoAQgBBAEAARwBBAD0AQQBOAEAAQABPADwATABQAEYARgBQAE0ASgBRAEcARwBRAEEASABSAEsAUgBTAEsASwBTAEwAUwBUAEwATQBVAEoAUABVAE0AVQBWAEoASgBWAFEATABUAFAATgBPAEAAUQBXAEEAUgBYAFMAUwBYAFQAWABZAFQAVgBXAFEAQQBaAE4AVQBbAFYAUABbAFUAVABbAFAAVABZAFsATwBcADwAUgBdAFgAVwBaAEEAXQBeAFgAWABeAFkAXgBfAFkAWwBgAFYAVgBgAFcAWQBfAFsAVwBhAFoATwBiAFwAWwBjAGAAXwBjAFsAXQBkAF4AZABlAF4AXgBlAF8AYABhAFcAYwBmAGAAYABnAGEAZQBoAF8AYgBpAFwAXwBoAGMAZABqAGUAagBrAGUAZQBrAGgAaABsAGMAYwBsAGYAYABmAGcAZgBtAGcAawBuAGgAbABvAGYAZgBwAG0AbgBsAGgAagBxAGsAcQByAGsAawByAG4AbwBwAGYAYgBzAGkAcgB0AG4AbgB0AGwAbwB1AHAAbAB2AG8AbwB3AHUAdgB3AG8AcQB4AHIAcgB4AHQAdAB2AGwAcwB5AGkAcQB6AHgAeAB7AHQAeQB8AGkAdAB7AHYAegB9AHgAeAB9AHsAdwB+AHUAdgB/AHcAdwB/AH4AgAB8AHkAegCBAH0AfQCCAHsAfgCDAHUAewCEAHYAdgCEAH8AgQCFAH0AfQCFAIIAggCEAHsAdQCDAIYAhgB8AIAAfwCHAH4AhwCDAH4AgQCIAIUAhQCJAIIAggCJAIQAfwCEAIcAiACKAIUAhQCKAIkAgwCLAIYAfACMAGkAhACNAIcAjACOAGkAhwCNAIMAjwCLAIMAjQCPAIMAhACQAI0AiQCQAIQAiwCRAIYAhgCRAHwAiACSAIoAiQCTAJAAjwCUAIsAkgCVAIoAigCVAIkAlQCWAIkAiQCWAJMAkACXAI0AfACRAIwAkwCXAJAAjQCUAI8AkgCYAJUAkwCWAJcAlACZAIsAiwCZAJEAlwCaAI0AjQCaAJQAmACbAJUAlQCbAJYAmACcAJsAlgCdAJcAlwCdAJoAjACRAJ4AmwCdAJYAjACfAI4AmgCgAJQAlACgAJkAmQChAJEAnACiAJsAjACeAJ8AnwCjAI4AnACkAKIAmwCiAJ0AnQClAJoAmQCmAKEApQCnAJoAmgCnAKAAoACoAJkAmQCoAKYApACpAKIAqQCqAKIAogCqAJ0AoACnAKgAnQCrAKUApQCrAKcAqgCrAJ0ApACsAKkArACtAKkAqQCtAKoArQCuAKoAnwCvAKMArgCrAKoAqwCwAKcAqACxALIApwCxAKgArgCzAKsAsQC0ALIArAC1AK0AtQC2AK0ArQC2AK4ArgC2ALMAsAC3AKcApwC3ALEAqwCzALAAtQC4ALYArwC5AKMAtgC6ALMAswC7ALAAsAC7ALcAuQC8AKMAtQC9ALgAuAC6ALYAuQC+ALwAsQC/ALQAtAC/AMAAuQDBAL4AwAC/AMIAwgC+AMEAugC7ALMAtwC7ALEAugDDALsAvQDEALgAxADFALgAuADFALoAsQC7AL8AxQDDALoAwgC/AL4AuwDGAL8AxgDHAL8AwwDIALsAyADJALsAvwDKAL4AuwDJAMYAxQDIAMMAxwDKAL8AxADLAMUAywDMAMUAxQDMAMgAvgDNALwAyQDOAMYAxgDOAMcAzADPAMgAyQDQAM4AywDRAMwA0QDSAMwA0gDPAMwAyADTAMkAyQDTANAAzgDUAMcAxwDUAMoAzwDTAMgA0ADUAM4AygDVAL4AvgDVAM0AzQDWALwA0QDXANIA0gDXAM8A1wDYAM8A0wDZANAA0ADZANQA1ADaAMoAzwDYANMA1wDbANgA2ADcANMA0wDcANkAygDdANUAygDeAN0A1wDfANsA2gDeAMoA1ADgANoA2wDcANgA3ADhANkA1QDiAM0AzQDiANYA3wDjANsA2wDjANwA2QDgANQA2QDhAOAA3ADkAOEA2gDgAOUA4wDkANwA4ADmAOUA3wDnAOMA5wDoAOMA6ADpAOMA4wDpAOQA5ADqAOEA5ADrAOoA4QDqAOAA6QDrAOQA4ADsAOYA4gDtANYA5wDuAOgA7gDvAOgA6ADvAOkA4ADwAOwA6wDxAOoA1gDtAPIA6wDzAPEA6gDwAOAA6QDzAOsA6QDvAPMA6gD0APAA6gDxAPQA7gD1AO8A9AD2APAA8AD2APcA8wD4APEA7wD4APMA7gD5APUA7wD1APgA7QAPAPIA7QANAA8A9wASAPoA+gAOAA0A9AAGAPYA8QAGAPQA8QD4AAYA9QD7APgA+QACAPUAAgD7APUAAAACAPkAAgADAPsA+wADAPgAAwAEAPgA+AAEAAYABgAIAPYA9gAIAPcA9wAIABIAEgAOAPoA/AD9AKwAtQCsAP0A/QD+ALUAvQC1AP4AxAC9AP4A/gD/AMQAywDEAP8A/wAAAcsA0QDLAAAB1wDRAAABAAEBAdcA3wDXAAEBAQECAd8A5wDfAAIBAgEDAecA7gDnAAMBAwEEAe4A+QDuAAQBBAEFAfkAAAD5AAUBBQEGAQAACgAAAAYBFQAKAAYBBgEHARUAGgAVAAcBBwEIARoAIQAaAAgBCAEJASEALAAhAAkBCQEKASwAMQAsAAoBNQAxAAoBCgELATUAPwA1AAsBCwEMAT8ASAA/AAwBDAENAUgAUgBIAA0BDQEOAVIAXQBSAA4BDgEPAV0AZABdAA8BDwEQAWQAagBkABABcQBqABABEAERAXEAEQESAXEAegBxABIBgQB6ABIBEgETAYEAiACBABMBkgCIABMBEwEUAZIAmACSABQBFAEVAZgAnACYABUBpACcABUBFQH8AKQArACkAPwACQEIAQoBCAELAQoBCAEHAQsBBwEMAQsBBwEWAQwBFgEXAQwBFwEYAQwBGAENAQwBBwEZARYBGAEaAQ0BBwEGARkBBgEbARkBGgEOAQ0BGgEcAQ4BBgEFARsBBQEdARsBHAEeAQ4BHgEPAQ4BBQEfAR0BBQEEAR8BHgEgAQ8BBAEhAR8BBAEDASEBIAEQAQ8BIAEiARABAwEjASEBAwECASMBIgERARABIgEkAREBAgEBASMBJAESAREBAQElASMBJAEmARIBAQEnASUBJgEoARIBAQEAAScBKAETARIBAAEpAScBKAEqARMBAAH/ACkB/wArASkBKgEUARMB/wAsASsB/wAtASwBLQH/ABQB/wD+ABQB/gAVARQB/gD9ABUB/QD8ABUBKgEtARQBLAEtAS4BLgEvASwBKwEsAS8BLwEwASsBKQErATABMAExASkBJwEpATEBMQEyAScBJQEnATIBMgEzASUBIwElATMBMwE0ASMBIQEjATQBNAE1ASEBHwEhATUBNQE2AR8BHQEfATYBNgE3AR0BGwEdATcBGQEbATcBNwE4ARkBFgEZATgBOAE5ARYBOQE6ARYBFwEWAToBGAEXAToBOgE7ARgBGgEYATsBOwE8ARoBHAEaATwBPAE9ARwBHgEcAT0BPQE+AR4BIAEeAT4BPgE/ASABIgEgAT8BPwFAASIBJAEiAUABQAFBASQBJgEkAUEBQQFCASYBKAEmAUIBQgFDASgBKgEoAUMBQwFEASoBRAFFASoBLQEqAUUBRQEuAS0BOQE4AToBOAE7AToBOAE3ATsBNwE8ATsBNwFGATwBRgFHATwBNwFIAUYBRwFJATwBNwE2AUgBPQE8AUkBNQFKATYBSgFLATYBNQFMAUoBSwFNATYBNQFOAUwBNQE0AU4BNAFPAU4BNAFQAU8BNAFRAVABNAEzAVEBMwFSAVEBMwEyAVIBMgExAVIBMQEwAVIBMAEvAVIBNgFTAUgBSQFUAT0BNgFVAVMBVAFWAT0BNgFXAVUBVgE+AT0BVgFYAT4BWAFZAT4BWQFaAT4BWwFaAVkBVwFaAVsBNgFaAVcBWgFcAT4BNgFNAVoBXAFdAT4BXQE/AT4BWgFeAVwBXwFgAU0BWgFhAV4BXQFiAT8BYQFjAV4BXwFkAWABYQFlAWMBYgFmAT8BXwFnAWQBZQFoAWMBZwFpAWQBZQFqAWgBZgFAAT8BZwFrAWkBagFsAWgBZgFtAUABSwFfAU0BawFuAWkBawFSAW4BbwFwAWwBcQFAAW0BUgFyAW4BbwFyAXABcgFxAXABcQFBAUABcgFBAXEBcgFzAUEBUgFzAXIBcwF0AUEBUgF1AXMBUgF2AXUBdAF3AUEBdwFCAUEBUgF4AXYBdwF5AUIBUgF6AXgBeQF7AUIBewFDAUIBewF8AUMBfAFEAUMBfQFEAXwBfQEvAUQBegEvAX0BUgEvAXoBagFvAWwBLwFFAUQBLwEuAUUBKwBZATgAOABZAVgBOABYAUAAQABYAVYBQABWAUIAQgBWAVQBQgBUAT4APgBUAToAOgBUAUkBOgBJAUcBOgBHAS8ALwBHAUYBLwBGASQAJABGAUgBJABIAVMBJABTAR8AHwBTASAAIABTAVUBIABVARwAHABVAVcBHABXASYAJgBXAVsBJgBbASsAKwBbAVkBcgFvAaMAjgCjAG8BbwFqAY4AaQCOAGoBagFlAWkAXABpAGUBZQFhAVwAPABcAGEBYQFaATwAIwA8AFoBWgFNASMADwAjAE0BTQFgAQ8AYAFkAQ8A8gAPAGQBZAFpAfIA1gDyAGkBaQFuAdYAvADWAG4BbgFyAbwAowC8AHIBhgBxAXUAdQBxAW0BdQBtAXAAcABtAWYBcABmAW0AbQBmAWcAZwBmAWIBZwBiAWEAYQBiAV0BYQBdAVwBYQBcAVoAWgBcAU4ATgBcAV4BTgBeAU8ATwBeAWMBTwBjAWIAYgBjAWgBYgBoAXMAcwBoAWwBcwBsAXkAeQBsAXABeQBwAYAAgABwAYYAhgBwAXEB3gBSAd0A3QBSAdUA1QBSAWsB1QBrAeIA4gBrAWcB4gBnAe0A7QBnAV8B7QBfAQ0ADQBfAUsBDQBLAfoA+gBLAUoB+gBKAfcA9wBKAUwB9wBMAfAA8ABMAU4B8ABOAewA7ABOAU8B7ABPAeYA5gBPAVAB5gBQAeUA5QBQAdoA2gBQAVEB2gBRAd4A3gBRAVIBsgB8AagAqAB8AaYApgB8AXsBpgB7AaEAoQB7AXkBoQB5AZEAkQB5AXcBkQB3AZ4AngB3AXQBngB0AZ8AnwB0AXMBnwBzAa8ArwBzAXUBrwB1AbkAuQB1AcEAwQB1AXYBwQB2AcIAwgB2AXgBwgB4AcAAwAB4AXoBwAB6AbQAtAB6AX0BtAB9AbIAsgB9AXwB"}};var Le=(i,t,e)=>new L(i,t,e),ge=Math.PI,Uc=905,Kh="M2 90 L38.5 10 V38.6 L30.7 57 H38.5 V68 H26.03 L16.7 90 Z",Hr=(i,t,e)=>i+(t-i)*e,Us=(i,t,e)=>Math.min(e,Math.max(t,i)),Xh=7,Se=()=>(Xh=Xh*16807%2147483647)/2147483647;function Ii(i,t,e,n=!0){let s=document.createElement("canvas");s.width=i,s.height=t,e(s.getContext("2d"),i,t);let r=new Ms(s);return n&&(r.colorSpace=en),r.anisotropy=8,r}function Ne(i,t,e={}){let n=e.n||40,s=e.m||28,r=new Pi(i.map(d=>Le(...d.p)),!1,"centripetal"),o=[],a=[],A=[],c=Le(...t),l=i.map((d,f)=>f/(i.length-1));for(let d=0;d<=n;d++){let f=d/n,E=r.getPoint(f),p=r.getTangent(f),g=0;for(;g<l.length-2&&f>l[g+1];)g++;let M=(f-l[g])/(l[g+1]-l[g]);M=M*M*(3-2*M);let _=F=>Hr(i[g][F]??2,i[g+1][F]??2,M),S=_("a"),Q=_("b"),C=2/_("e"),B=c.clone().addScaledVector(p,-c.dot(p)).normalize(),x=Le(0,0,0).crossVectors(p,B);for(let F=0;F<=s;F++){let D=F/s*ge*2,G=Math.cos(D),N=Math.sin(D),T=E.clone().addScaledVector(B,S*Math.sign(G)*Math.abs(G)**C).addScaledVector(x,Q*Math.sign(N)*Math.abs(N)**C);o.push(T.x,T.y,T.z),A.push(F/s,f)}}let u=s+1;for(let d=0;d<n;d++)for(let f=0;f<s;f++){let E=d*u+f;a.push(E,E+1,E+u,E+1,E+u+1,E+u)}for(let d of[0,n]){let f=r.getPoint(d/n),E=o.length/3;o.push(f.x,f.y,f.z),A.push(0,0);for(let p=0;p<s;p++)d?a.push(E,d*u+p,d*u+p+1):a.push(E,p+1,p)}let h=new Pe;return h.setAttribute("position",new ce(o,3)),h.setAttribute("uv",new ce(A,2)),h.setIndex(a),h.computeVertexNormals(),h}var Lc=(i,t,e=48,n=12,s=!1)=>new wr(new Pi(i.map(r=>Le(...r)),s,"centripetal"),e,t,n,s),li=(i,t,e,n,s,r=40,o=i)=>{let a=new ri(i,o,t,r);return a.rotateZ(ge/2),a.translate(e,n,s),a};function Pm(i,t={}){let e=t.T||(y=>y),n=i.querySelector(".ap3-stage"),s=y=>i.querySelector(y),r=Math.min(innerWidth,innerHeight)<600,o=matchMedia("(prefers-reduced-motion: reduce)").matches,a=new Wa({antialias:!0,powerPreference:"high-performance"});a.toneMapping=_r,a.toneMappingExposure=1.06,a.shadowMap.enabled=!0,a.shadowMap.type=ea,a.domElement.setAttribute("role","img"),a.domElement.setAttribute("aria-label",e("Modello 3D del sensore AeroPod montato su una bici da corsa")),n.prepend(a.domElement);let A=new Bs,c=new on(34,1,.02,900);A.fog=new nr(13229032,45,330);let l=Le(-.62,.62,.48).normalize(),u=new Mn({side:qe,depthWrite:!1,fog:!1,uniforms:{sun:{value:l}},vertexShader:"varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.);gl_Position=p.xyww;}",fragmentShader:`varying vec3 d;uniform vec3 sun;
      float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
      float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
      float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*n(p);p=p*2.03+7.;a*=.5;}return s;}
      void main(){vec3 v=normalize(d);float y=max(v.y,0.);
      vec3 c=mix(vec3(.60,.74,.86),vec3(.10,.28,.62),pow(y,.52));float s=max(dot(v,sun),0.);
      c=mix(c,vec3(1.,.86,.66),.32*exp(-y*7.));c+=vec3(1.,.82,.56)*(pow(s,8.)*.22+pow(s,900.)*14.);
      if(v.y>.015){vec2 q=v.xz/(v.y+.09)*1.25;float k=smoothstep(.50,.80,fb(q))*smoothstep(.015,.16,v.y);c=mix(c,vec3(1.02,.99,.95)*(.82+.25*fb(q*2.+3.)),k*.86);}
      gl_FragColor=vec4(c,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      }`}),h=new Te(new Ci(10,32,20),u);h.frustumCulled=!1,h.renderOrder=-10,A.add(h);{let y=new Bs,b=new Te(new cr(60,24),new Tn({color:5000517}));b.rotation.x=-ge/2,b.position.y=-1.2,y.add(new Te(h.geometry,u),b);let z=new Fs(a);A.environment=z.fromScene(y,.01,.1,100).texture,A.environmentIntensity=.75}let d=new Sr(16770756,3.3);d.position.copy(l).multiplyScalar(6),d.castShadow=!0,d.shadow.mapSize.setScalar(r?1024:2048),Object.assign(d.shadow.camera,{left:-1.7,right:1.7,top:1.7,bottom:-1.7,near:1,far:12}),d.shadow.bias=-4e-4,d.shadow.normalBias=.004,d.shadow.radius=3,d.target.position.set(0,.5,-.35),A.add(d,d.target);let f=160,E=[],p=(y,b,z,W,st)=>{for(let ht=0;ht<W;ht++){y.fillStyle=st();let Ht=1+Se()*2;y.fillRect(Se()*b,Se()*z,Ht,Ht)}};function g(y,b,z,W,st,ht,Ht={}){W.wrapS=W.wrapT=ni,W.repeat.set(st,400/ht),E.push({tex:W,len:ht});let St=new Te(new Rn(y,400),new nn({map:W,roughness:1,envMapIntensity:.5,...Ht}));return St.rotation.x=-ge/2,St.position.set(b,z,0),St.receiveShadow=!0,A.add(St),St}let M=6.4,_=2.15;g(M,_,0,Ii(1024,1024,(y,b,z)=>{y.fillStyle="#65666a",y.fillRect(0,0,b,z),p(y,b,z,6e4,()=>{let st=74+Se()*58|0;return`rgba(${st},${st},${st+2},.45)`});for(let st=0;st<26;st++){let ht=y.createRadialGradient(0,0,0,0,0,90);ht.addColorStop(0,`rgba(${Se()>.5?"30,30,34":"150,148,142"},.10)`),ht.addColorStop(1,"transparent"),y.save(),y.translate(Se()*b,90+Se()*(z-180)),y.scale(1+Se()*1.4,1),y.fillStyle=ht,y.fillRect(-90,-90,180,180),y.restore()}y.fillStyle="rgba(236,234,226,.93)";let W=b/M;y.fillRect(.26*W,0,.12*W,z),y.fillRect(b-.38*W,0,.12*W,z),y.fillRect(b/2-.06*W,0,.12*W,z*.42),y.globalCompositeOperation="destination-over",y.globalCompositeOperation="source-over",p(y,b,z,3e3,()=>"rgba(96,96,98,.4)")}),1,8,{roughness:.93});let S=(y,b,z)=>Ii(512,512,(W,st,ht)=>{W.fillStyle=y,W.fillRect(0,0,st,ht);for(let Ht=0;Ht<15e3;Ht++){W.strokeStyle=[b,z,y,"rgba(255,240,150,.18)"][Se()*4|0],W.lineWidth=1+Se();let St=Se()*st,jt=Se()*ht;W.beginPath(),W.moveTo(St,jt),W.lineTo(St+Se()*6-3,jt-5-Se()*9),W.stroke()}}),Q=S("#6d7c3a","#8b964a","#505f28"),C=S("#a08a45","#bda458","#7d6c34");g(3,_-M/2-1.5,-.012,Q,1.5,2),g(3,_+M/2+1.5,-.012,Q.clone(),1.5,2),g(190,_-M/2-98,-.03,C,48,4),g(190,_+M/2+98,-.03,S("#7f8c44","#99a456","#606f33"),48,4);let B=[],x=new ln;function F(y,b,z,W){let st=new rr(y,b,z.length);return st.frustumCulled=!1,st.instanceMatrix.setUsage(ac),A.add(st),B.push({m:st,list:z,sh:W}),st}function D(y,b,z){y.computeBoundingBox();let W=y.boundingBox,st=y.attributes.position,ht=[],Ht=new ee(b),St=new ee(z),jt=new ee;for(let Tt=0;Tt<st.count;Tt++){let Ee=(st.getY(Tt)-W.min.y)/(W.max.y-W.min.y);jt.lerpColors(Ht,St,Us(Ee*.8+(Se()-.5)*.5+.1,0,1)),ht.push(jt.r,jt.g,jt.b)}return y.setAttribute("color",new ce(ht,3)),y}let G=new nn({vertexColors:!0,roughness:1,flatShading:!1,envMapIntensity:.55}),N=(y,b)=>{let z=y.attributes.position,W=Le(0,0,0);for(let st=0;st<z.count;st++){W.fromBufferAttribute(z,st);let ht=Math.sin(W.x*7.3+W.y*5.1)*Math.cos(W.z*8.7-W.y*6.3)+.6*Math.sin(W.y*17+W.x*13)*Math.cos(W.z*19);W.multiplyScalar(1),W.x*=1+ht*b,W.z*=1+ht*b,z.setXYZ(st,W.x,W.y,W.z)}return y.computeVertexNormals(),y},T=[];for(let y=0;y<=26;y++){let b=y/26;T.push(new rt(Math.max(.001,.62*Math.sin(ge*Math.pow(b,.62))**.8*(1-b*.25)),.35+b*7.4))}let H=D(N(new Hi(T,26),.13),"#1c2c16","#4b6330"),Y=new nn({color:6048312,roughness:1}),X=[];for(let y=0;y<f;y+=8)X.push({x:_-M/2-4.6+(Se()-.5)*.3,z:y,s:.85+Se()*.35,r:Se()*6}),X.push({x:_+M/2+5+(Se()-.5)*.3,z:y+4,s:.85+Se()*.35,r:Se()*6});F(H,G,X),F(new ri(.09,.13,.6,8).translate(0,.3,0),Y,X);let k=Ii(128,128,y=>{let b=y.createRadialGradient(64,64,6,64,64,62);b.addColorStop(0,"rgba(14,20,8,.62)"),b.addColorStop(1,"rgba(14,20,8,0)"),y.fillStyle=b,y.fillRect(0,0,128,128)}),nt=new Rn(2.2,6.4).rotateX(-ge/2).rotateY(Math.atan2(-l.x,-l.z)).translate(1.9,.012,-1.5);F(nt,new Tn({map:k,transparent:!0,depthWrite:!1,fog:!0}),X.map(y=>({...y,r:0})));let K=Pn([[0,2.3,0,1.25],[.9,2,.3,.85],[-.8,2.1,-.4,.95],[.2,2.9,-.5,.8],[-.3,1.9,.8,.8]].map(([y,b,z,W])=>N(new Ci(W,14,10),.1).scale(1,.82,1).translate(y,b,z)));D(K,"#4d5c39","#9aa97c");let tt=[];for(let y=0;y<70;y++){let b=Se()>.5;tt.push({x:b?_-M/2-11-Se()*55:_+M/2+12+Se()*60,z:Se()*f,s:.8+Se()*.6,r:Se()*6})}F(K,G,tt),F(new ri(.13,.22,1.7,7).translate(0,.85,0),Y,tt);let pt=Pn([[0,.5,1,"#ece9e2"],[0,.86,.16,"#1b1c1f"],[0,.86,.07,"#d8342a"]].map(([,y,b,z],W)=>{let st=new hn(.1+W*.004,b,.06+W*.004).translate(0,y,0),ht=new ee(z);return st.setAttribute("color",new ce(Array.from({length:24},()=>[ht.r,ht.g,ht.b]).flat(),3)),st})),_t=[];for(let y=0;y<f;y+=16)_t.push({x:_-M/2-.55,z:y,s:.9,r:0},{x:_+M/2+.55,z:y,s:.9,r:0});F(pt,new nn({vertexColors:!0,roughness:.6}),_t);let Yt=Ii(256,256,(y,b,z)=>{y.fillStyle="#c4a67c",y.fillRect(0,0,b,z);for(let W=0;W<16;W++)for(let st=-1;st<9;st++){let ht=Se();y.fillStyle=`rgba(${178+ht*40},${152+ht*36},${112+ht*32},.8)`,y.fillRect(st*32+W%2*16+1,W*16+1,26+Se()*5,13)}});function q(){Yt.wrapS=Yt.wrapT=ni,Yt.repeat.set(3,2.4);let y=new Ye,b=new nn({map:Yt,roughness:1}),z=new nn({color:11032116,roughness:1}),W=new nn({color:4017212,roughness:.8}),st=(ht,Ht,St,jt,Tt)=>{let Ee=new Te(new hn(ht,Ht,St),b);Ee.position.set(jt,Ht/2,Tt),y.add(Ee);let Xe=new ai([new rt(-ht/2-.4,0),new rt(ht/2+.4,0),new rt(0,ht*.24)]),ye=new Te(new Ei(Xe,{depth:St+.8,bevelEnabled:!1}),z);ye.position.set(jt,Ht,Tt-St/2-.4),y.add(ye);for(let Wt of[-1,1])for(let Ce=0;Ce<3;Ce++)for(let Oe=0;Oe<Math.floor(Ht/2.8);Oe++){let rn=new Te(new hn(.08,1.25,.85),W);rn.position.set(jt+Wt*(ht/2+.02),1.6+Oe*2.7,Tt-St/2+(Ce+.5)*St/3),y.add(rn)}};return st(8,6,13,0,0),st(5,4,6,1,9.2),st(4.2,9,4.2,-1.5,-7.6),y}let xt=[[-33,34],[38,82],[-52,118]].map(([y,b])=>{let z=q();return z.userData.z=b,z.position.x=y,z.rotation.y=y>0?-.3:.25,A.add(z),z});[[120,13,8229200,1],[185,25,8361332,2.3],[265,44,9348779,4.1]].forEach(([y,b,z,W])=>{let ht=[],Ht=[];for(let jt=0;jt<=220;jt++){let Tt=jt/220*ge*2,Ee=b*(.42+.3*Math.sin(Tt*3+W)+.18*Math.sin(Tt*7+W*2)+.08*Math.sin(Tt*17+W)),Xe=Math.pow(Math.abs(Math.cos(Tt)),14)*.75;ht.push(Math.sin(Tt)*y,-1,Math.cos(Tt)*y,Math.sin(Tt)*y*1.03,Math.max(.5,Ee*(1-Xe)),Math.cos(Tt)*y*1.03),jt<220&&Ht.push(jt*2,jt*2+1,jt*2+2,jt*2+1,jt*2+3,jt*2+2)}let St=new Pe;St.setAttribute("position",new ce(ht,3)),St.setIndex(Ht),St.computeVertexNormals(),A.add(new Te(St,new Tn({color:z,side:un,fog:!0})))});let vt=new Ye;vt.rotation.x=-ge/2,vt.scale.setScalar(.001),A.add(vt);let ot=(y,b,z=vt,W=!0)=>{let st=new Te(y,b);return st.castShadow=W,st.receiveShadow=!0,z.add(st),st},Ct=y=>new Er(y),kt=Ii(64,64,y=>{for(let b=0;b<8;b++)for(let z=0;z<8;z++){let W=(b+z>>1)%2;y.fillStyle=W?"#17191d":"#23262b",y.fillRect(b*8,z*8,8,8)}});kt.wrapS=kt.wrapT=ni;let Be=Ct({color:1910579,metalness:.55,roughness:.3,clearcoat:1,clearcoatRoughness:.04,envMapIntensity:1.7}),Vt=Ct({color:15754250,metalness:.15,roughness:.35,clearcoat:1,clearcoatRoughness:.06}),re=kt.clone();re.repeat.set(10,40);let le=Ct({map:re,color:16777215,roughness:.42,metalness:.2,clearcoat:.8,clearcoatRoughness:.15}),it=Ct({color:1776929,roughness:.36,metalness:.2,clearcoat:.7,clearcoatRoughness:.18}),At=(y,b,z=0)=>new nn({color:y,roughness:b,metalness:z}),ut=At(12896719,.28,1),Ft=At(3816770,.38,.9),yt=At(1908256,.86),$t=At(10119740,.8),Ot=At(1710878,.92),te=At(1579291,.5,.2),fe=[0,-113,340],me=[0,877,340],U=[0,473,270];ot(Ne([{p:[0,97,868],a:27,b:21,e:2.3},{p:[0,75,796],a:29,b:20,e:2.3},{p:[0,50,714],a:31,b:23,e:2.3}],[0,1,0]),Be),ot(Ne([{p:[0,84,838],a:21,b:18,e:2.7},{p:[0,330,797],a:17,b:17,e:2.7},{p:[0,604,752],a:16,b:13,e:2.6}],[0,0,1]),Be),ot(Ne([{p:[0,58,752],a:32,b:20,e:2.6},{p:[0,250,522],a:31,b:23,e:3},{p:[0,462,284],a:33,b:29,e:2.8}],[0,1,1]),Be),ot(Ne([{p:[0,474,262],a:28,b:27,e:2.6},{p:[0,512,408],a:27,b:15,e:2.4},{p:[0,565,582],a:27,b:14,e:2.4},{p:[0,617,760],a:25,b:14,e:2.4}],[0,1,0]),Be),ot(Ne([{p:[0,606,726],a:20,b:10,e:2.3},{p:[0,680,976],a:19,b:10,e:2.3}],[0,1,0]),le),ot(li(30,78,0,473,270),Be),ot(li(23,84,0,473,270),Ft);for(let y of[-1,1])ot(Ne([{p:[y*30,488,268],a:19,b:9,e:2.6},{p:[y*34,590,286],a:16,b:7,e:2.4},{p:[y*62,770,322],a:13,b:7,e:2.4},{p:[y*68,872,341],a:12,b:6,e:2.4}],[0,0,1]),Be),ot(Ne([{p:[y*13,582,640],a:14,b:8,e:2.2},{p:[y*34,640,577],a:11,b:6,e:2.2},{p:[y*60,790,430],a:9,b:6,e:2.2},{p:[y*68,876,346],a:9,b:6,e:2.2}],[0,1,0]),Be),ot(Ne([{p:[y*18,46,706],a:27,b:17,e:2.3},{p:[y*37,30,652],a:25,b:8.5,e:2.2},{p:[y*47,-14,520],a:22,b:7,e:2.2},{p:[y*53,-72,405],a:16,b:6,e:2.2},{p:[y*55,-113,340],a:11,b:6,e:2.2}],[0,1,0]),Be),ot(Ne([{p:[y*47.2,-14,520],a:22.5,b:7.4,e:2.2},{p:[y*53.1,-72,405],a:16.5,b:6.5,e:2.2},{p:[y*55,-111,343],a:11.5,b:6.6,e:2.2}],[0,1,0]),Vt);ot(Ne([{p:[-22,45,706],a:29,b:22},{p:[22,45,706],a:29,b:22}],[0,1,0],{n:6}),Be);let Ge=Ii(1024,200,y=>{y.font='800 128px Archivo,"DM Sans",Arial,sans-serif',y.textBaseline="middle",y.save(),y.translate(6,6),y.scale(1.85,1.85),y.fillStyle="#ff7a1c",y.fill(new Path2D(Kh)),y.fillStyle="#fff",y.fill(new Path2D(t.logoB),"evenodd"),y.restore(),y.fillStyle="#fff",y.fillText("BORGIANNI",224,108)}),he=new nn({map:Ge,transparent:!0,roughness:.4,polygonOffset:!0,polygonOffsetFactor:-2});for(let y of[-1,1]){let b=ot(new Rn(246,48),he,vt,!1),z=Math.atan2(-236,208),W=new Me,st=Le(0,y*-Math.cos(z),y*-Math.sin(z)),ht=Le(y,0,0);y<0&&st.negate();let Ht=y>0?Le(0,.661,-.75):Le(0,-.661,.75);W.makeBasis(Ht,Le(0,0,0).crossVectors(ht,Ht),ht),b.quaternion.setFromRotationMatrix(W),b.position.set(y*23.4,214,566)}let oe=new Ye;oe.position.z=Uc,vt.add(oe),ot(Ne([{p:[0,4,-3],a:13,b:18,e:3.2},{p:[0,50,-4],a:14,b:18,e:3.2},{p:[0,96,-8],a:15,b:24,e:2.8},{p:[0,114,-10],a:11,b:15,e:2.4}],[0,0,1]),le,oe),ot(Ne([{p:[0,104,6],a:23,b:23},{p:[0,92,-40],a:25,b:23}],[0,1,0],{n:4}),te,oe),ot(Ne([{p:[-196,6,0],a:17,b:11,e:2.1},{p:[-130,6,0],a:24,b:10},{p:[0,6,0],a:24,b:10},{p:[130,6,0],a:24,b:10},{p:[196,6,0],a:17,b:11,e:2.1}],[0,1,0],{n:60}),le,oe);for(let y of[-1,1])ot(Ne([{p:[y*150,6,0],a:23,b:11},{p:[y*192,2,0],a:15,b:13},{p:[y*207,-22,0],a:13,b:13},{p:[y*209,-62,-3],a:13,b:13},{p:[y*211,-88,-26],a:13,b:13},{p:[y*214,-88,-66],a:13,b:13},{p:[y*217,-64,-104],a:13,b:13},{p:[y*220,-22,-122],a:13,b:13},{p:[y*222,42,-126],a:13,b:13}],[y*-.15,1,.35],{n:90,m:20}),Ot,oe),ot(new Ci(12.8,20,14).translate(y*222,42.6,-126),Vt,oe),ot(Ne([{p:[y*208,-34,9],a:13,b:13},{p:[y*209,-76,13],a:17,b:15,e:2.5},{p:[y*210,-112,20],a:19,b:14,e:2.4},{p:[y*209,-134,38],a:17,b:12},{p:[y*208,-140,52],a:7,b:7}],[0,0,1]),At(2303015,.75),oe),ot(Ne([{p:[y*212,-128,26],a:9,b:5},{p:[y*214,-146,-6],a:8,b:4},{p:[y*217,-142,-50],a:7,b:3.4},{p:[y*222,-124,-92],a:6,b:3}],[y*1,0,0]),te,oe);ot(Ne([{p:[0,566,1e3],a:15,b:7},{p:[0,580,1003],a:19,b:13,e:2.3},{p:[0,660,1001],a:23,b:15,e:2.4},{p:[0,735,1002],a:48,b:14,e:2.5},{p:[0,790,1008],a:70,b:13,e:2.6},{p:[0,822,1012],a:60,b:8,e:2.3}],[1,0,0],{m:36}),At(1842464,.62));for(let y of[-1,1])ot(Lc([[y*9,588,994],[y*21,640,976],[y*22,720,975],[y*30,790,996]],3.5),ut);for(let y of[-1,1])ot(Ne([{p:[y*50.5,715,503],a:10.6,b:6.7},{p:[y*60,790,430],a:9.6,b:6.6},{p:[y*68,874,348],a:9.6,b:6.6}],[0,1,0]),Vt);ot(new hn(56,44,22).translate(0,681,976),te);let mt=[],be=new Tn({color:2369066,transparent:!0,opacity:0,side:un,depthWrite:!1});function zt(y,b){let z=new Ye;z.position.set(...y),vt.add(z);let W=(Wt,Ce,Oe=128)=>{let rn=new Hi(Wt.map(Xn=>new rt(Xn[0],Xn[1])),Oe);return rn.rotateZ(ge/2),ot(rn,Ce,z)},st=[];for(let Wt=0;Wt<=28;Wt++){let Ce=Wt/28*ge*2,Oe=291-Math.cos(Ce)*27;st.push([Oe,-Math.sin(Ce)*13.6*(.72+.28*-Math.cos(Ce))*(Math.abs(Math.sin(Ce))**-.25||0)])}st.forEach(Wt=>{isFinite(Wt[1])||(Wt[1]=0)}),W(st,it);let ht=[];for(let Wt=0;Wt<=18;Wt++){let Ce=-2.5+Wt/18*5;ht.push([325.5+Math.cos(Ce)*14.5,-Math.sin(Ce)*14])}W(ht,yt);for(let Wt of[-1,1]){let Ce=[];for(let rn=0;rn<=5;rn++){let Xn=1.5+rn/5*.85;Ce.push([325.5+Math.cos(Xn)*14.9,Wt*Math.sin(Xn)*14.4])}let Oe=W(Ce,$t);Oe.material.side=un}ot(Pn([li(15,66,0,0,0),li(23,4,-26,0,0),li(23,4,26,0,0),li(9,104,0,0,0)]),Ft,z);let Ht=[],St=20;for(let Wt=0;Wt<St;Wt++){let Ce=Wt%2?1:-1,Oe=Wt/St*ge*2,rn=Oe+(Wt%4<2?1:-1)*.95,Xn=Le(Ce*26,Math.cos(rn)*21,Math.sin(rn)*21),$a=Le(Ce*2,Math.cos(Oe)*270,Math.sin(Oe)*270),Zh=Xn.distanceTo($a),tA=new ri(1.1,1.1,Zh,5);tA.applyQuaternion(new An().setFromUnitVectors(Le(0,1,0),$a.clone().sub(Xn).normalize())),tA.translate(...Xn.add($a).multiplyScalar(.5).toArray()),Ht.push(tA)}let jt=At(2369066,.4,.7);jt.transparent=!0,ot(Pn(Ht),jt,z);let Tt=new ai;Tt.absarc(0,0,80,0,ge*2);let Ee=new oi;Ee.absarc(0,0,64,0,ge*2,!0),Tt.holes.push(Ee);for(let Wt=0;Wt<30;Wt++){let Ce=new oi,Oe=Wt/30*ge*2,rn=Wt%2?69:75;Ce.absarc(Math.cos(Oe)*rn,Math.sin(Oe)*rn,2.2,0,ge*2,!0),Tt.holes.push(Ce)}ot(new Ei(Tt,{depth:1.8,bevelEnabled:!1,curveSegments:40}).rotateY(ge/2).translate(36,0,0),ut,z);let Xe=[];for(let Wt=0;Wt<6;Wt++)Xe.push(new hn(2,9,52).translate(37,0,41).applyMatrix4(new Me().makeRotationX(Wt*ge/3)));ot(Pn(Xe),Ft,z);let ye=new Te(new mr(24,268,64).rotateY(ge/2),be);if(z.add(ye),b){let Wt=[];[11,12,13,14,15,17,19,21,24,27,30].forEach((Ce,Oe)=>Wt.push(Jt(Ce,-47+Oe*2.6,1.7,.55))),ot(Pn(Wt),At(11186359,.32,1),z)}return mt.push({w:z,spM:jt,k:1}),z}function Jt(y,b,z,W){let st=y*12.7/2/ge,ht=new ai,Ht=y*4;for(let jt=0;jt<Ht;jt++){let Tt=jt/Ht*ge*2,Ee=st+[-3.4,1.2,3.4,1.2][jt%4];jt?ht.lineTo(Math.cos(Tt)*Ee,Math.sin(Tt)*Ee):ht.moveTo(Math.cos(Tt)*Ee,Math.sin(Tt)*Ee)}ht.closePath();let St=new oi;return St.absarc(0,0,st*W,0,ge*2,!0),ht.holes.push(St),new Ei(ht,{depth:z,bevelEnabled:!1,curveSegments:24}).rotateY(ge/2).translate(b,0,0)}zt(fe),zt(me,!0),ot(Pn([li(8,128,...fe),li(8,150,...me)]),Ft),ot(new hn(24,58,30).rotateX(-1.05).translate(46,-47,392),te),ot(new hn(24,58,30).rotateX(.25).translate(47,806,372),te);let v=new Ye;v.position.set(...U),vt.add(v),ot(Pn([Jt(52,-46,2.2,.82),Jt(36,-40,2,.8)]),At(4869717,.3,1),v);let m=[];for(let y=0;y<4;y++)m.push(new hn(5,17,78).translate(-48,0,44).applyMatrix4(new Me().makeRotationX(y*ge/2+.4)));ot(Pn(m),Ft,v);let O=[];for(let y of[-1,1]){let b=y*-172.5;ot(Ne([{p:[y*50,0,0],a:19,b:9,e:2.6},{p:[y*57,b*.5,0],a:14,b:8,e:2.8},{p:[y*62,b,0],a:13,b:8,e:2.4}],[0,0,1]),le,v);let z=new Ye;z.position.set(y*70,b,0),v.add(z),ot(li(5,34,y*8,0,0,12),ut,z),ot(Ne([{p:[y*34,34,0],a:26,b:6,e:3},{p:[y*34,-2,0],a:30,b:9,e:3},{p:[y*34,-42,2],a:15,b:5,e:2.2}],[1,0,0]),te,z),O.push(z)}let ct=-45,et=[],Bt=(y,b,z,W,st,ht=ct)=>{for(let Ht=0;Ht<=st;Ht++){let St=Hr(z,W,Ht/st);et.push([ht,y[0]+Math.cos(St)*b,y[1]+Math.sin(St)*b])}};Bt([473,270],106,-ge/2-.1,-ge/2-ge-.05,16),Bt([877,340],31,ge/2+.05,-.5,8,-40),Bt([890,266],11,2.5,3.9,4,-40),Bt([872,188],12,.3,-ge/2,5,-41);let wt=Ii(64,16,y=>{y.fillStyle="#8d939b",y.fillRect(0,0,64,16),y.fillStyle="#2b2d31",y.fillRect(22,0,20,16),y.fillStyle="#d8dce0",y.fillRect(4,5,8,6),y.fillRect(52,5,8,6)});wt.wrapS=wt.wrapT=ni,wt.repeat.set(62,2);let j=ot(Lc(et,3.6,260,6,!0),new nn({map:wt,metalness:.9,roughness:.35})),$=[[890,266],[872,188]].map(([y,b])=>{let z=new Ye;return z.position.set(-41,y,b),vt.add(z),ot(Jt(11,-1,2,.35),te,z),z});ot(Ne([{p:[-47,893,274],a:13,b:3},{p:[-47,881,226],a:10,b:3},{p:[-47,871,182],a:13,b:3}],[0,1,0]),le),ot(Ne([{p:[-60,882,326],a:12,b:8,e:2.6},{p:[-64,896,296],a:15,b:11,e:2.8},{p:[-54,892,268],a:13,b:9,e:2.6}],[0,1,0]),Ft);let ft=new Ye;ft.position.set(0,356,452),ft.rotation.x=Math.atan2(212,238),vt.add(ft),ot(new Hi([[0,-86],[34,-86],[36.5,-82],[36.5,28],[33,36],[33,48],[36.5,56],[36.5,72],[30,84],[14,90],[14,104],[10,110],[0,110]].map(y=>new rt(...y)),36).rotateX(ge/2),Ct({color:15330286,roughness:.35,transmission:0}),ft),ot(new ri(37,37,34,36,1,!0).rotateX(ge/2).translate(0,0,-26),Vt,ft),ot(Pn([new ys(38.5,3,8,36).translate(0,0,-62),new ys(38.5,3,8,36).translate(0,0,8)]),le,ft);let Rt=(y,b)=>{let z=atob(y),W=new Uint8Array(z.length);for(let st=0;st<z.length;st++)W[st]=z.charCodeAt(st);return new b(W.buffer)};function I(y,b=.6){let z=Jh[y],W=Rt(z.p,Uint16Array),st=new Float32Array(W.length);for(let St=0;St<W.length;St++)st[St]=W[St]*z.s+z.o[St%3];let ht=new Pe;ht.setAttribute("position",new Ze(st,3)),ht.setIndex(new Ze(Rt(z.i,Uint16Array),1));let Ht=Wh(ht,b);return Ht.setAttribute("uv",new Ze(new Float32Array(Ht.attributes.position.count*2),2)),Ht}ot(I("mount",.4),At(5988715,.38,.85),oe);let Z=new Ye;Z.position.set(0,-68,-12),oe.add(Z);let at=Ct({color:15659250,roughness:.5,clearcoat:.25,clearcoatRoughness:.4,side:un}),dt=At(13804869,.26,1),Mt=At(12107462,.25,1),Qt=[],Gt=(y,b,z,W=[0,0,0],st)=>{let ht=ot(I(y,st),b,Z);return ht.position.set(W[0],W[1]+68,W[2]+12),Qt.push({o:ht,b:ht.position.clone(),off:Le(...z)}),ht};Gt("lid",at,[0,0,0]),Gt("body",at,[0,0,-92]),Gt("manifold",At(4026326,.4),[0,0,-13]),Gt("board",At(2059066,.55,.1),[0,0,-30]),Gt("battery",At(12174028,.35,.6),[0,0,-48]),Gt("sheath",dt,[0,-72,0]),Gt("tip",At(2830134,.45),[0,-100,0]);for(let[y,b]of[[0,0],[-1.4,0],[1.4,0],[0,1.4],[0,-1.4]])Gt("cap_c",Mt,[y*5,-36,b*5],[y,0,b]);Gt("plug",At(2829875,.8),[0,34,-92]);for(let[y,b]of[[-9.5,-36],[9.5,-36],[-15.5,-95],[15.5,-95]])Gt("lid_screws0",Mt,[0,0,-124],[y,b,-50]);let lt=ot(I("thumb"),Mt,oe),ae=ot(I("nut"),Mt,oe);ot(new Ci(1.5,12,8),new Tn({color:4652940}),Z,!1).position.set(0,22,-22.2+12);let Dt=new Te(new Rn(36,13.5),new nn({map:Ae(),transparent:!0,roughness:.5,polygonOffset:!0,polygonOffsetFactor:-2}));function Ae(){return Ii(512,192,y=>{y.translate(6,0),y.scale(1.9,1.9),y.fillStyle="#f0640a",y.fill(new Path2D(Kh)),y.fillStyle="#14171c",y.fill(new Path2D(t.logoB),"evenodd"),y.setTransform(1,0,0,1,0,0),y.fillStyle="#14171c",y.font="700 62px Archivo,Arial,sans-serif",y.fillText("AeroPod",212,122)})}let He=[-1,1].map(y=>{let b=Dt.clone();return b.quaternion.setFromRotationMatrix(new Me().makeBasis(Le(0,y,0),Le(0,0,1),Le(y,0,0))),b.position.set(y*22.06,-8,-28),b.receiveShadow=!0,Z.add(b),Qt.push({o:b,b:b.position.clone(),off:Le(0,0,-92)}),b}),je=document.createElement("canvas");je.width=320,je.height=512;let Ve=je.getContext("2d"),hi=new Ms(je);hi.colorSpace=en,hi.anisotropy=8;let qa=(y,b,z)=>{let W=new ai;return W.moveTo(-y/2+z,-b/2),W.lineTo(y/2-z,-b/2),W.absarc(y/2-z,-b/2+z,z,-ge/2,0),W.lineTo(y/2,b/2-z),W.absarc(y/2-z,b/2-z,z,0,ge/2),W.lineTo(-y/2+z,b/2),W.absarc(-y/2+z,b/2-z,z,ge/2,ge),W.lineTo(-y/2,-b/2+z),W.absarc(-y/2+z,-b/2+z,z,ge,ge*1.5),W},bi=new Ye;bi.position.set(0,-62,18),oe.add(bi),ot(new Ei(qa(50,82,9),{depth:11,bevelSize:1.6,bevelThickness:1.6,bevelSegments:3}),At(2106151,.4,.2),bi);let ja=ot(new Rn(43,68.8).translate(0,2,12.9),new Tn({map:hi,toneMapped:!1}),bi,!1),_n=new Ye;vt.add(_n);let Ls=(y,b)=>new Mn({transparent:!0,depthWrite:!1,uniforms:{o:{value:0},a:{value:0},c:{value:new ee(y)},L:{value:b}},vertexShader:"varying vec2 u;varying vec3 n,w;varying float z;void main(){u=uv;vec4 m=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);w=normalize(-m.xyz);z=-m.z;gl_Position=projectionMatrix*m;}",fragmentShader:`varying vec2 u;varying vec3 n,w;varying float z;uniform float o,a,L;uniform vec3 c;void main(){float t=fract(u.x*L-o);float d=pow(t,2.2);float e=smoothstep(0.,.10,u.x)*(1.-smoothstep(.82,1.,u.x));float f=.35+.65*abs(dot(n,w));gl_FragColor=vec4(c,(.16+.84*d)*e*f*a*smoothstep(.10,.34,z));
#include <colorspace_fragment>
}`}),Gs=[],Ji=(y,b,z,W)=>{let st=Ls(b,W);st.uniforms.o.value=Se(),st.userData={p:Se(),L:W},Gs.push(st);let ht=new Te(Lc(y,z,150,6),st);ht.renderOrder=5,_n.add(ht)},Ke=Uc-34;for(let y of[-46,-24,0,24,46])for(let b of[-34,-12,12,34]){if(!y&&Math.abs(b)<20)continue;let z=Math.hypot(y/34,b/30)||1,W=Us(1.32/z,1,2.2),st=y*W+Math.sign(y)*5,ht=b*(b>0?1:W),Ht=b>0?64+b*.3:0;Ji([[y,-900,Ke+b],[y,-420,Ke+b],[y*1.04,-200,Ke+b],[st,-112,Ke+ht+Ht*.35],[st,-66,Ke+ht+Ht],[st,-10,Ke+ht+Ht*1.15+(b<0?-4:0)],[st*1.02,60,Ke+ht+Ht*1.1],[st*.9,260,Ke+ht*1.1+Ht*.7],[y*.9,560,Ke+b+Ht*.4]],14282751,1.35,3)}Ji([[0,-900,Ke],[0,-600,Ke],[0,-400,Ke],[0,-247,Ke]],16761405,2,3);for(let y of[-1,1])for(let[b,z]of[[70,820],[60,700],[52,600],[120,905]])Ji([[y*b,-950,z],[y*b,-480,z],[y*(b+14),-160,z+4],[y*(b+26),60,z+4],[y*(b+20),420,z],[y*(b+24),760,z+6],[y*b,1250,z]],14282751,1.5,3.5);let Or=[["Sonda a cinque fori",6,[0,-239,-34]],["Guaina in ottone",5,[0,-165,-34]],["Collettore di pressione",2,[-11,-88,-33]],["Scheda con i sensori",3,[15,-62,-42]],["Batteria",4,[-12,-62,-49]],["Guscio stampato in 3D",1,[22,-70,-46]]].map(([y,b,z],W)=>{let st=document.createElement("span");st.className="ap3-lb"+["  d"," u",""," r",""," r"][W];let ht=document.createElement("b");return ht.textContent=e(y),st.appendChild(ht),n.appendChild(st),{e:st,i:b,p:Le(z[0],z[1]+68,z[2]+12),r:W%2}}),pn=!1,Kn=!0,Ps=0,ui=0,Ki=!1,Xi=0,kr=!1,Xt={v:0,vt:o?0:40,cda:.243,tilt:0,tiltT:0,ex:0,exT:0,view:"bici",wind:1,t:0},De=new Za(c,a.domElement);Object.assign(De,{enableDamping:!0,dampingFactor:.07,enablePan:!1,enableZoom:!1,minDistance:.16,maxDistance:4.2,maxPolarAngle:1.56,rotateSpeed:.75}),a.domElement.style.touchAction="pan-y";let w=Uc/1e3,R=()=>n.clientWidth/n.clientHeight,J={bici:{p:[-1.75,1.12,1.95],t:[0,.56,-.36],fit:1.55},sensore:{p:[-.46,w+.1,.62],t:[0,w-.03,.09],fit:.5},sonda:{p:[-.15,w+.035,.42],t:[0,w-.034,.225],fit:.13},dentro:{p:[-.4,w+0,.66],t:[0,w-.082,.15],fit:.33}},P=null;function V(y,b){De.autoRotate=!o&&y==="bici"&&!i.classList.contains("used"),Xt.view=y,Xt.exT=y==="dentro"?1:0;let z=J[y],W=Le(...z.t),st=Le(...z.p).sub(W),ht=z.fit/2/Math.tan(c.fov*ge/360)/Math.min(1,R())*1.12,Ht=W.clone().add(st.normalize().multiplyScalar(Math.max(ht,.2)));Ht.y<.12&&(Ht.y=.12),b||o?(c.position.copy(Ht),De.target.copy(W),De.update()):P={a:c.position.clone(),b:Ht,ta:De.target.clone(),tb:W,k:0},i.querySelectorAll("[data-view]").forEach(St=>St.setAttribute("aria-pressed",St.dataset.view===y)),we()}i.querySelectorAll("[data-view]").forEach(y=>y.addEventListener("click",()=>V(y.dataset.view))),i.querySelectorAll("[data-zoom]").forEach(y=>y.addEventListener("click",()=>{let b=c.position.clone().sub(De.target),z=Us(b.length()*(y.dataset.zoom>0?.75:1.33),De.minDistance,De.maxDistance);P={a:c.position.clone(),b:De.target.clone().add(b.setLength(z)),ta:De.target.clone(),tb:De.target.clone(),k:.35},we()})),De.autoRotate=!o,De.autoRotateSpeed=-.5,De.addEventListener("start",()=>{P=null,De.autoRotate=!1,i.classList.add("used")});{let y={},b=0,z=a.domElement,W=()=>{let st=Object.values(y);return Math.hypot(st[0][0]-st[1][0],st[0][1]-st[1][1])};z.addEventListener("pointerdown",st=>{y[st.pointerId]=[st.clientX,st.clientY],Object.keys(y).length===2&&(b=W())}),z.addEventListener("pointermove",st=>{if(y[st.pointerId]&&(y[st.pointerId]=[st.clientX,st.clientY],Object.keys(y).length===2&&b)){let ht=W(),Ht=c.position.clone().sub(De.target);Ht.setLength(Us(Ht.length()*b/ht,De.minDistance,De.maxDistance)),c.position.copy(De.target).add(Ht),b=ht}}),["pointerup","pointercancel","pointerleave"].forEach(st=>z.addEventListener(st,ht=>{delete y[ht.pointerId],b=0}))}let gt=(y,b)=>y.toLocaleString(document.documentElement.lang||"it",{minimumFractionDigits:b,maximumFractionDigits:b}),Ut=s("[data-in=v]"),Et=s("[data-in=cda]"),It=s("[data-in=tilt]");Ut.value=Xt.vt,Et.value=Xt.cda,It.value=0;function Nt(){let y=Xt.vt/3.6,b=.5*1.225*y*y,z=b*y*Xt.cda;s("[data-out=v]").textContent=gt(Xt.vt,0)+" km/h",s("[data-out=cda]").textContent=gt(Xt.cda,3)+" m\xB2",s("[data-out=tilt]").textContent=gt(Xt.tiltT,0)+"\xB0",s("[data-out=q]").textContent=gt(b,0)+" Pa",s("[data-out=p]").textContent=gt(z,0)+" W",Ve.fillStyle="#05070a",Ve.fillRect(0,0,320,512),Ve.textAlign="center";let W=(st,ht,Ht,St,jt,Tt)=>{Ve.fillStyle="#8b97a5",Ve.font='600 27px "DM Sans",Arial,sans-serif',Ve.fillText(ht,160,st),Ve.fillStyle=jt,Ve.font=`700 ${Tt}px Archivo,Arial,sans-serif`,Ve.fillText(Ht,160,st+Tt*.98),St&&(Ve.fillStyle="#8b97a5",Ve.font='600 24px "DM Sans",Arial,sans-serif',Ve.fillText(St,160,st+Tt+28))};W(44,"CdA",gt(Xt.cda,3),"","#ff9a4d",104),Ve.fillStyle="#20262e",Ve.fillRect(20,172,280,3),W(214,e("Velocit\xE0"),gt(Xt.vt,0),"km/h","#fff",84),Ve.fillStyle="#20262e",Ve.fillRect(20,342,280,3),W(382,e("Aria"),gt(z,0)+" W","","#8fd3ff",76),hi.needsUpdate=!0,we()}Ut.addEventListener("input",()=>{Xt.vt=+Ut.value,Nt()}),Et.addEventListener("input",()=>{Xt.cda=+Et.value,Nt()}),It.addEventListener("input",()=>{Xt.tiltT=+It.value,Nt()}),document.fonts&&document.fonts.ready&&document.fonts.ready.then(Nt),Nt();function Kt(){let y=n.clientWidth,b=n.clientHeight;a.setPixelRatio(Math.min(devicePixelRatio||1,r?1.6:1.75)*ue),a.setSize(y,b,!1),c.aspect=y/b,c.updateProjectionMatrix()}let ue=1,Lt=0,ie=Le(0,0,0);function Ie(y){Xt.t+=y,Xt.v=Hr(Xt.v,Xt.vt,Math.min(1,y*1.6)),Math.abs(Xt.v-Xt.vt)<.02&&(Xt.v=Xt.vt),Xt.tilt=Hr(Xt.tilt,Xt.tiltT,Math.min(1,y*7)),Xt.ex=Hr(Xt.ex,Xt.exT,Math.min(1,y*4.5));let b=Xt.v/3.6;ui=(ui+b*y)%1600;for(let St of E)St.tex.offset.y=ui/St.len%1;for(let St of B)St.list.forEach((jt,Tt)=>{let Ee=((jt.z-ui)%f+f)%f-f*.5;x.position.set(jt.x,0,Ee),x.rotation.set(0,jt.r,0),x.scale.setScalar(jt.s),x.updateMatrix(),St.m.setMatrixAt(Tt,x.matrix)}),St.m.instanceMatrix.needsUpdate=!0;for(let St of xt)St.position.z=((St.userData.z-ui)%f+f)%f-f*.5;let z=b/.34,W=Us((Xt.v-9)/22,0,1);for(let St of mt)St.w.rotation.x+=z*y*(1-W*.55),St.spM.opacity=1-W*.82;be.opacity=W*.17;let st=Math.min(9.4,z*15/52*1);v.rotation.x+=st*y,O.forEach(St=>St.rotation.x=-v.rotation.x),$.forEach(St=>St.rotation.x+=st*y*4.7),wt.offset.x-=st*y*1.4;let ht=o?0:b/12;vt.position.y=(Math.sin(Xt.t*31)*5e-4+Math.sin(Xt.t*47)*3e-4)*ht,Z.rotation.x=-Xt.tilt*ge/180;for(let St of Qt)St.o.position.copy(St.b).addScaledVector(St.off,Xt.ex);let Ht=Us(Xt.v/28,0,1)*(1-Xt.ex*.85)*.8;for(let St of Gs)St.uniforms.a.value=Ht,St.userData.p=(St.userData.p+y*b*.17)%1,St.uniforms.o.value=St.userData.p;if(_n.visible=Ht>.01,P){P.k=Math.min(1,P.k+y/1.3);let St=P.k<.5?4*P.k**3:1-(-2*P.k+2)**3/2;c.position.lerpVectors(P.a,P.b,St),De.target.lerpVectors(P.ta,P.tb,St),P.k>=1&&(P=null)}if(De.update(),c.position.y<.08&&(c.position.y=.08),h.position.copy(c.position),i.classList.toggle("open",Xt.ex>.75),Xt.ex>.5){let St=n.clientWidth,jt=n.clientHeight;Z.updateWorldMatrix(!0,!0);for(let Tt of Or)ie.copy(Tt.p).addScaledVector(Qt[Tt.i].off,Xt.ex),Z.localToWorld(ie),ie.project(c),Tt.e.style.transform=`translate(${((ie.x+1)/2*St).toFixed(1)}px,${((1-ie.y)/2*jt).toFixed(1)}px)`}}function _e(y){if(!pn)return;let b=(y-Ps)/1e3;Ps=y;let z=Math.min(.05,b);if(b<.5&&(Lt=b>.034?Lt+1:Math.max(0,Lt-1),Lt>45&&ue>.55&&(ue*=.8,Lt=0,Kt())),Ie(z),a.render(A,c),Xi=Xt.v===0&&Xt.vt===0&&!P&&Math.abs(Xt.ex-Xt.exT)<.002&&Math.abs(Xt.tilt-Xt.tiltT)<.01?Xi+1:0,Xi>90){pn=!1;return}requestAnimationFrame(_e)}function we(){Xi=0,!(!kr||pn||!Kn||document.hidden||Ki)&&(pn=!0,Ps=performance.now(),requestAnimationFrame(_e))}return De.addEventListener("change",()=>{pn||we()}),new IntersectionObserver(y=>{Kn=y[0].isIntersecting,Kn?we():pn=!1}).observe(n),document.addEventListener("visibilitychange",()=>document.hidden?pn=!1:we()),new ResizeObserver(()=>{Kt(),pn||a.render(A,c)}).observe(n),a.domElement.addEventListener("webglcontextlost",y=>{y.preventDefault(),Ki=!0,pn=!1,i.classList.remove("ready")}),Kt(),V("bici",!0),Xt.v=Xt.vt,Ie(.016),a.render(A,c),i.classList.add("ready"),kr=!0,we(),{st:Xt,goto:V,cam:c,ctl:De,step:Ie,render:()=>a.render(A,c),stop:()=>{pn=!1,Ki=!0},info:a.info}}return nu(Nm);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
