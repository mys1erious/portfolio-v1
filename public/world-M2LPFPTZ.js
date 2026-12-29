import{A as cm,B as In,C as _a,E as rs,F as um,G as hm,H as fm,I as dm,J as pm,a as tm,b as im,c as ti,d as Yt,e as Lo,f as nm,g as yn,h as oi,i as Th,j as jl,k as sm,l as wa,m as Ge,n as Fo,o as Uo,p as Pn,q as Vi,r as Wi,s as rm,t as am,u as ys,v as om,w as Kl,x as wh,y as lm}from"./chunk-JLO24VJU.js";var cg=0,gf=1,ug=2;var ra=1,hg=2,uo=3,An=0,hi=1,gt=2,gi=0,ho=1,hs=2,vf=3,xf=4,fg=5;var aa=100,dg=101,pg=102,mg=103,gg=104,vg=200,xg=201,bg=202,yg=203,bf=204,yf=205,Sg=206,Mg=207,Ag=208,Tg=209,wg=210,_g=211,Eg=212,Rg=213,Cg=214,_c=0,Ha=1,Ec=2,Va=3,Rc=4,Cc=5,Dc=6,Pc=7,Sf=0,Dg=1,Pg=2,Qn=0,Mf=1,Af=2,Tf=3,wf=4,_f=5,Ef=6,Rf=7,$h="attached",Ig="detached",Cf=300,oa=301,fo=302,$c=303,eu=304,hn=1e3,Wn=1001,Wa=1002,Lt=1003,tu=1004;var la=1005;var Et=1006,po=1007;var Tn=1008;var Qt=1009,Df=1010,Pf=1011,mo=1012,iu=1013,On=1014,Ni=1015,wi=1016,nu=1017,su=1018,Ps=1020,If=35902,Lf=35899,Ff=1021,Uf=1022,_i=1023,Ts=1026,jn=1027,ca=1028,ru=1029,Pr=1030,au=1031;var ou=1033,Al=33776,Tl=33777,wl=33778,_l=33779,lu=35840,cu=35841,uu=35842,hu=35843,fu=36196,du=37492,pu=37496,mu=37488,gu=37489,El=37490,vu=37491,xu=37808,bu=37809,yu=37810,Su=37811,Mu=37812,Au=37813,Tu=37814,wu=37815,_u=37816,Eu=37817,Ru=37818,Cu=37819,Du=37820,Pu=37821,Iu=36492,Lu=36494,Fu=36495,Uu=36283,Bu=36284,Rl=36285,Nu=36286;var jr=2300,Kr=2301,Tc=2302,ef=2303,tf=2400,nf=2401,sf=2402,Lg=2500;var Bf=0,Cl=1,go=2,Is=3200;var Ou=0,Fg=1,dn="",dt="srgb",Ai="srgb-linear",Ko="linear",Wt="srgb";var wc=7680;var Ug=519,Bg=512,Ng=513,Og=514,Nf=515,kg=516,zg=517,Of=518,kf=519,zf=35044,Gf=35048;var Dl="300 es",Xn=2e3,Xa=2001;function hx(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function fx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function qa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Gg(){let i=qa("canvas");return i.style.display="block",i}var mm={},Ya=null;function Zo(...i){let e="THREE."+i.shift();Ya?Ya("log",e,...i):console.log(e,...i)}function Hg(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Je(...i){i=Hg(i);let e="THREE."+i.shift();if(Ya)Ya("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function rt(...i){i=Hg(i);let e="THREE."+i.shift();if(Ya)Ya("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Qr(...i){let e=i.join(" ");e in mm||(mm[e]=!0,Je(...i))}function Vg(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Wg={[_c]:_c,[Ec]:Dc,[Rc]:Rc,[Va]:Cc,[Ha]:Ha,[Dc]:Ec,[Pc]:Pc,[Cc]:Va},tn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Ji=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],gm=1234567,qo=Math.PI/180,Zr=180/Math.PI;function fs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ji[i&255]+Ji[i>>8&255]+Ji[i>>16&255]+Ji[i>>24&255]+"-"+Ji[e&255]+Ji[e>>8&255]+"-"+Ji[e>>16&15|64]+Ji[e>>24&255]+"-"+Ji[t&63|128]+Ji[t>>8&255]+"-"+Ji[t>>16&255]+Ji[t>>24&255]+Ji[n&255]+Ji[n>>8&255]+Ji[n>>16&255]+Ji[n>>24&255]).toLowerCase()}function St(i,e,t){return Math.max(e,Math.min(t,i))}function Hf(i,e){return(i%e+e)%e}function dx(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function px(i,e,t){return i!==e?(t-i)/(e-i):0}function Yo(i,e,t){return(1-t)*i+t*e}function mx(i,e,t,n){return Yo(i,e,1-Math.exp(-t*n))}function gx(i,e=1){return e-Math.abs(Hf(i,e*2)-e)}function vx(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function xx(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function bx(i,e){return i+Math.floor(Math.random()*(e-i+1))}function yx(i,e){return i+Math.random()*(e-i)}function Sx(i){return i*(.5-Math.random())}function Mx(i){i!==void 0&&(gm=i);let e=gm+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Ax(i){return i*qo}function Tx(i){return i*Zr}function wx(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function _x(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Vf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ex(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),u=a((e+n)/2),h=r((e-n)/2),f=a((e-n)/2),d=r((n-e)/2),m=a((n-e)/2);switch(s){case"XYX":i.set(o*u,l*h,l*f,o*c);break;case"YZY":i.set(l*f,o*u,l*h,o*c);break;case"ZXZ":i.set(l*h,l*f,o*u,o*c);break;case"XZX":i.set(o*u,l*m,l*d,o*c);break;case"YXY":i.set(l*d,o*u,l*m,o*c);break;case"ZYZ":i.set(l*m,l*d,o*u,o*c);break;default:Je("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ku(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Wf(i,e){if(e.constructor===Float32Array)return i;let t=ku(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Xf(i,e){if(e.constructor===Float32Array)return i;let t=ku(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Kn={DEG2RAD:qo,RAD2DEG:Zr,generateUUID:fs,clamp:St,euclideanModulo:Hf,mapLinear:dx,inverseLerp:px,lerp:Yo,damp:mx,pingpong:gx,smoothstep:vx,smootherstep:xx,randInt:bx,randFloat:yx,randFloatSpread:Sx,seededRandom:Mx,degToRad:Ax,radToDeg:Tx,isPowerOfTwo:wx,ceilPowerOfTwo:_x,floorPowerOfTwo:Vf,setQuaternionFromProperEuler:Ex,normalize:Xf,denormalize:Wf},ae=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=St(this.x,e.x,t.x),this.y=St(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=St(this.x,e,t),this.y=St(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(St(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(St(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Un=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],f=r[a+0],d=r[a+1],m=r[a+2],b=r[a+3];if(h!==b||l!==f||c!==d||u!==m){let g=l*f+c*d+u*m+h*b;g<0&&(f=-f,d=-d,m=-m,b=-b,g=-g);let p=1-o;if(g<.9995){let x=Math.acos(g),S=Math.sin(x);p=Math.sin(p*x)/S,o=Math.sin(o*x)/S,l=l*p+f*o,c=c*p+d*o,u=u*p+m*o,h=h*p+b*o}else{l=l*p+f*o,c=c*p+d*o,u=u*p+m*o,h=h*p+b*o;let x=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=x,c*=x,u*=x,h*=x}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[a],f=r[a+1],d=r[a+2],m=r[a+3];return e[t]=o*m+u*h+l*d-c*f,e[t+1]=l*m+u*f+c*h-o*d,e[t+2]=c*m+u*d+o*f-l*h,e[t+3]=u*m-o*h-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),h=o(r/2),f=l(n/2),d=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=f*u*h+c*d*m,this._y=c*d*h-f*u*m,this._z=c*u*m+f*d*h,this._w=c*u*h-f*d*m;break;case"YXZ":this._x=f*u*h+c*d*m,this._y=c*d*h-f*u*m,this._z=c*u*m-f*d*h,this._w=c*u*h+f*d*m;break;case"ZXY":this._x=f*u*h-c*d*m,this._y=c*d*h+f*u*m,this._z=c*u*m+f*d*h,this._w=c*u*h-f*d*m;break;case"ZYX":this._x=f*u*h-c*d*m,this._y=c*d*h+f*u*m,this._z=c*u*m-f*d*h,this._w=c*u*h+f*d*m;break;case"YZX":this._x=f*u*h+c*d*m,this._y=c*d*h+f*u*m,this._z=c*u*m-f*d*h,this._w=c*u*h-f*d*m;break;case"XZY":this._x=f*u*h-c*d*m,this._y=c*d*h-f*u*m,this._z=c*u*m+f*d*h,this._w=c*u*h+f*d*m;break;default:Je("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=n+o+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>h){let d=2*Math.sqrt(1+n-o-h);this._w=(u-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>h){let d=2*Math.sqrt(1+o-n-h);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(St(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(vm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(vm.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),u=2*(o*t-r*s),h=2*(r*n-a*t);return this.x=t+l*c+a*h-o*u,this.y=n+l*u+o*c-r*h,this.z=s+l*h+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=St(this.x,e.x,t.x),this.y=St(this.y,e.y,t.y),this.z=St(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=St(this.x,e,t),this.y=St(this.y,e,t),this.z=St(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(St(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return _h.copy(this).projectOnVector(e),this.sub(_h)}reflect(e){return this.sub(_h.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(St(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},_h=new O,vm=new Un,ot=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],d=n[5],m=n[8],b=s[0],g=s[3],p=s[6],x=s[1],S=s[4],y=s[7],T=s[2],M=s[5],v=s[8];return r[0]=a*b+o*x+l*T,r[3]=a*g+o*S+l*M,r[6]=a*p+o*y+l*v,r[1]=c*b+u*x+h*T,r[4]=c*g+u*S+h*M,r[7]=c*p+u*y+h*v,r[2]=f*b+d*x+m*T,r[5]=f*g+d*S+m*M,r[8]=f*p+d*y+m*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,f=o*l-u*r,d=c*r-a*l,m=t*h+n*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/m;return e[0]=h*b,e[1]=(s*c-u*n)*b,e[2]=(o*n-s*a)*b,e[3]=f*b,e[4]=(u*t-s*l)*b,e[5]=(s*r-o*t)*b,e[6]=d*b,e[7]=(n*l-c*t)*b,e[8]=(a*t-n*r)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Qr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Eh.makeScale(e,t)),this}rotate(e){return Qr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Eh.makeRotation(-e)),this}translate(e,t){return Qr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Eh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Eh=new ot,xm=new ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bm=new ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Rx(){let i={enabled:!0,workingColorSpace:Ai,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Wt&&(s.r=er(s.r),s.g=er(s.g),s.b=er(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Wt&&(s.r=Ga(s.r),s.g=Ga(s.g),s.b=Ga(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===dn?Ko:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ai]:{primaries:e,whitePoint:n,transfer:Ko,toXYZ:xm,fromXYZ:bm,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:dt},outputColorSpaceConfig:{drawingBufferColorSpace:dt}},[dt]:{primaries:e,whitePoint:n,transfer:Wt,toXYZ:xm,fromXYZ:bm,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:dt}}}),i}var Mt=Rx();function er(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ga(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ea,Ic=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ea===void 0&&(Ea=qa("canvas")),Ea.width=e.width,Ea.height=e.height;let s=Ea.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ea}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=qa("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=er(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(er(t[n]/255)*255):t[n]=er(t[n]);return{data:t,width:e.width,height:e.height}}else return Je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Cx=0,Qa=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Cx++}),this.uuid=fs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Rh(s[a].image)):r.push(Rh(s[a]))}else r=Rh(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Rh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ic.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Je("Texture: Unable to serialize Texture."),{})}var Dx=0,Ch=new O,ii=class i extends tn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Wn,s=Wn,r=Et,a=Tn,o=_i,l=Qt,c=i.DEFAULT_ANISOTROPY,u=dn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Dx++}),this.uuid=fs(),this.name="",this.source=new Qa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ae(0,0),this.repeat=new ae(1,1),this.center=new ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ot,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ch).x}get height(){return this.source.getSize(Ch).y}get depth(){return this.source.getSize(Ch).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Je(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Je(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Cf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case hn:e.x=e.x-Math.floor(e.x);break;case Wn:e.x=e.x<0?0:1;break;case Wa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case hn:e.y=e.y-Math.floor(e.y);break;case Wn:e.y=e.y<0?0:1;break;case Wa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ii.DEFAULT_IMAGE=null;ii.DEFAULT_MAPPING=Cf;ii.DEFAULT_ANISOTROPY=1;var Ut=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],m=l[9],b=l[2],g=l[6],p=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-b)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+b)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,y=(d+1)/2,T=(p+1)/2,M=(u+f)/4,v=(h+b)/4,A=(m+g)/4;return S>y&&S>T?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=M/n,r=v/n):y>T?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=M/s,r=A/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=v/r,s=A/r),this.set(n,s,r,t),this}let x=Math.sqrt((g-m)*(g-m)+(h-b)*(h-b)+(f-u)*(f-u));return Math.abs(x)<.001&&(x=1),this.x=(g-m)/x,this.y=(h-b)/x,this.z=(f-u)/x,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=St(this.x,e.x,t.x),this.y=St(this.y,e.y,t.y),this.z=St(this.z,e.z,t.z),this.w=St(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=St(this.x,e,t),this.y=St(this.y,e,t),this.z=St(this.z,e,t),this.w=St(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(St(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Lc=class extends tn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Et,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ut(0,0,e,t),this.scissorTest=!1,this.viewport=new Ut(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new ii({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Et,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Qa(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},mt=class extends Lc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Jo=class extends ii{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Lt,this.minFilter=Lt,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Fc=class extends ii{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Lt,this.minFilter=Lt,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ve=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,u,h,f,d,m,b,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,u,h,f,d,m,b,g)}set(e,t,n,s,r,a,o,l,c,u,h,f,d,m,b,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=m,p[11]=b,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Ra.setFromMatrixColumn(e,0).length(),r=1/Ra.setFromMatrixColumn(e,1).length(),a=1/Ra.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=a*u,d=a*h,m=o*u,b=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=d+m*c,t[5]=f-b*c,t[9]=-o*l,t[2]=b-f*c,t[6]=m+d*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*u,d=l*h,m=c*u,b=c*h;t[0]=f+b*o,t[4]=m*o-d,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=d*o-m,t[6]=b+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*u,d=l*h,m=c*u,b=c*h;t[0]=f-b*o,t[4]=-a*h,t[8]=m+d*o,t[1]=d+m*o,t[5]=a*u,t[9]=b-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*u,d=a*h,m=o*u,b=o*h;t[0]=l*u,t[4]=m*c-d,t[8]=f*c+b,t[1]=l*h,t[5]=b*c+f,t[9]=d*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,d=a*c,m=o*l,b=o*c;t[0]=l*u,t[4]=b-f*h,t[8]=m*h+d,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=d*h+m,t[10]=f-b*h}else if(e.order==="XZY"){let f=a*l,d=a*c,m=o*l,b=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+b,t[5]=a*u,t[9]=d*h-m,t[2]=m*h-d,t[6]=o*u,t[10]=b*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Px,e,Ix)}lookAt(e,t,n){let s=this.elements;return Ln.subVectors(e,t),Ln.lengthSq()===0&&(Ln.z=1),Ln.normalize(),xr.crossVectors(n,Ln),xr.lengthSq()===0&&(Math.abs(n.z)===1?Ln.x+=1e-4:Ln.z+=1e-4,Ln.normalize(),xr.crossVectors(n,Ln)),xr.normalize(),Zl.crossVectors(Ln,xr),s[0]=xr.x,s[4]=Zl.x,s[8]=Ln.x,s[1]=xr.y,s[5]=Zl.y,s[9]=Ln.y,s[2]=xr.z,s[6]=Zl.z,s[10]=Ln.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],d=n[13],m=n[2],b=n[6],g=n[10],p=n[14],x=n[3],S=n[7],y=n[11],T=n[15],M=s[0],v=s[4],A=s[8],I=s[12],w=s[1],E=s[5],D=s[9],B=s[13],P=s[2],V=s[6],z=s[10],H=s[14],J=s[3],U=s[7],X=s[11],K=s[15];return r[0]=a*M+o*w+l*P+c*J,r[4]=a*v+o*E+l*V+c*U,r[8]=a*A+o*D+l*z+c*X,r[12]=a*I+o*B+l*H+c*K,r[1]=u*M+h*w+f*P+d*J,r[5]=u*v+h*E+f*V+d*U,r[9]=u*A+h*D+f*z+d*X,r[13]=u*I+h*B+f*H+d*K,r[2]=m*M+b*w+g*P+p*J,r[6]=m*v+b*E+g*V+p*U,r[10]=m*A+b*D+g*z+p*X,r[14]=m*I+b*B+g*H+p*K,r[3]=x*M+S*w+y*P+T*J,r[7]=x*v+S*E+y*V+T*U,r[11]=x*A+S*D+y*z+T*X,r[15]=x*I+S*B+y*H+T*K,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],d=e[14],m=e[3],b=e[7],g=e[11],p=e[15],x=l*d-c*f,S=o*d-c*h,y=o*f-l*h,T=a*d-c*u,M=a*f-l*u,v=a*h-o*u;return t*(b*x-g*S+p*y)-n*(m*x-g*T+p*M)+s*(m*S-b*T+p*v)-r*(m*y-b*M+g*v)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],d=e[11],m=e[12],b=e[13],g=e[14],p=e[15],x=t*o-n*a,S=t*l-s*a,y=t*c-r*a,T=n*l-s*o,M=n*c-r*o,v=s*c-r*l,A=u*b-h*m,I=u*g-f*m,w=u*p-d*m,E=h*g-f*b,D=h*p-d*b,B=f*p-d*g,P=x*B-S*D+y*E+T*w-M*I+v*A;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/P;return e[0]=(o*B-l*D+c*E)*V,e[1]=(s*D-n*B-r*E)*V,e[2]=(b*v-g*M+p*T)*V,e[3]=(f*M-h*v-d*T)*V,e[4]=(l*w-a*B-c*I)*V,e[5]=(t*B-s*w+r*I)*V,e[6]=(g*y-m*v-p*S)*V,e[7]=(u*v-f*y+d*S)*V,e[8]=(a*D-o*w+c*A)*V,e[9]=(n*w-t*D-r*A)*V,e[10]=(m*M-b*y+p*x)*V,e[11]=(h*y-u*M-d*x)*V,e[12]=(o*I-a*E-l*A)*V,e[13]=(t*E-n*I+s*A)*V,e[14]=(b*S-m*T-g*x)*V,e[15]=(u*T-h*S+f*x)*V,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,h=o+o,f=r*c,d=r*u,m=r*h,b=a*u,g=a*h,p=o*h,x=l*c,S=l*u,y=l*h,T=n.x,M=n.y,v=n.z;return s[0]=(1-(b+p))*T,s[1]=(d+y)*T,s[2]=(m-S)*T,s[3]=0,s[4]=(d-y)*M,s[5]=(1-(f+p))*M,s[6]=(g+x)*M,s[7]=0,s[8]=(m+S)*v,s[9]=(g-x)*v,s[10]=(1-(f+b))*v,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Ra.set(s[0],s[1],s[2]).length(),o=Ra.set(s[4],s[5],s[6]).length(),l=Ra.set(s[8],s[9],s[10]).length();r<0&&(a=-a),as.copy(this);let c=1/a,u=1/o,h=1/l;return as.elements[0]*=c,as.elements[1]*=c,as.elements[2]*=c,as.elements[4]*=u,as.elements[5]*=u,as.elements[6]*=u,as.elements[8]*=h,as.elements[9]*=h,as.elements[10]*=h,t.setFromRotationMatrix(as),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=Xn,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),m,b;if(l)m=r/(a-r),b=a*r/(a-r);else if(o===Xn)m=-(a+r)/(a-r),b=-2*a*r/(a-r);else if(o===Xa)m=-a/(a-r),b=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Xn,l=!1){let c=this.elements,u=2/(t-e),h=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),m,b;if(l)m=1/(a-r),b=a/(a-r);else if(o===Xn)m=-2/(a-r),b=-(a+r)/(a-r);else if(o===Xa)m=-1/(a-r),b=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ra=new O,as=new Ve,Px=new O(0,0,0),Ix=new O(1,1,1),xr=new O,Zl=new O,Ln=new O,ym=new Ve,Sm=new Un,tr=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(St(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-St(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(St(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-St(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(St(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-St(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:Je("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ym.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ym,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Sm.setFromEuler(this),this.setFromQuaternion(Sm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};tr.DEFAULT_ORDER="XYZ";var ja=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Lx=0,Mm=new O,Ca=new Un,Qs=new Ve,Jl=new O,Bo=new O,Fx=new O,Ux=new Un,Am=new O(1,0,0),Tm=new O(0,1,0),wm=new O(0,0,1),_m={type:"added"},Bx={type:"removed"},Da={type:"childadded",child:null},Dh={type:"childremoved",child:null},ei=class i extends tn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Lx++}),this.uuid=fs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new O,t=new tr,n=new Un,s=new O(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ve},normalMatrix:{value:new ot}}),this.matrix=new Ve,this.matrixWorld=new Ve,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ja,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ca.setFromAxisAngle(e,t),this.quaternion.multiply(Ca),this}rotateOnWorldAxis(e,t){return Ca.setFromAxisAngle(e,t),this.quaternion.premultiply(Ca),this}rotateX(e){return this.rotateOnAxis(Am,e)}rotateY(e){return this.rotateOnAxis(Tm,e)}rotateZ(e){return this.rotateOnAxis(wm,e)}translateOnAxis(e,t){return Mm.copy(e).applyQuaternion(this.quaternion),this.position.add(Mm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Am,e)}translateY(e){return this.translateOnAxis(Tm,e)}translateZ(e){return this.translateOnAxis(wm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Qs.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Jl.copy(e):Jl.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Bo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qs.lookAt(Bo,Jl,this.up):Qs.lookAt(Jl,Bo,this.up),this.quaternion.setFromRotationMatrix(Qs),s&&(Qs.extractRotation(s.matrixWorld),Ca.setFromRotationMatrix(Qs),this.quaternion.premultiply(Ca.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(rt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(_m),Da.child=e,this.dispatchEvent(Da),Da.child=null):rt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Bx),Dh.child=e,this.dispatchEvent(Dh),Dh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Qs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Qs.multiply(e.parent.matrixWorld)),e.applyMatrix4(Qs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(_m),Da.child=e,this.dispatchEvent(Da),Da.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bo,e,Fx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bo,Ux,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),f=a(e.skeletons),d=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};ei.DEFAULT_UP=new O(0,1,0);ei.DEFAULT_MATRIX_AUTO_UPDATE=!0;ei.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Vt=class extends ei{constructor(){super(),this.isGroup=!0,this.type="Group"}},Nx={type:"move"},Ka=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Vt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Vt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Vt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let b of e.hand.values()){let g=t.getJointPose(b,n),p=this._getHandJoint(c,b);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Nx)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Vt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Xg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},br={h:0,s:0,l:0},$l={h:0,s:0,l:0};function Ph(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ne=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=dt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Mt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Mt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Mt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Mt.workingColorSpace){if(e=Hf(e,1),t=St(t,0,1),n=St(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Ph(a,r,e+1/3),this.g=Ph(a,r,e),this.b=Ph(a,r,e-1/3)}return Mt.colorSpaceToWorking(this,s),this}setStyle(e,t=dt){function n(r){r!==void 0&&parseFloat(r)<1&&Je("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Je("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=dt){let n=Xg[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=er(e.r),this.g=er(e.g),this.b=er(e.b),this}copyLinearToSRGB(e){return this.r=Ga(e.r),this.g=Ga(e.g),this.b=Ga(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=dt){return Mt.workingToColorSpace($i.copy(this),e),Math.round(St($i.r*255,0,255))*65536+Math.round(St($i.g*255,0,255))*256+Math.round(St($i.b*255,0,255))}getHexString(e=dt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Mt.workingColorSpace){Mt.workingToColorSpace($i.copy(this),t);let n=$i.r,s=$i.g,r=$i.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Mt.workingColorSpace){return Mt.workingToColorSpace($i.copy(this),t),e.r=$i.r,e.g=$i.g,e.b=$i.b,e}getStyle(e=dt){Mt.workingToColorSpace($i.copy(this),e);let t=$i.r,n=$i.g,s=$i.b;return e!==dt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(br),this.setHSL(br.h+e,br.s+t,br.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(br),e.getHSL($l);let n=Yo(br.h,$l.h,t),s=Yo(br.s,$l.s,t),r=Yo(br.l,$l.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},$i=new Ne;Ne.NAMES=Xg;var $o=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ne(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ws=class extends ei{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new tr,this.environmentIntensity=1,this.environmentRotation=new tr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},os=new O,js=new O,Ih=new O,Ks=new O,Pa=new O,Ia=new O,Em=new O,Lh=new O,Fh=new O,Uh=new O,Bh=new Ut,Nh=new Ut,Oh=new Ut,Tr=class i{constructor(e=new O,t=new O,n=new O){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),os.subVectors(e,t),s.cross(os);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){os.subVectors(s,t),js.subVectors(n,t),Ih.subVectors(e,t);let a=os.dot(os),o=os.dot(js),l=os.dot(Ih),c=js.dot(js),u=js.dot(Ih),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(c*l-o*u)*f,m=(a*u-o*l)*f;return r.set(1-d-m,m,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ks)===null?!1:Ks.x>=0&&Ks.y>=0&&Ks.x+Ks.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Ks)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ks.x),l.addScaledVector(a,Ks.y),l.addScaledVector(o,Ks.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Bh.setScalar(0),Nh.setScalar(0),Oh.setScalar(0),Bh.fromBufferAttribute(e,t),Nh.fromBufferAttribute(e,n),Oh.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Bh,r.x),a.addScaledVector(Nh,r.y),a.addScaledVector(Oh,r.z),a}static isFrontFacing(e,t,n,s){return os.subVectors(n,t),js.subVectors(e,t),os.cross(js).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return os.subVectors(this.c,this.b),js.subVectors(this.a,this.b),os.cross(js).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Pa.subVectors(s,n),Ia.subVectors(r,n),Lh.subVectors(e,n);let l=Pa.dot(Lh),c=Ia.dot(Lh);if(l<=0&&c<=0)return t.copy(n);Fh.subVectors(e,s);let u=Pa.dot(Fh),h=Ia.dot(Fh);if(u>=0&&h<=u)return t.copy(s);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(n).addScaledVector(Pa,a);Uh.subVectors(e,r);let d=Pa.dot(Uh),m=Ia.dot(Uh);if(m>=0&&d<=m)return t.copy(r);let b=d*c-l*m;if(b<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(n).addScaledVector(Ia,o);let g=u*m-d*h;if(g<=0&&h-u>=0&&d-m>=0)return Em.subVectors(r,s),o=(h-u)/(h-u+(d-m)),t.copy(s).addScaledVector(Em,o);let p=1/(g+b+f);return a=b*p,o=f*p,t.copy(n).addScaledVector(Pa,a).addScaledVector(Ia,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Xi=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ls.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ls.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ls.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ls):ls.fromBufferAttribute(r,a),ls.applyMatrix4(e.matrixWorld),this.expandByPoint(ls);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ec.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ec.copy(n.boundingBox)),ec.applyMatrix4(e.matrixWorld),this.union(ec)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ls),ls.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(No),tc.subVectors(this.max,No),La.subVectors(e.a,No),Fa.subVectors(e.b,No),Ua.subVectors(e.c,No),yr.subVectors(Fa,La),Sr.subVectors(Ua,Fa),Wr.subVectors(La,Ua);let t=[0,-yr.z,yr.y,0,-Sr.z,Sr.y,0,-Wr.z,Wr.y,yr.z,0,-yr.x,Sr.z,0,-Sr.x,Wr.z,0,-Wr.x,-yr.y,yr.x,0,-Sr.y,Sr.x,0,-Wr.y,Wr.x,0];return!kh(t,La,Fa,Ua,tc)||(t=[1,0,0,0,1,0,0,0,1],!kh(t,La,Fa,Ua,tc))?!1:(ic.crossVectors(yr,Sr),t=[ic.x,ic.y,ic.z],kh(t,La,Fa,Ua,tc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ls).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ls).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Zs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Zs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Zs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Zs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Zs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Zs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Zs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Zs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Zs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Zs=[new O,new O,new O,new O,new O,new O,new O,new O],ls=new O,ec=new Xi,La=new O,Fa=new O,Ua=new O,yr=new O,Sr=new O,Wr=new O,No=new O,tc=new O,ic=new O,Xr=new O;function kh(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Xr.fromArray(i,r);let o=s.x*Math.abs(Xr.x)+s.y*Math.abs(Xr.y)+s.z*Math.abs(Xr.z),l=e.dot(Xr),c=t.dot(Xr),u=n.dot(Xr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var bi=new O,nc=new ae,Ox=0,At=class extends tn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ox++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=zf,this.updateRanges=[],this.gpuType=Ni,this.version=0,this._normalizationScale=e!==void 0?ku(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)nc.fromBufferAttribute(this,t),nc.applyMatrix3(e),this.setXY(t,nc.x,nc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)bi.fromBufferAttribute(this,t),bi.applyMatrix3(e),this.setXYZ(t,bi.x,bi.y,bi.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)bi.fromBufferAttribute(this,t),bi.applyMatrix4(e),this.setXYZ(t,bi.x,bi.y,bi.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)bi.fromBufferAttribute(this,t),bi.applyNormalMatrix(e),this.setXYZ(t,bi.x,bi.y,bi.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)bi.fromBufferAttribute(this,t),bi.transformDirection(e),this.setXYZ(t,bi.x,bi.y,bi.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Wf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Xf(e,this.array)}};var el=class extends At{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var tl=class extends At{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var lt=class extends At{constructor(e,t,n){super(new Float32Array(e),t,n)}},kx=new Xi,Oo=new O,zh=new O,nn=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):kx.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Oo.subVectors(e,this.center);let t=Oo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Oo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(zh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Oo.copy(e.center).add(zh)),this.expandByPoint(Oo.copy(e.center).sub(zh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},zx=0,Vn=new Ve,Gh=new ei,Ba=new O,Fn=new Xi,ko=new Xi,Fi=new O,Tt=class i extends tn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:zx++}),this.uuid=fs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(hx(e)?tl:el)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ot().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Vn.makeRotationFromQuaternion(e),this.applyMatrix4(Vn),this}rotateX(e){return Vn.makeRotationX(e),this.applyMatrix4(Vn),this}rotateY(e){return Vn.makeRotationY(e),this.applyMatrix4(Vn),this}rotateZ(e){return Vn.makeRotationZ(e),this.applyMatrix4(Vn),this}translate(e,t,n){return Vn.makeTranslation(e,t,n),this.applyMatrix4(Vn),this}scale(e,t,n){return Vn.makeScale(e,t,n),this.applyMatrix4(Vn),this}lookAt(e){return Gh.lookAt(e),Gh.updateMatrix(),this.applyMatrix4(Gh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ba).negate(),this.translate(Ba.x,Ba.y,Ba.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new lt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Fn.setFromBufferAttribute(r),this.morphTargetsRelative?(Fi.addVectors(this.boundingBox.min,Fn.min),this.boundingBox.expandByPoint(Fi),Fi.addVectors(this.boundingBox.max,Fn.max),this.boundingBox.expandByPoint(Fi)):(this.boundingBox.expandByPoint(Fn.min),this.boundingBox.expandByPoint(Fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&rt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new nn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let n=this.boundingSphere.center;if(Fn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];ko.setFromBufferAttribute(o),this.morphTargetsRelative?(Fi.addVectors(Fn.min,ko.min),Fn.expandByPoint(Fi),Fi.addVectors(Fn.max,ko.max),Fn.expandByPoint(Fi)):(Fn.expandByPoint(ko.min),Fn.expandByPoint(ko.max))}Fn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Fi.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Fi));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Fi.fromBufferAttribute(o,c),l&&(Ba.fromBufferAttribute(e,c),Fi.add(Ba)),s=Math.max(s,n.distanceToSquared(Fi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&rt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){rt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new At(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)o[I]=new O,l[I]=new O;let u=new O,h=new O,f=new O,d=new ae,m=new ae,b=new ae,g=new O,p=new O;function x(I,w,E){c[I]=c[w]=c[E]=1,u.fromBufferAttribute(n,I),h.fromBufferAttribute(n,w),f.fromBufferAttribute(n,E),d.fromBufferAttribute(r,I),m.fromBufferAttribute(r,w),b.fromBufferAttribute(r,E),h.sub(u),f.sub(u),m.sub(d),b.sub(d);let D=1/(m.x*b.y-b.x*m.y);isFinite(D)&&(g.copy(h).multiplyScalar(b.y).addScaledVector(f,-m.y).multiplyScalar(D),p.copy(f).multiplyScalar(m.x).addScaledVector(h,-b.x).multiplyScalar(D),o[I].add(g),o[w].add(g),o[E].add(g),l[I].add(p),l[w].add(p),l[E].add(p))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let I=0,w=S.length;I<w;++I){let E=S[I],D=E.start,B=E.count;for(let P=D,V=D+B;P<V;P+=3)x(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let y=new O,T=new O,M=new O,v=new O;function A(I){M.fromBufferAttribute(s,I),v.copy(M);let w=o[I];y.copy(w),y.sub(M.multiplyScalar(M.dot(w))).normalize(),T.crossVectors(v,w);let D=T.dot(l[I])<0?-1:1;a.setXYZW(I,y.x,y.y,y.z,D)}for(let I=0,w=n.count;I<w;++I)c[I]&&A(I);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new At(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new O,r=new O,a=new O,o=new O,l=new O,c=new O,u=new O,h=new O;if(e)for(let f=0,d=e.count;f<d;f+=3){let m=e.getX(f+0),b=e.getX(f+1),g=e.getX(f+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,b),a.fromBufferAttribute(t,g),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,b),c.fromBufferAttribute(n,g),o.add(u),l.add(u),c.add(u),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(b,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Fi.fromBufferAttribute(e,t),Fi.normalize(),e.setXYZ(t,Fi.x,Fi.y,Fi.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,h=o.normalized,f=new c.constructor(l.length*u),d=0,m=0;for(let b=0,g=l.length;b<g;b++){o.isInterleavedBufferAttribute?d=l[b]*o.data.stride+o.offset:d=l[b]*u;for(let p=0;p<u;p++)f[m++]=c[d++]}return new At(f,u,h)}if(this.index===null)return Je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){let f=c[u],d=e(f,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Za=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=zf,this.updateRanges=[],this.version=0,this.uuid=fs()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Rm(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Rm(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Rm(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=fs()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var un=new O,Ja=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?ku(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)un.fromBufferAttribute(this,t),un.applyMatrix4(e),this.setXYZ(t,un.x,un.y,un.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.applyNormalMatrix(e),this.setXYZ(t,un.x,un.y,un.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.transformDirection(e),this.setXYZ(t,un.x,un.y,un.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Zo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new At(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Zo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Wf(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Xf(e,this.data.array)}},Hh=new O,Gx=new O,Hx=new ot,en=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Hh.subVectors(n,t).cross(Gx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Hh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Hx.getNormalMatrix(e),s=this.coplanarPoint(Hh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Vx=0,Ui=class extends tn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Vx++}),this.uuid=fs(),this.name="",this.type="Material",this.blending=ho,this.side=An,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=bf,this.blendDst=yf,this.blendEquation=aa,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ne(0,0,0),this.blendAlpha=0,this.depthFunc=Va,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ug,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=wc,this.stencilZFail=wc,this.stencilZPass=wc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Je(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Je(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ne().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new en().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ae().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ae().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Js=new O,Vh=new O,sc=new O,rc=new O,wr=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Js)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Js.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Js.copy(this.origin).addScaledVector(this.direction,t),Js.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Vh.copy(e).add(t).multiplyScalar(.5),sc.copy(t).sub(e).normalize(),rc.copy(this.origin).sub(Vh);let r=e.distanceTo(t)*.5,a=-this.direction.dot(sc),o=rc.dot(this.direction),l=-rc.dot(sc),c=rc.lengthSq(),u=Math.abs(1-a*a),h,f,d,m;if(u>0)if(h=a*l-o,f=a*o-l,m=r*u,h>=0)if(f>=-m)if(f<=m){let b=1/u;h*=b,f*=b,d=h*(h+a*f+2*o)+f*(a*h+f+2*l)+c}else f=r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;else f<=-m?(h=Math.max(0,-(-a*r+o)),f=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c):f<=m?(h=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(h=Math.max(0,-(a*r+o)),f=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c);else f=a>0?-r:r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Vh).addScaledVector(sc,f),d}intersectSphere(e,t){if(e.radius<0)return null;Js.subVectors(e.center,this.origin);let n=Js.dot(this.direction),s=Js.dot(Js)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(o=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Js)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,h=e.x-a.x,f=e.y-a.y,d=e.z-a.z,m=t.x-a.x,b=t.y-a.y,g=t.z-a.z,p=n.x-a.x,x=n.y-a.y,S=n.z-a.z,y=Math.abs(l),T=Math.abs(c),M=Math.abs(u),v,A,I,w,E,D,B,P,V,z,H,J;if(y>=T&&y>=M?(I=l,D=h,V=m,J=p,l>=0?(v=c,A=u,w=f,E=d,B=b,P=g,z=x,H=S):(v=u,A=c,w=d,E=f,B=g,P=b,z=S,H=x)):T>=M?(I=c,D=f,V=b,J=x,c>=0?(v=u,A=l,w=d,E=h,B=g,P=m,z=S,H=p):(v=l,A=u,w=h,E=d,B=m,P=g,z=p,H=S)):(I=u,D=d,V=g,J=S,u>=0?(v=l,A=c,w=h,E=f,B=m,P=b,z=p,H=x):(v=c,A=l,w=f,E=h,B=b,P=m,z=x,H=p)),I===0)return null;let U=v/I,X=A/I,K=1/I,j=w-U*D,F=E-X*D,C=B-U*V,k=P-X*V,q=z-U*J,ee=H-X*J,Z=q*k-ee*C,se=j*ee-F*q,fe=C*F-k*j;if(s){if(Z<0||se<0||fe<0)return null}else if((Z<0||se<0||fe<0)&&(Z>0||se>0||fe>0))return null;let pe=Z+se+fe;if(pe===0)return null;let be=K*(Z*D+se*V+fe*J);return(pe>0?be<0:be>0)?null:this.at(be/pe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},wt=class extends Ui{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new tr,this.combine=Sf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Cm=new Ve,qr=new wr,ac=new nn,Dm=new O,oc=new O,lc=new O,cc=new O,Wh=new O,uc=new O,Pm=new O,hc=new O,Rt=class extends ei{constructor(e=new Tt,t=new wt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){uc.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],h=r[l];u!==0&&(Wh.fromBufferAttribute(h,e),a?uc.addScaledVector(Wh,u):uc.addScaledVector(Wh.sub(t),u))}t.add(uc)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ac.copy(n.boundingSphere),ac.applyMatrix4(r),qr.copy(e.ray).recast(e.near),!(ac.containsPoint(qr.origin)===!1&&(qr.intersectSphere(ac,Dm)===null||qr.origin.distanceToSquared(Dm)>(e.far-e.near)**2))&&(Cm.copy(r).invert(),qr.copy(e.ray).applyMatrix4(Cm),!(n.boundingBox!==null&&qr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,qr)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,b=f.length;m<b;m++){let g=f[m],p=a[g.materialIndex],x=Math.max(g.start,d.start),S=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let y=x,T=S;y<T;y+=3){let M=o.getX(y),v=o.getX(y+1),A=o.getX(y+2);s=fc(this,p,e,n,c,u,h,M,v,A),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),b=Math.min(o.count,d.start+d.count);for(let g=m,p=b;g<p;g+=3){let x=o.getX(g),S=o.getX(g+1),y=o.getX(g+2);s=fc(this,a,e,n,c,u,h,x,S,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,b=f.length;m<b;m++){let g=f[m],p=a[g.materialIndex],x=Math.max(g.start,d.start),S=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let y=x,T=S;y<T;y+=3){let M=y,v=y+1,A=y+2;s=fc(this,p,e,n,c,u,h,M,v,A),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),b=Math.min(l.count,d.start+d.count);for(let g=m,p=b;g<p;g+=3){let x=g,S=g+1,y=g+2;s=fc(this,a,e,n,c,u,h,x,S,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Wx(i,e,t,n,s,r,a,o){let l;if(e.side===hi?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===An,o),l===null)return null;hc.copy(o),hc.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(hc);return c<t.near||c>t.far?null:{distance:c,point:hc.clone(),object:i}}function fc(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,oc),i.getVertexPosition(l,lc),i.getVertexPosition(c,cc);let u=Wx(i,e,t,n,oc,lc,cc,Pm);if(u){let h=new O;Tr.getBarycoord(Pm,oc,lc,cc,h),s&&(u.uv=Tr.getInterpolatedAttribute(s,o,l,c,h,new ae)),r&&(u.uv1=Tr.getInterpolatedAttribute(r,o,l,c,h,new ae)),a&&(u.normal=Tr.getInterpolatedAttribute(a,o,l,c,h,new O),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new O,materialIndex:0};Tr.getNormal(oc,lc,cc,f.normal),u.face=f,u.barycoord=h}return u}var zo=new Ut,Im=new Ut,Lm=new Ut,Xx=new Ut,Fm=new Ve,dc=new O,Xh=new nn,Um=new Ve,qh=new wr,ir=class extends Rt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=$h,this.bindMatrix=new Ve,this.bindMatrixInverse=new Ve,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Xi),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,dc),this.boundingBox.expandByPoint(dc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new nn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,dc),this.boundingSphere.expandByPoint(dc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xh.copy(this.boundingSphere),Xh.applyMatrix4(s),e.ray.intersectsSphere(Xh)!==!1&&(Um.copy(s).invert(),qh.copy(e.ray).applyMatrix4(Um),!(this.boundingBox!==null&&qh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,qh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Ut,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===$h?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Ig?this.bindMatrixInverse.copy(this.bindMatrix).invert():Je("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Im.fromBufferAttribute(s.attributes.skinIndex,e),Lm.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(zo.copy(t),t.set(0,0,0,0)):(zo.set(t.x,t.y,t.z,1),t.set(0,0,0)),zo.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Lm.getComponent(r);if(a!==0){let o=Im.getComponent(r);Fm.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Xx.copy(zo).applyMatrix4(Fm),a)}}return t.isVector4&&(t.w=zo.w),t.applyMatrix4(this.bindMatrixInverse)}},$a=class extends ei{constructor(){super(),this.isBone=!0,this.type="Bone"}},_s=class extends ii{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Lt,u=Lt,h,f){super(null,a,o,l,c,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Bm=new Ve,qx=new Ve,Jr=class i{constructor(e=[],t=[]){this.uuid=fs(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Je("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ve)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ve;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:qx;Bm.multiplyMatrices(o,t[r]),Bm.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new _s(t,e,e,_i,Ni);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(Je("Skeleton: No bone found with UUID:",r),a=new $a),this.bones.push(a),this.boneInverses.push(new Ve().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},nr=class extends At{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Na=new Ve,Nm=new Ve,pc=[],Om=new Xi,Yx=new Ve,Go=new Rt,Ho=new nn,$r=class extends Rt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new nr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Yx)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Xi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Na),Om.copy(e.boundingBox).applyMatrix4(Na),this.boundingBox.union(Om)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new nn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Na),Ho.copy(e.boundingSphere).applyMatrix4(Na),this.boundingSphere.union(Ho)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Go.geometry=this.geometry,Go.material=this.material,Go.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ho.copy(this.boundingSphere),Ho.applyMatrix4(n),e.ray.intersectsSphere(Ho)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Na),Nm.multiplyMatrices(n,Na),Go.matrixWorld=Nm,Go.raycast(e,pc);for(let a=0,o=pc.length;a<o;a++){let l=pc[a];l.instanceId=r,l.object=this,t.push(l)}pc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new nr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new _s(new Float32Array(s*this.count),s,this.count,ca,Ni));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Yr=new nn,Qx=new ae(.5,.5),mc=new O,_r=class{constructor(e=new en,t=new en,n=new en,s=new en,r=new en,a=new en){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Xn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],h=r[5],f=r[6],d=r[7],m=r[8],b=r[9],g=r[10],p=r[11],x=r[12],S=r[13],y=r[14],T=r[15];if(s[0].setComponents(c-a,d-u,p-m,T-x).normalize(),s[1].setComponents(c+a,d+u,p+m,T+x).normalize(),s[2].setComponents(c+o,d+h,p+b,T+S).normalize(),s[3].setComponents(c-o,d-h,p-b,T-S).normalize(),n)s[4].setComponents(l,f,g,y).normalize(),s[5].setComponents(c-l,d-f,p-g,T-y).normalize();else if(s[4].setComponents(c-l,d-f,p-g,T-y).normalize(),t===Xn)s[5].setComponents(c+l,d+f,p+g,T+y).normalize();else if(t===Xa)s[5].setComponents(l,f,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Yr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Yr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Yr)}intersectsSprite(e){Yr.center.set(0,0,0);let t=Qx.distanceTo(e.center);return Yr.radius=.7071067811865476+t,Yr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Yr)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(mc.x=s.normal.x>0?e.max.x:e.min.x,mc.y=s.normal.y>0?e.max.y:e.min.y,mc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(mc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},km=new Ve,Uc=class i{constructor(){this.coordinateSystem=Xn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];km.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new _r),n[s].setFromProjectionMatrix(km,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new _r),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var eo=class extends Ui{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ne(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Bc=new O,Nc=new O,zm=new Ve,Vo=new wr,gc=new nn,Yh=new O,Gm=new O,ea=class extends ei{constructor(e=new Tt,t=new eo){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Bc.fromBufferAttribute(t,s-1),Nc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Bc.distanceTo(Nc);e.setAttribute("lineDistance",new lt(n,1))}else Je("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),gc.copy(n.boundingSphere),gc.applyMatrix4(s),gc.radius+=r,e.ray.intersectsSphere(gc)===!1)return;zm.copy(s).invert(),Vo.copy(e.ray).applyMatrix4(zm);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let d=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let b=d,g=m-1;b<g;b+=c){let p=u.getX(b),x=u.getX(b+1),S=vc(this,e,Vo,l,p,x,b);S&&t.push(S)}if(this.isLineLoop){let b=u.getX(m-1),g=u.getX(d),p=vc(this,e,Vo,l,b,g,m-1);p&&t.push(p)}}else{let d=Math.max(0,a.start),m=Math.min(f.count,a.start+a.count);for(let b=d,g=m-1;b<g;b+=c){let p=vc(this,e,Vo,l,b,b+1,b);p&&t.push(p)}if(this.isLineLoop){let b=vc(this,e,Vo,l,m-1,d,m-1);b&&t.push(b)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function vc(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(Bc.fromBufferAttribute(o,s),Nc.fromBufferAttribute(o,r),t.distanceSqToSegment(Bc,Nc,Yh,Gm)>n)return;Yh.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Yh);if(!(c<e.near||c>e.far))return{distance:c,point:Gm.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Hm=new O,Vm=new O,il=class extends ea{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Hm.fromBufferAttribute(t,s),Vm.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Hm.distanceTo(Vm);e.setAttribute("lineDistance",new lt(n,1))}else Je("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},nl=class extends ea{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Er=class extends Ui{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ne(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Wm=new Ve,rf=new wr,xc=new nn,bc=new O,qn=class extends ei{constructor(e=new Tt,t=new Er){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),xc.copy(n.boundingSphere),xc.applyMatrix4(s),xc.radius+=r,e.ray.intersectsSphere(xc)===!1)return;Wm.copy(s).invert(),rf.copy(e.ray).applyMatrix4(Wm);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,h=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let m=f,b=d;m<b;m++){let g=c.getX(m);bc.fromBufferAttribute(h,g),Xm(bc,g,l,s,e,t,this)}}else{let f=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);for(let m=f,b=d;m<b;m++)bc.fromBufferAttribute(h,m),Xm(bc,m,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Xm(i,e,t,n,s,r,a){let o=rf.distanceSqToPoint(i);if(o<t){let l=new O;rf.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var sl=class extends ii{constructor(e=[],t=oa,n,s,r,a,o,l,c,u){super(e,t,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},rl=class extends ii{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var fn=class extends ii{constructor(e,t,n=On,s,r,a,o=Lt,l=Lt,c,u=Ts,h=1){if(u!==Ts&&u!==jn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Qa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},al=class extends fn{constructor(e,t=On,n=oa,s,r,a=Lt,o=Lt,l,c=Ts){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ol=class extends ii{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Bi=class i extends Tt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],h=[],f=0,d=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,s,a,2),m("x","z","y",1,-1,e,n,-t,s,a,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new lt(c,3)),this.setAttribute("normal",new lt(u,3)),this.setAttribute("uv",new lt(h,2));function m(b,g,p,x,S,y,T,M,v,A,I){let w=y/v,E=T/A,D=y/2,B=T/2,P=M/2,V=v+1,z=A+1,H=0,J=0,U=new O;for(let X=0;X<z;X++){let K=X*E-B;for(let j=0;j<V;j++){let F=j*w-D;U[b]=F*x,U[g]=K*S,U[p]=P,c.push(U.x,U.y,U.z),U[b]=0,U[g]=0,U[p]=M>0?1:-1,u.push(U.x,U.y,U.z),h.push(j/v),h.push(1-X/A),H+=1}}for(let X=0;X<A;X++)for(let K=0;K<v;K++){let j=f+K+V*X,F=f+K+V*(X+1),C=f+(K+1)+V*(X+1),k=f+(K+1)+V*X;l.push(j,F,k),l.push(F,C,k),J+=6}o.addGroup(d,J,I),d+=J,f+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},to=class i extends Tt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],u=t/2,h=Math.PI/2*e,f=t,d=2*h+f,m=n*2+r,b=s+1,g=new O,p=new O;for(let x=0;x<=m;x++){let S=0,y=0,T=0,M=0;if(x<=n){let I=x/n,w=I*Math.PI/2;y=-u-e*Math.cos(w),T=e*Math.sin(w),M=-e*Math.cos(w),S=I*h}else if(x<=n+r){let I=(x-n)/r;y=-u+I*t,T=e,M=0,S=h+I*f}else{let I=(x-n-r)/n,w=I*Math.PI/2;y=u+e*Math.sin(w),T=e*Math.cos(w),M=e*Math.sin(w),S=h+f+I*h}let v=Math.max(0,Math.min(1,S/d)),A=0;x===0?A=.5/s:x===m&&(A=-.5/s);for(let I=0;I<=s;I++){let w=I/s,E=w*Math.PI*2,D=Math.sin(E),B=Math.cos(E);p.x=-T*B,p.y=y,p.z=T*D,o.push(p.x,p.y,p.z),g.set(-T*B,M,T*D),g.normalize(),l.push(g.x,g.y,g.z),c.push(w+A,v)}if(x>0){let I=(x-1)*b;for(let w=0;w<s;w++){let E=I+w,D=I+w+1,B=x*b+w,P=x*b+w+1;a.push(E,D,B),a.push(D,P,B)}}}this.setIndex(a),this.setAttribute("position",new lt(o,3)),this.setAttribute("normal",new lt(l,3)),this.setAttribute("uv",new lt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Rr=class i extends Tt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new O,u=new ae;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){let d=n+h/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[f]/e+1)/2,u.y=(a[f+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new lt(a,3)),this.setAttribute("normal",new lt(o,3)),this.setAttribute("uv",new lt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},qt=class i extends Tt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],d=[],m=0,b=[],g=n/2,p=0;x(),a===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new lt(h,3)),this.setAttribute("normal",new lt(f,3)),this.setAttribute("uv",new lt(d,2));function x(){let y=new O,T=new O,M=0,v=(t-e)/n;for(let A=0;A<=r;A++){let I=[],w=A/r,E=w*(t-e)+e;for(let D=0;D<=s;D++){let B=D/s,P=B*l+o,V=Math.sin(P),z=Math.cos(P);T.x=E*V,T.y=-w*n+g,T.z=E*z,h.push(T.x,T.y,T.z),y.set(V,v,z).normalize(),f.push(y.x,y.y,y.z),d.push(B,1-w),I.push(m++)}b.push(I)}for(let A=0;A<s;A++)for(let I=0;I<r;I++){let w=b[I][A],E=b[I+1][A],D=b[I+1][A+1],B=b[I][A+1];(e>0||I!==0)&&(u.push(w,E,B),M+=3),(t>0||I!==r-1)&&(u.push(E,D,B),M+=3)}c.addGroup(p,M,0),p+=M}function S(y){let T=m,M=new ae,v=new O,A=0,I=y===!0?e:t,w=y===!0?1:-1;for(let D=1;D<=s;D++)h.push(0,g*w,0),f.push(0,w,0),d.push(.5,.5),m++;let E=m;for(let D=0;D<=s;D++){let P=D/s*l+o,V=Math.cos(P),z=Math.sin(P);v.x=I*z,v.y=g*w,v.z=I*V,h.push(v.x,v.y,v.z),f.push(0,w,0),M.x=V*.5+.5,M.y=z*.5*w+.5,d.push(M.x,M.y),m++}for(let D=0;D<s;D++){let B=T+D,P=E+D;y===!0?u.push(P,P+1,B):u.push(P+1,P,B),A+=3}c.addGroup(p,A,y===!0?1:2),p+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Yn=class i extends qt{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Bn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Je("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let u=n[s],f=n[s+1]-u,d=(a-u)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new ae:new O);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new O,s=[],r=[],a=[],o=new O,l=new Ve;for(let d=0;d<=e;d++){let m=d/e;s[d]=this.getTangentAt(m,new O)}r[0]=new O,a[0]=new O;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(St(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,m))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(St(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},io=class extends Bn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ae){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*u-d*h+this.aX,c=f*h+d*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Oc=class extends io{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function qf(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,h){let f=(a-r)/c-(o-r)/(c+u)+(o-a)/u,d=(o-a)/u-(l-a)/(u+h)+(l-o)/h;f*=u,d*=u,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var qm=new O,Ym=new O,Qh=new qf,jh=new qf,Kh=new qf,sr=class extends Bn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new O){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(Ym.subVectors(s[0],s[1]).add(s[0]),c=Ym);let h=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(qm.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=qm),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(h),d),b=Math.pow(h.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(u),d);b<1e-4&&(b=1),m<1e-4&&(m=b),g<1e-4&&(g=b),Qh.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,m,b,g),jh.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,m,b,g),Kh.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,m,b,g)}else this.curveType==="catmullrom"&&(Qh.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),jh.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),Kh.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return n.set(Qh.calc(l),jh.calc(l),Kh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new O().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Qm(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function jx(i,e){let t=1-i;return t*t*e}function Kx(i,e){return 2*(1-i)*i*e}function Zx(i,e){return i*i*e}function Qo(i,e,t,n){return jx(i,e)+Kx(i,t)+Zx(i,n)}function Jx(i,e){let t=1-i;return t*t*t*e}function $x(i,e){let t=1-i;return 3*t*t*i*e}function eb(i,e){return 3*(1-i)*i*i*e}function tb(i,e){return i*i*i*e}function jo(i,e,t,n,s){return Jx(i,e)+$x(i,t)+eb(i,n)+tb(i,s)}var ll=class extends Bn{constructor(e=new ae,t=new ae,n=new ae,s=new ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ae){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(jo(e,s.x,r.x,a.x,o.x),jo(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},kc=class extends Bn{constructor(e=new O,t=new O,n=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new O){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(jo(e,s.x,r.x,a.x,o.x),jo(e,s.y,r.y,a.y,o.y),jo(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},cl=class extends Bn{constructor(e=new ae,t=new ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ae){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},zc=class extends Bn{constructor(e=new O,t=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new O){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new O){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ul=class extends Bn{constructor(e=new ae,t=new ae,n=new ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ae){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Qo(e,s.x,r.x,a.x),Qo(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},hl=class extends Bn{constructor(e=new O,t=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new O){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Qo(e,s.x,r.x,a.x),Qo(e,s.y,r.y,a.y),Qo(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ta=class extends Bn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ae){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return n.set(Qm(o,l.x,c.x,u.x,h.x),Qm(o,l.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ae().fromArray(s))}return this}},Gc=Object.freeze({__proto__:null,ArcCurve:Oc,CatmullRomCurve3:sr,CubicBezierCurve:ll,CubicBezierCurve3:kc,EllipseCurve:io,LineCurve:cl,LineCurve3:zc,QuadraticBezierCurve:ul,QuadraticBezierCurve3:hl,SplineCurve:ta}),Hc=class extends Bn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Gc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Gc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},fl=class extends Hc{constructor(e){super(),this.type="Path",this.currentPoint=new ae,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new cl(this.currentPoint.clone(),new ae(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new ul(this.currentPoint.clone(),new ae(e,t),new ae(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new ll(this.currentPoint.clone(),new ae(e,t),new ae(n,s),new ae(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ta(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new io(e,t,n,s,r,a,o,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},rr=class extends fl{constructor(e){super(e),this.uuid=fs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new fl().fromJSON(s))}return this}};function ib(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=qg(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=ob(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let u=o,h=l;for(let f=t;f<s;f+=t){let d=i[f],m=i[f+1];d<o&&(o=d),m<l&&(l=m),d>u&&(u=d),m>h&&(h=m)}c=Math.max(u-o,h-l),c=c!==0?32767/c:0}return dl(r,a,t,o,l,c,0),a}function qg(i,e,t,n,s){let r;if(s===xb(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=jm(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=jm(a/n|0,i[a],i[a+1],r);return r&&no(r,r.next)&&(ml(r),r=r.next),r}function ia(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(no(t,t.next)||ui(t.prev,t,t.next)===0)){if(ml(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function dl(i,e,t,n,s,r,a){if(!i)return;!a&&r&&fb(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?sb(i,n,s,r):nb(i)){e.push(l.i,i.i,c.i),ml(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=rb(ia(i),e),dl(i,e,t,n,s,r,2)):a===2&&ab(i,e,t,n,s,r):dl(ia(i),e,t,n,s,r,1);break}}}function nb(i){let e=i.prev,t=i,n=i.next;if(ui(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,u=Math.min(s,r,a),h=Math.min(o,l,c),f=Math.max(s,r,a),d=Math.max(o,l,c),m=n.next;for(;m!==e;){if(m.x>=u&&m.x<=f&&m.y>=h&&m.y<=d&&Wo(s,o,r,l,a,c,m.x,m.y)&&ui(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function sb(i,e,t,n){let s=i.prev,r=i,a=i.next;if(ui(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,h=r.y,f=a.y,d=Math.min(o,l,c),m=Math.min(u,h,f),b=Math.max(o,l,c),g=Math.max(u,h,f),p=af(d,m,e,t,n),x=af(b,g,e,t,n),S=i.prevZ,y=i.nextZ;for(;S&&S.z>=p&&y&&y.z<=x;){if(S.x>=d&&S.x<=b&&S.y>=m&&S.y<=g&&S!==s&&S!==a&&Wo(o,u,l,h,c,f,S.x,S.y)&&ui(S.prev,S,S.next)>=0||(S=S.prevZ,y.x>=d&&y.x<=b&&y.y>=m&&y.y<=g&&y!==s&&y!==a&&Wo(o,u,l,h,c,f,y.x,y.y)&&ui(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;S&&S.z>=p;){if(S.x>=d&&S.x<=b&&S.y>=m&&S.y<=g&&S!==s&&S!==a&&Wo(o,u,l,h,c,f,S.x,S.y)&&ui(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;y&&y.z<=x;){if(y.x>=d&&y.x<=b&&y.y>=m&&y.y<=g&&y!==s&&y!==a&&Wo(o,u,l,h,c,f,y.x,y.y)&&ui(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function rb(i,e){let t=i;do{let n=t.prev,s=t.next.next;!no(n,s)&&Qg(n,t,t.next,s)&&pl(n,s)&&pl(s,n)&&(e.push(n.i,t.i,s.i),ml(t),ml(t.next),t=i=s),t=t.next}while(t!==i);return ia(t)}function ab(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&mb(a,o)){let l=jg(a,o);a=ia(a,a.next),l=ia(l,l.next),dl(a,e,t,n,s,r,0),dl(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function ob(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=qg(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(pb(c))}s.sort(lb);for(let r=0;r<s.length;r++)t=cb(s[r],t);return t}function lb(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function cb(i,e){let t=ub(i,e);if(!t)return e;let n=jg(t,i);return ia(n,n.next),ia(t,t.next)}function ub(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(no(i,t))return t;do{if(no(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,a=t.x<t.next.x?t:t.next,h===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Yg(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let h=Math.abs(s-t.y)/(n-t.x);pl(t,i)&&(h<u||h===u&&(t.x>a.x||t.x===a.x&&hb(a,t)))&&(a=t,u=h)}t=t.next}while(t!==o);return a}function hb(i,e){return ui(i.prev,i,e.prev)<0&&ui(e.next,i,i.next)<0}function fb(i,e,t,n){let s=i;do s.z===0&&(s.z=af(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,db(s)}function db(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function af(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function pb(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Yg(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Wo(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Yg(i,e,t,n,s,r,a,o)}function mb(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!gb(i,e)&&(pl(i,e)&&pl(e,i)&&vb(i,e)&&(ui(i.prev,i,e.prev)||ui(i,e.prev,e))||no(i,e)&&ui(i.prev,i,i.next)>0&&ui(e.prev,e,e.next)>0)}function ui(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function no(i,e){return i.x===e.x&&i.y===e.y}function Qg(i,e,t,n){let s=Sc(ui(i,e,t)),r=Sc(ui(i,e,n)),a=Sc(ui(t,n,i)),o=Sc(ui(t,n,e));return!!(s!==r&&a!==o||s===0&&yc(i,t,e)||r===0&&yc(i,n,e)||a===0&&yc(t,i,n)||o===0&&yc(t,e,n))}function yc(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Sc(i){return i>0?1:i<0?-1:0}function gb(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Qg(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function pl(i,e){return ui(i.prev,i,i.next)<0?ui(i,e,i.next)>=0&&ui(i,i.prev,e)>=0:ui(i,e,i.prev)<0||ui(i,i.next,e)<0}function vb(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function jg(i,e){let t=of(i.i,i.x,i.y),n=of(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function jm(i,e,t,n){let s=of(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ml(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function of(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function xb(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var lf=class{static triangulate(e,t,n=2){return ib(e,t,n)}},Ms=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Km(e),Zm(n,e);let a=e.length;t.forEach(Km);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Zm(n,t[l]);let o=lf.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Km(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Zm(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var na=class i extends Tt{constructor(e=new rr([new ae(.5,.5),new ae(-.5,.5),new ae(-.5,-.5),new ae(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new lt(s,3)),this.setAttribute("uv",new lt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,b=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:bb,S,y=!1,T,M,v,A;if(p){S=p.getSpacedPoints(u),y=!0,f=!1;let te=p.isCatmullRomCurve3?p.closed:!1;T=p.computeFrenetFrames(u,te),M=new O,v=new O,A=new O}f||(g=0,d=0,m=0,b=0);let I=o.extractPoints(c),w=I.shape,E=I.holes;if(!Ms.isClockWise(w)){w=w.reverse();for(let te=0,me=E.length;te<me;te++){let ue=E[te];Ms.isClockWise(ue)&&(E[te]=ue.reverse())}}function B(te){let ue=10000000000000001e-36,ye=te[0];for(let ve=1;ve<=te.length;ve++){let Oe=ve%te.length,Ee=te[Oe],ut=Ee.x-ye.x,Be=Ee.y-ye.y,Ke=ut*ut+Be*Be,G=Math.max(Math.abs(Ee.x),Math.abs(Ee.y),Math.abs(ye.x),Math.abs(ye.y)),Gt=ue*G*G;if(Ke<=Gt){te.splice(Oe,1),ve--;continue}ye=Ee}}B(w),E.forEach(B);let P=E.length,V=w;for(let te=0;te<P;te++){let me=E[te];w=w.concat(me)}function z(te,me,ue){return me||rt("ExtrudeGeometry: vec does not exist"),te.clone().addScaledVector(me,ue)}let H=w.length;function J(te,me,ue){let ye,ve,Oe,Ee=te.x-me.x,ut=te.y-me.y,Be=ue.x-te.x,Ke=ue.y-te.y,G=Ee*Ee+ut*ut,Gt=Ee*Ke-ut*Be;if(Math.abs(Gt)>Number.EPSILON){let st=Math.sqrt(G),bt=Math.sqrt(Be*Be+Ke*Ke),Ae=me.x-ut/st,Bt=me.y+Ee/st,We=ue.x-Ke/bt,Te=ue.y+Be/bt,L=((We-Ae)*Ke-(Te-Bt)*Be)/(Ee*Ke-ut*Be);ye=Ae+Ee*L-te.x,ve=Bt+ut*L-te.y;let _=ye*ye+ve*ve;if(_<=2)return new ae(ye,ve);Oe=Math.sqrt(_/2)}else{let st=!1;Ee>Number.EPSILON?Be>Number.EPSILON&&(st=!0):Ee<-Number.EPSILON?Be<-Number.EPSILON&&(st=!0):Math.sign(ut)===Math.sign(Ke)&&(st=!0),st?(ye=-ut,ve=Ee,Oe=Math.sqrt(G)):(ye=Ee,ve=ut,Oe=Math.sqrt(G/2))}return new ae(ye/Oe,ve/Oe)}let U=[];for(let te=0,me=V.length,ue=me-1,ye=te+1;te<me;te++,ue++,ye++)ue===me&&(ue=0),ye===me&&(ye=0),U[te]=J(V[te],V[ue],V[ye]);let X=[],K,j=U.concat();for(let te=0,me=P;te<me;te++){let ue=E[te];K=[];for(let ye=0,ve=ue.length,Oe=ve-1,Ee=ye+1;ye<ve;ye++,Oe++,Ee++)Oe===ve&&(Oe=0),Ee===ve&&(Ee=0),K[ye]=J(ue[ye],ue[Oe],ue[Ee]);X.push(K),j=j.concat(K)}let F;if(g===0)F=Ms.triangulateShape(V,E);else{let te=[],me=[];for(let ue=0;ue<g;ue++){let ye=ue/g,ve=d*Math.cos(ye*Math.PI/2),Oe=m*Math.sin(ye*Math.PI/2)+b;for(let Ee=0,ut=V.length;Ee<ut;Ee++){let Be=z(V[Ee],U[Ee],Oe);se(Be.x,Be.y,-ve),ye===0&&te.push(Be)}for(let Ee=0,ut=P;Ee<ut;Ee++){let Be=E[Ee];K=X[Ee];let Ke=[];for(let G=0,Gt=Be.length;G<Gt;G++){let st=z(Be[G],K[G],Oe);se(st.x,st.y,-ve),ye===0&&Ke.push(st)}ye===0&&me.push(Ke)}}F=Ms.triangulateShape(te,me)}let C=F.length,k=m+b;for(let te=0;te<H;te++){let me=f?z(w[te],j[te],k):w[te];y?(v.copy(T.normals[0]).multiplyScalar(me.x),M.copy(T.binormals[0]).multiplyScalar(me.y),A.copy(S[0]).add(v).add(M),se(A.x,A.y,A.z)):se(me.x,me.y,0)}for(let te=1;te<=u;te++)for(let me=0;me<H;me++){let ue=f?z(w[me],j[me],k):w[me];y?(v.copy(T.normals[te]).multiplyScalar(ue.x),M.copy(T.binormals[te]).multiplyScalar(ue.y),A.copy(S[te]).add(v).add(M),se(A.x,A.y,A.z)):se(ue.x,ue.y,h/u*te)}for(let te=g-1;te>=0;te--){let me=te/g,ue=d*Math.cos(me*Math.PI/2),ye=m*Math.sin(me*Math.PI/2)+b;for(let ve=0,Oe=V.length;ve<Oe;ve++){let Ee=z(V[ve],U[ve],ye);se(Ee.x,Ee.y,h+ue)}for(let ve=0,Oe=E.length;ve<Oe;ve++){let Ee=E[ve];K=X[ve];for(let ut=0,Be=Ee.length;ut<Be;ut++){let Ke=z(Ee[ut],K[ut],ye);y?se(Ke.x,Ke.y+S[u-1].y,S[u-1].x+ue):se(Ke.x,Ke.y,h+ue)}}}q(),ee();function q(){let te=s.length/3;if(f){let me=0,ue=H*me;for(let ye=0;ye<C;ye++){let ve=F[ye];fe(ve[2]+ue,ve[1]+ue,ve[0]+ue)}me=u+g*2,ue=H*me;for(let ye=0;ye<C;ye++){let ve=F[ye];fe(ve[0]+ue,ve[1]+ue,ve[2]+ue)}}else{for(let me=0;me<C;me++){let ue=F[me];fe(ue[2],ue[1],ue[0])}for(let me=0;me<C;me++){let ue=F[me];fe(ue[0]+H*u,ue[1]+H*u,ue[2]+H*u)}}n.addGroup(te,s.length/3-te,0)}function ee(){let te=s.length/3,me=0;Z(V,me),me+=V.length;for(let ue=0,ye=E.length;ue<ye;ue++){let ve=E[ue];Z(ve,me),me+=ve.length}n.addGroup(te,s.length/3-te,1)}function Z(te,me){let ue=te.length;for(;--ue>=0;){let ye=ue,ve=ue-1;ve<0&&(ve=te.length-1);for(let Oe=0,Ee=u+g*2;Oe<Ee;Oe++){let ut=H*Oe,Be=H*(Oe+1),Ke=me+ye+ut,G=me+ve+ut,Gt=me+ve+Be,st=me+ye+Be;pe(Ke,G,Gt,st)}}}function se(te,me,ue){l.push(te),l.push(me),l.push(ue)}function fe(te,me,ue){be(te),be(me),be(ue);let ye=s.length/3,ve=x.generateTopUV(n,s,ye-3,ye-2,ye-1);_e(ve[0]),_e(ve[1]),_e(ve[2])}function pe(te,me,ue,ye){be(te),be(me),be(ye),be(me),be(ue),be(ye);let ve=s.length/3,Oe=x.generateSideWallUV(n,s,ve-6,ve-3,ve-2,ve-1);_e(Oe[0]),_e(Oe[1]),_e(Oe[3]),_e(Oe[1]),_e(Oe[2]),_e(Oe[3])}function be(te){s.push(l[te*3+0]),s.push(l[te*3+1]),s.push(l[te*3+2])}function _e(te){r.push(te.x),r.push(te.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return yb(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Gc[s.type]().fromJSON(s)),new i(n,e.options)}},bb={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],u=e[s*3+1];return[new ae(r,a),new ae(o,l),new ae(c,u)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],h=e[n*3+2],f=e[s*3],d=e[s*3+1],m=e[s*3+2],b=e[r*3],g=e[r*3+1],p=e[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new ae(a,1-l),new ae(c,1-h),new ae(f,1-m),new ae(b,1-p)]:[new ae(o,1-l),new ae(u,1-h),new ae(d,1-m),new ae(g,1-p)]}};function yb(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var sa=class i extends Tt{constructor(e=[new ae(0,-.5),new ae(.5,0),new ae(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=St(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],u=1/t,h=new O,f=new ae,d=new O,m=new O,b=new O,g=0,p=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:g=e[x+1].x-e[x].x,p=e[x+1].y-e[x].y,d.x=p*1,d.y=-g,d.z=p*0,b.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:b.normalize(),l.push(b.x,b.y,b.z);break;default:g=e[x+1].x-e[x].x,p=e[x+1].y-e[x].y,d.x=p*1,d.y=-g,d.z=p*0,m.copy(d),d.x+=b.x,d.y+=b.y,d.z+=b.z,d.normalize(),l.push(d.x,d.y,d.z),b.copy(m)}for(let x=0;x<=t;x++){let S=n+x*u*s,y=Math.sin(S),T=Math.cos(S);for(let M=0;M<=e.length-1;M++){h.x=e[M].x*y,h.y=e[M].y,h.z=e[M].x*T,a.push(h.x,h.y,h.z),f.x=x/t,f.y=M/(e.length-1),o.push(f.x,f.y);let v=l[3*M+0]*y,A=l[3*M+1],I=l[3*M+0]*T;c.push(v,A,I)}}for(let x=0;x<t;x++)for(let S=0;S<e.length-1;S++){let y=S+x*e.length,T=y,M=y+e.length,v=y+e.length+1,A=y+1;r.push(T,M,A),r.push(v,A,M)}this.setIndex(r),this.setAttribute("position",new lt(a,3)),this.setAttribute("uv",new lt(o,2)),this.setAttribute("normal",new lt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Ct=class i extends Tt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,h=e/o,f=t/l,d=[],m=[],b=[],g=[];for(let p=0;p<u;p++){let x=p*f-a;for(let S=0;S<c;S++){let y=S*h-r;m.push(y,-x,0),b.push(0,0,1),g.push(S/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<o;x++){let S=x+c*p,y=x+c*(p+1),T=x+1+c*(p+1),M=x+1+c*p;d.push(S,y,M),d.push(y,T,M)}this.setIndex(d),this.setAttribute("position",new lt(m,3)),this.setAttribute("normal",new lt(b,3)),this.setAttribute("uv",new lt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Es=class i extends Tt{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],u=[],h=e,f=(t-e)/s,d=new O,m=new ae;for(let b=0;b<=s;b++){for(let g=0;g<=n;g++){let p=r+g/n*a;d.x=h*Math.cos(p),d.y=h*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),m.x=(d.x/t+1)/2,m.y=(d.y/t+1)/2,u.push(m.x,m.y)}h+=f}for(let b=0;b<s;b++){let g=b*(n+1);for(let p=0;p<n;p++){let x=p+g,S=x,y=x+n+1,T=x+n+2,M=x+1;o.push(S,y,M),o.push(y,T,M)}}this.setIndex(o),this.setAttribute("position",new lt(l,3)),this.setAttribute("normal",new lt(c,3)),this.setAttribute("uv",new lt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},gl=class i extends Tt{constructor(e=new rr([new ae(0,.5),new ae(-.5,-.5),new ae(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(o,l,u),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new lt(s,3)),this.setAttribute("normal",new lt(r,3)),this.setAttribute("uv",new lt(a,2));function c(u){let h=s.length/3,f=u.extractPoints(t),d=f.shape,m=f.holes;Ms.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,p=m.length;g<p;g++){let x=m[g];Ms.isClockWise(x)===!0&&(m[g]=x.reverse())}let b=Ms.triangulateShape(d,m);for(let g=0,p=m.length;g<p;g++){let x=m[g];d=d.concat(x)}for(let g=0,p=d.length;g<p;g++){let x=d[g];s.push(x.x,x.y,0),r.push(0,0,1),a.push(x.x,x.y)}for(let g=0,p=b.length;g<p;g++){let x=b[g],S=x[0]+h,y=x[1]+h,T=x[2]+h;n.push(S,y,T),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Sb(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};function Sb(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var Sn=class i extends Tt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],h=new O,f=new O,d=[],m=[],b=[],g=[];for(let p=0;p<=n;p++){let x=[],S=p/n,y=a+S*o,T=e*Math.cos(y),M=Math.sqrt(e*e-T*T),v=0;p===0&&a===0?v=.5/t:p===n&&l===Math.PI&&(v=-.5/t);for(let A=0;A<=t;A++){let I=A/t,w=s+I*r;h.x=-M*Math.cos(w),h.y=T,h.z=M*Math.sin(w),m.push(h.x,h.y,h.z),f.copy(h).normalize(),b.push(f.x,f.y,f.z),g.push(I+v,1-S),x.push(c++)}u.push(x)}for(let p=0;p<n;p++)for(let x=0;x<t;x++){let S=u[p][x+1],y=u[p][x],T=u[p+1][x],M=u[p+1][x+1];(p!==0||a>0)&&d.push(S,y,M),(p!==n-1||l<Math.PI)&&d.push(y,T,M)}this.setIndex(d),this.setAttribute("position",new lt(m,3)),this.setAttribute("normal",new lt(b,3)),this.setAttribute("uv",new lt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Nn=class i extends Tt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],u=[],h=[],f=new O,d=new O,m=new O;for(let b=0;b<=n;b++){let g=a+b/n*o;for(let p=0;p<=s;p++){let x=p/s*r;d.x=(e+t*Math.cos(g))*Math.cos(x),d.y=(e+t*Math.cos(g))*Math.sin(x),d.z=t*Math.sin(g),c.push(d.x,d.y,d.z),f.x=e*Math.cos(x),f.y=e*Math.sin(x),m.subVectors(d,f).normalize(),u.push(m.x,m.y,m.z),h.push(p/s),h.push(b/n)}}for(let b=1;b<=n;b++)for(let g=1;g<=s;g++){let p=(s+1)*b+g-1,x=(s+1)*(b-1)+g-1,S=(s+1)*(b-1)+g,y=(s+1)*b+g;l.push(p,x,y),l.push(x,S,y)}this.setIndex(l),this.setAttribute("position",new lt(c,3)),this.setAttribute("normal",new lt(u,3)),this.setAttribute("uv",new lt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var so=class i extends Tt{constructor(e=new hl(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new O,l=new O,c=new ae,u=new O,h=[],f=[],d=[],m=[];b(),this.setIndex(m),this.setAttribute("position",new lt(h,3)),this.setAttribute("normal",new lt(f,3)),this.setAttribute("uv",new lt(d,2));function b(){for(let S=0;S<t;S++)g(S);g(r===!1?t:0),x(),p()}function g(S){u=e.getPointAt(S/t,u);let y=a.normals[S],T=a.binormals[S];for(let M=0;M<=s;M++){let v=M/s*Math.PI*2,A=Math.sin(v),I=-Math.cos(v);l.x=I*y.x+A*T.x,l.y=I*y.y+A*T.y,l.z=I*y.z+A*T.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=u.x+n*l.x,o.y=u.y+n*l.y,o.z=u.z+n*l.z,h.push(o.x,o.y,o.z)}}function p(){for(let S=1;S<=t;S++)for(let y=1;y<=s;y++){let T=(s+1)*(S-1)+(y-1),M=(s+1)*S+(y-1),v=(s+1)*S+y,A=(s+1)*(S-1)+y;m.push(T,M,A),m.push(M,v,A)}}function x(){for(let S=0;S<=t;S++)for(let y=0;y<=s;y++)c.x=S/t,c.y=y/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Gc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function ua(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Jm(s))s.isRenderTargetTexture?(Je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Jm(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function rn(i){let e={};for(let t=0;t<i.length;t++){let n=ua(i[t]);for(let s in n)e[s]=n[s]}return e}function Jm(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Mb(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Yf(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Mt.workingColorSpace}var Kg={clone:ua,merge:rn},Ab=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Tb=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ht=class extends Ui{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ab,this.fragmentShader=Tb,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ua(e.uniforms),this.uniformsGroups=Mb(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ne().setHex(s.value);break;case"v2":this.uniforms[n].value=new ae().fromArray(s.value);break;case"v3":this.uniforms[n].value=new O().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ut().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ot().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ve().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Vc=class extends ht{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},sn=class extends Ui{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ne(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ou,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new tr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ti=class extends sn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ae(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return St(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ne(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ne(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ne(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Qr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Qr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var ro=class extends Ui{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Is,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Wc=class extends Ui{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ar(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Xo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function wb(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function $m(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let l=0;l!==e;++l)s[a++]=i[o+l]}return s}function _b(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var Rs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];i:{e:{let a;t:{n:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break n;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break i}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Xc=class extends Rs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:tf,endingEnd:tf}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case nf:r=e,o=2*t-n;break;case sf:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case nf:a=e,l=2*n-t;break;case sf:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-t)/(s-t),b=m*m,g=b*m,p=-f*g+2*f*b-f*m,x=(1+f)*g+(-1.5-2*f)*b+(-.5+f)*m+1,S=(-1-d)*g+(1.5+d)*b+.5*m,y=d*g-d*b;for(let T=0;T!==o;++T)r[T]=p*a[u+T]+x*a[c+T]+S*a[l+T]+y*a[h+T];return r}},qc=class extends Rs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(s-t),h=1-u;for(let f=0;f!==o;++f)r[f]=a[c+f]*h+a[l+f]*u;return r}},Yc=class extends Rs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Qc=class extends Rs{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,h=this.outTangents;if(!u||!h){let m=(n-t)/(s-t),b=1-m;for(let g=0;g!==o;++g)r[g]=a[c+g]*b+a[l+g]*m;return r}let f=o*2,d=e-1;for(let m=0;m!==o;++m){let b=a[c+m],g=a[l+m],p=d*f+m*2,x=h[p],S=h[p+1],y=e*f+m*2,T=u[y],M=u[y+1],v=Rb(n,t,x,T,s);r[m]=Zg(v,b,S,M,g)}return r}};function Zg(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Eb(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Rb(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Zg(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Eb(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Mn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ar(t,this.TimeBufferType),this.values=Ar(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ar(e.times,Array),values:Ar(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Xo(e.settings)&&(n.settings={inTangents:Ar(e.settings.inTangents,Array),outTangents:Ar(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Yc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new qc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Xc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Qc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case jr:t=this.InterpolantFactoryMethodDiscrete;break;case Kr:t=this.InterpolantFactoryMethodLinear;break;case Tc:t=this.InterpolantFactoryMethodSmooth;break;case ef:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Je("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return jr;case this.InterpolantFactoryMethodLinear:return Kr;case this.InterpolantFactoryMethodSmooth:return Tc;case this.InterpolantFactoryMethodBezier:return ef}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Xo(this.settings)&&(eg(this.settings.inTangents,e),eg(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Xo(this.settings)&&(tg(this.settings.inTangents,e),tg(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(rt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(rt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){rt("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){rt("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&fx(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){rt("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Tc,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let h=o*n,f=h-n,d=h+n;for(let m=0;m!==n;++m){let b=t[h+m];if(b!==t[f+m]||b!==t[d+m]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*n,f=a*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Xo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function eg(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function tg(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Mn.prototype.ValueTypeName="";Mn.prototype.TimeBufferType=Float32Array;Mn.prototype.ValueBufferType=Float32Array;Mn.prototype.DefaultInterpolation=Kr;var ar=class extends Mn{constructor(e,t,n){super(e,t,n)}};ar.prototype.ValueTypeName="bool";ar.prototype.ValueBufferType=Array;ar.prototype.DefaultInterpolation=jr;ar.prototype.InterpolantFactoryMethodLinear=void 0;ar.prototype.InterpolantFactoryMethodSmooth=void 0;var vl=class extends Mn{constructor(e,t,n,s){super(e,t,n,s)}};vl.prototype.ValueTypeName="color";var or=class extends Mn{constructor(e,t,n,s){super(e,t,n,s)}};or.prototype.ValueTypeName="number";var jc=class extends Rs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)Un.slerpFlat(r,0,a,c-o,a,c,l);return r}},lr=class extends Mn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new jc(this.times,this.values,this.getValueSize(),e)}};lr.prototype.ValueTypeName="quaternion";lr.prototype.InterpolantFactoryMethodSmooth=void 0;var cr=class extends Mn{constructor(e,t,n){super(e,t,n)}};cr.prototype.ValueTypeName="string";cr.prototype.ValueBufferType=Array;cr.prototype.DefaultInterpolation=jr;cr.prototype.InterpolantFactoryMethodLinear=void 0;cr.prototype.InterpolantFactoryMethodSmooth=void 0;var Cr=class extends Mn{constructor(e,t,n,s){super(e,t,n,s)}};Cr.prototype.ValueTypeName="vector";var xl=class{constructor(e="",t=-1,n=[],s=Lg){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=fs(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Db(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(Mn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let u=wb(l);l=$m(l,1,u),c=$m(c,1,u),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new or(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],u=c.name.match(r);if(u&&u.length>1){let h=u[1],f=s[h];f||(s[h]=f=[]),f.push(c)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Cb(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return or;case"vector":case"vector2":case"vector3":case"vector4":return Cr;case"color":return vl;case"quaternion":return lr;case"bool":case"boolean":return ar;case"string":return cr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Db(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Cb(i.type);if(i.times===void 0){let n=[],s=[];_b(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),Xo(i.settings)&&(t.settings={inTangents:Ar(i.settings.inTangents,Float32Array),outTangents:Ar(i.settings.outTangents,Float32Array)}),t}var As={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(ig(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!ig(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function ig(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Kc=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],m=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Jg=new Kc,Cs=class{constructor(e){this.manager=e!==void 0?e:Jg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Cs.DEFAULT_MATERIAL_NAME="__DEFAULT";var $s={},cf=class extends Error{constructor(e,t){super(e),this.response=t}},ao=class extends Cs{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=As.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if($s[e]!==void 0){$s[e].push({onLoad:t,onProgress:n,onError:s});return}$s[e]=[],$s[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Je("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=$s[e],h=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,m=d!==0,b=0,g=new ReadableStream({start(p){x();function x(){h.read().then(({done:S,value:y})=>{if(S)p.close();else{b+=y.byteLength;let T=new ProgressEvent("progress",{lengthComputable:m,loaded:b,total:d});for(let M=0,v=u.length;M<v;M++){let A=u[M];A.onProgress&&A.onProgress(T)}p.enqueue(y),x()}},S=>{p.error(S)})}}});return new Response(g)}else throw new cf(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return c.json();default:if(o==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(o),f=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(m=>d.decode(m))}}}).then(c=>{As.add(`file:${e}`,c);let u=$s[e];delete $s[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onLoad&&d.onLoad(c)}}).catch(c=>{let u=$s[e];if(u===void 0)throw this.manager.itemError(e),c;delete $s[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Oa=new WeakMap,Zc=class extends Cs{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=As.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let h=Oa.get(a);h===void 0&&(h=[],Oa.set(a,h)),h.push({onLoad:t,onError:s})}return a}let o=qa("img");function l(){u(),t&&t(this);let h=Oa.get(this)||[];for(let f=0;f<h.length;f++){let d=h[f];d.onLoad&&d.onLoad(this)}Oa.delete(this),r.manager.itemEnd(e)}function c(h){u(),s&&s(h),As.remove(`image:${e}`);let f=Oa.get(this)||[];for(let d=0;d<f.length;d++){let m=f[d];m.onError&&m.onError(h)}Oa.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),As.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var bl=class extends Cs{constructor(e){super(e)}load(e,t,n,s){let r=new ii,a=new Zc(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},oo=class extends ei{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ne(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var Zh=new Ve,ng=new O,sg=new O,lo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ae(512,512),this.mapType=Qt,this.map=null,this.mapPass=null,this.matrix=new Ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _r,this._frameExtents=new ae(1,1),this._viewportCount=1,this._viewports=[new Ut(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;ng.setFromMatrixPosition(e.matrixWorld),t.position.copy(ng),sg.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(sg),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Zh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Zh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Xa||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Zh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Mc=new O,Ac=new Un,Ss=new O,yl=class extends ei{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ve,this.projectionMatrix=new Ve,this.projectionMatrixInverse=new Ve,this.coordinateSystem=Xn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Mc,Ac,Ss),Ss.x===1&&Ss.y===1&&Ss.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Mc,Ac,Ss.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Mc,Ac,Ss),Ss.x===1&&Ss.y===1&&Ss.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Mc,Ac,Ss.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Mr=new O,rg=new ae,ag=new ae,mi=class extends yl{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Zr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(qo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Zr*2*Math.atan(Math.tan(qo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Mr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Mr.x,Mr.y).multiplyScalar(-e/Mr.z),Mr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Mr.x,Mr.y).multiplyScalar(-e/Mr.z)}getViewSize(e,t){return this.getViewBounds(e,rg,ag),t.subVectors(ag,rg)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(qo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},uf=class extends lo{constructor(){super(new mi(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Zr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Ds=class extends oo{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ei.DEFAULT_UP),this.updateMatrix(),this.target=new ei,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new uf}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},hf=class extends lo{constructor(){super(new mi(90,1,.5,500)),this.isPointLightShadow=!0}},cs=class extends oo{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new hf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},us=class extends yl{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ff=class extends lo{constructor(){super(new us(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Dr=class extends oo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ei.DEFAULT_UP),this.updateMatrix(),this.target=new ei,this.shadow=new ff}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ur=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Jh=new WeakMap,Sl=class extends Cs{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Je("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Je("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=As.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{Jh.has(a)===!0?(s&&s(Jh.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return As.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Jh.set(l,c),As.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});As.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ka=-90,za=1,co=class extends ei{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new mi(ka,za,e,t);s.layers=this.layers,this.add(s);let r=new mi(ka,za,e,t);r.layers=this.layers,this.add(r);let a=new mi(ka,za,e,t);a.layers=this.layers,this.add(a);let o=new mi(ka,za,e,t);o.layers=this.layers,this.add(o);let l=new mi(ka,za,e,t);l.layers=this.layers,this.add(l);let c=new mi(ka,za,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Xn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Xa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let b=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=b,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Jc=class extends mi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Qf="\\[\\]\\.:\\/",Pb=new RegExp("["+Qf+"]","g"),jf="[^"+Qf+"]",Ib="[^"+Qf.replace("\\.","")+"]",Lb=/((?:WC+[\/:])*)/.source.replace("WC",jf),Fb=/(WCOD+)?/.source.replace("WCOD",Ib),Ub=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",jf),Bb=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",jf),Nb=new RegExp("^"+Lb+Fb+Ub+Bb+"$"),Ob=["material","materials","bones","map"],df=class{constructor(e,t,n){let s=n||Zt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Zt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Pb,"")}static parseTrackName(e){let t=Nb.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Ob.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Je("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){rt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){rt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){rt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){rt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){rt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;rt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Zt.Composite=df;Zt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Zt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Zt.prototype.GetterByBindingType=[Zt.prototype._getValue_direct,Zt.prototype._getValue_array,Zt.prototype._getValue_arrayElement,Zt.prototype._getValue_toArray];Zt.prototype.SetterByBindingTypeAndVersioning=[[Zt.prototype._setValue_direct,Zt.prototype._setValue_direct_setNeedsUpdate,Zt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Zt.prototype._setValue_array,Zt.prototype._setValue_array_setNeedsUpdate,Zt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Zt.prototype._setValue_arrayElement,Zt.prototype._setValue_arrayElement_setNeedsUpdate,Zt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Zt.prototype._setValue_fromArray,Zt.prototype._setValue_fromArray_setNeedsUpdate,Zt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var v_=new Float32Array(1);var et=class i{constructor(e){this.value=e}clone(){return new i(this.value.clone===void 0?this.value:this.value.clone())}};var og=new Ve,Ml=class{constructor(e,t,n=0,s=1/0){this.ray=new wr(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new ja,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):rt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return og.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(og),this}intersectObject(e,t=!0,n=[]){return pf(e,this,n,t),n.sort(lg),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)pf(e[s],this,n,t);return n.sort(lg),n}};function lg(i,e){return i.distance-e.distance}function pf(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)pf(r[a],e,t,!0)}}var mf=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function Kf(i,e,t,n){let s=kb(n);switch(t){case Ff:return i*e;case ca:return i*e/s.components*s.byteLength;case ru:return i*e/s.components*s.byteLength;case Pr:return i*e*2/s.components*s.byteLength;case au:return i*e*2/s.components*s.byteLength;case Uf:return i*e*3/s.components*s.byteLength;case _i:return i*e*4/s.components*s.byteLength;case ou:return i*e*4/s.components*s.byteLength;case Al:case Tl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case wl:case _l:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case cu:case hu:return Math.max(i,16)*Math.max(e,8)/4;case lu:case uu:return Math.max(i,8)*Math.max(e,8)/2;case fu:case du:case mu:case gu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case pu:case El:case vu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case xu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case bu:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case yu:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Su:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Mu:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Au:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Tu:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case wu:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case _u:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Eu:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ru:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Cu:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Du:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Pu:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Iu:case Lu:case Fu:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Uu:case Bu:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Rl:case Nu:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function kb(i){switch(i){case Qt:case Df:return{byteLength:1,components:1};case mo:case Pf:case wi:return{byteLength:2,components:1};case nu:case su:return{byteLength:2,components:4};case On:case iu:case Ni:return{byteLength:4,components:1};case If:case Lf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function y0(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function zb(i){let e=new WeakMap;function t(o,l){let c=o.array,u=o.usage,h=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,u),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,o),h.length===0)i.bufferSubData(c,0,u);else{h.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<h.length;d++){let m=h[f],b=h[d];b.start<=m.start+m.count+1?m.count=Math.max(m.count,b.start+b.count-m.start):(++f,h[f]=b)}h.length=f+1;for(let d=0,m=h.length;d<m;d++){let b=h[d];i.bufferSubData(c,b.start*u.BYTES_PER_ELEMENT,u,b.start,b.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Gb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Hb=`#ifdef USE_ALPHAHASH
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
#endif`,Vb=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Wb=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Xb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,qb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Yb=`#ifdef USE_AOMAP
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
#endif`,Qb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,jb=`#ifdef USE_BATCHING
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
#endif`,Kb=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Zb=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Jb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$b=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,e1=`#ifdef USE_IRIDESCENCE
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
#endif`,t1=`#ifdef USE_BUMPMAP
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
#endif`,i1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,n1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,s1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,r1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,a1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,o1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,l1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,c1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,u1=`#define PI 3.141592653589793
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
} // validated`,h1=`vec3 transformedNormal = objectNormal;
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
#endif`,f1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,d1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,p1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,m1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,g1="gl_FragColor = linearToOutputTexel( gl_FragColor );",v1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,x1=`#ifdef USE_ENVMAP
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
#endif`,b1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,y1=`#ifdef USE_ENVMAP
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
#endif`,S1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,M1=`#ifdef USE_ENVMAP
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
#endif`,A1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,T1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,w1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,E1=`#ifdef USE_GRADIENTMAP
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
}`,R1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,C1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,D1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,P1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,I1=`#ifdef USE_ENVMAP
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
#endif`,L1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,F1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,U1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,B1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,N1=`PhysicalMaterial material;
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
#endif`,O1=`uniform sampler2D dfgLUT;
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
}`,k1=`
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
#endif`,z1=`#if defined( RE_IndirectDiffuse )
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
#endif`,G1=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,H1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,V1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,W1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,X1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,q1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Y1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Q1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,j1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,K1=`#if defined( USE_POINTS_UV )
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
#endif`,Z1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,J1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ey=`#if defined( USE_MORPHCOLORS )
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
#endif`,ty=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,iy=`#ifdef USE_MORPHTARGETS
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
#endif`,ny=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ry=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ay=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,oy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ly=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,cy=`#ifdef USE_NORMALMAP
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
#endif`,uy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,hy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,fy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,dy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,py=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,my=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,gy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,vy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,xy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,by=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,yy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Sy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,My=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ay=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ty=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,wy=`float getShadowMask() {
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
}`,_y=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ey=`#ifdef USE_SKINNING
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
#endif`,Ry=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Cy=`#ifdef USE_SKINNING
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
#endif`,Dy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Py=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Iy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ly=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Fy=`#ifdef USE_TRANSMISSION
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
#endif`,Uy=`#ifdef USE_TRANSMISSION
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
#endif`,By=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ny=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Oy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ky=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,zy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Gy=`uniform sampler2D t2D;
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
}`,Hy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vy=`uniform float backgroundBlurriness;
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
}`,Wy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qy=`#include <common>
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
}`,Yy=`#if DEPTH_PACKING == 3200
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
}`,Qy=`#define DISTANCE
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
}`,jy=`#define DISTANCE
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
}`,Ky=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Zy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jy=`uniform float scale;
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
}`,$y=`uniform vec3 diffuse;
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
}`,eS=`#include <common>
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
}`,tS=`uniform vec3 diffuse;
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
}`,iS=`#define LAMBERT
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
}`,nS=`#define LAMBERT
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
}`,sS=`#define MATCAP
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
}`,rS=`#define MATCAP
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
}`,aS=`#define NORMAL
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
}`,oS=`#define NORMAL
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
}`,lS=`#define PHONG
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
}`,cS=`#define PHONG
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
}`,uS=`#define STANDARD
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
}`,hS=`#define STANDARD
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
}`,fS=`#define TOON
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
}`,dS=`#define TOON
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
}`,pS=`uniform float size;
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
}`,mS=`uniform vec3 diffuse;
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
}`,gS=`#include <common>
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
}`,vS=`uniform vec3 color;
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
}`,xS=`uniform float rotation;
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
}`,bS=`uniform vec3 diffuse;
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
}`,ft={alphahash_fragment:Gb,alphahash_pars_fragment:Hb,alphamap_fragment:Vb,alphamap_pars_fragment:Wb,alphatest_fragment:Xb,alphatest_pars_fragment:qb,aomap_fragment:Yb,aomap_pars_fragment:Qb,batching_pars_vertex:jb,batching_vertex:Kb,begin_vertex:Zb,beginnormal_vertex:Jb,bsdfs:$b,iridescence_fragment:e1,bumpmap_pars_fragment:t1,clipping_planes_fragment:i1,clipping_planes_pars_fragment:n1,clipping_planes_pars_vertex:s1,clipping_planes_vertex:r1,color_fragment:a1,color_pars_fragment:o1,color_pars_vertex:l1,color_vertex:c1,common:u1,defaultnormal_vertex:h1,displacementmap_pars_vertex:f1,displacementmap_vertex:d1,emissivemap_fragment:p1,emissivemap_pars_fragment:m1,colorspace_fragment:g1,colorspace_pars_fragment:v1,envmap_fragment:x1,envmap_common_pars_fragment:b1,envmap_pars_fragment:y1,envmap_pars_vertex:S1,envmap_physical_pars_fragment:I1,envmap_vertex:M1,fog_vertex:A1,fog_pars_vertex:T1,fog_fragment:w1,fog_pars_fragment:_1,gradientmap_pars_fragment:E1,lightmap_pars_fragment:R1,lights_lambert_fragment:C1,lights_lambert_pars_fragment:D1,lights_pars_begin:P1,lights_toon_fragment:L1,lights_toon_pars_fragment:F1,lights_phong_fragment:U1,lights_phong_pars_fragment:B1,lights_physical_fragment:N1,lights_physical_pars_fragment:O1,lights_fragment_begin:k1,lights_fragment_maps:z1,lights_fragment_end:G1,lightprobes_pars_fragment:H1,logdepthbuf_fragment:V1,logdepthbuf_pars_fragment:W1,logdepthbuf_pars_vertex:X1,logdepthbuf_vertex:q1,map_fragment:Y1,map_pars_fragment:Q1,map_particle_fragment:j1,map_particle_pars_fragment:K1,metalnessmap_fragment:Z1,metalnessmap_pars_fragment:J1,morphinstance_vertex:$1,morphcolor_vertex:ey,morphnormal_vertex:ty,morphtarget_pars_vertex:iy,morphtarget_vertex:ny,normal_fragment_begin:sy,normal_fragment_maps:ry,normal_pars_fragment:ay,normal_pars_vertex:oy,normal_vertex:ly,normalmap_pars_fragment:cy,clearcoat_normal_fragment_begin:uy,clearcoat_normal_fragment_maps:hy,clearcoat_pars_fragment:fy,iridescence_pars_fragment:dy,opaque_fragment:py,packing:my,premultiplied_alpha_fragment:gy,project_vertex:vy,dithering_fragment:xy,dithering_pars_fragment:by,roughnessmap_fragment:yy,roughnessmap_pars_fragment:Sy,shadowmap_pars_fragment:My,shadowmap_pars_vertex:Ay,shadowmap_vertex:Ty,shadowmask_pars_fragment:wy,skinbase_vertex:_y,skinning_pars_vertex:Ey,skinning_vertex:Ry,skinnormal_vertex:Cy,specularmap_fragment:Dy,specularmap_pars_fragment:Py,tonemapping_fragment:Iy,tonemapping_pars_fragment:Ly,transmission_fragment:Fy,transmission_pars_fragment:Uy,uv_pars_fragment:By,uv_pars_vertex:Ny,uv_vertex:Oy,worldpos_vertex:ky,background_vert:zy,background_frag:Gy,backgroundCube_vert:Hy,backgroundCube_frag:Vy,cube_vert:Wy,cube_frag:Xy,depth_vert:qy,depth_frag:Yy,distance_vert:Qy,distance_frag:jy,equirect_vert:Ky,equirect_frag:Zy,linedashed_vert:Jy,linedashed_frag:$y,meshbasic_vert:eS,meshbasic_frag:tS,meshlambert_vert:iS,meshlambert_frag:nS,meshmatcap_vert:sS,meshmatcap_frag:rS,meshnormal_vert:aS,meshnormal_frag:oS,meshphong_vert:lS,meshphong_frag:cS,meshphysical_vert:uS,meshphysical_frag:hS,meshtoon_vert:fS,meshtoon_frag:dS,points_vert:pS,points_frag:mS,shadow_vert:gS,shadow_frag:vS,sprite_vert:xS,sprite_frag:bS},ze={common:{diffuse:{value:new Ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ot}},envmap:{envMap:{value:null},envMapRotation:{value:new ot},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ot},normalScale:{value:new ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ne(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0},uvTransform:{value:new ot}},sprite:{diffuse:{value:new Ne(16777215)},opacity:{value:1},center:{value:new ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}}},Fs={basic:{uniforms:rn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.fog]),vertexShader:ft.meshbasic_vert,fragmentShader:ft.meshbasic_frag},lambert:{uniforms:rn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new Ne(0)},envMapIntensity:{value:1}}]),vertexShader:ft.meshlambert_vert,fragmentShader:ft.meshlambert_frag},phong:{uniforms:rn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new Ne(0)},specular:{value:new Ne(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ft.meshphong_vert,fragmentShader:ft.meshphong_frag},standard:{uniforms:rn([ze.common,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.roughnessmap,ze.metalnessmap,ze.fog,ze.lights,{emissive:{value:new Ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag},toon:{uniforms:rn([ze.common,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.gradientmap,ze.fog,ze.lights,{emissive:{value:new Ne(0)}}]),vertexShader:ft.meshtoon_vert,fragmentShader:ft.meshtoon_frag},matcap:{uniforms:rn([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,{matcap:{value:null}}]),vertexShader:ft.meshmatcap_vert,fragmentShader:ft.meshmatcap_frag},points:{uniforms:rn([ze.points,ze.fog]),vertexShader:ft.points_vert,fragmentShader:ft.points_frag},dashed:{uniforms:rn([ze.common,ze.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ft.linedashed_vert,fragmentShader:ft.linedashed_frag},depth:{uniforms:rn([ze.common,ze.displacementmap]),vertexShader:ft.depth_vert,fragmentShader:ft.depth_frag},normal:{uniforms:rn([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,{opacity:{value:1}}]),vertexShader:ft.meshnormal_vert,fragmentShader:ft.meshnormal_frag},sprite:{uniforms:rn([ze.sprite,ze.fog]),vertexShader:ft.sprite_vert,fragmentShader:ft.sprite_frag},background:{uniforms:{uvTransform:{value:new ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ft.background_vert,fragmentShader:ft.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ot}},vertexShader:ft.backgroundCube_vert,fragmentShader:ft.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ft.cube_vert,fragmentShader:ft.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ft.equirect_vert,fragmentShader:ft.equirect_frag},distance:{uniforms:rn([ze.common,ze.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ft.distance_vert,fragmentShader:ft.distance_frag},shadow:{uniforms:rn([ze.lights,ze.fog,{color:{value:new Ne(0)},opacity:{value:1}}]),vertexShader:ft.shadow_vert,fragmentShader:ft.shadow_frag}};Fs.physical={uniforms:rn([Fs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ot},clearcoatNormalScale:{value:new ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ot},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ot},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ot},sheen:{value:0},sheenColor:{value:new Ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ot},transmissionSamplerSize:{value:new ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ot},attenuationDistance:{value:0},attenuationColor:{value:new Ne(0)},specularColor:{value:new Ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ot},anisotropyVector:{value:new ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ot}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag};var zu={r:0,b:0,g:0},yS=new Ve,S0=new ot;S0.set(-1,0,0,0,1,0,0,0,1);function SS(i,e,t,n,s,r){let a=new Ne(0),o=s===!0?0:1,l,c,u=null,h=0,f=null;function d(x){let S=x.isScene===!0?x.background:null;if(S&&S.isTexture){let y=x.backgroundBlurriness>0;S=e.get(S,y)}return S}function m(x){let S=!1,y=d(x);y===null?g(a,o):y&&y.isColor&&(g(y,1),S=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function b(x,S){let y=d(S);y&&y.isCubeTexture?(c===void 0&&(c=new Rt(new Bi(1,1,1),new ht({name:"BackgroundCubeMaterial",uniforms:ua(Fs.backgroundCube.uniforms),vertexShader:Fs.backgroundCube.vertexShader,fragmentShader:Fs.backgroundCube.fragmentShader,side:hi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,M,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(yS.makeRotationFromEuler(S.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(S0),c.material.toneMapped=Mt.getTransfer(y.colorSpace)!==Wt,(u!==y||h!==y.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=y,h=y.version,f=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Rt(new Ct(2,2),new ht({name:"BackgroundMaterial",uniforms:ua(Fs.background.uniforms),vertexShader:Fs.background.vertexShader,fragmentShader:Fs.background.fragmentShader,side:An,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=Mt.getTransfer(y.colorSpace)!==Wt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||h!==y.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=y,h=y.version,f=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function g(x,S){x.getRGB(zu,Yf(i)),t.buffers.color.setClear(zu.r,zu.g,zu.b,S,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,S=1){a.set(x),o=S,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(x){o=x,g(a,o)},render:m,addToRenderList:b,dispose:p}}function MS(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(E,D,B,P,V){let z=!1,H=h(E,P,B,D);r!==H&&(r=H,c(r.object)),z=d(E,P,B,V),z&&m(E,P,B,V),V!==null&&e.update(V,i.ELEMENT_ARRAY_BUFFER),(z||a)&&(a=!1,y(E,D,B,P),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return i.createVertexArray()}function c(E){return i.bindVertexArray(E)}function u(E){return i.deleteVertexArray(E)}function h(E,D,B,P){let V=P.wireframe===!0,z=n[D.id];z===void 0&&(z={},n[D.id]=z);let H=E.isInstancedMesh===!0?E.id:0,J=z[H];J===void 0&&(J={},z[H]=J);let U=J[B.id];U===void 0&&(U={},J[B.id]=U);let X=U[V];return X===void 0&&(X=f(l()),U[V]=X),X}function f(E){let D=[],B=[],P=[];for(let V=0;V<t;V++)D[V]=0,B[V]=0,P[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:B,attributeDivisors:P,object:E,attributes:{},index:null}}function d(E,D,B,P){let V=r.attributes,z=D.attributes,H=0,J=B.getAttributes();for(let U in J)if(J[U].location>=0){let K=V[U],j=z[U];if(j===void 0&&(U==="instanceMatrix"&&E.instanceMatrix&&(j=E.instanceMatrix),U==="instanceColor"&&E.instanceColor&&(j=E.instanceColor)),K===void 0||K.attribute!==j||j&&K.data!==j.data)return!0;H++}return r.attributesNum!==H||r.index!==P}function m(E,D,B,P){let V={},z=D.attributes,H=0,J=B.getAttributes();for(let U in J)if(J[U].location>=0){let K=z[U];K===void 0&&(U==="instanceMatrix"&&E.instanceMatrix&&(K=E.instanceMatrix),U==="instanceColor"&&E.instanceColor&&(K=E.instanceColor));let j={};j.attribute=K,K&&K.data&&(j.data=K.data),V[U]=j,H++}r.attributes=V,r.attributesNum=H,r.index=P}function b(){let E=r.newAttributes;for(let D=0,B=E.length;D<B;D++)E[D]=0}function g(E){p(E,0)}function p(E,D){let B=r.newAttributes,P=r.enabledAttributes,V=r.attributeDivisors;B[E]=1,P[E]===0&&(i.enableVertexAttribArray(E),P[E]=1),V[E]!==D&&(i.vertexAttribDivisor(E,D),V[E]=D)}function x(){let E=r.newAttributes,D=r.enabledAttributes;for(let B=0,P=D.length;B<P;B++)D[B]!==E[B]&&(i.disableVertexAttribArray(B),D[B]=0)}function S(E,D,B,P,V,z,H){H===!0?i.vertexAttribIPointer(E,D,B,V,z):i.vertexAttribPointer(E,D,B,P,V,z)}function y(E,D,B,P){b();let V=P.attributes,z=B.getAttributes(),H=D.defaultAttributeValues;for(let J in z){let U=z[J];if(U.location>=0){let X=V[J];if(X===void 0&&(J==="instanceMatrix"&&E.instanceMatrix&&(X=E.instanceMatrix),J==="instanceColor"&&E.instanceColor&&(X=E.instanceColor)),X!==void 0){let K=X.normalized,j=X.itemSize,F=e.get(X);if(F===void 0)continue;let C=F.buffer,k=F.type,q=F.bytesPerElement,ee=k===i.INT||k===i.UNSIGNED_INT||X.gpuType===iu;if(X.isInterleavedBufferAttribute){let Z=X.data,se=Z.isInterleavedBuffer===!0?Z.stride:Z.itemSize,fe=X.offset;if(Z.isInstancedInterleavedBuffer||Z.isInstancedBufferAttribute){for(let pe=0;pe<U.locationSize;pe++)p(U.location+pe,Z.meshPerAttribute);E.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let pe=0;pe<U.locationSize;pe++)g(U.location+pe);i.bindBuffer(i.ARRAY_BUFFER,C);for(let pe=0;pe<U.locationSize;pe++)S(U.location+pe,j/U.locationSize,k,K,se*q,(fe+j/U.locationSize*pe)*q,ee)}else{if(X.isInstancedBufferAttribute){for(let Z=0;Z<U.locationSize;Z++)p(U.location+Z,X.meshPerAttribute);E.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let Z=0;Z<U.locationSize;Z++)g(U.location+Z);i.bindBuffer(i.ARRAY_BUFFER,C);for(let Z=0;Z<U.locationSize;Z++)S(U.location+Z,j/U.locationSize,k,K,j*q,j/U.locationSize*Z*q,ee)}}else if(H!==void 0){let K=H[J];if(K!==void 0)switch(K.length){case 2:i.vertexAttrib2fv(U.location,K);break;case 3:i.vertexAttrib3fv(U.location,K);break;case 4:i.vertexAttrib4fv(U.location,K);break;default:i.vertexAttrib1fv(U.location,K)}}}}x()}function T(){I();for(let E in n){let D=n[E];for(let B in D){let P=D[B];for(let V in P){let z=P[V];for(let H in z)u(z[H].object),delete z[H];delete P[V]}}delete n[E]}}function M(E){if(n[E.id]===void 0)return;let D=n[E.id];for(let B in D){let P=D[B];for(let V in P){let z=P[V];for(let H in z)u(z[H].object),delete z[H];delete P[V]}}delete n[E.id]}function v(E){for(let D in n){let B=n[D];for(let P in B){let V=B[P];if(V[E.id]===void 0)continue;let z=V[E.id];for(let H in z)u(z[H].object),delete z[H];delete V[E.id]}}}function A(E){for(let D in n){let B=n[D],P=E.isInstancedMesh===!0?E.id:0,V=B[P];if(V!==void 0){for(let z in V){let H=V[z];for(let J in H)u(H[J].object),delete H[J];delete V[z]}delete B[P],Object.keys(B).length===0&&delete n[D]}}}function I(){w(),a=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:w,dispose:T,releaseStatesOfGeometry:M,releaseStatesOfObject:A,releaseStatesOfProgram:v,initAttributes:b,enableAttribute:g,disableUnusedAttributes:x}}function AS(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let f=0;for(let d=0;d<u;d++)f+=c[d];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function TS(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==_i&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let A=v===wi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==Qt&&v!==Ni&&!A&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Je("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Je("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:m,maxTextureSize:b,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:x,maxVaryings:S,maxFragmentUniforms:y,maxSamples:T,samples:M}}function wS(i){let e=this,t=null,n=0,s=!1,r=!1,a=new en,o=new ot,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||s;return s=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let m=h.clippingPlanes,b=h.clipIntersection,g=h.clipShadows,p=i.get(h);if(!s||m===null||m.length===0||r&&!g)r?u(null):c();else{let x=r?0:n,S=x*4,y=p.clippingState||null;l.value=y,y=u(m,f,S,d);for(let T=0;T!==S;++T)y[T]=t[T];p.clippingState=y,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,m){let b=h!==null?h.length:0,g=null;if(b!==0){if(g=l.value,m!==!0||g===null){let p=d+b*4,x=f.matrixWorldInverse;o.getNormalMatrix(x),(g===null||g.length<p)&&(g=new Float32Array(p));for(let S=0,y=d;S!==b;++S,y+=4)a.copy(h[S]).applyMatrix4(x,o),a.normal.toArray(g,y),g[y+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,g}}var Ll=class extends mt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new sl(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Bi(5,5,5),r=new ht({name:"CubemapFromEquirect",uniforms:ua(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:hi,blending:gi});r.uniforms.tEquirect.value=t;let a=new Rt(s,r),o=t.minFilter;return t.minFilter===Tn&&(t.minFilter=Et),new co(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},$g=256,_S=3,ES=20,M0=256,A0=16,RS=3,CS=new O,DS=new Ne,xo=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new co(1,10,null),this._boxMesh=new Rt(new Bi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=CS}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,m=l.autoClearStencil,b=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,b===null&&(e.background=l.getClearColor(DS));let g=new co(n,s,u);return g.position.copy(o),g.update(l,e),l.autoClear=h,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=m,e.background=b,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=i0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=t0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max($g,Vf(e))}_fromTexture(e,t){e.mapping===oa||e.mapping===fo?this._setSize(e.image.length===0?$g:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=e0(e,!1,!1),n=Math.log2(e)-_S;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=e0(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===oa||e.mapping===fo?(this._cubemapMaterial===null&&(this._cubemapMaterial=i0()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=t0()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=PS(),this._integrationMaterial=IS());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/A0);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-RS)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(M0*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=LS());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function e0(i,e,t){return new Ll(i,{minFilter:Tn,generateMipmaps:e,type:wi,colorSpace:Ai,depthBuffer:t})}function Fl(i,e,t){return new ht({name:i,uniforms:e,vertexShader:ft.cube_vert,fragmentShader:t,side:hi,blending:gi,depthTest:!1,depthWrite:!1})}function PS(){return Fl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${M0}u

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
	`)}function IS(){return Fl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:A0}},`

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
	`)}function LS(){return Fl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ES}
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
	`)}function t0(){return Fl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function i0(){return Fl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function FS(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===$c||d===eu)if(e.has(f)){let m=e.get(f).texture;return o(m,f.mapping)}else{let m=f.image;if(m&&m.height>0){let b=new Ll(m.height);return b.fromEquirectangularTexture(i,f),e.set(f,b),f.addEventListener("dispose",c),o(b.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,m=d===$c||d===eu,b=d===oa||d===fo;if(m||b){let g=t.get(f),p=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==p)return n===null&&(n=new xo(i)),g=m?n.fromEquirectangular(f,g):n.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),g.texture;if(g!==void 0)return g.texture;{let x=f.image;return m&&x&&x.height>0||b&&x&&l(x)?(n===null&&(n=new xo(i)),g=m?n.fromEquirectangular(f):n.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),f.addEventListener("dispose",u),g.texture):null}}}return f}function o(f,d){return d===$c?f.mapping=oa:d===eu&&(f.mapping=fo),f}function l(f){let d=0,m=6;for(let b=0;b<m;b++)f[b]!==void 0&&d++;return d===m}function c(f){let d=f.target;d.removeEventListener("dispose",c);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function u(f){let d=f.target;d.removeEventListener("dispose",u);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function US(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Qr("WebGLRenderer: "+n+" extension not supported."),s}}}function BS(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let g in m.attributes)e.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let b=r.get(m);b&&(e.remove(b),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,b){return s[b.id]!==void 0||(b.addEventListener("dispose",o),s[b.id]=new WeakRef(b),a.register(b,b.id,b),t.memory.geometries++),b}function u(m){let b=m.attributes;for(let g in b)e.update(b[g],i.ARRAY_BUFFER)}function h(m){let b=m.index,g=m.attributes.position,p=0;if(g===void 0)return;let x=b!==null?b.array.length:g.array.length/3-1,S=g.count>=65535?tl:el,y=new S(Math.ceil(x/3)*6,1),T=y.array;if(b!==null){let v=b.array;p=b.version;for(let A=0,I=0;A<x;A+=3){let w=v[A+0],E=v[A+1],D=v[A+2];T[I++]=w,T[I++]=E,T[I++]=E,T[I++]=D,T[I++]=D,T[I++]=w}}else{p=g.version;for(let v=0,A=0;v<x;v+=3){let I=v+0,w=v+1,E=v+2;T[A++]=I,T[A++]=w,T[A++]=w,T[A++]=E,T[A++]=E,T[A++]=I}}y.version=p;let M=r.get(m);M&&e.remove(M),r.set(m,y)}function f(m){let b=r.get(m);if(b){let g=m.index;g!==null&&b.version<g.version&&h(m)}else h(m);return r.get(m)}function d(){for(let m in s){let b=s[m].deref();b!==void 0&&l(b)}}return{get:c,update:u,getWireframeAttribute:f,dispose:d}}function NS(i,e,t){let n;function s(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,f){i.drawElements(n,f,r,h*a),t.update(f,n,1)}function c(h,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,h*a,d),t.update(f,n,d))}function u(h,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,h,0,d);let b=0;for(let g=0;g<d;g++)b+=f[g];t.update(b,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function OS(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:rt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function kS(i,e,t){let n=new WeakMap,s=new Ut;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(o);if(f===void 0||f.count!==h){let I=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",I)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],S=0;d===!0&&(S=1),m===!0&&(S=2),b===!0&&(S=3);let y=o.attributes.position.count*S,T=1;y>e.maxTextureSize&&(T=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let M=new Float32Array(y*T*4*h),v=new Jo(M,y,T,h);v.type=Ni,v.needsUpdate=!0;let A=S*4;for(let w=0;w<h;w++){let E=g[w],D=p[w],B=x[w],P=y*T*4*w;for(let V=0;V<E.count;V++){let z=V*A;d===!0&&(s.fromBufferAttribute(E,V),M[P+z+0]=s.x,M[P+z+1]=s.y,M[P+z+2]=s.z,M[P+z+3]=0),m===!0&&(s.fromBufferAttribute(D,V),M[P+z+4]=s.x,M[P+z+5]=s.y,M[P+z+6]=s.z,M[P+z+7]=0),b===!0&&(s.fromBufferAttribute(B,V),M[P+z+8]=s.x,M[P+z+9]=s.y,M[P+z+10]=s.z,M[P+z+11]=B.itemSize===4?s.w:1)}}f={count:h,texture:v,size:new ae(y,T)},n.set(o,f),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let b=0;b<c.length;b++)d+=c[b];let m=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function zS(i,e,t,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,h=c.geometry,f=e.get(c,h);if(r.get(f)!==u&&(e.update(f),r.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return f}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var GS={[Mf]:"LINEAR_TONE_MAPPING",[Af]:"REINHARD_TONE_MAPPING",[Tf]:"CINEON_TONE_MAPPING",[wf]:"ACES_FILMIC_TONE_MAPPING",[Ef]:"AGX_TONE_MAPPING",[Rf]:"NEUTRAL_TONE_MAPPING",[_f]:"CUSTOM_TONE_MAPPING"};function HS(i,e,t,n,s,r){let a=new mt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new Tt;u.setAttribute("position",new lt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new lt([0,2,0,0,2,0],2));let h=new Vc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Rt(u,h),d=new us(-1,1,1,-1,0,1),m=null,b=null,g=!1,p,x=null,S=[],y=!1;this.setSize=function(T,M){a.setSize(T,M),o!==null&&o.setSize(T,M),l!==null&&l.setSize(T,M);for(let v=0;v<S.length;v++){let A=S[v];A.setSize&&A.setSize(T,M)}},this.setEffects=function(T){S=T,y=S.length>0&&S[0].isRenderPass===!0;let M=a.width,v=a.height;S.length>0&&o===null&&(o=new mt(M,v,{type:wi,depthBuffer:!1,stencilBuffer:!1}),l=new mt(M,v,{type:wi,depthBuffer:!1,stencilBuffer:!1}));let A=s===!0&&S.some(I=>I.needsDepthTexture===!0);A!==(a.depthTexture!==null)&&(A===!0&&c===null&&(c=new fn(M,v),r===!0&&(c.format=jn,c.type=Ps)),a.dispose(),a.depthTexture=A?c:null,a.resolveDepthBuffer=A,a.storeMultisampledDepthBuffer=A);for(let I=0;I<S.length;I++){let w=S[I];w.setSize&&w.setSize(M,v),A&&w.needsDepthTexture===!0&&w.setDepthTexture&&w.setDepthTexture(c)}},this.begin=function(T,M){if(g||T.toneMapping===Qn&&S.length===0)return!1;if(x=M,M!==null){let v=M.width,A=M.height;(a.width!==v||a.height!==A)&&this.setSize(v,A)}return y===!1&&T.setRenderTarget(a),p=T.toneMapping,T.toneMapping=Qn,!0},this.hasRenderPass=function(){return y},this.end=function(T,M){T.toneMapping=p,g=!0;let v=a,A=o;for(let I=0;I<S.length;I++){let w=S[I];w.enabled!==!1&&(w.render(T,A,v,M),w.needsSwap!==!1&&(v=A,A=A===o?l:o))}if(m!==T.outputColorSpace||b!==T.toneMapping){m=T.outputColorSpace,b=T.toneMapping,h.defines={},Mt.getTransfer(m)===Wt&&(h.defines.SRGB_TRANSFER="");let I=GS[b];I&&(h.defines[I]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=v.texture,T.setRenderTarget(x),T.render(f,d),x=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}var T0=new ii,w0=new fn(1,1),_0=new al(1),E0=new Jo,R0=new Fc,C0=new sl,n0=[],s0=[],r0=new Float32Array(16),a0=new Float32Array(9),o0=new Float32Array(4);function bo(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=n0[s];if(r===void 0&&(r=new Float32Array(s),n0[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Ei(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ri(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Vu(i,e){let t=s0[e];t===void 0&&(t=new Int32Array(e),s0[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function VS(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function WS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ei(t,e))return;i.uniform2fv(this.addr,e),Ri(t,e)}}function XS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ei(t,e))return;i.uniform3fv(this.addr,e),Ri(t,e)}}function qS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ei(t,e))return;i.uniform4fv(this.addr,e),Ri(t,e)}}function YS(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ei(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ri(t,e)}else{if(Ei(t,n))return;o0.set(n),i.uniformMatrix2fv(this.addr,!1,o0),Ri(t,n)}}function QS(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ei(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ri(t,e)}else{if(Ei(t,n))return;a0.set(n),i.uniformMatrix3fv(this.addr,!1,a0),Ri(t,n)}}function jS(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ei(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ri(t,e)}else{if(Ei(t,n))return;r0.set(n),i.uniformMatrix4fv(this.addr,!1,r0),Ri(t,n)}}function KS(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function ZS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ei(t,e))return;i.uniform2iv(this.addr,e),Ri(t,e)}}function JS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ei(t,e))return;i.uniform3iv(this.addr,e),Ri(t,e)}}function $S(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ei(t,e))return;i.uniform4iv(this.addr,e),Ri(t,e)}}function eM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function tM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ei(t,e))return;i.uniform2uiv(this.addr,e),Ri(t,e)}}function iM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ei(t,e))return;i.uniform3uiv(this.addr,e),Ri(t,e)}}function nM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ei(t,e))return;i.uniform4uiv(this.addr,e),Ri(t,e)}}function Wu(i){return i.version===0&&(i.compareFunction=kf,i.needsUpdate=!0),i}function sM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Wu(w0):r=T0,t.setTexture2D(e||r,s)}function rM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||R0,s)}function aM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Wu(_0):r=C0,t.setTextureCube(e||r,s)}function oM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||E0,s)}function lM(i){switch(i){case 5126:return VS;case 35664:return WS;case 35665:return XS;case 35666:return qS;case 35674:return YS;case 35675:return QS;case 35676:return jS;case 5124:case 35670:return KS;case 35667:case 35671:return ZS;case 35668:case 35672:return JS;case 35669:case 35673:return $S;case 5125:return eM;case 36294:return tM;case 36295:return iM;case 36296:return nM;case 35678:case 36198:case 36298:case 36306:case 35682:return sM;case 35679:case 36299:case 36307:return rM;case 35680:case 36300:case 36308:case 36293:return aM;case 36289:case 36303:case 36311:case 36292:return oM}}function cM(i,e){i.uniform1fv(this.addr,e)}function uM(i,e){let t=bo(e,this.size,2);i.uniform2fv(this.addr,t)}function hM(i,e){let t=bo(e,this.size,3);i.uniform3fv(this.addr,t)}function fM(i,e){let t=bo(e,this.size,4);i.uniform4fv(this.addr,t)}function dM(i,e){let t=bo(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function pM(i,e){let t=bo(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function mM(i,e){let t=bo(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function gM(i,e){i.uniform1iv(this.addr,e)}function vM(i,e){i.uniform2iv(this.addr,e)}function xM(i,e){i.uniform3iv(this.addr,e)}function bM(i,e){i.uniform4iv(this.addr,e)}function yM(i,e){i.uniform1uiv(this.addr,e)}function SM(i,e){i.uniform2uiv(this.addr,e)}function MM(i,e){i.uniform3uiv(this.addr,e)}function AM(i,e){i.uniform4uiv(this.addr,e)}function TM(i,e,t){let n=this.cache,s=e.length,r=Vu(t,s);Ei(n,r)||(i.uniform1iv(this.addr,r),Ri(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Wu(w0):a=T0;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function wM(i,e,t){let n=this.cache,s=e.length,r=Vu(t,s);Ei(n,r)||(i.uniform1iv(this.addr,r),Ri(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||R0,r[a])}function _M(i,e,t){let n=this.cache,s=e.length,r=Vu(t,s);Ei(n,r)||(i.uniform1iv(this.addr,r),Ri(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Wu(_0):a=C0;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function EM(i,e,t){let n=this.cache,s=e.length,r=Vu(t,s);Ei(n,r)||(i.uniform1iv(this.addr,r),Ri(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||E0,r[a])}function RM(i){switch(i){case 5126:return cM;case 35664:return uM;case 35665:return hM;case 35666:return fM;case 35674:return dM;case 35675:return pM;case 35676:return mM;case 5124:case 35670:return gM;case 35667:case 35671:return vM;case 35668:case 35672:return xM;case 35669:case 35673:return bM;case 5125:return yM;case 36294:return SM;case 36295:return MM;case 36296:return AM;case 35678:case 36198:case 36298:case 36306:case 35682:return TM;case 35679:case 36299:case 36307:return wM;case 35680:case 36300:case 36308:case 36293:return _M;case 36289:case 36303:case 36311:case 36292:return EM}}var $f=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=lM(t.type)}},ed=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=RM(t.type)}},td=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Zf=/(\w+)(\])?(\[|\.)?/g;function l0(i,e){i.seq.push(e),i.map[e.id]=e}function CM(i,e,t){let n=i.name,s=n.length;for(Zf.lastIndex=0;;){let r=Zf.exec(n),a=Zf.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){l0(t,c===void 0?new $f(o,i,e):new ed(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new td(o),l0(t,h)),t=h}}}var vo=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);CM(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function c0(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var DM=37297,PM=0;function IM(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var u0=new ot;function LM(i){Mt._getMatrix(u0,Mt.workingColorSpace,i);let e=`mat3( ${u0.elements.map(t=>t.toFixed(4))} )`;switch(Mt.getTransfer(i)){case Ko:return[e,"LinearTransferOETF"];case Wt:return[e,"sRGBTransferOETF"];default:return Je("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function h0(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+IM(i.getShaderSource(e),o)}else return r}function FM(i,e){let t=LM(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var UM={[Mf]:"Linear",[Af]:"Reinhard",[Tf]:"Cineon",[wf]:"ACESFilmic",[Ef]:"AgX",[Rf]:"Neutral",[_f]:"Custom"};function BM(i,e){let t=UM[e];return t===void 0?(Je("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Gu=new O;function NM(){Mt.getLuminanceCoefficients(Gu);let i=Gu.x.toFixed(4),e=Gu.y.toFixed(4),t=Gu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function OM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Il).join(`
`)}function kM(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function zM(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Il(i){return i!==""}function f0(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function d0(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var GM=/^[ \t]*#include +<([\w\d./]+)>/gm;function id(i){return i.replace(GM,HM)}function HM(i,e){let t=ft[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return id(t)}var VM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function p0(i){return i.replace(VM,WM)}function WM(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function m0(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var XM={[ra]:"SHADOWMAP_TYPE_PCF",[uo]:"SHADOWMAP_TYPE_VSM"};function qM(i){return XM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var YM={[fo]:"ENVMAP_MODE_REFRACTION"};function QM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":YM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var jM={[Sf]:"ENVMAP_BLENDING_MULTIPLY",[Dg]:"ENVMAP_BLENDING_MIX",[Pg]:"ENVMAP_BLENDING_ADD"};function KM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":jM[i.combine]||"ENVMAP_BLENDING_NONE"}function ZM(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=qM(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=QM(t),h=KM(t),f=OM(t),d=kM(r),m=s.createProgram(),b,g,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Il).join(`
`),b.length>0&&(b+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Il).join(`
`),g.length>0&&(g+=`
`)):(b=[m0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Il).join(`
`),g=[m0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Qn?"#define TONE_MAPPING":"",t.toneMapping!==Qn?ft.tonemapping_pars_fragment:"",t.toneMapping!==Qn?BM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ft.colorspace_pars_fragment,FM("linearToOutputTexel",t.outputColorSpace),NM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Il).join(`
`)),a=id(a),a=f0(a,t),a=d0(a,t),o=id(o),o=f0(o,t),o=d0(o,t),a=p0(a),o=p0(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,b=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,g=["#define varying in",t.glslVersion===Dl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Dl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let x=p+b+a,S=p+g+o,y=c0(s,s.VERTEX_SHADER,x),T=c0(s,s.FRAGMENT_SHADER,S);s.attachShader(m,y),s.attachShader(m,T),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function M(w){if(i.debug.checkShaderErrors){let E=s.getProgramInfoLog(m)||"",D=s.getShaderInfoLog(y)||"",B=s.getShaderInfoLog(T)||"",P=E.trim(),V=D.trim(),z=B.trim(),H=!0,J=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,y,T);else{let U=h0(s,y,"vertex"),X=h0(s,T,"fragment");rt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+P+`
`+U+`
`+X)}else P!==""?Je("WebGLProgram: Program Info Log:",P):(V===""||z==="")&&(J=!1);J&&(w.diagnostics={runnable:H,programLog:P,vertexShader:{log:V,prefix:b},fragmentShader:{log:z,prefix:g}})}s.deleteShader(y),s.deleteShader(T),v=new vo(s,m),A=zM(s,m)}let v;this.getUniforms=function(){return v===void 0&&M(this),v};let A;this.getAttributes=function(){return A===void 0&&M(this),A};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(m,DM)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=PM++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=y,this.fragmentShader=T,this}var JM=0,nd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new sd(e),t.set(e,n)),n}},sd=class{constructor(e){this.id=JM++,this.code=e,this.usedTimes=0}};function $M(i){return i===Pr||i===El||i===Rl}function eA(i,e,t,n,s,r){let a=new ja,o=new nd,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return l.add(v),v===0?"uv":`uv${v}`}function m(v,A,I,w,E,D){let B=w.fog,P=E.geometry,V=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?w.environment:null,z=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,H=e.get(v.envMap||V,z),J=f[v.type],U=n.precision;v.precision!==null&&(U=n.getMaxPrecision(v.precision),U!==v.precision&&Je("WebGLProgram.getParameters:",v.precision,"not supported, using",U,"instead."));let X=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,K=X!==void 0?X.length:0,j=0;P.morphAttributes.position!==void 0&&(j=1),P.morphAttributes.normal!==void 0&&(j=2),P.morphAttributes.color!==void 0&&(j=3);let F,C,k,q;if(J){let ke=Fs[J];F=ke.vertexShader,C=ke.fragmentShader}else{F=v.vertexShader,C=v.fragmentShader;let ke=o.getVertexShaderStage(v),Xt=o.getFragmentShaderStage(v);o.update(v,ke,Xt),k=ke.id,q=Xt.id}let ee=i.getRenderTarget(),Z=i.state.buffers.depth.getReversed(),se=E.isInstancedMesh===!0,fe=E.isBatchedMesh===!0,pe=!!v.map,be=!!v.matcap,_e=!!H,te=_e&&H.isPMREMTexture===!0,me=!!v.aoMap,ue=!!v.lightMap,ye=!!v.bumpMap&&v.wireframe===!1,ve=!!v.normalMap,Oe=!!v.displacementMap,Ee=!!v.emissiveMap,ut=!!v.metalnessMap,Be=!!v.roughnessMap,Ke=v.anisotropy>0,G=v.clearcoat>0,Gt=v.diffuseRoughness>0,st=v.dispersion>0,bt=v.retroreflectivity>0,Ae=v.iridescence>0,Bt=v.sheen>0,We=v.transmission>0,Te=Ke&&!!v.anisotropyMap,L=G&&!!v.clearcoatMap,_=G&&!!v.clearcoatNormalMap,$=G&&!!v.clearcoatRoughnessMap,xe=Gt&&!!v.diffuseRoughnessMap,de=Ae&&!!v.iridescenceMap,Re=Ae&&!!v.iridescenceThicknessMap,Fe=Bt&&!!v.sheenColorMap,le=Bt&&!!v.sheenRoughnessMap,ce=!!v.specularMap,De=!!v.specularColorMap,W=!!v.specularIntensityMap,he=We&&!!v.transmissionMap,oe=We&&!!v.thicknessMap,Pe=!!v.gradientMap,we=!!v.alphaMap,Ce=v.alphaTest>0,$e=!!v.alphaHash,yt=!!v.extensions,Me=Qn;v.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(Me=i.toneMapping);let it=te?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,vt={shaderID:J,shaderType:v.type,shaderName:v.name,vertexShader:F,fragmentShader:C,defines:v.defines,customVertexShaderID:k,customFragmentShaderID:q,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:U,batching:fe,batchingColor:fe&&E._colorsTexture!==null,instancing:se,instancingColor:se&&E.instanceColor!==null,instancingMorph:se&&E.morphTexture!==null,outputColorSpace:ee===null?i.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:Mt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:pe,matcap:be,envMap:_e,envMapMode:_e&&H.mapping,envMapPMREM:te,envMapMaxLod:te?it.length-1:null,envMapSize:te?it[0].width:null,aoMap:me,lightMap:ue,bumpMap:ye,normalMap:ve,displacementMap:Oe,emissiveMap:Ee,normalMapObjectSpace:ve&&v.normalMapType===Fg,normalMapTangentSpace:ve&&v.normalMapType===Ou,packedNormalMap:ve&&v.normalMapType===Ou&&$M(v.normalMap.format),metalnessMap:ut,roughnessMap:Be,anisotropy:Ke,anisotropyMap:Te,clearcoat:G,clearcoatMap:L,clearcoatNormalMap:_,clearcoatRoughnessMap:$,diffuseRoughness:Gt,diffuseRoughnessMap:xe,dispersion:st,retroreflection:bt,iridescence:Ae,iridescenceMap:de,iridescenceThicknessMap:Re,sheen:Bt,sheenColorMap:Fe,sheenRoughnessMap:le,specularMap:ce,specularColorMap:De,specularIntensityMap:W,transmission:We,transmissionMap:he,thicknessMap:oe,gradientMap:Pe,opaque:v.transparent===!1&&v.blending===ho&&v.alphaToCoverage===!1,alphaMap:we,alphaTest:Ce,alphaHash:$e,combine:v.combine,mapUv:pe&&d(v.map.channel),aoMapUv:me&&d(v.aoMap.channel),lightMapUv:ue&&d(v.lightMap.channel),bumpMapUv:ye&&d(v.bumpMap.channel),normalMapUv:ve&&d(v.normalMap.channel),displacementMapUv:Oe&&d(v.displacementMap.channel),emissiveMapUv:Ee&&d(v.emissiveMap.channel),metalnessMapUv:ut&&d(v.metalnessMap.channel),roughnessMapUv:Be&&d(v.roughnessMap.channel),anisotropyMapUv:Te&&d(v.anisotropyMap.channel),clearcoatMapUv:L&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:_&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:xe&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:de&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:Re&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:Fe&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:le&&d(v.sheenRoughnessMap.channel),specularMapUv:ce&&d(v.specularMap.channel),specularColorMapUv:De&&d(v.specularColorMap.channel),specularIntensityMapUv:W&&d(v.specularIntensityMap.channel),transmissionMapUv:he&&d(v.transmissionMap.channel),thicknessMapUv:oe&&d(v.thicknessMap.channel),alphaMapUv:we&&d(v.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(ve||Ke),vertexNormals:!!P.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:E.isPoints===!0&&!!P.attributes.uv&&(pe||we),fog:!!B,useFog:v.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||P.attributes.normal===void 0&&ve===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Z,skinning:E.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:j,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numLightProbeGrids:D.filter(ke=>ke.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:Me,decodeVideoTexture:pe&&v.map.isVideoTexture===!0&&Mt.getTransfer(v.map.colorSpace)===Wt,decodeVideoTextureEmissive:Ee&&v.emissiveMap.isVideoTexture===!0&&Mt.getTransfer(v.emissiveMap.colorSpace)===Wt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===gt,flipSided:v.side===hi,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:yt&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(yt&&v.extensions.multiDraw===!0||fe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return vt.vertexUv1s=l.has(1),vt.vertexUv2s=l.has(2),vt.vertexUv3s=l.has(3),l.clear(),vt}function b(v){let A=[];if(v.shaderID?A.push(v.shaderID):(A.push(v.customVertexShaderID),A.push(v.customFragmentShaderID)),v.defines!==void 0)for(let I in v.defines)A.push(I),A.push(v.defines[I]);return v.isRawShaderMaterial===!1&&(g(A,v),p(A,v),A.push(i.outputColorSpace)),A.push(v.customProgramCacheKey),A.join()}function g(v,A){v.push(A.precision),v.push(A.outputColorSpace),v.push(A.envMapMode),v.push(A.envMapPMREM),v.push(A.envMapMaxLod),v.push(A.envMapSize),v.push(A.mapUv),v.push(A.alphaMapUv),v.push(A.lightMapUv),v.push(A.aoMapUv),v.push(A.bumpMapUv),v.push(A.normalMapUv),v.push(A.displacementMapUv),v.push(A.emissiveMapUv),v.push(A.metalnessMapUv),v.push(A.roughnessMapUv),v.push(A.anisotropyMapUv),v.push(A.clearcoatMapUv),v.push(A.clearcoatNormalMapUv),v.push(A.clearcoatRoughnessMapUv),v.push(A.diffuseRoughnessMapUv),v.push(A.iridescenceMapUv),v.push(A.iridescenceThicknessMapUv),v.push(A.sheenColorMapUv),v.push(A.sheenRoughnessMapUv),v.push(A.specularMapUv),v.push(A.specularColorMapUv),v.push(A.specularIntensityMapUv),v.push(A.transmissionMapUv),v.push(A.thicknessMapUv),v.push(A.combine),v.push(A.fogExp2),v.push(A.sizeAttenuation),v.push(A.morphTargetsCount),v.push(A.numSunLights),v.push(A.numDirLights),v.push(A.numPointLights),v.push(A.numSpotLights),v.push(A.numSpotLightMaps),v.push(A.numHemiLights),v.push(A.numRectAreaLights),v.push(A.numSunLightShadows),v.push(A.numDirLightShadows),v.push(A.numPointLightShadows),v.push(A.numSpotLightShadows),v.push(A.numSpotLightShadowsWithMaps),v.push(A.numLightProbes),v.push(A.numLightProbeGrids),v.push(A.shadowMapType),v.push(A.toneMapping),v.push(A.numClippingPlanes),v.push(A.numClipIntersection),v.push(A.depthPacking)}function p(v,A){a.disableAll(),A.instancing&&a.enable(0),A.instancingColor&&a.enable(1),A.instancingMorph&&a.enable(2),A.matcap&&a.enable(3),A.envMap&&a.enable(4),A.normalMapObjectSpace&&a.enable(5),A.normalMapTangentSpace&&a.enable(6),A.clearcoat&&a.enable(7),A.iridescence&&a.enable(8),A.alphaTest&&a.enable(9),A.vertexColors&&a.enable(10),A.vertexAlphas&&a.enable(11),A.vertexUv1s&&a.enable(12),A.vertexUv2s&&a.enable(13),A.vertexUv3s&&a.enable(14),A.vertexTangents&&a.enable(15),A.anisotropy&&a.enable(16),A.alphaHash&&a.enable(17),A.batching&&a.enable(18),A.dispersion&&a.enable(19),A.retroreflection&&a.enable(24),A.diffuseRoughness&&a.enable(25),A.batchingColor&&a.enable(20),A.gradientMap&&a.enable(21),A.packedNormalMap&&a.enable(22),A.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.reversedDepthBuffer&&a.enable(4),A.skinning&&a.enable(5),A.morphTargets&&a.enable(6),A.morphNormals&&a.enable(7),A.morphColors&&a.enable(8),A.premultipliedAlpha&&a.enable(9),A.shadowMapEnabled&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.decodeVideoTextureEmissive&&a.enable(20),A.alphaToCoverage&&a.enable(21),A.numLightProbeGrids>0&&a.enable(22),A.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function x(v){let A=f[v.type],I;if(A){let w=Fs[A];I=Kg.clone(w.uniforms)}else I=v.uniforms;return I}function S(v,A){let I=u.get(A);return I!==void 0?++I.usedTimes:(I=new ZM(i,A,v,s),c.push(I),u.set(A,I)),I}function y(v){if(--v.usedTimes===0){let A=c.indexOf(v);c[A]=c[c.length-1],c.pop(),u.delete(v.cacheKey),v.destroy()}}function T(v){o.remove(v)}function M(){o.dispose()}return{getParameters:m,getProgramCacheKey:b,getUniforms:x,acquireProgram:S,releaseProgram:y,releaseShaderCache:T,programs:c,dispose:M}}function tA(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function iA(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function g0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function v0(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,m,b,g,p){let x=i[e];return x===void 0?(x={id:f.id,object:f,geometry:d,material:m,materialVariant:a(f),groupOrder:b,renderOrder:f.renderOrder,z:g,group:p},i[e]=x):(x.id=f.id,x.object=f,x.geometry=d,x.material=m,x.materialVariant=a(f),x.groupOrder=b,x.renderOrder=f.renderOrder,x.z=g,x.group=p),e++,x}function l(f,d,m,b,g,p,x){x.reversedDepth===!0&&(g=-g);let S=o(f,d,m,b,g,p);m.transmission>0?n.push(S):m.transparent===!0?s.push(S):t.push(S)}function c(f,d,m,b,g,p){let x=o(f,d,m,b,g,p);m.transmission>0?n.unshift(x):m.transparent===!0?s.unshift(x):t.unshift(x)}function u(f,d){t.length>1&&t.sort(f||iA),n.length>1&&n.sort(d||g0),s.length>1&&s.sort(d||g0)}function h(){for(let f=e,d=i.length;f<d;f++){let m=i[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function nA(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new v0,i.set(n,[a])):s>=r.length?(a=new v0,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function sA(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new O,color:new Ne};break;case"SpotLight":t={position:new O,direction:new O,color:new Ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new Ne,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new Ne,groundColor:new Ne};break;case"RectAreaLight":t={color:new Ne,position:new O,halfWidth:new O,halfHeight:new O};break}return i[e.id]=t,t}}}function rA(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var aA=0;function oA(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function lA(i){let e=new sA,t=rA(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new O);let s=new O,r=new Ve,a=new Ve;function o(c){let u=0,h=0,f=0;for(let D=0;D<9;D++)n.probe[D].set(0,0,0);let d=0,m=0,b=0,g=0,p=0,x=0,S=0,y=0,T=0,M=0,v=0,A=0,I=0,w=0;c.sort(oA);for(let D=0,B=c.length;D<B;D++){let P=c[D],V=P.color,z=P.intensity,H=P.distance,J=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Pr?J=P.shadow.map.texture:J=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)u+=V.r*z,h+=V.g*z,f+=V.b*z;else if(P.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(P.sh.coefficients[U],z);w++}else if(P.isSunLight){let U=e.get(P);if(U.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let X=P.shadow,K=t.get(P);K.shadowIntensity=X.intensity,K.shadowBias=X.bias,K.shadowNormalBias=X.normalBias,K.shadowRadius=X.radius,K.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[m]=K,n.sunShadowMap[m]=J;let j=X.getViewportCount();for(let F=0;F<j;F++)n.sunShadowMatrix[b+F]=X.getMatrix(F),n.sunShadowCascade[b+F]=X._cascadeData[F];b+=j,m++}n.sun[d]=U,d++}else if(P.isDirectionalLight){let U=e.get(P);if(U.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let X=P.shadow,K=t.get(P);K.shadowIntensity=X.intensity,K.shadowBias=X.bias,K.shadowNormalBias=X.normalBias,K.shadowRadius=X.radius,K.shadowMapSize=X.mapSize,n.directionalShadow[g]=K,n.directionalShadowMap[g]=J,n.directionalShadowMatrix[g]=P.shadow.matrix,T++}n.directional[g]=U,g++}else if(P.isSpotLight){let U=e.get(P);U.position.setFromMatrixPosition(P.matrixWorld),U.color.copy(V).multiplyScalar(z),U.distance=H,U.coneCos=Math.cos(P.angle),U.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),U.decay=P.decay,n.spot[x]=U;let X=P.shadow;if(P.map&&(n.spotLightMap[A]=P.map,A++,X.updateMatrices(P),P.castShadow&&I++),n.spotLightMatrix[x]=X.matrix,P.castShadow){let K=t.get(P);K.shadowIntensity=X.intensity,K.shadowBias=X.bias,K.shadowNormalBias=X.normalBias,K.shadowRadius=X.radius,K.shadowMapSize=X.mapSize,n.spotShadow[x]=K,n.spotShadowMap[x]=J,v++}x++}else if(P.isRectAreaLight){let U=e.get(P);U.color.copy(V).multiplyScalar(z),U.halfWidth.set(P.width*.5,0,0),U.halfHeight.set(0,P.height*.5,0),n.rectArea[S]=U,S++}else if(P.isPointLight){let U=e.get(P);if(U.color.copy(P.color).multiplyScalar(P.intensity),U.distance=P.distance,U.decay=P.decay,P.castShadow){let X=P.shadow,K=t.get(P);K.shadowIntensity=X.intensity,K.shadowBias=X.bias,K.shadowNormalBias=X.normalBias,K.shadowRadius=X.radius,K.shadowMapSize=X.mapSize,K.shadowCameraNear=X.camera.near,K.shadowCameraFar=X.camera.far,n.pointShadow[p]=K,n.pointShadowMap[p]=J,n.pointShadowMatrix[p]=P.shadow.matrix,M++}n.point[p]=U,p++}else if(P.isHemisphereLight){let U=e.get(P);U.skyColor.copy(P.color).multiplyScalar(z),U.groundColor.copy(P.groundColor).multiplyScalar(z),n.hemi[y]=U,y++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ze.LTC_FLOAT_1,n.rectAreaLTC2=ze.LTC_FLOAT_2):(n.rectAreaLTC1=ze.LTC_HALF_1,n.rectAreaLTC2=ze.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let E=n.hash;(E.sunLength!==d||E.directionalLength!==g||E.pointLength!==p||E.spotLength!==x||E.rectAreaLength!==S||E.hemiLength!==y||E.numSunShadows!==m||E.numDirectionalShadows!==T||E.numPointShadows!==M||E.numSpotShadows!==v||E.numSpotMaps!==A||E.numLightProbes!==w)&&(n.sun.length=d,n.directional.length=g,n.spot.length=x,n.rectArea.length=S,n.point.length=p,n.hemi.length=y,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=b,n.sunShadowCascade.length=b,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+A-I,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=w,E.sunLength=d,E.directionalLength=g,E.pointLength=p,E.spotLength=x,E.rectAreaLength=S,E.hemiLength=y,E.numSunShadows=m,E.numDirectionalShadows=T,E.numPointShadows=M,E.numSpotShadows=v,E.numSpotMaps=A,E.numLightProbes=w,n.version=aA++)}function l(c,u){let h=0,f=0,d=0,m=0,b=0,g=0,p=u.matrixWorldInverse;for(let x=0,S=c.length;x<S;x++){let y=c[x];if(y.isSunLight){let T=n.sun[h];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(p),h++}else if(y.isDirectionalLight){let T=n.directional[f];T.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(p),f++}else if(y.isSpotLight){let T=n.spot[m];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(p),T.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(p),m++}else if(y.isRectAreaLight){let T=n.rectArea[b];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(p),a.identity(),r.copy(y.matrixWorld),r.premultiply(p),a.extractRotation(r),T.halfWidth.set(y.width*.5,0,0),T.halfHeight.set(0,y.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),b++}else if(y.isPointLight){let T=n.point[d];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(p),d++}else if(y.isHemisphereLight){let T=n.hemi[g];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(p),g++}}}return{setup:o,setupView:l,state:n}}function x0(i){let e=new lA(i),t=[],n=[],s=[];function r(h){u.camera=h,t.length=0,n.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):t.push(h)}function o(h){n.push(h)}function l(){e.setup(t),s.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function c(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function cA(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new x0(i),e.set(s,[o])):r>=a.length?(o=new x0(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var uA=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,hA=`uniform sampler2D shadow_pass;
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
}`,fA=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],dA=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],b0=new Ve,Pl=new O,Jf=new O;function pA(i,e,t){let n=new _r,s=new ae,r=new ae,a=new Ut,o=new ro,l=new Wc,c={},u=t.maxTextureSize,h={[An]:hi,[hi]:An,[gt]:gt},f=new ht({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ae},radius:{value:4}},vertexShader:uA,fragmentShader:hA}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new Tt;m.setAttribute("position",new At(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Rt(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ra;let p=this.type;this.render=function(M,v,A){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;this.type===hg&&(Je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ra);let I=i.getRenderTarget(),w=i.getActiveCubeFace(),E=i.getActiveMipmapLevel(),D=i.state;D.setBlending(gi),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let B=p!==this.type;B&&v.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(V=>V.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,V=M.length;P<V;P++){let z=M[P],H=z.shadow;if(H===void 0){Je("WebGLShadowMap:",z,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let J=H.getFrameExtents();s.multiply(J),r.copy(H.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/J.x),s.x=r.x*J.x,H.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/J.y),s.y=r.y*J.y,H.mapSize.y=r.y));let U=i.state.buffers.depth.getReversed();if(H.camera._reversedDepth=U,H.map===null||B===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===uo){if(z.isPointLight){Je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new mt(s.x,s.y,{format:Pr,type:wi,minFilter:Et,magFilter:Et,generateMipmaps:!1}),H.map.texture.name=z.name+".shadowMap",H.map.depthTexture=new fn(s.x,s.y,Ni),H.map.depthTexture.name=z.name+".shadowMapDepth",H.map.depthTexture.format=Ts,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Lt,H.map.depthTexture.magFilter=Lt}else z.isPointLight?(H.map=new Ll(s.x),H.map.depthTexture=new al(s.x,On)):(H.map=new mt(s.x,s.y),H.map.depthTexture=new fn(s.x,s.y,On)),H.map.depthTexture.name=z.name+".shadowMap",H.map.depthTexture.format=Ts,this.type===ra?(H.map.depthTexture.compareFunction=U?Of:Nf,H.map.depthTexture.minFilter=Et,H.map.depthTexture.magFilter=Et):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Lt,H.map.depthTexture.magFilter=Lt);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let X=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();z.isPointLight!==!0&&H.updateMatrices(z,A);let K=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:A.layers;for(let j=0;j<X;j++){let F=H.getCamera(j);if(z.isPointLight){let C=H.camera,k=H.matrix,q=z.distance||C.far;q!==C.far&&(C.far=q,C.updateProjectionMatrix()),Pl.setFromMatrixPosition(z.matrixWorld),C.position.copy(Pl),Jf.copy(C.position),Jf.add(fA[j]),C.up.copy(dA[j]),C.lookAt(Jf),C.updateMatrixWorld(),k.makeTranslation(-Pl.x,-Pl.y,-Pl.z),b0.multiplyMatrices(C.projectionMatrix,C.matrixWorldInverse),H._frustum.setFromProjectionMatrix(b0,C.coordinateSystem,C.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)i.setRenderTarget(H.map,j),i.clear();else{j===0&&(i.setRenderTarget(H.map),i.clear());let C=H.getViewport(j);a.set(r.x*C.x,r.y*C.y,r.x*C.z,r.y*C.w),D.viewport(a)}n=H.getFrustum(j),y(v,A,F,z,K,this.type)}H.isPointLightShadow!==!0&&this.type===uo&&x(H,A),H.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(I,w,E)};function x(M,v){let A=e.update(b);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null?M.mapPass=new mt(s.x,s.y,{format:Pr,type:wi}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),f.uniforms.shadow_pass.value=M.map.depthTexture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(v,null,A,f,b,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(v,null,A,d,b,null)}function S(M,v,A,I){let w=null,E=A.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(E!==void 0)w=E;else if(w=A.isPointLight===!0?l:o,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let D=w.uuid,B=v.uuid,P=c[D];P===void 0&&(P={},c[D]=P);let V=P[B];V===void 0&&(V=w.clone(),P[B]=V,v.addEventListener("dispose",T)),w=V}if(w.visible=v.visible,w.wireframe=v.wireframe,I===uo?w.side=v.shadowSide!==null?v.shadowSide:v.side:w.side=v.shadowSide!==null?v.shadowSide:h[v.side],w.alphaMap=v.alphaMap,w.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,w.map=v.map,w.clipShadows=v.clipShadows,w.clippingPlanes=v.clippingPlanes,w.clipIntersection=v.clipIntersection,w.displacementMap=v.displacementMap,w.displacementScale=v.displacementScale,w.displacementBias=v.displacementBias,w.wireframeLinewidth=v.wireframeLinewidth,w.linewidth=v.linewidth,A.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let D=i.properties.get(w);D.light=A}return w}function y(M,v,A,I,w,E){if(M.visible===!1)return;if(M.layers.test(w)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&E===uo)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,M.matrixWorld);let P=e.update(M),V=M.material;if(Array.isArray(V)){let z=P.groups;for(let H=0,J=z.length;H<J;H++){let U=z[H],X=V[U.materialIndex];if(X&&X.visible){let K=S(M,X,I,E);M.onBeforeShadow(i,M,v,A,P,K,U),i.renderBufferDirect(A,null,P,K,M,U),M.onAfterShadow(i,M,v,A,P,K,U)}}}else if(V.visible){let z=S(M,V,I,E);M.onBeforeShadow(i,M,v,A,P,z,null),i.renderBufferDirect(A,null,P,z,M,null),M.onAfterShadow(i,M,v,A,P,z,null)}}let B=M.children;for(let P=0,V=B.length;P<V;P++)y(B[P],v,A,I,w,E)}function T(M){M.target.removeEventListener("dispose",T);for(let A in c){let I=c[A],w=M.target.uuid;w in I&&(I[w].dispose(),delete I[w])}}}function mA(i,e){function t(){let W=!1,he=new Ut,oe=null,Pe=new Ut(0,0,0,0);return{setMask:function(we){oe!==we&&!W&&(i.colorMask(we,we,we,we),oe=we)},setLocked:function(we){W=we},setClear:function(we,Ce,$e,yt,Me){Me===!0&&(we*=yt,Ce*=yt,$e*=yt),he.set(we,Ce,$e,yt),Pe.equals(he)===!1&&(i.clearColor(we,Ce,$e,yt),Pe.copy(he))},reset:function(){W=!1,oe=null,Pe.set(-1,0,0,0)}}}function n(){let W=!1,he=!1,oe=null,Pe=null,we=null;return{setReversed:function(Ce){if(he!==Ce){let $e=e.get("EXT_clip_control");Ce?$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.ZERO_TO_ONE_EXT):$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.NEGATIVE_ONE_TO_ONE_EXT),he=Ce;let yt=we;we=null,this.setClear(yt)}},getReversed:function(){return he},setTest:function(Ce){Ce?Z(i.DEPTH_TEST):se(i.DEPTH_TEST)},setMask:function(Ce){oe!==Ce&&!W&&(i.depthMask(Ce),oe=Ce)},setFunc:function(Ce){if(he&&(Ce=Wg[Ce]),Pe!==Ce){switch(Ce){case _c:i.depthFunc(i.NEVER);break;case Ha:i.depthFunc(i.ALWAYS);break;case Ec:i.depthFunc(i.LESS);break;case Va:i.depthFunc(i.LEQUAL);break;case Rc:i.depthFunc(i.EQUAL);break;case Cc:i.depthFunc(i.GEQUAL);break;case Dc:i.depthFunc(i.GREATER);break;case Pc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Pe=Ce}},setLocked:function(Ce){W=Ce},setClear:function(Ce){we!==Ce&&(we=Ce,he&&(Ce=1-Ce),i.clearDepth(Ce))},reset:function(){W=!1,oe=null,Pe=null,we=null,he=!1}}}function s(){let W=!1,he=null,oe=null,Pe=null,we=null,Ce=null,$e=null,yt=null,Me=null;return{setTest:function(it){W||(it?Z(i.STENCIL_TEST):se(i.STENCIL_TEST))},setMask:function(it){he!==it&&!W&&(i.stencilMask(it),he=it)},setFunc:function(it,vt,ke){(oe!==it||Pe!==vt||we!==ke)&&(i.stencilFunc(it,vt,ke),oe=it,Pe=vt,we=ke)},setOp:function(it,vt,ke){(Ce!==it||$e!==vt||yt!==ke)&&(i.stencilOp(it,vt,ke),Ce=it,$e=vt,yt=ke)},setLocked:function(it){W=it},setClear:function(it){Me!==it&&(i.clearStencil(it),Me=it)},reset:function(){W=!1,he=null,oe=null,Pe=null,we=null,Ce=null,$e=null,yt=null,Me=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,u={},h={},f={},d=new WeakMap,m=[],b=null,g=!1,p=null,x=null,S=null,y=null,T=null,M=null,v=null,A=new Ne(0,0,0),I=0,w=!1,E=null,D=null,B=null,P=null,V=null,z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,J=0,U=i.getParameter(i.VERSION);U.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(U)[1]),H=J>=1):U.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),H=J>=2);let X=null,K={},j=i.getParameter(i.SCISSOR_BOX),F=i.getParameter(i.VIEWPORT),C=new Ut().fromArray(j),k=new Ut().fromArray(F);function q(W,he,oe,Pe){let we=new Uint8Array(4),Ce=i.createTexture();i.bindTexture(W,Ce),i.texParameteri(W,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(W,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let $e=0;$e<oe;$e++)W===i.TEXTURE_3D||W===i.TEXTURE_2D_ARRAY?i.texImage3D(he,0,i.RGBA,1,1,Pe,0,i.RGBA,i.UNSIGNED_BYTE,we):i.texImage2D(he+$e,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,we);return Ce}let ee={};ee[i.TEXTURE_2D]=q(i.TEXTURE_2D,i.TEXTURE_2D,1),ee[i.TEXTURE_CUBE_MAP]=q(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ee[i.TEXTURE_2D_ARRAY]=q(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ee[i.TEXTURE_3D]=q(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Z(i.DEPTH_TEST),a.setFunc(Va),ye(!1),ve(gf),Z(i.CULL_FACE),me(gi);function Z(W){u[W]!==!0&&(i.enable(W),u[W]=!0)}function se(W){u[W]!==!1&&(i.disable(W),u[W]=!1)}function fe(W,he){return f[W]!==he?(i.bindFramebuffer(W,he),f[W]=he,W===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=he),W===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=he),!0):!1}function pe(W,he){let oe=m,Pe=!1;if(W){oe=d.get(he),oe===void 0&&(oe=[],d.set(he,oe));let we=W.textures;if(oe.length!==we.length||oe[0]!==i.COLOR_ATTACHMENT0){for(let Ce=0,$e=we.length;Ce<$e;Ce++)oe[Ce]=i.COLOR_ATTACHMENT0+Ce;oe.length=we.length,Pe=!0}}else oe[0]!==i.BACK&&(oe[0]=i.BACK,Pe=!0);Pe&&i.drawBuffers(oe)}function be(W){return b!==W?(i.useProgram(W),b=W,!0):!1}let _e={[aa]:i.FUNC_ADD,[dg]:i.FUNC_SUBTRACT,[pg]:i.FUNC_REVERSE_SUBTRACT};_e[mg]=i.MIN,_e[gg]=i.MAX;let te={[vg]:i.ZERO,[xg]:i.ONE,[bg]:i.SRC_COLOR,[bf]:i.SRC_ALPHA,[wg]:i.SRC_ALPHA_SATURATE,[Ag]:i.DST_COLOR,[Sg]:i.DST_ALPHA,[yg]:i.ONE_MINUS_SRC_COLOR,[yf]:i.ONE_MINUS_SRC_ALPHA,[Tg]:i.ONE_MINUS_DST_COLOR,[Mg]:i.ONE_MINUS_DST_ALPHA,[_g]:i.CONSTANT_COLOR,[Eg]:i.ONE_MINUS_CONSTANT_COLOR,[Rg]:i.CONSTANT_ALPHA,[Cg]:i.ONE_MINUS_CONSTANT_ALPHA};function me(W,he,oe,Pe,we,Ce,$e,yt,Me,it){if(W===gi){g===!0&&(se(i.BLEND),g=!1);return}if(g===!1&&(Z(i.BLEND),g=!0),W!==fg){if(W!==p||it!==w){if((x!==aa||T!==aa)&&(i.blendEquation(i.FUNC_ADD),x=aa,T=aa),it)switch(W){case ho:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case hs:i.blendFunc(i.ONE,i.ONE);break;case vf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case xf:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:rt("WebGLState: Invalid blending: ",W);break}else switch(W){case ho:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case hs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case vf:rt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case xf:rt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:rt("WebGLState: Invalid blending: ",W);break}S=null,y=null,M=null,v=null,A.set(0,0,0),I=0,p=W,w=it}return}we=we||he,Ce=Ce||oe,$e=$e||Pe,(he!==x||we!==T)&&(i.blendEquationSeparate(_e[he],_e[we]),x=he,T=we),(oe!==S||Pe!==y||Ce!==M||$e!==v)&&(i.blendFuncSeparate(te[oe],te[Pe],te[Ce],te[$e]),S=oe,y=Pe,M=Ce,v=$e),(yt.equals(A)===!1||Me!==I)&&(i.blendColor(yt.r,yt.g,yt.b,Me),A.copy(yt),I=Me),p=W,w=!1}function ue(W,he){W.side===gt?se(i.CULL_FACE):Z(i.CULL_FACE);let oe=W.side===hi;he&&(oe=!oe),ye(oe),W.blending===ho&&W.transparent===!1?me(gi):me(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),a.setFunc(W.depthFunc),a.setTest(W.depthTest),a.setMask(W.depthWrite),r.setMask(W.colorWrite);let Pe=W.stencilWrite;o.setTest(Pe),Pe&&(o.setMask(W.stencilWriteMask),o.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),o.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),Ee(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?Z(i.SAMPLE_ALPHA_TO_COVERAGE):se(i.SAMPLE_ALPHA_TO_COVERAGE)}function ye(W){E!==W&&(W?i.frontFace(i.CW):i.frontFace(i.CCW),E=W)}function ve(W){W!==cg?(Z(i.CULL_FACE),W!==D&&(W===gf?i.cullFace(i.BACK):W===ug?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):se(i.CULL_FACE),D=W}function Oe(W){W!==B&&(H&&i.lineWidth(W),B=W)}function Ee(W,he,oe){W?(Z(i.POLYGON_OFFSET_FILL),(P!==he||V!==oe)&&(P=he,V=oe,a.getReversed()&&(he=-he,oe=-oe),i.polygonOffset(he,oe))):se(i.POLYGON_OFFSET_FILL)}function ut(W){W?Z(i.SCISSOR_TEST):se(i.SCISSOR_TEST)}function Be(W){W===void 0&&(W=i.TEXTURE0+z-1),X!==W&&(i.activeTexture(W),X=W)}function Ke(W,he,oe){oe===void 0&&(X===null?oe=i.TEXTURE0+z-1:oe=X);let Pe=K[oe];Pe===void 0&&(Pe={type:void 0,texture:void 0},K[oe]=Pe),(Pe.type!==W||Pe.texture!==he)&&(X!==oe&&(i.activeTexture(oe),X=oe),i.bindTexture(W,he||ee[W]),Pe.type=W,Pe.texture=he)}function G(){let W=K[X];W!==void 0&&W.type!==void 0&&(i.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function Gt(){try{i.compressedTexImage2D(...arguments)}catch(W){rt("WebGLState:",W)}}function st(){try{i.compressedTexImage3D(...arguments)}catch(W){rt("WebGLState:",W)}}function bt(){try{i.texSubImage2D(...arguments)}catch(W){rt("WebGLState:",W)}}function Ae(){try{i.texSubImage3D(...arguments)}catch(W){rt("WebGLState:",W)}}function Bt(){try{i.compressedTexSubImage2D(...arguments)}catch(W){rt("WebGLState:",W)}}function We(){try{i.compressedTexSubImage3D(...arguments)}catch(W){rt("WebGLState:",W)}}function Te(){try{i.texStorage2D(...arguments)}catch(W){rt("WebGLState:",W)}}function L(){try{i.texStorage3D(...arguments)}catch(W){rt("WebGLState:",W)}}function _(){try{i.texImage2D(...arguments)}catch(W){rt("WebGLState:",W)}}function $(){try{i.texImage3D(...arguments)}catch(W){rt("WebGLState:",W)}}function xe(W){return h[W]!==void 0?h[W]:i.getParameter(W)}function de(W,he){h[W]!==he&&(i.pixelStorei(W,he),h[W]=he)}function Re(W){C.equals(W)===!1&&(i.scissor(W.x,W.y,W.z,W.w),C.copy(W))}function Fe(W){k.equals(W)===!1&&(i.viewport(W.x,W.y,W.z,W.w),k.copy(W))}function le(W,he){let oe=c.get(he);oe===void 0&&(oe=new WeakMap,c.set(he,oe));let Pe=oe.get(W);Pe===void 0&&(Pe=i.getUniformBlockIndex(he,W.name),i.uniformBlockBinding(he,Pe,Pe),oe.set(W,Pe))}function ce(W,he,oe){let we=c.get(he).get(W);l[we]!==oe&&(i.bindBufferBase(i.UNIFORM_BUFFER,we,oe),l[we]=oe)}function De(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},X=null,K={},f={},l={},d=new WeakMap,m=[],b=null,g=!1,p=null,x=null,S=null,y=null,T=null,M=null,v=null,A=new Ne(0,0,0),I=0,w=!1,E=null,D=null,B=null,P=null,V=null,C.set(0,0,i.canvas.width,i.canvas.height),k.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Z,disable:se,bindFramebuffer:fe,drawBuffers:pe,useProgram:be,setBlending:me,setMaterial:ue,setFlipSided:ye,setCullFace:ve,setLineWidth:Oe,setPolygonOffset:Ee,setScissorTest:ut,activeTexture:Be,bindTexture:Ke,unbindTexture:G,compressedTexImage2D:Gt,compressedTexImage3D:st,texImage2D:_,texImage3D:$,pixelStorei:de,getParameter:xe,updateUBOMapping:le,uniformBlockBinding:ce,texStorage2D:Te,texStorage3D:L,texSubImage2D:bt,texSubImage3D:Ae,compressedTexSubImage2D:Bt,compressedTexSubImage3D:We,scissor:Re,viewport:Fe,reset:De}}function gA(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ae,u=new WeakMap,h=new Set,f,d=new WeakMap,m=new Set,b=new FinalizationRegistry(L=>m.delete(L)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(L,_){return g?new OffscreenCanvas(L,_):qa("canvas")}function x(L,_,$){let xe=1,de=Te(L);if((de.width>$||de.height>$)&&(xe=$/Math.max(de.width,de.height)),xe<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let Re=Math.floor(xe*de.width),Fe=Math.floor(xe*de.height);f===void 0&&(f=p(Re,Fe));let le=_?p(Re,Fe):f;return le.width=Re,le.height=Fe,le.getContext("2d").drawImage(L,0,0,Re,Fe),Je("WebGLRenderer: Texture has been resized from ("+de.width+"x"+de.height+") to ("+Re+"x"+Fe+")."),le}else return"data"in L&&Je("WebGLRenderer: Image in DataTexture is too big ("+de.width+"x"+de.height+")."),L;return L}function S(L){return L.generateMipmaps}function y(L){i.generateMipmap(L)}function T(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(L,_,$,xe,de,Re=!1){if(L!==null){if(i[L]!==void 0)return i[L];Je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Fe;xe&&(Fe=e.get("EXT_texture_norm16"),Fe||Je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let le=_;if(_===i.RED&&($===i.FLOAT&&(le=i.R32F),$===i.HALF_FLOAT&&(le=i.R16F),$===i.UNSIGNED_BYTE&&(le=i.R8),$===i.UNSIGNED_SHORT&&Fe&&(le=Fe.R16_EXT),$===i.SHORT&&Fe&&(le=Fe.R16_SNORM_EXT)),_===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(le=i.R8UI),$===i.UNSIGNED_SHORT&&(le=i.R16UI),$===i.UNSIGNED_INT&&(le=i.R32UI),$===i.BYTE&&(le=i.R8I),$===i.SHORT&&(le=i.R16I),$===i.INT&&(le=i.R32I)),_===i.RG&&($===i.FLOAT&&(le=i.RG32F),$===i.HALF_FLOAT&&(le=i.RG16F),$===i.UNSIGNED_BYTE&&(le=i.RG8),$===i.UNSIGNED_SHORT&&Fe&&(le=Fe.RG16_EXT),$===i.SHORT&&Fe&&(le=Fe.RG16_SNORM_EXT)),_===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(le=i.RG8UI),$===i.UNSIGNED_SHORT&&(le=i.RG16UI),$===i.UNSIGNED_INT&&(le=i.RG32UI),$===i.BYTE&&(le=i.RG8I),$===i.SHORT&&(le=i.RG16I),$===i.INT&&(le=i.RG32I)),_===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(le=i.RGB8UI),$===i.UNSIGNED_SHORT&&(le=i.RGB16UI),$===i.UNSIGNED_INT&&(le=i.RGB32UI),$===i.BYTE&&(le=i.RGB8I),$===i.SHORT&&(le=i.RGB16I),$===i.INT&&(le=i.RGB32I)),_===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(le=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(le=i.RGBA16UI),$===i.UNSIGNED_INT&&(le=i.RGBA32UI),$===i.BYTE&&(le=i.RGBA8I),$===i.SHORT&&(le=i.RGBA16I),$===i.INT&&(le=i.RGBA32I)),_===i.RGB&&($===i.UNSIGNED_SHORT&&Fe&&(le=Fe.RGB16_EXT),$===i.SHORT&&Fe&&(le=Fe.RGB16_SNORM_EXT),$===i.UNSIGNED_INT_5_9_9_9_REV&&(le=i.RGB9_E5),$===i.UNSIGNED_INT_10F_11F_11F_REV&&(le=i.R11F_G11F_B10F)),_===i.RGBA){let ce=Re?Ko:Mt.getTransfer(de);$===i.FLOAT&&(le=i.RGBA32F),$===i.HALF_FLOAT&&(le=i.RGBA16F),$===i.UNSIGNED_BYTE&&(le=ce===Wt?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT&&Fe&&(le=Fe.RGBA16_EXT),$===i.SHORT&&Fe&&(le=Fe.RGBA16_SNORM_EXT),$===i.UNSIGNED_SHORT_4_4_4_4&&(le=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(le=i.RGB5_A1)}return(le===i.R16F||le===i.R32F||le===i.RG16F||le===i.RG32F||le===i.RGBA16F||le===i.RGBA32F)&&e.get("EXT_color_buffer_float"),le}function v(L,_){let $;return L?_===null||_===On||_===Ps?$=i.DEPTH24_STENCIL8:_===Ni?$=i.DEPTH32F_STENCIL8:_===mo&&($=i.DEPTH24_STENCIL8,Je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===On||_===Ps?$=i.DEPTH_COMPONENT24:_===Ni?$=i.DEPTH_COMPONENT32F:_===mo&&($=i.DEPTH_COMPONENT16),$}function A(L,_){return S(L)===!0||L.isFramebufferTexture&&L.minFilter!==Lt&&L.minFilter!==Et?Math.log2(Math.max(_.width,_.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?_.mipmaps.length:1}function I(L){let _=new WeakRef(L);n.get(L).__ref=_,m.add(_),b.register(L,_,_)}function w(L){let _=n.get(L).__ref;_!==void 0&&(m.delete(_),b.unregister(_))}function E(L){B(L.target)}function D(L){P(L.target)}function B(L){L.removeEventListener("dispose",E),w(L),z(L),L.isVideoTexture&&u.delete(L),L.isHTMLTexture&&h.delete(L)}function P(L){L.removeEventListener("dispose",D),w(L),J(L)}function V(){for(let L of m){let _=L.deref();_!==void 0&&(_.isRenderTarget===!0?P(_):B(_))}m.clear(),h.clear()}function z(L){let _=n.get(L);if(_.__webglInit===void 0)return;let $=L.source,xe=d.get($);if(xe){let de=xe[_.__cacheKey];de.usedTimes--,de.usedTimes===0&&H(L),Object.keys(xe).length===0&&d.delete($)}n.remove(L)}function H(L){let _=n.get(L);i.deleteTexture(_.__webglTexture);let $=L.source,xe=d.get($);delete xe[_.__cacheKey],a.memory.textures--}function J(L){let _=n.get(L);_.__depthDisposeCallback&&_.__depthDisposeCallback();let $=L.depthTexture;if($&&$.renderTarget===L&&B($),L.isWebGLCubeRenderTarget)for(let de=0;de<6;de++){if(Array.isArray(_.__webglFramebuffer[de]))for(let Re=0;Re<_.__webglFramebuffer[de].length;Re++)i.deleteFramebuffer(_.__webglFramebuffer[de][Re]);else i.deleteFramebuffer(_.__webglFramebuffer[de]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[de])}else{if(Array.isArray(_.__webglFramebuffer))for(let de=0;de<_.__webglFramebuffer.length;de++)i.deleteFramebuffer(_.__webglFramebuffer[de]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let de=0;de<_.__webglColorRenderbuffer.length;de++)_.__webglColorRenderbuffer[de]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[de]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let xe=L.textures;for(let de=0,Re=xe.length;de<Re;de++){let Fe=n.get(xe[de]);Fe.__webglTexture&&(i.deleteTexture(Fe.__webglTexture),a.memory.textures--),n.remove(xe[de])}n.remove(L)}let U=0;function X(){U=0}function K(){return U}function j(L){U=L}function F(){let L=U;return L>=s.maxTextures&&Je("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),U+=1,L}function C(L){let _=[];return _.push(L.wrapS),_.push(L.wrapT),_.push(L.wrapR||0),_.push(L.magFilter),_.push(L.minFilter),_.push(L.anisotropy),_.push(L.internalFormat),_.push(L.format),_.push(L.type),_.push(L.generateMipmaps),_.push(L.mipmapsAutoUpdate),_.push(L.premultiplyAlpha),_.push(L.flipY),_.push(L.unpackAlignment),_.push(L.colorSpace),_.join()}function k(L,_){let $=n.get(L);if(L.isVideoTexture&&Bt(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&$.__version!==L.version){let xe=L.image;if(xe===null)Je("WebGLRenderer: Texture marked for update but no image data found.");else if(xe.complete===!1)Je("WebGLRenderer: Texture marked for update but image is incomplete");else{ue($,L,_);return}}else L.isExternalTexture&&($.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+_)}function q(L,_){let $=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&$.__version!==L.version){ue($,L,_);return}else L.isExternalTexture&&($.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+_)}function ee(L,_){let $=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&$.__version!==L.version){ue($,L,_);return}t.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+_)}function Z(L,_){let $=n.get(L);if(L.version>0&&$.__version!==L.version){ye($,L,_);return}t.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+_)}let se={[hn]:i.REPEAT,[Wn]:i.CLAMP_TO_EDGE,[Wa]:i.MIRRORED_REPEAT},fe={[Lt]:i.NEAREST,[tu]:i.NEAREST_MIPMAP_NEAREST,[la]:i.NEAREST_MIPMAP_LINEAR,[Et]:i.LINEAR,[po]:i.LINEAR_MIPMAP_NEAREST,[Tn]:i.LINEAR_MIPMAP_LINEAR},pe={[Bg]:i.NEVER,[kf]:i.ALWAYS,[Ng]:i.LESS,[Nf]:i.LEQUAL,[Og]:i.EQUAL,[Of]:i.GEQUAL,[kg]:i.GREATER,[zg]:i.NOTEQUAL};function be(L,_){if(_.type===Ni&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===Et||_.magFilter===po||_.magFilter===la||_.magFilter===Tn||_.minFilter===Et||_.minFilter===po||_.minFilter===la||_.minFilter===Tn)&&Je("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,se[_.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,se[_.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,se[_.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,fe[_.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,fe[_.minFilter]),_.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,pe[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Lt||_.minFilter!==la&&_.minFilter!==Tn||_.type===Ni&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let $=e.get("EXT_texture_filter_anisotropic");i.texParameterf(L,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function _e(L,_){let $=!1;L.__webglInit===void 0&&(L.__webglInit=!0,_.addEventListener("dispose",E),I(_));let xe=_.source,de=d.get(xe);de===void 0&&(de={},d.set(xe,de));let Re=C(_);if(Re!==L.__cacheKey){de[Re]===void 0&&(de[Re]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,$=!0),de[Re].usedTimes++;let Fe=de[L.__cacheKey];Fe!==void 0&&(de[L.__cacheKey].usedTimes--,Fe.usedTimes===0&&H(_)),L.__cacheKey=Re,L.__webglTexture=de[Re].texture}return $}function te(L,_,$){return Math.floor(Math.floor(L/$)/_)}function me(L,_,$,xe){let Re=L.updateRanges;if(Re.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,$,xe,_.data);else{Re.sort((W,he)=>W.start-he.start);let Fe=0;for(let W=1;W<Re.length;W++){let he=Re[Fe],oe=Re[W],Pe=he.start+he.count,we=te(oe.start,_.width,4),Ce=te(he.start,_.width,4);oe.start<=Pe+1&&we===Ce&&te(oe.start+oe.count-1,_.width,4)===we?he.count=Math.max(he.count,oe.start+oe.count-he.start):(++Fe,Re[Fe]=oe)}Re.length=Fe+1;let le=t.getParameter(i.UNPACK_ROW_LENGTH),ce=t.getParameter(i.UNPACK_SKIP_PIXELS),De=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let W=0,he=Re.length;W<he;W++){let oe=Re[W],Pe=Math.floor(oe.start/4),we=Math.ceil(oe.count/4),Ce=Pe%_.width,$e=Math.floor(Pe/_.width),yt=we,Me=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ce),t.pixelStorei(i.UNPACK_SKIP_ROWS,$e),t.texSubImage2D(i.TEXTURE_2D,0,Ce,$e,yt,Me,$,xe,_.data)}L.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,le),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ce),t.pixelStorei(i.UNPACK_SKIP_ROWS,De)}}function ue(L,_,$){let xe=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(xe=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(xe=i.TEXTURE_3D);let de=_e(L,_),Re=_.source;t.bindTexture(xe,L.__webglTexture,i.TEXTURE0+$);let Fe=n.get(Re);if(Re.version!==Fe.__version||de===!0){if(t.activeTexture(i.TEXTURE0+$),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){let Me=Mt.getPrimaries(Mt.workingColorSpace),it=_.colorSpace===dn?null:Mt.getPrimaries(_.colorSpace),vt=_.colorSpace===dn||Me===it?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,vt)}t.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment);let ce=x(_.image,!1,s.maxTextureSize);ce=We(_,ce);let De=r.convert(_.format,_.colorSpace),W=r.convert(_.type),he=M(_.internalFormat,De,W,_.normalized,_.colorSpace,_.isVideoTexture);be(xe,_);let oe,Pe=_.mipmaps,we=_.isVideoTexture!==!0,Ce=Fe.__version===void 0||de===!0,$e=Re.dataReady,yt=A(_,ce);if(_.isDepthTexture)he=v(_.format===jn,_.type),Ce&&(we?t.texStorage2D(i.TEXTURE_2D,1,he,ce.width,ce.height):t.texImage2D(i.TEXTURE_2D,0,he,ce.width,ce.height,0,De,W,null));else if(_.isDataTexture)if(Pe.length>0){we&&Ce&&t.texStorage2D(i.TEXTURE_2D,yt,he,Pe[0].width,Pe[0].height);for(let Me=0,it=Pe.length;Me<it;Me++)oe=Pe[Me],we?$e&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,oe.width,oe.height,De,W,oe.data):t.texImage2D(i.TEXTURE_2D,Me,he,oe.width,oe.height,0,De,W,oe.data);_.generateMipmaps=!1}else we?(Ce&&t.texStorage2D(i.TEXTURE_2D,yt,he,ce.width,ce.height),$e&&me(_,ce,De,W)):t.texImage2D(i.TEXTURE_2D,0,he,ce.width,ce.height,0,De,W,ce.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){we&&Ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,yt,he,Pe[0].width,Pe[0].height,ce.depth);for(let Me=0,it=Pe.length;Me<it;Me++)if(oe=Pe[Me],_.format!==_i)if(De!==null)if(we){if($e)if(_.layerUpdates.size>0){let vt=Kf(oe.width,oe.height,_.format,_.type);for(let ke of _.layerUpdates){let Xt=oe.data.subarray(ke*vt/oe.data.BYTES_PER_ELEMENT,(ke+1)*vt/oe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,ke,oe.width,oe.height,1,De,Xt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,0,oe.width,oe.height,ce.depth,De,oe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Me,he,oe.width,oe.height,ce.depth,0,oe.data,0,0);else Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else we?$e&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,0,oe.width,oe.height,ce.depth,De,W,oe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Me,he,oe.width,oe.height,ce.depth,0,De,W,oe.data);_.layerUpdates.size>0&&_.clearLayerUpdates()}else{we&&Ce&&t.texStorage2D(i.TEXTURE_2D,yt,he,Pe[0].width,Pe[0].height);for(let Me=0,it=Pe.length;Me<it;Me++)oe=Pe[Me],_.format!==_i?De!==null?we?$e&&t.compressedTexSubImage2D(i.TEXTURE_2D,Me,0,0,oe.width,oe.height,De,oe.data):t.compressedTexImage2D(i.TEXTURE_2D,Me,he,oe.width,oe.height,0,oe.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):we?$e&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,oe.width,oe.height,De,W,oe.data):t.texImage2D(i.TEXTURE_2D,Me,he,oe.width,oe.height,0,De,W,oe.data)}else if(_.isDataArrayTexture)if(we){if(Ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,yt,he,ce.width,ce.height,ce.depth),$e)if(_.layerUpdates.size>0){let Me=Kf(ce.width,ce.height,_.format,_.type);for(let it of _.layerUpdates){let vt=ce.data.subarray(it*Me/ce.data.BYTES_PER_ELEMENT,(it+1)*Me/ce.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,it,ce.width,ce.height,1,De,W,vt)}_.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,De,W,ce.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,he,ce.width,ce.height,ce.depth,0,De,W,ce.data);else if(_.isData3DTexture)we?(Ce&&t.texStorage3D(i.TEXTURE_3D,yt,he,ce.width,ce.height,ce.depth),$e&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,De,W,ce.data)):t.texImage3D(i.TEXTURE_3D,0,he,ce.width,ce.height,ce.depth,0,De,W,ce.data);else if(_.isFramebufferTexture){if(Ce)if(we)t.texStorage2D(i.TEXTURE_2D,yt,he,ce.width,ce.height);else{let Me=ce.width,it=ce.height;for(let vt=0;vt<yt;vt++)t.texImage2D(i.TEXTURE_2D,vt,he,Me,it,0,De,W,null),Me>>=1,it>>=1}}else if(_.isHTMLTexture){if("texElementImage2D"in i){let Me=i.canvas;if(Me.hasAttribute("layoutsubtree")||Me.setAttribute("layoutsubtree","true"),ce.parentNode!==Me){Me.appendChild(ce),h.add(_),Me.onpaint=it=>{let vt=it.changedElements;for(let ke of h)vt.includes(ke.image)&&(ke.needsUpdate=!0)},Me.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ce);else{let vt=i.RGBA,ke=i.RGBA,Xt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,vt,ke,Xt,ce)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Pe.length>0){if(we&&Ce){let Me=Te(Pe[0]);t.texStorage2D(i.TEXTURE_2D,yt,he,Me.width,Me.height)}for(let Me=0,it=Pe.length;Me<it;Me++)oe=Pe[Me],we?$e&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,De,W,oe):t.texImage2D(i.TEXTURE_2D,Me,he,De,W,oe);_.generateMipmaps=!1}else if(we){if(Ce){let Me=Te(ce);t.texStorage2D(i.TEXTURE_2D,yt,he,Me.width,Me.height)}$e&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,De,W,ce)}else t.texImage2D(i.TEXTURE_2D,0,he,De,W,ce);S(_)&&_.mipmapsAutoUpdate===!0&&y(xe),Fe.__version=Re.version,_.onUpdate&&_.onUpdate(_)}L.__version=_.version}function ye(L,_,$){if(_.image.length!==6)return;let xe=_e(L,_),de=_.source;t.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+$);let Re=n.get(de);if(de.version!==Re.__version||xe===!0){t.activeTexture(i.TEXTURE0+$);let Fe=Mt.getPrimaries(Mt.workingColorSpace),le=_.colorSpace===dn?null:Mt.getPrimaries(_.colorSpace),ce=_.colorSpace===dn||Fe===le?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce);let De=_.isCompressedTexture||_.image[0].isCompressedTexture,W=_.image[0]&&_.image[0].isDataTexture,he=[];for(let ke=0;ke<6;ke++)!De&&!W?he[ke]=x(_.image[ke],!0,s.maxCubemapSize):he[ke]=W?_.image[ke].image:_.image[ke],he[ke]=We(_,he[ke]);let oe=he[0],Pe=r.convert(_.format,_.colorSpace),we=r.convert(_.type),Ce=M(_.internalFormat,Pe,we,_.normalized,_.colorSpace),$e=_.isVideoTexture!==!0,yt=Re.__version===void 0||xe===!0,Me=de.dataReady,it=A(_,oe);be(i.TEXTURE_CUBE_MAP,_);let vt;if(_.isDepthTexture){if(Ce=v(_.format===jn,_.type),yt)if($e)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ce,oe.width,oe.height);else for(let ke=0;ke<6;ke++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,Ce,oe.width,oe.height,0,Pe,we,null)}else if(De){$e&&yt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,it,Ce,oe.width,oe.height);for(let ke=0;ke<6;ke++){vt=he[ke].mipmaps;for(let Xt=0;Xt<vt.length;Xt++){let Ii=vt[Xt];_.format!==_i?Pe!==null?$e?Me&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,Xt,0,0,Ii.width,Ii.height,Pe,Ii.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,Xt,Ce,Ii.width,Ii.height,0,Ii.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$e?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,Xt,0,0,Ii.width,Ii.height,Pe,we,Ii.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,Xt,Ce,Ii.width,Ii.height,0,Pe,we,Ii.data)}}}else{if(vt=_.mipmaps,$e&&yt){vt.length>0&&it++;let ke=Te(he[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,it,Ce,ke.width,ke.height)}for(let ke=0;ke<6;ke++)if(W){$e?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,0,0,he[ke].width,he[ke].height,Pe,we,he[ke].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,Ce,he[ke].width,he[ke].height,0,Pe,we,he[ke].data);for(let Xt=0;Xt<vt.length;Xt++){let gr=vt[Xt].image[ke].image;$e?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,Xt+1,0,0,gr.width,gr.height,Pe,we,gr.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,Xt+1,Ce,gr.width,gr.height,0,Pe,we,gr.data)}}else{$e?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,0,0,Pe,we,he[ke]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,Ce,Pe,we,he[ke]);for(let Xt=0;Xt<vt.length;Xt++){let Ii=vt[Xt];$e?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,Xt+1,0,0,Pe,we,Ii.image[ke]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,Xt+1,Ce,Pe,we,Ii.image[ke])}}}S(_)&&_.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),Re.__version=de.version,_.onUpdate&&_.onUpdate(_)}L.__version=_.version}function ve(L,_,$,xe,de,Re){let Fe=r.convert($.format,$.colorSpace),le=r.convert($.type),ce=M($.internalFormat,Fe,le,$.normalized,$.colorSpace),De=n.get(_),W=n.get($);if(W.__renderTarget=_,!De.__hasExternalTextures){let he=Math.max(1,_.width>>Re),oe=Math.max(1,_.height>>Re);de===i.TEXTURE_3D||de===i.TEXTURE_2D_ARRAY?t.texImage3D(de,Re,ce,he,oe,_.depth,0,Fe,le,null):t.texImage2D(de,Re,ce,he,oe,0,Fe,le,null)}t.bindFramebuffer(i.FRAMEBUFFER,L),Ae(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xe,de,W.__webglTexture,0,bt(_)):(de===i.TEXTURE_2D||de>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&de<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,xe,de,W.__webglTexture,Re),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Oe(L,_,$){if(i.bindRenderbuffer(i.RENDERBUFFER,L),_.depthBuffer){let xe=_.depthTexture,de=xe&&xe.isDepthTexture?xe.type:null,Re=v(_.stencilBuffer,de),Fe=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ae(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,bt(_),Re,_.width,_.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,bt(_),Re,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,Re,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Fe,i.RENDERBUFFER,L)}else{let xe=_.textures;for(let de=0;de<xe.length;de++){let Re=xe[de],Fe=r.convert(Re.format,Re.colorSpace),le=r.convert(Re.type),ce=M(Re.internalFormat,Fe,le,Re.normalized,Re.colorSpace);Ae(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,bt(_),ce,_.width,_.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,bt(_),ce,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,ce,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ee(L,_,$){let xe=_.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,L),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let de=n.get(_.depthTexture);de.__renderTarget=_;let Re=xe?_.depthTexture.image[0]:_.depthTexture.image;(!de.__webglTexture||Re.width!==_.width||Re.height!==_.height)&&(Re.width=_.width,Re.height=_.height,_.depthTexture.needsUpdate=!0),xe?Z(_.depthTexture,0):k(_.depthTexture,0);let Fe=de.__webglTexture,le=bt(_),ce=xe?i.TEXTURE_CUBE_MAP_POSITIVE_X+$:i.TEXTURE_2D,De=_.depthTexture.format===jn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(_.depthTexture.format===Ts)Ae(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,De,ce,Fe,0,le):i.framebufferTexture2D(i.FRAMEBUFFER,De,ce,Fe,0);else if(_.depthTexture.format===jn)Ae(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,De,ce,Fe,0,le):i.framebufferTexture2D(i.FRAMEBUFFER,De,ce,Fe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ut(L){let _=n.get(L),$=L.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==L.depthTexture){let xe=L.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),xe){let de=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,xe.removeEventListener("dispose",de)};xe.addEventListener("dispose",de),_.__depthDisposeCallback=de}_.__boundDepthTexture=xe}if(L.depthTexture&&!_.__autoAllocateDepthBuffer)if($)for(let xe=0;xe<6;xe++)Ee(_.__webglFramebuffer[xe],L,xe);else L.texture.mipmaps.length>0?Ee(_.__webglFramebuffer[0],L,0):Ee(_.__webglFramebuffer,L,0);else if($){_.__webglDepthbuffer=[];for(let xe=0;xe<6;xe++)if(t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[xe]),_.__webglDepthbuffer[xe]===void 0)_.__webglDepthbuffer[xe]=i.createRenderbuffer(),Oe(_.__webglDepthbuffer[xe],L,!1);else{let de=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Re=_.__webglDepthbuffer[xe];i.bindRenderbuffer(i.RENDERBUFFER,Re),i.framebufferRenderbuffer(i.FRAMEBUFFER,de,i.RENDERBUFFER,Re)}}else if(L.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),Oe(_.__webglDepthbuffer,L,!1);else{let de=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Re=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Re),i.framebufferRenderbuffer(i.FRAMEBUFFER,de,i.RENDERBUFFER,Re)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Be(L,_,$){let xe=n.get(L);_!==void 0&&ve(xe.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&ut(L)}function Ke(L){let _=L.texture,$=n.get(L),xe=n.get(_);L.addEventListener("dispose",D),I(L);let de=L.textures,Re=L.isWebGLCubeRenderTarget===!0,Fe=de.length>1;if(Fe||(xe.__webglTexture===void 0&&(xe.__webglTexture=i.createTexture()),xe.__version=_.version,a.memory.textures++),Re){$.__webglFramebuffer=[];for(let le=0;le<6;le++)if(_.mipmaps.length>0){$.__webglFramebuffer[le]=[];for(let ce=0;ce<_.mipmaps.length;ce++)$.__webglFramebuffer[le][ce]=i.createFramebuffer()}else $.__webglFramebuffer[le]=i.createFramebuffer()}else{if(_.mipmaps.length>0){$.__webglFramebuffer=[];for(let le=0;le<_.mipmaps.length;le++)$.__webglFramebuffer[le]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(Fe)for(let le=0,ce=de.length;le<ce;le++){let De=n.get(de[le]);De.__webglTexture===void 0&&(De.__webglTexture=i.createTexture(),a.memory.textures++)}if(L.samples>0&&Ae(L)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let le=0;le<de.length;le++){let ce=de[le];$.__webglColorRenderbuffer[le]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[le]);let De=r.convert(ce.format,ce.colorSpace),W=r.convert(ce.type),he=M(ce.internalFormat,De,W,ce.normalized,ce.colorSpace,L.isXRRenderTarget===!0),oe=bt(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,oe,he,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.RENDERBUFFER,$.__webglColorRenderbuffer[le])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),Oe($.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Re){t.bindTexture(i.TEXTURE_CUBE_MAP,xe.__webglTexture),be(i.TEXTURE_CUBE_MAP,_);for(let le=0;le<6;le++)if(_.mipmaps.length>0)for(let ce=0;ce<_.mipmaps.length;ce++)ve($.__webglFramebuffer[le][ce],L,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+le,ce);else ve($.__webglFramebuffer[le],L,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0);S(_)?y(i.TEXTURE_CUBE_MAP):_.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}else if(Fe){for(let le=0,ce=de.length;le<ce;le++){let De=de[le],W=n.get(De),he=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(he=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(he,W.__webglTexture),be(he,De),ve($.__webglFramebuffer,L,De,i.COLOR_ATTACHMENT0+le,he,0),S(De)&&y(he)}t.unbindTexture()}else{let le=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(le=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(le,xe.__webglTexture),be(le,_),_.mipmaps.length>0)for(let ce=0;ce<_.mipmaps.length;ce++)ve($.__webglFramebuffer[ce],L,_,i.COLOR_ATTACHMENT0,le,ce);else ve($.__webglFramebuffer,L,_,i.COLOR_ATTACHMENT0,le,0);S(_)?y(le):_.mipmaps.length>0&&i.texParameteri(le,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}L.depthBuffer&&ut(L)}function G(L){let _=L.textures;for(let $=0,xe=_.length;$<xe;$++){let de=_[$];if(S(de)&&de.mipmapsAutoUpdate===!0){let Re=T(L),Fe=n.get(de).__webglTexture;t.bindTexture(Re,Fe),y(Re),t.unbindTexture()}}}let Gt=[];function st(L){if(L.samples>0){if(Ae(L)===!1){let _=L.textures,$=L.width,xe=L.height,de=i.COLOR_BUFFER_BIT,Re=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Fe=n.get(L),le=_.length>1;if(le)for(let De=0;De<_.length;De++)t.bindFramebuffer(i.FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer);for(let De=0;De<_.length;De++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(de|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(de|=i.STENCIL_BUFFER_BIT)),le){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Fe.__webglColorRenderbuffer[De]);let W=n.get(_[De]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,W,0)}i.blitFramebuffer(0,0,$,xe,0,0,$,xe,de,i.NEAREST),l===!0&&(Gt.length=0,Gt.push(i.COLOR_ATTACHMENT0+De),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&Gt.push(Re),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Gt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),le)for(let De=0;De<_.length;De++){t.bindFramebuffer(i.FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.RENDERBUFFER,Fe.__webglColorRenderbuffer[De]);let W=n.get(_[De]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.TEXTURE_2D,W,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Fe.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let _=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function bt(L){return Math.min(s.maxSamples,L.samples)}function Ae(L){let _=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Bt(L){let _=a.render.frame;u.get(L)!==_&&(u.set(L,_),L.update())}function We(L,_){let $=L.colorSpace,xe=L.format,de=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||$!==Ai&&$!==dn&&(Mt.getTransfer($)===Wt?(xe!==_i||de!==Qt)&&Je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):rt("WebGLTextures: Unsupported texture color space:",$)),_}function Te(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=X,this.getTextureUnits=K,this.setTextureUnits=j,this.setTexture2D=k,this.setTexture2DArray=q,this.setTexture3D=ee,this.setTextureCube=Z,this.rebindTextures=Be,this.setupRenderTarget=Ke,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=st,this.setupDepthRenderbuffer=ut,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=Ae,this.dispose=V}function vA(i,e){function t(n,s=dn){let r,a=Mt.getTransfer(s);if(n===Qt)return i.UNSIGNED_BYTE;if(n===nu)return i.UNSIGNED_SHORT_4_4_4_4;if(n===su)return i.UNSIGNED_SHORT_5_5_5_1;if(n===If)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Lf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Df)return i.BYTE;if(n===Pf)return i.SHORT;if(n===mo)return i.UNSIGNED_SHORT;if(n===iu)return i.INT;if(n===On)return i.UNSIGNED_INT;if(n===Ni)return i.FLOAT;if(n===wi)return i.HALF_FLOAT;if(n===Ff)return i.ALPHA;if(n===Uf)return i.RGB;if(n===_i)return i.RGBA;if(n===Ts)return i.DEPTH_COMPONENT;if(n===jn)return i.DEPTH_STENCIL;if(n===ca)return i.RED;if(n===ru)return i.RED_INTEGER;if(n===Pr)return i.RG;if(n===au)return i.RG_INTEGER;if(n===ou)return i.RGBA_INTEGER;if(n===Al||n===Tl||n===wl||n===_l)if(a===Wt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Al)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Tl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===wl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===_l)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Al)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Tl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===wl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===_l)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===lu||n===cu||n===uu||n===hu)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===lu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===cu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===uu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===hu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===fu||n===du||n===pu||n===mu||n===gu||n===El||n===vu)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===fu||n===du)return a===Wt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===pu)return a===Wt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===mu)return r.COMPRESSED_R11_EAC;if(n===gu)return r.COMPRESSED_SIGNED_R11_EAC;if(n===El)return r.COMPRESSED_RG11_EAC;if(n===vu)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===xu||n===bu||n===yu||n===Su||n===Mu||n===Au||n===Tu||n===wu||n===_u||n===Eu||n===Ru||n===Cu||n===Du||n===Pu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===xu)return a===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===bu)return a===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===yu)return a===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Su)return a===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Mu)return a===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Au)return a===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Tu)return a===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===wu)return a===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===_u)return a===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Eu)return a===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ru)return a===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Cu)return a===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Du)return a===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Pu)return a===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Iu||n===Lu||n===Fu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Iu)return a===Wt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Lu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Fu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Uu||n===Bu||n===Rl||n===Nu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Uu)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Bu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Rl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Nu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ps?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var xA=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,bA=`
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

}`,rd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ol(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ht({vertexShader:xA,fragmentShader:bA,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Rt(new Ct(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ad=class extends tn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,m=null,b=typeof XRWebGLBinding<"u",g=new rd,p={},x=t.getContextAttributes(),S=null,y=null,T=[],M=[],v=new ae,A=null,I=null,w=new mi;w.viewport=new Ut;let E=new mi;E.viewport=new Ut;let D=[w,E],B=new Jc,P=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(C){let k=T[C];return k===void 0&&(k=new Ka,T[C]=k),k.getTargetRaySpace()},this.getControllerGrip=function(C){let k=T[C];return k===void 0&&(k=new Ka,T[C]=k),k.getGripSpace()},this.getHand=function(C){let k=T[C];return k===void 0&&(k=new Ka,T[C]=k),k.getHandSpace()};function z(C){let k=M.indexOf(C.inputSource);if(k===-1)return;let q=T[k];q!==void 0&&(q.update(C.inputSource,C.frame,c||a),q.dispatchEvent({type:C.type,data:C.inputSource}))}function H(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",J);for(let C=0;C<T.length;C++){let k=M[C];k!==null&&(M[C]=null,T[C].disconnect(k))}P=null,V=null,g.reset();for(let C in p)delete p[C];if(e.setRenderTarget(S),d=null,f=null,h=null,s=null,y=null,F.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(v.width,v.height,!1),I!==null){let C=I.camera;C.fov=I.fov,C.zoom=I.zoom,C.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(C){r=C,n.isPresenting===!0&&Je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(C){o=C,n.isPresenting===!0&&Je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(C){c=C},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&b&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(C){if(s=C,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",H),s.addEventListener("inputsourceschange",J),x.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(v),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let q=null,ee=null,Z=null;x.depth&&(Z=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,q=x.stencil?jn:Ts,ee=x.stencil?Ps:On);let se={colorFormat:t.RGBA8,depthFormat:Z,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(se),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new mt(f.textureWidth,f.textureHeight,{format:_i,type:Qt,depthTexture:new fn(f.textureWidth,f.textureHeight,ee,void 0,void 0,void 0,void 0,void 0,void 0,q),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let q={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,q),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new mt(d.framebufferWidth,d.framebufferHeight,{format:_i,type:Qt,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),F.setContext(s),F.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function J(C){for(let k=0;k<C.removed.length;k++){let q=C.removed[k],ee=M.indexOf(q);ee>=0&&(M[ee]=null,T[ee].disconnect(q))}for(let k=0;k<C.added.length;k++){let q=C.added[k],ee=M.indexOf(q);if(ee===-1){for(let se=0;se<T.length;se++)if(se>=M.length){M.push(q),ee=se;break}else if(M[se]===null){M[se]=q,ee=se;break}if(ee===-1)break}let Z=T[ee];Z&&Z.connect(q)}}function U(C,k){k===null?C.matrixWorld.copy(C.matrix):C.matrixWorld.multiplyMatrices(k.matrixWorld,C.matrix),C.matrixWorldInverse.copy(C.matrixWorld).invert()}this.updateCamera=function(C){if(s===null)return;let k=C.near,q=C.far;g.texture!==null&&(g.depthNear>0&&(k=g.depthNear),g.depthFar>0&&(q=g.depthFar)),B.near=E.near=w.near=k,B.far=E.far=w.far=q,(P!==B.near||V!==B.far)&&(s.updateRenderState({depthNear:B.near,depthFar:B.far}),P=B.near,V=B.far),B.layers.mask=C.layers.mask|6,w.layers.mask=B.layers.mask&-5,E.layers.mask=B.layers.mask&-3;let ee=C.parent,Z=B.cameras;U(B,ee);for(let se=0;se<Z.length;se++)U(Z[se],ee);B.projectionMatrix.copy(w.projectionMatrix),B.projectionMatrixInverse.copy(w.projectionMatrixInverse),I===null&&C.isPerspectiveCamera&&(I={camera:C,fov:C.fov,zoom:C.zoom}),X(C,B,ee)};function X(C,k,q){q===null?C.matrix.copy(k.matrixWorld):(C.matrix.copy(q.matrixWorld),C.matrix.invert(),C.matrix.multiply(k.matrixWorld)),C.matrix.decompose(C.position,C.quaternion,C.scale),C.updateMatrixWorld(!0),C.projectionMatrix.copy(k.projectionMatrix),C.projectionMatrixInverse.copy(k.projectionMatrixInverse),C.isPerspectiveCamera&&(C.fov=Zr*2*Math.atan(1/C.projectionMatrix.elements[5]),C.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(C){l=C,f!==null&&(f.fixedFoveation=C),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=C)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(B)},this.getCameraTexture=function(C){return p[C]};let K=null;function j(C,k){if(u=k.getViewerPose(c||a),m=k,u!==null){let q=u.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let ee=!1;q.length!==B.cameras.length&&(B.cameras.length=0,ee=!0);for(let pe=0;pe<q.length;pe++){let be=q[pe],_e=null;if(d!==null)_e=d.getViewport(be);else{let me=h.getViewSubImage(f,be);_e=me.viewport,pe===0&&(e.setRenderTargetTextures(y,me.colorTexture,me.depthStencilTexture),e.setRenderTarget(y))}let te=D[pe];te===void 0&&(te=new mi,te.layers.enable(pe),te.viewport=new Ut,D[pe]=te),te.matrix.fromArray(be.transform.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale),te.projectionMatrix.fromArray(be.projectionMatrix),te.projectionMatrixInverse.copy(te.projectionMatrix).invert(),te.viewport.set(_e.x,_e.y,_e.width,_e.height),pe===0&&(B.matrix.copy(te.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),ee===!0&&B.cameras.push(te)}let Z=s.enabledFeatures;if(Z&&Z.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){h=n.getBinding();let pe=h.getDepthInformation(q[0]);pe&&pe.isValid&&pe.texture&&g.init(pe,s.renderState)}if(Z&&Z.includes("camera-access")&&b){e.state.unbindTexture(),h=n.getBinding();for(let pe=0;pe<q.length;pe++){let be=q[pe].camera;if(be){let _e=p[be];_e||(_e=new ol,p[be]=_e);let te=h.getCameraImage(be);_e.sourceTexture=te}}}}for(let q=0;q<T.length;q++){let ee=M[q],Z=T[q];ee!==null&&Z!==void 0&&Z.update(ee,k,c||a)}K&&K(C,k),k.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:k}),m=null}let F=new y0;F.setAnimationLoop(j),this.setAnimationLoop=function(C){K=C},this.dispose=function(){}}},yA=new Ve,D0=new ot;D0.set(-1,0,0,0,1,0,0,0,1);function SA(i,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Yf(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,x,S,y){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),h(g,p)):p.isMeshPhongMaterial?(r(g,p),u(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,y)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),b(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,x,S):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===hi&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===hi&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let x=e.get(p),S=x.envMap,y=x.envMapRotation;S&&(g.envMap.value=S,g.envMapRotation.value.setFromMatrix4(yA.makeRotationFromEuler(y)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(D0),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,x,S){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*x,g.scale.value=S*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function h(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,x){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===hi&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function b(g,p){let x=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function MA(i,e,t,n){let s={},r={};function a(x,S){let y=S.program;n.uniformBlockBinding(x,y,s[x.id])}function o(x,S){let y=s[x.id];y===void 0&&(m(x),y=l(x),s[x.id]=y,x.addEventListener("dispose",g));let T=S.program;n.updateUBOMapping(x,T);let M=e.render.frame;r[x.id]!==M&&(c(x),r[x.id]=M)}function l(x){let S=i.createBuffer(),y=x.__size,T=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,y,T),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function c(x){let S=s[x.id],y=x.uniforms,T=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let M=0,v=y.length;M<v;M++){let A=y[M];if(Array.isArray(A))for(let I=0,w=A.length;I<w;I++)u(A[I],M,I,T);else u(A,M,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(x,S,y,T){if(f(x,S,y,T)===!0){let M=x.__offset,v=x.value;if(Array.isArray(v)){let A=0;for(let I=0;I<v.length;I++){let w=v[I],E=b(w,!0);h(w,x.__data,A),A+=E.storage/Float32Array.BYTES_PER_ELEMENT}}else h(v,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,x.__data)}}function h(x,S,y){typeof x=="number"||typeof x=="boolean"?S[y]=x:x.isMatrix3?(S[y]=x.elements[0],S[y+1]=x.elements[1],S[y+2]=x.elements[2],S[y+3]=0,S[y+4]=x.elements[3],S[y+5]=x.elements[4],S[y+6]=x.elements[5],S[y+7]=0,S[y+8]=x.elements[6],S[y+9]=x.elements[7],S[y+10]=x.elements[8],S[y+11]=0):ArrayBuffer.isView(x)?S.set(x.subarray(0,S.length-y),y):x.toArray(S,y)}function f(x,S,y,T){let M=x.value,v=S+"_"+y;if(Array.isArray(M)){T[v]===void 0&&(T[v]=[]);let A=T[v],I=!1;for(let w=0;w<M.length;w++)d(M[w],A,w)===!0&&(I=!0);return I}return d(M,T,v)}function d(x,S,y){if(S[y]===void 0)return typeof x=="number"||typeof x=="boolean"?S[y]=x:ArrayBuffer.isView(x)?S[y]=x.slice():S[y]=x.clone(),!0;{let T=S[y];if(typeof x=="number"||typeof x=="boolean"){if(T!==x)return S[y]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(T.equals(x)===!1)return T.copy(x),!0}}return!1}function m(x){let S=x.uniforms,y=0,T=16;for(let v=0,A=S.length;v<A;v++){let I=Array.isArray(S[v])?S[v]:[S[v]];for(let w=0,E=I.length;w<E;w++){let D=I[w],B=Array.isArray(D.value)?D.value:[D.value],P=Array.isArray(S[v])||Array.isArray(D.value),V=y;for(let H=0,J=B.length;H<J;H++){let U=B[H],X=b(U,P),K=y%T,j=K%X.boundary,F=K+j;y+=j,F!==0&&T-F<X.storage&&(y+=T-F),H===0&&(V=y),y+=X.storage}let z=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new z((y-V)/Float32Array.BYTES_PER_ELEMENT),D.__offset=V}}let M=y%T;return M>0&&(y+=T-M),x.__size=y,x.__cache={},this}function b(x,S){let y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=16,y.storage=48):x.isMatrix4?(y.boundary=16,y.storage=64):x.isTexture?Je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(y.boundary=16,y.storage=x.byteLength):Je("WebGLRenderer: Unsupported uniform value type.",x),S===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function g(x){let S=x.target;S.removeEventListener("dispose",g),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function p(){for(let x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:o,dispose:p}}var AA=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ls=null;function TA(){return Ls===null&&(Ls=new _s(AA,16,16,Pr,wi),Ls.name="DFG_LUT",Ls.minFilter=Et,Ls.magFilter=Et,Ls.wrapS=Wn,Ls.wrapT=Wn,Ls.generateMipmaps=!1,Ls.needsUpdate=!0),Ls}var Hu=class{constructor(e={}){let{canvas:t=Gg(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Qt}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let b=d,g=new Set([ou,au,ru]),p=new Set([Qt,On,mo,Ps,nu,su]),x=new Uint32Array(4),S=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},T=null,M=null,v=[],A=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Qn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,E=!1,D=null,B=null,P=null,V=null;this._outputColorSpace=dt;let z=0,H=0,J=null,U=-1,X=null,K=new Ut,j=new Ut,F=null,C=new Ne(0),k=0,q=t.width,ee=t.height,Z=1,se=null,fe=null,pe=new Ut(0,0,q,ee),be=new Ut(0,0,q,ee),_e=!1,te=new _r,me=new Uc,ue=!1,ye=!1,ve=new Ve,Oe=new O,Ee=new Ut,ut={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Be=!1;function Ke(){return J===null?Z:1}let G=n;function Gt(R,Q){return t.getContext(R,Q)}let st,bt,Ae,Bt,We,Te,L,_,$,xe,de,Re,Fe,le,ce,De,W,he,oe,Pe,we,Ce,$e;try{let R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",it,!1),t.addEventListener("webglcontextrestored",vt,!1),t.addEventListener("webglcontextcreationerror",ke,!1),G===null){let Q="webgl2";if(G=Gt(Q,R),G===null)throw Gt(Q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}yt()}catch(R){throw t.removeEventListener("webglcontextlost",it,!1),t.removeEventListener("webglcontextrestored",vt,!1),t.removeEventListener("webglcontextcreationerror",ke,!1),rt("WebGLRenderer: "+R.message),R}function yt(){st=new US(G),st.init(),we=new vA(G,st),bt=new TS(G,st,e,we),Ae=new mA(G,st),bt.reversedDepthBuffer&&f&&Ae.buffers.depth.setReversed(!0),B=G.createFramebuffer(),P=G.createFramebuffer(),V=G.createFramebuffer(),Bt=new OS(G),We=new tA,Te=new gA(G,st,Ae,We,bt,we,Bt),L=new FS(w),_=new zb(G),Ce=new MS(G,_),$=new BS(G,_,Bt,Ce),xe=new zS(G,$,_,Ce,Bt),he=new kS(G,bt,Te),ce=new wS(We),de=new eA(w,L,st,bt,Ce,ce),Re=new SA(w,We),Fe=new nA,le=new cA(st),W=new SS(w,L,Ae,xe,m,l),De=new pA(w,xe,bt),$e=new MA(G,Bt,bt,Ae),oe=new AS(G,st,Bt),Pe=new NS(G,st,Bt),Bt.programs=de.programs,w.capabilities=bt,w.extensions=st,w.properties=We,w.renderLists=Fe,w.shadowMap=De,w.state=Ae,w.info=Bt}b!==Qt&&(I=new HS(b,t.width,t.height,o,s,r));let Me=new ad(w,G);this.xr=Me,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let R=st.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=st.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(R){R!==void 0&&(Z=R,this.setSize(q,ee,!1))},this.getSize=function(R){return R.set(q,ee)},this.setSize=function(R,Q,re=!0){if(Me.isPresenting){Je("WebGLRenderer: Can't change size while VR device is presenting.");return}q=R,ee=Q,t.width=Math.floor(R*Z),t.height=Math.floor(Q*Z),re===!0&&(t.style.width=R+"px",t.style.height=Q+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,R,Q)},this.getDrawingBufferSize=function(R){return R.set(q*Z,ee*Z).floor()},this.setDrawingBufferSize=function(R,Q,re){q=R,ee=Q,Z=re,t.width=Math.floor(R*re),t.height=Math.floor(Q*re),this.setViewport(0,0,R,Q)},this.setEffects=function(R){if(b===Qt){rt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let Q=0;Q<R.length;Q++)if(R[Q].isOutputPass===!0){Je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(K)},this.getViewport=function(R){return R.copy(pe)},this.setViewport=function(R,Q,re,ie){R.isVector4?pe.set(R.x,R.y,R.z,R.w):pe.set(R,Q,re,ie),Ae.viewport(K.copy(pe).multiplyScalar(Ke()).round())},this.getScissor=function(R){return R.copy(be)},this.setScissor=function(R,Q,re,ie){R.isVector4?be.set(R.x,R.y,R.z,R.w):be.set(R,Q,re,ie),Ae.scissor(j.copy(be).multiplyScalar(Ke()).round())},this.getScissorTest=function(){return _e},this.setScissorTest=function(R){Ae.setScissorTest(_e=R)},this.setOpaqueSort=function(R){se=R},this.setTransparentSort=function(R){fe=R},this.getClearColor=function(R){return R.copy(W.getClearColor())},this.setClearColor=function(){W.setClearColor(...arguments)},this.getClearAlpha=function(){return W.getClearAlpha()},this.setClearAlpha=function(){W.setClearAlpha(...arguments)},this.clear=function(R=!0,Q=!0,re=!0){let ie=0;if(R){let ne=!1;if(J!==null){let Ue=J.texture.format;ne=g.has(Ue)}if(ne){let Ue=J.texture.type,Xe=p.has(Ue),Ie=W.getClearColor(),He=W.getClearAlpha(),Ze=Ie.r,pt=Ie.g,Pt=Ie.b;Xe?(x[0]=Ze,x[1]=pt,x[2]=Pt,x[3]=He,G.clearBufferuiv(G.COLOR,0,x)):(S[0]=Ze,S[1]=pt,S[2]=Pt,S[3]=He,G.clearBufferiv(G.COLOR,0,S))}else ie|=G.COLOR_BUFFER_BIT}Q&&(ie|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),re&&(ie|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ie!==0&&G.clear(ie)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),D=R},this.dispose=function(){t.removeEventListener("webglcontextlost",it,!1),t.removeEventListener("webglcontextrestored",vt,!1),t.removeEventListener("webglcontextcreationerror",ke,!1),W.dispose(),Fe.dispose(),le.dispose(),Te.dispose(),We.dispose(),L.dispose(),xe.dispose(),$.dispose(),Ce.dispose(),$e.dispose(),de.dispose(),Me.dispose(),Me.removeEventListener("sessionstart",Xp),Me.removeEventListener("sessionend",qp),Gr.stop()};function it(R){R.preventDefault(),Zo("WebGLRenderer: Context Lost."),E=!0}function vt(){Zo("WebGLRenderer: Context Restored."),E=!1;let R=Bt.autoReset,Q=De.enabled,re=De.autoUpdate,ie=De.needsUpdate,ne=De.type;yt(),Bt.autoReset=R,De.enabled=Q,De.autoUpdate=re,De.needsUpdate=ie,De.type=ne}function ke(R){rt("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Xt(R){let Q=R.target;Q.removeEventListener("dispose",Xt),Ii(Q)}function Ii(R){gr(R),We.remove(R)}function gr(R){let Q=We.get(R).programs;Q!==void 0&&(Q.forEach(function(re){de.releaseProgram(re)}),R.isShaderMaterial&&de.releaseShaderCache(R))}this.renderBufferDirect=function(R,Q,re,ie,ne,Ue){Q===null&&(Q=ut);let Xe=ne.isMesh&&ne.matrixWorld.determinantAffine()<0,Ie=lx(R,Q,re,ie,ne);Ae.setMaterial(ie,Xe);let He=re.index,Ze=1;if(ie.wireframe===!0){if(He=$.getWireframeAttribute(re),He===void 0)return;Ze=2}let pt=re.drawRange,Pt=re.attributes.position,Ye=pt.start*Ze,It=(pt.start+pt.count)*Ze;Ue!==null&&(Ye=Math.max(Ye,Ue.start*Ze),It=Math.min(It,(Ue.start+Ue.count)*Ze)),He!==null?(Ye=Math.max(Ye,0),It=Math.min(It,He.count)):Pt!=null&&(Ye=Math.max(Ye,0),It=Math.min(It,Pt.count));let xi=It-Ye;if(xi<0||xi===1/0)return;Ce.setup(ne,ie,Ie,re,He);let $t,Kt=oe;if(He!==null&&($t=_.get(He),Kt=Pe,Kt.setIndex($t)),ne.isMesh)ie.wireframe===!0?(Ae.setLineWidth(ie.wireframeLinewidth*Ke()),Kt.setMode(G.LINES)):Kt.setMode(G.TRIANGLES);else if(ne.isLine){let Ki=ie.linewidth;Ki===void 0&&(Ki=1),Ae.setLineWidth(Ki*Ke()),ne.isLineSegments?Kt.setMode(G.LINES):ne.isLineLoop?Kt.setMode(G.LINE_LOOP):Kt.setMode(G.LINE_STRIP)}else ne.isPoints?Kt.setMode(G.POINTS):ne.isSprite&&Kt.setMode(G.TRIANGLES);if(ne.isBatchedMesh)if(st.get("WEBGL_multi_draw"))Kt.renderMultiDraw(ne._multiDrawStarts,ne._multiDrawCounts,ne._multiDrawCount);else{let Ki=ne._multiDrawStarts,Qe=ne._multiDrawCounts,cn=ne._multiDrawCount,Ht=He?_.get(He).bytesPerElement:1,Hr=We.get(ie).currentProgram.getUniforms();for(let Zi=0;Zi<cn;Zi++)Hr.setValue(G,"_gl_DrawID",Zi),Kt.render(Ki[Zi]/Ht,Qe[Zi])}else if(ne.isInstancedMesh)Kt.renderInstances(Ye,xi,ne.count);else if(re.isInstancedBufferGeometry){let Ki=re._maxInstanceCount!==void 0?re._maxInstanceCount:1/0,Qe=Math.min(re.instanceCount,Ki);Kt.renderInstances(Ye,xi,Qe)}else Kt.render(Ye,xi)};function Wp(R,Q,re,ie){D!==null&&R.isNodeMaterial&&D.setObject(ie,R),ue===!0&&ce.setState(R,re,!1),R.transparent===!0&&R.side===gt&&R.forceSinglePass===!1?(R.side=hi,R.needsUpdate=!0,Io(R,Q,ie),R.side=An,R.needsUpdate=!0,Io(R,Q,ie),R.side=gt):Io(R,Q,ie)}this.compile=function(R,Q,re=null){re===null&&(re=R),D!==null&&D.renderStart(R,Q,re),M=le.get(re),M.init(Q),A.push(M),re.traverseVisible(function(ne){ne.isLight&&ne.layers.test(Q.layers)&&(M.pushLight(ne),ne.castShadow&&M.pushShadow(ne))}),R!==re&&R.traverseVisible(function(ne){ne.isLight&&ne.layers.test(Q.layers)&&(M.pushLight(ne),ne.castShadow&&M.pushShadow(ne))}),M.setupLights(),D!==null&&D.updateLights(M.state.lightsArray),ye=this.localClippingEnabled,ue=ce.init(this.clippingPlanes,ye),ue===!0&&ce.setGlobalState(this.clippingPlanes,Q),D!==null&&De.render(M.state.shadowsArray,re,Q);let ie=new Set;return R.traverse(function(ne){if(!(ne.isMesh||ne.isPoints||ne.isLine||ne.isSprite))return;let Ue=ne.material;if(Ue)if(Array.isArray(Ue))for(let Xe=0;Xe<Ue.length;Xe++){let Ie=Ue[Xe];Wp(Ie,re,Q,ne),ie.add(Ie)}else Wp(Ue,re,Q,ne),ie.add(Ue)}),M=A.pop(),D!==null&&D.renderEnd(),ie},this.compileAsync=function(R,Q,re=null){let ie=this.compile(R,Q,re);return new Promise(ne=>{function Ue(){if(ie.forEach(function(Xe){let He=We.get(Xe).currentProgram;(He===void 0||He.isReady())&&ie.delete(Xe)}),ie.size===0){ne(R);return}setTimeout(Ue,10)}st.get("KHR_parallel_shader_compile")!==null?Ue():setTimeout(Ue,10)})};let Mh=null;function ax(R){Mh&&Mh(R)}function Xp(){Gr.stop()}function qp(){Gr.start()}let Gr=new y0;Gr.setAnimationLoop(ax),typeof self<"u"&&Gr.setContext(self),this.setAnimationLoop=function(R){Mh=R,Me.setAnimationLoop(R),R===null?Gr.stop():Gr.start()},Me.addEventListener("sessionstart",Xp),Me.addEventListener("sessionend",qp),this.render=function(R,Q){if(Q!==void 0&&Q.isCamera!==!0){rt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;D!==null&&D.renderStart(R,Q);let re=Me.enabled===!0&&Me.isPresenting===!0,ie=I!==null&&(J===null||re)&&I.begin(w,J);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),Q.parent===null&&Q.matrixWorldAutoUpdate===!0&&Q.updateMatrixWorld(),Me.enabled===!0&&Me.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(Me.cameraAutoUpdate===!0&&Me.updateCamera(Q),Q=Me.getCamera()),R.isScene===!0&&R.onBeforeRender(w,R,Q,J),M=le.get(R,A.length),M.init(Q),M.state.textureUnits=Te.getTextureUnits(),A.push(M),ve.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),Q.isArrayCamera?me.setFromArrayCamera(Q):te.setFromProjectionMatrix(ve,Xn,Q.reversedDepth),ye=this.localClippingEnabled,ue=ce.init(this.clippingPlanes,ye),T=Fe.get(R,v.length),T.init(),v.push(T),this.info.render.frame++,Me.enabled===!0&&Me.isPresenting===!0){let Xe=w.xr.getDepthSensingMesh();Xe!==null&&Ah(Xe,Q,-1/0,w.sortObjects)}Ah(R,Q,0,w.sortObjects),T.finish(),D!==null&&D.updateLights(M.state.lightsArray),w.sortObjects===!0&&T.sort(se,fe),Be=Me.enabled===!1||Me.isPresenting===!1||Me.hasDepthSensing()===!1,Be&&W.addToRenderList(T,R),this.info.autoReset===!0&&this.info.reset(),ue===!0&&ce.beginShadows();let ne=M.state.shadowsArray;if(De.render(ne,R,Q),ue===!0&&ce.endShadows(),(ie&&I.hasRenderPass())===!1){let Xe=T.opaque,Ie=T.transmissive;if(M.setupLights(),Q.isArrayCamera){let He=Q.cameras;if(Ie.length>0)for(let Ze=0,pt=He.length;Ze<pt;Ze++){let Pt=He[Ze];Qp(Xe,Ie,R,Pt)}Be&&W.render(R);for(let Ze=0,pt=He.length;Ze<pt;Ze++){let Pt=He[Ze];Yp(T,R,Pt,Pt.viewport)}}else Ie.length>0&&Qp(Xe,Ie,R,Q),Be&&W.render(R),Yp(T,R,Q)}J!==null&&H===0&&(Te.updateMultisampleRenderTarget(J),Te.updateRenderTargetMipmap(J)),ie&&I.end(w),R.isScene===!0&&R.onAfterRender(w,R,Q),Ce.resetDefaultState(),U=-1,X=null,A.pop(),A.length>0?(M=A[A.length-1],Te.setTextureUnits(M.state.textureUnits),ue===!0&&ce.setGlobalState(w.clippingPlanes,M.state.camera)):M=null,v.pop(),v.length>0?T=v[v.length-1]:T=null,D!==null&&D.renderEnd()};function Ah(R,Q,re,ie){if(R.visible===!1)return;if(R.layers.test(Q.layers)){if(R.isGroup)re=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(Q);else if(R.isLight)M.pushLight(R),R.castShadow&&M.pushShadow(R);else if(R.isSprite){let Xe=Q.isArrayCamera?me:te;if(!R.frustumCulled||R.intersectsFrustum(Xe)){ie&&Ee.setFromMatrixPosition(R.matrixWorld).applyMatrix4(ve);let Ie=xe.update(R),He=R.material;He.visible&&T.push(R,Ie,He,re,Ee.z,null,Q)}}else if(R.isMesh||R.isLine||R.isPoints){let Xe=Q.isArrayCamera?me:te;if(!R.frustumCulled||R.intersectsFrustum(Xe)){let Ie=xe.update(R),He=R.material;if(ie&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Ee.copy(R.boundingSphere.center)):(Ie.boundingSphere===null&&Ie.computeBoundingSphere(),Ee.copy(Ie.boundingSphere.center)),Ee.applyMatrix4(R.matrixWorld).applyMatrix4(ve)),Array.isArray(He)){let Ze=Ie.groups;for(let pt=0,Pt=Ze.length;pt<Pt;pt++){let Ye=Ze[pt],It=He[Ye.materialIndex];It&&It.visible&&T.push(R,Ie,It,re,Ee.z,Ye,Q)}}else He.visible&&T.push(R,Ie,He,re,Ee.z,null,Q)}}}let Ue=R.children;for(let Xe=0,Ie=Ue.length;Xe<Ie;Xe++)Ah(Ue[Xe],Q,re,ie)}function Yp(R,Q,re,ie){let{opaque:ne,transmissive:Ue,transparent:Xe}=R;M.setupLightsView(re),ue===!0&&ce.setGlobalState(w.clippingPlanes,re),ie&&Ae.viewport(K.copy(ie)),ne.length>0&&Yl(ne,Q,re),Ue.length>0&&Yl(Ue,Q,re),Xe.length>0&&Yl(Xe,Q,re),Ae.buffers.depth.setTest(!0),Ae.buffers.depth.setMask(!0),Ae.buffers.color.setMask(!0),Ae.setPolygonOffset(!1)}function Qp(R,Q,re,ie){if((re.isScene===!0?re.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[ie.id]===void 0){let Ye=st.has("EXT_color_buffer_half_float")||st.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[ie.id]=new mt(1,1,{generateMipmaps:!0,type:Ye?wi:Qt,minFilter:Tn,samples:Math.max(4,bt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Mt.workingColorSpace})}let Ue=M.state.transmissionRenderTarget[ie.id],Xe=ie.viewport||K;Ue.setSize(Xe.z*w.transmissionResolutionScale,Xe.w*w.transmissionResolutionScale);let Ie=w.getRenderTarget(),He=w.getActiveCubeFace(),Ze=w.getActiveMipmapLevel();w.setRenderTarget(Ue),w.getClearColor(C),k=w.getClearAlpha(),k<1&&w.setClearColor(16777215,.5),w.clear(),Be&&W.render(re);let pt=w.toneMapping;w.toneMapping=Qn;let Pt=ie.viewport;if(ie.viewport!==void 0&&(ie.viewport=void 0),M.setupLightsView(ie),ue===!0&&ce.setGlobalState(w.clippingPlanes,ie),Yl(R,re,ie),Te.updateMultisampleRenderTarget(Ue),Te.updateRenderTargetMipmap(Ue),st.has("WEBGL_multisampled_render_to_texture")===!1){let Ye=!1;for(let It=0,xi=Q.length;It<xi;It++){let $t=Q[It],{object:Kt,geometry:Ki,material:Qe,group:cn}=$t;if(Qe.side===gt&&Kt.layers.test(ie.layers)){let Ht=Qe.side;Qe.side=hi,Qe.needsUpdate=!0,jp(Kt,re,ie,Ki,Qe,cn),Qe.side=Ht,Qe.needsUpdate=!0,Ye=!0}}Ye===!0&&(Te.updateMultisampleRenderTarget(Ue),Te.updateRenderTargetMipmap(Ue))}w.setRenderTarget(Ie,He,Ze),w.setClearColor(C,k),Pt!==void 0&&(ie.viewport=Pt),w.toneMapping=pt}function Yl(R,Q,re){let ie=Q.isScene===!0?Q.overrideMaterial:null;for(let ne=0,Ue=R.length;ne<Ue;ne++){let Xe=R[ne],{object:Ie,geometry:He,group:Ze}=Xe,pt=Xe.material;pt.allowOverride===!0&&ie!==null&&(pt=ie),Ie.layers.test(re.layers)&&jp(Ie,Q,re,He,pt,Ze)}}function jp(R,Q,re,ie,ne,Ue){D!==null&&ne.isNodeMaterial&&D.setObject(R,ne),R.onBeforeRender(w,Q,re,ie,ne,Ue),R.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),ne.onBeforeRender(w,Q,re,ie,R,Ue),ne.transparent===!0&&ne.side===gt&&ne.forceSinglePass===!1?(ne.side=hi,ne.needsUpdate=!0,w.renderBufferDirect(re,Q,ie,ne,R,Ue),ne.side=An,ne.needsUpdate=!0,w.renderBufferDirect(re,Q,ie,ne,R,Ue),ne.side=gt):w.renderBufferDirect(re,Q,ie,ne,R,Ue),R.onAfterRender(w,Q,re,ie,ne,Ue)}function Kp(R){let Q=0;for(let re of R)re.texture!==null&&Q++;return Q}function Io(R,Q,re){Q.isScene!==!0&&(Q=ut);let ie=We.get(R),ne=M.state.lights,Ue=M.state.shadowsArray,Xe=ne.state.version,Ie=de.getParameters(R,ne.state,Ue,Q,re,M.state.lightProbeGridArray),He=de.getProgramCacheKey(Ie),Ze=ie.programs;ie.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?Q.environment:null,ie.fog=Q.fog;let pt=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;ie.envMap=L.get(R.envMap||ie.environment,pt),ie.envMapRotation=ie.environment!==null&&R.envMap===null?Q.environmentRotation:R.envMapRotation,Ze===void 0&&(R.addEventListener("dispose",Xt),Ze=new Map,ie.programs=Ze,ie.programVariants=new Map);let Pt=Ze.get(He);if(Pt!==void 0){if(ie.currentProgram===Pt&&ie.lightsStateVersion===Xe)return Jp(R,Ie),Pt}else Ie.uniforms=de.getUniforms(R),D!==null&&R.isNodeMaterial&&D.build(R,re,Ie),R.onBeforeCompile(Ie,w),Pt=de.acquireProgram(Ie,He),Ze.set(He,Pt),ie.uniforms=Ie.uniforms;let Ye=ie.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ye.clippingPlanes=ce.uniform),Jp(R,Ie),ie.needsLights=ux(R),ie.lightsStateVersion=Xe,ie.needsLights&&(Ye.ambientLightColor.value=ne.state.ambient,Ye.lightProbe.value=ne.state.probe,Ye.sunLights.value=ne.state.sun,Ye.sunLightShadows.value=ne.state.sunShadow,Ye.directionalLights.value=ne.state.directional,Ye.directionalLightShadows.value=ne.state.directionalShadow,Ye.spotLights.value=ne.state.spot,Ye.spotLightShadows.value=ne.state.spotShadow,Ye.rectAreaLights.value=ne.state.rectArea,Ye.ltc_1.value=ne.state.rectAreaLTC1,Ye.ltc_2.value=ne.state.rectAreaLTC2,Ye.pointLights.value=ne.state.point,Ye.pointLightShadows.value=ne.state.pointShadow,Ye.hemisphereLights.value=ne.state.hemi,Ye.sunShadowMatrix.value=ne.state.sunShadowMatrix,Ye.sunShadowCascade.value=ne.state.sunShadowCascade,Ye.directionalShadowMatrix.value=ne.state.directionalShadowMatrix,Ye.spotLightMatrix.value=ne.state.spotLightMatrix,Ye.spotLightMap.value=ne.state.spotLightMap,Ye.pointShadowMatrix.value=ne.state.pointShadowMatrix),ie.numLightProbeGrids=Kp(M.state.lightProbeGridArray),ie.currentProgram=Pt,ie.uniformsList=null,Pt}function ox(R,Q,re,ie,ne){let Ue=We.get(R),Xe=Ue.currentProgram.id+","+ie+","+ne,Ie=Ue.programVariants.get(Xe);return Ie===void 0?(Ie=Io(R,Q,re),Ue.programVariants.set(Xe,Ie)):(Ue.currentProgram=Ie,Ue.uniformsList=null,Ue.outputColorSpace=ie,Ue.toneMapping=ne),Ie}function Zp(R){if(R.uniformsList===null){let Q=R.currentProgram.getUniforms();R.uniformsList=vo.seqWithValue(Q.seq,R.uniforms)}return R.uniformsList}function Jp(R,Q){let re=We.get(R);re.outputColorSpace=Q.outputColorSpace,re.batching=Q.batching,re.batchingColor=Q.batchingColor,re.instancing=Q.instancing,re.instancingColor=Q.instancingColor,re.instancingMorph=Q.instancingMorph,re.skinning=Q.skinning,re.morphTargets=Q.morphTargets,re.morphNormals=Q.morphNormals,re.morphColors=Q.morphColors,re.morphTargetsCount=Q.morphTargetsCount,re.numClippingPlanes=Q.numClippingPlanes,re.numIntersection=Q.numClipIntersection,re.vertexAlphas=Q.vertexAlphas,re.vertexTangents=Q.vertexTangents,re.toneMapping=Q.toneMapping}function lx(R,Q,re,ie,ne){Q.isScene!==!0&&(Q=ut),Te.resetTextureUnits();let Ue=Q.fog,Xe=ie.isMeshStandardMaterial||ie.isMeshLambertMaterial||ie.isMeshPhongMaterial?Q.environment:null,Ie=J===null?w.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:Mt.workingColorSpace,He=ie.isMeshStandardMaterial||ie.isMeshLambertMaterial&&!ie.envMap||ie.isMeshPhongMaterial&&!ie.envMap,Ze=L.get(ie.envMap||Xe,He),pt=ie.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,Pt=!!re.attributes.tangent&&(!!ie.normalMap||ie.anisotropy>0),Ye=!!re.morphAttributes.position,It=!!re.morphAttributes.normal,xi=!!re.morphAttributes.color,$t=Qn;ie.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&($t=w.toneMapping);let Kt=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,Ki=Kt!==void 0?Kt.length:0,Qe=We.get(ie),cn=M.state.lights;if(ue===!0&&(ye===!0||R!==X)){let ci=R===X&&ie.id===U;ce.setState(ie,R,ci)}let Ht=!1,Hr=!1;ie.version===Qe.__version?Qe.needsLights&&Qe.lightsStateVersion!==cn.state.version||ne.isBatchedMesh&&Qe.batching===!1||!ne.isBatchedMesh&&Qe.batching===!0||ne.isBatchedMesh&&Qe.batchingColor===!0&&ne._colorsTexture===null||ne.isBatchedMesh&&Qe.batchingColor===!1&&ne._colorsTexture!==null||ne.isInstancedMesh&&Qe.instancing===!1||!ne.isInstancedMesh&&Qe.instancing===!0||ne.isSkinnedMesh&&Qe.skinning===!1||!ne.isSkinnedMesh&&Qe.skinning===!0||ne.isInstancedMesh&&Qe.instancingColor===!0&&ne.instanceColor===null||ne.isInstancedMesh&&Qe.instancingColor===!1&&ne.instanceColor!==null||ne.isInstancedMesh&&Qe.instancingMorph===!0&&ne.morphTexture===null||ne.isInstancedMesh&&Qe.instancingMorph===!1&&ne.morphTexture!==null||Qe.envMap!==Ze||ie.fog===!0&&Qe.fog!==Ue||Qe.numClippingPlanes!==void 0&&(Qe.numClippingPlanes!==ce.numPlanes||Qe.numIntersection!==ce.numIntersection)||Qe.vertexAlphas!==pt||Qe.vertexTangents!==Pt||Qe.morphTargets!==Ye||Qe.morphNormals!==It||Qe.morphColors!==xi||Qe.morphTargetsCount!==Ki||Qe.numLightProbeGrids!==Kp(M.state.lightProbeGridArray)?Ht=!0:(Qe.outputColorSpace!==Ie||Qe.toneMapping!==$t)&&(Hr=!0):(Ht=!0,Qe.__version=ie.version);let Zi=Qe.currentProgram;(Ht===!0||Hr===!0)&&(Zi=Hr===!0?ox(ie,Q,ne,Ie,$t):Io(ie,Q,ne),D&&ie.isNodeMaterial&&D.onUpdateProgram(ie,Zi,Qe));let Ql=!1,vr=!1,Vr=!1,Nt=Zi.getUniforms(),Hi=Qe.uniforms;if(Ae.useProgram(Zi.program)&&(Ql=!0,vr=!0,Vr=!0),ie.id!==U&&(U=ie.id,vr=!0),Ql||X!==R){Ae.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Nt.setValue(G,"projectionMatrix",R.projectionMatrix),Nt.setValue(G,"viewMatrix",R.matrixWorldInverse);let Li=Nt.map.cameraPosition;Li!==void 0&&Li.setValue(G,Oe.setFromMatrixPosition(R.matrixWorld)),bt.logarithmicDepthBuffer&&Nt.setValue(G,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(ie.isMeshPhongMaterial||ie.isMeshToonMaterial||ie.isMeshLambertMaterial||ie.isMeshBasicMaterial||ie.isMeshStandardMaterial||ie.isShaderMaterial)&&Nt.setValue(G,"isOrthographic",R.isOrthographicCamera===!0),X!==R&&(X=R,vr=!0,Vr=!0)}if(Qe.needsLights&&(cn.state.sunShadowMap.length>0&&Nt.setValue(G,"sunShadowMap",cn.state.sunShadowMap,Te),cn.state.directionalShadowMap.length>0&&Nt.setValue(G,"directionalShadowMap",cn.state.directionalShadowMap,Te),cn.state.spotShadowMap.length>0&&Nt.setValue(G,"spotShadowMap",cn.state.spotShadowMap,Te),cn.state.pointShadowMap.length>0&&Nt.setValue(G,"pointShadowMap",cn.state.pointShadowMap,Te)),ne.isSkinnedMesh){Nt.setOptional(G,ne,"bindMatrix"),Nt.setOptional(G,ne,"bindMatrixInverse");let ci=ne.skeleton;ci&&(ci.boneTexture===null&&ci.computeBoneTexture(),Nt.setValue(G,"boneTexture",ci.boneTexture,Te))}ne.isBatchedMesh&&(Nt.setOptional(G,ne,"batchingTexture"),Nt.setValue(G,"batchingTexture",ne._matricesTexture,Te),Nt.setOptional(G,ne,"batchingIdTexture"),Nt.setValue(G,"batchingIdTexture",ne._indirectTexture,Te),Nt.setOptional(G,ne,"batchingColorTexture"),ne._colorsTexture!==null&&Nt.setValue(G,"batchingColorTexture",ne._colorsTexture,Te));let ss=re.morphAttributes;if((ss.position!==void 0||ss.normal!==void 0||ss.color!==void 0)&&he.update(ne,re,Zi),(vr||Qe.receiveShadow!==ne.receiveShadow)&&(Qe.receiveShadow=ne.receiveShadow,Nt.setValue(G,"receiveShadow",ne.receiveShadow)),(ie.isMeshStandardMaterial||ie.isMeshLambertMaterial||ie.isMeshPhongMaterial)&&ie.envMap===null&&Q.environment!==null&&(Hi.envMapIntensity.value=Q.environmentIntensity),Hi.dfgLUT!==void 0&&(Hi.dfgLUT.value=TA()),vr){if(Nt.setValue(G,"toneMappingExposure",w.toneMappingExposure),Qe.needsLights&&cx(Hi,Vr),Ue&&ie.fog===!0&&Re.refreshFogUniforms(Hi,Ue),Re.refreshMaterialUniforms(Hi,ie,Z,ee,M.state.transmissionRenderTarget[R.id]),Qe.needsLights&&Qe.numLightProbeGrids>0){let ci=y,Li=0;for(let Ys of M.state.lightProbeGridArray)Ys.texture!==null&&(ci.textures[Li]=Ys.texture,ci.min[Li]=Ys.boundingBox.min,ci.max[Li]=Ys.boundingBox.max,ci.resolution[Li]=Ys.resolution,Li++);for(let Ys in ci)ci[Ys].length=Li;Hi.probesSH.value=ci.textures,Hi.probesMin.value=ci.min,Hi.probesMax.value=ci.max,Hi.probesResolution.value=ci.resolution}vo.upload(G,Zp(Qe),Hi,Te)}if(ie.isShaderMaterial&&ie.uniformsNeedUpdate===!0&&(vo.upload(G,Zp(Qe),Hi,Te),ie.uniformsNeedUpdate=!1),ie.isSpriteMaterial&&Nt.setValue(G,"center",ne.center),Nt.setValue(G,"modelViewMatrix",ne.modelViewMatrix),Nt.setValue(G,"normalMatrix",ne.normalMatrix),Nt.setValue(G,"modelMatrix",ne.matrixWorld),ie.uniformsGroups!==void 0){let ci=ie.uniformsGroups;for(let Li=0,Ys=ci.length;Li<Ys;Li++){let em=ci[Li];$e.update(em,Zi),$e.bind(em,Zi)}}return Zi}function cx(R,Q){R.ambientLightColor.needsUpdate=Q,R.lightProbe.needsUpdate=Q,R.sunLights.needsUpdate=Q,R.sunLightShadows.needsUpdate=Q,R.directionalLights.needsUpdate=Q,R.directionalLightShadows.needsUpdate=Q,R.pointLights.needsUpdate=Q,R.pointLightShadows.needsUpdate=Q,R.spotLights.needsUpdate=Q,R.spotLightShadows.needsUpdate=Q,R.rectAreaLights.needsUpdate=Q,R.hemisphereLights.needsUpdate=Q}function ux(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(R,Q,re){let ie=We.get(R);ie.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,ie.__autoAllocateDepthBuffer===!1&&(ie.__useRenderToTexture=!1),We.get(R.texture).__webglTexture=Q,We.get(R.depthTexture).__webglTexture=ie.__autoAllocateDepthBuffer?void 0:re,ie.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,Q){let re=We.get(R);re.__webglFramebuffer=Q,re.__useDefaultFramebuffer=Q===void 0},this.setRenderTarget=function(R,Q=0,re=0){J=R,z=Q,H=re;let ie=null,ne=!1,Ue=!1;if(R){let Ie=We.get(R);if(Ie.__useDefaultFramebuffer!==void 0){Ae.bindFramebuffer(G.FRAMEBUFFER,Ie.__webglFramebuffer),K.copy(R.viewport),j.copy(R.scissor),F=R.scissorTest,Ae.viewport(K),Ae.scissor(j),Ae.setScissorTest(F),U=-1;return}else if(Ie.__webglFramebuffer===void 0)Te.setupRenderTarget(R);else if(Ie.__hasExternalTextures)Te.rebindTextures(R,We.get(R.texture).__webglTexture,We.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let pt=R.depthTexture;if(Ie.__boundDepthTexture!==pt){if(pt!==null&&We.has(pt)&&(R.width!==pt.image.width||R.height!==pt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Te.setupDepthRenderbuffer(R)}}let He=R.texture;(He.isData3DTexture||He.isDataArrayTexture||He.isCompressedArrayTexture)&&(Ue=!0);let Ze=We.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Ze[Q])?ie=Ze[Q][re]:ie=Ze[Q],ne=!0):R.samples>0&&Te.useMultisampledRTT(R)===!1?ie=We.get(R).__webglMultisampledFramebuffer:Array.isArray(Ze)?ie=Ze[re]:ie=Ze,K.copy(R.viewport),j.copy(R.scissor),F=R.scissorTest}else K.copy(pe).multiplyScalar(Z).floor(),j.copy(be).multiplyScalar(Z).floor(),F=_e;if(re!==0&&(ie=B),Ae.bindFramebuffer(G.FRAMEBUFFER,ie)&&Ae.drawBuffers(R,ie),Ae.viewport(K),Ae.scissor(j),Ae.setScissorTest(F),ne){let Ie=We.get(R.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ie.__webglTexture,re)}else if(Ue){let Ie=Q;for(let He=0;He<R.textures.length;He++){let Ze=We.get(R.textures[He]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+He,Ze.__webglTexture,re,Ie)}}else if(R!==null&&re!==0){let Ie=We.get(R.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Ie.__webglTexture,re)}U=-1};function $p(R){let Q=We.get(R);return(Q.__readFormat!==R.format||Q.__readType!==R.type)&&(Q.__readFormat=R.format,Q.__readType=R.type,Q.__formatReadable=bt.textureFormatReadable(R.format),Q.__typeReadable=bt.textureTypeReadable(R.type)),Q}this.readRenderTargetPixels=function(R,Q,re,ie,ne,Ue,Xe,Ie=0){if(!(R&&R.isWebGLRenderTarget)){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let He=We.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Xe!==void 0&&(He=He[Xe],Array.isArray(He)&&(He=He[0])),He){Ae.bindFramebuffer(G.FRAMEBUFFER,He);try{let Ze=R.textures[Ie],pt=Ze.format,Pt=Ze.type;R.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Ie);let Ye=$p(Ze);if(Ye.__formatReadable===!1){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ye.__typeReadable===!1){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Q>=0&&Q<=R.width-ie&&re>=0&&re<=R.height-ne&&G.readPixels(Q,re,ie,ne,we.convert(pt),we.convert(Pt),Ue)}finally{let Ze=J!==null?We.get(J).__webglFramebuffer:null;Ae.bindFramebuffer(G.FRAMEBUFFER,Ze)}}},this.readRenderTargetPixelsAsync=async function(R,Q,re,ie,ne,Ue,Xe,Ie=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let He=We.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Xe!==void 0&&(He=He[Xe],Array.isArray(He)&&(He=He[0])),He)if(Q>=0&&Q<=R.width-ie&&re>=0&&re<=R.height-ne){Ae.bindFramebuffer(G.FRAMEBUFFER,He);let Ze=R.textures[Ie],pt=Ze.format,Pt=Ze.type;R.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Ie);let Ye=$p(Ze);if(Ye.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ye.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let It=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,It),G.bufferData(G.PIXEL_PACK_BUFFER,Ue.byteLength,G.STREAM_READ),G.readPixels(Q,re,ie,ne,we.convert(pt),we.convert(Pt),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null);let xi=J!==null?We.get(J).__webglFramebuffer:null;Ae.bindFramebuffer(G.FRAMEBUFFER,xi);let $t=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await Vg(G,$t,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,It),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,Ue),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(It),G.deleteSync($t),Ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,Q=null,re=0){let ie=Math.pow(2,-re),ne=Math.floor(R.image.width*ie),Ue=Math.floor(R.image.height*ie),Xe=Q!==null?Q.x:0,Ie=Q!==null?Q.y:0;Te.setTexture2D(R,0),G.copyTexSubImage2D(G.TEXTURE_2D,re,0,0,Xe,Ie,ne,Ue),Ae.unbindTexture()},this.copyTextureToTexture=function(R,Q,re=null,ie=null,ne=0,Ue=0){let Xe,Ie,He,Ze,pt,Pt,Ye,It,xi,$t=R.isCompressedTexture?R.mipmaps[Ue]:R.image;if(re!==null)Xe=re.max.x-re.min.x,Ie=re.max.y-re.min.y,He=re.isBox3?re.max.z-re.min.z:1,Ze=re.min.x,pt=re.min.y,Pt=re.isBox3?re.min.z:0;else{let Nt=Math.pow(2,-ne);Xe=Math.floor($t.width*Nt),Ie=Math.floor($t.height*Nt),R.isDataArrayTexture?He=$t.depth:R.isData3DTexture?He=Math.floor($t.depth*Nt):He=1,Ze=0,pt=0,Pt=0}ie!==null?(Ye=ie.x,It=ie.y,xi=ie.z):(Ye=0,It=0,xi=0);let Kt=we.convert(Q.format),Ki=we.convert(Q.type),Qe;Q.isData3DTexture?(Te.setTexture3D(Q,0),Qe=G.TEXTURE_3D):Q.isDataArrayTexture||Q.isCompressedArrayTexture?(Te.setTexture2DArray(Q,0),Qe=G.TEXTURE_2D_ARRAY):(Te.setTexture2D(Q,0),Qe=G.TEXTURE_2D),Ae.activeTexture(G.TEXTURE0),Ae.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,Q.flipY),Ae.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),Ae.pixelStorei(G.UNPACK_ALIGNMENT,Q.unpackAlignment);let cn=Ae.getParameter(G.UNPACK_ROW_LENGTH),Ht=Ae.getParameter(G.UNPACK_IMAGE_HEIGHT),Hr=Ae.getParameter(G.UNPACK_SKIP_PIXELS),Zi=Ae.getParameter(G.UNPACK_SKIP_ROWS),Ql=Ae.getParameter(G.UNPACK_SKIP_IMAGES);Ae.pixelStorei(G.UNPACK_ROW_LENGTH,$t.width),Ae.pixelStorei(G.UNPACK_IMAGE_HEIGHT,$t.height),Ae.pixelStorei(G.UNPACK_SKIP_PIXELS,Ze),Ae.pixelStorei(G.UNPACK_SKIP_ROWS,pt),Ae.pixelStorei(G.UNPACK_SKIP_IMAGES,Pt);let vr=R.isDataArrayTexture||R.isData3DTexture,Vr=Q.isDataArrayTexture||Q.isData3DTexture;if(R.isDepthTexture){let Nt=We.get(R),Hi=We.get(Q),ss=We.get(Nt.__renderTarget),ci=We.get(Hi.__renderTarget);Ae.bindFramebuffer(G.READ_FRAMEBUFFER,ss.__webglFramebuffer),Ae.bindFramebuffer(G.DRAW_FRAMEBUFFER,ci.__webglFramebuffer);for(let Li=0;Li<He;Li++)vr&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,We.get(R).__webglTexture,ne,Pt+Li),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,We.get(Q).__webglTexture,Ue,xi+Li)),G.blitFramebuffer(Ze,pt,Ze+Xe,pt+Ie,Ye,It,Ye+Xe,It+Ie,G.DEPTH_BUFFER_BIT,G.NEAREST);Ae.bindFramebuffer(G.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(ne!==0||R.isRenderTargetTexture||We.has(R)){let Nt=We.get(R),Hi=We.get(Q);Ae.bindFramebuffer(G.READ_FRAMEBUFFER,P),Ae.bindFramebuffer(G.DRAW_FRAMEBUFFER,V);for(let ss=0;ss<He;ss++)vr?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Nt.__webglTexture,ne,Pt+ss):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Nt.__webglTexture,ne),Vr?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Hi.__webglTexture,Ue,xi+ss):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Hi.__webglTexture,Ue),ne!==0?G.blitFramebuffer(Ze,pt,Ze+Xe,pt+Ie,Ye,It,Ye+Xe,It+Ie,G.COLOR_BUFFER_BIT,G.NEAREST):Vr?G.copyTexSubImage3D(Qe,Ue,Ye,It,xi+ss,Ze,pt,Xe,Ie):G.copyTexSubImage2D(Qe,Ue,Ye,It,Ze,pt,Xe,Ie);Ae.bindFramebuffer(G.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else Vr?R.isDataTexture||R.isData3DTexture?G.texSubImage3D(Qe,Ue,Ye,It,xi,Xe,Ie,He,Kt,Ki,$t.data):Q.isCompressedArrayTexture?G.compressedTexSubImage3D(Qe,Ue,Ye,It,xi,Xe,Ie,He,Kt,$t.data):G.texSubImage3D(Qe,Ue,Ye,It,xi,Xe,Ie,He,Kt,Ki,$t):R.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,Ue,Ye,It,Xe,Ie,Kt,Ki,$t.data):R.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,Ue,Ye,It,$t.width,$t.height,Kt,$t.data):G.texSubImage2D(G.TEXTURE_2D,Ue,Ye,It,Xe,Ie,Kt,Ki,$t);Ae.pixelStorei(G.UNPACK_ROW_LENGTH,cn),Ae.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Ht),Ae.pixelStorei(G.UNPACK_SKIP_PIXELS,Hr),Ae.pixelStorei(G.UNPACK_SKIP_ROWS,Zi),Ae.pixelStorei(G.UNPACK_SKIP_IMAGES,Ql),Ue===0&&Q.generateMipmaps===!0&&Q.mipmapsAutoUpdate===!0&&G.generateMipmap(Qe),Ae.unbindTexture()},this.initRenderTarget=function(R){We.get(R).__webglFramebuffer===void 0&&Te.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Te.setTextureCube(R,0):R.isData3DTexture?Te.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Te.setTexture2DArray(R,0):Te.setTexture2D(R,0),Ae.unbindTexture()},this.resetState=function(){z=0,H=0,J=null,Ae.reset(),Ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Mt._getUnpackColorSpace()}};var Ul=new O;function Zn(i,e,t,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Ul.copy(e),Ul[n]=0,Ul.normalize();let c=.5*a/(a+o),u=1-Ul.angleTo(i)/l;return Math.sign(Ul[t])===1?u*c:o/(a+o)+c+c*(1-u)}var Ir=class i extends Bi{constructor(e=1,t=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new O,c=new O,u=new O(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,m=h.length/6,b=new O,g=.5/a;for(let p=0,x=0;p<h.length;p+=3,x+=2)switch(l.fromArray(h,p),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),h[p+0]=u.x*Math.sign(l.x)+c.x*r,h[p+1]=u.y*Math.sign(l.y)+c.y*r,h[p+2]=u.z*Math.sign(l.z)+c.z*r,f[p+0]=c.x,f[p+1]=c.y,f[p+2]=c.z,Math.floor(p/m)){case 0:b.set(1,0,0),d[x+0]=Zn(b,c,"z","y",r,n),d[x+1]=1-Zn(b,c,"y","z",r,t);break;case 1:b.set(-1,0,0),d[x+0]=1-Zn(b,c,"z","y",r,n),d[x+1]=1-Zn(b,c,"y","z",r,t);break;case 2:b.set(0,1,0),d[x+0]=1-Zn(b,c,"x","z",r,e),d[x+1]=Zn(b,c,"z","x",r,n);break;case 3:b.set(0,-1,0),d[x+0]=1-Zn(b,c,"x","z",r,e),d[x+1]=1-Zn(b,c,"z","x",r,n);break;case 4:b.set(0,0,1),d[x+0]=1-Zn(b,c,"x","y",r,e),d[x+1]=1-Zn(b,c,"y","x",r,t);break;case 5:b.set(0,0,-1),d[x+0]=Zn(b,c,"x","y",r,e),d[x+1]=1-Zn(b,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};function od(i,e){if(e===Bf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===go||e===Cl){let t=i.getIndex();if(t===null){let r=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===go)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function P0(i){let e=new Map,t=new Map,n=i.clone();return I0(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function I0(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)I0(i.children[n],e.children[n],t)}var Nl=class extends Cs{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new pd(t)}),this.register(function(t){return new md(t)}),this.register(function(t){return new gd(t)}),this.register(function(t){return new wd(t)}),this.register(function(t){return new _d(t)}),this.register(function(t){return new Ed(t)}),this.register(function(t){return new xd(t)}),this.register(function(t){return new bd(t)}),this.register(function(t){return new yd(t)}),this.register(function(t){return new Sd(t)}),this.register(function(t){return new dd(t)}),this.register(function(t){return new Md(t)}),this.register(function(t){return new vd(t)}),this.register(function(t){return new Td(t)}),this.register(function(t){return new Ad(t)}),this.register(function(t){return new hd(t)}),this.register(function(t){return new Xu(t,_t.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Xu(t,_t.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Rd(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=ur.extractUrlBase(e);a=ur.resolveURL(c,this.path)}else a=ur.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new ao(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(u){t(u),r.manager.itemEnd(e)},o)}catch(u){o(u)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===N0){try{a[_t.KHR_BINARY_GLTF]=new Cd(e)}catch(h){s&&s(h);return}r=JSON.parse(a[_t.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Bd(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,a[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],f=r.extensionsRequired||[];switch(h){case _t.KHR_MATERIALS_UNLIT:a[h]=new fd;break;case _t.KHR_DRACO_MESH_COMPRESSION:a[h]=new Dd(r,this.dracoLoader);break;case _t.KHR_TEXTURE_TRANSFORM:a[h]=new Pd;break;case _t.KHR_MESH_QUANTIZATION:a[h]=new Id;break;default:f.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function wA(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function fi(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var _t={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},hd=class{constructor(e){this.parser=e,this.name=_t.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new Ne(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],Ai);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Dr(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new cs(u),c.distance=h;break;case"spot":c=new Ds(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Us(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},fd=class{constructor(){this.name=_t.KHR_MATERIALS_UNLIT}getMaterialType(){return wt}extendParams(e,t,n){let s=[];e.color=new Ne(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Ai),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,dt))}return Promise.all(s)}},dd=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=fi(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},pd=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return fi(this.parser,e,this.name)!==null?Ti:null}extendMaterialParams(e,t){let n=fi(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ae(r,r)}return Promise.all(s)}},md=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return fi(this.parser,e,this.name)!==null?Ti:null}extendMaterialParams(e,t){let n=fi(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},gd=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_DISPERSION}getMaterialType(e){return fi(this.parser,e,this.name)!==null?Ti:null}extendMaterialParams(e,t){let n=fi(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},vd=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return fi(this.parser,e,this.name)!==null?Ti:null}extendMaterialParams(e,t){let n=fi(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},xd=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_SHEEN}getMaterialType(e){return fi(this.parser,e,this.name)!==null?Ti:null}extendMaterialParams(e,t){let n=fi(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new Ne(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Ai)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,dt)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},bd=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return fi(this.parser,e,this.name)!==null?Ti:null}extendMaterialParams(e,t){let n=fi(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},yd=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_VOLUME}getMaterialType(e){return fi(this.parser,e,this.name)!==null?Ti:null}extendMaterialParams(e,t){let n=fi(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Ne().setRGB(r[0],r[1],r[2],Ai),Promise.all(s)}},Sd=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_IOR}getMaterialType(e){return fi(this.parser,e,this.name)!==null?Ti:null}extendMaterialParams(e,t){let n=fi(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Md=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_SPECULAR}getMaterialType(e){return fi(this.parser,e,this.name)!==null?Ti:null}extendMaterialParams(e,t){let n=fi(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Ne().setRGB(r[0],r[1],r[2],Ai),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,dt)),Promise.all(s)}},Ad=class{constructor(e){this.parser=e,this.name=_t.EXT_MATERIALS_BUMP}getMaterialType(e){return fi(this.parser,e,this.name)!==null?Ti:null}extendMaterialParams(e,t){let n=fi(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},Td=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return fi(this.parser,e,this.name)!==null?Ti:null}extendMaterialParams(e,t){let n=fi(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},wd=class{constructor(e){this.parser=e,this.name=_t.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},_d=class{constructor(e){this.parser=e,this.name=_t.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},Ed=class{constructor(e){this.parser=e,this.name=_t.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},Xu=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let l=s.byteOffset||0,c=s.byteLength||0,u=s.count,h=s.byteStride,f=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,h,f,s.mode,s.filter).then(function(d){return d.buffer}):a.ready.then(function(){let d=new ArrayBuffer(u*h);return a.decodeGltfBuffer(new Uint8Array(d),u,h,f,s.mode,s.filter),d})})}else return null}},Rd=class{constructor(e){this.name=_t.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==Jn.TRIANGLES&&c.mode!==Jn.TRIANGLE_STRIP&&c.mode!==Jn.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(u=>(l[c]=u,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],f=c[0].count,d=[];for(let m of h){let b=new Ve,g=new O,p=new Un,x=new O(1,1,1),S=new $r(m.geometry,m.material,f);for(let T=0;T<f;T++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,T),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,T),l.SCALE&&x.fromBufferAttribute(l.SCALE,T),S.setMatrixAt(T,b.compose(g,p,x));let y=null;for(let T in l)if(T==="_COLOR_0"){let M=l[T];S.instanceColor=new nr(M.array,M.itemSize,M.normalized)}else if(T!=="TRANSLATION"&&T!=="ROTATION"&&T!=="SCALE"){if(y===null){let v=S.geometry;y=new Tt,y.name=v.name;for(let A in v.attributes)y.setAttribute(A,v.attributes[A]);for(let A in v.morphAttributes)y.morphAttributes[A]=v.morphAttributes[A];v.index!==null&&y.setIndex(v.index),y.morphTargetsRelative=v.morphTargetsRelative;for(let A of v.groups)y.addGroup(A.start,A.count,A.materialIndex);v.boundingBox!==null&&(y.boundingBox=v.boundingBox.clone()),v.boundingSphere!==null&&(y.boundingSphere=v.boundingSphere.clone()),y.drawRange.start=v.drawRange.start,y.drawRange.count=v.drawRange.count,y.userData=Object.assign({},v.userData),S.geometry=y}let M=l[T];y.setAttribute(T,new nr(M.array,M.itemSize,M.normalized))}ei.prototype.copy.call(S,m),this.parser.assignFinalMaterial(S),d.push(S)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}},N0="glTF",Bl=12,L0={JSON:1313821514,BIN:5130562},Cd=class{constructor(e){this.name=_t.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Bl),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==N0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Bl,r=new DataView(e,Bl),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let l=r.getUint32(a,!0);if(a+=4,l===L0.JSON){let c=new Uint8Array(e,Bl+a,o);this.content=n.decode(c)}else if(l===L0.BIN){let c=Bl+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Dd=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=_t.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let u in a){let h=Fd[u]||u.toLowerCase();o[h]=a[u]}for(let u in e.attributes){let h=Fd[u]||u.toLowerCase();if(a[u]!==void 0){let f=n.accessors[e.attributes[u]],d=yo[f.componentType];c[h]=d.name,l[h]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,f){s.decodeDracoFile(u,function(d){for(let m in d.attributes){let b=d.attributes[m],g=l[m];g!==void 0&&(b.normalized=g)}h(d)},o,c,Ai,f)})})}},Pd=class{constructor(){this.name=_t.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Id=class{constructor(){this.name=_t.KHR_MESH_QUANTIZATION}},qu=class extends Rs{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,u=s-t,h=(n-t)/u,f=h*h,d=f*h,m=e*c,b=m-c,g=-2*d+3*f,p=d-f,x=1-g,S=p-f+h;for(let y=0;y!==o;y++){let T=a[b+y+o],M=a[b+y+l]*u,v=a[m+y+o],A=a[m+y]*u;r[y]=x*T+S*M+g*v+p*A}return r}},_A=new Un,Ld=class extends qu{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return _A.fromArray(r).normalize().toArray(r),r}},Jn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},yo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},F0={9728:Lt,9729:Et,9984:tu,9985:po,9986:la,9987:Tn},U0={33071:Wn,33648:Wa,10497:hn},ld={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Fd={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Lr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},EA={CUBICSPLINE:void 0,LINEAR:Kr,STEP:jr},cd={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function RA(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new sn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:An})),i.DefaultMaterial}function ha(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Us(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function CA(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],l=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(n){let f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;a.push(f)}if(s){let f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;o.push(f)}if(r){let f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;l.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],f=c[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function DA(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function PA(i){let e,t=i.extensions&&i.extensions[_t.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+ud(t.attributes):e=i.indices+":"+ud(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+ud(i.targets[n]);return e}function ud(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Ud(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function IA(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var LA=new Ve,Bd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new wA,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?(this.textureLoader=new bl(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Sl(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ao(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return ha(r,o,s),Us(o,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,u]of a.children.entries())r(u,o.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[_t.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(ur.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=ld[s.type],o=yo[s.componentType],l=s.normalized===!0,c=new o(s.count*a);return Promise.resolve(new At(c,a,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],l=ld[s.type],c=yo[s.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,m=s.normalized===!0,b,g;if(d&&d!==h){let p=Math.floor(f/d),x="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,S=t.cache.get(x);S||(b=new c(o,p*d,s.count*d/u),S=new Za(b,d/u),t.cache.add(x,S)),g=new Ja(S,l,f%d/u,m)}else o===null?b=new c(s.count*l):b=new c(o,f,s.count*l),g=new At(b,l,m);if(s.sparse!==void 0){let p=ld.SCALAR,x=yo[s.sparse.indices.componentType],S=s.sparse.indices.byteOffset||0,y=s.sparse.values.byteOffset||0,T=new x(a[1],S,s.sparse.count*p),M=new c(a[2],y,s.sparse.count*l);o!==null&&(g=new At(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let v=0,A=T.length;v<A;v++){let I=T[v];if(g.setX(I,M[v*l]),l>=2&&g.setY(I,M[v*l+1]),l>=3&&g.setZ(I,M[v*l+2]),l>=4&&g.setW(I,M[v*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);let f=(r.samplers||{})[a.sampler]||{};return u.magFilter=F0[f.magFilter]||Et,u.minFilter=F0[f.minFilter]||Tn,u.wrapS=U0[f.wrapS]||hn,u.wrapT=U0[f.wrapT]||hn,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Lt&&u.minFilter!==Et,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let a=s.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1,u;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)u=n.getDependency("bufferView",a.bufferView).then(function(f){return new Promise(function(d,m){t.parse(f,d,m)})});else{if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(f){c=!0;let d=new Blob([f],{type:a.mimeType});return l=o.createObjectURL(d),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(l).then(function(f){return new Promise(function(d,m){let b=d;t.isImageBitmapLoader===!0&&(b=function(g){let p=new ii(g);p.needsUpdate=!0,d(p)}),t.load(ur.resolveURL(f,r.path),b,void 0,m)})})}let h=u.then(function(f){return c===!0&&o.revokeObjectURL(l),Us(f,a),f.userData.mimeType=a.mimeType||IA(a.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),f});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[_t.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[_t.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=r.associations.get(a);a=r.extensions[_t.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Er,Ui.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new eo,Ui.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return sn}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},l=r.extensions||{},c=[];if(l[_t.KHR_MATERIALS_UNLIT]){let h=s[_t.KHR_MATERIALS_UNLIT];a=h.getMaterialType(),c.push(h.extendParams(o,r,t))}else{let h=r.pbrMetallicRoughness||{};if(o.color=new Ne(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){let f=h.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],Ai),o.opacity=f[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",h.baseColorTexture,dt)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=gt);let u=r.alphaMode||cd.OPAQUE;if(u===cd.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===cd.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==wt&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new ae(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;o.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&a!==wt&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==wt){let h=r.emissiveFactor;o.emissive=new Ne().setRGB(h[0],h[1],h[2],Ai)}return r.emissiveTexture!==void 0&&a!==wt&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,dt)),Promise.all(c).then(function(){let h=new a(o);return r.name&&(h.name=r.name),Us(h,r),t.associations.set(h,{materials:e}),r.extensions&&ha(s,h,r),h})}createUniqueName(e){let t=Zt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[_t.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return B0(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],u=PA(c),h=s[u];if(h)a.push(h.promise);else{let f;c.extensions&&c.extensions[_t.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=B0(new Tt,c,t),c.mode===Jn.TRIANGLE_STRIP?f=f.then(d=>od(d,Cl)):c.mode===Jn.TRIANGLE_FAN&&(f=f.then(d=>od(d,go))),s[u]={primitive:c,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let u=a[l].material===void 0?RA(this.cache):this.getDependency("material",a[l].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let d=0,m=u.length;d<m;d++){let b=u[d],g=a[d],p,x=c[d];if(g.mode===Jn.TRIANGLES||g.mode===Jn.TRIANGLE_STRIP||g.mode===Jn.TRIANGLE_FAN||g.mode===void 0){let S=r.isSkinnedMesh===!0,y=b.hasAttribute("skinIndex")&&b.hasAttribute("skinWeight");S&&y===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),p=S&&y?new ir(b,x):new Rt(b,x),p.isSkinnedMesh===!0&&p.normalizeSkinWeights()}else if(g.mode===Jn.LINES)p=new il(b,x);else if(g.mode===Jn.LINE_STRIP)p=new ea(b,x);else if(g.mode===Jn.LINE_LOOP)p=new nl(b,x);else if(g.mode===Jn.POINTS)p=new qn(b,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&DA(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Us(p,r),g.extensions&&ha(s,p,g),t.assignFinalMaterial(p),h.push(p)}for(let d=0,m=h.length;d<m;d++)t.associations.set(h[d],{meshes:e,primitives:d});if(h.length===1)return r.extensions&&ha(s,h[0],r),h[0];let f=new Vt;r.extensions&&ha(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,m=h.length;d<m;d++)f.add(h[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new mi(Kn.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new us(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Us(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],l=[];for(let c=0,u=a.length;c<u;c++){let h=a[c];if(h){o.push(h);let f=new Ve;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Jr(o,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],l=[],c=[],u=[];for(let h=0,f=s.channels.length;h<f;h++){let d=s.channels[h],m=s.samplers[d.sampler],b=d.target,g=b.node,p=s.parameters!==void 0?s.parameters[m.input]:m.input,x=s.parameters!==void 0?s.parameters[m.output]:m.output;b.node!==void 0&&(a.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",x)),c.push(m),u.push(b))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let f=h[0],d=h[1],m=h[2],b=h[3],g=h[4],p=[];for(let S=0,y=f.length;S<y;S++){let T=f[S],M=d[S],v=m[S],A=b[S],I=g[S];if(T===void 0)continue;T.updateMatrix&&T.updateMatrix();let w=n._createAnimationTracks(T,M,v,A,I);if(w)for(let E=0;E<w.length;E++)p.push(w[E])}let x=new xl(r,void 0,p);return Us(x,s),x})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let c=0,u=o.length;c<u;c++)a.push(n.getDependency("node",o[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){let u=c[0],h=c[1],f=c[2];f!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(f,LA)});for(let d=0,m=h.length;d<m;d++)u.add(h[d]);if(u.userData.pivot!==void 0&&h.length>0){let d=u.userData.pivot,m=h[0];u.pivot=new O().fromArray(d),u.position.x-=d[0],u.position.y-=d[1],u.position.z-=d[2],m.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let u;if(r.isBone===!0?u=new $a:c.length>1?u=new Vt:c.length===1?u=c[0]:u=new ei,u!==c[0])for(let h=0,f=c.length;h<f;h++)u.add(c[h]);if(r.name&&(u.userData.name=r.name,u.name=a),Us(u,r),r.extensions&&ha(n,u,r),r.matrix!==void 0){let h=new Ve;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Vt;n.name&&(r.name=s.createUniqueName(n.name)),Us(r,n),n.extensions&&ha(t,r,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(s.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let u=0,h=l.length;u<h;u++){let f=l[u];f.parent!==null?r.add(P0(f)):r.add(f)}let c=u=>{let h=new Map;for(let[f,d]of s.associations)(f instanceof Ui||f instanceof ii)&&h.set(f,d);return u.traverse(f=>{let d=s.associations.get(f);d!=null&&h.set(f,d)}),h};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,l=[];function c(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}Lr[r.path]===Lr.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let u;switch(Lr[r.path]){case Lr.weights:u=or;break;case Lr.rotation:u=lr;break;case Lr.translation:case Lr.scale:u=Cr;break;default:n.itemSize===1?u=or:u=Cr;break}let h=s.interpolation!==void 0?EA[s.interpolation]:Kr,f=this._getArrayFromAccessor(n);for(let d=0,m=l.length;d<m;d++){let b=new u(l[d]+"."+Lr[r.path],t.array,f,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(b),a.push(b)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Ud(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof lr?Ld:qu;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function FA(i,e,t){let n=e.attributes,s=new Xi;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new O(l[0],l[1],l[2]),new O(c[0],c[1],c[2])),o.normalized){let u=Ud(yo[o.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new O,l=new O;for(let c=0,u=r.length;c<u;c++){let h=r[c];if(h.POSITION!==void 0){let f=t.json.accessors[h.POSITION],d=f.min,m=f.max;if(d!==void 0&&m!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(m[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(m[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(m[2]))),f.normalized){let b=Ud(yo[f.componentType]);l.multiplyScalar(b)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new nn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function B0(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){i.setAttribute(o,l)})}for(let a in n){let o=Fd[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return Mt.workingColorSpace!==Ai&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Mt.workingColorSpace}" not supported.`),Us(i,e),FA(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?CA(i,e.targets,t):i})}var Nd=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(i),r,a=WebAssembly.instantiate(s,{}).then(function(p){r=p.instance,r.exports.__wasm_call_ctors()});function o(p){for(var x=new Uint8Array(p.length),S=0;S<p.length;++S){var y=p.charCodeAt(S);x[S]=y>96?y-97:y>64?y-39:y+4}for(var T=0,S=0;S<p.length;++S)x[T++]=x[S]<60?n[x[S]]:(x[S]-60)*64+x[++S];return x.buffer.slice(0,T)}function l(p,x,S,y,T,M,v){var A=p.exports.sbrk,I=y+3&-4,w=A(I*T),E=A(M.length),D=new Uint8Array(p.exports.memory.buffer);D.set(M,E);var B=x(w,y,T,E,M.length);if(B==0&&v&&v(w,I,T),S.set(D.subarray(w,w+y*T)),A(w-A(0)),B!=0)throw new Error("Malformed buffer data: "+B)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},u={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},h=[],f=0;function d(p){var x={object:new Worker(p),pending:0,requests:{}};return x.object.onmessage=function(S){var y=S.data;x.pending-=y.count,x.requests[y.id][y.action](y.value),delete x.requests[y.id]},x}function m(p){for(var x="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+l.toString()+g.toString(),S=new Blob([x],{type:"text/javascript"}),y=URL.createObjectURL(S),T=h.length;T<p;++T)h[T]=d(y);for(var T=p;T<h.length;++T)h[T].object.postMessage({});h.length=p,URL.revokeObjectURL(y)}function b(p,x,S,y,T){for(var M=h[0],v=1;v<h.length;++v)h[v].pending<M.pending&&(M=h[v]);return new Promise(function(A,I){var w=new Uint8Array(S),E=++f;M.pending+=p,M.requests[E]={resolve:A,reject:I},M.object.postMessage({id:E,count:p,size:x,source:w,mode:y,filter:T},[w.buffer])})}function g(p){var x=p.data;self.ready.then(function(S){if(!x.id)return self.close();try{var y=new Uint8Array(x.count*x.size);l(S,S.exports[x.mode],y,x.count,x.size,x.source,S.exports[x.filter]),self.postMessage({id:x.id,count:x.count,action:"resolve",value:y},[y.buffer])}catch(T){self.postMessage({id:x.id,count:x.count,action:"reject",value:T})}})}return{ready:a,supported:!0,useWorkers:function(p){m(p)},decodeVertexBuffer:function(p,x,S,y,T){l(r,r.exports.meshopt_decodeVertexBuffer,p,x,S,y,r.exports[c[T]])},decodeIndexBuffer:function(p,x,S,y){l(r,r.exports.meshopt_decodeIndexBuffer,p,x,S,y)},decodeIndexSequence:function(p,x,S,y){l(r,r.exports.meshopt_decodeIndexSequence,p,x,S,y)},decodeGltfBuffer:function(p,x,S,y,T,M){l(r,r.exports[u[T]],p,x,S,y,r.exports[c[M]])},decodeGltfBufferAsync:function(p,x,S,y,T){return h.length>0?b(p,x,S,u[y],c[T]):a.then(function(){var M=new Uint8Array(p*x);return l(r,r.exports[u[y]],M,p,x,S,r.exports[c[T]]),M})}}})();var UA=(()=>{let i=new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),e=new Float32Array([0,0,2,0,0,2]),t=new Tt;return t.setAttribute("position",new At(i,3)),t.setAttribute("uv",new At(e,2)),t})(),qi=class Gd{static get fullscreenGeometry(){return UA}constructor(e="Pass",t=new ws,n=new us){this.name=e,this.renderer=null,this.scene=t,this.camera=n,this.screen=null,this.rtt=!0,this.needsSwap=!0,this.needsDepthBlit=!1,this.needsDepthTexture=!1,this.enabled=!0}get renderToScreen(){return!this.rtt}set renderToScreen(e){if(this.rtt===e){let t=this.fullscreenMaterial;t!==null&&(t.needsUpdate=!0),this.rtt=!e}}set mainScene(e){}set mainCamera(e){}setRenderer(e){this.renderer=e}isEnabled(){return this.enabled}setEnabled(e){this.enabled=e}get fullscreenMaterial(){return this.screen!==null?this.screen.material:null}set fullscreenMaterial(e){let t=this.screen;t!==null?t.material=e:(t=new Rt(Gd.fullscreenGeometry,e),t.frustumCulled=!1,this.scene===null&&(this.scene=new ws),this.scene.add(t),this.screen=t)}getFullscreenMaterial(){return this.fullscreenMaterial}setFullscreenMaterial(e){this.fullscreenMaterial=e}getDepthTexture(){return null}setDepthTexture(e,t=Is){}render(e,t,n,s,r){throw new Error("Render method not implemented!")}setSize(e,t){}initialize(e,t,n){}dispose(){for(let e of Object.keys(this)){let t=this[e];(t instanceof mt||t instanceof Ui||t instanceof ii||t instanceof Gd)&&this[e].dispose()}this.fullscreenMaterial!==null&&this.fullscreenMaterial.dispose()}},BA=class extends qi{constructor(){super("ClearMaskPass",null,null),this.needsSwap=!1}render(i,e,t,n,s){let r=i.state.buffers.stencil;r.setLocked(!1),r.setTest(!1)}},NA=`#ifdef COLOR_WRITE
#include <common>
#include <dithering_pars_fragment>
#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D inputBuffer;
#else
uniform lowp sampler2D inputBuffer;
#endif
#endif
#ifdef DEPTH_WRITE
#include <packing>
#ifdef GL_FRAGMENT_PRECISION_HIGH
uniform highp sampler2D depthBuffer;
#else
uniform mediump sampler2D depthBuffer;
#endif
float readDepth(const in vec2 uv){
#if DEPTH_PACKING == 3201
return unpackRGBAToDepth(texture2D(depthBuffer,uv));
#else
return texture2D(depthBuffer,uv).r;
#endif
}
#endif
#ifdef USE_WEIGHTS
uniform vec4 channelWeights;
#endif
uniform float opacity;varying vec2 vUv;void main(){
#ifdef COLOR_WRITE
vec4 texel=texture2D(inputBuffer,vUv);
#ifdef USE_WEIGHTS
texel*=channelWeights;
#endif
gl_FragColor=opacity*texel;
#ifdef COLOR_SPACE_CONVERSION
#include <colorspace_fragment>
#endif
#include <dithering_fragment>
#else
gl_FragColor=vec4(0.0);
#endif
#ifdef DEPTH_WRITE
gl_FragDepth=readDepth(vUv);
#endif
}`,Hd="varying vec2 vUv;void main(){vUv=position.xy*0.5+0.5;gl_Position=vec4(position.xy,1.0,1.0);}",G0=class extends ht{constructor(){super({name:"CopyMaterial",defines:{COLOR_SPACE_CONVERSION:"1",DEPTH_PACKING:"0",COLOR_WRITE:"1"},uniforms:{inputBuffer:new et(null),depthBuffer:new et(null),channelWeights:new et(null),opacity:new et(1)},blending:gi,toneMapped:!1,depthWrite:!1,depthTest:!1,fragmentShader:NA,vertexShader:Hd}),this.depthFunc=Ha}get inputBuffer(){return this.uniforms.inputBuffer.value}set inputBuffer(i){let e=i!==null;this.colorWrite!==e&&(e?this.defines.COLOR_WRITE=!0:delete this.defines.COLOR_WRITE,this.colorWrite=e,this.needsUpdate=!0),this.uniforms.inputBuffer.value=i}get depthBuffer(){return this.uniforms.depthBuffer.value}set depthBuffer(i){let e=i!==null;this.depthWrite!==e&&(e?this.defines.DEPTH_WRITE=!0:delete this.defines.DEPTH_WRITE,this.depthTest=e,this.depthWrite=e,this.needsUpdate=!0),this.uniforms.depthBuffer.value=i}set depthPacking(i){this.defines.DEPTH_PACKING=i.toFixed(0),this.needsUpdate=!0}get colorSpaceConversion(){return this.defines.COLOR_SPACE_CONVERSION!==void 0}set colorSpaceConversion(i){this.colorSpaceConversion!==i&&(i?this.defines.COLOR_SPACE_CONVERSION=!0:delete this.defines.COLOR_SPACE_CONVERSION,this.needsUpdate=!0)}get channelWeights(){return this.uniforms.channelWeights.value}set channelWeights(i){i!==null?(this.defines.USE_WEIGHTS="1",this.uniforms.channelWeights.value=i):delete this.defines.USE_WEIGHTS,this.needsUpdate=!0}setInputBuffer(i){this.uniforms.inputBuffer.value=i}getOpacity(i){return this.uniforms.opacity.value}setOpacity(i){this.uniforms.opacity.value=i}},H0=class extends qi{constructor(i,e=!0){super("CopyPass"),this.fullscreenMaterial=new G0,this.needsSwap=!1,this.renderTarget=i,i===void 0&&(this.renderTarget=new mt(1,1,{minFilter:Et,magFilter:Et,stencilBuffer:!1,depthBuffer:!1}),this.renderTarget.texture.name="CopyPass.Target"),this.autoResize=e}get resize(){return this.autoResize}set resize(i){this.autoResize=i}get texture(){return this.renderTarget.texture}getTexture(){return this.renderTarget.texture}setAutoResizeEnabled(i){this.autoResize=i}render(i,e,t,n,s){this.fullscreenMaterial.inputBuffer=e.texture,i.setRenderTarget(this.renderToScreen?null:this.renderTarget),i.render(this.scene,this.camera)}setSize(i,e){this.autoResize&&this.renderTarget.setSize(i,e)}initialize(i,e,t){t!==void 0&&(this.renderTarget.texture.type=t,t!==Qt?this.fullscreenMaterial.defines.FRAMEBUFFER_PRECISION_HIGH="1":i!==null&&i.outputColorSpace===dt&&(this.renderTarget.texture.colorSpace=dt))}},O0=new Ne,V0=class extends qi{constructor(i=!0,e=!0,t=!1){super("ClearPass",null,null),this.needsSwap=!1,this.color=i,this.depth=e,this.stencil=t,this.overrideClearColor=null,this.overrideClearAlpha=-1}setClearFlags(i,e,t){this.color=i,this.depth=e,this.stencil=t}getOverrideClearColor(){return this.overrideClearColor}setOverrideClearColor(i){this.overrideClearColor=i}getOverrideClearAlpha(){return this.overrideClearAlpha}setOverrideClearAlpha(i){this.overrideClearAlpha=i}render(i,e,t,n,s){let r=this.overrideClearColor,a=this.overrideClearAlpha,o=i.getClearAlpha(),l=r!==null,c=a>=0;l?(i.getClearColor(O0),i.setClearColor(r,c?a:o)):c&&i.setClearAlpha(a),i.setRenderTarget(this.renderToScreen?null:e),i.clear(this.color,this.depth,this.stencil),l?i.setClearColor(O0,o):c&&i.setClearAlpha(o)}},OA=class extends qi{constructor(i,e){super("MaskPass",i,e),this.needsSwap=!1,this.clearPass=new V0(!1,!1,!0),this.inverse=!1}set mainScene(i){this.scene=i}set mainCamera(i){this.camera=i}get inverted(){return this.inverse}set inverted(i){this.inverse=i}get clear(){return this.clearPass.enabled}set clear(i){this.clearPass.enabled=i}getClearPass(){return this.clearPass}isInverted(){return this.inverted}setInverted(i){this.inverted=i}render(i,e,t,n,s){let r=i.getContext(),a=i.state.buffers,o=this.scene,l=this.camera,c=this.clearPass,u=this.inverted?0:1,h=1-u;a.color.setMask(!1),a.depth.setMask(!1),a.color.setLocked(!0),a.depth.setLocked(!0),a.stencil.setTest(!0),a.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),a.stencil.setFunc(r.ALWAYS,u,4294967295),a.stencil.setClear(h),a.stencil.setLocked(!0),this.clearPass.enabled&&(this.renderToScreen?c.render(i,null):(c.render(i,e),c.render(i,t))),this.renderToScreen?(i.setRenderTarget(null),i.render(o,l)):(i.setRenderTarget(e),i.render(o,l),i.setRenderTarget(t),i.render(o,l)),a.color.setLocked(!1),a.depth.setLocked(!1),a.stencil.setLocked(!1),a.stencil.setFunc(r.EQUAL,1,4294967295),a.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),a.stencil.setLocked(!0)}};function kA(i,e){let t=i.getContext();if(e<=0||typeof t.renderbufferStorageMultisample!="function")return 0;let n=t.getParameter(t.MAX_SAMPLES),s=Math.min(e,n);if(s<=0)return 0;let r=t.getParameter(t.RENDERBUFFER_BINDING),a=t.createRenderbuffer();try{return t.bindRenderbuffer(t.RENDERBUFFER,a),t.renderbufferStorageMultisample(t.RENDERBUFFER,s,t.RGBA8,1,1),s}catch{return 0}finally{t.bindRenderbuffer(t.RENDERBUFFER,r),t.deleteRenderbuffer(a)}}var Od=1/1e3,zA=1e3,GA=class{constructor(){this.startTime=performance.now(),this.previousTime=0,this.currentTime=0,this._delta=0,this._elapsed=0,this._fixedDelta=1e3/60,this.timescale=1,this.useFixedDelta=!1,this._autoReset=!1}get autoReset(){return this._autoReset}set autoReset(i){typeof document<"u"&&document.hidden!==void 0&&(i?document.addEventListener("visibilitychange",this):document.removeEventListener("visibilitychange",this),this._autoReset=i)}get delta(){return this._delta*Od}get fixedDelta(){return this._fixedDelta*Od}set fixedDelta(i){this._fixedDelta=i*zA}get elapsed(){return this._elapsed*Od}update(i){this.useFixedDelta?this._delta=this.fixedDelta:(this.previousTime=this.currentTime,this.currentTime=(i!==void 0?i:performance.now())-this.startTime,this._delta=this.currentTime-this.previousTime),this._delta*=this.timescale,this._elapsed+=this._delta}reset(){this._delta=0,this._elapsed=0,this.currentTime=performance.now()-this.startTime}getDelta(){return this.delta}getElapsed(){return this.elapsed}handleEvent(i){document.hidden||(this.currentTime=performance.now()-this.startTime)}dispose(){this.autoReset=!1}},Vd=class{constructor(i=null,{depthBuffer:e=!0,stencilBuffer:t=!1,multisampling:n=0,frameBufferType:s=Qt}={}){this.renderer=null,this.inputBuffer=this.createBuffer(e,t,s,n),this.outputBuffer=this.inputBuffer.clone(),this.copyPass=new H0,this.depthRenderTarget=null,this.passes=[],this.timer=new GA,this.autoRenderToScreen=!0,this.setRenderer(i)}get stableDepthTexture(){return this.depthRenderTarget===null?null:this.depthRenderTarget.depthTexture}get multisampling(){return this.inputBuffer.samples}set multisampling(i){let e=this.renderer===null?i:kA(this.renderer,i);this.multisampling!==e&&(this.inputBuffer.samples=e,this.outputBuffer.samples=e,this.inputBuffer.dispose(),this.outputBuffer.dispose())}getTimer(){return this.timer}getRenderer(){return this.renderer}setRenderer(i){if(this.renderer=i,i!==null){let e=i.getSize(new ae),t=i.getContext().getContextAttributes().alpha,n=this.inputBuffer.texture.type;n===Qt&&i.outputColorSpace===dt&&(this.inputBuffer.texture.colorSpace=dt,this.outputBuffer.texture.colorSpace=dt,this.inputBuffer.dispose(),this.outputBuffer.dispose());let s=this.multisampling;this.multisampling=s,i.autoClear=!1,this.setSize(e.width,e.height);for(let r of this.passes)r.initialize(i,t,n)}}replaceRenderer(i,e=!0){let t=this.renderer,n=t.domElement.parentNode;return this.setRenderer(i),e&&n!==null&&(n.removeChild(t.domElement),n.appendChild(i.domElement)),t}createDepthTexture(){let i=new fn;i.name="EffectComposer.InputDepth",this.inputBuffer.stencilBuffer?(i.format=jn,i.type=Ps):i.type=Ni;let e=new fn;e.format=i.format,e.type=i.type,e.name="EffectComposer.OutputDepth";let t=new fn;t.format=i.format,t.type=i.type,t.name="EffectComposer.StableDepth",this.inputBuffer.depthTexture=i,this.outputBuffer.depthTexture=e,this.inputBuffer.dispose(),this.outputBuffer.dispose();let{width:n,height:s}=this.inputBuffer;this.depthRenderTarget=new mt(n,s,{depthBuffer:!0,stencilBuffer:this.inputBuffer.stencilBuffer,depthTexture:t})}blitDepthBuffer(i){let e=this.renderer,t=this.depthRenderTarget,n=e.properties,s=e.getContext();e.setRenderTarget(t);let r=n.get(i).__webglFramebuffer,a=n.get(t).__webglFramebuffer,o=i.stencilBuffer?s.DEPTH_BUFFER_BIT|s.STENCIL_BUFFER_BIT:s.DEPTH_BUFFER_BIT;s.bindFramebuffer(s.READ_FRAMEBUFFER,r),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,a),s.blitFramebuffer(0,0,i.width,i.height,0,0,t.width,t.height,o,s.NEAREST),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),e.setRenderTarget(null)}deleteDepthTexture(){let i=this.stableDepthTexture;for(let e of this.passes)e.getDepthTexture()===i&&e.setDepthTexture(null);this.depthRenderTarget!==null&&(this.depthRenderTarget.dispose(),this.depthRenderTarget=null),this.inputBuffer.depthTexture!==null&&(this.inputBuffer.depthTexture.dispose(),this.inputBuffer.depthTexture=null),this.outputBuffer.depthTexture!==null&&(this.outputBuffer.depthTexture.dispose(),this.outputBuffer.depthTexture=null)}createBuffer(i,e,t,n){let s=this.renderer,r=s===null?new ae:s.getDrawingBufferSize(new ae),a=new mt(r.width,r.height,{minFilter:Et,magFilter:Et,samples:n,stencilBuffer:e,depthBuffer:i,type:t});return t===Qt&&s!==null&&s.outputColorSpace===dt&&(a.texture.colorSpace=dt),a.texture.name="EffectComposer.Buffer",a.texture.generateMipmaps=!1,a}setMainScene(i){for(let e of this.passes)e.mainScene=i}setMainCamera(i){for(let e of this.passes)e.mainCamera=i}addPass(i,e){let t=this.passes,n=this.renderer,s=n.getDrawingBufferSize(new ae),r=n.getContext().getContextAttributes().alpha,a=this.inputBuffer.texture.type;if(i.renderer=n,i.setSize(s.width,s.height),i.initialize(n,r,a),this.autoRenderToScreen&&(t.length>0&&(t[t.length-1].renderToScreen=!1),i.renderToScreen&&(this.autoRenderToScreen=!1)),e!==void 0?t.splice(e,0,i):t.push(i),this.autoRenderToScreen&&(t[t.length-1].renderToScreen=!0),i.needsDepthTexture||this.depthRenderTarget!==null)if(this.depthRenderTarget===null){this.createDepthTexture();for(let o of t)o.setDepthTexture(this.stableDepthTexture)}else i.setDepthTexture(this.stableDepthTexture)}removePass(i){let e=this.passes,t=e.indexOf(i);if(t!==-1&&e.splice(t,1).length>0){let r=this.stableDepthTexture;if(r!==null){let a=(l,c)=>l||c.needsDepthTexture;e.reduce(a,!1)||(i.getDepthTexture()===r&&i.setDepthTexture(null),this.deleteDepthTexture())}this.autoRenderToScreen&&t===e.length&&(i.renderToScreen=!1,e.length>0&&(e[e.length-1].renderToScreen=!0))}}removeAllPasses(){let i=this.passes;this.deleteDepthTexture(),i.length>0&&(this.autoRenderToScreen&&(i[i.length-1].renderToScreen=!1),this.passes=[])}render(i){let e=this.renderer,t=this.copyPass,n=this.inputBuffer,s=this.outputBuffer,r,a=!1;i===void 0&&(this.timer.update(),i=this.timer.getDelta());for(let o of this.passes)if(o.enabled){if(o.render(e,n,s,i,a),o.needsDepthBlit&&this.depthRenderTarget!==null&&this.blitDepthBuffer(n),o.needsSwap){if(a){t.renderToScreen=o.renderToScreen;let l=e.getContext(),c=e.state.buffers.stencil;c.setFunc(l.NOTEQUAL,1,4294967295),t.render(e,n,s,i,a),c.setFunc(l.EQUAL,1,4294967295)}r=n,n=s,s=r}o instanceof OA?a=!0:o instanceof BA&&(a=!1)}}setSize(i,e,t){let n=this.renderer,s=n.getSize(new ae);(i===void 0||e===void 0)&&(i=s.width,e=s.height),(s.width!==i||s.height!==e)&&n.setSize(i,e,t);let r=n.getDrawingBufferSize(new ae);this.inputBuffer.setSize(r.width,r.height),this.outputBuffer.setSize(r.width,r.height),this.depthRenderTarget!==null&&this.depthRenderTarget.setSize(r.width,r.height);for(let a of this.passes)a.setSize(r.width,r.height)}reset(){this.dispose(),this.autoRenderToScreen=!0}dispose(){for(let i of this.passes)i.dispose();this.deleteDepthTexture(),this.inputBuffer.dispose(),this.outputBuffer.dispose(),this.copyPass.dispose(),this.timer.dispose(),this.passes=[],qi.fullscreenGeometry.dispose()}},Ns={NONE:0,DEPTH:1,CONVOLUTION:2},kt={FRAGMENT_HEAD:"FRAGMENT_HEAD",FRAGMENT_MAIN_UV:"FRAGMENT_MAIN_UV",FRAGMENT_MAIN_IMAGE:"FRAGMENT_MAIN_IMAGE",VERTEX_HEAD:"VERTEX_HEAD",VERTEX_MAIN_SUPPORT:"VERTEX_MAIN_SUPPORT"},HA=class{constructor(){this.shaderParts=new Map([[kt.FRAGMENT_HEAD,null],[kt.FRAGMENT_MAIN_UV,null],[kt.FRAGMENT_MAIN_IMAGE,null],[kt.VERTEX_HEAD,null],[kt.VERTEX_MAIN_SUPPORT,null]]),this.defines=new Map,this.uniforms=new Map,this.blendModes=new Map,this.extensions=new Set,this.attributes=Ns.NONE,this.varyings=new Set,this.uvTransformation=!1,this.readDepth=!1,this.colorSpace=Ai}};var kd=!1,k0=class{constructor(i=null){this.originalMaterials=new Map,this.material=null,this.materials=null,this.materialsBackSide=null,this.materialsDoubleSide=null,this.materialsFlatShaded=null,this.materialsFlatShadedBackSide=null,this.materialsFlatShadedDoubleSide=null,this.setMaterial(i),this.meshCount=0,this.replaceMaterial=e=>{if(e.isMesh){let t;if(e.material.flatShading)switch(e.material.side){case gt:t=this.materialsFlatShadedDoubleSide;break;case hi:t=this.materialsFlatShadedBackSide;break;default:t=this.materialsFlatShaded;break}else switch(e.material.side){case gt:t=this.materialsDoubleSide;break;case hi:t=this.materialsBackSide;break;default:t=this.materials;break}this.originalMaterials.set(e,e.material),e.isSkinnedMesh?e.material=t[2]:e.isInstancedMesh?e.material=t[1]:e.material=t[0],++this.meshCount}}}cloneMaterial(i){if(!(i instanceof ht))return i.clone();let e=i.uniforms,t=new Map;for(let s in e){let r=e[s].value;r.isRenderTargetTexture&&(e[s].value=null,t.set(s,r))}let n=i.clone();for(let s of t)e[s[0]].value=s[1],n.uniforms[s[0]].value=s[1];return n}setMaterial(i){if(this.disposeMaterials(),this.material=i,i!==null){let e=this.materials=[this.cloneMaterial(i),this.cloneMaterial(i),this.cloneMaterial(i)];for(let t of e)t.uniforms=Object.assign({},i.uniforms),t.side=An;e[2].skinning=!0,this.materialsBackSide=e.map(t=>{let n=this.cloneMaterial(t);return n.uniforms=Object.assign({},i.uniforms),n.side=hi,n}),this.materialsDoubleSide=e.map(t=>{let n=this.cloneMaterial(t);return n.uniforms=Object.assign({},i.uniforms),n.side=gt,n}),this.materialsFlatShaded=e.map(t=>{let n=this.cloneMaterial(t);return n.uniforms=Object.assign({},i.uniforms),n.flatShading=!0,n}),this.materialsFlatShadedBackSide=e.map(t=>{let n=this.cloneMaterial(t);return n.uniforms=Object.assign({},i.uniforms),n.flatShading=!0,n.side=hi,n}),this.materialsFlatShadedDoubleSide=e.map(t=>{let n=this.cloneMaterial(t);return n.uniforms=Object.assign({},i.uniforms),n.flatShading=!0,n.side=gt,n})}}render(i,e,t){let n=i.shadowMap.enabled;if(i.shadowMap.enabled=!1,kd){let s=this.originalMaterials;this.meshCount=0,e.traverse(this.replaceMaterial),i.render(e,t);for(let r of s)r[0].material=r[1];this.meshCount!==s.size&&s.clear()}else{let s=e.overrideMaterial;e.overrideMaterial=this.material,i.render(e,t),e.overrideMaterial=s}i.shadowMap.enabled=n}disposeMaterials(){if(this.material!==null){let i=this.materials.concat(this.materialsBackSide).concat(this.materialsDoubleSide).concat(this.materialsFlatShaded).concat(this.materialsFlatShadedBackSide).concat(this.materialsFlatShadedDoubleSide);for(let e of i)e.dispose()}}dispose(){this.originalMaterials.clear(),this.disposeMaterials()}static get workaroundEnabled(){return kd}static set workaroundEnabled(i){kd=i}};var Fr=-1,Bs=class extends tn{constructor(i=null,e=Fr,t=Fr,n=1){super(),i!==null&&this.addEventListener("change",()=>i.setSize(this.baseSize.width,this.baseSize.height)),this.baseSize=new ae(1,1),this.preferredSize=new ae(e,t),this.target=this.preferredSize,this.s=n,this.effectiveSize=new ae,this.addEventListener("change",()=>this.updateEffectiveSize()),this.updateEffectiveSize()}updateEffectiveSize(){let i=this.baseSize,e=this.preferredSize,t=this.effectiveSize,n=this.scale;e.width!==Fr?t.width=e.width:e.height!==Fr?t.width=Math.round(e.height*(i.width/Math.max(i.height,1))):t.width=Math.round(i.width*n),e.height!==Fr?t.height=e.height:e.width!==Fr?t.height=Math.round(e.width/Math.max(i.width/Math.max(i.height,1),1)):t.height=Math.round(i.height*n)}get width(){return this.effectiveSize.width}set width(i){this.preferredWidth=i}get height(){return this.effectiveSize.height}set height(i){this.preferredHeight=i}getWidth(){return this.width}getHeight(){return this.height}get scale(){return this.s}set scale(i){this.s!==i&&(this.s=i,this.preferredSize.setScalar(Fr),this.dispatchEvent({type:"change"}))}getScale(){return this.scale}setScale(i){this.scale=i}get baseWidth(){return this.baseSize.width}set baseWidth(i){this.baseSize.width!==i&&(this.baseSize.width=i,this.dispatchEvent({type:"change"}))}getBaseWidth(){return this.baseWidth}setBaseWidth(i){this.baseWidth=i}get baseHeight(){return this.baseSize.height}set baseHeight(i){this.baseSize.height!==i&&(this.baseSize.height=i,this.dispatchEvent({type:"change"}))}getBaseHeight(){return this.baseHeight}setBaseHeight(i){this.baseHeight=i}setBaseSize(i,e){(this.baseSize.width!==i||this.baseSize.height!==e)&&(this.baseSize.set(i,e),this.dispatchEvent({type:"change"}))}get preferredWidth(){return this.preferredSize.width}set preferredWidth(i){this.preferredSize.width!==i&&(this.preferredSize.width=i,this.dispatchEvent({type:"change"}))}getPreferredWidth(){return this.preferredWidth}setPreferredWidth(i){this.preferredWidth=i}get preferredHeight(){return this.preferredSize.height}set preferredHeight(i){this.preferredSize.height!==i&&(this.preferredSize.height=i,this.dispatchEvent({type:"change"}))}getPreferredHeight(){return this.preferredHeight}setPreferredHeight(i){this.preferredHeight=i}setPreferredSize(i,e){(this.preferredSize.width!==i||this.preferredSize.height!==e)&&(this.preferredSize.set(i,e),this.dispatchEvent({type:"change"}))}copy(i){this.s=i.scale,this.baseSize.set(i.baseWidth,i.baseHeight),this.preferredSize.set(i.preferredWidth,i.preferredHeight),this.dispatchEvent({type:"change"})}static get AUTO_SIZE(){return Fr}};var Dt={SKIP:9,SET:30,ADD:0,ALPHA:1,AVERAGE:2,COLOR:3,COLOR_BURN:4,COLOR_DODGE:5,DARKEN:6,DIFFERENCE:7,DIVIDE:8,DST:9,EXCLUSION:10,HARD_LIGHT:11,HARD_MIX:12,HUE:13,INVERT:14,INVERT_RGB:15,LIGHTEN:16,LINEAR_BURN:17,LINEAR_DODGE:18,LINEAR_LIGHT:19,LUMINOSITY:20,MULTIPLY:21,NEGATION:22,NORMAL:23,OVERLAY:24,PIN_LIGHT:25,REFLECT:26,SATURATION:27,SCREEN:28,SOFT_LIGHT:29,SRC:30,SUBTRACT:31,VIVID_LIGHT:32},VA="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=dst.rgb+src.rgb;return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",WA="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){return mix(dst,src,src.a*opacity);}",XA="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=(dst.rgb+src.rgb)*0.5;return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",qA="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=RGBToHSL(dst.rgb);vec3 b=RGBToHSL(src.rgb);vec3 c=HSLToRGB(vec3(b.xy,a.z));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",YA="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=dst.rgb,b=src.rgb;vec3 c=mix(step(0.0,b)*(1.0-min(vec3(1.0),(1.0-a)/max(b,1e-9))),vec3(1.0),step(1.0,a));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",QA="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=dst.rgb,b=src.rgb;vec3 c=step(0.0,a)*mix(min(vec3(1.0),a/max(1.0-b,1e-9)),vec3(1.0),step(1.0,b));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",jA="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=min(dst.rgb,src.rgb);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",KA="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=abs(dst.rgb-src.rgb);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",ZA="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=dst.rgb/max(src.rgb,1e-9);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",JA="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=dst.rgb+src.rgb-2.0*dst.rgb*src.rgb;return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",$A="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=min(dst.rgb,1.0);vec3 b=min(src.rgb,1.0);vec3 c=mix(2.0*a*b,1.0-2.0*(1.0-a)*(1.0-b),step(0.5,b));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",eT="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=step(1.0,dst.rgb+src.rgb);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",tT="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=RGBToHSL(dst.rgb);vec3 b=RGBToHSL(src.rgb);vec3 c=HSLToRGB(vec3(b.x,a.yz));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",iT="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=max(1.0-src.rgb,0.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",nT="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=src.rgb*max(1.0-dst.rgb,0.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",sT="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=max(dst.rgb,src.rgb);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",rT="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=clamp(src.rgb+dst.rgb-1.0,0.0,1.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",aT="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=min(dst.rgb+src.rgb,1.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",oT="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=clamp(2.0*src.rgb+dst.rgb-1.0,0.0,1.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",lT="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=RGBToHSL(dst.rgb);vec3 b=RGBToHSL(src.rgb);vec3 c=HSLToRGB(vec3(a.xy,b.z));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",cT="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=dst.rgb*src.rgb;return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",uT="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=max(1.0-abs(1.0-dst.rgb-src.rgb),0.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",hT="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){return mix(dst,src,opacity);}",fT="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=2.0*src.rgb*dst.rgb;vec3 b=1.0-2.0*(1.0-src.rgb)*(1.0-dst.rgb);vec3 c=mix(a,b,step(0.5,dst.rgb));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",dT="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 src2=2.0*src.rgb;vec3 c=mix(mix(src2,dst.rgb,step(0.5*dst.rgb,src.rgb)),max(src2-1.0,vec3(0.0)),step(dst.rgb,src2-1.0));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",pT="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=min(dst.rgb*dst.rgb/max(1.0-src.rgb,1e-9),1.0);vec3 c=mix(a,src.rgb,step(1.0,src.rgb));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",mT="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=RGBToHSL(dst.rgb);vec3 b=RGBToHSL(src.rgb);vec3 c=HSLToRGB(vec3(a.x,b.y,a.z));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",gT="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=dst.rgb+src.rgb-min(dst.rgb*src.rgb,1.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",vT="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 src2=2.0*src.rgb;vec3 d=dst.rgb+(src2-1.0);vec3 w=step(0.5,src.rgb);vec3 a=dst.rgb-(1.0-src2)*dst.rgb*(1.0-dst.rgb);vec3 b=mix(d*(sqrt(dst.rgb)-dst.rgb),d*dst.rgb*((16.0*dst.rgb-12.0)*dst.rgb+3.0),w*(1.0-step(0.25,dst.rgb)));vec3 c=mix(a,b,w);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",xT="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){return src;}",bT="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=max(dst.rgb-src.rgb,0.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",yT="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=mix(max(1.0-min((1.0-dst.rgb)/(2.0*src.rgb),1.0),0.0),min(dst.rgb/(2.0*(1.0-src.rgb)),1.0),step(0.5,src.rgb));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",ST=new Map([[Dt.ADD,VA],[Dt.ALPHA,WA],[Dt.AVERAGE,XA],[Dt.COLOR,qA],[Dt.COLOR_BURN,YA],[Dt.COLOR_DODGE,QA],[Dt.DARKEN,jA],[Dt.DIFFERENCE,KA],[Dt.DIVIDE,ZA],[Dt.DST,null],[Dt.EXCLUSION,JA],[Dt.HARD_LIGHT,$A],[Dt.HARD_MIX,eT],[Dt.HUE,tT],[Dt.INVERT,iT],[Dt.INVERT_RGB,nT],[Dt.LIGHTEN,sT],[Dt.LINEAR_BURN,rT],[Dt.LINEAR_DODGE,aT],[Dt.LINEAR_LIGHT,oT],[Dt.LUMINOSITY,lT],[Dt.MULTIPLY,cT],[Dt.NEGATION,uT],[Dt.NORMAL,hT],[Dt.OVERLAY,fT],[Dt.PIN_LIGHT,dT],[Dt.REFLECT,pT],[Dt.SATURATION,mT],[Dt.SCREEN,gT],[Dt.SOFT_LIGHT,vT],[Dt.SRC,xT],[Dt.SUBTRACT,bT],[Dt.VIVID_LIGHT,yT]]),MT=class extends tn{constructor(i,e=1){super(),this._blendFunction=i,this.opacity=new et(e)}getOpacity(){return this.opacity.value}setOpacity(i){this.opacity.value=i}get blendFunction(){return this._blendFunction}set blendFunction(i){this._blendFunction=i,this.dispatchEvent({type:"change"})}getBlendFunction(){return this.blendFunction}setBlendFunction(i){this.blendFunction=i}getShaderCode(){return ST.get(this.blendFunction)}};var So=class extends tn{constructor(i,e,{attributes:t=Ns.NONE,blendFunction:n=Dt.NORMAL,defines:s=new Map,uniforms:r=new Map,extensions:a=null,vertexShader:o=null}={}){super(),this.name=i,this.renderer=null,this.attributes=t,this.fragmentShader=e,this.vertexShader=o,this.defines=s,this.uniforms=r,this.extensions=a,this.blendMode=new MT(n),this.blendMode.addEventListener("change",l=>this.setChanged()),this._inputColorSpace=Ai,this._outputColorSpace=dn}get inputColorSpace(){return this._inputColorSpace}set inputColorSpace(i){this._inputColorSpace=i,this.setChanged()}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(i){this._outputColorSpace=i,this.setChanged()}set mainScene(i){}set mainCamera(i){}getName(){return this.name}setRenderer(i){this.renderer=i}getDefines(){return this.defines}getUniforms(){return this.uniforms}getExtensions(){return this.extensions}getBlendMode(){return this.blendMode}getAttributes(){return this.attributes}setAttributes(i){this.attributes=i,this.setChanged()}getFragmentShader(){return this.fragmentShader}setFragmentShader(i){this.fragmentShader=i,this.setChanged()}getVertexShader(){return this.vertexShader}setVertexShader(i){this.vertexShader=i,this.setChanged()}setChanged(){this.dispatchEvent({type:"change"})}setDepthTexture(i,e=Is){}update(i,e,t){}setSize(i,e){}initialize(i,e,t){}dispose(){for(let i of Object.keys(this)){let e=this[i];(e instanceof mt||e instanceof Ui||e instanceof ii||e instanceof qi)&&this[i].dispose()}}};var Wd={VERY_SMALL:0,SMALL:1,MEDIUM:2,LARGE:3,VERY_LARGE:4,HUGE:5},AT=`#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D inputBuffer;
#else
uniform lowp sampler2D inputBuffer;
#endif
varying vec2 vUv0;varying vec2 vUv1;varying vec2 vUv2;varying vec2 vUv3;void main(){vec4 sum=texture2D(inputBuffer,vUv0);sum+=texture2D(inputBuffer,vUv1);sum+=texture2D(inputBuffer,vUv2);sum+=texture2D(inputBuffer,vUv3);gl_FragColor=sum*0.25;
#include <colorspace_fragment>
}`,TT="uniform vec4 texelSize;uniform float kernel;uniform float scale;varying vec2 vUv0;varying vec2 vUv1;varying vec2 vUv2;varying vec2 vUv3;void main(){vec2 uv=position.xy*0.5+0.5;vec2 dUv=(texelSize.xy*vec2(kernel)+texelSize.zw)*scale;vUv0=vec2(uv.x-dUv.x,uv.y+dUv.y);vUv1=vec2(uv.x+dUv.x,uv.y+dUv.y);vUv2=vec2(uv.x+dUv.x,uv.y-dUv.y);vUv3=vec2(uv.x-dUv.x,uv.y-dUv.y);gl_Position=vec4(position.xy,1.0,1.0);}",wT=[new Float32Array([0,0]),new Float32Array([0,1,1]),new Float32Array([0,1,1,2]),new Float32Array([0,1,2,2,3]),new Float32Array([0,1,2,3,4,4,5]),new Float32Array([0,1,2,3,4,5,7,8,9,10])],_T=class extends ht{constructor(i=new Ut){super({name:"KawaseBlurMaterial",uniforms:{inputBuffer:new et(null),texelSize:new et(new Ut),scale:new et(1),kernel:new et(0)},blending:gi,toneMapped:!1,depthWrite:!1,depthTest:!1,fragmentShader:AT,vertexShader:TT}),this.setTexelSize(i.x,i.y),this.kernelSize=Wd.MEDIUM}set inputBuffer(i){this.uniforms.inputBuffer.value=i}setInputBuffer(i){this.inputBuffer=i}get kernelSequence(){return wT[this.kernelSize]}get scale(){return this.uniforms.scale.value}set scale(i){this.uniforms.scale.value=i}getScale(){return this.uniforms.scale.value}setScale(i){this.uniforms.scale.value=i}getKernel(){return null}get kernel(){return this.uniforms.kernel.value}set kernel(i){this.uniforms.kernel.value=i}setKernel(i){this.kernel=i}setTexelSize(i,e){this.uniforms.texelSize.value.set(i,e,i*.5,e*.5)}setSize(i,e){let t=1/i,n=1/e;this.uniforms.texelSize.value.set(t,n,t*.5,n*.5)}},ET=class extends qi{constructor({kernelSize:i=Wd.MEDIUM,resolutionScale:e=.5,width:t=Bs.AUTO_SIZE,height:n=Bs.AUTO_SIZE,resolutionX:s=t,resolutionY:r=n}={}){super("KawaseBlurPass"),this.renderTargetA=new mt(1,1,{depthBuffer:!1}),this.renderTargetA.texture.name="Blur.Target.A",this.renderTargetB=this.renderTargetA.clone(),this.renderTargetB.texture.name="Blur.Target.B";let a=this.resolution=new Bs(this,s,r,e);a.addEventListener("change",o=>this.setSize(a.baseWidth,a.baseHeight)),this._blurMaterial=new _T,this._blurMaterial.kernelSize=i,this.copyMaterial=new G0}getResolution(){return this.resolution}get blurMaterial(){return this._blurMaterial}set blurMaterial(i){this._blurMaterial=i}get dithering(){return this.copyMaterial.dithering}set dithering(i){this.copyMaterial.dithering=i}get kernelSize(){return this.blurMaterial.kernelSize}set kernelSize(i){this.blurMaterial.kernelSize=i}get width(){return this.resolution.width}set width(i){this.resolution.preferredWidth=i}get height(){return this.resolution.height}set height(i){this.resolution.preferredHeight=i}get scale(){return this.blurMaterial.scale}set scale(i){this.blurMaterial.scale=i}getScale(){return this.blurMaterial.scale}setScale(i){this.blurMaterial.scale=i}getKernelSize(){return this.kernelSize}setKernelSize(i){this.kernelSize=i}getResolutionScale(){return this.resolution.scale}setResolutionScale(i){this.resolution.scale=i}render(i,e,t,n,s){let r=this.scene,a=this.camera,o=this.renderTargetA,l=this.renderTargetB,c=this.blurMaterial,u=c.kernelSequence,h=e;this.fullscreenMaterial=c;for(let f=0,d=u.length;f<d;++f){let m=(f&1)===0?o:l;c.kernel=u[f],c.inputBuffer=h.texture,i.setRenderTarget(m),i.render(r,a),h=m}this.fullscreenMaterial=this.copyMaterial,this.copyMaterial.inputBuffer=h.texture,i.setRenderTarget(this.renderToScreen?null:t),i.render(r,a)}setSize(i,e){let t=this.resolution;t.setBaseSize(i,e);let n=t.width,s=t.height;this.renderTargetA.setSize(n,s),this.renderTargetB.setSize(n,s),this.blurMaterial.setSize(i,e)}initialize(i,e,t){t!==void 0&&(this.renderTargetA.texture.type=t,this.renderTargetB.texture.type=t,t!==Qt?(this.blurMaterial.defines.FRAMEBUFFER_PRECISION_HIGH="1",this.copyMaterial.defines.FRAMEBUFFER_PRECISION_HIGH="1"):i!==null&&i.outputColorSpace===dt&&(this.renderTargetA.texture.colorSpace=dt,this.renderTargetB.texture.colorSpace=dt))}static get AUTO_SIZE(){return Bs.AUTO_SIZE}},RT=`#include <common>
#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D inputBuffer;
#else
uniform lowp sampler2D inputBuffer;
#endif
#ifdef RANGE
uniform vec2 range;
#elif defined(THRESHOLD)
uniform float threshold;uniform float smoothing;
#endif
varying vec2 vUv;void main(){vec4 texel=texture2D(inputBuffer,vUv);float l=luminance(texel.rgb);float mask=1.0;
#ifdef RANGE
float low=step(range.x,l);float high=step(l,range.y);mask=low*high;
#elif defined(THRESHOLD)
mask=smoothstep(threshold,threshold+smoothing,l);
#endif
#ifdef COLOR
gl_FragColor=texel*mask;
#else
gl_FragColor=vec4(l*mask);
#endif
}`,CT=class extends ht{constructor(i=!1,e=null){super({name:"LuminanceMaterial",defines:{THREE_REVISION:"187".replace(/\D+/g,"")},uniforms:{inputBuffer:new et(null),threshold:new et(0),smoothing:new et(1),range:new et(null)},blending:gi,toneMapped:!1,depthWrite:!1,depthTest:!1,fragmentShader:RT,vertexShader:Hd}),this.colorOutput=i,this.luminanceRange=e}set inputBuffer(i){this.uniforms.inputBuffer.value=i}setInputBuffer(i){this.uniforms.inputBuffer.value=i}get threshold(){return this.uniforms.threshold.value}set threshold(i){this.smoothing>0||i>0?this.defines.THRESHOLD="1":delete this.defines.THRESHOLD,this.uniforms.threshold.value=i}getThreshold(){return this.threshold}setThreshold(i){this.threshold=i}get smoothing(){return this.uniforms.smoothing.value}set smoothing(i){this.threshold>0||i>0?this.defines.THRESHOLD="1":delete this.defines.THRESHOLD,this.uniforms.smoothing.value=i}getSmoothingFactor(){return this.smoothing}setSmoothingFactor(i){this.smoothing=i}get useThreshold(){return this.threshold>0||this.smoothing>0}set useThreshold(i){}get colorOutput(){return this.defines.COLOR!==void 0}set colorOutput(i){i?this.defines.COLOR="1":delete this.defines.COLOR,this.needsUpdate=!0}isColorOutputEnabled(i){return this.colorOutput}setColorOutputEnabled(i){this.colorOutput=i}get useRange(){return this.luminanceRange!==null}set useRange(i){this.luminanceRange=null}get luminanceRange(){return this.uniforms.range.value}set luminanceRange(i){i!==null?this.defines.RANGE="1":delete this.defines.RANGE,this.uniforms.range.value=i,this.needsUpdate=!0}getLuminanceRange(){return this.luminanceRange}setLuminanceRange(i){this.luminanceRange=i}},W0=class extends qi{constructor({renderTarget:i,luminanceRange:e,colorOutput:t,resolutionScale:n=1,width:s=Bs.AUTO_SIZE,height:r=Bs.AUTO_SIZE,resolutionX:a=s,resolutionY:o=r}={}){super("LuminancePass"),this.fullscreenMaterial=new CT(t,e),this.needsSwap=!1,this.renderTarget=i,this.renderTarget===void 0&&(this.renderTarget=new mt(1,1,{depthBuffer:!1}),this.renderTarget.texture.name="LuminancePass.Target");let l=this.resolution=new Bs(this,a,o,n);l.addEventListener("change",c=>this.setSize(l.baseWidth,l.baseHeight))}get texture(){return this.renderTarget.texture}getTexture(){return this.renderTarget.texture}getResolution(){return this.resolution}render(i,e,t,n,s){let r=this.fullscreenMaterial;r.inputBuffer=e.texture,i.setRenderTarget(this.renderToScreen?null:this.renderTarget),i.render(this.scene,this.camera)}setSize(i,e){let t=this.resolution;t.setBaseSize(i,e),this.renderTarget.setSize(t.width,t.height)}initialize(i,e,t){t!==void 0&&t!==Qt&&(this.renderTarget.texture.type=t,this.fullscreenMaterial.defines.FRAMEBUFFER_PRECISION_HIGH="1")}},DT=`#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D inputBuffer;
#else
uniform lowp sampler2D inputBuffer;
#endif
#define WEIGHT_INNER 0.125
#define WEIGHT_OUTER 0.05556
varying vec2 vUv;varying vec2 vUv00;varying vec2 vUv01;varying vec2 vUv02;varying vec2 vUv03;varying vec2 vUv04;varying vec2 vUv05;varying vec2 vUv06;varying vec2 vUv07;varying vec2 vUv08;varying vec2 vUv09;varying vec2 vUv10;varying vec2 vUv11;float clampToBorder(const in vec2 uv){return float(uv.s>=0.0&&uv.s<=1.0&&uv.t>=0.0&&uv.t<=1.0);}void main(){vec4 c=vec4(0.0);vec4 w=WEIGHT_INNER*vec4(clampToBorder(vUv00),clampToBorder(vUv01),clampToBorder(vUv02),clampToBorder(vUv03));c+=w.x*texture2D(inputBuffer,vUv00);c+=w.y*texture2D(inputBuffer,vUv01);c+=w.z*texture2D(inputBuffer,vUv02);c+=w.w*texture2D(inputBuffer,vUv03);w=WEIGHT_OUTER*vec4(clampToBorder(vUv04),clampToBorder(vUv05),clampToBorder(vUv06),clampToBorder(vUv07));c+=w.x*texture2D(inputBuffer,vUv04);c+=w.y*texture2D(inputBuffer,vUv05);c+=w.z*texture2D(inputBuffer,vUv06);c+=w.w*texture2D(inputBuffer,vUv07);w=WEIGHT_OUTER*vec4(clampToBorder(vUv08),clampToBorder(vUv09),clampToBorder(vUv10),clampToBorder(vUv11));c+=w.x*texture2D(inputBuffer,vUv08);c+=w.y*texture2D(inputBuffer,vUv09);c+=w.z*texture2D(inputBuffer,vUv10);c+=w.w*texture2D(inputBuffer,vUv11);c+=WEIGHT_OUTER*texture2D(inputBuffer,vUv);gl_FragColor=c;
#include <colorspace_fragment>
}`,PT="uniform vec2 texelSize;varying vec2 vUv;varying vec2 vUv00;varying vec2 vUv01;varying vec2 vUv02;varying vec2 vUv03;varying vec2 vUv04;varying vec2 vUv05;varying vec2 vUv06;varying vec2 vUv07;varying vec2 vUv08;varying vec2 vUv09;varying vec2 vUv10;varying vec2 vUv11;void main(){vUv=position.xy*0.5+0.5;vUv00=vUv+texelSize*vec2(-1.0,1.0);vUv01=vUv+texelSize*vec2(1.0,1.0);vUv02=vUv+texelSize*vec2(-1.0,-1.0);vUv03=vUv+texelSize*vec2(1.0,-1.0);vUv04=vUv+texelSize*vec2(-2.0,2.0);vUv05=vUv+texelSize*vec2(0.0,2.0);vUv06=vUv+texelSize*vec2(2.0,2.0);vUv07=vUv+texelSize*vec2(-2.0,0.0);vUv08=vUv+texelSize*vec2(2.0,0.0);vUv09=vUv+texelSize*vec2(-2.0,-2.0);vUv10=vUv+texelSize*vec2(0.0,-2.0);vUv11=vUv+texelSize*vec2(2.0,-2.0);gl_Position=vec4(position.xy,1.0,1.0);}",IT=class extends ht{constructor(){super({name:"DownsamplingMaterial",uniforms:{inputBuffer:new et(null),texelSize:new et(new ae)},blending:gi,toneMapped:!1,depthWrite:!1,depthTest:!1,fragmentShader:DT,vertexShader:PT})}set inputBuffer(i){this.uniforms.inputBuffer.value=i}setSize(i,e){this.uniforms.texelSize.value.set(1/i,1/e)}},LT=`#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D inputBuffer;uniform mediump sampler2D supportBuffer;
#else
uniform lowp sampler2D inputBuffer;uniform lowp sampler2D supportBuffer;
#endif
uniform float radius;varying vec2 vUv;varying vec2 vUv0;varying vec2 vUv1;varying vec2 vUv2;varying vec2 vUv3;varying vec2 vUv4;varying vec2 vUv5;varying vec2 vUv6;varying vec2 vUv7;void main(){vec4 c=vec4(0.0);c+=texture2D(inputBuffer,vUv0)*0.0625;c+=texture2D(inputBuffer,vUv1)*0.125;c+=texture2D(inputBuffer,vUv2)*0.0625;c+=texture2D(inputBuffer,vUv3)*0.125;c+=texture2D(inputBuffer,vUv)*0.25;c+=texture2D(inputBuffer,vUv4)*0.125;c+=texture2D(inputBuffer,vUv5)*0.0625;c+=texture2D(inputBuffer,vUv6)*0.125;c+=texture2D(inputBuffer,vUv7)*0.0625;vec4 baseColor=texture2D(supportBuffer,vUv);gl_FragColor=mix(baseColor,c,radius);
#include <colorspace_fragment>
}`,FT="uniform vec2 texelSize;varying vec2 vUv;varying vec2 vUv0;varying vec2 vUv1;varying vec2 vUv2;varying vec2 vUv3;varying vec2 vUv4;varying vec2 vUv5;varying vec2 vUv6;varying vec2 vUv7;void main(){vUv=position.xy*0.5+0.5;vUv0=vUv+texelSize*vec2(-1.0,1.0);vUv1=vUv+texelSize*vec2(0.0,1.0);vUv2=vUv+texelSize*vec2(1.0,1.0);vUv3=vUv+texelSize*vec2(-1.0,0.0);vUv4=vUv+texelSize*vec2(1.0,0.0);vUv5=vUv+texelSize*vec2(-1.0,-1.0);vUv6=vUv+texelSize*vec2(0.0,-1.0);vUv7=vUv+texelSize*vec2(1.0,-1.0);gl_Position=vec4(position.xy,1.0,1.0);}",UT=class extends ht{constructor(){super({name:"UpsamplingMaterial",uniforms:{inputBuffer:new et(null),supportBuffer:new et(null),texelSize:new et(new ae),radius:new et(.85)},blending:gi,toneMapped:!1,depthWrite:!1,depthTest:!1,fragmentShader:LT,vertexShader:FT})}set inputBuffer(i){this.uniforms.inputBuffer.value=i}set supportBuffer(i){this.uniforms.supportBuffer.value=i}get radius(){return this.uniforms.radius.value}set radius(i){this.uniforms.radius.value=i}setSize(i,e){this.uniforms.texelSize.value.set(1/i,1/e)}},BT=class extends qi{constructor(){super("MipmapBlurPass"),this.needsSwap=!1,this.renderTarget=new mt(1,1,{depthBuffer:!1}),this.renderTarget.texture.name="Upsampling.Mipmap0",this.downsamplingMipmaps=[],this.upsamplingMipmaps=[],this.downsamplingMaterial=new IT,this.upsamplingMaterial=new UT,this.resolution=new ae}get texture(){return this.renderTarget.texture}get levels(){return this.downsamplingMipmaps.length}set levels(i){if(this.levels!==i){let e=this.renderTarget;this.dispose(),this.downsamplingMipmaps=[],this.upsamplingMipmaps=[];for(let t=0;t<i;++t){let n=e.clone();n.texture.name="Downsampling.Mipmap"+t,this.downsamplingMipmaps.push(n)}this.upsamplingMipmaps.push(e);for(let t=1,n=i-1;t<n;++t){let s=e.clone();s.texture.name="Upsampling.Mipmap"+t,this.upsamplingMipmaps.push(s)}this.setSize(this.resolution.x,this.resolution.y)}}get radius(){return this.upsamplingMaterial.radius}set radius(i){this.upsamplingMaterial.radius=i}render(i,e,t,n,s){let{scene:r,camera:a}=this,{downsamplingMaterial:o,upsamplingMaterial:l}=this,{downsamplingMipmaps:c,upsamplingMipmaps:u}=this,h=e;this.fullscreenMaterial=o;for(let f=0,d=c.length;f<d;++f){let m=c[f];o.setSize(h.width,h.height),o.inputBuffer=h.texture,i.setRenderTarget(m),i.render(r,a),h=m}this.fullscreenMaterial=l;for(let f=u.length-1;f>=0;--f){let d=u[f];l.setSize(h.width,h.height),l.inputBuffer=h.texture,l.supportBuffer=c[f].texture,i.setRenderTarget(d),i.render(r,a),h=d}}setSize(i,e){let t=this.resolution;t.set(i,e);let n=t.width,s=t.height;for(let r=0,a=this.downsamplingMipmaps.length;r<a;++r)n=Math.round(n*.5),s=Math.round(s*.5),this.downsamplingMipmaps[r].setSize(n,s),r<this.upsamplingMipmaps.length&&this.upsamplingMipmaps[r].setSize(n,s)}initialize(i,e,t){if(t!==void 0){let n=this.downsamplingMipmaps.concat(this.upsamplingMipmaps);for(let s of n)s.texture.type=t;if(t!==Qt)this.downsamplingMaterial.defines.FRAMEBUFFER_PRECISION_HIGH="1",this.upsamplingMaterial.defines.FRAMEBUFFER_PRECISION_HIGH="1";else if(i!==null&&i.outputColorSpace===dt)for(let s of n)s.texture.colorSpace=dt}}dispose(){super.dispose();for(let i of this.downsamplingMipmaps.concat(this.upsamplingMipmaps))i.dispose()}},NT=`#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D map;
#else
uniform lowp sampler2D map;
#endif
uniform float intensity;void mainImage(const in vec4 inputColor,const in vec2 uv,out vec4 outputColor){outputColor=texture2D(map,uv)*intensity;}`,Xd=class extends So{constructor({blendFunction:i=Dt.SCREEN,luminanceThreshold:e=1,luminanceSmoothing:t=.03,mipmapBlur:n=!0,intensity:s=1,radius:r=.85,levels:a=8,kernelSize:o=Wd.LARGE,resolutionScale:l=.5,width:c=Bs.AUTO_SIZE,height:u=Bs.AUTO_SIZE,resolutionX:h=c,resolutionY:f=u}={}){super("BloomEffect",NT,{blendFunction:i,uniforms:new Map([["map",new et(null)],["intensity",new et(s)]])}),this.renderTarget=new mt(1,1,{depthBuffer:!1}),this.renderTarget.texture.name="Bloom.Target",this.blurPass=new ET({kernelSize:o}),this.luminancePass=new W0({colorOutput:!0}),this.luminanceMaterial.threshold=e,this.luminanceMaterial.smoothing=t,this.mipmapBlurPass=new BT,this.mipmapBlurPass.enabled=n,this.mipmapBlurPass.radius=r,this.mipmapBlurPass.levels=a,this.uniforms.get("map").value=n?this.mipmapBlurPass.texture:this.renderTarget.texture;let d=this.resolution=new Bs(this,h,f,l);d.addEventListener("change",m=>this.setSize(d.baseWidth,d.baseHeight))}get texture(){return this.mipmapBlurPass.enabled?this.mipmapBlurPass.texture:this.renderTarget.texture}getTexture(){return this.texture}getResolution(){return this.resolution}getBlurPass(){return this.blurPass}getLuminancePass(){return this.luminancePass}get luminanceMaterial(){return this.luminancePass.fullscreenMaterial}getLuminanceMaterial(){return this.luminancePass.fullscreenMaterial}get width(){return this.resolution.width}set width(i){this.resolution.preferredWidth=i}get height(){return this.resolution.height}set height(i){this.resolution.preferredHeight=i}get dithering(){return this.blurPass.dithering}set dithering(i){this.blurPass.dithering=i}get kernelSize(){return this.blurPass.kernelSize}set kernelSize(i){this.blurPass.kernelSize=i}get distinction(){return console.warn(this.name,"distinction was removed"),1}set distinction(i){console.warn(this.name,"distinction was removed")}get intensity(){return this.uniforms.get("intensity").value}set intensity(i){this.uniforms.get("intensity").value=i}getIntensity(){return this.intensity}setIntensity(i){this.intensity=i}getResolutionScale(){return this.resolution.scale}setResolutionScale(i){this.resolution.scale=i}update(i,e,t){let n=this.renderTarget,s=this.luminancePass;s.enabled?(s.render(i,e),this.mipmapBlurPass.enabled?this.mipmapBlurPass.render(i,s.renderTarget):this.blurPass.render(i,s.renderTarget,n)):this.mipmapBlurPass.enabled?this.mipmapBlurPass.render(i,e):this.blurPass.render(i,e,n)}setSize(i,e){let t=this.resolution;t.setBaseSize(i,e),this.renderTarget.setSize(t.width,t.height),this.blurPass.resolution.copy(t),this.luminancePass.setSize(i,e),this.mipmapBlurPass.setSize(i,e)}initialize(i,e,t){this.blurPass.initialize(i,e,t),this.luminancePass.initialize(i,e,t),this.mipmapBlurPass.initialize(i,e,t),t!==void 0&&(this.renderTarget.texture.type=t,i!==null&&i.outputColorSpace===dt&&(this.renderTarget.texture.colorSpace=dt))}};var qd=class extends qi{constructor(i,e,t=null){super("RenderPass",i,e),this.needsSwap=!1,this.needsDepthBlit=!0,this.clearPass=new V0,this.overrideMaterialManager=t===null?null:new k0(t),this.ignoreBackground=!1,this.skipShadowMapUpdate=!1,this.selection=null}set mainScene(i){this.scene=i}set mainCamera(i){this.camera=i}get renderToScreen(){return super.renderToScreen}set renderToScreen(i){super.renderToScreen=i,this.clearPass.renderToScreen=i}get overrideMaterial(){let i=this.overrideMaterialManager;return i!==null?i.material:null}set overrideMaterial(i){let e=this.overrideMaterialManager;i!==null?e!==null?e.setMaterial(i):this.overrideMaterialManager=new k0(i):e!==null&&(e.dispose(),this.overrideMaterialManager=null)}getOverrideMaterial(){return this.overrideMaterial}setOverrideMaterial(i){this.overrideMaterial=i}get clear(){return this.clearPass.enabled}set clear(i){this.clearPass.enabled=i}getSelection(){return this.selection}setSelection(i){this.selection=i}isBackgroundDisabled(){return this.ignoreBackground}setBackgroundDisabled(i){this.ignoreBackground=i}isShadowMapDisabled(){return this.skipShadowMapUpdate}setShadowMapDisabled(i){this.skipShadowMapUpdate=i}getClearPass(){return this.clearPass}render(i,e,t,n,s){let r=this.scene,a=this.camera,o=this.selection,l=a.layers.mask,c=r.background,u=i.shadowMap.autoUpdate,h=this.renderToScreen?null:e;o!==null&&a.layers.set(o.getLayer()),this.skipShadowMapUpdate&&(i.shadowMap.autoUpdate=!1),(this.ignoreBackground||this.clearPass.overrideClearColor!==null)&&(r.background=null),this.clearPass.enabled&&this.clearPass.render(i,e),i.setRenderTarget(h),this.overrideMaterialManager!==null?this.overrideMaterialManager.render(i,r,a):i.render(r,a),a.layers.mask=l,r.background=c,i.shadowMap.autoUpdate=u}};var on={LINEAR:0,REINHARD:1,REINHARD2:2,REINHARD2_ADAPTIVE:3,UNCHARTED2:4,OPTIMIZED_CINEON:5,CINEON:5,ACES_FILMIC:6,AGX:7,NEUTRAL:8},Ol={DEFAULT:0,ESKIL:1};var wR=Math.PI*.5;var OT=`#include <packing>
#define packFloatToRGBA(v) packDepthToRGBA(v)
#define unpackRGBAToFloat(v) unpackRGBAToDepth(v)
uniform lowp sampler2D luminanceBuffer0;uniform lowp sampler2D luminanceBuffer1;uniform float minLuminance;uniform float deltaTime;uniform float tau;varying vec2 vUv;void main(){float l0=unpackRGBAToFloat(texture2D(luminanceBuffer0,vUv));
#if __VERSION__ < 300
float l1=texture2DLodEXT(luminanceBuffer1,vUv,MIP_LEVEL_1X1).r;
#else
float l1=textureLod(luminanceBuffer1,vUv,MIP_LEVEL_1X1).r;
#endif
l0=max(minLuminance,l0);l1=max(minLuminance,l1);float adaptedLum=l0+(l1-l0)*(1.0-exp(-deltaTime*tau));gl_FragColor=(adaptedLum==1.0)?vec4(1.0):packFloatToRGBA(adaptedLum);}`,kT=class extends ht{constructor(){super({name:"AdaptiveLuminanceMaterial",defines:{MIP_LEVEL_1X1:"0.0"},uniforms:{luminanceBuffer0:new et(null),luminanceBuffer1:new et(null),minLuminance:new et(.01),deltaTime:new et(0),tau:new et(1)},extensions:{shaderTextureLOD:!0},blending:gi,toneMapped:!1,depthWrite:!1,depthTest:!1,fragmentShader:OT,vertexShader:Hd})}set luminanceBuffer0(i){this.uniforms.luminanceBuffer0.value=i}setLuminanceBuffer0(i){this.uniforms.luminanceBuffer0.value=i}set luminanceBuffer1(i){this.uniforms.luminanceBuffer1.value=i}setLuminanceBuffer1(i){this.uniforms.luminanceBuffer1.value=i}set mipLevel1x1(i){this.defines.MIP_LEVEL_1X1=i.toFixed(1),this.needsUpdate=!0}setMipLevel1x1(i){this.mipLevel1x1=i}set deltaTime(i){this.uniforms.deltaTime.value=i}setDeltaTime(i){this.uniforms.deltaTime.value=i}get minLuminance(){return this.uniforms.minLuminance.value}set minLuminance(i){this.uniforms.minLuminance.value=i}getMinLuminance(){return this.uniforms.minLuminance.value}setMinLuminance(i){this.uniforms.minLuminance.value=i}get adaptationRate(){return this.uniforms.tau.value}set adaptationRate(i){this.uniforms.tau.value=i}getAdaptationRate(){return this.uniforms.tau.value}setAdaptationRate(i){this.uniforms.tau.value=i}},zT=class extends qi{constructor(i,{minLuminance:e=.01,adaptationRate:t=1}={}){super("AdaptiveLuminancePass"),this.fullscreenMaterial=new kT,this.needsSwap=!1,this.renderTargetPrevious=new mt(1,1,{minFilter:Lt,magFilter:Lt,depthBuffer:!1}),this.renderTargetPrevious.texture.name="Luminance.Previous";let n=this.fullscreenMaterial;n.luminanceBuffer0=this.renderTargetPrevious.texture,n.luminanceBuffer1=i,n.minLuminance=e,n.adaptationRate=t,this.renderTargetAdapted=this.renderTargetPrevious.clone(),this.renderTargetAdapted.texture.name="Luminance.Adapted",this.copyPass=new H0(this.renderTargetPrevious,!1)}get texture(){return this.renderTargetAdapted.texture}getTexture(){return this.renderTargetAdapted.texture}set mipLevel1x1(i){this.fullscreenMaterial.mipLevel1x1=i}get adaptationRate(){return this.fullscreenMaterial.adaptationRate}set adaptationRate(i){this.fullscreenMaterial.adaptationRate=i}render(i,e,t,n,s){this.fullscreenMaterial.deltaTime=n,i.setRenderTarget(this.renderToScreen?null:this.renderTargetAdapted),i.render(this.scene,this.camera),this.copyPass.render(i,this.renderTargetAdapted)}},GT=`#include <tonemapping_pars_fragment>
uniform float whitePoint;
#if TONE_MAPPING_MODE == 2 || TONE_MAPPING_MODE == 3
uniform float middleGrey;
#if TONE_MAPPING_MODE == 3
uniform lowp sampler2D luminanceBuffer;
#else
uniform float averageLuminance;
#endif
vec3 Reinhard2ToneMapping(vec3 color){color*=toneMappingExposure;float l=luminance(color);
#if TONE_MAPPING_MODE == 3
float lumAvg=unpackRGBAToFloat(texture2D(luminanceBuffer,vec2(0.5)));
#else
float lumAvg=averageLuminance;
#endif
float lumScaled=(l*middleGrey)/max(lumAvg,1e-6);float lumCompressed=lumScaled*(1.0+lumScaled/(whitePoint*whitePoint));lumCompressed/=(1.0+lumScaled);return clamp(lumCompressed*color,0.0,1.0);}
#elif TONE_MAPPING_MODE == 4
#define A 0.15
#define B 0.50
#define C 0.10
#define D 0.20
#define E 0.02
#define F 0.30
vec3 Uncharted2Helper(const in vec3 x){return((x*(A*x+C*B)+D*E)/(x*(A*x+B)+D*F))-E/F;}vec3 Uncharted2ToneMapping(vec3 color){color*=toneMappingExposure;return clamp(Uncharted2Helper(color)/Uncharted2Helper(vec3(whitePoint)),0.0,1.0);}
#endif
void mainImage(const in vec4 inputColor,const in vec2 uv,out vec4 outputColor){
#if TONE_MAPPING_MODE == 2 || TONE_MAPPING_MODE == 3
outputColor=vec4(Reinhard2ToneMapping(inputColor.rgb),inputColor.a);
#elif TONE_MAPPING_MODE == 4
outputColor=vec4(Uncharted2ToneMapping(inputColor.rgb),inputColor.a);
#else
outputColor=vec4(toneMapping(inputColor.rgb),inputColor.a);
#endif
}`,Yd=class extends So{constructor({blendFunction:i=Dt.SRC,adaptive:e=!1,mode:t=e?on.REINHARD2_ADAPTIVE:on.AGX,resolution:n=256,maxLuminance:s=4,whitePoint:r=s,middleGrey:a=.6,minLuminance:o=.01,averageLuminance:l=1,adaptationRate:c=1}={}){super("ToneMappingEffect",GT,{blendFunction:i,uniforms:new Map([["luminanceBuffer",new et(null)],["maxLuminance",new et(s)],["whitePoint",new et(r)],["middleGrey",new et(a)],["averageLuminance",new et(l)]])}),this.renderTargetLuminance=new mt(1,1,{minFilter:Tn,depthBuffer:!1}),this.renderTargetLuminance.texture.generateMipmaps=!0,this.renderTargetLuminance.texture.name="Luminance",this.luminancePass=new W0({renderTarget:this.renderTargetLuminance}),this.adaptiveLuminancePass=new zT(this.luminancePass.texture,{minLuminance:o,adaptationRate:c}),this.uniforms.get("luminanceBuffer").value=this.adaptiveLuminancePass.texture,this.resolution=n,this.mode=t}get mode(){return Number(this.defines.get("TONE_MAPPING_MODE"))}set mode(i){if(this.mode===i)return;let t="187".replace(/\D+/g,"")>=168?"CineonToneMapping(texel)":"OptimizedCineonToneMapping(texel)";switch(this.defines.clear(),this.defines.set("TONE_MAPPING_MODE",i.toFixed(0)),i){case on.LINEAR:this.defines.set("toneMapping(texel)","LinearToneMapping(texel)");break;case on.REINHARD:this.defines.set("toneMapping(texel)","ReinhardToneMapping(texel)");break;case on.CINEON:case on.OPTIMIZED_CINEON:this.defines.set("toneMapping(texel)",t);break;case on.ACES_FILMIC:this.defines.set("toneMapping(texel)","ACESFilmicToneMapping(texel)");break;case on.AGX:this.defines.set("toneMapping(texel)","AgXToneMapping(texel)");break;case on.NEUTRAL:this.defines.set("toneMapping(texel)","NeutralToneMapping(texel)");break;default:this.defines.set("toneMapping(texel)","texel");break}this.adaptiveLuminancePass.enabled=i===on.REINHARD2_ADAPTIVE,this.setChanged()}getMode(){return this.mode}setMode(i){this.mode=i}get whitePoint(){return this.uniforms.get("whitePoint").value}set whitePoint(i){this.uniforms.get("whitePoint").value=i}get middleGrey(){return this.uniforms.get("middleGrey").value}set middleGrey(i){this.uniforms.get("middleGrey").value=i}get averageLuminance(){return this.uniforms.get("averageLuminance").value}set averageLuminance(i){this.uniforms.get("averageLuminance").value=i}get adaptiveLuminanceMaterial(){return this.adaptiveLuminancePass.fullscreenMaterial}getAdaptiveLuminanceMaterial(){return this.adaptiveLuminanceMaterial}get resolution(){return this.luminancePass.resolution.width}set resolution(i){let e=Math.max(0,Math.ceil(Math.log2(i))),t=Math.pow(2,e);this.luminancePass.resolution.setPreferredSize(t,t),this.adaptiveLuminanceMaterial.mipLevel1x1=e}getResolution(){return this.resolution}setResolution(i){this.resolution=i}get adaptive(){return this.mode===on.REINHARD2_ADAPTIVE}set adaptive(i){this.mode=i?on.REINHARD2_ADAPTIVE:on.REINHARD2}get adaptationRate(){return this.adaptiveLuminanceMaterial.adaptationRate}set adaptationRate(i){this.adaptiveLuminanceMaterial.adaptationRate=i}get distinction(){return console.warn(this.name,"distinction was removed."),1}set distinction(i){console.warn(this.name,"distinction was removed.")}update(i,e,t){this.adaptiveLuminancePass.enabled&&(this.luminancePass.render(i,e),this.adaptiveLuminancePass.render(i,null,null,t))}initialize(i,e,t){this.adaptiveLuminancePass.initialize(i,e,t)}},HT=`uniform float offset;uniform float darkness;void mainImage(const in vec4 inputColor,const in vec2 uv,out vec4 outputColor){const vec2 center=vec2(0.5);vec3 color=inputColor.rgb;
#if VIGNETTE_TECHNIQUE == 0
float d=distance(uv,center);color*=smoothstep(0.8,offset*0.799,d*(darkness+offset));
#else
vec2 coord=(uv-center)*vec2(offset);color=mix(color,vec3(1.0-darkness),dot(coord,coord));
#endif
outputColor=vec4(color,inputColor.a);}`,Qd=class extends So{constructor({blendFunction:i,eskil:e=!1,technique:t=e?Ol.ESKIL:Ol.DEFAULT,offset:n=.5,darkness:s=.5}={}){super("VignetteEffect",HT,{blendFunction:i,defines:new Map([["VIGNETTE_TECHNIQUE",t.toFixed(0)]]),uniforms:new Map([["offset",new et(n)],["darkness",new et(s)]])})}get technique(){return Number(this.defines.get("VIGNETTE_TECHNIQUE"))}set technique(i){this.technique!==i&&(this.defines.set("VIGNETTE_TECHNIQUE",i.toFixed(0)),this.setChanged())}get eskil(){return this.technique===Ol.ESKIL}set eskil(i){this.technique=i?Ol.ESKIL:Ol.DEFAULT}getTechnique(){return this.technique}setTechnique(i){this.technique=i}get offset(){return this.uniforms.get("offset").value}set offset(i){this.uniforms.get("offset").value=i}getOffset(){return this.offset}setOffset(i){this.offset=i}get darkness(){return this.uniforms.get("darkness").value}set darkness(i){this.uniforms.get("darkness").value=i}getDarkness(){return this.darkness}setDarkness(i){this.darkness=i}};var VT=`#include <common>
#include <packing>
#include <dithering_pars_fragment>
#define packFloatToRGBA(v) packDepthToRGBA(v)
#define unpackRGBAToFloat(v) unpackRGBAToDepth(v)
#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D inputBuffer;
#else
uniform lowp sampler2D inputBuffer;
#endif
#if DEPTH_PACKING == 3201
uniform lowp sampler2D depthBuffer;
#elif defined(GL_FRAGMENT_PRECISION_HIGH)
uniform highp sampler2D depthBuffer;
#else
uniform mediump sampler2D depthBuffer;
#endif
uniform vec2 resolution;uniform vec2 texelSize;uniform float cameraNear;uniform float cameraFar;uniform float aspect;uniform float time;varying vec2 vUv;vec4 sRGBToLinear(const in vec4 value){return vec4(mix(pow(value.rgb*0.9478672986+vec3(0.0521327014),vec3(2.4)),value.rgb*0.0773993808,vec3(lessThanEqual(value.rgb,vec3(0.04045)))),value.a);}float readDepth(const in vec2 uv){
#if DEPTH_PACKING == 3201
float depth=unpackRGBAToDepth(texture2D(depthBuffer,uv));
#else
float depth=texture2D(depthBuffer,uv).r;
#endif
#if defined(USE_LOGARITHMIC_DEPTH_BUFFER) || defined(LOG_DEPTH)
float d=pow(2.0,depth*log2(cameraFar+1.0))-1.0;float a=cameraFar/(cameraFar-cameraNear);float b=cameraFar*cameraNear/(cameraNear-cameraFar);depth=a+b/d;
#elif defined(USE_REVERSED_DEPTH_BUFFER)
depth=1.0-depth;
#endif
return depth;}float getViewZ(const in float depth){
#ifdef PERSPECTIVE_CAMERA
return perspectiveDepthToViewZ(depth,cameraNear,cameraFar);
#else
return orthographicDepthToViewZ(depth,cameraNear,cameraFar);
#endif
}vec3 RGBToHCV(const in vec3 RGB){vec4 P=mix(vec4(RGB.bg,-1.0,2.0/3.0),vec4(RGB.gb,0.0,-1.0/3.0),step(RGB.b,RGB.g));vec4 Q=mix(vec4(P.xyw,RGB.r),vec4(RGB.r,P.yzx),step(P.x,RGB.r));float C=Q.x-min(Q.w,Q.y);float H=abs((Q.w-Q.y)/(6.0*C+EPSILON)+Q.z);return vec3(H,C,Q.x);}vec3 RGBToHSL(const in vec3 RGB){vec3 HCV=RGBToHCV(RGB);float L=HCV.z-HCV.y*0.5;float S=HCV.y/(1.0-abs(L*2.0-1.0)+EPSILON);return vec3(HCV.x,S,L);}vec3 HueToRGB(const in float H){float R=abs(H*6.0-3.0)-1.0;float G=2.0-abs(H*6.0-2.0);float B=2.0-abs(H*6.0-4.0);return clamp(vec3(R,G,B),0.0,1.0);}vec3 HSLToRGB(const in vec3 HSL){vec3 RGB=HueToRGB(HSL.x);float C=(1.0-abs(2.0*HSL.z-1.0))*HSL.y;return(RGB-0.5)*C+HSL.z;}FRAGMENT_HEAD void main(){FRAGMENT_MAIN_UV vec4 color0=texture2D(inputBuffer,UV);vec4 color1=vec4(0.0);FRAGMENT_MAIN_IMAGE color0.a=clamp(color0.a,0.0,1.0);gl_FragColor=color0;
#ifdef ENCODE_OUTPUT
#include <colorspace_fragment>
#endif
#include <dithering_fragment>
}`,WT="uniform vec2 resolution;uniform vec2 texelSize;uniform float cameraNear;uniform float cameraFar;uniform float aspect;uniform float time;varying vec2 vUv;VERTEX_HEAD void main(){vUv=position.xy*0.5+0.5;VERTEX_MAIN_SUPPORT gl_Position=vec4(position.xy,1.0,1.0);}",XT=class extends ht{constructor(i,e,t,n,s=!1){super({name:"EffectMaterial",defines:{THREE_REVISION:"187".replace(/\D+/g,""),DEPTH_PACKING:"0",ENCODE_OUTPUT:"1"},uniforms:{inputBuffer:new et(null),depthBuffer:new et(null),resolution:new et(new ae),texelSize:new et(new ae),cameraNear:new et(.3),cameraFar:new et(1e3),aspect:new et(1),time:new et(0)},blending:gi,toneMapped:!1,depthWrite:!1,depthTest:!1,dithering:s}),i&&this.setShaderParts(i),e&&this.setDefines(e),t&&this.setUniforms(t),this.copyCameraSettings(n)}set inputBuffer(i){this.uniforms.inputBuffer.value=i}setInputBuffer(i){this.uniforms.inputBuffer.value=i}get depthBuffer(){return this.uniforms.depthBuffer.value}set depthBuffer(i){this.uniforms.depthBuffer.value=i}get depthPacking(){return Number(this.defines.DEPTH_PACKING)}set depthPacking(i){this.defines.DEPTH_PACKING=i.toFixed(0),this.needsUpdate=!0}setDepthBuffer(i,e=Is){this.depthBuffer=i,this.depthPacking=e}setShaderData(i){this.setShaderParts(i.shaderParts),this.setDefines(i.defines),this.setUniforms(i.uniforms),this.setExtensions(i.extensions)}setShaderParts(i){return this.fragmentShader=VT.replace(kt.FRAGMENT_HEAD,i.get(kt.FRAGMENT_HEAD)||"").replace(kt.FRAGMENT_MAIN_UV,i.get(kt.FRAGMENT_MAIN_UV)||"").replace(kt.FRAGMENT_MAIN_IMAGE,i.get(kt.FRAGMENT_MAIN_IMAGE)||""),this.vertexShader=WT.replace(kt.VERTEX_HEAD,i.get(kt.VERTEX_HEAD)||"").replace(kt.VERTEX_MAIN_SUPPORT,i.get(kt.VERTEX_MAIN_SUPPORT)||""),this.needsUpdate=!0,this}setDefines(i){for(let e of i.entries())this.defines[e[0]]=e[1];return this.needsUpdate=!0,this}setUniforms(i){for(let e of i.entries())this.uniforms[e[0]]=e[1];return this}setExtensions(i){this.extensions={};for(let e of i)this.extensions[e]=!0;return this}get encodeOutput(){return this.defines.ENCODE_OUTPUT!==void 0}set encodeOutput(i){this.encodeOutput!==i&&(i?this.defines.ENCODE_OUTPUT="1":delete this.defines.ENCODE_OUTPUT,this.needsUpdate=!0)}isOutputEncodingEnabled(i){return this.encodeOutput}setOutputEncodingEnabled(i){this.encodeOutput=i}get time(){return this.uniforms.time.value}set time(i){this.uniforms.time.value=i}setDeltaTime(i){this.uniforms.time.value+=i}adoptCameraSettings(i){this.copyCameraSettings(i)}copyCameraSettings(i){i&&(this.uniforms.cameraNear.value=i.near,this.uniforms.cameraFar.value=i.far,i instanceof mi?this.defines.PERSPECTIVE_CAMERA="1":delete this.defines.PERSPECTIVE_CAMERA,this.needsUpdate=!0)}setSize(i,e){let t=this.uniforms;t.resolution.value.set(i,e),t.texelSize.value.set(1/i,1/e),t.aspect.value=i/e}static get Section(){return kt}};var PR=Number("187".replace(/\D+/g,"")),fa=255/256,IR=new Float32Array([fa/256**3,fa/256**2,fa/256,fa]),LR=new Float32Array([fa,fa/256,fa/256**2,1/256**3]);function z0(i,e,t){for(let n of e){let s="$1"+i+n.charAt(0).toUpperCase()+n.slice(1),r=new RegExp("([^\\.])(\\b"+n+"\\b)","g");for(let a of t.entries())a[1]!==null&&t.set(a[0],a[1].replace(r,s))}}function qT(i,e,t){let n=e.getFragmentShader(),s=e.getVertexShader(),r=n!==void 0&&/mainImage/.test(n),a=n!==void 0&&/mainUv/.test(n);if(t.attributes|=e.getAttributes(),n===void 0)throw new Error(`Missing fragment shader (${e.name})`);if(a&&(t.attributes&Ns.CONVOLUTION)!==0)throw new Error(`Effects that transform UVs are incompatible with convolution effects (${e.name})`);if(!r&&!a)throw new Error(`Could not find mainImage or mainUv function (${e.name})`);{let o=/\w+\s+(\w+)\([\w\s,]*\)\s*{/g,l=t.shaderParts,c=l.get(kt.FRAGMENT_HEAD)||"",u=l.get(kt.FRAGMENT_MAIN_UV)||"",h=l.get(kt.FRAGMENT_MAIN_IMAGE)||"",f=l.get(kt.VERTEX_HEAD)||"",d=l.get(kt.VERTEX_MAIN_SUPPORT)||"",m=new Set,b=new Set;if(a&&(u+=`	${i}MainUv(UV);
`,t.uvTransformation=!0),s!==null&&/mainSupport/.test(s)){let x=/mainSupport *\([\w\s]*?uv\s*?\)/.test(s);d+=`	${i}MainSupport(`,d+=x?`vUv);
`:`);
`;for(let S of s.matchAll(/(?:varying\s+\w+\s+([\S\s]*?);)/g))for(let y of S[1].split(/\s*,\s*/))t.varyings.add(y),m.add(y),b.add(y);for(let S of s.matchAll(o))b.add(S[1])}for(let x of n.matchAll(o))b.add(x[1]);for(let x of e.defines.keys())b.add(x.replace(/\([\w\s,]*\)/g,""));for(let x of e.uniforms.keys())b.add(x);b.delete("while"),b.delete("for"),b.delete("if"),e.uniforms.forEach((x,S)=>t.uniforms.set(i+S.charAt(0).toUpperCase()+S.slice(1),x)),e.defines.forEach((x,S)=>t.defines.set(i+S.charAt(0).toUpperCase()+S.slice(1),x));let g=new Map([["fragment",n],["vertex",s]]);z0(i,b,t.defines),z0(i,b,g),n=g.get("fragment"),s=g.get("vertex");let p=e.blendMode;if(t.blendModes.set(p.blendFunction,p),r){e.inputColorSpace!==null&&e.inputColorSpace!==t.colorSpace&&(h+=e.inputColorSpace===dt?`color0 = sRGBTransferOETF(color0);
	`:`color0 = sRGBToLinear(color0);
	`),e.outputColorSpace!==dn?t.colorSpace=e.outputColorSpace:e.inputColorSpace!==null&&(t.colorSpace=e.inputColorSpace);let x=/MainImage *\([\w\s,]*?depth[\w\s,]*?\)/;h+=`${i}MainImage(color0, UV, `,(t.attributes&Ns.DEPTH)!==0&&x.test(n)&&(h+="depth, ",t.readDepth=!0),h+=`color1);
	`;let S=i+"BlendOpacity";t.uniforms.set(S,p.opacity),h+=`color0 = blend${p.blendFunction}(color0, color1, ${S});

	`,c+=`uniform float ${S};

`}if(c+=n+`
`,s!==null&&(f+=s+`
`),l.set(kt.FRAGMENT_HEAD,c),l.set(kt.FRAGMENT_MAIN_UV,u),l.set(kt.FRAGMENT_MAIN_IMAGE,h),l.set(kt.VERTEX_HEAD,f),l.set(kt.VERTEX_MAIN_SUPPORT,d),e.extensions!==null)for(let x of e.extensions)t.extensions.add(x)}}var jd=class extends qi{constructor(i,...e){super("EffectPass"),this.fullscreenMaterial=new XT(null,null,null,i),this.listener=t=>this.handleEvent(t),this.effects=[],this.setEffects(e),this.skipRendering=!1,this.minTime=1,this.maxTime=Number.POSITIVE_INFINITY,this.timeScale=1}set mainScene(i){for(let e of this.effects)e.mainScene=i}set mainCamera(i){this.fullscreenMaterial.copyCameraSettings(i);for(let e of this.effects)e.mainCamera=i}get encodeOutput(){return this.fullscreenMaterial.encodeOutput}set encodeOutput(i){this.fullscreenMaterial.encodeOutput=i}get dithering(){return this.fullscreenMaterial.dithering}set dithering(i){let e=this.fullscreenMaterial;e.dithering=i,e.needsUpdate=!0}setEffects(i){for(let e of this.effects)e.removeEventListener("change",this.listener);this.effects=i.sort((e,t)=>t.attributes-e.attributes);for(let e of this.effects)e.addEventListener("change",this.listener)}updateMaterial(){let i=new HA,e=0;for(let a of this.effects)if(a.blendMode.blendFunction===Dt.DST)i.attributes|=a.getAttributes()&Ns.DEPTH;else{if((i.attributes&a.getAttributes()&Ns.CONVOLUTION)!==0)throw new Error(`Convolution effects cannot be merged (${a.name})`);qT("e"+e++,a,i)}let t=i.shaderParts.get(kt.FRAGMENT_HEAD),n=i.shaderParts.get(kt.FRAGMENT_MAIN_IMAGE),s=i.shaderParts.get(kt.FRAGMENT_MAIN_UV),r=/\bblend\b/g;for(let a of i.blendModes.values())t+=a.getShaderCode().replace(r,`blend${a.blendFunction}`)+`
`;(i.attributes&Ns.DEPTH)!==0?(i.readDepth&&(n=`float depth = readDepth(UV);

	`+n),this.needsDepthTexture=this.getDepthTexture()===null):this.needsDepthTexture=!1,i.colorSpace===dt&&(n+=`color0 = sRGBToLinear(color0);
	`),i.uvTransformation?(s=`vec2 transformedUv = vUv;
`+s,i.defines.set("UV","transformedUv")):i.defines.set("UV","vUv"),i.shaderParts.set(kt.FRAGMENT_HEAD,t),i.shaderParts.set(kt.FRAGMENT_MAIN_IMAGE,n),i.shaderParts.set(kt.FRAGMENT_MAIN_UV,s);for(let[a,o]of i.shaderParts)o!==null&&i.shaderParts.set(a,o.trim().replace(/^#/,`
#`));this.skipRendering=e===0,this.needsSwap=!this.skipRendering,this.fullscreenMaterial.setShaderData(i)}recompile(){this.updateMaterial()}getDepthTexture(){return this.fullscreenMaterial.depthBuffer}setDepthTexture(i,e=Is){this.fullscreenMaterial.depthBuffer=i,this.fullscreenMaterial.depthPacking=e;for(let t of this.effects)t.setDepthTexture(i,e)}render(i,e,t,n,s){for(let r of this.effects)r.update(i,e,n);if(!this.skipRendering||this.renderToScreen){let r=this.fullscreenMaterial;r.inputBuffer=e.texture,r.time+=n*this.timeScale,i.setRenderTarget(this.renderToScreen?null:t),i.render(this.scene,this.camera)}}setSize(i,e){this.fullscreenMaterial.setSize(i,e);for(let t of this.effects)t.setSize(i,e)}initialize(i,e,t){this.renderer=i;for(let n of this.effects)n.initialize(i,e,t);this.updateMaterial(),t!==void 0&&t!==Qt&&(this.fullscreenMaterial.defines.FRAMEBUFFER_PRECISION_HIGH="1")}dispose(){super.dispose();for(let i of this.effects)i.removeEventListener("change",this.listener),i.dispose()}handleEvent(i){i.type==="change"&&this.recompile()}};var UR=[new Float32Array(3),new Float32Array(3)],BR=[new Float32Array(3),new Float32Array(3),new Float32Array(3),new Float32Array(3)],NR=[[new Float32Array([0,0,0]),new Float32Array([1,0,0]),new Float32Array([1,1,0]),new Float32Array([1,1,1])],[new Float32Array([0,0,0]),new Float32Array([1,0,0]),new Float32Array([1,0,1]),new Float32Array([1,1,1])],[new Float32Array([0,0,0]),new Float32Array([0,0,1]),new Float32Array([1,0,1]),new Float32Array([1,1,1])],[new Float32Array([0,0,0]),new Float32Array([0,1,0]),new Float32Array([1,1,0]),new Float32Array([1,1,1])],[new Float32Array([0,0,0]),new Float32Array([0,1,0]),new Float32Array([0,1,1]),new Float32Array([1,1,1])],[new Float32Array([0,0,0]),new Float32Array([0,0,1]),new Float32Array([0,1,1]),new Float32Array([1,1,1])]];var OR=[new Float32Array(2),new Float32Array(2)];var kR=new Float32Array([0,-.25,.25,-.125,.125,-.375,.375]),zR=[new Float32Array([0,0]),new Float32Array([.25,-.25]),new Float32Array([-.25,.25]),new Float32Array([.125,-.125]),new Float32Array([-.125,.125])],GR=[new Uint8Array([0,0]),new Uint8Array([3,0]),new Uint8Array([0,3]),new Uint8Array([3,3]),new Uint8Array([1,0]),new Uint8Array([4,0]),new Uint8Array([1,3]),new Uint8Array([4,3]),new Uint8Array([0,1]),new Uint8Array([3,1]),new Uint8Array([0,4]),new Uint8Array([3,4]),new Uint8Array([1,1]),new Uint8Array([4,1]),new Uint8Array([1,4]),new Uint8Array([4,4])],HR=[new Uint8Array([0,0]),new Uint8Array([1,0]),new Uint8Array([0,2]),new Uint8Array([1,2]),new Uint8Array([2,0]),new Uint8Array([3,0]),new Uint8Array([2,2]),new Uint8Array([3,2]),new Uint8Array([0,1]),new Uint8Array([1,1]),new Uint8Array([0,3]),new Uint8Array([1,3]),new Uint8Array([2,1]),new Uint8Array([3,1]),new Uint8Array([2,3]),new Uint8Array([3,3])];var VR=new Map([[an(0,0,0,0),new Float32Array([0,0,0,0])],[an(0,0,0,1),new Float32Array([0,0,0,1])],[an(0,0,1,0),new Float32Array([0,0,1,0])],[an(0,0,1,1),new Float32Array([0,0,1,1])],[an(0,1,0,0),new Float32Array([0,1,0,0])],[an(0,1,0,1),new Float32Array([0,1,0,1])],[an(0,1,1,0),new Float32Array([0,1,1,0])],[an(0,1,1,1),new Float32Array([0,1,1,1])],[an(1,0,0,0),new Float32Array([1,0,0,0])],[an(1,0,0,1),new Float32Array([1,0,0,1])],[an(1,0,1,0),new Float32Array([1,0,1,0])],[an(1,0,1,1),new Float32Array([1,0,1,1])],[an(1,1,0,0),new Float32Array([1,1,0,0])],[an(1,1,0,1),new Float32Array([1,1,0,1])],[an(1,1,1,0),new Float32Array([1,1,1,0])],[an(1,1,1,1),new Float32Array([1,1,1,1])]]);function zd(i,e,t){return i+(e-i)*t}function an(i,e,t,n){let s=zd(i,e,.75),r=zd(t,n,1-.25);return zd(s,r,1-.125)}function Oi(i){return i&&i.__esModule?i.default:i}var Zd=class extends Tt{boundingSphere=new nn;constructor(){super(),this.setAttribute("position",new At(new Float32Array([-1,-1,3,-1,-1,3]),2)),this.setAttribute("uv",new At(new Float32Array([0,0,2,0,0,2]),2))}computeBoundingSphere(){}},YT=new Zd,QT=new us,Os=class{constructor(e){this._mesh=new Rt(YT,e),this._mesh.frustumCulled=!1}render(e){e.render(this._mesh,QT)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}dispose(){this._mesh.material.dispose(),this._mesh.geometry.dispose()}},Mo=6,jT=4,KT={uniforms:{sceneDepth:{value:null},levels:{value:[]},baseSize:{value:new ae}},depthWrite:!1,depthTest:!1,vertexShader:`
    void main() {
        gl_Position = vec4(position, 1.0);
    }`,fragmentShader:`
    #define DEPTH_MIP_LEVELS ${Mo}
    uniform highp sampler2D sceneDepth;
    uniform vec4 levels[DEPTH_MIP_LEVELS];
    uniform vec2 baseSize;
    void main() {
        ivec2 atlasTexel = ivec2(gl_FragCoord.xy);
        float depth = 0.0;
        for (int level = DEPTH_MIP_LEVELS - 1; level >= 0; level--) {
            ivec2 texel = atlasTexel - ivec2(levels[level].xy);
            if (any(lessThan(texel, ivec2(0))) || any(greaterThanEqual(texel, ivec2(levels[level].zw)))) {
                continue;
            }
            // Level k + 1 texel (x, y) keeps level k texel (2x + (y & 1 ^ 1), 2y + (x & 1 ^ 1)).
            for (int below = level - 1; below >= -1; below--) {
                ivec2 belowSize = below < 0 ? ivec2(baseSize) : ivec2(levels[max(below, 0)].zw);
                texel = min(2 * texel + ivec2((texel.y & 1) ^ 1, (texel.x & 1) ^ 1), belowSize - 1);
            }
            depth = texelFetch(sceneDepth, texel, 0).x;
            break;
        }
        gl_FragColor = vec4(depth, 0.0, 0.0, 1.0);
    }`},Jd=class{constructor(){this.levels=Array.from({length:Mo},()=>new Ut),this.baseSize=new ae,this.target=null,this.quad=new Os(new ht(KT))}resize(e,t){if(e=Math.max(1,Math.floor(e)),t=Math.max(1,Math.floor(t)),this.target&&this.baseSize.x===e&&this.baseSize.y===t)return;this.baseSize.set(e,t);let n=e,s=t,r=0;for(let l=0;l<Mo;l++)n=Math.max(1,n>>1),s=Math.max(1,s>>1),l===0?this.levels[l].set(0,0,n,s):(this.levels[l].set(r,this.levels[0].w,n,s),r+=n);let a=Math.max(this.levels[0].z,r),o=this.levels[0].w+(Mo>1?this.levels[1].w:0);this.target?.dispose(),this.target=new mt(a,o,{type:Ni,format:ca,minFilter:Lt,magFilter:Lt,depthBuffer:!1,generateMipmaps:!1})}update(e,t,n,s){this.resize(n,s);let r=this.quad.material.uniforms;r.sceneDepth.value=t,r.levels.value=this.levels,r.baseSize.value=this.baseSize,e.setRenderTarget(this.target),this.quad.render(e)}releaseTarget(){this.target?.dispose(),this.target=null}dispose(){this.releaseTarget(),this.quad.dispose()}},ZT={uniforms:{sceneDiffuse:{value:null},sceneDepth:{value:null},sceneNormal:{value:null},projMat:{value:new Ve},viewMat:{value:new Ve},projViewMat:{value:new Ve},projectionMatrixInv:{value:new Ve},viewMatrixInv:{value:new Ve},cameraPos:{value:new O},resolution:{value:new ae},biasAdjustment:{value:new ae},time:{value:0},samples:{value:[]},bluenoise:{value:null},distanceFalloff:{value:1},radius:{value:5},near:{value:.1},far:{value:1e3},ortho:{value:!1},screenSpaceRadius:{value:!1},frame:{value:0},depthMipAtlas:{value:null},depthMipLevels:{value:[]}},depthWrite:!1,depthTest:!1,vertexShader:`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position, 1);
}`,fragmentShader:`
    #define SAMPLES 16
    #define FSAMPLES 16.0
uniform sampler2D sceneDiffuse;
uniform highp sampler2D sceneNormal;
uniform highp sampler2D sceneDepth;
uniform mat4 projectionMatrixInv;
uniform mat4 viewMatrixInv;
uniform mat4 projMat;
uniform mat4 viewMat;
uniform mat4 projViewMat;
uniform vec3 cameraPos;
uniform vec2 resolution;
uniform vec2 biasAdjustment;
uniform float time;
uniform vec3[SAMPLES] samples;
uniform float radius;
uniform float distanceFalloff;
uniform float near;
uniform float far;
uniform float frame;
uniform bool ortho;
uniform bool screenSpaceRadius;
uniform sampler2D bluenoise;
#ifdef DEPTH_MIP
uniform highp sampler2D depthMipAtlas;
uniform vec4 depthMipLevels[${Mo}];
#endif
    varying vec2 vUv;
    highp float linearize_depth(highp float d, highp float zNear,highp float zFar)
    {
        return (zFar * zNear) / (zFar - d * (zFar - zNear));
    }
    highp float linearize_depth_ortho(highp float d, highp float nearZ, highp float farZ) {
      return nearZ + (farZ - nearZ) * d;
    }
    highp float linearize_depth_log(highp float d, highp float nearZ,highp float farZ) {
      float depth = pow(2.0, d * log2(farZ + 1.0)) - 1.0;
      float a = farZ / (farZ - nearZ);
      float b = farZ * nearZ / (nearZ - farZ);
      float linDepth = a + b / depth;
      /*return ortho ? linearize_depth_ortho(
        linDepth,
        nearZ,
        farZ
      ) :linearize_depth(linDepth, nearZ, farZ);*/
       #ifdef ORTHO

       return linearize_depth_ortho(d, nearZ, farZ);

        #else
        return linearize_depth(linDepth, nearZ, farZ);
        #endif
    }

    vec3 getWorldPosLog(vec3 posS) {
      vec2 uv = posS.xy;
      float z = posS.z;
      float nearZ =near;
      float farZ = far;
      float depth = pow(2.0, z * log2(farZ + 1.0)) - 1.0;
      float a = farZ / (farZ - nearZ);
      float b = farZ * nearZ / (nearZ - farZ);
      float linDepth = a + b / depth;
      vec4 clipVec = vec4(uv, linDepth, 1.0) * 2.0 - 1.0;
      vec4 wpos = projectionMatrixInv * clipVec;
      return wpos.xyz / wpos.w;
    }
    float depthToClipZ(float depth) {
      #ifdef REVERSEDEPTH
        return depth;
      #else
        return depth * 2.0 - 1.0;
      #endif
    }
    bool isBackgroundDepth(float depth) {
      #ifdef REVERSEDEPTH
        return depth == 0.0;
      #else
        return depth == 1.0;
      #endif
    }
    vec3 getWorldPos(float depth, vec2 coord) {
      #ifdef LOGDEPTH
        #ifndef ORTHO
          return getWorldPosLog(vec3(coord, depth));
        #endif
      #endif
      #ifdef ORTHO
        float z = depthToClipZ(depth);
        vec4 clipSpacePosition = vec4(coord * 2. - 1., z, 1.);
        vec4 viewSpacePosition = projectionMatrixInv * clipSpacePosition;
        viewSpacePosition.xyz /= viewSpacePosition.w;
        return viewSpacePosition.xyz;
      #else
        vec2 ndc = coord * 2. - 1.;
        float ndcZ = depthToClipZ(depth);
        mat4 Q = projectionMatrixInv;
        vec3 view = vec3(Q[0][0] * ndc.x + Q[3][0], Q[1][1] * ndc.y + Q[3][1], Q[3][2]);
        float invW = 1. / (Q[2][3] * ndcZ + Q[3][3]);
        return view * invW;
      #endif
  }

  vec3 computeNormal(vec3 worldPos, vec2 vUv) {
    ivec2 p = ivec2(vUv * resolution);
    float c0 = texelFetch(sceneDepth, p, 0).x;
    float l2 = texelFetch(sceneDepth, p - ivec2(2, 0), 0).x;
    float l1 = texelFetch(sceneDepth, p - ivec2(1, 0), 0).x;
    float r1 = texelFetch(sceneDepth, p + ivec2(1, 0), 0).x;
    float r2 = texelFetch(sceneDepth, p + ivec2(2, 0), 0).x;
    float b2 = texelFetch(sceneDepth, p - ivec2(0, 2), 0).x;
    float b1 = texelFetch(sceneDepth, p - ivec2(0, 1), 0).x;
    float t1 = texelFetch(sceneDepth, p + ivec2(0, 1), 0).x;
    float t2 = texelFetch(sceneDepth, p + ivec2(0, 2), 0).x;

    float dl = abs((2.0 * l1 - l2) - c0);
    float dr = abs((2.0 * r1 - r2) - c0);
    float db = abs((2.0 * b1 - b2) - c0);
    float dt = abs((2.0 * t1 - t2) - c0);

    vec3 ce = getWorldPos(c0, vUv).xyz;

    vec3 dpdx = (dl < dr) ? ce - getWorldPos(l1, (vUv - vec2(1.0 / resolution.x, 0.0))).xyz
                          : -ce + getWorldPos(r1, (vUv + vec2(1.0 / resolution.x, 0.0))).xyz;
    vec3 dpdy = (db < dt) ? ce - getWorldPos(b1, (vUv - vec2(0.0, 1.0 / resolution.y))).xyz
                          : -ce + getWorldPos(t1, (vUv + vec2(0.0, 1.0 / resolution.y))).xyz;

    return normalize(cross(dpdx, dpdy));
}

mat3 makeRotationZ(float theta) {
	float c = cos(theta);
	float s = sin(theta);
	return mat3(c, - s, 0,
			s,  c, 0,
			0,  0, 1);
  }

void main() {
      vec4 diffuse = texture2D(sceneDiffuse, vUv);
      float depth = texture2D(sceneDepth, vUv).x;
      if (isBackgroundDepth(depth)) {
        gl_FragColor = vec4(vec3(1.0), 1.0);
        return;
      }
      vec3 worldPos = getWorldPos(depth, vUv);
      #ifdef HALFRES
        vec3 normal = texture2D(sceneNormal, vUv).rgb;
      #else
        vec3 normal = computeNormal(worldPos, vUv);
      #endif
      vec4 noise = texture2D(bluenoise, gl_FragCoord.xy / 128.0);
      vec2 harmoniousNumbers = vec2(
        1.618033988749895,
        1.324717957244746
      );
      noise.rg += harmoniousNumbers * frame;
      noise.rg = fract(noise.rg);
        vec3 helperVec = vec3(0.0, 1.0, 0.0);
        if (dot(helperVec, normal) > 0.99) {
          helperVec = vec3(1.0, 0.0, 0.0);
        }
        vec3 tangent = normalize(cross(helperVec, normal));
        vec3 bitangent = cross(normal, tangent);
        mediump mat3 tbn = mat3(tangent, bitangent, normal) *  makeRotationZ( noise.r * 3.1415962 * 2.0) ;

      mediump float occluded = 0.0;
      mediump float totalWeight = 0.0;
      float radiusToUse = screenSpaceRadius ? distance(
        worldPos,
        getWorldPos(depth, vUv +
          vec2(radius, 0.0) / resolution)
      ) : radius;
      float distanceFalloffToUse =screenSpaceRadius ?
          radiusToUse * distanceFalloff
      : radiusToUse * distanceFalloff * 0.2;
      float bias = (min(
        0.1,
        distanceFalloffToUse * 0.1
      ) / near) * fwidth(length(worldPos)) / radiusToUse;
      bias = biasAdjustment.x + biasAdjustment.y * bias;
      mediump float offsetMove = noise.g;
      mediump float offsetMoveInv = 1.0 / FSAMPLES;
      float farTimesNear = far * near;
      float farMinusNear = far - near;
      
      for(int i = 0; i < SAMPLES; i++) {
        mediump vec3 sampleDirection = tbn * samples[i];

        float moveAmt = fract(offsetMove);
        offsetMove += offsetMoveInv;
        vec3 samplePos = worldPos + radiusToUse * moveAmt * sampleDirection;
        vec4 offset = projMat * vec4(samplePos, 1.0);
        offset.xyz /= offset.w;
        offset.xy = offset.xy * 0.5 + 0.5;
        #ifndef REVERSEDEPTH
        offset.z = offset.z * 0.5 + 0.5;
        #endif
        
        // Every sample reads depth (clamped on screen) and off-screen ones are dropped with a
        // select, not a branch, so the compiler can issue all depth reads up front.
        bool insideScreen = all(greaterThan(offset.xyz * (1.0 - offset.xyz), vec3(0.0)));
        {
          vec2 sampleUv = clamp(offset.xy, 0.0, 1.0);
          #ifdef DEPTH_MIP
          // Far samples read a coarser depth level (see DepthMipAtlas.js) to stay in cache.
          vec2 screenDelta = (offset.xy - vUv) * resolution;
          int mipLevel = int(clamp(
            floor(0.5 * log2(max(dot(screenDelta, screenDelta), 1.0))) - ${jT}.0,
            0.0,
            ${Mo}.0
          ));
          float sampleDepth;
          if (mipLevel == 0) {
            sampleDepth = textureLod(sceneDepth, sampleUv, 0.0).x;
          } else {
            vec4 level = depthMipLevels[mipLevel - 1];
            ivec2 texel = min(ivec2(sampleUv * level.zw), ivec2(level.zw) - 1);
            sampleDepth = texelFetch(depthMipAtlas, ivec2(level.xy) + texel, 0).x;
          }
          #else
          float sampleDepth = textureLod(sceneDepth, sampleUv, 0.0).x;
          #endif

          /*#ifdef LOGDEPTH
          float distSample = linearize_depth_log(sampleDepth, near, far);
      #else
          #ifdef ORTHO
              float distSample = near + farMinusNear * sampleDepth;
          #else
              float distSample = (farTimesNear) / (far - sampleDepth * farMinusNear);
          #endif
      #endif*/
      #ifdef REVERSEDEPTH
          float distSample = -getWorldPos(sampleDepth, offset.xy).z;
      #else
        #ifdef ORTHO
          float distSample = near + sampleDepth * farMinusNear;
        #else
          #ifdef LOGDEPTH
              float distSample = linearize_depth_log(sampleDepth, near, far);
          #else
              float distSample = (farTimesNear) / (far - sampleDepth * farMinusNear);
          #endif
        #endif
      #endif
      
      #ifdef REVERSEDEPTH
          float distWorld = -samplePos.z;
      #else
        #ifdef ORTHO
          float distWorld = near + offset.z * farMinusNear;
        #else
          float distWorld = (farTimesNear) / (far - offset.z * farMinusNear);
        #endif
      #endif
          
          mediump float rangeCheck = smoothstep(0.0, 1.0, distanceFalloffToUse / (abs(distSample - distWorld)));
          vec2 diff = gl_FragCoord.xy - floor(offset.xy * resolution);
          occluded += insideScreen ? rangeCheck * float(distSample != distWorld) * float(sampleDepth != depth) * step(distSample + bias, distWorld) * step(
            1.0,
            dot(diff, diff)
          ) : 0.0;
          
          totalWeight += insideScreen ? 1.0 : 0.0;
        }
      }
      float occ = clamp(1.0 - occluded / (totalWeight == 0.0 ? 1.0 : totalWeight), 0.0, 1.0);
      gl_FragColor = vec4(occ, 0.5 + 0.5 * normal);
}`},JT={uniforms:{sceneDiffuse:{value:null},sceneDepth:{value:null},tDiffuse:{value:null},transparencyDWFalse:{value:null},transparencyDWTrue:{value:null},transparencyDWTrueDepth:{value:null},transparencyAware:{value:!1},projMat:{value:new Ve},viewMat:{value:new Ve},projectionMatrixInv:{value:new Ve},resolution:{value:new ae},color:{value:new O(0,0,0)},blueNoise:{value:null},downsampledDepth:{value:null},time:{value:0},intensity:{value:5},renderMode:{value:0},gammaCorrection:{value:!1},ortho:{value:!1},near:{value:.1},far:{value:1e3},screenSpaceRadius:{value:!1},radius:{value:0},distanceFalloff:{value:1},fog:{value:!1},fogExp:{value:!1},fogDensity:{value:0},fogNear:{value:1/0},fogFar:{value:1/0},colorMultiply:{value:!0},aoTones:{value:0}},depthWrite:!1,depthTest:!1,vertexShader:`
		varying vec2 vUv;
		void main() {
			vUv = uv;
			gl_Position = vec4(position, 1);
		}`,fragmentShader:`
		uniform sampler2D sceneDiffuse;
    uniform highp sampler2D sceneDepth;
    uniform highp sampler2D downsampledDepth;
    uniform highp sampler2D transparencyDWFalse;
    uniform highp sampler2D transparencyDWTrue;
    uniform highp sampler2D transparencyDWTrueDepth;
    uniform sampler2D tDiffuse;
    uniform sampler2D blueNoise;
    uniform vec2 resolution;
    uniform vec3 color;
    uniform mat4 projectionMatrixInv;
    uniform float intensity;
    uniform float renderMode;
    uniform float near;
    uniform float far;
    uniform float aoTones;
    uniform bool gammaCorrection;
    uniform bool ortho;
    uniform bool screenSpaceRadius;
    uniform bool fog;
    uniform bool fogExp;
    uniform bool colorMultiply;
    uniform bool transparencyAware;
    uniform float fogDensity;
    uniform float fogNear;
    uniform float fogFar;
    uniform float radius;
    uniform float distanceFalloff;
    varying vec2 vUv;
    highp float linearize_depth(highp float d, highp float zNear,highp float zFar)
    {
        return (zFar * zNear) / (zFar - d * (zFar - zNear));
    }
    highp float linearize_depth_ortho(highp float d, highp float nearZ, highp float farZ) {
      return nearZ + (farZ - nearZ) * d;
    }
    highp float linearize_depth_log(highp float d, highp float nearZ,highp float farZ) {
      float depth = pow(2.0, d * log2(farZ + 1.0)) - 1.0;
      float a = farZ / (farZ - nearZ);
      float b = farZ * nearZ / (nearZ - farZ);
      float linDepth = a + b / depth;
      return ortho ? linearize_depth_ortho(
        linDepth,
        nearZ,
        farZ
      ) :linearize_depth(linDepth, nearZ, farZ);
    }
    vec3 getWorldPosLog(vec3 posS) {
        vec2 uv = posS.xy;
        float z = posS.z;
        float nearZ =near;
        float farZ = far;
        float depth = pow(2.0, z * log2(farZ + 1.0)) - 1.0;
        float a = farZ / (farZ - nearZ);
        float b = farZ * nearZ / (nearZ - farZ);
        float linDepth = a + b / depth;
        vec4 clipVec = vec4(uv, linDepth, 1.0) * 2.0 - 1.0;
        vec4 wpos = projectionMatrixInv * clipVec;
        return wpos.xyz / wpos.w;
      }
      float depthToClipZ(float depth) {
        #ifdef REVERSEDEPTH
          return depth;
        #else
          return depth * 2.0 - 1.0;
        #endif
      }
      bool isBackgroundDepth(float depth) {
        #ifdef REVERSEDEPTH
          return depth == 0.0;
        #else
          return depth == 1.0;
        #endif
      }
      vec3 getWorldPos(float depth, vec2 coord) {
        #ifdef LOGDEPTH
          #ifndef ORTHO
            return getWorldPosLog(vec3(coord, depth));
          #endif
        #endif
      //  }
        #ifdef ORTHO
          float z = depthToClipZ(depth);
          vec4 clipSpacePosition = vec4(coord * 2. - 1., z, 1.);
          vec4 viewSpacePosition = projectionMatrixInv * clipSpacePosition;
          viewSpacePosition.xyz /= viewSpacePosition.w;
          return viewSpacePosition.xyz;
        #else
          vec2 ndc = coord * 2. - 1.;
          float ndcZ = depthToClipZ(depth);
          mat4 Q = projectionMatrixInv;
          vec3 view = vec3(Q[0][0] * ndc.x + Q[3][0], Q[1][1] * ndc.y + Q[3][1], Q[3][2]);
          float invW = 1. / (Q[2][3] * ndcZ + Q[3][3]);
          return view * invW;
        #endif
    }
  
    vec3 computeNormal(vec3 worldPos, vec2 vUv) {
      ivec2 p = ivec2(vUv * resolution);
      float c0 = texelFetch(sceneDepth, p, 0).x;
      float l2 = texelFetch(sceneDepth, p - ivec2(2, 0), 0).x;
      float l1 = texelFetch(sceneDepth, p - ivec2(1, 0), 0).x;
      float r1 = texelFetch(sceneDepth, p + ivec2(1, 0), 0).x;
      float r2 = texelFetch(sceneDepth, p + ivec2(2, 0), 0).x;
      float b2 = texelFetch(sceneDepth, p - ivec2(0, 2), 0).x;
      float b1 = texelFetch(sceneDepth, p - ivec2(0, 1), 0).x;
      float t1 = texelFetch(sceneDepth, p + ivec2(0, 1), 0).x;
      float t2 = texelFetch(sceneDepth, p + ivec2(0, 2), 0).x;
  
      float dl = abs((2.0 * l1 - l2) - c0);
      float dr = abs((2.0 * r1 - r2) - c0);
      float db = abs((2.0 * b1 - b2) - c0);
      float dt = abs((2.0 * t1 - t2) - c0);
  
      vec3 ce = getWorldPos(c0, vUv).xyz;
  
      vec3 dpdx = (dl < dr) ? ce - getWorldPos(l1, (vUv - vec2(1.0 / resolution.x, 0.0))).xyz
                            : -ce + getWorldPos(r1, (vUv + vec2(1.0 / resolution.x, 0.0))).xyz;
      vec3 dpdy = (db < dt) ? ce - getWorldPos(b1, (vUv - vec2(0.0, 1.0 / resolution.y))).xyz
                            : -ce + getWorldPos(t1, (vUv + vec2(0.0, 1.0 / resolution.y))).xyz;
  
      return normalize(cross(dpdx, dpdy));
  }

#ifdef NEURAL_UPSAMPLE
    __N8AO_NEURAL_UPSAMPLE__
#endif
    #include <common>
    #include <dithering_pars_fragment>
    void main() {
        //vec4 texel = texture2D(tDiffuse, vUv);//vec3(0.0);
        vec4 sceneTexel = texture2D(sceneDiffuse, vUv);
        float depth = texture2D(sceneDepth, vUv).x;
        #ifdef HALFRES 
        vec4 texel = vec4(0.0);
        if (isBackgroundDepth(depth)) {
            texel = vec4(1.0, 0.0, 0.0, 1.0);
        } else {
        vec3 worldPos = getWorldPos(depth, vUv);
        vec3 normal = computeNormal(getWorldPos(depth, vUv), vUv);
       // vec4 texel = texture2D(tDiffuse, vUv);
       // Find closest depth;
       float totalWeight = 0.0;
       float radiusToUse = screenSpaceRadius ? distance(
        worldPos,
        getWorldPos(depth, vUv +
          vec2(radius, 0.0) / resolution)
      ) : radius;
      float distanceFalloffToUse =screenSpaceRadius ?
          radiusToUse * distanceFalloff
      : distanceFalloff;
#ifdef NEURAL_UPSAMPLE
        texel = vec4(neuralUpsample(worldPos, normal), 0.0, 0.0, 1.0);
#else
        ivec2 halfSize = textureSize(tDiffuse, 0);
        ivec2 base = min(ivec2(vUv * resolution * 0.5), halfSize - 1);
        for(int x = -1; x <= 1; x++) {
            for(int y = -1; y <= 1; y++) {
                ivec2 p = clamp(base + ivec2(x, y), ivec2(0), halfSize - 1);
                // Half-res depth and normals describe the half-res pixel's center.
                vec2 pUv = (vec2(p) + 0.5) / vec2(halfSize);
                float sampleDepth = texelFetch(downsampledDepth,p, 0).x;
                vec4 sampleInfo = texelFetch(tDiffuse, p, 0);
                // The AO target keeps only the normal's x and y (its alpha is the accumulation
                // weight), so z is rebuilt facing the camera.
                vec2 normalXY = sampleInfo.gb * 2.0 - 1.0;
                vec3 normalSample = vec3(normalXY, sqrt(max(1.0 - dot(normalXY, normalXY), 0.0)));
                vec3 worldPosSample = getWorldPos(sampleDepth, pUv);
                float tangentPlaneDist = abs(dot(worldPosSample - worldPos, normal));
                float rangeCheck = exp(-1.0 * tangentPlaneDist * (1.0 / distanceFalloffToUse)) * max(dot(normal, normalSample), 0.0);
                float weight = rangeCheck;
                totalWeight += weight;
                texel += sampleInfo * weight;
            }
        }
        if (totalWeight == 0.0) {
            texel = texture2D(tDiffuse, vUv);
        } else {
            texel /= totalWeight;
        }
#endif
    }
        #else
        vec4 texel = texture2D(tDiffuse, vUv);
        #endif

        #ifdef LOGDEPTH
        texel.r = clamp(texel.r, 0.0, 1.0);
        if (texel.r == 0.0) {
          texel.r = 1.0;
        }
        #endif
     
        float finalAo = pow(texel.r, intensity);
        if (aoTones > 0.0) {
            finalAo = ceil(finalAo * aoTones) / aoTones;
        }
        float fogFactor = 0.0;
        if (fog) {
            float fogDepth = -getWorldPos(depth, vUv).z;
            if (fogExp) {
                fogFactor = 1.0 - exp( - fogDensity * fogDensity * fogDepth * fogDepth );
            } else {
                fogFactor = smoothstep( fogNear, fogFar, fogDepth );
            }
        }
        if (transparencyAware) {
            float transparencyDWOff = texture2D(transparencyDWFalse, vUv).a;
            float transparencyDWOn = texture2D(transparencyDWTrue, vUv).a;
            float adjustmentFactorOff = transparencyDWOff;
            float depthSample = texture2D(sceneDepth, vUv).r;
            float trueDepthSample = texture2D(transparencyDWTrueDepth, vUv).r;
            float adjustmentFactorOn = (1.0 - transparencyDWOn) * (
                trueDepthSample == depthSample ? 1.0 : 0.0
            );
            float adjustmentFactor = max(adjustmentFactorOff, adjustmentFactorOn);
            finalAo = mix(finalAo, 1.0, adjustmentFactor);
        }
        finalAo = mix(finalAo, 1.0, fogFactor);
        vec3 aoApplied = color * mix(vec3(1.0), sceneTexel.rgb, float(colorMultiply));
        if (renderMode == 0.0) {
            gl_FragColor = vec4( mix(sceneTexel.rgb, aoApplied, 1.0 - finalAo), sceneTexel.a);
        } else if (renderMode == 1.0) {
            gl_FragColor = vec4( mix(vec3(1.0), aoApplied, 1.0 - finalAo), sceneTexel.a);
        } else if (renderMode == 2.0) {
            gl_FragColor = vec4( sceneTexel.rgb, sceneTexel.a);
        } else if (renderMode == 3.0) {
            if (vUv.x < 0.5) {
                gl_FragColor = vec4( sceneTexel.rgb, sceneTexel.a);
            } else if (abs(vUv.x - 0.5) < 1.0 / resolution.x) {
                gl_FragColor = vec4(1.0);
            } else {
                gl_FragColor = vec4( mix(sceneTexel.rgb, aoApplied, 1.0 - finalAo), sceneTexel.a);
            }
        } else if (renderMode == 4.0) {
            if (vUv.x < 0.5) {
                gl_FragColor = vec4( sceneTexel.rgb, sceneTexel.a);
            } else if (abs(vUv.x - 0.5) < 1.0 / resolution.x) {
                gl_FragColor = vec4(1.0);
            } else {
                gl_FragColor = vec4( mix(vec3(1.0), aoApplied, 1.0 - finalAo), sceneTexel.a);
            }
        }
        #include <dithering_fragment>
        if (gammaCorrection) {
            gl_FragColor = sRGBTransferOETF(gl_FragColor);
        }
    }
    `},$T={uniforms:{sceneDiffuse:{value:null},sceneDepth:{value:null},tDiffuse:{value:null},projMat:{value:new Ve},viewMat:{value:new Ve},projectionMatrixInv:{value:new Ve},viewMatrixInv:{value:new Ve},cameraPos:{value:new O},resolution:{value:new ae},time:{value:0},r:{value:5},blueNoise:{value:null},radius:{value:12},worldRadius:{value:5},index:{value:0},poissonDisk:{value:[]},distanceFalloff:{value:1},near:{value:.1},far:{value:1e3},screenSpaceRadius:{value:!1}},depthWrite:!1,depthTest:!1,vertexShader:`
		varying vec2 vUv;
		void main() {
			vUv = uv;
			gl_Position = vec4(position, 1.0);
		}`,fragmentShader:`
		uniform sampler2D sceneDiffuse;
    uniform highp sampler2D sceneDepth;
    uniform sampler2D tDiffuse;
    uniform sampler2D blueNoise;
    uniform mat4 projectionMatrixInv;
    uniform mat4 viewMatrixInv;
    uniform vec2 resolution;
    uniform float r;
    uniform float radius;
     uniform float worldRadius;
    uniform float index;
     uniform float near;
     uniform float far;
     uniform float distanceFalloff;
    uniform bool screenSpaceRadius;
    varying vec2 vUv;

    highp float linearize_depth(highp float d, highp float zNear,highp float zFar)
    {
        highp float z_n = 2.0 * d - 1.0;
        return 2.0 * zNear * zFar / (zFar + zNear - z_n * (zFar - zNear));
    }
    highp float linearize_depth_log(highp float d, highp float nearZ,highp float farZ) {
     float depth = pow(2.0, d * log2(farZ + 1.0)) - 1.0;
     float a = farZ / (farZ - nearZ);
     float b = farZ * nearZ / (nearZ - farZ);
     float linDepth = a + b / depth;
     return linearize_depth(linDepth, nearZ, farZ);
   }
   highp float linearize_depth_ortho(highp float d, highp float nearZ, highp float farZ) {
     return nearZ + (farZ - nearZ) * d;
   }
   float depthToClipZ(float depth) {
     #ifdef REVERSEDEPTH
       return depth;
     #else
       return depth * 2.0 - 1.0;
     #endif
   }
   bool isBackgroundDepth(float depth) {
     #ifdef REVERSEDEPTH
       return depth == 0.0;
     #else
       return depth == 1.0;
     #endif
   }
   vec3 getWorldPosLog(vec3 posS) {
     vec2 uv = posS.xy;
     float z = posS.z;
     float nearZ =near;
     float farZ = far;
     float depth = pow(2.0, z * log2(farZ + 1.0)) - 1.0;
     float a = farZ / (farZ - nearZ);
     float b = farZ * nearZ / (nearZ - farZ);
     float linDepth = a + b / depth;
     vec4 clipVec = vec4(uv, linDepth, 1.0) * 2.0 - 1.0;
     vec4 wpos = projectionMatrixInv * clipVec;
     return wpos.xyz / wpos.w;
   }
    vec3 getWorldPos(float depth, vec2 coord) {
     #ifdef LOGDEPTH
      #ifndef ORTHO
          return getWorldPosLog(vec3(coord, depth));
      #endif
     #endif
        
        #ifdef ORTHO
          float z = depthToClipZ(depth);
          vec4 clipSpacePosition = vec4(coord * 2. - 1., z, 1.);
          vec4 viewSpacePosition = projectionMatrixInv * clipSpacePosition;
          viewSpacePosition.xyz /= viewSpacePosition.w;
          return viewSpacePosition.xyz;
        #else
          vec2 ndc = coord * 2. - 1.;
          float ndcZ = depthToClipZ(depth);
          mat4 Q = projectionMatrixInv;
          vec3 view = vec3(Q[0][0] * ndc.x + Q[3][0], Q[1][1] * ndc.y + Q[3][1], Q[3][2]);
          float invW = 1.0 / (Q[2][3] * ndcZ + Q[3][3]);
          return view * invW;
        #endif
    }

#ifdef NEURAL_DENOISE
    __N8AO_NEURAL_DENOISE__

    vec3 neuralSafeNormalize(vec3 value, vec3 fallback) {
        float lengthSquared = dot(value, value);
        return lengthSquared > 1e-12 ? value * inversesqrt(lengthSquared) : fallback;
    }

    mat3 neuralLocalFrame(vec3 inputNormal) {
        vec3 frameNormal = neuralSafeNormalize(inputNormal, vec3(0.0, 0.0, 1.0));
        vec3 helper = abs(frameNormal.z) < 0.999
            ? vec3(0.0, 0.0, 1.0)
            : vec3(0.0, 1.0, 0.0);
        vec3 tangent = neuralSafeNormalize(
            cross(helper, frameNormal),
            vec3(1.0, 0.0, 0.0)
        );
        vec3 bitangent = cross(frameNormal, tangent);
        return transpose(mat3(tangent, bitangent, frameNormal));
    }
#endif

    #include <common>
    #define NUM_SAMPLES __N8AO_DENOISE_SAMPLES__
    uniform vec2 poissonDisk[NUM_SAMPLES];
    void main() {
        const float pi = 3.14159;
        vec2 texelSize = vec2(1.0 / resolution.x, 1.0 / resolution.y);
        vec2 uv = vUv;
        vec4 data = texture2D(tDiffuse, vUv);
        float occlusion = data.r;
        float baseOcc = data.r;
        vec3 normal = data.gba * 2.0 - 1.0;
        float count = 1.0;
        float d = texture2D(sceneDepth, vUv).x;
        if (isBackgroundDepth(d)) {
          gl_FragColor = data;
          return;
        }
        vec3 worldPos = getWorldPos(d, vUv);
        float size = radius;
        float angle;
#ifdef NEURAL_DENOISE
        // The neural material is only bound for denoise iteration two.
        angle = texture2D(blueNoise, gl_FragCoord.xy / 128.0).z * PI2;
#else
        if (index == 0.0) {
             angle = texture2D(blueNoise, gl_FragCoord.xy / 128.0).w * PI2;
        } else if (index == 1.0) {
             angle = texture2D(blueNoise, gl_FragCoord.xy / 128.0).z * PI2;
        } else if (index == 2.0) {
             angle = texture2D(blueNoise, gl_FragCoord.xy / 128.0).y * PI2;
        } else {
             angle = texture2D(blueNoise, gl_FragCoord.xy / 128.0).x * PI2;
        }
#endif

        mat2 rotationMatrix = mat2(cos(angle), -sin(angle), sin(angle), cos(angle));
        float radiusToUse = screenSpaceRadius ? distance(
          worldPos,
          getWorldPos(d, vUv +
            vec2(worldRadius, 0.0) / resolution)
        ) : worldRadius;
        float distanceFalloffToUse =screenSpaceRadius ?
        radiusToUse * distanceFalloff
    : radiusToUse * distanceFalloff * 0.2;

        float invDistance = (1.0 / distanceFalloffToUse);
#ifdef NEURAL_DENOISE
        vec3 neuralNormal = neuralSafeNormalize(normal, vec3(0.0, 0.0, 1.0));
        float neuralInverseRadius = 1.0 / max(radiusToUse, 1e-6);
        float neuralInverseDistance = 1.0 / max(distanceFalloffToUse, 1e-6);
        // View direction in the center's tangent frame, as in training.
        vec3 neuralView = neuralLocalFrame(normal)
            * neuralSafeNormalize(-worldPos, vec3(0.0, 0.0, 1.0));
        float neuralLogRadius = log(max(worldRadius, 1e-6));
        float neuralLogFalloff = log(max(distanceFalloff, 1e-6));
        // Queries come from the center's first-pass AO, which is known before the tap loop.
        float neuralToken[NEURAL_TOKEN_WIDTH];
        neuralEncodeCenter(float[6](
            baseOcc,
            neuralLogRadius,
            neuralLogFalloff,
            neuralView.x,
            neuralView.y,
            neuralView.z
        ), neuralToken);
        float neuralQueries[NEURAL_QUERY_WIDTH];
        neuralMakeQueries(neuralToken, neuralQueries);
        float neuralSummary[NEURAL_QUERY_WIDTH] = NEURAL_ZERO_SUMMARY;
        float neuralDenominator[NEURAL_QUERY_COUNT] = NEURAL_ZERO_DENOMINATOR;
#endif
        for(int i = 0; i < NUM_SAMPLES; i++) {
            vec2 offset = (rotationMatrix * poissonDisk[i]) * texelSize * size;
            vec4 dataSample = texture2D(tDiffuse, uv + offset);
            float occSample = dataSample.r;
            vec3 normalSample = dataSample.gba * 2.0 - 1.0;
            float dSample = texture2D(sceneDepth, uv + offset).x;
            vec3 worldPosSample = getWorldPos(dSample, uv + offset);
            float tangentPlaneDist = abs(dot(worldPosSample - worldPos, normal));
            float rangeCheck = float(!isBackgroundDepth(dSample)) * exp(-1.0 * tangentPlaneDist * invDistance ) * max(dot(normal, normalSample), 0.0);
            occlusion += occSample * rangeCheck;
            count += rangeCheck;
#ifdef NEURAL_DENOISE
            if (!isBackgroundDepth(dSample)) {
                vec3 neuralDelta = worldPosSample - worldPos;
                float neuralHeight = dot(neuralDelta, neuralNormal);
                neuralEncodeTap(float[5](
                    sqrt(max(dot(neuralDelta, neuralDelta) - neuralHeight * neuralHeight, 0.0))
                        * neuralInverseRadius,
                    neuralHeight * neuralInverseRadius,
                    dot(neuralSafeNormalize(normalSample, vec3(0.0, 0.0, 1.0)), neuralNormal),
                    occSample,
                    tangentPlaneDist * neuralInverseDistance
                ), neuralToken);
                neuralAttend(neuralToken, neuralQueries, neuralSummary, neuralDenominator);
            }
#endif
        }
        if (count > 0.0) {
          occlusion /= count;
        }
        occlusion = clamp(occlusion, 0.0, 1.0);
        if (occlusion == 0.0) {
          occlusion = 1.0;
        }
#ifdef NEURAL_DENOISE
        // The center token sees the final bilateral AO and is attended to last.
        neuralEncodeCenter(float[6](
            occlusion,
            neuralLogRadius,
            neuralLogFalloff,
            neuralView.x,
            neuralView.y,
            neuralView.z
        ), neuralToken);
        neuralAttend(neuralToken, neuralQueries, neuralSummary, neuralDenominator);
        occlusion = clamp(occlusion + neuralHead(neuralSummary, neuralDenominator), 0.0, 1.0);
#endif
        gl_FragColor = vec4(occlusion, 0.5 + 0.5 * normal);
    }
    `},ew={};ew={};var tw={};tw={};var iw={};iw={};var nw={};nw={};var To=[],zl=5,$d=6,sw=i=>{let e=i.tokenWidth,t=i.queryCount*e,n=$d+(i.aoCountFeature?1:0);return[["tapInputWeights",e*zl],["tapInputBias",e],["tapFeatureMean",zl],["tapFeatureInverseStandardDeviation",zl],["globalWeights",e*n],["globalBias",e],["globalFeatureMean",n],["globalFeatureInverseStandardDeviation",n],["summaryQueries",t],["queryProjectionWeights",t*e],["keyProjectionWeights",e*e],["valueProjectionWeights",e*e],["headWeights",i.headWidth*t],["headBias",i.headWidth],["outputWeights",i.headWidth]]},X0=i=>i?.length===2&&i.every(Number.isInteger)&&i[0]>=1&&i[0]<=i[1];for(let i of To)if(i.architecture!=="attention-v3-pilot"||i.formatVersion!==5||i.halfResolution!==void 0&&typeof i.halfResolution!="boolean"||!X0(i.supportedAOSamples)||!X0(i.supportedDenoiseSamples)||i.supportedDenoiseSamples[1]>16||!i.dynamicQueries||!i.queryFromFirstPassAO||!i.viewFeatures||i.tapCountFeature||i.tapFeatureVersion!==5||i.tapEncoder!=="linear-relu"||i.attention!=="softmax"||![i.tokenWidth,i.queryCount,i.headWidth].every(e=>Number.isInteger(e)&&e>0)||!Number.isFinite(i.outputBias)||sw(i).some(([e,t])=>i[e]?.length!==t||i[e].some(n=>!Number.isFinite(n))))throw new Error(`The bundled N8AO neural denoise model ${i.name} has an unsupported layout.`);var q0=([i,e],t)=>t>=i&&t<=e,Z0=(i,e,t=!1)=>To.find(n=>!!n.halfResolution==!!t&&q0(n.supportedAOSamples,i)&&q0(n.supportedDenoiseSamples,e))??null,J0=i=>{if(!Number.isFinite(i))throw new Error("The bundled N8AO neural model contains a non-finite value.");if(i===0)return"0.0";let e=Math.fround(i).toPrecision(9).replace(/\.?0+(e|$)/,"$1");return/[.eE]/.test(e)?e:`${e}.0`},ju=(i,e)=>i===0?null:`${J0(i)} * ${e}`,Ku=i=>i===0?null:J0(i),Zu=i=>i.filter(Boolean).join(" + ")||"0.0",wn=i=>Array.from({length:i},(e,t)=>t),Y0=(i,e,t,n,s,r,a=[])=>{let o=r+a.length;return wn(s).map(l=>{let c=e[l],u=wn(o).map(h=>{let f=i[l*o+h]*n[h];return c-=f*t[h],f});return a.forEach((h,f)=>{c+=u[r+f]*h}),{offset:c,coefficients:u.slice(0,r)}})},Q0=(i,e,t)=>`
    void ${i}(float raw[${t}], out float token[NEURAL_TOKEN_WIDTH]) {
${e.map(({offset:n,coefficients:s},r)=>`        token[${r}] = max(${Zu([Ku(n),...s.map((a,o)=>ju(a,`raw[${o}]`))])}, 0.0);`).join(`
`)}
    }
`,j0=i=>`float[${i}](${new Array(i).fill("0.0").join(", ")})`,rw=(i,e)=>{let t=i.tokenWidth,n=i.queryCount,s=i.headWidth,r=n*t,a=Q0("neuralEncodeTap",Y0(i.tapInputWeights,i.tapInputBias,i.tapFeatureMean,i.tapFeatureInverseStandardDeviation,t,zl),zl),o=Q0("neuralEncodeCenter",Y0(i.globalWeights,i.globalBias,i.globalFeatureMean,i.globalFeatureInverseStandardDeviation,t,$d,i.aoCountFeature?[Math.log2(e)]:[]),$d),l=1/Math.sqrt(t),c=(p,x)=>i.keyProjectionWeights[p*t+x],u=(p,x)=>i.valueProjectionWeights[p*t+x],h=(p,x)=>{let S=Math.floor(p/t),y=p%t;return l*wn(t).reduce((T,M)=>T+c(M,y)*i.queryProjectionWeights[(S*t+M)*t+x],0)},f=p=>{let x=Math.floor(p/t),S=p%t;return l*wn(t).reduce((y,T)=>y+c(T,S)*i.summaryQueries[x*t+T],0)},d=(p,x)=>{let S=Math.floor(x/t),y=x%t;return wn(t).reduce((T,M)=>T+i.headWeights[p*r+S*t+M]*u(M,y),0)},m=`
    void neuralMakeQueries(float token[NEURAL_TOKEN_WIDTH], out float queries[NEURAL_QUERY_WIDTH]) {
${wn(r).map(p=>`        queries[${p}] = ${Zu([Ku(f(p)),...wn(t).map(x=>ju(h(p,x),`token[${x}]`))])};`).join(`
`)}
    }
`,b=`
    void neuralAttend(
        float token[NEURAL_TOKEN_WIDTH],
        float queries[NEURAL_QUERY_WIDTH],
        inout float summary[NEURAL_QUERY_WIDTH],
        inout float denominator[NEURAL_QUERY_COUNT]
    ) {
        float weight;
${wn(n).map(p=>[`        weight = exp(min(${wn(t).map(x=>`queries[${p*t+x}] * token[${x}]`).join(" + ")}, 60.0));`,`        denominator[${p}] += weight;`,...wn(t).map(x=>`        summary[${p*t+x}] += weight * token[${x}];`)].join(`
`)).join(`
`)}
    }
`,g=`
    float neuralHead(float summary[NEURAL_QUERY_WIDTH], float denominator[NEURAL_QUERY_COUNT]) {
${wn(n).map(p=>`        float inverseDenominator${p} = 1.0 / max(denominator[${p}], 1e-12);`).join(`
`)}
${wn(s).map(p=>`        float head${p} = max(${Zu([Ku(i.headBias[p]),...wn(r).map(x=>ju(d(p,x),`summary[${x}] * inverseDenominator${Math.floor(x/t)}`))])}, 0.0);`).join(`
`)}
        return ${Zu([Ku(i.outputBias),...wn(s).map(p=>ju(i.outputWeights[p],`head${p}`))])};
    }
`;return[`
    #define NEURAL_TOKEN_WIDTH ${t}
    #define NEURAL_QUERY_COUNT ${n}
    #define NEURAL_QUERY_WIDTH ${r}
    #define NEURAL_ZERO_SUMMARY ${j0(r)}
    #define NEURAL_ZERO_DENOMINATOR ${j0(n)}
`,a,o,m,b,g].join(`
`)},Kd=new Map,aw=(i,e,t=!1)=>{let n=Z0(i,e,t);if(!n)return null;let s=`${n.name}:${n.aoCountFeature?i:""}`;return Kd.has(s)||Kd.set(s,rw(n,i)),Kd.get(s)};var ow=[Math.min(...To.map(i=>i.supportedAOSamples[0])),Math.max(...To.map(i=>i.supportedAOSamples[1]))],lw=[Math.min(...To.map(i=>i.supportedDenoiseSamples[0])),Math.max(...To.map(i=>i.supportedDenoiseSamples[1]))],Ju={aoSamples:{range:ow,fallback:16},denoiseSamples:{range:lw,fallback:8},denoiseRadius:{range:[12,12],fallback:12},denoiseIterations:{range:[2,2],fallback:2}},$0=(i,e)=>{let[t,n]=Ju[i].range;return e>=t&&e<=n},cw=(i,e)=>{if(!(i in Ju)||$0(i,e))return null;let[t,n]=Ju[i].range,s=t===n?`stays ${t}`:`is ${t}-${n}`;return`[N8AO] ${i} ${s} while neuralDenoise is on, so ${e} was ignored. Turn neuralDenoise off to change it.`},uw=i=>{let e={};for(let[t,{fallback:n}]of Object.entries(Ju))$0(t,i[t])||(e[t]={from:i[t],to:n},i[t]=n);return e},hw=(i,e)=>{for(let[t,{from:n,to:s}]of Object.entries(e))i[t]===s&&(i[t]=n)},K0=!1,fw=i=>{!i&&!K0&&(console.warn("[N8AO] depthAwareUpsampling is always on; setting it to false does nothing."),K0=!0)},dw=i=>{let e=i.configuration,t=i.shouldUseNeuralDenoise(),n=e.denoiseIterations;return Object.freeze({aoSamples:e.aoSamples,resolution:e.halfRes?"half":"full",denoiser:n<=0?"none":t?"neural":"bilateral",neuralModel:t?Z0(e.aoSamples,e.denoiseSamples,e.halfRes).name:null,denoiseSamples:e.denoiseSamples,denoiseIterations:n,denoiseRadius:e.denoiseRadius*(e.halfRes&&t?2:1),upsampling:e.halfRes?t?"learned":"depth-aware":"none",depthMips:i.depthMipsSupported})},Ci={};Ci=JSON.parse('{"architecture":"upsample-attention","featureInverseStandardDeviation":[2.15287184715271,2.1782360076904297,1.764146089553833,2.1500561237335205,1.5223102569580078,1.5223102569580078],"featureMean":[0.2157563716173172,-0.009060523472726345,0.4620492160320282,0.2185668796300888,-0.00004641203850042075,-0.00017390046559739858],"features":["neighbour AO","signed log1p height / half-res pixel","log1p in-plane distance / half-res pixel","normal agreement (neighbour z rebuilt from x, y)","screen offset x (half-res pixels)","screen offset y (half-res pixels, image-down)"],"formatVersion":1,"headBias":[-0.49836212396621704,-0.43638864159584045,-0.3448403477668762,0.0033751260489225388],"headWeights":[-0.23859690129756927,-0.2528063654899597,0.22717684507369995,0.08138161152601242,-0.062013860791921616,-0.01890455186367035,0.2710539996623993,-0.27808088064193726,0.3076658844947815,-1.5691200494766235,0.026774078607559204,0.38608577847480774,-0.5885924100875854,-0.40551555156707764,-0.17834876477718353,-0.5946246981620789],"headWidth":4,"logitBias":0.08565108478069305,"logitWeights":[-3.3090972900390625,-1.2691282033920288,-1.1384304761886597,-1.8641293048858643],"name":"upsample-attn-4-4-rebuilt-z-9.6m","outputBias":0.0016174089396372437,"outputWeights":[0.04738158732652664,-0.06951392441987991,-0.3849789500236511,-0.11321425437927246],"tokenBias":[2.5444843769073486,1.410379409790039,0.4129602015018463,-0.38071635365486145],"tokenWeights":[0.3278087079524994,0.14286136627197266,0.2755000591278076,-1.5989429950714111,-0.02162809856235981,0.01151680201292038,-0.4501010775566101,-0.6712762117385864,0.30405083298683167,-0.4180987775325775,0.05493999272584915,-0.054325446486473083,0.28790152072906494,0.27217385172843933,-0.9258096814155579,-0.31214186549186707,0.06527978926897049,0.08434554189443588,0.8333116769790649,-0.9605820178985596,-0.5541027188301086,-0.638063371181488,-0.0674639567732811,0.020165318623185158],"tokenWidth":4,"trainedOn":"600 scenes at half resolution, 4-64 AO samples, 2-16 denoise samples, shipped neural denoisers"}');var pa=6,$n=Oi(Ci).tokenWidth,Ao=Oi(Ci).headWidth,pw=[["featureMean",pa],["featureInverseStandardDeviation",pa],["tokenWeights",$n*pa],["tokenBias",$n],["logitWeights",$n],["headWeights",Ao*$n],["headBias",Ao],["outputWeights",Ao]];if(Oi(Ci).architecture!=="upsample-attention"||Oi(Ci).formatVersion!==1||![$n,Ao].every(i=>Number.isInteger(i)&&i>0)||!Number.isFinite(Oi(Ci).logitBias)||!Number.isFinite(Oi(Ci).outputBias)||pw.some(([i,e])=>Oi(Ci)[i]?.length!==e||Oi(Ci)[i].some(t=>!Number.isFinite(t))))throw new Error("The bundled N8AO neural upsample model has an unsupported layout.");var kl=i=>{if(i===0)return"0.0";let e=Math.fround(i).toPrecision(9).replace(/\.?0+(e|$)/,"$1");return/[.eE]/.test(e)?e:`${e}.0`},Yu=(i,e)=>i===0?null:`${kl(i)} * ${e}`,Qu=i=>i.filter(Boolean).join(" + ")||"0.0",da=i=>Array.from({length:i},(e,t)=>t),mw=da($n).map(i=>{let e=Oi(Ci).tokenBias[i],t=da(pa).map(n=>{let s=Oi(Ci).tokenWeights[i*pa+n]*Oi(Ci).featureInverseStandardDeviation[n];return e-=s*Oi(Ci).featureMean[n],s});return{offset:e,coefficients:t}}),gw=i=>`float[${i}](${new Array(i).fill("0.0").join(", ")})`,vw=`
    float neuralUpsample(vec3 worldPos, vec3 normal) {
        ivec2 halfSize = textureSize(tDiffuse, 0);
        vec2 pixelCenter = vUv * resolution * 0.5;
        ivec2 base = min(ivec2(pixelCenter), halfSize - 1);
        // View-space width of one half-res pixel at this depth.
        float footprint = max(2.0 * abs(worldPos.z) * projectionMatrixInv[1][1] / float(halfSize.y), 1e-6);
        float total = 0.0;
        float blendedAO = 0.0;
        float summary[${$n}] = ${gw($n)};
        for (int y = -1; y <= 1; y++) {
            for (int x = -1; x <= 1; x++) {
                ivec2 p = clamp(base + ivec2(x, y), ivec2(0), halfSize - 1);
                vec4 sampleInfo = texelFetch(tDiffuse, p, 0);
                vec3 delta = getWorldPos(texelFetch(downsampledDepth, p, 0).x, (vec2(p) + 0.5) / vec2(halfSize))
                    - worldPos;
                float height = dot(delta, normal) / footprint;
                float inPlane = sqrt(max(dot(delta, delta) / (footprint * footprint) - height * height, 0.0));
                vec2 screen = vec2(p) + 0.5 - pixelCenter;
                vec2 normalXY = sampleInfo.gb * 2.0 - 1.0;
                vec3 sampleNormal = vec3(normalXY, sqrt(max(1.0 - dot(normalXY, normalXY), 0.0)));
                float f[${pa}] = float[${pa}](
                    sampleInfo.r,
                    sign(height) * log(1.0 + abs(height)),
                    log(1.0 + inPlane),
                    dot(normal, sampleNormal),
                    screen.x,
                    -screen.y
                );
${mw.map(({offset:i,coefficients:e},t)=>`                float token${t} = max(${Qu([kl(i),...e.map((n,s)=>Yu(n,`f[${s}]`))])}, 0.0);`).join(`
`)}
                // Logits stay small, so the softmax needs no running maximum; the clamp only
                // guards against overflow.
                float weight = exp(clamp(${Qu([kl(Oi(Ci).logitBias),...da($n).map(i=>Yu(Oi(Ci).logitWeights[i],`token${i}`))])}, -60.0, 60.0));
                total += weight;
                blendedAO += weight * sampleInfo.r;
${da($n).map(i=>`                summary[${i}] += weight * token${i};`).join(`
`)}
            }
        }
        float inverseTotal = 1.0 / total;
${da(Ao).map(i=>`        float head${i} = max(${Qu([kl(Oi(Ci).headBias[i]),...da($n).map(e=>Yu(Oi(Ci).headWeights[i*$n+e],`summary[${e}] * inverseTotal`))])}, 0.0);`).join(`
`)}
        return clamp(blendedAO * inverseTotal + ${Qu([kl(Oi(Ci).outputBias),...da(Ao).map(i=>Yu(Oi(Ci).outputWeights[i],`head${i}`))])}, 0.0, 1.0);
    }
`,xw={uniforms:{sceneDepth:{value:null},resolution:{value:new ae},near:{value:.1},far:{value:1e3},viewMatrixInv:{value:new Ve},projectionMatrixInv:{value:new Ve},projMat:{value:new Ve},logDepth:{value:!1},ortho:{value:!1}},depthWrite:!1,depthTest:!1,vertexShader:`
    varying vec2 vUv;
    void main() {
        vUv = uv;
        gl_Position = vec4(position, 1);
    }`,fragmentShader:`
    uniform highp sampler2D sceneDepth;
    uniform vec2 resolution;
    uniform float near;
    uniform float far;
    uniform bool logDepth;
    uniform bool ortho;
    uniform mat4 viewMatrixInv;
    uniform mat4 projectionMatrixInv;
    uniform mat4 projMat;
    varying vec2 vUv;
    layout(location = 1) out vec4 gNormal;
    vec3 getWorldPosLog(vec3 posS) {
        vec2 uv = posS.xy;
        float z = posS.z;
        float nearZ =near;
        float farZ = far;
        float depth = pow(2.0, z * log2(farZ + 1.0)) - 1.0;
        float a = farZ / (farZ - nearZ);
        float b = farZ * nearZ / (nearZ - farZ);
        float linDepth = a + b / depth;
        vec4 clipVec = vec4(uv, linDepth, 1.0) * 2.0 - 1.0;
        vec4 wpos = projectionMatrixInv * clipVec;
        return wpos.xyz / wpos.w;
      }
      vec3 getWorldPos(float depth, vec2 coord) {
        if (logDepth && !ortho) {
          return getWorldPosLog(vec3(coord, depth));
        }
        if (ortho) {
          #ifdef REVERSEDEPTH
          float z = depth;
          #else
          float z = depth * 2. - 1.;
          #endif
          vec4 clipSpacePosition = vec4(coord * 2. - 1., z, 1.);
          vec4 viewSpacePosition = projectionMatrixInv * clipSpacePosition;
          viewSpacePosition.xyz /= viewSpacePosition.w;
          return viewSpacePosition.xyz;
        }
        vec2 ndc = coord * 2. - 1.;
        #ifdef REVERSEDEPTH
        float ndcZ = depth;
        #else
        float ndcZ = depth * 2. - 1.;
        #endif
        mat4 Q = projectionMatrixInv;
        vec3 view = vec3(Q[0][0] * ndc.x + Q[3][0], Q[1][1] * ndc.y + Q[3][1], Q[3][2]);
        float invW = 1. / (Q[2][3] * ndcZ + Q[3][3]);
        return view * invW;
    }
  
    vec3 computeNormal(vec3 worldPos, vec2 vUv) {
      ivec2 p = ivec2(vUv * resolution);
      float c0 = texelFetch(sceneDepth, p, 0).x;
      float l2 = texelFetch(sceneDepth, p - ivec2(2, 0), 0).x;
      float l1 = texelFetch(sceneDepth, p - ivec2(1, 0), 0).x;
      float r1 = texelFetch(sceneDepth, p + ivec2(1, 0), 0).x;
      float r2 = texelFetch(sceneDepth, p + ivec2(2, 0), 0).x;
      float b2 = texelFetch(sceneDepth, p - ivec2(0, 2), 0).x;
      float b1 = texelFetch(sceneDepth, p - ivec2(0, 1), 0).x;
      float t1 = texelFetch(sceneDepth, p + ivec2(0, 1), 0).x;
      float t2 = texelFetch(sceneDepth, p + ivec2(0, 2), 0).x;
  
      float dl = abs((2.0 * l1 - l2) - c0);
      float dr = abs((2.0 * r1 - r2) - c0);
      float db = abs((2.0 * b1 - b2) - c0);
      float dt = abs((2.0 * t1 - t2) - c0);
  
      vec3 ce = getWorldPos(c0, vUv).xyz;
  
      vec3 dpdx = (dl < dr) ? ce - getWorldPos(l1, (vUv - vec2(1.0 / resolution.x, 0.0))).xyz
                            : -ce + getWorldPos(r1, (vUv + vec2(1.0 / resolution.x, 0.0))).xyz;
      vec3 dpdy = (db < dt) ? ce - getWorldPos(b1, (vUv - vec2(0.0, 1.0 / resolution.y))).xyz
                            : -ce + getWorldPos(t1, (vUv + vec2(0.0, 1.0 / resolution.y))).xyz;
  
      return normalize(cross(dpdx, dpdy));
  }
    bool isBackgroundDepth(float depth) {
      #ifdef REVERSEDEPTH
        return depth == 0.0;
      #else
        return depth == 1.0;
      #endif
    }
    // Later passes rebuild each half-res pixel's position at the pixel's center, but the chosen
    // depth belongs to one of its four full-res samples. On sloped surfaces that puts the position
    // in front of or behind the surface, so the depth is moved along the sample's tangent plane to
    // the center.
    float depthAtCenter(float depth, vec3 position, vec3 normal) {
        if (isBackgroundDepth(depth)) {
            return depth;
        }
        // The center's view ray, through the point at the same depth.
        vec3 center = getWorldPos(depth, vUv);
        vec3 origin = ortho ? center : vec3(0.0);
        vec3 direction = ortho ? vec3(0.0, 0.0, -1.0) : center;
        float facing = dot(direction, normal);
        if (abs(facing) < 1e-6 * length(direction)) {
            return depth;
        }
        vec3 onPlane = origin + direction * (dot(position - origin, normal) / facing);
        // Near grazing angles the plane runs almost along the ray; keep the sample there.
        if (distance(onPlane, center) > 4.0 * distance(position, center)) {
            return depth;
        }
        float centerDepth;
        if (logDepth && !ortho) {
            centerDepth = log2(1.0 - onPlane.z) / log2(far + 1.0);
        } else {
            vec4 clip = projMat * vec4(onPlane, 1.0);
            #ifdef REVERSEDEPTH
            centerDepth = clip.z / clip.w;
            #else
            centerDepth = clip.z / clip.w * 0.5 + 0.5;
            #endif
        }
        // Never move a surface onto or past the near and far planes.
        return centerDepth > 0.0 && centerDepth < 1.0 ? centerDepth : depth;
    }
    void main() {
        vec2 uv = vUv - vec2(0.5) / resolution;
        vec2 pixelSize = vec2(1.0) / resolution;
        highp vec2[4] uvSamples;
        uvSamples[0] = uv;
        uvSamples[1] = uv + vec2(pixelSize.x, 0.0);
        uvSamples[2] = uv + vec2(0.0, pixelSize.y);
        uvSamples[3] = uv + pixelSize;
        float depth00 = texture2D(sceneDepth, uvSamples[0]).r;
        float depth10 = texture2D(sceneDepth, uvSamples[1]).r;
        float depth01 = texture2D(sceneDepth, uvSamples[2]).r;
        float depth11 = texture2D(sceneDepth, uvSamples[3]).r;
        float minDepth = min(min(depth00, depth10), min(depth01, depth11));
        float maxDepth = max(max(depth00, depth10), max(depth01, depth11));
        float targetDepth = minDepth;
        // Checkerboard pattern to avoid artifacts
        if (mod(gl_FragCoord.x + gl_FragCoord.y, 2.0) > 0.5) { 
            targetDepth = maxDepth;
        }
        int chosenIndex = 0;
        float[4] samples;
        samples[0] = depth00;
        samples[1] = depth10;
        samples[2] = depth01;
        samples[3] = depth11;
        for(int i = 0; i < 4; ++i) {
            if (samples[i] == targetDepth) {
                chosenIndex = i;
                break;
            }
        }
        vec3 chosenPos = getWorldPos(samples[chosenIndex], uvSamples[chosenIndex]);
        vec3 chosenNormal = computeNormal(chosenPos, uvSamples[chosenIndex]);
        gl_FragColor = vec4(depthAtCenter(samples[chosenIndex], chosenPos, chosenNormal), 0.0, 0.0, 1.0);
        gNormal = vec4(chosenNormal, 0.0);
    }`},bw="5L7pP4UXrOIr/VZ1G3f6p89FIWU7lqc7J3DPxKjJUXODJoHQzf/aNVM+ABlvhXeBGN7iC0WkmTjEaAqOItBfBdaK5KSGV1ET5SOKl3x9JOX5w2sAl6+6KjDhVUHgbqq7DZ5EeYzbdSNxtrQLW/KkPJoOTG4u5CBUZkCKHniY9l7DUgjuz708zG1HIC8qfohi1vPjPH9Lq47ksjRrjwXD4MlVCjdAqYFGodQ8tRmHkOfq4wVRIAHvoavPHvN1lpk3X4Y1yzAPGe8S9KBs3crc4GwlU1dEOXiWol/mgQqxkNqB1xd04+0Bmpwj0GcCc4NUi+c731FUxjvaexCkCJ0qhmacKZY5YAwlwc3Rwp4MdhN+VsNNVdqO2vrybB9GN7pa55D/rJaqZkwtY0fs/bvMYWEwWpqp+DXVDzyD/1QD8VE573J+rTI47Smc0DG96kXLYGkRtyAb6YLKMILTUlaU5mUg91/VO2XI63sv3hOhgYK6SgW3g6rA6uh9qaMQKlKAosuatEz6w1EDDXZ5qqTwq10WTumfYhwNCI9cKHXq3Vr6myL7D22jAdMo/JAzRK0qvrVvYGc3UdT5p7MU0Et8dOJfCEZNt3EsuauwAYhVKI0B4IYTwaUHSI6/a/vyQ/QJOYA9QSqcdhFIOU/4vqb+tiMQrpDzkZEMmLZbbT/s0s+oQztrCTOB0/SCllpg5GSDtrIv+gSh67lyBA6XwLc98Q5SHSp55ap5HwssurzTj8rqFrElgXojdJnHyK5zrado+28YzpK9ubJH0v5cDguvdnBKe0ykpcpm7Ms6FoP9ADeukr0GKOgaqTcD6U2lLtuczFpcFVHX7tRBHXNDtOkyNCZh5OH+hmUG3zrP/znYLRjzuri6GnScnEfGfNK5HfPEKDZopmXfL3KUCknAhZMR9UTE5D5Tdyuwi/zUjDolxL8a5/VclDxXnut7kX5YGjzErGn76jIM07d09UWhzSyxWrUGw9FYWuGF2f+gJHu6JzOuZwvXMi5LXmJA3x6CbXn+S964SI6o5fDVa0IERR8DoeQ+1iyRLU1qGYexB61ph4pkG1rf3c2YD6By1pFCmww9B0r2VjFeaubkIdgWx4RKLQRPLENdGo8ezI5mkNtdCws19aP1uHhenD+HKa8GDeLulb2fiMRhU2xJzzz9e4yOMPvEnGEfbCiQ17nUDpcFDWthr68mhZ4WiHUkRpaVWJNExuULcGkuyVLsQj59pf6OHFR7tofhy9FMrWPCEvX1d5sCVJt8yBFiB6NoOuwMy4wlso9I2G4E5/5B2c6vIZUUY9fFujT3hpkdTuVhbhBwLCtnlIjBpN4cq+waZ0wXSrmebcl+dcrb7sPh9jKxFINkSeomEzMY9lSzdcCrjzCP+EIg7Z3loV19edLTKDnv+PHMMkHCR06B5WfLKHX0jPVSqLKxPgnV54rBS5YRiWfbfJ20/uDdHUGe+fGoU8Cc4yA4iinZ2Rc99SH/1kpXdlBtk1py08PiqXlCD0LFIGcjDOWP+2x5ApZGy3A1t/Xud4bAMUVZ2b/x/6cNa39aUpXcxSICbdyLrFcwNIvm5s9cGD+AoQTtOxlUZRysht1cgtwyeC8azu6e+U8mHqhp14EOqIC+Ihn+LKJQx1BkC5/9gEBjRU/WFyAie5agpvHfUA6PJM3Y44euW2EHefL0koc4BzwEy+qimKQ+V1zAhCgXFNzLs2jgW1OHcb0DIMr8Sb0eg8hdwWh5Gqk+D9xUWJZvs4fBBBoJpDag9VkVLmw1utlai6B/FBHpSKS+wvAoLllhhggCAz5mvW54fuyCUrdAp+gAhEdpmJPHS7Kze9EVFS4hNIoPtPMj2PSDrbqh3/ymLE/OAcITHFau7fKtVlY6SRjcl3bSDyI4QM2m7a19NyLZ9vUDt0wosRPVqZByDnQKBr6gq8NQ98fYPT8fLtMmWbrpWbhstL3kmN+Cg0pYbDtc8dmTK6QwcwhzweJ4sAKZOjXryL5gcVN/uMmnsA74BEAyejn+YkcYwCKafVDvBMzWOG5Y+KofEgkmU6m3v5Uoa5fEnap+LhUL1d5SURZz9rGdOWLhrMcMKSaU3LhOQ/6a6qSCwgzQxCW2gFs53fpvfWxhH+xDHdKRV6w29nQ6rNqd9by+zm1OpzYyJwvFyOkrVXQUwt4HaapnweCa7Tj2Mp/tT4YcY3Q/tk1czgkzlV5mpDrdp1spOYB8ionAwxujjdhj5y9qEHu0uc36PAKAYsKLaEoiwPnob0pdluPWdv4sNSlG8GWViI+x/Z4DkW/kSs2iE3ADFjg4TCvgCbX3v0Hz0KZkerrpzEIukAusidDs2g/w0zgmLnZXvVr5kkpwQTLZ0L6uaTHl0LVikIuNIVPmL3fOQJqIdfzymUN0zvNAFz+A6PPZOGWPfpY3SzHJ/hGYAW2ti3rh/Cb5OGNuGWZRNnN5suXjICQCrMlJ+M8FlLYf8i+SRNR1WHSp0HoS6IcSMSKXmWT0FM/PGahbgnHnjeGLLLgBJ1gDYM2imuxH2LAYXAUbcXa8hE7LgvkJmuXbfT6TvfcnBuhI0EqeCxoU+2qj6reYUVKMLWTSQgAWYqKFphLBpIXuSieZgdlaZyG5qrXlOmd4DYANJG8DTsjtRLSVM458quDGHNGXS4mKFwRmGFhbE5uO81Mn/mxHgBrnA5CEYKUYtvvjpwmFDYTomJ7WFsaBbFQfthIoROm2tN5H/F9ww2TZYzXZLReNIXlaIqVeqtS8nwHrjM27FFfq7EgZgklftQnSpcctE9GOjptF+u9NVEZtjJegyEICf9yjupMHDGEa5irGO038VoUl2ZZftT38kV3vR0tLdSCk0DGS+2akPA/6Pnp+e2PVwEPQvpGWMpDa9MTjMRMLtvgqaZuvZkMk5tx+0F+pB71xdtNa/ilQH9+eKsqSQuTh0ngVOO2zNW02lZnVRFkPvQnL7x3bvFHuVJ3RzPhHrpJkfNr6EKXrWe1iY8l7PrT0utJ5NPYMprjkaBzbW5tFbr8ooIhLzrMh4kQVu1ehckwqaSzxB73rGp/dUpRIdf0BLp6vqoERBVwcg8DSnAB+xcg5kE1wuyJiEQLOpO0ma3AtWD2Q2Wmn2oPZeDYAwVyEpxuwDy7ivmdUDSL95ol3h2JByTMovOCgxZ1q4E5nwwa7+4WtDAse6bDdr27XgAi5Px3IWbyZ/vRiECKwOMeJSuIl8A4Ds0emI3SgKVVWVO5uyiEUET+ucEq0casA+DQyhzRc8j+Plo0pxKynB/t0uXod1FVV4fX1sC4kDfwFaUDGQ4p9HYgaMqIWX3OF/S8+vcR0JS0bDapWKJwAIIQiRUzvh5YwtzkjccbbrT9Ky/qt5X7MAGA0lzh43mDF9EB6lCGuO/aFCMhdOqNryvd73KdJNy3mxtT8AqgmG4xq7eL35XR6g21Ou0PX/TDNQYYbm7YP8nWi478+NcUlXHou6tWc87IVVtnHuzdlKNKr7tg3fDNNsVtS8/wYGHtwqJ4m3npIijBDYjnvv5QRevFQowU75dossIAu6IlYHa9R2mxP6RD5p2h5N/A66VeF38pnvKCOPo+G8ZPXHN9PuFPB3p3NIHjFXvQJ6wcLR2yDZXK6OUwYEqODmyduscdf8s2PdKygsZJf5tk1MMMI1NeH50JU+WPgrz6En+RV12tu1nDbofHmpiK/eg02DluUdFI+2aiOFmYFADPywsL2cC5Y1LPV0ih8W2WvIQqSVt2SEEJzHl2GPumKdcM2UJ5q0J6tmIzXBlMPmv4FmC5AqfmzhiGIVq9PFCBO9PWRB5VKBG7ps4KSb9Q9PoVmDRKY/pWqGSCucHjtgxcCy+lAWDa105vWL78XjfVPaCrAd8ygcMxRcA4IneREjIcuvMQZ1WuebAmXfpeQJ80/HrWIyMBfwRsBMdY48xb99m5OhHibpREgEYfEWePKO6ysOu1GabnT2teUg5y/AC/MTFdkgtA9T+d6dfdM4QhZDJhIoq9qJcMXCaaZf5C5uv9EElECzWsYtQAtz4NQk6LF9mEK+9z4xCMSJYOJietrz+2cqBxOeQdEl/WK66wj7TbKyRMLZ+ijkre5y0959wyyUz2y7pXKWSSsByfmye2ZuTEZ12J3Y8ffT6Fcv8XVfA/k+p+xJGreKHJRVUIBqfEIlRt987/QXkssXuvLkECSpVEBs+gE1meB6Xn1RWISG6sV3+KOVjiE9wGdRHS8rmTERRnk0mDNU/+kOQYN/6jdeq0IHeh9c6xlSNICo9OcX1MmAiEuvGay43xCZgxHeZqD7etZMigoJI5V2q7xDcXcPort7AEjLwWlEf4ouzy2iPa3lxpcJWdIcHjhLZf1zg/Kv3/yN1voOmCLrI1Fe0MuFbB0TFSUt+t4Wqe2Mj1o2KS0TFQPGRlFm26IvVP9OXKIQkjfueRtMPoqLfVgDhplKvWWJA6739vZRWuKOlk+UYvryGv5IOULfWZ2KzQGM/hpkUQ5zD64HXvLm7tY6eGjrRVzLuBGvsFn3PnNjW4jCj61bVgqm5Cl1HRWLsDEqZohriNdONSHsxGU0zRb9S38JIPtq0V3iygyxftBtytRllpa43Qo5UIv0TT1RwmVf56xYrnqat7+zpQ72SzSjBD5+hpWimS4ob4dlhsTUvV7RXBjYnndoKnALvseq2nI22giUFXM4+0W/MGkNX1OOI/cJxNMaosqH6bu6se+0dIH/5wa5GThKxOZr2w8JUnX1Q+9oC/lYHy7nuU15R7DAqleaYqbldlX3X4WoIJPqdWuus6Bd9iYYWUdoClXw3SAqu4XnIEYSLNKpQrevuaRpQnOpFqKZR2vyoz/hSXVwVPyA6CjMUYxYUmJIICJIb0Sojf29rnfFETxfpQfOwBgMMjI6/1o7tlI+SK6aV2VoyN3deAXShNn4QC8kD5h6qgPgF3di8L0R3AauJoTkOKDUVh+8Kc3Oj4IH3G7/ZKoS8ayShGiagOkcYvkwzTibLXeQ6EVQg45lbKQlchybBRFj4PfjQPJdXuF9jw7zneTD2QBsOi0YVqnmaEkHD3/f3RiWAMswprbZUZ8dAX6ykPxvYuQ1SX7fX7icDItzg/9A79W0aMXFwMmdMDCeq8JPUY0UxeGSvCb4ggjZev637EuvpM6rxcogdM4FJFa0ZhF7nrqtNsqWg5M7hZMORpjd4szf/wS+Ahs1shY54Ct5J1dOBO4sdEtSnRc0P9PhgyOCt6aQW98R22DpAcNTDe72AHK40vutKTPfpokghRPuGvz0dulBPKfC3O4KVDCyWrJGO7Ikdu06A0keKlVfi0tGcpO0NhzXEh75NHyMysAMV19fq7//sPC0For1k2uFEvq8lwrMAfmP7afR69U2RqaILHe7glpc8HmVf87Qb2ohsw+Di9U+ePdHLecS66MhB/0OwdcXR5WBcWTZLGq/kiAaT+bzkjR8GIpWdv6pfIgQ+Q0xdiKvo+gNB7/NUxVj3h3yU4DBGhx1L+X8/jdwEZrcioNrSKEY9ybBLw7xWPXpTLnms6uc3SyGFEll1bwjsXRDQp4dzfkYWjhok4VzbmA1p8G7VX9U7SpLhCRvrCNGueV6lRaO1jJoMAFlx5VqW44y2gN14ghNYo4mLAY+kHXaVCDCSZeH0zzqmh1vQPXXuY1DwSWW4W9tpLxFMpDqXKPzx1TCglT+h8565uGhdYEXx426aRUm74CzcQP8C8uWtX3VSjAhYjabwcEb5reTbjtkoAZiw5xZ7t9Naovx6rAzlkW6hdt66A8q4w4C06w37h1LCSGtICV8Y1PMXASYI1a3Olr0KA9tg1yagfgE6rvnYjmYvv7CLdfIYk6Lz7FUFWqlyz0cf+Ef7h//OrQTHBflgZE4Si325XFQiBAnPA4DUVV/eyna7AniCvgryWTH8K37XA2Q2cqexvB3ipe2z2J0yl/PHVwMAMs+ujtnIZDwx8v9itl3E/+tV55QCoD8LSPMj/VbuOcoeeSh4Sbvd5i+J36PLM6fyMg45hR7UjKqqFrI/FmlYW414M2cXKmXMjnu6VCumlxf2N9i5wTrdFjdvFJh0YjqS+duQutyNiUD1/L7zlNH89oo++DnidQKYLtyUTm33aPcRg6ae3L903VCxHzUuhrtxCbu3awbAbKIFKlHOsAFFt7sdP9Kpw9Qs9MzYtBA2ijHXotzarkV3zKEK0dFFQUwT74NgCmGGuSCEDmFCezXPC9BhyGhmzNa6rQeQQz+r9CmGUZjIQEPsHwe86oCOQhWaHERsv5ia9rZvJ//7UXO7B329YUkLLAiqpLRsVV5XpcfdawlJqi/BVcCqO6dr9YJTFFRMVGhfUbB9YWNvYPY6RyaydAFYq1YIBQxuNAGfYWLMAHtt2XRHoOKCLz+qf5HCVBDOPOktQ3SdJBfxUkaiD585bmTzMwU3oeXUHZ55EC99Kz9kk4ZXMIENwVVpqW2JmGIcUiutIMj2KkpjE2QD+dIZUCxcX57kH7hiuUPnKCTdaw4IIsltgP6hwhk7G5WOtfogqH1+Htap0hnrrH09aQMY5VUaTHuMzvpjB7XoNf2eDbTmSDl6r5HarYyC5MnFi//BYeWIP2Y5inNko1dgLdaviIEaSbniEHCQ/MWGJf9UEd1Uf8onVkgw4fEg3pqsp3GuboQGyDAO3SY97QxfUdFQyrxy1ybKxTrFfRvMzUnTuQC+rfePDWrQ+rZzIxaZ7wXtpWR+HNkQV3KLx9UFBq/Rhmq8CNnzdYofvbqsHHkGfsYcW2FHofiUWyW276NaawCJsneSlYwb9BudxTuf2yQgEvQy5de2P2wmD7gOXReEonUtyszJ1oiDKuBmBJw/iTxhBwzyqBtnBe/2XE7zBONoFy1Y06swBEdUbeZuxmLIdF9Pl4DnlvTCahOY/66Rs2Or1LugAnAk8wzHWR4lhC6Q574BNYZs7S3EmM9DLTclAS6r8pVCSZybu/UpLvTTBwk5IKqM054TBX3bldjSwkmLwCOR1L0KdYfzNNryhQ+nqLCJBk4Opro1KNVvIcuSp3/3q5AUAvS8zajwGAoEfoXM4Hr7WvPDTakpQWa8qvUDXlCu0aW7x46DYVCgAHjWB+eS3k1t+ishWl3QJAb8jT/cZkbgaJD4tjoag28uiGetZsH8xvhpgApEvhvNAOFhjjeYs4CVnngyvdY87rHzotEZhL2lmxaTkKRZrCo9XCoiUG4yP1URJ5G7+HSOhhJp0Anz0N07QZtyFUye6rcgiOFbtyoO1lkuV0iQ602MTyFK9xLqNHtNy4cJaTO6hjtiwNynVc34ZA6H7k8ai6S6eF6jIG0xJx+JfP97lzuCZr8vU5SIzImaNpiQhyvDbz23//PJcOk7hD4iIvJzfIgOGIR6ZPEJpWHZQoacbF+omeHw8aWHaNOfaIyGeG4lEryMfhtNmWh4RAIpn8dLs7ZE2eTVDwK++xDoSUgh47WDmKlZ/k6OosEUoQjk7Q+Kp7OxwgMFShAv6z4pTW8loVj2+qXLQ0T3hmIue8qHy1o/HXjm089lFHxAHy/hRLCYBwOzBRnY//u/tdrnUWzuith5tjLDDhhbnzr1j9zoqrZ5NH0ctKNi4KFORdoPKCijyfP/InQrN9fyijBo0DDPwe9B2UtT1X2GOpgxRHJi8/NnrQbSK2ZR1nAH6xjqtSQwBlm1ZK1sMWaeT91CiuHCvfXbVdBZ9+srdqzSDb0BLDFuxnd1kCr/3pvv9dZyRuOajz6PB0TrzQPOgRRSK+cGCjAy4FDEdegbKn7D9xIZjzyta2bCjI00i8KGz9CxlGdt1XvLzHu3ZGSWIlX+Px7qp9y2tOwxXbbOiqBC5NI0WHtTun9Dj0vSTKBc2cRhcIEOCLkF41bG5guPTy4tY00X2Wi6aPE8ccXM4o+T5dr7q/ktcEFt1uaslXCFMkmR7RQ0B7/hGA6GRtU9Sew/dbxCFfHR81Ac1tVMrsUWz/jPwjP77GrOkc5kuba2l50NCc7/YWF8Sh3LNeU0Aj++OF7C48xYyC2FEVxZ4TPp51dIjup8JbPU0eLZc9SffzbxPBRoOZoKWQOIbUtOQCtDZ1NoMbqn9r4wslpZt8qSr2l+L8YfFJtTBxgdjU3gBYWw8hpvucNs6iQFsVZY+nVXj2+ckfmjIbs9OWLmwkCdATraGEOj6A6FuXwsArV4+Uh7woC/9wec9pnF1mkU3/PxrBQH1/57XVmVhXoB8hJBM8qn6xbOFtyzBjVBrwSS1zCJR3lEc9ODQ5Wu/xct9/2Q6qLHnmNx6XwZus/i8rEd6UsVxGtoDrm+Br0L5oUojlwdcqyVV4PIMsR60JhZwJtgX7izQWj+GOeF9DA8Wexdmv6DWjgR8LEBp9YuPAM8tJDu3uCumNqHnF2ATYX/tuVO55OgQuiUhmDmJbF9jJyifBRtxOVI9DCNLUY71IXZYTuiYcnILQ/XHuVJ8aHDStL0N+3eYNvXwHi2vEiTPnBqzsC4TsPnFVnYY042j5i7C11AVdBZ1pGSa52jM9dIL119rry0mgGxFzI8xPs+7bmMfYKh37A4HtA081otMNebxBXlcTarEE50zafq3lhvHI06YR2wfH6Eyn7L2laRyDDU2KR5e5p8m/NyNo3ATUB3qAbv1Lrxo7uNakqAERNguZXg40eEGTsF7y2N/ZZW9YwNC9B06eTjjzJ4y/W1ApTXF6/QvXvV7+rGQxluaR8qd3b1dEIraGA00mHC3WqJhZkYrPsOLord8YNPsM7ZhDtZTfey8T9YoZtZAS/NRXbD5U1gOhwjjLFDqLeLjNTZOOaMLC7k+T4lr0dLAukShSzCre0UnWOKa2GAxd3sqNKXpB3Qr6/FZPwbj/7EhMexYMZJ9BNJ0VC2Hm5VV9rzCuQNkdMZWCknKzaKT7cjQi4L+e9/fY1ZidP0UrTbMGhSLOhbZ5IpRWZXcY+puetoy+KeYN2PVwol0SV+p6tjxiRYnxUexMjxuIwzJwTOLfjvGaRKd7Ye0wsRMPmRuGnx5eLDRWqsci4evve/bbdAKvQa6iPgktlOxyaCohpslVNZRWt/9DuZjQtW80YDTMvhl8ony8CT+xcFElJsZlUaZ/oJ11qCLrMD7rbInIrq7zepbDBu8qhHNmOWSN46z4D6tMRCj2aRe7XiWtE0J/AUC+E4foY79gcn8CqKJMlxJo9HdSjHLJnymniit3GWbm4mKpkgq5xqWE8ID5OYrSrnFbY1YrrMELA0ek7shkiB2LdSuW/Kd7+orEAiswA76N8ezmVGYgNaYlQ/xk930LAWAtKVBC4U6R08L45IohB1kFia7XJs0TcaT2zBZoLFuOGu4iJaoAnfjL3uS6gnRH7G7A+aT6ETlmkYUfgrBuaSLLDJfhPJe01PfN0oqBTeQURasl3N8BZiQSgdr0aDv3hPTiog4NSyfAUyy98WP7dnTDWQTY+Qwzgk1uxwRqHl5MpC/84Cuw1TXfRlgJrwPop10kCHjmffnFdxCe2J3R3J5j+3H/sZn3IUu3Suy+I+dAOMWvzwExNR3RRPVelZAhtarKlXPWNjPRIVP4JsAFSRXs3o/fSYAPaV/zP8q6DltH4xbRFx2LVqF2OEFwWV+MD7lxGMGinVo0O92t/sLGQtWDGILGFFy1bzBzMzz6RWYisa2RocaWvzLYPT3wdcTbevt+ckVRTrzPJ7IzbrmKA04Y/MUbR0iBQNY3pLdlx8wREl1ZW+kaFUQdc0t5aoeJNwXfA63QVsljhccSmaSgb0xA8kni55DTX4wH5JHSsJIbOUTzOh3X2rvkuUtaDOiCmcmgPiA/FRhxf4alzkvLieT5mbwsNdw1HtI1XEuHo0BzHx6SNv8ALsAOVGd+4docloGh1mvtEFf0UtO+hxjqRjxtq90CRCJwT1tvAYuRm7rCFMInnqU68zf2KN6GlM4WpHfPFYE94Ku4mLnuR8f9yuoRUGva2azUg3I2kkJTZ+C0qrNtG8qZyqqc7558YzHc+UrW876ACSoFWWuAywlaCVu+ufyskxeLOGM7ZgE9XNKU5iiR06WtdOhXoA6PKdsw+rjp8KWItLyZUTA3vcD0+veuFHwH+pat6lsqVDsfaugWyhGLeyt4FjFwzTesAJtXzZ0jp2eCZGz6u4y0K5dMC9Ve0MDv7F53ihn04FC9vCOYj1RvXQNoEuyotNOSVEe1ZsOIF+Eyb8tVku+HCFw9PCwheaG6nGcGprqGfhTzCRHJNEyx48h9W2j6+efwstKbQ30Se3fPaWz+PLSzBxuXTtdWCv4y00Ui0Ql8dR7tGqFcSdYtmoAOuAodkBNs4PZSjAAF7S/szwLddFMdCyB/dWPgFUiUE+WmUUCjYrKfJLQfNNpQ4NKaF57w7Kp/isZVwQPUJyjJavN3fQNKU+F74jVBJYQEcEdw0Niinyea0l9PJ1/AcTm/LI91RZjDvLI81pnat7RKU2P4/TnIAa3hIEfeg4iGQ+wTDlURK6YjNpN5s5VkQW9w7sDYKU4XmjyZsCQLxztqd4SDQvLyuPDhURAJXKfR1c7tq3mRu4usFHPqz7HgS0X7kNxiWWR3fb3uVwbgKpmgLYkwKrXKt09COw4MjhxeZlDXKy7nNLHXAIKPtbCR56taOWhioWKqjS8GebGH5PA0yj0j/yV9TZdMJPQrg6hYTTyKnI0ePEe9+FjqprfHgfN1Dz6OSI7n6P3ViSKFLmZ6Z+kVEQc//a943ldxG57bMJW4C5vxXq8OU6/I/48Gb6jDJGEyaeDnDAYYhew6RB6RetekT/p0WOQfDCgWiPlsgWKqn7jAelJZFu/bEatGl3ZzzsXMw/od+P/ctYgGoWI04DEHD4AA/VepQGzN1mHM5JCtBLgSKfh/JXsxoawHRWwwXhs9viXH9+hMZBEm/jkumjEN3zjEJrAdpfuOldSs52QXHHahS9jbGqmAi9xW5/B37MCdppVOcTINcPv0yL30IrmRG+nZCCjBhjluZE/LzvKYr1p0+L+6psLiaOdgEta/0ckNoP+3PWSYJjCM39BrySUXzDbtbrUTbi1hzpvSSDHCSt6og7VaRggz+OVtaE0zFJzAvdZGIT9Bh44QlvFd/MYYx4BRQX7ljLJkkPTLzail4qrVIQwJCMtD1u2EimilL+s3LQIiJPibde5Bui6TVTnjLyZ5VQWiUpCntB0ySVDL3/Eds52t+f8odsDZVi8yD9wSUeWkTcZFfeCAjpcnCNfyWEWbc71jDaCKUK3Tb8gbgcnYUsIUcD6NO/V5P10GaW4czfyiuDW3SUFdCSDD/mOVASDN002JRRmF1er8vm1GQ9uWD9+fAPRV50ixhgc5zi2Jsg1xQVxzlaELRWJ5biyF+eCwNV0oFnTbBHr3Glm9qlGVOpoOsQC8hlNG88fxeAekkCGnHFn6i5WzyO7ShDYbZ2KM4eqndyy01v+6TFhmkxgc0dndt7EzRCcEfBxSaWZwcev6MDZcuvSZQ9CNSd4Tx25TY6UAbrhikuP1vNFfPdZhCG1pe6vx4D6Ez3zIb0zDa42FPpxWvIpEeXb7YTcfZOahSpSYaWLH/vq0F3U1KO7ZxliZpoMBBYJs91IE0bOkrPNQ/USYY0qKCO3CU+AFbOYxzKWBkIglrX34377BZ18MKQCv1KWfIE8XYFQ9n36Ctne2OoBaGE3eHvjDmmihFBQ0BPLTkD0cMucgsZIK18RKhKKWq2oAhD9NXa3cqE5z614N/m34OpkN0Hw5v1hfKSWtI7velHRADE+9CPntzoUhHl05yKp4dnYtEAExE6jwmTxXokV7AIvxMJ38DkxJtcuTLVxbuZehuqB4Rd0UOgTJ0qjmgK7Kf7Ylgj/ukgYUDMSuUdnmE5qJPXscLfOnYeknCwgBvj+gihnzHxqTjdinzcSuarnkODwfEoYddtezjuyHQ/NAQtMYWx/l47eVgC4mMyd6hhaTxb/e1bZYue0QoFkRbiE4WCjwrnxGPS+TkovJ7O7V3xKONs9hDNMiCtCOm/lYKWpzH6XVqOzsSmPETObUib9+NP6g/Esa2LMmzLlJBfHx4+x3L8RDwuWGKx+C1tWCoOkGnhWS7z26x2R74uDlyypDfHBkDvNNfTiqnL+kJwZY9NXu6kuXr6Bpud67/lZg8cQlw4jqw4PiGj3jD65/EydaEXl2CN8m/uB0G4pMT+U0Fx5OGFz1L/efippMRrEYE8D+9WIjKajV6dJaB2Xl0afYt3riq1bcTDNHulwKAAsDbXHOrDroWVW9YbQS7nc2oawxbeRpHZcB42ZectC270h8CCPqmHg8ESk088l2iJxyDPvK3OU641JT0VcAeSyhaUJ1o2WpxjL86i/2uzK2qj/ClHbGDyQr3F9/axmq4kJ7zZFVXVVwfiFr5bhUGVZeQJHKFAcsnqPKsb8vHyB9SpFpT9U1U7D4aS9vYgqajxhC+hOkolJV2dKAxysCkWBo3SPiPUrSQYZxOWwWCoQzbV0oeaDEcgUtqI3nq9TSmpQ688/+wb26P2CHLY1H7q5lypXSrnwnnztq/jN1o9lyvLmLyGguV0VJnDCREkiUNrZqGG06MsyA+Phd9CuFoM5M1Pyk7S6TJaHdTw0ni3n5ysAup0kyxr65lFc81NcH8xSmpp+iOEtQZrH/y01k1rGMRJAGFhi+nDecpUlnrh+qBOCMZF2XC4jGTYoeGAdB40pweEWRgZHMvZUlUw4BvQKjrjC92zkJpiX1mYGbjO4YN5o7Z4jVczj6sP8eZnJEXrZJpuAB7xMXjdW4y62KAkkx9tbZQrRrMYsVs5+6OccP4YYFiZKY5BtQI5j30di+zAFADqv2GtzaO2xRTEtWPGdngmcitPAhV1YJM+2kmm+UDubTX/i1tQzLP2a/WN03WOSIdAIldcqDxsn5qpbqtvBufnINIcFNwVch6CuEcYCMk5kjWnI/zdne8xhMAmijxX0jDJL5To5WDvz4iFJgcNiNGzwWsXyyYdD2HioBjGnj2tE/Z3m7EsC4/vYa9lpi994s6Qx0sVqhiBXJ0Gbf9Wjh8VIPPDDdsPhT8f1e+YMtsMxFXuhudT0CEdrWbMW7+th4YI8LZc61URMP8s5WgIrlwtunJ6b0M1l6dpjoIocjwlqqt/JxGnV9k+39WOcxsRBgWk//yHC/wbKrgCV+RA21/F9afJy1kdssoxUb6gv47LKAiQQgyTrGb6AX16kEhCoTQER9WH7nnigbJQMC4tuP8ADtQR6bZX9ZEBTbDj5Q75WHnZ6xKd2uEgM/xuyyFRLGQbtBClmbv3rgf1ynZBqJz+repYBHAjsPJnHrs7xFc8qD5zMs66qDUFyW/QvGQl0onnSogoDcHzZKVZR21IBNkW/V/3W2NC1XGFjTpqLrnCECiwVkOTrLtp2ehUIaejOG6+1336YQSKMSsL4zhUjw6SQKryVRz5Ldn3R5/r8AOi02RJkQXPdvPsl/FMg96E/cJmIFLmEDzr1Gkh9G3zisG4pqM/MV6XIz+CtDUh6hmJB97VzN8jaPSS90vgDjvnaNlKky2/zIhE9ObugwrftI+Oi2a4VVaB/Mwn3VmaWjsU9NOf2usbcN/GLQMjvfeU/YvyEERPKw1leXZWWk1HXzY3P9MUq6MZq1hkEgFzds51mv8mnp1i4pQprPwY0TId1szXwe5TG+R5mMD76nGPQr7/EhQWksjsgGs7Zy5QYvMcGV5r7GZ/sPO3V/sYzUGH7AsMIlmWFxUNdu0+4ayx0SJ7eVk2JZxcxONm1YBPkwKamrokJG4VIdlgYpxIVn2Q5gl8SoshxZ3OlMD4ea76S2BJTBdVLCRpr9od1leHsg7Ku50IFqUJmmBcZE1uE3ZekRjrQNdc7UKLlrJlKjG0bRZEILnT5e2BbPuqBfkxEDlL6PNcJjLs7s2fSWNXGIHFA0JkpkxOqLqY9/LYtnHvq7JFRceOekkkSKZ+UcNTHJft8WDuIm9KuxkwfpS/bFt9A3Hl4JvHegrJxSsFjbYo+aB+D/DTsINWzDq1vlXE+Dn9ffxxC1cjjtTswAYaM7bwgjXZOOBTdkRtVLmVnqI6zmSIRJbwz+Cqh3DmG6qkveaO4pUB+TjSX8vmmIgfrD6Z9+R3xxt3bi6TbwY13PipX+CCqxR43lbctNsT0zZ23S+ILZKj6jC4UoEf3w188SW0knKnsIhdcHVaCf3xi/5xlmX1ZQxzkCg/v4v5qsF6rzasbWXkR8KHv26HZOugfbKDp2ad+oHc1TEUULEIgRX/h140XK0X/RbBoIcN/qqDdCXnjLwya5EgT7BEg2ov7lTs59joYHvlFXYtOdH3VqbIz9A/0Lk3WLOkMiPcZ4VPFk9vigSs6GewavHznSj3i7pVISY09+PxDp1JaKrrPPqc6jYf1HHJucQKVe6SXyfcDWODMw8xf+2C7Zx5a4Qlh7pJs550DictL4OxcDXKvVmLgVWRwb3moxv4kcxzm89EERJXCl7X/BziBkGQWOHPGF+6K5NFJYOFVv4+NyFq+OPMaSWZKoydplufY+CYyL63T8MCMmwqLTmAE8h0prhi174wnx7DHZWYuRJSYZ63uz97AGOzyI3aebclnud77znbZetbWUripe+AadLQeZPtWsF+FNiaXCy/98km137lWewyc7Gamai1Hd3Ls+KMMVh0R3NKTQ08TIClDfMKwUGKy/7YZlJHU3uW60X0r74Afh02v5MJgVOYkjmors6GAaDU7yKHydft33e8vFJgsFZK6Pd5cYW1bJakGQh4q75iwGHX1V5qQDw548zQgu7p1hiX0M0greRTXJsf4DnFiEUj8SpJfe+02zpXl5CDFgu+7SFgWOIb6fwnOotBVE6JVrxc1ANgm0MB608VK4S0YjcHyudtus2j1Mmf/PeVFirR5wEh7trTe8sRLCEo6bVsZOTaQ8y/9KH3DII6Yiit7smFIVP0ciOicF+L6Bx0Mt8W3t2lKEmZbWCRxeaK1bCbVwLjzQKtoeb+ivYwemEH1DVua39IFcWpcl1y/kZO3chLZ9GCpOGEicKNGSHsOTWJLa8wEtIa1E+mlvgUS7vrYl6FQxDHEtCt4MEmS1g7346ChSzKMD0Kc5+qIFx3Pd3xQOTWZp8LJUrnrDsjSNRBN0TPJM2rerYZJqTohppuvWJ/Mjbsc9WLrj1npKMm5HntdOk/Vkz16OOHmvROUB9iIOhWZ+9egwWthclxxtQfmH55oWxKQDZToutQaBjuPht1jCQ6JCV4/RoTbBanWi4wNaZISz/v5hgmaGLMTSPgPrDL1sqI/jzFnkfJKEc/q/aTVRFk+9FoYgJDU66I3a9LAS8MSDOw+M0/nFcvemRPgAYvQqpDPVSu4jn5CVaewKgqkPRGfXpp/KwfM36EGVAa1XemEtgKokxbdJyfB3zxppwVn914uQoMlqz0RFS21vIF67k1ERTfFuhLM/8fdbKognohMqTNF/+oqvXXLuJB7IHeDdn1X2eParLBEpz8y9CAN2g5VdE7EimekAOhkw+tTzqeEsgyQL4iVDnWrP/RcBd6CDm16/5t+I1SAxCn9wo8knzmpg8DYP8V/vHw8Stu7cliAt+G/VR4XPNZXWF2rZBeQO75os2jFJrbtkfhN9BzHT4HGgXTjyTy8NGsiQdeOw12GjYKCyxP+34kRHZqYsn0pFvVubB0+/emKRgiGXNRWQwMSvAB1xvTprD0Zyt08BjP/4W9HGNfNBcA0Qb9qF5hdQ4dDqpKAFLoIW2gFEVKOganw3M9/4WDHO3Yyg4ILc4QCuvT2CGGyPYzSa57me1ByZwLVH+wrfN9KEYm5rNL6YlR4rGTm7foJiPz5IkKrxkS/ts1/X4HLAZ4NChMMarpiHXFbdK7CjY7/KRrNM8r9N1U4gLKLArwy5Ckr4VfeapI/PF8vAUn+JgOOzRaBbaSpdiCb6CQ1OgHn6NgfzdeW3Rxu0SaSQFpUaUfPrWtW5bOsrXKOfmdgcq8oKsE89G2HcAoNBAHzd92tuAh4h8HeIfJrk0+kTLFvOa03kOeTsaqtDi67iHdBKgdT7vjOzfVxaojHhJnZvBYu8jFS1HqC59mE1mgxyZIHnPU71Mq8cw5EP5Wa6KrNgWo0h66s5qRI1uS17G+ZE1eh4GzHJz1tnc0I7vTdbCP4D1ZYBppNGxyjl9lrNauGj4s4XDP14ieRGTVCum2TVHhWlCVU7xsYJUVGO73Z6FTntEWoaN4bodVw3k5R6ZP9oAY44VEF3vBTeQOM3EapDbSqUlatMcsPY98kJUMavy56pJac/JV5sx5M/LF/RyYx8Mp/FAI25bzdGRSJOJYno8dJVQAqCr6bE/fqUKC2OMHjB0c3LlQutA1BZGqi33JUuFCbYuViuBRN3WHHNDopV+dLrHCyaJpUeqV64g+hCzTQVjkjLedAiYz5Mrd2Z/8Y9XZT1T9belxMSvm94zKFCsPxY0ZJ6DvZXwtZ2I0th6aqlTMULVo+lhSIU/5qO63lTSa3MgPRJEOi0AJ8/UlZuvgqLw9dyEDQoHTKWOsq+6fzoAyvIpv14fLaY+braPd6NkSaq0RClMenK1QLH87NZriUaeuCo6SZ7/CfUt2K6VOt0AjIK2jR0vorf6R8+TVzxZb+QdLimH9pU5tQc73xW93QRPMGy/gCK+R+YzmV4fHK52GWBEBL05EEoTY6OYG1WWji66dWnVTg0uPNw839p/yjLxkCfdTaH+v6hVUCd6HlROj6W8Mil6AYGC7NI2+qkZvJh/dAw/iQspXQNwwWHr6slLIp0hBHYTDh/J7Ba7QK4cTxFZv4OviiaTvv1A45xiiYAxhD0gu3YpSTa42VqFb8iMa16e4YvFv+3doWhXPig3AxnuLKni13yZ3OAkB+cJxi2SW5sYBQH2TpsYLkNKR/lUVqucYQFbPrTRUZHxDLBn6MhgVlu0pPZB0M5g/qTsPypWARkHIaZF51lFZpANOCAvI2AMPqlDAR5Kzzb6FPFbKmrBTfO4Bap/CKX6bK3NWcrO3K8wUnInA8Vo+vhneZOPLEJHYm/rvglUYYxRJZvSX4a1xi1340EYKHCvyYHaGXJxyB632WImFARvReBd+BVGUeVs76OVn0JwB7DQ3D61FxaA2fP8Yv0q6vtGiF+0x650hREoDeXgcudzathXW/Jskk8c+Qorb1RPmYx2mEt4avQWsfrku08TCE+KiROxxnbBzNf/bjzQcpYT9OC3JN/STHvL9nTzkic8kKMvJv/BXOofl/uf5gVQPYwLBuL5sfynVFvjV8YEbf/0ktiG+2hiC7Izs/mWULvzTHrgLD9aRUUzfdK6iFVC2ydtGSZa46GQ9VcRxKAxRRlVglTk94xivrxQ9OoHN8g1Ep2e2R4xpsOGYgIJWNp5u/GlKV8SOAX1B6i+mEChQwms1CK8i4ud0XM5Wk4dK8u1jeFqVivbDydCePX7ukRlDGGXd/ja0bxHTq0uZ/hCTk5K+JT5uSPHGtYw28cQS/v3rToNAUGVBSQ6zpBt4CHvaOfEJhuDJYZCcxvPeOStdCzaoSQn9nDe8wDc1MXrJ0+9N9TAKcS6u8ANLCLY4UfHLGf884/LFIn4OLOlRcNl7FS1IJgu1/vLm4INkgHt5ISp2vC3MFJHz1zJnopnKS1AgJtCmhJRZDaW6wis8CJ0KAJW0Yy0+kWI3lJ9N8yqJht68FMNVgkgaAGi5LuKmkZWm+ztKvf9gT8hJrXZkM/QdHI6wy9BqVeWa7g7ZM1YLbUv37YSnLmGsCrl/UVi/tG+fZbzY4bGye0zH08VQpGmyd/v++fS9EtasmbkQEIYnmLZLxO+k0tTEYtn7aHr4QVJoPbZtjMXt2T8SEJaHq7+/UdRUoL+v9aXoke13VXrwn3N05OBu8m5C6Divi9RXckmiVBDm15wcqpw2hiM4izoFlOV8H7IcZ8Z3FMqwbFtT/i1oq4fxCl38zt8gbnN5uumIMdX3tPiOJQ23srrj+7V7/56tdXfho6N911wo07voTMh/Wl8P4qK8GxGXOWyOPXtoM+r+WcodAIuwP7dMrTbUc3OFnK7CktEpLcoTRcf/ROpQ6vdWosxyxJkzrfj1AkPOc8b6xSp5LrDAxanbxMCgMp2aPNbp/7Zq7vUew7Msh5Z6dxFrklqkqRVNim/AwgLy7Yv7+58zndjqz5w+saoFU9+XujVDKTexCUs9A0Uc8s3tSfg8d3H8dDOe+1vOKonw+dZmRvFTWwX/uT8ZhhqxjppDvkONWJwpMedQ/l9wl7DQI2s/133DyVFydNL2kMn2A7ZhauJFNWR3Z3qePE+CLJMz7GE/aK963f7m4mC6ngao5xm7jVm/WXTw8ZHgZicGE47E1PlboEJrc+fgt0AV9KYlYd3ewSvh5OJjt6vKiVUF3iKrOISrkbwXyMMFMioPVtcfHb/hMBErpNgYLNfmXN8M8eHhmrMp1rN1d+tMB93yl2RU3JHh2XYLc06nEDwtoQh4Ul8hTMpY7653ixPnPm/2ENysFvZAloBLCgSdMFd3ol/WXDQh3BbBtLqO9hp08BfumZjLpTJGRAIHzDizXZfhbgqejNSS27BIXQLV0muwzgXGqYt9McSvtLWo1Fos3k6Nu2qGyFftqQyDz0/bmgvtZyiFce/SLYnjt2Q9BnlmUVBWOtbDPvUgOSizvJDhdiSkbLLP96MJ7dKO3eUK2nZnpb4s4b2XGF4T6gC4qo9TDv9z2SY4Rffb/RjPs76P0YiWADpPB/nQjC2tDRlxt4sdNCIjmMsLgU+cr8cpyaMSYI9maP4HHww2jTPkGKvF6H6+DFAF+jAZKT9oi23gpZ2zavE0xXPkF7a2FTNJ3bwxvsJXEipyxaOF+YFdJQPtgK8+b+pMZxKeFyuIUp7DprmzQCArTcjWASJ9frL3RwkFj1ERtDvJb9cH7MBc3VdlBUSzuv7RqO3Hwq9UEomSwqPlgUZ2ER6ecxvCAIkkgx23+kkPoUhw1V6C3YuJBLvQMAl6I00bzp1BU1g1mZgR+jyhrTTbEouHX6seUFfjSJjxaW/sWqzBAWS2nIufmhJ2jWMFHPxXdpEg6aFKeuzbDEbAYERURe9GbxFlW9JDTGUoxVaz1jueeYn2MRW4MvTwPYRLemXO8I0/cWkpB5KScV5UFe/lPViTT9fm92PUnUthroV/HGu/3Q5sscBGQIj63Pr7Somb5M8+nhvLy3iYwhiS9flRWuEERAVcroXKWZtcoCZvZLkPvL+MhDMNFTvkynnurDBUVXP5EuCIqybqZ8OPC6EdmkZPhrgwWducZyhcXUmKmar1pRHHprG85e8L0IOc9sSsRFLKrshs4ss3f1/lxZf3LfSkS88sm+gqJiC/FmpvceizzWV74TtEEGZkPE9jBY5kSeNlskc38ixpCSn7feLjtGMuhX5aNwKCBKJ91wcoKYtyXvd9k6FORCqIpL6pHixQAqbATeXbHnpojHR8TiSq1SQ3U0tKgnE8zwss+dOqMhDRXXpbJMHYIZlJ1slytlniV9ggV7nTVATjf4vJDHKwJAyYl3HyA4X5vXUE8MMa79gYELseTf0IEUJRsfSa873vl6n29lFq+GCqF1I+mB5PSyLFvgHv6hG5Hd14PAHTKhY+xzCgOwwRZxygPwNET0UiO9ynH0p3j7GAFEs+VSjl4ArhHJbySohRLfm6B7FxxYJLJxJlQr5UdD+5Vs0nM6CehSZZNYw4FzcpYoL6nS+wGGSNKLVLXgbgvzAbT4B1J4GMS16IKMlo5S/dzM/NM4NI+a1Fuk4qwaewoHqGp78vgp+SkuhLyAVhI2Or50Id4LlHwRon9o7JT3D2pibchFvFi2VTEx6cLX/qorW2YGSSmnu9+M8teW9DIRH1TfaZnEZxLj8bZpaifY79SSOqt91sFQXTJq9I900lpxppnEVA16MYM8rtIIXzZfGJqFs2nAWz+3TuBsImQNS+8qOppi/VI0kFrbVEqw64Yk0o78XodONzVDm3yWosvh7zeBZNPhq5tga0T4Ph73N08+jZHd28btsOsJCiynrZiFNpXcH+QRAaq3O+7n19uADqUXIZ7u6uFivdNYIEVgGasSkHvx9addQR3XPQtLMxxYvq+6HgIlhHS2DWNfgfTCTD2aRszTsxeiksnZG3v9ovceXcyM7yH/WWo2UrvhBNuCS6uaB3bdd+URwyGM7nZj9azP4KrCQEIM3xJRx3SG8nqyuKRDoUymwEb+eAcadZvwaltAn731CTEGHIvh80AawMO5RySPJJTc6tcG8LcX9M80xSKWEHLFN3XQ1gzLnIipjfgRyeOwehZIF+LkeUElsy6oDdsECtWi6doYDCRqjCCOKyyuelXA5PPUEIcOnMvDwjNfaJTabg8Ha0Bbz/u+8IssisfGeDFSTcVebyVjsLxfmg6LmTFuRzZ6OXfetKnDzzvPamJumYelDuzMhcdu9mlmLbv9PlGenk4Tj97P7jBkWq62DRlTdm5JdFWzO2QKz9gJwkC7j6CG5K8uJ00v0bCHRZj4PfM3mCOEdEWONRULAcptTl5yXB7Zij43xF7ro1UBX9mmABR/KOd3rAYqR+OQwLWao9MXVS1y+0OKo0FlXuirKuPaY1BQbY3Vo05Gf/+N+u4rDcFBQqiCrYhgRAEjvVW9eNCaOsukcJWEaDuo/pWCYGJLadm4ssTCPvVVEJNBfVXAcTIxH4EFtWFMJUy5of50QNXNZBl+oRuFIkdbt04DeU6j2A3vzzP+IkMahLD6zBVJv+xRBIc5fODvnJMmJRMI8kcyMFqxpeWZAHxC68tGFNyl6yyGN95SwNYXwDSIQCPlL9bzjZaWNWvs5puiP2lbEBlDw5vCHtVmb/sD8QBgOhRassChwM5o5g4lhlD4u86wmdmVmhmEXnCyLeQJ0jYIhFLOLeePlM3LYCg7SB3IELT/aIfrtQHnzWOYz3Y4eqAPgTMDPLENq4+eUh1m7SdbAHh23FY36Z6r99oi5CkraGhE/9QvAgn2vfHLG1fF8XAndiq5eV1ISfGg+JgPzm7Q4Ae8o4br7d4GtpSI6C91+nUSOKuh5IssW62489X1eqEBF5g9pHLzs4CRXm3NKq/J+58K84xO2SnEClawn2f5w0za4Fa7iWPWgOMZqwJ8K3px+ALOHpRtlqdsv+oKB/+IeMphpq8iJEsmtTYG7N2w/3tceRcthtt+wdVOVdKiEo5c4n7cuJHqLH1QUuj2qJ56NiT4/h7nALriMZAtLEmKuhyD9I1tzadhNK9X+31I6ncVfogkVC1PsgMD1xb0y+x6nxS4/sAnyGzoPp7FtN6xk39YWi7wGQP5wudqUg5wuH9KjogOlrSttAZXWVGgOhjt5uWTghsnphiuGtdoTNwV525WnQP8k0VfqR+yIk//VjooxhjV81fiuMJnZkY1NyLfkMFAkWrdphpBB4TnEGNOqVnkKgRox5FnHHl/P3a5JPrWMrBzF1ZPIS4Sxo1FYIrytUWuCvkbVHGTuX5FZFkOFvH8qNrWn4RhA0rH5VB+8o/MLAEwRPWKbJEfq+wHPMancbRAH0YqBl0qa42yyNgwGWc/RwGEe61B874f1D6RTOFCGGYf1TYgUbgK2KKc4zm/25dz3GhVpFqs6x4yhZBbiy/6FD1vXW/aIcDiSUoIhwrUtxuGGZijb47Jz8JfUTblzx4eNPbXeYpygkQo1xXonjeouTuJvAH/zH+FK50zOLAtbN9AO6xjfX09CsjKitMVlHWmmQybLoBHBPkC5IbAZxvs3cH1VAcy2X90WL6y/0SXNsGeLBdr1OWVuYg+/wUNiR7QnP2ec7jNrZZOosT6Olwn02Dh6zSwKoDnMFLfk7lBO0p9mWjex7gEFXNfxFO19qmaoISUZEgdTuy7sHgrD/36o3XeFdzLFoFnOJa4yaENBXdTSmVZacz+5IGdVg==",yw=(i=>{let e=new Uint8Array(65536);for(let t=0;t<65536;t++)e[t]=i.charCodeAt((t>>9)%64*256+t%256);return e})(atob(bw)),Sw=yw,Mw=parseInt("187".replace(/\D+/g,"")),Aw=Mw>=162?class extends mt{constructor(i=1,e=1,t=1,n={}){super(i,e,{...n,count:t}),this.isWebGLMultipleRenderTargets=!0}}:class extends mt{constructor(i=1,e=1,t=1,n={}){super(i,e,n),this.isWebGLMultipleRenderTargets=!0;let s=this.texture;this.texture=[];for(let r=0;r<t;r++)this.texture[r]=s.clone(),this.texture[r].isRenderTargetTexture=!0}setSize(i,e,t=1){if(this.width!==i||this.height!==e||this.depth!==t){this.width=i,this.height=e,this.depth=t;for(let n=0,s=this.texture.length;n<s;n++)this.texture[n].image.width=i,this.texture[n].image.height=e,this.texture[n].image.depth=t;this.dispose()}this.viewport.set(0,0,i,e),this.scissor.set(0,0,i,e)}copy(i){this.dispose(),this.width=i.width,this.height=i.height,this.depth=i.depth,this.scissor.copy(i.scissor),this.scissorTest=i.scissorTest,this.viewport.copy(i.viewport),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,i.depthTexture!==null&&(this.depthTexture=i.depthTexture.clone()),this.texture.length=0;for(let e=0,t=i.texture.length;e<t;e++)this.texture[e]=i.texture[e].clone(),this.texture[e].isRenderTargetTexture=!0;return this}};function ev(i,e,t){if(e.getQueryParameter(i,e.QUERY_RESULT_AVAILABLE)){let r=e.getQueryParameter(i,e.QUERY_RESULT)/1e6;t.lastTime=t.lastTime===0?r:t.timeRollingAverage*t.lastTime+(1-t.timeRollingAverage)*r}else setTimeout(()=>{ev(i,e,t)},1)}var Gl=class extends qi{constructor(e,t,n=512,s=512){super(),this.width=Math.floor(n),this.height=Math.floor(s),this.clear=!0,this._neuralReplaced={},this.camera=t,this.scene=e,this.autosetGamma=!0,this.configuration=new Proxy({aoSamples:16,aoRadius:5,aoTones:0,denoiseSamples:8,denoiseRadius:12,distanceFalloff:1,intensity:5,denoiseIterations:2,renderMode:0,biasOffset:0,biasMultiplier:0,color:new Ne(0,0,0),gammaCorrection:!0,depthBufferType:Yi.Default,screenSpaceRadius:!1,halfRes:!1,depthAwareUpsampling:!0,colorMultiply:!0,transparencyAware:!1,accumulate:!1,neuralDenoise:!1,depthMips:!0},{set:(r,a,o)=>{if(a==="depthAwareUpsampling")return fw(o),!0;let l=r.neuralDenoise?cw(a,o):null;if(l)return console.error(l),!0;let c=r[a];if(r[a]=o,o.equals?o.equals(c)||this.firstFrame():c!==o&&this.firstFrame(),a==="aoSamples"&&c!==o&&(this.configureAOPass(this.configuration.depthBufferType,this.camera.isOrthographicCamera),r.neuralDenoise&&this.configureDenoisePass(this.configuration.depthBufferType,this.camera.isOrthographicCamera)),a==="denoiseSamples"&&c!==o&&this.configureDenoisePass(this.configuration.depthBufferType,this.camera.isOrthographicCamera),a==="neuralDenoise"&&c!==o){let u=r.aoSamples;o?this._neuralReplaced=uw(r):(hw(r,this._neuralReplaced),this._neuralReplaced={}),r.aoSamples!==u&&this.configureAOPass(this.configuration.depthBufferType,this.camera.isOrthographicCamera),this.configureDenoisePass(this.configuration.depthBufferType,this.camera.isOrthographicCamera)}return a==="halfRes"&&c!==o&&(this.configureAOPass(this.configuration.depthBufferType,this.camera.isOrthographicCamera),r.neuralDenoise&&this.configureDenoisePass(this.configuration.depthBufferType,this.camera.isOrthographicCamera),this.configureHalfResTargets(),this.configureEffectCompositer(this.configuration.depthBufferType,this.camera.isOrthographicCamera),this.setSize(this.width,this.height)),a==="gammaCorrection"&&(this.autosetGamma=!1),a==="transparencyAware"&&c!==o&&(this.autoDetectTransparency=!1,this.configureTransparencyTarget()),!0}}),this.depthMipsSupported=!0,this.depthMipAtlas=new Jd,this.samples=[],this.samplesDenoise=[],this.autoDetectTransparency=!0,this.frames=0,this.lastViewMatrix=new Ve,this.lastProjectionMatrix=new Ve,this.configureEffectCompositer(this.configuration.depthBufferType),this.configureSampleDependentPasses(),this.configureHalfResTargets(),this.detectTransparency(),this.configureTransparencyTarget(),this.copyQuad=new Os(new ht({uniforms:{tDiffuse:{value:null}},depthWrite:!1,depthTest:!1,vertexShader:`
            varying vec2 vUv;
            void main() {
                vUv = uv;
                gl_Position = vec4(position, 1);
            }
            `,fragmentShader:`
            uniform sampler2D tDiffuse;
            varying vec2 vUv;
            void main() {
                gl_FragColor = texture2D(tDiffuse, vUv);
            }
            `})),this.writeTargetInternal=new mt(this.width,this.height,{minFilter:Et,magFilter:Et,depthBuffer:!1,format:_i}),this.readTargetInternal=new mt(this.width,this.height,{minFilter:Et,magFilter:Et,depthBuffer:!1,format:_i}),this.outputTargetInternal=new mt(this.width,this.height,{minFilter:Et,magFilter:Et,depthBuffer:!1}),this.accumulationRenderTarget=new mt(this.width,this.height,{minFilter:Et,magFilter:Et,depthBuffer:!1,format:_i,type:wi,stencilBuffer:!1,depthBuffer:!1,alpha:!0}),this.accumulationQuad=new Os(new ht({uniforms:{frame:{value:0},tDiffuse:{value:null}},transparent:!0,opacity:1,vertexShader:`
             varying vec2 vUv;
             void main() {
                 vUv = uv;
                 gl_Position = vec4(position, 1);
             }`,fragmentShader:`
             uniform sampler2D tDiffuse;
             uniform float frame;
                varying vec2 vUv;
                void main() {
                    vec4 color = texture2D(tDiffuse, vUv);
                    gl_FragColor = vec4(color.rgb, 1.0 / (frame + 1.0));
                }
                `})),this.bluenoise=new _s(Sw,128,128),this.bluenoise.colorSpace=dn,this.bluenoise.wrapS=hn,this.bluenoise.wrapT=hn,this.bluenoise.minFilter=Lt,this.bluenoise.magFilter=Lt,this.bluenoise.needsUpdate=!0,this.lastTime=0,this.timeRollingAverage=.99,this.needsDepthTexture=!0,this.needsSwap=!0,this._r=new ae,this._c=new Ne}configureDepthDownsample(){let e={...xw};this.configuration.depthBufferType===Yi.Reverse&&(e.fragmentShader=`#define REVERSEDEPTH
`+e.fragmentShader),this.depthDownsampleQuad?.dispose(),this.depthDownsampleQuad=new Os(new ht(e))}configureHalfResTargets(){this.firstFrame(),this.configuration.halfRes?(this.depthDownsampleTarget=new Aw(Math.floor(this.width/2),Math.floor(this.height/2),2),"187"<=161&&(this.depthDownsampleTarget.textures=this.depthDownsampleTarget.texture),this.depthDownsampleTarget.textures[0].format=ca,this.depthDownsampleTarget.textures[0].type=Ni,this.depthDownsampleTarget.textures[0].minFilter=Lt,this.depthDownsampleTarget.textures[0].magFilter=Lt,this.depthDownsampleTarget.textures[0].depthBuffer=!1,this.depthDownsampleTarget.textures[1].format=_i,this.depthDownsampleTarget.textures[1].type=wi,this.depthDownsampleTarget.textures[1].minFilter=Lt,this.depthDownsampleTarget.textures[1].magFilter=Lt,this.depthDownsampleTarget.textures[1].depthBuffer=!1,this.configureDepthDownsample()):(this.depthDownsampleTarget&&(this.depthDownsampleTarget.dispose(),this.depthDownsampleTarget=null),this.depthDownsampleQuad&&(this.depthDownsampleQuad.dispose(),this.depthDownsampleQuad=null))}detectTransparency(){if(this.autoDetectTransparency){let e=!1;this.scene.traverse(t=>{t.material&&t.material.transparent&&(e=!0)}),e&&(this.configuration.transparencyAware=!0)}}configureTransparencyTarget(){this.configuration.transparencyAware?(this.transparencyRenderTargetDWFalse=new mt(this.width,this.height,{minFilter:Et,magFilter:Lt,type:wi,format:_i}),this.transparencyRenderTargetDWTrue=new mt(this.width,this.height,{minFilter:Et,magFilter:Lt,type:wi,format:_i}),this.transparencyRenderTargetDWTrue.depthTexture=new fn(this.width,this.height,On),this.depthCopyPass=new Os(new ht({uniforms:{depthTexture:{value:this.depthTexture},reverseDepthBuffer:{value:this.configuration.depthBufferType===Yi.Reverse}},vertexShader:`
            varying vec2 vUv;
            void main() {
                vUv = uv;
                gl_Position = vec4(position, 1);
            }`,fragmentShader:`
            uniform sampler2D depthTexture;
            uniform bool reverseDepthBuffer;
            varying vec2 vUv;
            void main() {
                if (reverseDepthBuffer) {
               float d = 1.0 - texture2D(depthTexture, vUv).r;
           
               d += 0.00001;
               gl_FragDepth = 1.0 - d;
            } else {
                float d = texture2D(depthTexture, vUv).r;
                d += 0.00001;
                gl_FragDepth = d;
            }
               gl_FragColor = vec4(0.0, 0.0, 0.0, 0.0);
            }
            `}))):(this.transparencyRenderTargetDWFalse&&(this.transparencyRenderTargetDWFalse.dispose(),this.transparencyRenderTargetDWFalse=null),this.transparencyRenderTargetDWTrue&&(this.transparencyRenderTargetDWTrue.dispose(),this.transparencyRenderTargetDWTrue=null),this.depthCopyPass&&(this.depthCopyPass.dispose(),this.depthCopyPass=null))}renderTransparency(e){let t=this.scene.background,n=e.getClearColor(new Ne),s=e.getClearAlpha(),r=new Map,a=e.autoClearDepth;this.scene.traverse(o=>{r.set(o,o.visible)}),this.scene.background=null,e.autoClearDepth=!1,e.setClearColor(new Ne(0,0,0),0),this.depthCopyPass.material.uniforms.depthTexture.value=this.depthTexture,this.depthCopyPass.material.uniforms.reverseDepthBuffer.value=this.configuration.depthBufferType===Yi.Reverse,e.setRenderTarget(this.transparencyRenderTargetDWFalse),this.scene.traverse(o=>{o.material&&(o.visible=r.get(o)&&(o.material.transparent&&!o.material.depthWrite&&!o.userData.treatAsOpaque||!!o.userData.cannotReceiveAO))}),e.clear(!0,!0,!0),this.depthCopyPass.render(e),e.render(this.scene,this.camera),e.setRenderTarget(this.transparencyRenderTargetDWTrue),this.scene.traverse(o=>{o.material&&(o.visible=r.get(o)&&o.material.transparent&&o.material.depthWrite&&!o.userData.treatAsOpaque)}),e.clear(!0,!0,!0),this.depthCopyPass.render(e),e.render(this.scene,this.camera),this.scene.traverse(o=>{o.visible=r.get(o)}),e.setClearColor(n,s),this.scene.background=t,e.autoClearDepth=a}configureSampleDependentPasses(){this.configureAOPass(this.configuration.depthBufferType,this.camera.isOrthographicCamera),this.configureDenoisePass(this.configuration.depthBufferType,this.camera.isOrthographicCamera)}configureAOPass(e=Yi.Default,t=!1){this.firstFrame(),this.samples=this.generateHemisphereSamples(this.configuration.aoSamples);let n={...ZT};n.fragmentShader=n.fragmentShader.replace("16",this.configuration.aoSamples).replace("16.0",this.configuration.aoSamples+".0"),e===Yi.Log?n.fragmentShader=`#define LOGDEPTH
`+n.fragmentShader:e===Yi.Reverse&&(n.fragmentShader=`#define REVERSEDEPTH
`+n.fragmentShader),t&&(n.fragmentShader=`#define ORTHO
`+n.fragmentShader),this.configuration.halfRes&&(n.fragmentShader=`#define HALFRES
`+n.fragmentShader),this.depthMipsSupported&&(n.fragmentShader=`#define DEPTH_MIP
`+n.fragmentShader),this.effectShaderQuad?(this.effectShaderQuad.material.dispose(),this.effectShaderQuad.material=new ht(n)):this.effectShaderQuad=new Os(new ht(n))}configureDenoisePass(e=Yi.Default,t=!1){this.firstFrame(),this.samplesDenoise=this.generateDenoiseSamples(this.configuration.denoiseSamples,11);let n={...$T};n.fragmentShader=n.fragmentShader.replace("__N8AO_DENOISE_SAMPLES__",this.configuration.denoiseSamples);let s=this.configuration.neuralDenoise?aw(this.configuration.aoSamples,this.configuration.denoiseSamples,this.configuration.halfRes):null;e===Yi.Log?n.fragmentShader=`#define LOGDEPTH
`+n.fragmentShader:e===Yi.Reverse&&(n.fragmentShader=`#define REVERSEDEPTH
`+n.fragmentShader),t&&(n.fragmentShader=`#define ORTHO
`+n.fragmentShader),this.standardDenoiseMaterial&&this.standardDenoiseMaterial.dispose(),this.neuralDenoiseMaterial&&this.neuralDenoiseMaterial.dispose(),this.standardDenoiseMaterial=new ht({...n,fragmentShader:n.fragmentShader.replace("__N8AO_NEURAL_DENOISE__","")}),this.neuralDenoiseMaterial=s?new ht({...n,glslVersion:Dl,fragmentShader:`#define NEURAL_DENOISE
layout(location = 0) out highp vec4 neuralFragColor;
#define gl_FragColor neuralFragColor
`+n.fragmentShader.replace("__N8AO_NEURAL_DENOISE__",s)}):null,this.poissonBlurQuad?this.poissonBlurQuad.material=this.standardDenoiseMaterial:this.poissonBlurQuad=new Os(this.standardDenoiseMaterial)}shouldUseNeuralDenoise(){return!!this.configuration.neuralDenoise&&this.neuralDenoiseMaterial!==null}get effectiveConfiguration(){return dw(this)}configureEffectCompositer(e=Yi.Default,t=!1){this.firstFrame();let n={...JT};e===Yi.Log?n.fragmentShader=`#define LOGDEPTH
`+n.fragmentShader:e===Yi.Reverse&&(n.fragmentShader=`#define REVERSEDEPTH
`+n.fragmentShader),t&&(n.fragmentShader=`#define ORTHO
`+n.fragmentShader),this.configuration.halfRes&&(n.fragmentShader=`#define HALFRES
`+n.fragmentShader),this.standardCompositerMaterial?.dispose(),this.neuralCompositerMaterial?.dispose(),this.standardCompositerMaterial=new ht({...n,fragmentShader:n.fragmentShader.replace("__N8AO_NEURAL_UPSAMPLE__","")}),this.neuralCompositerMaterial=this.configuration.halfRes?new ht({...n,fragmentShader:`#define NEURAL_UPSAMPLE
`+n.fragmentShader.replace("__N8AO_NEURAL_UPSAMPLE__",vw)}):null,this.effectCompositerQuad?this.effectCompositerQuad.material=this.standardCompositerMaterial:this.effectCompositerQuad=new Os(this.standardCompositerMaterial)}generateHemisphereSamples(e){let t=[];for(let n=0;n<e;n++){let s=2.399963*n,r=Math.sqrt(n+.5)/Math.sqrt(e),a=r*Math.cos(s),o=r*Math.sin(s),l=Math.sqrt(1-(a*a+o*o));t.push(new O(a,o,l))}return t}generateDenoiseSamples(e,t){let n=2*Math.PI*t/e,s=1/e,r=s,a=[],o=s,l=0;for(let c=0;c<e;c++)a.push(new ae(Math.cos(l),Math.sin(l)).multiplyScalar(Math.pow(o,.75))),o+=r,l+=n;return a}setSize(e,t){this.firstFrame(),this.width=Math.floor(e),this.height=Math.floor(t);let n=this.configuration.halfRes?Math.floor(this.width/2):this.width,s=this.configuration.halfRes?Math.floor(this.height/2):this.height;this.writeTargetInternal.setSize(n,s),this.readTargetInternal.setSize(n,s),this.accumulationRenderTarget.setSize(n,s),this.configuration.halfRes&&this.depthDownsampleTarget.setSize(n,s),this.configuration.transparencyAware&&(this.transparencyRenderTargetDWFalse.setSize(this.width,this.height),this.transparencyRenderTargetDWTrue.setSize(this.width,this.height)),this.outputTargetInternal.setSize(this.width,this.height)}setDepthTexture(e){this.depthTexture=e}firstFrame(){this.needsFrame=!0}render(e,t,n){let s=e.xr.enabled;e.xr.enabled=!1;let a=e.capabilities.reversedDepthBuffer===!0||e.capabilities.reverseDepthBuffer===!0?Yi.Reverse:e.capabilities.logarithmicDepthBuffer?Yi.Log:Yi.Default;this.configuration.depthBufferType!==a&&(this.configuration.depthBufferType=a,this.configureAOPass(this.configuration.depthBufferType,this.camera.isOrthographicCamera),this.configureDenoisePass(this.configuration.depthBufferType,this.camera.isOrthographicCamera),this.configureEffectCompositer(this.configuration.depthBufferType,this.camera.isOrthographicCamera),this.configuration.halfRes&&this.configureDepthDownsample());let o=!!this.configuration.depthMips&&e.extensions.has("EXT_color_buffer_float");this.depthMipsSupported!==o&&(this.depthMipsSupported=o,this.configureAOPass(this.configuration.depthBufferType,this.camera.isOrthographicCamera),o||(this.effectShaderQuad.material.uniforms.depthMipAtlas.value=null,this.depthMipAtlas.releaseTarget())),this.detectTransparency(),(t.texture.type!==this.outputTargetInternal.texture.type||t.texture.format!==this.outputTargetInternal.texture.format)&&(this.outputTargetInternal.texture.type=t.texture.type,this.outputTargetInternal.texture.format=t.texture.format,this.outputTargetInternal.texture.needsUpdate=!0),this.camera.updateMatrixWorld(),this.lastViewMatrix.equals(this.camera.matrixWorldInverse)&&this.lastProjectionMatrix.equals(this.camera.projectionMatrix)&&this.configuration.accumulate&&!this.needsFrame?this.frame++:(this.configuration.accumulate&&(e.setRenderTarget(this.accumulationRenderTarget),e.clear(!0,!0,!0)),this.frame=0,this.needsFrame=!1),this.lastViewMatrix.copy(this.camera.matrixWorldInverse),this.lastProjectionMatrix.copy(this.camera.projectionMatrix);let l,c,u;this.debugMode&&(l=e.getContext(),c=l.getExtension("EXT_disjoint_timer_query_webgl2"),c===null&&(console.error("EXT_disjoint_timer_query_webgl2 not available, disabling debug mode."),this.debugMode=!1)),this.debugMode&&(u=l.createQuery(),l.beginQuery(c.TIME_ELAPSED_EXT,u)),this.configuration.transparencyAware&&this.renderTransparency(e),this._r.set(this.width,this.height);let h=this.configuration.aoRadius;if(this.configuration.halfRes&&this.configuration.screenSpaceRadius&&(h*=.5),this.frame<1024/this.configuration.aoSamples){if(this.configuration.halfRes&&(e.setRenderTarget(this.depthDownsampleTarget),this.depthDownsampleQuad.material.uniforms.sceneDepth.value=this.depthTexture,this.depthDownsampleQuad.material.uniforms.resolution.value=this._r,this.depthDownsampleQuad.material.uniforms.near.value=this.camera.near,this.depthDownsampleQuad.material.uniforms.far.value=this.camera.far,this.depthDownsampleQuad.material.uniforms.projectionMatrixInv.value=this.camera.projectionMatrixInverse,this.depthDownsampleQuad.material.uniforms.projMat.value=this.camera.projectionMatrix,this.depthDownsampleQuad.material.uniforms.viewMatrixInv.value=this.camera.matrixWorld,this.depthDownsampleQuad.material.uniforms.logDepth.value=this.configuration.depthBufferType===Yi.Log,this.depthDownsampleQuad.material.uniforms.ortho.value=this.camera.isOrthographicCamera,this.depthDownsampleQuad.render(e)),this.depthMipsSupported){let d=this.configuration.halfRes?this.depthDownsampleTarget.textures[0]:this.depthTexture,m=this.configuration.halfRes?Math.floor(this._r.x/2):this._r.x,b=this.configuration.halfRes?Math.floor(this._r.y/2):this._r.y;this.depthMipAtlas.update(e,d,m,b),this.effectShaderQuad.material.uniforms.depthMipAtlas.value=this.depthMipAtlas.target.texture,this.effectShaderQuad.material.uniforms.depthMipLevels.value=this.depthMipAtlas.levels}this.effectShaderQuad.material.uniforms.sceneDiffuse.value=t.texture,this.effectShaderQuad.material.uniforms.sceneDepth.value=this.configuration.halfRes?this.depthDownsampleTarget.textures[0]:this.depthTexture,this.effectShaderQuad.material.uniforms.sceneNormal.value=this.configuration.halfRes?this.depthDownsampleTarget.textures[1]:null,this.effectShaderQuad.material.uniforms.projMat.value=this.camera.projectionMatrix,this.effectShaderQuad.material.uniforms.viewMat.value=this.camera.matrixWorldInverse,this.effectShaderQuad.material.uniforms.projViewMat.value=this.camera.projectionMatrix.clone().multiply(this.camera.matrixWorldInverse.clone()),this.effectShaderQuad.material.uniforms.projectionMatrixInv.value=this.camera.projectionMatrixInverse,this.effectShaderQuad.material.uniforms.viewMatrixInv.value=this.camera.matrixWorld,this.effectShaderQuad.material.uniforms.cameraPos.value=this.camera.getWorldPosition(new O),this.effectShaderQuad.material.uniforms.biasAdjustment.value=new ae(this.configuration.biasOffset,this.configuration.biasMultiplier),this.effectShaderQuad.material.uniforms.resolution.value=this.configuration.halfRes?this._r.clone().multiplyScalar(.5).floor():this._r,this.effectShaderQuad.material.uniforms.time.value=performance.now()/1e3,this.effectShaderQuad.material.uniforms.samples.value=this.samples,this.effectShaderQuad.material.uniforms.bluenoise.value=this.bluenoise,this.effectShaderQuad.material.uniforms.radius.value=h,this.effectShaderQuad.material.uniforms.distanceFalloff.value=this.configuration.distanceFalloff,this.effectShaderQuad.material.uniforms.near.value=this.camera.near,this.effectShaderQuad.material.uniforms.far.value=this.camera.far,this.effectShaderQuad.material.uniforms.ortho.value=this.camera.isOrthographicCamera,this.effectShaderQuad.material.uniforms.screenSpaceRadius.value=this.configuration.screenSpaceRadius,this.effectShaderQuad.material.uniforms.frame.value=this.frame,e.setRenderTarget(this.writeTargetInternal),this.effectShaderQuad.render(e);let f=this.shouldUseNeuralDenoise();for(let d=0;d<this.configuration.denoiseIterations;d++)[this.writeTargetInternal,this.readTargetInternal]=[this.readTargetInternal,this.writeTargetInternal],this.poissonBlurQuad.material=f&&d===1?this.neuralDenoiseMaterial:this.standardDenoiseMaterial,this.poissonBlurQuad.material.uniforms.tDiffuse.value=this.readTargetInternal.texture,this.poissonBlurQuad.material.uniforms.sceneDepth.value=this.configuration.halfRes?this.depthDownsampleTarget.textures[0]:this.depthTexture,this.poissonBlurQuad.material.uniforms.projMat.value=this.camera.projectionMatrix,this.poissonBlurQuad.material.uniforms.viewMat.value=this.camera.matrixWorldInverse,this.poissonBlurQuad.material.uniforms.projectionMatrixInv.value=this.camera.projectionMatrixInverse,this.poissonBlurQuad.material.uniforms.viewMatrixInv.value=this.camera.matrixWorld,this.poissonBlurQuad.material.uniforms.cameraPos.value=this.camera.getWorldPosition(new O),this.poissonBlurQuad.material.uniforms.resolution.value=this.configuration.halfRes?this._r.clone().multiplyScalar(.5).floor():this._r,this.poissonBlurQuad.material.uniforms.time.value=performance.now()/1e3,this.poissonBlurQuad.material.uniforms.blueNoise.value=this.bluenoise,this.poissonBlurQuad.material.uniforms.radius.value=this.configuration.denoiseRadius*(this.configuration.halfRes&&!f?.5:1),this.poissonBlurQuad.material.uniforms.worldRadius.value=h,this.poissonBlurQuad.material.uniforms.distanceFalloff.value=this.configuration.distanceFalloff,this.poissonBlurQuad.material.uniforms.index.value=d,this.poissonBlurQuad.material.uniforms.poissonDisk.value=this.samplesDenoise,this.poissonBlurQuad.material.uniforms.near.value=this.camera.near,this.poissonBlurQuad.material.uniforms.far.value=this.camera.far,this.poissonBlurQuad.material.uniforms.screenSpaceRadius.value=this.configuration.screenSpaceRadius,e.setRenderTarget(this.writeTargetInternal),this.poissonBlurQuad.render(e);if(this.configuration.accumulate){e.setRenderTarget(this.accumulationRenderTarget);let d=e.autoClear;e.autoClear=!1,this.accumulationQuad.material.uniforms.tDiffuse.value=this.writeTargetInternal.texture,this.accumulationQuad.material.uniforms.frame.value=this.frame,this.accumulationQuad.render(e),e.autoClear=d}}this.effectCompositerQuad.material=this.neuralCompositerMaterial&&this.shouldUseNeuralDenoise()?this.neuralCompositerMaterial:this.standardCompositerMaterial,this.configuration.transparencyAware&&(this.effectCompositerQuad.material.uniforms.transparencyDWFalse.value=this.transparencyRenderTargetDWFalse.texture,this.effectCompositerQuad.material.uniforms.transparencyDWTrue.value=this.transparencyRenderTargetDWTrue.texture,this.effectCompositerQuad.material.uniforms.transparencyDWTrueDepth.value=this.transparencyRenderTargetDWTrue.depthTexture,this.effectCompositerQuad.material.uniforms.transparencyAware.value=!0),this.effectCompositerQuad.material.uniforms.sceneDiffuse.value=t.texture,this.effectCompositerQuad.material.uniforms.sceneDepth.value=this.depthTexture,this.effectCompositerQuad.material.uniforms.aoTones.value=this.configuration.aoTones,this.effectCompositerQuad.material.uniforms.near.value=this.camera.near,this.effectCompositerQuad.material.uniforms.far.value=this.camera.far,this.effectCompositerQuad.material.uniforms.projectionMatrixInv.value=this.camera.projectionMatrixInverse,this.effectCompositerQuad.material.uniforms.ortho.value=this.camera.isOrthographicCamera,this.effectCompositerQuad.material.uniforms.downsampledDepth.value=this.configuration.halfRes?this.depthDownsampleTarget.textures[0]:this.depthTexture,this.effectCompositerQuad.material.uniforms.resolution.value=this._r,this.effectCompositerQuad.material.uniforms.blueNoise.value=this.bluenoise,this.effectCompositerQuad.material.uniforms.intensity.value=this.configuration.intensity,this.effectCompositerQuad.material.uniforms.renderMode.value=this.configuration.renderMode,this.effectCompositerQuad.material.uniforms.screenSpaceRadius.value=this.configuration.screenSpaceRadius,this.effectCompositerQuad.material.uniforms.radius.value=h,this.effectCompositerQuad.material.uniforms.distanceFalloff.value=this.configuration.distanceFalloff,this.effectCompositerQuad.material.uniforms.gammaCorrection.value=this.autosetGamma?this.renderToScreen:this.configuration.gammaCorrection,this.effectCompositerQuad.material.uniforms.tDiffuse.value=this.configuration.accumulate?this.accumulationRenderTarget.texture:this.writeTargetInternal.texture,this.effectCompositerQuad.material.uniforms.color.value=this._c.copy(this.configuration.color).convertSRGBToLinear(),this.effectCompositerQuad.material.uniforms.colorMultiply.value=this.configuration.colorMultiply,this.effectCompositerQuad.material.uniforms.fog.value=!!this.scene.fog,this.scene.fog&&(this.scene.fog.isFog?(this.effectCompositerQuad.material.uniforms.fogExp.value=!1,this.effectCompositerQuad.material.uniforms.fogNear.value=this.scene.fog.near,this.effectCompositerQuad.material.uniforms.fogFar.value=this.scene.fog.far):this.scene.fog.isFogExp2?(this.effectCompositerQuad.material.uniforms.fogExp.value=!0,this.effectCompositerQuad.material.uniforms.fogDensity.value=this.scene.fog.density):console.error(`Unsupported fog type ${this.scene.fog.constructor.name} in SSAOPass.`)),e.setRenderTarget(this.outputTargetInternal),this.effectCompositerQuad.render(e),e.setRenderTarget(this.renderToScreen?null:n),this.copyQuad.material.uniforms.tDiffuse.value=this.outputTargetInternal.texture,this.copyQuad.render(e),this.debugMode&&(l.endQuery(c.TIME_ELAPSED_EXT),ev(u,l,this)),e.xr.enabled=s}enableDebugMode(){this.debugMode=!0}disableDebugMode(){this.debugMode=!1}setDisplayMode(e){this.configuration.renderMode=["Combined","AO","No AO","Split","Split AO"].indexOf(e)}setQualityMode(e){e==="Performance"?(this.configuration.neuralDenoise=!1,this.configuration.aoSamples=8,this.configuration.denoiseSamples=4,this.configuration.denoiseRadius=12,this.configuration.denoiseIterations=2):e==="Low"?(this.configuration.neuralDenoise=!1,this.configuration.aoSamples=16,this.configuration.denoiseSamples=4,this.configuration.denoiseRadius=12,this.configuration.denoiseIterations=2):e==="Medium"?(this.configuration.neuralDenoise=!1,this.configuration.aoSamples=16,this.configuration.denoiseSamples=8,this.configuration.denoiseRadius=12,this.configuration.denoiseIterations=2):e==="High"?(this.configuration.neuralDenoise=!1,this.configuration.aoSamples=64,this.configuration.denoiseSamples=8,this.configuration.denoiseRadius=6,this.configuration.denoiseIterations=2):e==="Ultra"?(this.configuration.neuralDenoise=!1,this.configuration.aoSamples=64,this.configuration.denoiseSamples=16,this.configuration.denoiseRadius=6,this.configuration.denoiseIterations=2):["Neural-Performance","Neural-Low","Neural-Medium","Neural-High"].includes(e)&&(this.configuration.neuralDenoise=!0,[this.configuration.aoSamples,this.configuration.denoiseSamples]={"Neural-Performance":[8,4],"Neural-Low":[16,4],"Neural-Medium":[16,8],"Neural-High":[16,16]}[e])}};var Yi={Default:1,Log:2,Reverse:3};var ep=[],Tw=async(i,e)=>(i.image=await createImageBitmap(await(await fetch(e)).blob(),{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"}),i.needsUpdate=!0,i);function wo(i,e,t){let n=new ii;return n.flipY=!1,ep.push(Tw(n,new URL(`tex-30ad60a6/${i}.webp`,import.meta.url)).catch(()=>{})),n.wrapS=n.wrapT=hn,n.repeat.setScalar(e),n.anisotropy=8,t&&(n.colorSpace=dt),n}var ks=(i,e,t={},n=1)=>new sn({map:wo(i+"-diff",1/e,!0),normalMap:wo(i+"-nor",1/e),roughnessMap:wo(i+"-arm",1/e),normalScale:new ae(n,n),...t}),eh=wo("wear",.23),tp=wo("../img-6fe137c7/cards",1,!0),ip=wo("../img-6fe137c7/portal-game",1,!0),pn=(i,e,t=0,n={})=>new sn({color:i,roughness:e*1.5,roughnessMap:eh,metalness:t,userData:{plain:!0},...n}),$u=(i,e=1)=>new wt({color:new Ne(i).multiplyScalar(e)}),Ur=(i,e,t=.3)=>{let n=new Ti;return sn.prototype.copy.call(n,i),n.defines={STANDARD:"",PHYSICAL:""},n.clearcoat=e,n.clearcoatRoughness=t,n},tv=i=>(i.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 finish; varying vec4 vF;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vF=finish;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vF;`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor*=vF.x;`).replace("#include <metalnessmap_fragment>","float metalnessFactor=vF.y;").replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
#ifdef USE_CLEARCOAT
material.clearcoat=vF.z; material.clearcoatRoughness=clamp(vF.w+geometryRoughness,.0525,1.);
#endif`)},i),iv={color:16777215,roughness:1,metalness:1,roughnessMap:eh,vertexColors:!0},nv={MeshStandardMaterial:tv(new sn(iv)),MeshPhysicalMaterial:tv(new Ti({...iv,clearcoat:1}))},Jt={walnut:Ur(ks("walnut",9,{color:9401173,roughness:.95},.9),.28,.42),maple:Ur(ks("maple",1.6,{color:15775864,roughness:.8},.5),.35,.3),oak:Ur(ks("oak",3.4,{color:13215356,roughness:.95},1),.12,.5),ebony:pn(1182987,.22),brass:pn(14262862,.2,1),brassdark:pn(8215084,.34,1),steel:pn(13225684,.24,1),alu:pn(12172997,.36,1),iron:pn(5921894,.4,.95),gunmetal:pn(5461599,.34,.9),graphite:pn(1776929,.46,.15),black:pn(855568,.32),gloss:Ur(pn(526603,.16),1,.05),ivory:Ur(pn(13617080,.4),.5,.18),rubber:pn(1316119,.8),shadow:new sn({color:328708,roughness:1}),felt:ks("linen",.7,{color:1912873,roughness:1},.8),cloth:ks("linen",.55,{color:8004380,roughness:.95},1.2),leather:pn(3809304,.5),paper:new sn({color:15327178,roughness:.95}),stone:ks("concrete",3.2,{color:10721936,roughness:1},1.6),stonedark:ks("concrete",2.2,{color:7169376,roughness:1},1.8),concrete:ks("concrete",9,{color:7301734,roughness:1},1),panel:ks("plaster",3.3,{color:16777215,roughness:.82},.7),glaze:Ur(pn(1918800,.3),1,.12),moss:ks("concrete",.8,{color:6126133,roughness:1},2.2),ember:$u(16730642,3.2),hot:$u(16752714,5),bulb:$u(16767392,9),led:$u(9425151,2.4),glass:new Ti({color:16777215,roughness:.04,metalness:0,transparent:!0,opacity:.16,envMapIntensity:1.6})},np=i=>{let e=pn(11449531,.2,1),t={value:i};return e.name="blade",e.userData={heat:t},e.onBeforeCompile=n=>{n.uniforms.heat=t,n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
uniform float heat;`).replace("#include <emissivemap_fragment>","float h0=1.-smoothstep(.08,.72,vRoughnessMapUv.x/.23); totalEmissiveRadiance+=heat*(vec3(3.4,.62,.08)*pow(h0,2.2)+vec3(.5,.04,.0)*h0);")},e};Jt.blade=np(1);Jt.lava=new ht({uniforms:{t:{value:0},power:{value:1}},vertexShader:"varying vec2 q; void main(){ q=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`varying vec2 q; uniform float t,power; float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); } float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
    float f(vec2 p){ return n(p)*.55+n(p*2.1+3.)*.28+n(p*4.3+9.)*.17; } void main(){ vec2 p=q*1.7; float a=f(p+vec2(t*.05,-t*.03)+f(p*1.3-t*.04)*1.6), v=1.-abs(a*2.-1.); v=pow(smoothstep(.55,1.,v),1.5); float base=smoothstep(.25,.8,f(p*.8+t*.02)); gl_FragColor=vec4((vec3(.9,.09,.008)*(.35+base*1.5)+vec3(5.,1.55,.22)*v)*power,1.);
#include <tonemapping_fragment>
}`});var sp=()=>new ht({uniforms:{on:{value:1},t:{value:0}},vertexShader:"varying vec2 q; void main(){ q=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`varying vec2 q; uniform float on,t; float h(float n){ return fract(sin(n*91.7+3.1)*4375.85); } void main(){ float i=floor(q.x*2048.+.5)/2048.; if(i*.35+q.y*.65>on*1.02 || h(i+floor(t*.07+i*13.)*.37)>.68) discard; vec3 c=mix(vec3(1.,.3,.05),vec3(1.,.48,.16),h(i*3.)); c=mix(c,vec3(.55,.76,1.),step(.88,h(i*7.))); gl_FragColor=vec4(c*(.35+1.300*h(i*5.)*h(i*5.)),1.);
#include <tonemapping_fragment>
}`});Jt.window=sp();for(let i in Jt)Jt[i].name=i;var sv=ep,rv=Promise.all(ep),av=i=>(i.traverse(e=>{if(!e.isMesh)return;let t=Jt[e.material.name];t&&(e.material=t),e.castShadow=e.receiveShadow=!0}),i);var rp={},ww=new Nl().setMeshoptDecoder(Nd),ov=(i,e=()=>{})=>Promise.all(i.map(async t=>{rp[t]=(await ww.loadAsync(new URL(`models-cb2522c4/${t}.glb`,import.meta.url).href)).scene,av(rp[t]),e(t)})),es=i=>rp[i].clone(!0);function ap(i,e,t=!1){let n=0,s=0;for(let{geometry:x}of i)n+=x.attributes.position.count,s+=(x.index||x.attributes.position).count;let r=!t&&i.every(x=>x.material.userData.plain),a=new Float32Array(n*3),o=t?null:new Float32Array(n*3),l=t?null:new Float32Array(n*2),c=r?new Float32Array(n*3):null,u=r?new Float32Array(n*4):null,h=n>65535?new Uint32Array(s):new Uint16Array(s),f=new Ve,d=new ot,m=0,b=0;for(let x of i){let{position:S,normal:y,uv:T}=x.geometry.attributes,M=x.geometry.index,v=f.multiplyMatrices(e,x.matrixWorld).elements,A=d.getNormalMatrix(f).elements,I=f.determinant()<0,w=m,{color:E,roughness:D,metalness:B,clearcoat:P=0,clearcoatRoughness:V=0}=x.material;for(let J=0;J<S.count;J++,m++){let U=S.getX(J),X=S.getY(J),K=S.getZ(J),j=m*3;if(a[j]=v[0]*U+v[4]*X+v[8]*K+v[12],a[j+1]=v[1]*U+v[5]*X+v[9]*K+v[13],a[j+2]=v[2]*U+v[6]*X+v[10]*K+v[14],t)continue;let F=y.getX(J),C=y.getY(J),k=y.getZ(J),q=A[0]*F+A[3]*C+A[6]*k,ee=A[1]*F+A[4]*C+A[7]*k,Z=A[2]*F+A[5]*C+A[8]*k,se=Math.sqrt(q*q+ee*ee+Z*Z)||1;if(o[j]=q/se,o[j+1]=ee/se,o[j+2]=Z/se,T&&(l[m*2]=T.getX(J),l[m*2+1]=T.getY(J)),r){c[j]=E.r,c[j+1]=E.g,c[j+2]=E.b;let fe=m*4;u[fe]=D,u[fe+1]=B,u[fe+2]=P,u[fe+3]=V}}let z=M?M.count:S.count,H=M?.array;for(let J=0;J<z;J+=3,b+=3)h[b]=w+(H?H[J]:J),h[b+1+I]=w+(H?H[J+1]:J+1),h[b+2-I]=w+(H?H[J+2]:J+2)}let g=new Tt,p=(x,S,y)=>S&&g.setAttribute(x,new At(S,y));return p("position",a,3),p("normal",o,3),t&&g.setAttribute("normal",g.attributes.position),p("uv",l,2),p("color",c,3),p("finish",u,4),g.setIndex(new At(h,1)),g}var _o=new wt({colorWrite:!1,depthWrite:!1}),lp=i=>i.userData.plain?nv[i.type]:i,lv=(i,e)=>i.forEach(t=>{[...t.children].forEach(n=>{n.isMesh||e.attach(n)}),t.removeFromParent()});function op(i,e){let t=new Map;return i.traverse(n=>{if(!n.isMesh||n.isSkinnedMesh||Array.isArray(n.material)||e.has(n))return;let s=n.parent,r=!n.visible;for(;!e.has(s);)r||=!s.visible,s=s.parent;if(r)return;let a=s.uuid+lp(n.material).uuid+n.castShadow;t.has(a)||t.set(a,{home:s,list:[]}),t.get(a).list.push(n)}),[...t.values()]}var _w=i=>i.castShadow&&i.material.side===An&&!i.material.alphaTest&&!i.material.transparent;function cv(i){let e=i.geometry.index.count;return i.castShadow=!0,i.onBeforeShadow=()=>{i.geometry.drawRange.count=e},i.onBeforeRender=()=>{i.geometry.drawRange.count=0},i}function mn(i,e=[]){i.updateWorldMatrix(!0,!0);for(let{home:n,list:s}of op(i,new Set([i,...e]))){if(s.length<2&&!s[0].material.userData.plain)continue;let r=new Rt(ap(s,n.matrixWorld.clone().invert()),lp(s[0].material));r.castShadow=s[0].castShadow,r.receiveShadow=!0,lv(s,n),n.add(r)}i.updateWorldMatrix(!0,!0);let t=new Map;for(let{home:n,list:s}of op(i,new Set([i,...e])))for(let r of s)_w(r)&&t.set(n,[...t.get(n)||[],r]);for(let[n,s]of t)s.length<2||(s.forEach(r=>{r.castShadow=!1}),n.add(cv(new Rt(ap(s,n.matrixWorld.clone().invert(),!0),_o))))}var Ew={},Rw=i=>{let e=new Tt;return Object.assign(e.attributes,i.attributes),e.index=i.index,e.boundingSphere=i.boundingSphere,e};function uv(i,e,t){i.updateWorldMatrix(!0,!0);let n=i.matrixWorld.clone().invert(),s=new Jr(e),r=new Map([[_o,[]]]),a=op(i,new Set([i,...e])),o=new Map;for(let{home:u,list:h}of a){let f=lp(h[0].material);r.has(f)||r.set(f,[]);for(let d of h)o.set(d,Math.max(0,e.indexOf(u))),r.get(f).push(d),r.get(_o).push(d)}let l=Ew[t]||=new Map,c=(u,h)=>{let f=ap(h,n,u===_o),d=f.attributes.position.count,m=new Uint16Array(d*4),b=new Float32Array(d*4),g=0;for(let p of h)for(let x=p.geometry.attributes.position.count;x--;g++)m[g*4]=o.get(p),b[g*4]=1;return f.setAttribute("skinIndex",new At(m,4)),f.setAttribute("skinWeight",new At(b,4)),f.computeBoundingSphere(),f.boundingSphere.radius*=1.5,f};for(let[u,h]of r){l.has(u)||l.set(u,c(u,h));let f=new ir(u===_o?Rw(l.get(u)):l.get(u),u);f.boundingSphere=f.geometry.boundingSphere,f.receiveShadow=!0,f.frustumCulled=!1,u===_o&&cv(f),i.add(f),f.bind(s,i.matrixWorld)}a.forEach(({list:u,home:h})=>lv(u,h))}var jt=(i,e)=>{let t=i.getObjectByName(e);if(!t)throw new Error(`model part missing: ${e}`);return t};var{lerp:zs,clamp:LC}=Kn,cp={lean:0,twist:0,tilt:0,nod:0,look:0,bob:0,hipL:0,hipR:0,kneeL:.04,kneeR:.04,splay:.05,shL:.05,shR:.05,outL:.12,outR:.12,elL:.18,elR:.18,wrist:0},xt={sit:{hipL:1.42,hipR:1.42,kneeL:1.35,kneeR:1.35,splay:.16,bob:-.52,shL:.75,shR:.75,elL:.55,elR:.55,lean:.06},jump:{hipL:.75,hipR:-.1,kneeL:1.1,kneeR:.7,shL:1.5,shR:.6,outL:.7,outR:.7,elL:.5,elR:.5,lean:.12},guard:{hipL:.42,hipR:-.32,kneeL:.5,kneeR:.35,splay:.16,bob:-.07,lean:.16,twist:-.35,look:.3,shR:.85,elR:1.15,outR:.1,shL:.5,elL:1.2,outL:.25,wrist:.5},raise:{hipL:.3,hipR:-.3,kneeL:.35,kneeR:.3,splay:.14,bob:-.04,lean:-.12,twist:-.5,shR:2.6,elR:1.1,outR:.75,shL:.9,elL:1,wrist:-.3},slash:{hipL:.6,hipR:-.42,kneeL:.6,kneeR:.2,splay:.14,bob:-.1,lean:.42,twist:.55,shR:.75,elR:.12,outR:.05,shL:-.4,elL:.7,wrist:.9},parry:{hipL:.3,hipR:-.45,kneeL:.5,kneeR:.3,splay:.18,bob:-.08,lean:.02,twist:.1,shR:1.5,elR:1.35,outR:-.25,shL:1.25,elL:1.2,wrist:-1.1},wide:{hipL:.4,hipR:-.32,kneeL:.45,kneeR:.3,splay:.2,bob:-.07,lean:.06,twist:-1.05,look:.8,shR:1.25,elR:.7,outR:1.15,shL:.7,elL:1,wrist:.1},sweep:{hipL:.5,hipR:-.4,kneeL:.55,kneeR:.25,splay:.2,bob:-.1,lean:.24,twist:.95,look:-.5,shR:1.35,elR:.1,outR:-.35,shL:-.2,elL:.8,wrist:.5},hurt:{hipL:.7,hipR:.4,kneeL:.7,kneeR:.9,bob:-.16,lean:-.5,nod:-.35,shL:1.1,shR:.9,outL:.8,outR:.8,elL:.5,elR:.5},kneel:{hipL:1.35,hipR:.05,kneeL:1.4,kneeR:1.6,bob:-.46,lean:.5,nod:.5,shR:.9,elR:.3,shL:.3,wrist:.8},film:{shR:1.35,elR:.5,outR:-.12,shL:1.3,elL:.62,outL:-.18,nod:.04,wrist:0},press:{shR:.95,elR:.05,lean:.55,nod:.2,kneeL:.3,kneeR:.3,hipL:.3,hipR:.2,bob:-.05},wave:{shR:2.6,outR:.45,wrist:0},listen:{shL:.2,shR:.2,elL:.5,elR:.5,nod:.22,tilt:.05}};function up(i,e){return{hipL:Math.sin(i)*zs(.35,.95,e),hipR:-Math.sin(i)*zs(.35,.95,e),kneeL:.12+Math.max(0,Math.cos(i))*zs(.55,1.35,e),kneeR:.12+Math.max(0,-Math.cos(i))*zs(.55,1.35,e),shL:-Math.sin(i)*zs(.3,.95,e),shR:Math.sin(i)*zs(.3,.95,e),elL:zs(.3,1.35,e),elR:zs(.3,1.35,e),lean:zs(.03,.24,e),twist:Math.sin(i)*.16*e,bob:Math.abs(Math.cos(i))*zs(.02,.075,e)-.03}}var Cw={lean:.9,twist:.85,tilt:.8,nod:.6,look:.55,shL:.9,shR:.9,outL:.8,outR:.8,elL:.72,elR:.72,wrist:.66},Dw={nod:.7,look:.8,elL:.72,elR:.72,wrist:.62,outL:.75,outR:.75,bob:.62};function Eo(i="figure"){let e=new Vt,t=new Vt,n=es(i),s=E=>jt(n,E);e.add(t);let r=s("hips"),[a,o,l]=["spine","chest","head"].map(s),[c,u,h,f,d,m,b,g,p,x,S,y]=["shL","elL","haL","shR","elR","haR","hpL","knL","ftL","hpR","knR","ftR"].map(s),T=n.getObjectByName("eyes");n.getObjectByName("sword")?.removeFromParent(),t.add(r),uv(e,[t,r,a,o,l,c,u,h,f,d,m,b,g,p,x,S,y,...T?[T]:[]],i);let M={...cp},v=Object.fromEntries(Object.keys(cp).map(E=>[E,0])),A=2,I=0;function w(E){r.position.y=.98+E.bob,a.rotation.set(E.lean,E.twist,E.tilt),l.rotation.set(E.nod-E.lean*.5,E.look-E.twist*.6,0),c.rotation.set(-E.shL,0,E.outL),f.rotation.set(-E.shR,0,-E.outR),u.rotation.x=-E.elL,d.rotation.x=-E.elR,m.rotation.x=E.wrist,b.rotation.set(-E.hipL,0,E.splay),x.rotation.set(-E.hipR,0,-E.splay),g.rotation.x=E.kneeL,S.rotation.x=E.kneeR,p.rotation.x=E.hipL-E.kneeL,y.rotation.x=E.hipR-E.kneeR}return w(M),{root:e,body:t,head:l,chest:o,handL:h,handR:m,parts:{hips:r,chest:o},now:M,speed:v,pose(E,D,B=16){let P=Math.max(1,Math.ceil(D/.006)),V=D/P;for(let z in M){let H=B*1.35*(Cw[z]||1),J=Dw[z]||1,U=E[z]??cp[z];for(let X=0;X<P;X++)v[z]+=(H*H*(U-M[z])-2*J*H*v[z])*V,M[z]+=v[z]*V}w(M),T&&(A-=D,A<0&&(I=.13,A=Math.random()<.2?.22:1.8+Math.random()*4),I=Math.max(0,I-D),T.scale.y=I?Math.max(.08,Math.abs(I/.065-1)):1)}}}var ln=(i=0,e=10,t=1)=>({x:i,v:0,to(n,s,r=e){let a=Math.max(1,Math.ceil(s/.008)),o=s/a;for(let l=0;l<a;l++)this.v+=(r*r*(n-this.x)-2*t*r*this.v)*o,this.x+=this.v*o;return Math.abs(n-this.x)+Math.abs(this.v)<8e-4&&this.put(n),this.x},put(n){return this.x=n,this.v=0,n}});function hv(i){let e=[...i],t=[...i],n=i.map(s=>ln(s));return{ch:n,lead:e,get x(){return n.map(s=>s.x)},put(s){s.forEach((r,a)=>{e[a]=t[a]=r,n[a].put(r)})},to(s,r,a){let o=Math.max(1,Math.ceil(r/.005)),l=r/o,c=1-Math.exp(-l*a*1.7);s.forEach((u,h)=>{let f=t[h];for(let d=1;d<=o;d++)e[h]+=(f+(u-f)*d/o-e[h])*c,n[h].to(e[h],l,a);t[h]=u})}}}ft.lights_fragment_begin=ft.lights_fragment_begin.replaceAll("RE_Direct( directLight","if ( directLight.visible && directLight.color != vec3( 0. ) ) RE_Direct( directLight");var fv=11,pv="c/=max(1.-max(c.r,max(c.g,c.b)),.08);",mv=(i,e)=>`vec2 d=${e},e=vec2(d.x,-d.y);vec3 c=(texture2D(${i}+d)+texture2D(${i}-d)+texture2D(${i}+e)+texture2D(${i}-e)).rgb*.25;`,hp=class extends So{constructor(e){super("Open",`uniform float wide; void mainImage(const in vec4 at, const in vec2 uv, out vec4 to){ ${e?mv("inputBuffer,uv","texelSize*wide"):"vec3 c=at.rgb;"} ${pv} to=vec4(c,1.); }`,{uniforms:new Map([["wide",new et(0)]]),...e&&{attributes:Ns.CONVOLUTION}})}},Pw=i=>{let e=Math.sqrt((i+.5)/12),t=i*2.39996;return`textureLod( shadowMap, vec3( shadowCoord.xy + turn * vec2( ${(e*Math.cos(t)).toFixed(4)}, ${(e*Math.sin(t)).toFixed(4)} ), shadowCoord.z ), 0. )`},dv=(i,e)=>Array.from({length:e-i},(t,n)=>Pw(i+n)).join(" + ");ft.shadowmap_pars_fragment=ft.shadowmap_pars_fragment.replace(/shadow = \(\s*texture\( shadowMap, vec3\( shadowCoord\.xy \+ vogelDiskSample\( 0, 5[\s\S]*?\) \* 0\.2;/,`mat2 turn = mat2( cos( phi ), sin( phi ), - sin( phi ), cos( phi ) ) * radius.x; shadow = ${dv(8,12)}; if ( shadow > .01 && shadow < 3.99 ) shadow = ( shadow + ${dv(0,8)} ) / 12.; else shadow *= .25;`);function Iw(){let i=new ws,e=(t,n,s,r,a,o,l)=>{let c=new Rt(new Ct(t,n),new wt({color:new Ne(s).multiplyScalar(r),side:gt}));c.position.set(a,o,l),c.lookAt(0,0,0),i.add(c)};i.add(new Rt(new Bi(24,14,24),new wt({color:1315087,side:hi})));for(let t of[-1,1])e(1.9,5.6,11125759,3.2,-10.5,3.6,-3+t*1.15);return e(3.4,3.4,16767400,16,-.8,6.4,-1.5),e(11,1.1,16771535,2.6,2,5.6,9.5),e(1.2,6,16757370,1.6,10.5,2.4,2),i}{let i=ei.prototype.updateMatrixWorld;ei.prototype.updateMatrixWorld=function(e){this.visible&&i.call(this,e)}}var _n=()=>globalThis.scheduler?.postTask?scheduler.postTask(()=>{},{priority:"background"}):new Promise(i=>setTimeout(i)),fp={value:1},th=i=>new Er({transparent:!0,depthWrite:!1,...i,onBeforeCompile(e){e.uniforms.part=fp,e.vertexShader=e.vertexShader.replace("void main() {",`uniform float part;
void main() {`).replace("#include <logdepthbuf_vertex>",`gl_PointSize*=part;
#include <logdepthbuf_vertex>`),e.fragmentShader=e.fragmentShader.replace("#include <map_particle_fragment>","diffuseColor.a*=smoothstep(.5,.12,length(gl_PointCoord-.5));")}});async function gv(i,{small:e=!1}={}){let t=new Hu({canvas:i,antialias:!1,alpha:!1,stencil:!1,powerPreference:"high-performance"}),n=new ws,s=new mi(30,1,.5,140);t.debug.checkShaderErrors=!1,t.shadowMap.enabled=!0,t.shadowMap.type=ra,t.toneMapping=Qn,t.toneMappingExposure=1.32,t.info.autoReset=!1,n.background=new Ne(394759),await _n();let r=new xo(t);n.environment=r.fromScene(Iw(),.025).texture,r.dispose(),ft.tonemapping_fragment="{ vec3 c=clamp(gl_FragColor.rgb,0.,99.); gl_FragColor.rgb=c/(1.+max(c.r,max(c.g,c.b))); }";let a=new Ds(16769728,0,60,1.18,.55,1.55);a.castShadow=!0,a.shadow.mapSize.setScalar(e?1024:2048),a.shadow.radius=e?2.5:5,a.shadow.bias=-4e-4,a.shadow.normalBias=.035,a.shadow.camera.near=1,a.shadow.camera.far=40;let o=new Dr(16769732,0);o.position.set(6,16,12);let l=new Dr(10796287,0);l.position.set(-12,10,-13);let c=new Ds(16771272,0,34,.42,.9,1.7);c.castShadow=!0,c.shadow.mapSize.setScalar(e?1024:2048),c.shadow.radius=e?2:4,c.shadow.bias=-4e-4,c.shadow.normalBias=.03,n.add(a,a.target,o,l,c,c.target),await _n();let u=new Vd(t,{frameBufferType:wi,multisampling:4}),h=new Gl(n,s,8,8);Object.assign(h.configuration,{aoRadius:.9,distanceFalloff:.6,intensity:3.2,depthAwareUpsampling:!0,gammaCorrection:!1}),h.configuration.autoDetectTransparency=!1,h.configuration.color=new Ne(656643),h.setQualityMode("Performance"),h.configuration.halfRes=!0;let f=new Xd({intensity:.55,luminanceThreshold:1.35,luminanceSmoothing:.4,mipmapBlur:!0,radius:.72}),d=new Yd({mode:on.ACES_FILMIC}),m=new Qd({offset:.22,darkness:.5});class b extends qi{constructor(){super("Take"),this.needsSwap=!1}render(Ke,G){this.picture=G}}let g=f.luminancePass.fullscreenMaterial;g.fragmentShader=g.fragmentShader.replace("vec4 texel=texture2D(inputBuffer,vUv);",`${mv("inputBuffer,vUv","vec2(dFdx(vUv.x),dFdy(vUv.y))*.25")} ${pv} vec4 texel=vec4(c,1.);`);let p=new hp(devicePixelRatio<2),x=new b,S=new jd(s,p,f,d,m);S.dithering=!0,u.autoRenderToScreen=!1,u.outputBuffer.samples=0,u.outputBuffer.depthBuffer=!1;for(let Be of[new qd(n,s),h,x])u.addPass(Be);S.initialize(t,!1,wi),S.renderToScreen=!0,f.mipmapBlurPass.levels=7;let y=Promise.resolve(),T=-1,M=1,v=1,A=1,I=!1,w=!1,E=0,D=1,B=0,P=!1,V="",z=new ae,H=()=>Math.min(devicePixelRatio,3,Math.sqrt(84e5/(v*A)));function J(){let Be=[v,A,H()].join();Be!==V&&(V=Be,t.setPixelRatio(H()),t.setSize(v,A,!1),t.getDrawingBufferSize(z),S.setSize(z.x,z.y),f.luminancePass.setSize(z.x>>1,z.y>>1),f.mipmapBlurPass.setSize(z.x>>1,z.y>>1));let Ke=Math.min(M,Math.max(1,Math.sqrt(55e5/(z.x*z.y)))),G=Math.max(1,Math.round(z.x*Ke)),Gt=Math.max(1,Math.round(z.y*Ke));fp.value=Ke,p.uniforms.get("wide").value=Math.max(0,.5-.5/Ke);for(let st of[u.inputBuffer,u.outputBuffer,u.depthRenderTarget,...u.passes])st.setSize(G,Gt)}function U(Be){P&&(P=!1,J()),u.render(Be),S.render(t,x.picture,null,Be)}let X=devicePixelRatio<2?[[2,1],[1.5,1],[1,1],[1,0],[1,1,1]]:e?[[1,1],[.87,1],[.87,0],[.75,0],[1,0,1]]:[[1,1],[.87,1],[.87,0],[.75,0],[.62,0],[.87,0,1]],K=X.length-2;function j(Be){T=Be=Math.min(Be,X.length-1);let[Ke,G]=X[Be];M=Ke,h.enabled=u.inputBuffer.resolveDepthBuffer=u.passes[0].needsDepthBlit=G>0,P=!0}let F=0;j(F);let C=new Uint8Array(4),k=t.getContext(),q=null,ee=0,Z=0,se=0,fe=0,pe=60,be=[],_e=null,te=!1,me=0,ue=0,ye=0,ve=new O,Oe=()=>{U(.016);let Be=performance.now();return k.readPixels(0,0,1,1,k.RGBA,k.UNSIGNED_BYTE,C),performance.now()-Be},Ee=()=>{let Be=new Vt,Ke=new Set;return n.traverse(G=>{if(!G.isMesh||!G.castShadow||Array.isArray(G.material))return;let{side:Gt,alphaTest:st,map:bt}=G.material,Ae=st>0,Bt=[Gt,Ae,!!bt,!!G.isSkinnedMesh].join();if(Ke.has(Bt))return;Ke.add(Bt);let We=new ro({side:Gt===gt?Gt:hi,...bt&&{map:bt},...Ae&&{alphaTest:st}}),Te=G.isSkinnedMesh?new ir(G.geometry,We):new Rt(G.geometry,We);G.isSkinnedMesh&&Te.bind(G.skeleton,G.bindMatrix),Be.add(Te)}),Be},ut=Be=>{let Ke=!1;return Be.traverse(G=>{Ke||=G.isLight}),Ke};return{renderer:t,scene:n,camera:s,lamp:a,fill:o,moon:l,focus:c,bloom:f,ao:h,composer:u,end:S,tone:d,look:j,get full(){return H()},get density(){return H()*fp.value},get level(){return T},get skip(){return(I?2:1)*(X[T][2]&&!w?2:1)},size(Be,Ke){v=Be,A=Ke,P=!0},upload(Be){y=y.then(_n).then(()=>t.initTexture(Be))},async warm(){let Be=new ws,Ke=new Ct().deleteAttribute("normal"),G=new Set,Gt=(Te,L)=>{if(!(!Te||typeof Te!="object"||G.has(Te)||Te===t||Te===n||Te===s)){if(G.add(Te),Te.isShaderMaterial)return Be.add(new Rt(Ke,Te));if(L)for(let _ of Te instanceof Map||Te instanceof Set||Array.isArray(Te)?Te.values():Object.values(Te))Gt(_,L-1)}};[...u.passes,...S.effects].forEach(Te=>Gt(Te,4)),G.add(S.fullscreenMaterial);let st=n.children.filter(Te=>!Te.isLight&&!ut(Te)),bt=Te=>{t.setRenderTarget(u.inputBuffer);let L=Te();return t.setRenderTarget(null),L},Ae=[],Bt=new Set;for(let Te of st)Ae.push(bt(()=>t.compileAsync(Te,s,n))),await _n();Ae.push(bt(()=>t.compileAsync(n,s)),bt(()=>{let{fog:Te}=n;n.fog=null;let L=t.compileAsync(Ee(),s,n);return n.fog=Te,L}),bt(()=>t.compileAsync(Be,s)),t.compileAsync(S.scene,S.camera)),n.traverse(Te=>[Te.material].flat().forEach(L=>L&&Object.values(L).forEach(_=>_?.isTexture&&_.image&&Bt.add(_))));for(let Te of Bt)t.initTexture(Te),await _n();await Promise.all(Ae);for(let Te of t.info.programs)Te.getUniforms(),Te.getAttributes(),await _n();let We=Te=>{let L=[];return Te.traverse(_=>{L.push([_,_.visible,_.frustumCulled]),_.visible=!0,_.frustumCulled=!1}),()=>L.forEach(([_,$,xe])=>{_.visible=$,_.frustumCulled=xe})};for(let Te of st){let L=We(Te),_=st.filter($=>$!==Te&&$.visible);_.forEach($=>{$.visible=!1}),bt(()=>t.render(n,s)),_.forEach($=>{$.visible=!0}),L(),await _n()}U(.016)},async tune(){for(;;){Oe(),await _n();let Be=1e3;for(let Ke=0;Ke<4;Ke++)Be=Math.min(Be,Oe()),await _n();if(Be<fv||T>=K)return Be;j(Math.min(K,T+(Be>fv*1.7?2:1)))}},render(Be){let Ke=c.intensity>2,G=performance.now();E=(E+1)%(2*D),a.shadow.autoUpdate=E%(Ke?2*D:D)===0,c.shadow.autoUpdate=Ke&&E===D,q&&(k.getSyncParameter(q,k.SYNC_STATUS)===k.SIGNALED?(fe=Math.max(fe*.9,G-ee),k.deleteSync(q),q=null):++Z>1&&se++),t.info.reset(),U(Be),q||(q=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0),Z=0,ee=G),B+=performance.now()-G},pace(Be){if(Be>.25||pe-- >0){B=se=0;return}if(be.push(Be)<45)return;let Ke=[...be].sort(($,xe)=>$-xe)[22],G=be.reduce(($,xe)=>$+Math.min(xe,Ke*3),0)/45,Gt=be.filter($=>Math.abs($-G)>G*.25).length,st=B/45>8,bt=se>22,Ae=X[T][2],Bt=G>Math.max(Ae?.04:.0192,me)||bt&&!me,We=_e,Te=te,L=ve.distanceTo(s.position)<.05;if(ve.copy(s.position),be=[],B=se=0,_e=null,te=!1,Ae&&G>.05&&(w=!0),!I&&G<.0145&&Gt>12){I=!0;return}let _=$=>{j($),pe=15};if(Bt&&st&&D<2){D=2,We&&_(We.level);return}if(We&&Bt&&G>We.mean*.85&&!(We.behind&&fe<We.late*.85))return me=G*1.15,_(We.level);if(Bt&&Te)return ue=20<<ye++,_(T+1);if(Bt){T<X.length-1&&(_e={level:T,mean:G,late:fe,behind:bt},_(T<K?K:T+1));return}T>F&&--ue<0&&L&&(te=!0,ue=4,_(T-1))}}}var{lerp:ki,clamp:En}=Kn,ct=i=>{let e=Math.sin(i*127.1+11.7)*43758.5453;return e-Math.floor(e)},Se=(i,e={})=>{let t=!e.map&&!e.roughnessMap&&!e.transparent,n=new sn({color:i,roughness:.7,...e});return t?(n.roughnessMap=eh,n.roughness*=1.5,n.userData.plain=Object.keys(e).every(s=>/ness$/.test(s)),!e.metalness&&!e.emissive&&(e.roughness??.7)<=.5?Ur(n,.5,.22):n):n},Y=(i,e,t,n=0,s=0,r=0,a=0,o=0,l=0)=>{let c=new Rt(e,t);return c.position.set(n,s,r),c.rotation.set(a,o,l),c.castShadow=c.receiveShadow=!0,i.add(c),c},nt=(i,e=0,t=0,n=0)=>{let s=new Vt;return s.position.set(e,t,n),i.add(s),s},Lw={},Fw=i=>{let e=i*2+1,{normal:t,uv:n}=new Ir(2,2,2,i,1).attributes,s=new Bi(1,1,1,e,e,e),r=s.attributes.normal.array,a=s.attributes.uv.array,o=a.map(c=>c<.5),l=s.attributes.position.array.map(Math.sign);return s.index.array.forEach((c,u)=>{for(let h=0;h<3;h++)r[c*3+h]=t.array[u*3+h];for(let h=0;h<2;h++)a[c*2+h]=n.array[u*2+h]}),{N:r,U:a,S:l,low:o,index:s.index,normal:s.attributes.normal}};function tt(i,e,t,n=.06){let s=n<.08?2:3,{N:r,U:a,S:o,low:l,index:c,normal:u}=Lw[s]||=Fw(s),h=new Tt,f=new Float32Array(r.length),d=new Float32Array(a.length),m=[i,e,t],b=r.length/18;n=Math.min(i/2,e/2,t/2,n);let g=Math.PI*n/2,p=m.map(S=>g/(g+Math.max(S-2*n,0))),x=(S,y)=>l[S]?a[S]*p[y]:1-(1-a[S])*p[y];for(let S=0;S<r.length;S++)f[S]=o[S]*(m[S%3]/2-n)+r[S]*n;for(let S=0;S<a.length/2;S++){let y=Math.floor(S/b/2);d[S*2]=x(S*2,y?0:2),d[S*2+1]=x(S*2+1,y===1?2:1)}return h.setAttribute("position",new At(f,3)),h.setAttribute("normal",u),h.setAttribute("uv",new At(d,2)),h.setIndex(c)}function zt(i,e,t,n=!0){let s=document.createElement("canvas");s.width=i,s.height=e;let r=s.getContext("2d"),a=new rl(s);return n&&(a.colorSpace=dt),a.anisotropy=16,a.redraw=(...o)=>{t(r,i,e,...o),a.needsUpdate=!0},a.redraw(),a}var nh=(i,e)=>(i.traverse(t=>{t.isMesh&&(t.material=e)}),e);var li="Fixel, system-ui, sans-serif",hr=(i,e,t,n,s,r,a)=>{i.fillStyle=a,i.beginPath(),i.roundRect(e,t,n,s,r),i.fill()},sh=(i,e,t,n,s,r)=>{i.strokeStyle=s,i.lineWidth=r,i.lineCap=i.lineJoin="round",i.beginPath(),i.moveTo(e-n,t),i.lineTo(e-n*.25,t+n*.7),i.lineTo(e+n,t-n*.75),i.stroke()};function vv(i){let e=es("bench"),t=128;i.add(e),mn(e,[jt(e,"drawer"),jt(e,"plate"),jt(e,"mat")]);let n=zt(26*t,12.4*t,(r,a,o)=>{r.fillStyle="#1b2624",r.fillRect(0,0,a,o);let l=t,c=t*.7,u=(h,f,d)=>{r.strokeStyle=`rgba(206,222,206,${h})`,r.lineWidth=f,r.beginPath();for(let m=l;m<=a-l+1;m+=d)r.moveTo(m,c),r.lineTo(m,o-c);for(let m=c;m<=o-c+1;m+=d)r.moveTo(l,m),r.lineTo(a-l,m);r.stroke()};u(.05,1.5,t/2),u(.15,2,t),r.strokeStyle="rgba(206,222,206,.42)",r.lineWidth=3,r.strokeRect(l,c,a-2*l,o-2*c),r.lineWidth=2,r.beginPath();for(let h=0;h<=240;h++){let f=l+h*t/10,d=h%10?h%5?9:15:24;r.moveTo(f,c),r.lineTo(f,c-d),r.moveTo(f,o-c),r.lineTo(f,o-c+d)}r.stroke(),r.fillStyle="rgba(206,222,206,.5)",r.font=`500 ${t*.2}px ${li}`,r.textAlign="center";for(let h=0;h<=24;h++)r.fillText(h,t*(h+1),o-t*.25),r.fillText(h,t*(h+1),t*.37);r.strokeStyle="rgba(206,222,206,.1)",r.lineWidth=2,r.beginPath(),r.moveTo(t*6,o-c),r.lineTo(t*17,c),r.moveTo(t*17,o-c),r.lineTo(t*6,c),r.stroke(),r.beginPath(),r.arc(t*11.5,o/2,t*3,0,7),r.stroke();for(let h=0;h<130;h++){let f=ct(h)*a,d=ct(h+300)*o,m=ct(h+600)*3.1,b=t*(.3+ct(h+900)*2.2);r.strokeStyle=h%3?`rgba(5,9,8,${.12+ct(h+50)*.3})`:"rgba(215,230,220,.05)",r.lineWidth=1.5,r.beginPath(),r.moveTo(f,d),r.lineTo(f+Math.cos(m)*b,d+Math.sin(m)*b),r.stroke()}});n.flipY=!1;let s=Jt.felt.normalMap.clone();return s.repeat.set(22,10.5),nh(jt(e,"mat"),Se(16777215,{map:n,normalMap:s,normalScale:new ae(.3,.3),roughness:.74,envMapIntensity:.6})),{root:e,relabel:()=>n.redraw()}}function xv(i,e,t){let n=nt(i,e,.02,t),s=Se(6033417,{roughness:.36}),r=(...g)=>new O(...g),a=r(0,1,0),o=(g,p,x,S,y=14)=>{let T=Y(n,new qt(x,x,g.distanceTo(p),y),S);return T.position.copy(g).lerp(p,.5),T.quaternion.setFromUnitVectors(a,p.clone().sub(g).normalize()),T},l=r(0,.62,0),c=r(-.95,4.85,-.75),u=r(.06,8.72,1.56),h=c.clone().sub(l).cross(u.clone().sub(c)).normalize().multiplyScalar(.2);Y(n,tt(1.05,.2,1.1,.07),s,0,.1,.05),Y(n,new qt(.2,.24,.34,28),s,0,.34,0),Y(n,new qt(.13,.13,.12,24),Jt.brass,.36,.25,.3);for(let[g,p]of[[l,c],[c,u]])for(let x of[-1,1]){let S=h.clone().multiplyScalar(x);o(g.clone().add(S),p.clone().add(S),.058,s)}for(let g of[l,c,u])o(g.clone().addScaledVector(h,-1.45),g.clone().addScaledVector(h,1.45),.13,s,28),o(g.clone().addScaledVector(h,-1.75),g.clone().addScaledVector(h,1.75),.075,Jt.brass,20);for(let g of[-.42,.42]){let p=l.clone().lerp(c,.1).addScaledVector(h,g),x=l.clone().lerp(c,.56).addScaledVector(h,g),S=x.clone().sub(p),y=h.clone().normalize(),T=S.clone().normalize().cross(y),M=Array.from({length:200},(v,A)=>{let I=A/199,w=A<8||A>191?.02:.068;return p.clone().addScaledVector(S,I).addScaledVector(y,Math.cos(I*150)*w).addScaledVector(T,Math.sin(I*150)*w)});Y(n,new so(new sr(M),380,.015,5),Jt.steel)}let f=nt(n,.06,7.66,2.05),d=(g,p)=>Y(f,new sa(new ta(g.reverse().map(x=>new ae(...x))).getPoints(56),72),p);f.rotation.x=-.4,d([[.02,1.86],[.3,1.85],[.4,1.78],[.43,1.5],[.45,1.1],[.58,.82],[.95,.4],[1.3,-.08],[1.47,-.42],[1.5,-.56],[1.48,-.6]],s),d([[1.48,-.6],[1.43,-.55],[1.24,-.1],[.9,.36],[.5,.8],[.02,.92]],Se(16051424,{roughness:.6})),Y(f,new qt(.44,.44,.07,48),Jt.brass,0,1.3,0),o(u.clone(),r(.06,7.66,2.05).add(r(0,1.05,0).applyEuler(f.rotation)),.09,Jt.brass);let m=new wt({color:0}),b=Y(f,new Sn(.4,32,20),m,0,.02,0);return n.traverse(g=>{g.castShadow=g.receiveShadow=!1}),mn(n,[b]),{g:n,at:r(e+.06,7.68,t+2.05),bulb:m,on:g=>m.color.setRGB(7*g,5*g,3*g)}}function bv(i){let t=new Float32Array(210),n=new Float32Array(70);for(let o=0;o<70;o++){let l=ct(o)*6.283,c=ct(o+200),u=Math.sqrt(ct(o+400))*ki(8.5,1.6,c);t.set([-.5+Math.cos(l)*u,.7+c*5.8,-1.5-c*3+Math.sin(l)*u*.6],o*3),n[o]=ct(o+600)}let s=new Tt;s.setAttribute("position",new At(t,3)),s.setAttribute("seed",new At(n,1));let r=new ht({transparent:!0,depthWrite:!1,blending:hs,uniforms:{t:{value:0},px:{value:900},power:{value:0}},vertexShader:"attribute float seed; uniform float t,px; varying float a; void main(){ vec3 p=position; float w=t*(.05+seed*.06); p+=vec3(sin(w*3.+seed*40.)*1.1,sin(w*2.+seed*70.)*.7,cos(w*2.4+seed*20.)*.9); vec4 v=modelViewMatrix*vec4(p,1.); gl_Position=projectionMatrix*v; a=(.25+.75*pow(sin(w*5.+seed*90.)*.5+.5,3.))*smoothstep(3.,7.,-v.z); gl_PointSize=clamp(px*(.07+seed*.1)/-v.z,7.,44.); }",fragmentShader:`varying float a; uniform float power; void main(){ float d=length(gl_PointCoord-.5)*2.; gl_FragColor=vec4(vec3(1.,.8,.56)*.085*power*a*exp(-d*d*5.)*(1.-smoothstep(.6,1.,d)),1.);
#include <tonemapping_fragment>
}`}),a=new qn(s,r);return a.frustumCulled=!1,i.add(a),r.uniforms}function yv(i){let e=nt(i),t=(o,l,c,u,h,f,d=0,m=0)=>{let b=Y(e,new Ct(o,l),c,u,h,f,d,m);if(b.castShadow=!1,c.map&&!c.map.isCanvasTexture){let g=b.geometry.attributes.uv;for(let p=0;p<g.count;p++)g.setXY(p,g.getX(p)*o,g.getY(p)*l)}return b},n=Jt.panel.clone(),s=Jt.concrete.clone();n.color.set(6971995),n.roughness=1,s.color.set(5722186),s.fog=n.fog=!0,t(92,50,n,0,16,-13.5),t(92,90,s,0,-8.64,31,-Math.PI/2);for(let o of[-1,1])t(90,50,n,o*46,16,31,0,-o*Math.PI/2);t(92,50,n,0,16,76,0,Math.PI),Y(e,tt(92,1.1,.3,.05),Se(1775381,{roughness:.7}),0,-8.1,-13.35);{let l=new $r(new Sn(.16,10,8),Jt.hot,68),c=new Ve;for(let u=0;u<68;u++){let h=u<34,f=u%34/33,d=Math.abs(Math.sin(f*Math.PI*3))*-2.4;l.setMatrixAt(u,h?c.makeTranslation(45.6,14+d+ct(u)*.3,ki(-12,44,f)):c.makeTranslation(ki(-44,0,f),13+d+ct(u)*.3,75.6))}l.castShadow=!1,e.add(l)}let r=zt(1024,1024,(o,l,c)=>{let u=o.createLinearGradient(0,0,0,c);u.addColorStop(0,"#0a1430"),u.addColorStop(.62,"#22345f"),u.addColorStop(1,"#0c1226"),o.fillStyle=u,o.fillRect(0,0,l,c);for(let h=0;h<26;h++){let f=ct(h)*l,d=40+ct(h+9)*90,m=c*(.52+ct(h+5)*.3);o.fillStyle="#070b18",o.fillRect(f,m,d,c);for(let b=0;b<9;b++)ct(h*9+b)>.45&&(o.fillStyle=["#ffd08a","#ffe9c4","#9cc4ff"][b%3],o.fillRect(f+8+ct(b+h)*(d-22),m+12+ct(b*3+h)*c*.3,7,10))}o.fillStyle="#05060a";for(let h of[0,1/3,2/3,1])o.fillRect(h*l-11,0,22,c);for(let h of[0,.5,1])o.fillRect(0,h*c-11,l,22)}),a=new wt({map:r,color:new Ne(1.5,1.5,1.5),fog:!1});t(26,22,a,-45.9,13,2,0,Math.PI/2),t(26,22,a,14,13,75.9,0,Math.PI)}var fr=(i,e,t,n,s,r,a=1.9)=>{i.save(),i.translate(t-s/2,n-s/2),i.scale(s/24,s/24),i.strokeStyle=r,i.lineWidth=a,i.lineCap=i.lineJoin="round",i.stroke(new Path2D(tm[e])),i.restore()};var Uw="M12 .45a11.55 11.55 0 1 0 0 23.1 11.550 11.550 0 0 0 0-23.1zM.56 12.100C1.1 14.7 6.2 15.650 12 15.650S22.9 14.7 23.440 12.100M2.04 10.14L2.47 9.91M4.27 9.21L4.89 9.04M6.65 8.66L7.39 8.54M9.05 8.35L9.85 8.29M11.59 8.22L12.41 8.22M14.07 8.28L14.88 8.34M16.58 8.54L17.32 8.65M19.03 9.02L19.66 9.19M21.53 9.91L21.96 10.14",dp=i=>1-(1-i)**3*(1+3*i),vp=1.04,Qi=[0,1.5,4.5,6.2,7.9],xp=11;function Sv(i,e,t){let n=nt(i,e,0,t),s=jt(es("alomana"),"alomana");n.add(s);let r=vp/4,a=[],o=(D,B,P={})=>{let V={o:jt(s,D),t:B,p:1,land:9,...P};return V.home=V.o.position.clone(),a.push(V),V},l=Y(n,new Ct(6.3,2.6),new wt({color:16768168,transparent:!0,opacity:0,depthWrite:!1,map:zt(1512,624,(D,B,P)=>{let z=J=>B/2+J*240,H=J=>P/2+J*240;D.clearRect(0,0,B,P),D.strokeStyle="#fff",D.lineCap="round",D.lineWidth=5,D.setLineDash([22,16]),D.beginPath(),D.roundRect(z(-2.9),H(-1.02),5.8*240,2.04*240,40),D.stroke(),D.setLineDash([]),D.lineWidth=3;for(let[J,U,X,K]of[[-1.96,-.52,.86,.78],[-.86,-.5,.9,.82],[.24,-.42,1,.96],[1.36,-.47,.88,.86],[2.33,-.3,.72,1.02]])D.strokeRect(z(J-X/2),H(U-K/2),X*240,K*240),D.beginPath(),D.moveTo(z(J-X/2),H(U-K/2)),D.lineTo(z(J+X/2),H(U+K/2)),D.moveTo(z(J+X/2),H(U-K/2)),D.lineTo(z(J-X/2),H(U+K/2)),D.stroke()})}),0,.05,0,-Math.PI/2);l.castShadow=l.receiveShadow=!1;let c=[["server","Infrastructure","#f3efe8"],["data","Backend","#f3efe8"],["spark","AI agents","#f3efe8"],["window","Web app","#0b0b0c"]].map(([D,B,P],V)=>{let z=o(`layer${V}`,Qi[1]+V*.46,{drop:5.5});z.light=nh(jt(s,`light${V}`),Jt.led.clone()),jt(s,`light${V}`).traverse(J=>{J.castShadow=!1});let H=zt(1100,116,(J,U,X)=>{J.clearRect(0,0,U,X),fr(J,D,58,X/2,88,P,2),J.fillStyle=P,J.font=`500 84px ${li}`,J.textBaseline="middle",J.fillText(B,124,X/2+6)});return Y(z.o,new Ct(1.8,.19),new wt({map:H,transparent:!0,depthWrite:!1}),-1.82,.152,1.0235).castShadow=!1,H}),u=o("bot",Qi[1]+2.05,{drop:5}),h=jt(s,"bothead"),f=[jt(s,"bothandR"),jt(s,"bothandL")],d=nh(jt(s,"boteyes"),Jt.led.clone()),m=o("shield",Qi[2]+.35,{time:1.25}),b=o("flag",Qi[3]+.75,{s:ln(1,12,.55)}),g=zt(420,110,(D,B,P)=>{D.clearRect(0,0,B,P),D.fillStyle="#ffe2ae",D.font=`500 76px ${li}`,D.textAlign="center",D.textBaseline="middle",D.fillText("ISO 27001",B/2,P/2+4)});Y(m.o,new Ct(.66,.173),new wt({map:g,transparent:!0,depthWrite:!1}),0,-.13,.079).castShadow=!1;let p=new Ct(.98,.6,16,5).translate(.49,0,0),x=p.attributes.position.array.slice(),S=Y(b.o,p,Se(16777215,{side:gt,roughness:.8,map:zt(980,600,(D,B,P)=>{D.fillStyle="#f4efe6",D.fillRect(0,0,B,P),D.translate(B/2-190,P/2-190),D.scale(380/24,380/24),D.strokeStyle="#0b0b0c",D.lineWidth=.95,D.lineCap="round",D.stroke(new Path2D(Uw)),D.setTransform(1,0,0,1,0,0)})}),.02,2.42,0),y=[0,1,2,3,4].map((D,B)=>{let P=o(`t${D}`,Qi[4]+B*.14,{time:1.6});return P.win=nh(jt(s,`t${D}win`),sp()),jt(s,`t${D}win`).traverse(V=>{V.castShadow=!1}),P.h=[1.4,2.8,2.5,2.4,1.2][D],P.lit=1,P}),T=[0,1,2,3,4].map(D=>o(`tree${D}`,Qi[4]+.9+D*.09,{s:ln(1,9,.75)})),M=a.filter(D=>D!==u&&D!==b),v=new Vt;for(let D of M){let B=D.o.clone();v.add(B),B.traverse(P=>{M.some(V=>V.win===P.material)&&(P.material=y[0].win),a.some(V=>V.light===P.material)&&(P.material=a[0].light)})}mn(s,[...a.map(D=>D.o),h,...f]),mn(v),s.add(v);let A=0,I=1,w=new Ne(9425151),E=new Ne(6283402);return{g:n,pieces:a,wave:!1,redraw(){c.forEach(D=>D.redraw()),g.redraw()},step(D,B,P,V,z,H){let J=C=>B>=C.t;for(let C of a){let k=J(C);if(C.drop){let q=C.p;C.p=z?+k:En(C.p+(k?D/.44:-D/.4),0,1),C.land=C.p===1?q<1?0:C.land+D:9,q<1&&C.p===1&&!z&&H(C),C.o.position.y=C.home.y+C.drop*(1-C.p*C.p)+(C.land<1?.13*Math.exp(-C.land*9)*Math.abs(Math.sin(C.land*15)):0),C.o.visible=C.p>0}else C.p=z?C.s?.put(+k)??+k:C.s?C.s.to(+k,D):En(C.p+(k?D/C.time:-D/.3),0,1),C.o.visible=C.p>.01}l.material.opacity=ki(l.material.opacity,J(a[0])&&a[0].p>.8?0:.85,1-Math.exp(-D*(B<0?2:9))),l.visible=l.material.opacity>.01;let U=m.p,X=1-dp(En(U/.74,0,1)),K=En((U-.8)/.2,0,1)**2;m.o.position.set(m.home.x,m.home.y+X*.9+(1-K)*.1,m.home.z+X*2.4+(1-K)*.7),m.o.rotation.y=X*Math.PI*2,m.o.scale.setScalar(En(dp(En(U*2,0,1)),.01,1));let j=+(J(m)&&U===1);if(j&&!I&&!z&&(A=1,H(m)),I=j,A=Math.max(0,A-D*.8),a.slice(0,4).forEach((C,k)=>{let q=C.land<.5?1-C.land*2:0,ee=A&&Math.max(0,1-Math.abs(A-.85+k*.12)*5);C.light.color.copy(w).lerp(E,Math.min(1,A*1.6)).multiplyScalar((.75+q*3.5+A*1.6+ee*3)*V)}),b.o.scale.set(1,Math.max(.01,b.p),1),S.scale.x=En(b.p*1.4-.4,.01,1),b.o.visible&&!z){let C=p.attributes.position;for(let k=0;k<C.count;k++){let q=x[k*3]/.98;C.setZ(k,Math.sin(q*6.5-P*4.6+x[k*3+1])*.1*q),C.setY(k,x[k*3+1]-q*q*.05+Math.sin(q*4-P*3)*.018*q)}C.needsUpdate=!0,p.computeVertexNormals()}for(let C of y)C.o.position.y=C.home.y-(1-dp(C.p))*C.h,C.lit=z?1:J(C)&&C.p>.45?Math.min(1,C.lit+D/1.9):Math.max(0,C.lit-D*4),C.win.uniforms.on.value=C.lit*V,C.win.uniforms.t.value=z?0:P;for(let C of T)C.o.scale.setScalar(Math.max(.01,C.p));if(v.visible=!A&&M.every(C=>J(C)&&Math.abs(C.p-1)<.003&&C.land>=1&&(C.lit??1)===1),v.visible)for(let C of M)C.o.visible=!1;let F=this.wave||u.land<1.8||B>Qi[4]+1.2&&B<xp;h.position.y=.92+(z?0:Math.sin(P*1.7)*.03),h.rotation.set(.04,z?0:Math.sin(P*.8)*.3,F?Math.sin(P*7)*.06:0),f.forEach((C,k)=>{C.rotation.x=ki(C.rotation.x,F?-2.1+Math.sin(P*12+k)*.3:0,1-Math.exp(-D*9))}),d.color.set(F?10477823:7317196).multiplyScalar(1.6)}}}function bp(i,e,t,n,s,r,a,o){let l=nt(i,e,0,t);l.rotation.y=n;let c=jt(es("chamber"),o);l.add(c),c.traverse(d=>{/_\d\d$/.test(d.name)&&(d.position.z=Math.min(d.position.z,-.13),d.rotation.set(0,0,0))}),mn(c);let u=new ae(.86,1.5),h=new Rt(new Ct(3.4,4.6),new ht({transparent:!0,depthWrite:!1,uniforms:{view:{value:a},t:{value:0},power:{value:1},half_:{value:u},tint:{value:new Ne(s)},hot:{value:new Ne(r)},yaw:{value:n}},vertexShader:"varying vec3 P,D; varying vec2 q; void main(){ q=position.xy; D=position-(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz; P=(modelMatrix*vec4(position,1.)).xyz; gl_Position=projectionMatrix*viewMatrix*vec4(P,1.); }",fragmentShader:`varying vec3 P,D; varying vec2 q; uniform sampler2D view; uniform float t,power,yaw; uniform vec2 half_; uniform vec3 tint,hot;
      float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); } float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
      float fbm(vec2 p){ return n(p)*.5+n(p*2.03+7.)*.3+n(p*4.1+13.)*.2; }
      void main(){ vec2 e=q/half_; float r=length(e), a=atan(e.y,e.x); vec2 d0=e/max(r,.001); float s=a+t*.55; vec2 spin=vec2(cos(s),sin(s)); // everything flows around the oval
        float w=fbm(spin*2.6+r*2.2-t*.35), f=fbm(spin*5.5+vec2(r*5.-t*1.3)); float edge=r+.07*(w-.5)+.02*(f-.5);
        vec3 d=D; vec2 back=q+d.xy/max(-d.z,.4)*2.6;
        vec3 c=texture2D(view,clamp(back/vec2(9.6,6.4)+vec2(.5,.52),.002,.998)).rgb*1.9;
        float rim=smoothstep(.72,1.,edge); rim*=rim; float line=exp(-abs(edge-.985)*46.), veil=pow(rim,1.4)*(.45+1.1*f);
        vec3 col=mix(c*(1.-.5*rim),tint*2.2,clamp(veil,0.,1.))+tint*rim*1.4*f+hot*line*3.6;
        float out0=max(edge-1.,0.), flame=exp(-out0*(9.+10.*f))*(.35+.9*f);
        float cut=smoothstep(1.,.985,edge); gl_FragColor=vec4(mix(tint*2.4+hot*line*3.6,col,cut),mix(clamp((flame+line)*power,0.,1.),1.,cut)); if(gl_FragColor.a<.004) discard;
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}));h.position.set(0,1.78,.03),l.add(h);let f=new cs(s,9,7,1.7);return f.position.set(0,1.7,.9),l.add(f),{g:l,ring:h,half:u,yaw:n,glow:f}}function ga(i=1.5,e=1){let t=new Vt,n=jt(es("knight"),"sword"),s=np(e*.45);return n.position.set(0,0,0),n.scale.setScalar(i/1.35),n.traverse(r=>{r.isMesh&&r.material.name==="blade"&&(r.material=s)}),t.add(n),t}function Bw(i,e){let s=new Float32Array(297),r=new Float32Array(297),a=new Ct(1,1,8,10),o=a.attributes.position,l=new O,c=new Ve,u=new Ve,h=new Ve,f=!1,d=zt(256,320,(y,T,M)=>{y.fillStyle="#fff",y.beginPath(),y.moveTo(0,0),y.lineTo(T,0),y.lineTo(T,M*.84);for(let v=22;v>=0;v--)y.lineTo(v/22*T,M*(.8+(v%2?.2:.02)*ct(v+2)+ct(v+40)*.05));y.fill()},!1),m=Jt.cloth.clone();Object.assign(m,{side:gt,alphaMap:d,alphaTest:.5,roughness:1}),m.color.set(6165520);let b=new Rt(a,m);b.castShadow=b.receiveShadow=!0,b.frustumCulled=!1,i.add(b);let g=(y,T)=>{let M=y/8-.5;return T.set(M*.46,.375-Math.abs(M)*.05,-.12-.03*Math.cos(M*3)).applyMatrix4(u)},p=.078,x=.098;function S(y,T){e.root.updateWorldMatrix(!0,!0),c.copy(b.parent.matrixWorld).invert(),u.multiplyMatrices(c,e.chest.matrixWorld),h.multiplyMatrices(c,e.root.matrixWorld),c.copy(h).invert();let M=e.root.scale.x;if(!f){f=!0;for(let w=0;w<11;w++)for(let E=0;E<9;E++){g(E,l);let D=(w*9+E)*3;s.set([l.x,l.y-w*x*M,l.z-w*.02],D)}r.set(s)}let v=Math.min(y,.033),A=Math.sin(T*1.3)*.5+Math.sin(T*2.9+1)*.3;for(let w=27;w<s.length;w+=3)for(let E=0;E<3;E++){let D=s[w+E],B=E===1?-15:E===2?-1.3+A*.8:A*.9*Math.sin(w*.2+T*2);s[w+E]+=(D-r[w+E])*.965+B*v*v,r[w+E]=D}for(let w=0;w<9;w++)g(w,l).toArray(s,w*3);let I=(w,E,D)=>{w*=3,E*=3;let B=s[E]-s[w],P=s[E+1]-s[w+1],V=s[E+2]-s[w+2],z=Math.hypot(B,P,V)||1,H=(z-D)/z,J=w<27?0:E<27?1:.5,U=E<27?0:w<27?1:.5;s[w]+=B*H*J,s[w+1]+=P*H*J,s[w+2]+=V*H*J,s[E]-=B*H*U,s[E+1]-=P*H*U,s[E+2]-=V*H*U};for(let w=0;w<5;w++)for(let E=0;E<11;E++)for(let D=0;D<9;D++){let B=E*9+D;D<8&&I(B,B+1,p*M*(1+E*.03)),E<10&&I(B,B+9,x*M)}for(let w=27;w<s.length;w+=3){l.fromArray(s,w).applyMatrix4(c);let E=-.15-Math.max(0,.9-l.y)*.05;l.z>E&&(l.z=E),l.y<.015&&(l.y=.015),l.applyMatrix4(h).toArray(s,w)}o.array.set(s),o.needsUpdate=!0,a.computeVertexNormals()}return{cloth:b,step:S}}function Mv(i,e,t){let n=nt(i,e,0,t),s=2.45,r=jt(es("arena"),"arena");n.add(r),jt(r,"lava").traverse(m=>{m.castShadow=!1}),mn(r);let a=Eo("knight");a.root.position.set(0,.2,-1.1),a.root.scale.setScalar(1.42),n.add(a.root);let o=ga(1.35,2.2);o.rotation.x=Math.PI/2,o.position.set(0,-.06,0),a.handR.add(o);let l=Bw(i,a),c=new Rt(new Es(.93,1,72),new wt({color:16762414,transparent:!0,opacity:0,side:gt,depthWrite:!1}));c.rotation.x=-Math.PI/2,n.add(c);let[u,h]=[0,1].map(()=>{let m=c.clone();return m.material=c.material.clone(),m.material.color.set(16777215),n.add(m),m}),f=ga(1.35,1.6);f.rotation.set(Math.PI+.1,.4,.12),f.position.set(1.1,1.5,1.05),n.add(f);let d=new cs(16738850,10,7,1.7);return d.position.set(0,.9,.4),n.add(d),{g:n,boss:a,ring:c,mark:u,wave:h,planted:f,glow:d,R:s,blade:o,cape:l,lava:Jt.lava.uniforms}}function Av(i){let e=new Vt,t=[],n=[],s=12,r=nt(e);r.scale.setScalar(s),i.add(e);let a=Se(14277855,{metalness:.5,roughness:.36}),o=Se(15658991,{roughness:.42}),l=Se(1316118,{roughness:.6}),c=zt(512,64,(M,v,A)=>{M.fillStyle="#777",M.fillRect(0,0,v,A),M.strokeStyle="#000",M.lineWidth=7;for(let I=0;I<26;I++){let w=I*v/26;M.beginPath(),M.moveTo(w,0),M.lineTo(w+14,A/2),M.lineTo(w,A),M.stroke()}},!1),u=Se(1184275,{roughness:.92,bumpMap:c,bumpScale:4}),h=Se(1862463,{roughness:.5}),f=Se(12830667,{metalness:.9,roughness:.25}),d=(M,v,A)=>tt(M,v,A,Math.min(M,v,A)*.22),m=(M,v,A,I=40,w=7)=>Y(r,new so(new sr(M.map(E=>new O(...E))),I,v,w),A);Y(r,d(.165,.003,.07),a,-.012,.05),Y(r,d(.07,.003,.046),a,.078,.058),Y(r,d(.12,.003,.058),a,-.02,.028);for(let M of[-1,1])Y(r,d(.03,.003,.02),a,-.075,.05,M*.036);for(let M of[-.055,-.02,.02])Y(r,d(.026,6e-4,.004),l,M,.0518,.022);for(let M of[-.09,-.012])for(let v of[-.025,.025])Y(r,new qt(.0028,.0028,.034,6),l,M,.068,v);Y(r,d(.088,.002,.058),h,-.051,.0855);for(let M of[-.019,0,.019])Y(r,d(.019,.014,.0145),f,-.096,.0935,M);for(let M of[-.075,-.055,-.035])Y(r,d(.009,.004,.006),f,M,.0885,.028);Y(r,d(.014,.003,.014),l,-.045,.088,-.005);for(let[M,v]of[[-.09,.025],[-.012,.025],[-.09,-.025],[-.012,-.025]])Y(r,new qt(.0025,.0025,.018,6),l,M,.095,v);let b=zt(512,340,(M,v,A)=>{M.fillStyle="#15171a",M.fillRect(0,0,v,A),M.strokeStyle="#dfe3e6",M.lineWidth=4,M.strokeRect(12,12,v-24,A-24);for(let I=0;I<60;I++)hr(M,30+ct(I)*440,30+ct(I+70)*270,8+ct(I+9)*34,6+ct(I+5)*16,2,["#c9cdd1","#8a8f94","#d8b04a","#3a4046"][I%4]);M.fillStyle="#e9ecee",M.font=`500 30px ${li}`,M.fillText("Robot HAT",180,308)}),g=Y(r,d(.082,.002,.056),[0,1,2,3,4,5].map(M=>Se(M===2?16777215:1382170,{map:M===2?b:null,roughness:.5})),-.051,.105);g.geometry=new Bi(.082,.002,.056);for(let M=0;M<3;M++)Y(r,d(.036,.003,.0024),l,-.064,.1075,-.012-M*.0055),Y(r,d(.036,.008,9e-4),f,-.064,.111,-.012-M*.0055);Y(r,d(.012,.008,.008),o,-.02,.11,.018),Y(r,d(.012,.008,.008),o,-.038,.11,.02);for(let[M,v]of[-.012,-.0175,-.023].entries())Y(r,d(.008,.014,.003),l,-.049+M*.001,.114,v);let p=(M,v)=>{let A=nt(M);Y(A,new sa([[.0225,-.0125],[.03,-.0135],[.0335,-.0105],[.0345,0],[.0335,.0105],[.03,.0135],[.0225,.0125]].map(I=>new ae(...I)),48),u,0,0,0,Math.PI/2);for(let I of[-1,1]){Y(A,new Nn(.0225,.0021,10,40),o,0,0,I*.0115),Y(A,new qt(.0062,.0062,.004,20),o,0,0,I*.0105,Math.PI/2),Y(A,new qt(.002,.002,.0055,10),l,0,0,I*.0112,Math.PI/2);for(let w=0;w<v;w++){let E=w/v*Math.PI*2,D=Y(A,d(.018,v>6?.0032:.0062,.003),o,Math.cos(E)*.0135,Math.sin(E)*.0135,I*.0098);D.rotation.z=E}}return Y(A,new qt(.0225,.0225,.012,32),l,0,0,0,Math.PI/2),t.push(A),A};for(let[M,v]of[[-.075,.062],[-.075,-.062],[.072,.064],[.072,-.064]]){let A=nt(r,M,.0345,v);p(A,M>0?10:5),M>0&&n.push(A),Y(r,d(.022,.018,.03),M<0?Se(14267180):l,M,.036,v*.5)}Y(r,d(.003,.024,.056),a,.112,.053);for(let M of[-1,1])Y(r,new qt(.0088,.0088,.015,28),f,.121,.053,M*.0145,0,0,Math.PI/2),Y(r,new qt(.0072,.0072,.0152,28),Se(2763822,{roughness:.95}),.1212,.053,M*.0145,0,0,Math.PI/2),Y(r,new qt(.0018,.0018,.004,10),l,.1135,.046,M*.026,0,0,Math.PI/2);Y(r,d(.006,.004,.011),f,.1155,.061,0);let x=nt(r,.122,.031,0);x.rotation.z=-.16,Y(x,d(.027,.0022,.06),a),Y(x,d(.009,.003,.046),l,.003,.001);for(let M of[-1,0,1])Y(x,d(.007,.006,.007),l,.003,-.004,M*.016);Y(r,new qt(.0085,.0085,.012,24),o,.088,.066,0),Y(r,d(.022,.02,.013),o,.062,.07,0);let S=nt(r,.088,.1,0);Y(S,d(.003,.046,.048),o,.017,0,0),Y(S,d(.03,.003,.048),a,.003,.0225,0),Y(S,d(.022,.02,.014),o,-.002,-.008,0);for(let M of[-1,1]){let v=new rr([[-.013,-.026],[.017,-.026],[.017,.023],[.012,.04],[-.006,.04],[-.013,.02]].map(A=>new ae(...A)));Y(S,new na(v,{depth:.002,bevelEnabled:!1}),a,0,0,M*.0255-.001);for(let A of[-.002,.003,.008])Y(S,new qt(.0012,.0012,.0032,10),l,A,.035,M*.0255,Math.PI/2);for(let A of[-.012,.014])Y(S,new qt(.0019,.0019,.003,12),l,.0192,A,M*.017,0,0,Math.PI/2)}Y(S,d(.0012,.012,.012),Se(14715434,{roughness:.4}),.0193,.011,0),Y(S,d(8e-4,.016,.015),h,.0188,.009,0),Y(S,d(.007,.0095,.0095),l,.0215,-.003,0),Y(S,new qt(.0031,.0034,.0025,22),Se(1054752,{roughness:.1,metalness:.4}),.0258,-.003,0,0,0,Math.PI/2);let y=zt(512,16,(M,v,A)=>{M.fillStyle="#f4f4f2",M.fillRect(0,0,v,A),M.fillStyle="#4a3a30";for(let I=0;I<26;I++)M.beginPath(),M.moveTo(I*v/26,0),M.lineTo(I*v/26+2.5,0),M.lineTo(I*v/26+12,A),M.lineTo(I*v/26+9.5,A),M.fill()});m([[-.046,.118,-.018],[-.034,.142,-.02],[0,.152,-.021],[.034,.142,-.021],[.055,.116,-.021],[.062,.084,-.018]],.0058,Se(16777215,{map:y,roughness:.5}),48,9),[[14173727,.012,0],[15245356,.012,2.1],[5909016,.012,4.2]].forEach(([M,v,A])=>m(Array.from({length:90},(I,w)=>{let E=w/89,D=E*62+A;return[ki(-.022,.056,E),.098+Math.cos(D)*.0044-E*.012+Math.sin(E*3.14)*.008,v+Math.sin(D)*.0044]}),85e-5,Se(M,{roughness:.5}),200,5)),m([[-.094,.1,.02],[-.108,.12,.022],[-.1,.124,.01],[-.078,.108,.004]],.0011,Se(11739932)),m([[-.094,.1,.017],[-.112,.116,.016],[-.104,.121,.006],[-.082,.108,0]],.0011,l);let T=new Ds(16773327,22,9,.5,.8,1.4);return T.position.set(1.5,.7,0),T.target.position.set(4,0,0),e.add(T,T.target),mn(e,[...n,...t,S]),{bot:e,wheels:t,steerers:n,head:S,lamp:T,x:2.4,z:2.4,a:0,v:0,turn:0,lap:0}}async function Tv(i,e,t,n=4e4){let s=[];for(let D of e)D.traverse(B=>{if(!(!B.isMesh||B.isSkinnedMesh||B.isInstancedMesh||B.material.isShaderMaterial||B.material.colorWrite===!1||B.material.transparent&&!B.material.map)){for(let P=B;P;P=P.parent)if(!P.visible)return;s.push(B)}});let r=new O,a=new O,o=new O,l=new Map,c=D=>{if(!l.has(D)){let B=null;try{let P=document.createElement("canvas");P.width=P.height=96;let V=P.getContext("2d",{willReadFrequently:!0});V.drawImage(D.image,0,0,96,96),B=V.getImageData(0,0,96,96).data}catch{}l.set(D,B)}return l.get(D)},u=[],h=0,f=performance.now(),d=async()=>{performance.now()-f>6&&(await t(),f=performance.now())};for(let D of s){let B=D.geometry.attributes.position,P=D.geometry.index,V=Math.floor((P?P.count:B.count)/3),z=new Float32Array(V),H=U=>P?P.getX(U):U,J=0;D.updateWorldMatrix(!0,!1);for(let U=0;U<V;U++)r.fromBufferAttribute(B,H(U*3)).applyMatrix4(D.matrixWorld),a.fromBufferAttribute(B,H(U*3+1)).applyMatrix4(D.matrixWorld).sub(r),o.fromBufferAttribute(B,H(U*3+2)).applyMatrix4(D.matrixWorld).sub(r),J+=z[U]=a.cross(o).length()/2,U%4e3===3999&&await d();u.push({m:D,p:B,n:V,area:z,id:H}),h+=J,await d()}let m=new Float32Array(n*3),b=new Uint8Array(n*3),g=new Float32Array(n).fill(1e9),p=new Ne,x=n/h,S=0,y=0;for(let{m:D,p:B,n:P,area:V,id:z}of u){let{uv:H,color:J}=D.geometry.attributes,U=D.material.map,X=U&&H?c(U):null;for(let K=0;K<P;K++){for(y+=V[K]*x;y>=1&&S<n;){y--;let j=ct(S+.31),F=ct(S+.77);j+F>1&&(j=1-j,F=1-F);let[C,k,q]=[z(K*3),z(K*3+1),z(K*3+2)],ee=1-j-F;if(r.fromBufferAttribute(B,C).multiplyScalar(ee).addScaledVector(a.fromBufferAttribute(B,k),j).addScaledVector(o.fromBufferAttribute(B,q),F).applyMatrix4(D.matrixWorld).toArray(m,S*3),p.copy(D.material.color),J&&p.multiply(new Ne(J.getX(C),J.getY(C),J.getZ(C))),p.convertLinearToSRGB(),X){let se=_e=>(_e%1+1)%1,fe=Math.floor(se(H.getX(C)*ee+H.getX(k)*j+H.getX(q)*F)*95.9),pe=se(H.getY(C)*ee+H.getY(k)*j+H.getY(q)*F),be=(Math.floor((U.flipY?1-pe:pe)*95.9)*96+fe)*4;p.r*=X[be]/255,p.g*=X[be+1]/255,p.b*=X[be+2]/255}let Z=56+199*Math.min(1,.75+ct(S)*.3);b[S*3]=Math.min(255,34+p.r*Z),b[S*3+1]=Math.min(255,44+p.g*Z),b[S*3+2]=Math.min(255,42+p.b*Z),S++}K%4e3===3999&&await d()}await d()}let T=new Tt;T.setAttribute("position",new At(m,3)),T.setAttribute("tint",new At(b,3,!0));let M=new At(g,1);M.setUsage(Gf),T.setAttribute("born",M),T.setDrawRange(0,S);let v={t:{value:0},px:{value:900},size:{value:.15},open:{value:0},spin:{value:0},home:{value:new O}},A=new qn(T,new ht({transparent:!0,depthWrite:!1,uniforms:v,vertexShader:`attribute vec3 tint; attribute float born; uniform float t,px,size,open,spin; uniform vec3 home; varying vec4 vC;
    void main(){ float a=clamp((t-born)/1.15,0.,1.), e=a*a*(3.-2.*a); vec3 q=(position-vec3(0.,0.,-.8))*size*open; q.xz=mat2(cos(spin),-sin(spin),sin(spin),cos(spin))*q.xz; vec3 p=mix(position,home+q,e); p.y+=sin(e*3.1416)*1.5; vec4 v=viewMatrix*vec4(p,1.); gl_Position=projectionMatrix*v; float fresh=1.-smoothstep(.9,1.,a);
      vC=vec4(mix(tint*tint*1.25,vec3(.35,1.1,.8),fresh*.65),t<born?0.:mix(.95,.6,fresh)*open); if(t<born) gl_Position=vec4(2.,2.,2.,1.); gl_PointSize=clamp(px*mix(.021,.034,fresh)/-v.z,1.5,7.); }`,fragmentShader:`varying vec4 vC; void main(){ vec2 q=gl_PointCoord-.5; if(dot(q,q)>.25) discard; gl_FragColor=vC;
#include <tonemapping_fragment>
}`}));A.frustumCulled=!1,A.visible=!1,i.add(A);let I=new Rt(new Es(.985,1,96),new wt({color:new Ne(9429181).multiplyScalar(1.6),transparent:!0,opacity:0,side:gt,depthWrite:!1}));I.rotation.x=-Math.PI/2,I.scale.set(2.25,1.25,1),I.visible=!1,i.add(I);let w=0,E=D=>g[D]<1e8;return{points:A,base:I,uniforms:v,get share(){return w/S},see(D,B,P,V,z,H,J=1){let U=Math.cos(V),X=Math.cos(P),K=-Math.sin(P),j=0;for(let F=0;F<S;F++){if(g[F]<1e8)continue;let C=m[F*3]-D,k=m[F*3+2]-B,q=Math.hypot(C,k);q>z||C*X+k*K<U*q||Math.random()>J||(g[F]=H+Math.random()*.35,j++)}return j&&(w+=j,M.needsUpdate=!0),j},fresh(D,B,P){let V=0;for(let z=0;z<S;z+=4)!E(z)&&Math.hypot(m[z*3]-D,m[z*3+2]-B)<P&&(V+=4);return V/S},clear(){g.fill(1e9),w=0,M.needsUpdate=!0}}}var ps=[[["Set up","my life"],"Set up my life.",[["spark","The whole app builds itself"],["chat","It asks one short question at a time"],["check","One tap is enough to answer"]],["Morning","08:00","#ffb98a",1],12,[["0 kcal","of 2,100",0],["18:00","4 exercises",0],["09:00","Not started",0],["30 min","Planned",0],["3 left","Today",0],["7 h 40","Slept well",1]]],[["I had","2 eggs"],"I had 2 eggs.",[["food","180 kcal and 13 g of protein, noted"],["camera","A photo or a barcode works too"],["chat","\u201COnly half\u201D corrects it"]],["Morning","08:20","#ffb98a",2],12,[["180 kcal","13 g protein",1],["18:00","4 exercises",0],["09:00","Not started",0],["30 min","Planned",0],["3 left","Today",0],["7 h 40","Slept well",1]]],[["Starting","work"],"Starting work.",[["clock","The timer runs by itself"],["check","\u201CFinished work\u201D stops it"],["list","What is next is always on top"]],["Day","09:00","#8fbcff",3],12,[["180 kcal","13 g protein",1],["18:00","4 exercises",0],["","Since 09:00",2],["30 min","Planned",0],["2 left","Today",0],["7 h 40","Slept well",1]]],[["Finished","piano"],"Finished piano, half an hour.",[["check","30 minutes, done"],["flame","13 days in a row"],["chart","Every side of the day is full"]],["Evening","20:10","#bba6ff",6],13,[["1,940 kcal","112 g protein",1],["4 of 4","Exercises",1],["7 h 50","Work",1],["30 min","Piano",1],["All done","Today",1],["23:00","Next",0]]]],wv=(i,e,t,n=0)=>{let s=new rr,r=i/2-n,a=e/2-n;return t-=n,s.moveTo(-r+t,-a).lineTo(r-t,-a).absarc(r-t,-a+t,t,-Math.PI/2,0).lineTo(r,a-t).absarc(r-t,a-t,t,0,Math.PI/2).lineTo(-r+t,a).absarc(-r+t,a-t,t,Math.PI/2,Math.PI).lineTo(-r,-a+t).absarc(-r+t,-a+t,t,Math.PI,Math.PI*1.5),s},ih=(i,e,t,n,s=.03)=>new na(wv(i,e,n,s),{depth:t-2*s,bevelSize:s,bevelThickness:s,bevelSegments:3,curveSegments:10}).translate(0,0,s).rotateX(-Math.PI/2),pp=(i,e,t)=>{let n=new gl(wv(i,e,t),10),s=n.attributes.position,r=n.attributes.uv;for(let a=0;a<r.count;a++)r.setXY(a,s.getX(a)/i+.5,s.getY(a)/e+.5);return n.rotateX(-Math.PI/2)},mp=(i,e=.6)=>Se(6184548,{map:i,emissive:16777215,emissiveMap:i,emissiveIntensity:e,roughness:.8,envMapIntensity:.3});function _v(i,e,t){let n=0,s=9,r=0,a=-1,o=[],l=(...F)=>o.push(F),c=[0,0,0,0,0,0],u=-1.15,h=["Food","Sport","Work","Piano","To-dos","Sleep"],f=nt(i,e,0,t),d=(F,C,k=24,q=F)=>new qt(q,F,C,k),m=F=>new Sn(F,20,14),b=F=>new wt({color:F}),g=F=>1-(1-En(F,0,1))**3,p=Se(15789025,{roughness:.5}),x=Se(9148400,{roughness:.45}),S=Se(13209426,{roughness:.6}),y=Se(2303535,{roughness:.5}),T=Se(12107204,{metalness:.8,roughness:.28}),M=Se(12571903,{roughness:.2}),v=Se(15901471,{roughness:.28});Y(f,ih(3.5,5.06,.2,.5,.05),Se(5988459,{metalness:.85,roughness:.3}),u,.01,0),Y(f,ih(3.4,4.96,.03,.46,.01),Se(658451,{roughness:.34,envMapIntensity:.4}),u,.19,0),Y(f,tt(.05,.09,.5,.02),T,u+1.76,.12,-1.2);for(let F of[-.5,-1.2])Y(f,tt(.05,.09,.36,.02),T,u-1.76,.12,F);let A=.222,I=(F,C,k,q,ee,Z,se,fe)=>{let pe=Y(f,pp(F,C,k),mp(se,fe??.9),q,Z,ee);return pe.castShadow=!1,pe},w=zt(1100,330,(F,C,k)=>{let[q,ee,Z,se]=ps[n][3],fe=F.createLinearGradient(0,0,0,k);F.fillStyle="#10131d",F.fillRect(0,0,C,k),fe.addColorStop(0,Z+"66"),fe.addColorStop(1,Z+"00"),F.fillStyle=fe,F.fillRect(0,0,C,k),F.textAlign="left",F.fillStyle=Z,F.font=`500 104px ${li}`,F.fillText(q,46,128),F.fillStyle="#a9b0c8",F.font=`400 46px ${li}`,F.fillText(`Tuesday, ${ee}`,50,200),fr(F,"flame",C-178,92,74,"#ffb84a",2),F.fillStyle="#f2f3f8",F.font=`500 62px ${li}`,F.fillText(ps[n][4],C-132,114),F.strokeStyle="#2c3142",F.lineWidth=8,F.lineCap="round",F.beginPath(),F.moveTo(60,276),F.lineTo(C-60,276),F.stroke();for(let pe=0;pe<6;pe++)F.fillStyle=pe<se-1?"#74d490":pe===se-1?Z:"#2c3142",F.beginPath(),F.arc(60+pe*(C-120)/5,276,pe===se-1?22:14,0,7),F.fill()});I(3.14,.94,.3,u,-1.94,A,w);let E=zt(1100,180,(F,C,k,q=0)=>{F.fillStyle="#1b1f2d",F.fillRect(0,0,C,k),F.textAlign="left",F.textBaseline="middle",F.font=`${q?500:400} 58px ${li}`,F.fillStyle=q?"#f2f3f8":"#8d94ad",F.fillText(q?ps[n][1].slice(0,q):"Say or type",64,k/2+4),q<20&&fr(F,"camera",C-226,k/2,74,"#a9b0c8",1.9),F.fillStyle="#aab6ff",F.beginPath(),F.arc(C-92,k/2,64,0,7),F.fill(),fr(F,"mic",C-92,k/2,66,"#12162a",2)}),D=nt(f,u,A-.02,2.06);Y(D,ih(3.1,.52,.08,.25,.02),Se(2896194,{roughness:.4}));{let F=Y(D,pp(3.04,.47,.23),mp(E,1),0,.083,0);F.castShadow=!1}let B=ps.map(([F],C)=>{let k=zt(480,264,(ee,Z,se)=>{let fe=C===n;ee.fillStyle=fe?"#b9c3ff":"#e9e2d5",ee.fillRect(0,0,Z,se),ee.fillStyle=fe?"#1b2150":"#2a2520",ee.textAlign="center",ee.font=`500 74px ${li}`,F.forEach((pe,be)=>ee.fillText(pe,Z/2,112+be*84))}),q=Y(f,tt(1.98,.32,1.08,.1),Se(13617080,{roughness:.55}),1.72,.12,-1.8+C*1.2);return Y(q,new Ct(1.8,.92),Se(12434100,{map:k,roughness:.6}),0,.162,0,-Math.PI/2).castShadow=!1,{cap:q,face:k}}),V=[F=>{Y(F,d(.33,.035,40,.36),p,0,.02,0),Y(F,d(.24,.012,36),Se(14538182),0,.04,0);let C=[[-.09,-.05,0],[.1,.07,1]].map(([q,ee,Z])=>{let se=nt(F,q,.045,ee);return Y(se,m(.17),Se(16777215,{roughness:.35})).scale.set(1,.14,.84),se.rotation.y=Z*2,Y(se,m(.075),v,.01,.03,0).scale.y=.7,se}),k=nt(F,.42,.02,.02);Y(k,tt(.03,.02,.5,.008),T,0,0,.06);for(let q of[-1,0,1])Y(k,tt(.014,.016,.14,.005),T,q*.028,0,-.24);return l(F,C),q=>C.forEach(ee=>{ee.visible=q>0})},F=>{let C=nt(F,0,.17,0);Y(C,d(.035,.5,12),T,0,0,0,0,0,Math.PI/2);for(let k of[-1,1])Y(C,d(.17,.1,6),y,k*.22,0,0,0,0,Math.PI/2),Y(C,d(.12,.08,6),x,k*.31,0,0,0,0,Math.PI/2);return C.rotation.y=-.4,l(C),k=>{C.position.y=k===3?.2:.17,C.rotation.z=k===3?.34:0}},F=>{let C=nt(F,0,.05,-.2),k=b(724244);Y(F,tt(.72,.045,.46,.02),T,0,.025,.02),Y(F,tt(.6,.01,.2,.004),y,0,.05,-.04),Y(C,tt(.72,.48,.03,.015),T,0,.24,-.01),Y(C,new Ct(.66,.41),k,0,.245,.007).castShadow=!1,l(F,[C]),l(C);let q=1.5,ee=1.5;return Object.assign(Z=>{q=Z===2?-.22:1.5,k.color.set(Z===2?10465535:724244)},{step(Z,se){ee=se?q:ki(ee,q,1-Math.exp(-Z*7)),C.rotation.x=ee}})},F=>{Y(F,tt(.86,.13,.42,.03),Se(1908519,{roughness:.28}),0,.065,0),Y(F,tt(.86,.16,.08,.02),Se(1908519,{roughness:.28}),0,.15,-.17);let C=Array.from({length:8},(q,ee)=>Y(F,tt(.092,.05,.27,.01),p,-.343+ee*.098,.135,.06));for(let q of[0,1,3,4,5])Y(F,tt(.05,.06,.15,.01),y,-.294+q*.098,.17,0);l(F,C);let k=9;return Object.assign(q=>{k=q===3?0:9},{step(q,ee){k>6||ee||(k+=q,C.forEach((Z,se)=>{Z.rotation.x=k<5?.13*Math.max(0,Math.sin(k*9-[0,3,1,5,2,6,4,7][se]*1.1))**6:0}))}})},F=>{F.scale.setScalar(.8),F.position.z+=.13;let C=0,k=zt(260,330,(Z,se,fe)=>{Z.fillStyle="#f7f1e4",Z.fillRect(0,0,se,fe),Z.fillStyle="#d8543a",Z.fillRect(0,0,se,44);for(let pe=0;pe<3;pe++){let be=108+pe*82,_e=pe<C;hr(Z,26,be-26,52,52,14,_e?"#4fae74":"#d9cfbb"),_e&&sh(Z,52,be,15,"#fff",8),hr(Z,98,be-9,[128,96,118][pe],18,9,_e?"#cfc5b0":"#6f675a")}}),q=nt(F,-.03,0,0);q.rotation.x=-.5,Y(q,tt(.5,.64,.05,.02),S,0,.32,-.03),Y(q,new Ct(.46,.58),Se(16777215,{map:k,roughness:.8}),0,.32,.001).castShadow=!1;let ee=nt(F,.33,.04,.1);return ee.rotation.set(Math.PI/2,0,-.5),Y(ee,d(.028,.5,6),v),Y(ee,d(.001,.09,6,.028),S,0,-.29,0),Z=>{C=Z,k.redraw()}},F=>{Y(F,tt(.8,.11,.46,.03),S,0,.08,0),Y(F,tt(.75,.1,.42,.045),p,0,.18,0),Y(F,tt(.05,.38,.46,.02),S,-.4,.2,0),Y(F,tt(.17,.08,.3,.035),M,-.27,.25,0),Y(F,tt(.46,.09,.44,.035),x,.15,.215,0);let C=Y(F,new na(new rr().absarc(0,0,.16,.982,5.301,!1).absarc(.08,0,.1334,4.779,1.504,!0),{depth:.03,bevelEnabled:!1}),b(16769955),.08,.5,-.16,0,0,-.45);return C.scale.setScalar(.8),C.castShadow=!1,l(F,[C]),k=>C.scale.setScalar(k===3?1.2:.8)}].map((F,C)=>{let k=u+(C%2?.79:-.79),q=-.95+Math.floor(C/2)*1.09,ee=nt(f,k,A-.012,q),Z=Se(2896194,{roughness:.45,emissive:9148400,emissiveIntensity:0}),se={s:0},fe=zt(560,374,(te,me,ue)=>{let[ye,ve,Oe]=ps[se.s][5][C];if(te.fillStyle="#1b1f2d",te.fillRect(0,0,me,ue),te.textAlign="left",te.fillStyle="#a9b0c8",te.font=`500 40px ${li}`,te.fillText(h[C],36,72),te.fillStyle=Oe===2?"#aab6ff":"#f2f3f8",te.font=`500 ${ye.length>8?50:62}px ${li}`,te.fillText(Oe===2?`0:00:${String(r).padStart(2,"0")}`:ye,36,178),te.fillStyle="#8d94ad",te.font=`400 34px ${li}`,te.fillText(ve,36,232),Oe){let Ee=Oe===1?"#74d490":"#aab6ff",ut=Oe===1?"done":"running";te.font=`500 32px ${li}`;let Be=te.measureText(ut).width;hr(te,32,276,Be+82,56,28,Ee+"2b"),te.fillStyle=Ee,Oe===1?sh(te,62,303,11,Ee,6):(te.beginPath(),te.arc(62,304,10,0,7),te.fill()),te.fillStyle=Ee,te.fillText(ut,88,315)}});Y(ee,ih(1.5,1,.09,.14,.02),Z),Y(ee,pp(1.46,.96,.125),mp(fe,.95),0,.093,0).castShadow=!1;let pe=nt(ee,.36,.094,.04),be=F(pe);be(0),be.step?.(1,!0);let _e=Y(f,m(.075),b(12174335),0,-9,0);return _e.castShadow=!1,Object.assign(se,{t:ee,m:Z,set:be,face:fe,orb:_e,px:k,pz:q,wait:0})}),z=new Vt,H=Se(2896194,{roughness:.45});V.forEach(({t:F,m:C})=>{let k=F.clone();k.traverse(q=>{q.material===C&&(q.material=H)}),z.add(k)}),mn(z),f.add(z),o.forEach(F=>mn(...F));let J=()=>{z.visible=n===0&&s>4,V.forEach(({t:F})=>{F.visible=!z.visible})};J();let U=F=>{F.s=n,F.set(n),F.face.redraw()};function X(F,C){let k=n,q=F===0||C;n=F,s=C?9:0,r=0,a=-1;let ee=0;V.forEach((Z,se)=>{c[se]=+(q||ps[k][5][se].join()!==ps[F][5][se].join()),Z.wait=.62+(c[se]?ee++:0)*(q?.13:.1),C&&(U(Z),Z.set.step?.(1,!0),Z.t.rotation.x=0,Z.t.position.y=A-.012,Z.m.emissiveIntensity=0,Z.orb.position.y=-9)}),B.forEach(Z=>Z.face.redraw()),C&&(w.redraw(),E.redraw()),J()}let K=0;function j(F){if(n===2&&z.visible===!1){s+=s>4?F:0;let Z=Math.max(0,Math.floor(s-.9))%60;Z!==r&&s>1.2&&(r=Z,V[2].face.redraw())}if(V.forEach(Z=>Z.set.step?.(F)),s>4)return;s+=F,s>4&&(J(),E.redraw());let C=ps[n][1].length,k=Math.min(C,Math.floor(En((s-.16)/.5,0,1)*C/3)*3+(s>.66?3:0));k!==a&&s<4&&(a=k,E.redraw(k)),s>.62&&K!==n&&(K=n,w.redraw());let q=-1.8+n*1.2,ee=En(s/.3,0,1);V.forEach((Z,se)=>{let fe=c[se],pe=En((s-Z.wait+.1)/.4,0,1),be=fe?En((s-Z.wait-.26)/.62,0,1):0;ee<1&&se===0?Z.orb.position.set(ki(1.72,u+1.2,ee),.7+Math.sin(ee*Math.PI)*.9,ki(q,2.06,ee)):fe&&pe>0&&pe<1?Z.orb.position.set(ki(u,Z.px,pe),.5+Math.sin(pe*Math.PI)*1.2,ki(2.06,Z.pz,pe)):Z.orb.position.y=-9,Z.t.position.y=A-.012+Math.sin(be*Math.PI)*1.2,Z.t.rotation.x=-g(be)*Math.PI*2,be>.22&&Z.s!==n&&U(Z),Z.m.emissiveIntensity=be>0?.5*En(1-(s-Z.wait-.7)/1.3,0,1):0})}return{g:f,x:e,z:t,caps:B,tiles:V,say:X,step:j,get now(){return n},get busy(){return s<2},redraw(){B.forEach(F=>F.face.redraw()),V.forEach(F=>F.face.redraw()),w.redraw(),E.redraw()}}}var gp=[[0,"Show the real thing",["list","A list of skills"],["cube","The thing itself"]],[12,"Let it work alone",["phone","Someone steers"],["picar","It finds its way"]],[25,"Let people try it",["eye","Only look"],["play","Walk in and play"]],[49,"Tell it in two ways",["text","Only text"],["film","Voice and film"]]],Gs=[["How many test chambers does the portal lead to?",["Twelve","Twenty","Fifty"],1],["Who drives the small car?",["My phone","The knight","It drives itself"],2]];function Ev(i,e,t,n){let s=nt(i,e,0,t),r=6.2,a=4.25,o=2048,l=1404,c=[],u=w=>.5*Math.pow(Math.sin(Math.min(1,w*1.15)*Math.PI),.6)*(1-w*.35)*.62+.2,h=0,f=null,d=[0,1,2].map(w=>330+w*300),m=zt(o,l,(w,E,D,B=-1)=>{w.fillStyle="#ece2cd",w.fillRect(0,0,E,D);let P=w.createLinearGradient(E/2-170,0,E/2+170,0);if(P.addColorStop(0,"#6b543400"),P.addColorStop(.5,"#4a371e99"),P.addColorStop(1,"#6b543400"),w.fillStyle=P,w.fillRect(0,0,E,D),w.textAlign="left",f){let[X,K,j]=Gs[f.k];w.fillStyle="#1c150d",w.font="500 92px Literata, Georgia, serif",w.fillText("Quick quiz",150,220),w.fillStyle="#8a7f70",w.font="400 50px Literata, Georgia, serif",w.fillText(`Question ${f.k+1} of ${Gs.length}`,150,304),w.fillStyle="#1c150d",w.font="400 76px Literata, Georgia, serif";let F="",C=460;for(let k of[...X.split(" "),null])(k===null||w.measureText(F+k).width>E/2-300)&&(w.fillText(F,150,C),C+=104,F=""),F+=k+" ";f.done&&(w.fillStyle="#2f7d4c",w.font="500 60px Literata, Georgia, serif",w.fillText(`You know ${f.known} of ${Gs.length}`,150,D-190)),K.forEach((k,q)=>{let ee=f.done&&q===j,Z=f.done&&q===f.pick&&!ee,se=E/2+130,fe=d[q]-116;w.fillStyle=ee?"#cfe6cf":Z?"#f0cdbf":"#fbf5e8",w.beginPath(),w.roundRect(se,fe,750,232,40),w.fill(),w.lineWidth=6,w.strokeStyle=ee?"#2f7d4c":Z?"#b5482f":"#cbbd9f",w.stroke(),w.fillStyle=ee?"#1f5c36":Z?"#8c3520":"#1c150d",w.font="500 72px Literata, Georgia, serif",w.fillText(k,se+56,fe+140),ee&&sh(w,se+660,fe+116,30,"#2f7d4c",13)});return}let V=150,z=200,H=0,J=()=>H?E/2+130:150,U=()=>H?E-140:E/2-130;n.forEach(([X],K)=>{let j=K<4;w.font=j?"500 84px Literata, Georgia, serif":"400 63px Literata, Georgia, serif";let F=w.measureText(X+" ").width,C=100;if(K===2&&(V=J(),z+=100),K===4&&(V=J(),z+=156),V+F-16>U()&&(V=J(),z+=C),z>D-110&&!H&&(H=1,V=J(),z=200),B===-2){V+=F;return}K||(w.fillStyle="#a5702a",w.font="500 48px Literata, Georgia, serif",w.fillText("Key idea",E/2+130,806),w.fillStyle="#1c150d",w.font="500 70px Literata, Georgia, serif",w.fillText(gp[h][1],E/2+130,880),w.font="500 84px Literata, Georgia, serif"),K===B&&(w.fillStyle="#ffb84a",w.beginPath(),w.roundRect(V-10,z-(j?74:60),F+6,j?100:82,16),w.fill()),w.fillStyle=B>=0&&K>B?"#8a7f70":"#1c150d",w.fillText(X,V,z);let k=(V+F/2-8)/E-.5,q=(z-66)/D-.5;c[K]=new O(k*r,u(Math.abs(k)*2),q*a),V+=F})}),b=new Ct(r,a,80,1);b.rotateX(-Math.PI/2);let g=b.attributes.position;for(let w=0;w<g.count;w++)g.setY(w,u(Math.abs(g.getX(w))/(r/2)));b.computeVertexNormals();let p=Y(s,b,Se(10656653,{map:m,roughness:1,normalMap:Jt.panel.normalMap,normalScale:new ae(.25,.25),envMapIntensity:.5}));p.castShadow=!1;let x=zt(16,128,(w,E,D)=>{for(let B=0;B<D;B++){let P=176+ct(B)*66;w.fillStyle=`rgb(${P},${P*.93},${P*.8})`,w.fillRect(0,B,E,1)}}),S=Se(15129798,{map:x,roughness:.95,side:gt}),y=(w,E)=>{let D=new Ct(1,1,w,1),B=D.attributes.position;for(let P=0;P<B.count;P++){let[V,z,H]=E(D.attributes.uv.getX(P),D.attributes.uv.getY(P));B.setXYZ(P,V,z,H)}D.computeVertexNormals(),Y(s,D,S)},T=.1;for(let w of[-1,1])y(80,(E,D)=>{let B=(E-.5)*r;return[B,ki(T,u(Math.abs(B)/(r/2))-.002,D),w*a/2]}),y(1,(E,D)=>[w*r/2,ki(T,u(1)-.002,D),(E-.5)*a]);Y(s,tt(r+.3,.09,a+.3,.04),Jt.cloth,0,.05,0),Y(s,new qt(.13,.13,a+.3,24,1,!1,0,Math.PI),Jt.cloth,0,.05,0,Math.PI/2,0,Math.PI/2).scale.set(1,1,.5);for(let w of[-1,1])for(let E of[-1,1])Y(s,tt(.42,.105,.42,.03),Jt.brass,w*(r/2-.055),.05,E*(a/2-.055));{let E=new Ct(.13,1,1,40),D=E.attributes.position;for(let B=0;B<D.count;B++){let P=1-E.attributes.uv.getY(B),V=D.getX(B),z=ki(-.3,a/2+.75,P),H=z>a/2;D.setXYZ(B,V+.05+(H?Math.sin((z-a/2)*4)*.08:0),H?Math.max(.012,.22-(z-a/2)*1.6):.212,H?a/2+Math.min(.12+(z-a/2)*.8,z-a/2+.02):z)}E.computeVertexNormals(),Y(s,E,Se(11680294,{roughness:.45,side:gt}))}let M=[0,1].map(()=>ln(0,11,.55)),v=-1,A=[0,1].map(w=>{let E=zt(480,400,(P,V,z)=>{let[H,J]=gp[Math.max(0,v)][2+w],U=w?"#1f5c36":"#8c3520";P.fillStyle=w?"#dcecd6":"#f4dccf",P.fillRect(0,0,V,z),fr(P,H,V/2,158,190,U,1.6),P.fillStyle=U,P.font=`500 46px ${li}`,P.textAlign="center",P.fillText(J,V/2,340),P.beginPath(),P.arc(62,62,34,0,7),P.fill(),w?sh(P,62,62,15,"#fff",8):(P.strokeStyle="#fff",P.lineWidth=8,P.lineCap="round",P.beginPath(),P.moveTo(50,50),P.lineTo(74,74),P.moveTo(74,50),P.lineTo(50,74),P.stroke())}),D=[1.02,2.34][w],B=nt(s,D,u(D/(r/2))+.02,1.95);return B.rotation.z=-.05,Y(B,tt(1.24,1.03,.04,.015),Se(15327436,{roughness:.9}),0,.52,-.022),Y(B,new Ct(1.2,.99),Se(16777215,{map:E,roughness:.95}),0,.52,.001).castShadow=!1,mn(B),B.visible=!1,{o:B,face:E}});function I(w,E,D,B){let P=Math.max(0,gp.findLastIndex(z=>E>=z[0])),V=w&&P!==v;return A.forEach(({o:z},H)=>{let J=B?M[H].put(+w):M[H].to(+(w&&!V),D,w?11-H*2.5:15);z.visible=J>.02,z.rotation.x=-1.5+Math.max(0,J)*1.02}),V&&(B||M[1].x<.12)?(v=h=P,A.forEach(z=>z.face.redraw()),!0):!1}return{g:s,x:e,z:t,w:r,d:a,page:m,spots:c,rise:u,sheet:p,ideas:I,get quiz(){return f},ask(w){f=w,m.redraw()},answer:w=>new O(e+r*.455,u(.91),t+(d[w]/l-.5)*a+.1),row:(w,E)=>w>e+.2&&w<e+r/2?d.findIndex(D=>Math.abs(E-t-(D/l-.5)*a)<.42):-1,redraw(){m.redraw(),A.forEach(w=>w.face.redraw())}}}function Rv(i,e,t,n,s,r){let a=nt(i,e,0,t),o=nt(i,n,.15,s),l=64,c=new Uint8Array(l*4),u=new _s(c,l,1);u.wrapS=hn,u.magFilter=u.minFilter=Et;let h={cover:{value:u},mid:{value:new ae(n,s)},full:{value:0}},f=`uniform sampler2D cover; uniform vec2 mid; uniform float full; float h3(vec3 p){ p=fract(p*.3183+.1); p*=17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
    float got(vec3 p){ return max(full,texture2D(cover,vec2(atan(p.z-mid.y,p.x-mid.x)/6.28318,.5)).r); }`,d=j=>{let F=j.clone();return F.side=gt,F.onBeforeCompile=C=>{Object.assign(C.uniforms,h),C.vertexShader=C.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <fog_vertex>",`#include <fog_vertex>
vW=(modelMatrix*vec4(transformed,1.)).xyz;`),C.fragmentShader=C.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW;`+f).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
float c0=got(vW)*1.08, c1=h3(floor(vW*60.)); if(c0<c1+.02) discard;`).replace("#include <opaque_fragment>",`outgoingLight+=vec3(.55,.9,.75)*smoothstep(.16,.0,c0-c1)*step(c0,1.)*1.6;
#include <opaque_fragment>`)},F},m=()=>{let j=new Vt,F=es("tree");return j.add(jt(es("pot"),"pot")),F.scale.setScalar(.47),F.position.set(-.06,.58,.02),F.rotation.y=.6,j.add(F),F.traverse(C=>{C.isMesh&&(C.castShadow=C.receiveShadow=!0,C.material.side=gt,C.material.transparent=!1,C.material.depthWrite=!0,C.material.name==="leaf"?(C.material.color.setRGB(2.3,2.6,1.4),C.material.roughness=.8,C.material.emissive.set(5861418),C.material.emissiveMap=C.material.map,C.material.emissiveIntensity=.5):C.material.name!=="glaze"&&C.material.color.setRGB(1.5,1.35,1.2))}),j},b=m(),g=m(),p=[];b.rotation.y=g.rotation.y=.25,a.add(b),o.add(g),o.scale.setScalar(r);let x=new Map;g.traverse(j=>{j.isMesh&&(x.has(j.material)||x.set(j.material,d(j.material)),j.userData.name=j.material.name,j.material=x.get(j.material),j.castShadow=!1,p.push(j))});let S=jt(es("things"),"laptop");S.position.set(n,0,s),S.rotation.set(0,.95,0),i.add(S);let y=jt(S,"lid"),T=zt(1160,740,(j,F,C)=>{let k=j.createRadialGradient(F*.56,C*.7,30,F*.56,C*.7,F*.75);k.addColorStop(0,"#1d4a3e"),k.addColorStop(1,"#081210"),j.fillStyle=k,j.fillRect(0,0,F,C);let q=C*.44;j.strokeStyle="#8fe0bd4d",j.lineWidth=2.5,j.beginPath();for(let ee=-16;ee<=16;ee++)j.moveTo(F/2+ee*44,q),j.lineTo(F/2+ee*190,C);for(let ee=0;ee<9;ee++){let Z=q+(C-q)*(ee/8)**1.9;j.moveTo(0,Z),j.lineTo(F,Z)}j.stroke(),j.strokeStyle="#8fe0bd",j.lineWidth=7,j.lineCap=j.lineJoin="round";for(let[ee,Z]of[[1,1],[-1,1],[1,-1],[-1,-1]]){let se=F/2-ee*F*.32,fe=C*.56-Z*C*.33;j.beginPath(),j.moveTo(se,fe+Z*54),j.lineTo(se,fe),j.lineTo(se+ee*54,fe),j.stroke()}fr(j,"fieldwork",62,58,54,"#8fe0bd",2),j.fillStyle="#eafff5",j.font=`500 40px ${li}`,j.textBaseline="middle",j.fillText("Fieldwork",104,61)});Y(y,new Ct(2.9,1.85),new wt({map:T,color:new Ne(1.5,1.5,1.5)}),0,1.02,.05).castShadow=!1,mn(S,[y]);let M=[],v=[],A=new O,I=new O,w=new O,E={bark:[.62,.5,.38],twig:[.5,.42,.32],leaf:[.5,.72,.34],glaze:[.2,.62,.62],moss:[.42,.6,.28],stone:[.7,.68,.64]};o.updateMatrixWorld(!0);let D=p.map(j=>{let F=j.geometry.attributes.position,C=j.geometry.index,k=C.count/3,q=new Float32Array(k),ee=0;for(let Z=0;Z<k;Z++)[A,I,w].forEach((se,fe)=>se.fromBufferAttribute(F,C.getX(Z*3+fe)).applyMatrix4(j.matrixWorld)),ee+=q[Z]=I.sub(A).cross(w.sub(A)).length()/2;return{m:j,p:F,ix:C,n:k,area:q,all:ee}}),B=26e3/D.reduce((j,F)=>j+F.all,0),P=0;for(let{m:j,p:F,ix:C,n:k,area:q}of D){let[ee,Z,se]=E[j.userData.name]||E.stone,fe=0;for(let pe=0;pe<k;pe++)if(fe+=q[pe]*B,!(fe<1))for([A,I,w].forEach((be,_e)=>be.fromBufferAttribute(F,C.getX(pe*3+_e)).applyMatrix4(j.matrixWorld));fe>=1;){fe--,P++;let be=ct(P+.31),_e=ct(P+.77);be+_e>1&&(be=1-be,_e=1-_e),M.push(A.x+(I.x-A.x)*be+(w.x-A.x)*_e,A.y+(I.y-A.y)*be+(w.y-A.y)*_e,A.z+(I.z-A.z)*be+(w.z-A.z)*_e);let te=.45+ct(P+.1)*.75;v.push(ki(ee,.7,.25)*te,ki(Z,.95,.25)*te,ki(se,.8,.25)*te)}}let V=new Tt;V.setAttribute("position",new lt(M,3)),V.setAttribute("color",new lt(v,3));let z=new qn(V,new ht({transparent:!0,depthWrite:!1,uniforms:{...h,px:{value:1}},vertexShader:`attribute vec3 color; varying vec3 vC; varying float vA; uniform float px; ${f} void main(){ vA=1.-smoothstep(.55,1.,got(position)); vC=color; vec4 v=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*v; gl_PointSize=clamp(px*.022/-v.z,1.1,6.); }`,fragmentShader:`varying vec3 vC; varying float vA; void main(){ vec2 q=gl_PointCoord-.5; if(dot(q,q)>.25||vA<.02) discard; gl_FragColor=vec4(vC*1.25,vA);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));z.frustumCulled=!1,i.add(z);let H=90,J=new Float32Array(H*3),U=Array.from({length:H},(j,F)=>({t:1+F/H,i:0})),X=new qn(new Tt().setAttribute("position",new At(J,3)),th({color:10481867,size:.17,opacity:1}));X.frustumCulled=!1,i.add(X);function K(j,F,C){U.forEach((k,q)=>{if(k.t+=j*.9,k.t>1){k.t=C?k.t%1:1+(q+1)/H;for(let be=0;be<12&&(k.i=Math.floor(Math.random()*M.length/3)*3,!(Math.cos(Math.atan2(M[k.i+2]-s,M[k.i]-n)-F)>.75));be++);}let ee=k.i,Z=k.t;if(Z>1){J[q*3+1]=-999;return}let se=Z*Z*(3-2*Z),fe=[M[ee],M[ee+1],M[ee+2]],pe=[e+(fe[0]-n)/r,(fe[1]-.15)/r,t+(fe[2]-s)/r];for(let be=0;be<3;be++)J[q*3+be]=ki(pe[be],fe[be],se)+(be===1?Math.sin(Z*Math.PI)*.9:0)}),X.geometry.attributes.position.needsUpdate=!0}return{g:a,desk:S,send:K,x:e,z:t,points:z,shared:h,look(j,F){let C=(j/(Math.PI*2)+1)%1*l;for(let k=-9;k<=9;k++){let q=(Math.floor(C)+k+l)%l,ee=Math.min(255,c[q*4]+F*255*Math.cos(k/9*1.5));c[q*4]=ee}u.needsUpdate=!0},share(){let j=0;for(let F=0;F<l;F++)j+=c[F*4];return j/l/255},fill(j){for(let F=0;F<l;F++)c[F*4]=j(F/l)*255;u.needsUpdate=!0}}}function Cv(i,e,t,n){let s=nt(i,e,0,t),r=jt(es("things"),"crate");r.position.set(0,0,0),s.add(r);let a=Y(jt(r,"label"),new Ct(1.3,.4),Se(16777215,{map:zt(780,240,(f,d,m)=>{f.fillStyle="#efe6d2",f.fillRect(0,0,d,m),fr(f,"experiments",100,m/2,104,"#2a2118",1.9),f.fillStyle="#2a2118",f.font=`500 96px ${li}`,f.textAlign="left",f.textBaseline="middle",f.fillText("Experiments",176,m/2+6)}),roughness:.9}),0,0,.034);a.castShadow=!1,mn(r);let o=Se(14211288,{roughness:.35,emissive:16777215,emissiveIntensity:.32,map:tp,emissiveMap:tp}),l=Se(15327954,{roughness:.8}),c=new Vt,u=Math.ceil(n.length/6);n.forEach((f,d)=>{let m=new Vt,b=new Ct(3,2),g=b.attributes.uv;for(let p=0;p<4;p++)g.setXY(p,(d%6+g.getX(p))/6,1-(Math.floor(d/6)+1-g.getY(p))/u);Y(m,b,o,0,0,.0135),Y(m,new Bi(3,2,.026),l),m.position.set(e+(ct(d)-.5)*.12,1.12+ct(d+5)*.16,t+.88-(d+14)%18*.1),m.rotation.set(-.3+(ct(d+9)-.5)*.05,0,(ct(d+3)-.5)*.06),m.scale.setScalar(.98),c.add(m)}),mn(c);let h=c;return i.add(h),{g:s,x:e,z:t,cards:h}}var rh=-2.7,yp=5.55,va=i=>(i-2)*3.35;function Dv(i){let e=Jt.oak,t=Jt.graphite,n=jt(i.root,"drawer"),s=(...u)=>tt(...u),r=zt(640,210,(u,h,f)=>{u.fillStyle="#efe6d2",u.fillRect(0,0,h,f),u.fillStyle="#2a1c0c",u.font=`500 104px ${li}`,u.textAlign="center",u.textBaseline="middle",u.fillText("Work",h/2,f/2+6)});Y(jt(n,"plate"),new Ct(2.14,.7),Se(16777215,{map:r,roughness:.9}),0,0,.054).castShadow=!1;let a=[0,1,2,3,4].map(u=>nt(n,va(u),rh,4.28)),o=(u,h,f)=>1-(1-En((u-h)/(f-h),0,1))**3,l=[],c={kind:0,fake:!1};{let u=a[0],h=-1,f=zt(720,480,(m,b,g,p=15)=>{m.fillStyle="#1d3a30",m.fillRect(0,0,b,g),m.strokeStyle="#e8efe6",m.fillStyle="#e8efe6",m.lineWidth=5;let x=y=>{let T=Math.floor(Math.log2(y+1)),M=y+1-2**T;return[b*(M+.5)/2**T,70+T*112]},S=[8,4,12,2,6,10,14,1,3,5,7,9,11,13,15];for(let y=0;y<p;y++){let[T,M]=x(y);if(y){let[v,A]=x(y-1>>1);m.beginPath(),m.moveTo(v,A+30),m.lineTo(T,M-30),m.stroke()}m.beginPath(),m.arc(T,M,30,0,7),m.stroke(),m.font=`500 34px ${li}`,m.textAlign="center",m.fillText(S[y],T,M+12)}}),d=nt(u,.1,0,-1.7);d.rotation.x=-.1,Y(d,s(2.75,1.9,.1,.04),e,0,1.02,0),Y(d,new Ct(2.55,1.7),Se(16777215,{map:f,roughness:.95}),0,1.02,.056),[[10243891,1.2,0],[3104138,1.1,.12],[14207400,1.15,-.1],[4156235,1,.2]].forEach(([m,b,g],p)=>{Y(u,s(b,.17,.8,.03),Se(m,{roughness:.7}),.85,.09+p*.175,.5,0,g,0),Y(u,s(b-.06,.11,.78,.01),Se(15327952),.87,.09+p*.175,.51,0,g,0)}),l.push(m=>{let b=m<0?15:Math.min(15,Math.floor(m*9));b!==h&&(h=b,f.redraw(b))})}{let u=a[1],h=zt(256,256,(M,v)=>{M.fillStyle="#f2ece0",M.fillRect(0,0,v,v),M.fillStyle="#4a2413";for(let A=0;A<8;A++)for(let I=0;I<8;I++)(I<1||A<1||I>6||A>6||ct(I*5+A*13)>.52)&&M.fillRect(I*32,A*32,32.5,32.5)});Y(u,s(1.7,.04,1.7,.015),[0,1,2,3,4,5].map(M=>Se(M===2?16777215:15920352,{map:M===2?h:null})),.6,.02,-.35).geometry=new Bi(1.7,.04,1.7);let f=nt(u,.6,.05,-.35),d=(M,v,A=0,I=0,w=0)=>Y(f,new sa(M.map(E=>new ae(...E)),48),v,I,A,w),m=Se(16184042,{roughness:.18}),b=Se(14721106,{roughness:.75}),g=Se(11101227,{roughness:.7}),p=Se(3807757,{roughness:.16}),x=Se(13840191,{roughness:.28}),S=Se(3753871,{roughness:.5}),y=Se(5216844,{roughness:.6,side:gt});d([[0,.02],[.42,.02],[.5,.03],[.8,.12],[.82,.145],[.79,.15],[.5,.06],[0,.05]],m);for(let M=0;M<4;M++){let v=[0,.025,-.02,.015][M],A=[0,-.02,.02,0][M],I=.06+M*.135;d([[0,0],[.47,0],[.53,.035],[.545,.065],[.53,.1],[.47,.13]],b,I,v,A),d([[.49,.122],[.44,.134],[0,.136]],g,I,v,A)}d([[.37,0],[.39,.02],[.35,.05],[.2,.065],[0,.07]],p,.59);for(let M=0;M<9;M++){let v=M*.698+ct(M)*.3,A=.1+ct(M+4)*.27,I=Y(f,new to(.042,A,6,14),p,Math.cos(v)*.535,.6-A/2,Math.sin(v)*.535);I.scale.z=I.scale.x=1,Y(f,new to(.045,.2,6,12),p,Math.cos(v)*.44,.612,Math.sin(v)*.44).rotation.set(0,-v,Math.PI/2)}[[0,.1,0],[.19,.08,.1],[-.15,.08,.13]].forEach(([M,v,A],I)=>{let w=nt(f,M,.66+v,A);w.rotation.set(.35*(I-1),I,.3*(I-.8)),Y(w,new Sn(.12,24,18),x).scale.set(1,1.18,1);for(let D=0;D<5;D++)Y(w,new Yn(.03,.11,5),y,Math.cos(D*1.257)*.05,.135,Math.sin(D*1.257)*.05).rotation.set(Math.sin(D*1.257)*1.2,0,-Math.cos(D*1.257)*1.2)}),[[.04,.7,-.2],[.2,.69,-.1],[-.19,.69,-.06],[.66,.16,.22],[.6,.15,.36],[-.62,.15,.3]].forEach(([M,v,A])=>Y(f,new Sn(.066,18,14),S,M,v,A)),mn(f);let T=new Rt(new Es(.94,1,4,1,Math.PI/4),new wt({color:9429181,transparent:!0,side:gt,depthWrite:!1}));T.rotation.x=-Math.PI/2,T.scale.setScalar(1.25),T.position.set(.6,.06,-.35),u.add(T),l.push((M,v)=>{let A=M<0?0:o(M,.35,.95);f.visible=A>.02,f.scale.set(.3+A*.7,Math.max(.01,A),.3+A*.7),f.rotation.y=v*.5,f.position.y=.05+A*.03,T.material.opacity=M<0?.25:.9,T.position.y=.06+(M>0&&M<1?Math.sin(o(M,0,1)*Math.PI)*1.5:0)})}{let u=a[2],h=-1,f=zt(800,520,(b,g,p,x=0)=>{if(b.fillStyle="#101216",b.fillRect(0,0,g,p),b.textAlign="center",x<=0){b.fillStyle="#8b8f96",b.font=`500 40px ${li}`,b.fillText("Question 1",g/2,130),b.fillStyle="#f3efe8",b.font=`500 108px ${li}`,b.fillText("2 + 2 \xD7 2",g/2,300);return}[.45,.62,.5,.78,.92].forEach((S,y)=>{let T=350*S*x;hr(b,90+y*130,480-T,96,T,14,y===4?"#7fd6a0":"#3f5fd8")}),b.fillStyle="#f3efe8",b.font=`500 44px ${li}`,b.fillText("What the team knows",g/2,84)}),d=nt(u,0,0,-1.7);d.rotation.x=-.1,Y(d,s(2.8,1.95,.1,.05),t,0,1.05,0),Y(d,new Ct(2.66,1.73),new wt({map:f,color:14606046}),0,1.05,.056).castShadow=!1;let m=["8","6","4"].map((b,g)=>{let p=0,x=zt(200,200,(y,T)=>{y.fillStyle=p?"#dff3e4":"#e9e2d5",y.fillRect(0,0,T,T),y.fillStyle=p?"#1f7a45":"#2a2520",y.font=`500 110px ${li}`,y.textAlign="center",y.fillText(b,T/2,138)}),S=nt(u,-1+g,0,.15);return Y(S,s(.86,.3,.86,.09),Se(15327957,{roughness:.55}),0,.15,0),Y(S,new Ct(.7,.7),Se(16777215,{map:x}),0,.302,0,-Math.PI/2).castShadow=!1,{k:S,light(y){y!==p&&(p=y,x.redraw())}}});l.push(b=>{let g=b<0?0:Math.round(o(b,.75,1.5)*24)/24;g!==h&&(h=g,f.redraw(g)),m[1].light(b>.5?1:0),m[1].k.position.y=b>.5?-.12:0})}{let u=a[3],h=["Invoice","Contract","Report","Fattura","Order","Permesso","Contratto","\u0420\u0430\u0445\u0443\u043D\u043E\u043A","Letter","Rechnung","Notice","\u0414\u043E\u0433\u043E\u0432\u0456\u0440","Minutes","Factura","Plan"],f=[0,3,7,9,13];for(let S=0;S<3;S++)Y(u,s(3,.12+S*.34,.5,.03),e,0,(.12+S*.34)/2,-.55-S*.55);let d=new Bi(.53,.65,.02),m=d.attributes.uv;for(let S=0;S<24;S++)(S<16||S>19)&&m.setXY(S,.02,.02);let b=h.map((S,y)=>{let T=Math.floor(y/5),M=f.includes(y),v=0,A=zt(220,270,(E,D,B)=>{E.fillStyle=v?"#fff3d6":"#e6dfd0",E.fillRect(0,0,D,B),v&&hr(E,12,22,D-24,56,10,"#ffb84a"),E.fillStyle="#221c14",E.font=`500 39px ${li}`,E.textAlign="center",E.fillText(S,D/2,64),[0,1,2,3].forEach(P=>hr(E,24,104+P*36,[172,150,172,100][P],14,7,"#bdb29d"))}),I=Y(u,d,Se(16777215,{map:A,roughness:.9}),-1.18+y%5*.59,0,-.55-T*.55,-.12),w=.12+T*.34+.33;return I.position.y=w,{m:I,y:w,found:M,r:T,light(E){E!==v&&(v=E,A.redraw())}}}),g=-1,p=zt(900,150,(S,y,T,M=0)=>{S.clearRect(0,0,y,T),hr(S,4,4,y-8,T-8,70,"#f6f3ec"),fr(S,"search",84,T/2,62,"#5d5343",2.4),S.fillStyle="#221c14",S.font=`500 66px ${li}`,S.textAlign="left",S.fillText("invoice".slice(0,M),146,98),M||(S.fillStyle="#a89f8d",S.fillText("Search",146,98))}),x=new Rt(new Ct(2.7,.45),new wt({map:p,transparent:!0}));x.position.set(0,.32,.28),x.rotation.x=-.5,u.add(x),l.push(S=>{let y=S<0?0:Math.min(7,Math.floor(S*14));y!==g&&(g=y,p.redraw(y)),b.forEach((T,M)=>{let v=S<0?0:o(S,.6+M*.03,1.1+M*.03);T.light(T.found&&v>.1?1:0),T.m.position.y=T.y+(T.found?v*.34:-v*.1),T.m.position.z=-.55-T.r*.55+(T.found?v*.1:0)})})}{let u=a[4],h=Se(4869973,{roughness:.85}),f=Se(12172738,{metalness:.8,roughness:.3});Y(u,s(1.1,2.35,.16,.03),h,-1.03,1.17,-.9),Y(u,s(.85,2.35,.16,.03),h,1.18,1.17,-.9),Y(u,s(1.3,.2,.16,.03),h,.15,2.25,-.9);for(let y of[-.49,.76])Y(u,s(.06,2.15,.22,.02),f,y,1.08,-.9);let d=nt(u,.73,0,-.9);Y(d,s(1.18,2.1,.08,.03),Jt.oak,-.6,1.07,0),Y(d,new Sn(.055,16,12),f,-1.05,1.05,.09);let m=Y(u,new Ct(1.2,2.1),new wt({color:16767392,transparent:!0,opacity:0}),.15,1.07,-1.1);m.castShadow=!1;let b=new cs(16763274,0,6,1.6);b.position.set(va(4)+.15,rh+1.2,3.03),n.add(b);let g=new wt({color:9056304});Y(u,s(.3,.44,.1,.04),Se(1184533,{roughness:.3}),-.92,1.25,-.78),Y(u,new Nn(.09,.016,10,30),g,-.92,1.27,-.725).castShadow=!1;let p=[0,1,2].map(()=>{let y=new Rt(new Es(.93,1,40),new wt({color:9429181,transparent:!0,opacity:0,side:gt,depthWrite:!1}));return y.position.set(-.92,1.27,-.66),u.add(y),y}),x="",S=zt(360,720,(y,T,M,v=-1,A=!1)=>{y.fillStyle="#101214",y.fillRect(0,0,T,M),["phone","card","qr","hash"].forEach((I,w)=>{let E=w===v,D=98+w*175,B=E?A?"#ff7a66":"#7fd6a0":"#8d8980";hr(y,90,D-78,180,156,34,E?A?"#3a1613":"#143324":"#1b1e21"),fr(y,I,T/2,D,92,B,1.9)})});Y(u,s(.52,.98,.05,.03),Se(1184533,{roughness:.3}),1.2,1.42,-.8),Y(u,new Ct(.45,.9),new wt({map:S,color:new Ne(1.3,1.3,1.3)}),1.2,1.42,-.772).castShadow=!1,l.push(y=>{let T=c.fake,M=y<0||T?0:o(y,.7,1.4)*(1-o(y,4,4.7)),v=y>.55&&y<4.4;d.rotation.y=-1.75*M+(T&&y>.6&&y<1.1?Math.sin(y*70)*.012:0),g.color.set(v&&!T?6283402:T&&v&&y%.3<.18?16730676:9056304),m.material.opacity=M*.9,b.intensity=M*14,p.forEach((I,w)=>{let E=y-.25-w*.14;I.material.color.set(T?16743014:9429181),I.material.opacity=y>=0&&E>0&&E<.5?1-E*2:0,I.scale.setScalar(.1+Math.max(0,E)*.9)});let A=v?`${c.kind}${T}`:"";A!==x&&(x=A,S.redraw(v?c.kind:-1,T))})}return{g:n,cells:a,play:l,door:c,k:0,redraw:()=>r.redraw()}}var{lerp:Di,clamp:Vs}=Kn,ms=i=>1-(1-Vs(i,0,1))**3,zi=(i,e)=>new wt({color:i,...e}),Hs=(i,e,t=24,n=i)=>new qt(n,i,e,t),Sp=i=>new Sn(i,22,16);async function Pv(i,e,t,n,s){let r=nt(i,e,.5,t-.5),a=5.8,o=U=>U.toLowerCase().replace(/\W/g,""),l=(U,X=0)=>n.find(([K,j])=>j>=X&&o(K)===U)?.[1]??1e9,c=new sr([[0,0,1.4],[0,0,.4],[0,0,-.7],[0,.22,-1.18],[0,.75,-1.38],[0,1.6,-1.42],[0,3.05,-1.42]].map(U=>new O(...U)),!1,"centripetal"),u=new Ct(a,1,1,48),h=u.attributes.position;for(let U=0;U<h.count;U++){let X=c.getPoint(.5-h.getY(U));h.setXYZ(U,h.getX(U),Math.max(0,X.y),X.z)}u.computeVertexNormals();let f=Y(r,u,Se(14260271,{roughness:.95,side:gt,envMapIntensity:.6}),0,.05,0),d=Se(1513499,{roughness:.6});f.castShadow=!1,Y(r,tt(a+.14,.32,2.98,.03),d,0,-.12,0);let m=[];n.forEach((U,X)=>{(!m.length||m.at(-1).end)&&m.push({from:X,words:[]});let K=m.at(-1);K.words.push(U[0]),/[.,]$/.test(U[0])&&(K.end=X)});let b=nt(r,0,-.02,1.68);Y(b,tt(a+.14,.62,.08,.03),d,0,0,-.045);let g=zt(1856,192,(U,X,K,j=-1)=>{U.fillStyle="#17181b",U.fillRect(0,0,X,K);let F=m.findLast(ee=>ee.from<=Math.max(0,j));U.textAlign="left",U.textBaseline="middle";let C=84,k;do U.font=`400 ${C}px Literata, Georgia, serif`,k=U.measureText(F.words.join(" ")).width,C-=4;while(k>X-120);let q=(X-k)/2;F.words.forEach((ee,Z)=>{let se=U.measureText(ee).width,fe=F.from+Z===j;fe&&(U.fillStyle="#ffb84a",U.beginPath(),U.roundRect(q-14,K/2-56,se+28,112,20),U.fill()),U.fillStyle=fe?"#17181b":F.from+Z<j?"#f3efe8":"#8f8a81",U.fillText(ee,q,K/2+4),q+=U.measureText(ee+" ").width})});Y(b,new Ct(a,.58),zi(15263976,{map:g}),0,0,.002).castShadow=!1;let p=Se(12155199,{roughness:.6}),x=Se(15789025,{roughness:.55}),S=Se(1908516,{roughness:.5}),y=Se(14172975,{roughness:.45}),T=Se(3108832,{roughness:.45}),M=Se(4165463,{roughness:.8}),v=Se(15118396,{metalness:.4,roughness:.35}),A=Se(12107204,{metalness:.8,roughness:.3}),I=Se(14722407,{roughness:.5,side:gt}),w=Se(8014374,{roughness:.45}),E=Se(2763053,{metalness:.6,roughness:.45,side:gt}),D=(U,X,K,j,F=0,C="figure")=>{let k=Eo(C);return k.root.scale.setScalar(X),k.root.position.set(K,0,j),k.root.rotation.y=F,U.add(k.root),k},B=(U,X,K,j=.4)=>{let F=ms(K/j);U.visible=K>0,U.position.y=Di(X+1.3,X,F)},P=(U,X,K=.35)=>{U.visible=X>0,U.scale.setScalar(Di(.6,1,ms(X/K)))},V=[{color:14260271,from:0,make(U){Y(U,tt(3.6,.16,1.3,.05),p,.2,.98,-.2);for(let q of[-1,1])for(let ee of[-1,1])Y(U,tt(.16,.94,.16,.03),p,.2+q*1.6,.47,-.2+ee*.48);Y(U,tt(3.1,.08,1,.03),p,.2,.28,-.2);let X=nt(U,-1.25,1.06,-.45);Y(X,Hs(.2,.06),S,0,.03,0),Y(X,Hs(.03,.8,10),A,.1,.4,0,0,0,-.25),Y(X,Hs(.03,.62,10),A,.42,.92,0,0,0,-1.05),Y(X,Hs(.26,.3,28,.09),y,.74,.98,0,0,0,.35);let K=Y(X,Sp(.1),zi(3813408),.7,.85,0),j=Y(X,new Yn(.75,.95,32,1,!0),zi(16769696,{transparent:!0,opacity:0,depthWrite:!1,side:gt,blending:hs}),.6,.42,0);K.castShadow=j.castShadow=j.receiveShadow=!1;let F=[-.35,.2,.72,1.18,1.66].map((q,ee)=>nt(U,q,1.06,ee%2?.05:-.3));Y(F[0],tt(.5,.16,.28,.06),T,0,.17,0),Y(F[0],tt(.26,.16,.24,.05),x,-.02,.3,0);for(let q of[-1,1])for(let ee of[-1,1])Y(F[0],Hs(.08,.06,18),S,q*.16,.08,ee*.15,Math.PI/2);Y(F[1],new Nn(.24,.05,12,36),zi(5939967),0,.33,0).scale.set(.75,1.15,1),Y(F[2],Hs(.13,.18,20,.17),y,0,.09,0),Y(F[2],Sp(.22),M,0,.38,0),Y(F[3],tt(.34,.5,.08,.04),S,0,.25,0,-.15),Y(F[3],tt(.28,.42,.01,.004),zi(11187967),0,.25,.05,-.15).castShadow=!1,Y(F[4],tt(.36,.1,.48,.03),y,0,.05,0,0,.3),Y(F[4],tt(.34,.1,.46,.03),x,.02,.15,0,0,-.2);let C=l("workbench"),k=l("project");return q=>{let ee=Vs((q-C)/.15,0,1);K.material.color.setRGB(Di(.05,1,ee),Di(.04,.85,ee),Di(.02,.5,ee)),j.material.opacity=.09*ee,F.forEach((Z,se)=>B(Z,1.06,q-k-se*.32))}}},{color:2067072,from:l("small")-.15,make(U,X){Y(U,tt(a-.1,.05,1.15,.02),Se(2830132,{roughness:.9}),0,.03,.35);let K=Array.from({length:8},()=>Y(U,tt(.42,.02,.07,.008),x,0,.062,.35)),j=Array.from({length:7},(ue,ye)=>{let ve=nt(U,0,0,-.62-ye%3*.16),Oe=.55+ct(ye+4)*.5;return Y(ve,Hs(.05,.3,10),p,0,.15,0),Y(ve,new Yn(.3,Oe,9),M,0,.25+Oe/2,0),Y(ve,new Yn(.22,Oe*.7,9),M,0,.5+Oe*.7,0),ve}),F=Array.from({length:4},(ue,ye)=>{let ve=Y(U,Sp(1),Se(1534819,{roughness:1}),0,0,-1.2);return ve.scale.set(1.1+ct(ye)*.5,.75+ct(ye+2)*.5,.16),ve}),C=(ue,ye)=>(ue%ye+ye)%ye-ye/2,k=s.bot.clone(),q=[],ee=[];s.bot.traverse(ue=>q.push(ue)),k.traverse(ue=>ee.push(ue)),ee.filter(ue=>ue.isLight).forEach(ue=>ue.removeFromParent()),k.position.set(-.35,.055,.35),k.scale.setScalar(.82),U.add(k);let Z=s.wheels.map(ue=>ee[q.indexOf(ue)]),se=s.steerers.map(ue=>ee[q.indexOf(ue)]),fe=Y(U,new Yn(.62,1.35,4,1,!0).rotateZ(Math.PI/2).translate(.675,0,0),zi(9429181,{transparent:!0,opacity:.2,depthWrite:!1,side:gt,blending:hs}),1,.72,.35);fe.castShadow=fe.receiveShadow=!1;let pe=nt(U,1.95,.1,.75),be=Se(9429181,{roughness:.4});pe.rotation.y=-.5;let _e=[[1.1,.07,.9,0,.03,0],[1.1,.8,.06,0,.42,-.42],[.06,.8,.9,-.52,.42,0],[.5,.22,.3,.12,.18,-.2],[.5,.26,.08,.12,.34,-.33],[.2,.34,.2,-.3,.24,.22],[.24,.05,.24,.3,.28,.18]].map(([ue,ye,ve,Oe,Ee,ut],Be)=>{let Ke=nt(pe,Oe,Ee,ut);return Y(Ke,tt(ue,ye,ve,.025),Be<3?x:be),Ke}),te=l("itself",X),me=l("builds",X);return ue=>{let ye=Math.max(0,ue-X-.3)*2.6,ve=Math.sin((ue-te)*3.2)*Vs((ue-te)*3,0,1);K.forEach((Oe,Ee)=>{Oe.position.x=C(Ee*.74-ye,5.6)}),j.forEach((Oe,Ee)=>{Oe.position.x=C(Ee*.8-ye*.55,5.4)}),F.forEach((Oe,Ee)=>{Oe.position.x=C(Ee*1.3-ye*.16,5.2)*.8}),Z.forEach(Oe=>{Oe.rotation.z=-ye/.33}),se.forEach(Oe=>{Oe.rotation.y=ve*.5}),k.rotation.y=ve*.16,k.position.z=.35-ve*.16,fe.rotation.y=ve*.3,fe.visible=ue>me-.5,_e.forEach((Oe,Ee)=>B(Oe,[.03,.42,.42,.18,.34,.24,.28][Ee],ue-me-Ee*.11,.35))}}},{color:3490138,from:l("there"),make(U,X){let K=(se,fe,pe)=>{let be=nt(U,se,.98,-.1),_e=Y(be,new Nn(.62,.055,14,60),zi(fe)),te=Y(be,new Rr(.6,48),zi(pe));_e.scale.set(.8,1.3,1),te.scale.copy(_e.scale);let me=Y(be,new Nn(.575,.022,10,60),zi(16054527));return me.scale.copy(_e.scale),me.castShadow=_e.castShadow=te.castShadow=!1,be.rotation.y=-Math.sign(se)*.5,be},j=K(-1.9,3902463,1058895),F=K(1.9,16747050,4858378),C=nt(U,0,0,.3);Y(C,tt(.46,.46,.46,.07),x,0,.24,0);for(let se of[0,Math.PI/2])Y(C,tt(.47,.12,.47,.02),A,0,.24,0,0,se);Y(C,Hs(.09,.475,24),zi(8376575),0,.24,0,Math.PI/2);let k=Array.from({length:20},(se,fe)=>{let pe=nt(U,(fe%5-2)*.43,.3+Math.floor(fe/5)*.43,-.85);return Y(pe,tt(.38,.38,.2,.03),x),Y(pe,tt(.15,.22,.02,.006),zi(fe%2?16747050:3902463),0,-.05,.105).castShadow=!1,pe}),q=l("portal",X),ee=l("leads",X),Z=l("twenty",X);return se=>{P(j,se-q),P(F,se-ee+.25),k.forEach((be,_e)=>P(be,se-Z-_e*.035,.2));let fe=Vs((se-q-.35)/1,0,1),pe=Vs((se-ee)/.8,0,1);C.visible=fe<1||pe>0,pe>0?(C.position.set(Di(1.9,.75,ms(pe)),Math.sin(pe*Math.PI)*.35,Di(-.1,.55,ms(pe))),C.rotation.y=pe*3,C.scale.setScalar(Di(.5,1,ms(pe*2)))):(C.position.set(Di(-.3,-1.9,fe*fe),Math.sin(fe*Math.PI)*.5,Di(.5,-.1,fe)),C.rotation.y=-fe*3,C.scale.setScalar(Di(1,.5,fe*fe)))}}},{color:10235682,from:l("knight")-.15,make(U,X){let K=D(U,1.05,1,-.25,-1.15,"knight"),j=D(U,.8,-.95,.3,1.75),F=ga(1.35,2.2),C=ga(1.1,.4);K.root.getObjectByName("sword")?.removeFromParent();for(let[fe,pe]of[[F,K],[C,j]])fe.rotation.x=Math.PI/2,fe.position.y=-.07,pe.handR.add(fe);let k=Y(U,new Rr(.95,56),zi(15770186),.9,1.35,-1.28),q=Y(U,new Es(.86,1,48),zi(16773577,{transparent:!0,side:gt,depthWrite:!1}),.05,1.15,.35),ee=Array.from({length:16},()=>Y(U,tt(.07,.07,.07,.01),zi(16765040)));k.castShadow=q.castShadow=!1;let Z=l("waiting",X),se=l("deflect",X)+.18;return(fe,pe)=>{j.root.visible=fe>l("someone",X)-.1,j.root.position.x=Di(-2.2,-.7,ms((fe-l("someone",X)+.1)/.4)),K.root.position.x=Di(1.15,.68,ms((fe-se+.5)/.35)),K.pose(fe<Z?{...xt.guard,wrist:.9,shR:.3,elR:.3}:fe<se-.12?xt.raise:fe<se+.3?xt.slash:xt.hurt,pe,16),j.pose(fe<se-.25||fe>se+.6?xt.guard:xt.parry,pe,26);let be=Vs((fe-se)/.45,0,1);q.visible=be>0&&be<1,q.scale.setScalar(.25+be*1.1),q.material.opacity=1-be,ee.forEach((_e,te)=>{let me=Vs((fe-se)/(.55+ct(te)*.3),0,1),ue=ct(te+3)*6.3;_e.visible=me>0&&me<1,_e.position.set(.05+Math.cos(ue)*me*1.3,1.15+Math.sin(ue)*me*1-me*me*.9,.35+ct(te+8)*me*.6),_e.rotation.set(me*9,me*7,0)})}}},{color:4870320,from:l("voice")-.2,make(U,X){let K=[[y,1],[v,1.12],[M,.94]].map(([q,ee],Z)=>{let se=nt(U,-.05+(Z-1)*.1,0,.1);return Y(se,tt(ee*1.35,.26,1,.04),q,0,.13,0,0,(Z-1)*.12),Y(se,tt(ee*1.32,.19,.98,.02),x,.035,.13,.03,0,(Z-1)*.12),se}),j=nt(U,0,.78,.1);Y(j,tt(.92,1.2,.24,.04),T,0,.62,0),Y(j,tt(.05,1.12,.19,.02),x,.45,.62,0),Y(j,tt(.5,.07,.01,.004),x,-.02,.92,.125),Y(j,tt(.34,.05,.01,.004),x,-.02,.78,.125);let F=nt(j,0,.66,0);Y(F,new Nn(.64,.06,12,44,Math.PI),S,0,.18,0);for(let q of[-1,1])Y(F,Hs(.25,.17,32),y,q*.57,.06,0,0,0,Math.PI/2);let C=Array.from({length:26},(q,ee)=>{let Z=ee<13?-1:1,se=ee%13;return Object.assign(Y(U,tt(.075,1,.075,.03),zi(16769712),Z*(1+se*.145),.8,-.55+se*.035),{n:se})}),k=l("reads",X);return q=>{K.forEach((se,fe)=>B(se,fe*.26,q-k-fe*.28)),B(j,.78,q-X+.12,.3);let ee=n.findLast(se=>se[1]<=q)?.[1]??0,Z=Math.exp(-Math.max(0,q-ee)*4.2);C.forEach(se=>{se.castShadow=!1,se.scale.y=.1+Z*(1.35-se.n*.085)*(.45+.55*Math.abs(Math.sin(q*17+se.n*1.9)))})}}},{color:2105897,from:l("press")-.12,make(U,X){let K=nt(U,0,.3,.1),j=Y(K,Hs(.5,.16,48),x,0,.3,0,1.15),F=Y(K,new Rr(.24,3),zi(1513499),0,.345,.085,1.15-Math.PI/2);F.castShadow=!1;let C=nt(U,0,0,.15);Y(C,tt(3,.08,1.7,.03),y,0,.05,0);for(let _e of[-1,1]){Y(C,tt(1.42,.12,1.58,.05),x,_e*.73,.14,0,0,0,_e*.03);for(let te=0;te<5;te++)Y(C,tt(te===4?.6:1.05,.01,.06,.003),Se(12168858),_e*.73-(te===4?.22:0),.215,-.5+te*.24,0,0,_e*.03).castShadow=!1}let k=nt(U,0,.24,-.15);Y(k,u,Se(14260271,{roughness:.95,side:gt}),0,0,.1).scale.set(.4,.5,.4);let ee=D(k,.52,0,.15),Z=Y(k,new Rr(.34,40),zi(16769955),.42,.82,-.42);Z.castShadow=!1;let se=Array.from({length:18},(_e,te)=>Y(U,tt(.1,.1,.02,.005),zi(te%3?15986664:16758858))),fe=l("watch",X),pe=l("same",X),be=l("become",X);return(_e,te)=>{let me=Vs(1-Math.abs(_e-fe-.12)/.12,0,1),ue=ms((_e-fe-.35)/.3);K.visible=ue<1,K.position.y=.72-me*.12,K.scale.setScalar(1-ue*.35),j.position.z=F.position.z-.085,C.visible=ue>.3,C.scale.setScalar(Di(.7,1,ue)),se.forEach((ve,Oe)=>{let Ee=Vs((_e-pe-Oe*.045)/.75,0,1),ut=(ct(Oe)-.5)*2.4;ve.visible=Ee>0&&Ee<1,ve.position.set(Di(ut,(ct(Oe+5)-.5)*1.6,Ee),.25+Math.sin(Ee*Math.PI)*1.2,Di(.1+ct(Oe+9)*.5,-.2,Ee)),ve.rotation.set(Ee*5,Ee*4,0)});let ye=ms((_e-be)/.5);k.visible=ye>0,k.scale.set(1,Math.max(.02,ye),1),ee.pose({...xt.wave,elR:.55+Math.sin(_e*11)*.35},te,20)}}}],z=[];for(let U of V){await _n();let X=nt(r,0,.05,-1.2),K=nt(X,0,0,1.2);X.visible=!1,z.push({...U,p:X,play:U.make(K,U.from),k:0,tint:new Ne(U.color)})}let H=0,J=-2;return r.visible=!1,{g:r,scenes:z,get k(){return H},step(U,X,K,j){if(H=j?X:X>H?Math.min(1,H+U/.5):X<H?Math.max(0,H-U/.5):H,r.visible=H>.01,!r.visible){J=-2;return}let F=ms(H);f.scale.y=Math.max(.015,F),b.rotation.x=Di(-1.5,-1,F),r.position.y=Di(.36,.74,F);let C=z.findLast(q=>K>=q.from)||z[0];for(let q of z){let ee=q===C&&H>.35;if(q.k=j?+ee:Vs(q.k+(ee?U/.34:-U/.14),0,1),q.p.visible=q.k>.01,!q.p.visible)continue;let Z=ms(q.k);q.p.rotation.x=(1-Z)*1.25,q.p.scale.setScalar(Di(.72,1,Z)),q.play(K,U)}f.material.color.lerp(C.tint,j?1:1-Math.exp(-U*9));let k=-1;for(;k+1<n.length&&n[k+1][1]<=K+.03;)k++;k!==J&&(J=k,g.redraw(k))},redraw:()=>g.redraw(J)}}var Gi=[["Chapter",.07],["one.",.47],["The",1.1],["workbench.",1.22],["Every",2.27],["project",2.57],["on",3.12],["it",3.25],["is",3.4],["something",3.52],["I",3.95],["built.",4.12],["The",4.87],["small",5.02],["car",5.35],["drives",5.7],["by",6.15],["itself,",6.37],["and",6.87],["builds",7],["a",7.35],["copy",7.35],["of",7.7],["the",7.8],["room.",7.92],["There",8.77],["is",8.95],["a",9.17],["portal",9.17],["at",9.62],["the",9.7],["end",9.85],["of",10.05],["the",10.12],["bench,",10.22],["and",10.75],["it",10.85],["leads",10.95],["to",11.27],["twenty",11.42],["test",11.77],["chambers.",12.02],["The",13.1],["knight",13.22],["is",13.52],["still",13.67],["waiting",13.95],["for",14.35],["someone",14.52],["who",14.92],["can",15.07],["deflect.",15.25],["This",16.27],["voice",16.47],["reads",16.87],["any",17.2],["book",17.4],["you",17.62],["give",17.75],["it.",17.97],["Press",18.6],["Watch,",18.9],["and",19.47],["the",19.57],["same",19.7],["words",20.05],["become",20.42],["a",20.85],["film.",20.85]];var{clamp:Ft,lerp:si}=Kn,je=(...i)=>new O(...i),_p=i=>i<.5?4*i**3:1-(-2*i+2)**3/2,Pi=(i,e)=>1-Math.exp(-i*e),zn=(i,e)=>Math.atan2(Math.sin(e-i),Math.cos(e-i)),Dn={x:0,y:0},kr={x:0,y:0,seen:!1},qs=ti("#scene"),Mi;try{Mi=await gv(qs,{small:Wi()})}catch{throw new Error("no 3D")}for(let i of sv)i.then(e=>e&&Mi.upload(e));var{scene:ai,camera:ts}=Mi,xn=1,bs=1,ql=!1,oh=0;new ResizeObserver(Gv).observe(qs);Gv();ai.fog=new $o(526087,30,58);function Gv(){xn=qs.clientWidth,bs=qs.clientHeight,Mi.size(xn,bs)}function ba(i){let e=i.clone().project(ts);return{x:(e.x+1)/2*xn,y:(1-e.y)/2*bs}}{let i=["figure","knight","bench","alomana","chamber","arena","things","tree","pot"],e=ti("#status i"),t=0,n=()=>{t++,e.style.setProperty("--k",t/(i.length+2))},s=r=>document.fonts.load(r).catch(()=>{});await Promise.all([ov(i,n),rv.then(n),Promise.all(["400 45px Literata","500 45px Literata","500 46px Fixel"].map(s)).then(n)])}var hh=4.28+yp;jl.forEach((i,e)=>Object.assign(i,{c:[va(e),hh],spot:[va(e)+i.stand[0],hh+i.stand[1],i.stand[2]]}));var Cn=i=>wa(i).c,[Gn,Hn]=Cn("ashblade"),ns=async i=>(await _n(),i()),kw=await ns(()=>vv(ai)),vh=await ns(()=>Sv(ai,...Cn("alomana"))),ri=await ns(()=>Mv(ai,...Cn("ashblade"))),ge=await ns(()=>Av(ai)),pi=await ns(()=>_v(ai,...Cn("lifeos"))),qe=await ns(()=>Ev(ai,...Cn("audiobooks"),Gi)),Hv=await ns(()=>Pv(ai,...Cn("audiobooks"),Gi,ge)),Ot=await ns(()=>Rv(ai,...Cn("fieldwork"),-10.5,-1.1,.6)),Ta=await ns(()=>Cv(ai,...Cn("experiments"),sm)),gs=await ns(()=>Dv(kw)),fh=await ns(()=>xv(ai,-.6,-7.15)),Mp=await ns(()=>(yv(ai),bv(ai))),vn=new Rt(new Yn(1.15,1,36,1,!0).rotateX(-Math.PI/2).translate(0,0,.5),new wt({color:9429181,map:zt(4,128,(i,e,t)=>{let n=i.createLinearGradient(0,0,0,t);n.addColorStop(0,"#fff"),n.addColorStop(.35,"#777"),n.addColorStop(1,"#000"),i.fillStyle=n,i.fillRect(0,0,e,t)}),transparent:!0,opacity:.3,side:gt,depthWrite:!1,blending:hs}));vn.visible=!1;ai.add(vn);var mr=bp(ai,...Cn("portal"),0,879615,9230847,ip,"blue"),ya=bp(ai,5.35,-4,-.5,16738816,16767392,ip,"orange"),Bp=i=>Ft(1.3-Math.abs((i-.02+1.5)%1-.5)*3.2,0,1);Ot.fill(Bp);var bn=Eo();ai.add(bn.root);var N={x:.9,y:0,z:-1.6,a:.35,v:0,vy:0,p:0,air:!1,path:null,leap:null,hurt:0,swing:0,key:null},vi={sword:ga(.95,.35),card:new Vt,phone:new Vt,ears:new Vt,cap:new Vt};{let i=Se(1844032,{roughness:.7});Y(vi.cap,new qt(.115,.125,.1,24),i,0,-.03),Y(vi.cap,new Bi(.44,.025,.44),i,0,.03,0,0,.78),Y(vi.cap,new qt(.008,.008,.2,8),Se(14725692),.2,-.06,.1),Y(vi.cap,new Sn(.028,10,8),Se(14725692),.2,-.17,.1),vi.cap.position.set(0,.33,0),bn.head.add(vi.cap)}vi.sword.rotation.x=Math.PI/2;vi.sword.position.y=-.07;bn.handR.add(vi.sword);var Vv=Se(2843609,{roughness:.4});Y(vi.card,new Ir(.3,.44,.025,3,.012),Vv,.1,-.16,.06,Math.PI/2-.1);bn.handR.add(vi.card);Y(vi.phone,new Ir(.24,.46,.035,3,.02),Se(1513498,{metalness:.5,roughness:.3}),.12,-.14,.06,Math.PI/2-.1);Y(vi.phone,new Ct(.21,.42),new wt({color:9429181}),.12,-.118,.06,-.1-Math.PI/2+Math.PI,0,0);bn.handR.add(vi.phone);Y(vi.ears,new Nn(.135,.018,10,30,Math.PI),Se(1776671),0,.19,.01);for(let i of[-1,1])Y(vi.ears,new qt(.062,.062,.05,20),Se(14964526,{roughness:.4}),i*.135,.18,.01,0,0,Math.PI/2);bn.head.add(vi.ears);var gn=(...i)=>{for(let e in vi)vi[e].visible=i.includes(e)};gn();var xa=([i,e],t,n,s,r)=>[i+t,e+n,i+s,e+r],zw=[xa(Cn("alomana"),-2.95,-1.1,2.95,1.1),xa([-10.5,-1.1],-1.3,-1.35,1.35,1.2),xa(Cn("portal"),-1.35,-.5,1.35,.02),xa([5.35,-4],-1.25,-.7,1.15,.15),xa(Cn("experiments"),-1.8,-1.3,1.8,1.3),xa(Cn("fieldwork"),-1,-.75,1,.75),xa(Cn("lifeos"),-2.95,-2.6,.66,2.6)],ah=[12.4,-6.7,5.5];function dh(i,e){if(e>6.5)return rh+(Math.abs(i-va(2))<.4&&Math.abs(e-hh-.15)<.4?.19:0);if(yi.up&&Math.abs(i+4.5)<2.9&&Math.abs(e+5.1)<1.02)return vp;if(Math.hypot(i-ri.g.position.x,e-ri.g.position.z)<ri.R)return .2;if(Math.abs(i-qe.x)<qe.w/2&&Math.abs(e-qe.z)<qe.d/2)return qe.rise(Math.abs(i-qe.x)/(qe.w/2));let t=xh(i,e);return t>=0?pi.caps[t].cap.position.y+.34:0}function xh(i,e){return pi.caps.findIndex(({cap:t})=>Math.abs(i-pi.x-t.position.x)<1&&Math.abs(e-pi.z-t.position.z)<.56)}function Wv(i,e,t){if(!(i.z>6.5)){i.x=Ft(i.x,-ah[0],ah[0]),i.z=Ft(i.z,ah[1],ah[2]);for(let[n,s,r,a]of zw){let o=Math.min(i.x-n+e,r+e-i.x),l=Math.min(i.z-s+e,a+e-i.z);o>0&&l>0&&(o<l?i.x+=i.x<(n+r)/2?-o:o:i.z+=i.z<(s+a)/2?-l:l)}for(let[n,s,r]of[t?null:[ge.x,ge.z,1.15],Ge?.id==="ashblade"?null:[Gn,Hn-1.1,.6]].filter(Boolean)){let a=i.x-n,o=i.z-s,l=Math.hypot(a,o)||1;l<r+e&&(i.x=n+a/l*(r+e),i.z=s+o/l*(r+e))}}}function Np(i=6.2){!N.air&&!N.leap&&(N.vy=i,N.air=!0)}function is([i,e,t=N.a],n=2.4,s=.8,r=null){let a=dh(i,e);if(r&&Object.assign(N,r),a<-1!=N.y<-1&&(n=3.8,s=1),Yt)return Object.assign(N,{x:i,z:e,a:t,y:a,leap:null,air:!1});let o=Math.hypot(i-N.x,e-N.z);N.leap={from:{x:N.x,y:N.y,z:N.z,a:N.a},x:i,y:a,z:e,a:t,t:0,wait:r||N.air||N.leap?0:.11,flip:o>4.5&&!r,high:Math.min(n,.5+Math.hypot(i-N.x,e-N.z)*.4),time:s}}function Gw(){let i=je().subVectors(di.look,di.eye).setY(0).normalize(),e=je(-i.z,0,i.x),t=Vi.has("right")-Vi.has("left")+Dn.x,n=Vi.has("up")-Vi.has("down")-Dn.y,s=je().addScaledVector(i,n).addScaledVector(e,t);if(s.length()>.05)N.path=null;else if(N.path){s.set(N.path.x-N.x,0,N.path.z-N.z);let r=s.length();r<.12?(N.path=null,s.set(0,0,0)):s.multiplyScalar(Math.min(1,.35+r)/r)}return s.length()>1?s.normalize():s}var Hw=4.9;function Ws(i,{face:e=null,fence:t=null,speed:n=Hw}={}){if(N.leap?.wait>0){N.leap.wait-=i,N.soft=.06,N.v=0,N.a+=zn(N.a,Math.atan2(N.leap.x-N.x,N.leap.z-N.z))*Pi(i,18),N.leap.from.a=N.a;return}if(N.leap){let l=N.leap;l.t=Math.min(1,l.t+i/l.time);let c=l.t;N.x=si(l.from.x,l.x,c),N.z=si(l.from.z,l.z,c),N.y=si(l.from.y,l.y,c)+Math.sin(c*Math.PI)*l.high,N.a=l.from.a+zn(l.from.a,l.a)*Math.min(1,c*1.8),N.air=!0,N.v=0,l.t>=1&&(N.leap=null,N.air=!1,N.vy=0,Iv());return}let s=N.hurt>0?je():Gw(),r=s.length();N.v=si(N.v,r,Pi(i,12));let a={x:N.x,z:N.z};if(N.x+=s.x*n*i,N.z+=s.z*n*i,Wv(N,.28),t){let l=N.x-t[0],c=N.z-t[1],u=Math.hypot(l,c);u>t[2]&&(N.x=t[0]+l/u*t[2],N.z=t[1]+c/u*t[2])}N.path&&Math.hypot(N.x-a.x,N.z-a.z)<i*.5?(N.stuck=(N.stuck||0)+i,N.stuck>.4&&(N.path=null,N.stuck=0)):N.stuck=0,e!==null?N.a+=zn(N.a,e)*Pi(i,14):r>.05&&(N.a+=zn(N.a,Math.atan2(s.x,s.z))*Pi(i,13));let o=dh(N.x,N.z);N.air?(N.vy-=19*i,N.y+=N.vy*i,N.y<=o&&N.vy<0&&(N.y=o,N.air=!1,N.vy=0,Iv())):N.y>o+.25?(N.air=!0,N.vy=0):N.y=si(N.y,o,Pi(i,22)),N.p+=N.v*i*10.5}var Do=null;function Iv(){N.soft=.13,Do?.()}function Lv(){N.swing=1}var Vw=ln(0,11,.7),Ww=ln(0,9,.75),Fv=0,Uv=0;function Rn(i,e=null){let t=e||{};if(N.air)t={...xt.jump,...e&&Ge?.id==="fieldwork"?xt.film:{}};else if(N.v>.04){let r=up(N.p,Ft(N.v,0,1)),a=Ft(N.v*1.6,0,1);t={...r};for(let o in e||{})t[o]=/hip|knee|bob/.test(o)?r[o]:si(r[o]??0,e[o],.85);for(let o of["hipL","hipR","kneeL","kneeR"])t[o]*=a}else e||(t={lean:Math.sin(ni*1.6)*.014,tilt:Math.sin(ni*.7)*.02,bob:Math.sin(ni*1.6)*.006,outL:.1+Math.sin(ni*.9)*.02,outR:.1-Math.sin(ni*1.1)*.02,elL:.16,elR:.16,shL:.05+Math.sin(ni*1.6)*.02,shR:.05+Math.sin(ni*1.6)*.02,...Xw()});ys&&!Ge&&!N.air&&N.v<.1&&(t={...t,...xt.wave,elR:.55+Math.sin(ni*11)*.35}),N.hurt>0?t=xt.hurt:N.swing>0&&(t=N.swing>.72?xt.raise:xt.slash,N.swing-=i*2.6),N.soft=Math.max(0,(N.soft||0)-i),N.soft&&!N.air&&(t={...t,bob:(t.bob||0)-.24,hipL:.95,hipR:.95,kneeL:1.75,kneeR:1.75,lean:(t.lean||0)+.3,shL:-.5,shR:e?.shR??-.5});let n=zn(Fv,N.a)/i;t={...t,lean:(t.lean||0)+Vw.to(Ft((N.v-Uv)/i*.03,-.22,.22),i),tilt:(t.tilt||0)+Ww.to(N.v>.2?Ft(-n*.035,-.2,.2):0,i)},Fv=N.a,Uv=N.v,bn.pose(t,i,N.swing>0?30:N.soft?24:17),bn.root.position.set(N.x,N.y,N.z),bn.root.rotation.y=N.a;let s=N.leap?.flip&&!N.leap.wait?_p(Ft((N.leap.t-.12)/.72,0,1))*Math.PI*2:0;bn.body.rotation.x=s,bn.body.position.set(0,.98-.98*Math.cos(s),-.98*Math.sin(s))}function Xw(){if(!kr.seen||Wi())return{look:Math.sin(ni*.5)*.35};vs.setFromCamera(new ae(kr.x,-kr.y),ts);let i=vs.ray.intersectPlane(Xv,je());return i?{look:Ft(zn(N.a,Math.atan2(i.x-N.x,i.z-N.z)),-1.1,1.1),nod:Ft(.45-Math.hypot(i.x-N.x,i.z-N.z)*.07,-.15,.45)}:{}}var bh=90,Vl=new Float32Array(bh*3),Ep=Array.from({length:bh},()=>({life:0,v:je()})),Op=new qn(new Tt().setAttribute("position",new At(Vl,3)),th({color:new Ne(16752714).multiplyScalar(2),size:.1,blending:hs}));Op.frustumCulled=!1;ai.add(Op);var Po=0;function kp(i,e=26){for(let t=0;t<e;t++){let n=Ep[Po=(Po+1)%bh];n.life=.5+Math.random()*.4,n.v.set(Math.random()-.5,Math.random()*.8,Math.random()-.5).multiplyScalar(7),Vl.set([i.x,i.y,i.z],Po*3)}}function qw(i){if(!Yt&&Math.random()<i*(7+Ip.ashblade.x*40)){let e=Ep[Po=(Po+1)%bh],t=Math.random()*6.3,n=Math.random()*1.6;e.life=1.6,e.v.set(.1,1.1,0),e.float=!0,Vl.set([Gn+Math.cos(t)*n,.25,Hn+Math.sin(t)*n],Po*3)}Ep.forEach((e,t)=>{if(e.life<=0){Vl[t*3+1]=-999,e.float=!1;return}e.life-=i,e.float||(e.v.y-=14*i);for(let n=0;n<3;n++)Vl[t*3+n]+=e.v.getComponent(n)*i}),Op.geometry.attributes.position.needsUpdate=!0}var ni=0,Xv=new en(je(0,1,0),0),vs=new Ml,Si=(i,e)=>{let t=ti(i);t&&t.textContent!==e&&(t.textContent=e)},yi={t:0,up:!1,k:-1},Xs={t:9},Le={step:"wait",t:1,won:0,hits:0},kn={k:0,run:!1},dr=!1,pr=!1,Sa=-1,xs=!1,zr={alomana:{enter(){gn(),Object.assign(yi,{t:Yt?xp:-.7,up:!1,k:-1}),[...ti("#story").children].forEach((i,e)=>{i.firstChild.onclick=t=>{t.detail&&t.currentTarget.blur(),Rp(e)}})},leave(){yi.up&&(yi.up=!1,is([-6.1,-2.7,.4]))},word:()=>yi.k<4?"Next":"Play again",act:()=>Rp(yi.k<4?yi.k+1:0),step(i){let e=yi.t+=i,t=Math.max(0,Qi.findLastIndex(r=>e>=r)),n=e>Qi[3]+.1;t!==yi.k&&(yi.k=t,[...ti("#story").children].forEach((r,a)=>{r.className=a<t?"done":a===t?"now":"",r.firstChild.toggleAttribute("aria-current",a===t)}),In()),n!==yi.up&&!N.leap&&(yi.up=n,is(n?[-6.62,-4.62,.3]:Ge.spot,1.6,.7)),N.leap?Ws(i):(N.v=0,N.air=!1,N.a+=zn(N.a,n?e<Qi[4]?.3:e<Qi[4]+1.9?1.5:.35:t===2?1.75:2.5)*Pi(i,6));let s=t===1&&[0,1,2,3].some(r=>e>Qi[1]+r*.46-.3&&e<Qi[1]+r*.46+.3);Rn(i,s?{shL:2.6,shR:2.6,outL:.35,outR:.35,elL:.2,elR:.2,nod:-.3,lean:-.06}:t===0?{shR:.5,elR:1.5,outR:-.1,shL:.15,elL:.2,nod:.34}:t===2?{shR:1.35,elR:.08,outR:.1,shL:.1,elL:.2,nod:-.05}:n&&e<Qi[4]?{shR:.2,elR:.25,outR:.2,shL:2.7,outL:.3,elL:.15,nod:-.15}:n&&e<Qi[4]+1.9?{shR:1.5,elR:.1,outR:.5,shL:.1,elL:.2,nod:-.2}:null)},cam(){let[i,e]=[[[-1.2,3.2,8.2],[-.5,.75,.5]],[[.1,4.1,9.6],[.1,.95,.3]],[[2.3,2.7,7.4],[.75,.75,.4]],[[-1.5,3.7,9.2],[-.75,1.7,.2]],[[.6,4.6,10.6],[.1,1.75,0]]][Math.max(0,yi.k)],t=je(-4.5,0,-5.1),n=je(...e).add(t),s=je(...i).add(t).sub(n),r=yi.k===2||yi.k===3;return Wi()&&r&&(n.x=t.x-.2),{eye:s.multiplyScalar(Wi()?r?1.38:1.18:1).add(n),look:n,rate:1.9,sx:xn<1300?.185:.16}}},picar:{enter(){is([ge.x-Math.cos(ge.a)*.5,ge.z+Math.sin(ge.a)*.5,ge.a+Math.PI/2],1.8,.6),pr=!1,gn(),Object.assign(at,{on:!0,to:null,t:0,near:null}),at.done&&kv(),ti("#pov").onclick=()=>{pr=!pr,ti("#pov").setAttribute("aria-pressed",pr),yh()}},leave(){pr=!1,vn.visible=!1,vn.material.opacity=.3;let i=je(Math.sin(ge.a),0,Math.cos(ge.a));is([ge.x+i.x*1.8,ge.z+i.z*1.8,N.a],1,.4)},act(){at.on&&at.done?kv():Object.assign(at,{on:!at.on,to:null,t:0})},word:()=>at.on?at.done?"Explore again":"Drive it yourself":"Let it drive",step(i){if(N.leap)return Ws(i),N.y+=.75*N.leap?.t||0,Rn(i,xt.jump);N.x=ge.x-Math.cos(ge.a)*.5,N.z=ge.z+Math.sin(ge.a)*.5,N.y=.92,N.a=ge.a+Math.PI/2,N.v=0,N.air=!1,Rn(i,at.on?{...xt.sit,shL:2.5,shR:2.5,elL:2.2,elR:2.2,outL:.75,outR:.75,lean:-.16,nod:-.05,look:at.look*.5}:{...xt.sit,twist:ge.turn*.25,lean:.06+ge.v*.12,look:ge.turn*.4})},cam(){let i=je(Math.cos(ge.a),0,-Math.sin(ge.a)),e=je(ge.x,0,ge.z);return pr?{eye:e.clone().addScaledVector(i,1.6).setY(1.25),look:e.clone().addScaledVector(i,9).setY(1.1),rate:14}:at.on?{eye:je(ge.x-1.1,5.1,ge.z+(Wi()?10.6:9)),look:je(ge.x,2.55,ge.z-.3),rate:2.4}:{eye:e.clone().addScaledVector(i,-6.6).setY(4.1),look:e.clone().addScaledVector(i,1.6).setY(.7),rate:3.2}}},lifeos:{enter(){gn(),N.key=null,Do=Qw,Kv()},leave(){Do=null,wh()},act:()=>Np(5.6),step(i){if(Ws(i,{fence:[pi.x+1.9,pi.z,2.5],speed:3.4}),!N.air){let e=xh(N.x,N.z);e!==N.key&&(N.key=e,e>=0&&jv(e))}Rn(i)}},portal:{enter(){gn(),Lo&&Si("#chell","This one works, but it needs a keyboard and a mouse."),kn.run=!1,yn.hidden=!1,yn.title="Portal, the game"},leave(){kn.k=0,kn.run=!1,yn.className="",yn.hidden=!0,yn.removeAttribute("src"),yn.style.cssText="",bn.root.visible=!0},load(){yn.hasAttribute("src")||(yn.src=nm)},act(){kn.run||(this.load(),kn.run=!0,N.path={x:mr.g.position.x,z:mr.g.position.z+.1})},step(i){!Lo&&Aa===1&&this.load(),!Pn&&(Ws(i),Rn(i))}},ashblade:{enter(){gn("sword"),ri.planted.visible=!1,Object.assign(Le,{step:"wait",t:1.7,hits:0}),Xl(),Si("#fight",Lo?"Tap when the two rings meet.":"Click or press Space when the two rings meet.")},leave(){gn(),ri.planted.visible=!0;for(let i of[ri.ring,ri.mark,ri.wave])i.material.opacity=0;N.hurt=0,Le.step="wait"},word:()=>Le.step==="broken"?"Strike":"Deflect",act:Zw,step(i){let e=ri.boss.root.position,t=Gn+e.x,n=Hn+e.z;Ws(i,{face:Math.atan2(t-N.x,n-N.z),fence:[Gn,Hn,2.1],speed:2.9});let s=N.x-t,r=N.z-n,a=Math.hypot(s,r)||1;a<1.15&&!N.leap&&(N.x=t+s/a*1.15,N.z=n+r/a*1.15),N.hurt=Math.max(0,N.hurt-i),Rn(i,Le.parry>0?xt.parry:xt.guard)}},audiobooks:{enter(){gn("ears"),Sa=-1,ti("#read").onclick=()=>lh(!1),ti("#watch").onclick=()=>lh(!0),ti("#quiz").onclick=()=>Nv(0),lh(!1,!0)},leave(){gn(),oi.pause(),xs=!1,Do=null,qe.ask(null)},act(){let i=qe.quiz;i?i.done?Nv((i.k+1)%Gs.length):Yv(i.pick):oi.paused?oi.play():oi.pause()},word:()=>qe.quiz?qe.quiz.done?qe.quiz.k+1<Gs.length?"Next question":"Again":"Answer":oi.paused?xs?"Play":"Listen":"Pause",cam:()=>xs&&{eye:je(qe.x+(Wi()?0:.35),(Wi(),5),qe.z+(Wi()?10.5:9.3)),look:je(qe.x+(Wi()?0:.35),1.45,qe.z),rate:4},step(i){if(N.leap)return Ws(i),Rn(i);if(qe.quiz)return N.v=0,N.air=!1,N.y=dh(N.x,N.z),N.a+=zn(N.a,-.35)*Pi(i,8),Rn(i,xt.listen);if(xs)return N.v=0,N.air=!1,N.y=dh(N.x,N.z),Rn(i,{...xt.sit,bob:-.86,hipL:1.5,hipR:1.5,kneeL:.5,kneeR:.5,nod:-.05,look:.1});let e=oi.currentTime,t=0;for(;t+1<Gi.length&&Gi[t+1][1]<=e+.03;)t++;let n=qe.spots[t],s=qe.spots[Math.min(t+1,Gi.length-1)],r=Math.min(.2,(Gi[Math.min(t+1,Gi.length-1)][1]-Gi[t][1])*.8)||.2,a=oi.paused?0:Ft(1-(Gi[Math.min(t+1,Gi.length-1)][1]-e)/r,0,1),o=n.distanceTo(s),l=qe.x+si(n.x,s.x,a),c=qe.z+si(n.z,s.z,a),u=Pi(i,24);N.x=si(N.x,l,u),N.z=si(N.z,c,u),N.y=si(N.y,si(n.y,s.y,a),u)+(oi.paused,0),Ov=Math.sin(a*Math.PI)*Math.min(1.1,.16+o*.3),N.a+=zn(N.a,a>0?Math.atan2(s.x-n.x,Math.max(.5,s.z-n.z))*.8:.25)*Pi(i,10),N.v=0,N.air=!1;let h=oi.paused&&e===0?-1:t;h!==Sa&&(Sa=h,qe.page.redraw(h)),Rn(i,a>.02&&a<.98?xt.jump:xt.listen),bn.root.position.y+=Ov}},experiments:{enter(){gn(),Ta.cards.visible=!1},leave(){Pn&&um(),Ta.cards.visible=!0},act(){},word:()=>"",step(i){Ws(i,{speed:0}),Rn(i)}},fieldwork:{enter(){gn("phone"),Ot.fill(()=>0),dr=!Yt,vn.visible=!0,ti("#send").onclick=()=>_a("picar")},leave(){dr=vn.visible=!1,gn(),Ot.fill(Bp)},word:()=>dr?"":Ot.share()>.97?"Film again":"Film it",act(){Ot.share()>.97&&Ot.fill(()=>0),dr=!0},step(i){let e=Math.atan2(N.z-Ot.z,N.x-Ot.x);(Vi.size||Dn.x||Dn.y)&&(dr=!1),dr&&!N.leap&&(N.path={x:Ot.x+Math.cos(e-.5)*2.2,z:Ot.z+Math.sin(e-.5)*2.2}),Ws(i,{face:Math.atan2(Ot.x-N.x,Ot.z-N.z),fence:[Ot.x,Ot.z,2.75],speed:2.7});let t=Math.hypot(N.x-Ot.x,N.z-Ot.z);t<1.7&&!N.leap&&(N.x=Ot.x+(N.x-Ot.x)/t*1.7,N.z=Ot.z+(N.z-Ot.z)/t*1.7);let n=!N.leap&&Ot.share()<.975;n&&Ot.look(e,i*1.05),Ot.send(i,e,n);let s=Math.round(Ot.share()*100);s>97&&(dr&&(N.path=null),dr=!1,Ot.fill(()=>1)),Si("#scan",s>97?"Done. That is a 3D copy.":s?`${s}% copied`:"Walk around the tree with the phone.");let r=s>97?3:s>45?2:s>3?1:0;r!==ti("#steps").dataset.s&&(ti("#steps").dataset.s=r,[...ti("#steps").children].forEach((l,c)=>{l.className=c<r?"done":c===r?"now":""})),Rn(i,xt.film),vn.visible=n;let a=je(N.x,N.y+1.42,N.z),o=je(Ot.x,1.5,Ot.z);vn.position.copy(a),vn.lookAt(o),vn.scale.set(1,1,a.distanceTo(o))},cam(){return{eye:Wi()?je(.8,7.4,1.8):je(-.9,5.6,1.9),look:je(-10.1,Wi()?.9:1.1,.95),rate:4}}}};jl.forEach(i=>{zr[i.id]={enter(){Ro(0),gn(...i.gear?[i.gear]:i.id==="krok"?["cap"]:i.id==="keys"?["phone"]:[]),Xs.t=Yt?2.5:-1.7},leave(){gn()},word:i.id==="keys"?()=>["Use a card","Try a fake","Use a phone"][Ro.n]:void 0,act(){Xs.t=0,i.id==="keys"&&(Ro((Ro.n+1)%3),gn(Ro.n?"card":"phone")),i.id==="meduzzen"&&is(i.spot,.6,.3)},step(e){let t=Xs.t;Xs.t=Yt&&Xs.t>=2.5?Xs.t:Xs.t+e;let n=Xs.t,s=(r,a,o)=>n>a&&n<o?r:null;if(i.id==="meduzzen"&&t<.12&&n>=.12&&is([va(2),hh+.15,Math.PI],.8,.4),Ws(e,{face:i.id==="meduzzen"&&n>.1?Math.PI:i.spot[2],speed:0}),i.id==="krok"){let r=Ft(n/1.2,0,1);vi.cap.position.y=.33+Math.sin(r*Math.PI)*1.5*(n>0),vi.cap.rotation.set(-.08,r*6.283*(n>0),0)}i.id==="keys"&&Si("#door",n<.6?"Checking the signature.":gs.door.fake?"Refused. The signature is wrong.":"The signature is right. Come in."),Rn(e,{krok:s({shL:2.7,shR:2.7,outL:.5,outR:.5,nod:-.3},0,1.25)||{nod:-.05},ferrero:xt.film,meduzzen:null,documents:s(xt.press,0,.55)||{shR:.4,elR:.7},keys:s(xt.film,0,1.1)||{shR:.35,elR:.9}}[i.id])}}});function Ro(i){Ro.n=i,Object.assign(gs.door,{kind:Math.min(1,i),fake:i===2}),Vv.color.set(i===2?10132639:2843609)}var Ap=ln(0,8.5,.82),Bv=[0,1,2,3,4].map(i=>ln(0,13-i*.8,.6));function qv(i){let e=Ge?.job!==void 0||N.y<-1,t=e?1:!Ge&&wa(Fo)?.job!==void 0?.06:0;gs.k=Yt?Ap.put(t):Ap.to(t,i),gs.k<0&&(gs.k=Ap.put(0)),gs.g.position.z=gs.k*yp,gs.cells.forEach((n,s)=>{let r=Yt?Bv[s].put(+e):Bv[s].to(+(e&&gs.k>.5+s*.07),i);n.visible=r>.01,n.scale.y=Math.max(.02,r),n.visible&&gs.play[s](Ge?.job===s?Xs.t:-1,ni)})}var Wl=0;function Nv(i){i===0&&(Wl=0),xs=!1,oi.pause(),qe.ask({k:i,pick:1,done:!1,known:Wl});for(let[e,t]of[["#read",0],["#watch",0],["#quiz",1]])ti(e).setAttribute("aria-pressed",!!t);Si("#how","Two questions about this chapter. Pick an answer."),zp(1),yh(),In()}function zp(i){let e=qe.quiz;e.pick=i;let t=qe.answer(i);is([t.x,t.z,-.35],.8,.38)}function Yv(i){let e=qe.quiz;if(e.done)return;i!==e.pick&&zp(i);let t=i===Gs[e.k][2];Wl+=t,Object.assign(e,{pick:i,done:!0,known:Wl}),qe.page.redraw(),Si("#how",t?`Right. You know ${Wl} of ${Gs.length}.`:`Not quite: ${Gs[e.k][1][Gs[e.k][2]].toLowerCase()}.`),t&&(Do=()=>{Do=null,kp(je(N.x,N.y+.3,N.z),18)}),t&&!N.leap&&Np(4.5),In()}var Ov=0,Yw=[qe.x+qe.w/2+.75,qe.z+.9,-1.9];function lh(i,e=!1){if(xs===i&&!e&&!qe.quiz)return;xs=i,Sa=-1,qe.quiz&&qe.ask(null),ti("#quiz").setAttribute("aria-pressed",!1),ti("#read").setAttribute("aria-pressed",!i),ti("#watch").setAttribute("aria-pressed",i),Si("#how",i?"Every picture is code, timed to the word you hear.":"Pick any word to hear it from there.");let t=0;for(;t+1<Gi.length&&Gi[t+1][1]<=oi.currentTime+.03;)t++;let n=qe.spots[t];is(i?Yw:[qe.x+n.x,qe.z+n.z,.25]),i&&(qe.page.redraw(-2),oi.paused&&oi.play()),e||yh(),In()}function Qv(i){qe.ideas(Ge?.id==="audiobooks"&&!xs&&!qe.quiz&&(!N.leap||Sa>=0),Math.max(0,Sa),i,Yt)&&qe.page.redraw(Sa);let e=Ge?.id==="audiobooks"&&xs,t=!Ge&&Fo==="audiobooks"&&!Yt&&(Math.abs(N.x-qe.x)>qe.w/2||Math.abs(N.z-qe.z)>qe.d/2);t&&(oh=(oh+i)%20),Hv.step(i,+(e||t),e?oi.currentTime:oh,Yt)}function Qw(){let i=xh(N.x,N.z);i>=0&&(N.key=i,jv(i))}function Rp(i){yi.t=Qi[i],yi.k=-1}function jv(i){pi.say(i,Yt),pi.caps[i].down=1,Ge?.id==="lifeos"&&(om(ps[i][1]),Kv())}function Kv(){ti("#day").innerHTML=ps[pi.now][2].map(([i,e],t)=>`<li style="--n:${t}">${im(i)}<span>${e}</span></li>`).join("")}function Xl(){document.querySelectorAll("#pips i").forEach((i,e)=>i.classList.toggle("on",e<Le.hits))}var ph=0,ch=0,Gp=!1,Zv=.2,Ma={k:1,t:0},Cp={over:[1.15,xt.raise,xt.slash],side:[.85,xt.wide,xt.sweep],late:[1.6,xt.raise,xt.slash],next:[.62,xt.wide,xt.sweep]},jw=()=>Le.hits===0?[Gp&&Math.random()<.5?"late":"over"]:Le.hits===1?[Math.random()<.5?"late":"side"]:["over","next"];function Kw(i){let e=i<.09,t=ri.boss.root.position,[n,s]=[(N.x+Gn+t.x)/2,(N.z+Hn+t.z)/2];if(Gp=!0,Ma.t=0,Le.parry=.35,Le.push=e?4.6:3.2,Le.t=0,Le.wave=0,ri.wave.position.set(n-Gn,.3,s-Hn),kp(je(n,1.5,s),e?46:26),ph=e?.11:.075,ch=e?1.5:1,Vp(-2.6,3.2),Le.cuts.length)return Le.step="raise",Le.cut=Le.cuts.shift(),Le.early=!1,Si("#fight","And again!");Le.hits++,Xl(),Le.hits>=3?(Le.step="broken",Si("#fight","It is open. Strike!")):(Le.step="reel",Si("#fight",e?"Perfect.":"Deflected.")),In()}function Zw(){if(Le.step==="broken"){Lv(),Object.assign(Ma,{k:.22,t:.75}),Object.assign(Le,{step:"won",t:0}),setTimeout(()=>kp(je(Gn+ri.boss.root.position.x,1.6,Hn+ri.boss.root.position.z),90),420),Si("#fight","You won. The real fight is in Unreal.");return}if(Le.step==="raise"&&!(Le.lock>0)){let i=Cp[Le.cut][0]-Le.t;if(i<=Zv+.02)return Kw(i);Le.early=!0,Le.lock=.3,Si("#fight","Too early.")}N.swing<=0&&Lv()}function Jw(i){let{boss:e,ring:t}=ri,n=e.root,s=Ge?.id==="ashblade"&&!N.leap&&!Pn,r=xt.guard;Le.t+=i,Le.parry=Math.max(0,(Le.parry||0)-i),Le.lock=Math.max(0,(Le.lock||0)-i);let{mark:a,wave:o}=ri;if(Le.wave=Math.min(1,(Le.wave??1)+i/.45),o.scale.setScalar(.4+(1-(1-Le.wave)**3)*2.6),o.material.opacity=s?(1-Le.wave)*.9:0,a.material.opacity=0,!s){let f=N.x-Gn-n.position.x,d=N.z-Hn-n.position.z,m=Math.sin(ni*1.15);e.pose({...xt.guard,wrist:.9,shR:.3+m*.03,elR:.3,lean:.04+m*.025,bob:m*.012,look:d>-.5?Ft(Math.atan2(f,d),-.9,.9):0,nod:.12},i,6),n.position.lerp(je(0,.2,-1.1),Pi(i,5)),n.rotation.y+=zn(n.rotation.y,0)*Pi(i,5),t.material.opacity=0,Le.step!=="wait"&&(Le.step="wait"),Le.t=-.6;return}let l=N.x-Gn-n.position.x,c=N.z-Hn-n.position.z,u=Math.hypot(l,c)||1;Le.step!=="won"&&Le.step!=="broken"&&(n.rotation.y+=zn(n.rotation.y,Math.atan2(l,c))*Pi(i,6));let h=(Le.step==="wait"?1.5:Le.step==="raise"?.9:0)*(u>1.75?1:0);if(n.position.x+=l/u*h*i,n.position.z+=c/u*h*i,Le.push>.05&&(Le.push*=Math.exp(-i*9),Math.hypot(n.position.x-l/u*Le.push*i,n.position.z-c/u*Le.push*i)<1.7&&(n.position.x-=l/u*Le.push*i,n.position.z-=c/u*Le.push*i),N.x+=l/u*Le.push*.3*i,N.z+=c/u*Le.push*.3*i),h&&(r={...up(ni*5,.25),shR:.85,elR:1.1,wrist:.4}),t.material.opacity=0,Le.step==="wait"&&Le.t>(Le.pause||.9)&&u<2.3){let f=jw();Object.assign(Le,{step:"raise",t:0,early:!1,cut:f[0],cuts:f.slice(1)}),f[1]&&Si("#fight","Careful, two swings.")}else if(Le.step==="raise"){let[f,d]=Cp[Le.cut];r=d;let m=f-Le.t,b=m<Zv;for(let g of[t,a])g.position.set(N.x-Gn,.23,N.z-Hn);if(t.scale.setScalar(.7+Math.max(0,m-.06)*1.7),a.scale.setScalar(.7),t.material.opacity=Math.min(1,.3+Le.t*2),a.material.opacity=b?1:.32,t.material.color.set(b?16777215:16756768).multiplyScalar(b?2.6:1.3),a.material.color.set(16777215).multiplyScalar(b?2.6:1),b&&!Gp&&(Ma.k=.1,Ma.t=.06,Si("#fight",Lo?"Now! Tap.":"Now! Press Space.")),Le.t>=f&&(Object.assign(Le,{step:"cut",t:0}),u<2.45)){N.hurt=.7,ph=.06,Vp(3.4,-2),Le.hits=Math.max(0,Le.hits-1),Xl(),Si("#fight",Le.early?"Too early. Wait for the white rings.":"Hit. Press when the rings turn white.");let g=Math.min(.8,2.05-Math.hypot(N.x-Gn,N.z-Hn));N.x+=l/u*Math.max(0,g),N.z+=c/u*Math.max(0,g)}}else Le.step==="cut"?(r=Cp[Le.cut][2],Le.t>.6&&Object.assign(Le,{step:"wait",t:0,pause:.5+Math.random()*.9})):Le.step==="reel"?(r={...xt.hurt,hipL:.3,hipR:-.2,kneeR:.3,bob:-.04},Le.t>.55&&Object.assign(Le,{step:"wait",t:0,pause:.35+Math.random()*.8})):Le.step==="broken"?(r={...xt.kneel,lean:.3,nod:.1},Le.t>4&&(Object.assign(Le,{step:"wait",t:0,hits:1}),Xl(),Si("#fight","It stood up again."),In())):Le.step==="won"&&(r={...xt.kneel,lean:.85,nod:.7},Le.t>4.5&&(Object.assign(Le,{step:"wait",t:0,hits:0}),Xl(),Si("#fight","Again?"),In()));e.pose(r,i,Le.step==="cut"?34:11),ri.glow.intensity=si(ri.glow.intensity,Le.step==="won"?1.5:10,Pi(i,4))+ch*30,ch=Math.max(0,ch-i*7)}var Co=[[2.7,2.5,1],[2.5,-1.5,0,2,4],[-1.8,-1.9,1,3],[-6.5,-1.9,2],[5,-1.3,1]],at={on:!0,look:0,to:null,near:null,t:0,done:!1,k:0},ji=null,$w=ln(0,4,.8);function kv(){ji?.clear(),Object.assign(at,{done:!1,t:0,to:null})}function Dp(i,e,t=-1){if(i===e)return[i];for(let n of Co[i].slice(2))if(n!==t){let s=Dp(n,e,i);if(s)return[i,...s]}return null}function e_(i){if(!ji)return[0,0];at.t+=i;let e=at.near??=Co.map((c,u)=>[Math.hypot(c[0]-ge.x,c[1]-ge.z),u]).sort((c,u)=>c[0]-u[0])[0][1],t=Math.round(ji.share*100);if(at.to===null){if(at.look=Math.sin(Math.min(1,at.t/2.6)*Math.PI*2)*1.25,Si("#guard",at.done?"Done. The small copy goes to Fieldwork.":`Looking around. ${t}% seen.`),at.t<2.6||at.done)return[0,at.done?0:Ft(Math.sin(at.t*1.2)*.5,-.4,.4)];let c=Co.map((u,h)=>[h===e?0:ji.fresh(u[0],u[1],6)/(2+Dp(e,h).length),h]).sort((u,h)=>h[0]-u[0])[0];if(c[0]<.003||ji.share>.92)return at.done=!0,In(),[0,0];at.to=Dp(e,c[1]).slice(1),Math.hypot(Co[e][0]-ge.x,Co[e][1]-ge.z)>.8&&at.to.unshift(e)}at.look*=Math.exp(-i*3),Si("#guard",`Going where it has not looked yet. ${t}% seen.`);let[n,s]=Co[at.to[0]],r=n-ge.x,a=s-ge.z,o=Math.hypot(r,a),l=zn(ge.a,Math.atan2(-a,r));return o<.4||Math.abs(l)<.4&&Pp(1)<.2?(at.near=at.to.shift(),at.to.length||(at.to=null,at.t=0),[0,0]):[Math.abs(l)>.6?0:Ft(o*.7,.2,.6)*(1-Math.abs(l)),Ft(l*2.2,-1,1)]}function t_(i){if(!ji)return;let e=Ge?.id==="picar"&&!N.leap,t=ji.uniforms,n=$w.to(+(Ge?.id==="picar"),i);if(ji.points.visible=ji.base.visible=n>.01,!ji.points.visible)return;at.k=si(at.k,+at.done,Pi(i,2)),t.t.value=ni,t.open.value=Math.max(0,n),t.px.value=bs*Mi.density/Math.tan(di.fov*Math.PI/360)/2,t.size.value=si(.2,.24,at.k),t.spin.value=Math.sin(ni*.35)*.22*(1+at.k),t.home.value.set(ge.x,4+Math.sin(ni*1.1)*.05,ge.z-.2),ji.base.position.copy(t.home.value).y-=.04,ji.base.material.opacity=.5*n,ji.base.scale.set(si(2.75,3.3,at.k)*n,si(1.35,1.65,at.k)*n,1),ji.base.rotation.z=t.spin.value;let s=ge.a+at.look,r=e&&!at.done;if(r&&ji.see(ge.x,ge.z,s,.36,8.6,ni,Math.min(1,i*9)),vn.visible=r,r){vn.material.opacity=.22;let a=je(ge.x+Math.cos(ge.a)*1.25,1.2,ge.z-Math.sin(ge.a)*1.25);vn.position.copy(a),vn.lookAt(a.x+Math.cos(s),1.05,a.z-Math.sin(s)),vn.scale.set(1.5,.55,4.6)}}var i_=ln(0,13,.35),n_=ln(0,12,.32);function Pp(i){for(let e=1.25;e<6;e+=.1)for(let t of[-.7,0,.7]){let n={x:ge.x+Math.cos(ge.a)*e*i+Math.sin(ge.a)*t,z:ge.z-Math.sin(ge.a)*e*i+Math.cos(ge.a)*t},s={...n};Wv(s,.02,!0);let r=Math.abs(n.x-qe.x)<qe.w/2+.1&&Math.abs(n.z-qe.z)<qe.d/2+.1,a=Math.hypot(n.x-Gn,n.z-Hn)<ri.R+.1,o=Math.abs(n.x-pi.x)<3&&Math.abs(n.z-pi.z)<2.7;if(s.x!==n.x||s.z!==n.z||r||a||o)return e-1.25}return 5}function s_(i){let e=0,t=0,n=5,s=Ge?.id==="picar"&&!N.leap;if(s&&at.on&&(Vi.size||Dn.x||Dn.y)&&(at.on=!1,at.look=0,In()),s&&at.on)[e,t]=e_(i),n=e?3:7;else if(s){at.look*=Math.exp(-i*6),at.near=null,e=Ft(Vi.has("up")-Vi.has("down")-Dn.y,-1,1),t=Ft(Vi.has("left")-Vi.has("right")-Dn.x,-1,1);let a=e?Pp(Math.sign(e)):5,o=a<.55+Math.abs(ge.v)*.9;o&&(e=0,n=16),Si("#guard",o?"Braked: something is in the way.":"It brakes by itself before it hits something.")}else if(Ge?.id!=="picar"&&!Yt){ge.lap+=i*.42;let a=2.7+Math.sin(ge.lap)*1.2,o=2.45-Math.cos(ge.lap)*1.05,l=a-ge.x,c=o-ge.z,u=Math.hypot(l,c),h=zn(ge.a,Math.atan2(-c,l));u>.2&&Math.hypot(N.x-ge.x,N.z-ge.z)>1.9&&(t=Ft(h*1.7,-1,1),e=Math.abs(h)>1.2||Pp(1)<.25?0:Ft(u*.5,0,.42))}let r=0;for(let a=Math.max(1,Math.ceil(i/.005)),o=i/a,l=0;l<a;l++){ge.v=si(ge.v,e,Pi(o,n)),ge.turn=si(ge.turn,t,Pi(o,8)),ge.a+=ge.turn*ge.v*o*2.5+(Math.abs(ge.v)<.12?ge.turn*o*1.2:0);let c=ge.v*4.6*o;ge.x+=Math.cos(ge.a)*c,ge.z-=Math.sin(ge.a)*c,r+=c}ge.bot.position.set(ge.x,0,ge.z),ge.bot.rotation.set(i_.to(ge.turn*ge.v*.07,i),ge.a,n_.to(Ft((ge.v-ge.was||0)/i*.012,-.07,.07),i),"YXZ"),ge.was=ge.v,ge.wheels.forEach(a=>{a.rotation.z-=r/.4}),ge.steerers.forEach(a=>{a.rotation.y=ge.turn*.5}),ge.head.rotation.y=ge.turn*.55+(Ge?.id==="picar"?at.look:0),wa("picar").tip=[ge.x,1.35,ge.z]}function r_(i){let e=je(0,1.78,0).applyMatrix4(i.g.matrixWorld),t=je(i.half.x,1.78,0).applyMatrix4(i.g.matrixWorld),n=je(0,1.78+i.half.y,0).applyMatrix4(i.g.matrixWorld),s=ba(e),r=ba(t),a=ba(n);return[Math.abs(r.x-s.x),Math.abs(a.y-s.y),s.x,s.y]}var Ip=Object.fromEntries(["alomana","portal","ashblade","experiments","fieldwork","picar"].map(i=>[i,ln(0,9)])),Br=0,Hl=9;function a_(i){if(Yt)return;let e=Ge?null:Fo||Uo,t={};for(let s in Ip)t[s]=Ip[s].to(+(e===s),i);vh.wave=e==="alomana",Ta.cards.position.y=t.experiments*.3,ge.head.rotation.y+=Math.sin(ni*2.4)*.75*t.picar,ge.lamp.intensity=22+t.picar*60;for(let s of[mr,ya])s.ring.material.uniforms.power.value=1+t.portal*1.6;if(ri.lava.power.value=1+t.ashblade*1.7,Ge?.id==="fieldwork"){Br=Hl=0;return}let n=Br;Br=Ft(Br+(e==="fieldwork"?i/1.5:-i/.5),0,1),Br!==n&&Ot.fill(s=>Math.max(Bp(s),Ft((Br*1.25-Math.abs((s+1.48)%1-.5)*2)*5,0,1))),Hl=e==="fieldwork"&&Br<1?0:Hl+i,Hl<1.3&&Ot.send(i,Math.PI*(1+Br),!Hl)}function o_(i){if(!(Pn==="game"||N.leap))for(let[e,t]of[[mr,ya],[ya,mr]]){let n=e.g.worldToLocal(je(N.x,0,N.z));if(Math.abs(n.x)<.75&&n.z>-.2&&n.z<.52&&(N.path||Vi.size||Dn.x||Dn.y)){if(e===ya)return Jv(mr);Ge?.id!=="portal"&&_a("portal"),N.leap=null,N.path=null,am("game"),Vi.clear(),bn.root.visible=!1,yn.classList.add("on","live"),yn.focus(),In();return}}}function Jv(i){let e=je(0,0,2.3).applyMatrix4(i.g.matrixWorld),t=je(0,0,.3).applyMatrix4(i.g.matrixWorld);N.path=null,is([e.x,e.z,i.yaw],.8,.55,{x:t.x,y:.7,z:t.z,a:i.yaw})}var l_=getComputedStyle(document.documentElement).getPropertyValue("--ease-out");function c_(){if(Yt)return;let i=ba(je(Ta.x,1,Ta.z));[...ti("#wall").children].forEach((e,t)=>{let n=e.getBoundingClientRect();e.animate([{opacity:0,transform:`translate(${(i.x-n.left-n.width/2)*.6}px,${(i.y-n.top-n.height/2)*.6}px) scale(.5)`},{opacity:1,transform:"none"}],{duration:320,delay:120+t*14,easing:l_,fill:"backwards"})})}var di={eye:je(),look:je(),fov:33,sx:.14},Aa=1,Lp=1,Or=hv([0,0,0,0,0,0,33,.14]),u_=ln(0,3.2),h_=ln(0,3.2),Tp=je(),wp=je();function Hp(){let i=Wi();if(!Ge){let a=dm(xn,bs);return{...a,eye:je(...a.eye),look:je(...a.look),rate:6}}let e=zr[Ge.id].cam?.(),t=i?1.12:1;if(e)return{...e,fov:pr?66:Ge.fov*t,sx:i?0:e.sx??(pr?.1:.12)};let n=je(Ge.c[0],0,Ge.c[1]),s=je(...Ge.look).add(n),r=je(...Ge.eye).add(n);if(i&&r.sub(s).multiplyScalar(1.15).add(s),["portal","ashblade"].includes(Ge.id)&&s.lerp(je(N.x,s.y,N.z),.22),Ge.id==="ashblade"){let a={broken:.8,won:.66,raise:.94}[Le.step]??1;a<.9&&s.lerp(je(Gn+ri.boss.root.position.x,1.15,Hn+ri.boss.root.position.z),.55),r.sub(s).multiplyScalar(a).add(s)}return{eye:r,look:s,fov:Ge.fov*t,sx:i?0:Ge.id==="audiobooks"||xn<1200?.175:.13,rate:5}}var Fp=i=>[...i.eye.toArray(),...i.look.toArray(),i.fov,i.sx],$v=i=>di.eye.distanceTo(i.eye)+di.look.distanceTo(i.look);function yh(){Lp=Math.max(.6,$v(Hp())),Aa=Yt||!ql?1:0}function ex(i){let e=Hp(),t=Yt||pr||Wi();Yt&&!zr[Ge?.id]?.cam||!xn?Or.put(Fp(e)):Or.to(Fp(e),i,Aa<1?6.8:e.rate*1.5);let n=Or.x;di.eye.fromArray(n,0),di.look.fromArray(n,3),di.fov=n[6],di.sx=n[7];let s=$v(e);Aa=s<.02*Lp+.02?1:Math.max(Aa,Ft(1-s/Lp,0,.99));let r=t?0:Ge?Ge.job===void 0?.14:.08:.7,a=Ge?8:4.5,o=di.eye.distanceTo(di.look),l=t?0:o*.0022;wp.set(Or.ch[0].v,0,Or.ch[2].v);let c=Yt?0:wp.length();Tp.set(di.eye.z-di.look.z,0,di.look.x-di.eye.x).normalize(),ts.position.copy(di.eye).addScaledVector(Tp,u_.to(kr.x*r,i,a)+Math.sin(ni*.43)*l),ts.position.y+=h_.to(-kr.y*r*.5,i,a)+Math.sin(ni*.61+1)*l*.7+Math.min(1.6,c*.055),ts.fov=di.fov+Math.min(2.5,c*.07),ts.aspect=xn/bs,ts.setViewOffset(xn,bs,-di.sx*xn,0,xn,bs),ts.lookAt(di.look),ts.rotateZ(Ft(-wp.dot(Tp)*.0016,-.035,.035)),ts.updateMatrixWorld();let u=Math.max(26,o);ai.fog.near=u*1.05,ai.fog.far=u*2.6}function f_(i){Ge?.id==="alomana"&&(Vp(i.drop?-1.3:-.5,i.drop?.4:0),!N.leap&&!N.air&&i.drop>5&&(N.soft=.09))}function Vp(i,e=0){Yt||(Or.ch[1].v+=i,Or.ch[0].v+=e)}var Nr=null;ai.environmentIntensity=.5;{let{lamp:i,focus:e}=Mi;i.position.set(-4.2,15.5,4.6),i.target.position.set(.2,0,-.6),i.angle=.92,i.penumbra=.8,i.decay=1.2,e.position.set(0,12,3)}var mh=new cs(16761994,0,24,1.5);mh.position.set(fh.at.x,6,fh.at.z+1.1);ai.add(mh);function tx(i){let{lamp:e,fill:t,moon:n,focus:s}=Mi,r=Ge||wa(Fo||Uo),a=Pi(i,8),o=!Ge&&r?.job!==void 0,l=r&&(o?"work":r.id);if(e.intensity=si(e.intensity,r?Ge?105:110:170,a),t.intensity=r?.34:.55,mh.intensity=si(mh.intensity,Ge?14:46,a),n.intensity=.7,fh.on(Ge?.5:1),l&&l!==Nr&&s.intensity<8&&(Nr=l),s.intensity=si(s.intensity,l&&l===Nr?150:0,Pi(i,l===Nr?9:22)),Nr==="work")s.position.set(0,7,16),s.target.position.set(0,-.9,6.8),s.angle=.62;else if(Nr){let{job:c,c:u}=wa(Nr),[h,f]=Nr==="picar"?[ge.x,ge.z]:u,d=c!==void 0;s.position.set(h-1.6,11,f+(d?3.2:4.4)),s.target.position.set(h,d?-2.4:.5,f),s.angle=d?.3:.42}Mp.t.value=Yt?40:ni,Mp.power.value=r?.7:1,Mp.px.value=bs*Mi.density/Math.tan(di.fov*Math.PI/360)/2,ri.lava.t.value=Yt?0:ni;for(let c of[mr,ya])c.ring.material.uniforms.t.value=Yt?0:ni,c.glow.intensity=si(c.glow.intensity,!r||r.id==="portal"?9:3,a)}var ix={ArrowUp:"up",KeyW:"up",ArrowDown:"down",KeyS:"down",ArrowLeft:"left",KeyA:"left",ArrowRight:"right",KeyD:"right"};addEventListener("keydown",i=>{if(i.metaKey||i.ctrlKey||i.altKey||Pn)return;let e=ix[i.code],t=i.target.closest?.("button:not([aria-pressed=true]), a");if(e&&Ge?.id==="experiments")return i.preventDefault(),fm(e);if(e&&Ge?.id==="alomana"){if(i.preventDefault(),i.repeat)return;let n=Ft(yi.k+({left:-1,up:-1}[e]||1),0,4);Rp(n),t?.closest("#story")&&ti("#story").children[n].firstChild.focus();return}if(e&&Ge?.job!==void 0){i.preventDefault();let n=Ge.job+({left:-1,right:1}[e]||0);!i.repeat&&n!==Ge.job&&_a(n>4?"alomana":jl[Math.max(0,n)].id);return}if((i.code==="Space"||i.code==="Enter")&&!t){i.preventDefault(),i.repeat||rs();return}if(e){if(i.preventDefault(),Vi.add(e),qe.quiz){let n=Ft(qe.quiz.pick+({up:-1,left:-1}[e]||1),0,2);!i.repeat&&!qe.quiz.done&&n!==qe.quiz.pick&&zp(n);return}if(Ge?.id==="audiobooks"){let n=0;for(;n+1<Gi.length&&Gi[n+1][1]<=oi.currentTime+.03;)n++;nx(n+{left:-1,right:1,up:-5,down:5}[e])}}});addEventListener("keyup",i=>Vi.delete(ix[i.code]));addEventListener("blur",()=>Vi.clear());function nx(i){oi.currentTime=Gi[Ft(i,0,Gi.length-1)][1]+.01}oi.onplay=oi.onpause=In;oi.onended=()=>{oi.currentTime=0};var Sh=[["alomana",-7.7,-1.3,3.9,-6.4,-3.8],["portal",.9,4.5,4.1,-6.3,-5],["portal",3.8,7.5,4.1,-5.8,-3.2],["ashblade",6.8,12.4,3.3,-6.6,-.9],["lifeos",5.8,11.5,1,-.25,4.85],["audiobooks",-7.3,-.7,.5,.1,5.2],["fieldwork",-11.7,-8.5,3,1.5,4.7],["experiments",-12,-8.4,1.2,-6.3,-3.7],["fieldwork",-12.5,-8.7,2.1,-3.2,.8]].map(([i,e,t,n,s,r])=>[i,new Xi(je(e,0,s),je(t,n,r))]);Sh.push(["keys",new Xi(je(-8.6,-2.95,6.8),je(8.6,-1.1,7.3))]);function sx(i){let e=qs.getBoundingClientRect();vs.setFromCamera(new ae((i.clientX-e.left)/xn*2-1,1-(i.clientY-e.top)/bs*2),ts);let t=null,n=1e9,s=je();for(let[r,a]of[...Sh,["picar",new Xi(je(ge.x-1.3,0,ge.z-1.1),je(ge.x+1.3,1.5,ge.z+1.1))]])vs.ray.intersectBox(a,s)&&s.distanceTo(vs.ray.origin)<n&&(n=s.distanceTo(vs.ray.origin),t=r);return{id:t,floor:vs.ray.intersectPlane(Xv,je())}}addEventListener("pointermove",i=>{if(kr.x=i.clientX/innerWidth*2-1,kr.y=i.clientY/innerHeight*2-1,i.pointerType==="mouse"&&(kr.seen=!0),!Ge&&ql&&i.pointerType==="mouse"&&i.target===qs){let{id:e}=sx(i);lm(e),qs.style.cursor=e?"pointer":""}else i.target===qs&&(qs.style.cursor=Ge&&!["picar","fieldwork","experiments"].includes(Ge.id)?"pointer":"")});function d_(){let i=[new O(ge.x-1.2,0,ge.z-1),new O(ge.x+1.2,0,ge.z+1)],e=[...Sh,["picar",{min:i[0],max:i[1]}]].map(([t,n])=>[t,Math.hypot(Math.max(n.min.x-N.x,0,N.x-n.max.x),Math.max(n.min.z-N.z,0,N.z-n.max.z))]).sort((t,n)=>t[1]-n[1])[0];return e[1]<.6?e[0]:null}var gh=null;qs.addEventListener("pointerdown",i=>{gh={x:i.clientX,y:i.clientY,sx:i.clientX,sy:i.clientY},Ge?.id==="ashblade"&&rs()});addEventListener("pointercancel",()=>{gh=null});addEventListener("pointerup",i=>{let e=gh;if(gh=null,!e||!ql||Pn||Math.hypot(i.clientX-e.sx,i.clientY-e.sy)>8)return;let{id:t,floor:n}=sx(i);if(!Ge){t?_a(t):n&&(N.path={x:Ft(n.x,-12.3,12.3),z:Ft(n.z,-6.4,5.4)});return}if(Ge.id==="portal")t==="portal"&&vs.ray.intersectsBox(Sh[1][1])?rs():n&&(N.path=n);else if(Ge.id==="alomana")rs();else if(Ge.id==="lifeos"&&n){let s=vs.ray.intersectPlane(new en(je(0,1,0),-.45),je()),r=xh(s.x,s.z);if(r>=0){let a=pi.caps[r].cap.position;is([pi.x+a.x+.5,pi.z+a.z+.27,0],1.2,.45)}else N.path=n}else if(Ge.id==="audiobooks"&&qe.quiz){let s=vs.ray.intersectPlane(new en(je(0,1,0),-.4),je()),r=s?qe.row(s.x,s.z):-1;r>=0?Yv(r):qe.quiz.done&&rs()}else if(Ge.id==="audiobooks"&&xs)rs();else if(Ge.id==="audiobooks"){let s=vs.ray.intersectPlane(new en(je(0,1,0),-.35),je());if(!s)return;let r=0,a=1e9;qe.spots.forEach((o,l)=>{let c=Math.hypot((o.x+qe.x-s.x)*.6,o.z-.06+qe.z-s.z);c<a&&(a=c,r=l)}),a<.5&&(nx(r),oi.play())}else Ge.job!==void 0?rs():Ge.id==="fieldwork"&&n&&(dr=!1,N.path=n)});{let i=ti("#stick"),e=n=>{let s=i.getBoundingClientRect(),r=(n.clientX-s.left)/s.width*2-1,a=(n.clientY-s.top)/s.height*2-1,o=Math.max(1,Math.hypot(r,a));Dn.x=Math.abs(r)<.12?0:r/o,Dn.y=Math.abs(a)<.12?0:a/o,i.style.setProperty("--x",`${r/o*26}px`),i.style.setProperty("--y",`${a/o*26}px`)},t=()=>{Dn.x=Dn.y=0,i.style.setProperty("--x","0px"),i.style.setProperty("--y","0px")};i.onpointerdown=n=>{i.setPointerCapture(n.pointerId),e(n)},i.onpointermove=n=>i.hasPointerCapture(n.pointerId)&&e(n),i.onpointerup=i.onpointercancel=t,ti("#go").onpointerdown=n=>{n.preventDefault(),rs()}}var Up=0,zv=!1,uh=0;function rx(i){if(requestAnimationFrame(rx),++uh%Mi.skip)return;let e=(i-Up)/1e3,t=Ft(e||.016,.001,.05);if(Up=i,ph>0?(ph-=e,t*=.06):Ma.t>0&&(Ma.t-=e,t*=Ma.k),!document.hidden&&(ni+=t,!(Pn==="piece"||Pn&&kn.k>=1))){if(s_(t),Ge)zr[Ge.id].step(t),Ge&&rs.word()!==cm&&In();else{Ws(t),Rn(t);let n=N.leap?null:d_();n!==Uo&&rm(n)}a_(t),o_(t),Qv(t),t_(t),vh.step(t,Ge?.id==="alomana"?yi.t:99,ni,1,Yt,f_),Jw(t),qv(t),qw(t),pi.step(t),ri.cape.step(t,ni);for(let n of pi.caps){n.down=Math.max(0,(n.down||0)-t*3);let s=Ge?.id==="lifeos"&&pi.caps[N.key]===n&&!N.air;n.cap.position.y=si(n.cap.position.y,s?.02:.12,Pi(t,22))}if(ex(t),tx(t),Ot.points.material.uniforms.px.value=bs*Mi.density/Math.tan(di.fov*Math.PI/360)/2,Mi.render(t),Mi.pace(e),Ge?.id==="portal"){kn.k=Yt?+(Pn==="game"):Ft(kn.k+(Pn==="game"?t:-t)/.7,0,1),!Pn&&kn.k===0&&yn.classList.remove("on");let[n,s,r,a]=r_(mr),o=_p(Math.min(1,kn.k*2)),l=_p(Ft((kn.k-.15)/.85,0,1)),c=Math.hypot(innerWidth,innerHeight)*l,u=si(.62,1,o);yn.style.transform=`translate(${(r-innerWidth/2)*(1-o)}px,${(a-innerHeight/2)*(1-o)}px) scale(${u})`,yn.style.clipPath=`ellipse(${(n*.9+c)/u}px ${(s*.9+c)/u}px at ${innerWidth/2+(r-innerWidth/2)*o/u}px ${innerHeight/2+(a-innerHeight/2)*o/u}px)`}if(ys){ys.t-=t;let n=ba(je(N.x,N.y+2.25,N.z)),s=ti("#hello"),r=s.offsetWidth/2+10;s.style.transform=`translate(${Ft(n.x,r,xn-r-(Wi()&&Ge?56:0)).toFixed(1)}px,${n.y.toFixed(1)}px)`,s.classList.toggle("in",(ys.any||!Ge)&&ys.t>.15),ys.t<=0&&(ys.more&&ys.i<3?Kl(ys.i+1,!0):wh())}else!zv&&!Ge&&(zv=!0,Kl(0,!Yt));if(!Ge){for(let n of Th)if(n.tag){let s=ba(je(...n.tip));Wi()&&(s.x=Ft(s.x,20,xn-20)),n.tag.style.transform=`translate(${s.x.toFixed(1)}px,${s.y.toFixed(1)}px)`,n.tag.classList.toggle("in",Aa>.7),Wi()||n.tag.classList.toggle("left",n.side??s.x>xn-230)}}}}Or.put(Fp(Hp()));ex(.001);qv(.001);Qv(.001);tx(9);await Mi.warm();await Mi.tune();ql=!0;var p_=(i,e)=>{N.path=null,i?.spot?is(i.spot):e?.job!==void 0&&!i&&is([1,-.3,0]),i&&zr[i.id].enter?.(),i?.id==="experiments"&&c_()};rx(Up=performance.now());pm({enter:p_,fly:yh,jump:Np,leave:i=>zr[i.id].leave?.(),act:()=>zr[Ge.id].act?.(),word:()=>zr[Ge.id].word?.(),out(){bn.root.visible=!0,kn.run=!1,Jv(ya)},hover(i){Yt||(i==="lifeos"&&!pi.busy&&pi.say((pi.now+1)%4),i==="audiobooks"&&(oh=2.3))}});if(location.search.includes("info")){let i=document.body.appendChild(document.createElement("pre")),e=Mi.renderer.getContext(),{canvas:t}=e,n=e.getParameter(e.getExtension("WEBGL_debug_renderer_info")?.UNMASKED_RENDERER_WEBGL??e.RENDERER),s=uh;i.style.cssText="position:fixed;left:8px;top:8px;z-index:99;margin:0;padding:6px 10px;border-radius:8px;background:#000c;color:#fff;font:12px/1.5 ui-monospace,monospace;pointer-events:none",setInterval(()=>{i.textContent=`${document.querySelector("script[type=module]").src.slice(-11,-3)}  look ${Mi.level}  ${Math.round((uh-s)/Mi.skip)} fps
${Mi.density.toFixed(2)} of ${devicePixelRatio} px  ${t.width}x${t.height}
${n.slice(0,40)}`,s=uh},1e3)}var m_=Tv(ai,[vh.g,ri.g,mr.g,ya.g,pi.g,qe.g,Ot.g,Ot.desk,Ta.g,Ta.cards],_n).then(i=>{ji=i,Mi.renderer.compileAsync(i.points,ts,ai)}),g_=window.requestIdleCallback||(i=>setTimeout(i,1500));g_(async()=>{for(let i of document.querySelectorAll("#wall img"))i.loading="eager";oi.src=URL.createObjectURL(await(await fetch(new URL("voice-fc6566b2.mp3",import.meta.url))).blob())});window.bench={me:N,car:ge,auto:at,get scan(){return ji},seeing:m_,life:pi,movie:Hv,firm:vh,story:yi,follow:lh,get watch(){return xs},arena:ri,fight:Le,drawer:gs,stage:Xs,greet:Kl,runPiece:hm,gate:kn,pine:Ot,items:Th,cam:di,voice:oi,keys:Vi,open:_a,act:rs,project:ba,V:je,words:Gi,spot:i=>[qe.x+qe.spots[i].x,qe.spots[i].y,qe.z+qe.spots[i].z+.06],get at(){return Ge?.id||null},get inside(){return Pn},get close(){return Uo},get ready(){return ql},get flight(){return Aa},set:Mi,scene:ai,desk:fh,T:{Vector3:O}};
