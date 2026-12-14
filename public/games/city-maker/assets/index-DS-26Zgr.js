(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const a of i)if(a.type==="childList")for(const o of a.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(i){const a={};return i.integrity&&(a.integrity=i.integrity),i.referrerPolicy&&(a.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?a.credentials="include":i.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(i){if(i.ep)return;i.ep=!0;const a=e(i);fetch(i.href,a)}})();/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const mr="161",oi={ROTATE:0,DOLLY:1,PAN:2},li={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Ec=0,Ir=1,wc=2,Cl=1,Rl=2,vn=3,Fn=0,Ve=1,dn=2,Un=0,Ii=1,Ur=2,Nr=3,Or=4,Tc=5,Kn=100,Ac=101,Cc=102,kr=103,Fr=104,Rc=200,Lc=201,Pc=202,Dc=203,Za=204,Ja=205,Ic=206,Uc=207,Nc=208,Oc=209,kc=210,Fc=211,zc=212,Bc=213,Gc=214,Hc=0,Vc=1,Wc=2,zs=3,jc=4,$c=5,Xc=6,qc=7,Ll=0,Yc=1,Kc=2,Nn=0,Zc=1,Jc=2,Qc=3,Pl=4,td=5,ed=6,Dl=300,Oi=301,ki=302,Qa=303,tr=304,Ys=306,er=1e3,nn=1001,nr=1002,ke=1003,zr=1004,Vi=1005,Be=1006,la=1007,Jn=1008,On=1009,nd=1010,id=1011,gr=1012,Il=1013,In=1014,xn=1015,es=1016,Ul=1017,Nl=1018,Qn=1020,sd=1021,sn=1023,ad=1024,rd=1025,ti=1026,Fi=1027,od=1028,Ol=1029,ld=1030,kl=1031,Fl=1033,ca=33776,da=33777,ha=33778,ua=33779,Br=35840,Gr=35841,Hr=35842,Vr=35843,zl=36196,Wr=37492,jr=37496,$r=37808,Xr=37809,qr=37810,Yr=37811,Kr=37812,Zr=37813,Jr=37814,Qr=37815,to=37816,eo=37817,no=37818,io=37819,so=37820,ao=37821,fa=36492,ro=36494,oo=36495,cd=36283,lo=36284,co=36285,ho=36286,Bl=3e3,ei=3001,dd=3200,hd=3201,Gl=0,ud=1,Ke="",_e="srgb",yn="srgb-linear",_r="display-p3",Ks="display-p3-linear",Bs="linear",ae="srgb",Gs="rec709",Hs="p3",ci=7680,uo=519,fd=512,pd=513,md=514,Hl=515,gd=516,_d=517,vd=518,xd=519,ir=35044,fo="300 es",sr=1035,bn=2e3,Vs=2001;class ai{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const a=i.indexOf(e);a!==-1&&i.splice(a,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let a=0,o=i.length;a<o;a++)i[a].call(this,t);t.target=null}}}const Ce=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ts=Math.PI/180,ar=180/Math.PI;function kn(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ce[s&255]+Ce[s>>8&255]+Ce[s>>16&255]+Ce[s>>24&255]+"-"+Ce[t&255]+Ce[t>>8&255]+"-"+Ce[t>>16&15|64]+Ce[t>>24&255]+"-"+Ce[e&63|128]+Ce[e>>8&255]+"-"+Ce[e>>16&255]+Ce[e>>24&255]+Ce[n&255]+Ce[n>>8&255]+Ce[n>>16&255]+Ce[n>>24&255]).toLowerCase()}function Fe(s,t,e){return Math.max(t,Math.min(e,s))}function bd(s,t){return(s%t+t)%t}function pa(s,t,e){return(1-e)*s+e*t}function po(s){return(s&s-1)===0&&s!==0}function rr(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function hn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function ne(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const yd={DEG2RAD:ts};class bt{constructor(t=0,e=0){bt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),a=this.x-t.x,o=this.y-t.y;return this.x=a*n-o*i+t.x,this.y=a*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Xt{constructor(t,e,n,i,a,o,r,l,c){Xt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,a,o,r,l,c)}set(t,e,n,i,a,o,r,l,c){const d=this.elements;return d[0]=t,d[1]=i,d[2]=r,d[3]=e,d[4]=a,d[5]=l,d[6]=n,d[7]=o,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,a=this.elements,o=n[0],r=n[3],l=n[6],c=n[1],d=n[4],h=n[7],p=n[2],m=n[5],g=n[8],_=i[0],f=i[3],u=i[6],y=i[1],x=i[4],M=i[7],L=i[2],T=i[5],w=i[8];return a[0]=o*_+r*y+l*L,a[3]=o*f+r*x+l*T,a[6]=o*u+r*M+l*w,a[1]=c*_+d*y+h*L,a[4]=c*f+d*x+h*T,a[7]=c*u+d*M+h*w,a[2]=p*_+m*y+g*L,a[5]=p*f+m*x+g*T,a[8]=p*u+m*M+g*w,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],a=t[3],o=t[4],r=t[5],l=t[6],c=t[7],d=t[8];return e*o*d-e*r*c-n*a*d+n*r*l+i*a*c-i*o*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],a=t[3],o=t[4],r=t[5],l=t[6],c=t[7],d=t[8],h=d*o-r*c,p=r*l-d*a,m=c*a-o*l,g=e*h+n*p+i*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=h*_,t[1]=(i*c-d*n)*_,t[2]=(r*n-i*o)*_,t[3]=p*_,t[4]=(d*e-i*l)*_,t[5]=(i*a-r*e)*_,t[6]=m*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*a)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,a,o,r){const l=Math.cos(a),c=Math.sin(a);return this.set(n*l,n*c,-n*(l*o+c*r)+o+t,-i*c,i*l,-i*(-c*o+l*r)+r+e,0,0,1),this}scale(t,e){return this.premultiply(ma.makeScale(t,e)),this}rotate(t){return this.premultiply(ma.makeRotation(-t)),this}translate(t,e){return this.premultiply(ma.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const ma=new Xt;function Vl(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Ws(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Md(){const s=Ws("canvas");return s.style.display="block",s}const mo={};function ni(s){s in mo||(mo[s]=!0,console.warn(s))}const go=new Xt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),_o=new Xt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),as={[yn]:{transfer:Bs,primaries:Gs,toReference:s=>s,fromReference:s=>s},[_e]:{transfer:ae,primaries:Gs,toReference:s=>s.convertSRGBToLinear(),fromReference:s=>s.convertLinearToSRGB()},[Ks]:{transfer:Bs,primaries:Hs,toReference:s=>s.applyMatrix3(_o),fromReference:s=>s.applyMatrix3(go)},[_r]:{transfer:ae,primaries:Hs,toReference:s=>s.convertSRGBToLinear().applyMatrix3(_o),fromReference:s=>s.applyMatrix3(go).convertLinearToSRGB()}},Sd=new Set([yn,Ks]),ie={enabled:!0,_workingColorSpace:yn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(s){if(!Sd.has(s))throw new Error(`Unsupported working color space, "${s}".`);this._workingColorSpace=s},convert:function(s,t,e){if(this.enabled===!1||t===e||!t||!e)return s;const n=as[t].toReference,i=as[e].fromReference;return i(n(s))},fromWorkingColorSpace:function(s,t){return this.convert(s,this._workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this._workingColorSpace)},getPrimaries:function(s){return as[s].primaries},getTransfer:function(s){return s===Ke?Bs:as[s].transfer}};function Ui(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ga(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let di;class Wl{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{di===void 0&&(di=Ws("canvas")),di.width=t.width,di.height=t.height;const n=di.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=di}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ws("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),a=i.data;for(let o=0;o<a.length;o++)a[o]=Ui(a[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ui(e[n]/255)*255):e[n]=Ui(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Ed=0;class jl{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ed++}),this.uuid=kn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let a;if(Array.isArray(i)){a=[];for(let o=0,r=i.length;o<r;o++)i[o].isDataTexture?a.push(_a(i[o].image)):a.push(_a(i[o]))}else a=_a(i);n.url=a}return e||(t.images[this.uuid]=n),n}}function _a(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Wl.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let wd=0;class ze extends ai{constructor(t=ze.DEFAULT_IMAGE,e=ze.DEFAULT_MAPPING,n=nn,i=nn,a=Be,o=Jn,r=sn,l=On,c=ze.DEFAULT_ANISOTROPY,d=Ke){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wd++}),this.uuid=kn(),this.name="",this.source=new jl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=c,this.format=r,this.internalFormat=null,this.type=l,this.offset=new bt(0,0),this.repeat=new bt(1,1),this.center=new bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof d=="string"?this.colorSpace=d:(ni("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=d===ei?_e:Ke),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Dl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case er:t.x=t.x-Math.floor(t.x);break;case nn:t.x=t.x<0?0:1;break;case nr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case er:t.y=t.y-Math.floor(t.y);break;case nn:t.y=t.y<0?0:1;break;case nr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return ni("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===_e?ei:Bl}set encoding(t){ni("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===ei?_e:Ke}}ze.DEFAULT_IMAGE=null;ze.DEFAULT_MAPPING=Dl;ze.DEFAULT_ANISOTROPY=1;class Ee{constructor(t=0,e=0,n=0,i=1){Ee.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,a=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*a,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*a,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*a,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*a,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,a;const l=t.elements,c=l[0],d=l[4],h=l[8],p=l[1],m=l[5],g=l[9],_=l[2],f=l[6],u=l[10];if(Math.abs(d-p)<.01&&Math.abs(h-_)<.01&&Math.abs(g-f)<.01){if(Math.abs(d+p)<.1&&Math.abs(h+_)<.1&&Math.abs(g+f)<.1&&Math.abs(c+m+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(c+1)/2,M=(m+1)/2,L=(u+1)/2,T=(d+p)/4,w=(h+_)/4,U=(g+f)/4;return x>M&&x>L?x<.01?(n=0,i=.707106781,a=.707106781):(n=Math.sqrt(x),i=T/n,a=w/n):M>L?M<.01?(n=.707106781,i=0,a=.707106781):(i=Math.sqrt(M),n=T/i,a=U/i):L<.01?(n=.707106781,i=.707106781,a=0):(a=Math.sqrt(L),n=w/a,i=U/a),this.set(n,i,a,e),this}let y=Math.sqrt((f-g)*(f-g)+(h-_)*(h-_)+(p-d)*(p-d));return Math.abs(y)<.001&&(y=1),this.x=(f-g)/y,this.y=(h-_)/y,this.z=(p-d)/y,this.w=Math.acos((c+m+u-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Td extends ai{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ee(0,0,t,e),this.scissorTest=!1,this.viewport=new Ee(0,0,t,e);const i={width:t,height:e,depth:1};n.encoding!==void 0&&(ni("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===ei?_e:Ke),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Be,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new ze(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(t,e,n=1){(this.width!==t||this.height!==e||this.depth!==n)&&(this.width=t,this.height=e,this.depth=n,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new jl(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ii extends Td{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class $l extends ze{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=ke,this.minFilter=ke,this.wrapR=nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ad extends ze{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=ke,this.minFilter=ke,this.wrapR=nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class si{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,a,o,r){let l=n[i+0],c=n[i+1],d=n[i+2],h=n[i+3];const p=a[o+0],m=a[o+1],g=a[o+2],_=a[o+3];if(r===0){t[e+0]=l,t[e+1]=c,t[e+2]=d,t[e+3]=h;return}if(r===1){t[e+0]=p,t[e+1]=m,t[e+2]=g,t[e+3]=_;return}if(h!==_||l!==p||c!==m||d!==g){let f=1-r;const u=l*p+c*m+d*g+h*_,y=u>=0?1:-1,x=1-u*u;if(x>Number.EPSILON){const L=Math.sqrt(x),T=Math.atan2(L,u*y);f=Math.sin(f*T)/L,r=Math.sin(r*T)/L}const M=r*y;if(l=l*f+p*M,c=c*f+m*M,d=d*f+g*M,h=h*f+_*M,f===1-r){const L=1/Math.sqrt(l*l+c*c+d*d+h*h);l*=L,c*=L,d*=L,h*=L}}t[e]=l,t[e+1]=c,t[e+2]=d,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,i,a,o){const r=n[i],l=n[i+1],c=n[i+2],d=n[i+3],h=a[o],p=a[o+1],m=a[o+2],g=a[o+3];return t[e]=r*g+d*h+l*m-c*p,t[e+1]=l*g+d*p+c*h-r*m,t[e+2]=c*g+d*m+r*p-l*h,t[e+3]=d*g-r*h-l*p-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,a=t._z,o=t._order,r=Math.cos,l=Math.sin,c=r(n/2),d=r(i/2),h=r(a/2),p=l(n/2),m=l(i/2),g=l(a/2);switch(o){case"XYZ":this._x=p*d*h+c*m*g,this._y=c*m*h-p*d*g,this._z=c*d*g+p*m*h,this._w=c*d*h-p*m*g;break;case"YXZ":this._x=p*d*h+c*m*g,this._y=c*m*h-p*d*g,this._z=c*d*g-p*m*h,this._w=c*d*h+p*m*g;break;case"ZXY":this._x=p*d*h-c*m*g,this._y=c*m*h+p*d*g,this._z=c*d*g+p*m*h,this._w=c*d*h-p*m*g;break;case"ZYX":this._x=p*d*h-c*m*g,this._y=c*m*h+p*d*g,this._z=c*d*g-p*m*h,this._w=c*d*h+p*m*g;break;case"YZX":this._x=p*d*h+c*m*g,this._y=c*m*h+p*d*g,this._z=c*d*g-p*m*h,this._w=c*d*h-p*m*g;break;case"XZY":this._x=p*d*h-c*m*g,this._y=c*m*h-p*d*g,this._z=c*d*g+p*m*h,this._w=c*d*h+p*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],a=e[8],o=e[1],r=e[5],l=e[9],c=e[2],d=e[6],h=e[10],p=n+r+h;if(p>0){const m=.5/Math.sqrt(p+1);this._w=.25/m,this._x=(d-l)*m,this._y=(a-c)*m,this._z=(o-i)*m}else if(n>r&&n>h){const m=2*Math.sqrt(1+n-r-h);this._w=(d-l)/m,this._x=.25*m,this._y=(i+o)/m,this._z=(a+c)/m}else if(r>h){const m=2*Math.sqrt(1+r-n-h);this._w=(a-c)/m,this._x=(i+o)/m,this._y=.25*m,this._z=(l+d)/m}else{const m=2*Math.sqrt(1+h-n-r);this._w=(o-i)/m,this._x=(a+c)/m,this._y=(l+d)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Fe(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,a=t._z,o=t._w,r=e._x,l=e._y,c=e._z,d=e._w;return this._x=n*d+o*r+i*c-a*l,this._y=i*d+o*l+a*r-n*c,this._z=a*d+o*c+n*l-i*r,this._w=o*d-n*r-i*l-a*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,a=this._z,o=this._w;let r=o*t._w+n*t._x+i*t._y+a*t._z;if(r<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,r=-r):this.copy(t),r>=1)return this._w=o,this._x=n,this._y=i,this._z=a,this;const l=1-r*r;if(l<=Number.EPSILON){const m=1-e;return this._w=m*o+e*this._w,this._x=m*n+e*this._x,this._y=m*i+e*this._y,this._z=m*a+e*this._z,this.normalize(),this}const c=Math.sqrt(l),d=Math.atan2(c,r),h=Math.sin((1-e)*d)/c,p=Math.sin(e*d)/c;return this._w=o*h+this._w*p,this._x=n*h+this._x*p,this._y=i*h+this._y*p,this._z=a*h+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=Math.random(),e=Math.sqrt(1-t),n=Math.sqrt(t),i=2*Math.PI*Math.random(),a=2*Math.PI*Math.random();return this.set(e*Math.cos(i),n*Math.sin(a),n*Math.cos(a),e*Math.sin(i))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(t=0,e=0,n=0){D.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(vo.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(vo.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,a=t.elements;return this.x=a[0]*e+a[3]*n+a[6]*i,this.y=a[1]*e+a[4]*n+a[7]*i,this.z=a[2]*e+a[5]*n+a[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,a=t.elements,o=1/(a[3]*e+a[7]*n+a[11]*i+a[15]);return this.x=(a[0]*e+a[4]*n+a[8]*i+a[12])*o,this.y=(a[1]*e+a[5]*n+a[9]*i+a[13])*o,this.z=(a[2]*e+a[6]*n+a[10]*i+a[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,a=t.x,o=t.y,r=t.z,l=t.w,c=2*(o*i-r*n),d=2*(r*e-a*i),h=2*(a*n-o*e);return this.x=e+l*c+o*h-r*d,this.y=n+l*d+r*c-a*h,this.z=i+l*h+a*d-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i,this.y=a[1]*e+a[5]*n+a[9]*i,this.z=a[2]*e+a[6]*n+a[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,a=t.z,o=e.x,r=e.y,l=e.z;return this.x=i*l-a*r,this.y=a*o-n*l,this.z=n*r-i*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return va.copy(this).projectOnVector(t),this.sub(va)}reflect(t){return this.sub(va.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,n=Math.sqrt(1-t**2);return this.x=n*Math.cos(e),this.y=n*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const va=new D,vo=new si;class Bi{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Je.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Je.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Je.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const a=n.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0)for(let o=0,r=a.count;o<r;o++)t.isMesh===!0?t.getVertexPosition(o,Je):Je.fromBufferAttribute(a,o),Je.applyMatrix4(t.matrixWorld),this.expandByPoint(Je);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),rs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),rs.copy(n.boundingBox)),rs.applyMatrix4(t.matrixWorld),this.union(rs)}const i=t.children;for(let a=0,o=i.length;a<o;a++)this.expandByObject(i[a],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,Je),Je.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Wi),os.subVectors(this.max,Wi),hi.subVectors(t.a,Wi),ui.subVectors(t.b,Wi),fi.subVectors(t.c,Wi),Sn.subVectors(ui,hi),En.subVectors(fi,ui),Vn.subVectors(hi,fi);let e=[0,-Sn.z,Sn.y,0,-En.z,En.y,0,-Vn.z,Vn.y,Sn.z,0,-Sn.x,En.z,0,-En.x,Vn.z,0,-Vn.x,-Sn.y,Sn.x,0,-En.y,En.x,0,-Vn.y,Vn.x,0];return!xa(e,hi,ui,fi,os)||(e=[1,0,0,0,1,0,0,0,1],!xa(e,hi,ui,fi,os))?!1:(ls.crossVectors(Sn,En),e=[ls.x,ls.y,ls.z],xa(e,hi,ui,fi,os))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Je).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Je).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(fn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),fn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),fn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),fn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),fn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),fn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),fn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),fn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(fn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const fn=[new D,new D,new D,new D,new D,new D,new D,new D],Je=new D,rs=new Bi,hi=new D,ui=new D,fi=new D,Sn=new D,En=new D,Vn=new D,Wi=new D,os=new D,ls=new D,Wn=new D;function xa(s,t,e,n,i){for(let a=0,o=s.length-3;a<=o;a+=3){Wn.fromArray(s,a);const r=i.x*Math.abs(Wn.x)+i.y*Math.abs(Wn.y)+i.z*Math.abs(Wn.z),l=t.dot(Wn),c=e.dot(Wn),d=n.dot(Wn);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>r)return!1}return!0}const Cd=new Bi,ji=new D,ba=new D;class ns{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Cd.setFromPoints(t).getCenter(n);let i=0;for(let a=0,o=t.length;a<o;a++)i=Math.max(i,n.distanceToSquared(t[a]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ji.subVectors(t,this.center);const e=ji.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(ji,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ba.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ji.copy(t.center).add(ba)),this.expandByPoint(ji.copy(t.center).sub(ba))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const pn=new D,ya=new D,cs=new D,wn=new D,Ma=new D,ds=new D,Sa=new D;class Zs{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,pn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=pn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(pn.copy(this.origin).addScaledVector(this.direction,e),pn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){ya.copy(t).add(e).multiplyScalar(.5),cs.copy(e).sub(t).normalize(),wn.copy(this.origin).sub(ya);const a=t.distanceTo(e)*.5,o=-this.direction.dot(cs),r=wn.dot(this.direction),l=-wn.dot(cs),c=wn.lengthSq(),d=Math.abs(1-o*o);let h,p,m,g;if(d>0)if(h=o*l-r,p=o*r-l,g=a*d,h>=0)if(p>=-g)if(p<=g){const _=1/d;h*=_,p*=_,m=h*(h+o*p+2*r)+p*(o*h+p+2*l)+c}else p=a,h=Math.max(0,-(o*p+r)),m=-h*h+p*(p+2*l)+c;else p=-a,h=Math.max(0,-(o*p+r)),m=-h*h+p*(p+2*l)+c;else p<=-g?(h=Math.max(0,-(-o*a+r)),p=h>0?-a:Math.min(Math.max(-a,-l),a),m=-h*h+p*(p+2*l)+c):p<=g?(h=0,p=Math.min(Math.max(-a,-l),a),m=p*(p+2*l)+c):(h=Math.max(0,-(o*a+r)),p=h>0?a:Math.min(Math.max(-a,-l),a),m=-h*h+p*(p+2*l)+c);else p=o>0?-a:a,h=Math.max(0,-(o*p+r)),m=-h*h+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(ya).addScaledVector(cs,p),m}intersectSphere(t,e){pn.subVectors(t.center,this.origin);const n=pn.dot(this.direction),i=pn.dot(pn)-n*n,a=t.radius*t.radius;if(i>a)return null;const o=Math.sqrt(a-i),r=n-o,l=n+o;return l<0?null:r<0?this.at(l,e):this.at(r,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,a,o,r,l;const c=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,p=this.origin;return c>=0?(n=(t.min.x-p.x)*c,i=(t.max.x-p.x)*c):(n=(t.max.x-p.x)*c,i=(t.min.x-p.x)*c),d>=0?(a=(t.min.y-p.y)*d,o=(t.max.y-p.y)*d):(a=(t.max.y-p.y)*d,o=(t.min.y-p.y)*d),n>o||a>i||((a>n||isNaN(n))&&(n=a),(o<i||isNaN(i))&&(i=o),h>=0?(r=(t.min.z-p.z)*h,l=(t.max.z-p.z)*h):(r=(t.max.z-p.z)*h,l=(t.min.z-p.z)*h),n>l||r>i)||((r>n||n!==n)&&(n=r),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,pn)!==null}intersectTriangle(t,e,n,i,a){Ma.subVectors(e,t),ds.subVectors(n,t),Sa.crossVectors(Ma,ds);let o=this.direction.dot(Sa),r;if(o>0){if(i)return null;r=1}else if(o<0)r=-1,o=-o;else return null;wn.subVectors(this.origin,t);const l=r*this.direction.dot(ds.crossVectors(wn,ds));if(l<0)return null;const c=r*this.direction.dot(Ma.cross(wn));if(c<0||l+c>o)return null;const d=-r*wn.dot(Sa);return d<0?null:this.at(d/o,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class fe{constructor(t,e,n,i,a,o,r,l,c,d,h,p,m,g,_,f){fe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,a,o,r,l,c,d,h,p,m,g,_,f)}set(t,e,n,i,a,o,r,l,c,d,h,p,m,g,_,f){const u=this.elements;return u[0]=t,u[4]=e,u[8]=n,u[12]=i,u[1]=a,u[5]=o,u[9]=r,u[13]=l,u[2]=c,u[6]=d,u[10]=h,u[14]=p,u[3]=m,u[7]=g,u[11]=_,u[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new fe().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/pi.setFromMatrixColumn(t,0).length(),a=1/pi.setFromMatrixColumn(t,1).length(),o=1/pi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*a,e[5]=n[5]*a,e[6]=n[6]*a,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,a=t.z,o=Math.cos(n),r=Math.sin(n),l=Math.cos(i),c=Math.sin(i),d=Math.cos(a),h=Math.sin(a);if(t.order==="XYZ"){const p=o*d,m=o*h,g=r*d,_=r*h;e[0]=l*d,e[4]=-l*h,e[8]=c,e[1]=m+g*c,e[5]=p-_*c,e[9]=-r*l,e[2]=_-p*c,e[6]=g+m*c,e[10]=o*l}else if(t.order==="YXZ"){const p=l*d,m=l*h,g=c*d,_=c*h;e[0]=p+_*r,e[4]=g*r-m,e[8]=o*c,e[1]=o*h,e[5]=o*d,e[9]=-r,e[2]=m*r-g,e[6]=_+p*r,e[10]=o*l}else if(t.order==="ZXY"){const p=l*d,m=l*h,g=c*d,_=c*h;e[0]=p-_*r,e[4]=-o*h,e[8]=g+m*r,e[1]=m+g*r,e[5]=o*d,e[9]=_-p*r,e[2]=-o*c,e[6]=r,e[10]=o*l}else if(t.order==="ZYX"){const p=o*d,m=o*h,g=r*d,_=r*h;e[0]=l*d,e[4]=g*c-m,e[8]=p*c+_,e[1]=l*h,e[5]=_*c+p,e[9]=m*c-g,e[2]=-c,e[6]=r*l,e[10]=o*l}else if(t.order==="YZX"){const p=o*l,m=o*c,g=r*l,_=r*c;e[0]=l*d,e[4]=_-p*h,e[8]=g*h+m,e[1]=h,e[5]=o*d,e[9]=-r*d,e[2]=-c*d,e[6]=m*h+g,e[10]=p-_*h}else if(t.order==="XZY"){const p=o*l,m=o*c,g=r*l,_=r*c;e[0]=l*d,e[4]=-h,e[8]=c*d,e[1]=p*h+_,e[5]=o*d,e[9]=m*h-g,e[2]=g*h-m,e[6]=r*d,e[10]=_*h+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Rd,t,Ld)}lookAt(t,e,n){const i=this.elements;return je.subVectors(t,e),je.lengthSq()===0&&(je.z=1),je.normalize(),Tn.crossVectors(n,je),Tn.lengthSq()===0&&(Math.abs(n.z)===1?je.x+=1e-4:je.z+=1e-4,je.normalize(),Tn.crossVectors(n,je)),Tn.normalize(),hs.crossVectors(je,Tn),i[0]=Tn.x,i[4]=hs.x,i[8]=je.x,i[1]=Tn.y,i[5]=hs.y,i[9]=je.y,i[2]=Tn.z,i[6]=hs.z,i[10]=je.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,a=this.elements,o=n[0],r=n[4],l=n[8],c=n[12],d=n[1],h=n[5],p=n[9],m=n[13],g=n[2],_=n[6],f=n[10],u=n[14],y=n[3],x=n[7],M=n[11],L=n[15],T=i[0],w=i[4],U=i[8],G=i[12],v=i[1],A=i[5],F=i[9],K=i[13],I=i[2],V=i[6],z=i[10],Q=i[14],q=i[3],J=i[7],tt=i[11],it=i[15];return a[0]=o*T+r*v+l*I+c*q,a[4]=o*w+r*A+l*V+c*J,a[8]=o*U+r*F+l*z+c*tt,a[12]=o*G+r*K+l*Q+c*it,a[1]=d*T+h*v+p*I+m*q,a[5]=d*w+h*A+p*V+m*J,a[9]=d*U+h*F+p*z+m*tt,a[13]=d*G+h*K+p*Q+m*it,a[2]=g*T+_*v+f*I+u*q,a[6]=g*w+_*A+f*V+u*J,a[10]=g*U+_*F+f*z+u*tt,a[14]=g*G+_*K+f*Q+u*it,a[3]=y*T+x*v+M*I+L*q,a[7]=y*w+x*A+M*V+L*J,a[11]=y*U+x*F+M*z+L*tt,a[15]=y*G+x*K+M*Q+L*it,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],a=t[12],o=t[1],r=t[5],l=t[9],c=t[13],d=t[2],h=t[6],p=t[10],m=t[14],g=t[3],_=t[7],f=t[11],u=t[15];return g*(+a*l*h-i*c*h-a*r*p+n*c*p+i*r*m-n*l*m)+_*(+e*l*m-e*c*p+a*o*p-i*o*m+i*c*d-a*l*d)+f*(+e*c*h-e*r*m-a*o*h+n*o*m+a*r*d-n*c*d)+u*(-i*r*d-e*l*h+e*r*p+i*o*h-n*o*p+n*l*d)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],a=t[3],o=t[4],r=t[5],l=t[6],c=t[7],d=t[8],h=t[9],p=t[10],m=t[11],g=t[12],_=t[13],f=t[14],u=t[15],y=h*f*c-_*p*c+_*l*m-r*f*m-h*l*u+r*p*u,x=g*p*c-d*f*c-g*l*m+o*f*m+d*l*u-o*p*u,M=d*_*c-g*h*c+g*r*m-o*_*m-d*r*u+o*h*u,L=g*h*l-d*_*l-g*r*p+o*_*p+d*r*f-o*h*f,T=e*y+n*x+i*M+a*L;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const w=1/T;return t[0]=y*w,t[1]=(_*p*a-h*f*a-_*i*m+n*f*m+h*i*u-n*p*u)*w,t[2]=(r*f*a-_*l*a+_*i*c-n*f*c-r*i*u+n*l*u)*w,t[3]=(h*l*a-r*p*a-h*i*c+n*p*c+r*i*m-n*l*m)*w,t[4]=x*w,t[5]=(d*f*a-g*p*a+g*i*m-e*f*m-d*i*u+e*p*u)*w,t[6]=(g*l*a-o*f*a-g*i*c+e*f*c+o*i*u-e*l*u)*w,t[7]=(o*p*a-d*l*a+d*i*c-e*p*c-o*i*m+e*l*m)*w,t[8]=M*w,t[9]=(g*h*a-d*_*a-g*n*m+e*_*m+d*n*u-e*h*u)*w,t[10]=(o*_*a-g*r*a+g*n*c-e*_*c-o*n*u+e*r*u)*w,t[11]=(d*r*a-o*h*a-d*n*c+e*h*c+o*n*m-e*r*m)*w,t[12]=L*w,t[13]=(d*_*i-g*h*i+g*n*p-e*_*p-d*n*f+e*h*f)*w,t[14]=(g*r*i-o*_*i-g*n*l+e*_*l+o*n*f-e*r*f)*w,t[15]=(o*h*i-d*r*i+d*n*l-e*h*l-o*n*p+e*r*p)*w,this}scale(t){const e=this.elements,n=t.x,i=t.y,a=t.z;return e[0]*=n,e[4]*=i,e[8]*=a,e[1]*=n,e[5]*=i,e[9]*=a,e[2]*=n,e[6]*=i,e[10]*=a,e[3]*=n,e[7]*=i,e[11]*=a,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),a=1-n,o=t.x,r=t.y,l=t.z,c=a*o,d=a*r;return this.set(c*o+n,c*r-i*l,c*l+i*r,0,c*r+i*l,d*r+n,d*l-i*o,0,c*l-i*r,d*l+i*o,a*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,a,o){return this.set(1,n,a,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,a=e._x,o=e._y,r=e._z,l=e._w,c=a+a,d=o+o,h=r+r,p=a*c,m=a*d,g=a*h,_=o*d,f=o*h,u=r*h,y=l*c,x=l*d,M=l*h,L=n.x,T=n.y,w=n.z;return i[0]=(1-(_+u))*L,i[1]=(m+M)*L,i[2]=(g-x)*L,i[3]=0,i[4]=(m-M)*T,i[5]=(1-(p+u))*T,i[6]=(f+y)*T,i[7]=0,i[8]=(g+x)*w,i[9]=(f-y)*w,i[10]=(1-(p+_))*w,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let a=pi.set(i[0],i[1],i[2]).length();const o=pi.set(i[4],i[5],i[6]).length(),r=pi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(a=-a),t.x=i[12],t.y=i[13],t.z=i[14],Qe.copy(this);const c=1/a,d=1/o,h=1/r;return Qe.elements[0]*=c,Qe.elements[1]*=c,Qe.elements[2]*=c,Qe.elements[4]*=d,Qe.elements[5]*=d,Qe.elements[6]*=d,Qe.elements[8]*=h,Qe.elements[9]*=h,Qe.elements[10]*=h,e.setFromRotationMatrix(Qe),n.x=a,n.y=o,n.z=r,this}makePerspective(t,e,n,i,a,o,r=bn){const l=this.elements,c=2*a/(e-t),d=2*a/(n-i),h=(e+t)/(e-t),p=(n+i)/(n-i);let m,g;if(r===bn)m=-(o+a)/(o-a),g=-2*o*a/(o-a);else if(r===Vs)m=-o/(o-a),g=-o*a/(o-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+r);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=d,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,a,o,r=bn){const l=this.elements,c=1/(e-t),d=1/(n-i),h=1/(o-a),p=(e+t)*c,m=(n+i)*d;let g,_;if(r===bn)g=(o+a)*h,_=-2*h;else if(r===Vs)g=a*h,_=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+r);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-p,l[1]=0,l[5]=2*d,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const pi=new D,Qe=new fe,Rd=new D(0,0,0),Ld=new D(1,1,1),Tn=new D,hs=new D,je=new D,xo=new fe,bo=new si;class Js{constructor(t=0,e=0,n=0,i=Js.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,a=i[0],o=i[4],r=i[8],l=i[1],c=i[5],d=i[9],h=i[2],p=i[6],m=i[10];switch(e){case"XYZ":this._y=Math.asin(Fe(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(-d,m),this._z=Math.atan2(-o,a)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Fe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(r,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,a),this._z=0);break;case"ZXY":this._x=Math.asin(Fe(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-h,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-Fe(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(p,m),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Fe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-h,a)):(this._x=0,this._y=Math.atan2(r,m));break;case"XZY":this._z=Math.asin(-Fe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(r,a)):(this._x=Math.atan2(-d,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return xo.makeRotationFromQuaternion(t),this.setFromRotationMatrix(xo,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return bo.setFromEuler(this),this.setFromQuaternion(bo,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Js.DEFAULT_ORDER="XYZ";class vr{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Pd=0;const yo=new D,mi=new si,mn=new fe,us=new D,$i=new D,Dd=new D,Id=new si,Mo=new D(1,0,0),So=new D(0,1,0),Eo=new D(0,0,1),Ud={type:"added"},Nd={type:"removed"};class xe extends ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Pd++}),this.uuid=kn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=xe.DEFAULT_UP.clone();const t=new D,e=new Js,n=new si,i=new D(1,1,1);function a(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(a),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new fe},normalMatrix:{value:new Xt}}),this.matrix=new fe,this.matrixWorld=new fe,this.matrixAutoUpdate=xe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new vr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return mi.setFromAxisAngle(t,e),this.quaternion.multiply(mi),this}rotateOnWorldAxis(t,e){return mi.setFromAxisAngle(t,e),this.quaternion.premultiply(mi),this}rotateX(t){return this.rotateOnAxis(Mo,t)}rotateY(t){return this.rotateOnAxis(So,t)}rotateZ(t){return this.rotateOnAxis(Eo,t)}translateOnAxis(t,e){return yo.copy(t).applyQuaternion(this.quaternion),this.position.add(yo.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Mo,t)}translateY(t){return this.translateOnAxis(So,t)}translateZ(t){return this.translateOnAxis(Eo,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(mn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?us.copy(t):us.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),$i.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mn.lookAt($i,us,this.up):mn.lookAt(us,$i,this.up),this.quaternion.setFromRotationMatrix(mn),i&&(mn.extractRotation(i.matrixWorld),mi.setFromRotationMatrix(mn),this.quaternion.premultiply(mi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(Ud)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Nd)),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),mn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),mn.multiply(t.parent.matrixWorld)),t.applyMatrix4(mn),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let a=0,o=i.length;a<o;a++)i[a].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($i,t,Dd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($i,Id,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++){const a=e[n];(a.matrixWorldAutoUpdate===!0||t===!0)&&a.updateMatrixWorld(t)}}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){const i=this.children;for(let a=0,o=i.length;a<o;a++){const r=i[a];r.matrixWorldAutoUpdate===!0&&r.updateWorldMatrix(!1,!0)}}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(r=>({boxInitialized:r.boxInitialized,boxMin:r.box.min.toArray(),boxMax:r.box.max.toArray(),sphereInitialized:r.sphereInitialized,sphereRadius:r.sphere.radius,sphereCenter:r.sphere.center.toArray()})),i.maxGeometryCount=this._maxGeometryCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function a(r,l){return r[l.uuid]===void 0&&(r[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=a(t.geometries,this.geometry);const r=this.geometry.parameters;if(r!==void 0&&r.shapes!==void 0){const l=r.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){const h=l[c];a(t.shapes,h)}else a(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const r=[];for(let l=0,c=this.material.length;l<c;l++)r.push(a(t.materials,this.material[l]));i.material=r}else i.material=a(t.materials,this.material);if(this.children.length>0){i.children=[];for(let r=0;r<this.children.length;r++)i.children.push(this.children[r].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let r=0;r<this.animations.length;r++){const l=this.animations[r];i.animations.push(a(t.animations,l))}}if(e){const r=o(t.geometries),l=o(t.materials),c=o(t.textures),d=o(t.images),h=o(t.shapes),p=o(t.skeletons),m=o(t.animations),g=o(t.nodes);r.length>0&&(n.geometries=r),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),d.length>0&&(n.images=d),h.length>0&&(n.shapes=h),p.length>0&&(n.skeletons=p),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(r){const l=[];for(const c in r){const d=r[c];delete d.metadata,l.push(d)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}xe.DEFAULT_UP=new D(0,1,0);xe.DEFAULT_MATRIX_AUTO_UPDATE=!0;xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const tn=new D,gn=new D,Ea=new D,_n=new D,gi=new D,_i=new D,wo=new D,wa=new D,Ta=new D,Aa=new D;class Ze{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),tn.subVectors(t,e),i.cross(tn);const a=i.lengthSq();return a>0?i.multiplyScalar(1/Math.sqrt(a)):i.set(0,0,0)}static getBarycoord(t,e,n,i,a){tn.subVectors(i,e),gn.subVectors(n,e),Ea.subVectors(t,e);const o=tn.dot(tn),r=tn.dot(gn),l=tn.dot(Ea),c=gn.dot(gn),d=gn.dot(Ea),h=o*c-r*r;if(h===0)return a.set(0,0,0),null;const p=1/h,m=(c*l-r*d)*p,g=(o*d-r*l)*p;return a.set(1-m-g,g,m)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,_n)===null?!1:_n.x>=0&&_n.y>=0&&_n.x+_n.y<=1}static getInterpolation(t,e,n,i,a,o,r,l){return this.getBarycoord(t,e,n,i,_n)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,_n.x),l.addScaledVector(o,_n.y),l.addScaledVector(r,_n.z),l)}static isFrontFacing(t,e,n,i){return tn.subVectors(n,e),gn.subVectors(t,e),tn.cross(gn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return tn.subVectors(this.c,this.b),gn.subVectors(this.a,this.b),tn.cross(gn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Ze.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Ze.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,a){return Ze.getInterpolation(t,this.a,this.b,this.c,e,n,i,a)}containsPoint(t){return Ze.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Ze.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,a=this.c;let o,r;gi.subVectors(i,n),_i.subVectors(a,n),wa.subVectors(t,n);const l=gi.dot(wa),c=_i.dot(wa);if(l<=0&&c<=0)return e.copy(n);Ta.subVectors(t,i);const d=gi.dot(Ta),h=_i.dot(Ta);if(d>=0&&h<=d)return e.copy(i);const p=l*h-d*c;if(p<=0&&l>=0&&d<=0)return o=l/(l-d),e.copy(n).addScaledVector(gi,o);Aa.subVectors(t,a);const m=gi.dot(Aa),g=_i.dot(Aa);if(g>=0&&m<=g)return e.copy(a);const _=m*c-l*g;if(_<=0&&c>=0&&g<=0)return r=c/(c-g),e.copy(n).addScaledVector(_i,r);const f=d*g-m*h;if(f<=0&&h-d>=0&&m-g>=0)return wo.subVectors(a,i),r=(h-d)/(h-d+(m-g)),e.copy(i).addScaledVector(wo,r);const u=1/(f+_+p);return o=_*u,r=p*u,e.copy(n).addScaledVector(gi,o).addScaledVector(_i,r)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Xl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},An={h:0,s:0,l:0},fs={h:0,s:0,l:0};function Ca(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class kt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=_e){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ie.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=ie.workingColorSpace){return this.r=t,this.g=e,this.b=n,ie.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=ie.workingColorSpace){if(t=bd(t,1),e=Fe(e,0,1),n=Fe(n,0,1),e===0)this.r=this.g=this.b=n;else{const a=n<=.5?n*(1+e):n+e-n*e,o=2*n-a;this.r=Ca(o,a,t+1/3),this.g=Ca(o,a,t),this.b=Ca(o,a,t-1/3)}return ie.toWorkingColorSpace(this,i),this}setStyle(t,e=_e){function n(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let a;const o=i[1],r=i[2];switch(o){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,e);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const a=i[1],o=a.length;if(o===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(a,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=_e){const n=Xl[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ui(t.r),this.g=Ui(t.g),this.b=Ui(t.b),this}copyLinearToSRGB(t){return this.r=ga(t.r),this.g=ga(t.g),this.b=ga(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=_e){return ie.fromWorkingColorSpace(Re.copy(this),t),Math.round(Fe(Re.r*255,0,255))*65536+Math.round(Fe(Re.g*255,0,255))*256+Math.round(Fe(Re.b*255,0,255))}getHexString(t=_e){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ie.workingColorSpace){ie.fromWorkingColorSpace(Re.copy(this),e);const n=Re.r,i=Re.g,a=Re.b,o=Math.max(n,i,a),r=Math.min(n,i,a);let l,c;const d=(r+o)/2;if(r===o)l=0,c=0;else{const h=o-r;switch(c=d<=.5?h/(o+r):h/(2-o-r),o){case n:l=(i-a)/h+(i<a?6:0);break;case i:l=(a-n)/h+2;break;case a:l=(n-i)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=d,t}getRGB(t,e=ie.workingColorSpace){return ie.fromWorkingColorSpace(Re.copy(this),e),t.r=Re.r,t.g=Re.g,t.b=Re.b,t}getStyle(t=_e){ie.fromWorkingColorSpace(Re.copy(this),t);const e=Re.r,n=Re.g,i=Re.b;return t!==_e?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(An),this.setHSL(An.h+t,An.s+e,An.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(An),t.getHSL(fs);const n=pa(An.h,fs.h,e),i=pa(An.s,fs.s,e),a=pa(An.l,fs.l,e);return this.setHSL(n,i,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,a=t.elements;return this.r=a[0]*e+a[3]*n+a[6]*i,this.g=a[1]*e+a[4]*n+a[7]*i,this.b=a[2]*e+a[5]*n+a[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Re=new kt;kt.NAMES=Xl;let Od=0;class ri extends ai{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Od++}),this.uuid=kn(),this.name="",this.type="Material",this.blending=Ii,this.side=Fn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Za,this.blendDst=Ja,this.blendEquation=Kn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new kt(0,0,0),this.blendAlpha=0,this.depthFunc=zs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=uo,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ci,this.stencilZFail=ci,this.stencilZPass=ci,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ii&&(n.blending=this.blending),this.side!==Fn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Za&&(n.blendSrc=this.blendSrc),this.blendDst!==Ja&&(n.blendDst=this.blendDst),this.blendEquation!==Kn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==zs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==uo&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ci&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ci&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ci&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(a){const o=[];for(const r in a){const l=a[r];delete l.metadata,o.push(l)}return o}if(e){const a=i(t.textures),o=i(t.images);a.length>0&&(n.textures=a),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let a=0;a!==i;++a)n[a]=e[a].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Le extends ri{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Ll,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const pe=new D,ps=new bt;class ln{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ir,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=xn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return ni("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,a=this.itemSize;i<a;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ps.fromBufferAttribute(this,e),ps.applyMatrix3(t),this.setXY(e,ps.x,ps.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)pe.fromBufferAttribute(this,e),pe.applyMatrix3(t),this.setXYZ(e,pe.x,pe.y,pe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)pe.fromBufferAttribute(this,e),pe.applyMatrix4(t),this.setXYZ(e,pe.x,pe.y,pe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)pe.fromBufferAttribute(this,e),pe.applyNormalMatrix(t),this.setXYZ(e,pe.x,pe.y,pe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)pe.fromBufferAttribute(this,e),pe.transformDirection(t),this.setXYZ(e,pe.x,pe.y,pe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=hn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ne(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=hn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ne(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=hn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ne(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=hn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ne(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=hn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ne(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ne(e,this.array),n=ne(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=ne(e,this.array),n=ne(n,this.array),i=ne(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,a){return t*=this.itemSize,this.normalized&&(e=ne(e,this.array),n=ne(n,this.array),i=ne(i,this.array),a=ne(a,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ir&&(t.usage=this.usage),t}}class ql extends ln{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Yl extends ln{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class re extends ln{constructor(t,e,n){super(new Float32Array(t),e,n)}}let kd=0;const Ye=new fe,Ra=new xe,vi=new D,$e=new Bi,Xi=new Bi,Se=new D;class De extends ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:kd++}),this.uuid=kn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Vl(t)?Yl:ql)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const a=new Xt().getNormalMatrix(t);n.applyNormalMatrix(a),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ye.makeRotationFromQuaternion(t),this.applyMatrix4(Ye),this}rotateX(t){return Ye.makeRotationX(t),this.applyMatrix4(Ye),this}rotateY(t){return Ye.makeRotationY(t),this.applyMatrix4(Ye),this}rotateZ(t){return Ye.makeRotationZ(t),this.applyMatrix4(Ye),this}translate(t,e,n){return Ye.makeTranslation(t,e,n),this.applyMatrix4(Ye),this}scale(t,e,n){return Ye.makeScale(t,e,n),this.applyMatrix4(Ye),this}lookAt(t){return Ra.lookAt(t),Ra.updateMatrix(),this.applyMatrix4(Ra.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vi).negate(),this.translate(vi.x,vi.y,vi.z),this}setFromPoints(t){const e=[];for(let n=0,i=t.length;n<i;n++){const a=t[n];e.push(a.x,a.y,a.z||0)}return this.setAttribute("position",new re(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const a=e[n];$e.setFromBufferAttribute(a),this.morphTargetsRelative?(Se.addVectors(this.boundingBox.min,$e.min),this.boundingBox.expandByPoint(Se),Se.addVectors(this.boundingBox.max,$e.max),this.boundingBox.expandByPoint(Se)):(this.boundingBox.expandByPoint($e.min),this.boundingBox.expandByPoint($e.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ns);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new D,1/0);return}if(t){const n=this.boundingSphere.center;if($e.setFromBufferAttribute(t),e)for(let a=0,o=e.length;a<o;a++){const r=e[a];Xi.setFromBufferAttribute(r),this.morphTargetsRelative?(Se.addVectors($e.min,Xi.min),$e.expandByPoint(Se),Se.addVectors($e.max,Xi.max),$e.expandByPoint(Se)):($e.expandByPoint(Xi.min),$e.expandByPoint(Xi.max))}$e.getCenter(n);let i=0;for(let a=0,o=t.count;a<o;a++)Se.fromBufferAttribute(t,a),i=Math.max(i,n.distanceToSquared(Se));if(e)for(let a=0,o=e.length;a<o;a++){const r=e[a],l=this.morphTargetsRelative;for(let c=0,d=r.count;c<d;c++)Se.fromBufferAttribute(r,c),l&&(vi.fromBufferAttribute(t,c),Se.add(vi)),i=Math.max(i,n.distanceToSquared(Se))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.array,i=e.position.array,a=e.normal.array,o=e.uv.array,r=i.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ln(new Float32Array(4*r),4));const l=this.getAttribute("tangent").array,c=[],d=[];for(let v=0;v<r;v++)c[v]=new D,d[v]=new D;const h=new D,p=new D,m=new D,g=new bt,_=new bt,f=new bt,u=new D,y=new D;function x(v,A,F){h.fromArray(i,v*3),p.fromArray(i,A*3),m.fromArray(i,F*3),g.fromArray(o,v*2),_.fromArray(o,A*2),f.fromArray(o,F*2),p.sub(h),m.sub(h),_.sub(g),f.sub(g);const K=1/(_.x*f.y-f.x*_.y);isFinite(K)&&(u.copy(p).multiplyScalar(f.y).addScaledVector(m,-_.y).multiplyScalar(K),y.copy(m).multiplyScalar(_.x).addScaledVector(p,-f.x).multiplyScalar(K),c[v].add(u),c[A].add(u),c[F].add(u),d[v].add(y),d[A].add(y),d[F].add(y))}let M=this.groups;M.length===0&&(M=[{start:0,count:n.length}]);for(let v=0,A=M.length;v<A;++v){const F=M[v],K=F.start,I=F.count;for(let V=K,z=K+I;V<z;V+=3)x(n[V+0],n[V+1],n[V+2])}const L=new D,T=new D,w=new D,U=new D;function G(v){w.fromArray(a,v*3),U.copy(w);const A=c[v];L.copy(A),L.sub(w.multiplyScalar(w.dot(A))).normalize(),T.crossVectors(U,A);const K=T.dot(d[v])<0?-1:1;l[v*4]=L.x,l[v*4+1]=L.y,l[v*4+2]=L.z,l[v*4+3]=K}for(let v=0,A=M.length;v<A;++v){const F=M[v],K=F.start,I=F.count;for(let V=K,z=K+I;V<z;V+=3)G(n[V+0]),G(n[V+1]),G(n[V+2])}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ln(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,m=n.count;p<m;p++)n.setXYZ(p,0,0,0);const i=new D,a=new D,o=new D,r=new D,l=new D,c=new D,d=new D,h=new D;if(t)for(let p=0,m=t.count;p<m;p+=3){const g=t.getX(p+0),_=t.getX(p+1),f=t.getX(p+2);i.fromBufferAttribute(e,g),a.fromBufferAttribute(e,_),o.fromBufferAttribute(e,f),d.subVectors(o,a),h.subVectors(i,a),d.cross(h),r.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,f),r.add(d),l.add(d),c.add(d),n.setXYZ(g,r.x,r.y,r.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(f,c.x,c.y,c.z)}else for(let p=0,m=e.count;p<m;p+=3)i.fromBufferAttribute(e,p+0),a.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),d.subVectors(o,a),h.subVectors(i,a),d.cross(h),n.setXYZ(p+0,d.x,d.y,d.z),n.setXYZ(p+1,d.x,d.y,d.z),n.setXYZ(p+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Se.fromBufferAttribute(t,e),Se.normalize(),t.setXYZ(e,Se.x,Se.y,Se.z)}toNonIndexed(){function t(r,l){const c=r.array,d=r.itemSize,h=r.normalized,p=new c.constructor(l.length*d);let m=0,g=0;for(let _=0,f=l.length;_<f;_++){r.isInterleavedBufferAttribute?m=l[_]*r.data.stride+r.offset:m=l[_]*d;for(let u=0;u<d;u++)p[g++]=c[m++]}return new ln(p,d,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new De,n=this.index.array,i=this.attributes;for(const r in i){const l=i[r],c=t(l,n);e.setAttribute(r,c)}const a=this.morphAttributes;for(const r in a){const l=[],c=a[r];for(let d=0,h=c.length;d<h;d++){const p=c[d],m=t(p,n);l.push(m)}e.morphAttributes[r]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let r=0,l=o.length;r<l;r++){const c=o[r];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let a=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],d=[];for(let h=0,p=c.length;h<p;h++){const m=c[h];d.push(m.toJSON(t.data))}d.length>0&&(i[l]=d,a=!0)}a&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const r=this.boundingSphere;return r!==null&&(t.data.boundingSphere={center:r.center.toArray(),radius:r.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const c in i){const d=i[c];this.setAttribute(c,d.clone(e))}const a=t.morphAttributes;for(const c in a){const d=[],h=a[c];for(let p=0,m=h.length;p<m;p++)d.push(h[p].clone(e));this.morphAttributes[c]=d}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,d=o.length;c<d;c++){const h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}const r=t.boundingBox;r!==null&&(this.boundingBox=r.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const To=new fe,jn=new Zs,ms=new ns,Ao=new D,xi=new D,bi=new D,yi=new D,La=new D,gs=new D,_s=new bt,vs=new bt,xs=new bt,Co=new D,Ro=new D,Lo=new D,bs=new D,ys=new D;class Ft extends xe{constructor(t=new De,e=new Le){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,o=i.length;a<o;a++){const r=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=a}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,a=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const r=this.morphTargetInfluences;if(a&&r){gs.set(0,0,0);for(let l=0,c=a.length;l<c;l++){const d=r[l],h=a[l];d!==0&&(La.fromBufferAttribute(h,t),o?gs.addScaledVector(La,d):gs.addScaledVector(La.sub(e),d))}e.add(gs)}return e}raycast(t,e){const n=this.geometry,i=this.material,a=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ms.copy(n.boundingSphere),ms.applyMatrix4(a),jn.copy(t.ray).recast(t.near),!(ms.containsPoint(jn.origin)===!1&&(jn.intersectSphere(ms,Ao)===null||jn.origin.distanceToSquared(Ao)>(t.far-t.near)**2))&&(To.copy(a).invert(),jn.copy(t.ray).applyMatrix4(To),!(n.boundingBox!==null&&jn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,jn)))}_computeIntersections(t,e,n){let i;const a=this.geometry,o=this.material,r=a.index,l=a.attributes.position,c=a.attributes.uv,d=a.attributes.uv1,h=a.attributes.normal,p=a.groups,m=a.drawRange;if(r!==null)if(Array.isArray(o))for(let g=0,_=p.length;g<_;g++){const f=p[g],u=o[f.materialIndex],y=Math.max(f.start,m.start),x=Math.min(r.count,Math.min(f.start+f.count,m.start+m.count));for(let M=y,L=x;M<L;M+=3){const T=r.getX(M),w=r.getX(M+1),U=r.getX(M+2);i=Ms(this,u,t,n,c,d,h,T,w,U),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=f.materialIndex,e.push(i))}}else{const g=Math.max(0,m.start),_=Math.min(r.count,m.start+m.count);for(let f=g,u=_;f<u;f+=3){const y=r.getX(f),x=r.getX(f+1),M=r.getX(f+2);i=Ms(this,o,t,n,c,d,h,y,x,M),i&&(i.faceIndex=Math.floor(f/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=p.length;g<_;g++){const f=p[g],u=o[f.materialIndex],y=Math.max(f.start,m.start),x=Math.min(l.count,Math.min(f.start+f.count,m.start+m.count));for(let M=y,L=x;M<L;M+=3){const T=M,w=M+1,U=M+2;i=Ms(this,u,t,n,c,d,h,T,w,U),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=f.materialIndex,e.push(i))}}else{const g=Math.max(0,m.start),_=Math.min(l.count,m.start+m.count);for(let f=g,u=_;f<u;f+=3){const y=f,x=f+1,M=f+2;i=Ms(this,o,t,n,c,d,h,y,x,M),i&&(i.faceIndex=Math.floor(f/3),e.push(i))}}}}function Fd(s,t,e,n,i,a,o,r){let l;if(t.side===Ve?l=n.intersectTriangle(o,a,i,!0,r):l=n.intersectTriangle(i,a,o,t.side===Fn,r),l===null)return null;ys.copy(r),ys.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(ys);return c<e.near||c>e.far?null:{distance:c,point:ys.clone(),object:s}}function Ms(s,t,e,n,i,a,o,r,l,c){s.getVertexPosition(r,xi),s.getVertexPosition(l,bi),s.getVertexPosition(c,yi);const d=Fd(s,t,e,n,xi,bi,yi,bs);if(d){i&&(_s.fromBufferAttribute(i,r),vs.fromBufferAttribute(i,l),xs.fromBufferAttribute(i,c),d.uv=Ze.getInterpolation(bs,xi,bi,yi,_s,vs,xs,new bt)),a&&(_s.fromBufferAttribute(a,r),vs.fromBufferAttribute(a,l),xs.fromBufferAttribute(a,c),d.uv1=Ze.getInterpolation(bs,xi,bi,yi,_s,vs,xs,new bt),d.uv2=d.uv1),o&&(Co.fromBufferAttribute(o,r),Ro.fromBufferAttribute(o,l),Lo.fromBufferAttribute(o,c),d.normal=Ze.getInterpolation(bs,xi,bi,yi,Co,Ro,Lo,new D),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const h={a:r,b:l,c,normal:new D,materialIndex:0};Ze.getNormal(xi,bi,yi,h.normal),d.face=h}return d}class Xe extends De{constructor(t=1,e=1,n=1,i=1,a=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:a,depthSegments:o};const r=this;i=Math.floor(i),a=Math.floor(a),o=Math.floor(o);const l=[],c=[],d=[],h=[];let p=0,m=0;g("z","y","x",-1,-1,n,e,t,o,a,0),g("z","y","x",1,-1,n,e,-t,o,a,1),g("x","z","y",1,1,t,n,e,i,o,2),g("x","z","y",1,-1,t,n,-e,i,o,3),g("x","y","z",1,-1,t,e,n,i,a,4),g("x","y","z",-1,-1,t,e,-n,i,a,5),this.setIndex(l),this.setAttribute("position",new re(c,3)),this.setAttribute("normal",new re(d,3)),this.setAttribute("uv",new re(h,2));function g(_,f,u,y,x,M,L,T,w,U,G){const v=M/w,A=L/U,F=M/2,K=L/2,I=T/2,V=w+1,z=U+1;let Q=0,q=0;const J=new D;for(let tt=0;tt<z;tt++){const it=tt*A-K;for(let ot=0;ot<V;ot++){const Rt=ot*v-F;J[_]=Rt*y,J[f]=it*x,J[u]=I,c.push(J.x,J.y,J.z),J[_]=0,J[f]=0,J[u]=T>0?1:-1,d.push(J.x,J.y,J.z),h.push(ot/w),h.push(1-tt/U),Q+=1}}for(let tt=0;tt<U;tt++)for(let it=0;it<w;it++){const ot=p+it+V*tt,Rt=p+it+V*(tt+1),W=p+(it+1)+V*(tt+1),et=p+(it+1)+V*tt;l.push(ot,Rt,et),l.push(Rt,W,et),q+=6}r.addGroup(m,q,G),m+=q,p+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xe(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function zi(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Oe(s){const t={};for(let e=0;e<s.length;e++){const n=zi(s[e]);for(const i in n)t[i]=n[i]}return t}function zd(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Kl(s){return s.getRenderTarget()===null?s.outputColorSpace:ie.workingColorSpace}const Bd={clone:zi,merge:Oe};var Gd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Hd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class zn extends ri{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Gd,this.fragmentShader=Hd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=zi(t.uniforms),this.uniformsGroups=zd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Zl extends xe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new fe,this.projectionMatrix=new fe,this.projectionMatrixInverse=new fe,this.coordinateSystem=bn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Cn=new D,Po=new bt,Do=new bt;class Ge extends Zl{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ar*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(ts*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ar*2*Math.atan(Math.tan(ts*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Cn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Cn.x,Cn.y).multiplyScalar(-t/Cn.z),Cn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Cn.x,Cn.y).multiplyScalar(-t/Cn.z)}getViewSize(t,e){return this.getViewBounds(t,Po,Do),e.subVectors(Do,Po)}setViewOffset(t,e,n,i,a,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=a,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(ts*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,a=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;a+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}const r=this.filmOffset;r!==0&&(a+=t*r/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Mi=-90,Si=1;class Vd extends xe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Ge(Mi,Si,t,e);i.layers=this.layers,this.add(i);const a=new Ge(Mi,Si,t,e);a.layers=this.layers,this.add(a);const o=new Ge(Mi,Si,t,e);o.layers=this.layers,this.add(o);const r=new Ge(Mi,Si,t,e);r.layers=this.layers,this.add(r);const l=new Ge(Mi,Si,t,e);l.layers=this.layers,this.add(l);const c=new Ge(Mi,Si,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,a,o,r,l]=e;for(const c of e)this.remove(c);if(t===bn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),r.up.set(0,1,0),r.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Vs)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),r.up.set(0,-1,0),r.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[a,o,r,l,c,d]=this.children,h=t.getRenderTarget(),p=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,a),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,r),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,i),t.render(e,d),t.setRenderTarget(h,p,m),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Jl extends ze{constructor(t,e,n,i,a,o,r,l,c,d){t=t!==void 0?t:[],e=e!==void 0?e:Oi,super(t,e,n,i,a,o,r,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Wd extends ii{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];e.encoding!==void 0&&(ni("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===ei?_e:Ke),this.texture=new Jl(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Be}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Xe(5,5,5),a=new zn({name:"CubemapFromEquirect",uniforms:zi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ve,blending:Un});a.uniforms.tEquirect.value=e;const o=new Ft(i,a),r=e.minFilter;return e.minFilter===Jn&&(e.minFilter=Be),new Vd(1,10,this).update(t,o),e.minFilter=r,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){const a=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(a)}}const Pa=new D,jd=new D,$d=new Xt;class Dn{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=Pa.subVectors(n,e).cross(jd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Pa),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/i;return a<0||a>1?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||$d.getNormalMatrix(t),i=this.coplanarPoint(Pa).applyMatrix4(t),a=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const $n=new ns,Ss=new D;class xr{constructor(t=new Dn,e=new Dn,n=new Dn,i=new Dn,a=new Dn,o=new Dn){this.planes=[t,e,n,i,a,o]}set(t,e,n,i,a,o){const r=this.planes;return r[0].copy(t),r[1].copy(e),r[2].copy(n),r[3].copy(i),r[4].copy(a),r[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=bn){const n=this.planes,i=t.elements,a=i[0],o=i[1],r=i[2],l=i[3],c=i[4],d=i[5],h=i[6],p=i[7],m=i[8],g=i[9],_=i[10],f=i[11],u=i[12],y=i[13],x=i[14],M=i[15];if(n[0].setComponents(l-a,p-c,f-m,M-u).normalize(),n[1].setComponents(l+a,p+c,f+m,M+u).normalize(),n[2].setComponents(l+o,p+d,f+g,M+y).normalize(),n[3].setComponents(l-o,p-d,f-g,M-y).normalize(),n[4].setComponents(l-r,p-h,f-_,M-x).normalize(),e===bn)n[5].setComponents(l+r,p+h,f+_,M+x).normalize();else if(e===Vs)n[5].setComponents(r,h,_,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),$n.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),$n.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere($n)}intersectsSprite(t){return $n.center.set(0,0,0),$n.radius=.7071067811865476,$n.applyMatrix4(t.matrixWorld),this.intersectsSphere($n)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(Ss.x=i.normal.x>0?t.max.x:t.min.x,Ss.y=i.normal.y>0?t.max.y:t.min.y,Ss.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Ss)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Ql(){let s=null,t=!1,e=null,n=null;function i(a,o){e(a,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){s=a}}}function Xd(s,t){const e=t.isWebGL2,n=new WeakMap;function i(c,d){const h=c.array,p=c.usage,m=h.byteLength,g=s.createBuffer();s.bindBuffer(d,g),s.bufferData(d,h,p),c.onUploadCallback();let _;if(h instanceof Float32Array)_=s.FLOAT;else if(h instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(e)_=s.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else _=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)_=s.SHORT;else if(h instanceof Uint32Array)_=s.UNSIGNED_INT;else if(h instanceof Int32Array)_=s.INT;else if(h instanceof Int8Array)_=s.BYTE;else if(h instanceof Uint8Array)_=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)_=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:g,type:_,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:m}}function a(c,d,h){const p=d.array,m=d._updateRange,g=d.updateRanges;if(s.bindBuffer(h,c),m.count===-1&&g.length===0&&s.bufferSubData(h,0,p),g.length!==0){for(let _=0,f=g.length;_<f;_++){const u=g[_];e?s.bufferSubData(h,u.start*p.BYTES_PER_ELEMENT,p,u.start,u.count):s.bufferSubData(h,u.start*p.BYTES_PER_ELEMENT,p.subarray(u.start,u.start+u.count))}d.clearUpdateRanges()}m.count!==-1&&(e?s.bufferSubData(h,m.offset*p.BYTES_PER_ELEMENT,p,m.offset,m.count):s.bufferSubData(h,m.offset*p.BYTES_PER_ELEMENT,p.subarray(m.offset,m.offset+m.count)),m.count=-1),d.onUploadCallback()}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function r(c){c.isInterleavedBufferAttribute&&(c=c.data);const d=n.get(c);d&&(s.deleteBuffer(d.buffer),n.delete(c))}function l(c,d){if(c.isGLBufferAttribute){const p=n.get(c);(!p||p.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);const h=n.get(c);if(h===void 0)n.set(c,i(c,d));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");a(h.buffer,c,d),h.version=c.version}}return{get:o,remove:r,update:l}}class ge extends De{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const a=t/2,o=e/2,r=Math.floor(n),l=Math.floor(i),c=r+1,d=l+1,h=t/r,p=e/l,m=[],g=[],_=[],f=[];for(let u=0;u<d;u++){const y=u*p-o;for(let x=0;x<c;x++){const M=x*h-a;g.push(M,-y,0),_.push(0,0,1),f.push(x/r),f.push(1-u/l)}}for(let u=0;u<l;u++)for(let y=0;y<r;y++){const x=y+c*u,M=y+c*(u+1),L=y+1+c*(u+1),T=y+1+c*u;m.push(x,M,T),m.push(M,L,T)}this.setIndex(m),this.setAttribute("position",new re(g,3)),this.setAttribute("normal",new re(_,3)),this.setAttribute("uv",new re(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ge(t.width,t.height,t.widthSegments,t.heightSegments)}}var qd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Yd=`#ifdef USE_ALPHAHASH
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
#endif`,Kd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Zd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Jd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Qd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,th=`#ifdef USE_AOMAP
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
#endif`,eh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,nh=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,ih=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,sh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ah=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,rh=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,oh=`#ifdef USE_IRIDESCENCE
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
#endif`,lh=`#ifdef USE_BUMPMAP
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
#endif`,ch=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,dh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,hh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,uh=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,fh=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ph=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,mh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,gh=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,_h=`#define PI 3.141592653589793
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
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,vh=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,xh=`vec3 transformedNormal = objectNormal;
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
#endif`,bh=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,yh=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Mh=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Sh=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Eh="gl_FragColor = linearToOutputTexel( gl_FragColor );",wh=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,Th=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,Ah=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ch=`#ifdef USE_ENVMAP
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
#endif`,Rh=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Lh=`#ifdef USE_ENVMAP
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
#endif`,Ph=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Dh=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ih=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Uh=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Nh=`#ifdef USE_GRADIENTMAP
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
}`,Oh=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,kh=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Fh=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Bh=`uniform bool receiveShadow;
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
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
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
#endif`,Gh=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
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
#endif`,Hh=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Vh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Wh=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,jh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$h=`PhysicalMaterial material;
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
#endif`,Xh=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
}`,qh=`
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,Yh=`#if defined( RE_IndirectDiffuse )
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
#endif`,Kh=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Zh=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Jh=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qh=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,tu=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,eu=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,nu=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,iu=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,su=`#if defined( USE_POINTS_UV )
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
#endif`,au=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ru=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ou=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,lu=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,cu=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,du=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,hu=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,uu=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,fu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mu=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,gu=`#ifdef USE_NORMALMAP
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
#endif`,_u=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,vu=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,xu=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,bu=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,yu=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Mu=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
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
}`,Su=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Eu=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,wu=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Tu=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Au=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Cu=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ru=`#if NUM_SPOT_LIGHT_COORDS > 0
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
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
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
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,Lu=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Pu=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Du=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Iu=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Uu=`#ifdef USE_SKINNING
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
#endif`,Nu=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ou=`#ifdef USE_SKINNING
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
#endif`,ku=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Fu=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,zu=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Bu=`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Gu=`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Hu=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Vu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ju=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$u=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Xu=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,qu=`uniform sampler2D t2D;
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
}`,Yu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ku=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ju=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qu=`#include <common>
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
}`,tf=`#if DEPTH_PACKING == 3200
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
	#endif
}`,ef=`#define DISTANCE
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
}`,nf=`#define DISTANCE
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
}`,sf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,af=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rf=`uniform float scale;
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
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,of=`uniform vec3 diffuse;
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
}`,lf=`#include <common>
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
}`,cf=`uniform vec3 diffuse;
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
}`,df=`#define LAMBERT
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
}`,hf=`#define LAMBERT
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
}`,uf=`#define MATCAP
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
}`,ff=`#define MATCAP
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
}`,pf=`#define NORMAL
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
}`,mf=`#define NORMAL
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
}`,gf=`#define PHONG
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
}`,_f=`#define PHONG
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
}`,vf=`#define STANDARD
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
}`,xf=`#define STANDARD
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
}`,bf=`#define TOON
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
}`,yf=`#define TOON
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
}`,Mf=`uniform float size;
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
}`,Sf=`uniform vec3 diffuse;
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
}`,Ef=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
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
}`,wf=`uniform vec3 color;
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
}`,Tf=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,Af=`uniform vec3 diffuse;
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
}`,Vt={alphahash_fragment:qd,alphahash_pars_fragment:Yd,alphamap_fragment:Kd,alphamap_pars_fragment:Zd,alphatest_fragment:Jd,alphatest_pars_fragment:Qd,aomap_fragment:th,aomap_pars_fragment:eh,batching_pars_vertex:nh,batching_vertex:ih,begin_vertex:sh,beginnormal_vertex:ah,bsdfs:rh,iridescence_fragment:oh,bumpmap_pars_fragment:lh,clipping_planes_fragment:ch,clipping_planes_pars_fragment:dh,clipping_planes_pars_vertex:hh,clipping_planes_vertex:uh,color_fragment:fh,color_pars_fragment:ph,color_pars_vertex:mh,color_vertex:gh,common:_h,cube_uv_reflection_fragment:vh,defaultnormal_vertex:xh,displacementmap_pars_vertex:bh,displacementmap_vertex:yh,emissivemap_fragment:Mh,emissivemap_pars_fragment:Sh,colorspace_fragment:Eh,colorspace_pars_fragment:wh,envmap_fragment:Th,envmap_common_pars_fragment:Ah,envmap_pars_fragment:Ch,envmap_pars_vertex:Rh,envmap_physical_pars_fragment:Gh,envmap_vertex:Lh,fog_vertex:Ph,fog_pars_vertex:Dh,fog_fragment:Ih,fog_pars_fragment:Uh,gradientmap_pars_fragment:Nh,lightmap_fragment:Oh,lightmap_pars_fragment:kh,lights_lambert_fragment:Fh,lights_lambert_pars_fragment:zh,lights_pars_begin:Bh,lights_toon_fragment:Hh,lights_toon_pars_fragment:Vh,lights_phong_fragment:Wh,lights_phong_pars_fragment:jh,lights_physical_fragment:$h,lights_physical_pars_fragment:Xh,lights_fragment_begin:qh,lights_fragment_maps:Yh,lights_fragment_end:Kh,logdepthbuf_fragment:Zh,logdepthbuf_pars_fragment:Jh,logdepthbuf_pars_vertex:Qh,logdepthbuf_vertex:tu,map_fragment:eu,map_pars_fragment:nu,map_particle_fragment:iu,map_particle_pars_fragment:su,metalnessmap_fragment:au,metalnessmap_pars_fragment:ru,morphcolor_vertex:ou,morphnormal_vertex:lu,morphtarget_pars_vertex:cu,morphtarget_vertex:du,normal_fragment_begin:hu,normal_fragment_maps:uu,normal_pars_fragment:fu,normal_pars_vertex:pu,normal_vertex:mu,normalmap_pars_fragment:gu,clearcoat_normal_fragment_begin:_u,clearcoat_normal_fragment_maps:vu,clearcoat_pars_fragment:xu,iridescence_pars_fragment:bu,opaque_fragment:yu,packing:Mu,premultiplied_alpha_fragment:Su,project_vertex:Eu,dithering_fragment:wu,dithering_pars_fragment:Tu,roughnessmap_fragment:Au,roughnessmap_pars_fragment:Cu,shadowmap_pars_fragment:Ru,shadowmap_pars_vertex:Lu,shadowmap_vertex:Pu,shadowmask_pars_fragment:Du,skinbase_vertex:Iu,skinning_pars_vertex:Uu,skinning_vertex:Nu,skinnormal_vertex:Ou,specularmap_fragment:ku,specularmap_pars_fragment:Fu,tonemapping_fragment:zu,tonemapping_pars_fragment:Bu,transmission_fragment:Gu,transmission_pars_fragment:Hu,uv_pars_fragment:Vu,uv_pars_vertex:Wu,uv_vertex:ju,worldpos_vertex:$u,background_vert:Xu,background_frag:qu,backgroundCube_vert:Yu,backgroundCube_frag:Ku,cube_vert:Zu,cube_frag:Ju,depth_vert:Qu,depth_frag:tf,distanceRGBA_vert:ef,distanceRGBA_frag:nf,equirect_vert:sf,equirect_frag:af,linedashed_vert:rf,linedashed_frag:of,meshbasic_vert:lf,meshbasic_frag:cf,meshlambert_vert:df,meshlambert_frag:hf,meshmatcap_vert:uf,meshmatcap_frag:ff,meshnormal_vert:pf,meshnormal_frag:mf,meshphong_vert:gf,meshphong_frag:_f,meshphysical_vert:vf,meshphysical_frag:xf,meshtoon_vert:bf,meshtoon_frag:yf,points_vert:Mf,points_frag:Sf,shadow_vert:Ef,shadow_frag:wf,sprite_vert:Tf,sprite_frag:Af},ct={common:{diffuse:{value:new kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xt}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xt},normalScale:{value:new bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new kt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0},uvTransform:{value:new Xt}},sprite:{diffuse:{value:new kt(16777215)},opacity:{value:1},center:{value:new bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}}},cn={basic:{uniforms:Oe([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.fog]),vertexShader:Vt.meshbasic_vert,fragmentShader:Vt.meshbasic_frag},lambert:{uniforms:Oe([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new kt(0)}}]),vertexShader:Vt.meshlambert_vert,fragmentShader:Vt.meshlambert_frag},phong:{uniforms:Oe([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new kt(0)},specular:{value:new kt(1118481)},shininess:{value:30}}]),vertexShader:Vt.meshphong_vert,fragmentShader:Vt.meshphong_frag},standard:{uniforms:Oe([ct.common,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.roughnessmap,ct.metalnessmap,ct.fog,ct.lights,{emissive:{value:new kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag},toon:{uniforms:Oe([ct.common,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.gradientmap,ct.fog,ct.lights,{emissive:{value:new kt(0)}}]),vertexShader:Vt.meshtoon_vert,fragmentShader:Vt.meshtoon_frag},matcap:{uniforms:Oe([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,{matcap:{value:null}}]),vertexShader:Vt.meshmatcap_vert,fragmentShader:Vt.meshmatcap_frag},points:{uniforms:Oe([ct.points,ct.fog]),vertexShader:Vt.points_vert,fragmentShader:Vt.points_frag},dashed:{uniforms:Oe([ct.common,ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Vt.linedashed_vert,fragmentShader:Vt.linedashed_frag},depth:{uniforms:Oe([ct.common,ct.displacementmap]),vertexShader:Vt.depth_vert,fragmentShader:Vt.depth_frag},normal:{uniforms:Oe([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,{opacity:{value:1}}]),vertexShader:Vt.meshnormal_vert,fragmentShader:Vt.meshnormal_frag},sprite:{uniforms:Oe([ct.sprite,ct.fog]),vertexShader:Vt.sprite_vert,fragmentShader:Vt.sprite_frag},background:{uniforms:{uvTransform:{value:new Xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Vt.background_vert,fragmentShader:Vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Vt.backgroundCube_vert,fragmentShader:Vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Vt.cube_vert,fragmentShader:Vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Vt.equirect_vert,fragmentShader:Vt.equirect_frag},distanceRGBA:{uniforms:Oe([ct.common,ct.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Vt.distanceRGBA_vert,fragmentShader:Vt.distanceRGBA_frag},shadow:{uniforms:Oe([ct.lights,ct.fog,{color:{value:new kt(0)},opacity:{value:1}}]),vertexShader:Vt.shadow_vert,fragmentShader:Vt.shadow_frag}};cn.physical={uniforms:Oe([cn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xt},clearcoatNormalScale:{value:new bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xt},sheen:{value:0},sheenColor:{value:new kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xt},transmissionSamplerSize:{value:new bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xt},attenuationDistance:{value:0},attenuationColor:{value:new kt(0)},specularColor:{value:new kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xt},anisotropyVector:{value:new bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xt}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag};const Es={r:0,b:0,g:0};function Cf(s,t,e,n,i,a,o){const r=new kt(0);let l=a===!0?0:1,c,d,h=null,p=0,m=null;function g(f,u){let y=!1,x=u.isScene===!0?u.background:null;x&&x.isTexture&&(x=(u.backgroundBlurriness>0?e:t).get(x)),x===null?_(r,l):x&&x.isColor&&(_(x,1),y=!0);const M=s.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,o):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||y)&&s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil),x&&(x.isCubeTexture||x.mapping===Ys)?(d===void 0&&(d=new Ft(new Xe(1,1,1),new zn({name:"BackgroundCubeMaterial",uniforms:zi(cn.backgroundCube.uniforms),vertexShader:cn.backgroundCube.vertexShader,fragmentShader:cn.backgroundCube.fragmentShader,side:Ve,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(L,T,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(d)),d.material.uniforms.envMap.value=x,d.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=u.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=u.backgroundIntensity,d.material.toneMapped=ie.getTransfer(x.colorSpace)!==ae,(h!==x||p!==x.version||m!==s.toneMapping)&&(d.material.needsUpdate=!0,h=x,p=x.version,m=s.toneMapping),d.layers.enableAll(),f.unshift(d,d.geometry,d.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new Ft(new ge(2,2),new zn({name:"BackgroundMaterial",uniforms:zi(cn.background.uniforms),vertexShader:cn.background.vertexShader,fragmentShader:cn.background.fragmentShader,side:Fn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=u.backgroundIntensity,c.material.toneMapped=ie.getTransfer(x.colorSpace)!==ae,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||p!==x.version||m!==s.toneMapping)&&(c.material.needsUpdate=!0,h=x,p=x.version,m=s.toneMapping),c.layers.enableAll(),f.unshift(c,c.geometry,c.material,0,0,null))}function _(f,u){f.getRGB(Es,Kl(s)),n.buffers.color.setClear(Es.r,Es.g,Es.b,u,o)}return{getClearColor:function(){return r},setClearColor:function(f,u=1){r.set(f),l=u,_(r,l)},getClearAlpha:function(){return l},setClearAlpha:function(f){l=f,_(r,l)},render:g}}function Rf(s,t,e,n){const i=s.getParameter(s.MAX_VERTEX_ATTRIBS),a=n.isWebGL2?null:t.get("OES_vertex_array_object"),o=n.isWebGL2||a!==null,r={},l=f(null);let c=l,d=!1;function h(I,V,z,Q,q){let J=!1;if(o){const tt=_(Q,z,V);c!==tt&&(c=tt,m(c.object)),J=u(I,Q,z,q),J&&y(I,Q,z,q)}else{const tt=V.wireframe===!0;(c.geometry!==Q.id||c.program!==z.id||c.wireframe!==tt)&&(c.geometry=Q.id,c.program=z.id,c.wireframe=tt,J=!0)}q!==null&&e.update(q,s.ELEMENT_ARRAY_BUFFER),(J||d)&&(d=!1,U(I,V,z,Q),q!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function p(){return n.isWebGL2?s.createVertexArray():a.createVertexArrayOES()}function m(I){return n.isWebGL2?s.bindVertexArray(I):a.bindVertexArrayOES(I)}function g(I){return n.isWebGL2?s.deleteVertexArray(I):a.deleteVertexArrayOES(I)}function _(I,V,z){const Q=z.wireframe===!0;let q=r[I.id];q===void 0&&(q={},r[I.id]=q);let J=q[V.id];J===void 0&&(J={},q[V.id]=J);let tt=J[Q];return tt===void 0&&(tt=f(p()),J[Q]=tt),tt}function f(I){const V=[],z=[],Q=[];for(let q=0;q<i;q++)V[q]=0,z[q]=0,Q[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:z,attributeDivisors:Q,object:I,attributes:{},index:null}}function u(I,V,z,Q){const q=c.attributes,J=V.attributes;let tt=0;const it=z.getAttributes();for(const ot in it)if(it[ot].location>=0){const W=q[ot];let et=J[ot];if(et===void 0&&(ot==="instanceMatrix"&&I.instanceMatrix&&(et=I.instanceMatrix),ot==="instanceColor"&&I.instanceColor&&(et=I.instanceColor)),W===void 0||W.attribute!==et||et&&W.data!==et.data)return!0;tt++}return c.attributesNum!==tt||c.index!==Q}function y(I,V,z,Q){const q={},J=V.attributes;let tt=0;const it=z.getAttributes();for(const ot in it)if(it[ot].location>=0){let W=J[ot];W===void 0&&(ot==="instanceMatrix"&&I.instanceMatrix&&(W=I.instanceMatrix),ot==="instanceColor"&&I.instanceColor&&(W=I.instanceColor));const et={};et.attribute=W,W&&W.data&&(et.data=W.data),q[ot]=et,tt++}c.attributes=q,c.attributesNum=tt,c.index=Q}function x(){const I=c.newAttributes;for(let V=0,z=I.length;V<z;V++)I[V]=0}function M(I){L(I,0)}function L(I,V){const z=c.newAttributes,Q=c.enabledAttributes,q=c.attributeDivisors;z[I]=1,Q[I]===0&&(s.enableVertexAttribArray(I),Q[I]=1),q[I]!==V&&((n.isWebGL2?s:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](I,V),q[I]=V)}function T(){const I=c.newAttributes,V=c.enabledAttributes;for(let z=0,Q=V.length;z<Q;z++)V[z]!==I[z]&&(s.disableVertexAttribArray(z),V[z]=0)}function w(I,V,z,Q,q,J,tt){tt===!0?s.vertexAttribIPointer(I,V,z,q,J):s.vertexAttribPointer(I,V,z,Q,q,J)}function U(I,V,z,Q){if(n.isWebGL2===!1&&(I.isInstancedMesh||Q.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;x();const q=Q.attributes,J=z.getAttributes(),tt=V.defaultAttributeValues;for(const it in J){const ot=J[it];if(ot.location>=0){let Rt=q[it];if(Rt===void 0&&(it==="instanceMatrix"&&I.instanceMatrix&&(Rt=I.instanceMatrix),it==="instanceColor"&&I.instanceColor&&(Rt=I.instanceColor)),Rt!==void 0){const W=Rt.normalized,et=Rt.itemSize,ut=e.get(Rt);if(ut===void 0)continue;const Et=ut.buffer,At=ut.type,mt=ut.bytesPerElement,qt=n.isWebGL2===!0&&(At===s.INT||At===s.UNSIGNED_INT||Rt.gpuType===Il);if(Rt.isInterleavedBufferAttribute){const It=Rt.data,N=It.stride,oe=Rt.offset;if(It.isInstancedInterleavedBuffer){for(let yt=0;yt<ot.locationSize;yt++)L(ot.location+yt,It.meshPerAttribute);I.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=It.meshPerAttribute*It.count)}else for(let yt=0;yt<ot.locationSize;yt++)M(ot.location+yt);s.bindBuffer(s.ARRAY_BUFFER,Et);for(let yt=0;yt<ot.locationSize;yt++)w(ot.location+yt,et/ot.locationSize,At,W,N*mt,(oe+et/ot.locationSize*yt)*mt,qt)}else{if(Rt.isInstancedBufferAttribute){for(let It=0;It<ot.locationSize;It++)L(ot.location+It,Rt.meshPerAttribute);I.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=Rt.meshPerAttribute*Rt.count)}else for(let It=0;It<ot.locationSize;It++)M(ot.location+It);s.bindBuffer(s.ARRAY_BUFFER,Et);for(let It=0;It<ot.locationSize;It++)w(ot.location+It,et/ot.locationSize,At,W,et*mt,et/ot.locationSize*It*mt,qt)}}else if(tt!==void 0){const W=tt[it];if(W!==void 0)switch(W.length){case 2:s.vertexAttrib2fv(ot.location,W);break;case 3:s.vertexAttrib3fv(ot.location,W);break;case 4:s.vertexAttrib4fv(ot.location,W);break;default:s.vertexAttrib1fv(ot.location,W)}}}}T()}function G(){F();for(const I in r){const V=r[I];for(const z in V){const Q=V[z];for(const q in Q)g(Q[q].object),delete Q[q];delete V[z]}delete r[I]}}function v(I){if(r[I.id]===void 0)return;const V=r[I.id];for(const z in V){const Q=V[z];for(const q in Q)g(Q[q].object),delete Q[q];delete V[z]}delete r[I.id]}function A(I){for(const V in r){const z=r[V];if(z[I.id]===void 0)continue;const Q=z[I.id];for(const q in Q)g(Q[q].object),delete Q[q];delete z[I.id]}}function F(){K(),d=!0,c!==l&&(c=l,m(c.object))}function K(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:h,reset:F,resetDefaultState:K,dispose:G,releaseStatesOfGeometry:v,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:M,disableUnusedAttributes:T}}function Lf(s,t,e,n){const i=n.isWebGL2;let a;function o(d){a=d}function r(d,h){s.drawArrays(a,d,h),e.update(h,a,1)}function l(d,h,p){if(p===0)return;let m,g;if(i)m=s,g="drawArraysInstanced";else if(m=t.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",m===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[g](a,d,h,p),e.update(h,a,p)}function c(d,h,p){if(p===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<p;g++)this.render(d[g],h[g]);else{m.multiDrawArraysWEBGL(a,d,0,h,0,p);let g=0;for(let _=0;_<p;_++)g+=h[_];e.update(g,a,1)}}this.setMode=o,this.render=r,this.renderInstances=l,this.renderMultiDraw=c}function Pf(s,t,e){let n;function i(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){const w=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(w){if(w==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}const o=typeof WebGL2RenderingContext<"u"&&s.constructor.name==="WebGL2RenderingContext";let r=e.precision!==void 0?e.precision:"highp";const l=a(r);l!==r&&(console.warn("THREE.WebGLRenderer:",r,"not supported, using",l,"instead."),r=l);const c=o||t.has("WEBGL_draw_buffers"),d=e.logarithmicDepthBuffer===!0,h=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),_=s.getParameter(s.MAX_VERTEX_ATTRIBS),f=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),u=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),x=p>0,M=o||t.has("OES_texture_float"),L=x&&M,T=o?s.getParameter(s.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:c,getMaxAnisotropy:i,getMaxPrecision:a,precision:r,logarithmicDepthBuffer:d,maxTextures:h,maxVertexTextures:p,maxTextureSize:m,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:f,maxVaryings:u,maxFragmentUniforms:y,vertexTextures:x,floatFragmentTextures:M,floatVertexTextures:L,maxSamples:T}}function Df(s){const t=this;let e=null,n=0,i=!1,a=!1;const o=new Dn,r=new Xt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,p){const m=h.length!==0||p||n!==0||i;return i=p,n=h.length,m},this.beginShadows=function(){a=!0,d(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(h,p){e=d(h,p,0)},this.setState=function(h,p,m){const g=h.clippingPlanes,_=h.clipIntersection,f=h.clipShadows,u=s.get(h);if(!i||g===null||g.length===0||a&&!f)a?d(null):c();else{const y=a?0:n,x=y*4;let M=u.clippingState||null;l.value=M,M=d(g,p,x,m);for(let L=0;L!==x;++L)M[L]=e[L];u.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function d(h,p,m,g){const _=h!==null?h.length:0;let f=null;if(_!==0){if(f=l.value,g!==!0||f===null){const u=m+_*4,y=p.matrixWorldInverse;r.getNormalMatrix(y),(f===null||f.length<u)&&(f=new Float32Array(u));for(let x=0,M=m;x!==_;++x,M+=4)o.copy(h[x]).applyMatrix4(y,r),o.normal.toArray(f,M),f[M+3]=o.constant}l.value=f,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,f}}function If(s){let t=new WeakMap;function e(o,r){return r===Qa?o.mapping=Oi:r===tr&&(o.mapping=ki),o}function n(o){if(o&&o.isTexture){const r=o.mapping;if(r===Qa||r===tr)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Wd(l.height);return c.fromEquirectangularTexture(s,o),t.set(o,c),o.addEventListener("dispose",i),e(c.texture,o.mapping)}else return null}}return o}function i(o){const r=o.target;r.removeEventListener("dispose",i);const l=t.get(r);l!==void 0&&(t.delete(r),l.dispose())}function a(){t=new WeakMap}return{get:n,dispose:a}}class br extends Zl{constructor(t=-1,e=1,n=1,i=-1,a=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=a,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,a,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=a,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let a=n-t,o=n+t,r=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,o=a+c*this.view.width,r-=d*this.view.offsetY,l=r-d*this.view.height}this.projectionMatrix.makeOrthographic(a,o,r,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Pi=4,Io=[.125,.215,.35,.446,.526,.582],Zn=20,Da=new br,Uo=new kt;let Ia=null,Ua=0,Na=0;const Yn=(1+Math.sqrt(5))/2,Ei=1/Yn,No=[new D(1,1,1),new D(-1,1,1),new D(1,1,-1),new D(-1,1,-1),new D(0,Yn,Ei),new D(0,Yn,-Ei),new D(Ei,0,Yn),new D(-Ei,0,Yn),new D(Yn,Ei,0),new D(-Yn,Ei,0)];class Oo{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){Ia=this._renderer.getRenderTarget(),Ua=this._renderer.getActiveCubeFace(),Na=this._renderer.getActiveMipmapLevel(),this._setSize(256);const a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(t,n,i,a),e>0&&this._blur(a,0,0,e),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zo(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fo(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ia,Ua,Na),t.scissorTest=!1,ws(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Oi||t.mapping===ki?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ia=this._renderer.getRenderTarget(),Ua=this._renderer.getActiveCubeFace(),Na=this._renderer.getActiveMipmapLevel();const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Be,minFilter:Be,generateMipmaps:!1,type:es,format:sn,colorSpace:yn,depthBuffer:!1},i=ko(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ko(t,e,n);const{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Uf(a)),this._blurMaterial=Nf(a,t,e)}return i}_compileMaterial(t){const e=new Ft(this._lodPlanes[0],t);this._renderer.compile(e,Da)}_sceneToCubeUV(t,e,n,i){const r=new Ge(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,p=d.toneMapping;d.getClearColor(Uo),d.toneMapping=Nn,d.autoClear=!1;const m=new Le({name:"PMREM.Background",side:Ve,depthWrite:!1,depthTest:!1}),g=new Ft(new Xe,m);let _=!1;const f=t.background;f?f.isColor&&(m.color.copy(f),t.background=null,_=!0):(m.color.copy(Uo),_=!0);for(let u=0;u<6;u++){const y=u%3;y===0?(r.up.set(0,l[u],0),r.lookAt(c[u],0,0)):y===1?(r.up.set(0,0,l[u]),r.lookAt(0,c[u],0)):(r.up.set(0,l[u],0),r.lookAt(0,0,c[u]));const x=this._cubeSize;ws(i,y*x,u>2?x:0,x,x),d.setRenderTarget(i),_&&d.render(g,r),d.render(t,r)}g.geometry.dispose(),g.material.dispose(),d.toneMapping=p,d.autoClear=h,t.background=f}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===Oi||t.mapping===ki;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=zo()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Fo());const a=i?this._cubemapMaterial:this._equirectMaterial,o=new Ft(this._lodPlanes[0],a),r=a.uniforms;r.envMap.value=t;const l=this._cubeSize;ws(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Da)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let i=1;i<this._lodPlanes.length;i++){const a=Math.sqrt(this._sigmas[i]*this._sigmas[i]-this._sigmas[i-1]*this._sigmas[i-1]),o=No[(i-1)%No.length];this._blur(t,i-1,i,a,o)}e.autoClear=n}_blur(t,e,n,i,a){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",a),this._halfBlur(o,t,n,n,i,"longitudinal",a)}_halfBlur(t,e,n,i,a,o,r){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,h=new Ft(this._lodPlanes[i],c),p=c.uniforms,m=this._sizeLods[n]-1,g=isFinite(a)?Math.PI/(2*m):2*Math.PI/(2*Zn-1),_=a/g,f=isFinite(a)?1+Math.floor(d*_):Zn;f>Zn&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${f} samples when the maximum is set to ${Zn}`);const u=[];let y=0;for(let w=0;w<Zn;++w){const U=w/_,G=Math.exp(-U*U/2);u.push(G),w===0?y+=G:w<f&&(y+=2*G)}for(let w=0;w<u.length;w++)u[w]=u[w]/y;p.envMap.value=t.texture,p.samples.value=f,p.weights.value=u,p.latitudinal.value=o==="latitudinal",r&&(p.poleAxis.value=r);const{_lodMax:x}=this;p.dTheta.value=g,p.mipInt.value=x-n;const M=this._sizeLods[i],L=3*M*(i>x-Pi?i-x+Pi:0),T=4*(this._cubeSize-M);ws(e,L,T,3*M,2*M),l.setRenderTarget(e),l.render(h,Da)}}function Uf(s){const t=[],e=[],n=[];let i=s;const a=s-Pi+1+Io.length;for(let o=0;o<a;o++){const r=Math.pow(2,i);e.push(r);let l=1/r;o>s-Pi?l=Io[o-s+Pi-1]:o===0&&(l=0),n.push(l);const c=1/(r-2),d=-c,h=1+c,p=[d,d,h,d,h,h,d,d,h,h,d,h],m=6,g=6,_=3,f=2,u=1,y=new Float32Array(_*g*m),x=new Float32Array(f*g*m),M=new Float32Array(u*g*m);for(let T=0;T<m;T++){const w=T%3*2/3-1,U=T>2?0:-1,G=[w,U,0,w+2/3,U,0,w+2/3,U+1,0,w,U,0,w+2/3,U+1,0,w,U+1,0];y.set(G,_*g*T),x.set(p,f*g*T);const v=[T,T,T,T,T,T];M.set(v,u*g*T)}const L=new De;L.setAttribute("position",new ln(y,_)),L.setAttribute("uv",new ln(x,f)),L.setAttribute("faceIndex",new ln(M,u)),t.push(L),i>Pi&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function ko(s,t,e){const n=new ii(s,t,e);return n.texture.mapping=Ys,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ws(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function Nf(s,t,e){const n=new Float32Array(Zn),i=new D(0,1,0);return new zn({name:"SphericalGaussianBlur",defines:{n:Zn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:yr(),fragmentShader:`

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
		`,blending:Un,depthTest:!1,depthWrite:!1})}function Fo(){return new zn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:yr(),fragmentShader:`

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
		`,blending:Un,depthTest:!1,depthWrite:!1})}function zo(){return new zn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:yr(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Un,depthTest:!1,depthWrite:!1})}function yr(){return`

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
	`}function Of(s){let t=new WeakMap,e=null;function n(r){if(r&&r.isTexture){const l=r.mapping,c=l===Qa||l===tr,d=l===Oi||l===ki;if(c||d)if(r.isRenderTargetTexture&&r.needsPMREMUpdate===!0){r.needsPMREMUpdate=!1;let h=t.get(r);return e===null&&(e=new Oo(s)),h=c?e.fromEquirectangular(r,h):e.fromCubemap(r,h),t.set(r,h),h.texture}else{if(t.has(r))return t.get(r).texture;{const h=r.image;if(c&&h&&h.height>0||d&&h&&i(h)){e===null&&(e=new Oo(s));const p=c?e.fromEquirectangular(r):e.fromCubemap(r);return t.set(r,p),r.addEventListener("dispose",a),p.texture}else return null}}}return r}function i(r){let l=0;const c=6;for(let d=0;d<c;d++)r[d]!==void 0&&l++;return l===c}function a(r){const l=r.target;l.removeEventListener("dispose",a);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function kf(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){const i=e(n);return i===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Ff(s,t,e,n){const i={},a=new WeakMap;function o(h){const p=h.target;p.index!==null&&t.remove(p.index);for(const g in p.attributes)t.remove(p.attributes[g]);for(const g in p.morphAttributes){const _=p.morphAttributes[g];for(let f=0,u=_.length;f<u;f++)t.remove(_[f])}p.removeEventListener("dispose",o),delete i[p.id];const m=a.get(p);m&&(t.remove(m),a.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function r(h,p){return i[p.id]===!0||(p.addEventListener("dispose",o),i[p.id]=!0,e.memory.geometries++),p}function l(h){const p=h.attributes;for(const g in p)t.update(p[g],s.ARRAY_BUFFER);const m=h.morphAttributes;for(const g in m){const _=m[g];for(let f=0,u=_.length;f<u;f++)t.update(_[f],s.ARRAY_BUFFER)}}function c(h){const p=[],m=h.index,g=h.attributes.position;let _=0;if(m!==null){const y=m.array;_=m.version;for(let x=0,M=y.length;x<M;x+=3){const L=y[x+0],T=y[x+1],w=y[x+2];p.push(L,T,T,w,w,L)}}else if(g!==void 0){const y=g.array;_=g.version;for(let x=0,M=y.length/3-1;x<M;x+=3){const L=x+0,T=x+1,w=x+2;p.push(L,T,T,w,w,L)}}else return;const f=new(Vl(p)?Yl:ql)(p,1);f.version=_;const u=a.get(h);u&&t.remove(u),a.set(h,f)}function d(h){const p=a.get(h);if(p){const m=h.index;m!==null&&p.version<m.version&&c(h)}else c(h);return a.get(h)}return{get:r,update:l,getWireframeAttribute:d}}function zf(s,t,e,n){const i=n.isWebGL2;let a;function o(m){a=m}let r,l;function c(m){r=m.type,l=m.bytesPerElement}function d(m,g){s.drawElements(a,g,r,m*l),e.update(g,a,1)}function h(m,g,_){if(_===0)return;let f,u;if(i)f=s,u="drawElementsInstanced";else if(f=t.get("ANGLE_instanced_arrays"),u="drawElementsInstancedANGLE",f===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}f[u](a,g,r,m*l,_),e.update(g,a,_)}function p(m,g,_){if(_===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let u=0;u<_;u++)this.render(m[u]/l,g[u]);else{f.multiDrawElementsWEBGL(a,g,0,r,m,0,_);let u=0;for(let y=0;y<_;y++)u+=g[y];e.update(u,a,1)}}this.setMode=o,this.setIndex=c,this.render=d,this.renderInstances=h,this.renderMultiDraw=p}function Bf(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,o,r){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=r*(a/3);break;case s.LINES:e.lines+=r*(a/2);break;case s.LINE_STRIP:e.lines+=r*(a-1);break;case s.LINE_LOOP:e.lines+=r*a;break;case s.POINTS:e.points+=r*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Gf(s,t){return s[0]-t[0]}function Hf(s,t){return Math.abs(t[1])-Math.abs(s[1])}function Vf(s,t,e){const n={},i=new Float32Array(8),a=new WeakMap,o=new Ee,r=[];for(let c=0;c<8;c++)r[c]=[c,0];function l(c,d,h){const p=c.morphTargetInfluences;if(t.isWebGL2===!0){const g=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,_=g!==void 0?g.length:0;let f=a.get(d);if(f===void 0||f.count!==_){let V=function(){K.dispose(),a.delete(d),d.removeEventListener("dispose",V)};var m=V;f!==void 0&&f.texture.dispose();const x=d.morphAttributes.position!==void 0,M=d.morphAttributes.normal!==void 0,L=d.morphAttributes.color!==void 0,T=d.morphAttributes.position||[],w=d.morphAttributes.normal||[],U=d.morphAttributes.color||[];let G=0;x===!0&&(G=1),M===!0&&(G=2),L===!0&&(G=3);let v=d.attributes.position.count*G,A=1;v>t.maxTextureSize&&(A=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);const F=new Float32Array(v*A*4*_),K=new $l(F,v,A,_);K.type=xn,K.needsUpdate=!0;const I=G*4;for(let z=0;z<_;z++){const Q=T[z],q=w[z],J=U[z],tt=v*A*4*z;for(let it=0;it<Q.count;it++){const ot=it*I;x===!0&&(o.fromBufferAttribute(Q,it),F[tt+ot+0]=o.x,F[tt+ot+1]=o.y,F[tt+ot+2]=o.z,F[tt+ot+3]=0),M===!0&&(o.fromBufferAttribute(q,it),F[tt+ot+4]=o.x,F[tt+ot+5]=o.y,F[tt+ot+6]=o.z,F[tt+ot+7]=0),L===!0&&(o.fromBufferAttribute(J,it),F[tt+ot+8]=o.x,F[tt+ot+9]=o.y,F[tt+ot+10]=o.z,F[tt+ot+11]=J.itemSize===4?o.w:1)}}f={count:_,texture:K,size:new bt(v,A)},a.set(d,f),d.addEventListener("dispose",V)}let u=0;for(let x=0;x<p.length;x++)u+=p[x];const y=d.morphTargetsRelative?1:1-u;h.getUniforms().setValue(s,"morphTargetBaseInfluence",y),h.getUniforms().setValue(s,"morphTargetInfluences",p),h.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),h.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}else{const g=p===void 0?0:p.length;let _=n[d.id];if(_===void 0||_.length!==g){_=[];for(let M=0;M<g;M++)_[M]=[M,0];n[d.id]=_}for(let M=0;M<g;M++){const L=_[M];L[0]=M,L[1]=p[M]}_.sort(Hf);for(let M=0;M<8;M++)M<g&&_[M][1]?(r[M][0]=_[M][0],r[M][1]=_[M][1]):(r[M][0]=Number.MAX_SAFE_INTEGER,r[M][1]=0);r.sort(Gf);const f=d.morphAttributes.position,u=d.morphAttributes.normal;let y=0;for(let M=0;M<8;M++){const L=r[M],T=L[0],w=L[1];T!==Number.MAX_SAFE_INTEGER&&w?(f&&d.getAttribute("morphTarget"+M)!==f[T]&&d.setAttribute("morphTarget"+M,f[T]),u&&d.getAttribute("morphNormal"+M)!==u[T]&&d.setAttribute("morphNormal"+M,u[T]),i[M]=w,y+=w):(f&&d.hasAttribute("morphTarget"+M)===!0&&d.deleteAttribute("morphTarget"+M),u&&d.hasAttribute("morphNormal"+M)===!0&&d.deleteAttribute("morphNormal"+M),i[M]=0)}const x=d.morphTargetsRelative?1:1-y;h.getUniforms().setValue(s,"morphTargetBaseInfluence",x),h.getUniforms().setValue(s,"morphTargetInfluences",i)}}return{update:l}}function Wf(s,t,e,n){let i=new WeakMap;function a(l){const c=n.render.frame,d=l.geometry,h=t.get(l,d);if(i.get(h)!==c&&(t.update(h),i.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",r)===!1&&l.addEventListener("dispose",r),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const p=l.skeleton;i.get(p)!==c&&(p.update(),i.set(p,c))}return h}function o(){i=new WeakMap}function r(l){const c=l.target;c.removeEventListener("dispose",r),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:a,dispose:o}}class tc extends ze{constructor(t,e,n,i,a,o,r,l,c,d){if(d=d!==void 0?d:ti,d!==ti&&d!==Fi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&d===ti&&(n=In),n===void 0&&d===Fi&&(n=Qn),super(null,i,a,o,r,l,d,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=r!==void 0?r:ke,this.minFilter=l!==void 0?l:ke,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const ec=new ze,nc=new tc(1,1);nc.compareFunction=Hl;const ic=new $l,sc=new Ad,ac=new Jl,Bo=[],Go=[],Ho=new Float32Array(16),Vo=new Float32Array(9),Wo=new Float32Array(4);function Gi(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let a=Bo[i];if(a===void 0&&(a=new Float32Array(i),Bo[i]=a),t!==0){n.toArray(a,0);for(let o=1,r=0;o!==t;++o)r+=e,s[o].toArray(a,r)}return a}function be(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function ye(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Qs(s,t){let e=Go[t];e===void 0&&(e=new Int32Array(t),Go[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function jf(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function $f(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;s.uniform2fv(this.addr,t),ye(e,t)}}function Xf(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(be(e,t))return;s.uniform3fv(this.addr,t),ye(e,t)}}function qf(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;s.uniform4fv(this.addr,t),ye(e,t)}}function Yf(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(be(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),ye(e,t)}else{if(be(e,n))return;Wo.set(n),s.uniformMatrix2fv(this.addr,!1,Wo),ye(e,n)}}function Kf(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(be(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),ye(e,t)}else{if(be(e,n))return;Vo.set(n),s.uniformMatrix3fv(this.addr,!1,Vo),ye(e,n)}}function Zf(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(be(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),ye(e,t)}else{if(be(e,n))return;Ho.set(n),s.uniformMatrix4fv(this.addr,!1,Ho),ye(e,n)}}function Jf(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Qf(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;s.uniform2iv(this.addr,t),ye(e,t)}}function tp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(be(e,t))return;s.uniform3iv(this.addr,t),ye(e,t)}}function ep(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;s.uniform4iv(this.addr,t),ye(e,t)}}function np(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function ip(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;s.uniform2uiv(this.addr,t),ye(e,t)}}function sp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(be(e,t))return;s.uniform3uiv(this.addr,t),ye(e,t)}}function ap(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;s.uniform4uiv(this.addr,t),ye(e,t)}}function rp(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);const a=this.type===s.SAMPLER_2D_SHADOW?nc:ec;e.setTexture2D(t||a,i)}function op(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||sc,i)}function lp(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||ac,i)}function cp(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||ic,i)}function dp(s){switch(s){case 5126:return jf;case 35664:return $f;case 35665:return Xf;case 35666:return qf;case 35674:return Yf;case 35675:return Kf;case 35676:return Zf;case 5124:case 35670:return Jf;case 35667:case 35671:return Qf;case 35668:case 35672:return tp;case 35669:case 35673:return ep;case 5125:return np;case 36294:return ip;case 36295:return sp;case 36296:return ap;case 35678:case 36198:case 36298:case 36306:case 35682:return rp;case 35679:case 36299:case 36307:return op;case 35680:case 36300:case 36308:case 36293:return lp;case 36289:case 36303:case 36311:case 36292:return cp}}function hp(s,t){s.uniform1fv(this.addr,t)}function up(s,t){const e=Gi(t,this.size,2);s.uniform2fv(this.addr,e)}function fp(s,t){const e=Gi(t,this.size,3);s.uniform3fv(this.addr,e)}function pp(s,t){const e=Gi(t,this.size,4);s.uniform4fv(this.addr,e)}function mp(s,t){const e=Gi(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function gp(s,t){const e=Gi(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function _p(s,t){const e=Gi(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function vp(s,t){s.uniform1iv(this.addr,t)}function xp(s,t){s.uniform2iv(this.addr,t)}function bp(s,t){s.uniform3iv(this.addr,t)}function yp(s,t){s.uniform4iv(this.addr,t)}function Mp(s,t){s.uniform1uiv(this.addr,t)}function Sp(s,t){s.uniform2uiv(this.addr,t)}function Ep(s,t){s.uniform3uiv(this.addr,t)}function wp(s,t){s.uniform4uiv(this.addr,t)}function Tp(s,t,e){const n=this.cache,i=t.length,a=Qs(e,i);be(n,a)||(s.uniform1iv(this.addr,a),ye(n,a));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||ec,a[o])}function Ap(s,t,e){const n=this.cache,i=t.length,a=Qs(e,i);be(n,a)||(s.uniform1iv(this.addr,a),ye(n,a));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||sc,a[o])}function Cp(s,t,e){const n=this.cache,i=t.length,a=Qs(e,i);be(n,a)||(s.uniform1iv(this.addr,a),ye(n,a));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||ac,a[o])}function Rp(s,t,e){const n=this.cache,i=t.length,a=Qs(e,i);be(n,a)||(s.uniform1iv(this.addr,a),ye(n,a));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||ic,a[o])}function Lp(s){switch(s){case 5126:return hp;case 35664:return up;case 35665:return fp;case 35666:return pp;case 35674:return mp;case 35675:return gp;case 35676:return _p;case 5124:case 35670:return vp;case 35667:case 35671:return xp;case 35668:case 35672:return bp;case 35669:case 35673:return yp;case 5125:return Mp;case 36294:return Sp;case 36295:return Ep;case 36296:return wp;case 35678:case 36198:case 36298:case 36306:case 35682:return Tp;case 35679:case 36299:case 36307:return Ap;case 35680:case 36300:case 36308:case 36293:return Cp;case 36289:case 36303:case 36311:case 36292:return Rp}}class Pp{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=dp(e.type)}}class Dp{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Lp(e.type)}}class Ip{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let a=0,o=i.length;a!==o;++a){const r=i[a];r.setValue(t,e[r.id],n)}}}const Oa=/(\w+)(\])?(\[|\.)?/g;function jo(s,t){s.seq.push(t),s.map[t.id]=t}function Up(s,t,e){const n=s.name,i=n.length;for(Oa.lastIndex=0;;){const a=Oa.exec(n),o=Oa.lastIndex;let r=a[1];const l=a[2]==="]",c=a[3];if(l&&(r=r|0),c===void 0||c==="["&&o+2===i){jo(e,c===void 0?new Pp(r,s,t):new Dp(r,s,t));break}else{let h=e.map[r];h===void 0&&(h=new Ip(r),jo(e,h)),e=h}}}class ks{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const a=t.getActiveUniform(e,i),o=t.getUniformLocation(e,a.name);Up(a,o,this)}}setValue(t,e,n,i){const a=this.map[e];a!==void 0&&a.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let a=0,o=e.length;a!==o;++a){const r=e[a],l=n[r.id];l.needsUpdate!==!1&&r.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,a=t.length;i!==a;++i){const o=t[i];o.id in e&&n.push(o)}return n}}function $o(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const Np=37297;let Op=0;function kp(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let o=i;o<a;o++){const r=o+1;n.push(`${r===t?">":" "} ${r}: ${e[o]}`)}return n.join(`
`)}function Fp(s){const t=ie.getPrimaries(ie.workingColorSpace),e=ie.getPrimaries(s);let n;switch(t===e?n="":t===Hs&&e===Gs?n="LinearDisplayP3ToLinearSRGB":t===Gs&&e===Hs&&(n="LinearSRGBToLinearDisplayP3"),s){case yn:case Ks:return[n,"LinearTransferOETF"];case _e:case _r:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",s),[n,"LinearTransferOETF"]}}function Xo(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";const a=/ERROR: 0:(\d+)/.exec(i);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+i+`

`+kp(s.getShaderSource(t),o)}else return i}function zp(s,t){const e=Fp(t);return`vec4 ${s}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function Bp(s,t){let e;switch(t){case Zc:e="Linear";break;case Jc:e="Reinhard";break;case Qc:e="OptimizedCineon";break;case Pl:e="ACESFilmic";break;case ed:e="AgX";break;case td:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function Gp(s){return[s.extensionDerivatives||s.envMapCubeUVHeight||s.bumpMap||s.normalMapTangentSpace||s.clearcoatNormalMap||s.flatShading||s.alphaToCoverage||s.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(s.extensionFragDepth||s.logarithmicDepthBuffer)&&s.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",s.extensionDrawBuffers&&s.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(s.extensionShaderTextureLOD||s.envMap||s.transmission)&&s.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Di).join(`
`)}function Hp(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Di).join(`
`)}function Vp(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Wp(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const a=s.getActiveAttrib(t,i),o=a.name;let r=1;a.type===s.FLOAT_MAT2&&(r=2),a.type===s.FLOAT_MAT3&&(r=3),a.type===s.FLOAT_MAT4&&(r=4),e[o]={type:a.type,location:s.getAttribLocation(t,o),locationSize:r}}return e}function Di(s){return s!==""}function qo(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Yo(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const jp=/^[ \t]*#include +<([\w\d./]+)>/gm;function or(s){return s.replace(jp,Xp)}const $p=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function Xp(s,t){let e=Vt[t];if(e===void 0){const n=$p.get(t);if(n!==void 0)e=Vt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return or(e)}const qp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ko(s){return s.replace(qp,Yp)}function Yp(s,t,e,n){let i="";for(let a=parseInt(t);a<parseInt(e);a++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return i}function Zo(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	`;return s.isWebGL2&&(t+=`precision ${s.precision} sampler3D;
		precision ${s.precision} sampler2DArray;
		precision ${s.precision} sampler2DShadow;
		precision ${s.precision} samplerCubeShadow;
		precision ${s.precision} sampler2DArrayShadow;
		precision ${s.precision} isampler2D;
		precision ${s.precision} isampler3D;
		precision ${s.precision} isamplerCube;
		precision ${s.precision} isampler2DArray;
		precision ${s.precision} usampler2D;
		precision ${s.precision} usampler3D;
		precision ${s.precision} usamplerCube;
		precision ${s.precision} usampler2DArray;
		`),s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Kp(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Cl?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Rl?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===vn&&(t="SHADOWMAP_TYPE_VSM"),t}function Zp(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Oi:case ki:t="ENVMAP_TYPE_CUBE";break;case Ys:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Jp(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case ki:t="ENVMAP_MODE_REFRACTION";break}return t}function Qp(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Ll:t="ENVMAP_BLENDING_MULTIPLY";break;case Yc:t="ENVMAP_BLENDING_MIX";break;case Kc:t="ENVMAP_BLENDING_ADD";break}return t}function tm(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function em(s,t,e,n){const i=s.getContext(),a=e.defines;let o=e.vertexShader,r=e.fragmentShader;const l=Kp(e),c=Zp(e),d=Jp(e),h=Qp(e),p=tm(e),m=e.isWebGL2?"":Gp(e),g=Hp(e),_=Vp(a),f=i.createProgram();let u,y,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Di).join(`
`),u.length>0&&(u+=`
`),y=[m,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Di).join(`
`),y.length>0&&(y+=`
`)):(u=[Zo(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Di).join(`
`),y=[m,Zo(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+d:"",e.envMap?"#define "+h:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Nn?"#define TONE_MAPPING":"",e.toneMapping!==Nn?Vt.tonemapping_pars_fragment:"",e.toneMapping!==Nn?Bp("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Vt.colorspace_pars_fragment,zp("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Di).join(`
`)),o=or(o),o=qo(o,e),o=Yo(o,e),r=or(r),r=qo(r,e),r=Yo(r,e),o=Ko(o),r=Ko(r),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,u=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+u,y=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===fo?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===fo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);const M=x+u+o,L=x+y+r,T=$o(i,i.VERTEX_SHADER,M),w=$o(i,i.FRAGMENT_SHADER,L);i.attachShader(f,T),i.attachShader(f,w),e.index0AttributeName!==void 0?i.bindAttribLocation(f,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(f,0,"position"),i.linkProgram(f);function U(F){if(s.debug.checkShaderErrors){const K=i.getProgramInfoLog(f).trim(),I=i.getShaderInfoLog(T).trim(),V=i.getShaderInfoLog(w).trim();let z=!0,Q=!0;if(i.getProgramParameter(f,i.LINK_STATUS)===!1)if(z=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,f,T,w);else{const q=Xo(i,T,"vertex"),J=Xo(i,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(f,i.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+K+`
`+q+`
`+J)}else K!==""?console.warn("THREE.WebGLProgram: Program Info Log:",K):(I===""||V==="")&&(Q=!1);Q&&(F.diagnostics={runnable:z,programLog:K,vertexShader:{log:I,prefix:u},fragmentShader:{log:V,prefix:y}})}i.deleteShader(T),i.deleteShader(w),G=new ks(i,f),v=Wp(i,f)}let G;this.getUniforms=function(){return G===void 0&&U(this),G};let v;this.getAttributes=function(){return v===void 0&&U(this),v};let A=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=i.getProgramParameter(f,Np)),A},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(f),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Op++,this.cacheKey=t,this.usedTimes=1,this.program=f,this.vertexShader=T,this.fragmentShader=w,this}let nm=0;class im{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),a=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(a)===!1&&(o.add(a),a.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new sm(t),e.set(t,n)),n}}class sm{constructor(t){this.id=nm++,this.code=t,this.usedTimes=0}}function am(s,t,e,n,i,a,o){const r=new vr,l=new im,c=new Set,d=[],h=i.isWebGL2,p=i.logarithmicDepthBuffer,m=i.vertexTextures;let g=i.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(v){return c.add(v),v===0?"uv":`uv${v}`}function u(v,A,F,K,I){const V=K.fog,z=I.geometry,Q=v.isMeshStandardMaterial?K.environment:null,q=(v.isMeshStandardMaterial?e:t).get(v.envMap||Q),J=q&&q.mapping===Ys?q.image.height:null,tt=_[v.type];v.precision!==null&&(g=i.getMaxPrecision(v.precision),g!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",g,"instead."));const it=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,ot=it!==void 0?it.length:0;let Rt=0;z.morphAttributes.position!==void 0&&(Rt=1),z.morphAttributes.normal!==void 0&&(Rt=2),z.morphAttributes.color!==void 0&&(Rt=3);let W,et,ut,Et;if(tt){const Kt=cn[tt];W=Kt.vertexShader,et=Kt.fragmentShader}else W=v.vertexShader,et=v.fragmentShader,l.update(v),ut=l.getVertexShaderID(v),Et=l.getFragmentShaderID(v);const At=s.getRenderTarget(),mt=I.isInstancedMesh===!0,qt=I.isBatchedMesh===!0,It=!!v.map,N=!!v.matcap,oe=!!q,yt=!!v.aoMap,Lt=!!v.lightMap,_t=!!v.bumpMap,ee=!!v.normalMap,Ut=!!v.displacementMap,E=!!v.emissiveMap,b=!!v.metalnessMap,P=!!v.roughnessMap,k=v.anisotropy>0,$=v.clearcoat>0,X=v.iridescence>0,lt=v.sheen>0,at=v.transmission>0,dt=k&&!!v.anisotropyMap,xt=$&&!!v.clearcoatMap,Pt=$&&!!v.clearcoatNormalMap,Z=$&&!!v.clearcoatRoughnessMap,Yt=X&&!!v.iridescenceMap,zt=X&&!!v.iridescenceThicknessMap,Nt=lt&&!!v.sheenColorMap,wt=lt&&!!v.sheenRoughnessMap,ft=!!v.specularMap,Gt=!!v.specularColorMap,R=!!v.specularIntensityMap,rt=at&&!!v.transmissionMap,ht=at&&!!v.thicknessMap,Tt=!!v.gradientMap,C=!!v.alphaMap,st=v.alphaTest>0,nt=!!v.alphaHash,vt=!!v.extensions;let Ct=Nn;v.toneMapped&&(At===null||At.isXRRenderTarget===!0)&&(Ct=s.toneMapping);const Jt={isWebGL2:h,shaderID:tt,shaderType:v.type,shaderName:v.name,vertexShader:W,fragmentShader:et,defines:v.defines,customVertexShaderID:ut,customFragmentShaderID:Et,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:g,batching:qt,instancing:mt,instancingColor:mt&&I.instanceColor!==null,supportsVertexTextures:m,outputColorSpace:At===null?s.outputColorSpace:At.isXRRenderTarget===!0?At.texture.colorSpace:yn,alphaToCoverage:!!v.alphaToCoverage,map:It,matcap:N,envMap:oe,envMapMode:oe&&q.mapping,envMapCubeUVHeight:J,aoMap:yt,lightMap:Lt,bumpMap:_t,normalMap:ee,displacementMap:m&&Ut,emissiveMap:E,normalMapObjectSpace:ee&&v.normalMapType===ud,normalMapTangentSpace:ee&&v.normalMapType===Gl,metalnessMap:b,roughnessMap:P,anisotropy:k,anisotropyMap:dt,clearcoat:$,clearcoatMap:xt,clearcoatNormalMap:Pt,clearcoatRoughnessMap:Z,iridescence:X,iridescenceMap:Yt,iridescenceThicknessMap:zt,sheen:lt,sheenColorMap:Nt,sheenRoughnessMap:wt,specularMap:ft,specularColorMap:Gt,specularIntensityMap:R,transmission:at,transmissionMap:rt,thicknessMap:ht,gradientMap:Tt,opaque:v.transparent===!1&&v.blending===Ii&&v.alphaToCoverage===!1,alphaMap:C,alphaTest:st,alphaHash:nt,combine:v.combine,mapUv:It&&f(v.map.channel),aoMapUv:yt&&f(v.aoMap.channel),lightMapUv:Lt&&f(v.lightMap.channel),bumpMapUv:_t&&f(v.bumpMap.channel),normalMapUv:ee&&f(v.normalMap.channel),displacementMapUv:Ut&&f(v.displacementMap.channel),emissiveMapUv:E&&f(v.emissiveMap.channel),metalnessMapUv:b&&f(v.metalnessMap.channel),roughnessMapUv:P&&f(v.roughnessMap.channel),anisotropyMapUv:dt&&f(v.anisotropyMap.channel),clearcoatMapUv:xt&&f(v.clearcoatMap.channel),clearcoatNormalMapUv:Pt&&f(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&f(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Yt&&f(v.iridescenceMap.channel),iridescenceThicknessMapUv:zt&&f(v.iridescenceThicknessMap.channel),sheenColorMapUv:Nt&&f(v.sheenColorMap.channel),sheenRoughnessMapUv:wt&&f(v.sheenRoughnessMap.channel),specularMapUv:ft&&f(v.specularMap.channel),specularColorMapUv:Gt&&f(v.specularColorMap.channel),specularIntensityMapUv:R&&f(v.specularIntensityMap.channel),transmissionMapUv:rt&&f(v.transmissionMap.channel),thicknessMapUv:ht&&f(v.thicknessMap.channel),alphaMapUv:C&&f(v.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(ee||k),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!z.attributes.uv&&(It||C),fog:!!V,useFog:v.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:p,skinning:I.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:ot,morphTextureStride:Rt,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:s.shadowMap.enabled&&F.length>0,shadowMapType:s.shadowMap.type,toneMapping:Ct,useLegacyLights:s._useLegacyLights,decodeVideoTexture:It&&v.map.isVideoTexture===!0&&ie.getTransfer(v.map.colorSpace)===ae,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===dn,flipSided:v.side===Ve,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionDerivatives:vt&&v.extensions.derivatives===!0,extensionFragDepth:vt&&v.extensions.fragDepth===!0,extensionDrawBuffers:vt&&v.extensions.drawBuffers===!0,extensionShaderTextureLOD:vt&&v.extensions.shaderTextureLOD===!0,extensionClipCullDistance:vt&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:vt&&v.extensions.multiDraw===!0&&n.has("WEBGL_multi_draw"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Jt.vertexUv1s=c.has(1),Jt.vertexUv2s=c.has(2),Jt.vertexUv3s=c.has(3),c.clear(),Jt}function y(v){const A=[];if(v.shaderID?A.push(v.shaderID):(A.push(v.customVertexShaderID),A.push(v.customFragmentShaderID)),v.defines!==void 0)for(const F in v.defines)A.push(F),A.push(v.defines[F]);return v.isRawShaderMaterial===!1&&(x(A,v),M(A,v),A.push(s.outputColorSpace)),A.push(v.customProgramCacheKey),A.join()}function x(v,A){v.push(A.precision),v.push(A.outputColorSpace),v.push(A.envMapMode),v.push(A.envMapCubeUVHeight),v.push(A.mapUv),v.push(A.alphaMapUv),v.push(A.lightMapUv),v.push(A.aoMapUv),v.push(A.bumpMapUv),v.push(A.normalMapUv),v.push(A.displacementMapUv),v.push(A.emissiveMapUv),v.push(A.metalnessMapUv),v.push(A.roughnessMapUv),v.push(A.anisotropyMapUv),v.push(A.clearcoatMapUv),v.push(A.clearcoatNormalMapUv),v.push(A.clearcoatRoughnessMapUv),v.push(A.iridescenceMapUv),v.push(A.iridescenceThicknessMapUv),v.push(A.sheenColorMapUv),v.push(A.sheenRoughnessMapUv),v.push(A.specularMapUv),v.push(A.specularColorMapUv),v.push(A.specularIntensityMapUv),v.push(A.transmissionMapUv),v.push(A.thicknessMapUv),v.push(A.combine),v.push(A.fogExp2),v.push(A.sizeAttenuation),v.push(A.morphTargetsCount),v.push(A.morphAttributeCount),v.push(A.numDirLights),v.push(A.numPointLights),v.push(A.numSpotLights),v.push(A.numSpotLightMaps),v.push(A.numHemiLights),v.push(A.numRectAreaLights),v.push(A.numDirLightShadows),v.push(A.numPointLightShadows),v.push(A.numSpotLightShadows),v.push(A.numSpotLightShadowsWithMaps),v.push(A.numLightProbes),v.push(A.shadowMapType),v.push(A.toneMapping),v.push(A.numClippingPlanes),v.push(A.numClipIntersection),v.push(A.depthPacking)}function M(v,A){r.disableAll(),A.isWebGL2&&r.enable(0),A.supportsVertexTextures&&r.enable(1),A.instancing&&r.enable(2),A.instancingColor&&r.enable(3),A.matcap&&r.enable(4),A.envMap&&r.enable(5),A.normalMapObjectSpace&&r.enable(6),A.normalMapTangentSpace&&r.enable(7),A.clearcoat&&r.enable(8),A.iridescence&&r.enable(9),A.alphaTest&&r.enable(10),A.vertexColors&&r.enable(11),A.vertexAlphas&&r.enable(12),A.vertexUv1s&&r.enable(13),A.vertexUv2s&&r.enable(14),A.vertexUv3s&&r.enable(15),A.vertexTangents&&r.enable(16),A.anisotropy&&r.enable(17),A.alphaHash&&r.enable(18),A.batching&&r.enable(19),v.push(r.mask),r.disableAll(),A.fog&&r.enable(0),A.useFog&&r.enable(1),A.flatShading&&r.enable(2),A.logarithmicDepthBuffer&&r.enable(3),A.skinning&&r.enable(4),A.morphTargets&&r.enable(5),A.morphNormals&&r.enable(6),A.morphColors&&r.enable(7),A.premultipliedAlpha&&r.enable(8),A.shadowMapEnabled&&r.enable(9),A.useLegacyLights&&r.enable(10),A.doubleSided&&r.enable(11),A.flipSided&&r.enable(12),A.useDepthPacking&&r.enable(13),A.dithering&&r.enable(14),A.transmission&&r.enable(15),A.sheen&&r.enable(16),A.opaque&&r.enable(17),A.pointsUvs&&r.enable(18),A.decodeVideoTexture&&r.enable(19),A.alphaToCoverage&&r.enable(20),v.push(r.mask)}function L(v){const A=_[v.type];let F;if(A){const K=cn[A];F=Bd.clone(K.uniforms)}else F=v.uniforms;return F}function T(v,A){let F;for(let K=0,I=d.length;K<I;K++){const V=d[K];if(V.cacheKey===A){F=V,++F.usedTimes;break}}return F===void 0&&(F=new em(s,A,v,a),d.push(F)),F}function w(v){if(--v.usedTimes===0){const A=d.indexOf(v);d[A]=d[d.length-1],d.pop(),v.destroy()}}function U(v){l.remove(v)}function G(){l.dispose()}return{getParameters:u,getProgramCacheKey:y,getUniforms:L,acquireProgram:T,releaseProgram:w,releaseShaderCache:U,programs:d,dispose:G}}function rm(){let s=new WeakMap;function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function e(a){s.delete(a)}function n(a,o,r){s.get(a)[o]=r}function i(){s=new WeakMap}return{get:t,remove:e,update:n,dispose:i}}function om(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Jo(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Qo(){const s=[];let t=0;const e=[],n=[],i=[];function a(){t=0,e.length=0,n.length=0,i.length=0}function o(h,p,m,g,_,f){let u=s[t];return u===void 0?(u={id:h.id,object:h,geometry:p,material:m,groupOrder:g,renderOrder:h.renderOrder,z:_,group:f},s[t]=u):(u.id=h.id,u.object=h,u.geometry=p,u.material=m,u.groupOrder=g,u.renderOrder=h.renderOrder,u.z=_,u.group=f),t++,u}function r(h,p,m,g,_,f){const u=o(h,p,m,g,_,f);m.transmission>0?n.push(u):m.transparent===!0?i.push(u):e.push(u)}function l(h,p,m,g,_,f){const u=o(h,p,m,g,_,f);m.transmission>0?n.unshift(u):m.transparent===!0?i.unshift(u):e.unshift(u)}function c(h,p){e.length>1&&e.sort(h||om),n.length>1&&n.sort(p||Jo),i.length>1&&i.sort(p||Jo)}function d(){for(let h=t,p=s.length;h<p;h++){const m=s[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:i,init:a,push:r,unshift:l,finish:d,sort:c}}function lm(){let s=new WeakMap;function t(n,i){const a=s.get(n);let o;return a===void 0?(o=new Qo,s.set(n,[o])):i>=a.length?(o=new Qo,a.push(o)):o=a[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function cm(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new kt};break;case"SpotLight":e={position:new D,direction:new D,color:new kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new kt,groundColor:new kt};break;case"RectAreaLight":e={color:new kt,position:new D,halfWidth:new D,halfHeight:new D};break}return s[t.id]=e,e}}}function dm(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let hm=0;function um(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function fm(s,t){const e=new cm,n=dm(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let d=0;d<9;d++)i.probe.push(new D);const a=new D,o=new fe,r=new fe;function l(d,h){let p=0,m=0,g=0;for(let F=0;F<9;F++)i.probe[F].set(0,0,0);let _=0,f=0,u=0,y=0,x=0,M=0,L=0,T=0,w=0,U=0,G=0;d.sort(um);const v=h===!0?Math.PI:1;for(let F=0,K=d.length;F<K;F++){const I=d[F],V=I.color,z=I.intensity,Q=I.distance,q=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)p+=V.r*z*v,m+=V.g*z*v,g+=V.b*z*v;else if(I.isLightProbe){for(let J=0;J<9;J++)i.probe[J].addScaledVector(I.sh.coefficients[J],z);G++}else if(I.isDirectionalLight){const J=e.get(I);if(J.color.copy(I.color).multiplyScalar(I.intensity*v),I.castShadow){const tt=I.shadow,it=n.get(I);it.shadowBias=tt.bias,it.shadowNormalBias=tt.normalBias,it.shadowRadius=tt.radius,it.shadowMapSize=tt.mapSize,i.directionalShadow[_]=it,i.directionalShadowMap[_]=q,i.directionalShadowMatrix[_]=I.shadow.matrix,M++}i.directional[_]=J,_++}else if(I.isSpotLight){const J=e.get(I);J.position.setFromMatrixPosition(I.matrixWorld),J.color.copy(V).multiplyScalar(z*v),J.distance=Q,J.coneCos=Math.cos(I.angle),J.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),J.decay=I.decay,i.spot[u]=J;const tt=I.shadow;if(I.map&&(i.spotLightMap[w]=I.map,w++,tt.updateMatrices(I),I.castShadow&&U++),i.spotLightMatrix[u]=tt.matrix,I.castShadow){const it=n.get(I);it.shadowBias=tt.bias,it.shadowNormalBias=tt.normalBias,it.shadowRadius=tt.radius,it.shadowMapSize=tt.mapSize,i.spotShadow[u]=it,i.spotShadowMap[u]=q,T++}u++}else if(I.isRectAreaLight){const J=e.get(I);J.color.copy(V).multiplyScalar(z),J.halfWidth.set(I.width*.5,0,0),J.halfHeight.set(0,I.height*.5,0),i.rectArea[y]=J,y++}else if(I.isPointLight){const J=e.get(I);if(J.color.copy(I.color).multiplyScalar(I.intensity*v),J.distance=I.distance,J.decay=I.decay,I.castShadow){const tt=I.shadow,it=n.get(I);it.shadowBias=tt.bias,it.shadowNormalBias=tt.normalBias,it.shadowRadius=tt.radius,it.shadowMapSize=tt.mapSize,it.shadowCameraNear=tt.camera.near,it.shadowCameraFar=tt.camera.far,i.pointShadow[f]=it,i.pointShadowMap[f]=q,i.pointShadowMatrix[f]=I.shadow.matrix,L++}i.point[f]=J,f++}else if(I.isHemisphereLight){const J=e.get(I);J.skyColor.copy(I.color).multiplyScalar(z*v),J.groundColor.copy(I.groundColor).multiplyScalar(z*v),i.hemi[x]=J,x++}}y>0&&(t.isWebGL2?s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ct.LTC_FLOAT_1,i.rectAreaLTC2=ct.LTC_FLOAT_2):(i.rectAreaLTC1=ct.LTC_HALF_1,i.rectAreaLTC2=ct.LTC_HALF_2):s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ct.LTC_FLOAT_1,i.rectAreaLTC2=ct.LTC_FLOAT_2):s.has("OES_texture_half_float_linear")===!0?(i.rectAreaLTC1=ct.LTC_HALF_1,i.rectAreaLTC2=ct.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),i.ambient[0]=p,i.ambient[1]=m,i.ambient[2]=g;const A=i.hash;(A.directionalLength!==_||A.pointLength!==f||A.spotLength!==u||A.rectAreaLength!==y||A.hemiLength!==x||A.numDirectionalShadows!==M||A.numPointShadows!==L||A.numSpotShadows!==T||A.numSpotMaps!==w||A.numLightProbes!==G)&&(i.directional.length=_,i.spot.length=u,i.rectArea.length=y,i.point.length=f,i.hemi.length=x,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=L,i.pointShadowMap.length=L,i.spotShadow.length=T,i.spotShadowMap.length=T,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=L,i.spotLightMatrix.length=T+w-U,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=U,i.numLightProbes=G,A.directionalLength=_,A.pointLength=f,A.spotLength=u,A.rectAreaLength=y,A.hemiLength=x,A.numDirectionalShadows=M,A.numPointShadows=L,A.numSpotShadows=T,A.numSpotMaps=w,A.numLightProbes=G,i.version=hm++)}function c(d,h){let p=0,m=0,g=0,_=0,f=0;const u=h.matrixWorldInverse;for(let y=0,x=d.length;y<x;y++){const M=d[y];if(M.isDirectionalLight){const L=i.directional[p];L.direction.setFromMatrixPosition(M.matrixWorld),a.setFromMatrixPosition(M.target.matrixWorld),L.direction.sub(a),L.direction.transformDirection(u),p++}else if(M.isSpotLight){const L=i.spot[g];L.position.setFromMatrixPosition(M.matrixWorld),L.position.applyMatrix4(u),L.direction.setFromMatrixPosition(M.matrixWorld),a.setFromMatrixPosition(M.target.matrixWorld),L.direction.sub(a),L.direction.transformDirection(u),g++}else if(M.isRectAreaLight){const L=i.rectArea[_];L.position.setFromMatrixPosition(M.matrixWorld),L.position.applyMatrix4(u),r.identity(),o.copy(M.matrixWorld),o.premultiply(u),r.extractRotation(o),L.halfWidth.set(M.width*.5,0,0),L.halfHeight.set(0,M.height*.5,0),L.halfWidth.applyMatrix4(r),L.halfHeight.applyMatrix4(r),_++}else if(M.isPointLight){const L=i.point[m];L.position.setFromMatrixPosition(M.matrixWorld),L.position.applyMatrix4(u),m++}else if(M.isHemisphereLight){const L=i.hemi[f];L.direction.setFromMatrixPosition(M.matrixWorld),L.direction.transformDirection(u),f++}}}return{setup:l,setupView:c,state:i}}function tl(s,t){const e=new fm(s,t),n=[],i=[];function a(){n.length=0,i.length=0}function o(h){n.push(h)}function r(h){i.push(h)}function l(h){e.setup(n,h)}function c(h){e.setupView(n,h)}return{init:a,state:{lightsArray:n,shadowsArray:i,lights:e},setupLights:l,setupLightsView:c,pushLight:o,pushShadow:r}}function pm(s,t){let e=new WeakMap;function n(a,o=0){const r=e.get(a);let l;return r===void 0?(l=new tl(s,t),e.set(a,[l])):o>=r.length?(l=new tl(s,t),r.push(l)):l=r[o],l}function i(){e=new WeakMap}return{get:n,dispose:i}}class mm extends ri{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=dd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class gm extends ri{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const _m=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vm=`uniform sampler2D shadow_pass;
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
}`;function xm(s,t,e){let n=new xr;const i=new bt,a=new bt,o=new Ee,r=new mm({depthPacking:hd}),l=new gm,c={},d=e.maxTextureSize,h={[Fn]:Ve,[Ve]:Fn,[dn]:dn},p=new zn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new bt},radius:{value:4}},vertexShader:_m,fragmentShader:vm}),m=p.clone();m.defines.HORIZONTAL_PASS=1;const g=new De;g.setAttribute("position",new ln(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Ft(g,p),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Cl;let u=this.type;this.render=function(T,w,U){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||T.length===0)return;const G=s.getRenderTarget(),v=s.getActiveCubeFace(),A=s.getActiveMipmapLevel(),F=s.state;F.setBlending(Un),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const K=u!==vn&&this.type===vn,I=u===vn&&this.type!==vn;for(let V=0,z=T.length;V<z;V++){const Q=T[V],q=Q.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;i.copy(q.mapSize);const J=q.getFrameExtents();if(i.multiply(J),a.copy(q.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(a.x=Math.floor(d/J.x),i.x=a.x*J.x,q.mapSize.x=a.x),i.y>d&&(a.y=Math.floor(d/J.y),i.y=a.y*J.y,q.mapSize.y=a.y)),q.map===null||K===!0||I===!0){const it=this.type!==vn?{minFilter:ke,magFilter:ke}:{};q.map!==null&&q.map.dispose(),q.map=new ii(i.x,i.y,it),q.map.texture.name=Q.name+".shadowMap",q.camera.updateProjectionMatrix()}s.setRenderTarget(q.map),s.clear();const tt=q.getViewportCount();for(let it=0;it<tt;it++){const ot=q.getViewport(it);o.set(a.x*ot.x,a.y*ot.y,a.x*ot.z,a.y*ot.w),F.viewport(o),q.updateMatrices(Q,it),n=q.getFrustum(),M(w,U,q.camera,Q,this.type)}q.isPointLightShadow!==!0&&this.type===vn&&y(q,U),q.needsUpdate=!1}u=this.type,f.needsUpdate=!1,s.setRenderTarget(G,v,A)};function y(T,w){const U=t.update(_);p.defines.VSM_SAMPLES!==T.blurSamples&&(p.defines.VSM_SAMPLES=T.blurSamples,m.defines.VSM_SAMPLES=T.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new ii(i.x,i.y)),p.uniforms.shadow_pass.value=T.map.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(w,null,U,p,_,null),m.uniforms.shadow_pass.value=T.mapPass.texture,m.uniforms.resolution.value=T.mapSize,m.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(w,null,U,m,_,null)}function x(T,w,U,G){let v=null;const A=U.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(A!==void 0)v=A;else if(v=U.isPointLight===!0?l:r,s.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){const F=v.uuid,K=w.uuid;let I=c[F];I===void 0&&(I={},c[F]=I);let V=I[K];V===void 0&&(V=v.clone(),I[K]=V,w.addEventListener("dispose",L)),v=V}if(v.visible=w.visible,v.wireframe=w.wireframe,G===vn?v.side=w.shadowSide!==null?w.shadowSide:w.side:v.side=w.shadowSide!==null?w.shadowSide:h[w.side],v.alphaMap=w.alphaMap,v.alphaTest=w.alphaTest,v.map=w.map,v.clipShadows=w.clipShadows,v.clippingPlanes=w.clippingPlanes,v.clipIntersection=w.clipIntersection,v.displacementMap=w.displacementMap,v.displacementScale=w.displacementScale,v.displacementBias=w.displacementBias,v.wireframeLinewidth=w.wireframeLinewidth,v.linewidth=w.linewidth,U.isPointLight===!0&&v.isMeshDistanceMaterial===!0){const F=s.properties.get(v);F.light=U}return v}function M(T,w,U,G,v){if(T.visible===!1)return;if(T.layers.test(w.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&v===vn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,T.matrixWorld);const K=t.update(T),I=T.material;if(Array.isArray(I)){const V=K.groups;for(let z=0,Q=V.length;z<Q;z++){const q=V[z],J=I[q.materialIndex];if(J&&J.visible){const tt=x(T,J,G,v);T.onBeforeShadow(s,T,w,U,K,tt,q),s.renderBufferDirect(U,null,K,tt,T,q),T.onAfterShadow(s,T,w,U,K,tt,q)}}}else if(I.visible){const V=x(T,I,G,v);T.onBeforeShadow(s,T,w,U,K,V,null),s.renderBufferDirect(U,null,K,V,T,null),T.onAfterShadow(s,T,w,U,K,V,null)}}const F=T.children;for(let K=0,I=F.length;K<I;K++)M(F[K],w,U,G,v)}function L(T){T.target.removeEventListener("dispose",L);for(const U in c){const G=c[U],v=T.target.uuid;v in G&&(G[v].dispose(),delete G[v])}}}function bm(s,t,e){const n=e.isWebGL2;function i(){let C=!1;const st=new Ee;let nt=null;const vt=new Ee(0,0,0,0);return{setMask:function(Ct){nt!==Ct&&!C&&(s.colorMask(Ct,Ct,Ct,Ct),nt=Ct)},setLocked:function(Ct){C=Ct},setClear:function(Ct,Jt,Kt,se,we){we===!0&&(Ct*=se,Jt*=se,Kt*=se),st.set(Ct,Jt,Kt,se),vt.equals(st)===!1&&(s.clearColor(Ct,Jt,Kt,se),vt.copy(st))},reset:function(){C=!1,nt=null,vt.set(-1,0,0,0)}}}function a(){let C=!1,st=null,nt=null,vt=null;return{setTest:function(Ct){Ct?mt(s.DEPTH_TEST):qt(s.DEPTH_TEST)},setMask:function(Ct){st!==Ct&&!C&&(s.depthMask(Ct),st=Ct)},setFunc:function(Ct){if(nt!==Ct){switch(Ct){case Hc:s.depthFunc(s.NEVER);break;case Vc:s.depthFunc(s.ALWAYS);break;case Wc:s.depthFunc(s.LESS);break;case zs:s.depthFunc(s.LEQUAL);break;case jc:s.depthFunc(s.EQUAL);break;case $c:s.depthFunc(s.GEQUAL);break;case Xc:s.depthFunc(s.GREATER);break;case qc:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}nt=Ct}},setLocked:function(Ct){C=Ct},setClear:function(Ct){vt!==Ct&&(s.clearDepth(Ct),vt=Ct)},reset:function(){C=!1,st=null,nt=null,vt=null}}}function o(){let C=!1,st=null,nt=null,vt=null,Ct=null,Jt=null,Kt=null,se=null,we=null;return{setTest:function(Qt){C||(Qt?mt(s.STENCIL_TEST):qt(s.STENCIL_TEST))},setMask:function(Qt){st!==Qt&&!C&&(s.stencilMask(Qt),st=Qt)},setFunc:function(Qt,de,Ue){(nt!==Qt||vt!==de||Ct!==Ue)&&(s.stencilFunc(Qt,de,Ue),nt=Qt,vt=de,Ct=Ue)},setOp:function(Qt,de,Ue){(Jt!==Qt||Kt!==de||se!==Ue)&&(s.stencilOp(Qt,de,Ue),Jt=Qt,Kt=de,se=Ue)},setLocked:function(Qt){C=Qt},setClear:function(Qt){we!==Qt&&(s.clearStencil(Qt),we=Qt)},reset:function(){C=!1,st=null,nt=null,vt=null,Ct=null,Jt=null,Kt=null,se=null,we=null}}}const r=new i,l=new a,c=new o,d=new WeakMap,h=new WeakMap;let p={},m={},g=new WeakMap,_=[],f=null,u=!1,y=null,x=null,M=null,L=null,T=null,w=null,U=null,G=new kt(0,0,0),v=0,A=!1,F=null,K=null,I=null,V=null,z=null;const Q=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,J=0;const tt=s.getParameter(s.VERSION);tt.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(tt)[1]),q=J>=1):tt.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(tt)[1]),q=J>=2);let it=null,ot={};const Rt=s.getParameter(s.SCISSOR_BOX),W=s.getParameter(s.VIEWPORT),et=new Ee().fromArray(Rt),ut=new Ee().fromArray(W);function Et(C,st,nt,vt){const Ct=new Uint8Array(4),Jt=s.createTexture();s.bindTexture(C,Jt),s.texParameteri(C,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(C,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Kt=0;Kt<nt;Kt++)n&&(C===s.TEXTURE_3D||C===s.TEXTURE_2D_ARRAY)?s.texImage3D(st,0,s.RGBA,1,1,vt,0,s.RGBA,s.UNSIGNED_BYTE,Ct):s.texImage2D(st+Kt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Ct);return Jt}const At={};At[s.TEXTURE_2D]=Et(s.TEXTURE_2D,s.TEXTURE_2D,1),At[s.TEXTURE_CUBE_MAP]=Et(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(At[s.TEXTURE_2D_ARRAY]=Et(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),At[s.TEXTURE_3D]=Et(s.TEXTURE_3D,s.TEXTURE_3D,1,1)),r.setClear(0,0,0,1),l.setClear(1),c.setClear(0),mt(s.DEPTH_TEST),l.setFunc(zs),Ut(!1),E(Ir),mt(s.CULL_FACE),_t(Un);function mt(C){p[C]!==!0&&(s.enable(C),p[C]=!0)}function qt(C){p[C]!==!1&&(s.disable(C),p[C]=!1)}function It(C,st){return m[C]!==st?(s.bindFramebuffer(C,st),m[C]=st,n&&(C===s.DRAW_FRAMEBUFFER&&(m[s.FRAMEBUFFER]=st),C===s.FRAMEBUFFER&&(m[s.DRAW_FRAMEBUFFER]=st)),!0):!1}function N(C,st){let nt=_,vt=!1;if(C)if(nt=g.get(st),nt===void 0&&(nt=[],g.set(st,nt)),C.isWebGLMultipleRenderTargets){const Ct=C.texture;if(nt.length!==Ct.length||nt[0]!==s.COLOR_ATTACHMENT0){for(let Jt=0,Kt=Ct.length;Jt<Kt;Jt++)nt[Jt]=s.COLOR_ATTACHMENT0+Jt;nt.length=Ct.length,vt=!0}}else nt[0]!==s.COLOR_ATTACHMENT0&&(nt[0]=s.COLOR_ATTACHMENT0,vt=!0);else nt[0]!==s.BACK&&(nt[0]=s.BACK,vt=!0);vt&&(e.isWebGL2?s.drawBuffers(nt):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(nt))}function oe(C){return f!==C?(s.useProgram(C),f=C,!0):!1}const yt={[Kn]:s.FUNC_ADD,[Ac]:s.FUNC_SUBTRACT,[Cc]:s.FUNC_REVERSE_SUBTRACT};if(n)yt[kr]=s.MIN,yt[Fr]=s.MAX;else{const C=t.get("EXT_blend_minmax");C!==null&&(yt[kr]=C.MIN_EXT,yt[Fr]=C.MAX_EXT)}const Lt={[Rc]:s.ZERO,[Lc]:s.ONE,[Pc]:s.SRC_COLOR,[Za]:s.SRC_ALPHA,[kc]:s.SRC_ALPHA_SATURATE,[Nc]:s.DST_COLOR,[Ic]:s.DST_ALPHA,[Dc]:s.ONE_MINUS_SRC_COLOR,[Ja]:s.ONE_MINUS_SRC_ALPHA,[Oc]:s.ONE_MINUS_DST_COLOR,[Uc]:s.ONE_MINUS_DST_ALPHA,[Fc]:s.CONSTANT_COLOR,[zc]:s.ONE_MINUS_CONSTANT_COLOR,[Bc]:s.CONSTANT_ALPHA,[Gc]:s.ONE_MINUS_CONSTANT_ALPHA};function _t(C,st,nt,vt,Ct,Jt,Kt,se,we,Qt){if(C===Un){u===!0&&(qt(s.BLEND),u=!1);return}if(u===!1&&(mt(s.BLEND),u=!0),C!==Tc){if(C!==y||Qt!==A){if((x!==Kn||T!==Kn)&&(s.blendEquation(s.FUNC_ADD),x=Kn,T=Kn),Qt)switch(C){case Ii:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ur:s.blendFunc(s.ONE,s.ONE);break;case Nr:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Or:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",C);break}else switch(C){case Ii:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ur:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Nr:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Or:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",C);break}M=null,L=null,w=null,U=null,G.set(0,0,0),v=0,y=C,A=Qt}return}Ct=Ct||st,Jt=Jt||nt,Kt=Kt||vt,(st!==x||Ct!==T)&&(s.blendEquationSeparate(yt[st],yt[Ct]),x=st,T=Ct),(nt!==M||vt!==L||Jt!==w||Kt!==U)&&(s.blendFuncSeparate(Lt[nt],Lt[vt],Lt[Jt],Lt[Kt]),M=nt,L=vt,w=Jt,U=Kt),(se.equals(G)===!1||we!==v)&&(s.blendColor(se.r,se.g,se.b,we),G.copy(se),v=we),y=C,A=!1}function ee(C,st){C.side===dn?qt(s.CULL_FACE):mt(s.CULL_FACE);let nt=C.side===Ve;st&&(nt=!nt),Ut(nt),C.blending===Ii&&C.transparent===!1?_t(Un):_t(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),l.setFunc(C.depthFunc),l.setTest(C.depthTest),l.setMask(C.depthWrite),r.setMask(C.colorWrite);const vt=C.stencilWrite;c.setTest(vt),vt&&(c.setMask(C.stencilWriteMask),c.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),c.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),P(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?mt(s.SAMPLE_ALPHA_TO_COVERAGE):qt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ut(C){F!==C&&(C?s.frontFace(s.CW):s.frontFace(s.CCW),F=C)}function E(C){C!==Ec?(mt(s.CULL_FACE),C!==K&&(C===Ir?s.cullFace(s.BACK):C===wc?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):qt(s.CULL_FACE),K=C}function b(C){C!==I&&(q&&s.lineWidth(C),I=C)}function P(C,st,nt){C?(mt(s.POLYGON_OFFSET_FILL),(V!==st||z!==nt)&&(s.polygonOffset(st,nt),V=st,z=nt)):qt(s.POLYGON_OFFSET_FILL)}function k(C){C?mt(s.SCISSOR_TEST):qt(s.SCISSOR_TEST)}function $(C){C===void 0&&(C=s.TEXTURE0+Q-1),it!==C&&(s.activeTexture(C),it=C)}function X(C,st,nt){nt===void 0&&(it===null?nt=s.TEXTURE0+Q-1:nt=it);let vt=ot[nt];vt===void 0&&(vt={type:void 0,texture:void 0},ot[nt]=vt),(vt.type!==C||vt.texture!==st)&&(it!==nt&&(s.activeTexture(nt),it=nt),s.bindTexture(C,st||At[C]),vt.type=C,vt.texture=st)}function lt(){const C=ot[it];C!==void 0&&C.type!==void 0&&(s.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function at(){try{s.compressedTexImage2D.apply(s,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function dt(){try{s.compressedTexImage3D.apply(s,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function xt(){try{s.texSubImage2D.apply(s,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function Pt(){try{s.texSubImage3D.apply(s,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function Z(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function Yt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function zt(){try{s.texStorage2D.apply(s,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function Nt(){try{s.texStorage3D.apply(s,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function wt(){try{s.texImage2D.apply(s,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function ft(){try{s.texImage3D.apply(s,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function Gt(C){et.equals(C)===!1&&(s.scissor(C.x,C.y,C.z,C.w),et.copy(C))}function R(C){ut.equals(C)===!1&&(s.viewport(C.x,C.y,C.z,C.w),ut.copy(C))}function rt(C,st){let nt=h.get(st);nt===void 0&&(nt=new WeakMap,h.set(st,nt));let vt=nt.get(C);vt===void 0&&(vt=s.getUniformBlockIndex(st,C.name),nt.set(C,vt))}function ht(C,st){const vt=h.get(st).get(C);d.get(st)!==vt&&(s.uniformBlockBinding(st,vt,C.__bindingPointIndex),d.set(st,vt))}function Tt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),n===!0&&(s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null)),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),p={},it=null,ot={},m={},g=new WeakMap,_=[],f=null,u=!1,y=null,x=null,M=null,L=null,T=null,w=null,U=null,G=new kt(0,0,0),v=0,A=!1,F=null,K=null,I=null,V=null,z=null,et.set(0,0,s.canvas.width,s.canvas.height),ut.set(0,0,s.canvas.width,s.canvas.height),r.reset(),l.reset(),c.reset()}return{buffers:{color:r,depth:l,stencil:c},enable:mt,disable:qt,bindFramebuffer:It,drawBuffers:N,useProgram:oe,setBlending:_t,setMaterial:ee,setFlipSided:Ut,setCullFace:E,setLineWidth:b,setPolygonOffset:P,setScissorTest:k,activeTexture:$,bindTexture:X,unbindTexture:lt,compressedTexImage2D:at,compressedTexImage3D:dt,texImage2D:wt,texImage3D:ft,updateUBOMapping:rt,uniformBlockBinding:ht,texStorage2D:zt,texStorage3D:Nt,texSubImage2D:xt,texSubImage3D:Pt,compressedTexSubImage2D:Z,compressedTexSubImage3D:Yt,scissor:Gt,viewport:R,reset:Tt}}function ym(s,t,e,n,i,a,o){const r=i.isWebGL2,l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),d=new WeakMap;let h;const p=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,b){return m?new OffscreenCanvas(E,b):Ws("canvas")}function _(E,b,P,k){let $=1;if((E.width>k||E.height>k)&&($=k/Math.max(E.width,E.height)),$<1||b===!0)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap){const X=b?rr:Math.floor,lt=X($*E.width),at=X($*E.height);h===void 0&&(h=g(lt,at));const dt=P?g(lt,at):h;return dt.width=lt,dt.height=at,dt.getContext("2d").drawImage(E,0,0,lt,at),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+E.width+"x"+E.height+") to ("+lt+"x"+at+")."),dt}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+E.width+"x"+E.height+")."),E;return E}function f(E){return po(E.width)&&po(E.height)}function u(E){return r?!1:E.wrapS!==nn||E.wrapT!==nn||E.minFilter!==ke&&E.minFilter!==Be}function y(E,b){return E.generateMipmaps&&b&&E.minFilter!==ke&&E.minFilter!==Be}function x(E){s.generateMipmap(E)}function M(E,b,P,k,$=!1){if(r===!1)return b;if(E!==null){if(s[E]!==void 0)return s[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let X=b;if(b===s.RED&&(P===s.FLOAT&&(X=s.R32F),P===s.HALF_FLOAT&&(X=s.R16F),P===s.UNSIGNED_BYTE&&(X=s.R8)),b===s.RED_INTEGER&&(P===s.UNSIGNED_BYTE&&(X=s.R8UI),P===s.UNSIGNED_SHORT&&(X=s.R16UI),P===s.UNSIGNED_INT&&(X=s.R32UI),P===s.BYTE&&(X=s.R8I),P===s.SHORT&&(X=s.R16I),P===s.INT&&(X=s.R32I)),b===s.RG&&(P===s.FLOAT&&(X=s.RG32F),P===s.HALF_FLOAT&&(X=s.RG16F),P===s.UNSIGNED_BYTE&&(X=s.RG8)),b===s.RGBA){const lt=$?Bs:ie.getTransfer(k);P===s.FLOAT&&(X=s.RGBA32F),P===s.HALF_FLOAT&&(X=s.RGBA16F),P===s.UNSIGNED_BYTE&&(X=lt===ae?s.SRGB8_ALPHA8:s.RGBA8),P===s.UNSIGNED_SHORT_4_4_4_4&&(X=s.RGBA4),P===s.UNSIGNED_SHORT_5_5_5_1&&(X=s.RGB5_A1)}return(X===s.R16F||X===s.R32F||X===s.RG16F||X===s.RG32F||X===s.RGBA16F||X===s.RGBA32F)&&t.get("EXT_color_buffer_float"),X}function L(E,b,P){return y(E,P)===!0||E.isFramebufferTexture&&E.minFilter!==ke&&E.minFilter!==Be?Math.log2(Math.max(b.width,b.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?b.mipmaps.length:1}function T(E){return E===ke||E===zr||E===Vi?s.NEAREST:s.LINEAR}function w(E){const b=E.target;b.removeEventListener("dispose",w),G(b),b.isVideoTexture&&d.delete(b)}function U(E){const b=E.target;b.removeEventListener("dispose",U),A(b)}function G(E){const b=n.get(E);if(b.__webglInit===void 0)return;const P=E.source,k=p.get(P);if(k){const $=k[b.__cacheKey];$.usedTimes--,$.usedTimes===0&&v(E),Object.keys(k).length===0&&p.delete(P)}n.remove(E)}function v(E){const b=n.get(E);s.deleteTexture(b.__webglTexture);const P=E.source,k=p.get(P);delete k[b.__cacheKey],o.memory.textures--}function A(E){const b=E.texture,P=n.get(E),k=n.get(b);if(k.__webglTexture!==void 0&&(s.deleteTexture(k.__webglTexture),o.memory.textures--),E.depthTexture&&E.depthTexture.dispose(),E.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(P.__webglFramebuffer[$]))for(let X=0;X<P.__webglFramebuffer[$].length;X++)s.deleteFramebuffer(P.__webglFramebuffer[$][X]);else s.deleteFramebuffer(P.__webglFramebuffer[$]);P.__webglDepthbuffer&&s.deleteRenderbuffer(P.__webglDepthbuffer[$])}else{if(Array.isArray(P.__webglFramebuffer))for(let $=0;$<P.__webglFramebuffer.length;$++)s.deleteFramebuffer(P.__webglFramebuffer[$]);else s.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&s.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&s.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let $=0;$<P.__webglColorRenderbuffer.length;$++)P.__webglColorRenderbuffer[$]&&s.deleteRenderbuffer(P.__webglColorRenderbuffer[$]);P.__webglDepthRenderbuffer&&s.deleteRenderbuffer(P.__webglDepthRenderbuffer)}if(E.isWebGLMultipleRenderTargets)for(let $=0,X=b.length;$<X;$++){const lt=n.get(b[$]);lt.__webglTexture&&(s.deleteTexture(lt.__webglTexture),o.memory.textures--),n.remove(b[$])}n.remove(b),n.remove(E)}let F=0;function K(){F=0}function I(){const E=F;return E>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+i.maxTextures),F+=1,E}function V(E){const b=[];return b.push(E.wrapS),b.push(E.wrapT),b.push(E.wrapR||0),b.push(E.magFilter),b.push(E.minFilter),b.push(E.anisotropy),b.push(E.internalFormat),b.push(E.format),b.push(E.type),b.push(E.generateMipmaps),b.push(E.premultiplyAlpha),b.push(E.flipY),b.push(E.unpackAlignment),b.push(E.colorSpace),b.join()}function z(E,b){const P=n.get(E);if(E.isVideoTexture&&ee(E),E.isRenderTargetTexture===!1&&E.version>0&&P.__version!==E.version){const k=E.image;if(k===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(k.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{et(P,E,b);return}}e.bindTexture(s.TEXTURE_2D,P.__webglTexture,s.TEXTURE0+b)}function Q(E,b){const P=n.get(E);if(E.version>0&&P.__version!==E.version){et(P,E,b);return}e.bindTexture(s.TEXTURE_2D_ARRAY,P.__webglTexture,s.TEXTURE0+b)}function q(E,b){const P=n.get(E);if(E.version>0&&P.__version!==E.version){et(P,E,b);return}e.bindTexture(s.TEXTURE_3D,P.__webglTexture,s.TEXTURE0+b)}function J(E,b){const P=n.get(E);if(E.version>0&&P.__version!==E.version){ut(P,E,b);return}e.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+b)}const tt={[er]:s.REPEAT,[nn]:s.CLAMP_TO_EDGE,[nr]:s.MIRRORED_REPEAT},it={[ke]:s.NEAREST,[zr]:s.NEAREST_MIPMAP_NEAREST,[Vi]:s.NEAREST_MIPMAP_LINEAR,[Be]:s.LINEAR,[la]:s.LINEAR_MIPMAP_NEAREST,[Jn]:s.LINEAR_MIPMAP_LINEAR},ot={[fd]:s.NEVER,[xd]:s.ALWAYS,[pd]:s.LESS,[Hl]:s.LEQUAL,[md]:s.EQUAL,[vd]:s.GEQUAL,[gd]:s.GREATER,[_d]:s.NOTEQUAL};function Rt(E,b,P){if(b.type===xn&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Be||b.magFilter===la||b.magFilter===Vi||b.magFilter===Jn||b.minFilter===Be||b.minFilter===la||b.minFilter===Vi||b.minFilter===Jn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),P?(s.texParameteri(E,s.TEXTURE_WRAP_S,tt[b.wrapS]),s.texParameteri(E,s.TEXTURE_WRAP_T,tt[b.wrapT]),(E===s.TEXTURE_3D||E===s.TEXTURE_2D_ARRAY)&&s.texParameteri(E,s.TEXTURE_WRAP_R,tt[b.wrapR]),s.texParameteri(E,s.TEXTURE_MAG_FILTER,it[b.magFilter]),s.texParameteri(E,s.TEXTURE_MIN_FILTER,it[b.minFilter])):(s.texParameteri(E,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(E,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),(E===s.TEXTURE_3D||E===s.TEXTURE_2D_ARRAY)&&s.texParameteri(E,s.TEXTURE_WRAP_R,s.CLAMP_TO_EDGE),(b.wrapS!==nn||b.wrapT!==nn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),s.texParameteri(E,s.TEXTURE_MAG_FILTER,T(b.magFilter)),s.texParameteri(E,s.TEXTURE_MIN_FILTER,T(b.minFilter)),b.minFilter!==ke&&b.minFilter!==Be&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),b.compareFunction&&(s.texParameteri(E,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(E,s.TEXTURE_COMPARE_FUNC,ot[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){const k=t.get("EXT_texture_filter_anisotropic");if(b.magFilter===ke||b.minFilter!==Vi&&b.minFilter!==Jn||b.type===xn&&t.has("OES_texture_float_linear")===!1||r===!1&&b.type===es&&t.has("OES_texture_half_float_linear")===!1)return;(b.anisotropy>1||n.get(b).__currentAnisotropy)&&(s.texParameterf(E,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,i.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy)}}function W(E,b){let P=!1;E.__webglInit===void 0&&(E.__webglInit=!0,b.addEventListener("dispose",w));const k=b.source;let $=p.get(k);$===void 0&&($={},p.set(k,$));const X=V(b);if(X!==E.__cacheKey){$[X]===void 0&&($[X]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,P=!0),$[X].usedTimes++;const lt=$[E.__cacheKey];lt!==void 0&&($[E.__cacheKey].usedTimes--,lt.usedTimes===0&&v(b)),E.__cacheKey=X,E.__webglTexture=$[X].texture}return P}function et(E,b,P){let k=s.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(k=s.TEXTURE_2D_ARRAY),b.isData3DTexture&&(k=s.TEXTURE_3D);const $=W(E,b),X=b.source;e.bindTexture(k,E.__webglTexture,s.TEXTURE0+P);const lt=n.get(X);if(X.version!==lt.__version||$===!0){e.activeTexture(s.TEXTURE0+P);const at=ie.getPrimaries(ie.workingColorSpace),dt=b.colorSpace===Ke?null:ie.getPrimaries(b.colorSpace),xt=b.colorSpace===Ke||at===dt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);const Pt=u(b)&&f(b.image)===!1;let Z=_(b.image,Pt,!1,i.maxTextureSize);Z=Ut(b,Z);const Yt=f(Z)||r,zt=a.convert(b.format,b.colorSpace);let Nt=a.convert(b.type),wt=M(b.internalFormat,zt,Nt,b.colorSpace,b.isVideoTexture);Rt(k,b,Yt);let ft;const Gt=b.mipmaps,R=r&&b.isVideoTexture!==!0&&wt!==zl,rt=lt.__version===void 0||$===!0,ht=X.dataReady,Tt=L(b,Z,Yt);if(b.isDepthTexture)wt=s.DEPTH_COMPONENT,r?b.type===xn?wt=s.DEPTH_COMPONENT32F:b.type===In?wt=s.DEPTH_COMPONENT24:b.type===Qn?wt=s.DEPTH24_STENCIL8:wt=s.DEPTH_COMPONENT16:b.type===xn&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),b.format===ti&&wt===s.DEPTH_COMPONENT&&b.type!==gr&&b.type!==In&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),b.type=In,Nt=a.convert(b.type)),b.format===Fi&&wt===s.DEPTH_COMPONENT&&(wt=s.DEPTH_STENCIL,b.type!==Qn&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),b.type=Qn,Nt=a.convert(b.type))),rt&&(R?e.texStorage2D(s.TEXTURE_2D,1,wt,Z.width,Z.height):e.texImage2D(s.TEXTURE_2D,0,wt,Z.width,Z.height,0,zt,Nt,null));else if(b.isDataTexture)if(Gt.length>0&&Yt){R&&rt&&e.texStorage2D(s.TEXTURE_2D,Tt,wt,Gt[0].width,Gt[0].height);for(let C=0,st=Gt.length;C<st;C++)ft=Gt[C],R?ht&&e.texSubImage2D(s.TEXTURE_2D,C,0,0,ft.width,ft.height,zt,Nt,ft.data):e.texImage2D(s.TEXTURE_2D,C,wt,ft.width,ft.height,0,zt,Nt,ft.data);b.generateMipmaps=!1}else R?(rt&&e.texStorage2D(s.TEXTURE_2D,Tt,wt,Z.width,Z.height),ht&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Z.width,Z.height,zt,Nt,Z.data)):e.texImage2D(s.TEXTURE_2D,0,wt,Z.width,Z.height,0,zt,Nt,Z.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){R&&rt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Tt,wt,Gt[0].width,Gt[0].height,Z.depth);for(let C=0,st=Gt.length;C<st;C++)ft=Gt[C],b.format!==sn?zt!==null?R?ht&&e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,C,0,0,0,ft.width,ft.height,Z.depth,zt,ft.data,0,0):e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,C,wt,ft.width,ft.height,Z.depth,0,ft.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):R?ht&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,C,0,0,0,ft.width,ft.height,Z.depth,zt,Nt,ft.data):e.texImage3D(s.TEXTURE_2D_ARRAY,C,wt,ft.width,ft.height,Z.depth,0,zt,Nt,ft.data)}else{R&&rt&&e.texStorage2D(s.TEXTURE_2D,Tt,wt,Gt[0].width,Gt[0].height);for(let C=0,st=Gt.length;C<st;C++)ft=Gt[C],b.format!==sn?zt!==null?R?ht&&e.compressedTexSubImage2D(s.TEXTURE_2D,C,0,0,ft.width,ft.height,zt,ft.data):e.compressedTexImage2D(s.TEXTURE_2D,C,wt,ft.width,ft.height,0,ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):R?ht&&e.texSubImage2D(s.TEXTURE_2D,C,0,0,ft.width,ft.height,zt,Nt,ft.data):e.texImage2D(s.TEXTURE_2D,C,wt,ft.width,ft.height,0,zt,Nt,ft.data)}else if(b.isDataArrayTexture)R?(rt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Tt,wt,Z.width,Z.height,Z.depth),ht&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,zt,Nt,Z.data)):e.texImage3D(s.TEXTURE_2D_ARRAY,0,wt,Z.width,Z.height,Z.depth,0,zt,Nt,Z.data);else if(b.isData3DTexture)R?(rt&&e.texStorage3D(s.TEXTURE_3D,Tt,wt,Z.width,Z.height,Z.depth),ht&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,zt,Nt,Z.data)):e.texImage3D(s.TEXTURE_3D,0,wt,Z.width,Z.height,Z.depth,0,zt,Nt,Z.data);else if(b.isFramebufferTexture){if(rt)if(R)e.texStorage2D(s.TEXTURE_2D,Tt,wt,Z.width,Z.height);else{let C=Z.width,st=Z.height;for(let nt=0;nt<Tt;nt++)e.texImage2D(s.TEXTURE_2D,nt,wt,C,st,0,zt,Nt,null),C>>=1,st>>=1}}else if(Gt.length>0&&Yt){R&&rt&&e.texStorage2D(s.TEXTURE_2D,Tt,wt,Gt[0].width,Gt[0].height);for(let C=0,st=Gt.length;C<st;C++)ft=Gt[C],R?ht&&e.texSubImage2D(s.TEXTURE_2D,C,0,0,zt,Nt,ft):e.texImage2D(s.TEXTURE_2D,C,wt,zt,Nt,ft);b.generateMipmaps=!1}else R?(rt&&e.texStorage2D(s.TEXTURE_2D,Tt,wt,Z.width,Z.height),ht&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,zt,Nt,Z)):e.texImage2D(s.TEXTURE_2D,0,wt,zt,Nt,Z);y(b,Yt)&&x(k),lt.__version=X.version,b.onUpdate&&b.onUpdate(b)}E.__version=b.version}function ut(E,b,P){if(b.image.length!==6)return;const k=W(E,b),$=b.source;e.bindTexture(s.TEXTURE_CUBE_MAP,E.__webglTexture,s.TEXTURE0+P);const X=n.get($);if($.version!==X.__version||k===!0){e.activeTexture(s.TEXTURE0+P);const lt=ie.getPrimaries(ie.workingColorSpace),at=b.colorSpace===Ke?null:ie.getPrimaries(b.colorSpace),dt=b.colorSpace===Ke||lt===at?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,dt);const xt=b.isCompressedTexture||b.image[0].isCompressedTexture,Pt=b.image[0]&&b.image[0].isDataTexture,Z=[];for(let C=0;C<6;C++)!xt&&!Pt?Z[C]=_(b.image[C],!1,!0,i.maxCubemapSize):Z[C]=Pt?b.image[C].image:b.image[C],Z[C]=Ut(b,Z[C]);const Yt=Z[0],zt=f(Yt)||r,Nt=a.convert(b.format,b.colorSpace),wt=a.convert(b.type),ft=M(b.internalFormat,Nt,wt,b.colorSpace),Gt=r&&b.isVideoTexture!==!0,R=X.__version===void 0||k===!0,rt=$.dataReady;let ht=L(b,Yt,zt);Rt(s.TEXTURE_CUBE_MAP,b,zt);let Tt;if(xt){Gt&&R&&e.texStorage2D(s.TEXTURE_CUBE_MAP,ht,ft,Yt.width,Yt.height);for(let C=0;C<6;C++){Tt=Z[C].mipmaps;for(let st=0;st<Tt.length;st++){const nt=Tt[st];b.format!==sn?Nt!==null?Gt?rt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+C,st,0,0,nt.width,nt.height,Nt,nt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+C,st,ft,nt.width,nt.height,0,nt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Gt?rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+C,st,0,0,nt.width,nt.height,Nt,wt,nt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+C,st,ft,nt.width,nt.height,0,Nt,wt,nt.data)}}}else{Tt=b.mipmaps,Gt&&R&&(Tt.length>0&&ht++,e.texStorage2D(s.TEXTURE_CUBE_MAP,ht,ft,Z[0].width,Z[0].height));for(let C=0;C<6;C++)if(Pt){Gt?rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+C,0,0,0,Z[C].width,Z[C].height,Nt,wt,Z[C].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+C,0,ft,Z[C].width,Z[C].height,0,Nt,wt,Z[C].data);for(let st=0;st<Tt.length;st++){const vt=Tt[st].image[C].image;Gt?rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+C,st+1,0,0,vt.width,vt.height,Nt,wt,vt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+C,st+1,ft,vt.width,vt.height,0,Nt,wt,vt.data)}}else{Gt?rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+C,0,0,0,Nt,wt,Z[C]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+C,0,ft,Nt,wt,Z[C]);for(let st=0;st<Tt.length;st++){const nt=Tt[st];Gt?rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+C,st+1,0,0,Nt,wt,nt.image[C]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+C,st+1,ft,Nt,wt,nt.image[C])}}}y(b,zt)&&x(s.TEXTURE_CUBE_MAP),X.__version=$.version,b.onUpdate&&b.onUpdate(b)}E.__version=b.version}function Et(E,b,P,k,$,X){const lt=a.convert(P.format,P.colorSpace),at=a.convert(P.type),dt=M(P.internalFormat,lt,at,P.colorSpace);if(!n.get(b).__hasExternalTextures){const Pt=Math.max(1,b.width>>X),Z=Math.max(1,b.height>>X);$===s.TEXTURE_3D||$===s.TEXTURE_2D_ARRAY?e.texImage3D($,X,dt,Pt,Z,b.depth,0,lt,at,null):e.texImage2D($,X,dt,Pt,Z,0,lt,at,null)}e.bindFramebuffer(s.FRAMEBUFFER,E),_t(b)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,k,$,n.get(P).__webglTexture,0,Lt(b)):($===s.TEXTURE_2D||$>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,k,$,n.get(P).__webglTexture,X),e.bindFramebuffer(s.FRAMEBUFFER,null)}function At(E,b,P){if(s.bindRenderbuffer(s.RENDERBUFFER,E),b.depthBuffer&&!b.stencilBuffer){let k=r===!0?s.DEPTH_COMPONENT24:s.DEPTH_COMPONENT16;if(P||_t(b)){const $=b.depthTexture;$&&$.isDepthTexture&&($.type===xn?k=s.DEPTH_COMPONENT32F:$.type===In&&(k=s.DEPTH_COMPONENT24));const X=Lt(b);_t(b)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,X,k,b.width,b.height):s.renderbufferStorageMultisample(s.RENDERBUFFER,X,k,b.width,b.height)}else s.renderbufferStorage(s.RENDERBUFFER,k,b.width,b.height);s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.RENDERBUFFER,E)}else if(b.depthBuffer&&b.stencilBuffer){const k=Lt(b);P&&_t(b)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,k,s.DEPTH24_STENCIL8,b.width,b.height):_t(b)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,k,s.DEPTH24_STENCIL8,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,s.DEPTH_STENCIL,b.width,b.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.RENDERBUFFER,E)}else{const k=b.isWebGLMultipleRenderTargets===!0?b.texture:[b.texture];for(let $=0;$<k.length;$++){const X=k[$],lt=a.convert(X.format,X.colorSpace),at=a.convert(X.type),dt=M(X.internalFormat,lt,at,X.colorSpace),xt=Lt(b);P&&_t(b)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,xt,dt,b.width,b.height):_t(b)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,xt,dt,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,dt,b.width,b.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function mt(E,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,E),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(b.depthTexture).__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),z(b.depthTexture,0);const k=n.get(b.depthTexture).__webglTexture,$=Lt(b);if(b.depthTexture.format===ti)_t(b)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,k,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,k,0);else if(b.depthTexture.format===Fi)_t(b)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,k,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,k,0);else throw new Error("Unknown depthTexture format")}function qt(E){const b=n.get(E),P=E.isWebGLCubeRenderTarget===!0;if(E.depthTexture&&!b.__autoAllocateDepthBuffer){if(P)throw new Error("target.depthTexture not supported in Cube render targets");mt(b.__webglFramebuffer,E)}else if(P){b.__webglDepthbuffer=[];for(let k=0;k<6;k++)e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[k]),b.__webglDepthbuffer[k]=s.createRenderbuffer(),At(b.__webglDepthbuffer[k],E,!1)}else e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer=s.createRenderbuffer(),At(b.__webglDepthbuffer,E,!1);e.bindFramebuffer(s.FRAMEBUFFER,null)}function It(E,b,P){const k=n.get(E);b!==void 0&&Et(k.__webglFramebuffer,E,E.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),P!==void 0&&qt(E)}function N(E){const b=E.texture,P=n.get(E),k=n.get(b);E.addEventListener("dispose",U),E.isWebGLMultipleRenderTargets!==!0&&(k.__webglTexture===void 0&&(k.__webglTexture=s.createTexture()),k.__version=b.version,o.memory.textures++);const $=E.isWebGLCubeRenderTarget===!0,X=E.isWebGLMultipleRenderTargets===!0,lt=f(E)||r;if($){P.__webglFramebuffer=[];for(let at=0;at<6;at++)if(r&&b.mipmaps&&b.mipmaps.length>0){P.__webglFramebuffer[at]=[];for(let dt=0;dt<b.mipmaps.length;dt++)P.__webglFramebuffer[at][dt]=s.createFramebuffer()}else P.__webglFramebuffer[at]=s.createFramebuffer()}else{if(r&&b.mipmaps&&b.mipmaps.length>0){P.__webglFramebuffer=[];for(let at=0;at<b.mipmaps.length;at++)P.__webglFramebuffer[at]=s.createFramebuffer()}else P.__webglFramebuffer=s.createFramebuffer();if(X)if(i.drawBuffers){const at=E.texture;for(let dt=0,xt=at.length;dt<xt;dt++){const Pt=n.get(at[dt]);Pt.__webglTexture===void 0&&(Pt.__webglTexture=s.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(r&&E.samples>0&&_t(E)===!1){const at=X?b:[b];P.__webglMultisampledFramebuffer=s.createFramebuffer(),P.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,P.__webglMultisampledFramebuffer);for(let dt=0;dt<at.length;dt++){const xt=at[dt];P.__webglColorRenderbuffer[dt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,P.__webglColorRenderbuffer[dt]);const Pt=a.convert(xt.format,xt.colorSpace),Z=a.convert(xt.type),Yt=M(xt.internalFormat,Pt,Z,xt.colorSpace,E.isXRRenderTarget===!0),zt=Lt(E);s.renderbufferStorageMultisample(s.RENDERBUFFER,zt,Yt,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+dt,s.RENDERBUFFER,P.__webglColorRenderbuffer[dt])}s.bindRenderbuffer(s.RENDERBUFFER,null),E.depthBuffer&&(P.__webglDepthRenderbuffer=s.createRenderbuffer(),At(P.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if($){e.bindTexture(s.TEXTURE_CUBE_MAP,k.__webglTexture),Rt(s.TEXTURE_CUBE_MAP,b,lt);for(let at=0;at<6;at++)if(r&&b.mipmaps&&b.mipmaps.length>0)for(let dt=0;dt<b.mipmaps.length;dt++)Et(P.__webglFramebuffer[at][dt],E,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+at,dt);else Et(P.__webglFramebuffer[at],E,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+at,0);y(b,lt)&&x(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(X){const at=E.texture;for(let dt=0,xt=at.length;dt<xt;dt++){const Pt=at[dt],Z=n.get(Pt);e.bindTexture(s.TEXTURE_2D,Z.__webglTexture),Rt(s.TEXTURE_2D,Pt,lt),Et(P.__webglFramebuffer,E,Pt,s.COLOR_ATTACHMENT0+dt,s.TEXTURE_2D,0),y(Pt,lt)&&x(s.TEXTURE_2D)}e.unbindTexture()}else{let at=s.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(r?at=E.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(at,k.__webglTexture),Rt(at,b,lt),r&&b.mipmaps&&b.mipmaps.length>0)for(let dt=0;dt<b.mipmaps.length;dt++)Et(P.__webglFramebuffer[dt],E,b,s.COLOR_ATTACHMENT0,at,dt);else Et(P.__webglFramebuffer,E,b,s.COLOR_ATTACHMENT0,at,0);y(b,lt)&&x(at),e.unbindTexture()}E.depthBuffer&&qt(E)}function oe(E){const b=f(E)||r,P=E.isWebGLMultipleRenderTargets===!0?E.texture:[E.texture];for(let k=0,$=P.length;k<$;k++){const X=P[k];if(y(X,b)){const lt=E.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:s.TEXTURE_2D,at=n.get(X).__webglTexture;e.bindTexture(lt,at),x(lt),e.unbindTexture()}}}function yt(E){if(r&&E.samples>0&&_t(E)===!1){const b=E.isWebGLMultipleRenderTargets?E.texture:[E.texture],P=E.width,k=E.height;let $=s.COLOR_BUFFER_BIT;const X=[],lt=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,at=n.get(E),dt=E.isWebGLMultipleRenderTargets===!0;if(dt)for(let xt=0;xt<b.length;xt++)e.bindFramebuffer(s.FRAMEBUFFER,at.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+xt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,at.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+xt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,at.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,at.__webglFramebuffer);for(let xt=0;xt<b.length;xt++){X.push(s.COLOR_ATTACHMENT0+xt),E.depthBuffer&&X.push(lt);const Pt=at.__ignoreDepthValues!==void 0?at.__ignoreDepthValues:!1;if(Pt===!1&&(E.depthBuffer&&($|=s.DEPTH_BUFFER_BIT),E.stencilBuffer&&($|=s.STENCIL_BUFFER_BIT)),dt&&s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,at.__webglColorRenderbuffer[xt]),Pt===!0&&(s.invalidateFramebuffer(s.READ_FRAMEBUFFER,[lt]),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[lt])),dt){const Z=n.get(b[xt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Z,0)}s.blitFramebuffer(0,0,P,k,0,0,P,k,$,s.NEAREST),c&&s.invalidateFramebuffer(s.READ_FRAMEBUFFER,X)}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),dt)for(let xt=0;xt<b.length;xt++){e.bindFramebuffer(s.FRAMEBUFFER,at.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+xt,s.RENDERBUFFER,at.__webglColorRenderbuffer[xt]);const Pt=n.get(b[xt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,at.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+xt,s.TEXTURE_2D,Pt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,at.__webglMultisampledFramebuffer)}}function Lt(E){return Math.min(i.maxSamples,E.samples)}function _t(E){const b=n.get(E);return r&&E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function ee(E){const b=o.render.frame;d.get(E)!==b&&(d.set(E,b),E.update())}function Ut(E,b){const P=E.colorSpace,k=E.format,$=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||E.format===sr||P!==yn&&P!==Ke&&(ie.getTransfer(P)===ae?r===!1?t.has("EXT_sRGB")===!0&&k===sn?(E.format=sr,E.minFilter=Be,E.generateMipmaps=!1):b=Wl.sRGBToLinear(b):(k!==sn||$!==On)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",P)),b}this.allocateTextureUnit=I,this.resetTextureUnits=K,this.setTexture2D=z,this.setTexture2DArray=Q,this.setTexture3D=q,this.setTextureCube=J,this.rebindTextures=It,this.setupRenderTarget=N,this.updateRenderTargetMipmap=oe,this.updateMultisampleRenderTarget=yt,this.setupDepthRenderbuffer=qt,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=_t}function Mm(s,t,e){const n=e.isWebGL2;function i(a,o=Ke){let r;const l=ie.getTransfer(o);if(a===On)return s.UNSIGNED_BYTE;if(a===Ul)return s.UNSIGNED_SHORT_4_4_4_4;if(a===Nl)return s.UNSIGNED_SHORT_5_5_5_1;if(a===nd)return s.BYTE;if(a===id)return s.SHORT;if(a===gr)return s.UNSIGNED_SHORT;if(a===Il)return s.INT;if(a===In)return s.UNSIGNED_INT;if(a===xn)return s.FLOAT;if(a===es)return n?s.HALF_FLOAT:(r=t.get("OES_texture_half_float"),r!==null?r.HALF_FLOAT_OES:null);if(a===sd)return s.ALPHA;if(a===sn)return s.RGBA;if(a===ad)return s.LUMINANCE;if(a===rd)return s.LUMINANCE_ALPHA;if(a===ti)return s.DEPTH_COMPONENT;if(a===Fi)return s.DEPTH_STENCIL;if(a===sr)return r=t.get("EXT_sRGB"),r!==null?r.SRGB_ALPHA_EXT:null;if(a===od)return s.RED;if(a===Ol)return s.RED_INTEGER;if(a===ld)return s.RG;if(a===kl)return s.RG_INTEGER;if(a===Fl)return s.RGBA_INTEGER;if(a===ca||a===da||a===ha||a===ua)if(l===ae)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(a===ca)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(a===da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(a===ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(a===ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(a===ca)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(a===da)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(a===ha)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(a===ua)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(a===Br||a===Gr||a===Hr||a===Vr)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(a===Br)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(a===Gr)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(a===Hr)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(a===Vr)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(a===zl)return r=t.get("WEBGL_compressed_texture_etc1"),r!==null?r.COMPRESSED_RGB_ETC1_WEBGL:null;if(a===Wr||a===jr)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(a===Wr)return l===ae?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(a===jr)return l===ae?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(a===$r||a===Xr||a===qr||a===Yr||a===Kr||a===Zr||a===Jr||a===Qr||a===to||a===eo||a===no||a===io||a===so||a===ao)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(a===$r)return l===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(a===Xr)return l===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(a===qr)return l===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(a===Yr)return l===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(a===Kr)return l===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(a===Zr)return l===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(a===Jr)return l===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(a===Qr)return l===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(a===to)return l===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(a===eo)return l===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(a===no)return l===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(a===io)return l===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(a===so)return l===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(a===ao)return l===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(a===fa||a===ro||a===oo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(a===fa)return l===ae?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(a===ro)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(a===oo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(a===cd||a===lo||a===co||a===ho)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(a===fa)return r.COMPRESSED_RED_RGTC1_EXT;if(a===lo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(a===co)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(a===ho)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return a===Qn?n?s.UNSIGNED_INT_24_8:(r=t.get("WEBGL_depth_texture"),r!==null?r.UNSIGNED_INT_24_8_WEBGL:null):s[a]!==void 0?s[a]:null}return{convert:i}}class Sm extends Ge{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class gt extends xe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Em={type:"move"};class ka{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new gt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new gt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new gt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,a=null,o=null;const r=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const _ of t.hand.values()){const f=e.getJointPose(_,n),u=this._getHandJoint(c,_);f!==null&&(u.matrix.fromArray(f.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=f.radius),u.visible=f!==null}const d=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],p=d.position.distanceTo(h.position),m=.02,g=.005;c.inputState.pinching&&p>m+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=m-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,n),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1));r!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&a!==null&&(i=a),i!==null&&(r.matrix.fromArray(i.transform.matrix),r.matrix.decompose(r.position,r.rotation,r.scale),r.matrixWorldNeedsUpdate=!0,i.linearVelocity?(r.hasLinearVelocity=!0,r.linearVelocity.copy(i.linearVelocity)):r.hasLinearVelocity=!1,i.angularVelocity?(r.hasAngularVelocity=!0,r.angularVelocity.copy(i.angularVelocity)):r.hasAngularVelocity=!1,this.dispatchEvent(Em)))}return r!==null&&(r.visible=i!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new gt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const wm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Tm=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepthEXT = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepthEXT = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class Am{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new ze,a=t.properties.get(i);a.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}render(t,e){if(this.texture!==null){if(this.mesh===null){const n=e.cameras[0].viewport,i=new zn({extensions:{fragDepth:!0},vertexShader:wm,fragmentShader:Tm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Ft(new ge(20,20),i)}t.render(this.mesh,e)}}reset(){this.texture=null,this.mesh=null}}class Cm extends ai{constructor(t,e){super();const n=this;let i=null,a=1,o=null,r="local-floor",l=1,c=null,d=null,h=null,p=null,m=null,g=null;const _=new Am,f=e.getContextAttributes();let u=null,y=null;const x=[],M=[],L=new bt;let T=null;const w=new Ge;w.layers.enable(1),w.viewport=new Ee;const U=new Ge;U.layers.enable(2),U.viewport=new Ee;const G=[w,U],v=new Sm;v.layers.enable(1),v.layers.enable(2);let A=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let et=x[W];return et===void 0&&(et=new ka,x[W]=et),et.getTargetRaySpace()},this.getControllerGrip=function(W){let et=x[W];return et===void 0&&(et=new ka,x[W]=et),et.getGripSpace()},this.getHand=function(W){let et=x[W];return et===void 0&&(et=new ka,x[W]=et),et.getHandSpace()};function K(W){const et=M.indexOf(W.inputSource);if(et===-1)return;const ut=x[et];ut!==void 0&&(ut.update(W.inputSource,W.frame,c||o),ut.dispatchEvent({type:W.type,data:W.inputSource}))}function I(){i.removeEventListener("select",K),i.removeEventListener("selectstart",K),i.removeEventListener("selectend",K),i.removeEventListener("squeeze",K),i.removeEventListener("squeezestart",K),i.removeEventListener("squeezeend",K),i.removeEventListener("end",I),i.removeEventListener("inputsourceschange",V);for(let W=0;W<x.length;W++){const et=M[W];et!==null&&(M[W]=null,x[W].disconnect(et))}A=null,F=null,_.reset(),t.setRenderTarget(u),m=null,p=null,h=null,i=null,y=null,Rt.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){a=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){r=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return p!==null?p:m},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(W){if(i=W,i!==null){if(u=t.getRenderTarget(),i.addEventListener("select",K),i.addEventListener("selectstart",K),i.addEventListener("selectend",K),i.addEventListener("squeeze",K),i.addEventListener("squeezestart",K),i.addEventListener("squeezeend",K),i.addEventListener("end",I),i.addEventListener("inputsourceschange",V),f.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(L),i.renderState.layers===void 0||t.capabilities.isWebGL2===!1){const et={antialias:i.renderState.layers===void 0?f.antialias:!0,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:a};m=new XRWebGLLayer(i,e,et),i.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),y=new ii(m.framebufferWidth,m.framebufferHeight,{format:sn,type:On,colorSpace:t.outputColorSpace,stencilBuffer:f.stencil})}else{let et=null,ut=null,Et=null;f.depth&&(Et=f.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,et=f.stencil?Fi:ti,ut=f.stencil?Qn:In);const At={colorFormat:e.RGBA8,depthFormat:Et,scaleFactor:a};h=new XRWebGLBinding(i,e),p=h.createProjectionLayer(At),i.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),y=new ii(p.textureWidth,p.textureHeight,{format:sn,type:On,depthTexture:new tc(p.textureWidth,p.textureHeight,ut,void 0,void 0,void 0,void 0,void 0,void 0,et),stencilBuffer:f.stencil,colorSpace:t.outputColorSpace,samples:f.antialias?4:0});const mt=t.properties.get(y);mt.__ignoreDepthValues=p.ignoreDepthValues}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(r),Rt.setContext(i),Rt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode};function V(W){for(let et=0;et<W.removed.length;et++){const ut=W.removed[et],Et=M.indexOf(ut);Et>=0&&(M[Et]=null,x[Et].disconnect(ut))}for(let et=0;et<W.added.length;et++){const ut=W.added[et];let Et=M.indexOf(ut);if(Et===-1){for(let mt=0;mt<x.length;mt++)if(mt>=M.length){M.push(ut),Et=mt;break}else if(M[mt]===null){M[mt]=ut,Et=mt;break}if(Et===-1)break}const At=x[Et];At&&At.connect(ut)}}const z=new D,Q=new D;function q(W,et,ut){z.setFromMatrixPosition(et.matrixWorld),Q.setFromMatrixPosition(ut.matrixWorld);const Et=z.distanceTo(Q),At=et.projectionMatrix.elements,mt=ut.projectionMatrix.elements,qt=At[14]/(At[10]-1),It=At[14]/(At[10]+1),N=(At[9]+1)/At[5],oe=(At[9]-1)/At[5],yt=(At[8]-1)/At[0],Lt=(mt[8]+1)/mt[0],_t=qt*yt,ee=qt*Lt,Ut=Et/(-yt+Lt),E=Ut*-yt;et.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(E),W.translateZ(Ut),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert();const b=qt+Ut,P=It+Ut,k=_t-E,$=ee+(Et-E),X=N*It/P*b,lt=oe*It/P*b;W.projectionMatrix.makePerspective(k,$,X,lt,b,P),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}function J(W,et){et===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(et.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(i===null)return;_.texture!==null&&(W.near=_.depthNear,W.far=_.depthFar),v.near=U.near=w.near=W.near,v.far=U.far=w.far=W.far,(A!==v.near||F!==v.far)&&(i.updateRenderState({depthNear:v.near,depthFar:v.far}),A=v.near,F=v.far,w.near=A,w.far=F,U.near=A,U.far=F,w.updateProjectionMatrix(),U.updateProjectionMatrix(),W.updateProjectionMatrix());const et=W.parent,ut=v.cameras;J(v,et);for(let Et=0;Et<ut.length;Et++)J(ut[Et],et);ut.length===2?q(v,w,U):v.projectionMatrix.copy(w.projectionMatrix),tt(W,v,et)};function tt(W,et,ut){ut===null?W.matrix.copy(et.matrixWorld):(W.matrix.copy(ut.matrixWorld),W.matrix.invert(),W.matrix.multiply(et.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(et.projectionMatrix),W.projectionMatrixInverse.copy(et.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=ar*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(p===null&&m===null))return l},this.setFoveation=function(W){l=W,p!==null&&(p.fixedFoveation=W),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=W)},this.hasDepthSensing=function(){return _.texture!==null};let it=null;function ot(W,et){if(d=et.getViewerPose(c||o),g=et,d!==null){const ut=d.views;m!==null&&(t.setRenderTargetFramebuffer(y,m.framebuffer),t.setRenderTarget(y));let Et=!1;ut.length!==v.cameras.length&&(v.cameras.length=0,Et=!0);for(let mt=0;mt<ut.length;mt++){const qt=ut[mt];let It=null;if(m!==null)It=m.getViewport(qt);else{const oe=h.getViewSubImage(p,qt);It=oe.viewport,mt===0&&(t.setRenderTargetTextures(y,oe.colorTexture,p.ignoreDepthValues?void 0:oe.depthStencilTexture),t.setRenderTarget(y))}let N=G[mt];N===void 0&&(N=new Ge,N.layers.enable(mt),N.viewport=new Ee,G[mt]=N),N.matrix.fromArray(qt.transform.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale),N.projectionMatrix.fromArray(qt.projectionMatrix),N.projectionMatrixInverse.copy(N.projectionMatrix).invert(),N.viewport.set(It.x,It.y,It.width,It.height),mt===0&&(v.matrix.copy(N.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),Et===!0&&v.cameras.push(N)}const At=i.enabledFeatures;if(At&&At.includes("depth-sensing")){const mt=h.getDepthInformation(ut[0]);mt&&mt.isValid&&mt.texture&&_.init(t,mt,i.renderState)}}for(let ut=0;ut<x.length;ut++){const Et=M[ut],At=x[ut];Et!==null&&At!==void 0&&At.update(Et,et,c||o)}_.render(t,v),it&&it(W,et),et.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:et}),g=null}const Rt=new Ql;Rt.setAnimationLoop(ot),this.setAnimationLoop=function(W){it=W},this.dispose=function(){}}}function Rm(s,t){function e(f,u){f.matrixAutoUpdate===!0&&f.updateMatrix(),u.value.copy(f.matrix)}function n(f,u){u.color.getRGB(f.fogColor.value,Kl(s)),u.isFog?(f.fogNear.value=u.near,f.fogFar.value=u.far):u.isFogExp2&&(f.fogDensity.value=u.density)}function i(f,u,y,x,M){u.isMeshBasicMaterial||u.isMeshLambertMaterial?a(f,u):u.isMeshToonMaterial?(a(f,u),h(f,u)):u.isMeshPhongMaterial?(a(f,u),d(f,u)):u.isMeshStandardMaterial?(a(f,u),p(f,u),u.isMeshPhysicalMaterial&&m(f,u,M)):u.isMeshMatcapMaterial?(a(f,u),g(f,u)):u.isMeshDepthMaterial?a(f,u):u.isMeshDistanceMaterial?(a(f,u),_(f,u)):u.isMeshNormalMaterial?a(f,u):u.isLineBasicMaterial?(o(f,u),u.isLineDashedMaterial&&r(f,u)):u.isPointsMaterial?l(f,u,y,x):u.isSpriteMaterial?c(f,u):u.isShadowMaterial?(f.color.value.copy(u.color),f.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function a(f,u){f.opacity.value=u.opacity,u.color&&f.diffuse.value.copy(u.color),u.emissive&&f.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(f.map.value=u.map,e(u.map,f.mapTransform)),u.alphaMap&&(f.alphaMap.value=u.alphaMap,e(u.alphaMap,f.alphaMapTransform)),u.bumpMap&&(f.bumpMap.value=u.bumpMap,e(u.bumpMap,f.bumpMapTransform),f.bumpScale.value=u.bumpScale,u.side===Ve&&(f.bumpScale.value*=-1)),u.normalMap&&(f.normalMap.value=u.normalMap,e(u.normalMap,f.normalMapTransform),f.normalScale.value.copy(u.normalScale),u.side===Ve&&f.normalScale.value.negate()),u.displacementMap&&(f.displacementMap.value=u.displacementMap,e(u.displacementMap,f.displacementMapTransform),f.displacementScale.value=u.displacementScale,f.displacementBias.value=u.displacementBias),u.emissiveMap&&(f.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,f.emissiveMapTransform)),u.specularMap&&(f.specularMap.value=u.specularMap,e(u.specularMap,f.specularMapTransform)),u.alphaTest>0&&(f.alphaTest.value=u.alphaTest);const y=t.get(u).envMap;if(y&&(f.envMap.value=y,f.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=u.reflectivity,f.ior.value=u.ior,f.refractionRatio.value=u.refractionRatio),u.lightMap){f.lightMap.value=u.lightMap;const x=s._useLegacyLights===!0?Math.PI:1;f.lightMapIntensity.value=u.lightMapIntensity*x,e(u.lightMap,f.lightMapTransform)}u.aoMap&&(f.aoMap.value=u.aoMap,f.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,f.aoMapTransform))}function o(f,u){f.diffuse.value.copy(u.color),f.opacity.value=u.opacity,u.map&&(f.map.value=u.map,e(u.map,f.mapTransform))}function r(f,u){f.dashSize.value=u.dashSize,f.totalSize.value=u.dashSize+u.gapSize,f.scale.value=u.scale}function l(f,u,y,x){f.diffuse.value.copy(u.color),f.opacity.value=u.opacity,f.size.value=u.size*y,f.scale.value=x*.5,u.map&&(f.map.value=u.map,e(u.map,f.uvTransform)),u.alphaMap&&(f.alphaMap.value=u.alphaMap,e(u.alphaMap,f.alphaMapTransform)),u.alphaTest>0&&(f.alphaTest.value=u.alphaTest)}function c(f,u){f.diffuse.value.copy(u.color),f.opacity.value=u.opacity,f.rotation.value=u.rotation,u.map&&(f.map.value=u.map,e(u.map,f.mapTransform)),u.alphaMap&&(f.alphaMap.value=u.alphaMap,e(u.alphaMap,f.alphaMapTransform)),u.alphaTest>0&&(f.alphaTest.value=u.alphaTest)}function d(f,u){f.specular.value.copy(u.specular),f.shininess.value=Math.max(u.shininess,1e-4)}function h(f,u){u.gradientMap&&(f.gradientMap.value=u.gradientMap)}function p(f,u){f.metalness.value=u.metalness,u.metalnessMap&&(f.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,f.metalnessMapTransform)),f.roughness.value=u.roughness,u.roughnessMap&&(f.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,f.roughnessMapTransform)),t.get(u).envMap&&(f.envMapIntensity.value=u.envMapIntensity)}function m(f,u,y){f.ior.value=u.ior,u.sheen>0&&(f.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),f.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(f.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,f.sheenColorMapTransform)),u.sheenRoughnessMap&&(f.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,f.sheenRoughnessMapTransform))),u.clearcoat>0&&(f.clearcoat.value=u.clearcoat,f.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(f.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,f.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(f.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Ve&&f.clearcoatNormalScale.value.negate())),u.iridescence>0&&(f.iridescence.value=u.iridescence,f.iridescenceIOR.value=u.iridescenceIOR,f.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(f.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,f.iridescenceMapTransform)),u.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),u.transmission>0&&(f.transmission.value=u.transmission,f.transmissionSamplerMap.value=y.texture,f.transmissionSamplerSize.value.set(y.width,y.height),u.transmissionMap&&(f.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,f.transmissionMapTransform)),f.thickness.value=u.thickness,u.thicknessMap&&(f.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=u.attenuationDistance,f.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(f.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(f.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=u.specularIntensity,f.specularColor.value.copy(u.specularColor),u.specularColorMap&&(f.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,f.specularColorMapTransform)),u.specularIntensityMap&&(f.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,f.specularIntensityMapTransform))}function g(f,u){u.matcap&&(f.matcap.value=u.matcap)}function _(f,u){const y=t.get(u).light;f.referencePosition.value.setFromMatrixPosition(y.matrixWorld),f.nearDistance.value=y.shadow.camera.near,f.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Lm(s,t,e,n){let i={},a={},o=[];const r=e.isWebGL2?s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(y,x){const M=x.program;n.uniformBlockBinding(y,M)}function c(y,x){let M=i[y.id];M===void 0&&(g(y),M=d(y),i[y.id]=M,y.addEventListener("dispose",f));const L=x.program;n.updateUBOMapping(y,L);const T=t.render.frame;a[y.id]!==T&&(p(y),a[y.id]=T)}function d(y){const x=h();y.__bindingPointIndex=x;const M=s.createBuffer(),L=y.__size,T=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,L,T),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,x,M),M}function h(){for(let y=0;y<r;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(y){const x=i[y.id],M=y.uniforms,L=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,x);for(let T=0,w=M.length;T<w;T++){const U=Array.isArray(M[T])?M[T]:[M[T]];for(let G=0,v=U.length;G<v;G++){const A=U[G];if(m(A,T,G,L)===!0){const F=A.__offset,K=Array.isArray(A.value)?A.value:[A.value];let I=0;for(let V=0;V<K.length;V++){const z=K[V],Q=_(z);typeof z=="number"||typeof z=="boolean"?(A.__data[0]=z,s.bufferSubData(s.UNIFORM_BUFFER,F+I,A.__data)):z.isMatrix3?(A.__data[0]=z.elements[0],A.__data[1]=z.elements[1],A.__data[2]=z.elements[2],A.__data[3]=0,A.__data[4]=z.elements[3],A.__data[5]=z.elements[4],A.__data[6]=z.elements[5],A.__data[7]=0,A.__data[8]=z.elements[6],A.__data[9]=z.elements[7],A.__data[10]=z.elements[8],A.__data[11]=0):(z.toArray(A.__data,I),I+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,F,A.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function m(y,x,M,L){const T=y.value,w=x+"_"+M;if(L[w]===void 0)return typeof T=="number"||typeof T=="boolean"?L[w]=T:L[w]=T.clone(),!0;{const U=L[w];if(typeof T=="number"||typeof T=="boolean"){if(U!==T)return L[w]=T,!0}else if(U.equals(T)===!1)return U.copy(T),!0}return!1}function g(y){const x=y.uniforms;let M=0;const L=16;for(let w=0,U=x.length;w<U;w++){const G=Array.isArray(x[w])?x[w]:[x[w]];for(let v=0,A=G.length;v<A;v++){const F=G[v],K=Array.isArray(F.value)?F.value:[F.value];for(let I=0,V=K.length;I<V;I++){const z=K[I],Q=_(z),q=M%L;q!==0&&L-q<Q.boundary&&(M+=L-q),F.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=M,M+=Q.storage}}}const T=M%L;return T>0&&(M+=L-T),y.__size=M,y.__cache={},this}function _(y){const x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=48,x.storage=48):y.isMatrix4?(x.boundary=64,x.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),x}function f(y){const x=y.target;x.removeEventListener("dispose",f);const M=o.indexOf(x.__bindingPointIndex);o.splice(M,1),s.deleteBuffer(i[x.id]),delete i[x.id],delete a[x.id]}function u(){for(const y in i)s.deleteBuffer(i[y]);o=[],i={},a={}}return{bind:l,update:c,dispose:u}}class Mr{constructor(t={}){const{canvas:e=Md(),context:n=null,depth:i=!0,stencil:a=!0,alpha:o=!1,antialias:r=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1}=t;this.isWebGLRenderer=!0;let p;n!==null?p=n.getContextAttributes().alpha:p=o;const m=new Uint32Array(4),g=new Int32Array(4);let _=null,f=null;const u=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=_e,this._useLegacyLights=!1,this.toneMapping=Nn,this.toneMappingExposure=1;const x=this;let M=!1,L=0,T=0,w=null,U=-1,G=null;const v=new Ee,A=new Ee;let F=null;const K=new kt(0);let I=0,V=e.width,z=e.height,Q=1,q=null,J=null;const tt=new Ee(0,0,V,z),it=new Ee(0,0,V,z);let ot=!1;const Rt=new xr;let W=!1,et=!1,ut=null;const Et=new fe,At=new bt,mt=new D,qt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function It(){return w===null?Q:1}let N=n;function oe(S,O){for(let H=0;H<S.length;H++){const j=S[H],B=e.getContext(j,O);if(B!==null)return B}return null}try{const S={alpha:!0,depth:i,stencil:a,antialias:r,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${mr}`),e.addEventListener("webglcontextlost",Tt,!1),e.addEventListener("webglcontextrestored",C,!1),e.addEventListener("webglcontextcreationerror",st,!1),N===null){const O=["webgl2","webgl","experimental-webgl"];if(x.isWebGL1Renderer===!0&&O.shift(),N=oe(O,S),N===null)throw oe(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&N instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),N.getShaderPrecisionFormat===void 0&&(N.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let yt,Lt,_t,ee,Ut,E,b,P,k,$,X,lt,at,dt,xt,Pt,Z,Yt,zt,Nt,wt,ft,Gt,R;function rt(){yt=new kf(N),Lt=new Pf(N,yt,t),yt.init(Lt),ft=new Mm(N,yt,Lt),_t=new bm(N,yt,Lt),ee=new Bf(N),Ut=new rm,E=new ym(N,yt,_t,Ut,Lt,ft,ee),b=new If(x),P=new Of(x),k=new Xd(N,Lt),Gt=new Rf(N,yt,k,Lt),$=new Ff(N,k,ee,Gt),X=new Wf(N,$,k,ee),zt=new Vf(N,Lt,E),Pt=new Df(Ut),lt=new am(x,b,P,yt,Lt,Gt,Pt),at=new Rm(x,Ut),dt=new lm,xt=new pm(yt,Lt),Yt=new Cf(x,b,P,_t,X,p,l),Z=new xm(x,X,Lt),R=new Lm(N,ee,Lt,_t),Nt=new Lf(N,yt,ee,Lt),wt=new zf(N,yt,ee,Lt),ee.programs=lt.programs,x.capabilities=Lt,x.extensions=yt,x.properties=Ut,x.renderLists=dt,x.shadowMap=Z,x.state=_t,x.info=ee}rt();const ht=new Cm(x,N);this.xr=ht,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const S=yt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){const S=yt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(S){S!==void 0&&(Q=S,this.setSize(V,z,!1))},this.getSize=function(S){return S.set(V,z)},this.setSize=function(S,O,H=!0){if(ht.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=S,z=O,e.width=Math.floor(S*Q),e.height=Math.floor(O*Q),H===!0&&(e.style.width=S+"px",e.style.height=O+"px"),this.setViewport(0,0,S,O)},this.getDrawingBufferSize=function(S){return S.set(V*Q,z*Q).floor()},this.setDrawingBufferSize=function(S,O,H){V=S,z=O,Q=H,e.width=Math.floor(S*H),e.height=Math.floor(O*H),this.setViewport(0,0,S,O)},this.getCurrentViewport=function(S){return S.copy(v)},this.getViewport=function(S){return S.copy(tt)},this.setViewport=function(S,O,H,j){S.isVector4?tt.set(S.x,S.y,S.z,S.w):tt.set(S,O,H,j),_t.viewport(v.copy(tt).multiplyScalar(Q).floor())},this.getScissor=function(S){return S.copy(it)},this.setScissor=function(S,O,H,j){S.isVector4?it.set(S.x,S.y,S.z,S.w):it.set(S,O,H,j),_t.scissor(A.copy(it).multiplyScalar(Q).floor())},this.getScissorTest=function(){return ot},this.setScissorTest=function(S){_t.setScissorTest(ot=S)},this.setOpaqueSort=function(S){q=S},this.setTransparentSort=function(S){J=S},this.getClearColor=function(S){return S.copy(Yt.getClearColor())},this.setClearColor=function(){Yt.setClearColor.apply(Yt,arguments)},this.getClearAlpha=function(){return Yt.getClearAlpha()},this.setClearAlpha=function(){Yt.setClearAlpha.apply(Yt,arguments)},this.clear=function(S=!0,O=!0,H=!0){let j=0;if(S){let B=!1;if(w!==null){const pt=w.texture.format;B=pt===Fl||pt===kl||pt===Ol}if(B){const pt=w.texture.type,Mt=pt===On||pt===In||pt===gr||pt===Qn||pt===Ul||pt===Nl,Dt=Yt.getClearColor(),Ot=Yt.getClearAlpha(),Wt=Dt.r,Bt=Dt.g,Ht=Dt.b;Mt?(m[0]=Wt,m[1]=Bt,m[2]=Ht,m[3]=Ot,N.clearBufferuiv(N.COLOR,0,m)):(g[0]=Wt,g[1]=Bt,g[2]=Ht,g[3]=Ot,N.clearBufferiv(N.COLOR,0,g))}else j|=N.COLOR_BUFFER_BIT}O&&(j|=N.DEPTH_BUFFER_BIT),H&&(j|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Tt,!1),e.removeEventListener("webglcontextrestored",C,!1),e.removeEventListener("webglcontextcreationerror",st,!1),dt.dispose(),xt.dispose(),Ut.dispose(),b.dispose(),P.dispose(),X.dispose(),Gt.dispose(),R.dispose(),lt.dispose(),ht.dispose(),ht.removeEventListener("sessionstart",we),ht.removeEventListener("sessionend",Qt),ut&&(ut.dispose(),ut=null),de.stop()};function Tt(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function C(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;const S=ee.autoReset,O=Z.enabled,H=Z.autoUpdate,j=Z.needsUpdate,B=Z.type;rt(),ee.autoReset=S,Z.enabled=O,Z.autoUpdate=H,Z.needsUpdate=j,Z.type=B}function st(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function nt(S){const O=S.target;O.removeEventListener("dispose",nt),vt(O)}function vt(S){Ct(S),Ut.remove(S)}function Ct(S){const O=Ut.get(S).programs;O!==void 0&&(O.forEach(function(H){lt.releaseProgram(H)}),S.isShaderMaterial&&lt.releaseShaderCache(S))}this.renderBufferDirect=function(S,O,H,j,B,pt){O===null&&(O=qt);const Mt=B.isMesh&&B.matrixWorld.determinant()<0,Dt=bc(S,O,H,j,B);_t.setMaterial(j,Mt);let Ot=H.index,Wt=1;if(j.wireframe===!0){if(Ot=$.getWireframeAttribute(H),Ot===void 0)return;Wt=2}const Bt=H.drawRange,Ht=H.attributes.position;let he=Bt.start*Wt,We=(Bt.start+Bt.count)*Wt;pt!==null&&(he=Math.max(he,pt.start*Wt),We=Math.min(We,(pt.start+pt.count)*Wt)),Ot!==null?(he=Math.max(he,0),We=Math.min(We,Ot.count)):Ht!=null&&(he=Math.max(he,0),We=Math.min(We,Ht.count));const Me=We-he;if(Me<0||Me===1/0)return;Gt.setup(B,j,Dt,H,Ot);let un,le=Nt;if(Ot!==null&&(un=k.get(Ot),le=wt,le.setIndex(un)),B.isMesh)j.wireframe===!0?(_t.setLineWidth(j.wireframeLinewidth*It()),le.setMode(N.LINES)):le.setMode(N.TRIANGLES);else if(B.isLine){let $t=j.linewidth;$t===void 0&&($t=1),_t.setLineWidth($t*It()),B.isLineSegments?le.setMode(N.LINES):B.isLineLoop?le.setMode(N.LINE_LOOP):le.setMode(N.LINE_STRIP)}else B.isPoints?le.setMode(N.POINTS):B.isSprite&&le.setMode(N.TRIANGLES);if(B.isBatchedMesh)le.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else if(B.isInstancedMesh)le.renderInstances(he,Me,B.count);else if(H.isInstancedBufferGeometry){const $t=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,sa=Math.min(H.instanceCount,$t);le.renderInstances(he,Me,sa)}else le.render(he,Me)};function Jt(S,O,H){S.transparent===!0&&S.side===dn&&S.forceSinglePass===!1?(S.side=Ve,S.needsUpdate=!0,ss(S,O,H),S.side=Fn,S.needsUpdate=!0,ss(S,O,H),S.side=dn):ss(S,O,H)}this.compile=function(S,O,H=null){H===null&&(H=S),f=xt.get(H),f.init(),y.push(f),H.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(f.pushLight(B),B.castShadow&&f.pushShadow(B))}),S!==H&&S.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(f.pushLight(B),B.castShadow&&f.pushShadow(B))}),f.setupLights(x._useLegacyLights);const j=new Set;return S.traverse(function(B){const pt=B.material;if(pt)if(Array.isArray(pt))for(let Mt=0;Mt<pt.length;Mt++){const Dt=pt[Mt];Jt(Dt,H,B),j.add(Dt)}else Jt(pt,H,B),j.add(pt)}),y.pop(),f=null,j},this.compileAsync=function(S,O,H=null){const j=this.compile(S,O,H);return new Promise(B=>{function pt(){if(j.forEach(function(Mt){Ut.get(Mt).currentProgram.isReady()&&j.delete(Mt)}),j.size===0){B(S);return}setTimeout(pt,10)}yt.get("KHR_parallel_shader_compile")!==null?pt():setTimeout(pt,10)})};let Kt=null;function se(S){Kt&&Kt(S)}function we(){de.stop()}function Qt(){de.start()}const de=new Ql;de.setAnimationLoop(se),typeof self<"u"&&de.setContext(self),this.setAnimationLoop=function(S){Kt=S,ht.setAnimationLoop(S),S===null?de.stop():de.start()},ht.addEventListener("sessionstart",we),ht.addEventListener("sessionend",Qt),this.render=function(S,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ht.enabled===!0&&ht.isPresenting===!0&&(ht.cameraAutoUpdate===!0&&ht.updateCamera(O),O=ht.getCamera()),S.isScene===!0&&S.onBeforeRender(x,S,O,w),f=xt.get(S,y.length),f.init(),y.push(f),Et.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),Rt.setFromProjectionMatrix(Et),et=this.localClippingEnabled,W=Pt.init(this.clippingPlanes,et),_=dt.get(S,u.length),_.init(),u.push(_),Ue(S,O,0,x.sortObjects),_.finish(),x.sortObjects===!0&&_.sort(q,J),this.info.render.frame++,W===!0&&Pt.beginShadows();const H=f.state.shadowsArray;if(Z.render(H,S,O),W===!0&&Pt.endShadows(),this.info.autoReset===!0&&this.info.reset(),(ht.enabled===!1||ht.isPresenting===!1||ht.hasDepthSensing()===!1)&&Yt.render(_,S),f.setupLights(x._useLegacyLights),O.isArrayCamera){const j=O.cameras;for(let B=0,pt=j.length;B<pt;B++){const Mt=j[B];Ar(_,S,Mt,Mt.viewport)}}else Ar(_,S,O);w!==null&&(E.updateMultisampleRenderTarget(w),E.updateRenderTargetMipmap(w)),S.isScene===!0&&S.onAfterRender(x,S,O),Gt.resetDefaultState(),U=-1,G=null,y.pop(),y.length>0?f=y[y.length-1]:f=null,u.pop(),u.length>0?_=u[u.length-1]:_=null};function Ue(S,O,H,j){if(S.visible===!1)return;if(S.layers.test(O.layers)){if(S.isGroup)H=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(O);else if(S.isLight)f.pushLight(S),S.castShadow&&f.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||Rt.intersectsSprite(S)){j&&mt.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Et);const Mt=X.update(S),Dt=S.material;Dt.visible&&_.push(S,Mt,Dt,H,mt.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||Rt.intersectsObject(S))){const Mt=X.update(S),Dt=S.material;if(j&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),mt.copy(S.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),mt.copy(Mt.boundingSphere.center)),mt.applyMatrix4(S.matrixWorld).applyMatrix4(Et)),Array.isArray(Dt)){const Ot=Mt.groups;for(let Wt=0,Bt=Ot.length;Wt<Bt;Wt++){const Ht=Ot[Wt],he=Dt[Ht.materialIndex];he&&he.visible&&_.push(S,Mt,he,H,mt.z,Ht)}}else Dt.visible&&_.push(S,Mt,Dt,H,mt.z,null)}}const pt=S.children;for(let Mt=0,Dt=pt.length;Mt<Dt;Mt++)Ue(pt[Mt],O,H,j)}function Ar(S,O,H,j){const B=S.opaque,pt=S.transmissive,Mt=S.transparent;f.setupLightsView(H),W===!0&&Pt.setGlobalState(x.clippingPlanes,H),pt.length>0&&xc(B,pt,O,H),j&&_t.viewport(v.copy(j)),B.length>0&&is(B,O,H),pt.length>0&&is(pt,O,H),Mt.length>0&&is(Mt,O,H),_t.buffers.depth.setTest(!0),_t.buffers.depth.setMask(!0),_t.buffers.color.setMask(!0),_t.setPolygonOffset(!1)}function xc(S,O,H,j){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;const pt=Lt.isWebGL2;ut===null&&(ut=new ii(1,1,{generateMipmaps:!0,type:yt.has("EXT_color_buffer_half_float")?es:On,minFilter:Jn,samples:pt?4:0})),x.getDrawingBufferSize(At),pt?ut.setSize(At.x,At.y):ut.setSize(rr(At.x),rr(At.y));const Mt=x.getRenderTarget();x.setRenderTarget(ut),x.getClearColor(K),I=x.getClearAlpha(),I<1&&x.setClearColor(16777215,.5),x.clear();const Dt=x.toneMapping;x.toneMapping=Nn,is(S,H,j),E.updateMultisampleRenderTarget(ut),E.updateRenderTargetMipmap(ut);let Ot=!1;for(let Wt=0,Bt=O.length;Wt<Bt;Wt++){const Ht=O[Wt],he=Ht.object,We=Ht.geometry,Me=Ht.material,un=Ht.group;if(Me.side===dn&&he.layers.test(j.layers)){const le=Me.side;Me.side=Ve,Me.needsUpdate=!0,Cr(he,H,j,We,Me,un),Me.side=le,Me.needsUpdate=!0,Ot=!0}}Ot===!0&&(E.updateMultisampleRenderTarget(ut),E.updateRenderTargetMipmap(ut)),x.setRenderTarget(Mt),x.setClearColor(K,I),x.toneMapping=Dt}function is(S,O,H){const j=O.isScene===!0?O.overrideMaterial:null;for(let B=0,pt=S.length;B<pt;B++){const Mt=S[B],Dt=Mt.object,Ot=Mt.geometry,Wt=j===null?Mt.material:j,Bt=Mt.group;Dt.layers.test(H.layers)&&Cr(Dt,O,H,Ot,Wt,Bt)}}function Cr(S,O,H,j,B,pt){S.onBeforeRender(x,O,H,j,B,pt),S.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),B.onBeforeRender(x,O,H,j,S,pt),B.transparent===!0&&B.side===dn&&B.forceSinglePass===!1?(B.side=Ve,B.needsUpdate=!0,x.renderBufferDirect(H,O,j,B,S,pt),B.side=Fn,B.needsUpdate=!0,x.renderBufferDirect(H,O,j,B,S,pt),B.side=dn):x.renderBufferDirect(H,O,j,B,S,pt),S.onAfterRender(x,O,H,j,B,pt)}function ss(S,O,H){O.isScene!==!0&&(O=qt);const j=Ut.get(S),B=f.state.lights,pt=f.state.shadowsArray,Mt=B.state.version,Dt=lt.getParameters(S,B.state,pt,O,H),Ot=lt.getProgramCacheKey(Dt);let Wt=j.programs;j.environment=S.isMeshStandardMaterial?O.environment:null,j.fog=O.fog,j.envMap=(S.isMeshStandardMaterial?P:b).get(S.envMap||j.environment),Wt===void 0&&(S.addEventListener("dispose",nt),Wt=new Map,j.programs=Wt);let Bt=Wt.get(Ot);if(Bt!==void 0){if(j.currentProgram===Bt&&j.lightsStateVersion===Mt)return Lr(S,Dt),Bt}else Dt.uniforms=lt.getUniforms(S),S.onBuild(H,Dt,x),S.onBeforeCompile(Dt,x),Bt=lt.acquireProgram(Dt,Ot),Wt.set(Ot,Bt),j.uniforms=Dt.uniforms;const Ht=j.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Ht.clippingPlanes=Pt.uniform),Lr(S,Dt),j.needsLights=Mc(S),j.lightsStateVersion=Mt,j.needsLights&&(Ht.ambientLightColor.value=B.state.ambient,Ht.lightProbe.value=B.state.probe,Ht.directionalLights.value=B.state.directional,Ht.directionalLightShadows.value=B.state.directionalShadow,Ht.spotLights.value=B.state.spot,Ht.spotLightShadows.value=B.state.spotShadow,Ht.rectAreaLights.value=B.state.rectArea,Ht.ltc_1.value=B.state.rectAreaLTC1,Ht.ltc_2.value=B.state.rectAreaLTC2,Ht.pointLights.value=B.state.point,Ht.pointLightShadows.value=B.state.pointShadow,Ht.hemisphereLights.value=B.state.hemi,Ht.directionalShadowMap.value=B.state.directionalShadowMap,Ht.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Ht.spotShadowMap.value=B.state.spotShadowMap,Ht.spotLightMatrix.value=B.state.spotLightMatrix,Ht.spotLightMap.value=B.state.spotLightMap,Ht.pointShadowMap.value=B.state.pointShadowMap,Ht.pointShadowMatrix.value=B.state.pointShadowMatrix),j.currentProgram=Bt,j.uniformsList=null,Bt}function Rr(S){if(S.uniformsList===null){const O=S.currentProgram.getUniforms();S.uniformsList=ks.seqWithValue(O.seq,S.uniforms)}return S.uniformsList}function Lr(S,O){const H=Ut.get(S);H.outputColorSpace=O.outputColorSpace,H.batching=O.batching,H.instancing=O.instancing,H.instancingColor=O.instancingColor,H.skinning=O.skinning,H.morphTargets=O.morphTargets,H.morphNormals=O.morphNormals,H.morphColors=O.morphColors,H.morphTargetsCount=O.morphTargetsCount,H.numClippingPlanes=O.numClippingPlanes,H.numIntersection=O.numClipIntersection,H.vertexAlphas=O.vertexAlphas,H.vertexTangents=O.vertexTangents,H.toneMapping=O.toneMapping}function bc(S,O,H,j,B){O.isScene!==!0&&(O=qt),E.resetTextureUnits();const pt=O.fog,Mt=j.isMeshStandardMaterial?O.environment:null,Dt=w===null?x.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:yn,Ot=(j.isMeshStandardMaterial?P:b).get(j.envMap||Mt),Wt=j.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Bt=!!H.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Ht=!!H.morphAttributes.position,he=!!H.morphAttributes.normal,We=!!H.morphAttributes.color;let Me=Nn;j.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(Me=x.toneMapping);const un=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,le=un!==void 0?un.length:0,$t=Ut.get(j),sa=f.state.lights;if(W===!0&&(et===!0||S!==G)){const qe=S===G&&j.id===U;Pt.setState(j,S,qe)}let ce=!1;j.version===$t.__version?($t.needsLights&&$t.lightsStateVersion!==sa.state.version||$t.outputColorSpace!==Dt||B.isBatchedMesh&&$t.batching===!1||!B.isBatchedMesh&&$t.batching===!0||B.isInstancedMesh&&$t.instancing===!1||!B.isInstancedMesh&&$t.instancing===!0||B.isSkinnedMesh&&$t.skinning===!1||!B.isSkinnedMesh&&$t.skinning===!0||B.isInstancedMesh&&$t.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&$t.instancingColor===!1&&B.instanceColor!==null||$t.envMap!==Ot||j.fog===!0&&$t.fog!==pt||$t.numClippingPlanes!==void 0&&($t.numClippingPlanes!==Pt.numPlanes||$t.numIntersection!==Pt.numIntersection)||$t.vertexAlphas!==Wt||$t.vertexTangents!==Bt||$t.morphTargets!==Ht||$t.morphNormals!==he||$t.morphColors!==We||$t.toneMapping!==Me||Lt.isWebGL2===!0&&$t.morphTargetsCount!==le)&&(ce=!0):(ce=!0,$t.__version=j.version);let Gn=$t.currentProgram;ce===!0&&(Gn=ss(j,O,B));let Pr=!1,Hi=!1,aa=!1;const Ae=Gn.getUniforms(),Hn=$t.uniforms;if(_t.useProgram(Gn.program)&&(Pr=!0,Hi=!0,aa=!0),j.id!==U&&(U=j.id,Hi=!0),Pr||G!==S){Ae.setValue(N,"projectionMatrix",S.projectionMatrix),Ae.setValue(N,"viewMatrix",S.matrixWorldInverse);const qe=Ae.map.cameraPosition;qe!==void 0&&qe.setValue(N,mt.setFromMatrixPosition(S.matrixWorld)),Lt.logarithmicDepthBuffer&&Ae.setValue(N,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Ae.setValue(N,"isOrthographic",S.isOrthographicCamera===!0),G!==S&&(G=S,Hi=!0,aa=!0)}if(B.isSkinnedMesh){Ae.setOptional(N,B,"bindMatrix"),Ae.setOptional(N,B,"bindMatrixInverse");const qe=B.skeleton;qe&&(Lt.floatVertexTextures?(qe.boneTexture===null&&qe.computeBoneTexture(),Ae.setValue(N,"boneTexture",qe.boneTexture,E)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}B.isBatchedMesh&&(Ae.setOptional(N,B,"batchingTexture"),Ae.setValue(N,"batchingTexture",B._matricesTexture,E));const ra=H.morphAttributes;if((ra.position!==void 0||ra.normal!==void 0||ra.color!==void 0&&Lt.isWebGL2===!0)&&zt.update(B,H,Gn),(Hi||$t.receiveShadow!==B.receiveShadow)&&($t.receiveShadow=B.receiveShadow,Ae.setValue(N,"receiveShadow",B.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(Hn.envMap.value=Ot,Hn.flipEnvMap.value=Ot.isCubeTexture&&Ot.isRenderTargetTexture===!1?-1:1),Hi&&(Ae.setValue(N,"toneMappingExposure",x.toneMappingExposure),$t.needsLights&&yc(Hn,aa),pt&&j.fog===!0&&at.refreshFogUniforms(Hn,pt),at.refreshMaterialUniforms(Hn,j,Q,z,ut),ks.upload(N,Rr($t),Hn,E)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(ks.upload(N,Rr($t),Hn,E),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Ae.setValue(N,"center",B.center),Ae.setValue(N,"modelViewMatrix",B.modelViewMatrix),Ae.setValue(N,"normalMatrix",B.normalMatrix),Ae.setValue(N,"modelMatrix",B.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){const qe=j.uniformsGroups;for(let oa=0,Sc=qe.length;oa<Sc;oa++)if(Lt.isWebGL2){const Dr=qe[oa];R.update(Dr,Gn),R.bind(Dr,Gn)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Gn}function yc(S,O){S.ambientLightColor.needsUpdate=O,S.lightProbe.needsUpdate=O,S.directionalLights.needsUpdate=O,S.directionalLightShadows.needsUpdate=O,S.pointLights.needsUpdate=O,S.pointLightShadows.needsUpdate=O,S.spotLights.needsUpdate=O,S.spotLightShadows.needsUpdate=O,S.rectAreaLights.needsUpdate=O,S.hemisphereLights.needsUpdate=O}function Mc(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(S,O,H){Ut.get(S.texture).__webglTexture=O,Ut.get(S.depthTexture).__webglTexture=H;const j=Ut.get(S);j.__hasExternalTextures=!0,j.__hasExternalTextures&&(j.__autoAllocateDepthBuffer=H===void 0,j.__autoAllocateDepthBuffer||yt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),j.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(S,O){const H=Ut.get(S);H.__webglFramebuffer=O,H.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(S,O=0,H=0){w=S,L=O,T=H;let j=!0,B=null,pt=!1,Mt=!1;if(S){const Ot=Ut.get(S);Ot.__useDefaultFramebuffer!==void 0?(_t.bindFramebuffer(N.FRAMEBUFFER,null),j=!1):Ot.__webglFramebuffer===void 0?E.setupRenderTarget(S):Ot.__hasExternalTextures&&E.rebindTextures(S,Ut.get(S.texture).__webglTexture,Ut.get(S.depthTexture).__webglTexture);const Wt=S.texture;(Wt.isData3DTexture||Wt.isDataArrayTexture||Wt.isCompressedArrayTexture)&&(Mt=!0);const Bt=Ut.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Bt[O])?B=Bt[O][H]:B=Bt[O],pt=!0):Lt.isWebGL2&&S.samples>0&&E.useMultisampledRTT(S)===!1?B=Ut.get(S).__webglMultisampledFramebuffer:Array.isArray(Bt)?B=Bt[H]:B=Bt,v.copy(S.viewport),A.copy(S.scissor),F=S.scissorTest}else v.copy(tt).multiplyScalar(Q).floor(),A.copy(it).multiplyScalar(Q).floor(),F=ot;if(_t.bindFramebuffer(N.FRAMEBUFFER,B)&&Lt.drawBuffers&&j&&_t.drawBuffers(S,B),_t.viewport(v),_t.scissor(A),_t.setScissorTest(F),pt){const Ot=Ut.get(S.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+O,Ot.__webglTexture,H)}else if(Mt){const Ot=Ut.get(S.texture),Wt=O||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ot.__webglTexture,H||0,Wt)}U=-1},this.readRenderTargetPixels=function(S,O,H,j,B,pt,Mt){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=Ut.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Mt!==void 0&&(Dt=Dt[Mt]),Dt){_t.bindFramebuffer(N.FRAMEBUFFER,Dt);try{const Ot=S.texture,Wt=Ot.format,Bt=Ot.type;if(Wt!==sn&&ft.convert(Wt)!==N.getParameter(N.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}const Ht=Bt===es&&(yt.has("EXT_color_buffer_half_float")||Lt.isWebGL2&&yt.has("EXT_color_buffer_float"));if(Bt!==On&&ft.convert(Bt)!==N.getParameter(N.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Bt===xn&&(Lt.isWebGL2||yt.has("OES_texture_float")||yt.has("WEBGL_color_buffer_float")))&&!Ht){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=S.width-j&&H>=0&&H<=S.height-B&&N.readPixels(O,H,j,B,ft.convert(Wt),ft.convert(Bt),pt)}finally{const Ot=w!==null?Ut.get(w).__webglFramebuffer:null;_t.bindFramebuffer(N.FRAMEBUFFER,Ot)}}},this.copyFramebufferToTexture=function(S,O,H=0){const j=Math.pow(2,-H),B=Math.floor(O.image.width*j),pt=Math.floor(O.image.height*j);E.setTexture2D(O,0),N.copyTexSubImage2D(N.TEXTURE_2D,H,0,0,S.x,S.y,B,pt),_t.unbindTexture()},this.copyTextureToTexture=function(S,O,H,j=0){const B=O.image.width,pt=O.image.height,Mt=ft.convert(H.format),Dt=ft.convert(H.type);E.setTexture2D(H,0),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,H.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,H.unpackAlignment),O.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,j,S.x,S.y,B,pt,Mt,Dt,O.image.data):O.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,j,S.x,S.y,O.mipmaps[0].width,O.mipmaps[0].height,Mt,O.mipmaps[0].data):N.texSubImage2D(N.TEXTURE_2D,j,S.x,S.y,Mt,Dt,O.image),j===0&&H.generateMipmaps&&N.generateMipmap(N.TEXTURE_2D),_t.unbindTexture()},this.copyTextureToTexture3D=function(S,O,H,j,B=0){if(x.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}const pt=S.max.x-S.min.x+1,Mt=S.max.y-S.min.y+1,Dt=S.max.z-S.min.z+1,Ot=ft.convert(j.format),Wt=ft.convert(j.type);let Bt;if(j.isData3DTexture)E.setTexture3D(j,0),Bt=N.TEXTURE_3D;else if(j.isDataArrayTexture||j.isCompressedArrayTexture)E.setTexture2DArray(j,0),Bt=N.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,j.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,j.unpackAlignment);const Ht=N.getParameter(N.UNPACK_ROW_LENGTH),he=N.getParameter(N.UNPACK_IMAGE_HEIGHT),We=N.getParameter(N.UNPACK_SKIP_PIXELS),Me=N.getParameter(N.UNPACK_SKIP_ROWS),un=N.getParameter(N.UNPACK_SKIP_IMAGES),le=H.isCompressedTexture?H.mipmaps[B]:H.image;N.pixelStorei(N.UNPACK_ROW_LENGTH,le.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,le.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,S.min.x),N.pixelStorei(N.UNPACK_SKIP_ROWS,S.min.y),N.pixelStorei(N.UNPACK_SKIP_IMAGES,S.min.z),H.isDataTexture||H.isData3DTexture?N.texSubImage3D(Bt,B,O.x,O.y,O.z,pt,Mt,Dt,Ot,Wt,le.data):H.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),N.compressedTexSubImage3D(Bt,B,O.x,O.y,O.z,pt,Mt,Dt,Ot,le.data)):N.texSubImage3D(Bt,B,O.x,O.y,O.z,pt,Mt,Dt,Ot,Wt,le),N.pixelStorei(N.UNPACK_ROW_LENGTH,Ht),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,he),N.pixelStorei(N.UNPACK_SKIP_PIXELS,We),N.pixelStorei(N.UNPACK_SKIP_ROWS,Me),N.pixelStorei(N.UNPACK_SKIP_IMAGES,un),B===0&&j.generateMipmaps&&N.generateMipmap(Bt),_t.unbindTexture()},this.initTexture=function(S){S.isCubeTexture?E.setTextureCube(S,0):S.isData3DTexture?E.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?E.setTexture2DArray(S,0):E.setTexture2D(S,0),_t.unbindTexture()},this.resetState=function(){L=0,T=0,w=null,_t.reset(),Gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=t===_r?"display-p3":"srgb",e.unpackColorSpace=ie.workingColorSpace===Ks?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===_e?ei:Bl}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===ei?_e:yn}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}}class Pm extends Mr{}Pm.prototype.isWebGL1Renderer=!0;class Sr{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new kt(t),this.near=e,this.far=n}clone(){return new Sr(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class rc extends xe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}}class Dm{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ir,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=kn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return ni("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,a=this.stride;i<a;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=kn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=kn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ne=new D;class js{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyMatrix4(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyNormalMatrix(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.transformDirection(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=hn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ne(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ne(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ne(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ne(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ne(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=hn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=hn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=hn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=hn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ne(e,this.array),n=ne(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ne(e,this.array),n=ne(n,this.array),i=ne(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,a){return t=t*this.data.stride+this.offset,this.normalized&&(e=ne(e,this.array),n=ne(n,this.array),i=ne(i,this.array),a=ne(a,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=a,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)e.push(this.data.array[i+a])}return new ln(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new js(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)e.push(this.data.array[i+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class oc extends ri{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new kt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let wi;const qi=new D,Ti=new D,Ai=new D,Ci=new bt,Yi=new bt,lc=new fe,Ts=new D,Ki=new D,As=new D,el=new bt,Fa=new bt,nl=new bt;class Im extends xe{constructor(t=new oc){if(super(),this.isSprite=!0,this.type="Sprite",wi===void 0){wi=new De;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Dm(e,5);wi.setIndex([0,1,2,0,2,3]),wi.setAttribute("position",new js(n,3,0,!1)),wi.setAttribute("uv",new js(n,2,3,!1))}this.geometry=wi,this.material=t,this.center=new bt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ti.setFromMatrixScale(this.matrixWorld),lc.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ai.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ti.multiplyScalar(-Ai.z);const n=this.material.rotation;let i,a;n!==0&&(a=Math.cos(n),i=Math.sin(n));const o=this.center;Cs(Ts.set(-.5,-.5,0),Ai,o,Ti,i,a),Cs(Ki.set(.5,-.5,0),Ai,o,Ti,i,a),Cs(As.set(.5,.5,0),Ai,o,Ti,i,a),el.set(0,0),Fa.set(1,0),nl.set(1,1);let r=t.ray.intersectTriangle(Ts,Ki,As,!1,qi);if(r===null&&(Cs(Ki.set(-.5,.5,0),Ai,o,Ti,i,a),Fa.set(0,1),r=t.ray.intersectTriangle(Ts,As,Ki,!1,qi),r===null))return;const l=t.ray.origin.distanceTo(qi);l<t.near||l>t.far||e.push({distance:l,point:qi.clone(),uv:Ze.getInterpolation(qi,Ts,Ki,As,el,Fa,nl,new bt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Cs(s,t,e,n,i,a){Ci.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(Yi.x=a*Ci.x-i*Ci.y,Yi.y=i*Ci.x+a*Ci.y):Yi.copy(Ci),s.copy(t),s.x+=Yi.x,s.y+=Yi.y,s.applyMatrix4(lc)}class $s extends ri{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new kt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const il=new D,sl=new D,al=new fe,za=new Zs,Rs=new ns;class Um extends xe{constructor(t=new De,e=new $s){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,a=e.count;i<a;i++)il.fromBufferAttribute(e,i-1),sl.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=il.distanceTo(sl);t.setAttribute("lineDistance",new re(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,a=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Rs.copy(n.boundingSphere),Rs.applyMatrix4(i),Rs.radius+=a,t.ray.intersectsSphere(Rs)===!1)return;al.copy(i).invert(),za.copy(t.ray).applyMatrix4(al);const r=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=r*r,c=new D,d=new D,h=new D,p=new D,m=this.isLineSegments?2:1,g=n.index,f=n.attributes.position;if(g!==null){const u=Math.max(0,o.start),y=Math.min(g.count,o.start+o.count);for(let x=u,M=y-1;x<M;x+=m){const L=g.getX(x),T=g.getX(x+1);if(c.fromBufferAttribute(f,L),d.fromBufferAttribute(f,T),za.distanceSqToSegment(c,d,p,h)>l)continue;p.applyMatrix4(this.matrixWorld);const U=t.ray.origin.distanceTo(p);U<t.near||U>t.far||e.push({distance:U,point:h.clone().applyMatrix4(this.matrixWorld),index:x,face:null,faceIndex:null,object:this})}}else{const u=Math.max(0,o.start),y=Math.min(f.count,o.start+o.count);for(let x=u,M=y-1;x<M;x+=m){if(c.fromBufferAttribute(f,x),d.fromBufferAttribute(f,x+1),za.distanceSqToSegment(c,d,p,h)>l)continue;p.applyMatrix4(this.matrixWorld);const T=t.ray.origin.distanceTo(p);T<t.near||T>t.far||e.push({distance:T,point:h.clone().applyMatrix4(this.matrixWorld),index:x,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,o=i.length;a<o;a++){const r=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=a}}}}}const rl=new D,ol=new D;class Fs extends Um{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,a=e.count;i<a;i+=2)rl.fromBufferAttribute(e,i),ol.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+rl.distanceTo(ol);t.setAttribute("lineDistance",new re(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Nm extends ze{constructor(t,e,n,i,a,o,r,l,c){super(t,e,n,i,a,o,r,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ta extends De{constructor(t=1,e=1,n=1,i=32,a=1,o=!1,r=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:a,openEnded:o,thetaStart:r,thetaLength:l};const c=this;i=Math.floor(i),a=Math.floor(a);const d=[],h=[],p=[],m=[];let g=0;const _=[],f=n/2;let u=0;y(),o===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(d),this.setAttribute("position",new re(h,3)),this.setAttribute("normal",new re(p,3)),this.setAttribute("uv",new re(m,2));function y(){const M=new D,L=new D;let T=0;const w=(e-t)/n;for(let U=0;U<=a;U++){const G=[],v=U/a,A=v*(e-t)+t;for(let F=0;F<=i;F++){const K=F/i,I=K*l+r,V=Math.sin(I),z=Math.cos(I);L.x=A*V,L.y=-v*n+f,L.z=A*z,h.push(L.x,L.y,L.z),M.set(V,w,z).normalize(),p.push(M.x,M.y,M.z),m.push(K,1-v),G.push(g++)}_.push(G)}for(let U=0;U<i;U++)for(let G=0;G<a;G++){const v=_[G][U],A=_[G+1][U],F=_[G+1][U+1],K=_[G][U+1];d.push(v,A,K),d.push(A,F,K),T+=6}c.addGroup(u,T,0),u+=T}function x(M){const L=g,T=new bt,w=new D;let U=0;const G=M===!0?t:e,v=M===!0?1:-1;for(let F=1;F<=i;F++)h.push(0,f*v,0),p.push(0,v,0),m.push(.5,.5),g++;const A=g;for(let F=0;F<=i;F++){const I=F/i*l+r,V=Math.cos(I),z=Math.sin(I);w.x=G*z,w.y=f*v,w.z=G*V,h.push(w.x,w.y,w.z),p.push(0,v,0),T.x=V*.5+.5,T.y=z*.5*v+.5,m.push(T.x,T.y),g++}for(let F=0;F<i;F++){const K=L+F,I=A+F;M===!0?d.push(I,I+1,K):d.push(I+1,I,K),U+=3}c.addGroup(u,U,M===!0?1:2),u+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ta(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ea extends ta{constructor(t=1,e=1,n=32,i=1,a=!1,o=0,r=Math.PI*2){super(0,t,e,n,i,a,o,r),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:r}}static fromJSON(t){return new ea(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Er extends De{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const a=[],o=[];r(i),c(n),d(),this.setAttribute("position",new re(a,3)),this.setAttribute("normal",new re(a.slice(),3)),this.setAttribute("uv",new re(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function r(y){const x=new D,M=new D,L=new D;for(let T=0;T<e.length;T+=3)m(e[T+0],x),m(e[T+1],M),m(e[T+2],L),l(x,M,L,y)}function l(y,x,M,L){const T=L+1,w=[];for(let U=0;U<=T;U++){w[U]=[];const G=y.clone().lerp(M,U/T),v=x.clone().lerp(M,U/T),A=T-U;for(let F=0;F<=A;F++)F===0&&U===T?w[U][F]=G:w[U][F]=G.clone().lerp(v,F/A)}for(let U=0;U<T;U++)for(let G=0;G<2*(T-U)-1;G++){const v=Math.floor(G/2);G%2===0?(p(w[U][v+1]),p(w[U+1][v]),p(w[U][v])):(p(w[U][v+1]),p(w[U+1][v+1]),p(w[U+1][v]))}}function c(y){const x=new D;for(let M=0;M<a.length;M+=3)x.x=a[M+0],x.y=a[M+1],x.z=a[M+2],x.normalize().multiplyScalar(y),a[M+0]=x.x,a[M+1]=x.y,a[M+2]=x.z}function d(){const y=new D;for(let x=0;x<a.length;x+=3){y.x=a[x+0],y.y=a[x+1],y.z=a[x+2];const M=f(y)/2/Math.PI+.5,L=u(y)/Math.PI+.5;o.push(M,1-L)}g(),h()}function h(){for(let y=0;y<o.length;y+=6){const x=o[y+0],M=o[y+2],L=o[y+4],T=Math.max(x,M,L),w=Math.min(x,M,L);T>.9&&w<.1&&(x<.2&&(o[y+0]+=1),M<.2&&(o[y+2]+=1),L<.2&&(o[y+4]+=1))}}function p(y){a.push(y.x,y.y,y.z)}function m(y,x){const M=y*3;x.x=t[M+0],x.y=t[M+1],x.z=t[M+2]}function g(){const y=new D,x=new D,M=new D,L=new D,T=new bt,w=new bt,U=new bt;for(let G=0,v=0;G<a.length;G+=9,v+=6){y.set(a[G+0],a[G+1],a[G+2]),x.set(a[G+3],a[G+4],a[G+5]),M.set(a[G+6],a[G+7],a[G+8]),T.set(o[v+0],o[v+1]),w.set(o[v+2],o[v+3]),U.set(o[v+4],o[v+5]),L.copy(y).add(x).add(M).divideScalar(3);const A=f(L);_(T,v+0,y,A),_(w,v+2,x,A),_(U,v+4,M,A)}}function _(y,x,M,L){L<0&&y.x===1&&(o[x]=y.x-1),M.x===0&&M.z===0&&(o[x]=L/2/Math.PI+.5)}function f(y){return Math.atan2(y.z,-y.x)}function u(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Er(t.vertices,t.indices,t.radius,t.details)}}const Ls=new D,Ps=new D,Ba=new D,Ds=new Ze;class cc extends De{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){const i=Math.pow(10,4),a=Math.cos(ts*e),o=t.getIndex(),r=t.getAttribute("position"),l=o?o.count:r.count,c=[0,0,0],d=["a","b","c"],h=new Array(3),p={},m=[];for(let g=0;g<l;g+=3){o?(c[0]=o.getX(g),c[1]=o.getX(g+1),c[2]=o.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);const{a:_,b:f,c:u}=Ds;if(_.fromBufferAttribute(r,c[0]),f.fromBufferAttribute(r,c[1]),u.fromBufferAttribute(r,c[2]),Ds.getNormal(Ba),h[0]=`${Math.round(_.x*i)},${Math.round(_.y*i)},${Math.round(_.z*i)}`,h[1]=`${Math.round(f.x*i)},${Math.round(f.y*i)},${Math.round(f.z*i)}`,h[2]=`${Math.round(u.x*i)},${Math.round(u.y*i)},${Math.round(u.z*i)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let y=0;y<3;y++){const x=(y+1)%3,M=h[y],L=h[x],T=Ds[d[y]],w=Ds[d[x]],U=`${M}_${L}`,G=`${L}_${M}`;G in p&&p[G]?(Ba.dot(p[G].normal)<=a&&(m.push(T.x,T.y,T.z),m.push(w.x,w.y,w.z)),p[G]=null):U in p||(p[U]={index0:c[y],index1:c[x],normal:Ba.clone()})}}for(const g in p)if(p[g]){const{index0:_,index1:f}=p[g];Ls.fromBufferAttribute(r,_),Ps.fromBufferAttribute(r,f),m.push(Ls.x,Ls.y,Ls.z),m.push(Ps.x,Ps.y,Ps.z)}this.setAttribute("position",new re(m,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}class Bn extends Er{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,a,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Bn(t.radius,t.detail)}}class wr extends De{constructor(t=.5,e=1,n=32,i=1,a=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:a,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);const r=[],l=[],c=[],d=[];let h=t;const p=(e-t)/i,m=new D,g=new bt;for(let _=0;_<=i;_++){for(let f=0;f<=n;f++){const u=a+f/n*o;m.x=h*Math.cos(u),m.y=h*Math.sin(u),l.push(m.x,m.y,m.z),c.push(0,0,1),g.x=(m.x/e+1)/2,g.y=(m.y/e+1)/2,d.push(g.x,g.y)}h+=p}for(let _=0;_<i;_++){const f=_*(n+1);for(let u=0;u<n;u++){const y=u+f,x=y,M=y+n+1,L=y+n+2,T=y+1;r.push(x,M,T),r.push(M,L,T)}}this.setIndex(r),this.setAttribute("position",new re(l,3)),this.setAttribute("normal",new re(c,3)),this.setAttribute("uv",new re(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new wr(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class na extends De{constructor(t=1,e=32,n=16,i=0,a=Math.PI*2,o=0,r=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:a,thetaStart:o,thetaLength:r},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+r,Math.PI);let c=0;const d=[],h=new D,p=new D,m=[],g=[],_=[],f=[];for(let u=0;u<=n;u++){const y=[],x=u/n;let M=0;u===0&&o===0?M=.5/e:u===n&&l===Math.PI&&(M=-.5/e);for(let L=0;L<=e;L++){const T=L/e;h.x=-t*Math.cos(i+T*a)*Math.sin(o+x*r),h.y=t*Math.cos(o+x*r),h.z=t*Math.sin(i+T*a)*Math.sin(o+x*r),g.push(h.x,h.y,h.z),p.copy(h).normalize(),_.push(p.x,p.y,p.z),f.push(T+M,1-x),y.push(c++)}d.push(y)}for(let u=0;u<n;u++)for(let y=0;y<e;y++){const x=d[u][y+1],M=d[u][y],L=d[u+1][y],T=d[u+1][y+1];(u!==0||o>0)&&m.push(x,M,T),(u!==n-1||l<Math.PI)&&m.push(M,L,T)}this.setIndex(m),this.setAttribute("position",new re(g,3)),this.setAttribute("normal",new re(_,3)),this.setAttribute("uv",new re(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new na(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class an extends ri{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new kt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gl,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class dc extends $s{constructor(t){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(t)}copy(t){return super.copy(t),this.scale=t.scale,this.dashSize=t.dashSize,this.gapSize=t.gapSize,this}}class hc extends xe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new kt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}}class uc extends hc{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new kt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Ga=new fe,ll=new D,cl=new D;class Om{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new bt(512,512),this.map=null,this.mapPass=null,this.matrix=new fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xr,this._frameExtents=new bt(1,1),this._viewportCount=1,this._viewports=[new Ee(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;ll.setFromMatrixPosition(t.matrixWorld),e.position.copy(ll),cl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(cl),e.updateMatrixWorld(),Ga.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ga),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ga)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class km extends Om{constructor(){super(new br(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Xs extends hc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xe.DEFAULT_UP),this.updateMatrix(),this.target=new xe,this.shadow=new km}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Fm{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=dl(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=dl();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function dl(){return(typeof performance>"u"?Date:performance).now()}class zm{constructor(t,e,n=0,i=1/0){this.ray=new Zs(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new vr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}intersectObject(t,e=!0,n=[]){return lr(t,this,n,e),n.sort(hl),n}intersectObjects(t,e=!0,n=[]){for(let i=0,a=t.length;i<a;i++)lr(t[i],this,n,e);return n.sort(hl),n}}function hl(s,t){return s.distance-t.distance}function lr(s,t,e,n){if(s.layers.test(t.layers)&&s.raycast(t,e),n===!0){const i=s.children;for(let a=0,o=i.length;a<o;a++)lr(i[a],t,e,!0)}}class ul{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Fe(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:mr}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=mr);const fl={type:"change"},Ha={type:"start"},pl={type:"end"},Is=new Zs,ml=new Dn,Bm=Math.cos(70*yd.DEG2RAD);class Gm extends ai{constructor(t,e){super(),this.object=t,this.domElement=e,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new D,this.cursor=new D,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:oi.ROTATE,MIDDLE:oi.DOLLY,RIGHT:oi.PAN},this.touches={ONE:li.ROTATE,TWO:li.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return r.phi},this.getAzimuthalAngle=function(){return r.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(R){R.addEventListener("keydown",xt),this._domElementKeyEvents=R},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",xt),this._domElementKeyEvents=null},this.saveState=function(){n.target0.copy(n.target),n.position0.copy(n.object.position),n.zoom0=n.object.zoom},this.reset=function(){n.target.copy(n.target0),n.object.position.copy(n.position0),n.object.zoom=n.zoom0,n.object.updateProjectionMatrix(),n.dispatchEvent(fl),n.update(),a=i.NONE},this.update=function(){const R=new D,rt=new si().setFromUnitVectors(t.up,new D(0,1,0)),ht=rt.clone().invert(),Tt=new D,C=new si,st=new D,nt=2*Math.PI;return function(Ct=null){const Jt=n.object.position;R.copy(Jt).sub(n.target),R.applyQuaternion(rt),r.setFromVector3(R),n.autoRotate&&a===i.NONE&&F(v(Ct)),n.enableDamping?(r.theta+=l.theta*n.dampingFactor,r.phi+=l.phi*n.dampingFactor):(r.theta+=l.theta,r.phi+=l.phi);let Kt=n.minAzimuthAngle,se=n.maxAzimuthAngle;isFinite(Kt)&&isFinite(se)&&(Kt<-Math.PI?Kt+=nt:Kt>Math.PI&&(Kt-=nt),se<-Math.PI?se+=nt:se>Math.PI&&(se-=nt),Kt<=se?r.theta=Math.max(Kt,Math.min(se,r.theta)):r.theta=r.theta>(Kt+se)/2?Math.max(Kt,r.theta):Math.min(se,r.theta)),r.phi=Math.max(n.minPolarAngle,Math.min(n.maxPolarAngle,r.phi)),r.makeSafe(),n.enableDamping===!0?n.target.addScaledVector(d,n.dampingFactor):n.target.add(d),n.target.sub(n.cursor),n.target.clampLength(n.minTargetRadius,n.maxTargetRadius),n.target.add(n.cursor),n.zoomToCursor&&T||n.object.isOrthographicCamera?r.radius=tt(r.radius):r.radius=tt(r.radius*c),R.setFromSpherical(r),R.applyQuaternion(ht),Jt.copy(n.target).add(R),n.object.lookAt(n.target),n.enableDamping===!0?(l.theta*=1-n.dampingFactor,l.phi*=1-n.dampingFactor,d.multiplyScalar(1-n.dampingFactor)):(l.set(0,0,0),d.set(0,0,0));let we=!1;if(n.zoomToCursor&&T){let Qt=null;if(n.object.isPerspectiveCamera){const de=R.length();Qt=tt(de*c);const Ue=de-Qt;n.object.position.addScaledVector(M,Ue),n.object.updateMatrixWorld()}else if(n.object.isOrthographicCamera){const de=new D(L.x,L.y,0);de.unproject(n.object),n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/c)),n.object.updateProjectionMatrix(),we=!0;const Ue=new D(L.x,L.y,0);Ue.unproject(n.object),n.object.position.sub(Ue).add(de),n.object.updateMatrixWorld(),Qt=R.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),n.zoomToCursor=!1;Qt!==null&&(this.screenSpacePanning?n.target.set(0,0,-1).transformDirection(n.object.matrix).multiplyScalar(Qt).add(n.object.position):(Is.origin.copy(n.object.position),Is.direction.set(0,0,-1).transformDirection(n.object.matrix),Math.abs(n.object.up.dot(Is.direction))<Bm?t.lookAt(n.target):(ml.setFromNormalAndCoplanarPoint(n.object.up,n.target),Is.intersectPlane(ml,n.target))))}else n.object.isOrthographicCamera&&(we=c!==1,we&&(n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/c)),n.object.updateProjectionMatrix()));return c=1,T=!1,we||Tt.distanceToSquared(n.object.position)>o||8*(1-C.dot(n.object.quaternion))>o||st.distanceToSquared(n.target)>0?(n.dispatchEvent(fl),Tt.copy(n.object.position),C.copy(n.object.quaternion),st.copy(n.target),!0):!1}}(),this.dispose=function(){n.domElement.removeEventListener("contextmenu",Yt),n.domElement.removeEventListener("pointerdown",E),n.domElement.removeEventListener("pointercancel",P),n.domElement.removeEventListener("wheel",X),n.domElement.removeEventListener("pointermove",b),n.domElement.removeEventListener("pointerup",P),n._domElementKeyEvents!==null&&(n._domElementKeyEvents.removeEventListener("keydown",xt),n._domElementKeyEvents=null)};const n=this,i={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6};let a=i.NONE;const o=1e-6,r=new ul,l=new ul;let c=1;const d=new D,h=new bt,p=new bt,m=new bt,g=new bt,_=new bt,f=new bt,u=new bt,y=new bt,x=new bt,M=new D,L=new bt;let T=!1;const w=[],U={};let G=!1;function v(R){return R!==null?2*Math.PI/60*n.autoRotateSpeed*R:2*Math.PI/60/60*n.autoRotateSpeed}function A(R){const rt=Math.abs(R*.01);return Math.pow(.95,n.zoomSpeed*rt)}function F(R){l.theta-=R}function K(R){l.phi-=R}const I=function(){const R=new D;return function(ht,Tt){R.setFromMatrixColumn(Tt,0),R.multiplyScalar(-ht),d.add(R)}}(),V=function(){const R=new D;return function(ht,Tt){n.screenSpacePanning===!0?R.setFromMatrixColumn(Tt,1):(R.setFromMatrixColumn(Tt,0),R.crossVectors(n.object.up,R)),R.multiplyScalar(ht),d.add(R)}}(),z=function(){const R=new D;return function(ht,Tt){const C=n.domElement;if(n.object.isPerspectiveCamera){const st=n.object.position;R.copy(st).sub(n.target);let nt=R.length();nt*=Math.tan(n.object.fov/2*Math.PI/180),I(2*ht*nt/C.clientHeight,n.object.matrix),V(2*Tt*nt/C.clientHeight,n.object.matrix)}else n.object.isOrthographicCamera?(I(ht*(n.object.right-n.object.left)/n.object.zoom/C.clientWidth,n.object.matrix),V(Tt*(n.object.top-n.object.bottom)/n.object.zoom/C.clientHeight,n.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),n.enablePan=!1)}}();function Q(R){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?c/=R:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function q(R){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?c*=R:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function J(R,rt){if(!n.zoomToCursor)return;T=!0;const ht=n.domElement.getBoundingClientRect(),Tt=R-ht.left,C=rt-ht.top,st=ht.width,nt=ht.height;L.x=Tt/st*2-1,L.y=-(C/nt)*2+1,M.set(L.x,L.y,1).unproject(n.object).sub(n.object.position).normalize()}function tt(R){return Math.max(n.minDistance,Math.min(n.maxDistance,R))}function it(R){h.set(R.clientX,R.clientY)}function ot(R){J(R.clientX,R.clientX),u.set(R.clientX,R.clientY)}function Rt(R){g.set(R.clientX,R.clientY)}function W(R){p.set(R.clientX,R.clientY),m.subVectors(p,h).multiplyScalar(n.rotateSpeed);const rt=n.domElement;F(2*Math.PI*m.x/rt.clientHeight),K(2*Math.PI*m.y/rt.clientHeight),h.copy(p),n.update()}function et(R){y.set(R.clientX,R.clientY),x.subVectors(y,u),x.y>0?Q(A(x.y)):x.y<0&&q(A(x.y)),u.copy(y),n.update()}function ut(R){_.set(R.clientX,R.clientY),f.subVectors(_,g).multiplyScalar(n.panSpeed),z(f.x,f.y),g.copy(_),n.update()}function Et(R){J(R.clientX,R.clientY),R.deltaY<0?q(A(R.deltaY)):R.deltaY>0&&Q(A(R.deltaY)),n.update()}function At(R){let rt=!1;switch(R.code){case n.keys.UP:R.ctrlKey||R.metaKey||R.shiftKey?K(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):z(0,n.keyPanSpeed),rt=!0;break;case n.keys.BOTTOM:R.ctrlKey||R.metaKey||R.shiftKey?K(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):z(0,-n.keyPanSpeed),rt=!0;break;case n.keys.LEFT:R.ctrlKey||R.metaKey||R.shiftKey?F(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):z(n.keyPanSpeed,0),rt=!0;break;case n.keys.RIGHT:R.ctrlKey||R.metaKey||R.shiftKey?F(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):z(-n.keyPanSpeed,0),rt=!0;break}rt&&(R.preventDefault(),n.update())}function mt(R){if(w.length===1)h.set(R.pageX,R.pageY);else{const rt=ft(R),ht=.5*(R.pageX+rt.x),Tt=.5*(R.pageY+rt.y);h.set(ht,Tt)}}function qt(R){if(w.length===1)g.set(R.pageX,R.pageY);else{const rt=ft(R),ht=.5*(R.pageX+rt.x),Tt=.5*(R.pageY+rt.y);g.set(ht,Tt)}}function It(R){const rt=ft(R),ht=R.pageX-rt.x,Tt=R.pageY-rt.y,C=Math.sqrt(ht*ht+Tt*Tt);u.set(0,C)}function N(R){n.enableZoom&&It(R),n.enablePan&&qt(R)}function oe(R){n.enableZoom&&It(R),n.enableRotate&&mt(R)}function yt(R){if(w.length==1)p.set(R.pageX,R.pageY);else{const ht=ft(R),Tt=.5*(R.pageX+ht.x),C=.5*(R.pageY+ht.y);p.set(Tt,C)}m.subVectors(p,h).multiplyScalar(n.rotateSpeed);const rt=n.domElement;F(2*Math.PI*m.x/rt.clientHeight),K(2*Math.PI*m.y/rt.clientHeight),h.copy(p)}function Lt(R){if(w.length===1)_.set(R.pageX,R.pageY);else{const rt=ft(R),ht=.5*(R.pageX+rt.x),Tt=.5*(R.pageY+rt.y);_.set(ht,Tt)}f.subVectors(_,g).multiplyScalar(n.panSpeed),z(f.x,f.y),g.copy(_)}function _t(R){const rt=ft(R),ht=R.pageX-rt.x,Tt=R.pageY-rt.y,C=Math.sqrt(ht*ht+Tt*Tt);y.set(0,C),x.set(0,Math.pow(y.y/u.y,n.zoomSpeed)),Q(x.y),u.copy(y);const st=(R.pageX+rt.x)*.5,nt=(R.pageY+rt.y)*.5;J(st,nt)}function ee(R){n.enableZoom&&_t(R),n.enablePan&&Lt(R)}function Ut(R){n.enableZoom&&_t(R),n.enableRotate&&yt(R)}function E(R){n.enabled!==!1&&(w.length===0&&(n.domElement.setPointerCapture(R.pointerId),n.domElement.addEventListener("pointermove",b),n.domElement.addEventListener("pointerup",P)),zt(R),R.pointerType==="touch"?Pt(R):k(R))}function b(R){n.enabled!==!1&&(R.pointerType==="touch"?Z(R):$(R))}function P(R){switch(Nt(R),w.length){case 0:n.domElement.releasePointerCapture(R.pointerId),n.domElement.removeEventListener("pointermove",b),n.domElement.removeEventListener("pointerup",P),n.dispatchEvent(pl),a=i.NONE;break;case 1:const rt=w[0],ht=U[rt];Pt({pointerId:rt,pageX:ht.x,pageY:ht.y});break}}function k(R){let rt;switch(R.button){case 0:rt=n.mouseButtons.LEFT;break;case 1:rt=n.mouseButtons.MIDDLE;break;case 2:rt=n.mouseButtons.RIGHT;break;default:rt=-1}switch(rt){case oi.DOLLY:if(n.enableZoom===!1)return;ot(R),a=i.DOLLY;break;case oi.ROTATE:if(R.ctrlKey||R.metaKey||R.shiftKey){if(n.enablePan===!1)return;Rt(R),a=i.PAN}else{if(n.enableRotate===!1)return;it(R),a=i.ROTATE}break;case oi.PAN:if(R.ctrlKey||R.metaKey||R.shiftKey){if(n.enableRotate===!1)return;it(R),a=i.ROTATE}else{if(n.enablePan===!1)return;Rt(R),a=i.PAN}break;default:a=i.NONE}a!==i.NONE&&n.dispatchEvent(Ha)}function $(R){switch(a){case i.ROTATE:if(n.enableRotate===!1)return;W(R);break;case i.DOLLY:if(n.enableZoom===!1)return;et(R);break;case i.PAN:if(n.enablePan===!1)return;ut(R);break}}function X(R){n.enabled===!1||n.enableZoom===!1||a!==i.NONE||(R.preventDefault(),n.dispatchEvent(Ha),Et(lt(R)),n.dispatchEvent(pl))}function lt(R){const rt=R.deltaMode,ht={clientX:R.clientX,clientY:R.clientY,deltaY:R.deltaY};switch(rt){case 1:ht.deltaY*=16;break;case 2:ht.deltaY*=100;break}return R.ctrlKey&&!G&&(ht.deltaY*=10),ht}function at(R){R.key==="Control"&&(G=!0,n.domElement.getRootNode().addEventListener("keyup",dt,{passive:!0,capture:!0}))}function dt(R){R.key==="Control"&&(G=!1,n.domElement.getRootNode().removeEventListener("keyup",dt,{passive:!0,capture:!0}))}function xt(R){n.enabled===!1||n.enablePan===!1||At(R)}function Pt(R){switch(wt(R),w.length){case 1:switch(n.touches.ONE){case li.ROTATE:if(n.enableRotate===!1)return;mt(R),a=i.TOUCH_ROTATE;break;case li.PAN:if(n.enablePan===!1)return;qt(R),a=i.TOUCH_PAN;break;default:a=i.NONE}break;case 2:switch(n.touches.TWO){case li.DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;N(R),a=i.TOUCH_DOLLY_PAN;break;case li.DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;oe(R),a=i.TOUCH_DOLLY_ROTATE;break;default:a=i.NONE}break;default:a=i.NONE}a!==i.NONE&&n.dispatchEvent(Ha)}function Z(R){switch(wt(R),a){case i.TOUCH_ROTATE:if(n.enableRotate===!1)return;yt(R),n.update();break;case i.TOUCH_PAN:if(n.enablePan===!1)return;Lt(R),n.update();break;case i.TOUCH_DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;ee(R),n.update();break;case i.TOUCH_DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;Ut(R),n.update();break;default:a=i.NONE}}function Yt(R){n.enabled!==!1&&R.preventDefault()}function zt(R){w.push(R.pointerId)}function Nt(R){delete U[R.pointerId];for(let rt=0;rt<w.length;rt++)if(w[rt]==R.pointerId){w.splice(rt,1);return}}function wt(R){let rt=U[R.pointerId];rt===void 0&&(rt=new bt,U[R.pointerId]=rt),rt.set(R.pageX,R.pageY)}function ft(R){const rt=R.pointerId===w[0]?w[1]:w[0];return U[rt]}n.domElement.addEventListener("contextmenu",Yt),n.domElement.addEventListener("pointerdown",E),n.domElement.addEventListener("pointercancel",P),n.domElement.addEventListener("wheel",X,{passive:!1}),n.domElement.getRootNode().addEventListener("keydown",at,{passive:!0,capture:!0}),this.update()}}const Rn={sky:16118248,plate:14998988,plateTop:15722971,gridMajor:10984323,frame:12102803,select:16747076};class Hm{constructor(t){this.canvas=t,this.renderer=new Mr({canvas:t,antialias:!0,preserveDrawingBuffer:!0,alpha:!1,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Rl,this.renderer.outputColorSpace=_e,this.renderer.toneMapping=Pl,this.renderer.toneMappingExposure=1.12,this.scene=new rc,this.scene.background=new kt(Rn.sky),this.scene.fog=new Sr(Rn.sky,90,200),this.size=20,this.grid=null,this.groundGroup=new gt,this.worldGroup=new gt,this.helperGroup=new gt,this.scene.add(this.groundGroup,this.worldGroup,this.helperGroup),this._initLights(),this._initCamera(),this._initHelpers(),this._raycaster=new zm,this._pointer=new bt,this.resize(),window.addEventListener("resize",()=>this.resize())}_initLights(){const t=new uc(16777215,14142905,.9);t.position.set(0,60,0),this.scene.add(t);const e=new Xs(16774370,2);e.position.set(28,46,20),e.castShadow=!0,e.shadow.mapSize.set(2048,2048),e.shadow.camera.left=-40,e.shadow.camera.right=40,e.shadow.camera.top=40,e.shadow.camera.bottom=-40,e.shadow.camera.near=1,e.shadow.camera.far=140,e.shadow.bias=-6e-4,e.shadow.normalBias=.02,this.scene.add(e),this.keyLight=e;const n=new Xs(14477557,.35);n.position.set(-24,26,-18),this.scene.add(n)}_initCamera(){const t=window.innerWidth/window.innerHeight;this.persp=new Ge(42,t,.5,400),this.persp.position.set(24,26,30),this.viewHeight=30;const{left:e,right:n,top:i,bottom:a}=this._orthoBounds(t,this.viewHeight);this.ortho=new br(e,n,i,a,-200,400),this.ortho.position.copy(this.persp.position),this.activeCamera=this.persp,this.controls=new Gm(this.persp,this.canvas),this.controls.enableDamping=!0,this.controls.dampingFactor=.09,this.controls.minDistance=8,this.controls.maxDistance=110,this.controls.maxPolarAngle=Math.PI*.47,this.controls.minPolarAngle=.12,this.controls.target.set(0,0,0),this.controls.autoRotateSpeed=.6,this.controls.update(),this._anim=null}_orthoBounds(t,e){const n=e/2,i=n*t;return{left:-i,right:i,top:n,bottom:-n}}resize(){const t=window.innerWidth,e=window.innerHeight;this.renderer.setSize(t,e,!1),this.persp.aspect=t/e,this.persp.updateProjectionMatrix();const n=this._orthoBounds(t/e,this.viewHeight);this.ortho.left=n.left,this.ortho.right=n.right,this.ortho.top=n.top,this.ortho.bottom=n.bottom,this.ortho.updateProjectionMatrix()}_initHelpers(){this.plate=new gt,this.groundGroup.add(this.plate),this.annotations=[],this.zoneGroup=new gt,this.helperGroup.add(this.zoneGroup),this.selectFrame=this._makeFrame(Rn.select),this.selectFrame.visible=!1,this.helperGroup.add(this.selectFrame),this.hoverCell=this._makeCellHighlighter(),this.hoverCell.visible=!1,this.helperGroup.add(this.hoverCell)}_makeFrame(t){const e=new gt,n=new Le({color:t,transparent:!0,opacity:.95}),i=.12,a=new Ft(new ge(1,i),n),o=new Ft(new ge(1,i),n),r=new Ft(new ge(i,1),n),l=new Ft(new ge(i,1),n);for(const c of[a,o,r,l])c.rotation.x=-Math.PI/2,c.renderOrder=3,e.add(c);return e.userData.parts={top:a,bottom:o,left:r,right:l},e.userData.material=n,e}_makeCellHighlighter(){const t=new gt,e=new ge(.96,.96),n=new Le({color:16751189,transparent:!0,opacity:.28}),i=new Ft(e,n);i.rotation.x=-Math.PI/2,i.position.y=.02,t.add(i);const a=new Ft(new wr(.44,.48,4,1),new Le({color:16747076,transparent:!0,opacity:.9,side:dn}));return a.rotation.x=-Math.PI/2,a.rotation.z=Math.PI/4,a.position.y=.022,t.add(a),t}buildGround(t){this.size=t,this.plate.clear(),this.zoneGroup.clear();const e=t+7,n=new Ft(new Xe(e,1.2,e),new an({color:Rn.plate,roughness:.95}));n.position.y=-.62,n.receiveShadow=!0,n.castShadow=!0,this.plate.add(n);const i=new Ft(new ge(t,t),new an({color:Rn.plateTop,roughness:.98}));i.rotation.x=-Math.PI/2,i.position.y=.001,i.receiveShadow=!0,this.plate.add(i);const a=[],o=.014,r=t/2;for(let w=0;w<=t;w++){const U=-r+w;a.push(U,o,-r,U,o,r),a.push(-r,o,U,r,o,U)}const l=new De;l.setAttribute("position",new re(a,3));const c=new $s({color:11905942,transparent:!0,opacity:.8}),d=new Fs(l,c);this.plate.add(d);const h=[];for(let w=0;w<=t;w+=5){const U=-r+w;h.push(U,o+.001,-r,U,o+.001,r),h.push(-r,o+.001,U,r,o+.001,U)}const p=new De;p.setAttribute("position",new re(h,3));const m=new Fs(p,new $s({color:Rn.gridMajor,transparent:!0,opacity:.95}));this.plate.add(m);const g=new an({color:Rn.frame,roughness:.9}),_=.34,f=[[t+_*2,.36,_,0,.18,-r-_/2],[t+_*2,.36,_,0,.18,r+_/2],[_,.36,t,-r-_/2,.18,0],[_,.36,t,r+_/2,.18,0]];for(const[w,U,G,v,A,F]of f){const K=new Ft(new Xe(w,U,G),g);K.position.set(v,A,F),K.castShadow=!0,K.receiveShadow=!0,this.plate.add(K)}this.annotations=[];const u=this.makeLabel("北 N","#8a8378",!0);u.position.set(0,1.9,-r-2.3),u.scale.multiplyScalar(.95),this.plate.add(u),this.annotations.push(u);const y=new Ft(new ea(.42,1.5,4),new an({color:11905426,roughness:.9,flatShading:!0}));y.position.set(0,.34,-r-2.3),y.rotation.x=-Math.PI/2,y.rotation.z=Math.PI/4,y.castShadow=!0,this.plate.add(y);const x=new gt,M=new an({color:10260857,roughness:.9}),L=new Ft(new Xe(10,.12,.26),M);L.position.set(0,.12,0),x.add(L);for(const w of[-5,5]){const U=new Ft(new Xe(.16,.14,.7),M);U.position.set(w,.12,0),x.add(U)}x.position.set(-r+6.4,.02,r+2.4),this.plate.add(x);const T=this.makeLabel("10 格 ≈ 30 m","#8a8378",!0);T.position.set(-r+6.4,.9,r+3.9),T.scale.multiplyScalar(.82),this.plate.add(T),this.annotations.push(T),this.pickPlane||(this.pickPlane=new Ft(new ge(1,1),new Le({visible:!1})),this.pickPlane.rotation.x=-Math.PI/2,this.scene.add(this.pickPlane)),this.pickPlane.scale.set(t+20,t+20,1),this.pickPlane.position.y=0}showZones(t,e){if(this.zoneGroup.clear(),!!t)for(const n of t){const i=new ge(n.w,n.d),a=new Ft(i,new Le({color:new kt(n.color),transparent:!0,opacity:.3,depthWrite:!1}));a.rotation.x=-Math.PI/2,a.position.set(n.x+n.w/2-e/2,.018,n.z+n.d/2-e/2),this.zoneGroup.add(a);const o=new Fs(new cc(i),new dc({color:new kt(n.color).offsetHSL(0,.1,-.18),dashSize:.6,gapSize:.42,transparent:!0,opacity:.95}));o.computeLineDistances(),o.rotation.x=-Math.PI/2,o.position.set(n.x+n.w/2-e/2,.03,n.z+n.d/2-e/2),this.zoneGroup.add(o);const r=this.makeLabel(n.label,n.color);r.position.set(n.x+n.w/2-e/2,.6,n.z+n.d/2-e/2),this.zoneGroup.add(r)}}makeLabel(t,e="#7a7368",n=!1){const i=document.createElement("canvas"),a=18,o=44,r=i.getContext("2d");r.font=`600 ${o}px "PingFang SC","Microsoft YaHei",sans-serif`;const l=r.measureText(t).width;i.width=Math.ceil(l+a*2),i.height=o+a*1.2;const c=i.getContext("2d");c.font=`600 ${o}px "PingFang SC","Microsoft YaHei",sans-serif`,c.fillStyle="rgba(255,255,255,0.82)";const d=10,h=i.width,p=i.height;c.beginPath(),c.moveTo(d,0),c.arcTo(h,0,h,p,d),c.arcTo(h,p,0,p,d),c.arcTo(0,p,0,0,d),c.arcTo(0,0,h,0,d),c.closePath(),c.fill(),c.fillStyle=e,c.textAlign="center",c.textBaseline="middle",c.fillText(t,h/2,p/2+2);const m=new Nm(i);m.colorSpace=_e;const g=new Im(new oc({map:m,transparent:!0,depthWrite:!1,depthTest:!n}));n&&(g.renderOrder=20);const _=.026;return g.scale.set(i.width*_,i.height*_,1),g.userData.dispose=()=>{m.dispose(),g.material.dispose()},g}setAnnotationsVisible(t){for(const e of this.annotations||[])e.visible=t}hideZones(){this.zoneGroup.clear()}showSelection(t,e,n=Rn.select){if(!t){this.selectFrame.visible=!1;return}this.selectFrame.visible=!0,this.selectFrame.userData.material.color.set(n);const i=t.w,a=t.d,o=t.i0+i/2-e/2,r=t.j0+a/2-e/2,l=this.selectFrame.userData.parts;l.top.scale.set(i,1,1),l.top.position.set(o,.03,r-a/2),l.bottom.scale.set(i,1,1),l.bottom.position.set(o,.03,r+a/2),l.left.scale.set(1,a,1),l.left.position.set(o-i/2,.03,r),l.right.scale.set(1,a,1),l.right.position.set(o+i/2,.03,r)}hideSelection(){this.selectFrame.visible=!1}showHoverCell(t,e,n,i=16751189){const a={x:t-n/2+.5,z:e-n/2+.5};this.hoverCell.visible=!0,this.hoverCell.position.set(a.x,0,a.z),this.hoverCell.children[0].material.color.set(i)}hideHoverCell(){this.hoverCell.visible=!1}setPointer(t,e){const n=this.canvas.getBoundingClientRect();this._pointer.x=(t-n.left)/n.width*2-1,this._pointer.y=-((e-n.top)/n.height)*2+1}pickGround(t,e){this.setPointer(t,e),this._raycaster.setFromCamera(this._pointer,this.activeCamera);const n=this._raycaster.intersectObject(this.pickPlane,!1);return n.length?n[0].point:null}pickObjects(t,e,n){return this.setPointer(t,e),this._raycaster.setFromCamera(this._pointer,this.activeCamera),this._raycaster.intersectObjects(n,!0)}applyPreset(t){const e=t.radius??34,n=t.theta??.7,i=t.phi??.9,a=new D(0,0,0),o=new D(e*Math.sin(i)*Math.sin(n),e*Math.cos(i),e*Math.sin(i)*Math.cos(n));this.setView(o,a,!1)}setView(t,e,n=!0,i=850){if(!n){this.activeCamera.position.copy(t),this.controls.target.copy(e),this.activeCamera.isOrthographicCamera&&(this.viewHeight=Math.max(24,this.size*1.9)),this.controls.update();return}this._anim={start:performance.now(),duration:i,fromPos:this.activeCamera.position.clone(),toPos:t.clone(),fromTarget:this.controls.target.clone(),toTarget:e.clone()}}updateCamera(){if(this._anim){const t=this._anim,e=Math.min(1,(performance.now()-t.start)/t.duration),n=e<.5?2*e*e:1-Math.pow(-2*e+2,2)/2;this.activeCamera.position.lerpVectors(t.fromPos,t.toPos,n),this.controls.target.lerpVectors(t.fromTarget,t.toTarget,n),e>=1&&(this._anim=null)}this.controls.update()}toggleProjection(){const e=this.activeCamera===this.ortho?this.persp:this.ortho,n=this.activeCamera.position.distanceTo(this.controls.target);if(e.isOrthographicCamera){this.viewHeight=Math.max(14,n*.85);const i=this._orthoBounds(window.innerWidth/window.innerHeight,this.viewHeight);e.left=i.left,e.right=i.right,e.top=i.top,e.bottom=i.bottom,e.zoom=1,e.updateProjectionMatrix()}else{const i=this.viewHeight/(2*Math.tan(this.persp.fov*Math.PI/360))/e.zoom,a=this.activeCamera.position.clone().sub(this.controls.target).normalize();e.position.copy(this.controls.target).addScaledVector(a,i)}return e.position.copy(this.activeCamera.position),e.up.copy(this.activeCamera.up),this.activeCamera=e,this.controls.object=e,this.controls.update(),e.isOrthographicCamera?"正交":"透视"}buildDemoCity(t,e,n){return this.worldGroup.clear(),this.buildGround(n.gridSize),this.showZones(n.zones,n.gridSize),this._demoGroup=new gt,this.worldGroup.add(this._demoGroup),this._demoGroup}render(){this.renderer.render(this.scene,this.activeCamera)}get domElement(){return this.renderer.domElement}}class Vm{constructor(t){this.sm=t,this.level=null}setLevel(t){this.level=t,this.sm.viewHeight=Math.max(24,t.gridSize*1.7),this.applyPreset()}applyPreset(){if(!this.level)return;const t=this.level.preset||{radius:34,theta:.7,phi:.9},e=Math.max(t.radius||0,this.level.gridSize*3),n=t.theta??.7,i=t.phi??.9,a=new D(e*Math.sin(i)*Math.sin(n),e*Math.cos(i),e*Math.sin(i)*Math.cos(n));this.sm.viewHeight=Math.max(24,this.level.gridSize*2.2),this.sm.setView(a,new D(0,this.level.gridSize*.14,0),!0,900)}resetView(){this.applyPreset()}topView(){const t=this.level?this.level.gridSize*2.2:30;this.sm.setView(new D(.6,t,.9),new D(0,0,0),!0,700)}eyeView(){const t=this.level?this.level.gridSize:24,e=new D(-t*.42,2.2,t*.42),n=new D(0,t*.16,0);this.sm.setView(e,n,!0,800)}toggleProjection(){return this.sm.toggleProjection()}get isOrtho(){return this.sm.activeCamera.isOrthographicCamera}focus(t,e,n=8){const i=Math.max(10,n*2.6),a=.7,o=.95,r=new D(t+i*Math.sin(o)*Math.sin(a),i*Math.cos(o)+4,e+i*Math.sin(o)*Math.cos(a));this.sm.setView(r,new D(t,0,e),!0,600)}setMenuMode(t){this.sm.controls.autoRotate=t,this.sm.controls.minDistance=t?16:8}update(t){this.sm.updateCamera(t)}}const Va=new Map;function Mn(s,t){const e=`${s}|${JSON.stringify(t||{})}`;if(!t&&Va.has(e))return Va.get(e);const n=new an({color:new kt(s),roughness:.86,metalness:.02,flatShading:!0,...t||{}});return t||Va.set(e,n),n}function St(s,t,e=0){const n=new kt(s);return n.offsetHSL(0,e,t),n.getHex()}function Ie(s){return St(s,-.26,-.06)}function Y(s,t,e,n,i=0,a=0,o=0,r){const l=new Ft(new Xe(s,t,e),Mn(n,r));return l.position.set(i,a+t/2,o),l.castShadow=!0,l.receiveShadow=!0,l}function He(s,t,e,n,i,a=0,o=0,r=0,l){const c=new Ft(new ta(s,t,e,n),Mn(i,l));return c.position.set(a,o+e/2,r),c.castShadow=!0,c.receiveShadow=!0,c}function Wa(s,t,e,n,i=0,a=0,o=0){const r=new Ft(new ea(s,t,e),Mn(n));return r.position.set(i,a+t/2,o),r.castShadow=!0,r.receiveShadow=!0,r}function Pe(s,t,e,n,i=0,a=0,o=0){const r=Y(s,t,e,n,i,a+t/2,o);return r.castShadow=!1,r}function cr(s,t,e,n,i){const a=new gt,o=Math.atan2(e,s/2),r=Math.sqrt((s/2)**2+e**2)+.06;for(const l of[-1,1]){const c=Y(r,.14,t+.24,n,l*s/4,i+e/2,0);c.rotation.z=-l*o,a.add(c)}return a.add(Y(s*.06,.16,t+.26,St(n,-.06),0,i+e,0)),a}function ia(s,t,e,n,i,a,o=1,r=1.4){const l=new gt,c=Math.min(n*.5,.55);for(let d=0;d<e;d++){const h=a+d*n+n*.45,p=[t/2+.02,-t/2-.02];for(const g of p){const _=Math.max(1,Math.floor(s/r));for(let f=0;f<_;f++){const u=-s/2+s/_*(f+.5);l.add(Y(s/_*.62,c,.05,i,u,h,g))}}const m=[s/2+.02,-s/2-.02];for(const g of m){const _=Math.max(1,Math.floor(t/r));for(let f=0;f<_;f++){const u=-t/2+t/_*(f+.5);l.add(Y(.05,c,t/_*.62,i,g,h,u))}}}return l}function Wm({w:s,d:t,h:e,color:n}){const i=new gt,a=Math.min(s,t)*.9;i.add(Y(a,e*.06,a,St(n,-.05),0,0,0)),i.add(Y(a*.94,e*.7,a*.94,n,0,e*.06,0)),i.add(Y(a*.8,e*.18,a*.8,St(n,.05),0,e*.76,0)),i.add(Y(a*.88,e*.03,a*.88,St(n,-.06),0,e*.94,0));const o=Ie(n);for(const r of[-1,1])i.add(Y(a*.16,e*.66,.06,o,r*a*.26,e*.08,a*.47)),i.add(Y(a*.16,e*.66,.06,o,r*a*.26,e*.08,-a*.47)),i.add(Y(.06,e*.66,a*.16,o,a*.47,e*.08,r*a*.26)),i.add(Y(.06,e*.66,a*.16,o,-a*.47,e*.08,r*a*.26));return i.add(Y(a*.22,e*.05,a*.22,St(n,-.12),a*.18,e*.97,-a*.12)),i}function jm({w:s,d:t,h:e,color:n}){const i=new gt,a=s*.9,o=Math.min(t*.78,2.6);i.add(Y(a,e*.86,o,n,0,0,0)),i.add(Y(a*1.02,e*.04,o*1.05,St(n,-.07),0,e*.86,0));const r=Math.max(3,Math.round(e/3));for(let l=0;l<r;l++){const c=e*.86*(l+.7)/r;i.add(Y(a*1.04,.1,o+.28,St(n,.09),0,c,0))}return i.add(Y(s*.16,e*.16,o*.9,St(n,-.05),0,e*.86,0)),i.add(Y(s*.18,e*.12,.1,Ie(n),0,0,o/2+.03)),i}function $m({w:s,d:t,h:e,color:n}){const i=new gt,a=Math.min(s,t)*.16,o=e*.82;return i.add(Y(s,o,a,n,0,0,-t/2+a/2)),i.add(Y(s,o,a,n,0,0,t/2-a/2)),i.add(Y(a,o,t-a*2,St(n,.04),-s/2+a/2,0,0)),i.add(Y(a*.9,o*.9,t-a*2,St(n,.04),s/2-a/2,0,0)),i.add(Pe(s-a*2,.08,t-a*2,"#cfd8c9",0,.01,0)),i.add(ia(s,a,2,o/2.4,Ie(n),o*.25)),i.add(Y(s*.98,.06,a*1.06,St(n,-.08),0,o,-t/2+a/2)),i.add(Y(s*.98,.06,a*1.06,St(n,-.08),0,o,t/2-a/2)),i}function Xm({w:s,d:t,h:e,color:n}){const i=new gt,a=Math.max(3,Math.round(s/1.6)),o=s/a;for(let r=0;r<a;r++){const l=e*(.86+r*7%3*.05),c=-s/2+o*(r+.5);i.add(Y(o*.96,l,t*.9,St(n,r%2?.03:-.02),c,0,0));const d=cr(o*.99,t*.94,o*.4,St(n,-.14),l);d.position.x=c,i.add(d),i.add(Y(o*.2,l*.16,.06,Ie(n),c,l*.5,t*.46))}return i}function qm({w:s,d:t,h:e,color:n}){const i=new gt;return i.add(Y(s,e*.72,t,n,0,0,0)),i.add(Y(s*.96,e*.12,t*.96,St(n,.07),0,e*.72,0)),i.add(Y(s*.86,e*.42,.08,Ie(n),0,e*.14,t/2+.03)),i.add(Y(s*.86,e*.42,.08,Ie(n),0,e*.14,-t/2-.03)),i.add(Y(s*.34,.16,1.5,St(n,-.16),0,e*.3,t/2+.6)),i.add(He(.07,.07,e*.3,6,St(n,-.2),s*.15,0,t/2+1.2)),i.add(He(.07,.07,e*.3,6,St(n,-.2),-s*.15,0,t/2+1.2)),i.add(Y(s*.2,e*.1,t*.2,St(n,-.1),-s*.22,e*.84,-t*.2)),i.add(Y(s*.3,e*.08,.2,"#e07a3f",s*.2,e*.8,t*.34)),i}function Ym({w:s,d:t,h:e,color:n}){const i=new gt,a=Math.min(s,t);i.add(Y(s*.98,e*.08,t*.98,St(n,-.08),0,0,0)),i.add(Y(a*.86,e*.66,a*.86,n,0,e*.08,0)),i.add(Y(a*.7,e*.18,a*.7,Ie(n),0,e*.74,0)),i.add(Y(a*.52,e*.1,a*.52,St(n,-.05),0,e*.9,0));for(let o=0;o<4;o++){const r=o%2===0?1:-1,l=o<2?1:0,c=(o<2?1:-1)*a*.43;for(let d=-1;d<=1;d+=1){const h=d*a*.22;l?i.add(Y(.1,e*.62,.12,St(n,.1),h,e*.1,c)):i.add(Y(.12,e*.62,.1,St(n,.1),c,e*.1,h*r))}}return i}function Km({w:s,d:t,h:e,color:n}){const i=new gt;i.add(Y(s,e*.62,t,n,0,0,0)),i.add(Y(s*.62,e*.34,t*.6,St(n,.06),-s*.08,e*.62,-t*.1));const a=Math.max(2,Math.round(s/2));for(let o=0;o<a;o++){const r=-s/2+s/a*(o+.5);i.add(Y(s/a*.8,e*.3,.08,Ie(n),r,e*.06,t/2+.03)),i.add(Y(s/a*.86,.1,.6,St(n,-.18),r,e*.4,t/2+.2))}return i.add(Y(s*.97,.1,t*1.02,St(n,-.12),0,e*.61,0)),i}function Zm({w:s,d:t,h:e,color:n}){const i=new gt;return i.add(Y(s,e*.7,t*.72,n,0,0,-t*.1)),i.add(Y(s*.4,e*.98,t*.5,St(n,.05),-s*.28,0,t*.18)),i.add(Y(s*1.02,.12,t*.76,St(n,-.1),0,e*.7,-t*.1)),i.add(Y(s*.34,e*.26,.08,Ie(n),s*.18,e*.2,t*.26)),i.add(Y(s*.4,.12,1.1,"#d8d2c6",s*.18,0,t*.26+.6)),i.add(Y(s*.36,e*.06,.7,St(n,-.14),s*.18,e*.62,t*.3)),i}function Jm({w:s,d:t,h:e,color:n}){const i=new gt;return i.add(Y(s,e*.84,t,n,0,0,0)),i.add(Y(s*1.02,.1,t*1.02,St(n,-.08),0,e*.84,0)),i.add(ia(s,t,3,e*.72/3,Ie(n),e*.08,1,1.6)),i.add(Y(s*.09,e*.09,.09,"#d8564b",-s*.24,e*.62,t/2+.06)),i.add(Y(.09,e*.09,s*.09,"#d8564b",-s*.24+.001,e*.62,t/2+0)),i.add(Y(s*.13,e*.2,.1,Ie(n),0,0,t/2+.03)),i}function Qm({w:s,d:t,h:e,color:n}){const i=new gt;i.add(Y(s,e*.62,t,n,0,0,0));const a=2;for(let o=0;o<a;o++){const r=-s*.22+s*.44*o/(a-1);i.add(Y(s*.26,e*.4,.08,St(n,-.24),r,0,t/2+.03))}return i.add(Y(s*.3,e*.98,t*.3,St(n,.06),s*.32,0,-t*.28)),i.add(Y(s*.34,.12,t*.34,"#c4564a",s*.32,e*.98,-t*.28)),i.add(Y(s*1.01,.12,t*1.01,St(n,-.12),0,e*.62,0)),i}function tg({w:s,d:t,h:e,color:n}){const i=new gt,a=Math.min(t*.5,2.8);return i.add(Y(s,e*.62,a,n,0,0,-t/2+a/2)),i.add(Y(s*.26,e*.86,t*.72,St(n,.04),-s*.36,0,t*.08)),i.add(ia(s,a,3,e*.5/3,Ie(n),e*.06,1,1.5)),i.add(Y(s*1.01,.1,a*1.04,St(n,-.1),0,e*.62,-t/2+a/2)),i.add(Y(s*.27,.1,t*.73,St(n,-.1),-s*.36,e*.86,t*.08)),i.add(Y(s*.18,e*.16,t*.5,St(n,-.05),-s*.18,e*.4,0)),i.add(Pe(s*.6,.06,t*.36,"#cf9f7a",s*.14,.01,t*.26)),i}function eg({w:s,d:t,h:e,color:n}){const i=new gt;i.add(Y(s*.56,e*.7,t*.6,n,-s*.2,0,-t*.18)),i.add(Y(s*.4,e*.46,t*.4,"#e9c46a",s*.26,0,t*.06)),i.add(Y(s*.34,e*.34,t*.34,"#8ecae6",s*.02,0,t*.34));const a=cr(s*.56,t*.6,e*.2,St(n,-.1),e*.7);a.position.x=-s*.2,i.add(a);const o=cr(s*.4,t*.4,e*.16,"#d9a441",e*.46);o.position.x=s*.26,i.add(o);for(let r=0;r<3;r++)i.add(He(.22,.22,.08,10,"#f7f4ec",-s*.36+r*s*.16,e*.34,-t*.18+t*.31));return i}function ng({w:s,d:t,h:e,color:n}){const i=new gt,a=Math.min(s,t)*.13;return i.add(Y(s,e*.7,a,n,0,0,-t/2+a/2)),i.add(Y(a,e*.7,t,St(n,.04),-s/2+a/2,0,0)),i.add(Y(s*.4,e,a,St(n,-.03),s*.3,0,t/2-a/2)),i.add(Y(s-a,e*.14,t*.16,St(n,-.06),0,e*.34,-t*.1)),i.add(Pe(s-a*2,.06,t-a*2,"#d5cdb8",0,.01,0)),i.add(ia(s,a,2,e*.6/2,Ie(n),e*.1)),i.add(Y(s*.3,.14,t*.3,"#9bbf8a",s*.16,0,t*.1)),i}function ig({w:s,d:t,h:e,color:n}){const i=new gt;return i.add(Y(s,e*.3,t,St(n,-.04),0,0,0)),i.add(Y(s*.82,e*.34,t*.82,"#f2eee4",0,e*.3,0)),i.add(Y(s*.9,e*.3,t*.9,n,0,e*.62,0)),i.add(Y(s*.94,e*.05,t*.94,St(n,-.08),0,e*.92,0)),i.add(Y(s*.5,e*.04,t*.5,"#a9c7d6",0,e*.96,0)),i.add(Y(s*.28,e*.26,.08,Ie(n),0,0,t/2+.04)),i.add(Y(s*.34,.12,1.4,"#ddd6c8",0,0,t/2+.7)),i}function sg({w:s,d:t,h:e,color:n}){const i=new gt;return i.add(Y(s*.7,e*.4,t*.9,n,-s*.12,0,0)),i.add(He(Math.min(s,t)*.36,Math.min(s,t)*.36,e*.62,18,St(n,.04),s*.06,0,0)),i.add(He(Math.min(s,t)*.37,Math.min(s,t)*.37,e*.05,18,St(n,-.1),s*.06,e*.62,0)),i.add(Y(s*.3,e*.98,t*.32,St(n,-.06),-s*.3,0,-t*.28)),i.add(Y(s*.24,e*.18,.1,Ie(n),s*.06,e*.1,Math.min(s,t)*.36)),i.add(Y(s*.4,.14,1.6,St(n,-.16),s*.06,e*.42,Math.min(s,t)*.4)),i}function ag({w:s,d:t,h:e,color:n}){const i=new gt;return i.add(Y(s,e*.34,t,n,0,0,0)),i.add(Y(s*.82,e*.26,t*.82,"#efece2",0,e*.34,0)),i.add(Y(s*.9,e*.3,t*.9,St(n,.05),-s*.04,e*.6,0)),i.add(Y(s*.54,e*.12,t*.54,St(n,-.04),s*.1,e*.9,0)),i.add(Y(s*.06,e*.2,t*.6,"#b9c8c4",s*.36,e*.42,0)),i.add(Y(s*.3,e*.14,.08,Ie(n),-s*.06,e*.06,t/2+.03)),i}function rg({w:s,d:t,h:e}){const n=new gt,i="#c08a5e",a="#6f6b63";n.add(Y(s*.92,.1,t*.62,i,0,e*.46,0)),n.add(Y(s*.92,.1,t*.55,i,0,e*.62,-t*.22));for(const o of[-1,1])n.add(Y(s*.08,e*.46,t*.6,a,o*s*.38,0,0));return n.add(Y(s*.9,.06,.06,a,0,e*.5,t*.22)),n}function og({w:s,d:t,h:e}){const n=new gt,i="#5c5f63";return n.add(He(.09,.12,e*.9,6,i,0,0,0)),n.add(Y(e*.12,e*.06,e*.12,"#f6e6c0",0,e*.88,0,{emissive:16771512,emissiveIntensity:.55})),n.add(Y(e*.22,e*.05,e*.22,i,0,e*.94,0)),n.scale.setScalar(1),n}function lg({w:s,d:t,h:e}){const n=new gt,i=Math.min(s,t)*.44;return n.add(He(i,i,e*.5,16,"#d9d3c6",0,0,0)),n.add(He(i*.88,i*.88,e*.12,16,"#8ec3d8",0,e*.5,0,{roughness:.3,metalness:.1})),n.add(He(i*.22,i*.3,e*.38,10,"#e6e0d2",0,e*.5,0)),n.add(He(i*.34,i*.34,e*.05,12,"#8ec3d8",0,e*.88,0,{roughness:.3})),n}function cg({w:s,d:t}){const e=new gt;e.add(Pe(s,.08,t,"#ded6c4",0,.005,0));for(let n=1;n<Math.round(s);n++)e.add(Pe(.03,.085,t,"#cbc2ae",-s/2+n,.006,0));for(let n=1;n<Math.round(t);n++)e.add(Pe(s,.085,.03,"#cbc2ae",0,.006,-t/2+n));return e}function dg({w:s,d:t,h:e}){const n=new gt;n.add(Y(s*.9,.1,t*.7,"#8d9aa3",0,e*.82,0));for(const i of[-1,1])n.add(He(.05,.05,e*.82,6,"#5f6b73",i*s*.36,0,-t*.28));return n.add(Y(s*.5,e*.34,.06,"rgba(180,205,215,0.9)",0,e*.42,-t*.35,{transparent:!0,opacity:.6})),n.add(Y(s*.26,e*.12,t*.3,"#4f7fa8",s*.3,e*.7,0)),n}function hg({w:s,d:t}){const e=new gt;e.add(Pe(s,.06,t,"#6f7378",0,.005,0));const n=Math.max(2,Math.round(s/1.6));for(let i=0;i<=n;i++){const a=-s/2+s*i/n;e.add(Pe(.06,.07,t*.8,"#e8e5dc",a,.006,0))}return e}function ug({w:s,d:t,h:e}){const n=new gt;return n.add(Y(s,e,t,"#e4ddcf",0,0,0)),n.add(Y(s*1.02,e*.12,t*1.4,"#cfc6b4",0,e,0)),n.add(Y(s*.3,e*.6,t+.08,"#b9b0a0",s*.15,e*.14,0,{transparent:!0,opacity:.65})),n}function fg({w:s,d:t,h:e}){const n=new gt,i=Math.min(s,t),a="#e8c6a4",o="#7f97a8",r="#5c6672",l=e*.42,c=e*.34;n.add(Y(i*.1,l,i*.1,r,-i*.07,0,0)),n.add(Y(i*.1,l,i*.1,r,i*.07,0,0)),n.add(Y(i*.28,c,i*.16,o,0,l,0)),n.add(Y(i*.05,c*.8,i*.06,o,-i*.16,l+c*.15,0)),n.add(Y(i*.05,c*.8,i*.06,o,i*.16,l+c*.15,0));const d=new Ft(new Bn(i*.1,0),Mn(a));return d.position.set(0,l+c+i*.1,0),d.castShadow=!0,n.add(d),n}function pg({w:s,d:t}){const e=new gt;e.add(Pe(s,.07,t,"#6f7479",0,.002,0));const n=Math.max(3,Math.round(s/.9));for(let i=0;i<n;i++){const a=-s/2+s/n*(i+.5);e.add(Pe(s/n*.45,.075,t*.82,"#eae5d8",a,.003,0))}return e}function mg({w:s,d:t,h:e}){const n=new gt;n.add(Y(s,e*.55,t,"#d9d2c2",0,0,0)),n.add(Pe(s*.82,.06,t*.66,"#8dc07a",0,e*.55,0));const i=new Ft(new Bn(Math.min(s,t)*.22,0),Mn("#6fa96a"));return i.position.set(0,e*.55+.35,0),i.castShadow=!0,n.add(i),n}function gg({w:s,d:t,h:e}){const n=new gt,i=Math.min(s,t);n.add(He(.07,.11,e*.42,6,"#8a6a4c",0,0,0));const a="#6fa96a";n.add(Y(i*.5,e*.3,i*.5,St(a,-.08),0,e*.32,0));const o=new Ft(new Bn(i*.32,0),Mn(a));o.position.set(0,e*.68,0),o.castShadow=!0,n.add(o);const r=new Ft(new Bn(i*.22,0),Mn(St(a,.06)));return r.position.set(i*.14,e*.86,-i*.1),r.castShadow=!0,n.add(r),n}function _g({w:s,d:t,h:e}){const n=new gt,i=Math.min(s,t);n.add(He(.06,.09,e*.3,6,"#7d6146",0,0,0));const a="#4f8a5f";return n.add(Wa(i*.34,e*.42,8,a,0,e*.22,0)),n.add(Wa(i*.28,e*.36,8,St(a,.04),0,e*.48,0)),n.add(Wa(i*.2,e*.3,8,St(a,.08),0,e*.7,0)),n}function vg({w:s,d:t,h:e}){const n=new gt,i=Math.min(s,t)*.36,a="#6fa96a",o=[[0,0,0,1],[i*.7,0,i*.4,.66],[-i*.6,0,-i*.5,.6]];for(const[r,,l,c]of o){const d=new Ft(new Bn(i*c,0),Mn(St(a,c>.9?0:-.05)));d.position.set(r,e*.5,l),d.scale.y=.8,d.castShadow=!0,d.receiveShadow=!0,n.add(d)}return n}function xg({w:s,d:t}){const e=new gt;return e.add(Pe(s,.05,t,"#8dc07a",0,.004,0)),e.add(Pe(s*.9,.055,t*.9,"#96c883",0,.006,0)),e}function bg({w:s,d:t,h:e}){const n=new gt;n.add(Pe(s,.12,t,"#cfc6b2",0,.002,0));const i=Pe(s*.94,.08,t*.94,"#8fc9dd",0,.09,0);return i.material=new an({color:9423325,roughness:.15,metalness:.25,transparent:!0,opacity:.9}),n.add(i),n.add(Pe(s*.94,.02,t*.94,"#a9d9e8",0,.16,0)),n}function yg({w:s,d:t,h:e}){const n=new gt,i=Math.min(s,t)*.4;n.add(He(i,i*.9,e*.4,10,"#cfc4ae",0,0,0));const a=["#e88f9a","#e9c46a","#e0a1c8","#f2f0e6"];for(let o=0;o<5;o++){const r=o/5*Math.PI*2,l=new Ft(new Bn(i*.22,0),Mn(a[o%a.length]));l.position.set(Math.cos(r)*i*.45,e*.5,Math.sin(r)*i*.45),l.castShadow=!0,n.add(l)}return n}const dr=[{id:"residential",name:"住宅",icon:"house"},{id:"commercial",name:"商业",icon:"shop"},{id:"public",name:"公共服务",icon:"cross"},{id:"education",name:"教育",icon:"book"},{id:"culture",name:"文化",icon:"star"},{id:"facility",name:"景观设施",icon:"bench"},{id:"street",name:"道路设施",icon:"road"},{id:"nature",name:"自然景观",icon:"tree"}],gl={residential:"住宅是城市中占比最大的功能。它需要日照、通风与安静，同时要靠近服务设施与公共交通。住宅的排布方式（行列式、围合式、点式）直接决定了城市肌理。",commercial:"商业建筑依赖人流量，通常沿街、沿路口或集中在步行可达的节点。商业体量越大，越需要考虑货运流线与停车，避免与居住、教学的安静需求冲突。",public:"公共服务设施讲究「服务半径」。社区中心、诊所、消防站应当在步行 5–10 分钟范围内覆盖居住区，并位于可达性最好的位置。",education:"教育建筑需要安静、安全、阳光。校区宜远离主干道噪声，出入口应避开交通冲突点，并与绿地、运动场地结合。",culture:"文化建筑是城市的精神节点，常以广场、步行道与之连接，形成「文化客厅」。它的体量往往具有标志性，成为空间序列的收束点。",facility:"景观设施决定空间的尺度感与停留时间。长椅、路灯、树池把「通过的空间」变成「停留的空间」，是公共生活发生的物质基础。",nature:"自然景观是城市的呼吸系统。成片的绿地、水系能调节微气候、承载雨水，也为居民提供日常的休闲场所。"},fc=[{id:"res_tower",name:"塔式住宅",category:"residential",kind:"building",w:3,d:3,h:24,color:"#efe7d8",tags:["residential","building"],build:Wm},{id:"res_slab",name:"板式住宅",category:"residential",kind:"building",w:5,d:2,h:15,color:"#e6dbc8",tags:["residential","building"],build:jm},{id:"res_court",name:"院落住宅",category:"residential",kind:"building",w:4,d:4,h:9,color:"#dfd2be",tags:["residential","building"],build:$m},{id:"res_terrace",name:"联排住宅",category:"residential",kind:"building",w:4,d:2,h:8,color:"#d8b596",tags:["residential","building"],build:Xm},{id:"com_mall",name:"商业综合体",category:"commercial",kind:"building",w:4,d:4,h:12,color:"#e3c9a8",tags:["commercial","building"],build:qm},{id:"com_tower",name:"办公塔楼",category:"commercial",kind:"building",w:3,d:3,h:32,color:"#b9c6cc",tags:["commercial","building"],build:Ym},{id:"com_podium",name:"底商裙房",category:"commercial",kind:"building",w:5,d:3,h:7,color:"#e8d3b4",tags:["commercial","building"],build:Km},{id:"pub_center",name:"社区中心",category:"public",kind:"building",w:3,d:3,h:7,color:"#e7e3d4",tags:["public","building"],build:Zm},{id:"pub_clinic",name:"社区诊所",category:"public",kind:"building",w:3,d:2,h:6,color:"#f0ebe0",tags:["public","building"],build:Jm},{id:"pub_fire",name:"消防站",category:"public",kind:"building",w:3,d:3,h:9,color:"#d9b3a4",tags:["public","building"],build:Qm},{id:"edu_school",name:"教学楼",category:"education",kind:"building",w:5,d:4,h:12,color:"#efe9dc",tags:["education","building"],build:tg},{id:"edu_kinder",name:"幼儿园",category:"education",kind:"building",w:3,d:3,h:6,color:"#f2dfc9",tags:["education","building"],build:eg},{id:"edu_campus",name:"校园院落",category:"education",kind:"building",w:4,d:4,h:10,color:"#e8ded0",tags:["education","building"],build:ng},{id:"cul_museum",name:"博物馆",category:"culture",kind:"building",w:4,d:3,h:10,color:"#e2d6c2",tags:["culture","building"],build:ig},{id:"cul_theater",name:"剧场",category:"culture",kind:"building",w:3,d:3,h:13,color:"#dcc7b4",tags:["culture","building"],build:sg},{id:"cul_gallery",name:"美术馆",category:"culture",kind:"building",w:3,d:3,h:9,color:"#efece3",tags:["culture","building"],build:ag},{id:"fac_plaza",name:"广场铺装",category:"facility",kind:"landscape",layer:"ground",w:3,d:3,h:.1,color:"#ded6c4",tags:["plaza"],build:cg},{id:"fac_fountain",name:"喷泉",category:"facility",kind:"landscape",w:2,d:2,h:1.6,color:"#d9d3c6",tags:["plaza","water"],build:lg},{id:"fac_bench",name:"长椅",category:"facility",kind:"landscape",w:1,d:1,h:.9,color:"#c08a5e",tags:["furniture"],build:rg},{id:"fac_lamp",name:"路灯",category:"facility",kind:"landscape",w:1,d:1,h:4.5,color:"#5c5f63",tags:["furniture"],build:og},{id:"fac_bus",name:"公交站",category:"street",kind:"landscape",w:2,d:1,h:2.8,color:"#8d9aa3",tags:["furniture","street"],build:dg},{id:"fac_parking",name:"停车场",category:"street",kind:"landscape",layer:"ground",w:3,d:2,h:.1,color:"#6f7378",tags:["street"],build:hg},{id:"fac_wall",name:"景墙",category:"facility",kind:"landscape",w:3,d:1,h:2.4,color:"#e4ddcf",tags:["furniture"],build:ug},{id:"fac_person",name:"行人",category:"facility",kind:"landscape",w:1,d:1,h:1.7,color:"#7f97a8",tags:["furniture"],build:fg},{id:"street_cross",name:"人行横道",category:"street",kind:"landscape",layer:"ground",w:3,d:1,h:.1,color:"#6f7479",tags:["street"],build:pg},{id:"street_island",name:"交通岛",category:"street",kind:"landscape",w:2,d:1,h:.7,color:"#d9d2c2",tags:["street","green"],build:mg},{id:"nat_tree",name:"乔木",category:"nature",kind:"landscape",w:1,d:1,h:6,color:"#6fa96a",tags:["green"],build:gg},{id:"nat_pine",name:"松树",category:"nature",kind:"landscape",w:1,d:1,h:5,color:"#4f8a5f",tags:["green"],build:_g},{id:"nat_shrub",name:"灌木丛",category:"nature",kind:"landscape",w:1,d:1,h:1.2,color:"#6fa96a",tags:["green"],build:vg},{id:"nat_lawn",name:"草坪",category:"nature",kind:"landscape",layer:"ground",w:2,d:2,h:.06,color:"#8dc07a",tags:["green"],build:xg},{id:"nat_water",name:"水池",category:"nature",kind:"landscape",layer:"ground",w:3,d:2,h:.5,color:"#8fc9dd",tags:["water"],build:bg},{id:"nat_flower",name:"花坛",category:"nature",kind:"landscape",w:1,d:1,h:.8,color:"#e88f9a",tags:["green"],build:yg}],Mg=new Map(fc.map(s=>[s.id,s]));function rn(s){return Mg.get(s)||null}function Sg(s){return s?gl[s.category]||"":gl.residential}function pc(s){const t=dr.find(e=>e.id===s);return t?t.name:s}const Eg=["#f4efe4","#efe7d8","#e2d6c2","#d8b596","#c9765b","#b9c6cc","#9db8a8","#8cc0d4","#e9c46a","#a8a29a","#6f7378","#4f5b62"];function hr(s,{w:t,d:e,h:n,color:i}={}){const a=t??s.w,o=e??s.d,r=n??s.h,l=i??s.color;let c;try{c=s.build({w:a,d:o,h:r,color:l})||new gt}catch(d){console.warn("[buildModel] failed for",s.id,d),c=new gt,c.add(Y(a,r,o,l,0,0,0))}if(!(c instanceof gt)){const d=new gt;d.add(c),c=d}return c.traverse(d=>{d.isMesh&&(d.castShadow=!0,d.receiveShadow=!0)}),c.userData.defId=s.id,c}function ja(s){s&&(s.traverse(t=>{t.isMesh&&t.geometry&&t.geometry.dispose()}),s.parent&&s.parent.remove(s))}class wg{constructor(t){this.game=t,this.sm=t.sceneManager,this.canvas=this.sm.canvas,this.ghost=null,this.ghostInfo=null,this.ghostValid=!0,this.ghostCell=null,this.roadAnchor=null,this.roadKind="road",this.previewGroup=new gt,this.previewGroup.name="road-preview",this.sm.helperGroup.add(this.previewGroup),this.down=null,this.drag=null,this.moved=!1,this.hoverItemId=null,this.handleDrag=null,this.hoverCell=null,this._previewGeo=new ge(.92,.92),this._previewMatRoad=new Le({color:5593952,transparent:!0,opacity:.55,depthWrite:!1}),this._previewMatWalk=new Le({color:14734781,transparent:!0,opacity:.65,depthWrite:!1}),this._bind()}_bind(){this.canvas.addEventListener("pointerdown",t=>this._onDown(t)),this.canvas.addEventListener("pointermove",t=>this._onMove(t)),window.addEventListener("pointerup",t=>this._onUp(t)),this.canvas.addEventListener("pointerleave",()=>{this.sm.hideHoverCell()}),this.canvas.addEventListener("dblclick",t=>{this.game.tool==="path"&&this.game.roadEditor.active&&(t.preventDefault(),this.finishPath())}),this.canvas.addEventListener("contextmenu",t=>{t.preventDefault(),this.game.tool==="build"&&(this.game.setTool("select"),this.game.hud.toast("已退出建造"))})}get snapOn(){return this.game.snap}_cellFromEvent(t){const e=this.sm.pickGround(t.clientX,t.clientY);if(!e)return null;const{i:n,j:i}=this.game.grid.cellAt(e.x,e.z);return this.game.grid.inside(n,i)?{i:n,j:i,point:e}:null}_pick(t){var a,o,r,l;const e=this.game.buildingSystem,n=this.game.roadSystem,i=this.sm.pickObjects(t.clientX,t.clientY,[n.handleGroup,e.group,n.group]);for(const c of i){let d=c.object;for(;d;){if((a=d.userData)!=null&&a.handle)return{type:"handle",...d.userData.handle};if((o=d.userData)!=null&&o.itemId)return{type:"item",id:d.userData.itemId};if((r=d.userData)!=null&&r.pathId)return{type:"path",id:d.userData.pathId};if((l=d.userData)!=null&&l.roadKey){const[h,p]=d.userData.roadKey.split(",").map(Number),m=n.get(h,p);return m!=null&&m.pathId?{type:"path",id:m.pathId}:{type:"road",i:h,j:p}}d=d.parent}}return null}_onDown(t){if(t.button!==0)return;if(this.down={x:t.clientX,y:t.clientY,t:performance.now()},this.moved=!1,this.game.tool==="select"){const n=this._pick(t);if((n==null?void 0:n.type)==="handle"){this.handleDrag={...n},this.sm.controls.enabled=!1;return}if((n==null?void 0:n.type)==="item"){this.game.select(n);const i=this.game.buildingSystem.byId(n.id);i&&!i.locked&&this._beginDrag(n.id,t)}else((n==null?void 0:n.type)==="road"||(n==null?void 0:n.type)==="path")&&this.game.select(n)}}_beginDrag(t,e){const n=this.game.buildingSystem.byId(t);if(!n)return;const i=this.sm.pickGround(e.clientX,e.clientY);i&&(this.drag={id:t,offX:n.x-i.x,offZ:n.z-i.z,startX:n.x,startZ:n.z,moved:!1},this.sm.controls.enabled=!1)}_onMove(t){const e=this.game,n=e.tool;if(this.down){const i=t.clientX-this.down.x,a=t.clientY-this.down.y;Math.hypot(i,a)>5&&(this.moved=!0)}if(this.handleDrag){const i=this._cellFromEvent(t);if(!i)return;const{pathId:a,index:o}=this.handleDrag;e.roadEditor.moveControlPoint(a,o,i.i,i.j)&&(e.roadSystem.showHandles(a),this.handleDrag.moved=!0);return}if(this.drag){const i=this.sm.pickGround(t.clientX,t.clientY);if(!i)return;let a=i.x+this.drag.offX,o=i.z+this.drag.offZ;const r=e.grid,l=e.buildingSystem.byId(this.drag.id);if(!l){this.drag=null;return}if(this.snapOn){const d=r.cellAt(a,o),h=r.center(d.i,d.j);a=h.x,o=h.z}const c={...l,x:a,z:o};e.buildingSystem.canPlace(c,l.id).ok&&(e.buildingSystem.move(l.id,a,o,{free:!this.snapOn}),this.drag.moved=!0,e.showSelectionFrame(),e.dragPosition={x:l.x,z:l.z});return}if(n==="build"){this._updateGhost(t);return}if(n==="path"){const i=this._cellFromEvent(t);if(this.hoverCell=i,i){this.sm.showHoverCell(i.i,i.j,e.grid.size,8368344),this.game.roadEditor.drawPreview(i);const a=this.game.roadEditor.previewLength(i);e.hud.hint(`已添加 ${e.roadEditor.points.length} 个控制点 · 预计长度 ${a} m · Enter / 双击结束，Esc 取消`)}else this.sm.hideHoverCell(),this.game.roadEditor.clearPreview();return}if(n==="road"||n==="walk"){const i=this._cellFromEvent(t);i?(this.sm.showHoverCell(i.i,i.j,e.grid.size,8368344),this._updateRoadPreview(i)):(this.sm.hideHoverCell(),this._clearRoadPreview());return}if(n==="delete"){const i=this._cellFromEvent(t),a=this._pick(t);if((a==null?void 0:a.type)==="item"){const o=e.buildingSystem.byId(a.id);o&&this.sm.showSelection(e.grid.rectOf(o),e.grid.size,14835791),this.sm.hideHoverCell()}else(a==null?void 0:a.type)==="road"?this.sm.showHoverCell(a.i,a.j,e.grid.size,14835791):i&&this.sm.showHoverCell(i.i,i.j,e.grid.size,14835791)}}_onUp(t){if(!this.down)return;const e=this.moved;if(this.down=null,this.handleDrag){const a=this.handleDrag;this.handleDrag=null,this.sm.controls.enabled=!0,a.moved&&(this.game.commit(),this.game.audio.play("road"));return}if(this.drag){const a=this.drag;this.drag=null,this.sm.controls.enabled=!0,a.moved&&(this.game.commit(),this.game.audio.play("place"),this.game.assetPanel.updateCount()),this.game.showSelectionFrame();return}if(e||t.target!==this.canvas)return;const n=this.game.tool,i=this._cellFromEvent(t);if(n==="build"){this._place(t);return}if(n==="path"){i&&this.game.roadEditor.active&&(this.game.roadEditor.addPoint(i.i,i.j),this.game.roadEditor.drawPreview(i),this.game.audio.play("click"));return}if(n==="road"||n==="walk"){i&&this._roadClick(i);return}if(n==="delete"){this._deleteAt(t);return}if(n==="select"){const a=this._pick(t);a?this.game.select(a):this.game.select(null)}}setGhost(t){if(this.clearGhost(),!t)return;const e=this.game.buildingSystem.makeGhost(t);if(!e)return;const n=e.def;this.ghost=e,this.ghostInfo={def:n,w:n.w,d:n.d,h:n.h,rot:0},this.sm.helperGroup.add(e.group),this.ghostValid=!0,this.canvas.style.cursor="crosshair"}clearGhost(){this.ghost&&(this.game.buildingSystem.disposeGhost(this.ghost),this.ghost=null),this.ghostInfo=null,this.ghostCell=null,this.canvas.style.cursor=""}rotateGhost(){return this.ghostInfo?(this.ghostInfo.rot=(this.ghostInfo.rot+90)%360,this.ghost.model.rotation.y=this.ghostInfo.rot*Math.PI/180,this._refreshGhostAt(this.lastPointer),!0):!1}_footprintOf(t){const e=Math.abs(Math.round(t.rot/90))%2===1;return{w:e?t.d:t.w,d:e?t.w:t.d}}_updateGhost(t){this.lastPointer=t;const e=this.ghostInfo;if(!this.ghost||!e)return;const n=this._cellFromEvent(t);if(!n){this.ghost.group.visible=!1,this.sm.hideHoverCell(),this.ghostCell=null;return}this.ghostCell=n,this._refreshGhostAt(t),this.sm.showHoverCell(n.i,n.j,this.game.grid.size,9420927)}_refreshGhostAt(t){const e=this.ghostInfo;if(!this.ghost||!e||!t)return;const n=this.sm.pickGround(t.clientX,t.clientY);if(!n)return;const i=this.game.grid;let a=n.x,o=n.z;if(this.snapOn){const c=i.cellAt(a,o),d=i.center(c.i,c.j);a=d.x,o=d.z}this.ghost.model.position.set(0,0,0),this._ghostPos={x:a,z:o},this.ghost.group.position.set(a,0,o),this.ghost.group.visible=!0;const r={id:"__ghost",defId:e.def.id,x:a,z:o,w:e.w,d:e.d,h:e.h,rot:e.rot,free:!this.snapOn},l=this.game.buildingSystem.canPlace(r);this._setGhostValid(l.ok,l.reason)}_setGhostValid(t,e){const n=t!==this.ghostValid;if(this.ghostValid=t,n&&this.ghost){const i=new kt(t?9420927:14835791);for(const a of this.ghost.group.userData.mats)a.color.copy(a.userData.base).lerp(i,.62),a.emissive&&a.emissive.copy(i).multiplyScalar(.22)}this.game.hud.hint(t?`${this.ghostInfo.def.name} · 左键放置，R 旋转，Esc 退出`:`无法放置：${e}`)}_place(t){const e=this.ghostInfo,n=this._ghostPos;if(!e||!n)return;const i=this.game.buildingSystem.add(e.def.id,{x:n.x,z:n.z,w:e.w,d:e.d,h:e.h,rot:e.rot,free:!this.snapOn});if(!i){this.game.hud.toast("这里放不下，换个位置","warn"),this.game.audio.play("error");return}this.game.commit(),this.game.audio.play("place"),this.game.assetPanel.updateCount(),this.game.select({type:"item",id:i.id}),this.game.hud.refreshObjectives()}_roadClick(t){const e=this.game.tool==="walk"?"walk":"road";if(!this.roadAnchor){this.roadAnchor={i:t.i,j:t.j},this.roadKind=e,this._updateRoadPreview(t),this.game.hud.hint("已选择起点，点击终点生成道路 · 右键 / Esc 取消"),this.game.audio.play("click");return}const n=this.game.roadSystem.drawPath(this.roadAnchor,t,this.roadKind);n>0?(this.game.commit(),this.game.audio.play("road"),this.game.hud.toast(`绘制 ${n} 格${e==="walk"?"步行道":"道路"}`),this.game.hud.refreshObjectives(),this.game.assetPanel.updateCount()):(this.game.hud.toast("这一段已经有路，或与建筑冲突","warn"),this.game.audio.play("error")),this.roadAnchor=null,this._clearRoadPreview(),this.game.hud.hint("")}cancelRoad(){this.roadAnchor=null,this._clearRoadPreview()}_updateRoadPreview(t){if(this._clearRoadPreview(),!this.roadAnchor)return;const e=this.game.roadSystem.path(this.roadAnchor,t),n=this.roadKind==="walk"?this._previewMatWalk:this._previewMatRoad;for(const i of e){const a=new Ft(this._previewGeo,n);a.rotation.x=-Math.PI/2;const o=this.game.grid.center(i.i,i.j);a.position.set(o.x,.14,o.z),this.previewGroup.add(a)}}_clearRoadPreview(){this.previewGroup.clear()}_deleteAt(t){const e=this._pick(t);if((e==null?void 0:e.type)==="path"){this.game.select(e),this.game.deleteSelected();return}if((e==null?void 0:e.type)==="item"){this.game.select(e),this.game.deleteSelected();return}if((e==null?void 0:e.type)==="road"){this.game.roadSystem.remove(e.i,e.j),this.game.roadSystem.rebuild(),this.game.commit(),this.game.audio.play("delete"),this.game.hud.refreshObjectives(),this.game.assetPanel.updateCount();return}this.game.hud.toast("这里没有可删除的物体"),this.game.audio.play("error")}finishPath(){const t=this.game.roadEditor.finish();return this.sm.hideHoverCell(),this.game.hud.hint(""),t?(this.game.commit(),this.game.audio.play("road"),this.game.hud.toast(`已生成路径，长度 ${this.game.roadSystem.lengthOf(t)} m`),this.game.select({type:"path",id:t.id})):this.game.hud.toast("至少需要 2 个控制点"),t}cancelPath(){this.game.roadEditor.cancel(),this.sm.hideHoverCell(),this.game.hud.hint("")}refreshPathPreview(){this.game.roadEditor.drawPreview(this.hoverCell||null)}onToolChange(){this._clearRoadPreview(),this.roadAnchor=null,this.game.hud.hint(""),this.sm.hideHoverCell(),this.game.tool!=="build"&&this.clearGhost(),this.game.tool==="path"?this.game.roadEditor.start("road",this.game.roadWidth||6):this.game.roadEditor.cancel()}reset(){var t;this.clearGhost(),this.cancelRoad(),this.sm.hideHoverCell(),this.sm.hideSelection(),this.drag=null,this.handleDrag=null,this.down=null,(t=this.game.roadEditor)==null||t.cancel(),this.sm.controls.enabled=!0}}class Zi{constructor(t){this.size=t}center(t,e){return{x:t-this.size/2+.5,z:e-this.size/2+.5}}cellAt(t,e){return{i:Math.floor(t+this.size/2),j:Math.floor(e+this.size/2)}}inside(t,e){return t>=0&&e>=0&&t<this.size&&e<this.size}footprintOf(t){const e=Math.abs(Math.round(t.rot/90))%2===1;return{w:e?t.d:t.w,d:e?t.w:t.d}}rectOf(t){const{w:e,d:n}=this.footprintOf(t),i=Math.round(t.x+this.size/2-e/2),a=Math.round(t.z+this.size/2-n/2);return{i0:i,j0:a,w:e,d:n}}cellsOf(t,e){const{i0:n,j0:i,w:a,d:o}=this.rectOf(t);for(let r=n;r<n+a;r++)for(let l=i;l<i+o;l++)e(r,l)}snap(t){const{w:e,d:n}=this.footprintOf(t),i=Math.round(t.x+this.size/2-e/2),a=Math.round(t.z+this.size/2-n/2),o=this.center(i+e/2-.5,a+n/2-.5);return t.x=o.x,t.z=o.z,t.i0=i,t.j0=a,t}isSnapped(t){const{i0:e,j0:n,w:i,d:a}=this.rectOf(t),o=this.center(e+i/2-.5,n+a/2-.5);return Math.abs(t.x-o.x)<.02&&Math.abs(t.z-o.z)<.02}}const ue=(s,t)=>`${s},${t}`;let _l=0;class Tg{constructor(t){this.game=t,this.group=new gt,this.group.name="items",t.sceneManager.worldGroup.add(this.group),this.meshes=new Map,this.items=[],this._occ=null,this.animations=[]}grid(){return this.game.grid}def(t){return rn(t.defId)}byId(t){return this.items.find(e=>e.id===t)||null}occupancy(){return this._occ||this._computeOccupancy(),this._occ}groundOccupancy(){return this._occ||this._computeOccupancy(),this._ground}_computeOccupancy(){const t=new Map,e=new Map,n=this.grid();for(const i of this.items){const a=this.def(i),r=this.layerOf(i,a)==="ground"?e:t;n.cellsOf(i,(l,c)=>{r.set(ue(l,c),i.id)})}this._occ=t,this._ground=e}layerOf(t,e=this.def(t)){return e?e.kind==="building"?"building":e.layer||"object":"object"}invalidate(){var t,e;this._occ=null,this._ground=null,(e=(t=this.game.roadSystem)==null?void 0:t.invalidateRoadIndex)==null||e.call(t)}canPlace(t,e=null){var d,h,p;const n=this.grid(),i=this.def(t),a=this.layerOf(t,i),o=n.rectOf(t);if(o.w<=0||o.d<=0)return{ok:!1,reason:"尺寸无效"};if(o.i0<0||o.j0<0||o.i0+o.w>n.size||o.j0+o.d>n.size)return{ok:!1,reason:"超出场地边界"};const r=this.occupancy(),l=this.groundOccupancy(),c=this.game.roadSystem;for(let m=o.i0;m<o.i0+o.w;m++)for(let g=o.j0;g<o.j0+o.d;g++){const _=ue(m,g);if(c&&c.has(m,g))return{ok:!1,reason:"不能压在道路上"};const f=(h=(d=this.game.projectManager)==null?void 0:d.restrictedAt)==null?void 0:h.call(d,m,g);if(f&&!(t.baseId&&((p=this.game.projectManager)!=null&&p.active)))return{ok:!1,reason:`限制区域：${f.label}`};if(a==="ground"){const u=l.get(_);if(u&&u!==e)return{ok:!1,reason:"这里已经有铺装了"}}else{const u=r.get(_);if(u&&u!==e)return{ok:!1,reason:"此处已有其他物体"}}}return{ok:!0}}createItem(t,e={}){const n=rn(t);if(!n)throw new Error(`未知素材: ${t}`);const i={id:`it_${Date.now().toString(36)}_${_l+=1}`,defId:t,x:e.x??0,z:e.z??0,w:e.w??n.w,d:e.d??n.d,h:e.h??n.h,rot:e.rot??0,color:e.color??n.color,free:!!e.free,status:e.status??"new",locked:!!e.locked,baseId:e.baseId??null};return e.free||this.grid().snap(i),i}add(t,e={}){const n=this.createItem(t,e);return this.canPlace(n).ok?(this.items.push(n),this.buildMesh(n,!0),this.invalidate(),this.game.emitChange("add"),n):null}addRaw(t,e=!1){return rn(t.defId)?(t.id=t.id||this.createItem(t.defId).id,this.items.push(t),this.buildMesh(t,e),this.invalidate(),t):null}remove(t){const e=this.items.findIndex(i=>i.id===t);if(e<0)return;const n=this.meshes.get(t);n&&(this.group.remove(n),ja(n),this.meshes.delete(t)),this.items.splice(e,1),this.invalidate(),this.game.selected&&this.game.selected.id===t&&this.game.select(null),this.game.emitChange("remove")}duplicate(t){const e=this.byId(t);if(!e||e.locked)return null;const n=this.grid(),i=n.rectOf(e),a=[[i.w,0],[0,i.d],[-i.w,0],[0,-i.d],[i.w,i.d],[-i.w,-i.d],[i.w,-i.d],[-i.w,i.d]];for(const[o,r]of a){const l={...e,id:`it_${Date.now().toString(36)}_${_l+=1}`,x:e.x+o,z:e.z+r,free:!1};if(n.snap(l),this.canPlace(l).ok)return this.items.push(l),this.buildMesh(l,!0),this.invalidate(),this.game.emitChange("add"),l}return null}update(t,e,{silent:n=!1}={}){var o;const i=this.byId(t);if(!i)return;if(i.locked&&!e.locked){(o=this.game.hud)==null||o.toast("对象已锁定，先解锁再编辑","warn");return}const a=["w","d","h","color","rot","defId"].some(r=>e[r]!==void 0&&e[r]!==i[r]);Object.assign(i,e),i.free||this.grid().snap(i),a?this.buildMesh(i,!1):this.syncMesh(i),this.invalidate(),n||this.game.emitChange("update")}move(t,e,n,{free:i=!1}={}){const a=this.byId(t);!a||a.locked||(a.x=e,a.z=n,a.free=i,i||this.grid().snap(a),this.syncMesh(a),this.invalidate())}buildMesh(t,e=!1){const n=this.def(t);if(!n)return;const i=this.meshes.get(t.id);i&&(this.group.remove(i),ja(i));const a=hr(n,{w:t.w,d:t.d,h:t.h,color:t.color}),o=new gt;return o.add(a),o.position.set(t.x,0,t.z),o.rotation.y=t.rot*Math.PI/180,o.userData.itemId=t.id,this.group.add(o),this.meshes.set(t.id,o),e&&(o.userData.spawnT=0,o.userData.spawnDur=.34,a.position.y=3.2,a.scale.set(1,.7,1),a.userData.spawn=!0),o}syncMesh(t){const e=this.meshes.get(t.id);e&&(e.position.set(t.x,0,t.z),e.rotation.y=t.rot*Math.PI/180)}updateAnimations(t){let e=!1;for(const n of this.meshes.values()){if(n.userData.spawnT===void 0)continue;n.userData.spawnT+=t;const i=Math.min(1,n.userData.spawnT/n.userData.spawnDur),a=1-Math.pow(1-i,3),o=n.children[0];o&&(o.position.y=3.2*(1-a),o.scale.set(1+(1-a)*.06,.7+.3*a,1+(1-a)*.06)),i>=1?(o&&(o.position.y=0,o.scale.set(1,1,1)),delete n.userData.spawnT):e=!0}return e}makeGhost(t){const e=rn(t);if(!e)return null;const n=new gt,i=hr(e,{w:e.w,d:e.d,h:e.h,color:e.color});n.add(i);const a=[];return i.traverse(o=>{if(!o.isMesh)return;o.castShadow=!1,o.receiveShadow=!1;const r=o.material.clone();r.transparent=!0,r.opacity=.55,r.depthWrite=!1,r.userData={base:r.color.clone()},o.material=r,a.push(r)}),n.userData.mats=a,n.visible=!1,{group:n,model:i,def:e}}disposeGhost(t){var e;t&&(t.group.traverse(n=>{var i,a,o;n.isMesh&&((i=n.geometry)==null||i.dispose(),(o=(a=n.material)==null?void 0:a.dispose)==null||o.call(a))}),(e=t.group.parent)==null||e.remove(t.group))}serialize(){return this.items.map(t=>({id:t.id,defId:t.defId,x:+t.x.toFixed(3),z:+t.z.toFixed(3),w:t.w,d:t.d,h:t.h,rot:t.rot,color:t.color,free:!!t.free,status:t.status||"new",locked:!!t.locked,baseId:t.baseId||null}))}clear(){for(const[t,e]of this.meshes)this.group.remove(e),ja(e),this.meshes.delete(t);this.items.length=0,this.invalidate()}load(t=[]){this.clear();for(const e of t){if(!rn(e.defId))continue;const n={...e};this.items.push(n),this.buildMesh(n,!1)}this.invalidate()}}const Ag=7304313,Cg=14076852,$a=3;let Rg=0;class Lg{constructor(t){this.game=t,this.group=new gt,this.group.name="roads",t.sceneManager.worldGroup.add(this.group),this.handleGroup=new gt,this.handleGroup.name="road-handles",t.sceneManager.helperGroup.add(this.handleGroup),this.cells=new Map,this.paths=[],this._stats=null,this.geo=new Xe(1,.1,1),this.dashGeo=new Xe(.44,.014,.09),this.matRoad=new an({color:Ag,roughness:.96}),this.matWalk=new an({color:Cg,roughness:.98}),this.matDash=new Le({color:15789280,transparent:!0,opacity:.75}),this.matHandle=new Le({color:16747076}),this.matHandleHover=new Le({color:16777215}),this.handleGeo=new na(.32,12,10)}get grid(){return this.game.grid}has(t,e){return this.cells.has(ue(t,e))}get(t,e){return this.cells.get(ue(t,e))||null}inside(t,e){return this.grid.inside(t,e)}canAdd(t,e){var a,o;if(!this.inside(t,e)||this.has(t,e))return!1;const n=this.game.buildingSystem,i=ue(t,e);return!(n.occupancy().has(i)||n.groundOccupancy().has(i)||(o=(a=this.game.projectManager)==null?void 0:a.isRestrictedCell)!=null&&o.call(a,t,e))}add(t,e,n="road",i=null){return this.canAdd(t,e)?(this.cells.set(ue(t,e),{i:t,j:e,kind:n,pathId:i}),this._stats=null,!0):!1}remove(t,e){const n=this.cells.delete(ue(t,e));return n&&(this._stats=null),n}clear(){this.cells.clear(),this.paths=[],this.group.clear(),this.handleGroup.clear(),this._stats=null}widthCells(t){return Math.max(1,Math.round(t/$a))}rasterize(t,e){const n=this.widthCells(e),i=Math.floor((n-1)/2),a=Math.ceil((n-1)/2),o=new Set,r=(l,c)=>{for(let d=-i;d<=a;d++)for(let h=-i;h<=a;h++)o.add(ue(l+d,c+h))};for(let l=0;l<t.length-1;l++){let{i:c,j:d}=t[l];const{i:h,j:p}=t[l+1],m=Math.abs(h-c),g=Math.abs(p-d),_=c<h?1:-1,f=d<p?1:-1;let u=m-g;for(let y=0;y<2e3&&(r(c,d),!(c===h&&d===p));y++){const x=2*u;x>-g&&(u-=g,c+=_),x<m&&(u+=m,d+=f)}}return o}lengthOf(t){let e=0;for(let n=0;n<t.points.length-1;n++){const i=t.points[n],a=t.points[n+1];e+=Math.hypot(a.i-i.i,a.j-i.j)}return+(e*$a).toFixed(1)}addPath(t="road",e=6,n=[]){const i=(n||[]).filter(o=>this.inside(o.i,o.j));if(i.length<2)return null;const a={id:`rd_${Date.now().toString(36)}_${Rg+=1}`,kind:t==="walk"?"walk":"road",width:Math.max(3,Math.min(18,e)),points:i.map(o=>({i:Math.round(o.i),j:Math.round(o.j)}))};return this.paths.push(a),this._applyPath(a),this.rebuild(),a}updatePath(t,e){const n=this.paths.find(i=>i.id===t);return n?(this._clearPathCells(t),Object.assign(n,e),e.points&&(n.points=e.points.filter(i=>this.inside(i.i,i.j)).map(i=>({i:Math.round(i.i),j:Math.round(i.j)}))),n.points.length>=2&&this._applyPath(n),this.rebuild(),n):null}removePath(t){const e=this.paths.findIndex(n=>n.id===t);return e<0?!1:(this._clearPathCells(t),this.paths.splice(e,1),this.rebuild(),!0)}getPath(t){return this.paths.find(e=>e.id===t)||null}pathOfCell(t,e){const n=this.get(t,e);return n!=null&&n.pathId?this.getPath(n.pathId):null}_clearPathCells(t){for(const[e,n]of[...this.cells])n.pathId===t&&this.cells.delete(e);this._stats=null}_applyPath(t){let e=0;for(const n of this.rasterize(t.points,t.width)){const[i,a]=n.split(",").map(Number);this.canAdd(i,a)&&(this.cells.set(n,{i,j:a,kind:t.kind,pathId:t.id}),e+=1)}return this._stats=null,e}drawPath(t,e,n="road",i=6){const a=this.addPath(n,i,this.path(t,e));return a?this.rasterize(a.points,a.width).size:0}path(t,e){const n=[],i=(a,o)=>{n.some(r=>r.i===a&&r.j===o)||n.push({i:a,j:o})};if(t.j===e.j){const[a,o]=t.i<=e.i?[t.i,e.i]:[e.i,t.i];for(let r=a;r<=o;r++)i(r,t.j)}else if(t.i===e.i){const[a,o]=t.j<=e.j?[t.j,e.j]:[e.j,t.j];for(let r=a;r<=o;r++)i(t.i,r)}else{const a=t.i<=e.i?1:-1;for(let r=t.i;r!==e.i+a;r+=a)i(r,t.j);const o=t.j<=e.j?1:-1;for(let r=t.j;r!==e.j+o;r+=o)i(e.i,r)}return n}rebuild(){this.group.clear(),this.handleGroup.clear();const t=this.grid;for(const e of this.paths){const n=e.width/$a,i=e.kind==="road",a=i?this.matRoad:this.matWalk,o=i?.05:.04;for(let r=0;r<e.points.length-1;r++){const l=t.center(e.points[r].i,e.points[r].j),c=t.center(e.points[r+1].i,e.points[r+1].j),d=Math.hypot(c.x-l.x,c.z-l.z)+n,h=new Ft(new ge(d,n),a);if(h.rotation.x=-Math.PI/2,h.rotation.z=-Math.atan2(c.z-l.z,c.x-l.x),h.position.set((l.x+c.x)/2,o,(l.z+c.z)/2),h.receiveShadow=!0,h.userData.roadKey=ue(e.points[r].i,e.points[r].j),h.userData.pathId=e.id,this.group.add(h),r>0){const p=new Ft(new ge(n,n),a);p.rotation.x=-Math.PI/2,p.position.set(l.x,o+.001,l.z),p.receiveShadow=!0,p.userData.pathId=e.id,this.group.add(p)}if(i&&Math.hypot(c.x-l.x,c.z-l.z)>1.2){const p=Math.hypot(c.x-l.x,c.z-l.z),m=Math.max(1,Math.floor(p/1.5));for(let g=0;g<m;g++){const _=(g+.5)/m,f=new Ft(this.dashGeo,this.matDash);f.position.set(l.x+(c.x-l.x)*_,o+.012,l.z+(c.z-l.z)*_),f.rotation.y=-Math.atan2(c.z-l.z,c.x-l.x),this.group.add(f)}}}}for(const e of this.cells.values()){if(e.pathId)continue;const n=e.kind==="road",i=new Ft(this.geo,n?this.matRoad:this.matWalk),a=t.center(e.i,e.j);i.position.set(a.x,n?.05:.04,a.z),i.userData.roadKey=ue(e.i,e.j),i.userData.kind=e.kind,i.receiveShadow=!0,this.group.add(i)}this._stats=null}showHandles(t){this.handleGroup.clear();const e=this.getPath(t);if(!e)return;const n=this.grid;e.points.forEach((i,a)=>{const o=n.center(i.i,i.j),r=new Ft(this.handleGeo,this.matHandle);r.position.set(o.x,.9,o.z),r.userData.handle={pathId:t,index:a},r.renderOrder=5,this.handleGroup.add(r)})}hideHandles(){this.handleGroup.clear()}stats(){if(this._stats)return this._stats;let t=0,e=0;const n={road:new Set,walk:new Set};for(const a of this.cells.values()){const o=ue(a.i,a.j);a.kind==="road"?(t+=1,n.road.add(o)):(e+=1,n.walk.add(o))}const i={road:0,walk:0};for(const a of this.paths)i[a.kind]+=this.lengthOf(a);return this._stats={road:t,walk:e,cells:n,lengths:i},this._stats}invalidateRoadIndex(){this._stats=null}connectivity(t="both"){const e=this.stats(),n=t==="road"?e.cells.road:t==="walk"?e.cells.walk:new Set([...e.cells.road,...e.cells.walk]),i=n.size;if(!i)return{total:0,components:[],largest:0,largestRatio:0};const a=new Set,o=[];for(const r of n){if(a.has(r))continue;let l=0;const c=[r];for(a.add(r);c.length;){const d=c.pop();l+=1;const[h,p]=d.split(",").map(Number);for(const[m,g]of[[1,0],[-1,0],[0,1],[0,-1]]){const _=`${h+m},${p+g}`;n.has(_)&&!a.has(_)&&(a.add(_),c.push(_))}}o.push(l)}return o.sort((r,l)=>l-r),{total:i,components:o,largest:o[0],largestRatio:o[0]/i}}componentSets(t="road"){const e=this.stats(),n=t==="road"?e.cells.road:t==="walk"?e.cells.walk:new Set([...e.cells.road,...e.cells.walk]),i=new Set,a=[];for(const o of n){if(i.has(o))continue;const r=new Set([o]);i.add(o);const l=[o];for(;l.length;){const c=l.pop(),[d,h]=c.split(",").map(Number);for(const[p,m]of[[1,0],[-1,0],[0,1],[0,-1]]){const g=`${d+p},${h+m}`;n.has(g)&&!i.has(g)&&(i.add(g),r.add(g),l.push(g))}}a.push(r)}return a.sort((o,r)=>r.size-o.size)}serialize(){return{roads:[...this.cells.values()].map(t=>({i:t.i,j:t.j,kind:t.kind,pathId:t.pathId||null})),paths:this.paths.map(t=>({id:t.id,kind:t.kind,width:t.width,points:t.points.map(e=>({...e}))}))}}load(t={}){this.clear();const e=Array.isArray(t)?t:t.roads||[],n=Array.isArray(t)?[]:t.paths||[];this.paths=n.map((i,a)=>({id:i.id||`rd_mig_${a}`,kind:i.kind==="walk"?"walk":"road",width:Math.max(3,Math.min(18,Number(i.width)||6)),points:(i.points||[]).map(o=>({i:Math.round(o.i),j:Math.round(o.j)}))}));for(const i of this.paths)i.points.length>=2&&this._applyPath(i);for(const i of e){if(!i||typeof i!="object"||!this.inside(i.i,i.j))continue;const a=ue(i.i,i.j);this.cells.has(a)||this.cells.set(a,{i:i.i,j:i.j,kind:i.kind==="walk"?"walk":"road",pathId:null})}this.rebuild()}}class Pg{constructor(t){this.game=t}def(t){return this.game.buildingSystem.def(t)}tagCells(t){var i;const e=this.game.grid,n=new Set;for(const a of this.game.buildingSystem.items){const o=this.def(a);!o||!((i=o.tags)!=null&&i.includes(t))||e.cellsOf(a,(r,l)=>{e.inside(r,l)&&n.add(ue(r,l))})}return n}stats(){const t=this.tagCells("green"),e=this.tagCells("water"),n=this.tagCells("plaza"),i=this.game.buildingSystem.items.filter(o=>{var l,c;const r=this.def(o);return r&&r.kind==="landscape"&&(((l=r.tags)==null?void 0:l.includes("furniture"))||((c=r.tags)==null?void 0:c.includes("plaza")))}).length,a=this.game.grid.size**2;return{greenCells:t.size,waterCells:e.size,plazaCells:n.size,greenRatio:(t.size+e.size)/a,furniture:i}}plazaAnalysis(){const t=this.game.grid,e=this.tagCells("plaza");t.size;const n={area:0,perimeter:0,blocked:0,edges:[],enclosure:0,entries:0,roadAdjacent:!1,walkAdjacent:!1,enclosingTypes:0};if(e.size===0)return n;const i=this.game.buildingSystem.occupancy(),a=this.game.roadSystem.cells,o=(u,y)=>{const x=i.get(ue(u,y));if(!x)return!1;const M=this.game.buildingSystem.byId(x),L=M&&this.def(M);return L?L.kind==="building"?!0:L.id==="fac_wall":!1},r=[[1,0],[-1,0],[0,1],[0,-1]];let l=0,c=0;const d=[];let h=!1,p=!1;const m=new Set,g=new Set;for(const u of e){const[y,x]=u.split(",").map(Number);for(const[M,L]of r){const T=y+M,w=x+L;if(!t.inside(T,w))continue;const U=ue(T,w);if(e.has(U))continue;l+=1;const G=o(T,w);if(d.push({i:y,j:x,di:M,dj:L,blocked:G}),G){c+=1;const v=i.get(U),A=this.game.buildingSystem.byId(v);A&&m.add(A.defId)}else{g.add(U);const v=a.get(U);v&&(v.kind==="road"?h=!0:p=!0)}}}const _=new Set;let f=0;for(const u of g){if(_.has(u))continue;f+=1;const y=[u];for(_.add(u);y.length;){const x=y.pop(),[M,L]=x.split(",").map(Number);for(const[T,w]of r){const U=ue(M+T,L+w);g.has(U)&&!_.has(U)&&(_.add(U),y.push(U))}}}return{area:e.size,perimeter:l,blocked:c,edges:d,enclosure:l?c/l:0,entries:Math.min(f,9),roadAdjacent:h,walkAdjacent:p,enclosingTypes:m.size}}describe(){const t=this.stats(),e=this.plazaAnalysis(),n=[];return t.greenCells&&n.push(`绿地 ${t.greenCells} 格`),t.waterCells&&n.push(`水面 ${t.waterCells} 格`),e.area&&n.push(`广场 ${e.area} 格 · 围合 ${Math.round(e.enclosure*100)}% · ${e.entries} 个出入口`),n.join(" · ")}}const vl=[[1,0],[-1,0],[0,1],[0,-1]],Xa=[{min:90,name:"优秀规划师",color:"#c9713f",desc:"空间组织成熟，具备明确的专业判断。"},{min:80,name:"进阶规划师",color:"#c99a3f",desc:"整体成立，仍有可打磨的细节。"},{min:60,name:"合格设计师",color:"#7f9b6a",desc:"基本要求达成，关系处理还比较粗。"},{min:0,name:"继续完善设计",color:"#8a8378",desc:"有些关键关系还没建立起来。"}];function Tr(s){return Xa.find(t=>s>=t.min)||Xa[Xa.length-1]}class Dg{constructor(t){this.game=t}metrics(){var ee,Ut,E,b;const t=this.game,e=t.grid,n=e.size,i=n*n,a=t.buildingSystem,o=t.roadSystem,r=t.landscapeSystem,l=a.items,c=[],d=new Map;for(const P of l){const k=a.def(P);k&&(d.set(P.id,k),k.kind==="building"&&c.push(P))}const h={residential:0,commercial:0,public:0,education:0,culture:0};let p=0;for(const P of c){const k=d.get(P.id);for(const X of k.tags||[])h[X]!==void 0&&(h[X]+=1);const $=e.rectOf(P);p+=$.w*$.d}const m=r.stats(),g=r.plazaAnalysis(),_=c.map(P=>P.h),f={min:_.length?Math.min(..._):0,max:_.length?Math.max(..._):0,avg:_.length?_.reduce((P,k)=>P+k,0)/_.length:0,distinct:new Set(_.map(P=>Math.round(P))).size};let u=0,y=0,x=0;const M=[0,0,0,0];for(const P of c){const k=e.rectOf(P),$=k.w*k.d;u+=P.x*$,y+=P.z*$,x+=$;const X=(P.x>0?1:0)+(P.z>0?2:0);M[X]+=1}const L=x?u/x:0,T=x?y/x:0,w=n/2,U=x?Math.sqrt((L/w)**2+(T/w)**2):1,G=M.filter(P=>P>0).length,v=c.length?Math.max(...M)/c.length:0,A=G/4*(1-Math.max(0,v-.6)),F=new Set(l.map(P=>P.defId)).size,K=c.filter(P=>!e.isSnapped(P)).length,I=a.occupancy(),V=new Set;for(const[P,k]of I){const[$,X]=P.split(",").map(Number);for(const[lt,at]of[[1,0],[0,1]]){const dt=I.get(ue($+lt,X+at));dt&&dt!==k&&V.add(k<dt?`${k}|${dt}`:`${dt}|${k}`)}}let z=0;for(const P of V){const[k,$]=P.split("|"),X=a.byId(k),lt=a.byId($);if(!X||!lt)continue;const at=d.get(X.id)||a.def(X),dt=d.get(lt.id)||a.def(lt),xt=Z=>{var Yt;return(Yt=Z==null?void 0:Z.tags)==null?void 0:Yt.includes("education")},Pt=(Z,Yt)=>{var zt;return((zt=Z==null?void 0:Z.tags)==null?void 0:zt.includes("commercial"))&&Yt.h>=20};(xt(at)&&Pt(dt,lt)||xt(dt)&&Pt(at,X))&&(z+=1)}const Q=o.stats(),q=o.connectivity("both"),J=o.connectivity("road"),tt=o.connectivity("walk"),it=new Int16Array(i).fill(-1),ot=[];for(const P of o.cells.values()){const k=P.j*n+P.i;it[k]!==0&&(it[k]=0,ot.push(k))}for(let P=0;P<ot.length;P++){const k=ot[P],$=k%n,X=Math.floor(k/n),lt=it[k];if(!(lt>=8))for(const[at,dt]of vl){const xt=$+at,Pt=X+dt;if(xt<0||Pt<0||xt>=n||Pt>=n)continue;const Z=Pt*n+xt;it[Z]===-1&&(it[Z]=lt+1,ot.push(Z))}}const Rt=P=>{const k=e.rectOf(P);let $=99;for(let X=k.i0;X<k.i0+k.w;X++)for(let lt=k.j0;lt<k.j0+k.d;lt++){if(!e.inside(X,lt))continue;const at=it[lt*n+X];at>=0&&at<$&&($=at)}return $},W={residential:!1,commercial:!1,education:!1,plaza:!1};for(const P of c){const k=d.get(P.id);Rt(P)>3||((ee=k==null?void 0:k.tags)!=null&&ee.includes("residential")&&(W.residential=!0),(Ut=k==null?void 0:k.tags)!=null&&Ut.includes("commercial")&&(W.commercial=!0),(E=k==null?void 0:k.tags)!=null&&E.includes("education")&&(W.education=!0))}g.area>0&&(W.plaza=g.roadAdjacent||g.walkAdjacent);const et=Object.values(W).filter(Boolean).length;let ut=0,Et=0;for(const P of c){const k=d.get(P.id);(b=k==null?void 0:k.tags)!=null&&b.includes("public")&&(ut+=1,Rt(P)<=3&&(Et+=1))}const At=ut?Et/ut:0;let mt=0;for(const P of c){const k=d.get(P.id),$=k==null?void 0:k.category;for(const X of c){if(P===X)continue;const lt=d.get(X.id);if(!lt||lt.category===$)continue;const at=Math.abs(P.x-X.x),dt=Math.abs(P.z-X.z);if(Math.max(at,dt)<=Math.max(P.w,X.w)+3){mt+=1;break}}}const qt=c.length?mt/c.length:0,It=r.tagCells("green"),N=r.tagCells("water"),oe=r.tagCells("plaza");let yt=0;if(oe.size)for(const P of l){const k=d.get(P.id);if(!k||k.kind!=="landscape")continue;const $=k.tags||[];if(!$.includes("furniture")&&!$.includes("water"))continue;let X=!1;e.cellsOf(P,(lt,at)=>{oe.has(ue(lt,at))&&(X=!0)}),X&&(yt+=1)}let Lt=0;const _t=new Set;for(const P of o.cells.values())if(P.kind==="walk"){for(const[k,$]of vl)if(N.has(ue(P.i+k,P.j+$))){_t.add(ue(P.i,P.j));break}}return Lt=_t.size,{size:n,totalCells:i,items:l,buildings:c,counts:h,buildingFootprint:p,coverage:p/i,greenCells:m.greenCells,waterCells:m.waterCells,plazaCells:m.plazaCells,greenRatio:m.greenRatio,heights:f,centroid:{x:L,z:T},centroidOffset:U,quadrant:M,balance:A,distinctTypes:F,unsnapped:K,adjacencyPairs:V.size,conflicts:z,roadCells:Q.road,walkCells:Q.walk,road:{total:q.total,components:q.components,largestRatio:J.largestRatio,roadComponents:J.components.length,walkComponents:tt.components.length,reach:W,reachCount:et},plaza:g,publicAccessRatio:At,mixedScore:qt,cells:{green:It,water:N,plaza:oe,waterWalk:_t},waterWalk:Lt,plazaFacilityCount:yt}}evaluate(t){const e=this.metrics();if(!t||t.isFree)return{score:null,checks:[],metrics:e,grade:null,advice:[]};const n=t.evaluate(e)||[],i=Math.max(0,Math.min(100,Math.round(n.reduce((r,l)=>r+l.got,0)))),a=Tr(i),o=n.filter(r=>r.got<r.max*.8&&r.hint).sort((r,l)=>l.max-l.got-(r.max-r.got)).slice(0,3).map(r=>({label:r.label,hint:r.hint,lost:r.max-r.got}));return{score:i,checks:n,metrics:e,grade:a,advice:o}}}const qs=(s,t,e)=>Math.max(t,Math.min(e,s));function te(s,t,e){return t<=0?e:qs(s/t,0,1)*e}function Ln(s,t,e,n,i=.7){if(s>=t&&s<=e)return n;if(s<t)return n*Math.pow(qs(t<=0?1:s/t,0,1),1.15);const a=(s-e)/Math.max(e,1);return n*qs(1-a*i,.2,1)}function Zt(s,t,e,n){return{label:s,got:Math.round(qs(t,0,e)),max:e,hint:n}}const ur=[{id:1,name:"点线面的城市语言",en:"POINT · LINE · PLANE",duration:"8–12 分钟",teaching:"理解点、线、面在空间设计中的构成关系。",brief:"城市最初只是大地上的几个点。请在这片空地上，用几何「点」（建筑体块）、「线」（道路与步行道）和「面」（广场与绿地）组织一个基础构成作品。",goals:["布置若干「点状节点」（建筑体块、树木、广场节点）","用道路或步行道连接节点，形成线性关系","用广场、绿地铺出至少一块面状空间","让画面重心稳定，疏密有变化，高矮有层次"],tip:"先摆大的「面」，再用「线」切分，最后用「点」收边——这就是最基础的空间构成顺序。",knowledge:{title:"点 · 线 · 面",points:["点形成视觉焦点：体块越少越孤立，吸引力越强。","线引导方向：道路是路径，也是分割面的边界。","面承载活动：广场与绿地是「空白」，也是城市真正的公共产品。","三者是尺度关系：一条路在街区尺度是线，在人的尺度就是面。"]},gridSize:20,maxHeight:40,preset:{radius:34,theta:.72,phi:.92},objectives:[{id:"points",label:"点状节点",target:8,get:s=>s.buildings.length,why:"点状节点不足 8 个，画面撑不起「点」的语言；试着增加体块或树木作为视觉焦点。"},{id:"lines",label:"线性连接(格)",target:10,get:s=>s.roadCells+s.walkCells,why:"道路/步行道太短。至少画两条线，把节点串起来并形成方向感。"},{id:"planes",label:"面状空间",target:1,get:s=>s.plazaCells>0||s.greenCells>0?1:0,why:"还没有任何「面」。用广场铺装或草坪铺出一块承载活动的底面。"},{id:"layers",label:"高度层次",target:3,get:s=>s.heights.distinct,why:"高度变化不足，画面偏平。让主体块与附属体块拉开高差，形成视觉层次。"}],evaluate(s){const t=[];t.push(Zt("构成元素数量",te(s.buildings.length,8,18),18,s.buildings.length<8?"体块偏少，画面还撑不起「点」的语言，再加几组体块。":"元素数量充足。"));const e=s.roadCells+s.walkCells;return t.push(Zt("线性元素组织",te(e,10,18),18,e<10?"道路/步行道太短，试着用一条贯穿场地的线把体块串起来。":"线把场地串联起来了。")),t.push(Zt("构图均衡",Ln(s.centroidOffset,0,.13,20),20,s.centroidOffset>.13?"整体重心偏离场地中心，可以通过在一侧补体块或移走堆叠物来平衡。":"重心稳定。")),t.push(Zt("空间疏密",16*s.balance+4*Ln(s.coverage,.08,.4,1),20,s.balance<.6?"四个象限的元素分布不均，一侧过密一侧过空，疏密节奏可以更讲究。":"疏密节奏不错。")),t.push(Zt("元素组合",te(s.distinctTypes,3,12),12,s.distinctTypes<3?"尝试把方、板、圆等不同几何体组合起来，避免只用一种体块。":"体块类型丰富。")),t.push(Zt("视觉层次",te(s.heights.distinct,3,12),12,s.heights.distinct<3?"高度变化不足，画面会比较平；试着让主次体块拉开高差。":"高低层次清晰。")),t}},{id:2,name:"体块组合与空间形态",en:"MASS & VOID",duration:"10–15 分钟",teaching:"理解建筑体块的组合方式，以及高低、大小、疏密关系。",brief:"一栋建筑不是一个盒子，而是若干体块的咬合。请用不同高度和体量的几何体构成一个小型建筑组团，并尝试并置、围合、错动、穿插等组合方式。",goals:["至少使用 5 个建筑体块","至少出现两种不同高度（高差 ≥ 12 米）","体块之间保留合理间距，不得全部重叠","形成可辨识的组团关系（相邻咬合或围合）"],tip:"试试「三段式」：一个厚重的基座、一个通透的中间层、一个收分的高体——比例关系立刻清晰。",knowledge:{title:"体块与形态",points:["组合的四种基本手法：并置、围合、错动、穿插。","比例决定气质：1:1:1 稳定，1:1:3 挺拔，1:2:6 近乎塔。","均质排列是「秩序」，有节奏的变化才是「形态」。","实体与空地是一对：实占三到四成，虚才有呼吸。"]},gridSize:20,maxHeight:60,preset:{radius:30,theta:.85,phi:.95},objectives:[{id:"mass",label:"建筑体块",target:5,get:s=>s.buildings.length,why:"体块少于 5 个，组团关系还没形成。"},{id:"delta",label:"最大高差(米)",target:12,get:s=>s.heights.max-s.heights.min,why:"高差不足 12 米，空间显得平；主楼与附属体块应拉开层次。"},{id:"cluster",label:"相邻咬合对数",target:3,get:s=>s.adjacencyPairs,why:"体块彼此分离，缺少组团关系。让它们贴邻、错动或围合成组。"},{id:"types",label:"几何类型",target:3,get:s=>s.distinctTypes,why:"至少用三种几何体，才有「组合」可言。"}],evaluate(s){const t=[];t.push(Zt("体块数量",te(s.buildings.length,5,18),18,s.buildings.length<5?"体块太少，组合关系还没形成。":"体块数量合适。"));const e=s.heights.max-s.heights.min;return t.push(Zt("高低变化",te(e,12,20),20,e<12?"高差不够，空间显得平；主楼与附属体块应拉开层次。":"高差拉开了空间层次。")),t.push(Zt("体块比例(覆盖率)",Ln(s.coverage,.2,.45,20),20,s.coverage<.2?"覆盖率偏低，体量偏小；可以放大主体块或增加组合。":s.coverage>.45?"覆盖率偏高，场地被填满，空间失去了呼吸感。":"覆盖率在合理区间。")),t.push(Zt("虚实关系",Ln(1-s.coverage,.55,.8,14),14,"实体过多或空地过多都会失衡，理想状态是「实」占三到四成。")),t.push(Zt("组合秩序(网格对齐)",s.unsnapped===0?10:Math.max(0,10-s.unsnapped*3),10,s.unsnapped?"有体块没有对齐网格，组合会显得松散。":"所有体块严格落在网格上，秩序感强。")),t.push(Zt("类型多样",te(s.distinctTypes,3,10),10,s.distinctTypes<3?"至少用三种几何体，才有「组合」可言。":"几何语言丰富。")),t.push(Zt("体块咬合",te(s.adjacencyPairs,3,8),8,s.adjacencyPairs<3?"体块彼此分离，试着让它们咬合、错动，形成整体。":"体块之间产生了关系。")),t}},{id:3,name:"空间围合与场所营造",en:"ENCLOSURE",duration:"10–15 分钟",teaching:"理解围合程度、空间开口、边界与场所感。",brief:"广场不是空地的同义词。请用广场铺装画出中心活动空间，再用建筑、树木、景墙把它「围」起来，设置主要入口与次要开口，并在内部布置座椅或景观节点。",goals:["铺出 30–200 格的广场","围合边界至少由 3 个方向构成，围合度 ≥ 50%","保留 1–3 个可通行开口","内部至少有一项活动设施（喷泉/长椅/路灯等）"],tip:"围合不等于封闭。三面围合、一面敞开，往往比四面封闭更有活力。",knowledge:{title:"围合与场所",points:["围合度经验值：低于 30% 是空地，40%–60% 才有「房间感」，高于 80% 会压抑。","开口数量决定可达性：1–3 个缺口最舒服。","边界不只是墙：树阵、景墙、台阶都能形成边界。","场所感 = 边界 + 活动设施 + 可停留的尺度。"]},gridSize:20,maxHeight:40,preset:{radius:28,theta:.7,phi:.95},objectives:[{id:"plaza",label:"广场面积(格)",target:30,get:s=>s.plazaCells,why:"广场太小，容不下公共活动；至少铺 30 格。"},{id:"enclosure",label:"围合度(%)",target:50,get:s=>Math.round(s.plaza.enclosure*100),cap:!0,why:"边界太松散。把建筑、景墙或树阵贴近广场边缘，至少从三个方向围合。"},{id:"entries",label:"出入口",target:1,get:s=>s.plaza.entries,cap:!0,why:"广场被完全封死或没有入口，人进不去；留 1–3 个缺口。"},{id:"facility",label:"内部设施",target:1,get:s=>s.plazaFacilityCount,why:"广场内部还没有任何活动设施（喷泉、长椅、路灯等），缺少停留的理由。"}],evaluate(s){const t=[];return t.push(Zt("围合度",te(s.plaza.enclosure,.5,32),32,s.plazaCells===0?"还没有铺装广场。先用「广场铺装」画出一块中心空间。":s.plaza.enclosure<.5?"边界太松散，建筑离广场太远；把体块贴近广场边缘，形成「墙」。":"围合感明确。")),t.push(Zt("出入口设置",s.plaza.entries>=1&&s.plaza.entries<=3?22:s.plaza.entries===0?0:12,22,s.plaza.entries===0?"广场被完全封死，人进不去。留一个缺口作为出入口。":s.plaza.entries>3?"缺口太多，边界破碎，空间失去围合感。":"出入口数量恰当。")),t.push(Zt("空间尺度",Ln(s.plazaCells,30,200,20),20,s.plazaCells<30?"广场太小，容不下公共活动。":"广场尺度合适。")),t.push(Zt("空间可达性",(s.plaza.roadAdjacent?14:0)+(s.plaza.walkAdjacent?4:0),18,s.plaza.roadAdjacent?"广场与道路相接，可达性良好。":"广场还没有和道路/步行道接上，人很难到达。")),t.push(Zt("围合元素多样性",te(s.plaza.enclosingTypes,3,8),8,s.plaza.enclosingTypes<3?"只用一种元素围合会单调，建筑+景墙+树的组合更接近真实街区。":"围合元素有层次。")),t}},{id:4,name:"功能分区与用地组织",en:"ZONING",duration:"12–18 分钟",teaching:"初步理解城市功能分区、相邻关系和空间组织。",brief:"一块完整的基地交给你。请安排居住、商业、公共服务、教育与开放空间，让它们各得其所，又不彼此割裂。",goals:["至少布置 3 种不同功能","住宅 ≥ 3 栋，商业 ≥ 2 处，教育 ≥ 1 处，公共服务 ≥ 1 处","至少有一个公共开放空间（广场或绿地）","教育与大型商业不要直接贴邻；功能区之间要有道路或步行联系"],tip:"功能分区不是画三条线就完事。好的分区是「大分区、小混合」：大的功能板块清晰，板块内部允许混合。",knowledge:{title:"分区与组织",points:["分区解决两件事：互相干扰、互相支撑。","服务半径：社区级设施应覆盖步行 5–10 分钟范围。","冲突是相对的不是绝对的：小型商业贴着学校是噪音，高层商业才是问题。","现代规划强调「大分区、小混合」：板块清晰，边界处混合。"]},gridSize:24,maxHeight:60,preset:{radius:38,theta:.6,phi:.92},zones:[{label:"住宅区",x:0,z:0,w:12,d:12,color:"#8fb6d9"},{label:"商业区",x:12,z:0,w:12,d:10,color:"#e0a45f"},{label:"公共服务",x:12,z:10,w:7,d:14,color:"#b6a7c9"},{label:"教育绿地",x:0,z:12,w:12,d:12,color:"#8dbf88"}],objectives:[{id:"res",label:"住宅",target:3,get:s=>s.counts.residential,cap:!0,why:"住宅数量不足，城市缺少最基本的生活功能。"},{id:"com",label:"商业",target:2,get:s=>s.counts.commercial,cap:!0,why:"商业不足，居民日常消费无处可去。"},{id:"edu",label:"教育",target:1,get:s=>s.counts.education,cap:!0,why:"缺少教育设施，功能不完整。"},{id:"pub",label:"公共服务",target:1,get:s=>s.counts.public,cap:!0,why:"缺少公共服务设施，服务半径无法覆盖居民。"},{id:"green",label:"绿地率(%)",target:15,get:s=>Math.round(s.greenRatio*100),cap:!0,why:"绿地率不足 15%，城市显得干硬；补几块草坪和树阵。"},{id:"link",label:"道路联系",target:1,get:s=>s.roadCells+s.walkCells>0?1:0,why:"各功能区之间没有任何道路或步行联系，城市是散的。"}],evaluate(s){const t=[];return t.push(Zt("住宅配置",te(s.counts.residential,3,16),16,s.counts.residential<3?"住宅数量不足，城市缺少最基本的生活功能。":"住宅规模合理。")),t.push(Zt("商业配置",te(s.counts.commercial,2,14),14,s.counts.commercial<2?"商业不足，居民日常消费无处可去。":"商业配套到位。")),t.push(Zt("教育与公共服务",te(s.counts.education,1,10)*.5+te(s.counts.public,1,10)*.5,10,s.counts.education<1||s.counts.public<1?"教育或公共服务设施缺失，城市功能不完整。":"公共服务体系完整。")),t.push(Zt("绿地率",te(s.greenRatio,.15,20),20,s.greenRatio<.15?"绿地率不足 15%，城市会显得干硬；补几块草坪和树阵。":"绿地比例合适。")),t.push(Zt("功能冲突",s.conflicts===0?14:Math.max(0,14-s.conflicts*6),14,s.conflicts>0?`有 ${s.conflicts} 处教育建筑与大型商业直接贴邻，噪声与安全都有问题。`:"没有明显的功能冲突。")),t.push(Zt("服务可达性",14*s.publicAccessRatio,14,s.publicAccessRatio<.7?"部分公共服务设施与道路的联系较弱，服务半径难以覆盖。":"公共服务可达性良好。")),t.push(Zt("功能混合度",te(s.mixedScore,.5,12),12,s.mixedScore<.35?"功能块彼此孤立，缺少混合使用；让不同功能在边界处适度交织。":"功能之间产生了联系。")),t}},{id:5,name:"道路系统与步行流线",en:"CIRCULATION",duration:"12–18 分钟",teaching:"理解道路层级、路径连续性、节点联系和步行可达性。",brief:"先有路，还是先有房？这一关请先拉出车行主路，再铺步行支路，把住宅、商业、学校和广场依次连接起来，并让步行道通向公共广场。",goals:["车行道形成一个连通的路网（不出现孤立路段）","住宅、商业、学校、广场都在道路 3 格范围内","车行道 ≥ 24 格，步行道 ≥ 8 格，形成两个层次","步行道能通到公共广场"],tip:"路网不要「一棵树」——尽端路太多，可达性就差。让主街形成环，支路从环上生长出去。",knowledge:{title:"道路与流线",points:["路网的第一指标不是宽度，而是连通度。","尽端路超过一定比例，可达性就会崩塌。","人车分流：车行道解决机动性，步行道解决日常移动。","步行道要连续成网，公共空间才真正「到得了」。"]},gridSize:24,maxHeight:60,preset:{radius:38,theta:.75,phi:.9},objectives:[{id:"road",label:"车行道(格)",target:24,get:s=>s.roadCells,why:"车行道不足 24 格，尚未形成路网骨架。"},{id:"walk",label:"步行道(格)",target:8,get:s=>s.walkCells,why:"步行道不足 8 格，慢行系统还没有独立成形。"},{id:"connect",label:"路网连通(%)",target:80,get:s=>Math.round(s.road.largestRatio*100),cap:!0,why:"存在孤立路段，车流走不通；把断头路接回主网。"},{id:"reach",label:"关键设施连通",target:4,get:s=>s.road.reachCount,cap:!0,why:"住宅、商业、学校、广场四类节点还没有全部接上路网（需在道路 3 格范围内）。"}],evaluate(s){const t=[];return t.push(Zt("道路连通性",s.roadCells<6?0:te(s.road.largestRatio,.8,26),26,s.roadCells<6?"还没有画出成形的路网。":s.road.largestRatio<.8?"存在孤立路段，车流走不通；把断头路接回主网。":"路网连通，主次干道形成一个整体。")),t.push(Zt("关键设施可达",te(s.road.reachCount,4,24),24,s.road.reachCount<4?`目前只有 ${s.road.reachCount}/4 类关键设施邻近道路（住宅、商业、学校、广场）。`:"四类关键设施都与道路相接。")),t.push(Zt("路网层次",(s.roadCells>=24?12:te(s.roadCells,24,12))+(s.walkCells>=8?10:te(s.walkCells,8,10)),22,s.roadCells<24||s.walkCells<8?"车行与步行还没有分出层次：主干道要够长，步行道要独立成系统。":"车行与步行分层清晰。")),t.push(Zt("步行流线",te(s.walkCells,8,14)*(s.road.walkComponents<=2?1:.7),14,s.road.walkComponents>2?"步行道被切成几段互不相连的碎线，步行体验会中断。":"步行流线连续。")),t.push(Zt("公共空间联系",s.plazaCells>0&&(s.plaza.roadAdjacent||s.plaza.walkAdjacent)?14:0,14,s.plazaCells===0?"还没有公共广场，交通缺少「目的地」。":s.plaza.roadAdjacent||s.plaza.walkAdjacent?"广场与路网连接良好。":"广场没有与道路或步行道连接。")),t}},{id:6,name:"综合街区设计",en:"THE BLOCK",duration:"20–30 分钟",teaching:"将前五关的知识综合应用于一个小型街区设计。",brief:"最后一块基地。请独立完成一个微型城市街区：有住宅、商业、公共服务、绿地、道路、中心广场和步行空间，并且它们要成为一个整体。",goals:["至少包含 3 种功能：住宅 ≥ 4、商业 ≥ 3、公共服务 ≥ 2","至少 1 处公共开放空间，绿地率 ≥ 18%","车行道 ≥ 30 格且连通，步行道 ≥ 12 格","广场有围合感（≥45%）且与路网相接"],tip:"把前五关各取一招：一条主街、一个广场、一圈围合、几种功能、一片绿地——街区就成立了。",knowledge:{title:"街区整体性",points:["整体性来自三件事：一致的网格（秩序）、重复的母题（节奏）、一个收束的高潮（广场或地标）。","街区不是建筑的集合，而是建筑之间那些「空」的部分。","功能、交通、景观三条线要能互相解释，而不是各画各的。","做完回头看：这条街为什么在这里？这个广场为什么在这里？"]},gridSize:26,maxHeight:60,preset:{radius:42,theta:.7,phi:.9},zones:[{label:"生活片区",x:0,z:0,w:14,d:13,color:"#8fb6d9"},{label:"商业主街",x:0,z:13,w:26,d:5,color:"#e0a45f"},{label:"公共中心",x:14,z:0,w:12,d:13,color:"#b6a7c9"}],objectives:[{id:"res",label:"住宅",target:4,get:s=>s.counts.residential,cap:!0,why:"住宅少于 4 栋，街区缺少基本生活功能。"},{id:"com",label:"商业",target:3,get:s=>s.counts.commercial,cap:!0,why:"商业少于 3 处，街区没有活力来源。"},{id:"pub",label:"公共服务",target:2,get:s=>s.counts.public,cap:!0,why:"公共服务设施少于 2 处。"},{id:"green",label:"绿地率(%)",target:18,get:s=>Math.round(s.greenRatio*100),cap:!0,why:"绿地率不足 18%，街区缺少呼吸的缝隙。"},{id:"road",label:"车行道(格)",target:30,get:s=>s.roadCells,why:"车行道不足 30 格，路网骨架还没有形成。"},{id:"walk",label:"步行道(格)",target:12,get:s=>s.walkCells,why:"步行道不足 12 格，慢行系统不完整。"},{id:"plaza",label:"中心广场",target:1,get:s=>s.plazaCells>0?1:0,why:"街区还没有中心广场，缺少收束公共活动的场所。"}],evaluate(s){const t=[];return t.push(Zt("总体空间布局",Ln(s.coverage,.25,.5,10)+(s.buildings.length?Ln(s.centroidOffset,0,.16,8):0),18,s.coverage<.25?"建筑偏少，街区还显得空。":s.coverage>.5?"建筑过密，街区缺少开敞空间。":"覆盖率与重心都比较稳。")),t.push(Zt("功能组织",te(s.counts.residential,4,8)*.5+te(s.counts.commercial,3,8)*.3+te(s.counts.public,2,8)*.2,16,"住宅、商业、公共服务都要有，街区才有完整的日常生活。")),t.push(Zt("建筑组合",te(s.distinctTypes,4,8)+Ln(s.coverage,.25,.5,8),16,s.distinctTypes<4?"建筑类型太单一，街区会显得重复。":"建筑类型与密度都不错。")),t.push(Zt("交通组织",te(s.road.largestRatio,.8,10)+te(s.roadCells,30,8)+(s.walkCells>=12?4:te(s.walkCells,12,4)),22,s.road.largestRatio<.8?"路网还存在断头或孤立段。":"路网连通、层次分明。")),t.push(Zt("景观设计",te(s.greenRatio,.18,14)+(s.plazaCells>0?4:0),18,s.greenRatio<.18?"绿地率偏低，街区缺少呼吸的缝隙。":"绿地与广场配置到位。")),t.push(Zt("空间整体性",(s.plaza.enclosure>=.45?6:te(s.plaza.enclosure,.45,6))+(s.road.reachCount>=4?4:te(s.road.reachCount,4,4)),10,s.plaza.enclosure<.45?"中心广场围合感不足，整体空间缺少「收」的地方。":"广场与设施共同支撑起街区整体性。")),t}}],mc={id:"free",name:"自由建造",en:"SANDBOX",teaching:"没有任务，只有一块场地。",brief:"这里没有任务与评分。随便建，试着把前六关学到的招数混着用。",goals:["任意放置建筑、道路、景观","可以随时保存作品","没有评分与限制"],tip:"自由建造是最快的学习方式：把想法摆出来，再回头看它好不好。",gridSize:26,maxHeight:80,preset:{radius:44,theta:.7,phi:.9},objectives:[],isFree:!0,evaluate(){return[]}};function qa(s){return s==="free"||s==="FREE"?mc:ur.find(t=>t.id===Number(s))||ur[0]}const Ig=[{title:"第一讲 · 点线面",key:"POINT / LINE / PLANE",text:"在空间构成里，点是没有方向的体块，线是路径与边界，面是承载活动的底。三者不是类别，而是尺度关系：一条路在街区尺度是线，在人的尺度就是面。设计的第一步，永远是先定「面」，再用「线」切，最后用「点」定位。"},{title:"第二讲 · 体块与比例",key:"MASS / PROPORTION",text:"体块的关系有三种基本手法：咬合（相互嵌入）、错动（平行错位）、穿插（垂直交叠）。比例决定了气质：1:1:1 是稳定的，1:1:3 是挺拔的，1:2:6 则近乎塔。低层基座 + 高层塔楼的「三段式」，几乎是所有城市建筑的通用语法。"},{title:"第三讲 · 围合与边界",key:"ENCLOSURE",text:"围合度 = 边界被实体占据的比例。经验值：低于 30% 是「空地」，40%–60% 才有「房间感」，高于 80% 会压抑。出入口不是越少越好——1 到 3 个缺口最舒服：既有归属感，又不至于绕远。"},{title:"第四讲 · 功能分区",key:"ZONING",text:"分区解决的是「互相干扰」与「互相支撑」两件事。住宅要安静，商业要人流，学校要安全，工业要货运——把它们按干扰程度分层，再按服务半径叠合。现代规划更强调「大分区、小混合」：板块清晰，边界处混合。"},{title:"第五讲 · 路网与可达性",key:"CIRCULATION",text:"路网的第一指标不是宽度，而是连通度。尽端路超过一定比例，可达性就会崩塌。把人流和车流分开（人车分流），把步行道连成网络（而不是装饰性的断头路），公共空间才真正「到得了」。"},{title:"第六讲 · 街区整体性",key:"WHOLENESS",text:"整体性来自三件事：一致的网格（秩序）、重复的母题（节奏）、一个收束的高潮（广场或地标）。街区不是建筑的集合，而是建筑之间那些「空」的部分——它们才是城市真正的公共产品。"}],gc=60;class Ug{constructor(t){this.game=t,this.levels=[...ur],this.free=mc,this.current=this.levels[0]}setCurrent(t){return this.current=t,t}get list(){return[...this.levels,this.free]}get count(){return this.levels.length}find(t){return t==="free"||t==="FREE"?this.free:this.levels.find(e=>e.id===Number(t))||null}indexOf(t){return this.levels.findIndex(e=>e.id===Number(t))}next(t=(e=>(e=this.current)==null?void 0:e.id)()){const n=this.indexOf(t);return n<0?this.levels[0]||null:this.levels[n+1]||null}prev(t=(e=>(e=this.current)==null?void 0:e.id)()){const n=this.indexOf(t);return n>0?this.levels[n-1]:null}best(t){const e=this.game.saveSystem.getProgress().best[String(t)];return typeof e=="number"&&Number.isFinite(e)?e:null}isCleared(t){return this.game.saveSystem.getProgress().cleared.includes(Number(t))}stars(t){const e=this.best(t);return e===null||e<gc?0:e>=90?3:e>=75?2:1}isUnlocked(t){if(t==="free"||t==="project")return!0;const e=Number(t);return!Number.isFinite(e)||e<=1?!0:this.isCleared(e)||this.isCleared(e-1)}status(t){return this.isUnlocked(t)?this.isCleared(t)?"cleared":"todo":"locked"}hasDraft(t){return!!this.game.saveSystem.getDraft(t)}completion(){const{cleared:t}=this.game.saveSystem.getProgress();return{done:t.filter(e=>this.indexOf(e)>=0).length,total:this.levels.length}}totalStars(){return this.levels.reduce((t,e)=>t+this.stars(e.id),0)}}class Ng{constructor(t){this.game=t}metrics(){return this.game.scoreSystem.metrics()}checkTasks(t,e=this.metrics()){const i=((t==null?void 0:t.objectives)||[]).map(r=>{let l=0;try{l=r.get(e)||0}catch(h){console.warn("[scoring] objective failed",r.id,h)}const c=r.cap?Math.min(l,r.target):l,d=l>=r.target;return{id:r.id,label:r.label,current:c,raw:l,target:r.target,done:d,why:d?"":r.why||"尚未达到任务要求。"}}),a=i.filter(r=>r.done).length,o=i.length;return{items:i,done:a,total:o,ratio:o?a/o:1,allDone:o?a===o:!0}}designScore(t,e=this.metrics()){if(!t||t.isFree||typeof t.evaluate!="function")return{score:null,checks:[],grade:null,advice:[]};const n=t.evaluate(e)||[],i=Math.max(0,Math.min(100,Math.round(n.reduce((o,r)=>o+r.got,0)))),a=n.filter(o=>o.got<o.max*.8&&o.hint).sort((o,r)=>r.max-r.got-(o.max-o.got)).slice(0,3).map(o=>({label:o.label,hint:o.hint,lost:o.max-o.got}));return{score:i,checks:n,grade:Tr(i),advice:a}}evaluate(t=this.game.level){const e=this.metrics(),n=this.checkTasks(t,e),i=this.designScore(t,e),a=!(t!=null&&t.isFree)&&n.allDone&&i.score!==null&&i.score>=gc;return{level:t,metrics:e,tasks:n,design:i,passed:a,stars:a?i.score>=90?3:i.score>=75?2:1:0,knowledge:(t==null?void 0:t.knowledge)||null}}}const Og=[{id:"function",name:"功能分区",icon:"◧",desc:"按功能类别着色，统计数量与分布"},{id:"height",name:"建筑高度",icon:"▦",desc:"按高度分级着色，生成高度图例"},{id:"enclosure",name:"空间围合",icon:"▣",desc:"识别广场边界、围合度与开口"},{id:"connect",name:"道路连通",icon:"⇄",desc:"高亮连通路径，提示断开的路段"},{id:"openspace",name:"开放空间",icon:"◍",desc:"统计广场、绿地、水体面积与占比"}],Ri={residential:{name:"居住",color:"#7fa8d8"},commercial:{name:"商业",color:"#e2a35d"},public:{name:"公共服务",color:"#b39dd0"},education:{name:"教育",color:"#8fc7a8"},culture:{name:"文化",color:"#e08fa0"},facility:{name:"景观设施",color:"#c9b79a"},street:{name:"道路设施",color:"#9aa3ab"},nature:{name:"自然景观",color:"#8fc97c"}},Ni=[{id:"low",name:"低层 ≤9m",max:9,color:"#9fd8c6"},{id:"mid",name:"多层 9–18m",max:18,color:"#74b9d9"},{id:"high",name:"中高层 18–30m",max:30,color:"#f0b96e"},{id:"tower",name:"高层 >30m",max:1/0,color:"#e27d63"}];function fr(s){return Ni.find(t=>s<=t.max)||Ni[Ni.length-1]}const Us="教学模拟分析：基于网格与几何简化，不等同于专业软件的精确分析结果。";class kg{constructor(t){this.game=t,this.mode=null,this.group=new gt,this.group.name="analysis-overlay",this.game.sceneManager.helperGroup.add(this.group),this._tint=new Map,this._matCache=new Map}get sceneManager(){return this.game.sceneManager}_flatMat(t,e=1){const n=`${t}|${e}`;return this._matCache.has(n)||this._matCache.set(n,new an({color:new kt(t),roughness:.9,flatShading:!0,transparent:e<1,opacity:e})),this._matCache.get(n)}_tile(t,e,n,i,a,o,r=.12){const l=this.game.grid,c=new Ft(new ge(n,i),this._flatMat(a,o));return c.rotation.x=-Math.PI/2,c.position.set(t+n/2-l.size/2,r,e+i/2-l.size/2),c.renderOrder=2,this.group.add(c),c}_tintItem(t,e){const n=this.game.buildingSystem.meshes.get(t.id);if(!n)return;const i=this._flatMat(e,1);n.traverse(a=>{a.isMesh&&(this._tint.has(a)||this._tint.set(a,a.material),a.material=i)})}clear(){for(const[t,e]of this._tint)t.material=e;this._tint.clear(),this.group.clear(),this.mode=null}apply(t){if(this.clear(),!t)return;this.mode=t;const e=this[`_draw_${t}`];typeof e=="function"&&e.call(this)}refresh(){this.mode&&this.apply(this.mode)}_draw_function(){const t=this.game.buildingSystem;for(const e of t.items){const n=t.def(e);if(!n)continue;const i=Ri[n.category];if(!i)continue;const a=this.game.grid.rectOf(e);n.kind==="building"?this._tintItem(e,i.color):this._tile(a.i0,a.j0,a.w,a.d,i.color,.6,.16)}}_draw_height(){const t=this.game.buildingSystem;for(const e of t.items){const n=t.def(e);!n||n.kind!=="building"||this._tintItem(e,fr(e.h).color)}}_draw_enclosure(){const t=this.game.landscapeSystem.plazaAnalysis();if(!t.area)return;const e=this.game.grid;for(const n of this.game.landscapeSystem.tagCells("plaza")){const[i,a]=n.split(",").map(Number);this._tile(i,a,1,1,"#f2d9a6",.55,.14)}for(const n of t.edges){const i=e.center(n.i,n.j),a=new Ft(new Xe(n.di?.14:.96,.22,n.di?.96:.14),this._flatMat(n.blocked?"#4b5d73":"#e8824e",.95));a.position.set(i.x+n.di*.5,.2,i.z+n.dj*.5),a.renderOrder=3,this.group.add(a)}}_draw_connect(){const t=this.game.roadSystem,e=this.game.grid,n=t.componentSets("road"),i=t.componentSets("walk"),a=(o,r)=>{o.forEach((l,c)=>{const d=c===0?r:"#e2604f";for(const h of l){const[p,m]=h.split(",").map(Number);e.inside(p,m)&&this._tile(p,m,.94,.94,d,.85,.2)}})};a(n,"#5fa87a"),a(i,"#6fb0d8")}_draw_openspace(){const t=this.game.landscapeSystem,e=this.game.grid,n=(i,a)=>{for(const o of i){const[r,l]=o.split(",").map(Number);e.inside(r,l)&&this._tile(r,l,.96,.96,a,.7,.18)}};n(t.tagCells("plaza"),"#e9c987"),n(t.tagCells("green"),"#86c97a"),n(t.tagCells("water"),"#7cc0dc")}report(t=this.mode){if(!t)return null;const e=this[`_report_${t}`];return typeof e=="function"?e.call(this):null}_report_function(){const t=this.game.buildingSystem,e=this.game.scoreSystem.metrics(),n={},i={};let a=0;for(const c of t.items){const d=t.def(c);if(!d)continue;n[d.category]=(n[d.category]||0)+1;const h=this.game.grid.rectOf(c);i[d.category]=(i[d.category]||0)+h.w*h.d,d.kind==="building"&&(a+=1)}const o=Object.keys(Ri).map(c=>({color:Ri[c].color,label:Ri[c].name,value:n[c]?`${n[c]} 个 · ${i[c]} 格`:"0"})),r=[],l=["residential","commercial","public","education"].filter(c=>!n[c]).map(c=>Ri[c].name);if(l.length&&r.push(`缺少功能：${l.join("、")}。`),a>0){const c=Object.entries(n).filter(([d])=>["residential","commercial","public","education","culture"].includes(d)).sort((d,h)=>h[1]-d[1])[0];c&&c[1]/a>.7&&r.push(`功能过度集中：${Ri[c[0]].name}占建筑总数 ${Math.round(c[1]/a*100)}%，街区会显得单调。`)}return e.mixedScore<.35&&a>2&&r.push("不同功能之间缺少相邻联系，功能块彼此孤立。"),r.length||r.push("功能构成比较完整，没有明显缺失或过度集中。"),{title:"功能分区分析",summary:`共 ${t.items.length} 个对象，其中建筑 ${a} 栋。`,legend:o,findings:r,note:Us}}_report_height(){const t=this.game.scoreSystem.metrics(),e={low:0,mid:0,high:0,tower:0};for(const a of t.buildings)e[fr(a.h).id]+=1;const n=Ni.map(a=>({color:a.color,label:a.name,value:`${e[a.id]} 栋`})),i=[];if(!t.buildings.length)i.push("场地内还没有建筑，暂无法计算高度分布。");else{const a=t.heights.max-t.heights.min;i.push(`最高 ${t.heights.max} 米，最低 ${t.heights.min} 米，高差 ${a} 米，平均 ${t.heights.avg.toFixed(1)} 米。`),a<6&&t.buildings.length>2&&i.push("高度过于均质，天际线平直，缺少主次层次。"),e.tower>0&&e.low===0&&i.push("只有高层没有低层，街区缺少近人尺度的建筑。"),t.heights.distinct>=3&&i.push("高度层次较丰富，轮廓有起伏。")}return{title:"建筑高度分析",summary:`建筑 ${t.buildings.length} 栋，共 ${t.heights.distinct} 种高度。`,legend:n,findings:i,note:Us}}_report_enclosure(){const t=this.game.landscapeSystem.plazaAnalysis();if(!t.area)return{title:"空间围合分析",summary:"场地内没有识别到公共广场（需要「广场铺装」或「喷泉」）。",legend:[],findings:["先用「景观设施 → 广场铺装」铺出一块活动空间，再做围合分析。"],note:Us};const e=Math.round(t.enclosure*100),n=[];return n.push(`广场 ${t.area} 格，周界 ${t.perimeter} 条边，其中 ${t.blocked} 条被建筑或景墙占据。`),n.push(`围合度 ${e}%，识别到 ${t.entries} 个出入口。`),e<30?n.push("围合度低于 30%：这是「空地」而不是「场所」，人很难停留。"):e<50?n.push("围合度 30%–50%：有边界感，但还不够明确。"):e<=80?n.push("围合度 50%–80%：有明确的「房间感」，是舒适的区间。"):n.push("围合度高于 80%：空间偏压抑，注意开口与尺度。"),t.entries===0&&n.push("没有可通行开口，广场无法进入。"),t.entries>3&&n.push("开口过多，边界被切碎，场所感下降。"),{title:"空间围合分析",summary:`围合度 ${e}% · ${t.entries} 个出入口`,legend:[{color:"#f2d9a6",label:"广场范围",value:`${t.area} 格`},{color:"#4b5d73",label:"被占据的边界",value:`${t.blocked} 条`},{color:"#e8824e",label:"开放边界/开口",value:`${t.perimeter-t.blocked} 条`}],findings:n,note:Us}}_report_connect(){const t=this.game.roadSystem,e=this.game.scoreSystem.metrics(),n=t.componentSets("road"),i=t.componentSets("walk"),a=[];if(!n.length&&!i.length)a.push("场地内还没有道路或步行道。");else{n.length>1?a.push(`车行道被分成 ${n.length} 段，其中 ${n.length-1} 段与主网断开（图中红色）。`):n.length===1&&a.push("车行道全部连通。"),i.length>2?a.push(`步行道被切成 ${i.length} 段，步行体验会中断。`):i.length===2?a.push("步行道分为 2 段，建议把它们接成网络。"):i.length===1&&a.push("步行道连续成网。");const o=[],r=e.road.reach;r.residential||o.push("住宅"),r.commercial||o.push("商业"),r.education||o.push("教育"),!r.plaza&&e.plazaCells>0&&o.push("广场"),o.length?a.push(`未接上路网的节点：${o.join("、")}（距道路超过 3 格）。`):e.buildings.length&&a.push("主要节点都已接上路网。")}return{title:"道路连通分析",summary:`车行道 ${e.roadCells} 格 / ${n.length} 段 · 步行道 ${e.walkCells} 格 / ${i.length} 段`,legend:[{color:"#5fa87a",label:"车行主网",value:n[0]?`${n[0].size} 格`:"0"},{color:"#6fb0d8",label:"步行主网",value:i[0]?`${i[0].size} 格`:"0"},{color:"#e2604f",label:"断开路段",value:`${Math.max(0,n.length-1)+Math.max(0,i.length-1)} 段`}],findings:a,note:"教学模拟：连通性基于网格四邻接判断，不考虑真实交通流量与信号控制。"}}_report_openspace(){const t=this.game.landscapeSystem,e=this.game.grid.size,n=e*e,i=t.tagCells("plaza").size,a=t.tagCells("green").size,o=t.tagCells("water").size,r=i+a+o,l=[];return r?(l.push(`开放空间合计 ${r} 格（约 ${r*9} ㎡），占场地 ${(r/n*100).toFixed(1)}%。`),a===0&&l.push("没有绿地，只有硬质铺装，夏季会明显更热。"),i===0&&l.push("没有广场，缺少承载公共活动的场所。"),r/n<.12?l.push("开放空间占比低于 12%，街区偏硬，建议增加绿地或广场。"):r/n>.55?l.push("开放空间占比高于 55%，街区可能过于松散。"):l.push("开放空间占比处于比较舒适的区间。")):l.push("场地内没有广场、绿地或水体，暂无法计算开放空间。"),{title:"开放空间统计",summary:`合计 ${r} 格 · 约 ${r*9} ㎡ · 占比 ${(r/n*100).toFixed(1)}%`,legend:[{color:"#e9c987",label:"广场铺装",value:`${i} 格 · ${i*9} ㎡`},{color:"#86c97a",label:"绿地",value:`${a} 格 · ${a*9} ㎡`},{color:"#7cc0dc",label:"水体",value:`${o} 格 · ${o*9} ㎡`}],findings:l,note:"面积按「1 格 ≈ 3×3 米」估算，仅用于教学比较。"}}}const Ns=3,Xn=9;class Fg{constructor(t){this.game=t}metrics(){return this.game.scoreSystem.metrics()}compute(){const t=this.game,e=this.metrics(),n=t.grid.size,i=n*n*Xn,a=t.roadSystem,o=a.stats(),r={};Ni.forEach(G=>r[G.id]=0);let l=0;for(const G of e.buildings)r[fr(G.h).id]+=1,l+=Math.max(1,Math.round(G.h/3));const c=e.buildingFootprint*Xn,d=i?c/i:0,h=c?e.buildingFootprint*Xn*(l/Math.max(1,e.buildings.length))/i:0,p={},m={};for(const G of t.buildingSystem.items){const v=t.buildingSystem.def(G);if(!v)continue;const A=t.grid.rectOf(G);m[v.category]=(m[v.category]||0)+1,p[v.category]=(p[v.category]||0)+A.w*A.d*Xn}const g=e.plazaCells*Xn,_=e.greenCells*Xn,f=e.waterCells*Xn,u=g+_+f,y=i?u/i:0,x=a.connectivity("road"),M=a.connectivity("walk"),L=t.projectManager,T=L!=null&&L.active?L.statusCounts():null,w=[{title:"建筑",rows:[{label:"建筑数量",value:e.buildings.length,unit:"栋",note:"实测"},{label:"建筑基底面积",value:c,unit:"㎡",note:"估算（格数×9）"},{label:"最高 / 最低",value:`${e.heights.max} / ${e.heights.min}`,unit:"m",note:"实测"},{label:"平均高度",value:+e.heights.avg.toFixed(1),unit:"m",note:"实测"},{label:"建筑密度",value:+(d*100).toFixed(1),unit:"%",note:"基底面积 ÷ 场地面积"},{label:"容积率",value:+h.toFixed(2),unit:"",note:"估算：按层高 3m 折算"}]},{title:"高度分布",rows:Ni.map(G=>({label:G.name,value:r[G.id],unit:"栋",note:"实测",color:G.color}))},{title:"功能构成",rows:["residential","commercial","public","education","culture"].map(G=>({label:{residential:"居住",commercial:"商业",public:"公共服务",education:"教育",culture:"文化"}[G],value:m[G]||0,unit:"个",sub:`${p[G]||0} ㎡`,note:"面积为估算"}))},{title:"开放空间",rows:[{label:"广场铺装",value:g,unit:"㎡",note:"估算"},{label:"绿地",value:_,unit:"㎡",note:"估算"},{label:"水体",value:f,unit:"㎡",note:"估算"},{label:"开放空间占比",value:+(y*100).toFixed(1),unit:"%",note:"开放空间 ÷ 场地面积"}]},{title:"道路与步行",rows:[{label:"车行道长度",value:o.lengths.road||x.total*Ns,unit:"m",note:"按中心线计算"},{label:"步行道长度",value:o.lengths.walk||M.total*Ns,unit:"m",note:"按中心线计算"},{label:"车行道连通",value:`${x.components.length} 段`,unit:"",note:"网格四邻接判断"},{label:"步行道连通",value:`${M.components.length} 段`,unit:"",note:"网格四邻接判断"},{label:"关键节点可达",value:`${e.road.reachCount} / 4`,unit:"类",note:"住宅/商业/教育/广场距路 ≤3 格"}]},{title:"公共服务",rows:[{label:"公共服务设施",value:e.counts.public,unit:"处",note:"实测"},{label:"可达比例",value:Math.round(e.publicAccessRatio*100),unit:"%",note:"3 格内接上路网的比例"}]}];T&&w.push({title:"更新状态",rows:[{label:"保留",value:T.keep,unit:"个",note:"现状对象原样保留"},{label:"改造",value:T.renovate,unit:"个",note:"现状对象调整体量/功能"},{label:"拆除",value:T.demolish,unit:"个",note:"现状对象已移除"},{label:"新建",value:T.new,unit:"个",note:"方案新增对象"}]});const U={buildings:e.buildings.length,footprintArea:c,density:+(d*100).toFixed(1),far:+h.toFixed(2),maxHeight:e.heights.max,avgHeight:+e.heights.avg.toFixed(1),heightDist:r,funcCount:m,funcArea:p,plazaArea:g,greenArea:_,waterArea:f,openArea:u,openRatio:+(y*100).toFixed(1),roadLength:o.lengths.road||x.total*Ns,walkLength:o.lengths.walk||M.total*Ns,roadSegments:x.components.length,walkSegments:M.components.length,reach:e.road.reachCount,publicCount:e.counts.public,siteArea:i,status:T};return{groups:w,raw:U,siteArea:i,size:n}}summary(){return this.compute().raw}compare(t,e){const n=[["建筑数量","buildings","栋"],["建筑基底面积","footprintArea","㎡"],["建筑密度","density","%"],["最高高度","maxHeight","m"],["开放空间面积","openArea","㎡"],["开放空间占比","openRatio","%"],["车行道长度","roadLength","m"],["步行道长度","walkLength","m"],["公共服务设施","publicCount","处"],["节点可达","reach","类"]];t.status&&e.status&&n.push(["保留","status.keep","个"],["改造","status.renovate","个"],["拆除","status.demolish","个"],["新建","status.new","个"]);const i=(a,o)=>o.split(".").reduce((r,l)=>r==null?r:r[l],a);return n.map(([a,o,r])=>{const l=i(t,o)??0,c=i(e,o)??0;return{label:a,unit:r,a:l,b:c,diff:+(c-l).toFixed(2)}})}}const jt=(s,t,e,n,i={})=>({id:s,defId:t,i:e,j:n,...i}),qn=(s,t,e,n)=>({id:s,kind:t,width:e,points:n.map(([i,a])=>({i,j:a}))}),_c=[{id:"A",name:"老旧居住街区",en:"OLD NEIGHBOURHOOD",theme:"存量住区的公共空间补短板",gridSize:26,maxHeight:60,preset:{radius:60,theta:.75,phi:.88},background:"这是一片建于上世纪八九十年代的居住街区：六层左右的板式住宅成排布置，宅间空地被零散停车占据，街区内没有成规模的公共活动空间，也缺少社区服务设施。街区东侧有一块长期闲置的空地。",goals:["改善公共空间：让居民有地方坐下来、聚起来","补充社区服务：至少配置一处社区级公共服务设施","优化慢行联系：把宅间、广场与东侧空地连成步行网络","保留现状住宅：尽量少拆，优先利用闲置地"],constraints:["东南角的历史建筑受保护，不得拆除，周边 1 格范围内不得新建","东侧 2 列是市政管线走廊，不得建设","场地限高 60 米"],zones:[{label:"现状居住区（保留为主）",x:0,z:0,w:16,d:13,color:"#8fb6d9"},{label:"闲置空地（可开发）",x:19,z:0,w:7,d:26,color:"#e0a45f"}],restricted:[{label:"历史建筑保护范围",x:1,z:19,w:7,d:5,note:"历史建筑本体及周边 1 格不得新建或拆除"},{label:"市政管线走廊",x:24,z:0,w:2,d:26,note:"地下管线走廊，不得建设"}],baseline:{items:[jt("a_b1","res_slab",2,2,{w:6,d:2,h:10}),jt("a_b2","res_slab",2,6,{w:6,d:2,h:10}),jt("a_b3","res_slab",2,10,{w:6,d:2,h:9}),jt("a_b4","res_court",2,15,{w:4,d:4,h:8}),jt("a_b5","res_slab",10,2,{w:5,d:2,h:11}),jt("a_b6","res_slab",10,6,{w:5,d:2,h:9}),jt("a_b7","res_slab",10,10,{w:5,d:2,h:9}),jt("a_p1","fac_parking",10,15,{w:3,d:2}),jt("a_p2","fac_parking",13,15,{w:2,d:2}),jt("a_h1","com_podium",2,20,{w:5,d:3,h:6,locked:!0}),jt("a_t1","nat_tree",9,4),jt("a_t2","nat_tree",9,8),jt("a_t3","nat_tree",9,12),jt("a_t4","nat_tree",8,17),jt("a_t5","nat_tree",15,19),jt("a_t6","nat_tree",21,6),jt("a_t7","nat_tree",21,16)],paths:[qn("a_r1","road",9,[[17,0],[17,25]]),qn("a_r2","walk",3,[[0,13],[16,13]])]},problems:[{id:"space",title:"公共开放空间缺失",desc:"街区里没有任何广场，宅间空地被停车占据，居民没有可停留的场所。",check:s=>s.plazaCells>=20,advice:"在闲置空地或宅间布置广场铺装，并配上长椅、树木。"},{id:"green",title:"绿地严重不足",desc:"现状只有零星乔木，没有成片绿地，夏季热岛明显。",check:s=>s.greenRatio>=.12,advice:"补种草坪与树阵，把绿地率提高到 12% 以上。"},{id:"service",title:"缺少社区服务设施",desc:"街区内没有社区中心、诊所等公共服务设施。",check:s=>s.counts.public>=1,advice:"布置至少一处公共服务建筑（社区中心 / 诊所）。"},{id:"walk",title:"慢行联系薄弱",desc:"只有一条东西向步行道，宅间与东侧空地之间没有联系。",check:s=>s.walkCells>=24,advice:"增加步行道，把住宅、广场与东侧空地串联起来。"},{id:"idle",title:"东侧空地闲置",desc:"东侧约 7 列用地长期空置，没有承载任何功能。",check:(s,t)=>t.countIn({x:19,z:0,w:5,d:26},"building")>=2,advice:"在东侧空地布置建筑或公共空间，让它承担功能。"}],acceptance:[{id:"plaza",label:"广场面积 ≥ 30 格",check:s=>s.plazaCells>=30,why:"公共空间仍偏少。"},{id:"green",label:"绿地率 ≥ 12%",check:s=>s.greenRatio>=.12,why:"绿地率不足。"},{id:"pub",label:"公共服务设施 ≥ 1 处",check:s=>s.counts.public>=1,why:"缺少公共服务设施。"},{id:"walk",label:"步行道 ≥ 24 格且连通",check:s=>s.walkCells>=24&&s.road.walkComponents<=2,why:"慢行系统仍不完善。"},{id:"keep",label:"现状住宅保留率 ≥ 60%",check:(s,t)=>t.keepRatio>=.6,why:"拆除过多，存量利用不足。"}],knowledge:["update","public","walk"]},{id:"B",name:"校园周边街区",en:"CAMPUS EDGE",theme:"校城边界的步行与活力",gridSize:26,maxHeight:60,preset:{radius:60,theta:.6,phi:.88},background:"场地北侧是一所中学的校区，南侧是沿街商业。上下学时段人流集中，但现状只有一段单侧步行道，学生与商业街之间被车行道隔开，缺少安全的过街与活动节点。",goals:["优化步行环境：让校区与商业街之间有连续、安全的步行联系","完善公共服务：补充服务学生与居民的公共设施","改善校园与街区联系：在边界处设置活动节点与绿化缓冲","保持沿街商业活力，不影响校区安静"],constraints:["校园核心区为保留范围，不得新建或拆除","场地限高 60 米；紧邻校区的建筑宜低层"],zones:[{label:"校园（保留）",x:2,z:2,w:8,d:11,color:"#8fc7a8"},{label:"沿街商业界面",x:0,z:16,w:19,d:6,color:"#e0a45f"},{label:"可改造地块",x:12,z:2,w:7,d:11,color:"#b6a7c9"}],restricted:[{label:"校园核心区",x:2,z:2,w:8,d:11,note:"现状校园范围，保留为主"}],baseline:{items:[jt("b_s1","edu_school",3,3,{w:6,d:4,h:12,locked:!0}),jt("b_s2","edu_campus",3,8,{w:5,d:5,h:10,locked:!0}),jt("b_c1","com_podium",3,17,{w:5,d:3,h:7}),jt("b_c2","com_mall",10,17,{w:4,d:4,h:11}),jt("b_p1","fac_plaza",15,17,{w:3,d:3}),jt("b_t1","nat_tree",9,4),jt("b_t2","nat_tree",11,9),jt("b_t3","nat_tree",16,4),jt("b_t4","nat_tree",18,10),jt("b_t5","nat_tree",22,4)],paths:[qn("b_r1","road",9,[[0,14],[25,14]]),qn("b_r2","road",6,[[20,0],[20,25]]),qn("b_r3","walk",3,[[0,16],[19,16]])]},problems:[{id:"walklink",title:"步行联系被车行道切断",desc:"现状步行道只沿南侧布置，校区与商业街之间没有连续步行路径。",check:s=>s.walkCells>=20&&s.road.walkComponents<=2,advice:"增加跨街步行道，把校区出入口与商业街、广场连起来。"},{id:"node",title:"缺少公共活动节点",desc:"只有一块 9 格的小铺装，容纳不下上下学时段的人流。",check:s=>s.plazaCells>=25,advice:"在校区出入口附近布置更大的广场，并配置座椅、绿化。"},{id:"service",title:"沿街缺少公共服务",desc:"商业街只有零售，没有面向学生和居民的服务设施。",check:s=>s.counts.public>=1,advice:"补充社区中心或诊所等公共服务设施。"},{id:"buffer",title:"绿化缓冲不足",desc:"校区与道路、商业之间缺少绿化隔离。",check:s=>s.greenRatio>=.1,advice:"在校区边界与道路之间增加草坪与乔木。"}],acceptance:[{id:"walk",label:"步行道 ≥ 20 格且连通",check:s=>s.walkCells>=20&&s.road.walkComponents<=2,why:"步行系统仍不连续。"},{id:"plaza",label:"广场 ≥ 25 格且与步行道相接",check:s=>s.plazaCells>=25&&s.plaza.walkAdjacent,why:"活动节点不足或未接入步行网络。"},{id:"pub",label:"公共服务设施 ≥ 1 处",check:s=>s.counts.public>=1,why:"缺少公共服务设施。"},{id:"green",label:"绿地率 ≥ 10%",check:s=>s.greenRatio>=.1,why:"绿化缓冲不足。"},{id:"new",label:"新建对象 ≥ 3 个",check:(s,t)=>t.newCount>=3,why:"方案改动过少。"}],knowledge:["walk","street","mix"]},{id:"C",name:"滨水公共空间",en:"WATERFRONT",theme:"把岸线还给日常活动",gridSize:28,maxHeight:45,preset:{radius:64,theta:.95,phi:.86},background:"场地西侧是一条河道，东侧是城市道路。现状岸线被一条车行道与少量旧仓库占据，滨水一带只有零星座椅，没有连续的步道，也没有可供活动的场地。",goals:["建立连续滨水步道，让市民可以沿河行走","设置活动节点：广场、绿地与服务设施","组织绿地与公共服务，形成有吸引力的岸线","处理好场地与水体的空间关系（亲水、可达）"],constraints:["河道及蓝线范围不得建设","旧仓库可保留改造，也可拆除后重建","场地限高 45 米"],zones:[{label:"滨水带（步道与节点）",x:3,z:0,w:2,d:28,color:"#8fc9dd"},{label:"可更新地块",x:8,z:0,w:12,d:16,color:"#e0a45f"}],restricted:[{label:"河道蓝线",x:0,z:0,w:3,d:28,note:"河道及蓝线范围不得建设"}],baseline:{items:[jt("c_w1","nat_water",0,0,{w:3,d:9,locked:!0}),jt("c_w2","nat_water",0,9,{w:3,d:9,locked:!0}),jt("c_w3","nat_water",0,18,{w:3,d:9,locked:!0}),jt("c_w4","nat_water",0,27,{w:3,d:1,locked:!0}),jt("c_k1","com_podium",9,3,{w:5,d:3,h:6}),jt("c_k2","com_podium",9,8,{w:5,d:3,h:5}),jt("c_p1","fac_parking",9,12,{w:3,d:2}),jt("c_b1","fac_bench",3,4),jt("c_b2","fac_bench",3,12),jt("c_l1","fac_lamp",3,20),jt("c_t1","nat_tree",16,4),jt("c_t2","nat_tree",16,10)],paths:[qn("c_r1","road",6,[[5,0],[5,27]]),qn("c_r2","road",9,[[3,18],[27,18]])]},problems:[{id:"trail",title:"滨水步道不连续",desc:"岸线只有两处座椅，没有贯通的步行道。",check:s=>s.waterWalk>=20,advice:"沿河布置连续的步行道（紧邻水体的步行道 ≥ 20 格）。"},{id:"node",title:"缺少活动节点",desc:"没有可供停留与活动的广场。",check:s=>s.plazaCells>=25,advice:"在滨水带或可更新地块布置广场，并配置喷泉、座椅。"},{id:"green",title:"绿地不足",desc:"场地以硬质与空地为主，缺少成片绿地。",check:s=>s.greenRatio>=.12,advice:"增加草坪与乔木，把绿地率提高到 12% 以上。"},{id:"service",title:"公共服务缺失",desc:"岸线没有服务设施，市民停留时间短。",check:s=>s.counts.public>=1,advice:"补充社区中心等公共服务设施。"}],acceptance:[{id:"trail",label:"滨水步行道 ≥ 20 格",check:s=>s.waterWalk>=20,why:"滨水步道仍不连续。"},{id:"plaza",label:"广场 ≥ 25 格且与步行道相接",check:s=>s.plazaCells>=25&&s.plaza.walkAdjacent,why:"活动节点不足或未接入步道。"},{id:"green",label:"绿地率 ≥ 12%",check:s=>s.greenRatio>=.12,why:"绿地不足。"},{id:"pub",label:"公共服务设施 ≥ 1 处",check:s=>s.counts.public>=1,why:"缺少服务设施。"},{id:"new",label:"新建或改造对象 ≥ 4 个",check:(s,t)=>t.newCount+t.renovateCount>=4,why:"方案改动过少。"}],knowledge:["water","public","update"]}],vc={update:{title:"城市更新与存量空间利用",text:"城市更新不是推倒重来，而是先看现状有什么、能保留什么。优先利用闲置地与可改造建筑，把钱花在公共空间和慢行系统这些「看不见但人人用得上」的地方。"},public:{title:"公共空间与日常活动",text:"公共空间的价值不在面积大小，而在「有没有人愿意停留」。边界、座椅、树荫、看得见的服务设施，这四样东西决定了空间是「路过」还是「生活」。"},mix:{title:"功能混合与邻里关系",text:"混合不是把什么放在一起，而是让不同人群在一天的不同时段使用同一片地方。底商+住宅、社区中心+广场，都是让街区保持全天候活力的做法。"},walk:{title:"慢行系统与步行可达性",text:"步行可达性看两件事：路径连不连续、目的地远不远。断开的步道等于没有步道；把广场、设施、入口串成网，比加宽一条路更有用。"},street:{title:"街道界面与空间尺度",text:"街道界面是建筑朝街的那一面。连续、有出入口的界面让人愿意走；大段实墙与停车场会让人加快脚步离开。尺度上，人行道宽度与沿街建筑高度共同决定街道的亲切程度。"},water:{title:"滨水空间与公共性",text:"水岸是稀缺资源，核心问题是「谁用、怎么到」。连续步道保证可达，节点与设施提供停留，绿化缓冲处理与道路的关系——三者齐备，岸线才真正具有公共性。"},protect:{title:"现状保护与渐进式改造",text:"保护不等于原样不动。可以保留结构、改造功能、打开底层；也可以局部加建。渐进式改造的好处是风险小、可以边用边改。"}};function zg(s){return _c.find(t=>t.id===s)||null}const pr=[{id:"survey",name:"现状调查",desc:"只读底图，切换分析图层了解场地"},{id:"diagnosis",name:"问题诊断",desc:"对照现状数据确认问题清单"},{id:"design",name:"方案设计",desc:"在方案图层中编辑：保留 / 改造 / 拆除 / 新建"},{id:"metrics",name:"指标检查",desc:"核对方案指标与验收条件"},{id:"showcase",name:"成果展示",desc:"展厅、漫游与成果报告"}];class Bg{constructor(t){this.game=t,this.active=null,this.phase="survey",this.baseline=null,this.showBaseline=!1,this.editingLocked=!0,this.state={},this.baselineGroup=new gt,this.baselineGroup.name="baseline",this.baselineGroup.visible=!1,this.game.sceneManager.worldGroup.add(this.baselineGroup),this.restrictGroup=new gt,this.restrictGroup.name="restricted",this.game.sceneManager.helperGroup.add(this.restrictGroup)}get phases(){return pr}get isProject(){return!!this.active}start(t){const e=zg(t);return e?(this.active=e,this.phase="survey",this.state=this.game.saveSystem.getProjectState(e.id)||{},this.baseline=this._buildBaselineWorld(e),this.renderRestricted(),this.renderBaseline(),this.baselineGroup.visible=!0,this.showBaseline=!0,this.editingLocked=!0,e):null}stop(){this.active=null,this.baseline=null,this.baselineGroup.clear(),this.baselineGroup.visible=!1,this.restrictGroup.clear(),this.showBaseline=!1,this.editingLocked=!1}_buildBaselineWorld(t){const e=new Zi(t.gridSize),n=(t.baseline.items||[]).map(i=>{const a=i.w,o=i.d,r=e.center(i.i+a/2-.5,i.j+o/2-.5);return{id:i.id,baseId:i.id,defId:i.defId,x:r.x,z:r.z,w:a,d:o,h:i.h,rot:i.rot||0,color:i.color,free:!1,status:"keep",locked:!!i.locked}});return{size:t.gridSize,items:n,roads:[],paths:(t.baseline.paths||[]).map(i=>({...i,points:i.points.map(a=>({...a}))}))}}setPhase(t){var n,i;if(!this.active||!pr.some(a=>a.id===t))return;this.phase=t;const e=t==="survey"||t==="diagnosis";this.editingLocked=e,this.showBaseline=e,this.baselineGroup.visible=e,this.game.buildingSystem.group.visible=!e,this.game.roadSystem.group.visible=!e,(i=(n=this.game.interaction)==null?void 0:n.reset)==null||i.call(n),this.game.setTool("select"),this.game.select(null),this.game.saveSystem.setProjectState(this.active.id,{phase:t}),this.game.emitChange("phase")}toggleBaseline(t){this.showBaseline=t??!this.showBaseline,this.baselineGroup.visible=this.showBaseline}renderBaseline(){if(this.baselineGroup.clear(),!this.baseline)return;const t=this.game.grid,e=this.game.buildingSystem;for(const i of this.baseline.items){const a=e.def(i);if(!a)continue;const o=hr(a,{w:i.w,d:i.d,h:i.h,color:i.color}),r=new gt;r.add(o),r.position.set(i.x,0,i.z),r.rotation.y=i.rot*Math.PI/180,r.traverse(l=>{if(l.isMesh&&l.material&&l.material.color){const c=l.material.clone();c.color.lerp(new kt("#b9b2a6"),.35),l.material=c}}),this.baselineGroup.add(r)}const n=this.game.roadSystem;for(const i of this.baseline.paths){const a=n.rasterize(i.points,i.width);for(const o of a){const[r,l]=o.split(",").map(Number);if(!t.inside(r,l))continue;const c=t.center(r,l),d=new Ft(new ge(1,1),new an({color:i.kind==="walk"?13616560:9146517,roughness:.95}));d.rotation.x=-Math.PI/2,d.position.set(c.x,i.kind==="walk"?.035:.045,c.z),d.receiveShadow=!0,this.baselineGroup.add(d)}}}renderRestricted(){this.restrictGroup.clear();const t=this.active;if(!t)return;const e=this.game.grid.size;for(const n of t.restricted||[]){const i=new Ft(new ge(n.w,n.d),new Le({color:14245964,transparent:!0,opacity:.16,depthWrite:!1}));i.rotation.x=-Math.PI/2,i.position.set(n.x+n.w/2-e/2,.02,n.z+n.d/2-e/2),this.restrictGroup.add(i);const a=new Fs(new cc(new ge(n.w,n.d)),new dc({color:13194560,dashSize:.5,gapSize:.35}));a.computeLineDistances(),a.rotation.x=-Math.PI/2,a.position.copy(i.position).setY(.03),this.restrictGroup.add(a);const o=this.game.sceneManager.makeLabel(`⛔ ${n.label}`,"#b8503c",!0);o.position.set(i.position.x,1.2,i.position.z),o.scale.multiplyScalar(.8),this.restrictGroup.add(o)}}restrictedAt(t,e){const n=this.active;if(!n)return null;for(const i of n.restricted||[])if(t>=i.x&&t<i.x+i.w&&e>=i.z&&e<i.z+i.d)return i;return null}isRestrictedCell(t,e){return!!this.restrictedAt(t,e)}setItemStatus(t,e){const n=this.game.buildingSystem.byId(t);return!n||!["keep","renovate","new"].includes(e)?!1:(n.baseId||(e="new"),n.status=e,this.game.emitChange("status"),!0)}toggleLock(t){const e=this.game.buildingSystem.byId(t);return e?(e.locked=!e.locked,this.game.emitChange("lock"),e.locked):!1}statusCounts(){var l;const t=this.game.buildingSystem,e=new Set((((l=this.baseline)==null?void 0:l.items)||[]).map(c=>c.baseId||c.id)),n=new Set(t.items.map(c=>c.baseId||c.id));let i=0,a=0,o=0;for(const c of t.items)c.baseId?c.status==="renovate"?a+=1:i+=1:o+=1;let r=0;for(const c of e)n.has(c)||(r+=1);return{keep:i,renovate:a,demolish:r,new:o,baseTotal:e.size}}ctx(t){var r;const e=this.game.buildingSystem,n=this.game.grid,i=this.statusCounts(),a=(((r=this.baseline)==null?void 0:r.items)||[]).filter(l=>{const c=e.def(l);return c&&c.kind==="building"}),o=a.filter(l=>e.items.some(c=>c.baseId===l.baseId));return{countIn:(l,c="any")=>{let d=0;for(const h of e.items){const p=e.def(h);if(!p||c==="building"&&p.kind!=="building")continue;const m=n.rectOf(h);m.i0<l.x+l.w&&m.i0+m.w>l.x&&m.j0<l.z+l.d&&m.j0+m.d>l.z&&(d+=1)}return d},keepRatio:a.length?o.length/a.length:1,newCount:i.new,renovateCount:i.renovate,demolishCount:i.demolish,status:i}}problems(t){const e=this.active;if(!e)return[];const n=this.ctx(t);return(e.problems||[]).map(i=>{let a=!1;try{a=!!i.check(t,n)}catch(o){console.warn("[project] problem check failed",i.id,o)}return{...i,resolved:a}})}acceptance(t){const e=this.active;if(!e)return[];const n=this.ctx(t);return(e.acceptance||[]).map(i=>{let a=!1;try{a=!!i.check(t,n)}catch(o){console.warn("[project] acceptance check failed",i.id,o)}return{...i,done:a}})}knowledgeCards(){const t=this.active;return t?(t.knowledge||[]).map(e=>({id:e,...vc[e]})):[]}setNote(t){this.active&&(this.state.note=t,this.game.saveSystem.setProjectState(this.active.id,{note:t}))}setTitle(t){this.active&&(this.state.title=t,this.game.saveSystem.setProjectState(this.active.id,{title:t}))}}const xl=8;class Gg{constructor(t){this.game=t}get projectId(){var t,e;return((e=(t=this.game.projectManager)==null?void 0:t.active)==null?void 0:e.id)||null}list(){const t=this.projectId;return t?this.game.saveSystem.getVersions(t).sort((e,n)=>e.at-n.at):[]}save(t,e=""){const n=this.projectId;if(!n)return null;const i=this.game.saveSystem.getVersions(n),a={id:`v_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,6)}`,name:t||`方案 ${String.fromCharCode(65+i.length)}`,note:e,at:Date.now(),world:this.game.serializeState(),summary:this.game.metricsSystem.summary(),thumb:this.game.captureThumb()};return i.push(a),i.length>xl&&i.splice(0,i.length-xl),this.game.saveSystem.setVersions(n,i)?a:(this.game.hud.toast("保存失败：本地存储空间不足","warn"),null)}load(t){const e=this.list().find(n=>n.id===t);return e?(this.game.loadState(e.world),this.game.commit(),this.game.hud.toast(`已切换到「${e.name}」`),!0):!1}remove(t){const e=this.projectId;if(!e)return!1;const n=this.game.saveSystem.getVersions(e).filter(i=>i.id!==t);return this.game.saveSystem.setVersions(e,n),!0}rename(t,e,n){const i=this.projectId;if(!i)return!1;const a=this.game.saveSystem.getVersions(i),o=a.find(r=>r.id===t);return o?(e&&(o.name=e),n!==void 0&&(o.note=n),this.game.saveSystem.setVersions(i,a),!0):!1}compare(t,e){const n=this.list(),i=n.find(o=>o.id===t),a=n.find(o=>o.id===e);return!i||!a?null:{a:i,b:a,rows:this.game.metricsSystem.compare(i.summary||{},a.summary||{})}}}class Hg{constructor(t){this.game=t,this.kind="road",this.width=6,this.points=[],this.active=!1,this.preview=new gt,this.preview.name="road-path-preview",this.game.sceneManager.helperGroup.add(this.preview),this._geo=new ge(1,1),this._matRoad=new Le({color:5593952,transparent:!0,opacity:.6,depthWrite:!1}),this._matWalk=new Le({color:14734781,transparent:!0,opacity:.7,depthWrite:!1}),this._matPoint=new Le({color:16747076}),this._pointGeo=new na(.26,10,8)}get roadSystem(){return this.game.roadSystem}start(t="road",e){this.kind=t==="walk"?"walk":"road",this.width=e||(this.kind==="walk"?3:6),this.points=[],this.active=!0,this.clearPreview()}addPoint(t,e){const n=this.points[this.points.length-1];return n&&n.i===t&&n.j===e||!this.game.grid.inside(t,e)?!1:(this.points.push({i:t,j:e}),!0)}popPoint(){this.points.pop()}finish(){if(!this.active)return null;if(this.active=!1,this.clearPreview(),this.points.length<2)return this.points=[],null;const t=this.roadSystem.addPath(this.kind,this.width,this.points);return this.points=[],t}cancel(){this.active=!1,this.points=[],this.clearPreview()}clearPreview(){this.preview.clear()}drawPreview(t){if(this.clearPreview(),!this.active)return;const e=this.game.grid,n=[...this.points];if(t&&n.push(t),!n.length)return;const i=this.kind==="walk"?this._matWalk:this._matRoad,a=Math.max(1,Math.round(this.width/3));for(let o=0;o<n.length-1;o++){const r=e.center(n[o].i,n[o].j),l=e.center(n[o+1].i,n[o+1].j),c=Math.hypot(l.x-r.x,l.z-r.z)+a,d=new Ft(this._geo,i);d.scale.set(c,a,1),d.rotation.x=-Math.PI/2,d.rotation.z=-Math.atan2(l.z-r.z,l.x-r.x),d.position.set((r.x+l.x)/2,.14,(r.z+l.z)/2),this.preview.add(d)}for(const o of this.points){const r=e.center(o.i,o.j),l=new Ft(this._pointGeo,this._matPoint);l.position.set(r.x,.5,r.z),this.preview.add(l)}}previewLength(t){const e=t?[...this.points,t]:this.points;let n=0;for(let i=0;i<e.length-1;i++)n+=Math.hypot(e[i+1].i-e[i].i,e[i+1].j-e[i].j);return+(n*3).toFixed(1)}moveControlPoint(t,e,n,i){const a=this.roadSystem.getPath(t);if(!a||!this.game.grid.inside(n,i))return!1;const o=a.points.map(r=>({...r}));return o[e]?(o[e]={i:Math.round(n),j:Math.round(i)},this.roadSystem.updatePath(t,{points:o}),!0):!1}}const bl=1.7,yl=7.5,Ml=1.9,Ya={day:{name:"白天",sky:16118248,hemi:.9,key:2,keyColor:16774370,fill:.35,exposure:1.12},dusk:{name:"黄昏",sky:15980994,hemi:.62,key:1.5,keyColor:16762778,fill:.28,exposure:1.05},night:{name:"夜间",sky:1910579,hemi:.34,key:.55,keyColor:10336488,fill:.12,exposure:1}};class Vg{constructor(t){this.game=t,this.active=!1,this.preset="day",this.camera=new Ge(68,window.innerWidth/window.innerHeight,.1,400),this.yaw=.6,this.pitch=-.06,this.keys=new Set,this.prev=null,this.onExit=null,this._locked=!1,this._onKeyDown=e=>{this.active&&(this.keys.add(e.code),["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(e.code)&&e.preventDefault())},this._onKeyUp=e=>this.keys.delete(e.code),this._onMouseMove=e=>{!this.active||!this._locked||(this.yaw-=e.movementX*.0024,this.pitch=Math.max(-.9,Math.min(.6,this.pitch-e.movementY*.002)))},this._onPointerLockChange=()=>{this._locked=document.pointerLockElement===this.game.sceneManager.canvas},this._onResize=()=>{this.camera.aspect=window.innerWidth/window.innerHeight,this.camera.updateProjectionMatrix()},window.addEventListener("keydown",this._onKeyDown),window.addEventListener("keyup",this._onKeyUp),window.addEventListener("mousemove",this._onMouseMove),document.addEventListener("pointerlockchange",this._onPointerLockChange),window.addEventListener("resize",this._onResize)}enter(){var m;if(this.active)return;const t=this.game.sceneManager;this.prev={camera:t.activeCamera,pos:t.activeCamera.position.clone(),target:t.controls.target.clone(),projection:t.activeCamera.isOrthographicCamera?"ortho":"persp"},this.active=!0,t.controls.enabled=!1,this.camera.aspect=window.innerWidth/window.innerHeight,this.camera.updateProjectionMatrix();const e=t.activeCamera.position,n=t.controls.target,i=new D(n.x-e.x,0,n.z-e.z).normalize();i.lengthSq()<.01&&i.set(0,0,-1),this.yaw=Math.atan2(-i.x,-i.z),this.pitch=-.05;const a=this.game.grid,o=this.game.buildingSystem,r=this.game.roadSystem,l=a.cellAt(n.x,n.z),c=(g,_)=>a.inside(g,_)&&!o.occupancy().has(`${g},${_}`);let d={i:l.i,j:l.j,score:-1,yaw:0};for(let g=-5;g<=5;g++)for(let _=-5;_<=5;_++){const f=l.i+g,u=l.j+_;if(!c(f,u))continue;let y=0;for(let L=-2;L<=2;L++)for(let T=-2;T<=2;T++)c(f+L,u+T)&&(y+=1);const x=r.has(f,u)?6:0,M=y+x-Math.max(Math.abs(g),Math.abs(_))*.5;if(M>d.score){let L=-1,T=0;for(let w=0;w<8;w++){const U=w*Math.PI/4,G=Math.sin(U),v=Math.cos(U);let A=0;for(let F=1;F<=8&&c(Math.round(f+G*F),Math.round(u+v*F));F++)A=F;A>L&&(L=A,T=U)}d={i:f,j:u,score:M,yaw:T}}}const h=a.center(d.i,d.j);this.yaw=d.yaw,this.camera.position.set(h.x,bl,h.z),this._applyLook(),t.setAnnotationsVisible(!1),t.helperGroup.visible=!1,t.activeCamera=this.camera,this.game.interaction.reset(),this.game.select(null),this.game.hud.el.hud.classList.add("walkthrough"),(m=document.getElementById("walk-ui"))==null||m.classList.remove("hidden"),this.setLighting(this.preset);const p=t.canvas;this._clickHandler=()=>{var g;this.active&&!this._locked&&((g=p.requestPointerLock)==null||g.call(p))},p.addEventListener("click",this._clickHandler),this.game.hud.toast("漫游：WASD / 方向键移动，鼠标转动视角，Esc 退出")}exit(){var e,n,i,a;if(!this.active)return;const t=this.game.sceneManager;this.active=!1,this.keys.clear(),document.pointerLockElement&&((e=document.exitPointerLock)==null||e.call(document)),this._clickHandler&&(t.canvas.removeEventListener("click",this._clickHandler),this._clickHandler=null),t.activeCamera=((n=this.prev)==null?void 0:n.camera)||t.persp,this.prev&&(t.activeCamera.position.copy(this.prev.pos),t.controls.target.copy(this.prev.target)),t.controls.enabled=!0,t.controls.update(),t.setAnnotationsVisible(!0),t.helperGroup.visible=!0,this.game.hud.el.hud.classList.remove("walkthrough"),(i=document.getElementById("walk-ui"))==null||i.classList.add("hidden"),this.setLighting("day"),(a=this.onExit)==null||a.call(this)}setLighting(t){const e=Ya[t]||Ya.day;this.preset=Ya[t]?t:"day";const n=this.game.sceneManager;n.scene.background=new kt(e.sky),n.scene.fog.color=new kt(e.sky),n.renderer.toneMappingExposure=e.exposure;const i=n.scene.children.filter(l=>l.isLight),a=i.find(l=>l.isHemisphereLight),o=n.keyLight,r=i.find(l=>l.isDirectionalLight&&l!==o);a&&(a.intensity=e.hemi),o&&(o.intensity=e.key,o.color.set(e.keyColor)),r&&(r.intensity=e.fill)}_applyLook(){this.camera.rotation.set(this.pitch,this.yaw,0,"YXZ")}_blocked(t,e){const n=this.game.grid,{i,j:a}=n.cellAt(t,e);return n.inside(i,a)?this.game.buildingSystem.occupancy().has(ue(i,a)):!0}update(t){if(!this.active)return;const e=this.keys;let n=0,i=0;if((e.has("KeyW")||e.has("ArrowUp"))&&(n+=1),(e.has("KeyS")||e.has("ArrowDown"))&&(n-=1),(e.has("KeyD")||e.has("ArrowRight"))&&(i+=1),(e.has("KeyA")||e.has("ArrowLeft"))&&(i-=1),e.has("KeyQ")&&(this.yaw+=Ml*t),e.has("KeyE")&&(this.yaw-=Ml*t),n||i){const a=Math.sin(this.yaw),o=Math.cos(this.yaw);let r=-a*n+o*i,l=-o*n-a*i;const c=Math.hypot(r,l)||1;r=r/c*yl*t,l=l/c*yl*t;const d=this.camera.position,h=d.x+r,p=d.z+l;this._blocked(h,d.z)||(d.x=h),this._blocked(d.x,p)||(d.z=p)}this.camera.position.y=bl,this._applyLook()}}const ve=s=>String(s??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]);class Wg{constructor(t){this.game=t}captureViews(){const t=this.game,e=t.sceneManager,n=e.activeCamera.position.constructor,i={pos:e.activeCamera.position.clone(),target:e.controls.target.clone(),camera:e.activeCamera},a=t.grid.size,o=[{label:"俯视",pos:new n(.6,a*2.3,.9),target:new n(0,0,0)},{label:"轴测",pos:new n(a*1.5,a*1.25,a*1.5),target:new n(0,a*.1,0)},{label:"人视",pos:new n(-a*.42,1.8,a*.42),target:new n(0,a*.16,0)}],r=[],l=e.activeCamera.isOrthographicCamera;l&&t.camera.toggleProjection();for(const c of o){e.activeCamera.position.copy(c.pos),e.controls.target.copy(c.target),e.controls.update(),e.render();const d=t.captureThumb(880,520);r.push({label:c.label,url:d})}return e.activeCamera.position.copy(i.pos),e.controls.target.copy(i.target),e.controls.update(),l&&t.camera.toggleProjection(),e.render(),r}buildHTML(){const t=this.game,e=t.projectManager,n=e==null?void 0:e.active,i=t.scoreSystem.metrics(),a=t.metricsSystem.compute(),o=(e==null?void 0:e.state)||{},r=o.title||(n==null?void 0:n.name)||t.level.name,l=o.note||"",c=this.captureViews(),d=n?e.problems(i):[],h=n?e.acceptance(i):[],p=a.groups.map(g=>`
        <h3>${ve(g.title)}</h3>
        <table>
          <thead><tr><th>指标</th><th>数值</th><th>单位</th><th>口径说明</th></tr></thead>
          <tbody>
            ${g.rows.map(_=>`<tr>
              <td>${ve(_.label)}</td>
              <td class="num">${ve(_.value)}${_.sub?` <span class="sub">${ve(_.sub)}</span>`:""}</td>
              <td>${ve(_.unit||"")}</td>
              <td class="note">${ve(_.note||"")}</td>
            </tr>`).join("")}
          </tbody>
        </table>`).join("");return`<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<title>${ve(r)} · 成果报告</title>
<style>
  :root { --ink:#2f2b26; --ink2:#6c6459; --line:rgba(47,43,38,.14); --accent:#c9713f; --paper:#fffdf8; }
  * { box-sizing:border-box; }
  body { margin:0; padding:32px; background:#f5f1e8; color:var(--ink);
         font-family:"PingFang SC","Microsoft YaHei",system-ui,sans-serif; font-size:13px; line-height:1.7; }
  .sheet { max-width:880px; margin:0 auto; background:var(--paper); padding:38px 42px 44px;
           border-radius:14px; box-shadow:0 10px 40px rgba(60,50,35,.12); }
  h1 { margin:0 0 6px; font-size:26px; letter-spacing:.04em; }
  h2 { margin:26px 0 8px; font-size:15px; letter-spacing:.1em; color:var(--accent); border-bottom:1px solid var(--line); padding-bottom:6px; }
  h3 { margin:16px 0 6px; font-size:13px; }
  .meta { color:var(--ink2); font-size:12px; margin-bottom:18px; }
  p { margin:0 0 8px; }
  ul { margin:0 0 8px; padding-left:18px; }
  li { margin-bottom:3px; }
  table { width:100%; border-collapse:collapse; margin-bottom:10px; }
  th, td { text-align:left; padding:6px 8px; border-bottom:1px solid var(--line); font-size:12px; }
  th { color:var(--ink2); font-weight:600; background:#faf6ec; }
  td.num { font-variant-numeric:tabular-nums; font-weight:600; }
  td.note, .sub { color:var(--ink2); font-weight:400; font-size:11px; }
  .shots { display:grid; grid-template-columns:1fr 1fr; gap:12px; margin:10px 0; }
  .shot { border:1px solid var(--line); border-radius:10px; overflow:hidden; background:#f1ecdf; }
  .shot img { display:block; width:100%; height:auto; }
  .shot span { display:block; padding:6px 10px; font-size:11px; color:var(--ink2); }
  .tag { display:inline-block; padding:1px 7px; border-radius:4px; font-size:11px; margin-left:6px; }
  .ok { background:rgba(127,155,106,.18); color:#5d7a49; }
  .no { background:rgba(207,95,76,.14); color:#b8503c; }
  .disclaimer { margin-top:22px; padding:10px 12px; background:#faf6ec; border-radius:8px; font-size:11px; color:var(--ink2); }
  .toolbar { max-width:880px; margin:0 auto 14px; display:flex; gap:8px; justify-content:flex-end; }
  .toolbar button { height:34px; padding:0 16px; border-radius:8px; border:1px solid var(--line);
                    background:#fff; cursor:pointer; font-size:13px; }
  .toolbar button.primary { background:var(--ink); color:#fff; border-color:var(--ink); }
  @media print {
    body { background:#fff; padding:0; }
    .sheet { box-shadow:none; border-radius:0; max-width:none; padding:0; }
    .toolbar { display:none; }
    .shots { grid-template-columns:1fr 1fr; }
  }
</style>
</head>
<body>
<div class="toolbar">
  <button onclick="window.close()">关闭</button>
  <button class="primary" onclick="window.print()">打印 / 另存为 PDF</button>
</div>
<div class="sheet">
  <h1>${ve(r)}</h1>
  <div class="meta">
    ${n?`${ve(n.name)} · ${ve(n.theme)} · `:`${ve(t.level.name)} · `}
    生成时间 ${new Date().toLocaleString("zh-CN")} · 场地 ${t.grid.size}×${t.grid.size} 格（约 ${a.siteArea} ㎡）
  </div>

  ${n?`<h2>场地背景</h2><p>${ve(n.background)}</p>`:""}
  ${n?`<h2>设计目标</h2><ul>${n.goals.map(g=>`<li>${ve(g)}</li>`).join("")}</ul>`:""}
  ${n?`<h2>现状问题与改善情况</h2>
    <ul>${d.map(g=>`<li><b>${ve(g.title)}</b>：${ve(g.desc)}<span class="tag ${g.resolved?"ok":"no"}">${g.resolved?"已改善":"待改善"}</span></li>`).join("")}</ul>`:""}
  ${n?`<h2>验收条件</h2>
    <ul>${h.map(g=>`<li>${ve(g.label)}<span class="tag ${g.done?"ok":"no"}">${g.done?"满足":"未满足"}</span></li>`).join("")}</ul>`:""}

  <h2>方案说明</h2>
  <p>${l?ve(l).replace(/\n/g,"<br>"):"（尚未填写方案说明，可在「成果展示」中补充）"}</p>

  <h2>方案视图</h2>
  <div class="shots">
    ${c.map(g=>`<figure class="shot" style="margin:0"><img src="${g.url}" alt="${ve(g.label)}"><span>${ve(g.label)}</span></figure>`).join("")}
  </div>

  <h2>关键指标</h2>
  ${p}

  <div class="disclaimer">
    说明：本报告由《方寸之间：城市营造师》自动生成，指标基于网格与几何简化计算（1 格 ≈ 3×3 米），
    属于教学模拟结果，不等同于正式规划成果或审批依据。场景数据为教学用虚构场地，不对应任何真实城市。
  </div>
</div>
</body>
</html>`}open(){const t=this.buildHTML(),e=window.open("","_blank");return e?(e.document.open(),e.document.write(t),e.document.close(),!0):(this.game.hud.toast("浏览器拦截了弹窗，请允许后重试","warn"),!1)}}const me={projects:"citymaker.projects.v1",current:"citymaker.current.v1",drafts:"citymaker.drafts.v1",progress:"citymaker.progress.v1",settings:"citymaker.settings.v1",projectState:"citymaker.projectstate.v1",versions:"citymaker.versions.v1",coach:"citymaker.coach.v1"},Ji=2;function Pn(s,t){try{const e=localStorage.getItem(s);if(!e)return t;const n=JSON.parse(e);return n??t}catch(e){return console.warn("[save] parse failed",s,e),t}}function en(s,t){try{return localStorage.setItem(s,JSON.stringify(t)),!0}catch(e){return console.warn("[save] write failed",s,e),!1}}const Te=(s,t)=>typeof s=="number"&&Number.isFinite(s)?s:t,on=(s,t)=>typeof s=="string"&&s?s:t;function jg(s,t=0){if(!s||typeof s!="object")return null;const e=on(s.defId,null);if(!e)return null;const n=Math.max(1,Math.min(12,Te(s.w,1))),i=Math.max(1,Math.min(12,Te(s.d,1))),a=[0,90,180,270].includes(Te(s.rot,0))?Te(s.rot,0):0;return{id:on(s.id,`it_mig_${t}_${Math.random().toString(36).slice(2,7)}`),defId:e,x:Te(s.x,0),z:Te(s.z,0),w:n,d:i,h:Math.max(.05,Math.min(120,Te(s.h,1))),rot:a,color:on(s.color,"#efe7d8"),free:!!s.free,status:["keep","renovate","new"].includes(s.status)?s.status:"new",locked:!!s.locked,baseId:on(s.baseId,null)}}function Qi(s,t=20){const e=s&&typeof s=="object"?s:{},n=Math.max(8,Math.min(40,Te(e.size,t))),i=Array.isArray(e.items)?e.items.map((r,l)=>jg(r,l)).filter(Boolean):[],a=Array.isArray(e.roads)?e.roads.filter(r=>r&&typeof r=="object").map(r=>({i:Math.round(Te(r.i,0)),j:Math.round(Te(r.j,0)),kind:r.kind==="walk"?"walk":"road",pathId:on(r.pathId,null)})).filter(r=>r.i>=0&&r.j>=0&&r.i<n&&r.j<n):[],o=Array.isArray(e.paths)?e.paths.filter(r=>r&&Array.isArray(r.points)&&r.points.length>=2).map((r,l)=>({id:on(r.id,`rd_${l}`),kind:r.kind==="walk"?"walk":"road",width:Math.max(3,Math.min(18,Te(r.width,6))),points:r.points.filter(c=>c&&typeof c=="object").map(c=>({i:Math.round(Te(c.i,0)),j:Math.round(Te(c.j,0))})).filter(c=>c.i>=0&&c.j>=0&&c.i<n&&c.j<n)})).filter(r=>r.points.length>=2):[];return{version:Ji,size:n,items:i,roads:a,paths:o}}function $g(s,t=0){return!s||typeof s!="object"?null:{id:on(s.id,`p_mig_${t}`),name:on(s.name,"未命名作品"),levelId:s.levelId==="free"||s.levelId==="project"?s.levelId:Te(s.levelId,1),levelName:on(s.levelName,""),projectId:on(s.projectId,null),createdAt:Te(s.createdAt,Date.now()),updatedAt:Te(s.updatedAt,Date.now()),thumb:on(s.thumb,""),version:Te(s.version,1),world:Qi(s.world,20)}}class Xg{constructor(t){this.game=t,this._timer=null,this.lastError=null}listProjects(){const t=Pn(me.projects,[]);return Array.isArray(t)?t.map((e,n)=>$g(e,n)).filter(Boolean):[]}saveProject(t){var c,d,h,p;const e=this.game,n=this.listProjects(),i=Date.now(),a=e.captureThumb(),o=e.serializeState(),r=e.currentProjectId?n.find(m=>m.id===e.currentProjectId):null;if(r)return r.name=t||r.name,r.updatedAt=i,r.thumb=a,r.world=o,r.levelId=e.level.id,r.levelName=e.level.name,r.projectId=((d=(c=e.projectManager)==null?void 0:c.active)==null?void 0:d.id)||null,en(me.projects,n)?r:(this.lastError="本地存储空间不足",null);const l={id:`p_${i.toString(36)}_${Math.random().toString(36).slice(2,6)}`,name:t||`${e.level.name} · ${new Date(i).toLocaleDateString("zh-CN")}`,levelId:e.level.id,levelName:e.level.name,projectId:((p=(h=e.projectManager)==null?void 0:h.active)==null?void 0:p.id)||null,createdAt:i,updatedAt:i,thumb:a,version:Ji,world:o};return n.push(l),en(me.projects,n)?(e.currentProjectId=l.id,l):(this.lastError="本地存储空间不足",null)}loadProject(t){return this.listProjects().find(e=>e.id===t)||null}deleteProject(t){const e=this.listProjects().filter(n=>n.id!==t);en(me.projects,e),this.game.currentProjectId===t&&(this.game.currentProjectId=null)}renameProject(t,e){const n=this.listProjects(),i=n.find(a=>a.id===t);i&&(i.name=e,en(me.projects,n))}exportJSON(){var e;const t=this.game;this._download({game:"CITY MAKER",version:Ji,level:{id:t.level.id,name:t.level.name},project:(e=t.projectManager)!=null&&e.active?{id:t.projectManager.active.id,name:t.projectManager.active.name}:null,exportedAt:new Date().toISOString(),world:t.serializeState()},`${t.level.name}-${new Date().toISOString().slice(0,10)}.json`)}exportProject(t){const e=this.loadProject(t);e&&this._download({game:"CITY MAKER",version:Ji,level:{id:e.levelId,name:e.levelName},name:e.name,exportedAt:new Date().toISOString(),world:e.world},`${e.name||"city"}.json`)}_download(t,e){const n=new Blob([JSON.stringify(t,null,2)],{type:"application/json"}),i=URL.createObjectURL(n),a=document.createElement("a");a.href=i,a.download=e,document.body.appendChild(a),a.click(),a.remove(),setTimeout(()=>URL.revokeObjectURL(i),2e3)}validateImport(t){var a;let e;try{e=JSON.parse(t)}catch{return{ok:!1,error:"不是合法的 JSON 文件"}}const n=e==null?void 0:e.world;return!n||typeof n!="object"||!Array.isArray(n.items)?{ok:!1,error:"文件里没有场景数据（world.items）"}:n.items.length>600?{ok:!1,error:"场景对象超过 600 个，超出本游戏支持范围"}:{ok:!0,world:Qi(n,20),levelId:((a=e==null?void 0:e.level)==null?void 0:a.id)??(e==null?void 0:e.levelId)??1,name:(e==null?void 0:e.name)||""}}autosave(){clearTimeout(this._timer),this._timer=setTimeout(()=>{var e,n,i;const t=this.game;en(me.current,{version:Ji,mode:t.mode,levelId:t.level.id,projectId:((n=(e=t.projectManager)==null?void 0:e.active)==null?void 0:n.id)||null,projectId2:t.currentProjectId,world:t.serializeState(),at:Date.now()}),t.mode==="level"&&this.setDraft(t.level.id,t.serializeState()),t.mode==="project"&&((i=t.projectManager)!=null&&i.active)&&this.setProjectState(t.projectManager.active.id,{world:t.serializeState()})},500)}readAutosave(){const t=Pn(me.current,null);return t!=null&&t.world?{...t,world:Qi(t.world,20)}:null}getDrafts(){const t=Pn(me.drafts,{});return t&&typeof t=="object"?t:{}}getDraft(t){const e=this.getDrafts()[String(t)];return e!=null&&e.world?{...e,world:Qi(e.world,20)}:null}setDraft(t,e){const n=this.getDrafts();n[String(t)]={world:e,at:Date.now()},en(me.drafts,n)}clearDraft(t){const e=this.getDrafts();delete e[String(t)],en(me.drafts,e)}getProgress(){const t=Pn(me.progress,{best:{},cleared:[]}),e=t&&typeof t.best=="object"&&t.best?t.best:{},n=Array.isArray(t==null?void 0:t.cleared)?t.cleared.map(Number).filter(Number.isFinite):[];return{best:e,cleared:n}}recordScore(t,e){const n=this.getProgress(),i=String(t);return(!Number.isFinite(n.best[i])||e>n.best[i])&&(n.best[i]=e),e>=60&&!n.cleared.includes(Number(t))&&n.cleared.push(Number(t)),en(me.progress,n),n}getProjectStates(){const t=Pn(me.projectState,{});return t&&typeof t=="object"?t:{}}getProjectState(t){const e=this.getProjectStates()[t];return e&&typeof e=="object"?e:{}}setProjectState(t,e){const n=this.getProjectStates();return n[t]={...n[t]||{},...e,at:Date.now()},en(me.projectState,n),n[t]}getVersions(t){const e=Pn(me.versions,{}),n=e&&typeof e=="object"?e[t]:null;return Array.isArray(n)?n.filter(i=>i&&typeof i=="object").map(i=>({...i,world:Qi(i.world,26)})):[]}setVersions(t,e){const n=Pn(me.versions,{}),i=n&&typeof n=="object"?{...n}:{};return i[t]=e,en(me.versions,i)}getSettings(){return Object.assign({sound:!0,shadows:!0,snap:!0,coach:!0,quality:"high"},Pn(me.settings,{})||{})}saveSettings(t){en(me.settings,t)}clearAll(){Object.values(me).forEach(t=>{try{localStorage.removeItem(t)}catch{}})}}class qg{constructor(t,e=80){this.game=t,this.limit=e,this.stack=[],this.index=-1,this.locked=!1}reset(){this.stack=[],this.index=-1,this.commit("init",!0)}commit(t="",e=!1){var a,o;if(this.locked)return;const n=this.game.serializeState(),i=JSON.stringify(n);!e&&this.stack[this.index]&&this.stack[this.index].json===i||(this.stack=this.stack.slice(0,this.index+1),this.stack.push({json:i,snap:n,label:t,at:Date.now()}),this.stack.length>this.limit&&this.stack.shift(),this.index=this.stack.length-1,(o=(a=this.game).onHistoryChange)==null||o.call(a))}get canUndo(){return this.index>0}get canRedo(){return this.index<this.stack.length-1}undo(){return this.canUndo?(this.index-=1,this.apply(),!0):!1}redo(){return this.canRedo?(this.index+=1,this.apply(),!0):!1}apply(){var e,n;const t=this.stack[this.index];t&&(this.locked=!0,this.game.loadState(t.snap),this.locked=!1,(n=(e=this.game).onHistoryChange)==null||n.call(e))}}class Yg{constructor(){this.enabled=!0,this.ctx=null,this.master=null}setEnabled(t){this.enabled=!!t,this.enabled&&this._ensure(),this.master&&(this.master.gain.value=this.enabled?.35:0)}_ensure(){if(this.ctx)return this.ctx.state==="suspended"&&this.ctx.resume(),this.ctx;const t=window.AudioContext||window.webkitAudioContext;return t?(this.ctx=new t,this.master=this.ctx.createGain(),this.master.gain.value=this.enabled?.35:0,this.master.connect(this.ctx.destination),this.ctx):null}_tone({freq:t=440,dur:e=.12,type:n="sine",gain:i=.3,slideTo:a=null,delay:o=0}){if(!this.enabled)return;const r=this._ensure();if(!r)return;const l=r.currentTime+o,c=r.createOscillator(),d=r.createGain();c.type=n,c.frequency.setValueAtTime(t,l),a&&c.frequency.exponentialRampToValueAtTime(Math.max(40,a),l+e),d.gain.setValueAtTime(1e-4,l),d.gain.exponentialRampToValueAtTime(i,l+.012),d.gain.exponentialRampToValueAtTime(1e-4,l+e),c.connect(d),d.connect(this.master),c.start(l),c.stop(l+e+.02)}play(t){if(this.enabled)switch(t){case"click":this._tone({freq:620,dur:.06,type:"triangle",gain:.16});break;case"place":this._tone({freq:380,dur:.1,type:"sine",gain:.22,slideTo:560}),this._tone({freq:760,dur:.07,type:"sine",gain:.1,delay:.05});break;case"delete":this._tone({freq:300,dur:.14,type:"sawtooth",gain:.14,slideTo:140});break;case"error":this._tone({freq:180,dur:.16,type:"square",gain:.12});break;case"select":this._tone({freq:520,dur:.05,type:"sine",gain:.1});break;case"road":this._tone({freq:240,dur:.08,type:"triangle",gain:.12});break;case"score":[523,659,784].forEach((e,n)=>this._tone({freq:e,dur:.18,type:"sine",gain:.16,delay:n*.09}));break;case"complete":[523,659,784,1046].forEach((e,n)=>this._tone({freq:e,dur:.28,type:"sine",gain:.18,delay:n*.11})),this._tone({freq:392,dur:.6,type:"sine",gain:.1,delay:.1});break}}}const Sl={level:[{id:"objectives",label:"任务"},{id:"inspector",label:"属性"},{id:"analysis",label:"分析"},{id:"knowledge",label:"知识"}],project:[{id:"project-info",label:"项目"},{id:"inspector",label:"属性"},{id:"metrics",label:"指标"},{id:"analysis",label:"分析"},{id:"knowledge",label:"知识"}]};class Kg{constructor(t){this.game=t,this.el={hud:document.getElementById("hud"),badge:document.getElementById("level-badge"),name:document.getElementById("level-name"),strip:document.getElementById("objective-strip"),undo:document.getElementById("btn-undo"),redo:document.getElementById("btn-redo"),save:document.getElementById("btn-save"),score:document.getElementById("btn-score"),check:document.getElementById("btn-check"),tip:document.getElementById("btn-tip"),home:document.getElementById("btn-home"),tabs:document.getElementById("right-tabs"),phasebar:document.getElementById("phasebar"),toast:document.getElementById("toast"),coach:document.getElementById("coach"),tipBar:document.getElementById("cursor-tip"),modalLayer:document.getElementById("modal-layer"),modal:document.getElementById("modal"),modalTitle:document.getElementById("modal-title"),modalBody:document.getElementById("modal-body"),modalFoot:document.getElementById("modal-foot"),modalClose:document.getElementById("modal-close")},this.activeTab="objectives",this.lastResult=null,this._objTimer=null,this._toastTimer=null,this._coachTimer=null,this._seen=this._loadSeen(),this._bind()}_loadSeen(){try{return new Set(JSON.parse(localStorage.getItem("citymaker.coach.v1")||"[]"))}catch{return new Set}}_saveSeen(){try{localStorage.setItem("citymaker.coach.v1",JSON.stringify([...this._seen]))}catch{}}_bind(){var e,n,i,a;const t=this.game;this.el.undo.addEventListener("click",()=>t.undo()),this.el.redo.addEventListener("click",()=>t.redo()),this.el.save.addEventListener("click",()=>t.ui.saveDialog()),this.el.score.addEventListener("click",()=>t.ui.submitScore()),(e=this.el.check)==null||e.addEventListener("click",()=>t.ui.checkTasks()),(n=this.el.tip)==null||n.addEventListener("click",()=>t.ui.showTeachingTip()),this.el.home.addEventListener("click",()=>t.ui.confirmExit()),this.el.modalClose.addEventListener("click",()=>this.closeModal()),this.el.modalLayer.querySelector(".modal-backdrop").addEventListener("click",()=>this.closeModal()),(i=this.el.tabs)==null||i.addEventListener("click",o=>{const r=o.target.closest("[data-tab]");r&&(this.setTab(r.dataset.tab),t.audio.play("click"))}),(a=this.el.phasebar)==null||a.addEventListener("click",o=>{var l;const r=o.target.closest("[data-phase]");r&&((l=t.projectManager)==null||l.setPhase(r.dataset.phase),r.dataset.phase==="showcase"&&t.ui.enterShowcase(),t.audio.play("click"))})}show(){this.el.hud.classList.remove("hidden")}hide(){this.el.hud.classList.add("hidden"),this.closeModal()}get visible(){return!this.el.hud.classList.contains("hidden")}setLevel(t){var n;const e=this.game.mode==="project";this.el.badge.textContent=e?"城市更新":t.isFree?"自由建造":`第 ${t.id} 关`,this.el.name.textContent=e&&((n=this.game.projectManager.active)==null?void 0:n.name)||t.name,this.el.score.style.display=t.isFree||e?"none":"",this.el.check&&(this.el.check.style.display=t.isFree||e?"none":""),this.el.tip&&(this.el.tip.style.display=""),this.lastResult=null,this.renderTabs(e?"project":"level"),this.renderLevelCard(t),this.renderPhaseBar(),this.refreshObjectives(!0)}renderTabs(t="level"){if(!this.el.tabs)return;const e=Sl[t]||Sl.level;e.some(n=>n.id===this.activeTab)||(this.activeTab=e[0].id),this.el.tabs.innerHTML=e.map(n=>`<button class="rt-tab ${n.id===this.activeTab?"active":""}" data-tab="${n.id}">${n.label}</button>`).join(""),this.applyTab()}setTab(t){this.activeTab=t,this.applyTab()}applyTab(){var n,i,a,o;const t=this.game;(n=t.analysisPanel)==null||n.render(),(i=t.metricsPanel)==null||i.render(),(a=t.projectManager)!=null&&a.active&&((o=t.projectPanel)==null||o.render());const e=["inspector","knowledge","objectives","analysis","metrics","project-info"];for(const r of e){const l=document.getElementById(r);l&&l.classList.toggle("active",r===this.activeTab)}this.el.tabs&&this.el.tabs.querySelectorAll(".rt-tab").forEach(r=>r.classList.toggle("active",r.dataset.tab===this.activeTab))}renderPhaseBar(){if(!this.el.phasebar)return;const t=this.game.projectManager;if(!(t!=null&&t.active)){this.el.phasebar.classList.add("hidden"),this.el.phasebar.innerHTML="";return}this.el.phasebar.classList.remove("hidden"),this.el.phasebar.innerHTML=pr.map((e,n)=>`<button class="ph-step ${t.phase===e.id?"active":""}" data-phase="${e.id}" title="${e.desc}">
        <span class="ph-num">${n+1}</span><span>${e.name}</span>
      </button>`).join('<span class="ph-arrow">›</span>')}renderLevelCard(t){const e=document.getElementById("objectives");if(!e)return;if(this.game.mode==="project"){e.innerHTML="";return}const n=(t.goals||[]).map(o=>`<li>${o}</li>`).join(""),i=this.lastResult,a=i?`<ul class="task-check">
          ${i.tasks.items.map(o=>`<li class="${o.done?"done":""}">
                <b>${o.done?"✓":"○"} ${o.label}</b>
                <span>${o.current} / ${o.target}</span>
                ${o.done?"":`<em>${o.why}</em>`}
              </li>`).join("")}
        </ul>`:"";e.innerHTML=`
      <div class="kb-head"><span class="kb-tag">本关任务</span><span class="kb-cat">${t.en||""}</span></div>
      <h3>${t.name}</h3>
      ${n?`<ul class="goal-list">${n}</ul>`:"<p>没有硬性任务，自由发挥。</p>"}
      ${a}
      ${t.teaching?`<div class="ins-tip" style="margin-top:9px"><b>教学目标</b><p>${t.teaching}</p></div>`:""}
    `}refreshObjectives(t=!1){clearTimeout(this._objTimer);const e=()=>this._renderObjectives();t?e():this._objTimer=setTimeout(e,220)}_renderObjectives(){const{game:t}=this,e=t.level;if(!e)return;if(t.mode==="project"){const o=t.projectManager;let r=null;try{r=t.scoreSystem.metrics()}catch{r=null}if(r){const l=o.problems(r),c=o.acceptance(r),d=l.filter(p=>p.resolved).length,h=c.filter(p=>p.done).length;this.el.strip.innerHTML=`
          <div class="obj done"><div class="obj-top"><span class="obj-dot"></span><span class="obj-label">问题改善</span><span class="obj-num">${d}<i>/${l.length}</i></span></div></div>
          <div class="obj ${h===c.length?"done":""}"><div class="obj-top"><span class="obj-dot"></span><span class="obj-label">验收条件</span><span class="obj-num">${h}<i>/${c.length}</i></span></div></div>
          <div class="obj"><div class="obj-top"><span class="obj-dot"></span><span class="obj-label">新建对象</span><span class="obj-num">${o.statusCounts().new}</span></div></div>
        `;return}}if(!e.objectives||!e.objectives.length){this.el.strip.innerHTML=`<span class="strip-empty">${e.isFree?"自由建造中 · 随时保存你的作品":"本关没有硬性指标，专注设计本身"}</span>`;return}let i;try{i=t.scoreSystem.metrics()}catch(o){console.warn(o);return}const a=e.objectives.map(o=>{const r=o.get(i)||0,l=o.cap?Math.min(r,o.target):r,c=r>=o.target,d=Math.min(100,Math.round(r/o.target*100));return`<div class="obj ${c?"done":""}">
          <div class="obj-top"><span class="obj-dot"></span><span class="obj-label">${o.label}</span>
          <span class="obj-num">${l}<i>/${o.target}</i></span></div>
          <div class="obj-bar"><i style="width:${d}%"></i></div>
        </div>`}).join("");this.el.strip.innerHTML=a}toast(t,e="info"){const n=this.el.toast;n.textContent=t,n.className=`show ${e}`,clearTimeout(this._toastTimer),this._toastTimer=setTimeout(()=>{n.className=""},2400)}hint(t){const e=this.el.tipBar;if(e){if(!t){e.classList.add("hidden");return}e.textContent=t,e.classList.remove("hidden")}}coach(t,e,n){if(!this.game.settings.coach||this._seen.has(t))return;this._seen.add(t),this._saveSeen();const i=this.el.coach;i.innerHTML=`<div class="coach-head"><span class="coach-tag">操作提示</span><b>${e}</b></div>
      <p>${n}</p>
      <button class="coach-ok">知道了</button>`,i.classList.remove("hidden"),i.querySelector(".coach-ok").addEventListener("click",()=>i.classList.add("hidden")),clearTimeout(this._coachTimer),this._coachTimer=setTimeout(()=>i.classList.add("hidden"),9e3)}modal({title:t,body:e,buttons:n=[],wide:i=!1}){this.el.modalTitle.textContent=t,this.el.modalBody.innerHTML=e,this.el.modalFoot.innerHTML="";for(const a of n){const o=document.createElement("button");o.className=a.cls||"ghost-btn",o.textContent=a.label,o.addEventListener("click",()=>{var r;a.keepOpen!==!0&&this.closeModal(),(r=a.onClick)==null||r.call(a)}),this.el.modalFoot.appendChild(o)}this.el.modal.classList.toggle("wide",i),this.el.modalLayer.classList.remove("hidden")}closeModal(){this.el.modalLayer.classList.add("hidden")}get modalOpen(){return!this.el.modalLayer.classList.contains("hidden")}applyCheck(t){this.lastResult=t,this.renderLevelCard(this.game.level),this.setTab("objectives")}showResult(t,{fromSubmit:e=!0}={}){const n=t.design.grade||Tr(t.design.score||0),i=t.tasks,a=t.design,o=i.items.map(f=>`<li class="${f.done?"done":""}">
          <b>${f.done?"✓":"○"} ${f.label}</b>
          <span class="task-num">${f.current} / ${f.target}</span>
          ${f.done?"":`<em>${f.why}</em>`}
        </li>`).join(""),r=a.checks.map(f=>{const u=Math.round(f.got/f.max*100);return`<div class="check-row ${u>=85?"good":u>=60?"mid":"low"}">
          <span class="check-label">${f.label}</span>
          <div class="check-bar"><i style="width:${u}%"></i></div>
          <span class="check-val">${f.got}<i>/${f.max}</i></span>
        </div>`}).join(""),l=a.advice.length?`<div class="score-advice"><h4>改进建议</h4><ul>${a.advice.map(f=>`<li><b>${f.label}</b>：${f.hint}</li>`).join("")}</ul></div>`:'<div class="score-advice good"><h4>做得很好</h4><p>各方面都达到了教学目标，可以尝试用另一种布局再做一次。</p></div>',c=t.knowledge?`<div class="result-knowledge">
           <h4>知识总结 · ${t.knowledge.title}</h4>
           <ul>${t.knowledge.points.map(f=>`<li>${f}</li>`).join("")}</ul>
         </div>`:"",d=t.metrics,h=`<div class="score-stats">
      <div><b>${d.buildings.length}</b><span>建筑</span></div>
      <div><b>${Math.round(d.coverage*100)}%</b><span>覆盖率</span></div>
      <div><b>${Math.round(d.greenRatio*100)}%</b><span>绿地率</span></div>
      <div><b>${d.roadCells+d.walkCells}</b><span>道路格</span></div>
      <div><b>${Math.round(d.plaza.enclosure*100)}%</b><span>广场围合</span></div>
    </div>`,p=t.passed,m=t.stars,g=`
      <div class="score-hero">
        <div class="score-ring" style="--p:${a.score||0};--c:${n.color}">
          <div class="ring-inner"><span class="score-num">${a.score??"—"}</span><small>设计表现</small></div>
        </div>
        <div class="score-meta">
          <h3 style="color:${n.color}">${n.name}</h3>
          <p>${n.desc}</p>
          <div class="result-stars">${[1,2,3].map(f=>`<i class="${f<=m?"on":""}">★</i>`).join("")}</div>
          ${p?'<span class="pass-tag">已达成教学目标</span>':`<span class="fail-tag">${i.allDone?"设计表现未达 60 分":`还有 ${i.total-i.done} 项任务未完成`}</span>`}
        </div>
      </div>

      <div class="result-cols">
        <section class="result-col">
          <h4 class="result-h">任务完成度 <span>${i.done}/${i.total}</span></h4>
          <ul class="task-check big">${o}</ul>
        </section>
        <section class="result-col">
          <h4 class="result-h">设计探索表现 <span>${a.score??0} / 100</span></h4>
          ${h}
          <div class="score-checks">${r}</div>
        </section>
      </div>
      ${l}
      ${c}
    `,_=[{label:"返回编辑",cls:"ghost-btn"},{label:"保存作品",cls:"ghost-btn",onClick:()=>this.game.ui.saveDialog()}];if(e){const f=this.game.ui.nextLevel();f&&this.game.levelManager.isUnlocked(f.id)?_.push({label:`继续挑战 · 第 ${f.id} 关`,cls:"primary-btn",onClick:()=>this.game.startLevel(f.id)}):_.push({label:"返回关卡列表",cls:"primary-btn",onClick:()=>this.game.ui.toMenuScreens("levels")})}this.modal({title:p?"关卡完成 · 评分报告":"评分报告",body:g,buttons:_,wide:!0}),this.game.audio.play(p?"complete":"score")}}let Os=null;const Ka=new Map;function Zg(){if(Os)return Os;const s=document.createElement("canvas");s.width=168,s.height=126;const t=new Mr({canvas:s,antialias:!0,alpha:!0,preserveDrawingBuffer:!0});t.setPixelRatio(1),t.setSize(168,126,!1),t.outputColorSpace=_e,t.shadowMap.enabled=!1;const e=new rc,n=new uc(16777215,14472386,1.15);e.add(n);const i=new Xs(16775146,1.6);i.position.set(6,10,7),e.add(i);const a=new Xs(14477557,.5);a.position.set(-7,5,-5),e.add(a);const o=new Ge(30,168/126,.1,400);return Os={renderer:t,scene:e,cam:o,canvas:s},Os}function Jg(s){if(Ka.has(s.id))return Ka.get(s.id);try{const t=Zg(),{scene:e,cam:n,renderer:i,canvas:a}=t;for(const m of[...e.children])m.isGroup&&(e.remove(m),m.traverse(g=>{var _;g.isMesh&&((_=g.geometry)==null||_.dispose())}));const o=s.build({w:s.w,d:s.d,h:s.h,color:s.color}),r=new gt;r.add(o),e.add(r);const c=new Bi().setFromObject(r).getBoundingSphere(new ns),d=Math.max(2,c.radius*3.05),h=c.center;n.position.set(h.x+d*.62,h.y+d*.55,h.z+d*.78),n.lookAt(h.x,h.y*.92,h.z),n.near=Math.max(.05,d*.05),n.far=d*6,n.updateProjectionMatrix(),i.setClearColor(0,0),i.render(e,n);const p=a.toDataURL("image/png");return Ka.set(s.id,p),p}catch(t){return console.warn("[thumb] failed",s.id,t),""}}const Qg='<svg viewBox="0 0 40 40" width="40" height="40"><rect x="8" y="16" width="10" height="18" rx="1.5" fill="currentColor" opacity=".55"/><rect x="21" y="9" width="11" height="25" rx="1.5" fill="currentColor" opacity=".8"/></svg>';class t0{constructor(t){this.game=t,this.catsEl=document.getElementById("asset-cats"),this.gridEl=document.getElementById("asset-grid"),this.countEl=document.getElementById("asset-count"),this.activeCat=dr[0].id,this.catsEl.innerHTML=dr.map(e=>`<button class="cat ${e.id===this.activeCat?"active":""}" data-cat="${e.id}">
        <span class="cat-dot"></span>${e.name}</button>`).join(""),this.catsEl.addEventListener("click",e=>{const n=e.target.closest("[data-cat]");n&&(this.activeCat=n.dataset.cat,this.catsEl.querySelectorAll(".cat").forEach(i=>i.classList.toggle("active",i===n)),this.renderGrid(),this.game.audio.play("click"))}),this.gridEl.addEventListener("click",e=>{const n=e.target.closest("[data-def]");if(!n)return;const i=n.dataset.def;if(this.game.tool==="build"&&this.game.activeDefId===i){this.game.setTool("select");return}this.game.setTool("build",i),this.gridEl.querySelectorAll(".asset-card").forEach(o=>o.classList.toggle("active",o===n)),this.game.audio.play("click");const a=rn(i);this.game.hud.coach(`place_${i}`,`放置「${a.name}」`,"移动鼠标预览位置，左键放置（可连续放置）；R 键旋转，右键或 Esc 退出建造。")}),document.getElementById("snap-toggle").addEventListener("change",e=>{this.game.setSnap(e.target.checked)}),document.getElementById("sound-toggle").addEventListener("change",e=>{this.game.applySetting("sound",e.target.checked)}),this.renderGrid(),this.updateCount()}renderGrid(){const t=fc.filter(e=>e.category===this.activeCat);this.gridEl.innerHTML=t.map(e=>{const n=Jg(e);return`<button class="asset-card ${this.game.activeDefId===e.id&&this.game.tool==="build"?"active":""}" data-def="${e.id}" title="${e.name}">
          <span class="asset-thumb">${n?`<img src="${n}" alt="">`:Qg}</span>
          <span class="asset-name">${e.name}</span>
          <span class="asset-size">${e.w}×${e.d}${e.h>2?` · ${Math.round(e.h)}m`:""}</span>
        </button>`}).join("")}syncActive(){const t=this.game.tool;this.gridEl.querySelectorAll(".asset-card").forEach(e=>{e.classList.toggle("active",t==="build"&&e.dataset.def===this.game.activeDefId)})}updateCount(){var e;const t=((e=this.game.buildingSystem)==null?void 0:e.items.length)||0;this.countEl.textContent=t?`已放置 ${t}`:""}setCatFor(t){const e=rn(t);!e||e.category===this.activeCat||(this.activeCat=e.category,this.catsEl.querySelectorAll(".cat").forEach(n=>n.classList.toggle("active",n.dataset.cat===e.category)),this.renderGrid())}}class e0{constructor(t){this.game=t,this.el=document.getElementById("inspector"),this._hTimer=null,this.el.addEventListener("click",e=>this._onClick(e)),this.el.addEventListener("input",e=>this._onInput(e)),this.el.addEventListener("change",e=>this._onChange(e))}render(){const t=this.game.selected;if((t==null?void 0:t.type)==="item"){const e=this.game.buildingSystem.byId(t.id);if(e)return this.renderItem(e)}return(t==null?void 0:t.type)==="road"?this.renderRoad(t):(t==null?void 0:t.type)==="path"?this.renderPath(t.id):this.renderSite()}renderSite(){const{game:t}=this;let e;try{e=t.scoreSystem.metrics()}catch{e=null}const n=e?`<div class="site-stats">
          <div><b>${e.buildings.length}</b><span>建筑</span></div>
          <div><b>${e.items.length-e.buildings.length}</b><span>景观</span></div>
          <div><b>${Math.round(e.coverage*100)}%</b><span>覆盖率</span></div>
          <div><b>${Math.round(e.greenRatio*100)}%</b><span>绿地率</span></div>
        </div>`:"";this.el.innerHTML=`
      <div class="ins-head">
        <h3>场地信息</h3>
        <span class="ins-cat">${t.level.name}</span>
      </div>
      <p class="ins-desc">${t.level.brief}</p>
      ${n}
      <div class="ins-tip"><b>设计提示</b><p>${t.level.tip||"从整体关系入手，再推敲细节。"}</p></div>
      <div class="ins-hintline">在场景中点击建筑或景观即可编辑属性</div>
    `}renderItem(t){const e=rn(t.defId);if(!e)return this.renderSite();const n=this.game.projectManager,i=!!(n!=null&&n.active),a=!!t.locked,o=Math.round(this.game.level.maxHeight||60),r=Eg.map(l=>`<button class="swatch ${l.toLowerCase()===t.color.toLowerCase()?"on":""}" 
        style="background:${l}" data-color="${l}" title="${l}"></button>`).join("");this.el.innerHTML=`
      <div class="ins-head">
        <h3>${e.name}</h3>
        <span class="ins-cat">${pc(e.category)}</span>
      </div>
      <div class="ins-grid2">
        <div class="ins-field">
          <label>宽度 (格)</label>
          <div class="stepper">
            <button data-step="w:-1">−</button><span>${t.w}</span><button data-step="w:1">+</button>
          </div>
        </div>
        <div class="ins-field">
          <label>进深 (格)</label>
          <div class="stepper">
            <button data-step="d:-1">−</button><span>${t.d}</span><button data-step="d:1">+</button>
          </div>
        </div>
      </div>
      <div class="ins-field wide">
        <label>高度 <b id="h-val">${t.h.toFixed(1)}</b> m</label>
        <input type="range" id="h-range" min="0.4" max="${o}" step="0.5" value="${t.h}">
      </div>
      <div class="ins-field wide">
        <label>颜色</label>
        <div class="swatches">${r}
          <label class="swatch custom" title="自定义">
            <input type="color" id="color-input" value="${t.color}">
          </label>
        </div>
      </div>
      ${i?`<div class="ins-field wide">
               <label>更新状态</label>
               ${t.baseId?`<select id="status-select" class="ins-select">
                        <option value="keep" ${t.status==="keep"?"selected":""}>保留（现状不变）</option>
                        <option value="renovate" ${t.status==="renovate"?"selected":""}>改造（调整体量/功能）</option>
                      </select>`:'<div class="ins-static">新建对象（方案新增）</div>'}
             </div>
             <div class="ins-acts">
               <button class="act-btn" data-act="lock">${a?"🔓 解除锁定":"🔒 锁定对象"}</button>
             </div>`:""}
      <div class="ins-acts">
        <button class="act-btn" data-act="rotate" ${a?"disabled":""}>旋转 90°</button>
        <button class="act-btn" data-act="duplicate" ${a?"disabled":""}>复制</button>
        <button class="act-btn danger" data-act="delete" ${a?"disabled":""}>删除</button>
      </div>
      <div class="ins-hintline">${a?"对象已锁定，解锁后才能编辑":"拖动可移动 · R 旋转 · D 复制 · Delete 删除"}</div>
    `}renderPath(t){const e=this.game.roadSystem.getPath(t);if(!e)return this.renderSite();const n=this.game.roadSystem.lengthOf(e),i=[3,6,9,12].map(a=>`<button class="chip ${e.width===a?"on":""}" data-width="${a}">${a} m</button>`).join("");this.el.innerHTML=`
      <div class="ins-head">
        <h3>${e.kind==="walk"?"步行路径":"道路路径"}</h3>
        <span class="ins-cat">${e.points.length} 个控制点</span>
      </div>
      <div class="site-stats">
        <div><b>${n}</b><span>长度(m)</span></div>
        <div><b>${e.width}</b><span>宽度(m)</span></div>
        <div><b>${Math.round(n*e.width/9)}</b><span>面积(㎡)</span></div>
        <div><b>${e.points.length}</b><span>控制点</span></div>
      </div>
      <div class="ins-field wide">
        <label>路径宽度</label>
        <div class="chip-row">${i}</div>
      </div>
      <div class="ins-field wide">
        <label>路径类型</label>
        <div class="chip-row">
          <button class="chip ${e.kind==="road"?"on":""}" data-kind="road">车行道</button>
          <button class="chip ${e.kind==="walk"?"on":""}" data-kind="walk">步行道</button>
        </div>
      </div>
      <div class="ins-acts">
        <button class="act-btn danger" data-act="delete-path">删除整条路径</button>
      </div>
      <div class="ins-hintline">拖动橙色控制点可以改变路径走向</div>
    `}renderRoad(t){const e=this.game.roadSystem.get(t.i,t.j),n=(e==null?void 0:e.kind)==="walk"?"步行道":"车行道",i=this.game.roadSystem.connectivity((e==null?void 0:e.kind)==="walk"?"walk":"road");this.el.innerHTML=`
      <div class="ins-head"><h3>${n}</h3><span class="ins-cat">道路系统</span></div>
      <div class="site-stats">
        <div><b>${(e==null?void 0:e.i)??0}, ${(e==null?void 0:e.j)??0}</b><span>格坐标</span></div>
        <div><b>${i.total}</b><span>同类总格数</span></div>
        <div><b>${i.components.length}</b><span>连通段</span></div>
        <div><b>${Math.round(i.largestRatio*100)}%</b><span>主网占比</span></div>
      </div>
      <div class="ins-tip"><b>路网提示</b><p>${i.components.length>1?"当前存在多段互不相连的道路，行车或步行会被中断，建议把它们接起来。":"同类道路全部连通，路网完整。"}</p></div>
      <div class="ins-acts">
        <button class="act-btn danger" data-act="delete-road">删除这一格</button>
      </div>
      <div class="ins-hintline">使用底部「道路 / 步行道」工具可以继续绘制</div>
    `}selectedPath(){const t=this.game.selected;return(t==null?void 0:t.type)==="path"?this.game.roadSystem.getPath(t.id):null}_onClick(t){var l;const e=t.target.closest("[data-step]");if(e){const[c,d]=e.dataset.step.split(":"),h=this.game.selectedItem();if(!h)return;const p=Math.max(1,Math.min(8,h[c]+Number(d)));if(p===h[c])return;this.game.buildingSystem.update(h.id,{[c]:p}),this.game.commit(),this.render(),this.game.audio.play("click");return}const n=t.target.closest("[data-color]");if(n){const c=this.game.selectedItem();if(!c)return;this.game.buildingSystem.update(c.id,{color:n.dataset.color}),this.game.commit(),this.render(),this.game.audio.play("click");return}const i=t.target.closest("[data-width]");if(i){const c=this.selectedPath();c&&(this.game.roadSystem.updatePath(c.id,{width:Number(i.dataset.width)}),this.game.commit(),this.render());return}const a=t.target.closest("[data-kind]");if(a){const c=this.selectedPath();c&&(this.game.roadSystem.updatePath(c.id,{kind:a.dataset.kind}),this.game.commit(),this.render());return}const o=(l=t.target.closest("[data-act]"))==null?void 0:l.dataset.act;if(!o)return;const r=this.game.selectedItem();switch(o){case"rotate":this.game.rotateSelected(),this.render();break;case"duplicate":this.game.duplicateSelected(),this.render();break;case"delete":r&&this.game.deleteSelected();break;case"delete-road":this.game.deleteSelected();break;case"delete-path":this.game.deleteSelected();break;case"lock":r&&(this.game.projectManager.toggleLock(r.id),this.game.commit(),this.render());break}}_onInput(t){if(t.target.id==="h-range"){const e=Number(t.target.value),n=this.el.querySelector("#h-val");n&&(n.textContent=e.toFixed(1));const i=this.game.selectedItem();if(!i)return;clearTimeout(this._hTimer),this._hTimer=setTimeout(()=>{this.game.buildingSystem.update(i.id,{h:e},{silent:!0})},40)}}_onChange(t){var e;if(t.target.id==="h-range"){const n=this.game.selectedItem();n&&(clearTimeout(this._hTimer),this.game.buildingSystem.update(n.id,{h:Number(t.target.value)}),this.game.commit())}if(t.target.id==="status-select"){const n=this.game.selectedItem();n&&((e=this.game.projectManager)==null||e.setItemStatus(n.id,t.target.value),this.game.commit(),this.render())}if(t.target.id==="color-input"){const n=this.game.selectedItem();if(!n)return;this.game.buildingSystem.update(n.id,{color:t.target.value}),this.game.commit(),this.render()}}}const El={title:"场地与网格",text:"网格是设计的度量单位。1 格 ≈ 3×3 米，一个人约 0.5 米宽，所以 1 格大约能站下 6 个人。先看清场地边界、朝向与出入口，再决定建筑往哪里落。"},wl={title:"道路与可达性",text:"道路分两个层次：车行道解决机动性与货运，步行道解决人的日常移动。真正决定城市体验的是步行网络——它必须连续，而且能通到公共空间。"},Tl={title:"步行流线",text:"步行道不是道路的剩余空间。宽度、连续性和阴凉决定人愿不愿意走。把步行道与广场、绿地、建筑入口串起来，公共生活才会发生。"};class n0{constructor(t){this.game=t,this.el=document.getElementById("knowledge"),this.render()}render(){const t=this.game.selected;let e=El.title,n=El.text,i="场地";if((t==null?void 0:t.type)==="item"){const a=this.game.buildingSystem.byId(t.id),o=a&&rn(a.defId);if(o){e=o.name,n=Sg(o),i=pc(o.category);const r=this._extra(o,a);r&&(n+=`

${r}`)}}else if((t==null?void 0:t.type)==="road"){const a=this.game.roadSystem.get(t.i,t.j),o=(a==null?void 0:a.kind)==="walk";e=o?Tl.title:wl.title,n=o?Tl.text:wl.text,i=o?"步行道":"车行道"}else{const a=this.game.landscapeSystem.describe();a&&(n+=`

当前场地：${a}。`)}this.el.innerHTML=`
      <div class="kb-head"><span class="kb-tag">设计知识</span><span class="kb-cat">${i}</span></div>
      <h3>${e}</h3>
      ${n.split(`

`).map(a=>`<p>${a}</p>`).join("")}
    `}_extra(t,e){var l,c,d,h;const i=this.game.grid.rectOf(e),a=i.w*i.d,o=Math.max(1,Math.round(e.h/3)),r=[];return r.push(`当前体量：占地 ${i.w}×${i.d} 格（约 ${a*9} ㎡），高 ${e.h.toFixed(1)} 米，约 ${o} 层，容积率约 ${(e.h/3).toFixed(1)}。`),(l=t.tags)!=null&&l.includes("residential")&&r.push("住宅排布时注意：主立面朝南、避免被高层遮挡，间距一般不小于楼高的 1.2 倍。"),(c=t.tags)!=null&&c.includes("commercial")&&r.push("商业价值与人流正相关：临街面越长、越靠近路口，价值越高。"),(d=t.tags)!=null&&d.includes("education")&&r.push("学校出入口宜设在支路上，避免学生直接穿越主干道。"),(h=t.tags)!=null&&h.includes("green")&&r.push("绿地的价值不只在面积，更在「连成系统」——孤立的绿地只是装饰。"),r.join(" ")}}class i0{constructor(t){var e,n,i,a;this.game=t,this.el={group:document.getElementById("tool-group"),rotate:document.getElementById("btn-rotate"),free:document.getElementById("btn-free"),reset:document.getElementById("btn-reset-view"),projection:document.getElementById("btn-projection"),top:document.getElementById("btn-top"),help:document.getElementById("btn-help"),projectTools:document.getElementById("project-tools"),walk:document.getElementById("btn-walk"),versions:document.getElementById("btn-versions"),showcase:document.getElementById("btn-showcase"),report:document.getElementById("btn-report")},this.el.group.addEventListener("click",o=>{const r=o.target.closest("[data-tool]");r&&(t.setTool(r.dataset.tool),t.audio.play("click"))}),this.el.rotate.addEventListener("click",()=>{t.rotateSelected(),t.audio.play("click")}),this.el.free.addEventListener("click",()=>{t.setSnap(!t.snap),t.audio.play("click")}),this.el.reset.addEventListener("click",()=>{t.camera.resetView(),t.audio.play("click")}),this.el.projection.addEventListener("click",()=>{const o=t.camera.toggleProjection();this.el.projection.querySelector("span:last-child").textContent=o==="正交"?"透视":"正交",this.el.projection.title=o==="正交"?"当前正交视图，点击切换透视":"当前透视视图，点击切换正交",t.audio.play("click"),t.hud.toast(`已切换为${o}视图`)}),this.el.top.addEventListener("click",()=>{t.camera.topView(),t.audio.play("click")}),this.el.help.addEventListener("click",()=>t.ui.showHelp()),(e=this.el.walk)==null||e.addEventListener("click",()=>{t.audio.play("click"),t.ui.enterWalkthrough()}),(n=this.el.versions)==null||n.addEventListener("click",()=>{t.audio.play("click"),t.ui.openVersions()}),(i=this.el.showcase)==null||i.addEventListener("click",()=>{t.audio.play("click"),t.ui.enterShowcase()}),(a=this.el.report)==null||a.addEventListener("click",()=>{t.audio.play("click"),t.reportGenerator.open()}),this.sync()}sync(){var i,a;const t=this.game;this.el.group.querySelectorAll("[data-tool]").forEach(o=>{o.classList.toggle("active",o.dataset.tool===t.tool)}),this.el.free.classList.toggle("active",!t.snap),this.el.free.querySelector("span:last-child").textContent=t.snap?"自由放置":"网格吸附",this.el.rotate.disabled=!t.selectedItem();const e=document.getElementById("snap-toggle");e.checked!==t.snap&&(e.checked=t.snap),document.body.classList.toggle("readonly",!!((i=t.projectManager)!=null&&i.editingLocked)),this.el.projectTools&&this.el.projectTools.classList.toggle("hidden",!((a=t.projectManager)!=null&&a.active));const n=t.history;if(n){const o=document.getElementById("btn-undo"),r=document.getElementById("btn-redo");o&&(o.disabled=!n.canUndo),r&&(r.disabled=!n.canRedo)}}}class s0{constructor(t){var n;this.game=t,this.root=document.getElementById("main-menu"),this.card=this.root.querySelector(".menu-card"),this.screens={levels:document.getElementById("screen-levels"),projects:document.getElementById("screen-projects"),works:document.getElementById("screen-works"),classroom:document.getElementById("screen-classroom"),settings:document.getElementById("screen-settings")},this.root.querySelectorAll("[data-menu]").forEach(i=>{i.addEventListener("click",()=>{this.game.audio.play("click");const a=i.dataset.menu;if(a==="freemode"){this.game.startLevel("free");return}this.openScreen(a)})}),this.root.querySelectorAll(".close-screen").forEach(i=>{i.addEventListener("click",()=>{this.game.audio.play("click"),this.openScreen(null)})}),(n=document.getElementById("projects-list"))==null||n.addEventListener("click",i=>{const a=i.target.closest("[data-project]");a&&(this.game.audio.play("click"),this.game.startProject(a.dataset.project))}),document.getElementById("works-list").addEventListener("click",i=>{var l;const a=i.target.closest("[data-act]");if(!a)return;const o=a.dataset.id,r=a.dataset.act;if(r==="load"&&this.game.loadProject(o),r==="delete"&&this.game.ui.confirm("删除作品","删除后不可恢复，确定要删除这个作品吗？",()=>{this.game.saveSystem.deleteProject(o),this.renderWorks(),this.game.hud.toast("作品已删除")}),r==="export"&&this.game.saveSystem.exportProject(o),r==="rename"){const c=this.game.saveSystem.loadProject(o);this.game.ui.prompt("重命名作品",c.name,d=>{this.game.saveSystem.renameProject(o,d),this.renderWorks()})}r==="import"&&((l=document.getElementById("import-file"))==null||l.click())});const e=document.getElementById("import-file");e==null||e.addEventListener("change",async()=>{var r;const i=(r=e.files)==null?void 0:r[0];if(!i)return;const a=await i.text(),o=this.game.saveSystem.validateImport(a);if(!o.ok){this.game.hud.toast(`导入失败：${o.error}`,"warn"),e.value="";return}this.game.loadProjectFromImport(o),e.value=""})}show(){this.root.classList.remove("hidden"),this.openScreen(null),this.game.levelPanel.render(),this.renderWorks(),this.refreshAutosave()}hide(){this.root.classList.add("hidden")}openScreen(t){for(const[e,n]of Object.entries(this.screens))n&&n.classList.toggle("active",e===t);this.card.classList.toggle("dim",!!t),t==="levels"&&this.game.levelPanel.render(),t==="projects"&&this.renderProjects(),t==="works"&&this.renderWorks(),t==="classroom"&&this.renderClassroom(),t==="settings"&&this.renderSettings()}refreshAutosave(){var i,a,o;const t=this.root.querySelector(".menu-nav");(i=t.querySelector(".autosave"))==null||i.remove();const e=this.game.saveSystem.readAutosave();if(!((o=(a=e==null?void 0:e.world)==null?void 0:a.items)!=null&&o.length))return;const n=document.createElement("button");n.className="menu-btn autosave",n.textContent="继续上次设计",n.addEventListener("click",()=>this.game.continueLast()),t.insertBefore(n,t.firstChild)}renderProjects(){const t=document.getElementById("projects-list");if(!t)return;const e=this.game.saveSystem;t.innerHTML=_c.map(n=>{var r,l;const i=e.getProjectState(n.id),a=e.getVersions(n.id).length,o=!!((l=(r=i==null?void 0:i.world)==null?void 0:r.items)!=null&&l.length);return`<article class="level-card project" data-project="${n.id}">
        <div class="lv-index">${n.id}</div>
        <div class="lv-body">
          <h3>${n.name}<span class="lv-en">${n.en}</span></h3>
          <p>${n.theme}。${n.problems.length} 项现状问题待改善。</p>
          <div class="lv-meta">
            <span class="tag">${n.gridSize}×${n.gridSize} 格</span>
            <span class="tag">${n.knowledge.length} 张知识卡</span>
            ${o?'<span class="tag ok">进行中</span>':'<span class="tag">未开始</span>'}
            ${a?`<span class="tag score">${a} 个方案版本</span>`:""}
          </div>
        </div>
        <div class="lv-go">${o?"继续 →":"进入 →"}</div>
      </article>`}).join("")}renderWorks(){const t=this.game.saveSystem.listProjects().sort((i,a)=>a.updatedAt-i.updatedAt),e=document.getElementById("works-list"),n=`<div class="works-head">
        <button class="mini-btn" data-act="import">导入 JSON 作品</button>
        <span>作品保存在浏览器本地，刷新不会丢失</span>
      </div>`;if(!t.length){e.innerHTML=`${n}<div class="empty-state">
        <h3>还没有作品</h3>
        <p>进入任意关卡或项目，点击顶部的「保存作品」，这里就会出现你的设计。</p>
      </div>`;return}e.innerHTML=n+t.map(i=>`<article class="work-card">
        <div class="work-thumb">${i.thumb?`<img src="${i.thumb}" alt="">`:"<span>无预览</span>"}</div>
        <div class="work-body">
          <h3>${this._esc(i.name)}</h3>
          <p>${i.levelName||""} · ${new Date(i.updatedAt).toLocaleString("zh-CN",{month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit"})}</p>
          <div class="work-acts">
            <button class="mini-btn primary" data-act="load" data-id="${i.id}">打开</button>
            <button class="mini-btn" data-act="rename" data-id="${i.id}">重命名</button>
            <button class="mini-btn" data-act="export" data-id="${i.id}">导出 JSON</button>
            <button class="mini-btn danger" data-act="delete" data-id="${i.id}">删除</button>
          </div>
        </div>
      </article>`).join("")}_esc(t){return String(t).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e])}renderClassroom(){const t=document.getElementById("classroom-list");t.innerHTML=Ig.map(e=>`<article class="class-card">
        <div class="class-key">${e.key}</div>
        <h3>${e.title}</h3>
        <p>${e.text}</p>
      </article>`).join("")}renderSettings(){const t=this.game.settings,e=document.getElementById("settings-body");e.innerHTML=`
      <label class="set-row"><div><b>音效</b><small>按钮、放置、评分提示音</small></div>
        <input type="checkbox" data-set="sound" ${t.sound?"checked":""}></label>
      <label class="set-row"><div><b>画质</b><small>阴影精度，低配电脑可调低</small></div>
        <select data-set="quality">
          <option value="high" ${t.quality==="high"?"selected":""}>高</option>
          <option value="medium" ${t.quality==="medium"?"selected":""}>中</option>
          <option value="low" ${t.quality==="low"?"selected":""}>低（关闭阴影）</option>
        </select></label>
      <label class="set-row"><div><b>网格吸附</b><small>关闭后可自由放置景观小品</small></div>
        <input type="checkbox" data-set="snap" ${t.snap?"checked":""}></label>
      <label class="set-row"><div><b>新手提示</b><small>首次使用某功能时显示操作说明</small></div>
        <input type="checkbox" data-set="coach" ${t.coach?"checked":""}></label>
      <div class="set-row"><div><b>本地数据</b><small>作品、进度与方案版本保存在浏览器 localStorage</small></div>
        <button class="mini-btn danger" id="btn-clear-data">清空全部数据</button></div>
      <div class="settings-note">
        <b>操作方式</b>
        <p>左键拖动旋转视角 · 滚轮缩放 · 右键平移 · 左键点击放置 / 选择<br>
        V 选择 · L 道路 · F 步行道 · C 连续路径 · R 旋转 · D 复制 · Delete 删除 · Ctrl+Z 撤销</p>
      </div>
    `,e.querySelectorAll("[data-set]").forEach(n=>{n.addEventListener("change",()=>{const i=n.dataset.set,a=n.type==="checkbox"?n.checked:n.value;this.game.applySetting(i,a)})}),e.querySelector("#btn-clear-data").addEventListener("click",()=>{this.game.ui.confirm("清空本地数据","将删除全部作品、关卡进度、方案版本与设置。此操作不可撤销。",()=>{this.game.saveSystem.clearAll(),this.game.hud.toast("本地数据已清空"),this.renderSettings(),this.renderWorks(),this.game.levelPanel.render()})})}}class a0{constructor(t){this.game=t}confirm(t,e,n,i="确定"){this.game.hud.modal({title:t,body:`<p class="modal-text">${e}</p>`,buttons:[{label:"取消",cls:"ghost-btn"},{label:i,cls:"danger-btn",onClick:n}]})}prompt(t,e,n,i=""){this.game.hud.modal({title:t,body:`<input class="modal-input" id="modal-input" value="${e?e.replace(/"/g,"&quot;"):""}" placeholder="${i}">`,buttons:[{label:"取消",cls:"ghost-btn"},{label:"确定",cls:"primary-btn",onClick:()=>{var o,r;const a=(r=(o=document.getElementById("modal-input"))==null?void 0:o.value)==null?void 0:r.trim();a&&n(a)}}]}),setTimeout(()=>{const a=document.getElementById("modal-input");a==null||a.focus(),a==null||a.select()},60)}saveDialog(){const t=this.game,e=`${t.level.name} · ${new Date().toLocaleDateString("zh-CN")}`;t.hud.modal({title:"保存作品",body:`
        <p class="modal-text">作品会保存在浏览器本地（localStorage），刷新后仍可读取。</p>
        <label class="modal-label">作品名称</label>
        <input class="modal-input" id="save-name" value="${e.replace(/"/g,"&quot;")}">
        <p class="modal-sub">包含：建筑位置 / 尺寸 / 颜色 / 旋转角度、道路与路径、景观、场地信息与对象更新状态。</p>
      `,buttons:[{label:"取消",cls:"ghost-btn"},{label:"导出 JSON",cls:"ghost-btn",onClick:()=>t.saveSystem.exportJSON()},{label:"保存",cls:"primary-btn",onClick:()=>{var a,o;const n=((o=(a=document.getElementById("save-name"))==null?void 0:a.value)==null?void 0:o.trim())||e;t.saveProject(n)?(t.hud.toast("作品已保存"),t.mainMenu.renderWorks()):t.hud.toast(`保存失败：${t.saveSystem.lastError||"未知错误"}`,"warn")}}]})}checkTasks(){const t=this.game;if(t.level.isFree){t.hud.toast("自由建造模式没有任务");return}const e=t.scoring.evaluate(t.level);t.hud.applyCheck(e);const{tasks:n,design:i}=e,a=`任务 ${n.done}/${n.total} 完成 · 设计表现 ${i.score??"—"} 分`;t.hud.toast(e.passed?`${a} · 已达成！`:a,e.passed?"info":"warn"),t.audio.play(e.passed?"complete":"click"),e.passed&&t.saveSystem.recordScore(t.level.id,i.score)}submitScore(){const t=this.game;if(t.level.isFree){t.hud.toast("自由建造模式不参与评分");return}const e=t.scoring.evaluate(t.level);t.hud.applyCheck(e),t.saveSystem.recordScore(t.level.id,e.design.score||0),t.levelPanel.render(),t.hud.showResult(e,{fromSubmit:!0})}nextLevel(){return this.game.levelManager.next(this.game.level.id)}showTeachingTip(){const t=this.game,e=t.level,n=e.knowledge,i=`
      <p class="modal-text">${e.teaching||""}</p>
      <p class="modal-text">${e.brief||""}</p>
      ${n?`<div class="result-knowledge"><h4>${n.title}</h4><ul>${n.points.map(a=>`<li>${a}</li>`).join("")}</ul></div>`:""}
      <div class="ins-tip"><b>本关提示</b><p>${e.tip||"从整体关系入手，再推敲细节。"}</p></div>
      <ul class="goal-list">${(e.goals||[]).map(a=>`<li>${a}</li>`).join("")}</ul>
    `;t.hud.modal({title:`教学提示 · ${e.name}`,body:i,buttons:[{label:"知道了",cls:"primary-btn"}],wide:!0})}showKnowledgeCard(t){const e=vc[t];e&&this.game.hud.modal({title:"知识卡片",body:`<div class="result-knowledge"><h4>${e.title}</h4><p>${e.text}</p></div>
        <p class="modal-sub">入门级解释，用于帮助理解当前项目，不是规范条文。</p>`,buttons:[{label:"知道了",cls:"primary-btn"}]})}showKnowledgeList(){const t=this.game.projectManager.knowledgeCards(),e=t.length?t.map(n=>`<div class="result-knowledge"><h4>${n.title}</h4><p>${n.text}</p></div>`).join(""):'<p class="modal-text">当前没有关联的知识卡片。</p>';this.game.hud.modal({title:"项目知识卡片",body:e,buttons:[{label:"关闭",cls:"primary-btn"}],wide:!0})}openVersions(){var o;const t=this.game,e=t.versionManager;if(!t.projectManager.active){t.hud.toast("只有城市更新项目才支持方案版本");return}const n=e.list(),i=n.length?n.map(r=>{var l,c;return`<div class="ver-row" data-id="${r.id}">
              <img class="ver-thumb" src="${r.thumb||""}" alt="">
              <div class="ver-body">
                <b>${r.name}</b>
                <span>${new Date(r.at).toLocaleString("zh-CN",{month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit"})} · 建筑 ${((l=r.summary)==null?void 0:l.buildings)??"—"} 栋 · 开放空间 ${((c=r.summary)==null?void 0:c.openArea)??"—"} ㎡</span>
                <em>${r.note||""}</em>
                <div class="ver-acts">
                  <button class="mini-btn primary" data-v="load">切换到此方案</button>
                  <button class="mini-btn" data-v="compare">与当前对比</button>
                  <button class="mini-btn danger" data-v="remove">删除</button>
                </div>
              </div>
            </div>`}).join(""):'<p class="modal-text">还没有保存任何方案版本。设计过程中可以随时保存为「方案 A / B / C」并相互对比。</p>';t.hud.modal({title:"方案版本",wide:!0,body:`<div class="ver-save">
               <input class="modal-input" id="ver-name" placeholder="版本名称，例如：方案 A（保留为主）">
               <input class="modal-input" id="ver-note" placeholder="一句话说明这个方案的核心策略">
               <button class="primary-btn" id="ver-save">保存当前方案为新版本</button>
             </div>
             <div class="ver-list">${i}</div>`,buttons:[{label:"关闭",cls:"ghost-btn"}]});const a=document.getElementById("modal-body");(o=a.querySelector("#ver-save"))==null||o.addEventListener("click",()=>{const r=a.querySelector("#ver-name").value.trim(),l=a.querySelector("#ver-note").value.trim(),c=e.save(r,l);c&&(t.hud.toast(`已保存「${c.name}」`),t.hud.closeModal(),this.openVersions())}),a.querySelectorAll(".ver-row").forEach(r=>{var c,d,h;const l=r.dataset.id;(c=r.querySelector('[data-v="load"]'))==null||c.addEventListener("click",()=>{e.load(l),t.hud.closeModal()}),(d=r.querySelector('[data-v="compare"]'))==null||d.addEventListener("click",()=>{this.openCompare(l)}),(h=r.querySelector('[data-v="remove"]'))==null||h.addEventListener("click",()=>{e.remove(l),t.hud.closeModal(),this.openVersions()})})}openCompare(t){const e=this.game,i=e.versionManager.list().find(l=>l.id===t);if(!i)return;const a=e.metricsSystem.summary(),o=e.metricsSystem.compare(i.summary||{},a),r=`
      <p class="modal-text">对比「${i.name}」与当前方案（当前方案为参照）。</p>
      <table class="cmp-table">
        <thead><tr><th>指标</th><th>${i.name}</th><th>当前方案</th><th>变化</th></tr></thead>
        <tbody>
          ${o.map(l=>`<tr>
                <td>${l.label}</td>
                <td class="num">${l.a}${l.unit}</td>
                <td class="num">${l.b}${l.unit}</td>
                <td class="num ${l.diff>0?"up":l.diff<0?"down":""}">${l.diff>0?"+":""}${l.diff}${l.unit}</td>
              </tr>`).join("")}
        </tbody>
      </table>
      <p class="modal-sub">变化 = 当前方案 − 该版本。正值表示当前方案更多。</p>
    `;e.hud.modal({title:"方案对比",wide:!0,body:r,buttons:[{label:"返回版本列表",cls:"ghost-btn",onClick:()=>this.openVersions()},{label:"关闭",cls:"primary-btn"}]})}enterWalkthrough(){const t=this.game;if(t.projectManager.editingLocked){t.hud.modal({title:"进入漫游",body:`<p class="modal-text">漫游时使用第一人称视角观察设计成果，期间不能建造。</p>
          <ul class="goal-list">
            <li><b>W A S D</b> 或 <b>方向键</b>：前后左右移动</li>
            <li><b>鼠标</b>（点击画面后锁定）：转动视角</li>
            <li><b>Q / E</b>：左右转身</li>
            <li><b>Esc</b>：退出漫游，回到编辑视角</li>
          </ul>`,buttons:[{label:"取消",cls:"ghost-btn"},{label:"开始漫游",cls:"primary-btn",onClick:()=>t.walkthrough.enter()}]});return}t.walkthrough.enter()}exitWalkthrough(){this.game.walkthrough.exit()}enterShowcase(){const t=this.game;if(!t.projectManager.active){t.hud.toast("展厅在项目模式下可用");return}t.showcasePanel.enter()}confirmExit(){const t=this.game;t.hud.modal({title:"返回主菜单",body:'<p class="modal-text">当前设计会自动保留在本地（下次进入时自动恢复），也可以先保存成作品。</p>',buttons:[{label:"继续设计",cls:"ghost-btn"},{label:"保存并返回",cls:"ghost-btn",onClick:()=>{t.saveProject(`${t.level.name} · 自动保存`),t.backToMenu()}},{label:"返回主菜单",cls:"primary-btn",onClick:()=>t.backToMenu()}]})}toMenuScreens(t){this.game.hud.closeModal(),this.game.backToMenu(),this.game.mainMenu.openScreen(t)}showHelp(){this.game.hud.modal({title:"操作说明",wide:!0,body:`
        <div class="help-grid">
          <div>
            <h4>视角</h4>
            <ul>
              <li><b>左键拖动</b>：旋转场景</li>
              <li><b>滚轮</b>：缩放</li>
              <li><b>右键拖动</b>：平移</li>
              <li><b>Home</b>：恢复默认视角</li>
              <li><b>P</b>：正交 / 透视切换</li>
            </ul>
          </div>
          <div>
            <h4>建造</h4>
            <ul>
              <li><b>左键</b>：选中素材后放置</li>
              <li><b>R</b>：旋转 90°</li>
              <li><b>拖动物体</b>：移动</li>
              <li><b>D</b>：复制选中物体</li>
              <li><b>Delete</b>：删除</li>
              <li><b>Esc / 右键</b>：退出当前工具</li>
            </ul>
          </div>
          <div>
            <h4>道路</h4>
            <ul>
              <li><b>L / F</b>：两点画车行道 / 步行道</li>
              <li><b>C</b>：连续路径（多点绘制，Enter 结束）</li>
              <li>选中路径后可拖动控制点、改宽度与类型</li>
              <li>建筑不能压在道路上</li>
            </ul>
          </div>
          <div>
            <h4>学习与项目</h4>
            <ul>
              <li><b>检查任务</b>：随时查看任务完成度</li>
              <li><b>提交评分</b>：查看完整评分报告</li>
              <li><b>分析</b>：功能 / 高度 / 围合 / 连通 / 开放空间</li>
              <li>项目模式：按阶段推进，方案与现状可对比</li>
            </ul>
          </div>
        </div>
        <div class="help-shortcuts">
          <b>快捷键</b>
          <span>V 选择</span><span>L 道路</span><span>F 步行道</span><span>C 连续路径</span><span>X 删除</span>
          <span>R 旋转</span><span>D 复制</span><span>Ctrl+Z 撤销</span><span>Ctrl+Shift+Z 重做</span>
          <span>N 关闭分析图层</span><span>H 帮助</span><span>G 分区建议</span>
        </div>
      `,buttons:[{label:"知道了",cls:"primary-btn"}]})}}class r0{constructor(t){this.game=t,this.el=document.getElementById("analysis"),this.el.addEventListener("click",e=>{const n=e.target.closest("[data-analysis]");if(!n)return;const i=n.dataset.analysis,a=this.game.spatialAnalysis;a.apply(i==="off"||a.mode===i?null:i),this.game.audio.play("click"),this.render()})}render(){const t=this.game.spatialAnalysis,e=t.mode,n=e?t.report(e):null,i=Og.map(o=>`<button class="an-btn ${e===o.id?"active":""}" data-analysis="${o.id}" title="${o.desc}">
        <span class="an-ico">${o.icon}</span><span>${o.name}</span>
      </button>`).join(""),a=n?`
      <div class="an-report">
        <h4>${n.title}</h4>
        <p class="an-summary">${n.summary}</p>
        ${n.legend.length?`<ul class="an-legend">${n.legend.map(o=>`<li><i style="background:${o.color}"></i><span>${o.label}</span><b>${o.value}</b></li>`).join("")}</ul>`:""}
        <ul class="an-findings">${n.findings.map(o=>`<li>${o}</li>`).join("")}</ul>
        <p class="an-note">${n.note}</p>
      </div>`:'<p class="an-empty">选择一项分析，场景会叠加对应的分析图层，并在下方显示由当前方案数据计算的结果。</p>';this.el.innerHTML=`
      <div class="kb-head"><span class="kb-tag">空间分析</span><span class="kb-cat">教学模拟</span></div>
      <div class="an-grid">${i}</div>
      ${e?'<button class="an-off" data-analysis="off">关闭分析图层</button>':""}
      ${a}
    `}}class o0{constructor(t){this.game=t,this.el=document.getElementById("metrics"),this.el.addEventListener("click",e=>{e.target.closest('[data-act="versions"]')&&this.game.ui.openVersions(),e.target.closest('[data-act="report"]')&&this.game.reportGenerator.open()})}render(){var a;const t=this.game;let e;try{e=t.metricsSystem.compute()}catch(o){console.warn("[metrics] failed",o),this.el.innerHTML=`<div class="kb-head"><span class="kb-tag">方案指标</span></div>
        <p class="an-empty">指标计算失败：${o.message}</p>`;return}const n=e.groups.map(o=>`
      <div class="mt-group">
        <h4>${o.title}</h4>
        <ul class="mt-list">
          ${o.rows.map(r=>`<li>
              <span class="mt-label">${r.color?`<i style="background:${r.color}"></i>`:""}${r.label}</span>
              <span class="mt-value">${r.value}<small>${r.unit||""}</small>${r.sub?`<em>${r.sub}</em>`:""}</span>
              <span class="mt-note">${r.note||""}</span>
            </li>`).join("")}
        </ul>
      </div>`).join(""),i=!!((a=t.projectManager)!=null&&a.active);this.el.innerHTML=`
      <div class="kb-head"><span class="kb-tag">方案指标</span><span class="kb-cat">${e.size}×${e.size} 格 · ${e.siteArea} ㎡</span></div>
      ${n}
      <p class="an-note">口径：1 格 ≈ 3×3 米；面积与容积率为估算值，仅用于方案之间的比较。</p>
      ${i?`<div class="ins-acts">
               <button class="act-btn" data-act="versions">方案版本</button>
               <button class="act-btn" data-act="report">成果报告</button>
             </div>`:""}
    `}}class l0{constructor(t){this.game=t,this.el=document.getElementById("project-info"),this.el.addEventListener("click",e=>{if(e.target.closest("[data-card]")){const n=e.target.closest("[data-card]").dataset.card;this.game.ui.showKnowledgeCard(n)}e.target.closest('[data-act="tip"]')&&this.game.ui.showKnowledgeList()})}render(){const t=this.game.projectManager,e=t==null?void 0:t.active;if(!e){this.el.innerHTML="";return}let n;try{n=this.game.scoreSystem.metrics()}catch(c){console.warn("[project] metrics failed",c),this.el.innerHTML='<div class="kb-head"><span class="kb-tag">项目</span></div><p class="an-empty">读取场景数据失败。</p>';return}const i=t.problems(n),a=t.acceptance(n),o=t.knowledgeCards(),r=i.filter(c=>c.resolved).length,l=a.filter(c=>c.done).length;this.el.innerHTML=`
      <div class="kb-head"><span class="kb-tag">项目</span><span class="kb-cat">${e.en||""}</span></div>
      <h3>${e.name}</h3>
      <p class="pj-theme">${e.theme}</p>

      <div class="pj-block">
        <h4>场地背景</h4>
        <p>${e.background}</p>
      </div>

      <div class="pj-block">
        <h4>设计目标</h4>
        <ul>${e.goals.map(c=>`<li>${c}</li>`).join("")}</ul>
      </div>

      <div class="pj-block">
        <h4>现状问题 <span class="pj-count ${r===i.length?"ok":""}">${r}/${i.length} 已改善</span></h4>
        <ul class="pj-problems">
          ${i.map(c=>`<li class="${c.resolved?"done":""}">
                <b>${c.resolved?"✓":"○"} ${c.title}</b>
                <span>${c.resolved?c.desc:`${c.desc}<em>建议：${c.advice}</em>`}</span>
              </li>`).join("")}
        </ul>
      </div>

      <div class="pj-block">
        <h4>验收条件 <span class="pj-count ${l===a.length?"ok":""}">${l}/${a.length}</span></h4>
        <ul class="pj-accept">
          ${a.map(c=>`<li class="${c.done?"done":""}">${c.done?"✓":"○"} ${c.label}${c.done?"":`<em>${c.why}</em>`}</li>`).join("")}
        </ul>
      </div>

      <div class="pj-block">
        <h4>限制条件</h4>
        <ul>${e.constraints.map(c=>`<li>${c}</li>`).join("")}</ul>
      </div>

      ${o.length?`<div class="pj-block">
               <h4>知识卡片</h4>
               <div class="pj-cards">${o.map(c=>`<button class="pj-card" data-card="${c.id}">${c.title}</button>`).join("")}</div>
             </div>`:""}
      <p class="an-note">场景为教学用虚构场地，问题与验收状态由当前方案数据实时判断。</p>
    `}}class c0{constructor(t){this.game=t,this.el=document.getElementById("showcase"),this.active=!1,this.hideHelpers=!1,this.el.addEventListener("click",e=>{var o;const n=e.target.closest("[data-sc]");if(!n)return;const i=n.dataset.sc,a=this.game;switch(i){case"top":a.camera.topView();break;case"iso":a.camera.applyPreset();break;case"eye":a.camera.eyeView();break;case"helpers":this.hideHelpers=!this.hideHelpers,this.applyHelpers();break;case"baseline":(o=a.projectManager)!=null&&o.active&&a.projectManager.toggleBaseline();break;case"walk":this.exit(),a.ui.enterWalkthrough();break;case"report":a.reportGenerator.open();break;case"exit":this.exit();break}this.render()}),this.el.addEventListener("input",e=>{const n=this.game.projectManager;n!=null&&n.active&&(e.target.id==="sc-title"&&n.setTitle(e.target.value),e.target.id==="sc-note"&&n.setNote(e.target.value))})}applyHelpers(){const t=this.game.sceneManager;t.helperGroup.visible=!this.hideHelpers,t.plate.children.forEach(e=>{e.isLineSegments&&(e.visible=!this.hideHelpers)})}enter(){this.active=!0,this.el.classList.remove("hidden"),this.game.hud.el.hud.classList.add("showcase"),this.game.select(null),this.game.setTool("select"),this.hideHelpers=!0,this.applyHelpers(),this.render()}exit(){var t;this.active=!1,this.el.classList.add("hidden"),this.game.hud.el.hud.classList.remove("showcase"),this.hideHelpers=!1,this.applyHelpers(),(t=this.game.projectManager)!=null&&t.active&&this.game.projectManager.toggleBaseline(!1),this.game.camera.applyPreset()}render(){if(!this.active)return;const t=this.game,e=t.projectManager,n=e==null?void 0:e.active,i=(e==null?void 0:e.state)||{},a=i.title||(n==null?void 0:n.name)||t.level.name,o=i.note||"",r=!!(e!=null&&e.showBaseline);this.el.innerHTML=`
      <div class="sc-head">
        <div class="sc-title">
          <span class="sc-tag">作品展厅</span>
          <input id="sc-title" value="${a.replace(/"/g,"&quot;")}" ${n?"":"disabled"} />
        </div>
        <div class="sc-acts">
          <button class="sc-btn" data-sc="walk">🚶 漫游</button>
          <button class="sc-btn" data-sc="report">📄 成果报告</button>
          <button class="sc-btn primary" data-sc="exit">退出展示</button>
        </div>
      </div>
      <div class="sc-views">
        <span>视角</span>
        <button class="sc-chip" data-sc="top">俯视</button>
        <button class="sc-chip" data-sc="iso">轴测</button>
        <button class="sc-chip" data-sc="eye">人视</button>
        <span class="sc-sep"></span>
        <button class="sc-chip ${this.hideHelpers?"on":""}" data-sc="helpers">${this.hideHelpers?"✓ ":""}隐藏辅助线</button>
        ${n?`<button class="sc-chip ${r?"on":""}" data-sc="baseline">${r?"✓ ":""}显示现状</button>`:""}
      </div>
      <div class="sc-note">
        <label>设计说明</label>
        <textarea id="sc-note" rows="3" placeholder="用几句话说明你的方案：解决了什么问题、核心策略是什么。">${o}</textarea>
      </div>
    `}}class d0{constructor(t){this.game=t,this.el=document.getElementById("level-list"),this.el.addEventListener("click",e=>{const n=e.target.closest("[data-level]");if(!n)return;const i=n.dataset.level,a=this.game.levelManager;if(i!=="free"&&!a.isUnlocked(i)){this.game.audio.play("error"),this.game.hud.toast(`先通过第 ${Number(i)-1} 关（60 分以上）即可解锁`,"warn");return}this.game.audio.play("click"),this.game.startLevel(i==="free"?"free":Number(i))})}render(){const t=this.game.levelManager,e=t.completion(),n=t.totalStars(),i=t.list.map(a=>{const o=!!a.isFree,r=o?"free":t.status(a.id),l=o?null:t.best(a.id),c=o?0:t.stars(a.id),d=!o&&t.hasDraft(a.id),h=o?"":`<span class="lv-stars" title="星级">${[1,2,3].map(m=>`<i class="${m<=c?"on":""}">★</i>`).join("")}</span>`,p={locked:"未解锁",todo:"未完成",cleared:"已完成",free:"沙盒"}[r];return`<article class="level-card ${r}" data-level="${a.id}" ${r==="locked"?'aria-disabled="true"':""}>
          <div class="lv-index">${o?"∞":String(a.id).padStart(2,"0")}</div>
          <div class="lv-body">
            <h3>${a.name}<span class="lv-en">${a.en||""}</span></h3>
            <p>${a.teaching||""}</p>
            <div class="lv-meta">
              <span class="tag state ${r}">${r==="locked"?"🔒 ":""}${p}</span>
              ${o?"":`<span class="tag">${a.duration}</span>`}
              ${l!==null?`<span class="tag score">最佳 ${l} 分</span>`:""}
              ${d?'<span class="tag draft">有草稿</span>':""}
              ${h}
            </div>
          </div>
          <div class="lv-go">${r==="locked"?"未解锁":r==="cleared"?"重新设计 →":"开始 →"}</div>
        </article>`}).join("");this.el.innerHTML=`
      <div class="lv-progress">
        <div class="lv-progress-bar"><i style="width:${Math.round(e.done/e.total*100)}%"></i></div>
        <span>已通关 ${e.done}/${e.total} 关 · 累计 ${n} ★</span>
      </div>
      ${i}
    `}}const Li={id:"demo",name:"城市营造师",gridSize:24,maxHeight:60,preset:{radius:47,theta:.62,phi:.86},objectives:[],isFree:!0,evaluate:()=>[]},h0={id:"project",name:"城市更新实战",en:"URBAN RENEWAL",teaching:"调查现状 → 诊断问题 → 设计方案 → 检查指标 → 展示成果",brief:"",goals:[],tip:"",objectives:[],isFree:!0,evaluate:()=>[]},u0=[["res_slab",2,3,{w:5,d:2,h:14}],["res_tower",7,3,{w:3,d:3,h:22}],["res_court",2,6,{w:4,d:4,h:9}],["nat_lawn",7,7,{w:2,d:2}],["nat_tree",7,6],["nat_tree",9,7],["nat_tree",9,9],["fac_bench",6,9],["com_tower",13,3,{w:3,d:3,h:26}],["com_mall",17,3,{w:4,d:4,h:12}],["com_podium",13,7,{w:5,d:3,h:7}],["fac_parking",19,8,{w:3,d:2}],["nat_tree",21,6],["edu_school",2,14,{w:5,d:4,h:12}],["pub_center",8,15,{w:3,d:3,h:7}],["nat_lawn",2,19,{w:2,d:2}],["nat_lawn",5,19,{w:2,d:2}],["nat_tree",8,19],["nat_tree",2,18],["nat_tree",4,18],["fac_plaza",13,14,{w:4,d:4}],["fac_fountain",14,15,{w:2,d:2}],["cul_museum",18,14,{w:4,d:3,h:10}],["fac_bench",13,18],["fac_bench",16,18],["fac_lamp",12,13],["fac_lamp",17,18],["nat_tree",20,18],["nat_tree",20,20],["nat_tree",17,20]];class f0{constructor(t){this.sceneManager=new Hm(t),this.level=Li,this.grid=new Zi(Li.gridSize),this.mode="free",this.audio=new Yg,this.saveSystem=new Xg(this),this.settings=this.saveSystem.getSettings(),this.audio.setEnabled(this.settings.sound!==!1),this.buildingSystem=new Tg(this),this.roadSystem=new Lg(this),this.landscapeSystem=new Pg(this),this.scoreSystem=new Dg(this),this.scoring=new Ng(this),this.spatialAnalysis=new kg(this),this.metricsSystem=new Fg(this),this.projectManager=new Bg(this),this.versionManager=new Gg(this),this.roadEditor=new Hg(this),this.walkthrough=new Vg(this),this.reportGenerator=new Wg(this),this.history=new qg(this),this.levelManager=new Ug(this),this.camera=new Vm(this.sceneManager),this.tool="select",this.activeDefId=null,this.snap=this.settings.snap!==!1,this.selected=null,this.currentProjectId=null,this.zonesVisible=!1,this.clock=new Fm,this.ui=new a0(this),this.hud=new Kg(this),this.assetPanel=new t0(this),this.inspector=new e0(this),this.knowledge=new n0(this),this.analysisPanel=new r0(this),this.metricsPanel=new o0(this),this.projectPanel=new l0(this),this.showcasePanel=new c0(this),this.levelPanel=new d0(this),this.toolbar=new i0(this),this.mainMenu=new s0(this),this.interaction=new wg(this),this.applyQuality(this.settings.quality||"high"),this.bindKeys(),this.bindWalkUI(),this.setupDemo(),this.mainMenu.show(),this.hud.hide(),this.camera.setMenuMode(!0),this._loop=this._loop.bind(this),requestAnimationFrame(this._loop)}_loop(){requestAnimationFrame(this._loop);const t=Math.min(.05,this.clock.getDelta());this.walkthrough.update(t),this.camera.update(t),this.buildingSystem.updateAnimations(t),this.sceneManager.render()}setupDemo(){this.projectManager.stop(),this.mode="free",this.level=Li,this.grid=new Zi(Li.gridSize),this.spatialAnalysis.clear(),this.sceneManager.buildGround(Li.gridSize),this.sceneManager.hideZones(),this.buildingSystem.group.visible=!0,this.roadSystem.group.visible=!0,this.buildingSystem.clear(),this.roadSystem.clear(),this.roadSystem.drawPath({i:2,j:12},{i:21,j:12},"road"),this.roadSystem.drawPath({i:11,j:4},{i:11,j:20},"road"),this.roadSystem.drawPath({i:18,j:13},{i:18,j:19},"walk"),this.roadSystem.drawPath({i:2,j:20},{i:10,j:20},"walk"),this.roadSystem.drawPath({i:12,j:13},{i:12,j:19},"walk");for(const[t,e,n,i]of u0){const a=rn(t);if(!a)continue;const o=(i==null?void 0:i.w)??a.w,r=(i==null?void 0:i.d)??a.d,l=this.grid.center(e+o/2-.5,n+r/2-.5);this.buildingSystem.add(t,{...i||{},x:l.x,z:l.z})}this.camera.level=Li,this.camera.applyPreset(),this.sceneManager.controls.autoRotate=!0,this.assetPanel.updateCount()}_setupScene(t){this.level=t,this.grid=new Zi(t.gridSize),this.interaction.reset(),this.spatialAnalysis.clear(),this.buildingSystem.group.visible=!0,this.roadSystem.group.visible=!0,this.buildingSystem.clear(),this.roadSystem.clear(),this.sceneManager.buildGround(t.gridSize),t.zones?this.sceneManager.showZones(t.zones,t.gridSize):this.sceneManager.hideZones(),this.zonesVisible=!!t.zones,this.currentProjectId=null,this.select(null),this.setTool("select"),this.camera.setMenuMode(!1),this.camera.setLevel(t),this.mainMenu.hide(),this.hud.show(),this.hud.setLevel(t),this.toolbar.sync()}startLevel(t){const e=this.levelManager.find(t)||qa(t),n=this.levelManager;if(!e.isFree&&!n.isUnlocked(e.id)){this.hud.toast(`先通过第 ${e.id-1} 关（60 分以上）即可解锁`,"warn"),this.audio.play("error");return}this.projectManager.stop(),this.mode=e.isFree?"free":"level",this.levelManager.setCurrent(e),this._setupScene(e);const i=this.saveSystem.getDraft(e.id);i!=null&&i.world&&(this.buildingSystem.load(i.world.items||[]),this.roadSystem.load({roads:i.world.roads||[],paths:i.world.paths||[]})),this.history.reset(),this.emitChange("level"),this.hud.toast(i!=null&&i.world?"已恢复上次未完成的设计":"");const a=`level_${e.id}`;setTimeout(()=>{this.hud.coach(a,e.name,e.tip||e.brief)},500)}startProject(t){var a;const e=this.projectManager.start(t);if(!e){this.hud.toast("项目不存在","warn");return}this.mode="project";const n={...h0,name:e.name,gridSize:e.gridSize,maxHeight:e.maxHeight,preset:e.preset};this._setupScene(n);const i=this.saveSystem.getProjectState(e.id).world;(a=i==null?void 0:i.items)!=null&&a.length?(this.buildingSystem.load(i.items||[]),this.roadSystem.load({roads:i.roads||[],paths:i.paths||[]})):(this.buildingSystem.load(this.projectManager.baseline.items||[]),this.roadSystem.load({roads:[],paths:this.projectManager.baseline.paths||[]})),this.projectManager.renderBaseline(),this.projectManager.setPhase(this.saveSystem.getProjectState(e.id).phase||"survey"),this.hud.setTab("project-info"),this.history.reset(),this.emitChange("project"),setTimeout(()=>{this.hud.coach(`project_${e.id}`,e.name,"当前是「现状调查」阶段：底图只读，可以切换分析图层。点击上方阶段导航进入「方案设计」后开始编辑。")},600)}backToMenu(){var t,e;this.walkthrough.exit(),(e=(t=this.showcasePanel).exit)==null||e.call(t),this.interaction.reset(),this.select(null),this.mainMenu.show(),this.hud.hide(),this.setupDemo(),this.camera.setMenuMode(!0)}continueLast(){const t=this.saveSystem.readAutosave();if(!(t!=null&&t.world)){this.hud.toast("没有可恢复的设计");return}if(t.mode==="project"&&t.projectId){this.startProject(t.projectId),this.buildingSystem.load(t.world.items||[]),this.roadSystem.load({roads:t.world.roads||[],paths:t.world.paths||[]}),this.history.reset(),this.emitChange("load"),this.hud.toast("已恢复上次的方案");return}this.startLevel(t.levelId||1),this.buildingSystem.load(t.world.items||[]),this.roadSystem.load({roads:t.world.roads||[],paths:t.world.paths||[]}),this.currentProjectId=t.projectId2||null,this.history.reset(),this.emitChange("load"),this.hud.toast("已恢复上次的设计")}loadProject(t){var i;const e=this.saveSystem.loadProject(t);if(!e){this.hud.toast("作品不存在");return}this.projectManager.stop();const n=qa(e.levelId);this.mode=n.isFree?"free":"level",this._setupScene({...n,gridSize:((i=e.world)==null?void 0:i.size)||n.gridSize}),this.buildingSystem.load(e.world.items||[]),this.roadSystem.load({roads:e.world.roads||[],paths:e.world.paths||[]}),this.currentProjectId=e.id,this.history.reset(),this.emitChange("load"),this.hud.toast(`已打开「${e.name}」`)}loadProjectFromImport(t){const e=qa(t.levelId);this.projectManager.stop(),this.mode=e.isFree?"free":"level",this._setupScene({...e,gridSize:t.world.size}),this.buildingSystem.load(t.world.items||[]),this.roadSystem.load({roads:t.world.roads||[],paths:t.world.paths||[]}),this.history.reset(),this.emitChange("load"),this.hud.toast("作品已导入，可以继续编辑或保存")}saveProject(t){const e=this.saveSystem.saveProject(t);return e&&this.emitChange("save"),e}serializeState(){const t=this.roadSystem.serialize();return{levelId:this.level.id,size:this.grid.size,items:this.buildingSystem.serialize(),roads:t.roads,paths:t.paths}}loadState(t){t&&(t.size&&t.size!==this.grid.size&&(this.grid=new Zi(t.size),this.sceneManager.buildGround(t.size),this.level.zones&&this.sceneManager.showZones(this.level.zones,t.size)),this.buildingSystem.load(t.items||[]),this.roadSystem.load({roads:t.roads||[],paths:t.paths||[]}),this.select(null),this.emitChange("load"))}commit(){this.history.commit(),this.emitChange("commit")}emitChange(t=""){this.saveSystem.autosave(),this.hud.refreshObjectives(),this.toolbar.sync(),this.assetPanel.updateCount(),this.inspector.render(),this.knowledge.render(),this.spatialAnalysis.refresh(),this.analysisPanel.render(),this.metricsPanel.render(),this.projectManager.active&&this.projectPanel.render(),this.hud.renderPhaseBar()}onHistoryChange(){this.toolbar.sync()}selectedItem(){var t;return((t=this.selected)==null?void 0:t.type)!=="item"?null:this.buildingSystem.byId(this.selected.id)}select(t){this.selected=t,this.showSelectionFrame(),this.inspector.render(),this.knowledge.render(),this.toolbar.sync(),t&&this.hud.activeTab!=="inspector"&&this.hud.setTab("inspector")}showSelectionFrame(){const t=this.selected,e=this.sceneManager;if(this.roadSystem.hideHandles(),!t){e.hideSelection();return}if(t.type==="item"){const n=this.buildingSystem.byId(t.id);if(!n){e.hideSelection();return}e.showSelection(this.grid.rectOf(n),this.grid.size,n.locked?9077624:16747076)}else t.type==="road"?e.showSelection({i0:t.i,j0:t.j,w:1,d:1},this.grid.size,16756838):t.type==="path"&&(e.hideSelection(),this.roadSystem.showHandles(t.id))}setTool(t,e=null){var n;this.projectManager.editingLocked&&["build","road","walk","path","delete"].includes(t)&&(this.hud.toast("当前阶段只读，请先进入「方案设计」阶段","warn"),t="select"),this.tool=t,this.activeDefId=t==="build"?e:null,this.interaction.onToolChange(),t==="build"&&e?(this.interaction.setGhost(e),this.hud.hint(`${((n=rn(e))==null?void 0:n.name)||""} · 左键放置，R 旋转，Esc 退出`)):t==="road"?this.hud.hint("点击起点，再点击终点生成道路 · Esc 取消"):t==="walk"?this.hud.hint("点击起点，再点击终点生成步行道 · Esc 取消"):t==="path"?this.hud.hint("连续点击添加控制点 · Enter / 双击结束 · Backspace 撤回一点 · Esc 取消"):t==="delete"?this.hud.hint("点击要删除的物体或路径"):this.hud.hint(""),this.toolbar.sync(),this.assetPanel.syncActive(),document.body.dataset.tool=t}setSnap(t){this.snap=!!t,this.settings.snap=this.snap,this.saveSystem.saveSettings(this.settings),this.toolbar.sync(),this.hud.toast(this.snap?"已开启网格吸附":"已关闭网格吸附（自由放置）")}rotateSelected(){if(this.tool==="build"){this.interaction.rotateGhost();return}const t=this.selectedItem();if(!t){this.hud.toast("先选中一个物体再旋转");return}if(t.locked){this.hud.toast("对象已锁定","warn");return}const e=(t.rot+90)%360,n={...t,rot:e};if(!this.buildingSystem.canPlace(n,t.id).ok){this.hud.toast("旋转后会超出场地或被占用","warn"),this.audio.play("error");return}this.buildingSystem.update(t.id,{rot:e}),this.commit(),this.showSelectionFrame(),this.audio.play("click")}duplicateSelected(){const t=this.selectedItem();if(!t){this.hud.toast("先选中一个物体再复制");return}const e=this.buildingSystem.duplicate(t.id);if(!e){this.hud.toast("周围没有空位可以复制","warn"),this.audio.play("error");return}this.commit(),this.select({type:"item",id:e.id}),this.audio.play("place"),this.hud.toast("已复制")}deleteSelected(){const t=this.selected;if(t){if(this.projectManager.editingLocked){this.hud.toast("当前阶段只读，无法删除","warn");return}if(t.type==="item"){const e=this.buildingSystem.byId(t.id);if(!e)return;if(e.locked){this.hud.toast("对象已锁定，先解锁再删除","warn"),this.audio.play("error");return}this.buildingSystem.remove(t.id),this.commit(),this.audio.play("delete"),this.hud.toast("已删除")}else t.type==="road"?(this.roadSystem.remove(t.i,t.j),this.roadSystem.rebuild(),this.commit(),this.audio.play("delete"),this.select(null)):t.type==="path"&&(this.roadSystem.removePath(t.id),this.commit(),this.audio.play("delete"),this.select(null))}}undo(){this.walkthrough.active||(this.history.undo()?(this.hud.toast("已撤销"),this.audio.play("click")):this.hud.toast("没有可以撤销的操作"))}redo(){this.walkthrough.active||(this.history.redo()?(this.hud.toast("已重做"),this.audio.play("click")):this.hud.toast("没有可以重做的操作"))}applySetting(t,e){this.settings[t]=e,t==="sound"&&this.audio.setEnabled(e),t==="snap"&&this.setSnap(e),t==="quality"&&this.applyQuality(e),this.saveSystem.saveSettings(this.settings)}applyQuality(t){const e=this.sceneManager,n=e.keyLight;if(t==="low")e.renderer.shadowMap.enabled=!1,n.castShadow=!1;else{e.renderer.shadowMap.enabled=!0,n.castShadow=!0;const i=t==="high"?2048:1024;n.shadow.mapSize.x!==i&&(n.shadow.mapSize.set(i,i),n.shadow.map&&(n.shadow.map.dispose(),n.shadow.map=null))}e.renderer.shadowMap.needsUpdate=!0}toggleZones(){this.zonesVisible=!this.zonesVisible,this.zonesVisible&&this.level.zones?this.sceneManager.showZones(this.level.zones,this.grid.size):this.sceneManager.hideZones(),this.hud.toast(this.zonesVisible?"已显示分区建议":"已隐藏分区建议")}captureThumb(t=360,e=226){try{const n=this.sceneManager.renderer.domElement,i=document.createElement("canvas");i.width=t,i.height=e;const a=i.getContext("2d");a.fillStyle="#f5f1e8",a.fillRect(0,0,t,e);const o=n.width,r=n.height,l=Math.max(t/o,e/r);return a.drawImage(n,(t-o*l)/2,(e-r*l)/2,o*l,r*l),i.toDataURL("image/jpeg",.78)}catch(n){return console.warn("[thumb] capture failed",n),""}}bindWalkUI(){var e;const t=document.getElementById("walk-ui");t&&((e=document.getElementById("btn-walk-exit"))==null||e.addEventListener("click",()=>this.walkthrough.exit()),t.querySelectorAll("[data-light]").forEach(n=>{n.addEventListener("click",()=>{this.walkthrough.setLighting(n.dataset.light),t.querySelectorAll("[data-light]").forEach(i=>i.classList.toggle("on",i===n))})}),this.walkthrough.onExit=()=>t.classList.add("hidden"))}bindKeys(){window.addEventListener("keydown",t=>{var a;const e=(a=document.activeElement)==null?void 0:a.tagName;if(e==="INPUT"||e==="TEXTAREA"||e==="SELECT")return;if(this.walkthrough.active){t.key==="Escape"&&this.walkthrough.exit();return}if(this.hud.modalOpen){t.key==="Escape"&&this.hud.closeModal();return}if(!this.hud.visible)return;const n=t.ctrlKey||t.metaKey,i=t.key.toLowerCase();if(n&&i==="z"){t.preventDefault(),t.shiftKey?this.redo():this.undo();return}if(n&&i==="y"){t.preventDefault(),this.redo();return}switch(i){case"v":this.setTool("select");break;case"l":this.setTool("road");break;case"f":this.setTool("walk");break;case"c":this.setTool("path");break;case"x":this.setTool("delete");break;case"r":this.rotateSelected();break;case"d":this.duplicateSelected();break;case"delete":case"backspace":if(this.tool==="path"&&this.roadEditor.active){t.preventDefault(),this.roadEditor.popPoint(),this.interaction.refreshPathPreview();return}t.preventDefault(),this.deleteSelected();break;case"enter":this.tool==="path"&&this.roadEditor.active&&this.interaction.finishPath();break;case"escape":this.tool==="path"?(this.interaction.cancelPath(),this.setTool("select")):this.tool==="road"||this.tool==="walk"?(this.interaction.cancelRoad(),this.hud.hint("")):this.tool!=="select"?this.setTool("select"):this.select(null);break;case"p":{const o=this.camera.toggleProjection();this.toolbar.el.projection.querySelector("span:last-child").textContent=o==="正交"?"透视":"正交",this.hud.toast(`已切换为${o}视图`);break}case"g":this.toggleZones();break;case"h":this.ui.showHelp();break;case"n":this.spatialAnalysis.mode&&(this.spatialAnalysis.clear(),this.analysisPanel.render());break}})}}function p0(s){const t=document.getElementById("boot");t&&(t.innerHTML=`<div class="boot-inner"><h2>无法启动 3D 场景</h2>
    <p>${s}</p>
    <p class="boot-tip">请使用 Chrome / Edge 等现代浏览器，并确认已开启硬件加速（WebGL）。</p></div>`)}function Al(){const s=document.getElementById("scene");if(!s)return;let t;try{t=new f0(s)}catch(i){console.error(i),p0((i==null?void 0:i.message)||"未知错误");return}window.__CITY_MAKER__=t;const e=()=>{t.audio._ensure(),window.removeEventListener("pointerdown",e),window.removeEventListener("keydown",e)};window.addEventListener("pointerdown",e),window.addEventListener("keydown",e);const n=document.getElementById("boot");requestAnimationFrame(()=>{setTimeout(()=>n==null?void 0:n.classList.add("gone"),260),setTimeout(()=>n==null?void 0:n.remove(),900)})}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",Al):Al();
