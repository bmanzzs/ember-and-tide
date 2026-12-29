(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const aa="174",Gl=0,za=1,Vl=2,Xo=1,qo=2,pi=3,zi=0,Dt=1,it=2,xi=0,pn=1,ot=2,Ia=3,Da=4,Wl=5,Xi=100,Xl=101,ql=102,Zl=103,Yl=104,$l=200,jl=201,Kl=202,Jl=203,vr=204,_r=205,Ql=206,ec=207,tc=208,ic=209,nc=210,sc=211,rc=212,ac=213,oc=214,yr=0,Mr=1,br=2,xn=3,Sr=4,wr=5,Tr=6,Er=7,Zo=0,lc=1,cc=2,Pi=0,Yo=1,$o=2,jo=3,oa=4,Ko=5,Jo=6,Qo=7,el=300,vn=301,_n=302,Ar=303,Cr=304,ks=306,On=1e3,Zi=1001,Rr=1002,ei=1003,hc=1004,jn=1005,si=1006,Gs=1007,Yi=1008,yi=1009,tl=1010,il=1011,Hn=1012,la=1013,$i=1014,mi=1015,vi=1016,ca=1017,ha=1018,yn=1020,nl=35902,sl=1021,rl=1022,Qt=1023,al=1024,ol=1025,mn=1026,Mn=1027,ll=1028,da=1029,cl=1030,ua=1031,fa=1033,Ms=33776,bs=33777,Ss=33778,ws=33779,Pr=35840,zr=35841,Ir=35842,Dr=35843,Lr=36196,Ur=37492,kr=37496,Nr=37808,Fr=37809,Br=37810,Or=37811,Hr=37812,Gr=37813,Vr=37814,Wr=37815,Xr=37816,qr=37817,Zr=37818,Yr=37819,$r=37820,jr=37821,Ts=36492,Kr=36494,Jr=36495,hl=36283,Qr=36284,ea=36285,ta=36286,dc=3200,uc=3201,dl=0,fc=1,Ri="",Ot="srgb",bn="srgb-linear",Ps="linear",Qe="srgb",Ki=7680,La=519,pc=512,mc=513,gc=514,ul=515,xc=516,vc=517,_c=518,yc=519,Ua=35044,ka="300 es",gi=2e3,zs=2001;class Tn{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const Ct=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Na=1234567;const Fn=Math.PI/180,Gn=180/Math.PI;function En(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ct[n&255]+Ct[n>>8&255]+Ct[n>>16&255]+Ct[n>>24&255]+"-"+Ct[e&255]+Ct[e>>8&255]+"-"+Ct[e>>16&15|64]+Ct[e>>24&255]+"-"+Ct[t&63|128]+Ct[t>>8&255]+"-"+Ct[t>>16&255]+Ct[t>>24&255]+Ct[i&255]+Ct[i>>8&255]+Ct[i>>16&255]+Ct[i>>24&255]).toLowerCase()}function Fe(n,e,t){return Math.max(e,Math.min(t,n))}function pa(n,e){return(n%e+e)%e}function Mc(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function bc(n,e,t){return n!==e?(t-n)/(e-n):0}function Bn(n,e,t){return(1-t)*n+t*e}function Sc(n,e,t,i){return Bn(n,e,1-Math.exp(-t*i))}function wc(n,e=1){return e-Math.abs(pa(n,e*2)-e)}function Tc(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Ec(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Ac(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Cc(n,e){return n+Math.random()*(e-n)}function Rc(n){return n*(.5-Math.random())}function Pc(n){n!==void 0&&(Na=n);let e=Na+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function zc(n){return n*Fn}function Ic(n){return n*Gn}function Dc(n){return(n&n-1)===0&&n!==0}function Lc(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Uc(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function kc(n,e,t,i,s){const r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),u=a((e+i)/2),h=r((e-i)/2),d=a((e-i)/2),p=r((i-e)/2),x=a((i-e)/2);switch(s){case"XYX":n.set(o*u,l*h,l*d,o*c);break;case"YZY":n.set(l*d,o*u,l*h,o*c);break;case"ZXZ":n.set(l*h,l*d,o*u,o*c);break;case"XZX":n.set(o*u,l*x,l*p,o*c);break;case"YXY":n.set(l*p,o*u,l*x,o*c);break;case"ZYZ":n.set(l*x,l*p,o*u,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function un(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function zt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Fa={DEG2RAD:Fn,RAD2DEG:Gn,generateUUID:En,clamp:Fe,euclideanModulo:pa,mapLinear:Mc,inverseLerp:bc,lerp:Bn,damp:Sc,pingpong:wc,smoothstep:Tc,smootherstep:Ec,randInt:Ac,randFloat:Cc,randFloatSpread:Rc,seededRandom:Pc,degToRad:zc,radToDeg:Ic,isPowerOfTwo:Dc,ceilPowerOfTwo:Lc,floorPowerOfTwo:Uc,setQuaternionFromProperEuler:kc,normalize:zt,denormalize:un};class Te{constructor(e=0,t=0){Te.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Fe(this.x,e.x,t.x),this.y=Fe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Fe(this.x,e,t),this.y=Fe(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Fe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Fe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Le{constructor(e,t,i,s,r,a,o,l,c){Le.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){const u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],h=i[7],d=i[2],p=i[5],x=i[8],g=s[0],m=s[3],f=s[6],b=s[1],S=s[4],v=s[7],C=s[2],E=s[5],A=s[8];return r[0]=a*g+o*b+l*C,r[3]=a*m+o*S+l*E,r[6]=a*f+o*v+l*A,r[1]=c*g+u*b+h*C,r[4]=c*m+u*S+h*E,r[7]=c*f+u*v+h*A,r[2]=d*g+p*b+x*C,r[5]=d*m+p*S+x*E,r[8]=d*f+p*v+x*A,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-i*r*u+i*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,d=o*l-u*r,p=c*r-a*l,x=t*h+i*d+s*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/x;return e[0]=h*g,e[1]=(s*c-u*i)*g,e[2]=(o*i-s*a)*g,e[3]=d*g,e[4]=(u*t-s*l)*g,e[5]=(s*r-o*t)*g,e[6]=p*g,e[7]=(i*l-c*t)*g,e[8]=(a*t-i*r)*g,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Vs.makeScale(e,t)),this}rotate(e){return this.premultiply(Vs.makeRotation(-e)),this}translate(e,t){return this.premultiply(Vs.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Vs=new Le;function fl(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Is(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Nc(){const n=Is("canvas");return n.style.display="block",n}const Ba={};function Vi(n){n in Ba||(Ba[n]=!0,console.warn(n))}function Fc(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function Bc(n){const e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Oc(n){const e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Oa=new Le().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ha=new Le().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Hc(){const n={enabled:!0,workingColorSpace:bn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Qe&&(s.r=_i(s.r),s.g=_i(s.g),s.b=_i(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Qe&&(s.r=gn(s.r),s.g=gn(s.g),s.b=gn(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ri?Ps:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[bn]:{primaries:e,whitePoint:i,transfer:Ps,toXYZ:Oa,fromXYZ:Ha,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ot},outputColorSpaceConfig:{drawingBufferColorSpace:Ot}},[Ot]:{primaries:e,whitePoint:i,transfer:Qe,toXYZ:Oa,fromXYZ:Ha,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ot}}}),n}const qe=Hc();function _i(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function gn(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Ji;class Gc{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ji===void 0&&(Ji=Is("canvas")),Ji.width=e.width,Ji.height=e.height;const i=Ji.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Ji}return t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Is("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=_i(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(_i(t[i]/255)*255):t[i]=_i(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Vc=0;class ma{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Vc++}),this.uuid=En(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ws(s[a].image)):r.push(Ws(s[a]))}else r=Ws(s);i.url=r}return t||(e.images[this.uuid]=i),i}}function Ws(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Gc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Wc=0;class Lt extends Tn{constructor(e=Lt.DEFAULT_IMAGE,t=Lt.DEFAULT_MAPPING,i=Zi,s=Zi,r=si,a=Yi,o=Qt,l=yi,c=Lt.DEFAULT_ANISOTROPY,u=Ri){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wc++}),this.uuid=En(),this.name="",this.source=new ma(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Te(0,0),this.repeat=new Te(1,1),this.center=new Te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Le,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==el)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case On:e.x=e.x-Math.floor(e.x);break;case Zi:e.x=e.x<0?0:1;break;case Rr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case On:e.y=e.y-Math.floor(e.y);break;case Zi:e.y=e.y<0?0:1;break;case Rr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Lt.DEFAULT_IMAGE=null;Lt.DEFAULT_MAPPING=el;Lt.DEFAULT_ANISOTROPY=1;class tt{constructor(e=0,t=0,i=0,s=1){tt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r;const l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],p=l[5],x=l[9],g=l[2],m=l[6],f=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-g)<.01&&Math.abs(x-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+g)<.1&&Math.abs(x+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const S=(c+1)/2,v=(p+1)/2,C=(f+1)/2,E=(u+d)/4,A=(h+g)/4,R=(x+m)/4;return S>v&&S>C?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=E/i,r=A/i):v>C?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=E/s,r=R/s):C<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),i=A/r,s=R/r),this.set(i,s,r,t),this}let b=Math.sqrt((m-x)*(m-x)+(h-g)*(h-g)+(d-u)*(d-u));return Math.abs(b)<.001&&(b=1),this.x=(m-x)/b,this.y=(h-g)/b,this.z=(d-u)/b,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Fe(this.x,e.x,t.x),this.y=Fe(this.y,e.y,t.y),this.z=Fe(this.z,e.z,t.z),this.w=Fe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Fe(this.x,e,t),this.y=Fe(this.y,e,t),this.z=Fe(this.z,e,t),this.w=Fe(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Fe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Xc extends Tn{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new tt(0,0,e,t),this.scissorTest=!1,this.viewport=new tt(0,0,e,t);const s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:si,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const r=new Lt(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new ma(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ti extends Xc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class pl extends Lt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=ei,this.minFilter=ei,this.wrapR=Zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class qc extends Lt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=ei,this.minFilter=ei,this.wrapR=Zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Wn{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],u=i[s+2],h=i[s+3];const d=r[a+0],p=r[a+1],x=r[a+2],g=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(o===1){e[t+0]=d,e[t+1]=p,e[t+2]=x,e[t+3]=g;return}if(h!==g||l!==d||c!==p||u!==x){let m=1-o;const f=l*d+c*p+u*x+h*g,b=f>=0?1:-1,S=1-f*f;if(S>Number.EPSILON){const C=Math.sqrt(S),E=Math.atan2(C,f*b);m=Math.sin(m*E)/C,o=Math.sin(o*E)/C}const v=o*b;if(l=l*m+d*v,c=c*m+p*v,u=u*m+x*v,h=h*m+g*v,m===1-o){const C=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=C,c*=C,u*=C,h*=C}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,a){const o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],h=r[a],d=r[a+1],p=r[a+2],x=r[a+3];return e[t]=o*x+u*h+l*p-c*d,e[t+1]=l*x+u*d+c*h-o*p,e[t+2]=c*x+u*p+o*d-l*h,e[t+3]=u*x-o*h-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),h=o(r/2),d=l(i/2),p=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=d*u*h+c*p*x,this._y=c*p*h-d*u*x,this._z=c*u*x+d*p*h,this._w=c*u*h-d*p*x;break;case"YXZ":this._x=d*u*h+c*p*x,this._y=c*p*h-d*u*x,this._z=c*u*x-d*p*h,this._w=c*u*h+d*p*x;break;case"ZXY":this._x=d*u*h-c*p*x,this._y=c*p*h+d*u*x,this._z=c*u*x+d*p*h,this._w=c*u*h-d*p*x;break;case"ZYX":this._x=d*u*h-c*p*x,this._y=c*p*h+d*u*x,this._z=c*u*x-d*p*h,this._w=c*u*h+d*p*x;break;case"YZX":this._x=d*u*h+c*p*x,this._y=c*p*h+d*u*x,this._z=c*u*x-d*p*h,this._w=c*u*h-d*p*x;break;case"XZY":this._x=d*u*h-c*p*x,this._y=c*p*h-d*u*x,this._z=c*u*x+d*p*h,this._w=c*u*h+d*p*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=i+o+h;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(i>o&&i>h){const p=2*Math.sqrt(1+i-o-h);this._w=(u-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>h){const p=2*Math.sqrt(1+o-i-h);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+u)/p}else{const p=2*Math.sqrt(1+h-i-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Fe(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-s*o,this._w=a*u-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,s=this._y,r=this._z,a=this._w;let o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const p=1-t;return this._w=p*a+t*this._w,this._x=p*i+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,o),h=Math.sin((1-t)*u)/c,d=Math.sin(t*u)/c;return this._w=a*h+this._w*d,this._x=i*h+this._x*d,this._y=s*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(e=0,t=0,i=0){I.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ga.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ga.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),u=2*(o*t-r*s),h=2*(r*i-a*t);return this.x=t+l*c+a*h-o*u,this.y=i+l*u+o*c-r*h,this.z=s+l*h+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Fe(this.x,e.x,t.x),this.y=Fe(this.y,e.y,t.y),this.z=Fe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Fe(this.x,e,t),this.y=Fe(this.y,e,t),this.z=Fe(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Fe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Xs.copy(this).projectOnVector(e),this.sub(Xs)}reflect(e){return this.sub(Xs.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Fe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Xs=new I,Ga=new Wn;class Xn{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint($t.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint($t.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=$t.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,$t):$t.fromBufferAttribute(r,a),$t.applyMatrix4(e.matrixWorld),this.expandByPoint($t);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Kn.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Kn.copy(i.boundingBox)),Kn.applyMatrix4(e.matrixWorld),this.union(Kn)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,$t),$t.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(In),Jn.subVectors(this.max,In),Qi.subVectors(e.a,In),en.subVectors(e.b,In),tn.subVectors(e.c,In),Mi.subVectors(en,Qi),bi.subVectors(tn,en),ki.subVectors(Qi,tn);let t=[0,-Mi.z,Mi.y,0,-bi.z,bi.y,0,-ki.z,ki.y,Mi.z,0,-Mi.x,bi.z,0,-bi.x,ki.z,0,-ki.x,-Mi.y,Mi.x,0,-bi.y,bi.x,0,-ki.y,ki.x,0];return!qs(t,Qi,en,tn,Jn)||(t=[1,0,0,0,1,0,0,0,1],!qs(t,Qi,en,tn,Jn))?!1:(Qn.crossVectors(Mi,bi),t=[Qn.x,Qn.y,Qn.z],qs(t,Qi,en,tn,Jn))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,$t).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize($t).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(li),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const li=[new I,new I,new I,new I,new I,new I,new I,new I],$t=new I,Kn=new Xn,Qi=new I,en=new I,tn=new I,Mi=new I,bi=new I,ki=new I,In=new I,Jn=new I,Qn=new I,Ni=new I;function qs(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Ni.fromArray(n,r);const o=s.x*Math.abs(Ni.x)+s.y*Math.abs(Ni.y)+s.z*Math.abs(Ni.z),l=e.dot(Ni),c=t.dot(Ni),u=i.dot(Ni);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const Zc=new Xn,Dn=new I,Zs=new I;class Ns{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Zc.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Dn.subVectors(e,this.center);const t=Dn.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Dn,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Zs.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Dn.copy(e.center).add(Zs)),this.expandByPoint(Dn.copy(e.center).sub(Zs))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const ci=new I,Ys=new I,es=new I,Si=new I,$s=new I,ts=new I,js=new I;class ga{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ci)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ci.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ci.copy(this.origin).addScaledVector(this.direction,t),ci.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Ys.copy(e).add(t).multiplyScalar(.5),es.copy(t).sub(e).normalize(),Si.copy(this.origin).sub(Ys);const r=e.distanceTo(t)*.5,a=-this.direction.dot(es),o=Si.dot(this.direction),l=-Si.dot(es),c=Si.lengthSq(),u=Math.abs(1-a*a);let h,d,p,x;if(u>0)if(h=a*l-o,d=a*o-l,x=r*u,h>=0)if(d>=-x)if(d<=x){const g=1/u;h*=g,d*=g,p=h*(h+a*d+2*o)+d*(a*h+d+2*l)+c}else d=r,h=Math.max(0,-(a*d+o)),p=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(a*d+o)),p=-h*h+d*(d+2*l)+c;else d<=-x?(h=Math.max(0,-(-a*r+o)),d=h>0?-r:Math.min(Math.max(-r,-l),r),p=-h*h+d*(d+2*l)+c):d<=x?(h=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(h=Math.max(0,-(a*r+o)),d=h>0?r:Math.min(Math.max(-r,-l),r),p=-h*h+d*(d+2*l)+c);else d=a>0?-r:r,h=Math.max(0,-(a*d+o)),p=-h*h+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Ys).addScaledVector(es,d),p}intersectSphere(e,t){ci.subVectors(e.center,this.origin);const i=ci.dot(this.direction),s=ci.dot(ci)-i*i,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,ci)!==null}intersectTriangle(e,t,i,s,r){$s.subVectors(t,e),ts.subVectors(i,e),js.crossVectors($s,ts);let a=this.direction.dot(js),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Si.subVectors(this.origin,e);const l=o*this.direction.dot(ts.crossVectors(Si,ts));if(l<0)return null;const c=o*this.direction.dot($s.cross(Si));if(c<0||l+c>a)return null;const u=-o*Si.dot(js);return u<0?null:this.at(u/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class lt{constructor(e,t,i,s,r,a,o,l,c,u,h,d,p,x,g,m){lt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,u,h,d,p,x,g,m)}set(e,t,i,s,r,a,o,l,c,u,h,d,p,x,g,m){const f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=u,f[10]=h,f[14]=d,f[3]=p,f[7]=x,f[11]=g,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new lt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,s=1/nn.setFromMatrixColumn(e,0).length(),r=1/nn.setFromMatrixColumn(e,1).length(),a=1/nn.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){const d=a*u,p=a*h,x=o*u,g=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=p+x*c,t[5]=d-g*c,t[9]=-o*l,t[2]=g-d*c,t[6]=x+p*c,t[10]=a*l}else if(e.order==="YXZ"){const d=l*u,p=l*h,x=c*u,g=c*h;t[0]=d+g*o,t[4]=x*o-p,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=p*o-x,t[6]=g+d*o,t[10]=a*l}else if(e.order==="ZXY"){const d=l*u,p=l*h,x=c*u,g=c*h;t[0]=d-g*o,t[4]=-a*h,t[8]=x+p*o,t[1]=p+x*o,t[5]=a*u,t[9]=g-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const d=a*u,p=a*h,x=o*u,g=o*h;t[0]=l*u,t[4]=x*c-p,t[8]=d*c+g,t[1]=l*h,t[5]=g*c+d,t[9]=p*c-x,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const d=a*l,p=a*c,x=o*l,g=o*c;t[0]=l*u,t[4]=g-d*h,t[8]=x*h+p,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=p*h+x,t[10]=d-g*h}else if(e.order==="XZY"){const d=a*l,p=a*c,x=o*l,g=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+g,t[5]=a*u,t[9]=p*h-x,t[2]=x*h-p,t[6]=o*u,t[10]=g*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Yc,e,$c)}lookAt(e,t,i){const s=this.elements;return Ft.subVectors(e,t),Ft.lengthSq()===0&&(Ft.z=1),Ft.normalize(),wi.crossVectors(i,Ft),wi.lengthSq()===0&&(Math.abs(i.z)===1?Ft.x+=1e-4:Ft.z+=1e-4,Ft.normalize(),wi.crossVectors(i,Ft)),wi.normalize(),is.crossVectors(Ft,wi),s[0]=wi.x,s[4]=is.x,s[8]=Ft.x,s[1]=wi.y,s[5]=is.y,s[9]=Ft.y,s[2]=wi.z,s[6]=is.z,s[10]=Ft.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],h=i[5],d=i[9],p=i[13],x=i[2],g=i[6],m=i[10],f=i[14],b=i[3],S=i[7],v=i[11],C=i[15],E=s[0],A=s[4],R=s[8],w=s[12],y=s[1],P=s[5],B=s[9],O=s[13],X=s[2],Y=s[6],W=s[10],K=s[14],G=s[3],ne=s[7],he=s[11],ve=s[15];return r[0]=a*E+o*y+l*X+c*G,r[4]=a*A+o*P+l*Y+c*ne,r[8]=a*R+o*B+l*W+c*he,r[12]=a*w+o*O+l*K+c*ve,r[1]=u*E+h*y+d*X+p*G,r[5]=u*A+h*P+d*Y+p*ne,r[9]=u*R+h*B+d*W+p*he,r[13]=u*w+h*O+d*K+p*ve,r[2]=x*E+g*y+m*X+f*G,r[6]=x*A+g*P+m*Y+f*ne,r[10]=x*R+g*B+m*W+f*he,r[14]=x*w+g*O+m*K+f*ve,r[3]=b*E+S*y+v*X+C*G,r[7]=b*A+S*P+v*Y+C*ne,r[11]=b*R+S*B+v*W+C*he,r[15]=b*w+S*O+v*K+C*ve,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],p=e[14],x=e[3],g=e[7],m=e[11],f=e[15];return x*(+r*l*h-s*c*h-r*o*d+i*c*d+s*o*p-i*l*p)+g*(+t*l*p-t*c*d+r*a*d-s*a*p+s*c*u-r*l*u)+m*(+t*c*h-t*o*p-r*a*h+i*a*p+r*o*u-i*c*u)+f*(-s*o*u-t*l*h+t*o*d+s*a*h-i*a*d+i*l*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],p=e[11],x=e[12],g=e[13],m=e[14],f=e[15],b=h*m*c-g*d*c+g*l*p-o*m*p-h*l*f+o*d*f,S=x*d*c-u*m*c-x*l*p+a*m*p+u*l*f-a*d*f,v=u*g*c-x*h*c+x*o*p-a*g*p-u*o*f+a*h*f,C=x*h*l-u*g*l-x*o*d+a*g*d+u*o*m-a*h*m,E=t*b+i*S+s*v+r*C;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/E;return e[0]=b*A,e[1]=(g*d*r-h*m*r-g*s*p+i*m*p+h*s*f-i*d*f)*A,e[2]=(o*m*r-g*l*r+g*s*c-i*m*c-o*s*f+i*l*f)*A,e[3]=(h*l*r-o*d*r-h*s*c+i*d*c+o*s*p-i*l*p)*A,e[4]=S*A,e[5]=(u*m*r-x*d*r+x*s*p-t*m*p-u*s*f+t*d*f)*A,e[6]=(x*l*r-a*m*r-x*s*c+t*m*c+a*s*f-t*l*f)*A,e[7]=(a*d*r-u*l*r+u*s*c-t*d*c-a*s*p+t*l*p)*A,e[8]=v*A,e[9]=(x*h*r-u*g*r-x*i*p+t*g*p+u*i*f-t*h*f)*A,e[10]=(a*g*r-x*o*r+x*i*c-t*g*c-a*i*f+t*o*f)*A,e[11]=(u*o*r-a*h*r-u*i*c+t*h*c+a*i*p-t*o*p)*A,e[12]=C*A,e[13]=(u*g*s-x*h*s+x*i*d-t*g*d-u*i*m+t*h*m)*A,e[14]=(x*o*s-a*g*s-x*i*l+t*g*l+a*i*m-t*o*m)*A,e[15]=(a*h*s-u*o*s+u*i*l-t*h*l-a*i*d+t*o*d)*A,this}scale(e){const t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,h=o+o,d=r*c,p=r*u,x=r*h,g=a*u,m=a*h,f=o*h,b=l*c,S=l*u,v=l*h,C=i.x,E=i.y,A=i.z;return s[0]=(1-(g+f))*C,s[1]=(p+v)*C,s[2]=(x-S)*C,s[3]=0,s[4]=(p-v)*E,s[5]=(1-(d+f))*E,s[6]=(m+b)*E,s[7]=0,s[8]=(x+S)*A,s[9]=(m-b)*A,s[10]=(1-(d+g))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;let r=nn.set(s[0],s[1],s[2]).length();const a=nn.set(s[4],s[5],s[6]).length(),o=nn.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],jt.copy(this);const c=1/r,u=1/a,h=1/o;return jt.elements[0]*=c,jt.elements[1]*=c,jt.elements[2]*=c,jt.elements[4]*=u,jt.elements[5]*=u,jt.elements[6]*=u,jt.elements[8]*=h,jt.elements[9]*=h,jt.elements[10]*=h,t.setFromRotationMatrix(jt),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,s,r,a,o=gi){const l=this.elements,c=2*r/(t-e),u=2*r/(i-s),h=(t+e)/(t-e),d=(i+s)/(i-s);let p,x;if(o===gi)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===zs)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=gi){const l=this.elements,c=1/(t-e),u=1/(i-s),h=1/(a-r),d=(t+e)*c,p=(i+s)*u;let x,g;if(o===gi)x=(a+r)*h,g=-2*h;else if(o===zs)x=r*h,g=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=g,l[14]=-x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const nn=new I,jt=new lt,Yc=new I(0,0,0),$c=new I(1,1,1),wi=new I,is=new I,Ft=new I,Va=new lt,Wa=new Wn;class ai{constructor(e=0,t=0,i=0,s=ai.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Fe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Fe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Fe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Fe(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Fe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Fe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Va.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Va,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Wa.setFromEuler(this),this.setFromQuaternion(Wa,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ai.DEFAULT_ORDER="XYZ";class xa{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let jc=0;const Xa=new I,sn=new Wn,hi=new lt,ns=new I,Ln=new I,Kc=new I,Jc=new Wn,qa=new I(1,0,0),Za=new I(0,1,0),Ya=new I(0,0,1),$a={type:"added"},Qc={type:"removed"},rn={type:"childadded",child:null},Ks={type:"childremoved",child:null};class St extends Tn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:jc++}),this.uuid=En(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=St.DEFAULT_UP.clone();const e=new I,t=new ai,i=new Wn,s=new I(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new lt},normalMatrix:{value:new Le}}),this.matrix=new lt,this.matrixWorld=new lt,this.matrixAutoUpdate=St.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=St.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new xa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return sn.setFromAxisAngle(e,t),this.quaternion.multiply(sn),this}rotateOnWorldAxis(e,t){return sn.setFromAxisAngle(e,t),this.quaternion.premultiply(sn),this}rotateX(e){return this.rotateOnAxis(qa,e)}rotateY(e){return this.rotateOnAxis(Za,e)}rotateZ(e){return this.rotateOnAxis(Ya,e)}translateOnAxis(e,t){return Xa.copy(e).applyQuaternion(this.quaternion),this.position.add(Xa.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(qa,e)}translateY(e){return this.translateOnAxis(Za,e)}translateZ(e){return this.translateOnAxis(Ya,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(hi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ns.copy(e):ns.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Ln.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hi.lookAt(Ln,ns,this.up):hi.lookAt(ns,Ln,this.up),this.quaternion.setFromRotationMatrix(hi),s&&(hi.extractRotation(s.matrixWorld),sn.setFromRotationMatrix(hi),this.quaternion.premultiply(sn.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent($a),rn.child=e,this.dispatchEvent(rn),rn.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Qc),Ks.child=e,this.dispatchEvent(Ks),Ks.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),hi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),hi.multiply(e.parent.matrixWorld)),e.applyMatrix4(hi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent($a),rn.child=e,this.dispatchEvent(rn),rn.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ln,e,Kc),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ln,Jc,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),d=a(e.skeletons),p=a(e.animations),x=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),x.length>0&&(i.nodes=x)}return i.object=s,i;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}}St.DEFAULT_UP=new I(0,1,0);St.DEFAULT_MATRIX_AUTO_UPDATE=!0;St.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Kt=new I,di=new I,Js=new I,ui=new I,an=new I,on=new I,ja=new I,Qs=new I,er=new I,tr=new I,ir=new tt,nr=new tt,sr=new tt;class Jt{constructor(e=new I,t=new I,i=new I){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Kt.subVectors(e,t),s.cross(Kt);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Kt.subVectors(s,t),di.subVectors(i,t),Js.subVectors(e,t);const a=Kt.dot(Kt),o=Kt.dot(di),l=Kt.dot(Js),c=di.dot(di),u=di.dot(Js),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;const d=1/h,p=(c*l-o*u)*d,x=(a*u-o*l)*d;return r.set(1-p-x,x,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,ui)===null?!1:ui.x>=0&&ui.y>=0&&ui.x+ui.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,ui)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ui.x),l.addScaledVector(a,ui.y),l.addScaledVector(o,ui.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return ir.setScalar(0),nr.setScalar(0),sr.setScalar(0),ir.fromBufferAttribute(e,t),nr.fromBufferAttribute(e,i),sr.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(ir,r.x),a.addScaledVector(nr,r.y),a.addScaledVector(sr,r.z),a}static isFrontFacing(e,t,i,s){return Kt.subVectors(i,t),di.subVectors(e,t),Kt.cross(di).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Kt.subVectors(this.c,this.b),di.subVectors(this.a,this.b),Kt.cross(di).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Jt.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Jt.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return Jt.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return Jt.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Jt.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,r=this.c;let a,o;an.subVectors(s,i),on.subVectors(r,i),Qs.subVectors(e,i);const l=an.dot(Qs),c=on.dot(Qs);if(l<=0&&c<=0)return t.copy(i);er.subVectors(e,s);const u=an.dot(er),h=on.dot(er);if(u>=0&&h<=u)return t.copy(s);const d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(i).addScaledVector(an,a);tr.subVectors(e,r);const p=an.dot(tr),x=on.dot(tr);if(x>=0&&p<=x)return t.copy(r);const g=p*c-l*x;if(g<=0&&c>=0&&x<=0)return o=c/(c-x),t.copy(i).addScaledVector(on,o);const m=u*x-p*h;if(m<=0&&h-u>=0&&p-x>=0)return ja.subVectors(r,s),o=(h-u)/(h-u+(p-x)),t.copy(s).addScaledVector(ja,o);const f=1/(m+g+d);return a=g*f,o=d*f,t.copy(i).addScaledVector(an,a).addScaledVector(on,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const ml={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ti={h:0,s:0,l:0},ss={h:0,s:0,l:0};function rr(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class ye{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ot){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,qe.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=qe.workingColorSpace){return this.r=e,this.g=t,this.b=i,qe.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=qe.workingColorSpace){if(e=pa(e,1),t=Fe(t,0,1),i=Fe(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=rr(a,r,e+1/3),this.g=rr(a,r,e),this.b=rr(a,r,e-1/3)}return qe.toWorkingColorSpace(this,s),this}setStyle(e,t=Ot){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ot){const i=ml[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=_i(e.r),this.g=_i(e.g),this.b=_i(e.b),this}copyLinearToSRGB(e){return this.r=gn(e.r),this.g=gn(e.g),this.b=gn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ot){return qe.fromWorkingColorSpace(Rt.copy(this),e),Math.round(Fe(Rt.r*255,0,255))*65536+Math.round(Fe(Rt.g*255,0,255))*256+Math.round(Fe(Rt.b*255,0,255))}getHexString(e=Ot){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=qe.workingColorSpace){qe.fromWorkingColorSpace(Rt.copy(this),t);const i=Rt.r,s=Rt.g,r=Rt.b,a=Math.max(i,s,r),o=Math.min(i,s,r);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=qe.workingColorSpace){return qe.fromWorkingColorSpace(Rt.copy(this),t),e.r=Rt.r,e.g=Rt.g,e.b=Rt.b,e}getStyle(e=Ot){qe.fromWorkingColorSpace(Rt.copy(this),e);const t=Rt.r,i=Rt.g,s=Rt.b;return e!==Ot?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Ti),this.setHSL(Ti.h+e,Ti.s+t,Ti.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ti),e.getHSL(ss);const i=Bn(Ti.h,ss.h,t),s=Bn(Ti.s,ss.s,t),r=Bn(Ti.l,ss.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Rt=new ye;ye.NAMES=ml;let eh=0;class An extends Tn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:eh++}),this.uuid=En(),this.name="",this.type="Material",this.blending=pn,this.side=zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=vr,this.blendDst=_r,this.blendEquation=Xi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ye(0,0,0),this.blendAlpha=0,this.depthFunc=xn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=La,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ki,this.stencilZFail=Ki,this.stencilZPass=Ki,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==pn&&(i.blending=this.blending),this.side!==zi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==vr&&(i.blendSrc=this.blendSrc),this.blendDst!==_r&&(i.blendDst=this.blendDst),this.blendEquation!==Xi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==xn&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==La&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ki&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ki&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ki&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class $e extends An{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.combine=Zo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const xt=new I,rs=new Te;let th=0;class kt{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:th++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Ua,this.updateRanges=[],this.gpuType=mi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)rs.fromBufferAttribute(this,t),rs.applyMatrix3(e),this.setXY(t,rs.x,rs.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)xt.fromBufferAttribute(this,t),xt.applyMatrix3(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)xt.fromBufferAttribute(this,t),xt.applyMatrix4(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)xt.fromBufferAttribute(this,t),xt.applyNormalMatrix(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)xt.fromBufferAttribute(this,t),xt.transformDirection(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=un(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=zt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=un(t,this.array)),t}setX(e,t){return this.normalized&&(t=zt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=un(t,this.array)),t}setY(e,t){return this.normalized&&(t=zt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=un(t,this.array)),t}setZ(e,t){return this.normalized&&(t=zt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=un(t,this.array)),t}setW(e,t){return this.normalized&&(t=zt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=zt(t,this.array),i=zt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=zt(t,this.array),i=zt(i,this.array),s=zt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=zt(t,this.array),i=zt(i,this.array),s=zt(s,this.array),r=zt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ua&&(e.usage=this.usage),e}}class gl extends kt{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class xl extends kt{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class st extends kt{constructor(e,t,i){super(new Float32Array(e),t,i)}}let ih=0;const qt=new lt,ar=new St,ln=new I,Bt=new Xn,Un=new Xn,Mt=new I;class Et extends Tn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ih++}),this.uuid=En(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(fl(e)?xl:gl)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Le().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return qt.makeRotationFromQuaternion(e),this.applyMatrix4(qt),this}rotateX(e){return qt.makeRotationX(e),this.applyMatrix4(qt),this}rotateY(e){return qt.makeRotationY(e),this.applyMatrix4(qt),this}rotateZ(e){return qt.makeRotationZ(e),this.applyMatrix4(qt),this}translate(e,t,i){return qt.makeTranslation(e,t,i),this.applyMatrix4(qt),this}scale(e,t,i){return qt.makeScale(e,t,i),this.applyMatrix4(qt),this}lookAt(e){return ar.lookAt(e),ar.updateMatrix(),this.applyMatrix4(ar.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ln).negate(),this.translate(ln.x,ln.y,ln.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new st(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const r=t[i];Bt.setFromBufferAttribute(r),this.morphTargetsRelative?(Mt.addVectors(this.boundingBox.min,Bt.min),this.boundingBox.expandByPoint(Mt),Mt.addVectors(this.boundingBox.max,Bt.max),this.boundingBox.expandByPoint(Mt)):(this.boundingBox.expandByPoint(Bt.min),this.boundingBox.expandByPoint(Bt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ns);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){const i=this.boundingSphere.center;if(Bt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];Un.setFromBufferAttribute(o),this.morphTargetsRelative?(Mt.addVectors(Bt.min,Un.min),Bt.expandByPoint(Mt),Mt.addVectors(Bt.max,Un.max),Bt.expandByPoint(Mt)):(Bt.expandByPoint(Un.min),Bt.expandByPoint(Un.max))}Bt.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Mt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Mt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Mt.fromBufferAttribute(o,c),l&&(ln.fromBufferAttribute(e,c),Mt.add(ln)),s=Math.max(s,i.distanceToSquared(Mt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new kt(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let R=0;R<i.count;R++)o[R]=new I,l[R]=new I;const c=new I,u=new I,h=new I,d=new Te,p=new Te,x=new Te,g=new I,m=new I;function f(R,w,y){c.fromBufferAttribute(i,R),u.fromBufferAttribute(i,w),h.fromBufferAttribute(i,y),d.fromBufferAttribute(r,R),p.fromBufferAttribute(r,w),x.fromBufferAttribute(r,y),u.sub(c),h.sub(c),p.sub(d),x.sub(d);const P=1/(p.x*x.y-x.x*p.y);isFinite(P)&&(g.copy(u).multiplyScalar(x.y).addScaledVector(h,-p.y).multiplyScalar(P),m.copy(h).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(P),o[R].add(g),o[w].add(g),o[y].add(g),l[R].add(m),l[w].add(m),l[y].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let R=0,w=b.length;R<w;++R){const y=b[R],P=y.start,B=y.count;for(let O=P,X=P+B;O<X;O+=3)f(e.getX(O+0),e.getX(O+1),e.getX(O+2))}const S=new I,v=new I,C=new I,E=new I;function A(R){C.fromBufferAttribute(s,R),E.copy(C);const w=o[R];S.copy(w),S.sub(C.multiplyScalar(C.dot(w))).normalize(),v.crossVectors(E,w);const P=v.dot(l[R])<0?-1:1;a.setXYZW(R,S.x,S.y,S.z,P)}for(let R=0,w=b.length;R<w;++R){const y=b[R],P=y.start,B=y.count;for(let O=P,X=P+B;O<X;O+=3)A(e.getX(O+0)),A(e.getX(O+1)),A(e.getX(O+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new kt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);const s=new I,r=new I,a=new I,o=new I,l=new I,c=new I,u=new I,h=new I;if(e)for(let d=0,p=e.count;d<p;d+=3){const x=e.getX(d+0),g=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,g),a.fromBufferAttribute(t,m),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(i,x),l.fromBufferAttribute(i,g),c.fromBufferAttribute(i,m),o.add(u),l.add(u),c.add(u),i.setXYZ(x,o.x,o.y,o.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Mt.fromBufferAttribute(e,t),Mt.normalize(),e.setXYZ(t,Mt.x,Mt.y,Mt.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,h=o.normalized,d=new c.constructor(l.length*u);let p=0,x=0;for(let g=0,m=l.length;g<m;g++){o.isInterleavedBufferAttribute?p=l[g]*o.data.stride+o.offset:p=l[g]*u;for(let f=0;f<u;f++)d[x++]=c[p++]}return new kt(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Et,i=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,i);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){const d=c[u],p=e(d,i);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){const p=c[h];u.push(p.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(t));const s=e.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(t))}const r=e.morphAttributes;for(const c in r){const u=[],h=r[c];for(let d=0,p=h.length;d<p;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,u=a.length;c<u;c++){const h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ka=new lt,Fi=new ga,as=new Ns,Ja=new I,os=new I,ls=new I,cs=new I,or=new I,hs=new I,Qa=new I,ds=new I;class k extends St{constructor(e=new Et,t=new $e){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){hs.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=o[l],h=r[l];u!==0&&(or.fromBufferAttribute(h,e),a?hs.addScaledVector(or,u):hs.addScaledVector(or.sub(t),u))}t.add(hs)}return t}raycast(e,t){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),as.copy(i.boundingSphere),as.applyMatrix4(r),Fi.copy(e.ray).recast(e.near),!(as.containsPoint(Fi.origin)===!1&&(Fi.intersectSphere(as,Ja)===null||Fi.origin.distanceToSquared(Ja)>(e.far-e.near)**2))&&(Ka.copy(r).invert(),Fi.copy(e.ray).applyMatrix4(Ka),!(i.boundingBox!==null&&Fi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Fi)))}_computeIntersections(e,t,i){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,g=d.length;x<g;x++){const m=d[x],f=a[m.materialIndex],b=Math.max(m.start,p.start),S=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let v=b,C=S;v<C;v+=3){const E=o.getX(v),A=o.getX(v+1),R=o.getX(v+2);s=us(this,f,e,i,c,u,h,E,A,R),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const x=Math.max(0,p.start),g=Math.min(o.count,p.start+p.count);for(let m=x,f=g;m<f;m+=3){const b=o.getX(m),S=o.getX(m+1),v=o.getX(m+2);s=us(this,a,e,i,c,u,h,b,S,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,g=d.length;x<g;x++){const m=d[x],f=a[m.materialIndex],b=Math.max(m.start,p.start),S=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let v=b,C=S;v<C;v+=3){const E=v,A=v+1,R=v+2;s=us(this,f,e,i,c,u,h,E,A,R),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const x=Math.max(0,p.start),g=Math.min(l.count,p.start+p.count);for(let m=x,f=g;m<f;m+=3){const b=m,S=m+1,v=m+2;s=us(this,a,e,i,c,u,h,b,S,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function nh(n,e,t,i,s,r,a,o){let l;if(e.side===Dt?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===zi,o),l===null)return null;ds.copy(o),ds.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(ds);return c<t.near||c>t.far?null:{distance:c,point:ds.clone(),object:n}}function us(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,os),n.getVertexPosition(l,ls),n.getVertexPosition(c,cs);const u=nh(n,e,t,i,os,ls,cs,Qa);if(u){const h=new I;Jt.getBarycoord(Qa,os,ls,cs,h),s&&(u.uv=Jt.getInterpolatedAttribute(s,o,l,c,h,new Te)),r&&(u.uv1=Jt.getInterpolatedAttribute(r,o,l,c,h,new Te)),a&&(u.normal=Jt.getInterpolatedAttribute(a,o,l,c,h,new I),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new I,materialIndex:0};Jt.getNormal(os,ls,cs,d.normal),u.face=d,u.barycoord=h}return u}class et extends Et{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],u=[],h=[];let d=0,p=0;x("z","y","x",-1,-1,i,t,e,a,r,0),x("z","y","x",1,-1,i,t,-e,a,r,1),x("x","z","y",1,1,e,i,t,s,a,2),x("x","z","y",1,-1,e,i,-t,s,a,3),x("x","y","z",1,-1,e,t,i,s,r,4),x("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new st(c,3)),this.setAttribute("normal",new st(u,3)),this.setAttribute("uv",new st(h,2));function x(g,m,f,b,S,v,C,E,A,R,w){const y=v/A,P=C/R,B=v/2,O=C/2,X=E/2,Y=A+1,W=R+1;let K=0,G=0;const ne=new I;for(let he=0;he<W;he++){const ve=he*P-O;for(let Ce=0;Ce<Y;Ce++){const Be=Ce*y-B;ne[g]=Be*b,ne[m]=ve*S,ne[f]=X,c.push(ne.x,ne.y,ne.z),ne[g]=0,ne[m]=0,ne[f]=E>0?1:-1,u.push(ne.x,ne.y,ne.z),h.push(Ce/A),h.push(1-he/R),K+=1}}for(let he=0;he<R;he++)for(let ve=0;ve<A;ve++){const Ce=d+ve+Y*he,Be=d+ve+Y*(he+1),Z=d+(ve+1)+Y*(he+1),te=d+(ve+1)+Y*he;l.push(Ce,Be,te),l.push(Be,Z,te),G+=6}o.addGroup(p,G,w),p+=G,d+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new et(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Sn(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function It(n){const e={};for(let t=0;t<n.length;t++){const i=Sn(n[t]);for(const s in i)e[s]=i[s]}return e}function sh(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function vl(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:qe.workingColorSpace}const Vn={clone:Sn,merge:It};var rh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ah=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class vt extends An{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=rh,this.fragmentShader=ah,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Sn(e.uniforms),this.uniformsGroups=sh(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class _l extends St{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new lt,this.projectionMatrix=new lt,this.projectionMatrixInverse=new lt,this.coordinateSystem=gi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ei=new I,eo=new Te,to=new Te;class Ht extends _l{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Gn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Fn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Gn*2*Math.atan(Math.tan(Fn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ei.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ei.x,Ei.y).multiplyScalar(-e/Ei.z),Ei.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ei.x,Ei.y).multiplyScalar(-e/Ei.z)}getViewSize(e,t){return this.getViewBounds(e,eo,to),t.subVectors(to,eo)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Fn*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const cn=-90,hn=1;class oh extends St{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Ht(cn,hn,e,t);s.layers=this.layers,this.add(s);const r=new Ht(cn,hn,e,t);r.layers=this.layers,this.add(r);const a=new Ht(cn,hn,e,t);a.layers=this.layers,this.add(a);const o=new Ht(cn,hn,e,t);o.layers=this.layers,this.add(o);const l=new Ht(cn,hn,e,t);l.layers=this.layers,this.add(l);const c=new Ht(cn,hn,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===gi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===zs)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;const g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,a),e.setRenderTarget(i,2,s),e.render(t,o),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=g,e.setRenderTarget(i,5,s),e.render(t,u),e.setRenderTarget(h,d,p),e.xr.enabled=x,i.texture.needsPMREMUpdate=!0}}class yl extends Lt{constructor(e,t,i,s,r,a,o,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:vn,super(e,t,i,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class lh extends ti{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new yl(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:si}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new et(5,5,5),r=new vt({name:"CubemapFromEquirect",uniforms:Sn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Dt,blending:xi});r.uniforms.tEquirect.value=t;const a=new k(s,r),o=t.minFilter;return t.minFilter===Yi&&(t.minFilter=si),new oh(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,s){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}}class nt extends St{constructor(){super(),this.isGroup=!0,this.type="Group"}}const ch={type:"move"};class lr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new nt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new nt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new nt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const g of e.hand.values()){const m=t.getJointPose(g,i),f=this._getHandJoint(c,g);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),p=.02,x=.005;c.inputState.pinching&&d>p+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ch)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new nt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class Ds{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new ye(e),this.near=t,this.far=i}clone(){return new Ds(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class hh extends St{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ai,this.environmentIntensity=1,this.environmentRotation=new ai,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}const cr=new I,dh=new I,uh=new Le;class Ci{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=cr.subVectors(i,t).cross(dh.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(cr),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||uh.getNormalMatrix(e),s=this.coplanarPoint(cr).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Bi=new Ns,fs=new I;class va{constructor(e=new Ci,t=new Ci,i=new Ci,s=new Ci,r=new Ci,a=new Ci){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=gi){const i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],u=s[5],h=s[6],d=s[7],p=s[8],x=s[9],g=s[10],m=s[11],f=s[12],b=s[13],S=s[14],v=s[15];if(i[0].setComponents(l-r,d-c,m-p,v-f).normalize(),i[1].setComponents(l+r,d+c,m+p,v+f).normalize(),i[2].setComponents(l+a,d+u,m+x,v+b).normalize(),i[3].setComponents(l-a,d-u,m-x,v-b).normalize(),i[4].setComponents(l-o,d-h,m-g,v-S).normalize(),t===gi)i[5].setComponents(l+o,d+h,m+g,v+S).normalize();else if(t===zs)i[5].setComponents(o,h,g,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Bi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Bi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Bi)}intersectsSprite(e){return Bi.center.set(0,0,0),Bi.radius=.7071067811865476,Bi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Bi)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(fs.x=s.normal.x>0?e.max.x:e.min.x,fs.y=s.normal.y>0?e.max.y:e.min.y,fs.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(fs)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Ml extends An{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ye(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const io=new lt,ia=new ga,ps=new Ns,ms=new I;class no extends St{constructor(e=new Et,t=new Ml){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ps.copy(i.boundingSphere),ps.applyMatrix4(s),ps.radius+=r,e.ray.intersectsSphere(ps)===!1)return;io.copy(s).invert(),ia.copy(e.ray).applyMatrix4(io);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,h=i.attributes.position;if(c!==null){const d=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let x=d,g=p;x<g;x++){const m=c.getX(x);ms.fromBufferAttribute(h,m),so(ms,m,l,s,e,t,this)}}else{const d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let x=d,g=p;x<g;x++)ms.fromBufferAttribute(h,x),so(ms,x,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function so(n,e,t,i,s,r,a){const o=ia.distanceSqToPoint(n);if(o<t){const l=new I;ia.closestPointToPoint(n,l),l.applyMatrix4(i);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class bl extends Lt{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Sl extends Lt{constructor(e,t,i,s,r,a,o,l,c,u=mn){if(u!==mn&&u!==Mn)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===mn&&(i=$i),i===void 0&&u===Mn&&(i=yn),super(null,s,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:ei,this.minFilter=l!==void 0?l:ei,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ma(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class qn extends Et{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);const r=[],a=[],o=[],l=[],c=new I,u=new Te;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){const p=i+h/t*s;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[d]/e+1)/2,u.y=(a[d+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new st(a,3)),this.setAttribute("normal",new st(o,3)),this.setAttribute("uv",new st(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qn(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Ue extends Et{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const u=[],h=[],d=[],p=[];let x=0;const g=[],m=i/2;let f=0;b(),a===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new st(h,3)),this.setAttribute("normal",new st(d,3)),this.setAttribute("uv",new st(p,2));function b(){const v=new I,C=new I;let E=0;const A=(t-e)/i;for(let R=0;R<=r;R++){const w=[],y=R/r,P=y*(t-e)+e;for(let B=0;B<=s;B++){const O=B/s,X=O*l+o,Y=Math.sin(X),W=Math.cos(X);C.x=P*Y,C.y=-y*i+m,C.z=P*W,h.push(C.x,C.y,C.z),v.set(Y,A,W).normalize(),d.push(v.x,v.y,v.z),p.push(O,1-y),w.push(x++)}g.push(w)}for(let R=0;R<s;R++)for(let w=0;w<r;w++){const y=g[w][R],P=g[w+1][R],B=g[w+1][R+1],O=g[w][R+1];(e>0||w!==0)&&(u.push(y,P,O),E+=3),(t>0||w!==r-1)&&(u.push(P,B,O),E+=3)}c.addGroup(f,E,0),f+=E}function S(v){const C=x,E=new Te,A=new I;let R=0;const w=v===!0?e:t,y=v===!0?1:-1;for(let B=1;B<=s;B++)h.push(0,m*y,0),d.push(0,y,0),p.push(.5,.5),x++;const P=x;for(let B=0;B<=s;B++){const X=B/s*l+o,Y=Math.cos(X),W=Math.sin(X);A.x=w*W,A.y=m*y,A.z=w*Y,h.push(A.x,A.y,A.z),d.push(0,y,0),E.x=Y*.5+.5,E.y=W*.5*y+.5,p.push(E.x,E.y),x++}for(let B=0;B<s;B++){const O=C+B,X=P+B;v===!0?u.push(X,X+1,O):u.push(X+1,X,O),R+=3}c.addGroup(f,R,v===!0?1:2),f+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ue(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class bt extends Ue{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new bt(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Zn extends Et{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};const r=[],a=[];o(s),c(i),u(),this.setAttribute("position",new st(r,3)),this.setAttribute("normal",new st(r.slice(),3)),this.setAttribute("uv",new st(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(b){const S=new I,v=new I,C=new I;for(let E=0;E<t.length;E+=3)p(t[E+0],S),p(t[E+1],v),p(t[E+2],C),l(S,v,C,b)}function l(b,S,v,C){const E=C+1,A=[];for(let R=0;R<=E;R++){A[R]=[];const w=b.clone().lerp(v,R/E),y=S.clone().lerp(v,R/E),P=E-R;for(let B=0;B<=P;B++)B===0&&R===E?A[R][B]=w:A[R][B]=w.clone().lerp(y,B/P)}for(let R=0;R<E;R++)for(let w=0;w<2*(E-R)-1;w++){const y=Math.floor(w/2);w%2===0?(d(A[R][y+1]),d(A[R+1][y]),d(A[R][y])):(d(A[R][y+1]),d(A[R+1][y+1]),d(A[R+1][y]))}}function c(b){const S=new I;for(let v=0;v<r.length;v+=3)S.x=r[v+0],S.y=r[v+1],S.z=r[v+2],S.normalize().multiplyScalar(b),r[v+0]=S.x,r[v+1]=S.y,r[v+2]=S.z}function u(){const b=new I;for(let S=0;S<r.length;S+=3){b.x=r[S+0],b.y=r[S+1],b.z=r[S+2];const v=m(b)/2/Math.PI+.5,C=f(b)/Math.PI+.5;a.push(v,1-C)}x(),h()}function h(){for(let b=0;b<a.length;b+=6){const S=a[b+0],v=a[b+2],C=a[b+4],E=Math.max(S,v,C),A=Math.min(S,v,C);E>.9&&A<.1&&(S<.2&&(a[b+0]+=1),v<.2&&(a[b+2]+=1),C<.2&&(a[b+4]+=1))}}function d(b){r.push(b.x,b.y,b.z)}function p(b,S){const v=b*3;S.x=e[v+0],S.y=e[v+1],S.z=e[v+2]}function x(){const b=new I,S=new I,v=new I,C=new I,E=new Te,A=new Te,R=new Te;for(let w=0,y=0;w<r.length;w+=9,y+=6){b.set(r[w+0],r[w+1],r[w+2]),S.set(r[w+3],r[w+4],r[w+5]),v.set(r[w+6],r[w+7],r[w+8]),E.set(a[y+0],a[y+1]),A.set(a[y+2],a[y+3]),R.set(a[y+4],a[y+5]),C.copy(b).add(S).add(v).divideScalar(3);const P=m(C);g(E,y+0,b,P),g(A,y+2,S,P),g(R,y+4,v,P)}}function g(b,S,v,C){C<0&&b.x===1&&(a[S]=b.x-1),v.x===0&&v.z===0&&(a[S]=C/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function f(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zn(e.vertices,e.indices,e.radius,e.details)}}class Ls extends Zn{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ls(e.radius,e.detail)}}class _a extends Zn{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new _a(e.radius,e.detail)}}class pt extends Zn{constructor(e=1,t=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new pt(e.radius,e.detail)}}class Gt extends Et{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,h=e/o,d=t/l,p=[],x=[],g=[],m=[];for(let f=0;f<u;f++){const b=f*d-a;for(let S=0;S<c;S++){const v=S*h-r;x.push(v,-b,0),g.push(0,0,1),m.push(S/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let b=0;b<o;b++){const S=b+c*f,v=b+c*(f+1),C=b+1+c*(f+1),E=b+1+c*f;p.push(S,v,E),p.push(v,C,E)}this.setIndex(p),this.setAttribute("position",new st(x,3)),this.setAttribute("normal",new st(g,3)),this.setAttribute("uv",new st(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gt(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ii extends Et{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);const o=[],l=[],c=[],u=[];let h=e;const d=(t-e)/s,p=new I,x=new Te;for(let g=0;g<=s;g++){for(let m=0;m<=i;m++){const f=r+m/i*a;p.x=h*Math.cos(f),p.y=h*Math.sin(f),l.push(p.x,p.y,p.z),c.push(0,0,1),x.x=(p.x/t+1)/2,x.y=(p.y/t+1)/2,u.push(x.x,x.y)}h+=d}for(let g=0;g<s;g++){const m=g*(i+1);for(let f=0;f<i;f++){const b=f+m,S=b,v=b+i+1,C=b+i+2,E=b+1;o.push(S,v,E),o.push(v,C,E)}}this.setIndex(o),this.setAttribute("position",new st(l,3)),this.setAttribute("normal",new st(c,3)),this.setAttribute("uv",new st(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ii(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Tt extends Et{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const u=[],h=new I,d=new I,p=[],x=[],g=[],m=[];for(let f=0;f<=i;f++){const b=[],S=f/i;let v=0;f===0&&a===0?v=.5/t:f===i&&l===Math.PI&&(v=-.5/t);for(let C=0;C<=t;C++){const E=C/t;h.x=-e*Math.cos(s+E*r)*Math.sin(a+S*o),h.y=e*Math.cos(a+S*o),h.z=e*Math.sin(s+E*r)*Math.sin(a+S*o),x.push(h.x,h.y,h.z),d.copy(h).normalize(),g.push(d.x,d.y,d.z),m.push(E+v,1-S),b.push(c++)}u.push(b)}for(let f=0;f<i;f++)for(let b=0;b<t;b++){const S=u[f][b+1],v=u[f][b],C=u[f+1][b],E=u[f+1][b+1];(f!==0||a>0)&&p.push(S,v,E),(f!==i-1||l<Math.PI)&&p.push(v,C,E)}this.setIndex(p),this.setAttribute("position",new st(x,3)),this.setAttribute("normal",new st(g,3)),this.setAttribute("uv",new st(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Tt(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class dt extends Et{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);const a=[],o=[],l=[],c=[],u=new I,h=new I,d=new I;for(let p=0;p<=i;p++)for(let x=0;x<=s;x++){const g=x/s*r,m=p/i*Math.PI*2;h.x=(e+t*Math.cos(m))*Math.cos(g),h.y=(e+t*Math.cos(m))*Math.sin(g),h.z=t*Math.sin(m),o.push(h.x,h.y,h.z),u.x=e*Math.cos(g),u.y=e*Math.sin(g),d.subVectors(h,u).normalize(),l.push(d.x,d.y,d.z),c.push(x/s),c.push(p/i)}for(let p=1;p<=i;p++)for(let x=1;x<=s;x++){const g=(s+1)*p+x-1,m=(s+1)*(p-1)+x-1,f=(s+1)*(p-1)+x,b=(s+1)*p+x;a.push(g,m,b),a.push(m,f,b)}this.setIndex(a),this.setAttribute("position",new st(o,3)),this.setAttribute("normal",new st(l,3)),this.setAttribute("uv",new st(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new dt(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class fh extends vt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class de extends An{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ye(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=dl,this.normalScale=new Te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class ph extends An{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=dc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class mh extends An{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class ya extends St{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ye(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class gh extends ya{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ye(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const hr=new lt,ro=new I,ao=new I;class wl{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Te(512,512),this.map=null,this.mapPass=null,this.matrix=new lt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new va,this._frameExtents=new Te(1,1),this._viewportCount=1,this._viewports=[new tt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;ro.setFromMatrixPosition(e.matrixWorld),t.position.copy(ro),ao.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ao),t.updateMatrixWorld(),hr.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(hr),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(hr)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const oo=new lt,kn=new I,dr=new I;class xh extends wl{constructor(){super(new Ht(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Te(4,2),this._viewportCount=6,this._viewports=[new tt(2,1,1,1),new tt(0,1,1,1),new tt(3,1,1,1),new tt(1,1,1,1),new tt(3,0,1,1),new tt(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(e,t=0){const i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),kn.setFromMatrixPosition(e.matrixWorld),i.position.copy(kn),dr.copy(i.position),dr.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(dr),i.updateMatrixWorld(),s.makeTranslation(-kn.x,-kn.y,-kn.z),oo.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(oo)}}class Tl extends ya{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new xh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Ma extends _l{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class vh extends wl{constructor(){super(new Ma(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class lo extends ya{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.target=new St,this.shadow=new vh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class _h extends Ht{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}}class yh{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=co(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=co();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function co(){return performance.now()}const ho=new lt;class Mh{constructor(e,t,i=0,s=1/0){this.ray=new ga(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new xa,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return ho.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ho),this}intersectObject(e,t=!0,i=[]){return na(e,this,i,t),i.sort(uo),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)na(e[s],this,i,t);return i.sort(uo),i}}function uo(n,e){return n.distance-e.distance}function na(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let a=0,o=r.length;a<o;a++)na(r[a],e,t,!0)}}function fo(n,e,t,i){const s=bh(i);switch(t){case sl:return n*e;case al:return n*e;case ol:return n*e*2;case ll:return n*e/s.components*s.byteLength;case da:return n*e/s.components*s.byteLength;case cl:return n*e*2/s.components*s.byteLength;case ua:return n*e*2/s.components*s.byteLength;case rl:return n*e*3/s.components*s.byteLength;case Qt:return n*e*4/s.components*s.byteLength;case fa:return n*e*4/s.components*s.byteLength;case Ms:case bs:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ss:case ws:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case zr:case Dr:return Math.max(n,16)*Math.max(e,8)/4;case Pr:case Ir:return Math.max(n,8)*Math.max(e,8)/2;case Lr:case Ur:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case kr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Nr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Fr:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Br:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Or:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Hr:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Gr:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Vr:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Wr:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Xr:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case qr:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Zr:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Yr:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case $r:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case jr:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Ts:case Kr:case Jr:return Math.ceil(n/4)*Math.ceil(e/4)*16;case hl:case Qr:return Math.ceil(n/4)*Math.ceil(e/4)*8;case ea:case ta:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function bh(n){switch(n){case yi:case tl:return{byteLength:1,components:1};case Hn:case il:case vi:return{byteLength:2,components:1};case ca:case ha:return{byteLength:2,components:4};case $i:case la:case mi:return{byteLength:4,components:1};case nl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:aa}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=aa);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function El(){let n=null,e=!1,t=null,i=null;function s(r,a){t(r,a),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Sh(n){const e=new WeakMap;function t(o,l){const c=o.array,u=o.usage,h=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,u),o.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,l,c){const u=l.array,h=l.updateRanges;if(n.bindBuffer(c,o),h.length===0)n.bufferSubData(c,0,u);else{h.sort((p,x)=>p.start-x.start);let d=0;for(let p=1;p<h.length;p++){const x=h[d],g=h[p];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++d,h[d]=g)}h.length=d+1;for(let p=0,x=h.length;p<x;p++){const g=h[p];n.bufferSubData(c,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var wh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Th=`#ifdef USE_ALPHAHASH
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
#endif`,Eh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ah=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ch=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Rh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ph=`#ifdef USE_AOMAP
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
#endif`,zh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ih=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Dh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Lh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Uh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,kh=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Nh=`#ifdef USE_IRIDESCENCE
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
#endif`,Fh=`#ifdef USE_BUMPMAP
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
#endif`,Bh=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Oh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gh=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Vh=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Wh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Xh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,qh=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Zh=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,Yh=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,$h=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,jh=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Kh=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Jh=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Qh=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ed="gl_FragColor = linearToOutputTexel( gl_FragColor );",td=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,id=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,nd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,sd=`#ifdef USE_ENVMAP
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
#endif`,rd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ad=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,od=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ld=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,cd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,hd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,dd=`#ifdef USE_GRADIENTMAP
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
}`,ud=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,fd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,pd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,md=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,gd=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,xd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,vd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_d=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,yd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Md=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,bd=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Sd=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,wd=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Td=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ed=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ad=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cd=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rd=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Pd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Id=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Dd=`#if defined( USE_POINTS_UV )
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
#endif`,Ld=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ud=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,kd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Nd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Fd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bd=`#ifdef USE_MORPHTARGETS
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
#endif`,Od=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Gd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Vd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,qd=`#ifdef USE_NORMALMAP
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
#endif`,Zd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Yd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$d=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,jd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Kd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Jd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Qd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,eu=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,tu=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,iu=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,nu=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,su=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ru=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,au=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,ou=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,lu=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,cu=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,hu=`#ifdef USE_SKINNING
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
#endif`,du=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,uu=`#ifdef USE_SKINNING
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
#endif`,fu=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,pu=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,mu=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,gu=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,xu=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,vu=`#ifdef USE_TRANSMISSION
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
#endif`,_u=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bu=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Su=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,wu=`uniform sampler2D t2D;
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
}`,Tu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Eu=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Au=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cu=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ru=`#include <common>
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
}`,Pu=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,zu=`#define DISTANCE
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
}`,Iu=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Du=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Lu=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Uu=`uniform float scale;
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
}`,ku=`uniform vec3 diffuse;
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
}`,Nu=`#include <common>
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
}`,Fu=`uniform vec3 diffuse;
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
}`,Bu=`#define LAMBERT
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
}`,Ou=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Hu=`#define MATCAP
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
}`,Gu=`#define MATCAP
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
}`,Vu=`#define NORMAL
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
}`,Wu=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Xu=`#define PHONG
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
}`,qu=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Zu=`#define STANDARD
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
}`,Yu=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,$u=`#define TOON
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
}`,ju=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Ku=`uniform float size;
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
}`,Ju=`uniform vec3 diffuse;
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
}`,Qu=`#include <common>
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
}`,ef=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,tf=`uniform float rotation;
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
}`,nf=`uniform vec3 diffuse;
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
}`,Ne={alphahash_fragment:wh,alphahash_pars_fragment:Th,alphamap_fragment:Eh,alphamap_pars_fragment:Ah,alphatest_fragment:Ch,alphatest_pars_fragment:Rh,aomap_fragment:Ph,aomap_pars_fragment:zh,batching_pars_vertex:Ih,batching_vertex:Dh,begin_vertex:Lh,beginnormal_vertex:Uh,bsdfs:kh,iridescence_fragment:Nh,bumpmap_pars_fragment:Fh,clipping_planes_fragment:Bh,clipping_planes_pars_fragment:Oh,clipping_planes_pars_vertex:Hh,clipping_planes_vertex:Gh,color_fragment:Vh,color_pars_fragment:Wh,color_pars_vertex:Xh,color_vertex:qh,common:Zh,cube_uv_reflection_fragment:Yh,defaultnormal_vertex:$h,displacementmap_pars_vertex:jh,displacementmap_vertex:Kh,emissivemap_fragment:Jh,emissivemap_pars_fragment:Qh,colorspace_fragment:ed,colorspace_pars_fragment:td,envmap_fragment:id,envmap_common_pars_fragment:nd,envmap_pars_fragment:sd,envmap_pars_vertex:rd,envmap_physical_pars_fragment:gd,envmap_vertex:ad,fog_vertex:od,fog_pars_vertex:ld,fog_fragment:cd,fog_pars_fragment:hd,gradientmap_pars_fragment:dd,lightmap_pars_fragment:ud,lights_lambert_fragment:fd,lights_lambert_pars_fragment:pd,lights_pars_begin:md,lights_toon_fragment:xd,lights_toon_pars_fragment:vd,lights_phong_fragment:_d,lights_phong_pars_fragment:yd,lights_physical_fragment:Md,lights_physical_pars_fragment:bd,lights_fragment_begin:Sd,lights_fragment_maps:wd,lights_fragment_end:Td,logdepthbuf_fragment:Ed,logdepthbuf_pars_fragment:Ad,logdepthbuf_pars_vertex:Cd,logdepthbuf_vertex:Rd,map_fragment:Pd,map_pars_fragment:zd,map_particle_fragment:Id,map_particle_pars_fragment:Dd,metalnessmap_fragment:Ld,metalnessmap_pars_fragment:Ud,morphinstance_vertex:kd,morphcolor_vertex:Nd,morphnormal_vertex:Fd,morphtarget_pars_vertex:Bd,morphtarget_vertex:Od,normal_fragment_begin:Hd,normal_fragment_maps:Gd,normal_pars_fragment:Vd,normal_pars_vertex:Wd,normal_vertex:Xd,normalmap_pars_fragment:qd,clearcoat_normal_fragment_begin:Zd,clearcoat_normal_fragment_maps:Yd,clearcoat_pars_fragment:$d,iridescence_pars_fragment:jd,opaque_fragment:Kd,packing:Jd,premultiplied_alpha_fragment:Qd,project_vertex:eu,dithering_fragment:tu,dithering_pars_fragment:iu,roughnessmap_fragment:nu,roughnessmap_pars_fragment:su,shadowmap_pars_fragment:ru,shadowmap_pars_vertex:au,shadowmap_vertex:ou,shadowmask_pars_fragment:lu,skinbase_vertex:cu,skinning_pars_vertex:hu,skinning_vertex:du,skinnormal_vertex:uu,specularmap_fragment:fu,specularmap_pars_fragment:pu,tonemapping_fragment:mu,tonemapping_pars_fragment:gu,transmission_fragment:xu,transmission_pars_fragment:vu,uv_pars_fragment:_u,uv_pars_vertex:yu,uv_vertex:Mu,worldpos_vertex:bu,background_vert:Su,background_frag:wu,backgroundCube_vert:Tu,backgroundCube_frag:Eu,cube_vert:Au,cube_frag:Cu,depth_vert:Ru,depth_frag:Pu,distanceRGBA_vert:zu,distanceRGBA_frag:Iu,equirect_vert:Du,equirect_frag:Lu,linedashed_vert:Uu,linedashed_frag:ku,meshbasic_vert:Nu,meshbasic_frag:Fu,meshlambert_vert:Bu,meshlambert_frag:Ou,meshmatcap_vert:Hu,meshmatcap_frag:Gu,meshnormal_vert:Vu,meshnormal_frag:Wu,meshphong_vert:Xu,meshphong_frag:qu,meshphysical_vert:Zu,meshphysical_frag:Yu,meshtoon_vert:$u,meshtoon_frag:ju,points_vert:Ku,points_frag:Ju,shadow_vert:Qu,shadow_frag:ef,sprite_vert:tf,sprite_frag:nf},ie={common:{diffuse:{value:new ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Le},alphaMap:{value:null},alphaMapTransform:{value:new Le},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Le}},envmap:{envMap:{value:null},envMapRotation:{value:new Le},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Le}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Le}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Le},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Le},normalScale:{value:new Te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Le},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Le}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Le}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Le}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Le},alphaTest:{value:0},uvTransform:{value:new Le}},sprite:{diffuse:{value:new ye(16777215)},opacity:{value:1},center:{value:new Te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Le},alphaMap:{value:null},alphaMapTransform:{value:new Le},alphaTest:{value:0}}},ni={basic:{uniforms:It([ie.common,ie.specularmap,ie.envmap,ie.aomap,ie.lightmap,ie.fog]),vertexShader:Ne.meshbasic_vert,fragmentShader:Ne.meshbasic_frag},lambert:{uniforms:It([ie.common,ie.specularmap,ie.envmap,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.fog,ie.lights,{emissive:{value:new ye(0)}}]),vertexShader:Ne.meshlambert_vert,fragmentShader:Ne.meshlambert_frag},phong:{uniforms:It([ie.common,ie.specularmap,ie.envmap,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.fog,ie.lights,{emissive:{value:new ye(0)},specular:{value:new ye(1118481)},shininess:{value:30}}]),vertexShader:Ne.meshphong_vert,fragmentShader:Ne.meshphong_frag},standard:{uniforms:It([ie.common,ie.envmap,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.roughnessmap,ie.metalnessmap,ie.fog,ie.lights,{emissive:{value:new ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ne.meshphysical_vert,fragmentShader:Ne.meshphysical_frag},toon:{uniforms:It([ie.common,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.gradientmap,ie.fog,ie.lights,{emissive:{value:new ye(0)}}]),vertexShader:Ne.meshtoon_vert,fragmentShader:Ne.meshtoon_frag},matcap:{uniforms:It([ie.common,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.fog,{matcap:{value:null}}]),vertexShader:Ne.meshmatcap_vert,fragmentShader:Ne.meshmatcap_frag},points:{uniforms:It([ie.points,ie.fog]),vertexShader:Ne.points_vert,fragmentShader:Ne.points_frag},dashed:{uniforms:It([ie.common,ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ne.linedashed_vert,fragmentShader:Ne.linedashed_frag},depth:{uniforms:It([ie.common,ie.displacementmap]),vertexShader:Ne.depth_vert,fragmentShader:Ne.depth_frag},normal:{uniforms:It([ie.common,ie.bumpmap,ie.normalmap,ie.displacementmap,{opacity:{value:1}}]),vertexShader:Ne.meshnormal_vert,fragmentShader:Ne.meshnormal_frag},sprite:{uniforms:It([ie.sprite,ie.fog]),vertexShader:Ne.sprite_vert,fragmentShader:Ne.sprite_frag},background:{uniforms:{uvTransform:{value:new Le},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ne.background_vert,fragmentShader:Ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Le}},vertexShader:Ne.backgroundCube_vert,fragmentShader:Ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ne.cube_vert,fragmentShader:Ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ne.equirect_vert,fragmentShader:Ne.equirect_frag},distanceRGBA:{uniforms:It([ie.common,ie.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ne.distanceRGBA_vert,fragmentShader:Ne.distanceRGBA_frag},shadow:{uniforms:It([ie.lights,ie.fog,{color:{value:new ye(0)},opacity:{value:1}}]),vertexShader:Ne.shadow_vert,fragmentShader:Ne.shadow_frag}};ni.physical={uniforms:It([ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Le},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Le},clearcoatNormalScale:{value:new Te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Le},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Le},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Le},sheen:{value:0},sheenColor:{value:new ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Le},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Le},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Le},transmissionSamplerSize:{value:new Te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Le},attenuationDistance:{value:0},attenuationColor:{value:new ye(0)},specularColor:{value:new ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Le},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Le},anisotropyVector:{value:new Te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Le}}]),vertexShader:Ne.meshphysical_vert,fragmentShader:Ne.meshphysical_frag};const gs={r:0,b:0,g:0},Oi=new ai,sf=new lt;function rf(n,e,t,i,s,r,a){const o=new ye(0);let l=r===!0?0:1,c,u,h=null,d=0,p=null;function x(S){let v=S.isScene===!0?S.background:null;return v&&v.isTexture&&(v=(S.backgroundBlurriness>0?t:e).get(v)),v}function g(S){let v=!1;const C=x(S);C===null?f(o,l):C&&C.isColor&&(f(C,1),v=!0);const E=n.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,a):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(S,v){const C=x(v);C&&(C.isCubeTexture||C.mapping===ks)?(u===void 0&&(u=new k(new et(1,1,1),new vt({name:"BackgroundCubeMaterial",uniforms:Sn(ni.backgroundCube.uniforms),vertexShader:ni.backgroundCube.vertexShader,fragmentShader:ni.backgroundCube.fragmentShader,side:Dt,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Oi.copy(v.backgroundRotation),Oi.x*=-1,Oi.y*=-1,Oi.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(Oi.y*=-1,Oi.z*=-1),u.material.uniforms.envMap.value=C,u.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(sf.makeRotationFromEuler(Oi)),u.material.toneMapped=qe.getTransfer(C.colorSpace)!==Qe,(h!==C||d!==C.version||p!==n.toneMapping)&&(u.material.needsUpdate=!0,h=C,d=C.version,p=n.toneMapping),u.layers.enableAll(),S.unshift(u,u.geometry,u.material,0,0,null)):C&&C.isTexture&&(c===void 0&&(c=new k(new Gt(2,2),new vt({name:"BackgroundMaterial",uniforms:Sn(ni.background.uniforms),vertexShader:ni.background.vertexShader,fragmentShader:ni.background.fragmentShader,side:zi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=C,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=qe.getTransfer(C.colorSpace)!==Qe,C.matrixAutoUpdate===!0&&C.updateMatrix(),c.material.uniforms.uvTransform.value.copy(C.matrix),(h!==C||d!==C.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,h=C,d=C.version,p=n.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function f(S,v){S.getRGB(gs,vl(n)),i.buffers.color.setClear(gs.r,gs.g,gs.b,v,a)}function b(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(S,v=1){o.set(S),l=v,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,f(o,l)},render:g,addToRenderList:m,dispose:b}}function af(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null);let r=s,a=!1;function o(y,P,B,O,X){let Y=!1;const W=h(O,B,P);r!==W&&(r=W,c(r.object)),Y=p(y,O,B,X),Y&&x(y,O,B,X),X!==null&&e.update(X,n.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,v(y,P,B,O),X!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function l(){return n.createVertexArray()}function c(y){return n.bindVertexArray(y)}function u(y){return n.deleteVertexArray(y)}function h(y,P,B){const O=B.wireframe===!0;let X=i[y.id];X===void 0&&(X={},i[y.id]=X);let Y=X[P.id];Y===void 0&&(Y={},X[P.id]=Y);let W=Y[O];return W===void 0&&(W=d(l()),Y[O]=W),W}function d(y){const P=[],B=[],O=[];for(let X=0;X<t;X++)P[X]=0,B[X]=0,O[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:B,attributeDivisors:O,object:y,attributes:{},index:null}}function p(y,P,B,O){const X=r.attributes,Y=P.attributes;let W=0;const K=B.getAttributes();for(const G in K)if(K[G].location>=0){const he=X[G];let ve=Y[G];if(ve===void 0&&(G==="instanceMatrix"&&y.instanceMatrix&&(ve=y.instanceMatrix),G==="instanceColor"&&y.instanceColor&&(ve=y.instanceColor)),he===void 0||he.attribute!==ve||ve&&he.data!==ve.data)return!0;W++}return r.attributesNum!==W||r.index!==O}function x(y,P,B,O){const X={},Y=P.attributes;let W=0;const K=B.getAttributes();for(const G in K)if(K[G].location>=0){let he=Y[G];he===void 0&&(G==="instanceMatrix"&&y.instanceMatrix&&(he=y.instanceMatrix),G==="instanceColor"&&y.instanceColor&&(he=y.instanceColor));const ve={};ve.attribute=he,he&&he.data&&(ve.data=he.data),X[G]=ve,W++}r.attributes=X,r.attributesNum=W,r.index=O}function g(){const y=r.newAttributes;for(let P=0,B=y.length;P<B;P++)y[P]=0}function m(y){f(y,0)}function f(y,P){const B=r.newAttributes,O=r.enabledAttributes,X=r.attributeDivisors;B[y]=1,O[y]===0&&(n.enableVertexAttribArray(y),O[y]=1),X[y]!==P&&(n.vertexAttribDivisor(y,P),X[y]=P)}function b(){const y=r.newAttributes,P=r.enabledAttributes;for(let B=0,O=P.length;B<O;B++)P[B]!==y[B]&&(n.disableVertexAttribArray(B),P[B]=0)}function S(y,P,B,O,X,Y,W){W===!0?n.vertexAttribIPointer(y,P,B,X,Y):n.vertexAttribPointer(y,P,B,O,X,Y)}function v(y,P,B,O){g();const X=O.attributes,Y=B.getAttributes(),W=P.defaultAttributeValues;for(const K in Y){const G=Y[K];if(G.location>=0){let ne=X[K];if(ne===void 0&&(K==="instanceMatrix"&&y.instanceMatrix&&(ne=y.instanceMatrix),K==="instanceColor"&&y.instanceColor&&(ne=y.instanceColor)),ne!==void 0){const he=ne.normalized,ve=ne.itemSize,Ce=e.get(ne);if(Ce===void 0)continue;const Be=Ce.buffer,Z=Ce.type,te=Ce.bytesPerElement,xe=Z===n.INT||Z===n.UNSIGNED_INT||ne.gpuType===la;if(ne.isInterleavedBufferAttribute){const ae=ne.data,Ee=ae.stride,Ye=ne.offset;if(ae.isInstancedInterleavedBuffer){for(let Re=0;Re<G.locationSize;Re++)f(G.location+Re,ae.meshPerAttribute);y.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let Re=0;Re<G.locationSize;Re++)m(G.location+Re);n.bindBuffer(n.ARRAY_BUFFER,Be);for(let Re=0;Re<G.locationSize;Re++)S(G.location+Re,ve/G.locationSize,Z,he,Ee*te,(Ye+ve/G.locationSize*Re)*te,xe)}else{if(ne.isInstancedBufferAttribute){for(let ae=0;ae<G.locationSize;ae++)f(G.location+ae,ne.meshPerAttribute);y.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let ae=0;ae<G.locationSize;ae++)m(G.location+ae);n.bindBuffer(n.ARRAY_BUFFER,Be);for(let ae=0;ae<G.locationSize;ae++)S(G.location+ae,ve/G.locationSize,Z,he,ve*te,ve/G.locationSize*ae*te,xe)}}else if(W!==void 0){const he=W[K];if(he!==void 0)switch(he.length){case 2:n.vertexAttrib2fv(G.location,he);break;case 3:n.vertexAttrib3fv(G.location,he);break;case 4:n.vertexAttrib4fv(G.location,he);break;default:n.vertexAttrib1fv(G.location,he)}}}}b()}function C(){R();for(const y in i){const P=i[y];for(const B in P){const O=P[B];for(const X in O)u(O[X].object),delete O[X];delete P[B]}delete i[y]}}function E(y){if(i[y.id]===void 0)return;const P=i[y.id];for(const B in P){const O=P[B];for(const X in O)u(O[X].object),delete O[X];delete P[B]}delete i[y.id]}function A(y){for(const P in i){const B=i[P];if(B[y.id]===void 0)continue;const O=B[y.id];for(const X in O)u(O[X].object),delete O[X];delete B[y.id]}}function R(){w(),a=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:w,dispose:C,releaseStatesOfGeometry:E,releaseStatesOfProgram:A,initAttributes:g,enableAttribute:m,disableUnusedAttributes:b}}function of(n,e,t){let i;function s(c){i=c}function r(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function a(c,u,h){h!==0&&(n.drawArraysInstanced(i,c,u,h),t.update(u,i,h))}function o(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,h);let p=0;for(let x=0;x<h;x++)p+=u[x];t.update(p,i,1)}function l(c,u,h,d){if(h===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let x=0;x<c.length;x++)a(c[x],u[x],d[x]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,u,0,d,0,h);let x=0;for(let g=0;g<h;g++)x+=u[g]*d[g];t.update(x,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function lf(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(A){return!(A!==Qt&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const R=A===vi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==yi&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==mi&&!R)}function l(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),C=x>0,E=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:x,maxTextureSize:g,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:b,maxVaryings:S,maxFragmentUniforms:v,vertexTextures:C,maxSamples:E}}function cf(n){const e=this;let t=null,i=0,s=!1,r=!1;const a=new Ci,o=new Le,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const p=h.length!==0||d||i!==0||s;return s=d,i=h.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,p){const x=h.clippingPlanes,g=h.clipIntersection,m=h.clipShadows,f=n.get(h);if(!s||x===null||x.length===0||r&&!m)r?u(null):c();else{const b=r?0:i,S=b*4;let v=f.clippingState||null;l.value=v,v=u(x,d,S,p);for(let C=0;C!==S;++C)v[C]=t[C];f.clippingState=v,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,d,p,x){const g=h!==null?h.length:0;let m=null;if(g!==0){if(m=l.value,x!==!0||m===null){const f=p+g*4,b=d.matrixWorldInverse;o.getNormalMatrix(b),(m===null||m.length<f)&&(m=new Float32Array(f));for(let S=0,v=p;S!==g;++S,v+=4)a.copy(h[S]).applyMatrix4(b,o),a.normal.toArray(m,v),m[v+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,m}}function hf(n){let e=new WeakMap;function t(a,o){return o===Ar?a.mapping=vn:o===Cr&&(a.mapping=_n),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===Ar||o===Cr)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new lh(l.height);return c.fromEquirectangularTexture(n,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}const fn=4,po=[.125,.215,.35,.446,.526,.582],qi=20,ur=new Ma,mo=new ye;let fr=null,pr=0,mr=0,gr=!1;const Wi=(1+Math.sqrt(5))/2,dn=1/Wi,go=[new I(-Wi,dn,0),new I(Wi,dn,0),new I(-dn,0,Wi),new I(dn,0,Wi),new I(0,Wi,-dn),new I(0,Wi,dn),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],df=new I;class xo{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){const{size:a=256,position:o=df}=r;fr=this._renderer.getRenderTarget(),pr=this._renderer.getActiveCubeFace(),mr=this._renderer.getActiveMipmapLevel(),gr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yo(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_o(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(fr,pr,mr),this._renderer.xr.enabled=gr,e.scissorTest=!1,xs(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===vn||e.mapping===_n?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),fr=this._renderer.getRenderTarget(),pr=this._renderer.getActiveCubeFace(),mr=this._renderer.getActiveMipmapLevel(),gr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:si,minFilter:si,generateMipmaps:!1,type:vi,format:Qt,colorSpace:bn,depthBuffer:!1},s=vo(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=vo(e,t,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=uf(r)),this._blurMaterial=ff(r,e,t)}return s}_compileMaterial(e){const t=new k(this._lodPlanes[0],e);this._renderer.compile(t,ur)}_sceneToCubeUV(e,t,i,s,r){const l=new Ht(90,1,t,i),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,p=h.toneMapping;h.getClearColor(mo),h.toneMapping=Pi,h.autoClear=!1;const x=new $e({name:"PMREM.Background",side:Dt,depthWrite:!1,depthTest:!1}),g=new k(new et,x);let m=!1;const f=e.background;f?f.isColor&&(x.color.copy(f),e.background=null,m=!0):(x.color.copy(mo),m=!0);for(let b=0;b<6;b++){const S=b%3;S===0?(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[b],r.y,r.z)):S===1?(l.up.set(0,0,c[b]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[b],r.z)):(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[b]));const v=this._cubeSize;xs(s,S*v,b>2?v:0,v,v),h.setRenderTarget(s),m&&h.render(g,l),h.render(e,l)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=p,h.autoClear=d,e.background=f}_textureToCubeUV(e,t){const i=this._renderer,s=e.mapping===vn||e.mapping===_n;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=yo()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=_o());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new k(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;const l=this._cubeSize;xs(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,ur)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=go[(s-r-1)%go.length];this._blur(e,r-1,r,a,o)}t.autoClear=i}_blur(e,t,i,s,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new k(this._lodPlanes[s],c),d=c.uniforms,p=this._sizeLods[i]-1,x=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*qi-1),g=r/x,m=isFinite(r)?1+Math.floor(u*g):qi;m>qi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${qi}`);const f=[];let b=0;for(let A=0;A<qi;++A){const R=A/g,w=Math.exp(-R*R/2);f.push(w),A===0?b+=w:A<m&&(b+=2*w)}for(let A=0;A<f.length;A++)f[A]=f[A]/b;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:S}=this;d.dTheta.value=x,d.mipInt.value=S-i;const v=this._sizeLods[s],C=3*v*(s>S-fn?s-S+fn:0),E=4*(this._cubeSize-v);xs(t,C,E,3*v,2*v),l.setRenderTarget(t),l.render(h,ur)}}function uf(n){const e=[],t=[],i=[];let s=n;const r=n-fn+1+po.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);t.push(o);let l=1/o;a>n-fn?l=po[a-n+fn-1]:a===0&&(l=0),i.push(l);const c=1/(o-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],p=6,x=6,g=3,m=2,f=1,b=new Float32Array(g*x*p),S=new Float32Array(m*x*p),v=new Float32Array(f*x*p);for(let E=0;E<p;E++){const A=E%3*2/3-1,R=E>2?0:-1,w=[A,R,0,A+2/3,R,0,A+2/3,R+1,0,A,R,0,A+2/3,R+1,0,A,R+1,0];b.set(w,g*x*E),S.set(d,m*x*E);const y=[E,E,E,E,E,E];v.set(y,f*x*E)}const C=new Et;C.setAttribute("position",new kt(b,g)),C.setAttribute("uv",new kt(S,m)),C.setAttribute("faceIndex",new kt(v,f)),e.push(C),s>fn&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function vo(n,e,t){const i=new ti(n,e,t);return i.texture.mapping=ks,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function xs(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function ff(n,e,t){const i=new Float32Array(qi),s=new I(0,1,0);return new vt({name:"SphericalGaussianBlur",defines:{n:qi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ba(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:xi,depthTest:!1,depthWrite:!1})}function _o(){return new vt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ba(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:xi,depthTest:!1,depthWrite:!1})}function yo(){return new vt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ba(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:xi,depthTest:!1,depthWrite:!1})}function ba(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function pf(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){const l=o.mapping,c=l===Ar||l===Cr,u=l===vn||l===_n;if(c||u){let h=e.get(o);const d=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new xo(n)),h=c?t.fromEquirectangular(o,h):t.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{const p=o.image;return c&&p&&p.height>0||u&&p&&s(p)?(t===null&&(t=new xo(n)),h=c?t.fromEquirectangular(o):t.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",r),h.texture):null}}}return o}function s(o){let l=0;const c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function mf(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&Vi("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function gf(n,e,t,i){const s={},r=new WeakMap;function a(h){const d=h.target;d.index!==null&&e.remove(d.index);for(const x in d.attributes)e.remove(d.attributes[x]);d.removeEventListener("dispose",a),delete s[d.id];const p=r.get(d);p&&(e.remove(p),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(h,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function l(h){const d=h.attributes;for(const p in d)e.update(d[p],n.ARRAY_BUFFER)}function c(h){const d=[],p=h.index,x=h.attributes.position;let g=0;if(p!==null){const b=p.array;g=p.version;for(let S=0,v=b.length;S<v;S+=3){const C=b[S+0],E=b[S+1],A=b[S+2];d.push(C,E,E,A,A,C)}}else if(x!==void 0){const b=x.array;g=x.version;for(let S=0,v=b.length/3-1;S<v;S+=3){const C=S+0,E=S+1,A=S+2;d.push(C,E,E,A,A,C)}}else return;const m=new(fl(d)?xl:gl)(d,1);m.version=g;const f=r.get(h);f&&e.remove(f),r.set(h,m)}function u(h){const d=r.get(h);if(d){const p=h.index;p!==null&&d.version<p.version&&c(h)}else c(h);return r.get(h)}return{get:o,update:l,getWireframeAttribute:u}}function xf(n,e,t){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,p){n.drawElements(i,p,r,d*a),t.update(p,i,1)}function c(d,p,x){x!==0&&(n.drawElementsInstanced(i,p,r,d*a,x),t.update(p,i,x))}function u(d,p,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,d,0,x);let m=0;for(let f=0;f<x;f++)m+=p[f];t.update(m,i,1)}function h(d,p,x,g){if(x===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)c(d[f]/a,p[f],g[f]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,r,d,0,g,0,x);let f=0;for(let b=0;b<x;b++)f+=p[b]*g[b];t.update(f,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function vf(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function _f(n,e,t){const i=new WeakMap,s=new tt;function r(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0;let d=i.get(o);if(d===void 0||d.count!==h){let y=function(){R.dispose(),i.delete(o),o.removeEventListener("dispose",y)};var p=y;d!==void 0&&d.texture.dispose();const x=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],b=o.morphAttributes.normal||[],S=o.morphAttributes.color||[];let v=0;x===!0&&(v=1),g===!0&&(v=2),m===!0&&(v=3);let C=o.attributes.position.count*v,E=1;C>e.maxTextureSize&&(E=Math.ceil(C/e.maxTextureSize),C=e.maxTextureSize);const A=new Float32Array(C*E*4*h),R=new pl(A,C,E,h);R.type=mi,R.needsUpdate=!0;const w=v*4;for(let P=0;P<h;P++){const B=f[P],O=b[P],X=S[P],Y=C*E*4*P;for(let W=0;W<B.count;W++){const K=W*w;x===!0&&(s.fromBufferAttribute(B,W),A[Y+K+0]=s.x,A[Y+K+1]=s.y,A[Y+K+2]=s.z,A[Y+K+3]=0),g===!0&&(s.fromBufferAttribute(O,W),A[Y+K+4]=s.x,A[Y+K+5]=s.y,A[Y+K+6]=s.z,A[Y+K+7]=0),m===!0&&(s.fromBufferAttribute(X,W),A[Y+K+8]=s.x,A[Y+K+9]=s.y,A[Y+K+10]=s.z,A[Y+K+11]=X.itemSize===4?s.w:1)}}d={count:h,texture:R,size:new Te(C,E)},i.set(o,d),o.addEventListener("dispose",y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let x=0;for(let m=0;m<c.length;m++)x+=c[m];const g=o.morphTargetsRelative?1:1-x;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function yf(n,e,t,i){let s=new WeakMap;function r(l){const c=i.render.frame,u=l.geometry,h=e.get(l,u);if(s.get(h)!==c&&(e.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return h}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}const Al=new Lt,Mo=new Sl(1,1),Cl=new pl,Rl=new qc,Pl=new yl,bo=[],So=[],wo=new Float32Array(16),To=new Float32Array(9),Eo=new Float32Array(4);function Cn(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let r=bo[s];if(r===void 0&&(r=new Float32Array(s),bo[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function _t(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function yt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Fs(n,e){let t=So[e];t===void 0&&(t=new Int32Array(e),So[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Mf(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function bf(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_t(t,e))return;n.uniform2fv(this.addr,e),yt(t,e)}}function Sf(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(_t(t,e))return;n.uniform3fv(this.addr,e),yt(t,e)}}function wf(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_t(t,e))return;n.uniform4fv(this.addr,e),yt(t,e)}}function Tf(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(_t(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),yt(t,e)}else{if(_t(t,i))return;Eo.set(i),n.uniformMatrix2fv(this.addr,!1,Eo),yt(t,i)}}function Ef(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(_t(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),yt(t,e)}else{if(_t(t,i))return;To.set(i),n.uniformMatrix3fv(this.addr,!1,To),yt(t,i)}}function Af(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(_t(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),yt(t,e)}else{if(_t(t,i))return;wo.set(i),n.uniformMatrix4fv(this.addr,!1,wo),yt(t,i)}}function Cf(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Rf(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_t(t,e))return;n.uniform2iv(this.addr,e),yt(t,e)}}function Pf(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_t(t,e))return;n.uniform3iv(this.addr,e),yt(t,e)}}function zf(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_t(t,e))return;n.uniform4iv(this.addr,e),yt(t,e)}}function If(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Df(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_t(t,e))return;n.uniform2uiv(this.addr,e),yt(t,e)}}function Lf(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_t(t,e))return;n.uniform3uiv(this.addr,e),yt(t,e)}}function Uf(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_t(t,e))return;n.uniform4uiv(this.addr,e),yt(t,e)}}function kf(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Mo.compareFunction=ul,r=Mo):r=Al,t.setTexture2D(e||r,s)}function Nf(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Rl,s)}function Ff(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Pl,s)}function Bf(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Cl,s)}function Of(n){switch(n){case 5126:return Mf;case 35664:return bf;case 35665:return Sf;case 35666:return wf;case 35674:return Tf;case 35675:return Ef;case 35676:return Af;case 5124:case 35670:return Cf;case 35667:case 35671:return Rf;case 35668:case 35672:return Pf;case 35669:case 35673:return zf;case 5125:return If;case 36294:return Df;case 36295:return Lf;case 36296:return Uf;case 35678:case 36198:case 36298:case 36306:case 35682:return kf;case 35679:case 36299:case 36307:return Nf;case 35680:case 36300:case 36308:case 36293:return Ff;case 36289:case 36303:case 36311:case 36292:return Bf}}function Hf(n,e){n.uniform1fv(this.addr,e)}function Gf(n,e){const t=Cn(e,this.size,2);n.uniform2fv(this.addr,t)}function Vf(n,e){const t=Cn(e,this.size,3);n.uniform3fv(this.addr,t)}function Wf(n,e){const t=Cn(e,this.size,4);n.uniform4fv(this.addr,t)}function Xf(n,e){const t=Cn(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function qf(n,e){const t=Cn(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Zf(n,e){const t=Cn(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Yf(n,e){n.uniform1iv(this.addr,e)}function $f(n,e){n.uniform2iv(this.addr,e)}function jf(n,e){n.uniform3iv(this.addr,e)}function Kf(n,e){n.uniform4iv(this.addr,e)}function Jf(n,e){n.uniform1uiv(this.addr,e)}function Qf(n,e){n.uniform2uiv(this.addr,e)}function ep(n,e){n.uniform3uiv(this.addr,e)}function tp(n,e){n.uniform4uiv(this.addr,e)}function ip(n,e,t){const i=this.cache,s=e.length,r=Fs(t,s);_t(i,r)||(n.uniform1iv(this.addr,r),yt(i,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Al,r[a])}function np(n,e,t){const i=this.cache,s=e.length,r=Fs(t,s);_t(i,r)||(n.uniform1iv(this.addr,r),yt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Rl,r[a])}function sp(n,e,t){const i=this.cache,s=e.length,r=Fs(t,s);_t(i,r)||(n.uniform1iv(this.addr,r),yt(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Pl,r[a])}function rp(n,e,t){const i=this.cache,s=e.length,r=Fs(t,s);_t(i,r)||(n.uniform1iv(this.addr,r),yt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Cl,r[a])}function ap(n){switch(n){case 5126:return Hf;case 35664:return Gf;case 35665:return Vf;case 35666:return Wf;case 35674:return Xf;case 35675:return qf;case 35676:return Zf;case 5124:case 35670:return Yf;case 35667:case 35671:return $f;case 35668:case 35672:return jf;case 35669:case 35673:return Kf;case 5125:return Jf;case 36294:return Qf;case 36295:return ep;case 36296:return tp;case 35678:case 36198:case 36298:case 36306:case 35682:return ip;case 35679:case 36299:case 36307:return np;case 35680:case 36300:case 36308:case 36293:return sp;case 36289:case 36303:case 36311:case 36292:return rp}}class op{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Of(t.type)}}class lp{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ap(t.type)}}class cp{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],i)}}}const xr=/(\w+)(\])?(\[|\.)?/g;function Ao(n,e){n.seq.push(e),n.map[e.id]=e}function hp(n,e,t){const i=n.name,s=i.length;for(xr.lastIndex=0;;){const r=xr.exec(i),a=xr.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Ao(t,c===void 0?new op(o,n,e):new lp(o,n,e));break}else{let h=t.map[o];h===void 0&&(h=new cp(o),Ao(t,h)),t=h}}}class Es{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);hp(r,a,this)}}setValue(e,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&i.push(a)}return i}}function Co(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const dp=37297;let up=0;function fp(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const Ro=new Le;function pp(n){qe._getMatrix(Ro,qe.workingColorSpace,n);const e=`mat3( ${Ro.elements.map(t=>t.toFixed(4))} )`;switch(qe.getTransfer(n)){case Ps:return[e,"LinearTransferOETF"];case Qe:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Po(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+fp(n.getShaderSource(e),a)}else return s}function mp(n,e){const t=pp(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function gp(n,e){let t;switch(e){case Yo:t="Linear";break;case $o:t="Reinhard";break;case jo:t="Cineon";break;case oa:t="ACESFilmic";break;case Jo:t="AgX";break;case Qo:t="Neutral";break;case Ko:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const vs=new I;function xp(){qe.getLuminanceCoefficients(vs);const n=vs.x.toFixed(4),e=vs.y.toFixed(4),t=vs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function vp(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Nn).join(`
`)}function _p(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function yp(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(e,s),a=r.name;let o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Nn(n){return n!==""}function zo(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Io(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Mp=/^[ \t]*#include +<([\w\d./]+)>/gm;function sa(n){return n.replace(Mp,Sp)}const bp=new Map;function Sp(n,e){let t=Ne[e];if(t===void 0){const i=bp.get(e);if(i!==void 0)t=Ne[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return sa(t)}const wp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Do(n){return n.replace(wp,Tp)}function Tp(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Lo(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Ep(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Xo?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===qo?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===pi&&(e="SHADOWMAP_TYPE_VSM"),e}function Ap(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case vn:case _n:e="ENVMAP_TYPE_CUBE";break;case ks:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Cp(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case _n:e="ENVMAP_MODE_REFRACTION";break}return e}function Rp(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Zo:e="ENVMAP_BLENDING_MULTIPLY";break;case lc:e="ENVMAP_BLENDING_MIX";break;case cc:e="ENVMAP_BLENDING_ADD";break}return e}function Pp(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function zp(n,e,t,i){const s=n.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=Ep(t),c=Ap(t),u=Cp(t),h=Rp(t),d=Pp(t),p=vp(t),x=_p(r),g=s.createProgram();let m,f,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Nn).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Nn).join(`
`),f.length>0&&(f+=`
`)):(m=[Lo(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Nn).join(`
`),f=[Lo(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Pi?"#define TONE_MAPPING":"",t.toneMapping!==Pi?Ne.tonemapping_pars_fragment:"",t.toneMapping!==Pi?gp("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ne.colorspace_pars_fragment,mp("linearToOutputTexel",t.outputColorSpace),xp(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Nn).join(`
`)),a=sa(a),a=zo(a,t),a=Io(a,t),o=sa(o),o=zo(o,t),o=Io(o,t),a=Do(a),o=Do(o),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===ka?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ka?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const S=b+m+a,v=b+f+o,C=Co(s,s.VERTEX_SHADER,S),E=Co(s,s.FRAGMENT_SHADER,v);s.attachShader(g,C),s.attachShader(g,E),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function A(P){if(n.debug.checkShaderErrors){const B=s.getProgramInfoLog(g).trim(),O=s.getShaderInfoLog(C).trim(),X=s.getShaderInfoLog(E).trim();let Y=!0,W=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(Y=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,C,E);else{const K=Po(s,C,"vertex"),G=Po(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+B+`
`+K+`
`+G)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(O===""||X==="")&&(W=!1);W&&(P.diagnostics={runnable:Y,programLog:B,vertexShader:{log:O,prefix:m},fragmentShader:{log:X,prefix:f}})}s.deleteShader(C),s.deleteShader(E),R=new Es(s,g),w=yp(s,g)}let R;this.getUniforms=function(){return R===void 0&&A(this),R};let w;this.getAttributes=function(){return w===void 0&&A(this),w};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(g,dp)),y},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=up++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=C,this.fragmentShader=E,this}let Ip=0;class Dp{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new Lp(e),t.set(e,i)),i}}class Lp{constructor(e){this.id=Ip++,this.code=e,this.usedTimes=0}}function Up(n,e,t,i,s,r,a){const o=new xa,l=new Dp,c=new Set,u=[],h=s.logarithmicDepthBuffer,d=s.vertexTextures;let p=s.precision;const x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(w){return c.add(w),w===0?"uv":`uv${w}`}function m(w,y,P,B,O){const X=B.fog,Y=O.geometry,W=w.isMeshStandardMaterial?B.environment:null,K=(w.isMeshStandardMaterial?t:e).get(w.envMap||W),G=K&&K.mapping===ks?K.image.height:null,ne=x[w.type];w.precision!==null&&(p=s.getMaxPrecision(w.precision),p!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",p,"instead."));const he=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,ve=he!==void 0?he.length:0;let Ce=0;Y.morphAttributes.position!==void 0&&(Ce=1),Y.morphAttributes.normal!==void 0&&(Ce=2),Y.morphAttributes.color!==void 0&&(Ce=3);let Be,Z,te,xe;if(ne){const Je=ni[ne];Be=Je.vertexShader,Z=Je.fragmentShader}else Be=w.vertexShader,Z=w.fragmentShader,l.update(w),te=l.getVertexShaderID(w),xe=l.getFragmentShaderID(w);const ae=n.getRenderTarget(),Ee=n.state.buffers.depth.getReversed(),Ye=O.isInstancedMesh===!0,Re=O.isBatchedMesh===!0,mt=!!w.map,ht=!!w.matcap,Oe=!!K,z=!!w.aoMap,Vt=!!w.lightMap,He=!!w.bumpMap,Ge=!!w.normalMap,be=!!w.displacementMap,at=!!w.emissiveMap,Me=!!w.metalnessMap,T=!!w.roughnessMap,_=w.anisotropy>0,N=w.clearcoat>0,$=w.dispersion>0,J=w.iridescence>0,q=w.sheen>0,_e=w.transmission>0,oe=_&&!!w.anisotropyMap,fe=N&&!!w.clearcoatMap,We=N&&!!w.clearcoatNormalMap,ee=N&&!!w.clearcoatRoughnessMap,pe=J&&!!w.iridescenceMap,Ae=J&&!!w.iridescenceThicknessMap,Pe=q&&!!w.sheenColorMap,me=q&&!!w.sheenRoughnessMap,Ve=!!w.specularMap,ke=!!w.specularColorMap,rt=!!w.specularIntensityMap,D=_e&&!!w.transmissionMap,se=_e&&!!w.thicknessMap,V=!!w.gradientMap,j=!!w.alphaMap,ce=w.alphaTest>0,le=!!w.alphaHash,De=!!w.extensions;let ut=Pi;w.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(ut=n.toneMapping);const At={shaderID:ne,shaderType:w.type,shaderName:w.name,vertexShader:Be,fragmentShader:Z,defines:w.defines,customVertexShaderID:te,customFragmentShaderID:xe,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:p,batching:Re,batchingColor:Re&&O._colorsTexture!==null,instancing:Ye,instancingColor:Ye&&O.instanceColor!==null,instancingMorph:Ye&&O.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ae===null?n.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:bn,alphaToCoverage:!!w.alphaToCoverage,map:mt,matcap:ht,envMap:Oe,envMapMode:Oe&&K.mapping,envMapCubeUVHeight:G,aoMap:z,lightMap:Vt,bumpMap:He,normalMap:Ge,displacementMap:d&&be,emissiveMap:at,normalMapObjectSpace:Ge&&w.normalMapType===fc,normalMapTangentSpace:Ge&&w.normalMapType===dl,metalnessMap:Me,roughnessMap:T,anisotropy:_,anisotropyMap:oe,clearcoat:N,clearcoatMap:fe,clearcoatNormalMap:We,clearcoatRoughnessMap:ee,dispersion:$,iridescence:J,iridescenceMap:pe,iridescenceThicknessMap:Ae,sheen:q,sheenColorMap:Pe,sheenRoughnessMap:me,specularMap:Ve,specularColorMap:ke,specularIntensityMap:rt,transmission:_e,transmissionMap:D,thicknessMap:se,gradientMap:V,opaque:w.transparent===!1&&w.blending===pn&&w.alphaToCoverage===!1,alphaMap:j,alphaTest:ce,alphaHash:le,combine:w.combine,mapUv:mt&&g(w.map.channel),aoMapUv:z&&g(w.aoMap.channel),lightMapUv:Vt&&g(w.lightMap.channel),bumpMapUv:He&&g(w.bumpMap.channel),normalMapUv:Ge&&g(w.normalMap.channel),displacementMapUv:be&&g(w.displacementMap.channel),emissiveMapUv:at&&g(w.emissiveMap.channel),metalnessMapUv:Me&&g(w.metalnessMap.channel),roughnessMapUv:T&&g(w.roughnessMap.channel),anisotropyMapUv:oe&&g(w.anisotropyMap.channel),clearcoatMapUv:fe&&g(w.clearcoatMap.channel),clearcoatNormalMapUv:We&&g(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ee&&g(w.clearcoatRoughnessMap.channel),iridescenceMapUv:pe&&g(w.iridescenceMap.channel),iridescenceThicknessMapUv:Ae&&g(w.iridescenceThicknessMap.channel),sheenColorMapUv:Pe&&g(w.sheenColorMap.channel),sheenRoughnessMapUv:me&&g(w.sheenRoughnessMap.channel),specularMapUv:Ve&&g(w.specularMap.channel),specularColorMapUv:ke&&g(w.specularColorMap.channel),specularIntensityMapUv:rt&&g(w.specularIntensityMap.channel),transmissionMapUv:D&&g(w.transmissionMap.channel),thicknessMapUv:se&&g(w.thicknessMap.channel),alphaMapUv:j&&g(w.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(Ge||_),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!Y.attributes.uv&&(mt||j),fog:!!X,useFog:w.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:Ee,skinning:O.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:ve,morphTextureStride:Ce,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:ut,decodeVideoTexture:mt&&w.map.isVideoTexture===!0&&qe.getTransfer(w.map.colorSpace)===Qe,decodeVideoTextureEmissive:at&&w.emissiveMap.isVideoTexture===!0&&qe.getTransfer(w.emissiveMap.colorSpace)===Qe,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===it,flipSided:w.side===Dt,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:De&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(De&&w.extensions.multiDraw===!0||Re)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return At.vertexUv1s=c.has(1),At.vertexUv2s=c.has(2),At.vertexUv3s=c.has(3),c.clear(),At}function f(w){const y=[];if(w.shaderID?y.push(w.shaderID):(y.push(w.customVertexShaderID),y.push(w.customFragmentShaderID)),w.defines!==void 0)for(const P in w.defines)y.push(P),y.push(w.defines[P]);return w.isRawShaderMaterial===!1&&(b(y,w),S(y,w),y.push(n.outputColorSpace)),y.push(w.customProgramCacheKey),y.join()}function b(w,y){w.push(y.precision),w.push(y.outputColorSpace),w.push(y.envMapMode),w.push(y.envMapCubeUVHeight),w.push(y.mapUv),w.push(y.alphaMapUv),w.push(y.lightMapUv),w.push(y.aoMapUv),w.push(y.bumpMapUv),w.push(y.normalMapUv),w.push(y.displacementMapUv),w.push(y.emissiveMapUv),w.push(y.metalnessMapUv),w.push(y.roughnessMapUv),w.push(y.anisotropyMapUv),w.push(y.clearcoatMapUv),w.push(y.clearcoatNormalMapUv),w.push(y.clearcoatRoughnessMapUv),w.push(y.iridescenceMapUv),w.push(y.iridescenceThicknessMapUv),w.push(y.sheenColorMapUv),w.push(y.sheenRoughnessMapUv),w.push(y.specularMapUv),w.push(y.specularColorMapUv),w.push(y.specularIntensityMapUv),w.push(y.transmissionMapUv),w.push(y.thicknessMapUv),w.push(y.combine),w.push(y.fogExp2),w.push(y.sizeAttenuation),w.push(y.morphTargetsCount),w.push(y.morphAttributeCount),w.push(y.numDirLights),w.push(y.numPointLights),w.push(y.numSpotLights),w.push(y.numSpotLightMaps),w.push(y.numHemiLights),w.push(y.numRectAreaLights),w.push(y.numDirLightShadows),w.push(y.numPointLightShadows),w.push(y.numSpotLightShadows),w.push(y.numSpotLightShadowsWithMaps),w.push(y.numLightProbes),w.push(y.shadowMapType),w.push(y.toneMapping),w.push(y.numClippingPlanes),w.push(y.numClipIntersection),w.push(y.depthPacking)}function S(w,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),w.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),w.push(o.mask)}function v(w){const y=x[w.type];let P;if(y){const B=ni[y];P=Vn.clone(B.uniforms)}else P=w.uniforms;return P}function C(w,y){let P;for(let B=0,O=u.length;B<O;B++){const X=u[B];if(X.cacheKey===y){P=X,++P.usedTimes;break}}return P===void 0&&(P=new zp(n,y,w,r),u.push(P)),P}function E(w){if(--w.usedTimes===0){const y=u.indexOf(w);u[y]=u[u.length-1],u.pop(),w.destroy()}}function A(w){l.remove(w)}function R(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:v,acquireProgram:C,releaseProgram:E,releaseShaderCache:A,programs:u,dispose:R}}function kp(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Np(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Uo(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function ko(){const n=[];let e=0;const t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(h,d,p,x,g,m){let f=n[e];return f===void 0?(f={id:h.id,object:h,geometry:d,material:p,groupOrder:x,renderOrder:h.renderOrder,z:g,group:m},n[e]=f):(f.id=h.id,f.object=h,f.geometry=d,f.material=p,f.groupOrder=x,f.renderOrder=h.renderOrder,f.z=g,f.group=m),e++,f}function o(h,d,p,x,g,m){const f=a(h,d,p,x,g,m);p.transmission>0?i.push(f):p.transparent===!0?s.push(f):t.push(f)}function l(h,d,p,x,g,m){const f=a(h,d,p,x,g,m);p.transmission>0?i.unshift(f):p.transparent===!0?s.unshift(f):t.unshift(f)}function c(h,d){t.length>1&&t.sort(h||Np),i.length>1&&i.sort(d||Uo),s.length>1&&s.sort(d||Uo)}function u(){for(let h=e,d=n.length;h<d;h++){const p=n[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:u,sort:c}}function Fp(){let n=new WeakMap;function e(i,s){const r=n.get(i);let a;return r===void 0?(a=new ko,n.set(i,[a])):s>=r.length?(a=new ko,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Bp(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new ye};break;case"SpotLight":t={position:new I,direction:new I,color:new ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new ye,groundColor:new ye};break;case"RectAreaLight":t={color:new ye,position:new I,halfWidth:new I,halfHeight:new I};break}return n[e.id]=t,t}}}function Op(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let Hp=0;function Gp(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Vp(n){const e=new Bp,t=Op(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new I);const s=new I,r=new lt,a=new lt;function o(c){let u=0,h=0,d=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let p=0,x=0,g=0,m=0,f=0,b=0,S=0,v=0,C=0,E=0,A=0;c.sort(Gp);for(let w=0,y=c.length;w<y;w++){const P=c[w],B=P.color,O=P.intensity,X=P.distance,Y=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)u+=B.r*O,h+=B.g*O,d+=B.b*O;else if(P.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(P.sh.coefficients[W],O);A++}else if(P.isDirectionalLight){const W=e.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const K=P.shadow,G=t.get(P);G.shadowIntensity=K.intensity,G.shadowBias=K.bias,G.shadowNormalBias=K.normalBias,G.shadowRadius=K.radius,G.shadowMapSize=K.mapSize,i.directionalShadow[p]=G,i.directionalShadowMap[p]=Y,i.directionalShadowMatrix[p]=P.shadow.matrix,b++}i.directional[p]=W,p++}else if(P.isSpotLight){const W=e.get(P);W.position.setFromMatrixPosition(P.matrixWorld),W.color.copy(B).multiplyScalar(O),W.distance=X,W.coneCos=Math.cos(P.angle),W.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),W.decay=P.decay,i.spot[g]=W;const K=P.shadow;if(P.map&&(i.spotLightMap[C]=P.map,C++,K.updateMatrices(P),P.castShadow&&E++),i.spotLightMatrix[g]=K.matrix,P.castShadow){const G=t.get(P);G.shadowIntensity=K.intensity,G.shadowBias=K.bias,G.shadowNormalBias=K.normalBias,G.shadowRadius=K.radius,G.shadowMapSize=K.mapSize,i.spotShadow[g]=G,i.spotShadowMap[g]=Y,v++}g++}else if(P.isRectAreaLight){const W=e.get(P);W.color.copy(B).multiplyScalar(O),W.halfWidth.set(P.width*.5,0,0),W.halfHeight.set(0,P.height*.5,0),i.rectArea[m]=W,m++}else if(P.isPointLight){const W=e.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),W.distance=P.distance,W.decay=P.decay,P.castShadow){const K=P.shadow,G=t.get(P);G.shadowIntensity=K.intensity,G.shadowBias=K.bias,G.shadowNormalBias=K.normalBias,G.shadowRadius=K.radius,G.shadowMapSize=K.mapSize,G.shadowCameraNear=K.camera.near,G.shadowCameraFar=K.camera.far,i.pointShadow[x]=G,i.pointShadowMap[x]=Y,i.pointShadowMatrix[x]=P.shadow.matrix,S++}i.point[x]=W,x++}else if(P.isHemisphereLight){const W=e.get(P);W.skyColor.copy(P.color).multiplyScalar(O),W.groundColor.copy(P.groundColor).multiplyScalar(O),i.hemi[f]=W,f++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ie.LTC_FLOAT_1,i.rectAreaLTC2=ie.LTC_FLOAT_2):(i.rectAreaLTC1=ie.LTC_HALF_1,i.rectAreaLTC2=ie.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=d;const R=i.hash;(R.directionalLength!==p||R.pointLength!==x||R.spotLength!==g||R.rectAreaLength!==m||R.hemiLength!==f||R.numDirectionalShadows!==b||R.numPointShadows!==S||R.numSpotShadows!==v||R.numSpotMaps!==C||R.numLightProbes!==A)&&(i.directional.length=p,i.spot.length=g,i.rectArea.length=m,i.point.length=x,i.hemi.length=f,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=b,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=v+C-E,i.spotLightMap.length=C,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=A,R.directionalLength=p,R.pointLength=x,R.spotLength=g,R.rectAreaLength=m,R.hemiLength=f,R.numDirectionalShadows=b,R.numPointShadows=S,R.numSpotShadows=v,R.numSpotMaps=C,R.numLightProbes=A,i.version=Hp++)}function l(c,u){let h=0,d=0,p=0,x=0,g=0;const m=u.matrixWorldInverse;for(let f=0,b=c.length;f<b;f++){const S=c[f];if(S.isDirectionalLight){const v=i.directional[h];v.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),h++}else if(S.isSpotLight){const v=i.spot[p];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),p++}else if(S.isRectAreaLight){const v=i.rectArea[x];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(m),a.identity(),r.copy(S.matrixWorld),r.premultiply(m),a.extractRotation(r),v.halfWidth.set(S.width*.5,0,0),v.halfHeight.set(0,S.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),x++}else if(S.isPointLight){const v=i.point[d];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(m),d++}else if(S.isHemisphereLight){const v=i.hemi[g];v.direction.setFromMatrixPosition(S.matrixWorld),v.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:i}}function No(n){const e=new Vp(n),t=[],i=[];function s(u){c.camera=u,t.length=0,i.length=0}function r(u){t.push(u)}function a(u){i.push(u)}function o(){e.setup(t)}function l(u){e.setupView(t,u)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Wp(n){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new No(n),e.set(s,[o])):r>=a.length?(o=new No(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const Xp=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,qp=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Zp(n,e,t){let i=new va;const s=new Te,r=new Te,a=new tt,o=new ph({depthPacking:uc}),l=new mh,c={},u=t.maxTextureSize,h={[zi]:Dt,[Dt]:zi,[it]:it},d=new vt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Te},radius:{value:4}},vertexShader:Xp,fragmentShader:qp}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const x=new Et;x.setAttribute("position",new kt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new k(x,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xo;let f=this.type;this.render=function(E,A,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;const w=n.getRenderTarget(),y=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),B=n.state;B.setBlending(xi),B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);const O=f!==pi&&this.type===pi,X=f===pi&&this.type!==pi;for(let Y=0,W=E.length;Y<W;Y++){const K=E[Y],G=K.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);const ne=G.getFrameExtents();if(s.multiply(ne),r.copy(G.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ne.x),s.x=r.x*ne.x,G.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ne.y),s.y=r.y*ne.y,G.mapSize.y=r.y)),G.map===null||O===!0||X===!0){const ve=this.type!==pi?{minFilter:ei,magFilter:ei}:{};G.map!==null&&G.map.dispose(),G.map=new ti(s.x,s.y,ve),G.map.texture.name=K.name+".shadowMap",G.camera.updateProjectionMatrix()}n.setRenderTarget(G.map),n.clear();const he=G.getViewportCount();for(let ve=0;ve<he;ve++){const Ce=G.getViewport(ve);a.set(r.x*Ce.x,r.y*Ce.y,r.x*Ce.z,r.y*Ce.w),B.viewport(a),G.updateMatrices(K,ve),i=G.getFrustum(),v(A,R,G.camera,K,this.type)}G.isPointLightShadow!==!0&&this.type===pi&&b(G,R),G.needsUpdate=!1}f=this.type,m.needsUpdate=!1,n.setRenderTarget(w,y,P)};function b(E,A){const R=e.update(g);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new ti(s.x,s.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(A,null,R,d,g,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(A,null,R,p,g,null)}function S(E,A,R,w){let y=null;const P=R.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(P!==void 0)y=P;else if(y=R.isPointLight===!0?l:o,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const B=y.uuid,O=A.uuid;let X=c[B];X===void 0&&(X={},c[B]=X);let Y=X[O];Y===void 0&&(Y=y.clone(),X[O]=Y,A.addEventListener("dispose",C)),y=Y}if(y.visible=A.visible,y.wireframe=A.wireframe,w===pi?y.side=A.shadowSide!==null?A.shadowSide:A.side:y.side=A.shadowSide!==null?A.shadowSide:h[A.side],y.alphaMap=A.alphaMap,y.alphaTest=A.alphaTest,y.map=A.map,y.clipShadows=A.clipShadows,y.clippingPlanes=A.clippingPlanes,y.clipIntersection=A.clipIntersection,y.displacementMap=A.displacementMap,y.displacementScale=A.displacementScale,y.displacementBias=A.displacementBias,y.wireframeLinewidth=A.wireframeLinewidth,y.linewidth=A.linewidth,R.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const B=n.properties.get(y);B.light=R}return y}function v(E,A,R,w,y){if(E.visible===!1)return;if(E.layers.test(A.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&y===pi)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,E.matrixWorld);const O=e.update(E),X=E.material;if(Array.isArray(X)){const Y=O.groups;for(let W=0,K=Y.length;W<K;W++){const G=Y[W],ne=X[G.materialIndex];if(ne&&ne.visible){const he=S(E,ne,w,y);E.onBeforeShadow(n,E,A,R,O,he,G),n.renderBufferDirect(R,null,O,he,E,G),E.onAfterShadow(n,E,A,R,O,he,G)}}}else if(X.visible){const Y=S(E,X,w,y);E.onBeforeShadow(n,E,A,R,O,Y,null),n.renderBufferDirect(R,null,O,Y,E,null),E.onAfterShadow(n,E,A,R,O,Y,null)}}const B=E.children;for(let O=0,X=B.length;O<X;O++)v(B[O],A,R,w,y)}function C(E){E.target.removeEventListener("dispose",C);for(const R in c){const w=c[R],y=E.target.uuid;y in w&&(w[y].dispose(),delete w[y])}}}const Yp={[yr]:Mr,[br]:Tr,[Sr]:Er,[xn]:wr,[Mr]:yr,[Tr]:br,[Er]:Sr,[wr]:xn};function $p(n,e){function t(){let D=!1;const se=new tt;let V=null;const j=new tt(0,0,0,0);return{setMask:function(ce){V!==ce&&!D&&(n.colorMask(ce,ce,ce,ce),V=ce)},setLocked:function(ce){D=ce},setClear:function(ce,le,De,ut,At){At===!0&&(ce*=ut,le*=ut,De*=ut),se.set(ce,le,De,ut),j.equals(se)===!1&&(n.clearColor(ce,le,De,ut),j.copy(se))},reset:function(){D=!1,V=null,j.set(-1,0,0,0)}}}function i(){let D=!1,se=!1,V=null,j=null,ce=null;return{setReversed:function(le){if(se!==le){const De=e.get("EXT_clip_control");se?De.clipControlEXT(De.LOWER_LEFT_EXT,De.ZERO_TO_ONE_EXT):De.clipControlEXT(De.LOWER_LEFT_EXT,De.NEGATIVE_ONE_TO_ONE_EXT);const ut=ce;ce=null,this.setClear(ut)}se=le},getReversed:function(){return se},setTest:function(le){le?ae(n.DEPTH_TEST):Ee(n.DEPTH_TEST)},setMask:function(le){V!==le&&!D&&(n.depthMask(le),V=le)},setFunc:function(le){if(se&&(le=Yp[le]),j!==le){switch(le){case yr:n.depthFunc(n.NEVER);break;case Mr:n.depthFunc(n.ALWAYS);break;case br:n.depthFunc(n.LESS);break;case xn:n.depthFunc(n.LEQUAL);break;case Sr:n.depthFunc(n.EQUAL);break;case wr:n.depthFunc(n.GEQUAL);break;case Tr:n.depthFunc(n.GREATER);break;case Er:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}j=le}},setLocked:function(le){D=le},setClear:function(le){ce!==le&&(se&&(le=1-le),n.clearDepth(le),ce=le)},reset:function(){D=!1,V=null,j=null,ce=null,se=!1}}}function s(){let D=!1,se=null,V=null,j=null,ce=null,le=null,De=null,ut=null,At=null;return{setTest:function(Je){D||(Je?ae(n.STENCIL_TEST):Ee(n.STENCIL_TEST))},setMask:function(Je){se!==Je&&!D&&(n.stencilMask(Je),se=Je)},setFunc:function(Je,Zt,oi){(V!==Je||j!==Zt||ce!==oi)&&(n.stencilFunc(Je,Zt,oi),V=Je,j=Zt,ce=oi)},setOp:function(Je,Zt,oi){(le!==Je||De!==Zt||ut!==oi)&&(n.stencilOp(Je,Zt,oi),le=Je,De=Zt,ut=oi)},setLocked:function(Je){D=Je},setClear:function(Je){At!==Je&&(n.clearStencil(Je),At=Je)},reset:function(){D=!1,se=null,V=null,j=null,ce=null,le=null,De=null,ut=null,At=null}}}const r=new t,a=new i,o=new s,l=new WeakMap,c=new WeakMap;let u={},h={},d=new WeakMap,p=[],x=null,g=!1,m=null,f=null,b=null,S=null,v=null,C=null,E=null,A=new ye(0,0,0),R=0,w=!1,y=null,P=null,B=null,O=null,X=null;const Y=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,K=0;const G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(G)[1]),W=K>=1):G.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),W=K>=2);let ne=null,he={};const ve=n.getParameter(n.SCISSOR_BOX),Ce=n.getParameter(n.VIEWPORT),Be=new tt().fromArray(ve),Z=new tt().fromArray(Ce);function te(D,se,V,j){const ce=new Uint8Array(4),le=n.createTexture();n.bindTexture(D,le),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let De=0;De<V;De++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(se,0,n.RGBA,1,1,j,0,n.RGBA,n.UNSIGNED_BYTE,ce):n.texImage2D(se+De,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ce);return le}const xe={};xe[n.TEXTURE_2D]=te(n.TEXTURE_2D,n.TEXTURE_2D,1),xe[n.TEXTURE_CUBE_MAP]=te(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),xe[n.TEXTURE_2D_ARRAY]=te(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),xe[n.TEXTURE_3D]=te(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ae(n.DEPTH_TEST),a.setFunc(xn),He(!1),Ge(za),ae(n.CULL_FACE),z(xi);function ae(D){u[D]!==!0&&(n.enable(D),u[D]=!0)}function Ee(D){u[D]!==!1&&(n.disable(D),u[D]=!1)}function Ye(D,se){return h[D]!==se?(n.bindFramebuffer(D,se),h[D]=se,D===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=se),D===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=se),!0):!1}function Re(D,se){let V=p,j=!1;if(D){V=d.get(se),V===void 0&&(V=[],d.set(se,V));const ce=D.textures;if(V.length!==ce.length||V[0]!==n.COLOR_ATTACHMENT0){for(let le=0,De=ce.length;le<De;le++)V[le]=n.COLOR_ATTACHMENT0+le;V.length=ce.length,j=!0}}else V[0]!==n.BACK&&(V[0]=n.BACK,j=!0);j&&n.drawBuffers(V)}function mt(D){return x!==D?(n.useProgram(D),x=D,!0):!1}const ht={[Xi]:n.FUNC_ADD,[Xl]:n.FUNC_SUBTRACT,[ql]:n.FUNC_REVERSE_SUBTRACT};ht[Zl]=n.MIN,ht[Yl]=n.MAX;const Oe={[$l]:n.ZERO,[jl]:n.ONE,[Kl]:n.SRC_COLOR,[vr]:n.SRC_ALPHA,[nc]:n.SRC_ALPHA_SATURATE,[tc]:n.DST_COLOR,[Ql]:n.DST_ALPHA,[Jl]:n.ONE_MINUS_SRC_COLOR,[_r]:n.ONE_MINUS_SRC_ALPHA,[ic]:n.ONE_MINUS_DST_COLOR,[ec]:n.ONE_MINUS_DST_ALPHA,[sc]:n.CONSTANT_COLOR,[rc]:n.ONE_MINUS_CONSTANT_COLOR,[ac]:n.CONSTANT_ALPHA,[oc]:n.ONE_MINUS_CONSTANT_ALPHA};function z(D,se,V,j,ce,le,De,ut,At,Je){if(D===xi){g===!0&&(Ee(n.BLEND),g=!1);return}if(g===!1&&(ae(n.BLEND),g=!0),D!==Wl){if(D!==m||Je!==w){if((f!==Xi||v!==Xi)&&(n.blendEquation(n.FUNC_ADD),f=Xi,v=Xi),Je)switch(D){case pn:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ot:n.blendFunc(n.ONE,n.ONE);break;case Ia:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Da:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case pn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ot:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Ia:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Da:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}b=null,S=null,C=null,E=null,A.set(0,0,0),R=0,m=D,w=Je}return}ce=ce||se,le=le||V,De=De||j,(se!==f||ce!==v)&&(n.blendEquationSeparate(ht[se],ht[ce]),f=se,v=ce),(V!==b||j!==S||le!==C||De!==E)&&(n.blendFuncSeparate(Oe[V],Oe[j],Oe[le],Oe[De]),b=V,S=j,C=le,E=De),(ut.equals(A)===!1||At!==R)&&(n.blendColor(ut.r,ut.g,ut.b,At),A.copy(ut),R=At),m=D,w=!1}function Vt(D,se){D.side===it?Ee(n.CULL_FACE):ae(n.CULL_FACE);let V=D.side===Dt;se&&(V=!V),He(V),D.blending===pn&&D.transparent===!1?z(xi):z(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);const j=D.stencilWrite;o.setTest(j),j&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),at(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?ae(n.SAMPLE_ALPHA_TO_COVERAGE):Ee(n.SAMPLE_ALPHA_TO_COVERAGE)}function He(D){y!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),y=D)}function Ge(D){D!==Gl?(ae(n.CULL_FACE),D!==P&&(D===za?n.cullFace(n.BACK):D===Vl?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ee(n.CULL_FACE),P=D}function be(D){D!==B&&(W&&n.lineWidth(D),B=D)}function at(D,se,V){D?(ae(n.POLYGON_OFFSET_FILL),(O!==se||X!==V)&&(n.polygonOffset(se,V),O=se,X=V)):Ee(n.POLYGON_OFFSET_FILL)}function Me(D){D?ae(n.SCISSOR_TEST):Ee(n.SCISSOR_TEST)}function T(D){D===void 0&&(D=n.TEXTURE0+Y-1),ne!==D&&(n.activeTexture(D),ne=D)}function _(D,se,V){V===void 0&&(ne===null?V=n.TEXTURE0+Y-1:V=ne);let j=he[V];j===void 0&&(j={type:void 0,texture:void 0},he[V]=j),(j.type!==D||j.texture!==se)&&(ne!==V&&(n.activeTexture(V),ne=V),n.bindTexture(D,se||xe[D]),j.type=D,j.texture=se)}function N(){const D=he[ne];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function $(){try{n.compressedTexImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function J(){try{n.compressedTexImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function q(){try{n.texSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function _e(){try{n.texSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function oe(){try{n.compressedTexSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function fe(){try{n.compressedTexSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function We(){try{n.texStorage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ee(){try{n.texStorage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function pe(){try{n.texImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ae(){try{n.texImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Pe(D){Be.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),Be.copy(D))}function me(D){Z.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),Z.copy(D))}function Ve(D,se){let V=c.get(se);V===void 0&&(V=new WeakMap,c.set(se,V));let j=V.get(D);j===void 0&&(j=n.getUniformBlockIndex(se,D.name),V.set(D,j))}function ke(D,se){const j=c.get(se).get(D);l.get(se)!==j&&(n.uniformBlockBinding(se,j,D.__bindingPointIndex),l.set(se,j))}function rt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},ne=null,he={},h={},d=new WeakMap,p=[],x=null,g=!1,m=null,f=null,b=null,S=null,v=null,C=null,E=null,A=new ye(0,0,0),R=0,w=!1,y=null,P=null,B=null,O=null,X=null,Be.set(0,0,n.canvas.width,n.canvas.height),Z.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ae,disable:Ee,bindFramebuffer:Ye,drawBuffers:Re,useProgram:mt,setBlending:z,setMaterial:Vt,setFlipSided:He,setCullFace:Ge,setLineWidth:be,setPolygonOffset:at,setScissorTest:Me,activeTexture:T,bindTexture:_,unbindTexture:N,compressedTexImage2D:$,compressedTexImage3D:J,texImage2D:pe,texImage3D:Ae,updateUBOMapping:Ve,uniformBlockBinding:ke,texStorage2D:We,texStorage3D:ee,texSubImage2D:q,texSubImage3D:_e,compressedTexSubImage2D:oe,compressedTexSubImage3D:fe,scissor:Pe,viewport:me,reset:rt}}function jp(n,e,t,i,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Te,u=new WeakMap;let h;const d=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(T,_){return p?new OffscreenCanvas(T,_):Is("canvas")}function g(T,_,N){let $=1;const J=Me(T);if((J.width>N||J.height>N)&&($=N/Math.max(J.width,J.height)),$<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const q=Math.floor($*J.width),_e=Math.floor($*J.height);h===void 0&&(h=x(q,_e));const oe=_?x(q,_e):h;return oe.width=q,oe.height=_e,oe.getContext("2d").drawImage(T,0,0,q,_e),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+q+"x"+_e+")."),oe}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),T;return T}function m(T){return T.generateMipmaps}function f(T){n.generateMipmap(T)}function b(T){return T.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?n.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(T,_,N,$,J=!1){if(T!==null){if(n[T]!==void 0)return n[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let q=_;if(_===n.RED&&(N===n.FLOAT&&(q=n.R32F),N===n.HALF_FLOAT&&(q=n.R16F),N===n.UNSIGNED_BYTE&&(q=n.R8)),_===n.RED_INTEGER&&(N===n.UNSIGNED_BYTE&&(q=n.R8UI),N===n.UNSIGNED_SHORT&&(q=n.R16UI),N===n.UNSIGNED_INT&&(q=n.R32UI),N===n.BYTE&&(q=n.R8I),N===n.SHORT&&(q=n.R16I),N===n.INT&&(q=n.R32I)),_===n.RG&&(N===n.FLOAT&&(q=n.RG32F),N===n.HALF_FLOAT&&(q=n.RG16F),N===n.UNSIGNED_BYTE&&(q=n.RG8)),_===n.RG_INTEGER&&(N===n.UNSIGNED_BYTE&&(q=n.RG8UI),N===n.UNSIGNED_SHORT&&(q=n.RG16UI),N===n.UNSIGNED_INT&&(q=n.RG32UI),N===n.BYTE&&(q=n.RG8I),N===n.SHORT&&(q=n.RG16I),N===n.INT&&(q=n.RG32I)),_===n.RGB_INTEGER&&(N===n.UNSIGNED_BYTE&&(q=n.RGB8UI),N===n.UNSIGNED_SHORT&&(q=n.RGB16UI),N===n.UNSIGNED_INT&&(q=n.RGB32UI),N===n.BYTE&&(q=n.RGB8I),N===n.SHORT&&(q=n.RGB16I),N===n.INT&&(q=n.RGB32I)),_===n.RGBA_INTEGER&&(N===n.UNSIGNED_BYTE&&(q=n.RGBA8UI),N===n.UNSIGNED_SHORT&&(q=n.RGBA16UI),N===n.UNSIGNED_INT&&(q=n.RGBA32UI),N===n.BYTE&&(q=n.RGBA8I),N===n.SHORT&&(q=n.RGBA16I),N===n.INT&&(q=n.RGBA32I)),_===n.RGB&&N===n.UNSIGNED_INT_5_9_9_9_REV&&(q=n.RGB9_E5),_===n.RGBA){const _e=J?Ps:qe.getTransfer($);N===n.FLOAT&&(q=n.RGBA32F),N===n.HALF_FLOAT&&(q=n.RGBA16F),N===n.UNSIGNED_BYTE&&(q=_e===Qe?n.SRGB8_ALPHA8:n.RGBA8),N===n.UNSIGNED_SHORT_4_4_4_4&&(q=n.RGBA4),N===n.UNSIGNED_SHORT_5_5_5_1&&(q=n.RGB5_A1)}return(q===n.R16F||q===n.R32F||q===n.RG16F||q===n.RG32F||q===n.RGBA16F||q===n.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function v(T,_){let N;return T?_===null||_===$i||_===yn?N=n.DEPTH24_STENCIL8:_===mi?N=n.DEPTH32F_STENCIL8:_===Hn&&(N=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===$i||_===yn?N=n.DEPTH_COMPONENT24:_===mi?N=n.DEPTH_COMPONENT32F:_===Hn&&(N=n.DEPTH_COMPONENT16),N}function C(T,_){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==ei&&T.minFilter!==si?Math.log2(Math.max(_.width,_.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?_.mipmaps.length:1}function E(T){const _=T.target;_.removeEventListener("dispose",E),R(_),_.isVideoTexture&&u.delete(_)}function A(T){const _=T.target;_.removeEventListener("dispose",A),y(_)}function R(T){const _=i.get(T);if(_.__webglInit===void 0)return;const N=T.source,$=d.get(N);if($){const J=$[_.__cacheKey];J.usedTimes--,J.usedTimes===0&&w(T),Object.keys($).length===0&&d.delete(N)}i.remove(T)}function w(T){const _=i.get(T);n.deleteTexture(_.__webglTexture);const N=T.source,$=d.get(N);delete $[_.__cacheKey],a.memory.textures--}function y(T){const _=i.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),i.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(_.__webglFramebuffer[$]))for(let J=0;J<_.__webglFramebuffer[$].length;J++)n.deleteFramebuffer(_.__webglFramebuffer[$][J]);else n.deleteFramebuffer(_.__webglFramebuffer[$]);_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer[$])}else{if(Array.isArray(_.__webglFramebuffer))for(let $=0;$<_.__webglFramebuffer.length;$++)n.deleteFramebuffer(_.__webglFramebuffer[$]);else n.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&n.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let $=0;$<_.__webglColorRenderbuffer.length;$++)_.__webglColorRenderbuffer[$]&&n.deleteRenderbuffer(_.__webglColorRenderbuffer[$]);_.__webglDepthRenderbuffer&&n.deleteRenderbuffer(_.__webglDepthRenderbuffer)}const N=T.textures;for(let $=0,J=N.length;$<J;$++){const q=i.get(N[$]);q.__webglTexture&&(n.deleteTexture(q.__webglTexture),a.memory.textures--),i.remove(N[$])}i.remove(T)}let P=0;function B(){P=0}function O(){const T=P;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),P+=1,T}function X(T){const _=[];return _.push(T.wrapS),_.push(T.wrapT),_.push(T.wrapR||0),_.push(T.magFilter),_.push(T.minFilter),_.push(T.anisotropy),_.push(T.internalFormat),_.push(T.format),_.push(T.type),_.push(T.generateMipmaps),_.push(T.premultiplyAlpha),_.push(T.flipY),_.push(T.unpackAlignment),_.push(T.colorSpace),_.join()}function Y(T,_){const N=i.get(T);if(T.isVideoTexture&&be(T),T.isRenderTargetTexture===!1&&T.version>0&&N.__version!==T.version){const $=T.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(N,T,_);return}}t.bindTexture(n.TEXTURE_2D,N.__webglTexture,n.TEXTURE0+_)}function W(T,_){const N=i.get(T);if(T.version>0&&N.__version!==T.version){Z(N,T,_);return}t.bindTexture(n.TEXTURE_2D_ARRAY,N.__webglTexture,n.TEXTURE0+_)}function K(T,_){const N=i.get(T);if(T.version>0&&N.__version!==T.version){Z(N,T,_);return}t.bindTexture(n.TEXTURE_3D,N.__webglTexture,n.TEXTURE0+_)}function G(T,_){const N=i.get(T);if(T.version>0&&N.__version!==T.version){te(N,T,_);return}t.bindTexture(n.TEXTURE_CUBE_MAP,N.__webglTexture,n.TEXTURE0+_)}const ne={[On]:n.REPEAT,[Zi]:n.CLAMP_TO_EDGE,[Rr]:n.MIRRORED_REPEAT},he={[ei]:n.NEAREST,[hc]:n.NEAREST_MIPMAP_NEAREST,[jn]:n.NEAREST_MIPMAP_LINEAR,[si]:n.LINEAR,[Gs]:n.LINEAR_MIPMAP_NEAREST,[Yi]:n.LINEAR_MIPMAP_LINEAR},ve={[pc]:n.NEVER,[yc]:n.ALWAYS,[mc]:n.LESS,[ul]:n.LEQUAL,[gc]:n.EQUAL,[_c]:n.GEQUAL,[xc]:n.GREATER,[vc]:n.NOTEQUAL};function Ce(T,_){if(_.type===mi&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===si||_.magFilter===Gs||_.magFilter===jn||_.magFilter===Yi||_.minFilter===si||_.minFilter===Gs||_.minFilter===jn||_.minFilter===Yi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(T,n.TEXTURE_WRAP_S,ne[_.wrapS]),n.texParameteri(T,n.TEXTURE_WRAP_T,ne[_.wrapT]),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,ne[_.wrapR]),n.texParameteri(T,n.TEXTURE_MAG_FILTER,he[_.magFilter]),n.texParameteri(T,n.TEXTURE_MIN_FILTER,he[_.minFilter]),_.compareFunction&&(n.texParameteri(T,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(T,n.TEXTURE_COMPARE_FUNC,ve[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===ei||_.minFilter!==jn&&_.minFilter!==Yi||_.type===mi&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||i.get(_).__currentAnisotropy){const N=e.get("EXT_texture_filter_anisotropic");n.texParameterf(T,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),i.get(_).__currentAnisotropy=_.anisotropy}}}function Be(T,_){let N=!1;T.__webglInit===void 0&&(T.__webglInit=!0,_.addEventListener("dispose",E));const $=_.source;let J=d.get($);J===void 0&&(J={},d.set($,J));const q=X(_);if(q!==T.__cacheKey){J[q]===void 0&&(J[q]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,N=!0),J[q].usedTimes++;const _e=J[T.__cacheKey];_e!==void 0&&(J[T.__cacheKey].usedTimes--,_e.usedTimes===0&&w(_)),T.__cacheKey=q,T.__webglTexture=J[q].texture}return N}function Z(T,_,N){let $=n.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&($=n.TEXTURE_2D_ARRAY),_.isData3DTexture&&($=n.TEXTURE_3D);const J=Be(T,_),q=_.source;t.bindTexture($,T.__webglTexture,n.TEXTURE0+N);const _e=i.get(q);if(q.version!==_e.__version||J===!0){t.activeTexture(n.TEXTURE0+N);const oe=qe.getPrimaries(qe.workingColorSpace),fe=_.colorSpace===Ri?null:qe.getPrimaries(_.colorSpace),We=_.colorSpace===Ri||oe===fe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,We);let ee=g(_.image,!1,s.maxTextureSize);ee=at(_,ee);const pe=r.convert(_.format,_.colorSpace),Ae=r.convert(_.type);let Pe=S(_.internalFormat,pe,Ae,_.colorSpace,_.isVideoTexture);Ce($,_);let me;const Ve=_.mipmaps,ke=_.isVideoTexture!==!0,rt=_e.__version===void 0||J===!0,D=q.dataReady,se=C(_,ee);if(_.isDepthTexture)Pe=v(_.format===Mn,_.type),rt&&(ke?t.texStorage2D(n.TEXTURE_2D,1,Pe,ee.width,ee.height):t.texImage2D(n.TEXTURE_2D,0,Pe,ee.width,ee.height,0,pe,Ae,null));else if(_.isDataTexture)if(Ve.length>0){ke&&rt&&t.texStorage2D(n.TEXTURE_2D,se,Pe,Ve[0].width,Ve[0].height);for(let V=0,j=Ve.length;V<j;V++)me=Ve[V],ke?D&&t.texSubImage2D(n.TEXTURE_2D,V,0,0,me.width,me.height,pe,Ae,me.data):t.texImage2D(n.TEXTURE_2D,V,Pe,me.width,me.height,0,pe,Ae,me.data);_.generateMipmaps=!1}else ke?(rt&&t.texStorage2D(n.TEXTURE_2D,se,Pe,ee.width,ee.height),D&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ee.width,ee.height,pe,Ae,ee.data)):t.texImage2D(n.TEXTURE_2D,0,Pe,ee.width,ee.height,0,pe,Ae,ee.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){ke&&rt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,se,Pe,Ve[0].width,Ve[0].height,ee.depth);for(let V=0,j=Ve.length;V<j;V++)if(me=Ve[V],_.format!==Qt)if(pe!==null)if(ke){if(D)if(_.layerUpdates.size>0){const ce=fo(me.width,me.height,_.format,_.type);for(const le of _.layerUpdates){const De=me.data.subarray(le*ce/me.data.BYTES_PER_ELEMENT,(le+1)*ce/me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,V,0,0,le,me.width,me.height,1,pe,De)}_.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,V,0,0,0,me.width,me.height,ee.depth,pe,me.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,V,Pe,me.width,me.height,ee.depth,0,me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ke?D&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,V,0,0,0,me.width,me.height,ee.depth,pe,Ae,me.data):t.texImage3D(n.TEXTURE_2D_ARRAY,V,Pe,me.width,me.height,ee.depth,0,pe,Ae,me.data)}else{ke&&rt&&t.texStorage2D(n.TEXTURE_2D,se,Pe,Ve[0].width,Ve[0].height);for(let V=0,j=Ve.length;V<j;V++)me=Ve[V],_.format!==Qt?pe!==null?ke?D&&t.compressedTexSubImage2D(n.TEXTURE_2D,V,0,0,me.width,me.height,pe,me.data):t.compressedTexImage2D(n.TEXTURE_2D,V,Pe,me.width,me.height,0,me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ke?D&&t.texSubImage2D(n.TEXTURE_2D,V,0,0,me.width,me.height,pe,Ae,me.data):t.texImage2D(n.TEXTURE_2D,V,Pe,me.width,me.height,0,pe,Ae,me.data)}else if(_.isDataArrayTexture)if(ke){if(rt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,se,Pe,ee.width,ee.height,ee.depth),D)if(_.layerUpdates.size>0){const V=fo(ee.width,ee.height,_.format,_.type);for(const j of _.layerUpdates){const ce=ee.data.subarray(j*V/ee.data.BYTES_PER_ELEMENT,(j+1)*V/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,j,ee.width,ee.height,1,pe,Ae,ce)}_.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,pe,Ae,ee.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Pe,ee.width,ee.height,ee.depth,0,pe,Ae,ee.data);else if(_.isData3DTexture)ke?(rt&&t.texStorage3D(n.TEXTURE_3D,se,Pe,ee.width,ee.height,ee.depth),D&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,pe,Ae,ee.data)):t.texImage3D(n.TEXTURE_3D,0,Pe,ee.width,ee.height,ee.depth,0,pe,Ae,ee.data);else if(_.isFramebufferTexture){if(rt)if(ke)t.texStorage2D(n.TEXTURE_2D,se,Pe,ee.width,ee.height);else{let V=ee.width,j=ee.height;for(let ce=0;ce<se;ce++)t.texImage2D(n.TEXTURE_2D,ce,Pe,V,j,0,pe,Ae,null),V>>=1,j>>=1}}else if(Ve.length>0){if(ke&&rt){const V=Me(Ve[0]);t.texStorage2D(n.TEXTURE_2D,se,Pe,V.width,V.height)}for(let V=0,j=Ve.length;V<j;V++)me=Ve[V],ke?D&&t.texSubImage2D(n.TEXTURE_2D,V,0,0,pe,Ae,me):t.texImage2D(n.TEXTURE_2D,V,Pe,pe,Ae,me);_.generateMipmaps=!1}else if(ke){if(rt){const V=Me(ee);t.texStorage2D(n.TEXTURE_2D,se,Pe,V.width,V.height)}D&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,pe,Ae,ee)}else t.texImage2D(n.TEXTURE_2D,0,Pe,pe,Ae,ee);m(_)&&f($),_e.__version=q.version,_.onUpdate&&_.onUpdate(_)}T.__version=_.version}function te(T,_,N){if(_.image.length!==6)return;const $=Be(T,_),J=_.source;t.bindTexture(n.TEXTURE_CUBE_MAP,T.__webglTexture,n.TEXTURE0+N);const q=i.get(J);if(J.version!==q.__version||$===!0){t.activeTexture(n.TEXTURE0+N);const _e=qe.getPrimaries(qe.workingColorSpace),oe=_.colorSpace===Ri?null:qe.getPrimaries(_.colorSpace),fe=_.colorSpace===Ri||_e===oe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe);const We=_.isCompressedTexture||_.image[0].isCompressedTexture,ee=_.image[0]&&_.image[0].isDataTexture,pe=[];for(let j=0;j<6;j++)!We&&!ee?pe[j]=g(_.image[j],!0,s.maxCubemapSize):pe[j]=ee?_.image[j].image:_.image[j],pe[j]=at(_,pe[j]);const Ae=pe[0],Pe=r.convert(_.format,_.colorSpace),me=r.convert(_.type),Ve=S(_.internalFormat,Pe,me,_.colorSpace),ke=_.isVideoTexture!==!0,rt=q.__version===void 0||$===!0,D=J.dataReady;let se=C(_,Ae);Ce(n.TEXTURE_CUBE_MAP,_);let V;if(We){ke&&rt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,se,Ve,Ae.width,Ae.height);for(let j=0;j<6;j++){V=pe[j].mipmaps;for(let ce=0;ce<V.length;ce++){const le=V[ce];_.format!==Qt?Pe!==null?ke?D&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,ce,0,0,le.width,le.height,Pe,le.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,ce,Ve,le.width,le.height,0,le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ke?D&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,ce,0,0,le.width,le.height,Pe,me,le.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,ce,Ve,le.width,le.height,0,Pe,me,le.data)}}}else{if(V=_.mipmaps,ke&&rt){V.length>0&&se++;const j=Me(pe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,se,Ve,j.width,j.height)}for(let j=0;j<6;j++)if(ee){ke?D&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,pe[j].width,pe[j].height,Pe,me,pe[j].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Ve,pe[j].width,pe[j].height,0,Pe,me,pe[j].data);for(let ce=0;ce<V.length;ce++){const De=V[ce].image[j].image;ke?D&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,ce+1,0,0,De.width,De.height,Pe,me,De.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,ce+1,Ve,De.width,De.height,0,Pe,me,De.data)}}else{ke?D&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Pe,me,pe[j]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Ve,Pe,me,pe[j]);for(let ce=0;ce<V.length;ce++){const le=V[ce];ke?D&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,ce+1,0,0,Pe,me,le.image[j]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,ce+1,Ve,Pe,me,le.image[j])}}}m(_)&&f(n.TEXTURE_CUBE_MAP),q.__version=J.version,_.onUpdate&&_.onUpdate(_)}T.__version=_.version}function xe(T,_,N,$,J,q){const _e=r.convert(N.format,N.colorSpace),oe=r.convert(N.type),fe=S(N.internalFormat,_e,oe,N.colorSpace),We=i.get(_),ee=i.get(N);if(ee.__renderTarget=_,!We.__hasExternalTextures){const pe=Math.max(1,_.width>>q),Ae=Math.max(1,_.height>>q);J===n.TEXTURE_3D||J===n.TEXTURE_2D_ARRAY?t.texImage3D(J,q,fe,pe,Ae,_.depth,0,_e,oe,null):t.texImage2D(J,q,fe,pe,Ae,0,_e,oe,null)}t.bindFramebuffer(n.FRAMEBUFFER,T),Ge(_)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,$,J,ee.__webglTexture,0,He(_)):(J===n.TEXTURE_2D||J>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,$,J,ee.__webglTexture,q),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ae(T,_,N){if(n.bindRenderbuffer(n.RENDERBUFFER,T),_.depthBuffer){const $=_.depthTexture,J=$&&$.isDepthTexture?$.type:null,q=v(_.stencilBuffer,J),_e=_.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,oe=He(_);Ge(_)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,oe,q,_.width,_.height):N?n.renderbufferStorageMultisample(n.RENDERBUFFER,oe,q,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,q,_.width,_.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,_e,n.RENDERBUFFER,T)}else{const $=_.textures;for(let J=0;J<$.length;J++){const q=$[J],_e=r.convert(q.format,q.colorSpace),oe=r.convert(q.type),fe=S(q.internalFormat,_e,oe,q.colorSpace),We=He(_);N&&Ge(_)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,We,fe,_.width,_.height):Ge(_)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,We,fe,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,fe,_.width,_.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ee(T,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,T),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const $=i.get(_.depthTexture);$.__renderTarget=_,(!$.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),Y(_.depthTexture,0);const J=$.__webglTexture,q=He(_);if(_.depthTexture.format===mn)Ge(_)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,J,0,q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,J,0);else if(_.depthTexture.format===Mn)Ge(_)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,J,0,q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function Ye(T){const _=i.get(T),N=T.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==T.depthTexture){const $=T.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),$){const J=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,$.removeEventListener("dispose",J)};$.addEventListener("dispose",J),_.__depthDisposeCallback=J}_.__boundDepthTexture=$}if(T.depthTexture&&!_.__autoAllocateDepthBuffer){if(N)throw new Error("target.depthTexture not supported in Cube render targets");Ee(_.__webglFramebuffer,T)}else if(N){_.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[$]),_.__webglDepthbuffer[$]===void 0)_.__webglDepthbuffer[$]=n.createRenderbuffer(),ae(_.__webglDepthbuffer[$],T,!1);else{const J=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,q=_.__webglDepthbuffer[$];n.bindRenderbuffer(n.RENDERBUFFER,q),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,q)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=n.createRenderbuffer(),ae(_.__webglDepthbuffer,T,!1);else{const $=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,J=_.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,J),n.framebufferRenderbuffer(n.FRAMEBUFFER,$,n.RENDERBUFFER,J)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Re(T,_,N){const $=i.get(T);_!==void 0&&xe($.__webglFramebuffer,T,T.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),N!==void 0&&Ye(T)}function mt(T){const _=T.texture,N=i.get(T),$=i.get(_);T.addEventListener("dispose",A);const J=T.textures,q=T.isWebGLCubeRenderTarget===!0,_e=J.length>1;if(_e||($.__webglTexture===void 0&&($.__webglTexture=n.createTexture()),$.__version=_.version,a.memory.textures++),q){N.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(_.mipmaps&&_.mipmaps.length>0){N.__webglFramebuffer[oe]=[];for(let fe=0;fe<_.mipmaps.length;fe++)N.__webglFramebuffer[oe][fe]=n.createFramebuffer()}else N.__webglFramebuffer[oe]=n.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){N.__webglFramebuffer=[];for(let oe=0;oe<_.mipmaps.length;oe++)N.__webglFramebuffer[oe]=n.createFramebuffer()}else N.__webglFramebuffer=n.createFramebuffer();if(_e)for(let oe=0,fe=J.length;oe<fe;oe++){const We=i.get(J[oe]);We.__webglTexture===void 0&&(We.__webglTexture=n.createTexture(),a.memory.textures++)}if(T.samples>0&&Ge(T)===!1){N.__webglMultisampledFramebuffer=n.createFramebuffer(),N.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let oe=0;oe<J.length;oe++){const fe=J[oe];N.__webglColorRenderbuffer[oe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,N.__webglColorRenderbuffer[oe]);const We=r.convert(fe.format,fe.colorSpace),ee=r.convert(fe.type),pe=S(fe.internalFormat,We,ee,fe.colorSpace,T.isXRRenderTarget===!0),Ae=He(T);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ae,pe,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+oe,n.RENDERBUFFER,N.__webglColorRenderbuffer[oe])}n.bindRenderbuffer(n.RENDERBUFFER,null),T.depthBuffer&&(N.__webglDepthRenderbuffer=n.createRenderbuffer(),ae(N.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(q){t.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture),Ce(n.TEXTURE_CUBE_MAP,_);for(let oe=0;oe<6;oe++)if(_.mipmaps&&_.mipmaps.length>0)for(let fe=0;fe<_.mipmaps.length;fe++)xe(N.__webglFramebuffer[oe][fe],T,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,fe);else xe(N.__webglFramebuffer[oe],T,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);m(_)&&f(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(_e){for(let oe=0,fe=J.length;oe<fe;oe++){const We=J[oe],ee=i.get(We);t.bindTexture(n.TEXTURE_2D,ee.__webglTexture),Ce(n.TEXTURE_2D,We),xe(N.__webglFramebuffer,T,We,n.COLOR_ATTACHMENT0+oe,n.TEXTURE_2D,0),m(We)&&f(n.TEXTURE_2D)}t.unbindTexture()}else{let oe=n.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(oe=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(oe,$.__webglTexture),Ce(oe,_),_.mipmaps&&_.mipmaps.length>0)for(let fe=0;fe<_.mipmaps.length;fe++)xe(N.__webglFramebuffer[fe],T,_,n.COLOR_ATTACHMENT0,oe,fe);else xe(N.__webglFramebuffer,T,_,n.COLOR_ATTACHMENT0,oe,0);m(_)&&f(oe),t.unbindTexture()}T.depthBuffer&&Ye(T)}function ht(T){const _=T.textures;for(let N=0,$=_.length;N<$;N++){const J=_[N];if(m(J)){const q=b(T),_e=i.get(J).__webglTexture;t.bindTexture(q,_e),f(q),t.unbindTexture()}}}const Oe=[],z=[];function Vt(T){if(T.samples>0){if(Ge(T)===!1){const _=T.textures,N=T.width,$=T.height;let J=n.COLOR_BUFFER_BIT;const q=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_e=i.get(T),oe=_.length>1;if(oe)for(let fe=0;fe<_.length;fe++)t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,_e.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let fe=0;fe<_.length;fe++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(J|=n.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(J|=n.STENCIL_BUFFER_BIT)),oe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,_e.__webglColorRenderbuffer[fe]);const We=i.get(_[fe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,We,0)}n.blitFramebuffer(0,0,N,$,0,0,N,$,J,n.NEAREST),l===!0&&(Oe.length=0,z.length=0,Oe.push(n.COLOR_ATTACHMENT0+fe),T.depthBuffer&&T.resolveDepthBuffer===!1&&(Oe.push(q),z.push(q),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,z)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Oe))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),oe)for(let fe=0;fe<_.length;fe++){t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,_e.__webglColorRenderbuffer[fe]);const We=i.get(_[fe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.TEXTURE_2D,We,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){const _=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[_])}}}function He(T){return Math.min(s.maxSamples,T.samples)}function Ge(T){const _=i.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function be(T){const _=a.render.frame;u.get(T)!==_&&(u.set(T,_),T.update())}function at(T,_){const N=T.colorSpace,$=T.format,J=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||N!==bn&&N!==Ri&&(qe.getTransfer(N)===Qe?($!==Qt||J!==yi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",N)),_}function Me(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=B,this.setTexture2D=Y,this.setTexture2DArray=W,this.setTexture3D=K,this.setTextureCube=G,this.rebindTextures=Re,this.setupRenderTarget=mt,this.updateRenderTargetMipmap=ht,this.updateMultisampleRenderTarget=Vt,this.setupDepthRenderbuffer=Ye,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=Ge}function Kp(n,e){function t(i,s=Ri){let r;const a=qe.getTransfer(s);if(i===yi)return n.UNSIGNED_BYTE;if(i===ca)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ha)return n.UNSIGNED_SHORT_5_5_5_1;if(i===nl)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===tl)return n.BYTE;if(i===il)return n.SHORT;if(i===Hn)return n.UNSIGNED_SHORT;if(i===la)return n.INT;if(i===$i)return n.UNSIGNED_INT;if(i===mi)return n.FLOAT;if(i===vi)return n.HALF_FLOAT;if(i===sl)return n.ALPHA;if(i===rl)return n.RGB;if(i===Qt)return n.RGBA;if(i===al)return n.LUMINANCE;if(i===ol)return n.LUMINANCE_ALPHA;if(i===mn)return n.DEPTH_COMPONENT;if(i===Mn)return n.DEPTH_STENCIL;if(i===ll)return n.RED;if(i===da)return n.RED_INTEGER;if(i===cl)return n.RG;if(i===ua)return n.RG_INTEGER;if(i===fa)return n.RGBA_INTEGER;if(i===Ms||i===bs||i===Ss||i===ws)if(a===Qe)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ms)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===bs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ss)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ws)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ms)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===bs)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ss)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ws)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Pr||i===zr||i===Ir||i===Dr)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Pr)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===zr)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ir)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Dr)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Lr||i===Ur||i===kr)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Lr||i===Ur)return a===Qe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===kr)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Nr||i===Fr||i===Br||i===Or||i===Hr||i===Gr||i===Vr||i===Wr||i===Xr||i===qr||i===Zr||i===Yr||i===$r||i===jr)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Nr)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Fr)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Br)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Or)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Hr)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Gr)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Vr)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Wr)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Xr)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===qr)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Zr)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Yr)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===$r)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===jr)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ts||i===Kr||i===Jr)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Ts)return a===Qe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Kr)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Jr)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===hl||i===Qr||i===ea||i===ta)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ts)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Qr)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ea)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ta)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===yn?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const Jp=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Qp=`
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

}`;class em{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){const s=new Lt,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!==i.depthNear||t.depthFar!==i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new vt({vertexShader:Jp,fragmentShader:Qp,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new k(new Gt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class tm extends Tn{constructor(e,t){super();const i=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,d=null,p=null,x=null;const g=new em,m=t.getContextAttributes();let f=null,b=null;const S=[],v=[],C=new Te;let E=null;const A=new Ht;A.viewport=new tt;const R=new Ht;R.viewport=new tt;const w=[A,R],y=new _h;let P=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let te=S[Z];return te===void 0&&(te=new lr,S[Z]=te),te.getTargetRaySpace()},this.getControllerGrip=function(Z){let te=S[Z];return te===void 0&&(te=new lr,S[Z]=te),te.getGripSpace()},this.getHand=function(Z){let te=S[Z];return te===void 0&&(te=new lr,S[Z]=te),te.getHandSpace()};function O(Z){const te=v.indexOf(Z.inputSource);if(te===-1)return;const xe=S[te];xe!==void 0&&(xe.update(Z.inputSource,Z.frame,c||a),xe.dispatchEvent({type:Z.type,data:Z.inputSource}))}function X(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",Y);for(let Z=0;Z<S.length;Z++){const te=v[Z];te!==null&&(v[Z]=null,S[Z].disconnect(te))}P=null,B=null,g.reset(),e.setRenderTarget(f),p=null,d=null,h=null,s=null,b=null,Be.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return h},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(f=e.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",X),s.addEventListener("inputsourceschange",Y),m.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(C),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let xe=null,ae=null,Ee=null;m.depth&&(Ee=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,xe=m.stencil?Mn:mn,ae=m.stencil?yn:$i);const Ye={colorFormat:t.RGBA8,depthFormat:Ee,scaleFactor:r};h=new XRWebGLBinding(s,t),d=h.createProjectionLayer(Ye),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new ti(d.textureWidth,d.textureHeight,{format:Qt,type:yi,depthTexture:new Sl(d.textureWidth,d.textureHeight,ae,void 0,void 0,void 0,void 0,void 0,void 0,xe),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const xe={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,xe),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new ti(p.framebufferWidth,p.framebufferHeight,{format:Qt,type:yi,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Be.setContext(s),Be.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Y(Z){for(let te=0;te<Z.removed.length;te++){const xe=Z.removed[te],ae=v.indexOf(xe);ae>=0&&(v[ae]=null,S[ae].disconnect(xe))}for(let te=0;te<Z.added.length;te++){const xe=Z.added[te];let ae=v.indexOf(xe);if(ae===-1){for(let Ye=0;Ye<S.length;Ye++)if(Ye>=v.length){v.push(xe),ae=Ye;break}else if(v[Ye]===null){v[Ye]=xe,ae=Ye;break}if(ae===-1)break}const Ee=S[ae];Ee&&Ee.connect(xe)}}const W=new I,K=new I;function G(Z,te,xe){W.setFromMatrixPosition(te.matrixWorld),K.setFromMatrixPosition(xe.matrixWorld);const ae=W.distanceTo(K),Ee=te.projectionMatrix.elements,Ye=xe.projectionMatrix.elements,Re=Ee[14]/(Ee[10]-1),mt=Ee[14]/(Ee[10]+1),ht=(Ee[9]+1)/Ee[5],Oe=(Ee[9]-1)/Ee[5],z=(Ee[8]-1)/Ee[0],Vt=(Ye[8]+1)/Ye[0],He=Re*z,Ge=Re*Vt,be=ae/(-z+Vt),at=be*-z;if(te.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(at),Z.translateZ(be),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Ee[10]===-1)Z.projectionMatrix.copy(te.projectionMatrix),Z.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{const Me=Re+be,T=mt+be,_=He-at,N=Ge+(ae-at),$=ht*mt/T*Me,J=Oe*mt/T*Me;Z.projectionMatrix.makePerspective(_,N,$,J,Me,T),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function ne(Z,te){te===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(te.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let te=Z.near,xe=Z.far;g.texture!==null&&(g.depthNear>0&&(te=g.depthNear),g.depthFar>0&&(xe=g.depthFar)),y.near=R.near=A.near=te,y.far=R.far=A.far=xe,(P!==y.near||B!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),P=y.near,B=y.far),A.layers.mask=Z.layers.mask|2,R.layers.mask=Z.layers.mask|4,y.layers.mask=A.layers.mask|R.layers.mask;const ae=Z.parent,Ee=y.cameras;ne(y,ae);for(let Ye=0;Ye<Ee.length;Ye++)ne(Ee[Ye],ae);Ee.length===2?G(y,A,R):y.projectionMatrix.copy(A.projectionMatrix),he(Z,y,ae)};function he(Z,te,xe){xe===null?Z.matrix.copy(te.matrixWorld):(Z.matrix.copy(xe.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(te.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(te.projectionMatrix),Z.projectionMatrixInverse.copy(te.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Gn*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(Z){l=Z,d!==null&&(d.fixedFoveation=Z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(y)};let ve=null;function Ce(Z,te){if(u=te.getViewerPose(c||a),x=te,u!==null){const xe=u.views;p!==null&&(e.setRenderTargetFramebuffer(b,p.framebuffer),e.setRenderTarget(b));let ae=!1;xe.length!==y.cameras.length&&(y.cameras.length=0,ae=!0);for(let Re=0;Re<xe.length;Re++){const mt=xe[Re];let ht=null;if(p!==null)ht=p.getViewport(mt);else{const z=h.getViewSubImage(d,mt);ht=z.viewport,Re===0&&(e.setRenderTargetTextures(b,z.colorTexture,d.ignoreDepthValues?void 0:z.depthStencilTexture),e.setRenderTarget(b))}let Oe=w[Re];Oe===void 0&&(Oe=new Ht,Oe.layers.enable(Re),Oe.viewport=new tt,w[Re]=Oe),Oe.matrix.fromArray(mt.transform.matrix),Oe.matrix.decompose(Oe.position,Oe.quaternion,Oe.scale),Oe.projectionMatrix.fromArray(mt.projectionMatrix),Oe.projectionMatrixInverse.copy(Oe.projectionMatrix).invert(),Oe.viewport.set(ht.x,ht.y,ht.width,ht.height),Re===0&&(y.matrix.copy(Oe.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),ae===!0&&y.cameras.push(Oe)}const Ee=s.enabledFeatures;if(Ee&&Ee.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&h){const Re=h.getDepthInformation(xe[0]);Re&&Re.isValid&&Re.texture&&g.init(e,Re,s.renderState)}}for(let xe=0;xe<S.length;xe++){const ae=v[xe],Ee=S[xe];ae!==null&&Ee!==void 0&&Ee.update(ae,te,c||a)}ve&&ve(Z,te),te.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:te}),x=null}const Be=new El;Be.setAnimationLoop(Ce),this.setAnimationLoop=function(Z){ve=Z},this.dispose=function(){}}}const Hi=new ai,im=new lt;function nm(n,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function i(m,f){f.color.getRGB(m.fogColor.value,vl(n)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,b,S,v){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),h(m,f)):f.isMeshPhongMaterial?(r(m,f),u(m,f)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,v)):f.isMeshMatcapMaterial?(r(m,f),x(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),g(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,b,S):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Dt&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Dt&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const b=e.get(f),S=b.envMap,v=b.envMapRotation;S&&(m.envMap.value=S,Hi.copy(v),Hi.x*=-1,Hi.y*=-1,Hi.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Hi.y*=-1,Hi.z*=-1),m.envMapRotation.value.setFromMatrix4(im.makeRotationFromEuler(Hi)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,b,S){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*b,m.scale.value=S*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function u(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function h(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,b){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Dt&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,f){f.matcap&&(m.matcap.value=f.matcap)}function g(m,f){const b=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function sm(n,e,t,i){let s={},r={},a=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,S){const v=S.program;i.uniformBlockBinding(b,v)}function c(b,S){let v=s[b.id];v===void 0&&(x(b),v=u(b),s[b.id]=v,b.addEventListener("dispose",m));const C=S.program;i.updateUBOMapping(b,C);const E=e.render.frame;r[b.id]!==E&&(d(b),r[b.id]=E)}function u(b){const S=h();b.__bindingPointIndex=S;const v=n.createBuffer(),C=b.__size,E=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,C,E),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,S,v),v}function h(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(b){const S=s[b.id],v=b.uniforms,C=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let E=0,A=v.length;E<A;E++){const R=Array.isArray(v[E])?v[E]:[v[E]];for(let w=0,y=R.length;w<y;w++){const P=R[w];if(p(P,E,w,C)===!0){const B=P.__offset,O=Array.isArray(P.value)?P.value:[P.value];let X=0;for(let Y=0;Y<O.length;Y++){const W=O[Y],K=g(W);typeof W=="number"||typeof W=="boolean"?(P.__data[0]=W,n.bufferSubData(n.UNIFORM_BUFFER,B+X,P.__data)):W.isMatrix3?(P.__data[0]=W.elements[0],P.__data[1]=W.elements[1],P.__data[2]=W.elements[2],P.__data[3]=0,P.__data[4]=W.elements[3],P.__data[5]=W.elements[4],P.__data[6]=W.elements[5],P.__data[7]=0,P.__data[8]=W.elements[6],P.__data[9]=W.elements[7],P.__data[10]=W.elements[8],P.__data[11]=0):(W.toArray(P.__data,X),X+=K.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,B,P.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(b,S,v,C){const E=b.value,A=S+"_"+v;if(C[A]===void 0)return typeof E=="number"||typeof E=="boolean"?C[A]=E:C[A]=E.clone(),!0;{const R=C[A];if(typeof E=="number"||typeof E=="boolean"){if(R!==E)return C[A]=E,!0}else if(R.equals(E)===!1)return R.copy(E),!0}return!1}function x(b){const S=b.uniforms;let v=0;const C=16;for(let A=0,R=S.length;A<R;A++){const w=Array.isArray(S[A])?S[A]:[S[A]];for(let y=0,P=w.length;y<P;y++){const B=w[y],O=Array.isArray(B.value)?B.value:[B.value];for(let X=0,Y=O.length;X<Y;X++){const W=O[X],K=g(W),G=v%C,ne=G%K.boundary,he=G+ne;v+=ne,he!==0&&C-he<K.storage&&(v+=C-he),B.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=v,v+=K.storage}}}const E=v%C;return E>0&&(v+=C-E),b.__size=v,b.__cache={},this}function g(b){const S={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(S.boundary=4,S.storage=4):b.isVector2?(S.boundary=8,S.storage=8):b.isVector3||b.isColor?(S.boundary=16,S.storage=12):b.isVector4?(S.boundary=16,S.storage=16):b.isMatrix3?(S.boundary=48,S.storage=48):b.isMatrix4?(S.boundary=64,S.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),S}function m(b){const S=b.target;S.removeEventListener("dispose",m);const v=a.indexOf(S.__bindingPointIndex);a.splice(v,1),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function f(){for(const b in s)n.deleteBuffer(s[b]);a=[],s={},r={}}return{bind:l,update:c,dispose:f}}class rm{constructor(e={}){const{canvas:t=Nc(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;const x=new Uint32Array(4),g=new Int32Array(4);let m=null,f=null;const b=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ot,this.toneMapping=Pi,this.toneMappingExposure=1;const v=this;let C=!1,E=0,A=0,R=null,w=-1,y=null;const P=new tt,B=new tt;let O=null;const X=new ye(0);let Y=0,W=t.width,K=t.height,G=1,ne=null,he=null;const ve=new tt(0,0,W,K),Ce=new tt(0,0,W,K);let Be=!1;const Z=new va;let te=!1,xe=!1;this.transmissionResolutionScale=1;const ae=new lt,Ee=new lt,Ye=new I,Re=new tt,mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ht=!1;function Oe(){return R===null?G:1}let z=i;function Vt(M,L){return t.getContext(M,L)}try{const M={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${aa}`),t.addEventListener("webglcontextlost",j,!1),t.addEventListener("webglcontextrestored",ce,!1),t.addEventListener("webglcontextcreationerror",le,!1),z===null){const L="webgl2";if(z=Vt(L,M),z===null)throw Vt(L)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let He,Ge,be,at,Me,T,_,N,$,J,q,_e,oe,fe,We,ee,pe,Ae,Pe,me,Ve,ke,rt,D;function se(){He=new mf(z),He.init(),ke=new Kp(z,He),Ge=new lf(z,He,e,ke),be=new $p(z,He),Ge.reverseDepthBuffer&&d&&be.buffers.depth.setReversed(!0),at=new vf(z),Me=new kp,T=new jp(z,He,be,Me,Ge,ke,at),_=new hf(v),N=new pf(v),$=new Sh(z),rt=new af(z,$),J=new gf(z,$,at,rt),q=new yf(z,J,$,at),Pe=new _f(z,Ge,T),ee=new cf(Me),_e=new Up(v,_,N,He,Ge,rt,ee),oe=new nm(v,Me),fe=new Fp,We=new Wp(He),Ae=new rf(v,_,N,be,q,p,l),pe=new Zp(v,q,Ge),D=new sm(z,at,Ge,be),me=new of(z,He,at),Ve=new xf(z,He,at),at.programs=_e.programs,v.capabilities=Ge,v.extensions=He,v.properties=Me,v.renderLists=fe,v.shadowMap=pe,v.state=be,v.info=at}se();const V=new tm(v,z);this.xr=V,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){const M=He.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){const M=He.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(M){M!==void 0&&(G=M,this.setSize(W,K,!1))},this.getSize=function(M){return M.set(W,K)},this.setSize=function(M,L,F=!0){if(V.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=M,K=L,t.width=Math.floor(M*G),t.height=Math.floor(L*G),F===!0&&(t.style.width=M+"px",t.style.height=L+"px"),this.setViewport(0,0,M,L)},this.getDrawingBufferSize=function(M){return M.set(W*G,K*G).floor()},this.setDrawingBufferSize=function(M,L,F){W=M,K=L,G=F,t.width=Math.floor(M*F),t.height=Math.floor(L*F),this.setViewport(0,0,M,L)},this.getCurrentViewport=function(M){return M.copy(P)},this.getViewport=function(M){return M.copy(ve)},this.setViewport=function(M,L,F,H){M.isVector4?ve.set(M.x,M.y,M.z,M.w):ve.set(M,L,F,H),be.viewport(P.copy(ve).multiplyScalar(G).round())},this.getScissor=function(M){return M.copy(Ce)},this.setScissor=function(M,L,F,H){M.isVector4?Ce.set(M.x,M.y,M.z,M.w):Ce.set(M,L,F,H),be.scissor(B.copy(Ce).multiplyScalar(G).round())},this.getScissorTest=function(){return Be},this.setScissorTest=function(M){be.setScissorTest(Be=M)},this.setOpaqueSort=function(M){ne=M},this.setTransparentSort=function(M){he=M},this.getClearColor=function(M){return M.copy(Ae.getClearColor())},this.setClearColor=function(){Ae.setClearColor(...arguments)},this.getClearAlpha=function(){return Ae.getClearAlpha()},this.setClearAlpha=function(){Ae.setClearAlpha(...arguments)},this.clear=function(M=!0,L=!0,F=!0){let H=0;if(M){let U=!1;if(R!==null){const Q=R.texture.format;U=Q===fa||Q===ua||Q===da}if(U){const Q=R.texture.type,re=Q===yi||Q===$i||Q===Hn||Q===yn||Q===ca||Q===ha,ue=Ae.getClearColor(),ge=Ae.getClearAlpha(),ze=ue.r,Ie=ue.g,Se=ue.b;re?(x[0]=ze,x[1]=Ie,x[2]=Se,x[3]=ge,z.clearBufferuiv(z.COLOR,0,x)):(g[0]=ze,g[1]=Ie,g[2]=Se,g[3]=ge,z.clearBufferiv(z.COLOR,0,g))}else H|=z.COLOR_BUFFER_BIT}L&&(H|=z.DEPTH_BUFFER_BIT),F&&(H|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",j,!1),t.removeEventListener("webglcontextrestored",ce,!1),t.removeEventListener("webglcontextcreationerror",le,!1),Ae.dispose(),fe.dispose(),We.dispose(),Me.dispose(),_.dispose(),N.dispose(),q.dispose(),rt.dispose(),D.dispose(),_e.dispose(),V.dispose(),V.removeEventListener("sessionstart",wa),V.removeEventListener("sessionend",Ta),Li.stop()};function j(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function ce(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;const M=at.autoReset,L=pe.enabled,F=pe.autoUpdate,H=pe.needsUpdate,U=pe.type;se(),at.autoReset=M,pe.enabled=L,pe.autoUpdate=F,pe.needsUpdate=H,pe.type=U}function le(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function De(M){const L=M.target;L.removeEventListener("dispose",De),ut(L)}function ut(M){At(M),Me.remove(M)}function At(M){const L=Me.get(M).programs;L!==void 0&&(L.forEach(function(F){_e.releaseProgram(F)}),M.isShaderMaterial&&_e.releaseShaderCache(M))}this.renderBufferDirect=function(M,L,F,H,U,Q){L===null&&(L=mt);const re=U.isMesh&&U.matrixWorld.determinant()<0,ue=kl(M,L,F,H,U);be.setMaterial(H,re);let ge=F.index,ze=1;if(H.wireframe===!0){if(ge=J.getWireframeAttribute(F),ge===void 0)return;ze=2}const Ie=F.drawRange,Se=F.attributes.position;let Xe=Ie.start*ze,je=(Ie.start+Ie.count)*ze;Q!==null&&(Xe=Math.max(Xe,Q.start*ze),je=Math.min(je,(Q.start+Q.count)*ze)),ge!==null?(Xe=Math.max(Xe,0),je=Math.min(je,ge.count)):Se!=null&&(Xe=Math.max(Xe,0),je=Math.min(je,Se.count));const gt=je-Xe;if(gt<0||gt===1/0)return;rt.setup(U,H,ue,F,ge);let ft,Ze=me;if(ge!==null&&(ft=$.get(ge),Ze=Ve,Ze.setIndex(ft)),U.isMesh)H.wireframe===!0?(be.setLineWidth(H.wireframeLinewidth*Oe()),Ze.setMode(z.LINES)):Ze.setMode(z.TRIANGLES);else if(U.isLine){let we=H.linewidth;we===void 0&&(we=1),be.setLineWidth(we*Oe()),U.isLineSegments?Ze.setMode(z.LINES):U.isLineLoop?Ze.setMode(z.LINE_LOOP):Ze.setMode(z.LINE_STRIP)}else U.isPoints?Ze.setMode(z.POINTS):U.isSprite&&Ze.setMode(z.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)Vi("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ze.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(He.get("WEBGL_multi_draw"))Ze.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{const we=U._multiDrawStarts,wt=U._multiDrawCounts,Ke=U._multiDrawCount,Yt=ge?$.get(ge).bytesPerElement:1,ji=Me.get(H).currentProgram.getUniforms();for(let Nt=0;Nt<Ke;Nt++)ji.setValue(z,"_gl_DrawID",Nt),Ze.render(we[Nt]/Yt,wt[Nt])}else if(U.isInstancedMesh)Ze.renderInstances(Xe,gt,U.count);else if(F.isInstancedBufferGeometry){const we=F._maxInstanceCount!==void 0?F._maxInstanceCount:1/0,wt=Math.min(F.instanceCount,we);Ze.renderInstances(Xe,gt,wt)}else Ze.render(Xe,gt)};function Je(M,L,F){M.transparent===!0&&M.side===it&&M.forceSinglePass===!1?(M.side=Dt,M.needsUpdate=!0,$n(M,L,F),M.side=zi,M.needsUpdate=!0,$n(M,L,F),M.side=it):$n(M,L,F)}this.compile=function(M,L,F=null){F===null&&(F=M),f=We.get(F),f.init(L),S.push(f),F.traverseVisible(function(U){U.isLight&&U.layers.test(L.layers)&&(f.pushLight(U),U.castShadow&&f.pushShadow(U))}),M!==F&&M.traverseVisible(function(U){U.isLight&&U.layers.test(L.layers)&&(f.pushLight(U),U.castShadow&&f.pushShadow(U))}),f.setupLights();const H=new Set;return M.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;const Q=U.material;if(Q)if(Array.isArray(Q))for(let re=0;re<Q.length;re++){const ue=Q[re];Je(ue,F,U),H.add(ue)}else Je(Q,F,U),H.add(Q)}),f=S.pop(),H},this.compileAsync=function(M,L,F=null){const H=this.compile(M,L,F);return new Promise(U=>{function Q(){if(H.forEach(function(re){Me.get(re).currentProgram.isReady()&&H.delete(re)}),H.size===0){U(M);return}setTimeout(Q,10)}He.get("KHR_parallel_shader_compile")!==null?Q():setTimeout(Q,10)})};let Zt=null;function oi(M){Zt&&Zt(M)}function wa(){Li.stop()}function Ta(){Li.start()}const Li=new El;Li.setAnimationLoop(oi),typeof self<"u"&&Li.setContext(self),this.setAnimationLoop=function(M){Zt=M,V.setAnimationLoop(M),M===null?Li.stop():Li.start()},V.addEventListener("sessionstart",wa),V.addEventListener("sessionend",Ta),this.render=function(M,L){if(L!==void 0&&L.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),V.enabled===!0&&V.isPresenting===!0&&(V.cameraAutoUpdate===!0&&V.updateCamera(L),L=V.getCamera()),M.isScene===!0&&M.onBeforeRender(v,M,L,R),f=We.get(M,S.length),f.init(L),S.push(f),Ee.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),Z.setFromProjectionMatrix(Ee),xe=this.localClippingEnabled,te=ee.init(this.clippingPlanes,xe),m=fe.get(M,b.length),m.init(),b.push(m),V.enabled===!0&&V.isPresenting===!0){const Q=v.xr.getDepthSensingMesh();Q!==null&&Os(Q,L,-1/0,v.sortObjects)}Os(M,L,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(ne,he),ht=V.enabled===!1||V.isPresenting===!1||V.hasDepthSensing()===!1,ht&&Ae.addToRenderList(m,M),this.info.render.frame++,te===!0&&ee.beginShadows();const F=f.state.shadowsArray;pe.render(F,M,L),te===!0&&ee.endShadows(),this.info.autoReset===!0&&this.info.reset();const H=m.opaque,U=m.transmissive;if(f.setupLights(),L.isArrayCamera){const Q=L.cameras;if(U.length>0)for(let re=0,ue=Q.length;re<ue;re++){const ge=Q[re];Aa(H,U,M,ge)}ht&&Ae.render(M);for(let re=0,ue=Q.length;re<ue;re++){const ge=Q[re];Ea(m,M,ge,ge.viewport)}}else U.length>0&&Aa(H,U,M,L),ht&&Ae.render(M),Ea(m,M,L);R!==null&&A===0&&(T.updateMultisampleRenderTarget(R),T.updateRenderTargetMipmap(R)),M.isScene===!0&&M.onAfterRender(v,M,L),rt.resetDefaultState(),w=-1,y=null,S.pop(),S.length>0?(f=S[S.length-1],te===!0&&ee.setGlobalState(v.clippingPlanes,f.state.camera)):f=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function Os(M,L,F,H){if(M.visible===!1)return;if(M.layers.test(L.layers)){if(M.isGroup)F=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(L);else if(M.isLight)f.pushLight(M),M.castShadow&&f.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||Z.intersectsSprite(M)){H&&Re.setFromMatrixPosition(M.matrixWorld).applyMatrix4(Ee);const re=q.update(M),ue=M.material;ue.visible&&m.push(M,re,ue,F,Re.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||Z.intersectsObject(M))){const re=q.update(M),ue=M.material;if(H&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Re.copy(M.boundingSphere.center)):(re.boundingSphere===null&&re.computeBoundingSphere(),Re.copy(re.boundingSphere.center)),Re.applyMatrix4(M.matrixWorld).applyMatrix4(Ee)),Array.isArray(ue)){const ge=re.groups;for(let ze=0,Ie=ge.length;ze<Ie;ze++){const Se=ge[ze],Xe=ue[Se.materialIndex];Xe&&Xe.visible&&m.push(M,re,Xe,F,Re.z,Se)}}else ue.visible&&m.push(M,re,ue,F,Re.z,null)}}const Q=M.children;for(let re=0,ue=Q.length;re<ue;re++)Os(Q[re],L,F,H)}function Ea(M,L,F,H){const U=M.opaque,Q=M.transmissive,re=M.transparent;f.setupLightsView(F),te===!0&&ee.setGlobalState(v.clippingPlanes,F),H&&be.viewport(P.copy(H)),U.length>0&&Yn(U,L,F),Q.length>0&&Yn(Q,L,F),re.length>0&&Yn(re,L,F),be.buffers.depth.setTest(!0),be.buffers.depth.setMask(!0),be.buffers.color.setMask(!0),be.setPolygonOffset(!1)}function Aa(M,L,F,H){if((F.isScene===!0?F.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[H.id]===void 0&&(f.state.transmissionRenderTarget[H.id]=new ti(1,1,{generateMipmaps:!0,type:He.has("EXT_color_buffer_half_float")||He.has("EXT_color_buffer_float")?vi:yi,minFilter:Yi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:qe.workingColorSpace}));const Q=f.state.transmissionRenderTarget[H.id],re=H.viewport||P;Q.setSize(re.z*v.transmissionResolutionScale,re.w*v.transmissionResolutionScale);const ue=v.getRenderTarget();v.setRenderTarget(Q),v.getClearColor(X),Y=v.getClearAlpha(),Y<1&&v.setClearColor(16777215,.5),v.clear(),ht&&Ae.render(F);const ge=v.toneMapping;v.toneMapping=Pi;const ze=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),f.setupLightsView(H),te===!0&&ee.setGlobalState(v.clippingPlanes,H),Yn(M,F,H),T.updateMultisampleRenderTarget(Q),T.updateRenderTargetMipmap(Q),He.has("WEBGL_multisampled_render_to_texture")===!1){let Ie=!1;for(let Se=0,Xe=L.length;Se<Xe;Se++){const je=L[Se],gt=je.object,ft=je.geometry,Ze=je.material,we=je.group;if(Ze.side===it&&gt.layers.test(H.layers)){const wt=Ze.side;Ze.side=Dt,Ze.needsUpdate=!0,Ca(gt,F,H,ft,Ze,we),Ze.side=wt,Ze.needsUpdate=!0,Ie=!0}}Ie===!0&&(T.updateMultisampleRenderTarget(Q),T.updateRenderTargetMipmap(Q))}v.setRenderTarget(ue),v.setClearColor(X,Y),ze!==void 0&&(H.viewport=ze),v.toneMapping=ge}function Yn(M,L,F){const H=L.isScene===!0?L.overrideMaterial:null;for(let U=0,Q=M.length;U<Q;U++){const re=M[U],ue=re.object,ge=re.geometry,ze=H===null?re.material:H,Ie=re.group;ue.layers.test(F.layers)&&Ca(ue,L,F,ge,ze,Ie)}}function Ca(M,L,F,H,U,Q){M.onBeforeRender(v,L,F,H,U,Q),M.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),U.onBeforeRender(v,L,F,H,M,Q),U.transparent===!0&&U.side===it&&U.forceSinglePass===!1?(U.side=Dt,U.needsUpdate=!0,v.renderBufferDirect(F,L,H,U,M,Q),U.side=zi,U.needsUpdate=!0,v.renderBufferDirect(F,L,H,U,M,Q),U.side=it):v.renderBufferDirect(F,L,H,U,M,Q),M.onAfterRender(v,L,F,H,U,Q)}function $n(M,L,F){L.isScene!==!0&&(L=mt);const H=Me.get(M),U=f.state.lights,Q=f.state.shadowsArray,re=U.state.version,ue=_e.getParameters(M,U.state,Q,L,F),ge=_e.getProgramCacheKey(ue);let ze=H.programs;H.environment=M.isMeshStandardMaterial?L.environment:null,H.fog=L.fog,H.envMap=(M.isMeshStandardMaterial?N:_).get(M.envMap||H.environment),H.envMapRotation=H.environment!==null&&M.envMap===null?L.environmentRotation:M.envMapRotation,ze===void 0&&(M.addEventListener("dispose",De),ze=new Map,H.programs=ze);let Ie=ze.get(ge);if(Ie!==void 0){if(H.currentProgram===Ie&&H.lightsStateVersion===re)return Pa(M,ue),Ie}else ue.uniforms=_e.getUniforms(M),M.onBeforeCompile(ue,v),Ie=_e.acquireProgram(ue,ge),ze.set(ge,Ie),H.uniforms=ue.uniforms;const Se=H.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Se.clippingPlanes=ee.uniform),Pa(M,ue),H.needsLights=Fl(M),H.lightsStateVersion=re,H.needsLights&&(Se.ambientLightColor.value=U.state.ambient,Se.lightProbe.value=U.state.probe,Se.directionalLights.value=U.state.directional,Se.directionalLightShadows.value=U.state.directionalShadow,Se.spotLights.value=U.state.spot,Se.spotLightShadows.value=U.state.spotShadow,Se.rectAreaLights.value=U.state.rectArea,Se.ltc_1.value=U.state.rectAreaLTC1,Se.ltc_2.value=U.state.rectAreaLTC2,Se.pointLights.value=U.state.point,Se.pointLightShadows.value=U.state.pointShadow,Se.hemisphereLights.value=U.state.hemi,Se.directionalShadowMap.value=U.state.directionalShadowMap,Se.directionalShadowMatrix.value=U.state.directionalShadowMatrix,Se.spotShadowMap.value=U.state.spotShadowMap,Se.spotLightMatrix.value=U.state.spotLightMatrix,Se.spotLightMap.value=U.state.spotLightMap,Se.pointShadowMap.value=U.state.pointShadowMap,Se.pointShadowMatrix.value=U.state.pointShadowMatrix),H.currentProgram=Ie,H.uniformsList=null,Ie}function Ra(M){if(M.uniformsList===null){const L=M.currentProgram.getUniforms();M.uniformsList=Es.seqWithValue(L.seq,M.uniforms)}return M.uniformsList}function Pa(M,L){const F=Me.get(M);F.outputColorSpace=L.outputColorSpace,F.batching=L.batching,F.batchingColor=L.batchingColor,F.instancing=L.instancing,F.instancingColor=L.instancingColor,F.instancingMorph=L.instancingMorph,F.skinning=L.skinning,F.morphTargets=L.morphTargets,F.morphNormals=L.morphNormals,F.morphColors=L.morphColors,F.morphTargetsCount=L.morphTargetsCount,F.numClippingPlanes=L.numClippingPlanes,F.numIntersection=L.numClipIntersection,F.vertexAlphas=L.vertexAlphas,F.vertexTangents=L.vertexTangents,F.toneMapping=L.toneMapping}function kl(M,L,F,H,U){L.isScene!==!0&&(L=mt),T.resetTextureUnits();const Q=L.fog,re=H.isMeshStandardMaterial?L.environment:null,ue=R===null?v.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:bn,ge=(H.isMeshStandardMaterial?N:_).get(H.envMap||re),ze=H.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,Ie=!!F.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Se=!!F.morphAttributes.position,Xe=!!F.morphAttributes.normal,je=!!F.morphAttributes.color;let gt=Pi;H.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(gt=v.toneMapping);const ft=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,Ze=ft!==void 0?ft.length:0,we=Me.get(H),wt=f.state.lights;if(te===!0&&(xe===!0||M!==y)){const Pt=M===y&&H.id===w;ee.setState(H,M,Pt)}let Ke=!1;H.version===we.__version?(we.needsLights&&we.lightsStateVersion!==wt.state.version||we.outputColorSpace!==ue||U.isBatchedMesh&&we.batching===!1||!U.isBatchedMesh&&we.batching===!0||U.isBatchedMesh&&we.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&we.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&we.instancing===!1||!U.isInstancedMesh&&we.instancing===!0||U.isSkinnedMesh&&we.skinning===!1||!U.isSkinnedMesh&&we.skinning===!0||U.isInstancedMesh&&we.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&we.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&we.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&we.instancingMorph===!1&&U.morphTexture!==null||we.envMap!==ge||H.fog===!0&&we.fog!==Q||we.numClippingPlanes!==void 0&&(we.numClippingPlanes!==ee.numPlanes||we.numIntersection!==ee.numIntersection)||we.vertexAlphas!==ze||we.vertexTangents!==Ie||we.morphTargets!==Se||we.morphNormals!==Xe||we.morphColors!==je||we.toneMapping!==gt||we.morphTargetsCount!==Ze)&&(Ke=!0):(Ke=!0,we.__version=H.version);let Yt=we.currentProgram;Ke===!0&&(Yt=$n(H,L,U));let ji=!1,Nt=!1,zn=!1;const ct=Yt.getUniforms(),Wt=we.uniforms;if(be.useProgram(Yt.program)&&(ji=!0,Nt=!0,zn=!0),H.id!==w&&(w=H.id,Nt=!0),ji||y!==M){be.buffers.depth.getReversed()?(ae.copy(M.projectionMatrix),Bc(ae),Oc(ae),ct.setValue(z,"projectionMatrix",ae)):ct.setValue(z,"projectionMatrix",M.projectionMatrix),ct.setValue(z,"viewMatrix",M.matrixWorldInverse);const Ut=ct.map.cameraPosition;Ut!==void 0&&Ut.setValue(z,Ye.setFromMatrixPosition(M.matrixWorld)),Ge.logarithmicDepthBuffer&&ct.setValue(z,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&ct.setValue(z,"isOrthographic",M.isOrthographicCamera===!0),y!==M&&(y=M,Nt=!0,zn=!0)}if(U.isSkinnedMesh){ct.setOptional(z,U,"bindMatrix"),ct.setOptional(z,U,"bindMatrixInverse");const Pt=U.skeleton;Pt&&(Pt.boneTexture===null&&Pt.computeBoneTexture(),ct.setValue(z,"boneTexture",Pt.boneTexture,T))}U.isBatchedMesh&&(ct.setOptional(z,U,"batchingTexture"),ct.setValue(z,"batchingTexture",U._matricesTexture,T),ct.setOptional(z,U,"batchingIdTexture"),ct.setValue(z,"batchingIdTexture",U._indirectTexture,T),ct.setOptional(z,U,"batchingColorTexture"),U._colorsTexture!==null&&ct.setValue(z,"batchingColorTexture",U._colorsTexture,T));const Xt=F.morphAttributes;if((Xt.position!==void 0||Xt.normal!==void 0||Xt.color!==void 0)&&Pe.update(U,F,Yt),(Nt||we.receiveShadow!==U.receiveShadow)&&(we.receiveShadow=U.receiveShadow,ct.setValue(z,"receiveShadow",U.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(Wt.envMap.value=ge,Wt.flipEnvMap.value=ge.isCubeTexture&&ge.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&L.environment!==null&&(Wt.envMapIntensity.value=L.environmentIntensity),Nt&&(ct.setValue(z,"toneMappingExposure",v.toneMappingExposure),we.needsLights&&Nl(Wt,zn),Q&&H.fog===!0&&oe.refreshFogUniforms(Wt,Q),oe.refreshMaterialUniforms(Wt,H,G,K,f.state.transmissionRenderTarget[M.id]),Es.upload(z,Ra(we),Wt,T)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Es.upload(z,Ra(we),Wt,T),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&ct.setValue(z,"center",U.center),ct.setValue(z,"modelViewMatrix",U.modelViewMatrix),ct.setValue(z,"normalMatrix",U.normalMatrix),ct.setValue(z,"modelMatrix",U.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){const Pt=H.uniformsGroups;for(let Ut=0,Hs=Pt.length;Ut<Hs;Ut++){const Ui=Pt[Ut];D.update(Ui,Yt),D.bind(Ui,Yt)}}return Yt}function Nl(M,L){M.ambientLightColor.needsUpdate=L,M.lightProbe.needsUpdate=L,M.directionalLights.needsUpdate=L,M.directionalLightShadows.needsUpdate=L,M.pointLights.needsUpdate=L,M.pointLightShadows.needsUpdate=L,M.spotLights.needsUpdate=L,M.spotLightShadows.needsUpdate=L,M.rectAreaLights.needsUpdate=L,M.hemisphereLights.needsUpdate=L}function Fl(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(M,L,F){Me.get(M.texture).__webglTexture=L,Me.get(M.depthTexture).__webglTexture=F;const H=Me.get(M);H.__hasExternalTextures=!0,H.__autoAllocateDepthBuffer=F===void 0,H.__autoAllocateDepthBuffer||He.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),H.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(M,L){const F=Me.get(M);F.__webglFramebuffer=L,F.__useDefaultFramebuffer=L===void 0};const Bl=z.createFramebuffer();this.setRenderTarget=function(M,L=0,F=0){R=M,E=L,A=F;let H=!0,U=null,Q=!1,re=!1;if(M){const ge=Me.get(M);if(ge.__useDefaultFramebuffer!==void 0)be.bindFramebuffer(z.FRAMEBUFFER,null),H=!1;else if(ge.__webglFramebuffer===void 0)T.setupRenderTarget(M);else if(ge.__hasExternalTextures)T.rebindTextures(M,Me.get(M.texture).__webglTexture,Me.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){const Se=M.depthTexture;if(ge.__boundDepthTexture!==Se){if(Se!==null&&Me.has(Se)&&(M.width!==Se.image.width||M.height!==Se.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(M)}}const ze=M.texture;(ze.isData3DTexture||ze.isDataArrayTexture||ze.isCompressedArrayTexture)&&(re=!0);const Ie=Me.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Ie[L])?U=Ie[L][F]:U=Ie[L],Q=!0):M.samples>0&&T.useMultisampledRTT(M)===!1?U=Me.get(M).__webglMultisampledFramebuffer:Array.isArray(Ie)?U=Ie[F]:U=Ie,P.copy(M.viewport),B.copy(M.scissor),O=M.scissorTest}else P.copy(ve).multiplyScalar(G).floor(),B.copy(Ce).multiplyScalar(G).floor(),O=Be;if(F!==0&&(U=Bl),be.bindFramebuffer(z.FRAMEBUFFER,U)&&H&&be.drawBuffers(M,U),be.viewport(P),be.scissor(B),be.setScissorTest(O),Q){const ge=Me.get(M.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+L,ge.__webglTexture,F)}else if(re){const ge=Me.get(M.texture),ze=L;z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,ge.__webglTexture,F,ze)}else if(M!==null&&F!==0){const ge=Me.get(M.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,ge.__webglTexture,F)}w=-1},this.readRenderTargetPixels=function(M,L,F,H,U,Q,re){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ue=Me.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&re!==void 0&&(ue=ue[re]),ue){be.bindFramebuffer(z.FRAMEBUFFER,ue);try{const ge=M.texture,ze=ge.format,Ie=ge.type;if(!Ge.textureFormatReadable(ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ge.textureTypeReadable(Ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=M.width-H&&F>=0&&F<=M.height-U&&z.readPixels(L,F,H,U,ke.convert(ze),ke.convert(Ie),Q)}finally{const ge=R!==null?Me.get(R).__webglFramebuffer:null;be.bindFramebuffer(z.FRAMEBUFFER,ge)}}},this.readRenderTargetPixelsAsync=async function(M,L,F,H,U,Q,re){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ue=Me.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&re!==void 0&&(ue=ue[re]),ue){const ge=M.texture,ze=ge.format,Ie=ge.type;if(!Ge.textureFormatReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ge.textureTypeReadable(Ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(L>=0&&L<=M.width-H&&F>=0&&F<=M.height-U){be.bindFramebuffer(z.FRAMEBUFFER,ue);const Se=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Se),z.bufferData(z.PIXEL_PACK_BUFFER,Q.byteLength,z.STREAM_READ),z.readPixels(L,F,H,U,ke.convert(ze),ke.convert(Ie),0);const Xe=R!==null?Me.get(R).__webglFramebuffer:null;be.bindFramebuffer(z.FRAMEBUFFER,Xe);const je=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Fc(z,je,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Se),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Q),z.deleteBuffer(Se),z.deleteSync(je),Q}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(M,L=null,F=0){M.isTexture!==!0&&(Vi("WebGLRenderer: copyFramebufferToTexture function signature has changed."),L=arguments[0]||null,M=arguments[1]);const H=Math.pow(2,-F),U=Math.floor(M.image.width*H),Q=Math.floor(M.image.height*H),re=L!==null?L.x:0,ue=L!==null?L.y:0;T.setTexture2D(M,0),z.copyTexSubImage2D(z.TEXTURE_2D,F,0,0,re,ue,U,Q),be.unbindTexture()};const Ol=z.createFramebuffer(),Hl=z.createFramebuffer();this.copyTextureToTexture=function(M,L,F=null,H=null,U=0,Q=null){M.isTexture!==!0&&(Vi("WebGLRenderer: copyTextureToTexture function signature has changed."),H=arguments[0]||null,M=arguments[1],L=arguments[2],Q=arguments[3]||0,F=null),Q===null&&(U!==0?(Vi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Q=U,U=0):Q=0);let re,ue,ge,ze,Ie,Se,Xe,je,gt;const ft=M.isCompressedTexture?M.mipmaps[Q]:M.image;if(F!==null)re=F.max.x-F.min.x,ue=F.max.y-F.min.y,ge=F.isBox3?F.max.z-F.min.z:1,ze=F.min.x,Ie=F.min.y,Se=F.isBox3?F.min.z:0;else{const Xt=Math.pow(2,-U);re=Math.floor(ft.width*Xt),ue=Math.floor(ft.height*Xt),M.isDataArrayTexture?ge=ft.depth:M.isData3DTexture?ge=Math.floor(ft.depth*Xt):ge=1,ze=0,Ie=0,Se=0}H!==null?(Xe=H.x,je=H.y,gt=H.z):(Xe=0,je=0,gt=0);const Ze=ke.convert(L.format),we=ke.convert(L.type);let wt;L.isData3DTexture?(T.setTexture3D(L,0),wt=z.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(T.setTexture2DArray(L,0),wt=z.TEXTURE_2D_ARRAY):(T.setTexture2D(L,0),wt=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,L.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,L.unpackAlignment);const Ke=z.getParameter(z.UNPACK_ROW_LENGTH),Yt=z.getParameter(z.UNPACK_IMAGE_HEIGHT),ji=z.getParameter(z.UNPACK_SKIP_PIXELS),Nt=z.getParameter(z.UNPACK_SKIP_ROWS),zn=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,ft.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,ft.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,ze),z.pixelStorei(z.UNPACK_SKIP_ROWS,Ie),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Se);const ct=M.isDataArrayTexture||M.isData3DTexture,Wt=L.isDataArrayTexture||L.isData3DTexture;if(M.isDepthTexture){const Xt=Me.get(M),Pt=Me.get(L),Ut=Me.get(Xt.__renderTarget),Hs=Me.get(Pt.__renderTarget);be.bindFramebuffer(z.READ_FRAMEBUFFER,Ut.__webglFramebuffer),be.bindFramebuffer(z.DRAW_FRAMEBUFFER,Hs.__webglFramebuffer);for(let Ui=0;Ui<ge;Ui++)ct&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Me.get(M).__webglTexture,U,Se+Ui),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Me.get(L).__webglTexture,Q,gt+Ui)),z.blitFramebuffer(ze,Ie,re,ue,Xe,je,re,ue,z.DEPTH_BUFFER_BIT,z.NEAREST);be.bindFramebuffer(z.READ_FRAMEBUFFER,null),be.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(U!==0||M.isRenderTargetTexture||Me.has(M)){const Xt=Me.get(M),Pt=Me.get(L);be.bindFramebuffer(z.READ_FRAMEBUFFER,Ol),be.bindFramebuffer(z.DRAW_FRAMEBUFFER,Hl);for(let Ut=0;Ut<ge;Ut++)ct?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Xt.__webglTexture,U,Se+Ut):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Xt.__webglTexture,U),Wt?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Pt.__webglTexture,Q,gt+Ut):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Pt.__webglTexture,Q),U!==0?z.blitFramebuffer(ze,Ie,re,ue,Xe,je,re,ue,z.COLOR_BUFFER_BIT,z.NEAREST):Wt?z.copyTexSubImage3D(wt,Q,Xe,je,gt+Ut,ze,Ie,re,ue):z.copyTexSubImage2D(wt,Q,Xe,je,ze,Ie,re,ue);be.bindFramebuffer(z.READ_FRAMEBUFFER,null),be.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Wt?M.isDataTexture||M.isData3DTexture?z.texSubImage3D(wt,Q,Xe,je,gt,re,ue,ge,Ze,we,ft.data):L.isCompressedArrayTexture?z.compressedTexSubImage3D(wt,Q,Xe,je,gt,re,ue,ge,Ze,ft.data):z.texSubImage3D(wt,Q,Xe,je,gt,re,ue,ge,Ze,we,ft):M.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Q,Xe,je,re,ue,Ze,we,ft.data):M.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Q,Xe,je,ft.width,ft.height,Ze,ft.data):z.texSubImage2D(z.TEXTURE_2D,Q,Xe,je,re,ue,Ze,we,ft);z.pixelStorei(z.UNPACK_ROW_LENGTH,Ke),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Yt),z.pixelStorei(z.UNPACK_SKIP_PIXELS,ji),z.pixelStorei(z.UNPACK_SKIP_ROWS,Nt),z.pixelStorei(z.UNPACK_SKIP_IMAGES,zn),Q===0&&L.generateMipmaps&&z.generateMipmap(wt),be.unbindTexture()},this.copyTextureToTexture3D=function(M,L,F=null,H=null,U=0){return M.isTexture!==!0&&(Vi("WebGLRenderer: copyTextureToTexture3D function signature has changed."),F=arguments[0]||null,H=arguments[1]||null,M=arguments[2],L=arguments[3],U=arguments[4]||0),Vi('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(M,L,F,H,U)},this.initRenderTarget=function(M){Me.get(M).__webglFramebuffer===void 0&&T.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?T.setTextureCube(M,0):M.isData3DTexture?T.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?T.setTexture2DArray(M,0):T.setTexture2D(M,0),be.unbindTexture()},this.resetState=function(){E=0,A=0,R=null,be.reset(),rt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=qe._getUnpackColorSpace()}}const zl={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Rn{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const am=new Ma(-1,1,1,-1,0,1);class om extends Et{constructor(){super(),this.setAttribute("position",new st([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new st([0,2,0,0,2,0],2))}}const lm=new om;class Sa{constructor(e){this._mesh=new k(lm,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,am)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class cm extends Rn{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof vt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Vn.clone(e.uniforms),this.material=new vt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Sa(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Fo extends Rn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class hm extends Rn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class dm{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new Te);this._width=i.width,this._height=i.height,t=new ti(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:vi}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new cm(zl),this.copyPass.material.blending=xi,this.clock=new yh}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let s=0,r=this.passes.length;s<r;s++){const a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Fo!==void 0&&(a instanceof Fo?i=!0:a instanceof hm&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new Te);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class um extends Rn{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new ye}render(e,t,i){const s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}}const fm={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ye(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class wn extends Rn{constructor(e,t,i,s){super(),this.strength=t!==void 0?t:1,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new Te(e.x,e.y):new Te(256,256),this.clearColor=new ye(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new ti(r,a,{type:vi}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const d=new ti(r,a,{type:vi});d.texture.name="UnrealBloomPass.h"+h,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const p=new ti(r,a,{type:vi});p.texture.name="UnrealBloomPass.v"+h,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),r=Math.round(r/2),a=Math.round(a/2)}const o=fm;this.highPassUniforms=Vn.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new vt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this.getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Te(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const u=zl;this.copyUniforms=Vn.clone(u.uniforms),this.blendMaterial=new vt({uniforms:this.copyUniforms,vertexShader:u.vertexShader,fragmentShader:u.fragmentShader,blending:ot,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new ye,this.oldClearAlpha=1,this.basic=new $e,this.fsQuad=new Sa(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Te(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();const a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=wn.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=wn.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(i),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeparableBlurMaterial(e){const t=[];for(let i=0;i<e;i++)t.push(.39894*Math.exp(-.5*i*i/(e*e))/e);return new vt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Te(.5,.5)},direction:{value:new Te(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(e){return new vt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}wn.BlurDirectionX=new Te(1,0);wn.BlurDirectionY=new Te(0,1);const pm={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class mm extends Rn{constructor(){super();const e=pm;this.uniforms=Vn.clone(e.uniforms),this.material=new fh({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Sa(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},qe.getTransfer(this._outputColorSpace)===Qe&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Yo?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===$o?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===jo?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===oa?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Jo?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Qo?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Ko&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const Bo={1:{act:1,name:"The Sunken Orchard",skyTop:1460587,skyMid:3902632,skyHorizon:16039300,sunColor:16768941,sunDirection:[28,38,-28],sunIntensity:1.75,hemiSky:8046558,hemiGround:5193260,hemiIntensity:.78,rimColor:16754288,fogColor:7577259,fogNear:68,fogFar:215,waterDeep:342093,waterShallow:1212820,waterFoam:11466223,stoneTint:15129282,accentWarm:16747586,accentCool:3924182,bloomStrength:.36,bloomThreshold:1.08,ambientParticleColor:16754892,ambientParticleKind:"petals",auroraIntensity:0,starIntensity:.04,eclipseFactor:0},2:{act:2,name:"The Glassworks Foundry",skyTop:1051684,skyMid:4529982,skyHorizon:14247986,sunColor:16749645,sunDirection:[-24,30,-34],sunIntensity:1.65,hemiSky:7097464,hemiGround:4659984,hemiIntensity:.72,rimColor:16736809,fogColor:3020582,fogNear:62,fogFar:200,waterDeep:1705477,waterShallow:14238478,waterFoam:16762434,stoneTint:6445680,accentWarm:16741156,accentCool:5105407,bloomStrength:.44,bloomThreshold:1.06,ambientParticleColor:16751416,ambientParticleKind:"embers",auroraIntensity:.06,starIntensity:.35,eclipseFactor:0},3:{act:3,name:"The Moonlit Cathedral",skyTop:264474,skyMid:662587,skyHorizon:1329251,sunColor:10279159,sunDirection:[18,36,-38],sunIntensity:1.45,hemiSky:3907266,hemiGround:858928,hemiIntensity:.74,rimColor:3008716,fogColor:596272,fogNear:62,fogFar:205,waterDeep:266278,waterShallow:806766,waterFoam:6288864,stoneTint:8297656,accentWarm:16755021,accentCool:2945748,bloomStrength:.46,bloomThreshold:1.06,ambientParticleColor:5439460,ambientParticleKind:"spores",auroraIntensity:.95,starIntensity:1,eclipseFactor:0},4:{act:4,name:"The Cloud-Clockwork Spire",skyTop:1577526,skyMid:4469614,skyHorizon:14261864,sunColor:16768143,sunDirection:[-30,34,-30],sunIntensity:1.65,hemiSky:9272777,hemiGround:4863270,hemiIntensity:.76,rimColor:16764764,fogColor:4930406,fogNear:66,fogFar:215,waterDeep:2037819,waterShallow:6114437,waterFoam:15448712,stoneTint:14208700,accentWarm:16760386,accentCool:7137535,bloomStrength:.38,bloomThreshold:1.12,ambientParticleColor:16768890,ambientParticleKind:"sparks",auroraIntensity:.35,starIntensity:.55,eclipseFactor:.15},5:{act:5,name:"The Shattered Sundial",skyTop:328722,skyMid:2035760,skyHorizon:10895920,sunColor:16762485,sunDirection:[24,42,18],sunIntensity:1.48,hemiSky:5994680,hemiGround:3873558,hemiIntensity:.7,rimColor:4581600,fogColor:1576484,fogNear:66,fogFar:220,waterDeep:460311,waterShallow:1912407,waterFoam:15119463,stoneTint:13222072,accentWarm:16747570,accentCool:3729640,bloomStrength:.42,bloomThreshold:1.18,ambientParticleColor:16766336,ambientParticleKind:"eclipse",auroraIntensity:.95,starIntensity:1,eclipseFactor:1}},gm={act:5,name:"The Restored Sundial",skyTop:2251402,skyMid:14255223,skyHorizon:16437902,sunColor:16770733,sunDirection:[22,40,16],sunIntensity:1.52,hemiSky:15910306,hemiGround:5271168,hemiIntensity:.8,rimColor:6088926,fogColor:14264459,fogNear:72,fogFar:230,waterDeep:1197414,waterShallow:3315366,waterFoam:16767134,stoneTint:15458508,accentWarm:16757575,accentCool:5173992,bloomStrength:.36,bloomThreshold:1.15,ambientParticleColor:16770196,ambientParticleKind:"petals",auroraIntensity:.35,starIntensity:.12,eclipseFactor:0};function xm(){return new vt({side:Dt,depthWrite:!1,uniforms:{uTime:{value:0},uTopColor:{value:new ye(1460587)},uMidColor:{value:new ye(3902632)},uHorizonColor:{value:new ye(16039300)},uSunColor:{value:new ye(16768941)},uSunDir:{value:new I(.3,.35,-.88).normalize()},uAurora:{value:0},uStars:{value:.05},uEclipse:{value:0}},vertexShader:`
      varying vec3 vWorldDir;
      void main() {
        vWorldDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform vec3 uTopColor;
      uniform vec3 uMidColor;
      uniform vec3 uHorizonColor;
      uniform vec3 uSunColor;
      uniform vec3 uSunDir;
      uniform float uAurora;
      uniform float uStars;
      uniform float uEclipse;
      varying vec3 vWorldDir;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
      }
      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
          mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
          u.y
        );
      }
      float fbm(vec2 p) {
        float v = 0.0;
        float a = 0.5;
        for (int i = 0; i < 4; i++) {
          v += a * noise(p);
          p *= 2.04;
          a *= 0.5;
        }
        return v;
      }

      void main() {
        vec3 dir = normalize(vWorldDir);
        float h = clamp(dir.y, -0.25, 1.0);

        // Smooth 3-stop painterly gradient
        vec3 col = mix(uHorizonColor, uMidColor, smoothstep(-0.06, 0.24, h));
        col = mix(col, uTopColor, smoothstep(0.18, 0.78, h));

        // Soft warm horizon haze band
        float horizonBand = exp(-abs(h - 0.01) * 10.0);
        col += uHorizonColor * horizonBand * 0.16;

        // Soft drifting painterly clouds
        if (h > -0.05) {
          vec2 cloudUv = dir.xz / (max(h, 0.08) + 0.35) * 1.45;
          float c1 = fbm(cloudUv + vec2(uTime * 0.012, -uTime * 0.007));
          float c2 = fbm(cloudUv * 2.1 - vec2(uTime * 0.009, uTime * 0.005));
          float cloud = smoothstep(0.48, 0.80, c1 * 0.72 + c2 * 0.32) * smoothstep(-0.02, 0.20, h) * smoothstep(0.88, 0.32, h);
          vec3 cloudCol = mix(uHorizonColor * 0.95, vec3(0.95, 0.92, 0.88), 0.28);
          col = mix(col, cloudCol, cloud * 0.32);
        }

        // Twinkling stars
        if (uStars > 0.01 && h > 0.0) {
          vec2 starGrid = floor(dir.xz / (h + 0.45) * 115.0);
          float s = hash(starGrid);
          if (s > 0.991) {
            float twinkle = 0.55 + 0.45 * sin(uTime * (2.5 + fract(s * 73.1) * 4.0) + s * 60.0);
            float starMask = smoothstep(0.02, 0.25, h) * uStars * twinkle;
            col += vec3(0.85, 0.94, 1.0) * starMask * 1.15;
          }
        }

        // Flowing Aurora Borealis ribbons visible right above the horizon!
        if (uAurora > 0.01 && h > 0.0) {
          vec2 aUv = vec2(atan(dir.x, dir.z) * 2.2, h * 4.2);
          float wave1 = sin(aUv.x * 2.6 + uTime * 0.35 + fbm(aUv * 1.6) * 2.6);
          float wave2 = sin(aUv.x * 4.3 - uTime * 0.24 + fbm(aUv * 2.3 + 4.0) * 2.0);
          float curtain = exp(-abs(h - 0.16 - wave1 * 0.05) * 16.0) * (0.65 + 0.35 * wave2);
          float curtain2 = exp(-abs(h - 0.29 + wave2 * 0.05) * 15.0) * (0.55 + 0.45 * wave1);
          vec3 tealA = vec3(0.14, 0.92, 0.82);
          vec3 goldA = vec3(0.98, 0.62, 0.26);
          vec3 vioA = vec3(0.52, 0.34, 0.96);
          vec3 auroraCol = mix(tealA, mix(vioA, goldA, uEclipse), 0.35 + 0.35 * sin(aUv.x + uTime * 0.2));
          col += auroraCol * (curtain * 0.72 + curtain2 * 0.48) * uAurora * smoothstep(0.0, 0.12, h);
        }

        // Celestial Body: Sun / Moon / Eclipse (HDR-safe so it never blinds bloom!)
        vec3 sDir = normalize(uSunDir);
        float sunDot = max(dot(dir, sDir), 0.0);
        float sunGlow = pow(sunDot, 14.0) * 0.28 + pow(sunDot, 96.0) * 0.45;
        col += uSunColor * sunGlow;

        float angle = acos(clamp(dot(dir, sDir), -1.0, 1.0));
        if (uEclipse > 0.2) {
          float disc = smoothstep(0.095, 0.086, angle);
          float coronaInner = exp(-abs(angle - 0.096) * 52.0);
          float coronaOuter = exp(-abs(angle - 0.118) * 18.0);
          float flare = 0.8 + 0.2 * sin(atan(dir.y - sDir.y, dir.x - sDir.x) * 8.0 + uTime * 1.4);
          vec3 coronaCol = mix(vec3(1.0, 0.56, 0.18), vec3(0.24, 0.92, 0.95), 0.42 + 0.42 * sin(atan(dir.y - sDir.y, dir.x - sDir.x) * 2.0 + uTime * 0.5));
          col = mix(col, vec3(0.015, 0.01, 0.04), disc * uEclipse);
          col += coronaCol * (coronaInner * 1.15 + coronaOuter * 0.42) * flare * uEclipse;
        } else {
          float disc = smoothstep(0.068, 0.056, angle);
          col = mix(col, uSunColor * 1.1, disc);
        }

        gl_FragColor = vec4(col, 1.0);
      }
    `})}function vm(n){const e=n==="magma",t=n==="clouds",i={turquoise:{deep:342608,shallow:1146516,foam:7792864,spec:16768926},magma:{deep:1574923,shallow:13186058,foam:16757560,spec:16768619},starlight:{deep:199713,shallow:671326,foam:4582872,spec:10087423},clouds:{deep:1840440,shallow:5128056,foam:14394740,spec:16765578},eclipse:{deep:328724,shallow:1516874,foam:14589522,spec:4907230},dawn:{deep:933468,shallow:2522774,foam:16236166,spec:16769704}}[n];return new vt({transparent:!e,uniforms:{uTime:{value:0},uDeepColor:{value:new ye(i.deep)},uShallowColor:{value:new ye(i.shallow)},uFoamColor:{value:new ye(i.foam)},uSpecColor:{value:new ye(i.spec)},uIsMagma:{value:e?1:0},uIsCloud:{value:t?1:0}},vertexShader:`
      uniform float uTime;
      uniform float uIsMagma;
      uniform float uIsCloud;
      varying vec3 vWorldPos;
      varying float vWave;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        float speed = uIsMagma > 0.5 ? 0.5 : (uIsCloud > 0.5 ? 0.4 : 1.1);
        float amp = uIsMagma > 0.5 ? 0.1 : (uIsCloud > 0.5 ? 0.4 : 0.18);
        float w = sin(wp.x * 0.18 + uTime * speed) * cos(wp.z * 0.16 - uTime * speed * 0.85) * amp
                + sin((wp.x + wp.z) * 0.09 - uTime * speed * 0.6) * amp * 0.55;
        wp.y += w;
        vWave = w;
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform vec3 uDeepColor;
      uniform vec3 uShallowColor;
      uniform vec3 uFoamColor;
      uniform vec3 uSpecColor;
      uniform float uIsMagma;
      uniform float uIsCloud;
      varying vec3 vWorldPos;
      varying float vWave;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
      }
      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
          mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
          u.y
        );
      }
      float caustic(vec2 uv, float t) {
        float n1 = noise(uv * 1.4 + vec2(t * 0.35, t * 0.24));
        float n2 = noise(uv * 1.9 - vec2(t * 0.3, -t * 0.28));
        float ridge = 1.0 - abs(n1 - n2);
        return smoothstep(0.76, 0.985, ridge);
      }

      void main() {
        vec2 uv = vWorldPos.xz * 0.28;
        float dist = length(vWorldPos.xz) * 0.0075;

        if (uIsMagma > 0.5) {
          // Crisp cooled obsidian basalt crust with razor-sharp glowing molten veins!
          float warp = noise(uv * 0.85 + vec2(uTime * 0.08, -uTime * 0.05));
          float n1 = noise(uv * 1.65 + warp * 1.15 + vec2(uTime * 0.06, 0.0));
          float n2 = noise(uv * 2.35 - warp * 0.9 - vec2(0.0, uTime * 0.07));
          float crack = 1.0 - abs(n1 - n2);
          float vein = smoothstep(0.80, 0.93, crack);
          float coreHot = smoothstep(0.91, 0.985, crack);
          vec3 crust = uDeepColor * (0.85 + 0.3 * noise(uv * 4.5));
          vec3 col = mix(crust, uShallowColor, vein);
          col = mix(col, uFoamColor * 1.08, coreHot);
          float fade = clamp(1.0 - dist * 0.65, 0.25, 1.0);
          gl_FragColor = vec4(col * fade, 1.0);
          return;
        }

        if (uIsCloud > 0.5) {
          float c1 = noise(uv * 0.38 + vec2(uTime * 0.05, uTime * 0.025));
          float c2 = noise(uv * 0.88 - vec2(uTime * 0.07, -uTime * 0.035));
          float puffs = smoothstep(0.30, 0.78, c1 * 0.65 + c2 * 0.35);
          vec3 col = mix(uDeepColor, uShallowColor, puffs);
          col = mix(col, uFoamColor, smoothstep(0.72, 0.96, puffs) * 0.42);
          float alpha = clamp(0.92 - dist * 0.32, 0.35, 0.94);
          gl_FragColor = vec4(col, alpha);
          return;
        }

        // Crisp shimmering jewel water with delicate thin caustics!
        float c = caustic(uv, uTime) * 0.65 + caustic(uv * 1.65 + 4.2, -uTime * 0.75) * 0.42;
        float swell = noise(uv * 0.42 + uTime * 0.09);
        float depthMix = clamp(0.32 + vWave * 1.05 + swell * 0.22 - dist * 0.42, 0.0, 1.0);
        vec3 col = mix(uDeepColor, uShallowColor, depthMix);
        col += uFoamColor * c * 0.28;

        // Delicate sun/star specular glints (capped cleanly below bloom blowout!)
        float sparkle = pow(max(noise(uv * 3.8 + vec2(uTime * 0.72, -uTime * 0.48)), 0.0), 14.0);
        col += uSpecColor * sparkle * 0.75;

        float alpha = clamp(0.94 - dist * 0.22, 0.55, 0.96);
        gl_FragColor = vec4(col, alpha);
      }
    `})}function Il(){return new vt({transparent:!0,side:it,depthWrite:!1,uniforms:{uTime:{value:0},uFrozen:{value:0},uColorA:{value:new ye(2938088)},uColorB:{value:new ye(12515583)}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uFrozen;
      uniform vec3 uColorA;
      uniform vec3 uColorB;
      varying vec2 vUv;

      float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y);
      }

      void main() {
        float flow = mix(uTime * 2.2, 0.0, uFrozen);
        float streak1 = noise(vec2(vUv.x * 10.0, vUv.y * 4.0 + flow));
        float streak2 = noise(vec2(vUv.x * 18.0 + 3.0, vUv.y * 7.0 + flow * 1.4));
        float foam = smoothstep(0.48, 0.86, streak1 * 0.6 + streak2 * 0.4);
        float edge = smoothstep(0.0, 0.12, vUv.x) * smoothstep(1.0, 0.88, vUv.x);
        float topMist = smoothstep(0.0, 0.16, vUv.y) * smoothstep(1.0, 0.86, vUv.y);
        vec3 col = mix(uColorA, uColorB, foam + uFrozen * 0.3);
        float alpha = (0.58 + foam * 0.28 + uFrozen * 0.24) * edge * (0.45 + 0.55 * topMist);
        gl_FragColor = vec4(col, alpha);
      }
    `})}function _m(){return new vt({transparent:!0,side:it,depthWrite:!1,blending:ot,uniforms:{uTime:{value:0},uOvercharged:{value:0}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uOvercharged;
      varying vec2 vUv;
      void main() {
        float waveA = 0.5 + 0.26 * sin(vUv.x * 16.0 - uTime * 7.0);
        float waveB = 0.5 - 0.26 * sin(vUv.x * 16.0 - uTime * 7.0 + 1.1);
        float strandA = exp(-abs(vUv.y - waveA) * 14.0);
        float strandB = exp(-abs(vUv.y - waveB) * 14.0);
        float core = exp(-abs(vUv.y - 0.5) * 6.5) * 0.45;
        vec3 gold = vec3(1.0, 0.62, 0.22);
        vec3 teal = vec3(0.22, 0.95, 1.0);
        vec3 col = gold * strandA * 1.25 + teal * strandB * 1.25 + mix(gold, teal, vUv.x) * core;
        col *= (1.0 + uOvercharged * 0.35);
        float ends = smoothstep(0.0, 0.08, vUv.x) * smoothstep(1.0, 0.92, vUv.x);
        float alpha = clamp((strandA + strandB + core) * ends, 0.0, 1.0);
        gl_FragColor = vec4(col, alpha);
      }
    `})}class ym{renderer;scene;camera;composer;bloomPass;sunLight;rimLight;hemiLight;skyMat;skyMesh;camTarget=new I(0,1,0);camPos=new I(0,22,23);shakeAmp=0;quality="high";activePalette=Bo[1];constructor(e){this.renderer=new rm({canvas:e,antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=qo,this.renderer.toneMapping=oa,this.renderer.toneMappingExposure=.98,this.scene=new hh,this.scene.fog=new Ds(this.activePalette.fogColor,this.activePalette.fogNear,this.activePalette.fogFar),this.camera=new Ht(45,window.innerWidth/window.innerHeight,.5,440),this.camera.position.copy(this.camPos),this.skyMat=xm(),this.skyMesh=new k(new Tt(260,32,24),this.skyMat),this.skyMesh.frustumCulled=!1,this.scene.add(this.skyMesh),this.hemiLight=new gh(this.activePalette.hemiSky,this.activePalette.hemiGround,this.activePalette.hemiIntensity),this.scene.add(this.hemiLight),this.sunLight=new lo(this.activePalette.sunColor,this.activePalette.sunIntensity),this.sunLight.position.set(...this.activePalette.sunDirection),this.sunLight.castShadow=!0,this.sunLight.shadow.mapSize.set(2048,2048),this.sunLight.shadow.camera.near=4,this.sunLight.shadow.camera.far=140;const t=38;this.sunLight.shadow.camera.left=-t,this.sunLight.shadow.camera.right=t,this.sunLight.shadow.camera.top=t,this.sunLight.shadow.camera.bottom=-t,this.sunLight.shadow.bias=-5e-4,this.scene.add(this.sunLight),this.scene.add(this.sunLight.target),this.rimLight=new lo(this.activePalette.rimColor,.85),this.rimLight.position.set(-28,18,-32),this.scene.add(this.rimLight),this.composer=new dm(this.renderer),this.composer.addPass(new um(this.scene,this.camera)),this.bloomPass=new wn(new Te(window.innerWidth,window.innerHeight),this.activePalette.bloomStrength,.42,this.activePalette.bloomThreshold),this.composer.addPass(this.bloomPass),this.composer.addPass(new mm),window.addEventListener("resize",()=>this.onResize())}setQuality(e){this.quality=e;const t=window.devicePixelRatio||1;e==="ultra"?(this.renderer.setPixelRatio(Math.min(t,2)),this.renderer.shadowMap.enabled=!0,this.bloomPass.enabled=!0):e==="high"?(this.renderer.setPixelRatio(Math.min(t,1.5)),this.renderer.shadowMap.enabled=!0,this.bloomPass.enabled=!0):(this.renderer.setPixelRatio(1),this.renderer.shadowMap.enabled=!1,this.bloomPass.enabled=!1),this.onResize()}getQuality(){return this.quality}applyActPalette(e,t=!1){const i=t?gm:Bo[e];return this.activePalette=i,this.skyMat.uniforms.uTopColor.value.setHex(i.skyTop),this.skyMat.uniforms.uMidColor.value.setHex(i.skyMid),this.skyMat.uniforms.uHorizonColor.value.setHex(i.skyHorizon),this.skyMat.uniforms.uSunColor.value.setHex(i.sunColor),i.eclipseFactor>.2||t?this.skyMat.uniforms.uSunDir.value.set(.06,.2,-.97).normalize():this.skyMat.uniforms.uSunDir.value.set(...i.sunDirection).normalize(),this.skyMat.uniforms.uAurora.value=i.auroraIntensity,this.skyMat.uniforms.uStars.value=i.starIntensity,this.skyMat.uniforms.uEclipse.value=i.eclipseFactor,this.sunLight.color.setHex(i.sunColor),this.sunLight.intensity=i.sunIntensity,this.hemiLight.color.setHex(i.hemiSky),this.hemiLight.groundColor.setHex(i.hemiGround),this.hemiLight.intensity=i.hemiIntensity,this.rimLight.color.setHex(i.rimColor),this.scene.fog instanceof Ds&&(this.scene.fog.color.setHex(i.fogColor),this.scene.fog.near=i.fogNear,this.scene.fog.far=i.fogFar),this.bloomPass.strength=i.bloomStrength,this.bloomPass.threshold=i.bloomThreshold,i}addShake(e){this.shakeAmp=Math.min(1.4,Math.max(this.shakeAmp,e))}updateCameraFollow(e,t,i,s,r,a,o,l,c,u,h=0){if(this.skyMat.uniforms.uTime.value=u,c){const b=24+h*5,S=Math.sin(u*.14)*.55,v=t,C=i+2.4,E=s-8;this.camTarget.lerp(new I(v,C,E),Math.min(1,e*3));const A=new I(v+Math.sin(S)*b,C+9.2,E+Math.cos(S)*b);this.camPos.lerp(A,Math.min(1,e*2.5))}else{const b=Math.hypot(r-t,a-s),S=b<22?.24:Math.max(0,.24*(1-(b-22)/14)),v=Fa.clamp(o-t,-10,10)*.11,C=Fa.clamp(l-s,-10,10)*.11,E=t+(r-t)*S+v,A=i+1.8,R=s+(a-s)*S+C-4,w=(b<24?Math.max(0,(b-10)*.22):2)+h*4.2,y=new I(E,A,R),P=new I(E,A+11.8+w*.5,R+24.4+w*.78),B=1-Math.exp(-e*6.5);this.camTarget.lerp(y,B),this.camPos.lerp(P,B)}let d=0,p=0,x=0;this.shakeAmp>.005?(d=(Math.random()-.5)*this.shakeAmp,p=(Math.random()-.5)*this.shakeAmp*.6,x=(Math.random()-.5)*this.shakeAmp,this.shakeAmp*=Math.exp(-e*11)):this.shakeAmp=0,this.camera.position.set(this.camPos.x+d,this.camPos.y+p,this.camPos.z+x),this.camera.lookAt(this.camTarget),this.skyMesh.position.copy(this.camTarget);const[g,m,f]=this.activePalette.sunDirection;this.sunLight.position.set(this.camTarget.x+g,this.camTarget.y+m,this.camTarget.z+f),this.sunLight.target.position.copy(this.camTarget)}getFocusPoint(){return this.camTarget}render(){this.quality==="balanced"?this.renderer.render(this.scene,this.camera):this.composer.render()}onResize(){const e=window.innerWidth,t=window.innerHeight;this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.renderer.setSize(e,t),this.composer.setSize(e,t),this.bloomPass.setSize(e,t)}}const Gi=1400;class Mm{particles=[];cursor=0;geo;positions;colors;sizes;points;rings=[];ringGeo;scene;ambientCount=220;ambientPos;ambientVel;ambientGeo;ambientMat;ambientPoints;ambientKind="petals";constructor(e){this.scene=e;for(let o=0;o<Gi;o++)this.particles.push({active:!1,x:0,y:-999,z:0,vx:0,vy:0,vz:0,gravity:0,drag:.98,life:0,maxLife:1,sizeStart:.5,sizeEnd:0,r:1,g:1,b:1});this.positions=new Float32Array(Gi*3),this.colors=new Float32Array(Gi*3),this.sizes=new Float32Array(Gi);for(let o=0;o<Gi;o++)this.positions[o*3+1]=-999;this.geo=new Et,this.geo.setAttribute("position",new kt(this.positions,3)),this.geo.setAttribute("color",new kt(this.colors,3)),this.geo.setAttribute("size",new kt(this.sizes,1));const t=new vt({transparent:!0,depthWrite:!1,blending:ot,vertexColors:!0,vertexShader:`
        attribute float size;
        varying vec3 vColor;
        void main() {
          vColor = color;
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = clamp(size * (320.0 / max(-mvPosition.z, 1.0)), 1.0, 96.0);
          gl_Position = projectionMatrix * mvPosition;
        }
      `,fragmentShader:`
        varying vec3 vColor;
        void main() {
          vec2 c = gl_PointCoord - vec2(0.5);
          float d = length(c);
          if (d > 0.5) discard;
          float soft = pow(1.0 - d * 2.0, 1.75);
          gl_FragColor = vec4(vColor * (0.9 + soft * 0.7), soft);
        }
      `});this.points=new no(this.geo,t),this.points.frustumCulled=!1,e.add(this.points),this.ringGeo=new Ii(.76,1,40),this.ringGeo.rotateX(-Math.PI/2),this.ambientPos=new Float32Array(this.ambientCount*3),this.ambientVel=new Float32Array(this.ambientCount*3);for(let o=0;o<this.ambientCount;o++)this.ambientPos[o*3]=(Math.random()-.5)*65,this.ambientPos[o*3+1]=Math.random()*20,this.ambientPos[o*3+2]=(Math.random()-.5)*65,this.ambientVel[o*3]=(Math.random()-.5)*1.4,this.ambientVel[o*3+1]=(Math.random()-.5)*.8,this.ambientVel[o*3+2]=(Math.random()-.5)*1.4;this.ambientGeo=new Et,this.ambientGeo.setAttribute("position",new kt(this.ambientPos,3));const i=document.createElement("canvas");i.width=64,i.height=64;const s=i.getContext("2d"),r=s.createRadialGradient(32,32,2,32,32,30);r.addColorStop(0,"rgba(255,255,255,1)"),r.addColorStop(.45,"rgba(255,255,255,0.75)"),r.addColorStop(1,"rgba(255,255,255,0)"),s.fillStyle=r,s.fillRect(0,0,64,64);const a=new bl(i);this.ambientMat=new Ml({color:16758741,map:a,size:.62,transparent:!0,opacity:.85,alphaTest:.02,depthWrite:!1,blending:ot}),this.ambientPoints=new no(this.ambientGeo,this.ambientMat),this.ambientPoints.frustumCulled=!1,e.add(this.ambientPoints)}setAmbientTheme(e,t){this.ambientKind=t,this.ambientMat.color.setHex(e),this.ambientMat.size=t==="petals"?.52:t==="spores"?.44:.36}spawn(e){const t=this.particles[this.cursor];this.cursor=(this.cursor+1)%Gi;const i=new ye(e.color);t.active=!0,t.x=e.x,t.y=e.y,t.z=e.z,t.vx=e.vx??0,t.vy=e.vy??0,t.vz=e.vz??0,t.gravity=e.gravity??0,t.drag=e.drag??.96,t.life=e.life??.6,t.maxLife=t.life,t.sizeStart=e.sizeStart??.8,t.sizeEnd=e.sizeEnd??.05,t.r=i.r,t.g=i.g,t.b=i.b}burst(e,t,i,s,r,a,o=7,l=3.5,c=.9,u=.65,h=-8){for(let d=0;d<s;d++){const p=Math.random()*Math.PI*2,x=o*(.35+Math.random()*.75),g=d%2===0?r:a;this.spawn({x:e+(Math.random()-.5)*.5,y:t+Math.random()*.4,z:i+(Math.random()-.5)*.5,vx:Math.cos(p)*x,vy:l*(.4+Math.random()*.9),vz:Math.sin(p)*x,gravity:h,drag:.95,life:u*(.65+Math.random()*.6),sizeStart:c*(.7+Math.random()*.6),sizeEnd:.05,color:g})}}steamBlast(e,t,i){this.burst(e,t+.5,i,38,16777215,8321023,11,8.5,1.5,.95,-2.5),this.burst(e,t+.5,i,22,16755266,16770196,9,6,1.1,.75,-4),this.ring(e,t+.2,i,10090751,6.2,.45),this.ring(e,t+.3,i,16757575,4.4,.35)}crystalShatter(e,t,i){this.burst(e,t+.7,i,42,8386047,15269375,13,7.5,1.05,.85,-14),this.burst(e,t+.7,i,18,16762478,16777215,8,5,.9,.65,-8),this.ring(e,t+.2,i,9369599,5.5,.38)}obsidianQuench(e,t,i){this.burst(e,t+.4,i,28,13105663,12089599,6.5,7.5,1.3,.9,-1.5),this.ring(e,t+.15,i,10120959,4.2,.42)}fireworks(e,t,i){const s=[16755010,4584942,16741816,16770936,9337599],r=s[Math.floor(Math.random()*s.length)],a=s[Math.floor(Math.random()*s.length)];this.burst(e,t,i,48,r,a,13,6,1.25,1.35,-5.5),this.ring(e,t,i,r,7.5,.65)}ring(e,t,i,s,r=4.5,a=.42){const o=new $e({color:s,transparent:!0,opacity:.9,side:it,depthWrite:!1,blending:ot}),l=new k(this.ringGeo,o);l.position.set(e,t,i),l.scale.setScalar(.35),this.scene.add(l),this.rings.push({mesh:l,mat:o,life:a,maxLife:a,maxScale:r})}update(e,t,i,s,r){const a=this.positions,o=this.colors,l=this.sizes;for(let h=0;h<Gi;h++){const d=this.particles[h];if(!d.active)continue;if(d.life-=e,d.life<=0){d.active=!1,a[h*3+1]=-999,l[h]=0;continue}d.vy+=d.gravity*e;const p=Math.pow(d.drag,e*60);d.vx*=p,d.vy*=p,d.vz*=p,d.x+=d.vx*e,d.y+=d.vy*e,d.z+=d.vz*e;const x=1-d.life/d.maxLife,g=d.life/d.maxLife;a[h*3]=d.x,a[h*3+1]=d.y,a[h*3+2]=d.z,o[h*3]=d.r*g,o[h*3+1]=d.g*g,o[h*3+2]=d.b*g,l[h]=d.sizeStart*(1-x)+d.sizeEnd*x}this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.color.needsUpdate=!0,this.geo.attributes.size.needsUpdate=!0;for(let h=this.rings.length-1;h>=0;h--){const d=this.rings[h];if(d.life-=e,d.life<=0)this.scene.remove(d.mesh),d.mat.dispose(),this.rings.splice(h,1);else{const p=1-d.life/d.maxLife,x=1-Math.pow(1-p,3);d.mesh.scale.setScalar(.35+x*d.maxScale),d.mat.opacity=(1-p)*.85}}const c=this.ambientPos,u=this.ambientVel;for(let h=0;h<this.ambientCount;h++){const d=h*3;this.ambientKind==="petals"?(c[d]+=(Math.sin(r*.9+h)*.9+1.1)*e,c[d+1]-=(.9+h%5*.15)*e,c[d+2]+=Math.cos(r*.7+h*1.3)*.8*e):this.ambientKind==="embers"?(c[d]+=Math.sin(r*1.5+h)*1.2*e,c[d+1]+=(1.6+h%4*.45)*e,c[d+2]+=Math.cos(r*1.2+h)*1.1*e):this.ambientKind==="spores"?(c[d]+=Math.sin(r*.55+h*.7)*.65*e,c[d+1]+=Math.cos(r*.65+h)*.45*e,c[d+2]+=Math.cos(r*.5+h*.9)*.65*e):(c[d]+=u[d]*1.6*e,c[d+1]+=Math.sin(r*1.4+h)*.9*e,c[d+2]+=u[d+2]*1.6*e);const p=34;c[d]-t>p&&(c[d]-=p*2),c[d]-t<-p&&(c[d]+=p*2),c[d+2]-s>p&&(c[d+2]-=p*2),c[d+2]-s<-p&&(c[d+2]+=p*2),c[d+1]<i-3&&(c[d+1]=i+19),c[d+1]>i+21&&(c[d+1]=i-1)}this.ambientGeo.attributes.position.needsUpdate=!0}}class bm{keys=new Set;mouseNdc=new Te(0,0);mouseLeftDown=!1;mouseRightDown=!1;mouseMidDown=!1;pendingPrimaryPress=!1;pendingSkillPress=!1;pendingDashPress=!1;pendingInteractPress=!1;pendingPingPress=!1;raycaster=new Mh;groundPlane=new Ci(new I(0,1,0),0);hitPoint=new I;lastAimX=0;lastAimZ=-6;usingGamepad=!1;prevGpButtons=[];enabled=!0;constructor(e){window.addEventListener("keydown",t=>{if(this.isTypingTarget(t.target))return;const i=t.code;this.keys.has(i)||((i==="Space"||i==="ShiftLeft"||i==="ShiftRight")&&(this.pendingDashPress=!0),i==="KeyJ"&&(this.pendingPrimaryPress=!0),i==="KeyK"&&(this.pendingSkillPress=!0),(i==="KeyE"||i==="KeyF")&&(this.pendingInteractPress=!0),i==="KeyQ"&&(this.pendingPingPress=!0)),this.keys.add(i),["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(i)&&this.enabled&&t.preventDefault()}),window.addEventListener("keyup",t=>{this.keys.delete(t.code)}),window.addEventListener("blur",()=>{this.keys.clear(),this.mouseLeftDown=!1,this.mouseRightDown=!1,this.mouseMidDown=!1}),e.addEventListener("mousemove",t=>{const i=e.getBoundingClientRect();this.mouseNdc.x=(t.clientX-i.left)/i.width*2-1,this.mouseNdc.y=-((t.clientY-i.top)/i.height)*2+1,this.usingGamepad=!1}),e.addEventListener("mousedown",t=>{this.enabled&&(this.usingGamepad=!1,t.button===0?(this.mouseLeftDown=!0,this.pendingPrimaryPress=!0):t.button===2?(this.mouseRightDown=!0,this.pendingSkillPress=!0):t.button===1&&(t.preventDefault(),this.mouseMidDown=!0))}),window.addEventListener("mouseup",t=>{t.button===0&&(this.mouseLeftDown=!1),t.button===2&&(this.mouseRightDown=!1),t.button===1&&(this.mouseMidDown=!1)}),e.addEventListener("contextmenu",t=>t.preventDefault())}isTypingTarget(e){if(!e||!(e instanceof HTMLElement))return!1;const t=e.tagName;return t==="INPUT"||t==="TEXTAREA"||e.isContentEditable}sample(e,t,i,s){if(!this.enabled)return this.clearPending(),{moveX:0,moveZ:0,aimX:t,aimZ:s-4,primaryDown:!1,primaryPressed:!1,skillPressed:!1,dashPressed:!1,bondDown:!1,interactPressed:!1,pingPressed:!1};let r=0,a=0;(this.keys.has("KeyA")||this.keys.has("ArrowLeft"))&&(r-=1),(this.keys.has("KeyD")||this.keys.has("ArrowRight"))&&(r+=1),(this.keys.has("KeyW")||this.keys.has("ArrowUp"))&&(a-=1),(this.keys.has("KeyS")||this.keys.has("ArrowDown"))&&(a+=1);let o=this.mouseLeftDown||this.keys.has("KeyJ"),l=this.pendingPrimaryPress,c=this.pendingSkillPress,u=this.pendingDashPress,h=this.keys.has("KeyE")||this.mouseMidDown,d=this.pendingInteractPress,p=this.pendingPingPress;const g=(navigator.getGamepads?navigator.getGamepads():[])[0];if(g&&g.connected){const f=Math.abs(g.axes[0]??0)>.16?g.axes[0]:0,b=Math.abs(g.axes[1]??0)>.16?g.axes[1]:0;Math.hypot(f,b)>.16&&(r=f,a=b,this.usingGamepad=!0);const S=g.axes[2]??0,v=g.axes[3]??0;Math.hypot(S,v)>.25?(this.usingGamepad=!0,this.lastAimX=t+S*9,this.lastAimZ=s+v*9):this.usingGamepad&&Math.hypot(r,a)>.2&&(this.lastAimX=t+r*8,this.lastAimZ=s+a*8);const C=A=>!!(g.buttons[A]?.pressed||(g.buttons[A]?.value??0)>.35),E=A=>C(A)&&!this.prevGpButtons[A];(C(7)||C(2))&&(o=!0),(E(7)||E(2))&&(l=!0),(E(6)||C(1)&&!this.prevGpButtons[1])&&(c=!0),(E(0)||E(4))&&(u=!0),C(5)&&(h=!0),(E(5)||E(2))&&(d=!0),E(3)&&(p=!0),this.prevGpButtons=g.buttons.map((A,R)=>C(R))}const m=Math.hypot(r,a);return m>1&&(r/=m,a/=m),this.usingGamepad||(this.groundPlane.constant=-i,this.raycaster.setFromCamera(this.mouseNdc,e),this.raycaster.ray.intersectPlane(this.groundPlane,this.hitPoint)&&(this.lastAimX=this.hitPoint.x,this.lastAimZ=this.hitPoint.z)),this.clearPending(),{moveX:r,moveZ:a,aimX:this.lastAimX,aimZ:this.lastAimZ,primaryDown:o,primaryPressed:l,skillPressed:c,dashPressed:u,bondDown:h,interactPressed:d,pingPressed:p}}clearPending(){this.pendingPrimaryPress=!1,this.pendingSkillPress=!1,this.pendingDashPress=!1,this.pendingInteractPress=!1,this.pendingPingPress=!1}}let _s=null;function Di(n=512){const e=document.createElement("canvas");e.width=n,e.height=n;const t=e.getContext("2d");return[e,t]}function ii(n,e=1,t=!0){const i=new bl(n);return i.wrapS=On,i.wrapT=On,i.repeat.set(e,e),t&&(i.colorSpace=Ot),i.anisotropy=4,i.needsUpdate=!0,i}function Pn(n){let e=n>>>0;return()=>(e=e*1664525+1013904223>>>0,e/4294967296)}function ra(n){const[e,t]=Di(512),i=Pn(101);t.fillStyle=n?"#282828":"#b7a994",t.fillRect(0,0,512,512);const s=4,r=512/s;for(let a=0;a<s;a++){const l=a%2*64;for(let c=-1;c<=4;c++){const u=c*128+l,h=a*r,d=122,p=r-6,x=Math.floor(i()*24-12);if(n)t.fillStyle=`rgb(${180+x}, ${180+x}, ${180+x})`;else{const g=228+x,m=216+x,f=195+x;t.fillStyle=`rgb(${g},${m},${f})`}t.beginPath(),t.roundRect(u+3,h+3,d,p,8),t.fill(),t.strokeStyle=n?"rgba(255,255,255,0.45)":"rgba(255,248,232,0.5)",t.lineWidth=3,t.strokeRect(u+6,h+6,d-6,p-6);for(let g=0;g<18;g++){const m=u+8+i()*(d-16),f=h+8+i()*(p-16),b=2+i()*9;t.fillStyle=n?`rgba(120,120,120,${.08+i()*.12})`:i()>.5?`rgba(255,246,225,${.08+i()*.1})`:`rgba(135,115,92,${.06+i()*.1})`,t.beginPath(),t.arc(m,f,b,0,Math.PI*2),t.fill()}}}return n||(t.strokeStyle="rgba(218, 178, 98, 0.35)",t.lineWidth=4,t.strokeRect(14,14,484,484)),e}function Sm(){const n=ra(!1),e=n.getContext("2d"),t=Pn(202);for(let i=0;i<65;i++){const s=t()*512,r=t()*512,a=12+t()*34,o=e.createRadialGradient(s,r,2,s,r,a);o.addColorStop(0,`rgba(${78+Math.floor(t()*35)}, ${158+Math.floor(t()*35)}, ${92+Math.floor(t()*25)}, 0.58)`),o.addColorStop(1,"rgba(65, 132, 82, 0)"),e.fillStyle=o,e.beginPath(),e.arc(s,r,a,0,Math.PI*2),e.fill()}for(let i=0;i<24;i++)e.fillStyle=t()>.4?"rgba(255, 198, 214, 0.78)":"rgba(255, 232, 160, 0.8)",e.beginPath(),e.ellipse(t()*512,t()*512,4,2.2,t()*Math.PI,0,Math.PI*2),e.fill();return n}function wm(){const[n,e]=Di(512);e.fillStyle="#121324",e.fillRect(0,0,512,512);const t=256,i=256,s=["#ff8b38","#ffd257","#2be8df","#5878ff","#d94c7a","#ffad5c"];[240,175,115,58].forEach((o,l)=>{const c=l===3?8:16;for(let u=0;u<c;u++){const h=u/c*Math.PI*2,d=(u+1)/c*Math.PI*2;e.beginPath(),e.moveTo(t,i),e.arc(t,i,o,h,d),e.closePath(),e.fillStyle=s[(u+l*2)%s.length],e.fill(),e.strokeStyle="#141521",e.lineWidth=6,e.stroke()}});const a=e.createRadialGradient(t,i,4,t,i,56);return a.addColorStop(0,"#fff7cc"),a.addColorStop(.65,"#ffaa3b"),a.addColorStop(1,"#d9483b"),e.fillStyle=a,e.beginPath(),e.arc(t,i,52,0,Math.PI*2),e.fill(),e.strokeStyle="#1c1926",e.lineWidth=6,e.stroke(),n}function Tm(){const[n,e]=Di(512),t=Pn(303);e.fillStyle="#1a1526",e.fillRect(0,0,512,512);const i=64;for(let s=0;s<=512+i;s+=i*.86){const r=Math.round(s/(i*.86));for(let a=-i;a<=512+i;a+=i){const o=a+r%2*(i*.5),l=s;e.beginPath();for(let u=0;u<6;u++){const h=u/6*Math.PI*2+Math.PI/6,d=o+Math.cos(h)*(i*.48),p=l+Math.sin(h)*(i*.48);u===0?e.moveTo(d,p):e.lineTo(d,p)}e.closePath();const c=26+Math.floor(t()*22);e.fillStyle=`rgb(${c+8}, ${c}, ${c+22})`,e.fill(),e.strokeStyle=t()>.35?"rgba(150, 95, 255, 0.72)":"rgba(255, 142, 62, 0.8)",e.lineWidth=3.5,e.stroke()}}return n}function Em(){const[n,e]=Di(512),t=Pn(404),i=e.createLinearGradient(0,0,512,512);i.addColorStop(0,"#a6f8ff"),i.addColorStop(.5,"#62d7f0"),i.addColorStop(1,"#bceeff"),e.fillStyle=i,e.fillRect(0,0,512,512);for(let s=0;s<48;s++){const r=t()*512,a=t()*512,o=24+t()*68;e.beginPath(),e.moveTo(r,a-o),e.lineTo(r+o*.7,a),e.lineTo(r,a+o),e.lineTo(r-o*.7,a),e.closePath(),e.fillStyle=t()>.5?"rgba(255,255,255,0.22)":"rgba(35,155,195,0.16)",e.fill(),e.strokeStyle="rgba(235, 255, 255, 0.48)",e.lineWidth=2,e.stroke()}return n}function Am(){const[n,e]=Di(512),t=Pn(505);e.fillStyle="#1b314d",e.fillRect(0,0,512,512);for(let i=0;i<512;i+=128)for(let s=0;s<512;s+=128){const r=Math.floor(t()*20);e.fillStyle=`rgb(${38+r}, ${66+r}, ${98+r})`,e.fillRect(s+3,i+3,122,122),e.strokeStyle="rgba(92, 240, 232, 0.25)",e.lineWidth=2,e.strokeRect(s+8,i+8,112,112)}for(let i=0;i<16;i++){e.beginPath();let s=t()*512,r=t()*512;e.moveTo(s,r);for(let a=0;a<6;a++)s+=(t()-.5)*140,r+=(t()-.5)*140,e.lineTo(s,r);e.strokeStyle=i%3===0?"rgba(90, 255, 232, 0.42)":"rgba(180, 224, 255, 0.22)",e.lineWidth=2+t()*3,e.stroke()}return n}function Cm(){const[n,e]=Di(512),t=e.createRadialGradient(256,256,12,256,256,256);t.addColorStop(0,"#f3d48c"),t.addColorStop(.55,"#c99746"),t.addColorStop(1,"#7a5724"),e.fillStyle=t,e.fillRect(0,0,512,512),e.strokeStyle="rgba(255, 244, 198, 0.65)",[54,112,174,224,244].forEach((i,s)=>{e.lineWidth=s%2===0?5:2.5,e.beginPath(),e.arc(256,256,i,0,Math.PI*2),e.stroke()});for(let i=0;i<36;i++){const s=i/36*Math.PI*2,r=i%3===0?174:210;e.beginPath(),e.moveTo(256+Math.cos(s)*r,256+Math.sin(s)*r),e.lineTo(256+Math.cos(s)*244,256+Math.sin(s)*244),e.strokeStyle="rgba(72, 42, 12, 0.55)",e.lineWidth=i%3===0?4:2,e.stroke()}return n}function Rm(){const[n,e]=Di(512),t=Pn(606);e.fillStyle="#5c3c28",e.fillRect(0,0,512,512);for(let i=0;i<512;i+=32){const s=Math.floor(t()*24-12);e.fillStyle=`rgb(${112+s}, ${74+s}, ${46+s})`,e.fillRect(0,i+2,512,28),e.strokeStyle="rgba(42, 24, 14, 0.45)",e.lineWidth=2,e.beginPath(),e.moveTo(0,i+31),e.lineTo(512,i+31),e.stroke()}return n}function Pm(){const[n,e]=Di(256);e.clearRect(0,0,256,256);const t=128,i=128,s=e.createRadialGradient(t,i,12,t,i,120);s.addColorStop(0,"rgba(255,255,255,0.65)"),s.addColorStop(.55,"rgba(255,255,255,0.22)"),s.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=s,e.fillRect(0,0,256,256),e.strokeStyle="rgba(255,255,255,0.92)",e.lineWidth=5,e.beginPath(),e.arc(t,i,102,0,Math.PI*2),e.stroke(),e.lineWidth=3,e.beginPath(),e.arc(t,i,78,0,Math.PI*2),e.stroke();for(let r=0;r<8;r++){const a=r/8*Math.PI*2;e.beginPath(),e.moveTo(t+Math.cos(a)*32,i+Math.sin(a)*32),e.lineTo(t+Math.cos(a)*102,i+Math.sin(a)*102),e.stroke()}return n}function Bs(){return _s||(_s={flagstone:ii(ra(!1),1,!0),flagstoneBump:ii(ra(!0),1,!1),mossStone:ii(Sm(),1,!0),stainedGlass:ii(wm(),1,!0),obsidian:ii(Tm(),1,!0),iceCrystal:ii(Em(),1,!0),moonMarble:ii(Am(),1,!0),goldAstrolabe:ii(Cm(),1,!0),woodDeck:ii(Rm(),1,!0),glowRune:ii(Pm(),1,!0)},_s)}function Oo(n){const e=n==="ember",t=new nt,i=new nt;t.add(i);const s=e?14239782:1476252,r=e?16760647:8321008,a=e?16751931:4584942,o=e?3872789:861752,l=new de({color:s,roughness:.58,metalness:.12}),c=new de({color:r,roughness:.3,metalness:.65,emissive:a,emissiveIntensity:.32}),u=new de({color:o,roughness:.75}),h=new de({color:a,emissive:a,emissiveIntensity:1.25,roughness:.18}),d=new k(new Ue(.32,.62,1.08,14),l);d.position.y=.62,d.castShadow=!0,d.receiveShadow=!0,i.add(d);const p=new k(new dt(.58,.055,8,20),c);p.rotation.x=Math.PI/2,p.position.y=.14,i.add(p);const x=new k(new bt(.62,.52,14),l);x.position.y=1.18,x.castShadow=!0,i.add(x);const g=new k(new dt(.34,.055,8,16),c);g.rotation.x=Math.PI/2,g.position.y=1.32,i.add(g);const m=new k(new Tt(.3,14,12),u);if(m.position.y=1.56,i.add(m),e){const Ce=new k(new bt(.38,.66,12),l);Ce.position.set(0,1.82,-.05),Ce.rotation.x=-.22,Ce.castShadow=!0,i.add(Ce);const Be=new k(new dt(.31,.04,8,16,Math.PI),c);Be.position.set(0,1.66,.06),Be.rotation.z=Math.PI,i.add(Be)}else{const Ce=new k(new Tt(.36,14,12,0,Math.PI*2,0,Math.PI*.65),l);Ce.position.set(0,1.62,-.03),Ce.castShadow=!0,i.add(Ce);const Be=new k(new dt(.24,.045,8,18,Math.PI*1.35),h);Be.position.set(0,1.98,.04),Be.rotation.z=-Math.PI*.18,i.add(Be)}const f=new Tt(.055,8,8),b=new k(f,h);b.position.set(-.11,1.58,.26);const S=new k(f,h);S.position.set(.11,1.58,.26),i.add(b,S);const v=new et(.16,.05,.85);v.translate(0,0,-.42);const C=new k(v,c);C.position.set(-.14,1.3,-.22);const E=new k(v,l);E.position.set(.14,1.24,-.22),i.add(C,E);const A=new k(new dt(.46,.035,8,28),h);A.position.set(0,1.55,-.34),i.add(A);const R=new k(e?new pt(.14,0):new _a(.14,0),h);R.position.set(e?-.68:.68,1.68,.1),i.add(R);const w=new nt;w.position.set(.56,1.02,.24);const y=new k(new Ue(.045,.04,1.65,8),new de({color:e?7027231:2513262,roughness:.45,metalness:.4}));y.rotation.x=.28,w.add(y);const P=new k(new dt(.22,.032,8,18),c);P.position.set(0,.86,.24),w.add(P);const B=new k(e?new pt(.16,0):new pt(.15,1),h);B.position.set(0,.86,.24),w.add(B),i.add(w);const O=Bs(),X=new $e({map:O.glowRune,color:a,transparent:!0,opacity:.52,depthWrite:!1,blending:ot}),Y=new k(new Gt(2.15,2.15),X);Y.rotation.x=-Math.PI/2,Y.position.y=.06,t.add(Y);const W=new k(new Tt(1.18,18,14),new $e({color:e?16757575:5436159,transparent:!0,opacity:.24,wireframe:!1,depthWrite:!1,blending:ot}));W.position.y=1.05,W.visible=!1,t.add(W);const K=new nt,G=new k(new pt(.36,0),h);G.position.y=.9;const ne=new k(new Ue(.45,.38,.9,6,1,!0),new de({color:r,metalness:.75,roughness:.25,wireframe:!0}));ne.position.y=.9;const he=new k(new Ue(.08,.42,7.5,10,1,!0),new $e({color:a,transparent:!0,opacity:.24,depthWrite:!1,blending:ot,side:it}));he.position.y=4.2,K.add(G,ne,he),K.visible=!1,t.add(K);const ve=new Tl(a,2.4,11,1.8);return ve.position.set(0,1.8,.2),t.add(ve),{root:t,bodyGroup:i,scarfA:C,scarfB:E,halo:A,orb:R,staff:w,light:ve,groundRing:Y,shieldDome:W,downedLantern:K,hitMat:l,baseColorHex:s}}function Ho(n,e,t){if(n.root.position.set(e.x,e.y,e.z),e.downed){n.bodyGroup.visible=!1,n.downedLantern.visible=!0,n.downedLantern.position.y=Math.sin(t*3.5)*.22,n.downedLantern.rotation.y=t*1.4,n.light.intensity=2.6+Math.sin(t*7)*1.2;return}n.bodyGroup.visible=!0,n.downedLantern.visible=!1,n.bodyGroup.rotation.y=e.facing;const i=Math.hypot(e.vx,e.vz),s=Math.min(1,i/9),r=e.grounded?Math.abs(Math.sin(e.animTime*9.5))*.14*s:.08;if(n.bodyGroup.position.y=r+(e.dashTime>0?.16:0),n.bodyGroup.rotation.x=s*.16+(e.dashTime>0?.28:0),e.slamAnim>0){const u=Math.sin(e.slamAnim*Math.PI);n.bodyGroup.scale.set(1+u*.22,1-u*.22,1+u*.22)}else e.dashTime>0?n.bodyGroup.scale.set(.88,1.12,1.18):n.bodyGroup.scale.set(1,1,1);const a=.22+s*.55;n.scarfA.rotation.x=-.35+Math.sin(t*9+.5)*a*.4,n.scarfA.rotation.y=Math.cos(t*7)*.28*a,n.scarfB.rotation.x=-.25+Math.cos(t*8.5)*a*.45,n.scarfB.rotation.y=Math.sin(t*6.5)*.3*a,n.halo.rotation.z=t*(e.channeling||e.bonding?2.6:.7);const o=t*2.2+(e.role==="ember"?0:Math.PI);n.orb.position.set(Math.cos(o)*.72,1.62+Math.sin(t*3.4)*.14,Math.sin(o)*.52),n.orb.rotation.y=t*2.4;const l=e.castAnim>0?Math.sin(e.castAnim*Math.PI)*.45:0,c=e.channeling?.35:0;n.staff.rotation.x=l+c,n.staff.position.z=.24+l*.5,n.groundRing.rotation.z=t*(e.role==="ember"?.45:-.45),n.shieldDome.visible=e.shield>.5,n.shieldDome.visible&&(n.shieldDome.rotation.y=t*1.1),e.hitFlash>0?(n.hitMat.emissive.setHex(16777215),n.hitMat.emissiveIntensity=e.hitFlash*2.5):(n.hitMat.emissive.setHex(0),n.hitMat.emissiveIntensity=0),n.light.intensity=e.channeling||e.bonding?3.8:2.3}function Go(n){const e=new nt,t=n==="ember"?16757575:5436927,i=new k(new Ii(.58,.72,28),new $e({color:t,transparent:!0,opacity:.78,side:it,depthWrite:!1,blending:ot}));i.rotation.x=-Math.PI/2;const s=new k(new qn(.14,16),new $e({color:16777215,transparent:!0,opacity:.9,side:it,depthWrite:!1,blending:ot}));return s.rotation.x=-Math.PI/2,e.add(i,s),e}function zm(n){const e=new nt;e.position.set(n.x,n.y,n.z);const t=new nt;e.add(t);const s={moss_sprite:{col:4958312,em:9368950},shell_crab:{col:12088894,em:16755268},briar_stalker:{col:6043230,em:16736905},cinder_wisp:{col:16734751,em:16757575},magma_beetle:{col:6167833,em:16737818},glass_knight:{col:5143208,em:8319743},manta_shade:{col:1654123,em:4125408},frost_sentinel:{col:7920885,em:10942463}}[n.kind],r=new de({color:s.col,emissive:s.em,emissiveIntensity:.32,roughness:.42,metalness:.25,flatShading:!0}),a=new $e({color:16774604});let o;if(n.kind==="moss_sprite"){const m=new k(new Ls(.62,0),r);m.position.y=.95,m.castShadow=!0;const f=new k(new bt(.55,.65,6),new de({color:16752324,emissive:16740008,emissiveIntensity:.35}));f.position.y=1.62,t.add(m,f)}else if(n.kind==="shell_crab"){const m=new k(new Tt(.92,10,8,0,Math.PI*2,0,Math.PI*.58),r);m.position.y=.45,m.castShadow=!0;const f=new k(new et(.42,.34,.68),r);f.position.set(-.82,.45,.65);const b=new k(new et(.42,.34,.68),r);b.position.set(.82,.45,.65),t.add(m,f,b)}else if(n.kind==="briar_stalker"){const m=new k(new et(.8,.72,1.45),r);m.position.y=.75,m.castShadow=!0;const f=new k(new bt(.45,.85,6),r);f.rotation.x=Math.PI/2,f.position.set(0,.92,.95),t.add(m,f)}else if(n.kind==="cinder_wisp"){const m=new k(new pt(.62,0),r);m.position.y=1.55;const f=new k(new dt(.85,.06,6,18),new $e({color:16763989}));f.position.y=1.55,t.add(m,f)}else if(n.kind==="magma_beetle"){const m=new k(new Ls(1.05,1),r);m.scale.set(1.05,.72,1.25),m.position.y=.82,m.castShadow=!0;const f=new k(new bt(.28,.95,6),new de({color:16749102,emissive:16734738,emissiveIntensity:1.6}));f.rotation.x=Math.PI*.35,f.position.set(0,1.05,1.15),t.add(m,f)}else if(n.kind==="glass_knight"){const m=new k(new Ue(.45,.62,1.85,8),r);m.position.y=1.05,m.castShadow=!0;const f=new k(new pt(.48,0),r);f.position.y=2.2,o=new k(new et(1.55,1.85,.18),new de({color:10089727,emissive:4581631,emissiveIntensity:1.1,transparent:!0,opacity:.72})),o.position.set(0,1.2,.92),t.add(m,f,o)}else if(n.kind==="manta_shade"){const m=new k(new bt(1.35,1.8,4),r);m.rotation.x=Math.PI/2,m.scale.set(1.3,1,.28),m.position.y=1.45,t.add(m)}else{const m=new k(new Ue(.65,.82,2.2,6),r);m.position.y=1.15,m.castShadow=!0;const f=new k(new pt(.68,0),new de({color:14285823,emissive:6484735,emissiveIntensity:1.4}));f.position.y=2.55,t.add(m,f)}const l=new k(new Tt(.09,6,6),a);l.position.set(-.2,1.2,.58);const c=new k(new Tt(.09,6,6),a);c.position.set(.2,1.2,.58),t.add(l,c);const u=new k(new pt(n.radius*1.42,0),new de({color:10942719,emissive:4909311,emissiveIntensity:.85,transparent:!0,opacity:.56,roughness:.1}));u.position.y=1.1,u.visible=!1,e.add(u);const h=new k(new Ii(n.radius*.9,n.radius*1.32,22),new $e({color:4584959,transparent:!0,opacity:.78,side:it,depthWrite:!1,blending:ot}));h.rotation.x=-Math.PI/2,h.position.y=.08,h.visible=!1,e.add(h);const d=new k(new dt(n.radius*1.05,.08,6,18),new $e({color:16747563,transparent:!0,opacity:.85}));d.rotation.x=Math.PI/2,d.position.y=1.25,d.visible=!1,e.add(d);const p=new k(new Ii(n.radius*1.1,n.radius*1.65,24),new $e({color:16731212,transparent:!0,opacity:.75,side:it,depthWrite:!1}));p.rotation.x=-Math.PI/2,p.position.y=.1,p.visible=!1,e.add(p);const x=new k(new Gt(1.75,.2),new $e({color:725020,transparent:!0,opacity:.78,side:it}));x.position.set(0,2.85,0);const g=new k(new Gt(1.66,.12),new $e({color:16739154,side:it}));return g.position.set(0,2.85,.02),e.add(x,g),{id:n.id,root:e,body:t,iceCage:u,wetRing:h,burnHalo:d,shieldMesh:o,hpBarBg:x,hpBarFill:g,telegraphRing:p,primaryMat:r}}function Im(n,e,t,i){n.root.position.set(e.x,e.y,e.z),n.body.rotation.y=e.facing;const s=e.kind==="cinder_wisp"||e.kind==="manta_shade";if(n.body.position.y=s?Math.sin(t*4+e.id)*.25:Math.abs(Math.sin(e.animTime*7))*.12,n.iceCage.visible=e.frozenTimer>0,n.wetRing.visible=e.wetTimer>0&&e.frozenTimer<=0,n.burnHalo.visible=e.burnTimer>0,n.burnHalo.visible&&(n.burnHalo.rotation.z=t*4),n.shieldMesh&&(n.shieldMesh.visible=e.shielded),n.telegraphRing.visible=e.telegraphTimer>0,n.telegraphRing.visible){const a=1+Math.sin(t*24)*.14;n.telegraphRing.scale.setScalar(a)}e.hitFlash>0?(n.primaryMat.emissive.setHex(16777215),n.primaryMat.emissiveIntensity=2.5*e.hitFlash):e.quenchedTimer>0?(n.primaryMat.emissive.setHex(10184447),n.primaryMat.emissiveIntensity=.85):n.primaryMat.emissiveIntensity=.32;const r=e.hp<e.maxHp;if(n.hpBarBg.visible=r,n.hpBarFill.visible=r,r){const a=Math.max(.01,e.hp/e.maxHp);n.hpBarFill.scale.x=a,n.hpBarFill.position.x=-(1-a)*.83,n.hpBarBg.quaternion.copy(i.quaternion),n.hpBarFill.quaternion.copy(i.quaternion)}}function Dm(n){const e=new nt;e.position.set(n.x,n.y,n.z);const t=new de({color:14660696,roughness:.28,metalness:.8});let i=new de({color:12750408,emissive:16751416,emissiveIntensity:.5,roughness:.35,metalness:.6});const s=new nt,r=new nt,a=new nt;e.add(s,r,a);let o;if(n.kind==="bellkeeper"){i=new de({color:7307858,emissive:7031580,emissiveIntensity:.18,roughness:.7,metalness:.32});const u=new k(new bt(2.6,4.6,16),i);u.position.y=2.9,u.castShadow=!0;const h=new k(new pt(1.05,0),new de({color:15771704,emissive:13396756,emissiveIntensity:.72,roughness:.35}));h.position.y=1.4;const d=new k(new dt(1.75,.24,8,24),t);d.rotation.x=Math.PI/2,d.position.y=5.1,s.add(u,h,d);for(let p=0;p<4;p++){const x=p/4*Math.PI*2,g=new k(new et(1.3,2.4,.38),t);g.position.set(Math.cos(x)*3.1,2.6,Math.sin(x)*3.1),g.lookAt(0,2.6,0),r.add(g)}}else if(n.kind==="ignis"){i=new de({color:13189656,emissive:14243862,emissiveIntensity:.55,roughness:.3,metalness:.6});const u=new k(new pt(2.2,1),i);u.position.y=3.2,s.add(u);for(let d of[-1,1]){const p=new k(new et(3.8,1.8,.25),new de({color:15900472,emissive:14240788,emissiveIntensity:.68,transparent:!0,opacity:.86}));p.position.set(d*3.4,3.6,-.4),p.rotation.z=d*.25,r.add(p)}const h=new k(new dt(3.4,.16,8,32),t);h.position.y=3.2,a.add(h)}else if(n.kind==="thalassa"){i=new de({color:1474726,emissive:2542018,emissiveIntensity:.65,transparent:!0,opacity:.84,roughness:.2});const u=new k(new Tt(2.9,24,16,0,Math.PI*2,0,Math.PI*.62),i);u.position.y=3.8;const h=new k(new pt(1.15,0),new de({color:12122367,emissive:4120309,emissiveIntensity:1.2}));h.position.y=3.2,s.add(u,h);for(let d=0;d<6;d++){const p=d/6*Math.PI*2,x=new k(new Ue(.18,.05,3.8,8),new de({color:7140863,emissive:3006719,emissiveIntensity:1.2}));x.position.set(Math.cos(p)*1.8,1.8,Math.sin(p)*1.8),r.add(x)}}else if(n.kind==="twin_wardens"){i=new de({color:16096568,emissive:16743196,emissiveIntensity:1.2,metalness:.65,roughness:.25});const u=new k(new pt(1.85,0),i);u.position.y=2.6;const h=new k(new dt(2.5,.14,8,28),t);h.position.y=2.6,s.add(u),r.add(h),o=new nt;const d=new de({color:4581631,emissive:3331573,emissiveIntensity:1.35,metalness:.45,roughness:.2}),p=new k(new pt(1.85,0),d);p.position.y=2.6;const x=new k(new dt(2.5,.14,8,28),d);x.position.y=2.6,o.add(p,x),e.add(o)}else{i=new de({color:788503,emissive:2495040,emissiveIntensity:.25,roughness:.62,metalness:.32});const u=new k(new Tt(2.35,24,20),i);u.position.y=3.8,s.add(u);const h=new k(new dt(3.6,.22,10,48),new de({color:16096568,emissive:14246420,emissiveIntensity:.85,roughness:.4}));h.position.y=3.8,r.add(h);const d=new k(new dt(4.4,.18,10,48),new de({color:4581621,emissive:1750476,emissiveIntensity:.85,roughness:.4}));d.position.y=3.8,d.rotation.x=Math.PI*.35,a.add(d)}const l=new k(new Tt(n.radius*1.25,22,16),new $e({color:16755266,transparent:!0,opacity:.26,wireframe:!0,depthWrite:!1,blending:ot}));l.position.y=2.8,l.visible=!1,e.add(l);const c=new k(new Ii(n.radius*1.1,n.radius*2.5,40),new $e({color:16731965,transparent:!0,opacity:.65,side:it,depthWrite:!1,blending:ot}));return c.rotation.x=-Math.PI/2,c.position.y=.14,c.visible=!1,e.add(c),{id:n.id,root:e,core:s,ringA:r,ringB:a,shieldMesh:l,telegraphMesh:c,twinGroup:o,primaryMat:i}}function Lm(n,e,t){if(n.root.position.set(e.x,e.y,e.z),n.root.visible=!e.defeated,e.defeated)return;const i=Math.sin(t*2.2)*.35;if(n.core.position.y=i,n.core.rotation.y=e.facing,n.ringA.rotation.y=t*(e.staggerTimer>0?.25:1.15),n.ringB.rotation.y=-t*.85,n.ringB.rotation.z=Math.sin(t*.9)*.35,n.twinGroup&&e.twinX!==void 0&&e.twinZ!==void 0&&(n.twinGroup.visible=(e.twinHp??0)>0,n.twinGroup.position.set(e.twinX-e.x,i,e.twinZ-e.z),n.twinGroup.rotation.y=-t*1.4),n.shieldMesh.visible=e.shieldType!=="none"&&e.shieldHp>0,n.shieldMesh.visible){const s=n.shieldMesh.material;e.shieldType==="solar"?s.color.setHex(16749102):e.shieldType==="lunar"?s.color.setHex(4584959):e.shieldType==="mirror"?s.color.setHex(13170943):s.color.setHex(14067798),n.shieldMesh.rotation.y=t*.9}n.telegraphMesh.visible=e.telegraphTimer>0,n.telegraphMesh.visible&&n.telegraphMesh.scale.setScalar(1+Math.sin(t*18)*.08),e.hitFlash>0?(n.primaryMat.emissive.setHex(16765578),n.primaryMat.emissiveIntensity=.72):e.staggerTimer>0?(n.primaryMat.emissive.setHex(4581621),n.primaryMat.emissiveIntensity=.62+Math.sin(t*16)*.18):(n.primaryMat.emissive.setHex(e.kind==="solstice"?2495040:e.kind==="bellkeeper"?7031580:16743204),n.primaryMat.emissiveIntensity=e.kind==="solstice"?.25:e.kind==="bellkeeper"?.18:.45)}function Dl(n,e){const t=Bs();switch(n){case"moss":return new de({map:t.mossStone,bumpMap:t.flagstoneBump,bumpScale:.14,roughness:.76});case"stained":return new de({map:t.stainedGlass,emissiveMap:t.stainedGlass,emissive:new ye(16755302),emissiveIntensity:.42,roughness:.25,metalness:.15});case"marble":return new de({map:t.moonMarble,bumpMap:t.flagstoneBump,bumpScale:.08,roughness:.35,metalness:.12});case"gold":case"gear":case"elevator":return new de({map:t.goldAstrolabe,roughness:.68,metalness:.28});case"obsidian":return new de({map:t.obsidian,emissiveMap:t.obsidian,emissive:new ye(10181119),emissiveIntensity:.35,roughness:.36,metalness:.25});case"ice_bridge":return new de({map:t.iceCrystal,emissive:new ye(3991807),emissiveIntensity:.38,roughness:.16,metalness:.1,transparent:!0,opacity:.88});case"barge":return new de({map:t.woodDeck,roughness:.68,metalness:.1});case"bridge":return new de({map:e===3?t.moonMarble:t.flagstone,bumpMap:t.flagstoneBump,bumpScale:.12,roughness:.6,color:e===2?10194344:15721422});default:return new de({map:e===3?t.moonMarble:e===1?t.mossStone:t.flagstone,bumpMap:t.flagstoneBump,bumpScale:.14,roughness:.68,color:e===2?9274009:e===4?15919320:16051161})}}function Um(n,e){const t=new nt;t.position.set(n.x,n.y,n.z);const i=Dl(n.kind,e);if(i.map&&n.kind!=="stained"&&n.kind!=="gold"&&n.kind!=="gear"){const l=i.map.clone();l.needsUpdate=!0;const c=n.shape==="cylinder"?(n.radius??n.w*.5)*2:n.w,u=n.shape==="cylinder"?(n.radius??n.d*.5)*2:n.d;l.repeat.set(Math.max(1,Math.round(c/7)),Math.max(1,Math.round(u/7))),i.map=l}const s=e===1?14205851:e===2?12877378:e===3?4108489:e===4?14333020:13607784,r=e===1?6050633:e===2?2892339:e===3?1255234:e===4?4537180:2497843,a=new de({color:s,roughness:.45,metalness:.42}),o=new de({color:r,roughness:.9,flatShading:!0});if(n.shape==="cylinder"){const l=n.radius??n.w*.5,c=n.h,u=new k(new Ue(l,l*.98,c,28),i);u.position.y=-c*.5,u.receiveShadow=!0,u.castShadow=!0,t.add(u);const h=new k(new dt(l,.14,8,36),a);if(h.rotation.x=Math.PI/2,h.position.y=-.05,t.add(h),n.kind!=="gear"&&n.kind!=="ice_bridge"&&n.kind!=="obsidian"&&n.kind!=="elevator"){const d=Math.min(12,Math.max(4.5,l*.72)),p=new k(new bt(l*.92,d,11),o);p.rotation.x=Math.PI,p.position.y=-c-d*.5+.2,t.add(p)}if(n.kind==="gear"){const d=n.gearLength??15,p=n.gearWidth??3.4,x=new k(new et(d,.65,p),i);x.position.y=-.32,x.receiveShadow=!0,x.castShadow=!0,t.add(x);for(let g=0;g<12;g++){const m=g/12*Math.PI*2,f=new k(new et(.7,.75,.7),a);f.position.set(Math.cos(m)*(l+.35),-.35,Math.sin(m)*(l+.35)),f.rotation.y=-m,t.add(f)}}if(n.kind==="elevator")for(let d=0;d<4;d++){const p=d/4*Math.PI*2+Math.PI/4,x=new k(new Ue(.16,.22,3.2,8),a);x.position.set(Math.cos(p)*(l-.8),1.6,Math.sin(p)*(l-.8)),t.add(x);const g=new k(new pt(.28,0),new de({color:16769162,emissive:16757570,emissiveIntensity:2}));g.position.set(Math.cos(p)*(l-.8),3.35,Math.sin(p)*(l-.8)),t.add(g)}}else{const{w:l,d:c,h:u}=n,h=new k(new et(l,u,c),i);h.position.y=-u*.5,h.receiveShadow=!0,h.castShadow=!0,t.add(h);const d=.22,p=new k(new et(l+.24,d,c+.24),a);if(p.position.y=-d*.5-.04,p.receiveShadow=!0,t.add(p),n.kind==="barge"){const x=new k(new bt(l*.52,3.4,4),a);x.rotation.x=-Math.PI/2,x.rotation.y=Math.PI/4,x.position.set(0,-.3,-c*.5-1.5),t.add(x);const g=new et(.22,.72,c-.6),m=new k(g,a);m.position.set(-l*.5+.15,.36,0);const f=new k(g,a);f.position.set(l*.5-.15,.36,0),t.add(m,f)}else if(n.kind!=="ice_bridge"&&n.kind!=="obsidian"&&n.kind!=="bridge"){const x=Math.min(11,Math.max(4,Math.min(l,c)*.52)),g=new k(new Ue(Math.min(l,c)*.55,.9,x,7),o);g.scale.set(l/Math.min(l,c)*.82,1,c/Math.min(l,c)*.82),g.position.y=-u-x*.5+.2,t.add(g)}}return t}function km(n,e){const t=new nt,i=Dl(n.kind,e),s=Math.max(5,Math.round(Math.abs(n.yEnd-n.yStart)*3.5));for(let r=0;r<s;r++){const a=r/s,o=(r+1)/s,l=(a+o)*.5,c=n.yStart+(n.yEnd-n.yStart)*l,u=Math.max(.5,c-Math.min(n.yStart,n.yEnd)+.8),h=n.axis==="x"?n.w/s+.12:n.w,d=n.axis==="z"?n.d/s+.12:n.d,p=n.axis==="x"?n.x-n.w*.5+n.w*l:n.x,x=n.axis==="z"?n.z-n.d*.5+n.d*l:n.z,g=new k(new et(h,u,d),i);g.position.set(p,c-u*.5,x),g.receiveShadow=!0,g.castShadow=!0,t.add(g)}return t}function Nm(n,e,t){const i=new nt;i.position.set(n.x,n.y,n.z),i.rotation.y=n.rotY??0;const s=n.scale??1;i.scale.setScalar(s);const r=Bs(),a=new de({map:e===3?r.moonMarble:r.flagstone,color:e===2?8287116:e===3?10075609:15589576,roughness:.72}),o=new de({color:14463578,roughness:.28,metalness:.78});if(n.kind==="blossom_tree"){const l=new de({color:5190183,roughness:.88}),c=new k(new Ue(.22,.44,2.9,10),l);c.position.y=1.45,c.rotation.z=.08,c.castShadow=!0,i.add(c);const u=new k(new Ue(.11,.18,1.4,7),l);u.position.set(-.55,2.35,.15),u.rotation.z=.65;const h=new k(new Ue(.1,.17,1.3,7),l);h.position.set(.55,2.45,-.15),h.rotation.z=-.6,i.add(u,h);const d=new nt;d.position.set(.05,3.05,0);const p=n.colorHex??(e===1?15891880:16105067),x=new ye(p).multiplyScalar(.76),g=new ye(p).lerp(new ye(16773365),.38),m=new de({color:x,roughness:.78}),f=new de({color:g,emissive:p,emissiveIntensity:.08,roughness:.68}),b=[[0,.2,0,1.48,!1],[-1.12,-.18,.42,1.05,!1],[1.06,-.1,-.35,1.12,!1],[-.5,.45,-.82,.96,!1],[.18,.96,.25,1.02,!0],[-.78,.56,.48,.85,!0],[.86,.52,.22,.82,!0]];for(const[S,v,C,E,A]of b){const R=new k(new Tt(E,14,10),A?f:m);R.scale.set(1.12,.82,1.06),R.position.set(S,v,C),R.castShadow=!0,R.receiveShadow=!0,d.add(R)}i.add(d),t.push({mesh:d,kind:"sway",phase:n.x*.4+n.z*.2,baseY:3.05})}else if(n.kind==="cypress_tree"){const l=new k(new Ue(.14,.24,1.4,7),new de({color:5060396,roughness:.9}));l.position.y=.7,i.add(l);const c=new k(new bt(.95,4.6,9),new de({color:2911832,roughness:.72,flatShading:!0}));c.position.y=3.2,c.castShadow=!0,i.add(c),t.push({mesh:c,kind:"sway",phase:n.x+n.z,baseY:3.2})}else if(n.kind==="arch"||n.kind==="stained_arch"){const l=new Ue(.42,.48,5.2,10),c=new k(l,a);c.position.set(-2.6,2.6,0),c.castShadow=!0;const u=new k(l,a);u.position.set(2.6,2.6,0),u.castShadow=!0;const h=new k(new dt(2.6,.42,10,24,Math.PI),a);if(h.position.set(0,5.1,0),h.castShadow=!0,i.add(c,u,h),n.kind==="stained_arch"){const d=new k(new qn(2.25,24,0,Math.PI),new de({map:r.stainedGlass,emissiveMap:r.stainedGlass,emissive:new ye(e===3?4580085:16096578),emissiveIntensity:.68,transparent:!0,opacity:.9,side:it}));d.position.set(0,5.1,0),i.add(d)}}else if(n.kind==="pillar"){const l=new k(new et(1.4,.5,1.4),a);l.position.y=.25;const c=new k(new Ue(.45,.52,4.4,10),a);c.position.y=2.6,c.castShadow=!0;const u=new k(new et(1.3,.45,1.3),a);u.position.y=4.95,i.add(l,c,u)}else if(n.kind==="lantern"){const l=new k(new Ue(.11,.16,2.8,8),o);l.position.y=1.4;const c=n.colorHex??(e===3?5633535:16758871),u=new k(new pt(.32,0),new de({color:c,emissive:c,emissiveIntensity:1.35}));u.position.y=3.05;const h=new k(new bt(.55,.42,6),o);h.position.y=3.48,i.add(l,u,h)}else if(n.kind==="jellyfish"){const l=n.colorHex??4584942,c=new k(new Tt(1.35,18,14,0,Math.PI*2,0,Math.PI*.58),new de({color:l,emissive:l,emissiveIntensity:.95,transparent:!0,opacity:.76,side:it}));i.add(c);for(let u=0;u<6;u++){const h=u/6*Math.PI*2,d=new k(new Ue(.05,.015,2.8,6),new $e({color:11599871,transparent:!0,opacity:.65}));d.position.set(Math.cos(h)*.65,-1.35,Math.sin(h)*.65),i.add(d)}t.push({mesh:i,kind:"jellyfish",phase:n.x*.7+n.z,baseY:n.y})}else if(n.kind==="coral_cluster"){const l=n.colorHex??4125398,c=new de({color:l,emissive:l,emissiveIntensity:.85,roughness:.4});for(let u=0;u<5;u++){const h=1+u%3*.65,d=new k(new Ue(.12,.24,h,7),c);d.position.set(Math.cos(u*1.4)*.45,h*.5,Math.sin(u*1.4)*.45),d.rotation.z=(u-2)*.16,i.add(d)}}else if(n.kind==="astrolabe_ring"){const l=new k(new dt(9.5,.28,10,64),o),c=new k(new dt(7.2,.18,8,48),o);c.rotation.x=Math.PI*.35,i.add(l,c),t.push({mesh:i,kind:"spin",phase:n.x*.3,baseY:n.y})}else if(n.kind==="crystal_spire"){const l=n.colorHex??(e===5?16757575:5436159),c=new k(new bt(.75,4.4,6),new de({color:l,emissive:l,emissiveIntensity:.65,roughness:.22,metalness:.15}));c.position.y=2.2,i.add(c)}else if(n.kind==="waterfall_decor"){const l=Il(),c=new k(new Gt(4.2,16),l);c.position.y=-7.5,i.add(c),t.push({mesh:c,kind:"waterfall",phase:0,baseY:-7.5,mat:l})}else if(n.kind==="ruin_wall"){const l=new k(new et(4.6,2.8,.7),a);l.position.y=1.4,l.castShadow=!0,l.receiveShadow=!0,i.add(l)}else if(n.kind==="statue"){const l=new k(new Ue(1.1,1.35,1.2,8),a);l.position.y=.6;const c=new k(new pt(.95,0),o);c.position.y=2.4,i.add(l,c),t.push({mesh:c,kind:"bob",phase:n.x,baseY:2.4})}return i}function Fm(n){const e=new nt;e.position.set(n.x,n.y,n.z);const t={id:n.id,root:e},i=Bs(),s=new de({map:i.flagstone,roughness:.65}),r=new de({color:14660698,roughness:.3,metalness:.78});if(n.kind==="brazier"){const a=new k(new Ue(.95,.6,1.05,10),r);a.position.y=.52,a.castShadow=!0,e.add(a);const o=new nt,l=new k(new bt(.55,1.5,8),new de({color:16754232,emissive:16742172,emissiveIntensity:2.6}));l.position.y=1.55,o.add(l),o.visible=n.activated,e.add(o),t.flame=o;const c=new Tl(16747570,n.activated?7:0,18,1.5);c.position.y=2.2,e.add(c),t.light=c}else if(n.kind==="aqueduct"){const a=new k(new Ue(1.35,1.45,.72,14),s);a.position.y=.36,e.add(a);const o=new k(new Ue(1.12,1.12,.25,14),new de({color:4584942,emissive:2082006,emissiveIntensity:1.6,roughness:.15}));o.position.y=.68,o.visible=n.activated,e.add(o),t.water=o}else if(n.kind==="waterfall"){const a=Il(),o=new k(new et(n.w,.55,n.d),a);o.position.y=-.22,e.add(o),t.waterfallMat=a,t.water=o}else if(n.kind==="ice_seal"){const a=new k(new et(n.w,2.8,n.d),new de({map:i.iceCrystal,emissive:5630207,emissiveIntensity:.7,transparent:!0,opacity:.85}));a.position.y=1.4,e.add(a),t.barrier=a}else if(n.kind==="magma_pool"){const a=new k(new et(n.w,.45,n.d),new de({color:16734740,emissive:16736788,emissiveIntensity:1.8,roughness:.35}));a.position.y=-.22,e.add(a),t.water=a;const o=new k(new et(n.w,.52,n.d),new de({map:i.obsidian,emissiveMap:i.obsidian,emissive:10249983,emissiveIntensity:.65,roughness:.3}));o.position.y=-.2,o.visible=!1,e.add(o),t.crystal=o}else if(n.kind==="plate"){const a=n.requiresRole==="ember"?16751416:n.requiresRole==="tide"?4584942:16769162,o=new k(new Ue(n.radius,n.radius+.15,.2,18),s);o.position.y=.1;const l=new k(new Gt(n.radius*2.1,n.radius*2.1),new $e({map:i.glowRune,color:a,transparent:!0,opacity:.65,depthWrite:!1,blending:ot}));l.rotation.x=-Math.PI/2,l.position.y=.24,e.add(o,l),t.ringMesh=l}else if(n.kind==="prism_emitter"){const a=new k(new Ue(.65,.9,1.5,10),r);a.position.y=.75;const o=new k(new pt(.55,0),new de({color:16764756,emissive:16751652,emissiveIntensity:2.3}));o.position.y=1.9,e.add(a,o),t.crystal=o}else if(n.kind==="prism_receiver"){const a=new k(new Ue(.7,.95,1.4,8),s);a.position.y=.7;const o=new k(new pt(.65,0),new de({color:9028863,emissive:4124927,emissiveIntensity:.4,roughness:.15}));o.position.y=2,e.add(a,o),t.crystal=o}else if(n.kind==="bell"){const a=new k(new Ue(.15,.2,3.6,8),s);a.position.set(-1.1,1.8,0);const o=new k(new Ue(.15,.2,3.6,8),s);o.position.set(1.1,1.8,0);const l=new k(new et(2.6,.26,.35),r);l.position.y=3.55;const c=new k(new bt(.85,1.55,14),r);c.position.y=2.55,e.add(a,o,l,c),t.bellBody=c}else if(n.kind==="gear_control"){const a=new k(new Ue(.8,1,1.2,12),r);a.position.y=.6;const o=new k(new dt(.75,.14,8,16),r);o.position.y=1.65,e.add(a,o),t.crystal=o}else if(n.kind==="coral_chime"){const o=new k(new bt(.55,2.6,7),new de({color:4584942,emissive:4584942,emissiveIntensity:.65}));o.position.y=1.3,e.add(o),t.crystal=o}else if(n.kind==="gate"){const a=new k(new et(.8,4.2,.9),s);a.position.set(-n.w*.5,2.1,0);const o=new k(new et(.8,4.2,.9),s);o.position.set(n.w*.5,2.1,0);const l=new nt;l.position.y=1.85;const c=new k(new Gt(n.w-.7,3.5),new $e({map:i.glowRune,color:16757575,transparent:!0,opacity:.52,side:it,depthWrite:!1,blending:ot}));l.add(c);const u=new de({color:14660698,emissive:15107106,emissiveIntensity:.55,roughness:.4,metalness:.65}),h=Math.max(3,Math.round(n.w/1.4));for(let p=0;p<h;p++){const x=-n.w*.42+p/Math.max(1,h-1)*(n.w*.84),g=new k(new Ue(.07,.07,3.5,8),u);g.position.x=x,l.add(g)}const d=new k(new et(n.w+.6,.32,.65),r);d.position.y=3.95,e.add(a,o,d,l),t.barrier=l}else if(n.kind==="relic"){const a=new k(new Ue(.6,.85,.75,10),s);a.position.y=.37;const o=new k(new pt(.55,0),new de({color:16770168,emissive:16755243,emissiveIntensity:2.6,metalness:.4,roughness:.1}));o.position.y=1.65;const l=new k(new dt(.88,.045,8,24),new $e({color:8321023}));l.position.y=1.65,e.add(a,o,l),t.crystal=o,t.flame=l}else if(n.kind==="portal"||n.kind==="beacon"){const a=n.kind==="beacon",o=a?2.8:2.1,l=new k(new Ue(o,o+.45,.45,24),r);l.position.y=.22;const c=new k(new dt(o,.24,10,32,Math.PI),r);c.position.y=.4;const u=new k(new Gt(o*2.4,o*2.4),new $e({map:i.glowRune,color:a?16770180:6288895,transparent:!0,opacity:.78,depthWrite:!1,blending:ot}));u.rotation.x=-Math.PI/2,u.position.y=.5;const h=new k(new Ue(.45,o*.75,a?42:12,16,1,!0),new $e({color:a?16769162:7075327,transparent:!0,opacity:a?.18:.22,depthWrite:!1,side:it,blending:ot}));h.position.y=a?21:6,e.add(l,c,u,h),t.ringMesh=u,t.flame=h}else if(n.kind==="barge_furnace"||n.kind==="barge_valve"){const a=n.kind==="barge_furnace",o=new k(new Ue(.85,1,1.5,12),a?r:new de({color:4163752,metalness:.65,roughness:.3}));o.position.y=.75;const l=new k(new Tt(.55,12,10),new de({color:a?16749102:5436159,emissive:a?16739092:3008767,emissiveIntensity:2}));l.position.y=1.6,e.add(o,l),t.crystal=l}return t}function Bm(n,e,t){if(n.root.position.set(e.x,e.y,e.z),e.kind==="brazier")n.flame&&(n.flame.visible=e.activated,e.activated&&n.flame.scale.set(1,.92+Math.sin(t*10+e.x)*.15,1)),n.light&&(n.light.intensity=e.activated?7.5+Math.sin(t*9)*1.2:0);else if(e.kind==="aqueduct")n.water&&(n.water.visible=e.activated);else if(e.kind==="waterfall")n.waterfallMat&&(n.waterfallMat.uniforms.uTime.value=t,n.waterfallMat.uniforms.uFrozen.value=e.activated?1:0);else if(e.kind==="ice_seal"){if(n.barrier){n.barrier.visible=!e.activated;const i=Math.max(.05,1-e.progress);n.barrier.scale.set(1,i,1)}}else if(e.kind==="magma_pool")n.crystal&&(n.crystal.visible=e.activated),n.water&&(n.water.visible=!e.activated);else if(e.kind==="plate")n.ringMesh&&(n.ringMesh.rotation.z=t*(e.activated?2.4:.45),n.ringMesh.material.opacity=e.activated?1:.48);else if(e.kind==="prism_receiver"&&n.crystal){n.crystal.rotation.y=t*(e.activated?3.5:.8);const i=n.crystal.material;i.emissiveIntensity=e.activated||e.litByBeam?2.8:.45}else if(e.kind==="prism_emitter"&&n.crystal)n.crystal.rotation.y=t*1.6;else if(e.kind==="bell"&&n.bellBody)n.bellBody.rotation.z=e.timer>0?Math.sin(t*22)*.35*Math.min(1,e.timer):0;else if(e.kind==="gear_control"&&n.crystal)n.crystal.rotation.z=t*(e.activated?.1:1.8);else if(e.kind==="coral_chime"&&n.crystal){const i=n.crystal.material;i.emissiveIntensity=e.activated?2.8:.65}else if(e.kind==="gate"&&n.barrier){const i=e.activated?-2.4:1.85;n.barrier.position.y+=(i-n.barrier.position.y)*.14,n.barrier.visible=!e.activated||n.barrier.position.y>-1.9}else if(e.kind==="relic")n.root.visible=!e.activated,n.crystal&&(n.crystal.rotation.y=t*2.1,n.crystal.position.y=1.65+Math.sin(t*2.8)*.22),n.flame&&(n.flame.rotation.x=t*1.4,n.flame.rotation.y=t*1.9);else if(e.kind==="portal"||e.kind==="beacon"){if(n.ringMesh&&(n.ringMesh.rotation.z=t*(e.activated?1.8:.45)),n.flame){const i=n.flame.material;i.opacity=e.activated?.48+Math.sin(t*4)*.12:.12}}else(e.kind==="barge_furnace"||e.kind==="barge_valve")&&n.crystal&&n.crystal.scale.setScalar(.9+Math.sin(t*6)*.14+e.heat*.25)}function Om(n,e,t,i){i&&(n.remove(i.root),i.root.traverse(d=>{d instanceof k&&(d.geometry.dispose(),Array.isArray(d.material)?d.material.forEach(p=>p.dispose()):d.material.dispose())}));const s=new nt,r=new Map,a=new Map,o=[],l=vm(e.waterKind),c=new Gt(340,340,64,64);c.rotateX(-Math.PI/2);const u=new k(c,l);u.position.y=e.waterLevel,s.add(u);const h=new de({color:e.act===1?8295580:e.act===2?3810619:e.act===3?1059146:e.act===4?4931182:2497083,roughness:.9,flatShading:!0});for(let d=0;d<12;d++){const p=d/12*Math.PI*2+.25,x=72+d%3*24,g=5+d%4*3.5,m=8+d%3*5,f=new nt,b=new k(new Ue(g,g*.85,2.2,8),h),S=new k(new bt(g*.85,m,7),h);S.rotation.x=Math.PI,S.position.y=-1.1-m*.5,f.add(b,S),f.position.set(Math.cos(p)*x,d%5*4-4,Math.sin(p)*x-12),s.add(f)}for(const d of e.platforms){const p=Um(d,e.act);p.visible=d.initiallyActive!==!1,r.set(d.id,p),s.add(p)}for(const d of e.ramps)s.add(km(d,e.act));for(const d of e.props)s.add(Nm(d,e.act,o));for(const d of t){const p=Fm(d);a.set(d.id,p),s.add(p.root)}return n.add(s),{root:s,seaMesh:u,seaMat:l,platformMeshes:r,puzzleVisuals:a,animatedProps:o}}function Hm(n,e,t,i,s,r){n.seaMat.uniforms.uTime.value=r,n.seaMesh.position.y=s+i;for(const[a,o]of t){const l=n.platformMeshes.get(a);l&&(l.visible=o.active,l.position.set(o.x,o.y,o.z),l.rotation.y=o.angle)}for(const a of e){const o=n.puzzleVisuals.get(a.id);o&&Bm(o,a,r)}for(const a of n.animatedProps)a.kind==="sway"?(a.mesh.rotation.z=Math.sin(r*1.4+a.phase)*.06,a.mesh.rotation.x=Math.cos(r*1.1+a.phase)*.04):a.kind==="jellyfish"?(a.mesh.position.y=a.baseY+Math.sin(r*1.1+a.phase)*1.15,a.mesh.scale.y=.94+Math.sin(r*2.2+a.phase)*.08):a.kind==="spin"?(a.mesh.rotation.y=r*.14+a.phase,a.mesh.rotation.x=Math.sin(r*.1+a.phase)*.18):a.kind==="bob"?(a.mesh.position.y=a.baseY+Math.sin(r*1.8+a.phase)*.28,a.mesh.rotation.y=r*.8):a.kind==="waterfall"&&a.mat&&(a.mat.uniforms.uTime.value=r)}const Gm=[{id:"geyserMastery",tier:1,name:"Geyser Mastery",subtitle:"Steam & Vitality",description:"Steam Geysers burst wider, launch higher, and heal +14 HP to both spirits when ridden.",accent:"harmonic"},{id:"shatterResonance",tier:1,name:"Shatter Resonance",subtitle:"Cryo-Forge Burst",description:"Crystal Shatter combos deal +45% damage and erupt with secondary frost shards.",accent:"tide"},{id:"twinPrisms",tier:2,name:"Twin Prisms",subtitle:"Refraction Mastery",description:"Tide can maintain 2 Frost Prisms at once, enabling dual-bounce prismatic laser webs.",accent:"tide"},{id:"obsidianAegis",tier:2,name:"Obsidian Aegis",subtitle:"Tempered Ward",description:"Every Steam Blast or Obsidian Quench grants both spirits a shimmering 25-point barrier.",accent:"ember"},{id:"auroraOvercharge",tier:3,name:"Aurora Overcharge",subtitle:"Harmonic Tether",description:"Holding Aurora Bond pulses lightning along the ribbon and doubles deflected orb damage.",accent:"harmonic"},{id:"solarCascade",tier:3,name:"Solar Cascade",subtitle:"Elemental Surge",description:"Pyre Slam leaves a burning Ring of Fire and Tidal Surges leave wider soaking puddles.",accent:"ember"},{id:"harmonicAscension",tier:4,name:"Harmonic Ascension",subtitle:"Enduring Spirits",description:"Both spirits gain +40 Max HP, +30% faster energy recovery, and snappier Dash cooldowns.",accent:"harmonic"},{id:"solsticeFury",tier:4,name:"Solstice Fury",subtitle:"Apex Synergy",description:"All Co-op Elemental Combos deal +50% damage and immediately restore 30% energy.",accent:"ember"}],ri=[{id:"act1-1",index:0,act:1,zoneInAct:1,name:"Awakening Terrace",actName:"Act I: The Sunken Orchard",subtitle:"Dawn breaks across the floating blossom sanctuaries",objective:"Light the Sun Brazier (Ember), fill the Aqueduct (Tide), freeze the waterfall, and clear the terrace.",waterLevel:-4.2,waterKind:"turquoise",spawnEmber:{x:-3,y:0,z:25},spawnTide:{x:3,y:0,z:25},platforms:[{id:"p-start",shape:"cylinder",x:0,y:0,z:24,w:18,d:18,h:2.2,radius:9.5,kind:"moss"},{id:"p-br1",shape:"box",x:0,y:0,z:13.5,w:6.5,d:5.5,h:1.4,kind:"bridge"},{id:"p-mid",shape:"box",x:0,y:0,z:4,w:18,d:14,h:2.2,kind:"moss"},{id:"p-ice",shape:"box",x:0,y:0,z:-7,w:6.5,d:8.5,h:.7,kind:"ice_bridge",initiallyActive:!1,linkedTo:"wf-1"},{id:"p-north",shape:"box",x:0,y:0,z:-21,w:22,d:20,h:2.4,kind:"moss"},{id:"p-side",shape:"cylinder",x:16.5,y:2.2,z:-21,w:10,d:10,h:2,radius:5.2,kind:"stone"},{id:"p-end",shape:"cylinder",x:0,y:0,z:-34.5,w:12,d:12,h:2.2,radius:6.2,kind:"stone"}],ramps:[{id:"r-side",x:11.2,z:-21,w:4.4,d:4.2,yStart:0,yEnd:2.2,axis:"x",kind:"stone"}],puzzles:[{id:"br-1",kind:"brazier",x:-5.5,y:0,z:4,label:"Sun Brazier",hint:"Ember: Strike with Solar Bolt"},{id:"aq-1",kind:"aqueduct",x:5.5,y:0,z:4,label:"Aqueduct Basin",hint:"Tide: Fill with Tidal Orbs"},{id:"gate-1",kind:"gate",x:0,y:0,z:-2.2,w:6.8,d:1,linkedIds:["br-1","aq-1"]},{id:"wf-1",kind:"waterfall",x:0,y:0,z:-7,w:6.5,d:8.5,targetPlatformId:"p-ice",hint:"Tide: Right-Click Frost Prism to freeze bridge"},{id:"seal-1",kind:"ice_seal",x:11.4,y:1,z:-21,w:1.4,d:4,hint:"Ember: Melt with Fire"},{id:"rel-1",kind:"relic",x:17.5,y:2.2,z:-21,relicIndex:1,label:"Dawn Blossom Relic"},{id:"portal-1",kind:"portal",x:0,y:0,z:-34.5,radius:3}],props:[{kind:"blossom_tree",x:-7,y:0,z:27,scale:1.1},{kind:"blossom_tree",x:7.2,y:0,z:26,scale:1},{kind:"arch",x:0,y:0,z:16.5,scale:1.1},{kind:"lantern",x:-7.5,y:0,z:8},{kind:"lantern",x:7.5,y:0,z:8},{kind:"waterfall_decor",x:-10.5,y:0,z:3,rotY:Math.PI/2},{kind:"waterfall_decor",x:10.5,y:0,z:-18,rotY:-Math.PI/2},{kind:"blossom_tree",x:-9,y:0,z:-27,scale:1.25},{kind:"blossom_tree",x:9,y:0,z:-27,scale:1.15},{kind:"cypress_tree",x:-8.5,y:0,z:-14,scale:1},{kind:"lantern",x:-4.5,y:0,z:-32},{kind:"lantern",x:4.5,y:0,z:-32}],waves:[[{kind:"moss_sprite",x:-5,y:0,z:-19},{kind:"moss_sprite",x:5,y:0,z:-19},{kind:"shell_crab",x:0,y:0,z:-24}],[{kind:"shell_crab",x:-6,y:0,z:-23},{kind:"shell_crab",x:6,y:0,z:-23},{kind:"moss_sprite",x:0,y:0,z:-17}]],waveTriggerZ:-12},{id:"act1-2",index:1,act:1,zoneInAct:2,name:"The Blossom Aqueduct",actName:"Act I: The Sunken Orchard",subtitle:"Terraced gardens of singing stone and twin seals",objective:"Step on the Twin Runes together, ascend the terraces, and unlock the Cloister Arch.",waterLevel:-4.4,waterKind:"turquoise",spawnEmber:{x:-3,y:0,z:26},spawnTide:{x:3,y:0,z:26},platforms:[{id:"p1",shape:"box",x:0,y:0,z:22,w:18,d:14,h:2.2,kind:"moss"},{id:"p-br",shape:"box",x:0,y:0,z:11,w:7,d:9,h:1.4,kind:"bridge",initiallyActive:!1,linkedTo:"gate-a2-1"},{id:"p2",shape:"box",x:0,y:2,z:-4,w:24,d:18,h:3.4,kind:"moss"},{id:"p-rel",shape:"cylinder",x:-17,y:2,z:-4,w:9,d:9,h:2.2,radius:4.8,kind:"stone"},{id:"p-rel-br",shape:"box",x:-12.5,y:2,z:-4,w:4,d:3.6,h:1.2,kind:"bridge"},{id:"p3",shape:"box",x:0,y:4,z:-24,w:20,d:16,h:4.2,kind:"stone"},{id:"p-end",shape:"cylinder",x:0,y:4,z:-36.5,w:12,d:12,h:3.6,radius:6.2,kind:"moss"}],ramps:[{id:"r1",x:0,z:5.5,w:6.5,d:4.6,yStart:2,yEnd:0,axis:"z",kind:"stone"},{id:"r2",x:0,z:-14.5,w:6.5,d:4.6,yStart:4,yEnd:2,axis:"z",kind:"stone"}],puzzles:[{id:"pl-e",kind:"plate",x:-5.5,y:0,z:18,radius:1.9,requiresRole:"ember",hint:"Ember stands here"},{id:"pl-t",kind:"plate",x:5.5,y:0,z:18,radius:1.9,requiresRole:"tide",hint:"Tide stands here"},{id:"gate-a2-1",kind:"gate",x:0,y:0,z:15.2,w:6.8,d:1,linkedIds:["pl-e","pl-t"],targetPlatformId:"p-br"},{id:"seal-2",kind:"ice_seal",x:-12.5,y:2,z:-4,w:1.4,d:3.6},{id:"rel-2",kind:"relic",x:-17.5,y:2,z:-4,relicIndex:2,label:"Aqueduct Tear Relic"},{id:"br-a2-1",kind:"brazier",x:-6.5,y:4,z:-22},{id:"br-a2-2",kind:"brazier",x:6.5,y:4,z:-22},{id:"aq-a2-1",kind:"aqueduct",x:0,y:4,z:-26},{id:"gate-a2-2",kind:"gate",x:0,y:4,z:-31.5,w:6.8,d:1,linkedIds:["br-a2-1","br-a2-2","aq-a2-1"]},{id:"portal-2",kind:"portal",x:0,y:4,z:-36.5,radius:3}],props:[{kind:"blossom_tree",x:-7.5,y:0,z:26,scale:1.15},{kind:"blossom_tree",x:7.5,y:0,z:26,scale:1.1},{kind:"arch",x:0,y:2,z:3.8,scale:1.15},{kind:"pillar",x:-9.5,y:2,z:-9},{kind:"pillar",x:9.5,y:2,z:-9},{kind:"cypress_tree",x:10.2,y:2,z:2},{kind:"waterfall_decor",x:12.2,y:2,z:-4,rotY:-Math.PI/2},{kind:"blossom_tree",x:-8.2,y:4,z:-29,scale:1.2},{kind:"blossom_tree",x:8.2,y:4,z:-29,scale:1.2},{kind:"lantern",x:-4.5,y:4,z:-34},{kind:"lantern",x:4.5,y:4,z:-34}],waves:[[{kind:"briar_stalker",x:-6,y:2,z:-6},{kind:"briar_stalker",x:6,y:2,z:-6},{kind:"moss_sprite",x:0,y:2,z:-10}],[{kind:"shell_crab",x:-7,y:2,z:-3},{kind:"shell_crab",x:7,y:2,z:-3},{kind:"briar_stalker",x:0,y:2,z:-9},{kind:"moss_sprite",x:-4,y:2,z:-10}]],waveTriggerZ:2},{id:"act1-3",index:2,act:1,zoneInAct:3,name:"The Bellkeeper's Cloister",actName:"Act I: The Sunken Orchard",subtitle:"Act I Boss Sanctuary",objective:"Defeat The Overgrown Bellkeeper! Ring the Courtyard Bells or trigger Steam Blasts to crack its bronze armor.",waterLevel:-4.6,waterKind:"turquoise",spawnEmber:{x:-3.5,y:0,z:13},spawnTide:{x:3.5,y:0,z:13},platforms:[{id:"arena",shape:"cylinder",x:0,y:0,z:0,w:36,d:36,h:3,radius:18.5,kind:"moss"},{id:"portal-pad",shape:"cylinder",x:0,y:0,z:-22,w:10,d:10,h:2.4,radius:5.5,kind:"stone"},{id:"portal-br",shape:"box",x:0,y:0,z:-18,w:5.5,d:4.5,h:1.4,kind:"bridge"}],ramps:[],puzzles:[{id:"bell-w",kind:"bell",x:-13.5,y:0,z:0,radius:2.4,label:"West Bell"},{id:"bell-e",kind:"bell",x:13.5,y:0,z:0,radius:2.4,label:"East Bell"},{id:"bell-n",kind:"bell",x:0,y:0,z:-13.5,radius:2.4,label:"North Bell"},{id:"portal-3",kind:"portal",x:0,y:0,z:-22,radius:3}],props:[{kind:"arch",x:-14,y:0,z:-10,rotY:Math.PI/4},{kind:"arch",x:14,y:0,z:-10,rotY:-Math.PI/4},{kind:"blossom_tree",x:-12,y:0,z:11,scale:1.3},{kind:"blossom_tree",x:12,y:0,z:11,scale:1.3},{kind:"lantern",x:-7,y:0,z:14},{kind:"lantern",x:7,y:0,z:14},{kind:"waterfall_decor",x:-18.5,y:0,z:0,rotY:Math.PI/2},{kind:"waterfall_decor",x:18.5,y:0,z:0,rotY:-Math.PI/2}],waves:[],boss:{kind:"bellkeeper",name:"THE OVERGROWN BELLKEEPER",subtitle:"Guardian of the Sunken Orchard",x:0,y:0,z:-4},shrineAfter:1},{id:"act2-1",index:3,act:2,zoneInAct:1,name:"Magma Causeway",actName:"Act II: The Glassworks Foundry",subtitle:"Molten gold canals beneath Venetian stained-glass arches",objective:"Quench the Magma Canals (Tide) into Obsidian Bridges and temper the Foundry Beetles!",waterLevel:-3.8,waterKind:"magma",spawnEmber:{x:-3,y:0,z:26},spawnTide:{x:3,y:0,z:26},platforms:[{id:"p1",shape:"box",x:0,y:0,z:23,w:16,d:12,h:2.2,kind:"stone"},{id:"p-obs1",shape:"box",x:0,y:0,z:12,w:7,d:10.5,h:.7,kind:"obsidian",initiallyActive:!1,linkedTo:"mag-1"},{id:"p2",shape:"box",x:0,y:0,z:-1,w:22,d:16,h:2.4,kind:"stained"},{id:"p-side",shape:"cylinder",x:16.5,y:0,z:-1,w:9,d:9,h:2,radius:4.8,kind:"stone"},{id:"p-side-br",shape:"box",x:12.2,y:0,z:-1,w:4,d:3.6,h:1.2,kind:"bridge"},{id:"p-obs2",shape:"box",x:0,y:0,z:-14,w:7,d:10.5,h:.7,kind:"obsidian",initiallyActive:!1,linkedTo:"mag-2"},{id:"p3",shape:"box",x:0,y:0,z:-26,w:20,d:14,h:2.4,kind:"stone"},{id:"p-end",shape:"cylinder",x:0,y:0,z:-37,w:11,d:11,h:2.2,radius:5.8,kind:"gold"}],ramps:[],puzzles:[{id:"mag-1",kind:"magma_pool",x:0,y:0,z:12,w:7,d:10.5,targetPlatformId:"p-obs1",hint:"Tide: Hold Left Click Hydro Stream to cool lava into Obsidian!"},{id:"br-f1",kind:"brazier",x:8.5,y:0,z:-5.5},{id:"br-f2",kind:"brazier",x:8.5,y:0,z:3.5},{id:"gate-rel3",kind:"gate",x:11.4,y:0,z:-1,w:1.2,d:3.8,linkedIds:["br-f1","br-f2"]},{id:"rel-3",kind:"relic",x:17,y:0,z:-1,relicIndex:3,label:"Kiln Amber Relic"},{id:"mag-2",kind:"magma_pool",x:0,y:0,z:-14,w:7,d:10.5,targetPlatformId:"p-obs2"},{id:"portal-4",kind:"portal",x:0,y:0,z:-37,radius:3}],props:[{kind:"stained_arch",x:0,y:0,z:18,scale:1.2},{kind:"stained_arch",x:0,y:0,z:-8,scale:1.2},{kind:"lantern",x:-7,y:0,z:22,colorHex:16747563},{kind:"lantern",x:7,y:0,z:22,colorHex:16747563},{kind:"pillar",x:-9.5,y:0,z:4},{kind:"pillar",x:-9.5,y:0,z:-6},{kind:"crystal_spire",x:-8,y:0,z:-28,colorHex:16749112},{kind:"crystal_spire",x:8,y:0,z:-28,colorHex:16749112}],waves:[[{kind:"cinder_wisp",x:-6,y:0,z:-1},{kind:"cinder_wisp",x:6,y:0,z:-1},{kind:"magma_beetle",x:0,y:0,z:-5}],[{kind:"magma_beetle",x:-5,y:0,z:-25},{kind:"magma_beetle",x:5,y:0,z:-25},{kind:"cinder_wisp",x:0,y:0,z:-29}]],waveTriggerZ:5},{id:"act2-2",index:4,act:2,zoneInAct:2,name:"Hall of Prisms",actName:"Act II: The Glassworks Foundry",subtitle:"Bend solar light through crystal frost to shatter glass barriers",objective:"Place Tide Frost Prisms to refract the Solar Beam into the Crystal Receivers and defeat the Glass Knights!",waterLevel:-4,waterKind:"magma",spawnEmber:{x:-3,y:0,z:24},spawnTide:{x:3,y:0,z:24},platforms:[{id:"p1",shape:"box",x:0,y:0,z:14,w:24,d:24,h:2.2,kind:"stained"},{id:"p-br",shape:"box",x:0,y:0,z:-1,w:7,d:6.5,h:1.4,kind:"bridge"},{id:"p2",shape:"box",x:0,y:0,z:-14,w:24,d:20,h:2.4,kind:"stone"},{id:"p-rel",shape:"cylinder",x:-17,y:0,z:-14,w:9,d:9,h:2,radius:4.8,kind:"stained"},{id:"p-rel-br",shape:"box",x:-13,y:0,z:-14,w:4,d:3.6,h:1.2,kind:"bridge"},{id:"p-end",shape:"cylinder",x:0,y:0,z:-30,w:12,d:12,h:2.4,radius:6.2,kind:"gold"}],ramps:[],puzzles:[{id:"emit-1",kind:"prism_emitter",x:-9.5,y:0,z:12,dirX:1,dirZ:0,hint:"Fires Solar Beam East — place Tide Prism at center aimed North!"},{id:"recv-1",kind:"prism_receiver",x:0,y:0,z:3.5,radius:1.8,label:"Sun Crystal Lock"},{id:"gate-pr1",kind:"gate",x:0,y:0,z:1.5,w:6.8,d:1,linkedIds:["recv-1"]},{id:"recv-rel4",kind:"prism_receiver",x:-10.5,y:0,z:-14,radius:1.8,label:"Vault Prism Lock"},{id:"gate-rel4",kind:"gate",x:-12.6,y:0,z:-14,w:1.2,d:3.8,linkedIds:["recv-rel4"]},{id:"rel-4",kind:"relic",x:-17.5,y:0,z:-14,relicIndex:4,label:"Refracted Rose Relic"},{id:"portal-5",kind:"portal",x:0,y:0,z:-30,radius:3}],props:[{kind:"stained_arch",x:0,y:0,z:22,scale:1.25},{kind:"stained_arch",x:-10,y:0,z:16,rotY:Math.PI/2},{kind:"stained_arch",x:10,y:0,z:16,rotY:Math.PI/2},{kind:"stained_arch",x:0,y:0,z:-24,scale:1.25},{kind:"pillar",x:-7,y:0,z:-8},{kind:"pillar",x:7,y:0,z:-8},{kind:"lantern",x:-6,y:0,z:18,colorHex:16755256},{kind:"lantern",x:6,y:0,z:18,colorHex:4584959}],waves:[[{kind:"glass_knight",x:-5,y:0,z:-13},{kind:"glass_knight",x:5,y:0,z:-13},{kind:"cinder_wisp",x:0,y:0,z:-19}],[{kind:"glass_knight",x:0,y:0,z:-17},{kind:"magma_beetle",x:-7,y:0,z:-15},{kind:"cinder_wisp",x:7,y:0,z:-15}]],waveTriggerZ:-3},{id:"act2-3",index:5,act:2,zoneInAct:3,name:"The Gilded Barge & Kiln",actName:"Act II: The Glassworks Foundry",subtitle:"Molten Canal Set-Piece & Act II Boss",objective:"Ride the Gilded Barge (stoke furnace + cool valve) to the Kiln Arena and defeat Ignis-VI!",waterLevel:-3.2,waterKind:"magma",hasBarge:!0,spawnEmber:{x:-2.5,y:.4,z:32},spawnTide:{x:2.5,y:.4,z:32},platforms:[{id:"barge",shape:"box",x:0,y:.4,z:32,w:11,d:13,h:1.2,kind:"barge"},{id:"kiln-arena",shape:"cylinder",x:0,y:0,z:-26,w:38,d:38,h:3,radius:19,kind:"stained"},{id:"end-pad",shape:"cylinder",x:0,y:0,z:-49,w:11,d:11,h:2.4,radius:5.5,kind:"gold"},{id:"end-br",shape:"box",x:0,y:0,z:-45,w:5.5,d:4.5,h:1.2,kind:"bridge"}],ramps:[],puzzles:[{id:"barge-furnace",kind:"barge_furnace",x:-3.2,y:.4,z:30,radius:2,label:"Barge Furnace",hint:"Ember: Stoke with fire to boost speed!"},{id:"barge-valve",kind:"barge_valve",x:3.2,y:.4,z:30,radius:2,label:"Cooling Valve",hint:"Tide: Cool steam valve when overheating!"},{id:"portal-6",kind:"portal",x:0,y:0,z:-49,radius:3}],props:[{kind:"stained_arch",x:0,y:-1,z:16,scale:2.2},{kind:"stained_arch",x:0,y:-1,z:0,scale:2.2},{kind:"pillar",x:-14,y:0,z:-26},{kind:"pillar",x:14,y:0,z:-26},{kind:"crystal_spire",x:-13,y:0,z:-36,colorHex:16743204},{kind:"crystal_spire",x:13,y:0,z:-36,colorHex:16743204},{kind:"lantern",x:-10,y:0,z:-14,colorHex:16755256},{kind:"lantern",x:10,y:0,z:-14,colorHex:16755256}],waves:[[{kind:"cinder_wisp",x:-5,y:.4,z:24},{kind:"cinder_wisp",x:5,y:.4,z:24}]],waveTriggerZ:28,boss:{kind:"ignis",name:"IGNIS-VI, THE KILN SOVEREIGN",subtitle:"Winged Colossus of Molten Glass",x:0,y:0,z:-31,triggerRadius:23},shrineAfter:2},{id:"act3-1",index:6,act:3,zoneInAct:1,name:"Starlight Shallows",actName:"Act III: The Moonlit Cathedral",subtitle:"Bioluminescent lagoons beneath the midnight aurora",objective:"Light Thermal Braziers against the lunar tide, chime the Coral Spires, and cross the lagoon.",waterLevel:-3.2,waterKind:"starlight",hasTidalCycle:!0,spawnEmber:{x:-3,y:0,z:26},spawnTide:{x:3,y:0,z:26},platforms:[{id:"p1",shape:"cylinder",x:0,y:0,z:24,w:16,d:16,h:2.2,radius:8.5,kind:"marble"},{id:"p-t1",shape:"box",x:0,y:0,z:12,w:8,d:11,h:1.4,kind:"marble",tidal:!0},{id:"p2",shape:"box",x:0,y:0,z:-2,w:22,d:18,h:2.4,kind:"marble"},{id:"p-ice3",shape:"box",x:14,y:0,z:-2,w:7,d:5,h:.7,kind:"ice_bridge",initiallyActive:!1,linkedTo:"wf-3"},{id:"p-rel5",shape:"cylinder",x:21,y:0,z:-2,w:9,d:9,h:2.2,radius:4.8,kind:"marble"},{id:"p-t2",shape:"box",x:0,y:0,z:-16,w:8,d:10,h:1.4,kind:"marble",tidal:!0},{id:"p3",shape:"cylinder",x:0,y:0,z:-29,w:20,d:20,h:2.4,radius:10.5,kind:"marble"}],ramps:[],puzzles:[{id:"br-m1",kind:"brazier",x:-5,y:0,z:18},{id:"ch-1",kind:"coral_chime",x:-7,y:0,z:-2},{id:"ch-2",kind:"coral_chime",x:7,y:0,z:-2},{id:"gate-m1",kind:"gate",x:0,y:0,z:-10.8,w:7.2,d:1,linkedIds:["ch-1","ch-2"]},{id:"wf-3",kind:"waterfall",x:14,y:0,z:-2,w:7,d:5,targetPlatformId:"p-ice3"},{id:"rel-5",kind:"relic",x:21.5,y:0,z:-2,relicIndex:5,label:"Moonpearl Relic"},{id:"portal-7",kind:"portal",x:0,y:0,z:-31,radius:3}],props:[{kind:"jellyfish",x:-7.5,y:4.8,z:14,scale:1.35,colorHex:4584942},{kind:"jellyfish",x:8.5,y:5.5,z:9,scale:1.45,colorHex:10191615},{kind:"jellyfish",x:13,y:7.2,z:-10,scale:1.6,colorHex:8162559},{kind:"jellyfish",x:-13,y:6.8,z:-22,scale:1.35,colorHex:4126148},{kind:"coral_cluster",x:-8,y:0,z:22},{kind:"coral_cluster",x:8,y:0,z:22,colorHex:16741832},{kind:"stained_arch",x:0,y:0,z:6,scale:1.25},{kind:"lantern",x:-6,y:0,z:-26,colorHex:5436927},{kind:"lantern",x:6,y:0,z:-26,colorHex:5436927}],waves:[[{kind:"manta_shade",x:-6,y:0,z:-4},{kind:"manta_shade",x:6,y:0,z:-4},{kind:"frost_sentinel",x:0,y:0,z:-7}],[{kind:"frost_sentinel",x:-5,y:0,z:-27},{kind:"manta_shade",x:5,y:0,z:-27},{kind:"shell_crab",x:0,y:0,z:-31}]],waveTriggerZ:5},{id:"act3-2",index:7,act:3,zoneInAct:2,name:"The Divided Nave",actName:"Act III: The Moonlit Cathedral",subtitle:"Twin aisles across a crystal canal — unlock each other’s path!",objective:"Cooperate across the left and right cathedral aisles to unlock the Twin Altar and defeat its guardians.",waterLevel:-3.5,waterKind:"starlight",spawnEmber:{x:-9,y:0,z:24},spawnTide:{x:9,y:0,z:24},platforms:[{id:"p-start-l",shape:"box",x:-9,y:0,z:12,w:9,d:30,h:2.2,kind:"marble"},{id:"p-start-r",shape:"box",x:9,y:0,z:12,w:9,d:30,h:2.2,kind:"marble"},{id:"p-cross",shape:"box",x:0,y:0,z:22,w:10,d:5,h:1.4,kind:"bridge"},{id:"p-mid-rel",shape:"cylinder",x:0,y:0,z:4,w:8,d:8,h:1.6,radius:4.2,kind:"stained"},{id:"p-mid-br",shape:"box",x:0,y:0,z:4,w:12,d:3.4,h:.7,kind:"ice_bridge",initiallyActive:!1,linkedTo:"wf-nave"},{id:"p-altar",shape:"box",x:0,y:0,z:-14,w:26,d:22,h:2.4,kind:"marble"},{id:"p-end",shape:"cylinder",x:0,y:0,z:-31,w:12,d:12,h:2.4,radius:6.2,kind:"marble"}],ramps:[],puzzles:[{id:"br-nav",kind:"brazier",x:-9,y:0,z:10,hint:"Ember lights Left Brazier to open Tide’s Gate!"},{id:"aq-nav",kind:"aqueduct",x:9,y:0,z:10,hint:"Tide fills Right Basin to open Ember’s Gate!"},{id:"gate-r",kind:"gate",x:9,y:0,z:4,w:7.5,d:1,linkedIds:["br-nav"]},{id:"gate-l",kind:"gate",x:-9,y:0,z:4,w:7.5,d:1,linkedIds:["aq-nav"]},{id:"wf-nave",kind:"waterfall",x:0,y:0,z:4,w:11,d:3.6,targetPlatformId:"p-mid-br"},{id:"rel-6",kind:"relic",x:0,y:0,z:4,relicIndex:6,label:"Cathedral Prism Relic"},{id:"pl-nav-e",kind:"plate",x:-6,y:0,z:-5,radius:1.8,requiresRole:"ember"},{id:"pl-nav-t",kind:"plate",x:6,y:0,z:-5,radius:1.8,requiresRole:"tide"},{id:"gate-altar",kind:"gate",x:0,y:0,z:-25.2,w:7.2,d:1,linkedIds:["pl-nav-e","pl-nav-t"]},{id:"portal-8",kind:"portal",x:0,y:0,z:-31,radius:3}],props:[{kind:"stained_arch",x:-9,y:0,z:16},{kind:"stained_arch",x:9,y:0,z:16},{kind:"stained_arch",x:0,y:0,z:-23,scale:1.4},{kind:"jellyfish",x:0,y:7.5,z:10,scale:1.5,colorHex:4584942},{kind:"jellyfish",x:-16,y:6.5,z:-12,scale:1.3,colorHex:10189567},{kind:"jellyfish",x:16,y:6.5,z:-12,scale:1.3,colorHex:4126148},{kind:"coral_cluster",x:-11,y:0,z:-18},{kind:"coral_cluster",x:11,y:0,z:-18,colorHex:16744120}],waves:[[{kind:"manta_shade",x:-7,y:0,z:-14},{kind:"manta_shade",x:7,y:0,z:-14},{kind:"glass_knight",x:0,y:0,z:-18}],[{kind:"frost_sentinel",x:-6,y:0,z:-17},{kind:"frost_sentinel",x:6,y:0,z:-17},{kind:"manta_shade",x:0,y:0,z:-12}]],waveTriggerZ:-4},{id:"act3-3",index:8,act:3,zoneInAct:3,name:"The Starlight Rotunda",actName:"Act III: The Moonlit Cathedral",subtitle:"Act III Boss Sanctuary",objective:"Defeat Thalassa, The Tideweaver! Refract beams to break her Mirror Ward and deflect her star orbs!",waterLevel:-3.2,waterKind:"starlight",spawnEmber:{x:-3.5,y:0,z:14},spawnTide:{x:3.5,y:0,z:14},platforms:[{id:"arena",shape:"cylinder",x:0,y:0,z:0,w:38,d:38,h:3,radius:19,kind:"marble"},{id:"end-pad",shape:"cylinder",x:0,y:0,z:-23,w:11,d:11,h:2.4,radius:5.5,kind:"marble"},{id:"end-br",shape:"box",x:0,y:0,z:-19,w:5.5,d:4.5,h:1.2,kind:"bridge"}],ramps:[],puzzles:[{id:"br-th1",kind:"brazier",x:-11,y:0,z:6},{id:"br-th2",kind:"brazier",x:11,y:0,z:6},{id:"portal-9",kind:"portal",x:0,y:0,z:-23,radius:3}],props:[{kind:"jellyfish",x:-16,y:8.5,z:-8,scale:1.9,colorHex:4584942},{kind:"jellyfish",x:16,y:9,z:-8,scale:1.9,colorHex:9140991},{kind:"stained_arch",x:-14,y:0,z:-11,rotY:Math.PI/4},{kind:"stained_arch",x:14,y:0,z:-11,rotY:-Math.PI/4},{kind:"coral_cluster",x:-15,y:0,z:5},{kind:"coral_cluster",x:15,y:0,z:5,colorHex:16741832}],waves:[],boss:{kind:"thalassa",name:"THALASSA, THE TIDEWEAVER",subtitle:"Bioluminescent Sovereign of the Deep",x:0,y:0,z:-4},shrineAfter:3},{id:"act4-1",index:9,act:4,zoneInAct:1,name:"The Astrolabe Bridges",actName:"Act IV: The Cloud-Clockwork Spire",subtitle:"Spin brass gears with flame and lock them in place with frost",objective:"Lock the rotating Clockwork Gear Bridges (Tide Frost or Ember Heat) and ascend the Observatory.",waterLevel:-6.5,waterKind:"clouds",spawnEmber:{x:-3,y:0,z:27},spawnTide:{x:3,y:0,z:27},platforms:[{id:"p1",shape:"cylinder",x:0,y:0,z:24,w:16,d:16,h:2.2,radius:8.5,kind:"stone"},{id:"gear-1",shape:"cylinder",x:0,y:0,z:10,w:7,d:7,h:1.4,radius:3.4,kind:"gear",gearSpeed:.72,gearInitialAngle:.6,gearLength:14.5,gearWidth:4,gearTargetAngle:Math.PI/2},{id:"p2",shape:"box",x:0,y:0,z:-5,w:22,d:16,h:2.4,kind:"gold"},{id:"p-rel7",shape:"cylinder",x:-16.5,y:2.2,z:-5,w:9,d:9,h:2.2,radius:4.8,kind:"gold"},{id:"gear-2",shape:"cylinder",x:0,y:0,z:-20,w:7,d:7,h:1.4,radius:3.4,kind:"gear",gearSpeed:-.82,gearInitialAngle:.1,gearLength:14.5,gearWidth:4,gearTargetAngle:Math.PI/2},{id:"p3",shape:"cylinder",x:0,y:0,z:-34,w:18,d:18,h:2.4,radius:9.5,kind:"stone"}],ramps:[{id:"r-rel7",x:-12,z:-5,w:4.2,d:4,yStart:2.2,yEnd:0,axis:"x",kind:"gold"}],puzzles:[{id:"gc-1",kind:"gear_control",x:-5.5,y:0,z:18.5,targetPlatformId:"gear-1",hint:"Tide: Freeze wheel to lock Gear Bridge straight!"},{id:"gc-2",kind:"gear_control",x:5.5,y:0,z:-11.5,targetPlatformId:"gear-2",hint:"Tide: Freeze wheel to lock second Gear Bridge!"},{id:"rel-7",kind:"relic",x:-17,y:2.2,z:-5,relicIndex:7,label:"Astrolabe Escapement Relic"},{id:"portal-10",kind:"portal",x:0,y:0,z:-36,radius:3}],props:[{kind:"astrolabe_ring",x:0,y:4,z:-6,scale:1.6},{kind:"astrolabe_ring",x:-18,y:8,z:-22,scale:1.1},{kind:"astrolabe_ring",x:18,y:6,z:10,scale:1},{kind:"pillar",x:-8.5,y:0,z:-1},{kind:"pillar",x:8.5,y:0,z:-1},{kind:"lantern",x:-5,y:0,z:20,colorHex:16766315},{kind:"lantern",x:5,y:0,z:20,colorHex:7137535}],waves:[[{kind:"magma_beetle",x:-6,y:0,z:-5},{kind:"frost_sentinel",x:6,y:0,z:-5},{kind:"cinder_wisp",x:0,y:0,z:-9}],[{kind:"glass_knight",x:-4,y:0,z:-33},{kind:"briar_stalker",x:4,y:0,z:-33},{kind:"manta_shade",x:0,y:0,z:-36}]],waveTriggerZ:2},{id:"act4-2",index:10,act:4,zoneInAct:2,name:"Twin-Spire Slingshot",actName:"Act IV: The Cloud-Clockwork Spire",subtitle:"All elemental arts combined among the storm-clouds",objective:"Bridge the lava, refract the spire beam, and unlock the Grand Ascent.",waterLevel:-6.8,waterKind:"clouds",spawnEmber:{x:-3,y:0,z:26},spawnTide:{x:3,y:0,z:26},platforms:[{id:"p1",shape:"box",x:0,y:0,z:23,w:16,d:12,h:2.2,kind:"stone"},{id:"p-obs4",shape:"box",x:0,y:0,z:12,w:7,d:10.5,h:.7,kind:"obsidian",initiallyActive:!1,linkedTo:"mag-4"},{id:"p2",shape:"box",x:0,y:0,z:-3,w:24,d:20,h:2.4,kind:"gold"},{id:"p-rel8",shape:"cylinder",x:17.5,y:2.4,z:-3,w:9,d:9,h:2.4,radius:4.8,kind:"stained"},{id:"p-ice4",shape:"box",x:0,y:0,z:-18,w:7,d:10,h:.7,kind:"ice_bridge",initiallyActive:!1,linkedTo:"wf-4"},{id:"p3",shape:"box",x:0,y:0,z:-29,w:18,d:14,h:2.4,kind:"stone"}],ramps:[{id:"r-rel8",x:12.6,z:-3,w:4.2,d:4,yStart:0,yEnd:2.4,axis:"x",kind:"gold"}],puzzles:[{id:"mag-4",kind:"magma_pool",x:0,y:0,z:12,w:7,d:10.5,targetPlatformId:"p-obs4"},{id:"emit-4",kind:"prism_emitter",x:-10,y:0,z:-3,dirX:1,dirZ:0},{id:"recv-4",kind:"prism_receiver",x:0,y:0,z:-11.5,radius:1.9},{id:"gate-4",kind:"gate",x:0,y:0,z:-12.8,w:7.2,d:1,linkedIds:["recv-4"]},{id:"wf-4",kind:"waterfall",x:0,y:0,z:-18,w:7,d:10,targetPlatformId:"p-ice4"},{id:"rel-8",kind:"relic",x:18,y:2.4,z:-3,relicIndex:8,label:"Tempest Compass Relic"},{id:"portal-11",kind:"portal",x:0,y:0,z:-32,radius:3}],props:[{kind:"astrolabe_ring",x:0,y:6,z:-18,scale:1.7},{kind:"stained_arch",x:0,y:0,z:18,scale:1.2},{kind:"stained_arch",x:0,y:0,z:-24,scale:1.2},{kind:"crystal_spire",x:-10,y:0,z:-28,colorHex:16769162},{kind:"crystal_spire",x:10,y:0,z:-28,colorHex:7137535}],waves:[[{kind:"glass_knight",x:-6,y:0,z:-2},{kind:"frost_sentinel",x:6,y:0,z:-2},{kind:"briar_stalker",x:0,y:0,z:-7}],[{kind:"magma_beetle",x:-5,y:0,z:-28},{kind:"manta_shade",x:5,y:0,z:-28},{kind:"cinder_wisp",x:0,y:0,z:-31}]],waveTriggerZ:4},{id:"act4-3",index:11,act:4,zoneInAct:3,name:"The Grand Ascent",actName:"Act IV: The Cloud-Clockwork Spire",subtitle:"Sky-Elevator Gauntlet & Twin Wardens Boss",objective:"Survive the Celestial Lift ascent and defeat Sol & Mare, the Clockwork Wardens!",waterLevel:-10.5,waterKind:"clouds",hasElevator:!0,spawnEmber:{x:-3.5,y:0,z:8},spawnTide:{x:3.5,y:0,z:8},platforms:[{id:"elevator",shape:"cylinder",x:0,y:0,z:0,w:34,d:34,h:2.6,radius:17,kind:"elevator"}],ramps:[],puzzles:[{id:"portal-12",kind:"portal",x:0,y:0,z:-12,radius:3}],props:[{kind:"astrolabe_ring",x:0,y:6,z:0,scale:2.3},{kind:"astrolabe_ring",x:0,y:15,z:-6,scale:1.9},{kind:"astrolabe_ring",x:0,y:-3,z:4,scale:2.5}],waves:[[{kind:"cinder_wisp",x:-7,y:0,z:-6},{kind:"frost_sentinel",x:7,y:0,z:-6},{kind:"briar_stalker",x:0,y:0,z:-9}]],waveTriggerZ:15,boss:{kind:"twin_wardens",name:"SOL & MARE, THE WARDENS",subtitle:"Twin Clockwork Guardians of the Spire",x:-6,y:0,z:-4},shrineAfter:4},{id:"act5-1",index:12,act:5,zoneInAct:1,name:"The Eclipse Promenade",actName:"Act V: The Shattered Sundial",subtitle:"Ignite the Twin Solstice Pedestals before the final summit",objective:"Light the Sun Braziers and fill the Moon Basins along the Promenade to open the Eclipse Gate.",waterLevel:-5.5,waterKind:"eclipse",spawnEmber:{x:-3.5,y:0,z:32},spawnTide:{x:3.5,y:0,z:32},platforms:[{id:"p1",shape:"box",x:0,y:0,z:16,w:16,d:38,h:2.4,kind:"marble"},{id:"p-rel9",shape:"cylinder",x:-15,y:0,z:10,w:8,d:8,h:2,radius:4.5,kind:"gold"},{id:"p-br9",shape:"box",x:-10.5,y:0,z:10,w:5,d:3.6,h:1.2,kind:"bridge"},{id:"p-rel10",shape:"cylinder",x:15,y:0,z:10,w:8,d:8,h:2,radius:4.5,kind:"stained"},{id:"p-br10",shape:"box",x:10.5,y:0,z:10,w:5,d:3.6,h:1.2,kind:"bridge"},{id:"p2",shape:"box",x:0,y:0,z:-14,w:22,d:22,h:2.6,kind:"gold"},{id:"p-end",shape:"cylinder",x:0,y:0,z:-30,w:12,d:12,h:2.4,radius:6.2,kind:"marble"}],ramps:[],puzzles:[{id:"br-e1",kind:"brazier",x:-5.5,y:0,z:22},{id:"aq-e1",kind:"aqueduct",x:5.5,y:0,z:22},{id:"br-e2",kind:"brazier",x:-5.5,y:0,z:4},{id:"aq-e2",kind:"aqueduct",x:5.5,y:0,z:4},{id:"gate-ec1",kind:"gate",x:0,y:0,z:-2.8,w:8.5,d:1,linkedIds:["br-e1","aq-e1","br-e2","aq-e2"]},{id:"rel-9",kind:"relic",x:-15.5,y:0,z:10,relicIndex:9,label:"Solar Crown Relic"},{id:"rel-10",kind:"relic",x:15.5,y:0,z:10,relicIndex:10,label:"Lunar Tide Relic"},{id:"portal-13",kind:"portal",x:0,y:0,z:-30,radius:3}],props:[{kind:"stained_arch",x:0,y:0,z:26,scale:1.3},{kind:"stained_arch",x:0,y:0,z:12,scale:1.3},{kind:"stained_arch",x:0,y:0,z:-23,scale:1.4},{kind:"astrolabe_ring",x:0,y:8,z:-14,scale:2},{kind:"crystal_spire",x:-9,y:0,z:-19,colorHex:16749112},{kind:"crystal_spire",x:9,y:0,z:-19,colorHex:3993840}],waves:[[{kind:"glass_knight",x:-6,y:0,z:-13},{kind:"magma_beetle",x:6,y:0,z:-13},{kind:"frost_sentinel",x:0,y:0,z:-18},{kind:"manta_shade",x:0,y:0,z:-10}]],waveTriggerZ:-3},{id:"act5-2",index:13,act:5,zoneInAct:2,name:"The Shattered Sundial",actName:"Act V: The Shattered Sundial",subtitle:"GRAND FINALE — 3-Phase Boss",objective:"Shatter Solstice, The Twin-Crowned Eclipse! Break Solar/Lunar wards, refract prisms, and volley Eclipse Orbs!",waterLevel:-6.2,waterKind:"eclipse",spawnEmber:{x:-4,y:0,z:15},spawnTide:{x:4,y:0,z:15},platforms:[{id:"sundial",shape:"cylinder",x:0,y:0,z:0,w:42,d:42,h:3.2,radius:21,kind:"gold"},{id:"end-pad",shape:"cylinder",x:0,y:0,z:-25.5,w:11,d:11,h:2.4,radius:5.5,kind:"marble"},{id:"end-br",shape:"box",x:0,y:0,z:-21,w:6,d:5,h:1.4,kind:"bridge"}],ramps:[],puzzles:[{id:"recv-s1",kind:"prism_receiver",x:-13,y:0,z:-8,radius:2},{id:"recv-s2",kind:"prism_receiver",x:13,y:0,z:-8,radius:2},{id:"portal-14",kind:"portal",x:0,y:0,z:-25.5,radius:3.2}],props:[{kind:"astrolabe_ring",x:0,y:9,z:-4,scale:2.6},{kind:"crystal_spire",x:-17,y:0,z:8,colorHex:16749112},{kind:"crystal_spire",x:17,y:0,z:8,colorHex:3993840},{kind:"crystal_spire",x:-17,y:0,z:-10,colorHex:3993840},{kind:"crystal_spire",x:17,y:0,z:-10,colorHex:16749112}],waves:[],boss:{kind:"solstice",name:"SOLSTICE, THE TWIN-CROWNED ECLIPSE",subtitle:"Shattered Heart of Fire and Sea",x:0,y:0,z:-4}},{id:"act5-3",index:14,act:5,zoneInAct:3,name:"The Great Beacon",actName:"Epilogue: Dawn Restored",subtitle:"Ascend together and relight the Great Sundial Beacon",objective:"Walk together to the Great Beacon and hold Aurora Bond (E) to restore dawn across the Isles!",waterLevel:-5.2,waterKind:"dawn",isEpilogue:!0,spawnEmber:{x:-3,y:0,z:19},spawnTide:{x:3,y:0,z:19},platforms:[{id:"p-ep1",shape:"cylinder",x:0,y:0,z:16,w:18,d:18,h:2.4,radius:9.5,kind:"moss"},{id:"p-ep2",shape:"cylinder",x:0,y:2.8,z:-8,w:26,d:26,h:3.4,radius:13.5,kind:"gold"}],ramps:[{id:"r-ep",x:0,z:5.5,w:7.5,d:6.5,yStart:2.8,yEnd:0,axis:"z",kind:"stone"}],puzzles:[{id:"great-beacon",kind:"beacon",x:0,y:2.8,z:-10,radius:4.2,label:"The Great Beacon",hint:"Hold E (Aurora Bond) together to ignite Dawn!"}],props:[{kind:"blossom_tree",x:-8.5,y:2.8,z:-14,scale:1.4,colorHex:16765578},{kind:"blossom_tree",x:8.5,y:2.8,z:-14,scale:1.4,colorHex:16757718},{kind:"blossom_tree",x:-7,y:0,z:18,scale:1.2},{kind:"blossom_tree",x:7,y:0,z:18,scale:1.2},{kind:"stained_arch",x:0,y:2.8,z:.5,scale:1.35},{kind:"lantern",x:-5,y:2.8,z:-6,colorHex:16765547},{kind:"lantern",x:5,y:2.8,z:-6,colorHex:5436927},{kind:"waterfall_decor",x:-13.2,y:2.8,z:-8,rotY:Math.PI/2},{kind:"waterfall_decor",x:13.2,y:2.8,z:-8,rotY:-Math.PI/2}],waves:[]}];let Vm=1;function Wm(n){const t={moss_sprite:{hp:52,radius:.75},shell_crab:{hp:105,radius:.95},briar_stalker:{hp:78,radius:.85},cinder_wisp:{hp:64,radius:.72},magma_beetle:{hp:135,radius:1.15},glass_knight:{hp:120,radius:.95,shielded:!0},manta_shade:{hp:76,radius:.95},frost_sentinel:{hp:130,radius:1}}[n.kind];return{id:Vm++,kind:n.kind,x:n.x,y:n.y,z:n.z,vx:0,vy:0,vz:0,facing:0,hp:t.hp,maxHp:t.hp,radius:t.radius,wetTimer:0,burnTimer:0,frozenTimer:0,quenchedTimer:0,stunTimer:0,shielded:!!t.shielded,attackCd:1.2+Math.random()*1.2,telegraphTimer:0,telegraphX:0,telegraphZ:0,hitFlash:0,animTime:Math.random()*10,dead:!1}}function Xm(n,e,t,i){const s=t.filter(r=>!r.downed);for(const r of e){if(r.dead)continue;if(r.animTime+=n,r.hitFlash=Math.max(0,r.hitFlash-n*5),r.wetTimer=Math.max(0,r.wetTimer-n),r.quenchedTimer=Math.max(0,r.quenchedTimer-n),r.stunTimer=Math.max(0,r.stunTimer-n),r.burnTimer>0&&(r.burnTimer=Math.max(0,r.burnTimer-n),r.hp-=6.5*n,r.hp<=0)){r.dead=!0;continue}if(r.frozenTimer>0){r.frozenTimer=Math.max(0,r.frozenTimer-n),r.vx*=Math.exp(-n*8),r.vz*=Math.exp(-n*8);continue}if(r.stunTimer>0){r.vx*=Math.exp(-n*6),r.vz*=Math.exp(-n*6),r.x+=r.vx*n,r.z+=r.vz*n;continue}let a=null,o=1/0;for(const v of s){const C=Math.hypot(v.x-r.x,v.z-r.z);C<o&&(o=C,a=v)}if(!a)continue;const l=a.x-r.x,c=a.z-r.z,u=Math.max(.01,Math.hypot(l,c)),h=l/u,d=c/u;let x=Math.atan2(l,c)-r.facing;for(;x>Math.PI;)x-=Math.PI*2;for(;x<-Math.PI;)x+=Math.PI*2;const g=r.kind==="glass_knight"?1.8:6;if(r.facing+=Math.max(-g*n,Math.min(g*n,x)),r.telegraphTimer>0){if(r.telegraphTimer-=n,r.vx*=Math.exp(-n*7),r.vz*=Math.exp(-n*7),r.telegraphTimer<=0)if(r.kind==="briar_stalker"||r.kind==="magma_beetle"||r.kind==="shell_crab"){const v=r.kind==="briar_stalker"?16:12;r.vx=Math.sin(r.facing)*v,r.vz=Math.cos(r.facing)*v,i.emitSfx("lunge",r.x,r.y,r.z)}else if(r.kind==="frost_sentinel"){for(let v=0;v<5;v++){const C=r.facing+(v-2)*.42;i.spawnProjectile({owner:"enemy",element:"frost",x:r.x,y:r.y+1.2,z:r.z,vx:Math.sin(C)*10.5,vy:0,vz:Math.cos(C)*10.5,radius:.44,damage:13,life:2.6,deflectable:v===2,deflected:!1})}i.emitSfx("enemy_cast",r.x,r.y,r.z)}else{const v=r.kind==="cinder_wisp"?"fire":r.kind==="manta_shade"?"lunar":"arcane";i.spawnProjectile({owner:"enemy",element:v,x:r.x,y:r.y+1.2,z:r.z,vx:h*11.5,vy:0,vz:d*11.5,radius:.48,damage:12,life:2.8,deflectable:!0,deflected:!1}),i.emitSfx("enemy_cast",r.x,r.y,r.z)}}else{const v=r.kind==="moss_sprite"||r.kind==="cinder_wisp"||r.kind==="manta_shade",C=r.kind==="briar_stalker"?5.6:r.kind==="manta_shade"?5.2:r.kind==="magma_beetle"||r.kind==="frost_sentinel"?2.8:3.8;if(v){const A=u>11?1:u<7?-.6:0,R=Math.sin(r.animTime*1.4+r.id)*.75;r.vx+=((h*A-d*R)*C-r.vx)*Math.min(1,n*4),r.vz+=((d*A+h*R)*C-r.vz)*Math.min(1,n*4)}else r.vx+=(h*C-r.vx)*Math.min(1,n*4.5),r.vz+=(d*C-r.vz)*Math.min(1,n*4.5);r.attackCd-=n,r.attackCd<=0&&u<(v?17:7.5)&&(r.telegraphTimer=.55,r.attackCd=v?2.6:2.9)}for(const v of e){if(v===r||v.dead)continue;const C=r.x-v.x,E=r.z-v.z,A=Math.hypot(C,E),R=r.radius+v.radius+.35;if(A>.001&&A<R){const w=(R-A)*4*n;r.vx+=C/A*w,r.vz+=E/A*w}}const m=r.x+r.vx*n,f=r.z+r.vz*n,b=r.kind==="cinder_wisp"||r.kind==="manta_shade",S=i.getGroundHeight(m,f,r.y);S!==null?(r.x=m,r.z=f,r.y+=(S-r.y)*Math.min(1,n*10)):b?(r.x=m,r.z=f):(r.vx*=-.4,r.vz*=-.4);for(const v of s){const C=Math.hypot(v.x-r.x,v.z-r.z);C<r.radius+.72&&Math.abs(v.y-r.y)<1.6&&i.damagePlayer(v,11,(v.x-r.x)/Math.max(.1,C),(v.z-r.z)/Math.max(.1,C))}}}let qm=100;function Zm(n,e,t,i,s,r){const o={bellkeeper:{hp:560,phases:2,radius:2.7,shieldType:"bronze",shieldHp:140},ignis:{hp:780,phases:3,radius:2.9,shieldType:"solar",shieldHp:150},thalassa:{hp:860,phases:3,radius:3,shieldType:"mirror",shieldHp:160},twin_wardens:{hp:540,phases:2,radius:2.3,shieldType:"solar",shieldHp:110},solstice:{hp:1280,phases:3,radius:3.1,shieldType:"lunar",shieldHp:180}}[n],l={id:qm++,kind:n,name:e,subtitle:t,x:i,y:s,z:r,vx:0,vz:0,facing:0,hp:o.hp,maxHp:o.hp,phase:1,maxPhases:o.phases,radius:o.radius,shieldType:o.shieldType,shieldHp:o.shieldHp,shieldMaxHp:o.shieldHp,wetTimer:0,burnTimer:0,frozenTimer:0,staggerTimer:0,attackTimer:2.2,attackPattern:0,telegraphTimer:0,telegraphKind:"none",telegraphAngle:0,hitFlash:0,animTime:0,defeated:!1};return n==="twin_wardens"&&(l.twinX=i+12,l.twinZ=r,l.twinHp=540,l.twinMaxHp=540,l.twinStagger=0),l}function Ym(n,e,t,i){if(e.defeated)return;e.animTime+=n,e.hitFlash=Math.max(0,e.hitFlash-n*5),e.wetTimer=Math.max(0,e.wetTimer-n),e.burnTimer=Math.max(0,e.burnTimer-n),e.frozenTimer=Math.max(0,e.frozenTimer-n);const s=e.kind==="twin_wardens"?Math.max(0,e.hp)+Math.max(0,e.twinHp??0):e.hp,r=e.kind==="twin_wardens"?e.maxHp+(e.twinMaxHp??0):e.maxHp,a=s/Math.max(1,r);if(e.phase===1&&a<(e.maxPhases===3?.68:.52)?(e.phase=2,e.staggerTimer=0,e.kind==="solstice"?(e.shieldType="solar",e.shieldHp=e.shieldMaxHp,i.emitPhaseBanner("PHASE II — SHATTERED ORBIT","Break Solar/Lunar wards & refract Prisms!")):e.kind==="ignis"?(e.shieldType="solar",e.shieldHp=e.shieldMaxHp,i.emitPhaseBanner("PHASE II — MOLTEN SUN VOLLEY","Hold Aurora Bond (E) together to deflect Sun Orbs!")):e.kind==="thalassa"?(e.shieldType="mirror",e.shieldHp=e.shieldMaxHp,i.emitPhaseBanner("PHASE II — STARLIGHT MAELSTROM","Refract Ember’s beam through Tide’s Frost Prism!")):e.kind==="bellkeeper"?(e.shieldType="bronze",e.shieldHp=e.shieldMaxHp,i.emitPhaseBanner("PHASE II — RESONANT CHIME","Ring the Brass Bells or trigger Steam Blasts!")):i.emitPhaseBanner("PHASE II — CLOCKWORK OVERDRIVE","Synchronize your combos to shatter both Wardens!"),i.emitVfx("boss_phase",e.x,e.y+2,e.z),i.emitSfx("boss_roar",e.x,e.y,e.z)):e.phase===2&&e.maxPhases===3&&a<.34&&(e.phase=3,e.kind==="solstice"?(e.shieldType="none",e.shieldHp=0,i.emitPhaseBanner("PHASE III — HARMONIC OVERDRIVE!","Deflect the Twin Eclipse Orbs with Aurora Bond (E)!")):(e.shieldHp=e.shieldMaxHp*.7,i.emitPhaseBanner("FINAL PHASE — APEX FURY","Unleash every Elemental Combo!")),i.emitVfx("boss_phase",e.x,e.y+2,e.z),i.emitSfx("boss_roar",e.x,e.y,e.z)),e.staggerTimer>0){e.staggerTimer-=n;return}const o=t.filter(g=>!g.downed);if(o.length===0)return;const l=o[Math.floor(e.animTime*.25)%o.length],c=l.x-e.x,u=l.z-e.z;e.facing=Math.atan2(c,u);const h=e.kind==="bellkeeper"?6.5:8.5,d=.42+e.phase*.14,p=i.arenaCenterX+Math.cos(e.animTime*d)*h,x=i.arenaCenterZ+Math.sin(e.animTime*d)*h;if(e.x+=(p-e.x)*Math.min(1,n*1.4),e.z+=(x-e.z)*Math.min(1,n*1.4),e.kind==="twin_wardens"&&e.twinX!==void 0&&e.twinZ!==void 0&&(e.twinHp??0)>0){const g=i.arenaCenterX-Math.cos(e.animTime*d)*h,m=i.arenaCenterZ-Math.sin(e.animTime*d)*h;e.twinX+=(g-e.twinX)*Math.min(1,n*1.6),e.twinZ+=(m-e.twinZ)*Math.min(1,n*1.6)}e.telegraphTimer>0?(e.telegraphTimer-=n,e.telegraphTimer<=0&&($m(e,l,o,i),e.telegraphKind="none")):(e.attackTimer-=n,e.attackTimer<=0&&(e.attackPattern=(e.attackPattern+1)%3,e.attackPattern===0?(e.telegraphKind="orbs",e.telegraphTimer=.85):e.attackPattern===1?(e.telegraphKind="wave",e.telegraphTimer=.95):(e.telegraphKind=e.kind==="solstice"?"eclipse":"slam",e.telegraphTimer=1.05),e.telegraphAngle=e.facing,e.attackTimer=Math.max(1.7,3.2-e.phase*.45),i.emitSfx("boss_charge",e.x,e.y,e.z)));for(const g of o){const m=Math.hypot(g.x-e.x,g.z-e.z);if(m<e.radius+.8&&Math.abs(g.y-e.y)<2.5&&i.damagePlayer(g,14,(g.x-e.x)/Math.max(.1,m),(g.z-e.z)/Math.max(.1,m)),e.kind==="twin_wardens"&&e.twinX!==void 0&&e.twinZ!==void 0&&(e.twinHp??0)>0){const f=Math.hypot(g.x-e.twinX,g.z-e.twinZ);f<2.4&&i.damagePlayer(g,13,(g.x-e.twinX)/Math.max(.1,f),(g.z-e.twinZ)/Math.max(.1,f))}}}function $m(n,e,t,i){const s=n.kind==="ignis"?"solar":n.kind==="thalassa"?"lunar":n.kind==="solstice"?n.phase===1?"lunar":"solar":"arcane";if(n.telegraphKind==="orbs"){const r=n.phase===3?2:1;for(let a=0;a<r;a++){const o=t[a%t.length],l=o.x-n.x,c=o.z-n.z,u=Math.max(.1,Math.hypot(l,c));i.spawnProjectile({owner:"boss",element:a===0?"solar":"lunar",x:n.x,y:n.y+1.6,z:n.z,vx:l/u*10.5,vy:0,vz:c/u*10.5,radius:.92,damage:18,life:4.5,deflectable:!0,deflected:!1,big:!0})}i.emitSfx("boss_orb",n.x,n.y,n.z)}else if(n.telegraphKind==="wave"){const r=8+n.phase*2;for(let a=0;a<r;a++){const o=n.telegraphAngle+a/r*Math.PI*2;i.spawnProjectile({owner:"boss",element:s,x:n.x,y:n.y+1.2,z:n.z,vx:Math.sin(o)*(8.5+n.phase*1.1),vy:0,vz:Math.cos(o)*(8.5+n.phase*1.1),radius:.55,damage:14,life:3.4,deflectable:a%3===0,deflected:!1})}if(n.kind==="twin_wardens"&&n.twinX!==void 0&&n.twinZ!==void 0&&(n.twinHp??0)>0)for(let a=0;a<6;a++){const o=-n.telegraphAngle+a/6*Math.PI*2;i.spawnProjectile({owner:"boss",element:"frost",x:n.twinX,y:n.y+1.2,z:n.twinZ,vx:Math.sin(o)*9.5,vy:0,vz:Math.cos(o)*9.5,radius:.52,damage:13,life:3.2,deflectable:a%2===0,deflected:!1})}i.emitVfx("boss_wave",n.x,n.y+.5,n.z),i.emitSfx("boss_slam",n.x,n.y,n.z)}else{i.emitVfx("boss_slam",n.x,n.y+.3,n.z),i.emitSfx("boss_slam",n.x,n.y,n.z);const r=n.radius*2.8;for(const c of t){const u=Math.hypot(c.x-n.x,c.z-n.z);u<r&&c.y-n.y<2.2&&i.damagePlayer(c,18,(c.x-n.x)/Math.max(.1,u),(c.z-n.z)/Math.max(.1,u))}n.kind==="solstice"&&n.phase<3&&n.shieldHp<=0&&(n.shieldType=n.shieldType==="solar"?"lunar":"solar",n.shieldHp=n.shieldMaxHp*.75);const a=e.x-n.x,o=e.z-n.z,l=Math.atan2(a,o);for(const c of[-.28,.28]){const u=l+c;i.spawnProjectile({owner:"boss",element:s,x:n.x,y:n.y+1.4,z:n.z,vx:Math.sin(u)*11,vy:0,vz:Math.cos(u)*11,radius:.65,damage:15,life:3.2,deflectable:!0,deflected:!1})}}}function As(){return{geyserMastery:!1,shatterResonance:!1,twinPrisms:!1,obsidianAegis:!1,auroraOvercharge:!1,solarCascade:!1,harmonicAscension:!1,solsticeFury:!1}}function Cs(){return{elapsedSec:0,steamBlasts:0,crystalShatters:0,obsidiansQuenched:0,prismHits:0,projectilesDeflected:0,brotherRevives:0,geyserLaunches:0,relicsFound:[],enemiesDefeated:0,bossesDefeated:0}}let fi=1;class jm{zoneIndex=0;zone=ri[0];time=0;waterOffsetY=0;ember;tide;platforms=new Map;puzzles=[];enemies=[];boss=null;bossTriggered=!1;currentWaveIndex=0;waveStarted=!1;puddles=[];geysers=[];prisms=[];fireRings=[];projectiles=[];beams=[];pings=[];callouts=[];upgrades=As();stats=Cs();bargeZ=32;bargeDocked=!1;bargeProgress=0;beaconLit=!1;beaconCharge=0;bondActive=!1;bothBonding=!1;wipeTimer=0;portalCooldown=0;zoneJustChanged=!1;pendingEvents=[];constructor(){this.ember=this.makePlayer("ember","Ember",0,0,0),this.tide=this.makePlayer("tide","Tide",0,0,0),this.loadZone(0)}makePlayer(e,t,i,s,r){const a=this.upgrades.harmonicAscension?140:100;return{role:e,name:t,x:i,y:s,z:r,vx:0,vy:0,vz:0,facing:Math.PI,aimX:i,aimZ:r-6,hp:a,maxHp:a,shield:0,energy:100,maxEnergy:100,dashCd:0,dashTime:0,dashDirX:0,dashDirZ:-1,skillCd:0,skillMaxCd:3.4,primaryCd:0,comboStep:0,comboResetTimer:0,channeling:!1,channelTime:0,bonding:!1,downed:!1,reviveProgress:0,invuln:0,hitFlash:0,grounded:!0,safeX:i,safeY:s,safeZ:r,animTime:0,castAnim:0,slamAnim:0,emoteTimer:0,isAI:!1,connected:!0}}getPlayer(e){return e==="ember"?this.ember:this.tide}getPartner(e){return e==="ember"?this.tide:this.ember}loadZone(e){const t=Math.max(0,Math.min(ri.length-1,e));this.zoneIndex=t,this.zone=ri[t],this.zoneJustChanged=!0,this.platforms.clear();for(const s of this.zone.platforms)this.platforms.set(s.id,{id:s.id,x:s.x,y:s.y,z:s.z,active:s.initiallyActive!==!1,angle:s.gearInitialAngle??0,locked:!1,heatBoost:0});this.puzzles=this.zone.puzzles.map(s=>({id:s.id,kind:s.kind,x:s.x,y:s.y,z:s.z,w:s.w??3,d:s.d??3,radius:s.radius??1.6,dirX:s.dirX??1,dirZ:s.dirZ??0,requiresRole:s.requiresRole??"any",linkedIds:s.linkedIds??[],targetPlatformId:s.targetPlatformId,relicIndex:s.relicIndex,label:s.label,hint:s.hint,activated:s.kind==="relic"&&s.relicIndex!==void 0&&this.stats.relicsFound.includes(s.relicIndex),progress:0,timer:0,heat:0,litByBeam:!1})),this.enemies=[],this.currentWaveIndex=0,this.waveStarted=!1,this.boss=null,this.bossTriggered=!1,this.zone.boss&&(this.boss=Zm(this.zone.boss.kind,this.zone.boss.name,this.zone.boss.subtitle,this.zone.boss.x,this.zone.boss.y,this.zone.boss.z),this.bossTriggered=!this.zone.hasBarge&&this.zone.waves.length===0),this.puddles=[],this.geysers=[],this.prisms=[],this.fireRings=[],this.projectiles=[],this.beams=[],this.pings=[],this.callouts=[],this.bargeZ=32,this.bargeDocked=!1,this.bargeProgress=0,this.beaconLit=!1,this.beaconCharge=0,this.wipeTimer=0,this.portalCooldown=1.6;const i=this.upgrades.harmonicAscension?140:100;this.resetPlayerAt(this.ember,this.zone.spawnEmber.x,this.zone.spawnEmber.y,this.zone.spawnEmber.z,i),this.resetPlayerAt(this.tide,this.zone.spawnTide.x,this.zone.spawnTide.y,this.zone.spawnTide.z,i)}resetPlayerAt(e,t,i,s,r){e.x=t,e.y=i,e.z=s,e.vx=0,e.vy=0,e.vz=0,e.safeX=t,e.safeY=i,e.safeZ=s,e.maxHp=r,e.hp=r,e.energy=100,e.dashCd=0,e.dashTime=0,e.skillCd=0,e.primaryCd=0,e.channeling=!1,e.channelTime=0,e.downed=!1,e.reviveProgress=0,e.invuln=1,e.grounded=!0,e.facing=Math.PI}unlockUpgrade(e){this.upgrades[e]=!0,e==="harmonicAscension"&&(this.ember.maxHp=140,this.tide.maxHp=140,this.ember.hp=Math.min(140,this.ember.hp+40),this.tide.hp=Math.min(140,this.tide.hp+40))}addCallout(e,t,i,s,r,a=!1){this.callouts.push({id:fi++,x:e,y:t,z:i,text:s,color:r,life:a?1.5:1.05,maxLife:a?1.5:1.05,big:a})}emit(e){this.pendingEvents.push(e)}flushEvents(){const e=this.pendingEvents;return this.pendingEvents=[],e}step(e,t,i,s){const r=Math.min(e,.05);if(this.time+=r,s&&!this.beaconLit&&(this.stats.elapsedSec+=r),this.portalCooldown=Math.max(0,this.portalCooldown-r),this.zone.hasTidalCycle?this.waterOffsetY=Math.sin(this.time*.55)*1.15:this.waterOffsetY=0,this.updateDynamicPlatforms(r),this.beams=[],this.updatePlayer(this.ember,t,r),this.updatePlayer(this.tide,i,r),this.ember.downed&&this.tide.downed){if(this.wipeTimer+=r,this.wipeTimer>=1.8){this.wipeTimer=0,this.loadZone(this.zoneIndex),this.emit({type:"banner",text:"SPIRITS REKINDLED",subtext:"Try again together!"});return}}else this.wipeTimer=0;this.updateAuroraBond(r),this.updateBeams(r),this.updateWorldFields(r),this.updatePuzzles(r),this.updateWavesAndBoss(r),this.updateProjectiles(r);for(let a=this.pings.length-1;a>=0;a--)this.pings[a].life-=r,this.pings[a].life<=0&&this.pings.splice(a,1);for(let a=this.callouts.length-1;a>=0;a--)this.callouts[a].life-=r,this.callouts[a].y+=r*1.4,this.callouts[a].life<=0&&this.callouts.splice(a,1)}updateDynamicPlatforms(e){for(const t of this.zone.platforms){const i=this.platforms.get(t.id);if(i){if(t.kind==="gear")if(i.locked){let r=(t.gearTargetAngle??Math.PI/2)-i.angle;for(;r>Math.PI;)r-=Math.PI*2;for(;r<-Math.PI;)r+=Math.PI*2;i.angle+=r*Math.min(1,e*8)}else{const s=(t.gearSpeed??.7)*(1+i.heatBoost*1.8);i.angle+=s*e,i.heatBoost=Math.max(0,i.heatBoost-e*.6)}if(t.kind==="barge"&&!this.bargeDocked&&(Math.abs(this.ember.z-i.z)<7.2||Math.abs(this.tide.z-i.z)<7.2)){const r=this.puzzles.find(d=>d.kind==="barge_furnace"),a=this.puzzles.find(d=>d.kind==="barge_valve"),o=r?1+r.heat*1.35:1,c=-(2.6*o)*e,u=Math.max(-5.5,i.z+c),h=u-i.z;i.z=u,this.bargeZ=u,this.bargeProgress=Math.min(1,(32-i.z)/(32- -5.5));for(const d of[this.ember,this.tide])Math.abs(d.z-(i.z-h))<7.2&&Math.abs(d.x)<6&&(d.z+=h,d.safeZ=d.z);r&&(r.z=i.z-2,r.heat=Math.max(0,r.heat-e*.25)),a&&(a.z=i.z-2,a.heat=Math.min(1,a.heat+e*.08*o)),i.z<=-5.4&&(this.bargeDocked=!0,this.bossTriggered=!0,this.emit({type:"banner",text:"KILN SANCTUARY REACHED",subtext:"Ignis-VI awakens ahead!"}))}}}}getGroundHeight(e,t,i){let s=null;for(const r of this.zone.platforms){const a=this.platforms.get(r.id);if(!a||!a.active)continue;let o=!1;if(r.shape==="cylinder"){const l=e-a.x,c=t-a.z,u=r.radius??r.w*.5;if(l*l+c*c<=(u+.35)*(u+.35)&&(o=!0),!o&&r.kind==="gear"){const h=Math.cos(-a.angle),d=Math.sin(-a.angle),p=l*h-c*d,x=l*d+c*h,g=(r.gearLength??14.5)*.5+.35,m=(r.gearWidth??4)*.5+.35;Math.abs(p)<=g&&Math.abs(x)<=m&&(o=!0)}}else Math.abs(e-a.x)<=r.w*.5+.32&&Math.abs(t-a.z)<=r.d*.5+.32&&(o=!0);if(o){const l=a.y;l<=i+1.05&&(s===null||l>s)&&(s=l)}}for(const r of this.zone.ramps)if(Math.abs(e-r.x)<=r.w*.5+.3&&Math.abs(t-r.z)<=r.d*.5+.3){const a=r.axis==="x"?Math.max(0,Math.min(1,(e-(r.x-r.w*.5))/r.w)):Math.max(0,Math.min(1,(t-(r.z-r.d*.5))/r.d)),o=r.yStart+(r.yEnd-r.yStart)*a;o<=i+1.15&&(s===null||o>s)&&(s=o)}return s}isBlockedByBarrier(e,t){for(const i of this.puzzles)if((i.kind==="gate"||i.kind==="ice_seal")&&!i.activated&&Math.abs(e-i.x)<i.w*.5+.55&&Math.abs(t-i.z)<i.d*.5+.55)return!0;return!1}updatePlayer(e,t,i){e.invuln=Math.max(0,e.invuln-i),e.hitFlash=Math.max(0,e.hitFlash-i*5),e.dashCd=Math.max(0,e.dashCd-i),e.skillCd=Math.max(0,e.skillCd-i),e.primaryCd=Math.max(0,e.primaryCd-i),e.castAnim=Math.max(0,e.castAnim-i*4.5),e.slamAnim=Math.max(0,e.slamAnim-i*3.5),e.emoteTimer=Math.max(0,e.emoteTimer-i),e.comboResetTimer=Math.max(0,e.comboResetTimer-i),e.comboResetTimer<=0&&(e.comboStep=0);const s=this.boss?.kind==="solstice"&&this.boss.phase===3,r=(this.upgrades.harmonicAscension?26:19)*(s?1.7:1);if(e.channeling||(e.energy=Math.min(e.maxEnergy,e.energy+r*i)),e.downed){e.bonding=!1,e.channeling=!1,e.vx*=Math.exp(-i*6),e.vz*=Math.exp(-i*6);return}if(e.aimX=t.aimX,e.aimZ=t.aimZ,e.bonding=t.bondDown,t.pingPressed){const p=e.role==="ember"?"Ember: Here!":"Tide: Combo!";this.pings.push({id:fi++,role:e.role,x:t.aimX,y:e.y+.2,z:t.aimZ,label:p,life:3.5}),this.emit({type:"ping",kind:e.role,x:t.aimX,y:e.y,z:t.aimZ,text:p}),this.emit({type:"sfx",kind:"ping",x:t.aimX,y:e.y,z:t.aimZ})}const a=(this.bothBonding?10.6:8.6)*(s?1.15:1),o=Math.hypot(t.moveX,t.moveZ);if(o>.05&&(e.animTime+=i*(.7+o*.6)),t.dashPressed&&e.dashCd<=0){const p=o>.1?t.moveX/o:Math.sin(e.facing),x=o>.1?t.moveZ/o:Math.cos(e.facing);e.dashDirX=p,e.dashDirZ=x,e.dashTime=.21,e.dashCd=this.upgrades.harmonicAscension?.65:.88,e.invuln=Math.max(e.invuln,.28),e.grounded&&(e.vy=Math.max(e.vy,3.2)),this.emit({type:"vfx",kind:e.role==="ember"?"dash_ember":"dash_tide",x:e.x,y:e.y+.5,z:e.z}),this.emit({type:"sfx",kind:"dash",x:e.x,y:e.y,z:e.z})}if(e.dashTime>0){e.dashTime-=i;const p=this.bondActive?23:19.5;e.vx=e.dashDirX*p,e.vz=e.dashDirZ*p}else{const p=e.channeling?.58:1,x=t.moveX*a*p,g=t.moveZ*a*p,m=e.grounded?14:6;e.vx+=(x-e.vx)*Math.min(1,i*m),e.vz+=(g-e.vz)*Math.min(1,i*m)}const l=e.x+e.vx*i,c=e.z+e.vz*i;this.isBlockedByBarrier(l,e.z)||(e.x=l),this.isBlockedByBarrier(e.x,c)||(e.z=c),e.vy-=26*i,e.y+=e.vy*i;const u=this.getGroundHeight(e.x,e.z,e.y);u!==null&&e.y<=u+.08&&e.vy<=.5?(e.y=u,e.vy=0,e.grounded=!0,e.safeX=e.x,e.safeY=u,e.safeZ=e.z):e.grounded=!1,e.y<this.zone.waterLevel-1.6&&(e.x=e.safeX,e.y=e.safeY+.6,e.z=e.safeZ,e.vx=0,e.vy=0,e.vz=0,e.invuln=1.2,e.hp=Math.max(12,e.hp-8),this.emit({type:"vfx",kind:"splash",x:e.x,y:e.y,z:e.z}),this.emit({type:"sfx",kind:"splash",x:e.x,y:e.y,z:e.z}));const h=e.aimX-e.x,d=e.aimZ-e.z;if(t.primaryDown||t.skillPressed||e.castAnim>0?Math.hypot(h,d)>.1&&(e.facing=Math.atan2(h,d)):o>.1&&(e.facing=Math.atan2(t.moveX,t.moveZ)),t.primaryDown?(e.channelTime+=i,e.channelTime>.24&&e.energy>4?(e.channeling=!0,e.energy=Math.max(0,e.energy-14*i)):e.channeling=!1,!e.channeling&&e.primaryCd<=0&&this.firePrimaryCombo(e)):(e.channelTime=0,e.channeling=!1),t.skillPressed&&e.skillCd<=0&&(e.role==="ember"?this.castPyreSlam(e):this.castFrostPrismNova(e)),t.interactPressed)for(const p of this.puzzles)p.kind==="bell"&&Math.hypot(e.x-p.x,e.z-p.z)<4.5&&p.timer<=0&&this.ringBell(p)}firePrimaryCombo(e){const t=e.aimX-e.x,i=e.aimZ-e.z,s=Math.max(.01,Math.hypot(t,i)),r=Math.atan2(t,i);e.castAnim=1,e.primaryCd=e.comboStep===2?.34:.21,e.comboResetTimer=.9;const a=e.comboStep===2;e.comboStep=(e.comboStep+1)%3;const o=a?[-.22,0,.22]:[0];for(const l of o){const c=r+l,u=e.role==="ember"?21:19;this.projectiles.push({id:fi++,owner:e.role,element:e.role==="ember"?"fire":"water",x:e.x+Math.sin(c)*.7,y:e.y+1.15,z:e.z+Math.cos(c)*.7,vx:Math.sin(c)*u,vy:0,vz:Math.cos(c)*u,radius:a?.56:.42,damage:a?20:15,life:1.35,deflectable:!1,deflected:!1,big:a})}if(e.role==="tide"&&a){const l=Math.min(7.5,s),c=e.x+Math.sin(r)*l,u=e.z+Math.cos(r)*l;this.spawnPuddle(c,e.y,u,this.upgrades.solarCascade?3.8:2.9)}this.emit({type:"sfx",kind:e.role==="ember"?"ember_bolt":"tide_orb",x:e.x,y:e.y,z:e.z})}castPyreSlam(e){const t=this.boss?.kind==="solstice"&&this.boss.phase===3;e.skillMaxCd=t?1.8:3,e.skillCd=e.skillMaxCd,e.slamAnim=1;const i=e.aimX-e.x,s=e.aimZ-e.z,r=Math.min(5.2,Math.hypot(i,s)),a=Math.atan2(i,s),o=e.x+Math.sin(a)*r,l=e.z+Math.cos(a)*r;!this.isBlockedByBarrier(o,l)&&this.getGroundHeight(o,l,e.y+.5)!==null&&(e.x=o,e.z=l);const c=5.2;this.emit({type:"vfx",kind:"pyre_slam",x:e.x,y:e.y,z:e.z}),this.emit({type:"sfx",kind:"pyre_slam",x:e.x,y:e.y,z:e.z}),this.upgrades.solarCascade&&this.fireRings.push({id:fi++,x:e.x,y:e.y,z:e.z,radius:4.5,life:5.5,maxLife:5.5});let u=!1;for(let h=this.puddles.length-1;h>=0;h--){const d=this.puddles[h];Math.hypot(d.x-e.x,d.z-e.z)<c+d.radius&&(this.triggerSteamDetonation(d.x,d.y,d.z,!0),this.puddles.splice(h,1),u=!0)}for(const h of this.enemies)h.dead||Math.hypot(h.x-e.x,h.z-e.z)<c+h.radius&&this.applyElementalHitToEnemy(h,"fire",34,!0,e.x,e.z);this.boss&&!this.boss.defeated&&this.bossTriggered&&this.applyElementalHitToBoss(this.boss,"fire",42,!0,e.x,e.z);for(const h of this.puzzles){const d=Math.hypot(h.x-e.x,h.z-e.z);if(h.kind==="brazier"&&d<c+1.2&&!h.activated)h.activated=!0,this.emit({type:"vfx",kind:"brazier_lit",x:h.x,y:h.y+1,z:h.z}),this.emit({type:"sfx",kind:"puzzle_ok",x:h.x,y:h.y,z:h.z}),this.addCallout(h.x,h.y+2.4,h.z,"BRAZIER LIT!","#ffb347");else if(h.kind==="ice_seal"&&d<c+2.2&&!h.activated)h.progress=1,h.activated=!0,this.emit({type:"vfx",kind:"steam",x:h.x,y:h.y+1,z:h.z}),this.emit({type:"sfx",kind:"puzzle_ok",x:h.x,y:h.y,z:h.z}),this.addCallout(h.x,h.y+2.4,h.z,"SEAL MELTED!","#ffb347");else if(h.kind==="bell"&&d<c+1.8&&h.timer<=0)this.ringBell(h);else if(h.kind==="barge_furnace"&&d<c+1.5)h.heat=Math.min(1,h.heat+.65),this.addCallout(h.x,h.y+2.2,h.z,"FURNACE STOKED!","#ff9238");else if(h.kind==="gear_control"&&d<c+1.5&&h.targetPlatformId){const p=this.platforms.get(h.targetPlatformId);p&&(p.locked=!1,p.heatBoost=1,h.activated=!1,this.addCallout(h.x,h.y+2.2,h.z,"GEAR SPUN!","#ffbe42"))}}!u&&Math.hypot(this.tide.x-e.x,this.tide.z-e.z)<4&&this.spawnGeyser(e.x,e.y,e.z)}castFrostPrismNova(e){const t=this.boss?.kind==="solstice"&&this.boss.phase===3;e.skillMaxCd=t?1.8:3,e.skillCd=e.skillMaxCd,e.castAnim=1;const i=e.aimX-e.x,s=e.aimZ-e.z,r=Math.hypot(i,s),a=Math.min(9,r),o=Math.atan2(i,s),l=e.x+Math.sin(o)*a,c=e.z+Math.cos(o)*a;let u=Math.sin(o),h=Math.cos(o),d=26;for(const g of this.puzzles)if(g.kind==="prism_receiver"&&!g.activated){const m=Math.hypot(g.x-l,g.z-c);m<d&&(d=m,u=(g.x-l)/Math.max(.1,m),h=(g.z-c)/Math.max(.1,m))}if(d===26&&this.boss&&!this.boss.defeated&&this.bossTriggered){const g=Math.hypot(this.boss.x-l,this.boss.z-c);g<24&&(u=(this.boss.x-l)/Math.max(.1,g),h=(this.boss.z-c)/Math.max(.1,g))}const p=this.upgrades.twinPrisms?2:1;for(;this.prisms.length>=p;)this.prisms.shift();this.prisms.push({id:fi++,x:l,y:e.y,z:c,dirX:u,dirZ:h,life:16,maxLife:16,lit:!1});const x=5.6;this.emit({type:"vfx",kind:"frost_nova",x:l,y:e.y,z:c}),this.emit({type:"sfx",kind:"frost_nova",x:l,y:e.y,z:c});for(const g of this.enemies)g.dead||Math.hypot(g.x-l,g.z-c)<x+g.radius&&this.applyElementalHitToEnemy(g,"frost",26,!0,l,c);this.boss&&!this.boss.defeated&&this.bossTriggered&&this.applyElementalHitToBoss(this.boss,"frost",30,!0,l,c),this.spawnPuddle(l,e.y,c,this.upgrades.solarCascade?3.8:3);for(const g of this.puzzles){const m=Math.hypot(g.x-l,g.z-c);if(g.kind==="waterfall"&&m<Math.max(g.w,g.d)*.65+x&&!g.activated){if(g.activated=!0,g.targetPlatformId){const f=this.platforms.get(g.targetPlatformId);f&&(f.active=!0)}this.emit({type:"vfx",kind:"frost_nova",x:g.x,y:g.y,z:g.z}),this.emit({type:"sfx",kind:"puzzle_ok",x:g.x,y:g.y,z:g.z}),this.addCallout(g.x,g.y+2.2,g.z,"ICE BRIDGE FROZEN!","#6bf5ff",!0)}else if(g.kind==="gear_control"&&m<x+2&&g.targetPlatformId){const f=this.platforms.get(g.targetPlatformId);f&&(f.locked=!0,g.activated=!0,this.emit({type:"sfx",kind:"puzzle_ok",x:g.x,y:g.y,z:g.z}),this.addCallout(g.x,g.y+2.2,g.z,"GEAR BRIDGE LOCKED!","#6bf5ff",!0))}else g.kind==="coral_chime"&&m<x+1.8&&!g.activated?(g.activated=!0,this.emit({type:"sfx",kind:"chime",x:g.x,y:g.y,z:g.z}),this.addCallout(g.x,g.y+2.2,g.z,"CHIME RESONATED!","#45f5ee")):g.kind==="aqueduct"&&m<x+1.8&&!g.activated?(g.activated=!0,this.emit({type:"sfx",kind:"puzzle_ok",x:g.x,y:g.y,z:g.z}),this.addCallout(g.x,g.y+2.2,g.z,"BASIN FILLED!","#45f5ee")):g.kind==="magma_pool"&&m<Math.max(g.w,g.d)*.6+x&&!g.activated?this.quenchMagmaPool(g):g.kind==="bell"&&m<x+1.5&&g.timer<=0?this.ringBell(g):g.kind==="barge_valve"&&m<x+1.8&&(g.heat=0,this.addCallout(g.x,g.y+2.2,g.z,"VALVE COOLED!","#45f5ee"))}}spawnPuddle(e,t,i,s){this.puddles.length>=6&&this.puddles.shift(),this.puddles.push({id:fi++,x:e,y:t,z:i,radius:s,life:9.5,maxLife:9.5})}spawnGeyser(e,t,i){this.geysers.length>=4&&this.geysers.shift(),this.geysers.push({id:fi++,x:e,y:t,z:i,radius:this.upgrades.geyserMastery?3.2:2.3,life:6.5,maxLife:6.5,power:this.upgrades.geyserMastery?16.5:13.5})}grantObsidianAegis(){this.upgrades.obsidianAegis&&(this.ember.shield=Math.min(35,Math.max(this.ember.shield,25)),this.tide.shield=Math.min(35,Math.max(this.tide.shield,25)))}grantSolsticeEnergy(){this.upgrades.solsticeFury&&(this.ember.energy=Math.min(100,this.ember.energy+30),this.tide.energy=Math.min(100,this.tide.energy+30))}triggerSteamDetonation(e,t,i,s){this.stats.steamBlasts++;const r=this.upgrades.solsticeFury?1.5:1,a=58*r,o=this.upgrades.geyserMastery?7.2:5.8;this.emit({type:"vfx",kind:"steam_blast",x:e,y:t,z:i}),this.emit({type:"sfx",kind:"steam_blast",x:e,y:t,z:i}),this.emit({type:"combo",text:"STEAM DETONATION!",color:"#99f8ff"}),this.addCallout(e,t+2.4,i,"STEAM BLAST!","#99f8ff",!0),s&&this.spawnGeyser(e,t,i),this.grantObsidianAegis(),this.grantSolsticeEnergy();for(const l of this.enemies){if(l.dead)continue;const c=Math.hypot(l.x-e,l.z-i);if(c<o+l.radius){l.hp-=a,l.hitFlash=1,l.stunTimer=Math.max(l.stunTimer,1.3),l.shielded=!1;const u=(l.x-e)/Math.max(.1,c),h=(l.z-i)/Math.max(.1,c);l.vx+=u*11,l.vz+=h*11,l.hp<=0&&this.killEnemy(l)}}this.boss&&!this.boss.defeated&&this.bossTriggered&&Math.hypot(this.boss.x-e,this.boss.z-i)<o+this.boss.radius+1.2&&((this.boss.shieldType==="bronze"||this.boss.shieldType==="solar")&&(this.boss.shieldHp=Math.max(0,this.boss.shieldHp-95*r),this.boss.shieldHp<=0&&(this.boss.staggerTimer=3.2,this.addCallout(this.boss.x,this.boss.y+4,this.boss.z,"ARMOR CRACKED!","#ffe08a",!0))),this.boss.hp-=a*1.15,this.boss.hitFlash=1,this.checkBossDefeated())}triggerCrystalShatter(e,t,i,s){this.stats.crystalShatters++;const a=95*((this.upgrades.shatterResonance?1.45:1)*(this.upgrades.solsticeFury?1.5:1));this.emit({type:"vfx",kind:"crystal_shatter",x:e,y:t,z:i}),this.emit({type:"sfx",kind:"crystal_shatter",x:e,y:t,z:i}),this.emit({type:"combo",text:"CRYSTAL SHATTER 3x!",color:"#7ef7ff"}),this.addCallout(e,t+2.6,i,"SHATTER 3x!","#7ef7ff",!0),this.grantSolsticeEnergy(),s&&!s.dead&&(s.frozenTimer=0,s.shielded=!1,s.hp-=a,s.hitFlash=1,s.hp<=0&&this.killEnemy(s));const o=this.upgrades.shatterResonance?7:4.2;for(const l of this.enemies)l.dead||l===s||Math.hypot(l.x-e,l.z-i)<o&&(l.hp-=a*.45,l.hitFlash=1,l.wetTimer=5,l.hp<=0&&this.killEnemy(l))}quenchMagmaPool(e){if(e.activated=!0,e.progress=1,this.stats.obsidiansQuenched++,e.targetPlatformId){const t=this.platforms.get(e.targetPlatformId);t&&(t.active=!0)}this.grantObsidianAegis(),this.emit({type:"vfx",kind:"obsidian_quench",x:e.x,y:e.y,z:e.z}),this.emit({type:"sfx",kind:"obsidian_quench",x:e.x,y:e.y,z:e.z}),this.emit({type:"combo",text:"OBSIDIAN BRIDGE QUENCHED!",color:"#b878ff"}),this.addCallout(e.x,e.y+2.2,e.z,"OBSIDIAN FORGED!","#c494ff",!0)}ringBell(e){e.timer=4.5,this.emit({type:"vfx",kind:"bell_ring",x:e.x,y:e.y+2,z:e.z}),this.emit({type:"sfx",kind:"bell_ring",x:e.x,y:e.y,z:e.z}),this.addCallout(e.x,e.y+3.8,e.z,"RESONANT CHIME!","#ffe08a",!0),this.boss&&!this.boss.defeated&&this.boss.kind==="bellkeeper"&&(this.boss.shieldHp=0,this.boss.staggerTimer=4,this.boss.hp-=55,this.boss.hitFlash=1,this.addCallout(this.boss.x,this.boss.y+4.4,this.boss.z,"BELL STUNNED!","#ffe08a",!0),this.checkBossDefeated())}applyElementalHitToEnemy(e,t,i,s,r,a){if(e.shielded&&t!=="prismatic"&&!s){const l=r-e.x,c=a-e.z;if(l*Math.sin(e.facing)+c*Math.cos(e.facing)>.35){this.addCallout(e.x,e.y+2.2,e.z,"BLOCKED! FLANK OR PRISM","#8ef7ff"),this.emit({type:"sfx",kind:"clang",x:e.x,y:e.y,z:e.z});return}}if(t==="fire"&&e.frozenTimer>0){this.triggerCrystalShatter(e.x,e.y,e.z,e);return}if(t==="fire"&&e.wetTimer>0){e.wetTimer=0,this.triggerSteamDetonation(e.x,e.y,e.z,s);return}if((t==="water"||t==="frost")&&e.burnTimer>0){e.burnTimer=0,this.triggerSteamDetonation(e.x,e.y,e.z,!1);return}let o=i;e.kind==="cinder_wisp"&&t==="fire"&&(o*=.25),e.kind==="cinder_wisp"&&(t==="water"||t==="frost")&&(o*=1.8),e.kind==="frost_sentinel"&&(t==="water"||t==="frost")&&(o*=.35),e.kind==="frost_sentinel"&&t==="fire"&&(o*=1.6,e.wetTimer=5),e.kind==="magma_beetle"&&(t==="water"||t==="frost")&&e.quenchedTimer<=0&&(e.quenchedTimer=7,this.stats.obsidiansQuenched++,this.emit({type:"vfx",kind:"obsidian_quench",x:e.x,y:e.y,z:e.z}),this.addCallout(e.x,e.y+2.4,e.z,"SHELL QUENCHED!","#c494ff")),e.kind==="magma_beetle"&&e.quenchedTimer>0&&t==="fire"&&(o*=2.2),t==="prismatic"&&(e.shielded=!1,o*=1.45),t==="water"&&(e.wetTimer=6.5),t==="fire"&&(e.burnTimer=4),t==="frost"&&(e.wetTimer>0||s?(e.frozenTimer=4.5,e.wetTimer=0,this.addCallout(e.x,e.y+2.4,e.z,"FROZEN!","#8ef7ff")):e.wetTimer=6),e.hp-=o,e.hitFlash=1,e.hp<=0&&this.killEnemy(e)}killEnemy(e){e.dead||(e.dead=!0,this.stats.enemiesDefeated++,this.emit({type:"vfx",kind:"enemy_death",x:e.x,y:e.y+1,z:e.z}),this.emit({type:"sfx",kind:"enemy_death",x:e.x,y:e.y,z:e.z}))}applyElementalHitToBoss(e,t,i,s,r,a){if(e.kind==="twin_wardens"&&e.twinX!==void 0&&e.twinZ!==void 0&&(e.twinHp??0)>0){const l=Math.hypot(r-e.twinX,a-e.twinZ),c=Math.hypot(r-e.x,a-e.z);if(l<c&&l<9){const u=t==="fire"||t==="prismatic"||t==="deflect"?1.55:.45;e.twinHp=Math.max(0,(e.twinHp??0)-i*u),e.hitFlash=1,this.checkBossDefeated();return}}if(t==="deflect"){const l=this.upgrades.auroraOvercharge?2:1;e.shieldHp=Math.max(0,e.shieldHp-130*l),e.hp-=i*l,e.staggerTimer=Math.max(e.staggerTimer,2.8),e.hitFlash=1,this.addCallout(e.x,e.y+4.4,e.z,"DEFLECT STAGGER!","#ffe08a",!0),this.checkBossDefeated();return}if(t==="fire"&&e.wetTimer>0){e.wetTimer=0,this.triggerSteamDetonation(e.x,e.y+1.2,e.z,s);return}if((t==="water"||t==="frost")&&e.burnTimer>0){e.burnTimer=0,this.triggerSteamDetonation(e.x,e.y+1.2,e.z,!1);return}(t==="water"||t==="frost")&&(e.wetTimer=5.5),t==="fire"&&(e.burnTimer=4.5);let o=i;e.staggerTimer>0&&(o*=1.5),e.shieldType!=="none"&&e.shieldHp>0&&(e.shieldType==="solar"&&(t==="water"||t==="frost"||t==="prismatic")||e.shieldType==="lunar"&&(t==="fire"||t==="prismatic")||e.shieldType==="mirror"&&t==="prismatic"||e.shieldType==="bronze"&&s?(e.shieldHp=Math.max(0,e.shieldHp-i*1.4),o*=.8,e.shieldHp<=0&&(e.staggerTimer=3.2,this.emit({type:"vfx",kind:"crystal_shatter",x:e.x,y:e.y+2,z:e.z}),this.addCallout(e.x,e.y+4.5,e.z,"WARD SHATTERED!","#ffe08a",!0))):o*=.35),e.hp-=o,e.hitFlash=1,this.checkBossDefeated()}checkBossDefeated(){if(!this.boss||this.boss.defeated)return;(this.boss.kind==="twin_wardens"?this.boss.hp<=0&&(this.boss.twinHp??0)<=0:this.boss.hp<=0)&&(this.boss.hp=0,this.boss.defeated=!0,this.stats.bossesDefeated++,this.emit({type:"vfx",kind:"boss_defeat",x:this.boss.x,y:this.boss.y+2,z:this.boss.z}),this.emit({type:"sfx",kind:"victory_chime",x:this.boss.x,y:this.boss.y,z:this.boss.z}),this.emit({type:"banner",text:`${this.boss.name} VANQUISHED!`,subtext:"Step onto the Sundial Portal ahead!"}))}updateAuroraBond(e){const t=Math.hypot(this.ember.x-this.tide.x,this.ember.z-this.tide.z),i=(this.ember.bonding||this.tide.bonding)&&t<18.5;this.bothBonding=this.ember.bonding&&this.tide.bonding&&t<18.5,this.bondActive=i;for(const[s,r]of[[this.ember,this.tide],[this.tide,this.ember]])if(r.downed&&!s.downed){const a=Math.hypot(s.x-r.x,s.z-r.z);if(a<4.5||s.bonding&&a<15){if(s.bonding&&a>2.6){const o=(s.x-r.x)/a,l=(s.z-r.z)/a;r.x+=o*7.5*e,r.z+=l*7.5*e}r.reviveProgress+=e*(s.bonding?.72:.55),r.reviveProgress>=1&&(r.downed=!1,r.reviveProgress=0,r.hp=Math.round(r.maxHp*.65),r.invuln=2,this.stats.brotherRevives++,this.emit({type:"vfx",kind:"revive",x:r.x,y:r.y+1,z:r.z}),this.emit({type:"sfx",kind:"revive",x:r.x,y:r.y,z:r.z}),this.emit({type:"combo",text:"BROTHER RESCUED!",color:"#ffe08a"}),this.addCallout(r.x,r.y+2.6,r.z,"REVIVED!","#ffe08a",!0))}else r.reviveProgress=Math.max(0,r.reviveProgress-e*.25)}if(!(!this.bondActive||this.ember.downed||this.tide.downed)){for(const s of this.projectiles){if(s.owner!=="enemy"&&s.owner!=="boss"||!s.deflectable||s.deflected)continue;if(Ai(s.x,s.z,this.ember.x,this.ember.z,this.tide.x,this.tide.z)<s.radius+.95){s.deflected=!0,s.owner="ember",s.life=3.2,s.damage=s.big?115:58;let a=s.x-s.vx,o=s.z-s.vz;this.boss&&!this.boss.defeated&&this.bossTriggered&&(a=this.boss.x,o=this.boss.z);const l=a-s.x,c=o-s.z,u=Math.max(.1,Math.hypot(l,c));s.vx=l/u*24,s.vz=c/u*24,this.stats.projectilesDeflected++,this.emit({type:"vfx",kind:"deflect",x:s.x,y:s.y,z:s.z}),this.emit({type:"sfx",kind:"deflect",x:s.x,y:s.y,z:s.z}),this.emit({type:"combo",text:"AURORA DEFLECT!",color:"#ffe48a"}),this.addCallout(s.x,s.y+1.8,s.z,"DEFLECTED!","#ffe48a",!0)}}for(const s of this.enemies){if(s.dead)continue;Ai(s.x,s.z,this.ember.x,this.ember.z,this.tide.x,this.tide.z)<s.radius+.55&&(s.stunTimer<=0&&(s.stunTimer=1.1,s.shielded=!1,this.addCallout(s.x,s.y+2.2,s.z,"TRIPPED!","#ffe08a")),this.upgrades.auroraOvercharge&&(s.hp-=38*e,s.hitFlash=.6,s.hp<=0&&this.killEnemy(s)))}}}updateBeams(e){for(const i of this.prisms)i.lit=!1;for(const i of this.puzzles)i.litByBeam=!1;if(this.tide.channeling&&!this.tide.downed){const i=this.tide.aimX-this.tide.x,s=this.tide.aimZ-this.tide.z,r=Math.max(.01,Math.hypot(i,s)),a=i/r,o=s/r,l=11.5,c=this.tide.x+a*l,u=this.tide.z+o*l;this.beams.push({x1:this.tide.x,y1:this.tide.y+1.25,z1:this.tide.z,x2:c,y2:this.tide.y+1,z2:u,color:"hydro",width:.42});for(const h of this.puzzles){const d=Ai(h.x,h.z,this.tide.x,this.tide.z,c,u);h.kind==="magma_pool"&&d<Math.max(h.w,h.d)*.55&&!h.activated?(h.progress=Math.min(1,h.progress+e*1.4),h.progress>=1&&this.quenchMagmaPool(h)):h.kind==="aqueduct"&&d<2.2&&!h.activated?(h.activated=!0,this.emit({type:"sfx",kind:"puzzle_ok",x:h.x,y:h.y,z:h.z}),this.addCallout(h.x,h.y+2.2,h.z,"BASIN FILLED!","#45f5ee")):h.kind==="barge_valve"&&d<2.2&&(h.heat=Math.max(0,h.heat-e*1.6))}for(const h of this.enemies)h.dead||Ai(h.x,h.z,this.tide.x,this.tide.z,c,u)<h.radius+.85&&this.applyElementalHitToEnemy(h,"water",26*e,!1,this.tide.x,this.tide.z);this.boss&&!this.boss.defeated&&this.bossTriggered&&Ai(this.boss.x,this.boss.z,this.tide.x,this.tide.z,c,u)<this.boss.radius+.9&&this.applyElementalHitToBoss(this.boss,"water",28*e,!1,this.tide.x,this.tide.z)}const t=[];if(this.ember.channeling&&!this.ember.downed){const i=this.ember.aimX-this.ember.x,s=this.ember.aimZ-this.ember.z,r=Math.max(.01,Math.hypot(i,s));t.push({x:this.ember.x,y:this.ember.y+1.25,z:this.ember.z,dx:i/r,dz:s/r,fromPlayer:!0})}for(const i of this.puzzles)i.kind==="prism_emitter"&&t.push({x:i.x,y:i.y+1.9,z:i.z,dx:i.dirX,dz:i.dirZ,fromPlayer:!1});for(const i of t)this.traceSolarRay(i.x,i.y,i.z,i.dx,i.dz,24,0,i.fromPlayer,e,new Set)}traceSolarRay(e,t,i,s,r,a,o,l,c,u){let h=null,d=a;for(const f of this.prisms){if(u.has(f.id))continue;const b=f.x-e,S=f.z-i,v=b*s+S*r;v>.5&&v<d&&Math.abs(b*-r+S*s)<1.9&&(d=v,h=f)}const p=e+s*d,x=i+r*d,g=o>0;this.beams.push({x1:e,y1:t,z1:i,x2:p,y2:t,z2:x,color:g?"prismatic":"solar",width:g?.52:.34});for(const f of this.puzzles){const b=Ai(f.x,f.z,e,i,p,x);f.kind==="prism_receiver"&&b<f.radius+.65&&(g||l)?(f.litByBeam=!0,f.activated||(f.progress+=c*1.3,f.progress>=1&&(f.activated=!0,this.stats.prismHits++,this.emit({type:"vfx",kind:"prism_unlock",x:f.x,y:f.y+2,z:f.z}),this.emit({type:"sfx",kind:"puzzle_ok",x:f.x,y:f.y,z:f.z}),this.emit({type:"combo",text:"PRISM REFRACTION!",color:"#7ef7ff"}),this.addCallout(f.x,f.y+2.5,f.z,"PRISM UNLOCKED!","#7ef7ff",!0),this.boss&&!this.boss.defeated&&this.boss.kind==="solstice"&&(this.boss.shieldHp=0,this.boss.staggerTimer=3.8,this.boss.hp-=120,this.addCallout(this.boss.x,this.boss.y+4.4,this.boss.z,"ECLIPSE OVERLOADED!","#ffe08a",!0),this.checkBossDefeated())))):f.kind==="brazier"&&b<1.8&&!f.activated?(f.activated=!0,this.emit({type:"sfx",kind:"puzzle_ok",x:f.x,y:f.y,z:f.z})):f.kind==="ice_seal"&&b<2.2&&!f.activated&&(f.progress=Math.min(1,f.progress+c*1.4),f.progress>=1&&(f.activated=!0,this.emit({type:"sfx",kind:"puzzle_ok",x:f.x,y:f.y,z:f.z})))}const m=g?78:l?36:0;if(m>0){for(const f of this.enemies)f.dead||Ai(f.x,f.z,e,i,p,x)<f.radius+.7&&this.applyElementalHitToEnemy(f,g?"prismatic":"fire",m*c,!1,e,i);this.boss&&!this.boss.defeated&&this.bossTriggered&&Ai(this.boss.x,this.boss.z,e,i,p,x)<this.boss.radius+.8&&this.applyElementalHitToBoss(this.boss,g?"prismatic":"fire",m*c,!1,e,i)}h&&o<3&&(h.lit=!0,u.add(h.id),this.traceSolarRay(h.x,t,h.z,h.dirX,h.dirZ,26,o+1,!0,c,u))}updateWorldFields(e){for(let t=this.puddles.length-1;t>=0;t--){const i=this.puddles[t];i.life-=e;for(const s of this.enemies)!s.dead&&Math.hypot(s.x-i.x,s.z-i.z)<i.radius+s.radius&&(s.wetTimer=Math.max(s.wetTimer,4));i.life<=0&&this.puddles.splice(t,1)}for(let t=this.geysers.length-1;t>=0;t--){const i=this.geysers[t];i.life-=e;for(const s of[this.ember,this.tide])!s.downed&&s.vy<=2.5&&Math.hypot(s.x-i.x,s.z-i.z)<i.radius&&Math.abs(s.y-i.y)<2.2&&(s.vy=i.power,s.grounded=!1,this.stats.geyserLaunches++,this.upgrades.geyserMastery&&(s.hp=Math.min(s.maxHp,s.hp+14)),this.emit({type:"sfx",kind:"geyser",x:i.x,y:i.y,z:i.z}),this.addCallout(s.x,s.y+2.2,s.z,"GEYSER LAUNCH!","#99f8ff"));i.life<=0&&this.geysers.splice(t,1)}for(let t=this.prisms.length-1;t>=0;t--)this.prisms[t].life-=e,this.prisms[t].life<=0&&this.prisms.splice(t,1);for(let t=this.fireRings.length-1;t>=0;t--){const i=this.fireRings[t];i.life-=e;for(const s of this.enemies)!s.dead&&Math.hypot(s.x-i.x,s.z-i.z)<i.radius+s.radius&&(s.burnTimer=Math.max(s.burnTimer,3),s.hp-=20*e,s.hp<=0&&this.killEnemy(s));i.life<=0&&this.fireRings.splice(t,1)}}updatePuzzles(e){const t=new Map(this.puzzles.map(i=>[i.id,i]));for(const i of this.puzzles)if(i.timer>0&&(i.timer=Math.max(0,i.timer-e)),i.kind==="plate"){const s=!this.ember.downed&&Math.hypot(this.ember.x-i.x,this.ember.z-i.z)<i.radius+.6,r=!this.tide.downed&&Math.hypot(this.tide.x-i.x,this.tide.z-i.z)<i.radius+.6;(i.requiresRole==="ember"?s:i.requiresRole==="tide"?r:s||r)&&(i.activated=!0)}else if(i.kind==="gate"&&!i.activated){if(i.linkedIds.length>0&&i.linkedIds.every(r=>t.get(r)?.activated)){if(i.activated=!0,i.targetPlatformId){const r=this.platforms.get(i.targetPlatformId);r&&(r.active=!0)}this.emit({type:"vfx",kind:"gate_open",x:i.x,y:i.y+1.5,z:i.z}),this.emit({type:"sfx",kind:"gate_open",x:i.x,y:i.y,z:i.z}),this.addCallout(i.x,i.y+2.8,i.z,"WAY UNLOCKED!","#ffe08a",!0)}}else if(i.kind==="relic"&&!i.activated){const s=Math.hypot(this.ember.x-i.x,this.ember.z-i.z)<2.2,r=Math.hypot(this.tide.x-i.x,this.tide.z-i.z)<2.2;(s||r)&&(i.activated=!0,i.relicIndex!==void 0&&!this.stats.relicsFound.includes(i.relicIndex)&&this.stats.relicsFound.push(i.relicIndex),this.ember.hp=Math.min(this.ember.maxHp,this.ember.hp+30),this.tide.hp=Math.min(this.tide.maxHp,this.tide.hp+30),this.emit({type:"relic",text:i.label??"Ancient Relic Found!",subtext:`${this.stats.relicsFound.length} / 10 Relics Discovered`,x:i.x,y:i.y+1.5,z:i.z}),this.emit({type:"sfx",kind:"relic",x:i.x,y:i.y,z:i.z}))}else if(i.kind==="portal"){const s=this.isZoneCombatClear();if(i.activated=s,s&&this.portalCooldown<=0){const r=Math.hypot(this.ember.x-i.x,this.ember.z-i.z)<i.radius+.6,a=Math.hypot(this.tide.x-i.x,this.tide.z-i.z)<i.radius+.6;(r||a)&&(this.portalCooldown=4,this.zone.shrineAfter?this.emit({type:"shrine_open",value:this.zone.shrineAfter}):this.emit({type:"zone_complete",value:this.zoneIndex+1}))}}else if(i.kind==="beacon"&&!this.beaconLit){const s=Math.hypot(this.ember.x-i.x,this.ember.z-i.z)<5.5,r=Math.hypot(this.tide.x-i.x,this.tide.z-i.z)<5.5;(s||r)&&(this.ember.bonding||this.tide.bonding||s&&r)&&(this.beaconCharge+=e*.55,i.progress=Math.min(1,this.beaconCharge),this.beaconCharge>=1&&(this.beaconLit=!0,i.activated=!0,this.emit({type:"vfx",kind:"beacon_ignite",x:i.x,y:i.y+2,z:i.z}),this.emit({type:"sfx",kind:"victory_chime",x:i.x,y:i.y,z:i.z}),this.emit({type:"victory"})))}}isZoneCombatClear(){const e=this.enemies.some(s=>!s.dead),t=this.currentWaveIndex<this.zone.waves.length,i=this.boss!==null&&!this.boss.defeated;return!e&&!t&&!i}updateWavesAndBoss(e){if(!this.waveStarted&&this.zone.waves.length>0){const t=this.zone.waveTriggerZ??999;(this.ember.z<=t||this.tide.z<=t)&&(this.waveStarted=!0,this.spawnNextWave())}else this.waveStarted&&this.currentWaveIndex<this.zone.waves.length&&(this.enemies.some(t=>!t.dead)||this.spawnNextWave());if(this.boss&&!this.bossTriggered){const t=this.currentWaveIndex>=this.zone.waves.length&&!this.enemies.some(s=>!s.dead),i=Math.min(Math.hypot(this.ember.x-this.boss.x,this.ember.z-this.boss.z),Math.hypot(this.tide.x-this.boss.x,this.tide.z-this.boss.z));t&&i<(this.zone.boss?.triggerRadius??28)&&(this.bossTriggered=!0,this.emit({type:"banner",text:this.boss.name,subtext:this.boss.subtitle}),this.emit({type:"sfx",kind:"boss_roar",x:this.boss.x,y:this.boss.y,z:this.boss.z}))}if(Xm(e,this.enemies,[this.ember,this.tide],{spawnProjectile:t=>this.projectiles.push({...t,id:fi++}),damagePlayer:(t,i,s,r)=>this.damagePlayer(t,i,s,r),getGroundHeight:(t,i,s)=>this.getGroundHeight(t,i,s),emitSfx:(t,i,s,r)=>this.emit({type:"sfx",kind:t,x:i,y:s,z:r})}),this.enemies=this.enemies.filter(t=>!t.dead),this.boss&&this.bossTriggered&&!this.boss.defeated){const t=this.zone.boss?.x??0,i=(this.zone.boss?.z??0)+4;Ym(e,this.boss,[this.ember,this.tide],{arenaCenterX:t,arenaCenterZ:i,arenaRadius:17,spawnProjectile:s=>this.projectiles.push({...s,id:fi++}),damagePlayer:(s,r,a,o)=>this.damagePlayer(s,r,a,o),emitPhaseBanner:(s,r)=>this.emit({type:"boss_phase",text:s,subtext:r}),emitVfx:(s,r,a,o)=>this.emit({type:"vfx",kind:s,x:r,y:a,z:o}),emitSfx:(s,r,a,o)=>this.emit({type:"sfx",kind:s,x:r,y:a,z:o})})}}spawnNextWave(){const e=this.zone.waves[this.currentWaveIndex];if(e){this.currentWaveIndex++;for(const t of e){const i=Wm(t);this.zone.hasBarge&&(i.z=this.bargeZ-4),this.enemies.push(i),this.emit({type:"vfx",kind:"spawn",x:i.x,y:i.y+.5,z:i.z})}this.emit({type:"sfx",kind:"wave_horn",x:0,y:0,z:0})}}damagePlayer(e,t,i,s){if(e.invuln>0||e.downed||e.dashTime>0)return;e.invuln=.65,e.hitFlash=1;let r=t;if(e.shield>0){const a=Math.min(e.shield,r);e.shield-=a,r-=a}e.hp=Math.max(0,e.hp-r),e.vx+=i*7.5,e.vz+=s*7.5,this.emit({type:"sfx",kind:"player_hit",x:e.x,y:e.y,z:e.z}),e.hp<=0&&(e.downed=!0,e.reviveProgress=0,this.addCallout(e.x,e.y+2.5,e.z,"DOWNED! HOLD E TO RESCUE","#ff7070",!0),this.emit({type:"sfx",kind:"downed",x:e.x,y:e.y,z:e.z}))}updateProjectiles(e){for(let t=this.projectiles.length-1;t>=0;t--){const i=this.projectiles[t];if(i.life-=e,i.x+=i.vx*e,i.y+=i.vy*e,i.z+=i.vz*e,i.life<=0){this.projectiles.splice(t,1);continue}if(i.owner==="ember"||i.owner==="tide"){let s=!1;for(const r of this.puzzles){const a=Math.hypot(i.x-r.x,i.z-r.z);r.kind==="brazier"&&i.element==="fire"&&a<1.7&&!r.activated?(r.activated=!0,this.emit({type:"vfx",kind:"brazier_lit",x:r.x,y:r.y+1,z:r.z}),this.emit({type:"sfx",kind:"puzzle_ok",x:r.x,y:r.y,z:r.z}),this.addCallout(r.x,r.y+2.2,r.z,"BRAZIER LIT!","#ffb347"),s=!0):r.kind==="aqueduct"&&i.element==="water"&&a<1.9&&!r.activated?(r.activated=!0,this.emit({type:"sfx",kind:"puzzle_ok",x:r.x,y:r.y,z:r.z}),this.addCallout(r.x,r.y+2.2,r.z,"BASIN FILLED!","#45f5ee"),s=!0):r.kind==="ice_seal"&&i.element==="fire"&&a<2.2&&!r.activated?(r.progress+=.35,r.progress>=1&&(r.activated=!0,this.emit({type:"sfx",kind:"puzzle_ok",x:r.x,y:r.y,z:r.z}),this.addCallout(r.x,r.y+2.2,r.z,"SEAL MELTED!","#ffb347")),s=!0):r.kind==="coral_chime"&&i.element==="water"&&a<1.9&&!r.activated?(r.activated=!0,this.emit({type:"sfx",kind:"chime",x:r.x,y:r.y,z:r.z}),this.addCallout(r.x,r.y+2.2,r.z,"CHIME RESONATED!","#45f5ee"),s=!0):r.kind==="bell"&&a<2.1&&r.timer<=0?(this.ringBell(r),s=!0):r.kind==="barge_furnace"&&i.element==="fire"&&a<1.9?(r.heat=Math.min(1,r.heat+.3),s=!0):r.kind==="barge_valve"&&i.element==="water"&&a<1.9?(r.heat=Math.max(0,r.heat-.35),s=!0):r.kind==="magma_pool"&&i.element==="water"&&a<Math.max(r.w,r.d)*.55&&!r.activated&&(r.progress+=.25,r.progress>=1&&this.quenchMagmaPool(r),s=!0)}if(!s&&i.element==="fire")for(let r=this.puddles.length-1;r>=0;r--){const a=this.puddles[r];if(Math.hypot(i.x-a.x,i.z-a.z)<a.radius*.85){this.triggerSteamDetonation(a.x,a.y,a.z,!0),this.puddles.splice(r,1),s=!0;break}}if(!s){for(const r of this.enemies)if(!r.dead&&Math.hypot(i.x-r.x,i.z-r.z)<i.radius+r.radius){const a=i.deflected?"prismatic":i.element==="fire"?"fire":"water";this.applyElementalHitToEnemy(r,a,i.damage,!!i.big,i.x-i.vx,i.z-i.vz),this.emit({type:"vfx",kind:i.element==="fire"?"hit_fire":"hit_water",x:i.x,y:i.y,z:i.z}),s=!0;break}}if(!s&&this.boss&&!this.boss.defeated&&this.bossTriggered){const r=Math.hypot(i.x-this.boss.x,i.z-this.boss.z)<i.radius+this.boss.radius,a=this.boss.kind==="twin_wardens"&&this.boss.twinX!==void 0&&this.boss.twinZ!==void 0&&(this.boss.twinHp??0)>0&&Math.hypot(i.x-this.boss.twinX,i.z-this.boss.twinZ)<i.radius+2.3;if(r||a){const o=i.deflected?"deflect":i.element==="fire"?"fire":"water";this.applyElementalHitToBoss(this.boss,o,i.damage,!!i.big,i.x,i.z),this.emit({type:"vfx",kind:i.element==="fire"?"hit_fire":"hit_water",x:i.x,y:i.y,z:i.z}),s=!0}}s&&!i.piercing&&this.projectiles.splice(t,1)}else for(const s of[this.ember,this.tide])if(!s.downed&&Math.hypot(i.x-s.x,i.z-s.z)<i.radius+.65&&Math.abs(i.y-(s.y+1))<1.8){const r=Math.max(.1,Math.hypot(i.vx,i.vz));this.damagePlayer(s,i.damage,i.vx/r,i.vz/r),this.projectiles.splice(t,1);break}}}exportSnapshot(){return{zoneIndex:this.zoneIndex,time:this.time,waterOffsetY:this.waterOffsetY,bargeProgress:this.bargeProgress,beaconLit:this.beaconLit,ember:{...this.ember},tide:{...this.tide},platforms:[...this.platforms.entries()].map(([e,t])=>[e,{...t}]),puzzles:this.puzzles.map(e=>({...e})),enemies:this.enemies.map(e=>({...e})),boss:this.boss?{...this.boss}:null,puddles:this.puddles.map(e=>({...e})),geysers:this.geysers.map(e=>({...e})),prisms:this.prisms.map(e=>({...e})),fireRings:this.fireRings.map(e=>({...e})),projectiles:this.projectiles.map(e=>({...e})),beams:this.beams.map(e=>({...e})),pings:this.pings.map(e=>({...e})),upgrades:{...this.upgrades},stats:{...this.stats,relicsFound:[...this.stats.relicsFound]}}}importSnapshot(e,t){e.zoneIndex!==this.zoneIndex&&this.loadZone(e.zoneIndex),this.time=e.time,this.waterOffsetY=e.waterOffsetY,this.bargeProgress=e.bargeProgress,this.beaconLit=e.beaconLit;const i=(s,r,a)=>{if(a&&Math.hypot(s.x-r.x,s.z-r.z)<4.5){const l=s.x,c=s.y,u=s.z;Object.assign(s,r),s.x=l+(r.x-l)*.42,s.y=c+(r.y-c)*.42,s.z=u+(r.z-u)*.42}else Object.assign(s,r)};i(this.ember,e.ember,t==="ember"),i(this.tide,e.tide,t==="tide"),this.platforms=new Map(e.platforms),this.puzzles=e.puzzles,this.enemies=e.enemies,this.boss=e.boss,this.bossTriggered=e.boss!==null,this.puddles=e.puddles,this.geysers=e.geysers,this.prisms=e.prisms,this.fireRings=e.fireRings,this.projectiles=e.projectiles,this.beams=e.beams,this.pings=e.pings,this.upgrades=e.upgrades,this.stats=e.stats,this.bondActive=(this.ember.bonding||this.tide.bonding)&&Math.hypot(this.ember.x-this.tide.x,this.ember.z-this.tide.z)<18.5}}function Ai(n,e,t,i,s,r){const a=s-t,o=r-i,l=a*a+o*o;if(l<1e-6)return Math.hypot(n-t,e-i);const c=Math.max(0,Math.min(1,((n-t)*a+(e-i)*o)/l));return Math.hypot(n-(t+a*c),e-(i+o*c))}function Km(n,e){const t=n.getPlayer(e),i=n.getPartner(e),s={moveX:0,moveZ:0,aimX:t.x,aimZ:t.z-5,primaryDown:!1,primaryPressed:!1,skillPressed:!1,dashPressed:!1,bondDown:!1,interactPressed:!1,pingPressed:!1};if(t.downed)return s;const r=(f,b,S=1.6)=>{const v=f-t.x,C=b-t.z,E=Math.hypot(v,C);return E>S&&(s.moveX=v/E,s.moveZ=C/E),E};if(i.downed){const f=r(i.x,i.z,2.2);return s.aimX=i.x,s.aimZ=i.z,f<13&&(s.bondDown=!0),f>7&&t.dashCd<=0&&(s.dashPressed=!0),s}const a=Math.hypot(i.x-t.x,i.z-t.z),o=n.projectiles.find(f=>(f.owner==="boss"||f.owner==="enemy")&&f.deflectable&&!f.deflected&&f.big);if(o&&a<16)return s.bondDown=!0,s.aimX=o.x,s.aimZ=o.z,r(i.x+3.5,i.z,1.5),s;const l=n.puzzles.find(f=>f.kind==="beacon"&&!f.activated);if(l)return r(l.x+(e==="ember"?-2:2),l.z+1.5,1.8)<4.5&&(s.bondDown=!0),s;const c=Jm(n,e);if(c){if(c.kind==="plate")return r(c.x,c.z,.5),s;if(c.kind==="prism_receiver"&&e==="tide"){const b=n.puzzles.find(E=>E.kind==="prism_emitter"),S=b?c.x:(t.x+c.x)*.5,v=b?b.z:(t.z+c.z)*.5,C=r(S,v+2.5,2.4);return s.aimX=S,s.aimZ=v,C<7.5&&n.prisms.length===0&&t.skillCd<=0&&(s.skillPressed=!0),s}const f=r(c.x,c.z+3.8,3.2);return s.aimX=c.x,s.aimZ=c.z,f<8.5&&((e==="tide"&&(c.kind==="waterfall"||c.kind==="gear_control"||c.kind==="magma_pool")||e==="ember"&&(c.kind==="brazier"||c.kind==="ice_seal"||c.kind==="barge_furnace"))&&t.skillCd<=0&&(c.kind==="waterfall"||c.kind==="gear_control"||c.kind==="ice_seal")?s.skillPressed=!0:(s.primaryDown=!0,s.primaryPressed=!0)),s}let u=null,h=null,d=!1,p=-1;for(const f of n.enemies){if(f.dead)continue;const b=Math.hypot(f.x-t.x,f.z-t.z);if(b>24)continue;let S=26-b;e==="ember"&&(f.frozenTimer>0||f.wetTimer>0)&&(S+=18),e==="tide"&&(f.burnTimer>0||f.kind==="magma_beetle"||f.kind==="cinder_wisp")&&(S+=16),S>p&&(p=S,u=f.x,h=f.z,d=e==="ember"&&(f.frozenTimer>0||f.wetTimer>0)&&b<6.2||e==="tide"&&f.wetTimer>0&&b<8)}if(u===null&&n.boss&&!n.boss.defeated&&n.bossTriggered&&(u=n.boss.x,h=n.boss.z,d=t.skillCd<=0&&Math.hypot(u-t.x,h-t.z)<9.5),u!==null&&h!==null){const f=u-t.x,b=h-t.z,S=Math.hypot(f,b);s.aimX=u,s.aimZ=h;const v=e==="ember"?6.5:8.2;if(S>v+1.5)s.moveX=f/S,s.moveZ=b/S;else if(S<v-2)s.moveX=-f/S,s.moveZ=-b/S;else{const C=Math.sin(n.time*1.3)>=0?1:-1;s.moveX=-b/S*C*.65,s.moveZ=f/S*C*.65}return d&&t.skillCd<=0?s.skillPressed=!0:S<15&&(s.primaryDown=!0,s.primaryPressed=!0),s}const x=i.x+(e==="ember"?-2.6:2.6),g=i.z+1.4,m=r(x,g,2.8);return s.aimX=i.aimX,s.aimZ=i.aimZ,m>15&&n.getGroundHeight(i.x,i.z,i.y)!==null&&(t.x=i.x+(e==="ember"?-1.8:1.8),t.y=i.y,t.z=i.z+1),s}function Jm(n,e){const t=n.getPartner(e);let i=null,s=22;for(const r of n.puzzles){if(r.activated)continue;const a=Math.hypot(r.x-t.x,r.z-t.z);if(a>s)continue;const o=e==="ember"&&(r.kind==="brazier"||r.kind==="ice_seal"||r.kind==="plate"&&r.requiresRole==="ember"||r.kind==="barge_furnace"&&r.heat<.4),l=e==="tide"&&(r.kind==="aqueduct"||r.kind==="waterfall"||r.kind==="magma_pool"||r.kind==="coral_chime"||r.kind==="gear_control"||r.kind==="prism_receiver"&&n.prisms.length===0||r.kind==="plate"&&r.requiresRole==="tide"||r.kind==="barge_valve"&&r.heat>.45);(o||l)&&(s=a,i=r)}return i}const Vo=[{urls:["stun:stun.l.google.com:19302","stun:stun1.l.google.com:19302","stun:stun.cloudflare.com:3478"]}],Qm=["wss://broker.emqx.io:8084/mqtt","wss://broker.hivemq.com:8884/mqtt","wss://test.mosquitto.org:8081/mqtt"],Wo="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";function e0(){let n="";for(let e=0;e<6;e++)n+=Wo[Math.floor(Math.random()*Wo.length)];return n}function Us(n,e=2166136261){let t=e>>>0;for(let i=0;i<n.length;i++)t^=n.charCodeAt(i),t=Math.imul(t,16777619)>>>0;return t}function Ll(n,e,t){let i=(n^Math.imul(e+1,2654435761)^Math.imul(t+17,2246822519))>>>0;return i^=i>>>15,i=Math.imul(i,2246822519)>>>0,i^=i>>>13,i=Math.imul(i,3266489917)>>>0,i^=i>>>16,i&255}const Rs=new TextEncoder,t0=new TextDecoder;function i0(n,e){const t=Rs.encode(JSON.stringify(e)),i=Us("ET-ROOM-V1:"+n),s=Math.random()*4294967295>>>0,r=new Uint8Array(8+t.length),a=new DataView(r.buffer);a.setUint32(0,s,!1);let o=i^s;for(let l=0;l<t.length;l++){const c=t[l]^Ll(i,s,l);r[8+l]=c,o=Math.imul(o^c,16777619)>>>0}return a.setUint32(4,o,!1),r}function n0(n,e){if(e.length<9)return null;const t=Us("ET-ROOM-V1:"+n),i=new DataView(e.buffer,e.byteOffset,e.byteLength),s=i.getUint32(0,!1),r=i.getUint32(4,!1);let a=t^s;const o=new Uint8Array(e.length-8);for(let l=0;l<o.length;l++){const c=e[8+l];a=Math.imul(a^c,16777619)>>>0,o[l]=c^Ll(t,s,l)}if(a!==r)return null;try{return JSON.parse(t0.decode(o))}catch{return null}}function s0(n){let e="";for(let t=0;t<n.length;t+=4096)e+=String.fromCharCode(...n.subarray(t,t+4096));return btoa(e)}function r0(n){const e=atob(n),t=new Uint8Array(e.length);for(let i=0;i<e.length;i++)t[i]=e.charCodeAt(i);return t}class a0{constructor(e,t,i,s){this.url=e,this.subTopic=t,this.onPayload=i,this.onReady=s,this.connect()}ws=null;buf=new Uint8Array(0);pingTimer=null;closed=!1;ready=!1;connect(){if(!this.closed){try{this.ws=new WebSocket(this.url,"mqtt"),this.ws.binaryType="arraybuffer"}catch{return}this.ws.onopen=()=>{const e=Rs.encode("et"+Math.random().toString(36).slice(2,10));this.sendRaw(16,[0,4,77,81,84,84,4,2,0,50,0,e.length,...e])},this.ws.onmessage=e=>this.feed(new Uint8Array(e.data)),this.ws.onclose=()=>{this.ready=!1,this.pingTimer!==null&&clearInterval(this.pingTimer),this.closed||setTimeout(()=>this.connect(),4500)},this.ws.onerror=()=>{}}}sendRaw(e,t){if(!this.ws||this.ws.readyState!==WebSocket.OPEN)return;const i=t instanceof Uint8Array?t:Uint8Array.from(t),s=[];let r=i.length;do{let o=r&127;r>>=7,r&&(o|=128),s.push(o)}while(r);const a=new Uint8Array(1+s.length+i.length);a[0]=e,a.set(s,1),a.set(i,1+s.length),this.ws.send(a)}feed(e){const t=new Uint8Array(this.buf.length+e.length);t.set(this.buf),t.set(e,this.buf.length);let i=0;for(;t.length-i>=2;){let s=0,r=0,a=i+1,o=!1;for(;a<t.length&&r<28;){const u=t[a++];if(s|=(u&127)<<r,r+=7,!(u&128)){o=!0;break}}if(!o||t.length-a<s)break;const l=t[i]>>4,c=t.subarray(a,a+s);if(i=a+s,l===2){const u=Rs.encode(this.subTopic);this.sendRaw(130,[0,1,u.length>>8,u.length&255,...u,0]),this.pingTimer=window.setInterval(()=>this.sendRaw(192,[]),22e3)}else if(l===9)this.ready=!0,this.onReady();else if(l===3){const u=c[0]<<8|c[1];this.onPayload(c.slice(2+u))}}this.buf=t.slice(i)}publish(e,t){if(!this.ready)return;const i=Rs.encode(e),s=new Uint8Array(2+i.length+t.length);s[0]=i.length>>8,s[1]=i.length&255,s.set(i,2),s.set(t,2+i.length),this.sendRaw(48,s)}close(){this.closed=!0,this.ready=!1,this.pingTimer!==null&&clearInterval(this.pingTimer);try{this.ws?.close()}catch{}}}class o0{constructor(e){this.cb=e}role="offline";roomCode="";connected=!1;transport="offline";pingMs=0;bc=null;mqtts=[];peerWs=null;pc=null;dc=null;useRelay=!1;myId="u"+Math.random().toString(36).slice(2,9);topicBase="";seenIds=new Set;beatTimer=null;startedAt=0;lastRecvAt=0;host(e){return this.disconnect(),this.role="host",this.roomCode=(e??e0()).toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,8),this.beginSession(),this.cb.onStatus(`Room ${this.roomCode} open. Waiting for brother…`,!1,"signaling"),this.roomCode}join(e){if(this.disconnect(),this.role="guest",this.roomCode=e.toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,8),this.roomCode.length<3){this.cb.onStatus("Enter a valid Room Code.",!1,"offline"),this.role="offline";return}this.beginSession(),this.cb.onStatus(`Searching for room ${this.roomCode}…`,!1,"signaling")}beginSession(){this.startedAt=performance.now(),this.lastRecvAt=performance.now(),this.connected=!1,this.useRelay=!1,this.seenIds.clear();const e=Us("ET-TOPIC:"+this.roomCode).toString(36);if(this.topicBase=`embertide/v1/${e}`,typeof BroadcastChannel<"u")try{this.bc=new BroadcastChannel(`ember-tide-room-${this.roomCode}`),this.bc.onmessage=i=>{const s=i.data;!s||s.from===this.myId||(s.kind==="bc_knock"&&this.role==="host"?(this.bc?.postMessage({from:this.myId,kind:"bc_welcome"}),this.markConnected("local-tab")):s.kind==="bc_welcome"&&this.role==="guest"?this.markConnected("local-tab"):s.kind==="bc_pkt"&&(this.lastRecvAt=performance.now(),this.cb.onPacket(s.pkt)))},this.role==="guest"&&this.bc.postMessage({from:this.myId,kind:"bc_knock"})}catch{}const t=`${this.topicBase}/${this.role==="host"?"to_host":"to_guest"}`;this.mqtts=Qm.map(i=>new a0(i,t,s=>this.handleBrokerMessage(s),()=>{this.role==="guest"&&!this.connected&&this.sendSignal({k:"join"})}));try{const i=`et${e}${this.role==="host"?"h":"g"}`,s=this.peerWs=new WebSocket(`wss://0.peerjs.com/peerjs?key=peerjs&id=${i}&token=${this.myId}&version=1.5.4`);s.onmessage=r=>{try{const a=JSON.parse(String(r.data));a.type==="OPEN"&&this.role==="guest"&&!this.connected?this.sendSignal({k:"join"}):a.type==="OFFER"&&a.payload?.d&&this.handleBrokerMessage(r0(a.payload.d))}catch{}},s.onerror=()=>{}}catch{}this.beatTimer=window.setInterval(()=>this.heartbeat(),1200)}markConnected(e){const t=this.connected;if(this.connected=!0,this.transport=e,this.lastRecvAt=performance.now(),!t){const i=e==="local-tab"?`Connected (Local Tab) — Room ${this.roomCode}`:e==="webrtc"?`Connected Direct P2P — Room ${this.roomCode}`:`Connected via Encrypted Relay — Room ${this.roomCode}`;this.cb.onStatus(i,!0,e)}}sendSignal(e){const t={...e,from:this.myId,mid:Math.random().toString(36).slice(2,9)},i=i0(this.roomCode,t),s=`${this.topicBase}/${this.role==="host"?"to_guest":"to_host"}`;for(const r of this.mqtts)r.publish(s,i);if(this.peerWs&&this.peerWs.readyState===WebSocket.OPEN){const a=`et${Us("ET-TOPIC:"+this.roomCode).toString(36)}${this.role==="host"?"g":"h"}`;try{this.peerWs.send(JSON.stringify({type:"OFFER",dst:a,payload:{d:s0(i)}}))}catch{}}}async handleBrokerMessage(e){const t=n0(this.roomCode,e);if(!t||t.from===this.myId)return;const i=String(t.mid??"");if(!(i&&this.seenIds.has(i))){if(i&&(this.seenIds.add(i),this.seenIds.size>400&&this.seenIds.clear()),t.k==="relay_pkt"){this.lastRecvAt=performance.now(),this.connected||(this.useRelay=!0,this.markConnected("mqtt-relay")),this.cb.onPacket(t.pkt);return}if(this.transport!=="local-tab")if(this.role==="host"&&t.k==="join")await this.startWebRtcOffer();else if(this.role==="guest"&&t.k==="offer"&&typeof t.sdp=="string")await this.answerWebRtcOffer(t.sdp);else if(this.role==="host"&&t.k==="answer"&&typeof t.sdp=="string"&&this.pc){if(this.pc.signalingState==="have-local-offer")try{await this.pc.setRemoteDescription({type:"answer",sdp:t.sdp}),this.cb.onStatus("Brother found! Linking direct P2P…",!1,"signaling")}catch{}}else t.k==="use_relay"?(this.useRelay=!0,this.markConnected("mqtt-relay"),this.role==="host"&&this.sendSignal({k:"relay_ack"})):t.k==="relay_ack"&&(this.useRelay=!0,this.markConnected("mqtt-relay"))}}async startWebRtcOffer(){try{this.pc?.close();const e=this.pc=new RTCPeerConnection({iceServers:Vo}),t=this.dc=e.createDataChannel("embertide",{ordered:!1,maxRetransmits:2});this.bindDataChannel(t);const i=await e.createOffer();await e.setLocalDescription(i),await this.waitForIceComplete(e,2200),e.localDescription?.sdp&&this.sendSignal({k:"offer",sdp:e.localDescription.sdp})}catch{}}async answerWebRtcOffer(e){try{this.pc?.close();const t=this.pc=new RTCPeerConnection({iceServers:Vo});t.ondatachannel=s=>{this.dc=s.channel,this.bindDataChannel(s.channel)},await t.setRemoteDescription({type:"offer",sdp:e});const i=await t.createAnswer();await t.setLocalDescription(i),await this.waitForIceComplete(t,2200),t.localDescription?.sdp&&this.sendSignal({k:"answer",sdp:t.localDescription.sdp})}catch{}}waitForIceComplete(e,t){return new Promise(i=>{if(e.iceGatheringState==="complete")return i();const s=window.setTimeout(i,t);e.onicegatheringstatechange=()=>{e.iceGatheringState==="complete"&&(clearTimeout(s),i())}})}bindDataChannel(e){e.onopen=()=>{this.useRelay=!1,this.markConnected("webrtc")},e.onmessage=t=>{this.lastRecvAt=performance.now();try{const i=JSON.parse(String(t.data));i.t==="ping"?this.send({t:"pong",ts:i.ts}):i.t==="pong"?this.pingMs=Math.round(performance.now()-i.ts):this.cb.onPacket(i)}catch{}},e.onclose=()=>{this.transport==="webrtc"&&(this.connected=!1,this.cb.onPeerLost())}}heartbeat(){const e=performance.now();if(!this.connected){this.role==="guest"&&(this.bc?.postMessage({from:this.myId,kind:"bc_knock"}),this.sendSignal({k:"join"}),e-this.startedAt>6500&&this.mqtts.some(t=>t.ready)&&this.sendSignal({k:"use_relay"}));return}this.send({t:"ping",ts:e}),e-this.lastRecvAt>15e3&&(this.connected=!1,this.cb.onStatus("Connection interrupted — attempting reconnect…",!1,"reconnecting"),this.cb.onPeerLost())}send(e){if(this.connected){if(this.transport==="local-tab"&&this.bc){this.bc.postMessage({from:this.myId,kind:"bc_pkt",pkt:e});return}if(this.dc&&this.dc.readyState==="open")try{this.dc.send(JSON.stringify(e));return}catch{}this.useRelay&&this.sendSignal({k:"relay_pkt",pkt:e})}}disconnect(){this.role="offline",this.connected=!1,this.transport="offline",this.useRelay=!1,this.beatTimer!==null&&clearInterval(this.beatTimer),this.beatTimer=null;try{this.bc?.close()}catch{}this.bc=null;for(const e of this.mqtts)e.close();this.mqtts=[];try{this.peerWs?.close()}catch{}this.peerWs=null;try{this.dc?.close()}catch{}try{this.pc?.close()}catch{}this.dc=null,this.pc=null}}const l0={1:[293.66,329.63,369.99,440,493.88,587.33,659.25,739.99],2:[220,233.08,293.66,329.63,349.23,440,466.16,587.33],3:[164.81,196,246.94,293.66,369.99,440,493.88,587.33],4:[261.63,293.66,329.63,369.99,392,493.88,523.25,659.25],5:[196,220,246.94,293.66,329.63,392,440,587.33]};class c0{ctx=null;masterGain=null;musicGain=null;sfxGain=null;musicVolume=.42;sfxVolume=.65;muted=!1;currentAct=1;bossActive=!1;stepIdx=0;musicTimer=null;started=!1;unlock(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{});return}const e=window.AudioContext||window.webkitAudioContext;if(e)try{this.ctx=new e,this.masterGain=this.ctx.createGain(),this.musicGain=this.ctx.createGain(),this.sfxGain=this.ctx.createGain(),this.musicGain.connect(this.masterGain),this.sfxGain.connect(this.masterGain),this.masterGain.connect(this.ctx.destination),this.applyVolumes(),this.startMusicLoop()}catch{}}applyVolumes(){if(!this.masterGain||!this.musicGain||!this.sfxGain||!this.ctx)return;const e=this.ctx.currentTime;this.masterGain.gain.setTargetAtTime(this.muted?0:1,e,.04),this.musicGain.gain.setTargetAtTime(this.musicVolume*.32,e,.08),this.sfxGain.gain.setTargetAtTime(this.sfxVolume*.48,e,.05)}setTheme(e,t){this.currentAct=e,this.bossActive=t}startMusicLoop(){if(this.started)return;this.started=!0;const e=()=>{this.ctx&&this.ctx.state==="running"&&!this.muted&&this.musicVolume>.01&&this.playMusicBeat();const t=this.bossActive?290:480;this.musicTimer=window.setTimeout(e,t)};e()}playMusicBeat(){if(!this.ctx||!this.musicGain)return;const e=this.ctx.currentTime,t=l0[this.currentAct],i=this.bossActive?[0,2,4,3,5,4,2,7]:[0,2,4,6,4,3,5,2],s=i[this.stepIdx%i.length],r=t[s%t.length],a=this.ctx.createOscillator(),o=this.ctx.createGain();if(a.type=this.currentAct===3?"sine":this.currentAct===2?"triangle":"sine",a.frequency.setValueAtTime(r,e),o.gain.setValueAtTime(1e-4,e),o.gain.linearRampToValueAtTime(.16,e+.025),o.gain.exponentialRampToValueAtTime(1e-4,e+(this.bossActive?.55:1.15)),a.connect(o),o.connect(this.musicGain),a.start(e),a.stop(e+1.25),this.stepIdx%8===0){const l=t[0]*.5;for(const c of[1,1.5]){const u=this.ctx.createOscillator(),h=this.ctx.createGain(),d=this.ctx.createBiquadFilter();d.type="lowpass",d.frequency.value=this.bossActive?680:460,u.type="triangle",u.frequency.setValueAtTime(l*c,e),h.gain.setValueAtTime(1e-4,e),h.gain.linearRampToValueAtTime(.13,e+.45),h.gain.exponentialRampToValueAtTime(1e-4,e+3.6),u.connect(d),d.connect(h),h.connect(this.musicGain),u.start(e),u.stop(e+3.7)}}if(this.bossActive&&this.stepIdx%2===0){const l=this.ctx.createOscillator(),c=this.ctx.createGain();l.type="sine",l.frequency.setValueAtTime(t[0]*.5,e),l.frequency.exponentialRampToValueAtTime(t[0]*.25,e+.18),c.gain.setValueAtTime(.24,e),c.gain.exponentialRampToValueAtTime(1e-4,e+.22),l.connect(c),c.connect(this.musicGain),l.start(e),l.stop(e+.24)}this.stepIdx++}playSfx(e){if(!this.ctx||!this.sfxGain||this.muted||this.ctx.state!=="running")return;const t=this.ctx.currentTime,i=(r,a,o,l="sine",c=.22,u=0)=>{if(!this.ctx||!this.sfxGain)return;const h=this.ctx.createOscillator(),d=this.ctx.createGain();h.type=l,h.frequency.setValueAtTime(r,t+u),h.frequency.exponentialRampToValueAtTime(Math.max(20,a),t+u+o),d.gain.setValueAtTime(1e-4,t+u),d.gain.linearRampToValueAtTime(c,t+u+.012),d.gain.exponentialRampToValueAtTime(1e-4,t+u+o),h.connect(d),d.connect(this.sfxGain),h.start(t+u),h.stop(t+u+o+.02)},s=(r,a,o=.18)=>{if(!this.ctx||!this.sfxGain)return;const l=Math.floor(this.ctx.sampleRate*r),c=this.ctx.createBuffer(1,l,this.ctx.sampleRate),u=c.getChannelData(0);for(let x=0;x<l;x++)u[x]=Math.random()*2-1;const h=this.ctx.createBufferSource();h.buffer=c;const d=this.ctx.createBiquadFilter();d.type="bandpass",d.frequency.value=a;const p=this.ctx.createGain();p.gain.setValueAtTime(o,t),p.gain.exponentialRampToValueAtTime(1e-4,t+r),h.connect(d),d.connect(p),p.connect(this.sfxGain),h.start(t)};switch(e){case"ember_bolt":i(420,175,.14,"sawtooth",.12),s(.09,1200,.1);break;case"tide_orb":i(540,880,.14,"sine",.16),i(720,420,.12,"triangle",.08,.03);break;case"pyre_slam":i(170,45,.38,"sawtooth",.28),s(.28,700,.24);break;case"frost_nova":i(980,1480,.25,"sine",.18),i(1320,1760,.32,"triangle",.14,.04);break;case"steam_blast":i(150,42,.45,"triangle",.34),s(.42,2200,.28),i(587,880,.24,"sine",.16,.04);break;case"crystal_shatter":[1046,1318,1568,2093].forEach((r,a)=>i(r,r*1.06,.28,"triangle",.16,a*.025)),s(.18,4200,.16);break;case"obsidian_quench":s(.38,2800,.24),i(220,78,.32,"triangle",.24);break;case"deflect":i(440,880,.38,"triangle",.26),i(660,1320,.42,"sine",.22,.03);break;case"bell_ring":i(392,390,1.4,"sine",.32),i(784,780,1.1,"triangle",.18),i(1176,1170,.7,"sine",.1);break;case"dash":s(.12,1600,.14),i(300,580,.12,"sine",.1);break;case"geyser":i(220,920,.35,"sine",.2),s(.32,2e3,.18);break;case"ping":i(659,987,.18,"sine",.18),i(987,1318,.22,"sine",.15,.08);break;case"puzzle_ok":case"gate_open":case"chime":[440,554.37,659.25,880].forEach((r,a)=>i(r,r,.42,"sine",.16,a*.06));break;case"relic":case"revive":case"victory_chime":[523.25,659.25,783.99,1046.5,1318.5].forEach((r,a)=>i(r,r,.65,"triangle",.18,a*.08));break;case"boss_roar":case"boss_slam":i(110,38,.55,"sawtooth",.28),s(.35,420,.22);break;case"boss_orb":case"enemy_cast":i(360,220,.22,"triangle",.15);break;case"player_hit":case"downed":i(190,82,.26,"sawtooth",.24);break;case"enemy_death":i(340,120,.2,"triangle",.16);break;default:i(440,520,.12,"sine",.1);break}}}class h0{constructor(e,t){this.actions=t,this.root=e,this.hudLiveLayer=document.createElement("div"),this.hudCallouts=document.createElement("div"),this.hudOverlay=document.createElement("div"),this.modalLayer=document.createElement("div"),this.root.append(this.hudLiveLayer,this.hudCallouts,this.hudOverlay,this.modalLayer),this.buildLiveHudSkeleton(),this.renderScreen()}root;mode="menu";paused=!1;showChapters=!1;shrineTier=1;localRole="ember";netRole="offline";roomCode="";netStatus="Offline — AI Spirit Partner ready";netConnected=!1;pingMs=0;quality="high";muted=!1;highestZone=0;savedZone=0;bannerTitle="";bannerSub="";bannerTimer=0;comboText="";comboColor="#ffe08a";comboTimer=0;hudOverlay;hudLiveLayer;hudCallouts;modalLayer;liveBuilt=!1;elAct;elZone;elObj;elRelics;elNet;elBossWrap;elBossName;elBossSub;elBossHp;elBossShieldWrap;elBossShield;elBannerWrap;elBannerTitle;elBannerSub;elComboToast;elEmberLabel;elEmberHpText;elEmberHpBar;elEmberEnBar;elTideLabel;elTideHpText;elTideHpBar;elTideEnBar;elSlotKeys=[];elSlotNames=[];elSlotCds=[];elSlots=[];buildLiveHudSkeleton(){if(this.liveBuilt)return;this.liveBuilt=!0,this.hudLiveLayer.innerHTML=`
      <div class="hud-top-left">
        <div class="hud-act" id="hl-act"></div>
        <div class="hud-zone" id="hl-zone"></div>
        <div class="hud-objective" id="hl-obj"></div>
      </div>

      <div class="boss-hud" id="hl-boss" style="display:none;">
        <div class="boss-name" id="hl-bname"></div>
        <div class="boss-sub" id="hl-bsub"></div>
        <div class="bar-track"><div class="bar-fill boss-fill" id="hl-bhp" style="width:100%"></div></div>
        <div class="bar-track" id="hl-bsh-wrap" style="height:5px;margin-top:4px;display:none;">
          <div class="bar-fill boss-shield-fill" id="hl-bsh" style="width:0%"></div>
        </div>
      </div>

      <div class="hud-top-right">
        <div class="hud-chip" id="hl-relics">✦ 0/10</div>
        <div class="hud-chip" id="hl-net"></div>
        <button class="hud-chip hud-chip-btn" id="hud-pause-btn" type="button">☰ Menu (Esc)</button>
      </div>

      <div class="center-banner" id="hl-banner" style="display:none;">
        <div class="center-banner-title" id="hl-btitle"></div>
        <div class="center-banner-sub" id="hl-bsub2"></div>
      </div>

      <div class="combo-toast" id="hl-combo" style="display:none;"></div>

      <div class="hud-bottom">
        <div class="spirit-panel ember">
          <div class="spirit-header">
            <span style="color:var(--ember);" id="hl-elbl">🔥 EMBER</span>
            <span id="hl-ehp-txt">100/100</span>
          </div>
          <div class="bar-track"><div class="bar-fill hp-ember" id="hl-ehp" style="width:100%"></div></div>
          <div class="bar-track" style="height:5px;margin-top:4px;"><div class="bar-fill energy-fill" id="hl-een" style="width:100%"></div></div>
        </div>

        <div class="ability-dock">
          ${[0,1,2,3,4].map(t=>`
            <div class="ability-slot ready" id="hl-slot-${t}">
              <div class="ability-key" id="hl-skey-${t}"></div>
              <div class="ability-name" id="hl-sname-${t}"></div>
              <div class="ability-cd" id="hl-scd-${t}" style="display:none;"></div>
            </div>
          `).join("")}
        </div>

        <div class="spirit-panel tide">
          <div class="spirit-header">
            <span style="color:var(--tide);" id="hl-tlbl">💧 TIDE</span>
            <span id="hl-thp-txt">100/100</span>
          </div>
          <div class="bar-track"><div class="bar-fill hp-tide" id="hl-thp" style="width:100%"></div></div>
          <div class="bar-track" style="height:5px;margin-top:4px;"><div class="bar-fill energy-fill" id="hl-ten" style="width:100%"></div></div>
        </div>
      </div>
    `;const e=t=>this.hudLiveLayer.querySelector(t);this.elAct=e("#hl-act"),this.elZone=e("#hl-zone"),this.elObj=e("#hl-obj"),this.elRelics=e("#hl-relics"),this.elNet=e("#hl-net"),this.elBossWrap=e("#hl-boss"),this.elBossName=e("#hl-bname"),this.elBossSub=e("#hl-bsub"),this.elBossHp=e("#hl-bhp"),this.elBossShieldWrap=e("#hl-bsh-wrap"),this.elBossShield=e("#hl-bsh"),this.elBannerWrap=e("#hl-banner"),this.elBannerTitle=e("#hl-btitle"),this.elBannerSub=e("#hl-bsub2"),this.elComboToast=e("#hl-combo"),this.elEmberLabel=e("#hl-elbl"),this.elEmberHpText=e("#hl-ehp-txt"),this.elEmberHpBar=e("#hl-ehp"),this.elEmberEnBar=e("#hl-een"),this.elTideLabel=e("#hl-tlbl"),this.elTideHpText=e("#hl-thp-txt"),this.elTideHpBar=e("#hl-thp"),this.elTideEnBar=e("#hl-ten");for(let t=0;t<5;t++)this.elSlots.push(e(`#hl-slot-${t}`)),this.elSlotKeys.push(e(`#hl-skey-${t}`)),this.elSlotNames.push(e(`#hl-sname-${t}`)),this.elSlotCds.push(e(`#hl-scd-${t}`));e("#hud-pause-btn").addEventListener("click",t=>{t.stopPropagation(),this.actions.onTogglePause()})}setMode(e,t){this.mode=e,t&&(this.shrineTier=t),this.paused=!1,this.renderScreen()}setPaused(e){this.paused=e,this.renderPauseModal()}isPaused(){return this.paused}showBanner(e,t="",i=3.2){this.bannerTitle=e,this.bannerSub=t,this.bannerTimer=i}showComboToast(e,t="#ffe08a"){this.comboText=e,this.comboColor=t,this.comboTimer=1.8}refreshLobby(){(this.mode==="menu"||this.mode==="lobby")&&this.renderScreen()}renderScreen(){if(this.hudOverlay.innerHTML="",this.modalLayer.innerHTML="",this.mode==="playing"){this.hudLiveLayer.style.display="block";return}this.hudLiveLayer.style.display="none",this.hudCallouts.innerHTML="",this.mode==="menu"?this.renderTitleScreen():this.mode==="lobby"?this.renderLobbyScreen():this.mode==="shrine"?this.renderShrineScreen():this.mode==="victory"&&this.renderVictoryScreen()}renderTitleScreen(){const e=document.createElement("div");e.className="screen-overlay";const t=this.savedZone>0,i=ri[this.savedZone]?.name??"Act I";e.innerHTML=`
      <div class="title-crest">
        <div class="title-eyebrow">A Two-Player Elemental Odyssey</div>
        <h1 class="title-logo">EMBER &amp; TIDE</h1>
        <div class="title-sub">Five Floating Sanctuaries • One-Hour Co-op Campaign • Direct Online P2P</div>
      </div>

      <div class="glass-card">
        <div class="btn-row">
          <button class="btn btn-ember" id="btn-host">Host Online Co-op</button>
          <button class="btn btn-tide" id="btn-solo">${t?`Resume (${i})`:"Play with AI Spirit"}</button>
        </div>

        <div class="join-bar">
          <input class="code-input" id="join-code" maxlength="8" placeholder="ROOM CODE" autocomplete="off" />
          <button class="btn btn-harmonic" style="flex:0 0 155px;" id="btn-join">Join Brother</button>
        </div>

        <div class="divider"></div>

        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
          <span style="font-size:12.5px;color:var(--text-muted);">
            Play across the country with zero setup, or start now and let your brother drop in anytime.
          </span>
          <button class="btn" style="flex:0 0 auto;min-width:0;padding:7px 12px;font-size:12px;" id="btn-chapters">
            ${this.showChapters?"Hide Chapters":"Chapter Select"}
          </button>
        </div>

        ${this.showChapters?this.buildChaptersHtml():""}
      </div>
    `,this.hudOverlay.appendChild(e),e.querySelector("#btn-host")?.addEventListener("click",()=>this.actions.onHost()),e.querySelector("#btn-solo")?.addEventListener("click",()=>this.actions.onPlaySolo(this.localRole,t?this.savedZone:0));const s=e.querySelector("#join-code");e.querySelector("#btn-join")?.addEventListener("click",()=>{const r=s.value.trim().toUpperCase();r.length>=3&&this.actions.onJoin(r)}),s?.addEventListener("keydown",r=>{if(r.key==="Enter"){const a=s.value.trim().toUpperCase();a.length>=3&&this.actions.onJoin(a)}}),e.querySelector("#btn-chapters")?.addEventListener("click",()=>{this.showChapters=!this.showChapters,this.renderScreen()}),e.querySelectorAll("[data-zone]").forEach(r=>{r.addEventListener("click",()=>{const a=Number(r.dataset.zone);this.actions.onPlaySolo(this.localRole,a)})})}buildChaptersHtml(){return`<div class="chapter-grid">${ri.map(t=>`
      <button class="chapter-btn" data-zone="${t.index}">
        <div style="color:var(--gold);font-size:10px;letter-spacing:0.1em;">ACT ${t.act} • ${t.zoneInAct}/3</div>
        <div style="font-weight:700;margin-top:2px;">${t.name}</div>
      </button>
    `).join("")}</div>`}renderLobbyScreen(){const e=document.createElement("div");e.className="screen-overlay centered";const t=this.netRole==="host",i=this.localRole==="ember"?"tide":"ember";e.innerHTML=`
      <div class="glass-card wide">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;">
          <div>
            <div class="hud-act">${t?"Hosting Online Co-op Room":"Joining Online Co-op Room"}</div>
            <div style="font-family:var(--serif);font-size:24px;font-weight:700;">Twin Spirits Lobby</div>
          </div>
          <div class="status-pill">
            <span class="dot ${this.netConnected?"online":""}"></span>
            <span>${this.netStatus}</span>
          </div>
        </div>

        <div class="room-code-display">${this.roomCode||"------"}</div>

        <div class="btn-row" style="margin-bottom:14px;">
          <button class="btn" id="btn-copy">Copy Room Code &amp; Link</button>
          <button class="btn" id="btn-back">Leave Room</button>
        </div>

        <div style="font-size:12.5px;color:var(--text-muted);margin-bottom:6px;">
          Choose your Spirit (${t?"click to swap roles":"Host sets roles"}):
        </div>

        <div class="role-grid">
          <div class="role-card ${this.localRole==="ember"?"active-ember":""}" id="pick-ember">
            <div class="role-title" style="color:var(--ember);">🔥 EMBER — Forge Spirit</div>
            <div class="role-desc">
              <strong>LMB:</strong> Solar Bolts / Hold for Solar Beam<br/>
              <strong>RMB:</strong> Pyre Slam (detonates Steam &amp; 3x Crystal Shatter)<br/>
              <strong>World:</strong> Lights Braziers, Melts Ice Seals, Stokes Furnace
            </div>
            <div style="margin-top:8px;font-size:11.5px;color:var(--gold);">
              ${this.localRole==="ember"?"★ YOU":this.netConnected?"★ BROTHER":"AI Spirit until Brother joins"}
            </div>
          </div>

          <div class="role-card ${this.localRole==="tide"?"active-tide":""}" id="pick-tide">
            <div class="role-title" style="color:var(--tide);">💧 TIDE — Sea-Glass Spirit</div>
            <div class="role-desc">
              <strong>LMB:</strong> Tidal Orbs / Hold for Hydro Stream<br/>
              <strong>RMB:</strong> Frost Prism &amp; Cryo Nova (freezes foes &amp; bends Solar Beams)<br/>
              <strong>World:</strong> Quenches Lava into Obsidian, Freezes Waterfalls, Locks Gears
            </div>
            <div style="margin-top:8px;font-size:11.5px;color:var(--tide);">
              ${this.localRole==="tide"?"★ YOU":this.netConnected?"★ BROTHER":"AI Spirit until Brother joins"}
            </div>
          </div>
        </div>

        <div class="divider"></div>

        ${t?`
          <div class="btn-row">
            <button class="btn btn-harmonic" id="btn-launch">
              ${this.netConnected?"Launch Co-op Odyssey Together!":"Launch Now (Brother Can Drop In Anytime)"}
            </button>
            ${this.savedZone>0?`<button class="btn" id="btn-resume-coop">Resume ${ri[this.savedZone].name}</button>`:""}
          </div>
          `:`
          <div style="text-align:center;font-size:14px;color:var(--gold);padding:8px 0;">
            ${this.netConnected?`Connected as ${this.localRole.toUpperCase()}! Waiting for your brother (${i.toUpperCase()}) to start…`:"Connecting across the Sundial Isles… make sure your brother has the room open."}
          </div>
          `}
      </div>
    `,this.hudOverlay.appendChild(e),e.querySelector("#btn-copy")?.addEventListener("click",()=>this.actions.onCopyInvite()),e.querySelector("#btn-back")?.addEventListener("click",()=>this.actions.onBackToMenu()),e.querySelector("#btn-launch")?.addEventListener("click",()=>this.actions.onStartHosted(0)),e.querySelector("#btn-resume-coop")?.addEventListener("click",()=>this.actions.onStartHosted(this.savedZone)),t&&(e.querySelector("#pick-ember")?.addEventListener("click",()=>this.actions.onSelectRole("ember")),e.querySelector("#pick-tide")?.addEventListener("click",()=>this.actions.onSelectRole("tide")))}renderShrineScreen(){const e=Gm.filter(i=>i.tier===this.shrineTier),t=document.createElement("div");t.className="screen-overlay centered",t.innerHTML=`
      <div class="glass-card wide" style="text-align:center;">
        <div class="title-eyebrow">Hearth Shrine Blessing • Act ${this.shrineTier} Complete</div>
        <h2 style="font-family:var(--serif);font-size:30px;margin:4px 0 8px;color:var(--gold);">
          Choose a Harmonic Blessing
        </h2>
        <div style="font-size:14px;color:var(--text-muted);">
          This blessing empowers <strong>both Ember and Tide</strong> for the remainder of the expedition.
        </div>
        <div class="upgrade-grid">
          ${e.map(i=>`
            <button class="upgrade-card" data-upg="${i.id}">
              <div style="font-size:11px;text-transform:uppercase;letter-spacing:0.16em;color:${i.accent==="ember"?"var(--ember)":i.accent==="tide"?"var(--tide)":"var(--gold)"};">${i.subtitle}</div>
              <div style="font-family:var(--serif);font-size:22px;font-weight:700;margin:6px 0 8px;color:#fff;">${i.name}</div>
              <div style="font-size:13.5px;color:var(--text-muted);line-height:1.5;">${i.description}</div>
            </button>
          `).join("")}
        </div>
      </div>
    `,this.hudOverlay.appendChild(t),t.querySelectorAll("[data-upg]").forEach(i=>{i.addEventListener("click",()=>this.actions.onPickUpgrade(i.dataset.upg))})}renderVictoryScreen(){const e=this.lastStats,t=Math.floor((e?.elapsedSec??0)/60),i=Math.floor((e?.elapsedSec??0)%60),s=`${t}m ${String(i).padStart(2,"0")}s`,r=(e?.steamBlasts??0)>=8?"Master Steam Alchemist":(e?.crystalShatters??0)>=4?"Forge Shatterer":"Keeper of the Sun Flame",a=(e?.projectilesDeflected??0)>=3?"Aurora Volley Champion":(e?.obsidiansQuenched??0)>=3?"Obsidian Architect":"Weaver of Starlight Tides",o=document.createElement("div");o.className="screen-overlay centered",o.innerHTML=`
      <div class="glass-card wide" style="text-align:center;">
        <div class="title-eyebrow">The Great Sundial Beacon Is Lit</div>
        <h1 class="title-logo" style="font-size:clamp(34px,5vw,56px);">DAWN RESTORED</h1>
        <div style="font-size:14.5px;color:var(--text-muted);margin-top:6px;">
          Fire and Sea flow in harmony across all five Sundial Isles.
        </div>

        <div class="stats-grid">
          <div class="stat-tile"><div class="stat-val">${s}</div><div class="stat-lbl">Completion Time</div></div>
          <div class="stat-tile"><div class="stat-val">${e?.relicsFound.length??0} / 10</div><div class="stat-lbl">Relics Found</div></div>
          <div class="stat-tile"><div class="stat-val">${e?.steamBlasts??0}</div><div class="stat-lbl">Steam Blasts</div></div>
          <div class="stat-tile"><div class="stat-val">${e?.crystalShatters??0}</div><div class="stat-lbl">Crystal Shatters</div></div>
          <div class="stat-tile"><div class="stat-val">${e?.projectilesDeflected??0}</div><div class="stat-lbl">Aurora Deflects</div></div>
          <div class="stat-tile"><div class="stat-val">${e?.brotherRevives??0}</div><div class="stat-lbl">Brother Rescues</div></div>
        </div>

        <div class="role-grid" style="text-align:left;">
          <div class="role-card active-ember">
            <div style="font-size:11px;letter-spacing:0.14em;color:var(--gold);">EMBER HONOR</div>
            <div class="role-title" style="color:var(--ember);">${r}</div>
          </div>
          <div class="role-card active-tide">
            <div style="font-size:11px;letter-spacing:0.14em;color:var(--gold);">TIDE HONOR</div>
            <div class="role-title" style="color:var(--tide);">${a}</div>
          </div>
        </div>

        <div class="btn-row" style="margin-top:14px;">
          <button class="btn btn-harmonic" id="btn-victory-menu">Return to Title &amp; Chapter Select</button>
        </div>
      </div>
    `,this.hudOverlay.appendChild(o),o.querySelector("#btn-victory-menu")?.addEventListener("click",()=>this.actions.onBackToMenu())}renderPauseModal(){if(this.modalLayer.innerHTML="",!this.paused||this.mode!=="playing")return;const e=document.createElement("div");e.className="screen-overlay centered",e.innerHTML=`
      <div class="glass-card wide">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <div>
            <div class="hud-act">Expedition Paused</div>
            <div style="font-family:var(--serif);font-size:24px;font-weight:700;">Controls &amp; Settings</div>
          </div>
          <button class="btn btn-harmonic" style="flex:0 0 130px;" id="p-resume">Resume</button>
        </div>

        <div class="combo-cheat">
          <div><strong>STEAM BLAST:</strong> Tide wets foes/puddle -> Ember hits with Fire (spawns launch Geyser!)</div>
          <div><strong>CRYSTAL SHATTER 3x:</strong> Tide freezes wet foes (RMB) -> Ember smashes with Fire!</div>
          <div><strong>PRISM BEAM:</strong> Tide places Frost Prism (RMB) -> Ember holds LMB Solar Beam into it!</div>
          <div><strong>AURORA DEFLECT (E):</strong> Hold E near your brother to bounce glowing boss orbs back!</div>
          <div><strong>OBSIDIAN QUENCH:</strong> Tide holds LMB Hydro Stream on lava to forge solid Obsidian bridges!</div>
          <div><strong>BROTHER RESCUE:</strong> Walk close or hold E to winch &amp; revive your downed brother!</div>
        </div>

        <div class="divider"></div>

        <div class="btn-row" style="margin-bottom:10px;">
          <button class="btn" id="p-qual">Graphics: ${this.quality.toUpperCase()}</button>
          <button class="btn" id="p-mute">Audio: ${this.muted?"MUTED":"ON"}</button>
          <button class="btn" id="p-swap">Swap Role (Ember ↔ Tide)</button>
        </div>

        <div class="btn-row">
          ${this.roomCode?`<button class="btn" id="p-copy">Copy Room Code (${this.roomCode})</button>`:""}
          <button class="btn" id="p-restart">Restart Current Zone</button>
          <button class="btn" id="p-menu">Title Screen</button>
        </div>
      </div>
    `,this.modalLayer.appendChild(e),e.querySelector("#p-resume")?.addEventListener("click",()=>this.actions.onTogglePause()),e.querySelector("#p-qual")?.addEventListener("click",()=>{const t=this.quality==="ultra"?"high":this.quality==="high"?"balanced":"ultra";this.actions.onSetQuality(t),this.renderPauseModal()}),e.querySelector("#p-mute")?.addEventListener("click",()=>{this.actions.onToggleMute(),this.renderPauseModal()}),e.querySelector("#p-swap")?.addEventListener("click",()=>{this.actions.onSelectRole(this.localRole==="ember"?"tide":"ember"),this.renderPauseModal()}),e.querySelector("#p-copy")?.addEventListener("click",()=>this.actions.onCopyInvite()),e.querySelector("#p-restart")?.addEventListener("click",()=>{this.actions.onRestartZone(),this.actions.onTogglePause()}),e.querySelector("#p-menu")?.addEventListener("click",()=>this.actions.onBackToMenu())}lastStats=null;projVec=new I;updateLiveHud(e,t,i,s){if(this.lastStats=t.stats,this.mode!=="playing")return;this.bannerTimer>0&&(this.bannerTimer=Math.max(0,this.bannerTimer-e)),this.comboTimer>0&&(this.comboTimer=Math.max(0,this.comboTimer-e));const r=t.getPlayer(this.localRole),a=t.getPartner(this.localRole);this.elAct.textContent=`${t.zone.actName} • Zone ${t.zone.index+1}/15`,this.elZone.textContent=t.zone.name,this.elObj.textContent=t.zone.objective,this.elRelics.textContent=`✦ ${t.stats.relicsFound.length}/10`;const o=this.netConnected?`<span class="dot online"></span> Co-op ${this.pingMs>0?`${this.pingMs}ms`:"Live"}`:this.roomCode?`<span class="dot"></span> Room ${this.roomCode}`:'<span class="dot"></span> AI Partner';if(this.elNet.innerHTML!==o&&(this.elNet.innerHTML=o),t.boss&&!t.boss.defeated&&t.bossTriggered){const f=t.boss.kind==="twin_wardens"?Math.max(0,t.boss.hp)+Math.max(0,t.boss.twinHp??0):Math.max(0,t.boss.hp),b=t.boss.kind==="twin_wardens"?t.boss.maxHp+(t.boss.twinMaxHp??0):t.boss.maxHp,S=Math.max(0,Math.min(100,f/Math.max(1,b)*100)),v=t.boss.shieldMaxHp>0&&t.boss.shieldType!=="none"?Math.max(0,Math.min(100,t.boss.shieldHp/t.boss.shieldMaxHp*100)):0,C=v>0?t.boss.shieldType==="solar"?" • Solar Ward (Tide Breaks!)":t.boss.shieldType==="lunar"?" • Lunar Ward (Ember Breaks!)":t.boss.shieldType==="mirror"?" • Mirror Ward (Refract Prism Beam!)":" • Bronze Ward (Ring Bells or Steam Blast!)":"";this.elBossWrap.style.display="block",this.elBossName.textContent=t.boss.name,this.elBossSub.textContent=`Phase ${t.boss.phase}/${t.boss.maxPhases}${C}`,this.elBossHp.style.width=`${S.toFixed(1)}%`,this.elBossShieldWrap.style.display=v>0?"block":"none",this.elBossShield.style.width=`${v.toFixed(1)}%`}else this.elBossWrap.style.display="none";this.bannerTimer>0?(this.elBannerWrap.style.display="block",this.elBannerTitle.textContent=this.bannerTitle,this.elBannerSub.textContent=this.bannerSub):this.elBannerWrap.style.display="none",this.comboTimer>0?(this.elComboToast.style.display="block",this.elComboToast.style.color=this.comboColor,this.elComboToast.textContent=this.comboText):this.elComboToast.style.display="none";const l=Math.max(0,Math.min(100,t.ember.hp/t.ember.maxHp*100)),c=Math.max(0,Math.min(100,t.tide.hp/t.tide.maxHp*100));this.elEmberLabel.textContent=`🔥 EMBER ${this.localRole==="ember"?"(YOU)":t.ember.isAI?"(AI)":"(BRO)"}`,this.elEmberHpText.textContent=t.ember.downed?"DOWNED":`${Math.ceil(t.ember.hp)}/${t.ember.maxHp}`,this.elEmberHpBar.style.width=`${l.toFixed(0)}%`,this.elEmberEnBar.style.width=`${t.ember.energy.toFixed(0)}%`,this.elTideLabel.textContent=`💧 TIDE ${this.localRole==="tide"?"(YOU)":t.tide.isAI?"(AI)":"(BRO)"}`,this.elTideHpText.textContent=t.tide.downed?"DOWNED":`${Math.ceil(t.tide.hp)}/${t.tide.maxHp}`,this.elTideHpBar.style.width=`${c.toFixed(0)}%`,this.elTideEnBar.style.width=`${t.tide.energy.toFixed(0)}%`;const u=s?["RT","LT","A","RB","Y"]:["LMB","RMB","SPACE","E","Q"],h=[this.localRole==="ember"?"Solar Beam":"Hydro Flow",this.localRole==="ember"?"Pyre Slam":"Frost Prism","Dash","Aurora","Ping"],d=[0,r.skillCd,r.dashCd,0,0];for(let f=0;f<5;f++)this.elSlotKeys[f].textContent=u[f],this.elSlotNames[f].textContent=h[f],d[f]>.05?(this.elSlotCds[f].style.display="flex",this.elSlotCds[f].textContent=d[f].toFixed(1),this.elSlots[f].classList.remove("ready")):(this.elSlotCds[f].style.display="none",this.elSlots[f].classList.add("ready"));this.elSlots[3].style.borderColor=t.bondActive?"#ffe08a":"",this.elSlots[3].style.background=t.bondActive?"rgba(255,210,120,0.22)":"";let p="";const x=window.innerWidth,g=window.innerHeight;for(const f of t.callouts){if(this.projVec.set(f.x,f.y,f.z).project(i),this.projVec.z>1)continue;const b=(this.projVec.x*.5+.5)*x,S=(-this.projVec.y*.5+.5)*g,v=Math.min(1,f.life/.45);p+=`<div class="world-callout ${f.big?"big":""}" style="left:${b.toFixed(0)}px;top:${S.toFixed(0)}px;color:${f.color};opacity:${v.toFixed(2)};">${f.text}</div>`}for(const f of t.pings){if(this.projVec.set(f.x,f.y+2.2,f.z).project(i),this.projVec.z>1)continue;const b=(this.projVec.x*.5+.5)*x,S=(-this.projVec.y*.5+.5)*g,v=f.role==="ember"?"#ff9a3c":"#45f5ee";p+=`<div class="world-callout big" style="left:${b.toFixed(0)}px;top:${S.toFixed(0)}px;color:${v};">✦ ${f.label}</div>`}if(this.projVec.set(a.x,a.y+1.5,a.z).project(i),this.projVec.z>1||this.projVec.x<-.92||this.projVec.x>.92||this.projVec.y<-.88||this.projVec.y>.88){const f=Math.max(66,Math.min(x-66,(this.projVec.x*.5+.5)*x)),b=Math.max(76,Math.min(g-96,(-this.projVec.y*.5+.5)*g)),S=a.role==="ember"?"#ff9a3c":"#45f5ee";p+=`<div class="brother-compass" style="left:${f.toFixed(0)}px;top:${b.toFixed(0)}px;border-color:${S};color:${S};">${a.downed?"⚠ RESCUE ":"➤ "}${a.role.toUpperCase()}</div>`}this.hudCallouts.innerHTML=p}}const Ul="ember_and_tide_save_v1";function d0(){try{const n=localStorage.getItem(Ul);return n?JSON.parse(n):null}catch{return null}}function ys(n,e){try{const t={highestZone:Math.max(e,n.zoneIndex),currentZone:n.zoneIndex,upgrades:{...n.upgrades},stats:{...n.stats,relicsFound:[...n.stats.relicsFound]},updatedAt:Date.now()};localStorage.setItem(Ul,JSON.stringify(t))}catch{}}class u0{renderer;particles;input;sound;sim;net;hud;mode="menu";localRole="ember";highestZone=0;remoteInput=null;lastSnapSent=0;lastInputSent=0;lastFireworkTime=0;builtZone=null;emberRig=Oo("ember");tideRig=Oo("tide");aimReticle;auroraMat=_m();auroraMesh;enemyVisuals=new Map;bossVisual=null;dynamicGroup=new nt;beamGroup=new nt;puddleGeo=new qn(1,24);puddleMat=new $e({color:3729663,transparent:!0,opacity:.56,depthWrite:!1,blending:ot});geyserGeo=new Ue(.45,1.05,5.2,16,1,!0);geyserMat=new $e({color:10942975,transparent:!0,opacity:.42,side:it,depthWrite:!1,blending:ot});prismGeo=new pt(.82,0);fireRingGeo=new Ii(.75,1,28);projGeo=new Tt(1,12,10);beamGeo=new Ue(1,1,1,10,1,!0);pingGeo=new Ue(.12,.48,8,10,1,!0);constructor(){const e=document.getElementById("game-canvas"),t=document.getElementById("ui-layer");this.puddleGeo.rotateX(-Math.PI/2),this.fireRingGeo.rotateX(-Math.PI/2),this.beamGeo.rotateX(Math.PI/2),this.renderer=new ym(e),this.particles=new Mm(this.renderer.scene),this.input=new bm(e),this.sound=new c0,this.sim=new jm,this.renderer.scene.add(this.emberRig.root,this.tideRig.root,this.dynamicGroup,this.beamGroup),this.aimReticle=Go(this.localRole),this.renderer.scene.add(this.aimReticle);const i=new Gt(1,.95,16,1);this.auroraMesh=new k(i,this.auroraMat),this.auroraMesh.visible=!1,this.renderer.scene.add(this.auroraMesh);const s=d0();s&&(this.highestZone=s.highestZone,this.sim.upgrades={...As(),...s.upgrades},this.sim.stats={...Cs(),...s.stats}),this.net=new o0({onStatus:(l,c)=>{this.hud.netStatus=l,this.hud.netConnected=c,this.hud.refreshLobby(),c&&(this.net.send({t:"hello",name:this.localRole,role:this.localRole}),this.net.role==="host"&&this.mode==="playing"&&(this.net.send({t:"start",hostRole:this.localRole,zoneIndex:this.sim.zoneIndex}),this.hud.showBanner("BROTHER DROPPED IN!","Live online co-op active!",2.6)))},onPacket:l=>this.handleNetPacket(l),onPeerLost:()=>{this.hud.netConnected=!1,this.hud.netStatus="Brother disconnected — AI Spirit assisting!",this.hud.refreshLobby(),this.mode==="playing"&&this.hud.showBanner("AI SPIRIT ASSISTING","Your brother can rejoin anytime with the Room Code.",3)}}),this.hud=new h0(t,{onHost:()=>this.hostCoop(),onJoin:l=>this.joinCoop(l),onPlaySolo:(l,c)=>this.startSolo(l,c),onStartHosted:l=>this.startHostedGame(l),onSelectRole:l=>this.selectLocalRole(l),onCopyInvite:()=>this.copyInvite(),onBackToMenu:()=>this.returnToMenu(),onPickUpgrade:l=>this.pickUpgrade(l),onSetQuality:l=>{this.renderer.setQuality(l),this.hud.quality=l},onToggleMute:()=>{this.sound.muted=!this.sound.muted,this.sound.applyVolumes(),this.hud.muted=this.sound.muted},onRestartZone:()=>{this.sim.loadZone(this.sim.zoneIndex),this.syncZoneScene()},onTogglePause:()=>this.togglePause(),onJumpZone:l=>{this.sim.loadZone(l),this.syncZoneScene()}}),this.hud.highestZone=this.highestZone,this.hud.savedZone=s?.currentZone??0;const r=()=>this.sound.unlock();window.addEventListener("pointerdown",r,{once:!0}),window.addEventListener("keydown",r,{once:!0}),window.addEventListener("keydown",l=>{l.code==="Escape"&&this.mode==="playing"&&this.togglePause()}),this.syncZoneScene();const o=new URLSearchParams(window.location.search).get("room");o&&o.length>=3&&this.joinCoop(o),window.__EMBER_TIDE__={getState:()=>({mode:this.mode,zoneIndex:this.sim.zoneIndex,zoneName:this.sim.zone.name,localRole:this.localRole,netRole:this.net.role,netConnected:this.net.connected,roomCode:this.net.roomCode,ember:{x:this.sim.ember.x,y:this.sim.ember.y,z:this.sim.ember.z,hp:this.sim.ember.hp},tide:{x:this.sim.tide.x,y:this.sim.tide.y,z:this.sim.tide.z,hp:this.sim.tide.hp},enemies:this.sim.enemies.length,boss:this.sim.boss?{name:this.sim.boss.name,hp:this.sim.boss.hp,phase:this.sim.boss.phase}:null,stats:this.sim.stats}),jumpZone:l=>{this.sim.loadZone(l),this.syncZoneScene(),this.mode!=="playing"&&(this.mode="playing",this.hud.setMode("playing"),this.input.enabled=!0)},triggerSteamPreview:()=>{this.sim.triggerSteamDetonation(this.sim.ember.x,this.sim.ember.y,this.sim.ember.z-2.5,!0)}},this.startLoop()}hostCoop(){this.sound.unlock();const e=this.net.host();this.hud.netRole="host",this.hud.roomCode=e,this.hud.localRole=this.localRole,this.mode="lobby",this.hud.setMode("lobby")}joinCoop(e){this.sound.unlock(),this.net.join(e),this.localRole="tide",this.rebuildReticle(),this.hud.netRole="guest",this.hud.roomCode=this.net.roomCode,this.hud.localRole=this.localRole,this.mode="lobby",this.hud.setMode("lobby")}selectLocalRole(e){this.localRole=e,this.hud.localRole=e,this.rebuildReticle(),this.net.role==="host"&&this.net.connected&&this.net.send({t:"role_swap",hostRole:e}),this.hud.refreshLobby()}rebuildReticle(){this.renderer.scene.remove(this.aimReticle),this.aimReticle=Go(this.localRole),this.renderer.scene.add(this.aimReticle)}copyInvite(){const t=/^https?:/.test(window.location.protocol)?`${window.location.origin}${window.location.pathname}?room=${this.net.roomCode}`:`Room Code: ${this.net.roomCode}`;navigator.clipboard?.writeText(t).catch(()=>{}),this.hud.netStatus=`Copied! Share "${this.net.roomCode}" with your brother`,this.hud.refreshLobby()}startSolo(e,t){this.sound.unlock(),this.net.disconnect(),this.localRole=e,this.rebuildReticle(),this.hud.netRole="offline",this.hud.roomCode="",this.hud.netConnected=!1,this.hud.localRole=e,t===0&&(this.sim.upgrades=As(),this.sim.stats=Cs()),this.sim.loadZone(t),this.syncZoneScene(),this.mode="playing",this.input.enabled=!0,this.hud.setMode("playing"),this.hud.showBanner(this.sim.zone.actName,this.sim.zone.name,3.4)}startHostedGame(e){this.sound.unlock(),e===0&&(this.sim.upgrades=As(),this.sim.stats=Cs()),this.sim.loadZone(e),this.syncZoneScene(),this.mode="playing",this.input.enabled=!0,this.hud.setMode("playing"),this.hud.showBanner(this.sim.zone.actName,this.sim.zone.name,3.4),this.net.connected&&this.net.send({t:"start",hostRole:this.localRole,zoneIndex:e})}returnToMenu(){this.net.disconnect(),this.mode="menu",this.input.enabled=!1,this.hud.netRole="offline",this.hud.netConnected=!1,this.hud.roomCode="",this.sim.loadZone(0),this.syncZoneScene(),this.hud.setMode("menu")}togglePause(){const e=!this.hud.isPaused();this.hud.setPaused(e),this.input.enabled=!e}pickUpgrade(e){this.sim.unlockUpgrade(e),this.sound.playSfx("relic"),this.net.role==="host"&&this.net.connected?this.net.send({t:"upgrade",id:e}):this.net.role==="guest"&&this.net.connected&&this.net.send({t:"upgrade",id:e});const t=Math.min(ri.length-1,this.sim.zoneIndex+1);this.sim.loadZone(t),this.syncZoneScene(),ys(this.sim,this.highestZone),this.mode="playing",this.input.enabled=!0,this.hud.setMode("playing"),this.hud.showBanner(this.sim.zone.actName,this.sim.zone.name,3.6)}handleNetPacket(e){if(e.t==="role_swap")this.net.role==="guest"&&(this.localRole=e.hostRole==="ember"?"tide":"ember",this.hud.localRole=this.localRole,this.rebuildReticle(),this.hud.refreshLobby());else if(e.t==="start")this.localRole=e.hostRole==="ember"?"tide":"ember",this.hud.localRole=this.localRole,this.rebuildReticle(),this.sim.loadZone(e.zoneIndex),this.syncZoneScene(),this.mode="playing",this.input.enabled=!0,this.hud.setMode("playing"),this.hud.showBanner(this.sim.zone.actName,this.sim.zone.name,3.4);else if(e.t==="input")this.remoteInput=e.inp;else if(e.t==="snap"&&this.net.role==="guest"){const t=this.sim.zoneIndex;this.sim.importSnapshot(e.snap,this.localRole),this.sim.zoneIndex!==t&&(this.syncZoneScene(),this.hud.showBanner(this.sim.zone.actName,this.sim.zone.name,3.4))}else if(e.t==="events")for(const t of e.events)this.processEvent(t);else if(e.t==="upgrade"&&this.mode==="shrine"){this.sim.unlockUpgrade(e.id);const t=Math.min(ri.length-1,this.sim.zoneIndex+1);this.sim.loadZone(t),this.syncZoneScene(),this.mode="playing",this.input.enabled=!0,this.hud.setMode("playing")}}syncZoneScene(){const e=this.sim.zone,t=this.renderer.applyActPalette(e.act,!!e.isEpilogue);this.particles.setAmbientTheme(t.ambientParticleColor,t.ambientParticleKind),this.sound.setTheme(e.act,!!e.boss);for(const i of this.enemyVisuals.values())this.renderer.scene.remove(i.root);this.enemyVisuals.clear(),this.bossVisual&&(this.renderer.scene.remove(this.bossVisual.root),this.bossVisual=null),this.builtZone=Om(this.renderer.scene,e,this.sim.puzzles,this.builtZone),this.sim.zoneJustChanged=!1,this.highestZone=Math.max(this.highestZone,e.index),this.hud.highestZone=this.highestZone,this.hud.savedZone=e.index}processEvent(e){const t=e.x??0,i=e.y??0,s=e.z??0;if(e.type==="sfx"&&e.kind)this.sound.playSfx(e.kind);else if(e.type==="combo"&&e.text)this.hud.showComboToast(e.text,e.color??"#ffe08a");else if(e.type==="banner"||e.type==="boss_phase")this.hud.showBanner(e.text??"",e.subtext??"",3.3),e.type==="boss_phase"&&this.renderer.addShake(.65);else if(e.type==="relic")this.particles.fireworks(t,i+1,s),this.hud.showBanner(e.text??"Relic Found!",e.subtext??"",2.8);else if(e.type==="vfx")if(e.kind==="steam_blast")this.particles.steamBlast(t,i,s),this.renderer.addShake(.6);else if(e.kind==="crystal_shatter")this.particles.crystalShatter(t,i,s),this.renderer.addShake(.75);else if(e.kind==="obsidian_quench")this.particles.obsidianQuench(t,i,s);else if(e.kind==="pyre_slam")this.particles.burst(t,i+.4,s,32,16751931,16731164,10,4.5,1.15,.7,-8),this.particles.ring(t,i+.15,s,16747563,5.4,.38),this.renderer.addShake(.45);else if(e.kind==="frost_nova")this.particles.burst(t,i+.4,s,28,7075327,15269375,9,4.5,1,.75,-6),this.particles.ring(t,i+.15,s,5436159,5.6,.4);else if(e.kind==="deflect"||e.kind==="bell_ring")this.particles.burst(t,i+1,s,32,16770186,7075327,12,5,1.1,.7,-5),this.particles.ring(t,i+.4,s,16769162,7.2,.48),this.renderer.addShake(.55);else if(e.kind==="boss_slam"||e.kind==="boss_wave"||e.kind==="boss_phase")this.particles.ring(t,i+.2,s,16739133,9.5,.55),this.particles.burst(t,i+.8,s,36,16749112,5436927,12,6,1.2,.85,-8),this.renderer.addShake(.7);else if(e.kind==="boss_defeat"||e.kind==="beacon_ignite")this.particles.fireworks(t,i+2,s),this.particles.fireworks(t+3,i+3.5,s-2),this.particles.fireworks(t-3,i+3.5,s+2),this.renderer.addShake(.9);else if(e.kind==="hit_fire")this.particles.burst(t,i,s,10,16754232,16734748,6,3,.65,.4,-7);else if(e.kind==="hit_water")this.particles.burst(t,i,s,10,4584942,13106431,6,3,.65,.4,-7);else if(e.kind==="dash_ember"||e.kind==="dash_tide"){const r=e.kind==="dash_ember"?16751164:4584942;this.particles.burst(t,i,s,12,r,16777215,4.5,2.2,.7,.42,-2)}else e.kind==="enemy_death"||e.kind==="gate_open"||e.kind==="revive"||e.kind==="prism_unlock"?(this.particles.burst(t,i,s,24,16769162,6288895,8.5,5.5,.95,.7,-6),this.particles.ring(t,i,s,16769162,4.5,.42)):this.particles.burst(t,i,s,14,10090751,16777215,5,4,.75,.5,-5);else if(e.type==="zone_complete"&&typeof e.value=="number"){if(this.net.role!=="guest"){const r=Math.min(ri.length-1,e.value);this.sim.loadZone(r),this.syncZoneScene(),ys(this.sim,this.highestZone),this.hud.showBanner(this.sim.zone.actName,this.sim.zone.name,3.6)}}else e.type==="shrine_open"&&typeof e.value=="number"?(ys(this.sim,this.highestZone),this.mode="shrine",this.input.enabled=!1,this.hud.setMode("shrine",e.value)):e.type==="victory"&&(ys(this.sim,ri.length-1),setTimeout(()=>{this.mode="victory",this.input.enabled=!1,this.hud.setMode("victory")},2800))}renderDynamicWorldObjects(e){for(;this.dynamicGroup.children.length>0;)this.dynamicGroup.remove(this.dynamicGroup.children[0]);for(;this.beamGroup.children.length>0;)this.beamGroup.remove(this.beamGroup.children[0]);for(const i of this.sim.puddles){const s=new k(this.puddleGeo,this.puddleMat);s.position.set(i.x,i.y+.07,i.z);const r=i.radius*(.94+Math.sin(e*4+i.id)*.06);s.scale.setScalar(r),this.dynamicGroup.add(s)}for(const i of this.sim.geysers){const s=new k(this.geyserGeo,this.geyserMat);s.position.set(i.x,i.y+2.6,i.z),s.rotation.y=e*4.5+i.id,s.scale.set(i.radius*.65,1+Math.sin(e*8)*.12,i.radius*.65),this.dynamicGroup.add(s),Math.random()<.45&&this.particles.spawn({x:i.x+(Math.random()-.5)*i.radius,y:i.y+.3,z:i.z+(Math.random()-.5)*i.radius,vy:7+Math.random()*4,life:.65,sizeStart:1,sizeEnd:.2,color:12778495})}for(const i of this.sim.prisms){const s=new de({color:i.lit?16770186:8321023,emissive:i.lit?16757575:3991807,emissiveIntensity:i.lit?2.8:1.7,roughness:.1}),r=new k(this.prismGeo,s);r.position.set(i.x,i.y+1.4+Math.sin(e*3+i.id)*.16,i.z),r.rotation.y=Math.atan2(i.dirX,i.dirZ),this.dynamicGroup.add(r)}for(const i of this.sim.fireRings){const s=new k(this.fireRingGeo,new $e({color:16744996,transparent:!0,opacity:.68,side:it,depthWrite:!1,blending:ot}));s.position.set(i.x,i.y+.1,i.z),s.scale.setScalar(i.radius),this.dynamicGroup.add(s)}for(const i of this.sim.projectiles){const s=i.deflected?16770186:i.element==="fire"||i.element==="solar"?16749102:i.element==="water"?4584942:i.element==="frost"?10942463:i.element==="lunar"?9140991:16736905,r=new $e({color:s}),a=new k(this.projGeo,r);if(a.position.set(i.x,i.y,i.z),a.scale.setScalar(i.radius),this.dynamicGroup.add(a),i.deflectable&&!i.deflected){const o=new k(this.fireRingGeo,new $e({color:16770186,transparent:!0,opacity:.85,side:it,depthWrite:!1,blending:ot}));o.position.set(i.x,i.y,i.z),o.scale.setScalar(i.radius*1.9),this.dynamicGroup.add(o)}}for(const i of this.sim.beams){const s=i.x2-i.x1,r=i.y2-i.y1,a=i.z2-i.z1,o=Math.max(.1,Math.hypot(s,r,a)),l=i.color==="prismatic"?8321023:i.color==="hydro"?3989759:i.color==="solar"?16757570:16732754,c=new $e({color:l,transparent:!0,opacity:.85,depthWrite:!1,blending:ot}),u=new k(this.beamGeo,c);u.position.set((i.x1+i.x2)*.5,(i.y1+i.y2)*.5,(i.z1+i.z2)*.5),u.lookAt(i.x2,i.y2,i.z2),u.scale.set(i.width,i.width,o),this.beamGroup.add(u)}for(const i of this.sim.pings){const s=i.role==="ember"?16751164:4584942,r=new k(this.pingGeo,new $e({color:s,transparent:!0,opacity:Math.min(.55,i.life*.25),depthWrite:!1,side:it,blending:ot}));r.position.set(i.x,i.y+4,i.z),this.dynamicGroup.add(r)}if(this.sim.bondActive&&!this.sim.ember.downed&&!this.sim.tide.downed){const i=this.sim.ember.x,s=this.sim.ember.y+1.2,r=this.sim.ember.z,a=this.sim.tide.x,o=this.sim.tide.y+1.2,l=this.sim.tide.z,c=Math.max(.2,Math.hypot(a-i,o-s,l-r));this.auroraMesh.visible=!0,this.auroraMesh.position.set((i+a)*.5,(s+o)*.5,(r+l)*.5),this.auroraMesh.rotation.set(-Math.PI/2,0,-Math.atan2(l-r,a-i)),this.auroraMesh.scale.set(c,1.35,1),this.auroraMat.uniforms.uTime.value=e,this.auroraMat.uniforms.uOvercharged.value=this.sim.upgrades.auroraOvercharge?1:0}else this.auroraMesh.visible=!1;const t=new Set;for(const i of this.sim.enemies){t.add(i.id);let s=this.enemyVisuals.get(i.id);s||(s=zm(i),this.enemyVisuals.set(i.id,s),this.renderer.scene.add(s.root)),Im(s,i,e,this.renderer.camera)}for(const[i,s]of this.enemyVisuals)t.has(i)||(this.renderer.scene.remove(s.root),this.enemyVisuals.delete(i));this.sim.boss?((!this.bossVisual||this.bossVisual.id!==this.sim.boss.id)&&(this.bossVisual&&this.renderer.scene.remove(this.bossVisual.root),this.bossVisual=Dm(this.sim.boss),this.renderer.scene.add(this.bossVisual.root)),Lm(this.bossVisual,this.sim.boss,e)):this.bossVisual&&(this.renderer.scene.remove(this.bossVisual.root),this.bossVisual=null)}startLoop(){let e=performance.now();const t=i=>{requestAnimationFrame(t);const s=Math.min(.05,(i-e)/1e3);e=i;const r=i*.001,a=this.mode==="playing"&&!this.hud.isPaused(),o=this.sim.getPlayer(this.localRole),l=this.sim.getPartner(this.localRole);if(a){const d=this.input.sample(this.renderer.camera,o.x,o.y,o.z);if(this.aimReticle.visible=!0,this.aimReticle.position.set(d.aimX,o.y+.09,d.aimZ),this.aimReticle.rotation.y=r*1.4,this.net.role==="guest"&&this.net.connected)i-this.lastInputSent>22&&(this.lastInputSent=i,this.net.send({t:"input",inp:d})),o.x+=d.moveX*7.5*s,o.z+=d.moveZ*7.5*s,o.aimX=d.aimX,o.aimZ=d.aimZ;else{const p=this.net.role==="host"&&this.net.connected&&this.remoteInput!==null;l.isAI=!p,o.isAI=!1;const x=p?this.remoteInput:Km(this.sim,l.role),g=this.localRole==="ember"?d:x,m=this.localRole==="tide"?d:x;this.sim.step(s,g,m,!0);const f=this.sim.flushEvents();for(const b of f)this.processEvent(b);this.net.role==="host"&&this.net.connected&&(f.length>0&&this.net.send({t:"events",events:f}),i-this.lastSnapSent>38&&(this.lastSnapSent=i,this.net.send({t:"snap",snap:this.sim.exportSnapshot()})))}this.sim.beaconLit&&i-this.lastFireworkTime>700&&(this.lastFireworkTime=i,this.particles.fireworks((Math.random()-.5)*20,9+Math.random()*6,-12+(Math.random()-.5)*14))}else this.aimReticle.visible=!1,this.sim.time+=s;Ho(this.emberRig,this.sim.ember,r),Ho(this.tideRig,this.sim.tide,r),this.builtZone&&Hm(this.builtZone,this.sim.puzzles,this.sim.platforms,this.sim.waterOffsetY,this.sim.zone.waterLevel,r),this.renderDynamicWorldObjects(r);const c=this.mode!=="playing",u=this.sim.boss&&!this.sim.boss.defeated&&this.sim.bossTriggered?1:0;this.renderer.updateCameraFollow(s,o.x,o.y,o.z,l.x,l.z,o.aimX,o.aimZ,c,r,u);const h=this.renderer.getFocusPoint();this.particles.update(s,h.x,h.y,h.z,r),this.hud.pingMs=this.net.pingMs,this.hud.updateLiveHud(s,this.sim,this.renderer.camera,this.input.usingGamepad),this.renderer.render()};requestAnimationFrame(t)}}new u0;
