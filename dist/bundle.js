var sp=0,Qc=1,ap=2;var fa=1,op=2,Kr=3,Qr=0,Wt=1,ti=2,Qn=0,ga=1,eh=2,th=3,ih=4,lp=5;var es=100,cp=101,hp=102,up=103,dp=104,pp=200,mp=201,fp=202,gp=203,_p=204,vp=205,xp=206,yp=207,Sp=208,Mp=209,bp=210,Tp=211,Ep=212,wp=213,Ap=214,nh=0,rh=1,sh=2,cl=3,ah=4,oh=5,lh=6,ch=7,Rp=0,Cp=1,Ip=2,Di=0,hh=1,uh=2,dh=3,ph=4,mh=5,fh=6,gh=7;var _a=301,ts=302,hl=303,ul=304,Pp=1e3,dl=1001,Lp=1002,An=1003,Np=1004;var va=1005;var Gt=1006,pl=1007;var Rn=1008;var Mi=1009,Dp=1010,Up=1011,xa=1012,_h=1013,Cn=1014,tn=1015,Ui=1016,vh=1017,xh=1018,er=1020,Op=35902,Fp=35899,Bp=1021,zp=1022,nn=1023,is=1026,In=1027,kp=1028,yh=1029,tr=1030,Sh=1031;var Mh=1033,ml=33776,fl=33777,gl=33778,_l=33779,bh=35840,Th=35841,Eh=35842,wh=35843,Ah=36196,Rh=37492,Ch=37496,Ih=37488,Ph=37489,vl=37490,Lh=37491,Nh=37808,Dh=37809,Uh=37810,Oh=37811,Fh=37812,Bh=37813,zh=37814,kh=37815,Gh=37816,Vh=37817,Hh=37818,Wh=37819,Xh=37820,jh=37821,qh=36492,Yh=36494,$h=36495,Zh=36283,Jh=36284,xl=36285,Kh=36286;var Qh=0,Gp=1,ir="",eu="srgb",yl="srgb-linear",tu="linear",st="srgb";var Vp=512,Hp=513,Wp=514,iu=515,Xp=516,jp=517,nu=518,ru=519;var su="300 es",au=2e3;function Bf(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function zf(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function ks(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function qp(){let r=ks("canvas");return r.style.display="block",r}var vd={},Br=null;function Gs(...r){let e="THREE."+r.shift();Br?Br("log",e,...r):console.log(e,...r)}function Yp(r){let e=r[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=r[1];t&&t.isStackTrace?r[0]+=" "+t.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function Ie(...r){let e="THREE."+(r=Yp(r)).shift();if(Br)Br("warn",e,...r);else{let t=r[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...r)}}function Le(...r){let e="THREE."+(r=Yp(r)).shift();if(Br)Br("error",e,...r);else{let t=r[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...r)}}function Fs(...r){let e=r.join(" ");e in vd||(vd[e]=!0,Ie(...r))}function $p(r,e,t){return new Promise(function(i,n){setTimeout(function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:n();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}},t)})}var Zp={[nh]:0,[sh]:6,[ah]:4,[cl]:5,[rh]:1,[lh]:2,[ch]:7,[oh]:3},Pi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i!==void 0&&i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let n=i[e];if(n!==void 0){let s=n.indexOf(t);s!==-1&&n.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let n=i.slice(0);for(let s=0,a=n.length;s<a;s++)n[s].call(this,e);e.target=null}}},Dt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var xo=Math.PI/180,yo=180/Math.PI;function Pn(){let r=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,i=4294967295*Math.random()|0;return(Dt[255&r]+Dt[r>>8&255]+Dt[r>>16&255]+Dt[r>>24&255]+"-"+Dt[255&e]+Dt[e>>8&255]+"-"+Dt[e>>16&15|64]+Dt[e>>24&255]+"-"+Dt[63&t|128]+Dt[t>>8&255]+"-"+Dt[t>>16&255]+Dt[t>>24&255]+Dt[255&i]+Dt[i>>8&255]+Dt[i>>16&255]+Dt[i>>24&255]).toLowerCase()}function je(r,e,t){return Math.max(e,Math.min(t,r))}function kf(r,e){return(r%e+e)%e}function _c(r,e,t){return(1-t)*r+t*e}function Jp(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function Sl(r){switch(r.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Kp(r,e){if(e.constructor===Float32Array)return r;let t=Sl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(r/t,-1)}function Qp(r,e){if(e.constructor===Float32Array)return r;let t=Sl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(r*t)}var uu=class uu{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6],this.y=n[1]*t+n[4]*i+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),n=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*n+e.x,this.y=s*n+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};uu.prototype.isVector2=!0;var ie=uu,Ht=class{constructor(e=0,t=0,i=0,n=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=n}static slerpFlat(e,t,i,n,s,a,o){let l=i[n+0],c=i[n+1],h=i[n+2],u=i[n+3],m=s[a+0],p=s[a+1],d=s[a+2],_=s[a+3];if(u!==_||l!==m||c!==p||h!==d){let g=l*m+c*p+h*d+u*_;g<0&&(m=-m,p=-p,d=-d,_=-_,g=-g);let f=1-o;if(g<.9995){let v=Math.acos(g),y=Math.sin(v);f=Math.sin(f*v)/y,l=l*f+m*(o=Math.sin(o*v)/y),c=c*f+p*o,h=h*f+d*o,u=u*f+_*o}else{l=l*f+m*o,c=c*f+p*o,h=h*f+d*o,u=u*f+_*o;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,n,s,a){let o=i[n],l=i[n+1],c=i[n+2],h=i[n+3],u=s[a],m=s[a+1],p=s[a+2],d=s[a+3];return e[t]=o*d+h*u+l*p-c*m,e[t+1]=l*d+h*m+c*u-o*p,e[t+2]=c*d+h*p+o*m-l*u,e[t+3]=h*d-o*u-l*m-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,n){return this._x=e,this._y=t,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,n=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(n/2),u=o(s/2),m=l(i/2),p=l(n/2),d=l(s/2);switch(a){case"XYZ":this._x=m*h*u+c*p*d,this._y=c*p*u-m*h*d,this._z=c*h*d+m*p*u,this._w=c*h*u-m*p*d;break;case"YXZ":this._x=m*h*u+c*p*d,this._y=c*p*u-m*h*d,this._z=c*h*d-m*p*u,this._w=c*h*u+m*p*d;break;case"ZXY":this._x=m*h*u-c*p*d,this._y=c*p*u+m*h*d,this._z=c*h*d+m*p*u,this._w=c*h*u-m*p*d;break;case"ZYX":this._x=m*h*u-c*p*d,this._y=c*p*u+m*h*d,this._z=c*h*d-m*p*u,this._w=c*h*u+m*p*d;break;case"YZX":this._x=m*h*u+c*p*d,this._y=c*p*u+m*h*d,this._z=c*h*d-m*p*u,this._w=c*h*u-m*p*d;break;case"XZY":this._x=m*h*u-c*p*d,this._y=c*p*u-m*h*d,this._z=c*h*d+m*p*u,this._w=c*h*u+m*p*d;break;default:Ie("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,n=Math.sin(i);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],n=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],m=i+o+u;if(m>0){let p=.5/Math.sqrt(m+1);this._w=.25/p,this._x=(h-l)*p,this._y=(s-c)*p,this._z=(a-n)*p}else if(i>o&&i>u){let p=2*Math.sqrt(1+i-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(n+a)/p,this._z=(s+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-i-u);this._w=(s-c)/p,this._x=(n+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-i-o);this._w=(a-n)/p,this._x=(s+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(je(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let n=Math.min(1,t/i);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,n=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+n*c-s*l,this._y=n*h+a*l+s*o-i*c,this._z=s*h+a*c+i*l-n*o,this._w=a*h-i*o-n*l-s*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,n=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,n=-n,s=-s,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+n*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+n*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(e),n*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},du=class du{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(xd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(xd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,n=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*n,this.y=s[1]*t+s[4]*i+s[7]*n,this.z=s[2]*t+s[5]*i+s[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*n+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*n+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*n+s[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,n=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*n-o*i),h=2*(o*t-s*n),u=2*(s*i-a*t);return this.x=t+l*c+a*u-o*h,this.y=i+l*h+o*c-s*u,this.z=n+l*u+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,n=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*n,this.y=s[1]*t+s[5]*i+s[9]*n,this.z=s[2]*t+s[6]*i+s[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,n=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=n*l-s*o,this.y=s*a-i*l,this.z=i*o-n*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return vc.copy(this).projectOnVector(e),this.sub(vc)}reflect(e){return this.sub(vc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,n=this.z-e.z;return t*t+i*i+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let n=Math.sin(t)*e;return this.x=n*Math.sin(i),this.y=Math.cos(t)*e,this.z=n*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=n,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};du.prototype.isVector3=!0;var w=du,vc=new w,xd=new Ht,pu=class pu{constructor(e,t,i,n,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,n,s,a,o,l,c)}set(e,t,i,n,s,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=n,h[2]=o,h[3]=t,h[4]=s,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],m=i[2],p=i[5],d=i[8],_=n[0],g=n[3],f=n[6],v=n[1],y=n[4],E=n[7],T=n[2],M=n[5],A=n[8];return s[0]=a*_+o*v+l*T,s[3]=a*g+o*y+l*M,s[6]=a*f+o*E+l*A,s[1]=c*_+h*v+u*T,s[4]=c*g+h*y+u*M,s[7]=c*f+h*E+u*A,s[2]=m*_+p*v+d*T,s[5]=m*g+p*y+d*M,s[8]=m*f+p*E+d*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*s*h+i*o*l+n*s*c-n*a*l}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,m=o*l-h*s,p=c*s-a*l,d=t*u+i*m+n*p;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/d;return e[0]=u*_,e[1]=(n*c-h*i)*_,e[2]=(o*i-n*a)*_,e[3]=m*_,e[4]=(h*t-n*l)*_,e[5]=(n*s-o*t)*_,e[6]=p*_,e[7]=(i*l-c*t)*_,e[8]=(a*t-i*s)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,n,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-n*c,n*l,-n*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Fs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(xc.makeScale(e,t)),this}rotate(e){return Fs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(xc.makeRotation(-e)),this}translate(e,t){return Fs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(xc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<9;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};pu.prototype.isMatrix3=!0;var Fe=pu,xc=new Fe,yd=new Fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Sd=new Fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Gf(){let r={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(n,s,a){return this.enabled!==!1&&s!==a&&s&&a&&(this.spaces[s].transfer==="srgb"&&(n.r=Ji(n.r),n.g=Ji(n.g),n.b=Ji(n.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[s].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer==="srgb"&&(n.r=Fr(n.r),n.g=Fr(n.g),n.b=Fr(n.b))),n},workingToColorSpace:function(n,s){return this.convert(n,this.workingColorSpace,s)},colorSpaceToWorking:function(n,s){return this.convert(n,s,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===""?"linear":this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,s=this.workingColorSpace){return n.fromArray(this.spaces[s].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,s,a){return n.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return r.define({[yl]:{primaries:e,whitePoint:i,transfer:"linear",toXYZ:yd,fromXYZ:Sd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},[eu]:{primaries:e,whitePoint:i,transfer:"srgb",toXYZ:yd,fromXYZ:Sd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),r}var Ze=Gf();function Ji(r){return r<.04045?.0773993808*r:Math.pow(.9478672986*r+.0521327014,2.4)}function Fr(r){return r<.0031308?12.92*r:1.055*Math.pow(r,.41666)-.055}var Sr,So=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Sr===void 0&&(Sr=ks("canvas")),Sr.width=e.width,Sr.height=e.height;let n=Sr.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),i=Sr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ks("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let n=i.getImageData(0,0,e.width,e.height),s=n.data;for(let a=0;a<s.length;a++)s[a]=255*Ji(s[a]/255);return i.putImageData(n,0,0),t}if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(255*Ji(t[i]/255)):t[i]=Ji(t[i]);return{data:t,width:e.width,height:e.height}}return Ie("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Vf=0,zr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Vf++}),this.uuid=Pn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?s.push(yc(n[a].image)):s.push(yc(n[a]))}else s=yc(n);i.url=s}return t||(e.images[this.uuid]=i),i}};function yc(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?So.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(Ie("Texture: Unable to serialize Texture."),{})}var Hf=0,Sc=new w,kt=class r extends Pi{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,i=1001,n=1001,s=1006,a=1008,o=1023,l=1009,c=r.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Hf++}),this.uuid=Pn(),this.name="",this.source=new zr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ie(0,0),this.repeat=new ie(1,1),this.center=new ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Fe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Sc).x}get height(){return this.source.getSize(Sc).y}get depth(){return this.source.getSize(Sc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Ie(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let n=this[t];n!==void 0?n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[t]=i:Ie(`Texture.setValues(): property '${t}' does not exist.`)}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1e3:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case 1e3:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};kt.DEFAULT_IMAGE=null,kt.DEFAULT_MAPPING=300,kt.DEFAULT_ANISOTROPY=1;var mu=class mu{constructor(e=0,t=0,i=0,n=1){this.x=e,this.y=t,this.z=i,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,n){return this.x=e,this.y=t,this.z=i,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*n+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*n+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*n+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*n+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,n,s,l=e.elements,c=l[0],h=l[4],u=l[8],m=l[1],p=l[5],d=l[9],_=l[2],g=l[6],f=l[10];if(Math.abs(h-m)<.01&&Math.abs(u-_)<.01&&Math.abs(d-g)<.01){if(Math.abs(h+m)<.1&&Math.abs(u+_)<.1&&Math.abs(d+g)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,E=(p+1)/2,T=(f+1)/2,M=(h+m)/4,A=(u+_)/4,N=(d+g)/4;return y>E&&y>T?y<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(y),n=M/i,s=A/i):E>T?E<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(E),i=M/n,s=N/n):T<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(T),i=A/s,n=N/s),this.set(i,n,s,t),this}let v=Math.sqrt((g-d)*(g-d)+(u-_)*(u-_)+(m-h)*(m-h));return Math.abs(v)<.001&&(v=1),this.x=(g-d)/v,this.y=(u-_)/v,this.z=(m-h)/v,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this.w=je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this.w=je(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};mu.prototype.isVector4=!0;var nt=mu,Mo=class extends Pi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new nt(0,0,e,t),this.scissorTest=!1,this.viewport=new nt(0,0,e,t),this.textures=[];let n=i.count;for(let s=0;s<n;s++)this.textures[s]=new kt({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let n=0,s=this.textures.length;n<s;n++)this.textures[n].image.width=e,this.textures[n].image.height=t,this.textures[n].image.depth=i,this.textures[n].isData3DTexture!==!0&&(this.textures[n].isArrayTexture=this.textures[n].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new zr(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qt=class extends Mo{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Vs=class extends kt{constructor(e=null,t=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var bo=class extends kt{constructor(e=null,t=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ll=class ll{constructor(e,t,i,n,s,a,o,l,c,h,u,m,p,d,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,n,s,a,o,l,c,h,u,m,p,d,_,g)}set(e,t,i,n,s,a,o,l,c,h,u,m,p,d,_,g){let f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=n,f[1]=s,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=m,f[3]=p,f[7]=d,f[11]=_,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ll().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,n=1/Mr.setFromMatrixColumn(e,0).length(),s=1/Mr.setFromMatrixColumn(e,1).length(),a=1/Mr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*n,t[1]=i[1]*n,t[2]=i[2]*n,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,n=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let m=a*h,p=a*u,d=o*h,_=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+d*c,t[5]=m-_*c,t[9]=-o*l,t[2]=_-m*c,t[6]=d+p*c,t[10]=a*l}else if(e.order==="YXZ"){let m=l*h,p=l*u,d=c*h,_=c*u;t[0]=m+_*o,t[4]=d*o-p,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=p*o-d,t[6]=_+m*o,t[10]=a*l}else if(e.order==="ZXY"){let m=l*h,p=l*u,d=c*h,_=c*u;t[0]=m-_*o,t[4]=-a*u,t[8]=d+p*o,t[1]=p+d*o,t[5]=a*h,t[9]=_-m*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let m=a*h,p=a*u,d=o*h,_=o*u;t[0]=l*h,t[4]=d*c-p,t[8]=m*c+_,t[1]=l*u,t[5]=_*c+m,t[9]=p*c-d,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let m=a*l,p=a*c,d=o*l,_=o*c;t[0]=l*h,t[4]=_-m*u,t[8]=d*u+p,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*u+d,t[10]=m-_*u}else if(e.order==="XZY"){let m=a*l,p=a*c,d=o*l,_=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=m*u+_,t[5]=a*h,t[9]=p*u-d,t[2]=d*u-p,t[6]=o*h,t[10]=_*u+m}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Wf,e,Xf)}lookAt(e,t,i){let n=this.elements;return $t.subVectors(e,t),$t.lengthSq()===0&&($t.z=1),$t.normalize(),gn.crossVectors(i,$t),gn.lengthSq()===0&&(Math.abs(i.z)===1?$t.x+=1e-4:$t.z+=1e-4,$t.normalize(),gn.crossVectors(i,$t)),gn.normalize(),za.crossVectors($t,gn),n[0]=gn.x,n[4]=za.x,n[8]=$t.x,n[1]=gn.y,n[5]=za.y,n[9]=$t.y,n[2]=gn.z,n[6]=za.z,n[10]=$t.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],m=i[9],p=i[13],d=i[2],_=i[6],g=i[10],f=i[14],v=i[3],y=i[7],E=i[11],T=i[15],M=n[0],A=n[4],N=n[8],D=n[12],P=n[1],W=n[5],L=n[9],k=n[13],q=n[2],Q=n[6],j=n[10],B=n[14],V=n[3],ne=n[7],_e=n[11],Te=n[15];return s[0]=a*M+o*P+l*q+c*V,s[4]=a*A+o*W+l*Q+c*ne,s[8]=a*N+o*L+l*j+c*_e,s[12]=a*D+o*k+l*B+c*Te,s[1]=h*M+u*P+m*q+p*V,s[5]=h*A+u*W+m*Q+p*ne,s[9]=h*N+u*L+m*j+p*_e,s[13]=h*D+u*k+m*B+p*Te,s[2]=d*M+_*P+g*q+f*V,s[6]=d*A+_*W+g*Q+f*ne,s[10]=d*N+_*L+g*j+f*_e,s[14]=d*D+_*k+g*B+f*Te,s[3]=v*M+y*P+E*q+T*V,s[7]=v*A+y*W+E*Q+T*ne,s[11]=v*N+y*L+E*j+T*_e,s[15]=v*D+y*k+E*B+T*Te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],n=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],m=e[10],p=e[14],d=e[3],_=e[7],g=e[11],f=e[15],v=l*p-c*m,y=o*p-c*u,E=o*m-l*u,T=a*p-c*h,M=a*m-l*h,A=a*u-o*h;return t*(_*v-g*y+f*E)-i*(d*v-g*T+f*M)+n*(d*y-_*T+f*A)-s*(d*E-_*M+g*A)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],n=e[8],s=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-i*(s*h-o*l)+n*(s*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let n=this.elements;return e.isVector3?(n[12]=e.x,n[13]=e.y,n[14]=e.z):(n[12]=e,n[13]=t,n[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],m=e[10],p=e[11],d=e[12],_=e[13],g=e[14],f=e[15],v=t*o-i*a,y=t*l-n*a,E=t*c-s*a,T=i*l-n*o,M=i*c-s*o,A=n*c-s*l,N=h*_-u*d,D=h*g-m*d,P=h*f-p*d,W=u*g-m*_,L=u*f-p*_,k=m*f-p*g,q=v*k-y*L+E*W+T*P-M*D+A*N;if(q===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Q=1/q;return e[0]=(o*k-l*L+c*W)*Q,e[1]=(n*L-i*k-s*W)*Q,e[2]=(_*A-g*M+f*T)*Q,e[3]=(m*M-u*A-p*T)*Q,e[4]=(l*P-a*k-c*D)*Q,e[5]=(t*k-n*P+s*D)*Q,e[6]=(g*E-d*A-f*y)*Q,e[7]=(h*A-m*E+p*y)*Q,e[8]=(a*L-o*P+c*N)*Q,e[9]=(i*P-t*L-s*N)*Q,e[10]=(d*M-_*E+f*v)*Q,e[11]=(u*E-h*M-p*v)*Q,e[12]=(o*D-a*W-l*N)*Q,e[13]=(t*W-i*D+n*N)*Q,e[14]=(_*y-d*T-g*v)*Q,e[15]=(h*T-u*y+m*v)*Q,this}scale(e){let t=this.elements,i=e.x,n=e.y,s=e.z;return t[0]*=i,t[4]*=n,t[8]*=s,t[1]*=i,t[5]*=n,t[9]*=s,t[2]*=i,t[6]*=n,t[10]*=s,t[3]*=i,t[7]*=n,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],n=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,n))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),n=Math.sin(t),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,h=s*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*a,0,c*l-n*o,h*l+n*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,n,s,a){return this.set(1,i,s,0,e,1,a,0,t,n,1,0,0,0,0,1),this}compose(e,t,i){let n=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,h=a+a,u=o+o,m=s*c,p=s*h,d=s*u,_=a*h,g=a*u,f=o*u,v=l*c,y=l*h,E=l*u,T=i.x,M=i.y,A=i.z;return n[0]=(1-(_+f))*T,n[1]=(p+E)*T,n[2]=(d-y)*T,n[3]=0,n[4]=(p-E)*M,n[5]=(1-(m+f))*M,n[6]=(g+v)*M,n[7]=0,n[8]=(d+y)*A,n[9]=(g-v)*A,n[10]=(1-(m+_))*A,n[11]=0,n[12]=e.x,n[13]=e.y,n[14]=e.z,n[15]=1,this}decompose(e,t,i){let n=this.elements;e.x=n[12],e.y=n[13],e.z=n[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let a=Mr.set(n[0],n[1],n[2]).length(),o=Mr.set(n[4],n[5],n[6]).length(),l=Mr.set(n[8],n[9],n[10]).length();s<0&&(a=-a),gi.copy(this);let c=1/a,h=1/o,u=1/l;return gi.elements[0]*=c,gi.elements[1]*=c,gi.elements[2]*=c,gi.elements[4]*=h,gi.elements[5]*=h,gi.elements[6]*=h,gi.elements[8]*=u,gi.elements[9]*=u,gi.elements[10]*=u,t.setFromRotationMatrix(gi),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,n,s,a,o=2e3,l=!1){let c=this.elements,h=2*s/(t-e),u=2*s/(i-n),m=(t+e)/(t-e),p=(i+n)/(i-n),d,_;if(l)d=s/(a-s),_=a*s/(a-s);else if(o===2e3)d=-(a+s)/(a-s),_=-2*a*s/(a-s);else{if(o!==2001)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);d=-a/(a-s),_=-a*s/(a-s)}return c[0]=h,c[4]=0,c[8]=m,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,n,s,a,o=2e3,l=!1){let c=this.elements,h=2/(t-e),u=2/(i-n),m=-(t+e)/(t-e),p=-(i+n)/(i-n),d,_;if(l)d=1/(a-s),_=a/(a-s);else if(o===2e3)d=-2/(a-s),_=-(a+s)/(a-s);else{if(o!==2001)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);d=-1/(a-s),_=-s/(a-s)}return c[0]=h,c[4]=0,c[8]=0,c[12]=m,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=d,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<16;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};ll.prototype.isMatrix4=!0;var ze=ll,Mr=new w,gi=new ze,Wf=new w(0,0,0),Xf=new w(1,1,1),gn=new w,za=new w,$t=new w,Md=new ze,bd=new Ht,Ki=class r{constructor(e=0,t=0,i=0,n=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,n=this._order){return this._x=e,this._y=t,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let n=e.elements,s=n[0],a=n[4],o=n[8],l=n[1],c=n[5],h=n[9],u=n[2],m=n[6],p=n[10];switch(t){case"XYZ":this._y=Math.asin(je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(m,c),this._z=0);break;case"YXZ":this._x=Math.asin(-je(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(je(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-je(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(m,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(m,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Ie("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Md.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Md,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return bd.setFromEuler(this),this.setFromQuaternion(bd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ki.DEFAULT_ORDER="XYZ";var kr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},jf=0,Td=new w,br=new Ht,Xi=new ze,ka=new w,ws=new w,qf=new w,Yf=new Ht,Ed=new w(1,0,0),wd=new w(0,1,0),Ad=new w(0,0,1),Rd={type:"added"},$f={type:"removed"},Tr={type:"childadded",child:null},Mc={type:"childremoved",child:null},At=class r extends Pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:jf++}),this.uuid=Pn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new w,t=new Ki,i=new Ht,n=new w(1,1,1);t._onChange(function(){i.setFromEuler(t,!1)}),i._onChange(function(){t.setFromQuaternion(i,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new ze},normalMatrix:{value:new Fe}}),this.matrix=new ze,this.matrixWorld=new ze,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new kr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return br.setFromAxisAngle(e,t),this.quaternion.multiply(br),this}rotateOnWorldAxis(e,t){return br.setFromAxisAngle(e,t),this.quaternion.premultiply(br),this}rotateX(e){return this.rotateOnAxis(Ed,e)}rotateY(e){return this.rotateOnAxis(wd,e)}rotateZ(e){return this.rotateOnAxis(Ad,e)}translateOnAxis(e,t){return Td.copy(e).applyQuaternion(this.quaternion),this.position.add(Td.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ed,e)}translateY(e){return this.translateOnAxis(wd,e)}translateZ(e){return this.translateOnAxis(Ad,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Xi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ka.copy(e):ka.set(e,t,i);let n=this.parent;this.updateWorldMatrix(!0,!1),ws.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xi.lookAt(ws,ka,this.up):Xi.lookAt(ka,ws,this.up),this.quaternion.setFromRotationMatrix(Xi),n&&(Xi.extractRotation(n.matrixWorld),br.setFromRotationMatrix(Xi),this.quaternion.premultiply(br.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Le("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Rd),Tr.child=e,this.dispatchEvent(Tr),Tr.child=null):Le("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent($f),Mc.child=e,this.dispatchEvent(Mc),Mc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Xi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Xi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Xi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Rd),Tr.child=e,this.dispatchEvent(Tr),Tr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,n=this.children.length;i<n;i++){let s=this.children[i].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let n=this.children;for(let s=0,a=n.length;s<a;s++)n[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ws,e,qf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ws,Yf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,n=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*n,s[13]+=i-s[1]*t-s[5]*i-s[9]*n,s[14]+=n-s[2]*t-s[6]*i-s[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(e),n.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON())),this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));n.material=o}else n.material=s(e.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),m=a(e.skeletons),p=a(e.animations),d=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),m.length>0&&(i.skeletons=m),p.length>0&&(i.animations=p),d.length>0&&(i.nodes=d)}return i.object=n,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let n=e.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};At.DEFAULT_UP=new w(0,1,0),At.DEFAULT_MATRIX_AUTO_UPDATE=!0,At.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Zi=class extends At{constructor(){super(),this.isGroup=!0,this.type="Group"}},Zf={type:"move"},Gr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Zi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Zi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new w,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new w),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Zi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new w,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new w,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let n=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let g=t.getJointPose(_,i),f=this._getHandJoint(c,_);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],m=h.position.distanceTo(u.position),p=.02,d=.005;c.inputState.pinching&&m>p+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&m<=p-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(n=t.getPose(e.targetRaySpace,i),n===null&&s!==null&&(n=s),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Zf)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Zi;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},em={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_n={h:0,s:0,l:0},Ga={h:0,s:0,l:0};function bc(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+6*(e-r)*t:t<.5?e:t<2/3?r+6*(e-r)*(2/3-t):r}var Ce=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t="srgb"){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,Ze.colorSpaceToWorking(this,t),this}setRGB(e,t,i,n=Ze.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ze.colorSpaceToWorking(this,n),this}setHSL(e,t,i,n=Ze.workingColorSpace){if(e=kf(e,1),t=je(t,0,1),i=je(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=bc(a,s,e+1/3),this.g=bc(a,s,e),this.b=bc(a,s,e-1/3)}return Ze.colorSpaceToWorking(this,n),this}setStyle(e,t="srgb"){function i(s){s!==void 0&&parseFloat(s)<1&&Ie("Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Ie("Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=n[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);Ie("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t="srgb"){let i=em[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ie("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ji(e.r),this.g=Ji(e.g),this.b=Ji(e.b),this}copyLinearToSRGB(e){return this.r=Fr(e.r),this.g=Fr(e.g),this.b=Fr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e="srgb"){return Ze.workingToColorSpace(Ut.copy(this),e),65536*Math.round(je(255*Ut.r,0,255))+256*Math.round(je(255*Ut.g,0,255))+Math.round(je(255*Ut.b,0,255))}getHexString(e="srgb"){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ze.workingColorSpace){Ze.workingToColorSpace(Ut.copy(this),t);let i=Ut.r,n=Ut.g,s=Ut.b,a=Math.max(i,n,s),o=Math.min(i,n,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(n-s)/u+(n<s?6:0);break;case n:l=(s-i)/u+2;break;case s:l=(i-n)/u+4}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Ze.workingColorSpace){return Ze.workingToColorSpace(Ut.copy(this),t),e.r=Ut.r,e.g=Ut.g,e.b=Ut.b,e}getStyle(e="srgb"){Ze.workingToColorSpace(Ut.copy(this),e);let t=Ut.r,i=Ut.g,n=Ut.b;return e!=="srgb"?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*i)},${Math.round(255*n)})`}offsetHSL(e,t,i){return this.getHSL(_n),this.setHSL(_n.h+e,_n.s+t,_n.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(_n),e.getHSL(Ga);let i=_c(_n.h,Ga.h,t),n=_c(_n.s,Ga.s,t),s=_c(_n.l,Ga.l,t);return this.setHSL(i,n,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,n=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*n,this.g=s[1]*t+s[4]*i+s[7]*n,this.b=s[2]*t+s[5]*i+s[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ut=new Ce;Ce.NAMES=em;var Hs=class extends At{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ki,this.environmentIntensity=1,this.environmentRotation=new Ki,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},_i=new w,ji=new w,Tc=new w,qi=new w,Er=new w,wr=new w,Cd=new w,Ec=new w,wc=new w,Ac=new w,Rc=new nt,Cc=new nt,Ic=new nt,Ci=class r{constructor(e=new w,t=new w,i=new w){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,n){n.subVectors(i,t),_i.subVectors(e,t),n.cross(_i);let s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(e,t,i,n,s){_i.subVectors(n,t),ji.subVectors(i,t),Tc.subVectors(e,t);let a=_i.dot(_i),o=_i.dot(ji),l=_i.dot(Tc),c=ji.dot(ji),h=ji.dot(Tc),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;let m=1/u,p=(c*l-o*h)*m,d=(a*h-o*l)*m;return s.set(1-p-d,d,p)}static containsPoint(e,t,i,n){return this.getBarycoord(e,t,i,n,qi)!==null&&qi.x>=0&&qi.y>=0&&qi.x+qi.y<=1}static getInterpolation(e,t,i,n,s,a,o,l){return this.getBarycoord(e,t,i,n,qi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,qi.x),l.addScaledVector(a,qi.y),l.addScaledVector(o,qi.z),l)}static getInterpolatedAttribute(e,t,i,n,s,a){return Rc.setScalar(0),Cc.setScalar(0),Ic.setScalar(0),Rc.fromBufferAttribute(e,t),Cc.fromBufferAttribute(e,i),Ic.fromBufferAttribute(e,n),a.setScalar(0),a.addScaledVector(Rc,s.x),a.addScaledVector(Cc,s.y),a.addScaledVector(Ic,s.z),a}static isFrontFacing(e,t,i,n){return _i.subVectors(i,t),ji.subVectors(e,t),_i.cross(ji).dot(n)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,n){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,t,i,n){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _i.subVectors(this.c,this.b),ji.subVectors(this.a,this.b),.5*_i.cross(ji).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,n,s){return r.getInterpolation(e,this.a,this.b,this.c,t,i,n,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,n=this.b,s=this.c,a,o;Er.subVectors(n,i),wr.subVectors(s,i),Ec.subVectors(e,i);let l=Er.dot(Ec),c=wr.dot(Ec);if(l<=0&&c<=0)return t.copy(i);wc.subVectors(e,n);let h=Er.dot(wc),u=wr.dot(wc);if(h>=0&&u<=h)return t.copy(n);let m=l*u-h*c;if(m<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(i).addScaledVector(Er,a);Ac.subVectors(e,s);let p=Er.dot(Ac),d=wr.dot(Ac);if(d>=0&&p<=d)return t.copy(s);let _=p*c-l*d;if(_<=0&&c>=0&&d<=0)return o=c/(c-d),t.copy(i).addScaledVector(wr,o);let g=h*d-p*u;if(g<=0&&u-h>=0&&p-d>=0)return Cd.subVectors(s,n),o=(u-h)/(u-h+(p-d)),t.copy(n).addScaledVector(Cd,o);let f=1/(g+_+m);return a=_*f,o=m*f,t.copy(i).addScaledVector(Er,a).addScaledVector(wr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},li=class{constructor(e=new w(1/0,1/0,1/0),t=new w(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(vi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(vi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=vi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,vi):vi.fromBufferAttribute(s,a),vi.applyMatrix4(e.matrixWorld),this.expandByPoint(vi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Va.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Va.copy(i.boundingBox)),Va.applyMatrix4(e.matrixWorld),this.union(Va)}let n=e.children;for(let s=0,a=n.length;s<a;s++)this.expandByObject(n[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,vi),vi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(As),Ha.subVectors(this.max,As),Ar.subVectors(e.a,As),Rr.subVectors(e.b,As),Cr.subVectors(e.c,As),vn.subVectors(Rr,Ar),xn.subVectors(Cr,Rr),Gn.subVectors(Ar,Cr);let t=[0,-vn.z,vn.y,0,-xn.z,xn.y,0,-Gn.z,Gn.y,vn.z,0,-vn.x,xn.z,0,-xn.x,Gn.z,0,-Gn.x,-vn.y,vn.x,0,-xn.y,xn.x,0,-Gn.y,Gn.x,0];return!!Pc(t,Ar,Rr,Cr,Ha)&&(t=[1,0,0,0,1,0,0,0,1],!!Pc(t,Ar,Rr,Cr,Ha)&&(Wa.crossVectors(vn,xn),t=[Wa.x,Wa.y,Wa.z],Pc(t,Ar,Rr,Cr,Ha)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,vi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(vi).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Yi)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Yi=[new w,new w,new w,new w,new w,new w,new w,new w],vi=new w,Va=new li,Ar=new w,Rr=new w,Cr=new w,vn=new w,xn=new w,Gn=new w,As=new w,Ha=new w,Wa=new w,Vn=new w;function Pc(r,e,t,i,n){for(let s=0,a=r.length-3;s<=a;s+=3){Vn.fromArray(r,s);let o=n.x*Math.abs(Vn.x)+n.y*Math.abs(Vn.y)+n.z*Math.abs(Vn.z),l=e.dot(Vn),c=t.dot(Vn),h=i.dot(Vn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var B1=Jf();function Jf(){let r=new ArrayBuffer(4),e=new Float32Array(r),t=new Uint32Array(r),i=new Uint32Array(512),n=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[256|l]=32768,n[l]=24,n[256|l]=24):c<-14?(i[l]=1024>>-c-14,i[256|l]=1024>>-c-14|32768,n[l]=-c-1,n[256|l]=-c-1):c<=15?(i[l]=c+15<<10,i[256|l]=c+15<<10|32768,n[l]=13,n[256|l]=13):c<128?(i[l]=31744,i[256|l]=64512,n[l]=24,n[256|l]=24):(i[l]=31744,i[256|l]=64512,n[l]=13,n[256|l]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(8388608&c);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:n,mantissaTable:s,exponentTable:a,offsetTable:o}}var St=new w,Xa=new ie,Kf=0,Rt=class extends Pi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Kf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=e!==void 0?Sl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[e+n]=t.array[i+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Xa.fromBufferAttribute(this,t),Xa.applyMatrix3(e),this.setXY(t,Xa.x,Xa.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)St.fromBufferAttribute(this,t),St.applyMatrix3(e),this.setXYZ(t,St.x,St.y,St.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)St.fromBufferAttribute(this,t),St.applyMatrix4(e),this.setXYZ(t,St.x,St.y,St.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)St.fromBufferAttribute(this,t),St.applyNormalMatrix(e),this.setXYZ(t,St.x,St.y,St.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)St.fromBufferAttribute(this,t),St.transformDirection(e),this.setXYZ(t,St.x,St.y,St.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this}setXYZW(e,t,i,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Kp(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Qp(e,this.array)}};var Ws=class extends Rt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Xs=class extends Rt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Ne=class extends Rt{constructor(e,t,i){super(new Float32Array(e),t,i)}},Qf=new li,Rs=new w,Lc=new w,ci=class{constructor(e=new w,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Qf.setFromPoints(e).getCenter(i);let n=0;for(let s=0,a=e.length;s<a;s++)n=Math.max(n,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Rs.subVectors(e,this.center);let t=Rs.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),n=.5*(i-this.radius);this.center.addScaledVector(Rs,n/i),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Lc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Rs.copy(e.center).add(Lc)),this.expandByPoint(Rs.copy(e.center).sub(Lc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},eg=0,oi=new ze,Nc=new At,Ir=new w,Zt=new li,Cs=new li,wt=new w,et=class r extends Pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:eg++}),this.uuid=Pn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Bf(e)?Xs:Ws)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Fe().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return oi.makeRotationFromQuaternion(e),this.applyMatrix4(oi),this}rotateX(e){return oi.makeRotationX(e),this.applyMatrix4(oi),this}rotateY(e){return oi.makeRotationY(e),this.applyMatrix4(oi),this}rotateZ(e){return oi.makeRotationZ(e),this.applyMatrix4(oi),this}translate(e,t,i){return oi.makeTranslation(e,t,i),this.applyMatrix4(oi),this}scale(e,t,i){return oi.makeScale(e,t,i),this.applyMatrix4(oi),this}lookAt(e){return Nc.lookAt(e),Nc.updateMatrix(),this.applyMatrix4(Nc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ir).negate(),this.translate(Ir.x,Ir.y,Ir.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let n=0,s=e.length;n<s;n++){let a=e[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ne(i,3))}else{let i=Math.min(e.length,t.count);for(let n=0;n<i;n++){let s=e[n];t.setXYZ(n,s.x,s.y,s.z||0)}e.length>t.count&&Ie("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new li);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return Le("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new w(-1/0,-1/0,-1/0),new w(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,n=t.length;i<n;i++){let s=t[i];Zt.setFromBufferAttribute(s),this.morphTargetsRelative?(wt.addVectors(this.boundingBox.min,Zt.min),this.boundingBox.expandByPoint(wt),wt.addVectors(this.boundingBox.max,Zt.max),this.boundingBox.expandByPoint(wt)):(this.boundingBox.expandByPoint(Zt.min),this.boundingBox.expandByPoint(Zt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Le('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ci);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return Le("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new w,1/0);if(e){let i=this.boundingSphere.center;if(Zt.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Cs.setFromBufferAttribute(o),this.morphTargetsRelative?(wt.addVectors(Zt.min,Cs.min),Zt.expandByPoint(wt),wt.addVectors(Zt.max,Cs.max),Zt.expandByPoint(wt)):(Zt.expandByPoint(Cs.min),Zt.expandByPoint(Cs.max))}Zt.getCenter(i);let n=0;for(let s=0,a=e.count;s<a;s++)wt.fromBufferAttribute(e,s),n=Math.max(n,i.distanceToSquared(wt));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)wt.fromBufferAttribute(o,c),l&&(Ir.fromBufferAttribute(e,c),wt.add(Ir)),n=Math.max(n,i.distanceToSquared(wt))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Le('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void Le("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let i=t.position,n=t.normal,s=t.uv,a=this.getAttribute("tangent");a!==void 0&&a.count===i.count||(a=new Rt(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let D=0;D<i.count;D++)o[D]=new w,l[D]=new w;let h=new w,u=new w,m=new w,p=new ie,d=new ie,_=new ie,g=new w,f=new w;function v(D,P,W){c[D]=c[P]=c[W]=1,h.fromBufferAttribute(i,D),u.fromBufferAttribute(i,P),m.fromBufferAttribute(i,W),p.fromBufferAttribute(s,D),d.fromBufferAttribute(s,P),_.fromBufferAttribute(s,W),u.sub(h),m.sub(h),d.sub(p),_.sub(p);let L=1/(d.x*_.y-_.x*d.y);isFinite(L)&&(g.copy(u).multiplyScalar(_.y).addScaledVector(m,-d.y).multiplyScalar(L),f.copy(m).multiplyScalar(d.x).addScaledVector(u,-_.x).multiplyScalar(L),o[D].add(g),o[P].add(g),o[W].add(g),l[D].add(f),l[P].add(f),l[W].add(f))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let D=0,P=y.length;D<P;++D){let W=y[D],L=W.start;for(let k=L,q=L+W.count;k<q;k+=3)v(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let E=new w,T=new w,M=new w,A=new w;function N(D){M.fromBufferAttribute(n,D),A.copy(M);let P=o[D];E.copy(P),E.sub(M.multiplyScalar(M.dot(P))).normalize(),T.crossVectors(A,P);let W=T.dot(l[D])<0?-1:1;a.setXYZW(D,E.x,E.y,E.z,W)}for(let D=0,P=i.count;D<P;++D)c[D]&&N(D);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Rt(new Float32Array(3*t.count),3),this.setAttribute("normal",i);else for(let m=0,p=i.count;m<p;m++)i.setXYZ(m,0,0,0);let n=new w,s=new w,a=new w,o=new w,l=new w,c=new w,h=new w,u=new w;if(e)for(let m=0,p=e.count;m<p;m+=3){let d=e.getX(m+0),_=e.getX(m+1),g=e.getX(m+2);n.fromBufferAttribute(t,d),s.fromBufferAttribute(t,_),a.fromBufferAttribute(t,g),h.subVectors(a,s),u.subVectors(n,s),h.cross(u),o.fromBufferAttribute(i,d),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,g),o.add(h),l.add(h),c.add(h),i.setXYZ(d,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let m=0,p=t.count;m<p;m+=3)n.fromBufferAttribute(t,m+0),s.fromBufferAttribute(t,m+1),a.fromBufferAttribute(t,m+2),h.subVectors(a,s),u.subVectors(n,s),h.cross(u),i.setXYZ(m+0,h.x,h.y,h.z),i.setXYZ(m+1,h.x,h.y,h.z),i.setXYZ(m+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)wt.fromBufferAttribute(e,t),wt.normalize(),e.setXYZ(t,wt.x,wt.y,wt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,m=new c.constructor(l.length*h),p=0,d=0;for(let _=0,g=l.length;_<g;_++){p=o.isInterleavedBufferAttribute?l[_]*o.data.stride+o.offset:l[_]*h;for(let f=0;f<h;f++)m[d++]=c[p++]}return new Rt(m,h,u)}if(this.index===null)return Ie("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,i=this.index.array,n=this.attributes;for(let o in n){let l=e(n[o],i);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,u=c.length;h<u;h++){let m=e(c[h],i);l.push(m)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let n={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,m=c.length;u<m;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(n[l]=h,s=!0)}s&&(e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let n=e.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],u=s[c];for(let m=0,p=u.length;m<p;m++)h.push(u[m].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},To=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=Pn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let n=0,s=this.stride;n<s;n++)this.array[e+n]=t.array[i+n];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Id(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),n=new this.constructor(i,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Id(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Id(r){return r.buffer._uuid===void 0&&(r.buffer._uuid=Pn()),r.byteOffset===0&&r.byteLength===r.buffer.byteLength?r.buffer._uuid:r.buffer._uuid+":"+r.byteOffset+":"+r.byteLength}var zt=new w,js=class r{constructor(e,t,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=n,this._normalizationScale=e!==void 0?Sl(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix4(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)zt.fromBufferAttribute(this,t),zt.applyNormalMatrix(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)zt.fromBufferAttribute(this,t),zt.transformDirection(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=n,this}setXYZW(e,t,i,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=n,this.data.array[e+3]=s,this}clone(e){if(e===void 0){Gs("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[n+s])}return new Rt(new this.array.constructor(t),this.itemSize,this.normalized)}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new r(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Gs("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[n+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Kp(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Qp(e,this.data.array)}},Dc=new w,tg=new w,ig=new Fe,xi=class{constructor(e=new w(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,n){return this.normal.set(e,t,i),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let n=Dc.subVectors(i,t).cross(tg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let n=e.delta(Dc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(n,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||ig.getNormalMatrix(e),n=this.coplanarPoint(Dc).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Pr,ng=0,yi=class extends Pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ng++}),this.uuid=Pn(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ce(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Ie(`Material: parameter '${t}' has value of undefined.`);continue}let n=this[t];n!==void 0?n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[t]=i:Ie(`Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};function n(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData),t){let s=n(e.textures),a=n(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ce().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new xi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ie().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ie().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let n=t.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Vr=class extends yi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ce(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Is=new w,Lr=new w,Nr=new w,Dr=new ie,Ps=new ie,tm=new ze,ja=new w,Ls=new w,qa=new w,Pd=new ie,Uc=new ie,Ld=new ie,qs=class extends At{constructor(e=new Vr){if(super(),this.isSprite=!0,this.type="Sprite",Pr===void 0){Pr=new et;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new To(t,5);Pr.setIndex([0,1,2,0,2,3]),Pr.setAttribute("position",new js(i,3,0,!1)),Pr.setAttribute("uv",new js(i,2,3,!1))}this.geometry=Pr,this.material=e,this.center=new ie(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Le('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Lr.setFromMatrixScale(this.matrixWorld),tm.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Nr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Lr.multiplyScalar(-Nr.z);let i=this.material.rotation,n,s;i!==0&&(s=Math.cos(i),n=Math.sin(i));let a=this.center;Ya(ja.set(-.5,-.5,0),Nr,a,Lr,n,s),Ya(Ls.set(.5,-.5,0),Nr,a,Lr,n,s),Ya(qa.set(.5,.5,0),Nr,a,Lr,n,s),Pd.set(0,0),Uc.set(1,0),Ld.set(1,1);let o=e.ray.intersectTriangle(ja,Ls,qa,!1,Is);if(o===null&&(Ya(Ls.set(-.5,.5,0),Nr,a,Lr,n,s),Uc.set(0,1),o=e.ray.intersectTriangle(ja,qa,Ls,!1,Is),o===null))return;let l=e.ray.origin.distanceTo(Is);l<e.near||l>e.far||t.push({distance:l,point:Is.clone(),uv:Ci.getInterpolation(Is,ja,Ls,qa,Pd,Uc,Ld,new ie),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Ya(r,e,t,i,n,s){Dr.subVectors(r,t).addScalar(.5).multiply(i),n!==void 0?(Ps.x=s*Dr.x-n*Dr.y,Ps.y=n*Dr.x+s*Dr.y):Ps.copy(Dr),r.copy(e),r.x+=Ps.x,r.y+=Ps.y,r.applyMatrix4(tm)}var z1=new w,k1=new w;var $i=new w,Oc=new w,$a=new w,Za=new w,bn=class{constructor(e=new w,t=new w(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,$i)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=$i.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):($i.copy(this.origin).addScaledVector(this.direction,t),$i.distanceToSquared(e))}distanceSqToSegment(e,t,i,n){Oc.copy(e).add(t).multiplyScalar(.5),$a.copy(t).sub(e).normalize(),Za.copy(this.origin).sub(Oc);let s=.5*e.distanceTo(t),a=-this.direction.dot($a),o=Za.dot(this.direction),l=-Za.dot($a),c=Za.lengthSq(),h=Math.abs(1-a*a),u,m,p,d;if(h>0)if(u=a*l-o,m=a*o-l,d=s*h,u>=0)if(m>=-d)if(m<=d){let _=1/h;u*=_,m*=_,p=u*(u+a*m+2*o)+m*(a*u+m+2*l)+c}else m=s,u=Math.max(0,-(a*m+o)),p=-u*u+m*(m+2*l)+c;else m=-s,u=Math.max(0,-(a*m+o)),p=-u*u+m*(m+2*l)+c;else m<=-d?(u=Math.max(0,-(-a*s+o)),m=u>0?-s:Math.min(Math.max(-s,-l),s),p=-u*u+m*(m+2*l)+c):m<=d?(u=0,m=Math.min(Math.max(-s,-l),s),p=m*(m+2*l)+c):(u=Math.max(0,-(a*s+o)),m=u>0?s:Math.min(Math.max(-s,-l),s),p=-u*u+m*(m+2*l)+c);else m=a>0?-s:s,u=Math.max(0,-(a*m+o)),p=-u*u+m*(m+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(Oc).addScaledVector($a,m),p}intersectSphere(e,t){if(e.radius<0)return null;$i.subVectors(e.center,this.origin);let i=$i.dot(this.direction),n=$i.dot($i)-i*i,s=e.radius*e.radius;if(n>s)return null;let a=Math.sqrt(s-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return!(e.radius<0)&&this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,n,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,m=this.origin;return c>=0?(i=(e.min.x-m.x)*c,n=(e.max.x-m.x)*c):(i=(e.max.x-m.x)*c,n=(e.min.x-m.x)*c),h>=0?(s=(e.min.y-m.y)*h,a=(e.max.y-m.y)*h):(s=(e.max.y-m.y)*h,a=(e.min.y-m.y)*h),i>a||s>n?null:((s>i||isNaN(i))&&(i=s),(a<n||isNaN(n))&&(n=a),u>=0?(o=(e.min.z-m.z)*u,l=(e.max.z-m.z)*u):(o=(e.max.z-m.z)*u,l=(e.min.z-m.z)*u),i>l||o>n?null:((o>i||i!=i)&&(i=o),(l<n||n!=n)&&(n=l),n<0?null:this.at(i>=0?i:n,t)))}intersectsBox(e){return this.intersectBox(e,$i)!==null}intersectTriangle(e,t,i,n,s){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,m=e.y-a.y,p=e.z-a.z,d=t.x-a.x,_=t.y-a.y,g=t.z-a.z,f=i.x-a.x,v=i.y-a.y,y=i.z-a.z,E=Math.abs(l),T=Math.abs(c),M=Math.abs(h),A,N,D,P,W,L,k,q,Q,j,B,V;if(E>=T&&E>=M?(D=l,L=u,Q=d,V=f,l>=0?(A=c,N=h,P=m,W=p,k=_,q=g,j=v,B=y):(A=h,N=c,P=p,W=m,k=g,q=_,j=y,B=v)):T>=M?(D=c,L=m,Q=_,V=v,c>=0?(A=h,N=l,P=p,W=u,k=g,q=d,j=y,B=f):(A=l,N=h,P=u,W=p,k=d,q=g,j=f,B=y)):(D=h,L=p,Q=g,V=y,h>=0?(A=l,N=c,P=u,W=m,k=d,q=_,j=f,B=v):(A=c,N=l,P=m,W=u,k=_,q=d,j=v,B=f)),D===0)return null;let ne=A/D,_e=N/D,Te=P-ne*L,$=W-_e*L,ae=k-ne*Q,he=q-_e*Q,oe=j-ne*V,Me=B-_e*V,le=oe*he-Me*ae,we=Te*Me-$*oe,Pe=ae*$-he*Te;if(n){if(le<0||we<0||Pe<0)return null}else if((le<0||we<0||Pe<0)&&(le>0||we>0||Pe>0))return null;let De=le+we+Pe;if(De===0)return null;let ee=1/D*(le*L+we*Q+Pe*V);return(De>0?ee<0:ee>0)?null:this.at(ee/De,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Xn=class extends yi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ki,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Nd=new ze,Hn=new bn,Ja=new ci,Dd=new w,Ka=new w,Qa=new w,eo=new w,Fc=new w,to=new w,Ud=new w,io=new w,Pt=class extends At{constructor(e=new et,t=new Xn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,s=i.length;n<s;n++){let a=i[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=n}}}}getVertexPosition(e,t){let i=this.geometry,n=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(n,e);let o=this.morphTargetInfluences;if(s&&o){to.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],u=s[l];h!==0&&(Fc.fromBufferAttribute(u,e),a?to.addScaledVector(Fc,h):to.addScaledVector(Fc.sub(t),h))}t.add(to)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,n=this.material,s=this.matrixWorld;if(n!==void 0){if(i.boundingSphere===null&&i.computeBoundingSphere(),Ja.copy(i.boundingSphere),Ja.applyMatrix4(s),Hn.copy(e.ray).recast(e.near),Ja.containsPoint(Hn.origin)===!1&&(Hn.intersectSphere(Ja,Dd)===null||Hn.origin.distanceToSquared(Dd)>(e.far-e.near)**2))return;Nd.copy(s).invert(),Hn.copy(e.ray).applyMatrix4(Nd),i.boundingBox!==null&&Hn.intersectsBox(i.boundingBox)===!1||this._computeIntersections(e,t,Hn)}}_computeIntersections(e,t,i){let n,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,m=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let d=0,_=m.length;d<_;d++){let g=m[d],f=a[g.materialIndex];for(let v=Math.max(g.start,p.start),y=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));v<y;v+=3)n=no(this,f,e,i,c,h,u,o.getX(v),o.getX(v+1),o.getX(v+2)),n&&(n.faceIndex=Math.floor(v/3),n.face.materialIndex=g.materialIndex,t.push(n))}else for(let d=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);d<_;d+=3)n=no(this,a,e,i,c,h,u,o.getX(d),o.getX(d+1),o.getX(d+2)),n&&(n.faceIndex=Math.floor(d/3),t.push(n));else if(l!==void 0)if(Array.isArray(a))for(let d=0,_=m.length;d<_;d++){let g=m[d],f=a[g.materialIndex];for(let v=Math.max(g.start,p.start),y=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));v<y;v+=3)n=no(this,f,e,i,c,h,u,v,v+1,v+2),n&&(n.faceIndex=Math.floor(v/3),n.face.materialIndex=g.materialIndex,t.push(n))}else for(let d=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);d<_;d+=3)n=no(this,a,e,i,c,h,u,d,d+1,d+2),n&&(n.faceIndex=Math.floor(d/3),t.push(n))}};function rg(r,e,t,i,n,s,a,o){let l;if(l=e.side===1?i.intersectTriangle(a,s,n,!0,o):i.intersectTriangle(n,s,a,e.side===0,o),l===null)return null;io.copy(o),io.applyMatrix4(r.matrixWorld);let c=t.ray.origin.distanceTo(io);return c<t.near||c>t.far?null:{distance:c,point:io.clone(),object:r}}function no(r,e,t,i,n,s,a,o,l,c){r.getVertexPosition(o,Ka),r.getVertexPosition(l,Qa),r.getVertexPosition(c,eo);let h=rg(r,e,t,i,Ka,Qa,eo,Ud);if(h){let u=new w;Ci.getBarycoord(Ud,Ka,Qa,eo,u),n&&(h.uv=Ci.getInterpolatedAttribute(n,o,l,c,u,new ie)),s&&(h.uv1=Ci.getInterpolatedAttribute(s,o,l,c,u,new ie)),a&&(h.normal=Ci.getInterpolatedAttribute(a,o,l,c,u,new w),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let m={a:o,b:l,c,normal:new w,materialIndex:0};Ci.getNormal(Ka,Qa,eo,m.normal),h.face=m,h.barycoord=u}return h}var G1=new nt,V1=new nt,H1=new nt,W1=new nt,X1=new ze,j1=new w,q1=new ci,Y1=new ze,$1=new bn;var Ys=class extends kt{constructor(e=null,t=1,i=1,n,s,a,o,l,c=1003,h=1003,u,m){super(null,a,o,l,c,h,n,s,u,m),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Z1=new ze,J1=new ze;var jn=class extends Rt{constructor(e,t,i,n=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ur=new ze,Od=new ze,ro=[],Fd=new li,sg=new ze,Ns=new Pt,Ds=new ci,Li=class extends Pt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new jn(new Float32Array(16*i),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,sg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new li),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ur),Fd.copy(e.boundingBox).applyMatrix4(Ur),this.boundingBox.union(Fd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ci),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ur),Ds.copy(e.boundingSphere).applyMatrix4(Ur),this.boundingSphere.union(Ds)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let i=t.morphTargetInfluences,n=this.morphTexture.source.data.data,s=e*(i.length+1)+1;for(let a=0;a<i.length;a++)i[a]=n[s+a]}raycast(e,t){let i=this.matrixWorld,n=this.count;if(Ns.geometry=this.geometry,Ns.material=this.material,Ns.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ds.copy(this.boundingSphere),Ds.applyMatrix4(i),e.ray.intersectsSphere(Ds)!==!1))for(let s=0;s<n;s++){this.getMatrixAt(s,Ur),Od.multiplyMatrices(i,Ur),Ns.matrixWorld=Od,Ns.raycast(e,ro);for(let a=0,o=ro.length;a<o;a++){let l=ro[a];l.instanceId=s,l.object=this,t.push(l)}ro.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new jn(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),t.toArray(this.instanceColor.array,3*e),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,16*e),this}setMorphAt(e,t){let i=t.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ys(new Float32Array(n*this.count),n,this.count,1028,1015));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=n*e;return s[l]=o,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Wn=new ci,ag=new ie(.5,.5),so=new w,Qi=class{constructor(e=new xi,t=new xi,i=new xi,n=new xi,s=new xi,a=new xi){this.planes=[e,t,i,n,s,a]}set(e,t,i,n,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(n),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=2e3,i=!1){let n=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],h=s[4],u=s[5],m=s[6],p=s[7],d=s[8],_=s[9],g=s[10],f=s[11],v=s[12],y=s[13],E=s[14],T=s[15];if(n[0].setComponents(c-a,p-h,f-d,T-v).normalize(),n[1].setComponents(c+a,p+h,f+d,T+v).normalize(),n[2].setComponents(c+o,p+u,f+_,T+y).normalize(),n[3].setComponents(c-o,p-u,f-_,T-y).normalize(),i)n[4].setComponents(l,m,g,E).normalize(),n[5].setComponents(c-l,p-m,f-g,T-E).normalize();else if(n[4].setComponents(c-l,p-m,f-g,T-E).normalize(),t===2e3)n[5].setComponents(c+l,p+m,f+g,T+E).normalize();else{if(t!==2001)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);n[5].setComponents(l,m,g,E).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Wn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Wn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Wn)}intersectsSprite(e){Wn.center.set(0,0,0);let t=ag.distanceTo(e.center);return Wn.radius=.7071067811865476+t,Wn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Wn)}intersectsSphere(e){let t=this.planes,i=e.center,n=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let n=t[i];if(so.x=n.normal.x>0?e.max.x:e.min.x,so.y=n.normal.y>0?e.max.y:e.min.y,so.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint(so)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Bd=new ze,$s=class r{constructor(){this.coordinateSystem=2e3,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let n=0;n<t.length;n++){let s=t[n];Bd.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[n]===void 0&&(i[n]=new Qi),i[n].setFromProjectionMatrix(Bd,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let n=0;n<e._count;n++)t[n]===void 0&&(t[n]=new Qi),t[n].copy(i[n]);return this._count=e._count,this}clone(){return new r().copy(this)}};var Wc=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,i,n){let s=this.pool,a=this.list;this.index>=s.length&&s.push({start:-1,count:-1,z:-1,index:-1});let o=s[this.index];a.push(o),this.index++,o.start=e,o.count=t,o.z=i,o.index=n}reset(){this.list.length=0,this.index=0}},K1=new ze,Q1=new Ce(1,1,1),eS=new Qi,tS=new $s,iS=new li,nS=new ci,rS=new w,sS=new w,aS=new w,oS=new w,lS=new Wc,cS=new Pt;var Hr=class extends yi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ce(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Eo=new w,wo=new w,zd=new ze,Us=new bn,ao=new ci,Bc=new w,kd=new w,Ao=class extends At{constructor(e=new et,t=new Hr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let n=1,s=t.count;n<s;n++)Eo.fromBufferAttribute(t,n-1),wo.fromBufferAttribute(t,n),i[n]=i[n-1],i[n]+=Eo.distanceTo(wo);e.setAttribute("lineDistance",new Ne(i,1))}else Ie("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,n=this.matrixWorld,s=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ao.copy(i.boundingSphere),ao.applyMatrix4(n),ao.radius+=s,e.ray.intersectsSphere(ao)===!1)return;zd.copy(n).invert(),Us.copy(e.ray).applyMatrix4(zd);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,u=i.attributes.position;if(h!==null){let m=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let d=m,_=p-1;d<_;d+=c){let g=h.getX(d),f=h.getX(d+1),v=oo(this,e,Us,l,g,f,d);v&&t.push(v)}if(this.isLineLoop){let d=h.getX(p-1),_=h.getX(m),g=oo(this,e,Us,l,d,_,p-1);g&&t.push(g)}}else{let m=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let d=m,_=p-1;d<_;d+=c){let g=oo(this,e,Us,l,d,d+1,d);g&&t.push(g)}if(this.isLineLoop){let d=oo(this,e,Us,l,p-1,m,p-1);d&&t.push(d)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,s=i.length;n<s;n++){let a=i[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=n}}}}};function oo(r,e,t,i,n,s,a){let o=r.geometry.attributes.position;if(Eo.fromBufferAttribute(o,n),wo.fromBufferAttribute(o,s),t.distanceSqToSegment(Eo,wo,Bc,kd)>i)return;Bc.applyMatrix4(r.matrixWorld);let l=e.ray.origin.distanceTo(Bc);return l<e.near||l>e.far?void 0:{distance:l,point:kd.clone().applyMatrix4(r.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:r}}var hS=new w,uS=new w;var Zs=class extends Ao{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},qn=class extends yi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ce(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Gd=new ze,Xc=new bn,lo=new ci,co=new w,Wr=class extends At{constructor(e=new et,t=new qn){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,n=this.matrixWorld,s=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),lo.copy(i.boundingSphere),lo.applyMatrix4(n),lo.radius+=s,e.ray.intersectsSphere(lo)===!1)return;Gd.copy(n).invert(),Xc.copy(e.ray).applyMatrix4(Gd);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,h=i.attributes.position;if(c!==null)for(let u=Math.max(0,a.start),m=Math.min(c.count,a.start+a.count);u<m;u++){let p=c.getX(u);co.fromBufferAttribute(h,p),Vd(co,p,l,n,e,t,this)}else for(let u=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);u<m;u++)co.fromBufferAttribute(h,u),Vd(co,u,l,n,e,t,this)}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,s=i.length;n<s;n++){let a=i[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=n}}}}};function Vd(r,e,t,i,n,s,a){let o=Xc.distanceSqToPoint(r);if(o<t){let l=new w;Xc.closestPointToPoint(r,l),l.applyMatrix4(i);let c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Js=class extends kt{constructor(e=[],t=301,i,n,s,a,o,l,c,h){super(e,t,i,n,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Yn=class extends kt{constructor(e,t,i,n,s,a,o,l,c){super(e,t,i,n,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var en=class extends kt{constructor(e,t,i=1014,n,s,a,o=1003,l=1003,c,h=1026,u=1){if(h!==1026&&h!==1027)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super({width:e,height:t,depth:u},n,s,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new zr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ks=class extends en{constructor(e,t=1014,i=301,n,s,a=1003,o=1003,l,c=1026){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,i,n,s,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Qs=class extends kt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Si=class r extends et{constructor(e=1,t=1,i=1,n=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:n,heightSegments:s,depthSegments:a};let o=this;n=Math.floor(n),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],u=[],m=0,p=0;function d(_,g,f,v,y,E,T,M,A,N,D){let P=E/A,W=T/N,L=E/2,k=T/2,q=M/2,Q=A+1,j=N+1,B=0,V=0,ne=new w;for(let _e=0;_e<j;_e++){let Te=_e*W-k;for(let $=0;$<Q;$++){let ae=$*P-L;ne[_]=ae*v,ne[g]=Te*y,ne[f]=q,c.push(ne.x,ne.y,ne.z),ne[_]=0,ne[g]=0,ne[f]=M>0?1:-1,h.push(ne.x,ne.y,ne.z),u.push($/A),u.push(1-_e/N),B+=1}}for(let _e=0;_e<N;_e++)for(let Te=0;Te<A;Te++){let $=m+Te+Q*_e,ae=m+Te+Q*(_e+1),he=m+(Te+1)+Q*(_e+1),oe=m+(Te+1)+Q*_e;l.push($,ae,oe),l.push(ae,he,oe),V+=6}o.addGroup(p,V,D),p+=V,m+=B}d("z","y","x",-1,-1,i,t,e,a,s,0),d("z","y","x",1,-1,i,t,-e,a,s,1),d("x","z","y",1,1,e,i,t,n,a,2),d("x","z","y",1,-1,e,i,-t,n,a,3),d("x","y","z",1,-1,e,t,i,n,s,4),d("x","y","z",-1,-1,e,t,-i,n,s,5),this.setIndex(l),this.setAttribute("position",new Ne(c,3)),this.setAttribute("normal",new Ne(h,3)),this.setAttribute("uv",new Ne(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Ro=class r extends et{constructor(e=1,t=1,i=4,n=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:n,heightSegments:s},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),n=Math.max(3,Math.floor(n)),s=Math.max(1,Math.floor(s));let a=[],o=[],l=[],c=[],h=t/2,u=Math.PI/2*e,m=t,p=2*u+m,d=2*i+s,_=n+1,g=new w,f=new w;for(let v=0;v<=d;v++){let y=0,E=0,T=0,M=0;if(v<=i){let D=v/i,P=D*Math.PI/2;E=-h-e*Math.cos(P),T=e*Math.sin(P),M=-e*Math.cos(P),y=D*u}else if(v<=i+s){let D=(v-i)/s;E=D*t-h,T=e,M=0,y=u+D*m}else{let D=(v-i-s)/i,P=D*Math.PI/2;E=h+e*Math.sin(P),T=e*Math.cos(P),M=e*Math.sin(P),y=u+m+D*u}let A=Math.max(0,Math.min(1,y/p)),N=0;v===0?N=.5/n:v===d&&(N=-.5/n);for(let D=0;D<=n;D++){let P=D/n,W=P*Math.PI*2,L=Math.sin(W),k=Math.cos(W);f.x=-T*k,f.y=E,f.z=T*L,o.push(f.x,f.y,f.z),g.set(-T*k,M,T*L),g.normalize(),l.push(g.x,g.y,g.z),c.push(P+N,A)}if(v>0){let D=(v-1)*_;for(let P=0;P<n;P++){let W=D+P,L=D+P+1,k=v*_+P,q=v*_+P+1;a.push(W,L,k),a.push(L,q,k)}}}this.setIndex(a),this.setAttribute("position",new Ne(o,3)),this.setAttribute("normal",new Ne(l,3)),this.setAttribute("uv",new Ne(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Co=class r extends et{constructor(e=1,t=32,i=0,n=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:n},t=Math.max(3,t);let s=[],a=[],o=[],l=[],c=new w,h=new ie;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,m=3;u<=t;u++,m+=3){let p=i+u/t*n;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[m]/e+1)/2,h.y=(a[m+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new Ne(a,3)),this.setAttribute("normal",new Ne(o,3)),this.setAttribute("uv",new Ne(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ea=class r extends et{constructor(e=1,t=1,i=1,n=32,s=1,a=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:n,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;n=Math.floor(n),s=Math.floor(s);let h=[],u=[],m=[],p=[],d=0,_=[],g=i/2,f=0;function v(y){let E=d,T=new ie,M=new w,A=0,N=y===!0?e:t,D=y===!0?1:-1;for(let W=1;W<=n;W++)u.push(0,g*D,0),m.push(0,D,0),p.push(.5,.5),d++;let P=d;for(let W=0;W<=n;W++){let L=W/n*l+o,k=Math.cos(L),q=Math.sin(L);M.x=N*q,M.y=g*D,M.z=N*k,u.push(M.x,M.y,M.z),m.push(0,D,0),T.x=.5*k+.5,T.y=.5*q*D+.5,p.push(T.x,T.y),d++}for(let W=0;W<n;W++){let L=E+W,k=P+W;y===!0?h.push(k,k+1,L):h.push(k+1,k,L),A+=3}c.addGroup(f,A,y===!0?1:2),f+=A}(function(){let y=new w,E=new w,T=0,M=(t-e)/i;for(let A=0;A<=s;A++){let N=[],D=A/s,P=D*(t-e)+e;for(let W=0;W<=n;W++){let L=W/n,k=L*l+o,q=Math.sin(k),Q=Math.cos(k);E.x=P*q,E.y=-D*i+g,E.z=P*Q,u.push(E.x,E.y,E.z),y.set(q,M,Q).normalize(),m.push(y.x,y.y,y.z),p.push(L,1-D),N.push(d++)}_.push(N)}for(let A=0;A<n;A++)for(let N=0;N<s;N++){let D=_[N][A],P=_[N+1][A],W=_[N+1][A+1],L=_[N][A+1];(e>0||N!==0)&&(h.push(D,P,L),T+=3),(t>0||N!==s-1)&&(h.push(P,W,L),T+=3)}c.addGroup(f,T,0),f+=T})(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new Ne(u,3)),this.setAttribute("normal",new Ne(m,3)),this.setAttribute("uv",new Ne(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Xr=class r extends ea{constructor(e=1,t=1,i=32,n=1,s=!1,a=0,o=2*Math.PI){super(0,e,t,i,n,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:n,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new r(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Tn=class r extends et{constructor(e=[],t=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:n};let s=[],a=[];function o(p,d,_,g){let f=g+1,v=[];for(let y=0;y<=f;y++){v[y]=[];let E=p.clone().lerp(_,y/f),T=d.clone().lerp(_,y/f),M=f-y;for(let A=0;A<=M;A++)v[y][A]=A===0&&y===f?E:E.clone().lerp(T,A/M)}for(let y=0;y<f;y++)for(let E=0;E<2*(f-y)-1;E++){let T=Math.floor(E/2);E%2==0?(l(v[y][T+1]),l(v[y+1][T]),l(v[y][T])):(l(v[y][T+1]),l(v[y+1][T+1]),l(v[y+1][T]))}}function l(p){s.push(p.x,p.y,p.z)}function c(p,d){let _=3*p;d.x=e[_+0],d.y=e[_+1],d.z=e[_+2]}function h(p,d,_,g){g<0&&p.x===1&&(a[d]=p.x-1),_.x===0&&_.z===0&&(a[d]=g/2/Math.PI+.5)}function u(p){return Math.atan2(p.z,-p.x)}function m(p){return Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))}(function(p){let d=new w,_=new w,g=new w;for(let f=0;f<t.length;f+=3)c(t[f+0],d),c(t[f+1],_),c(t[f+2],g),o(d,_,g,p)})(n),(function(p){let d=new w;for(let _=0;_<s.length;_+=3)d.x=s[_+0],d.y=s[_+1],d.z=s[_+2],d.normalize().multiplyScalar(p),s[_+0]=d.x,s[_+1]=d.y,s[_+2]=d.z})(i),(function(){let p=new w;for(let d=0;d<s.length;d+=3){p.x=s[d+0],p.y=s[d+1],p.z=s[d+2];let _=u(p)/2/Math.PI+.5,g=m(p)/Math.PI+.5;a.push(_,1-g)}(function(){let d=new w,_=new w,g=new w,f=new w,v=new ie,y=new ie,E=new ie;for(let T=0,M=0;T<s.length;T+=9,M+=6){d.set(s[T+0],s[T+1],s[T+2]),_.set(s[T+3],s[T+4],s[T+5]),g.set(s[T+6],s[T+7],s[T+8]),v.set(a[M+0],a[M+1]),y.set(a[M+2],a[M+3]),E.set(a[M+4],a[M+5]),f.copy(d).add(_).add(g).divideScalar(3);let A=u(f);h(v,M+0,d,A),h(y,M+2,_,A),h(E,M+4,g,A)}})(),(function(){for(let d=0;d<a.length;d+=6){let _=a[d+0],g=a[d+2],f=a[d+4],v=Math.max(_,g,f),y=Math.min(_,g,f);v>.9&&y<.1&&(_<.2&&(a[d+0]+=1),g<.2&&(a[d+2]+=1),f<.2&&(a[d+4]+=1))}})()})(),this.setAttribute("position",new Ne(s,3)),this.setAttribute("normal",new Ne(s.slice(),3)),this.setAttribute("uv",new Ne(a,2)),n===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.vertices,e.indices,e.radius,e.detail)}},Io=class r extends Tn{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,n=1/i;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-n,-i,0,-n,i,0,n,-i,0,n,i,-n,-i,0,-n,i,0,n,-i,0,n,i,0,-i,0,-n,i,0,-n,-i,0,n,i,0,n],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},ho=new w,uo=new w,zc=new w,po=new Ci,Po=class extends et{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let n=Math.pow(10,4),s=Math.cos(xo*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),m=new Map,p=[];for(let d=0;d<l;d+=3){a?(c[0]=a.getX(d),c[1]=a.getX(d+1),c[2]=a.getX(d+2)):(c[0]=d,c[1]=d+1,c[2]=d+2);let{a:_,b:g,c:f}=po;if(_.fromBufferAttribute(o,c[0]),g.fromBufferAttribute(o,c[1]),f.fromBufferAttribute(o,c[2]),po.getNormal(zc),u[0]=`${Math.round(_.x*n)},${Math.round(_.y*n)},${Math.round(_.z*n)}`,u[1]=`${Math.round(g.x*n)},${Math.round(g.y*n)},${Math.round(g.z*n)}`,u[2]=`${Math.round(f.x*n)},${Math.round(f.y*n)},${Math.round(f.z*n)}`,u[0]!==u[1]&&u[1]!==u[2]&&u[2]!==u[0])for(let v=0;v<3;v++){let y=(v+1)%3,E=u[v],T=u[y],M=po[h[v]],A=po[h[y]],N=`${E}_${T}`,D=`${T}_${E}`,P=m.get(D);P?(zc.dot(P.normal)<=s&&(p.push(M.x,M.y,M.z),p.push(A.x,A.y,A.z)),m.set(D,null)):m.has(N)||m.set(N,{index0:c[v],index1:c[y],normal:zc.clone()})}}for(let d of m.values())if(d){let{index0:_,index1:g}=d;ho.fromBufferAttribute(o,_),uo.fromBufferAttribute(o,g),p.push(ho.x,ho.y,ho.z),p.push(uo.x,uo.y,uo.z)}this.setAttribute("position",new Ne(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},ei=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ie("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,n=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),s+=i.distanceTo(n),t.push(s),n=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),n=0,s=i.length,a;a=t||e*i[s-1];let o,l=0,c=s-1;for(;l<=c;)if(n=Math.floor(l+(c-l)/2),o=i[n]-a,o<0)l=n+1;else{if(!(o>0)){c=n;break}c=n-1}if(n=c,i[n]===a)return n/(s-1);let h=i[n];return(n+(a-h)/(i[n+1]-h))/(s-1)}getTangent(e,t){let n=e-1e-4,s=e+1e-4;n<0&&(n=0),s>1&&(s=1);let a=this.getPoint(n),o=this.getPoint(s),l=t||(a.isVector2?new ie:new w);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new w,n=[],s=[],a=[],o=new w,l=new ze;for(let p=0;p<=e;p++){let d=p/e;n[p]=this.getTangentAt(d,new w)}s[0]=new w,a[0]=new w;let c=Number.MAX_VALUE,h=Math.abs(n[0].x),u=Math.abs(n[0].y),m=Math.abs(n[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),m<=c&&i.set(0,0,1),o.crossVectors(n[0],i).normalize(),s[0].crossVectors(n[0],o),a[0].crossVectors(n[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(n[p-1],n[p]),o.length()>Number.EPSILON){o.normalize();let d=Math.acos(je(n[p-1].dot(n[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(o,d))}a[p].crossVectors(n[p],s[p])}if(t===!0){let p=Math.acos(je(s[0].dot(s[e]),-1,1));p/=e,n[0].dot(o.crossVectors(s[0],s[e]))>0&&(p=-p);for(let d=1;d<=e;d++)s[d].applyMatrix4(l.makeRotationAxis(n[d],p*d)),a[d].crossVectors(n[d],s[d])}return{tangents:n,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},jr=class extends ei{constructor(e=0,t=0,i=1,n=1,s=0,a=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=n,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ie){let i=t,n=2*Math.PI,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=n;for(;s>n;)s-=n;s<Number.EPSILON&&(s=a?0:n),this.aClockwise!==!0||a||(s===n?s=-n:s-=n);let o=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),m=l-this.aX,p=c-this.aY;l=m*h-p*u+this.aX,c=m*u+p*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Lo=class extends jr{constructor(e,t,i,n,s,a){super(e,t,i,i,n,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function ou(){let r=0,e=0,t=0,i=0;function n(s,a,o,l){r=s,e=o,t=-3*s+3*a-2*o-l,i=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){n(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,u){let m=(a-s)/c-(o-s)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+u)+(l-o)/u;m*=h,p*=h,n(a,o,m,p)},calc:function(s){let a=s*s;return r+e*s+t*a+i*(a*s)}}}var Hd=new w,Wd=new w,kc=new ou,Gc=new ou,Vc=new ou,No=class extends ei{constructor(e=[],t=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=n}getPoint(e,t=new w){let i=t,n=this.points,s=n.length,a=(s-(this.closed?0:1))*e,o,l,c=Math.floor(a),h=a-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/s)+1)*s:h===0&&c===s-1&&(c=s-2,h=1),this.closed||c>0?o=n[(c-1)%s]:(Wd.subVectors(n[0],n[1]).add(n[0]),o=Wd);let u=n[c%s],m=n[(c+1)%s];if(this.closed||c+2<s?l=n[(c+2)%s]:(Hd.subVectors(n[s-1],n[s-2]).add(n[s-1]),l=Hd),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,d=Math.pow(o.distanceToSquared(u),p),_=Math.pow(u.distanceToSquared(m),p),g=Math.pow(m.distanceToSquared(l),p);_<1e-4&&(_=1),d<1e-4&&(d=_),g<1e-4&&(g=_),kc.initNonuniformCatmullRom(o.x,u.x,m.x,l.x,d,_,g),Gc.initNonuniformCatmullRom(o.y,u.y,m.y,l.y,d,_,g),Vc.initNonuniformCatmullRom(o.z,u.z,m.z,l.z,d,_,g)}else this.curveType==="catmullrom"&&(kc.initCatmullRom(o.x,u.x,m.x,l.x,this.tension),Gc.initCatmullRom(o.y,u.y,m.y,l.y,this.tension),Vc.initCatmullRom(o.z,u.z,m.z,l.z,this.tension));return i.set(kc.calc(h),Gc.calc(h),Vc.calc(h)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(new w().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Xd(r,e,t,i,n){let s=.5*(i-e),a=.5*(n-t),o=r*r;return(2*t-2*i+s+a)*(r*o)+(-3*t+3*i-2*s-a)*o+s*r+t}function og(r,e){let t=1-r;return t*t*e}function lg(r,e){return 2*(1-r)*r*e}function cg(r,e){return r*r*e}function Bs(r,e,t,i){return og(r,e)+lg(r,t)+cg(r,i)}function hg(r,e){let t=1-r;return t*t*t*e}function ug(r,e){let t=1-r;return 3*t*t*r*e}function dg(r,e){return 3*(1-r)*r*r*e}function pg(r,e){return r*r*r*e}function zs(r,e,t,i,n){return hg(r,e)+ug(r,t)+dg(r,i)+pg(r,n)}var ta=class extends ei{constructor(e=new ie,t=new ie,i=new ie,n=new ie){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new ie){let i=t,n=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(zs(e,n.x,s.x,a.x,o.x),zs(e,n.y,s.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Do=class extends ei{constructor(e=new w,t=new w,i=new w,n=new w){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new w){let i=t,n=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(zs(e,n.x,s.x,a.x,o.x),zs(e,n.y,s.y,a.y,o.y),zs(e,n.z,s.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ia=class extends ei{constructor(e=new ie,t=new ie){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ie){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ie){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Uo=class extends ei{constructor(e=new w,t=new w){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new w){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new w){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},na=class extends ei{constructor(e=new ie,t=new ie,i=new ie){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ie){let i=t,n=this.v0,s=this.v1,a=this.v2;return i.set(Bs(e,n.x,s.x,a.x),Bs(e,n.y,s.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ra=class extends ei{constructor(e=new w,t=new w,i=new w){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new w){let i=t,n=this.v0,s=this.v1,a=this.v2;return i.set(Bs(e,n.x,s.x,a.x),Bs(e,n.y,s.y,a.y),Bs(e,n.z,s.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},sa=class extends ei{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ie){let i=t,n=this.points,s=(n.length-1)*e,a=Math.floor(s),o=s-a,l=n[a===0?a:a-1],c=n[a],h=n[a>n.length-2?n.length-1:a+1],u=n[a>n.length-3?n.length-1:a+2];return i.set(Xd(o,l.x,c.x,h.x,u.x),Xd(o,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(new ie().fromArray(n))}return this}},Oo=Object.freeze({__proto__:null,ArcCurve:Lo,CatmullRomCurve3:No,CubicBezierCurve:ta,CubicBezierCurve3:Do,EllipseCurve:jr,LineCurve:ia,LineCurve3:Uo,QuadraticBezierCurve:na,QuadraticBezierCurve3:ra,SplineCurve:sa}),Fo=class extends ei{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Oo[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),n=this.getCurveLengths(),s=0;for(;s<n.length;){if(n[s]>=i){let a=n[s]-i,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,n=this.curves.length;i<n;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let n=0,s=this.curves;n<s.length;n++){let a=s[n],o=a.isEllipseCurve?2*e:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let n=e.curves[t];this.curves.push(new Oo[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},aa=class extends Fo{constructor(e){super(),this.type="Path",this.currentPoint=new ie,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new ia(this.currentPoint.clone(),new ie(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,n){let s=new na(this.currentPoint.clone(),new ie(e,t),new ie(i,n));return this.curves.push(s),this.currentPoint.set(i,n),this}bezierCurveTo(e,t,i,n,s,a){let o=new ta(this.currentPoint.clone(),new ie(e,t),new ie(i,n),new ie(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new sa(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,n,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,n,s,a),this}absarc(e,t,i,n,s,a){return this.absellipse(e,t,i,i,n,s,a),this}ellipse(e,t,i,n,s,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,n,s,a,o,l),this}absellipse(e,t,i,n,s,a,o,l){let c=new jr(e,t,i,n,s,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},$n=class extends aa{constructor(e){super(e),this.uuid=Pn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,n=this.holes.length;i<n;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let n=e.holes[t];this.holes.push(new aa().fromJSON(n))}return this}};function mg(r,e,t=2){let i=e&&e.length,n=i?e[0]*t:r.length,s=im(r,0,n,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c;if(i&&(s=xg(r,e,s,t)),r.length>80*t){o=r[0],l=r[1];let h=o,u=l;for(let m=t;m<n;m+=t){let p=r[m],d=r[m+1];p<o&&(o=p),d<l&&(l=d),p>h&&(h=p),d>u&&(u=d)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return oa(s,a,t,o,l,c,0),a}function im(r,e,t,i,n){let s;if(n===Ig(r,e,t,i)>0)for(let a=e;a<t;a+=i)s=jd(a/i|0,r[a],r[a+1],s);else for(let a=t-i;a>=e;a-=i)s=jd(a/i|0,r[a],r[a+1],s);return s&&qr(s,s.next)&&(ca(s),s=s.next),s}function Zn(r,e){if(!r)return r;e||(e=r);let t,i=r;do if(t=!1,i.steiner||!qr(i,i.next)&&gt(i.prev,i,i.next)!==0)i=i.next;else{if(ca(i),i=e=i.prev,i===i.next)break;t=!0}while(t||i!==e);return e}function oa(r,e,t,i,n,s,a){if(!r)return;!a&&s&&Tg(r,i,n,s);let o=r;for(;r.prev!==r.next;){let l=r.prev,c=r.next;if(s?gg(r,i,n,s):fg(r))e.push(l.i,r.i,c.i),ca(r),r=c.next,o=c.next;else if((r=c)===o){a?a===1?oa(r=_g(Zn(r),e),e,t,i,n,s,2):a===2&&vg(r,e,t,i,n,s):oa(Zn(r),e,t,i,n,s,1);break}}}function fg(r){let e=r.prev,t=r,i=r.next;if(gt(e,t,i)>=0)return!1;let n=e.x,s=t.x,a=i.x,o=e.y,l=t.y,c=i.y,h=Math.min(n,s,a),u=Math.min(o,l,c),m=Math.max(n,s,a),p=Math.max(o,l,c),d=i.next;for(;d!==e;){if(d.x>=h&&d.x<=m&&d.y>=u&&d.y<=p&&Os(n,o,s,l,a,c,d.x,d.y)&&gt(d.prev,d,d.next)>=0)return!1;d=d.next}return!0}function gg(r,e,t,i){let n=r.prev,s=r,a=r.next;if(gt(n,s,a)>=0)return!1;let o=n.x,l=s.x,c=a.x,h=n.y,u=s.y,m=a.y,p=Math.min(o,l,c),d=Math.min(h,u,m),_=Math.max(o,l,c),g=Math.max(h,u,m),f=jc(p,d,e,t,i),v=jc(_,g,e,t,i),y=r.prevZ,E=r.nextZ;for(;y&&y.z>=f&&E&&E.z<=v;){if(y.x>=p&&y.x<=_&&y.y>=d&&y.y<=g&&y!==n&&y!==a&&Os(o,h,l,u,c,m,y.x,y.y)&&gt(y.prev,y,y.next)>=0||(y=y.prevZ,E.x>=p&&E.x<=_&&E.y>=d&&E.y<=g&&E!==n&&E!==a&&Os(o,h,l,u,c,m,E.x,E.y)&&gt(E.prev,E,E.next)>=0))return!1;E=E.nextZ}for(;y&&y.z>=f;){if(y.x>=p&&y.x<=_&&y.y>=d&&y.y<=g&&y!==n&&y!==a&&Os(o,h,l,u,c,m,y.x,y.y)&&gt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;E&&E.z<=v;){if(E.x>=p&&E.x<=_&&E.y>=d&&E.y<=g&&E!==n&&E!==a&&Os(o,h,l,u,c,m,E.x,E.y)&&gt(E.prev,E,E.next)>=0)return!1;E=E.nextZ}return!0}function _g(r,e){let t=r;do{let i=t.prev,n=t.next.next;!qr(i,n)&&rm(i,t,t.next,n)&&la(i,n)&&la(n,i)&&(e.push(i.i,t.i,n.i),ca(t),ca(t.next),t=r=n),t=t.next}while(t!==r);return Zn(t)}function vg(r,e,t,i,n,s){let a=r;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Ag(a,o)){let l=sm(a,o);return a=Zn(a,a.next),l=Zn(l,l.next),oa(a,e,t,i,n,s,0),void oa(l,e,t,i,n,s,0)}o=o.next}a=a.next}while(a!==r)}function xg(r,e,t,i){let n=[];for(let s=0,a=e.length;s<a;s++){let o=im(r,e[s]*i,s<a-1?e[s+1]*i:r.length,i,!1);o===o.next&&(o.steiner=!0),n.push(wg(o))}n.sort(yg);for(let s=0;s<n.length;s++)t=Sg(n[s],t);return t}function yg(r,e){let t=r.x-e.x;return t===0&&(t=r.y-e.y,t===0)&&(t=(r.next.y-r.y)/(r.next.x-r.x)-(e.next.y-e.y)/(e.next.x-e.x)),t}function Sg(r,e){let t=Mg(r,e);if(!t)return e;let i=sm(t,r);return Zn(i,i.next),Zn(t,t.next)}function Mg(r,e){let t=e,i=r.x,n=r.y,s,a=-1/0;if(qr(r,t))return t;do{if(qr(r,t.next))return t.next;if(n<=t.y&&n>=t.next.y&&t.next.y!==t.y){let u=t.x+(n-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=i&&u>a&&(a=u,s=t.x<t.next.x?t:t.next,u===i))return s}t=t.next}while(t!==e);if(!s)return null;let o=s,l=s.x,c=s.y,h=1/0;t=s;do{if(i>=t.x&&t.x>=l&&i!==t.x&&nm(n<c?i:a,n,l,c,n<c?a:i,n,t.x,t.y)){let u=Math.abs(n-t.y)/(i-t.x);la(t,r)&&(u<h||u===h&&(t.x>s.x||t.x===s.x&&bg(s,t)))&&(s=t,h=u)}t=t.next}while(t!==o);return s}function bg(r,e){return gt(r.prev,r,e.prev)<0&&gt(e.next,r,r.next)<0}function Tg(r,e,t,i){let n=r;do n.z===0&&(n.z=jc(n.x,n.y,e,t,i)),n.prevZ=n.prev,n.nextZ=n.next,n=n.next;while(n!==r);n.prevZ.nextZ=null,n.prevZ=null,Eg(n)}function Eg(r){let e,t=1;do{let i,n=r;r=null;let s=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,l--),s?s.nextZ=i:r=i,i.prevZ=s,s=i;n=a}s.nextZ=null,t*=2}while(e>1);return r}function jc(r,e,t,i,n){return(r=1431655765&((r=858993459&((r=252645135&((r=16711935&((r=(r-t)*n|0)|r<<8))|r<<4))|r<<2))|r<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-i)*n|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function wg(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function nm(r,e,t,i,n,s,a,o){return(n-a)*(e-o)>=(r-a)*(s-o)&&(r-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(n-a)*(i-o)}function Os(r,e,t,i,n,s,a,o){return!(r===a&&e===o)&&nm(r,e,t,i,n,s,a,o)}function Ag(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!Rg(r,e)&&(la(r,e)&&la(e,r)&&Cg(r,e)&&(gt(r.prev,r,e.prev)||gt(r,e.prev,e))||qr(r,e)&&gt(r.prev,r,r.next)>0&&gt(e.prev,e,e.next)>0)}function gt(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function qr(r,e){return r.x===e.x&&r.y===e.y}function rm(r,e,t,i){let n=fo(gt(r,e,t)),s=fo(gt(r,e,i)),a=fo(gt(t,i,r)),o=fo(gt(t,i,e));return n!==s&&a!==o||!(n!==0||!mo(r,t,e))||!(s!==0||!mo(r,i,e))||!(a!==0||!mo(t,r,i))||!(o!==0||!mo(t,e,i))}function mo(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function fo(r){return r>0?1:r<0?-1:0}function Rg(r,e){let t=r;do{if(t.i!==r.i&&t.next.i!==r.i&&t.i!==e.i&&t.next.i!==e.i&&rm(t,t.next,r,e))return!0;t=t.next}while(t!==r);return!1}function la(r,e){return gt(r.prev,r,r.next)<0?gt(r,e,r.next)>=0&&gt(r,r.prev,e)>=0:gt(r,e,r.prev)<0||gt(r,r.next,e)<0}function Cg(r,e){let t=r,i=!1,n=(r.x+e.x)/2,s=(r.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&n<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==r);return i}function sm(r,e){let t=qc(r.i,r.x,r.y),i=qc(e.i,e.x,e.y),n=r.next,s=e.prev;return r.next=e,e.prev=r,t.next=n,n.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function jd(r,e,t,i){let n=qc(r,e,t);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function ca(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function qc(r,e,t){return{i:r,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Ig(r,e,t,i){let n=0;for(let s=e,a=t-i;s<t;s+=i)n+=(r[a]-r[s])*(r[s+1]+r[a+1]),a=s;return n}var Yc=class{static triangulate(e,t,i=2){return mg(e,t,i)}},Ii=class r{static area(e){let t=e.length,i=0;for(let n=t-1,s=0;s<t;n=s++)i+=e[n].x*e[s].y-e[s].x*e[n].y;return .5*i}static isClockWise(e){return r.area(e)<0}static triangulateShape(e,t){let i=[],n=[],s=[];qd(e),Yd(i,e);let a=e.length;t.forEach(qd);for(let l=0;l<t.length;l++)n.push(a),a+=t[l].length,Yd(i,t[l]);let o=Yc.triangulate(i,n);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function qd(r){let e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function Yd(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}var Bo=class r extends et{constructor(e=new $n([new ie(.5,.5),new ie(-.5,.5),new ie(-.5,-.5),new ie(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,n=[],s=[];for(let o=0,l=e.length;o<l;o++)a(e[o]);function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,m=t.bevelEnabled===void 0||t.bevelEnabled,p=t.bevelThickness!==void 0?t.bevelThickness:.2,d=t.bevelSize!==void 0?t.bevelSize:p-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,f=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:Pg,y,E,T,M,A,N=!1;if(f){y=f.getSpacedPoints(h),N=!0,m=!1;let ee=!!f.isCatmullRomCurve3&&f.closed;E=f.computeFrenetFrames(h,ee),T=new w,M=new w,A=new w}m||(g=0,p=0,d=0,_=0);let D=o.extractPoints(c),P=D.shape,W=D.holes;if(!Ii.isClockWise(P)){P=P.reverse();for(let ee=0,se=W.length;ee<se;ee++){let C=W[ee];Ii.isClockWise(C)&&(W[ee]=C.reverse())}}function L(ee){let se=10000000000000001e-36,C=ee[0];for(let Y=1;Y<=ee.length;Y++){let S=Y%ee.length,x=ee[S],R=x.x-C.x,z=x.y-C.y,F=R*R+z*z,H=Math.max(Math.abs(x.x),Math.abs(x.y),Math.abs(C.x),Math.abs(C.y));F<=se*H*H?(ee.splice(S,1),Y--):C=x}}L(P),W.forEach(L);let k=W.length,q=P;for(let ee=0;ee<k;ee++){let se=W[ee];P=P.concat(se)}function Q(ee,se,C){return se||Le("ExtrudeGeometry: vec does not exist"),ee.clone().addScaledVector(se,C)}let j=P.length;function B(ee,se,C){let Y,S,x,R=ee.x-se.x,z=ee.y-se.y,F=C.x-ee.x,H=C.y-ee.y,K=R*R+z*z,I=R*H-z*F;if(Math.abs(I)>Number.EPSILON){let J=Math.sqrt(K),ue=Math.sqrt(F*F+H*H),fe=se.x-z/J,te=se.y+R/J,ke=((C.x-H/ue-fe)*H-(C.y+F/ue-te)*F)/(R*H-z*F);Y=fe+R*ke-ee.x,S=te+z*ke-ee.y;let ve=Y*Y+S*S;if(ve<=2)return new ie(Y,S);x=Math.sqrt(ve/2)}else{let J=!1;R>Number.EPSILON?F>Number.EPSILON&&(J=!0):R<-Number.EPSILON?F<-Number.EPSILON&&(J=!0):Math.sign(z)===Math.sign(H)&&(J=!0),J?(Y=-z,S=R,x=Math.sqrt(K)):(Y=R,S=z,x=Math.sqrt(K/2))}return new ie(Y/x,S/x)}let V=[];for(let ee=0,se=q.length,C=se-1,Y=ee+1;ee<se;ee++,C++,Y++)C===se&&(C=0),Y===se&&(Y=0),V[ee]=B(q[ee],q[C],q[Y]);let ne=[],_e,Te,$=V.concat();for(let ee=0,se=k;ee<se;ee++){let C=W[ee];_e=[];for(let Y=0,S=C.length,x=S-1,R=Y+1;Y<S;Y++,x++,R++)x===S&&(x=0),R===S&&(R=0),_e[Y]=B(C[Y],C[x],C[R]);ne.push(_e),$=$.concat(_e)}if(g===0)Te=Ii.triangulateShape(q,W);else{let ee=[],se=[];for(let C=0;C<g;C++){let Y=C/g,S=p*Math.cos(Y*Math.PI/2),x=d*Math.sin(Y*Math.PI/2)+_;for(let R=0,z=q.length;R<z;R++){let F=Q(q[R],V[R],x);Me(F.x,F.y,-S),Y===0&&ee.push(F)}for(let R=0,z=k;R<z;R++){let F=W[R];_e=ne[R];let H=[];for(let K=0,I=F.length;K<I;K++){let J=Q(F[K],_e[K],x);Me(J.x,J.y,-S),Y===0&&H.push(J)}Y===0&&se.push(H)}}Te=Ii.triangulateShape(ee,se)}let ae=Te.length,he=d+_;for(let ee=0;ee<j;ee++){let se=m?Q(P[ee],$[ee],he):P[ee];N?(M.copy(E.normals[0]).multiplyScalar(se.x),T.copy(E.binormals[0]).multiplyScalar(se.y),A.copy(y[0]).add(M).add(T),Me(A.x,A.y,A.z)):Me(se.x,se.y,0)}for(let ee=1;ee<=h;ee++)for(let se=0;se<j;se++){let C=m?Q(P[se],$[se],he):P[se];N?(M.copy(E.normals[ee]).multiplyScalar(C.x),T.copy(E.binormals[ee]).multiplyScalar(C.y),A.copy(y[ee]).add(M).add(T),Me(A.x,A.y,A.z)):Me(C.x,C.y,u/h*ee)}for(let ee=g-1;ee>=0;ee--){let se=ee/g,C=p*Math.cos(se*Math.PI/2),Y=d*Math.sin(se*Math.PI/2)+_;for(let S=0,x=q.length;S<x;S++){let R=Q(q[S],V[S],Y);Me(R.x,R.y,u+C)}for(let S=0,x=W.length;S<x;S++){let R=W[S];_e=ne[S];for(let z=0,F=R.length;z<F;z++){let H=Q(R[z],_e[z],Y);N?Me(H.x,H.y+y[h-1].y,y[h-1].x+C):Me(H.x,H.y,u+C)}}}function oe(ee,se){let C=ee.length;for(;--C>=0;){let Y=C,S=C-1;S<0&&(S=ee.length-1);for(let x=0,R=h+2*g;x<R;x++){let z=j*x,F=j*(x+1);we(se+Y+z,se+S+z,se+S+F,se+Y+F)}}}function Me(ee,se,C){l.push(ee),l.push(se),l.push(C)}function le(ee,se,C){Pe(ee),Pe(se),Pe(C);let Y=n.length/3,S=v.generateTopUV(i,n,Y-3,Y-2,Y-1);De(S[0]),De(S[1]),De(S[2])}function we(ee,se,C,Y){Pe(ee),Pe(se),Pe(Y),Pe(se),Pe(C),Pe(Y);let S=n.length/3,x=v.generateSideWallUV(i,n,S-6,S-3,S-2,S-1);De(x[0]),De(x[1]),De(x[3]),De(x[1]),De(x[2]),De(x[3])}function Pe(ee){n.push(l[3*ee+0]),n.push(l[3*ee+1]),n.push(l[3*ee+2])}function De(ee){s.push(ee.x),s.push(ee.y)}(function(){let ee=n.length/3;if(m){let se=0,C=j*se;for(let Y=0;Y<ae;Y++){let S=Te[Y];le(S[2]+C,S[1]+C,S[0]+C)}se=h+2*g,C=j*se;for(let Y=0;Y<ae;Y++){let S=Te[Y];le(S[0]+C,S[1]+C,S[2]+C)}}else{for(let se=0;se<ae;se++){let C=Te[se];le(C[2],C[1],C[0])}for(let se=0;se<ae;se++){let C=Te[se];le(C[0]+j*h,C[1]+j*h,C[2]+j*h)}}i.addGroup(ee,n.length/3-ee,0)})(),(function(){let ee=n.length/3,se=0;oe(q,se),se+=q.length;for(let C=0,Y=W.length;C<Y;C++){let S=W[C];oe(S,se),se+=S.length}i.addGroup(ee,n.length/3-ee,1)})()}this.setAttribute("position",new Ne(n,3)),this.setAttribute("uv",new Ne(s,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return Lg(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let i=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];i.push(o)}let n=e.options.extrudePath;return n!==void 0&&(e.options.extrudePath=new Oo[n.type]().fromJSON(n)),new r(i,e.options)}},Pg={generateTopUV:function(r,e,t,i,n){let s=e[3*t],a=e[3*t+1],o=e[3*i],l=e[3*i+1],c=e[3*n],h=e[3*n+1];return[new ie(s,a),new ie(o,l),new ie(c,h)]},generateSideWallUV:function(r,e,t,i,n,s){let a=e[3*t],o=e[3*t+1],l=e[3*t+2],c=e[3*i],h=e[3*i+1],u=e[3*i+2],m=e[3*n],p=e[3*n+1],d=e[3*n+2],_=e[3*s],g=e[3*s+1],f=e[3*s+2];return Math.abs(o-h)<Math.abs(a-c)?[new ie(a,1-l),new ie(c,1-u),new ie(m,1-d),new ie(_,1-f)]:[new ie(o,1-l),new ie(h,1-u),new ie(p,1-d),new ie(g,1-f)]}};function Lg(r,e,t){if(t.shapes=[],Array.isArray(r))for(let i=0,n=r.length;i<n;i++){let s=r[i];t.shapes.push(s.uuid)}else t.shapes.push(r.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var zo=class r extends Tn{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2;super([-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},ko=class r extends et{constructor(e=[new ie(0,-.5),new ie(.5,0),new ie(0,.5)],t=12,i=0,n=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:n},t=Math.floor(t),n=je(n,0,2*Math.PI);let s=[],a=[],o=[],l=[],c=[],h=1/t,u=new w,m=new ie,p=new w,d=new w,_=new w,g=0,f=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:g=e[v+1].x-e[v].x,f=e[v+1].y-e[v].y,p.x=1*f,p.y=-g,p.z=0*f,_.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:g=e[v+1].x-e[v].x,f=e[v+1].y-e[v].y,p.x=1*f,p.y=-g,p.z=0*f,d.copy(p),p.x+=_.x,p.y+=_.y,p.z+=_.z,p.normalize(),l.push(p.x,p.y,p.z),_.copy(d)}for(let v=0;v<=t;v++){let y=i+v*h*n,E=Math.sin(y),T=Math.cos(y);for(let M=0;M<=e.length-1;M++){u.x=e[M].x*E,u.y=e[M].y,u.z=e[M].x*T,a.push(u.x,u.y,u.z),m.x=v/t,m.y=M/(e.length-1),o.push(m.x,m.y);let A=l[3*M+0]*E,N=l[3*M+1],D=l[3*M+0]*T;c.push(A,N,D)}}for(let v=0;v<t;v++)for(let y=0;y<e.length-1;y++){let E=y+v*e.length,T=E,M=E+e.length,A=E+e.length+1,N=E+1;s.push(T,M,N),s.push(A,N,M)}this.setIndex(s),this.setAttribute("position",new Ne(a,3)),this.setAttribute("uv",new Ne(o,2)),this.setAttribute("normal",new Ne(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.points,e.segments,e.phiStart,e.phiLength)}},Go=class r extends Tn{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},En=class r extends et{constructor(e=1,t=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:n};let s=e/2,a=t/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,u=e/o,m=t/l,p=[],d=[],_=[],g=[];for(let f=0;f<h;f++){let v=f*m-a;for(let y=0;y<c;y++){let E=y*u-s;d.push(E,-v,0),_.push(0,0,1),g.push(y/o),g.push(1-f/l)}}for(let f=0;f<l;f++)for(let v=0;v<o;v++){let y=v+c*f,E=v+c*(f+1),T=v+1+c*(f+1),M=v+1+c*f;p.push(y,E,M),p.push(E,T,M)}this.setIndex(p),this.setAttribute("position",new Ne(d,3)),this.setAttribute("normal",new Ne(_,3)),this.setAttribute("uv",new Ne(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}},Jn=class r extends et{constructor(e=.5,t=1,i=32,n=1,s=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:n,thetaStart:s,thetaLength:a},i=Math.max(3,i);let o=[],l=[],c=[],h=[],u=e,m=(t-e)/(n=Math.max(1,n)),p=new w,d=new ie;for(let _=0;_<=n;_++){for(let g=0;g<=i;g++){let f=s+g/i*a;p.x=u*Math.cos(f),p.y=u*Math.sin(f),l.push(p.x,p.y,p.z),c.push(0,0,1),d.x=(p.x/t+1)/2,d.y=(p.y/t+1)/2,h.push(d.x,d.y)}u+=m}for(let _=0;_<n;_++){let g=_*(i+1);for(let f=0;f<i;f++){let v=f+g,y=v,E=v+i+1,T=v+i+2,M=v+1;o.push(y,E,M),o.push(E,T,M)}}this.setIndex(o),this.setAttribute("position",new Ne(l,3)),this.setAttribute("normal",new Ne(c,3)),this.setAttribute("uv",new Ne(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Yr=class r extends et{constructor(e=new $n([new ie(0,.5),new ie(-.5,-.5),new ie(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],n=[],s=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;function c(h){let u=n.length/3,m=h.extractPoints(t),p=m.shape,d=m.holes;Ii.isClockWise(p)===!1&&(p=p.reverse());for(let g=0,f=d.length;g<f;g++){let v=d[g];Ii.isClockWise(v)===!0&&(d[g]=v.reverse())}let _=Ii.triangulateShape(p,d);for(let g=0,f=d.length;g<f;g++){let v=d[g];p=p.concat(v)}for(let g=0,f=p.length;g<f;g++){let v=p[g];n.push(v.x,v.y,0),s.push(0,0,1),a.push(v.x,v.y)}for(let g=0,f=_.length;g<f;g++){let v=_[g],y=v[0]+u,E=v[1]+u,T=v[2]+u;i.push(y,E,T),l+=3}}this.setIndex(i),this.setAttribute("position",new Ne(n,3)),this.setAttribute("normal",new Ne(s,3)),this.setAttribute("uv",new Ne(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return Ng(this.parameters.shapes,e)}static fromJSON(e,t){let i=[];for(let n=0,s=e.shapes.length;n<s;n++){let a=t[e.shapes[n]];i.push(a)}return new r(i,e.curveSegments)}};function Ng(r,e){if(e.shapes=[],Array.isArray(r))for(let t=0,i=r.length;t<i;t++){let n=r[t];e.shapes.push(n.uuid)}else e.shapes.push(r.uuid);return e}var $r=class r extends et{constructor(e=1,t=32,i=16,n=0,s=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:n,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new w,m=new w,p=[],d=[],_=[],g=[];for(let f=0;f<=i;f++){let v=[],y=f/i,E=a+y*o,T=e*Math.cos(E),M=Math.sqrt(e*e-T*T),A=0;f===0&&a===0?A=.5/t:f===i&&l===Math.PI&&(A=-.5/t);for(let N=0;N<=t;N++){let D=N/t,P=n+D*s;u.x=-M*Math.cos(P),u.y=T,u.z=M*Math.sin(P),d.push(u.x,u.y,u.z),m.copy(u).normalize(),_.push(m.x,m.y,m.z),g.push(D+A,1-y),v.push(c++)}h.push(v)}for(let f=0;f<i;f++)for(let v=0;v<t;v++){let y=h[f][v+1],E=h[f][v],T=h[f+1][v],M=h[f+1][v+1];(f!==0||a>0)&&p.push(y,E,M),(f!==i-1||l<Math.PI)&&p.push(E,T,M)}this.setIndex(p),this.setAttribute("position",new Ne(d,3)),this.setAttribute("normal",new Ne(_,3)),this.setAttribute("uv",new Ne(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Vo=class r extends Tn{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Ho=class r extends et{constructor(e=1,t=.4,i=12,n=48,s=2*Math.PI,a=0,o=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:n,arc:s,thetaStart:a,thetaLength:o},i=Math.floor(i),n=Math.floor(n);let l=[],c=[],h=[],u=[],m=new w,p=new w,d=new w;for(let _=0;_<=i;_++){let g=a+_/i*o;for(let f=0;f<=n;f++){let v=f/n*s;p.x=(e+t*Math.cos(g))*Math.cos(v),p.y=(e+t*Math.cos(g))*Math.sin(v),p.z=t*Math.sin(g),c.push(p.x,p.y,p.z),m.x=e*Math.cos(v),m.y=e*Math.sin(v),d.subVectors(p,m).normalize(),h.push(d.x,d.y,d.z),u.push(f/n),u.push(_/i)}}for(let _=1;_<=i;_++)for(let g=1;g<=n;g++){let f=(n+1)*_+g-1,v=(n+1)*(_-1)+g-1,y=(n+1)*(_-1)+g,E=(n+1)*_+g;l.push(f,v,E),l.push(v,y,E)}this.setIndex(l),this.setAttribute("position",new Ne(c,3)),this.setAttribute("normal",new Ne(h,3)),this.setAttribute("uv",new Ne(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}},Wo=class r extends et{constructor(e=1,t=.4,i=64,n=8,s=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:i,radialSegments:n,p:s,q:a},i=Math.floor(i),n=Math.floor(n);let o=[],l=[],c=[],h=[],u=new w,m=new w,p=new w,d=new w,_=new w,g=new w,f=new w;for(let y=0;y<=i;++y){let E=y/i*s*Math.PI*2;v(E,s,a,e,p),v(E+.01,s,a,e,d),g.subVectors(d,p),f.addVectors(d,p),_.crossVectors(g,f),f.crossVectors(_,g),_.normalize(),f.normalize();for(let T=0;T<=n;++T){let M=T/n*Math.PI*2,A=-t*Math.cos(M),N=t*Math.sin(M);u.x=p.x+(A*f.x+N*_.x),u.y=p.y+(A*f.y+N*_.y),u.z=p.z+(A*f.z+N*_.z),l.push(u.x,u.y,u.z),m.subVectors(u,p).normalize(),c.push(m.x,m.y,m.z),h.push(y/i),h.push(T/n)}}for(let y=1;y<=i;y++)for(let E=1;E<=n;E++){let T=(n+1)*(y-1)+(E-1),M=(n+1)*y+(E-1),A=(n+1)*y+E,N=(n+1)*(y-1)+E;o.push(T,M,N),o.push(M,A,N)}function v(y,E,T,M,A){let N=Math.cos(y),D=Math.sin(y),P=T/E*y,W=Math.cos(P);A.x=M*(2+W)*.5*N,A.y=M*(2+W)*D*.5,A.z=M*Math.sin(P)*.5}this.setIndex(o),this.setAttribute("position",new Ne(l,3)),this.setAttribute("normal",new Ne(c,3)),this.setAttribute("uv",new Ne(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},Xo=class r extends et{constructor(e=new ra(new w(-1,-1,0),new w(-1,1,0),new w(1,1,0)),t=64,i=1,n=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:n,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new w,l=new w,c=new ie,h=new w,u=[],m=[],p=[],d=[];function _(g){h=e.getPointAt(g/t,h);let f=a.normals[g],v=a.binormals[g];for(let y=0;y<=n;y++){let E=y/n*Math.PI*2,T=Math.sin(E),M=-Math.cos(E);l.x=M*f.x+T*v.x,l.y=M*f.y+T*v.y,l.z=M*f.z+T*v.z,l.normalize(),m.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,u.push(o.x,o.y,o.z)}}(function(){for(let g=0;g<t;g++)_(g);_(s===!1?t:0),(function(){for(let g=0;g<=t;g++)for(let f=0;f<=n;f++)c.x=g/t,c.y=f/n,p.push(c.x,c.y)})(),(function(){for(let g=1;g<=t;g++)for(let f=1;f<=n;f++){let v=(n+1)*(g-1)+(f-1),y=(n+1)*g+(f-1),E=(n+1)*g+f,T=(n+1)*(g-1)+f;d.push(v,y,T),d.push(y,E,T)}})()})(),this.setIndex(d),this.setAttribute("position",new Ne(u,3)),this.setAttribute("normal",new Ne(m,3)),this.setAttribute("uv",new Ne(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new r(new Oo[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},jo=class extends et{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],i=new Set,n=new w,s=new w;if(e.index!==null){let a=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],m=u.start;for(let p=m,d=m+u.count;p<d;p+=3)for(let _=0;_<3;_++){let g=o.getX(p+_),f=o.getX(p+(_+1)%3);n.fromBufferAttribute(a,g),s.fromBufferAttribute(a,f),$d(n,s,i)===!0&&(t.push(n.x,n.y,n.z),t.push(s.x,s.y,s.z))}}}else{let a=e.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,u=3*o+(c+1)%3;n.fromBufferAttribute(a,h),s.fromBufferAttribute(a,u),$d(n,s,i)===!0&&(t.push(n.x,n.y,n.z),t.push(s.x,s.y,s.z))}}this.setAttribute("position",new Ne(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function $d(r,e,t){let i=`${r.x},${r.y},${r.z}-${e.x},${e.y},${e.z}`,n=`${e.x},${e.y},${e.z}-${r.x},${r.y},${r.z}`;return t.has(i)!==!0&&t.has(n)!==!0&&(t.add(i),t.add(n),!0)}var dS=Object.freeze({__proto__:null,BoxGeometry:Si,CapsuleGeometry:Ro,CircleGeometry:Co,ConeGeometry:Xr,CylinderGeometry:ea,DodecahedronGeometry:Io,EdgesGeometry:Po,ExtrudeGeometry:Bo,IcosahedronGeometry:zo,LatheGeometry:ko,OctahedronGeometry:Go,PlaneGeometry:En,PolyhedronGeometry:Tn,RingGeometry:Jn,ShapeGeometry:Yr,SphereGeometry:$r,TetrahedronGeometry:Vo,TorusGeometry:Ho,TorusKnotGeometry:Wo,TubeGeometry:Xo,WireframeGeometry:jo});function nr(r){let e={};for(let t in r){e[t]={};for(let i in r[t]){let n=r[t][i];if(Zd(n))n.isRenderTargetTexture?(Ie("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=n.clone();else if(Array.isArray(n))if(Zd(n[0])){let s=[];for(let a=0,o=n.length;a<o;a++)s[a]=n[a].clone();e[t][i]=s}else e[t][i]=n.slice();else e[t][i]=n}}return e}function Ot(r){let e={};for(let t=0;t<r.length;t++){let i=nr(r[t]);for(let n in i)e[n]=i[n]}return e}function Zd(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function Dg(r){let e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function lu(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ze.workingColorSpace}var am={clone:nr,merge:Ot},Ug=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Og=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,hi=class extends yi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ug,this.fragmentShader=Og,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=nr(e.uniforms),this.uniformsGroups=Dg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let s=this.uniforms[n].value;s&&s.isTexture?t.uniforms[n]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[n]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[n]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[n]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[n]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[n]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[n]={type:"m4",value:s.toArray()}:t.uniforms[n]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let n=e.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=t[n.value]||null;break;case"c":this.uniforms[i].value=new Ce().setHex(n.value);break;case"v2":this.uniforms[i].value=new ie().fromArray(n.value);break;case"v3":this.uniforms[i].value=new w().fromArray(n.value);break;case"v4":this.uniforms[i].value=new nt().fromArray(n.value);break;case"m3":this.uniforms[i].value=new Fe().fromArray(n.value);break;case"m4":this.uniforms[i].value=new ze().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},qo=class extends hi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ni=class extends yi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ki,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Yo=class extends yi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},$o=class extends yi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Or(r,e){return r&&r.constructor!==e?typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r):r}function go(r){return r!==void 0&&r.inTangents!==void 0&&r.outTangents!==void 0}var wn=class{constructor(e,t,i,n){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,n=t[i],s=t[i-1];i:{e:{let a;t:{n:if(!(e<n)){for(let o=i+2;;){if(n===void 0){if(e<s)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=n,n=t[++i],e<n)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=s,s=t[--i-1],e>=s)break e}a=i,i=0;break t}break i}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(n=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,n)}return this.interpolate_(i,s,e,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,n=this.valueSize,s=e*n;for(let a=0;a!==n;++a)t[a]=i[s+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Zo=class extends wn{constructor(e,t,i,n){super(e,t,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,i){let n=this.parameterPositions,s=e-2,a=e+1,o=n[s],l=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case 2401:s=e,o=2*t-i;break;case 2402:s=n.length-2,o=t+n[s]-n[s+1];break;default:s=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case 2401:a=e,l=2*i-t;break;case 2402:a=1,l=i+n[1]-n[0];break;default:a=e-1,l=t}let c=.5*(i-t),h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,m=this._weightPrev,p=this._weightNext,d=(i-t)/(n-t),_=d*d,g=_*d,f=-m*g+2*m*_-m*d,v=(1+m)*g+(-1.5-2*m)*_+(-.5+m)*d+1,y=(-1-p)*g+(1.5+p)*_+.5*d,E=p*g-p*_;for(let T=0;T!==o;++T)s[T]=f*a[h+T]+v*a[c+T]+y*a[l+T]+E*a[u+T];return s}},Jo=class extends wn{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(n-t),u=1-h;for(let m=0;m!==o;++m)s[m]=a[c+m]*u+a[l+m]*h;return s}},Ko=class extends wn{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e){return this.copySampleValue_(e-1)}},Qo=class extends wn{interpolate_(e,t,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let d=(i-t)/(n-t),_=1-d;for(let g=0;g!==o;++g)s[g]=a[c+g]*_+a[l+g]*d;return s}let m=2*o,p=e-1;for(let d=0;d!==o;++d){let _=a[c+d],g=a[l+d],f=p*m+2*d,v=u[f],y=u[f+1],E=e*m+2*d,T=h[E],M=h[E+1],A=Bg(i,t,v,T,n);s[d]=om(A,_,y,M,g)}return s}};function om(r,e,t,i,n){let s=1-r;return s*s*s*e+3*s*s*r*t+3*s*r*r*i+r*r*r*n}function Fg(r,e,t,i,n){let s=1-r;return 3*s*s*(t-e)+6*s*r*(i-t)+3*r*r*(n-i)}function Bg(r,e,t,i,n){let s=(r-e)/(n-e);for(let a=0;a<8;a++){let o=om(s,e,t,i,n)-r;if(Math.abs(o)<1e-10)break;let l=Fg(s,e,t,i,n);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}var Kt=class{constructor(e,t,i,n){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Or(t,this.TimeBufferType),this.values=Or(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Or(e.times,Array),values:Or(e.values,Array)};let n=e.getInterpolation();n!==e.DefaultInterpolation&&(i.interpolation=n),go(e.settings)&&(i.settings={inTangents:Or(e.settings.inTangents,Array),outTangents:Or(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Ko(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Jo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Zo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Qo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break;case 2303:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(i);this.setInterpolation(this.DefaultInterpolation)}return Ie("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]+=e;go(this.settings)&&(Jd(this.settings.inTangents,e),Jd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]*=e;go(this.settings)&&(Kd(this.settings.inTangents,e),Kd(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,n=i.length,s=0,a=n-1;for(;s!==n&&i[s]<e;)++s;for(;a!==-1&&i[a]>t;)--a;if(++a,s!==0||a!==n){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Le("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,n=this.values,s=i.length;s===0&&(Le("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Le("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Le("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(n!==void 0&&zf(n))for(let o=0,l=n.length;o!==l;++o){let c=n[o];if(isNaN(c)){Le("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===2302,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o];if(c!==e[o+1]&&(o!==1||c!==e[0]))if(n)l=!0;else{let h=o*i,u=h-i,m=h+i;for(let p=0;p!==i;++p){let d=t[h+p];if(d!==t[u+p]||d!==t[m+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*i,u=a*i;for(let m=0;m!==i;++m)t[u+m]=t[h+m]}++a}}if(s>0){e[a]=e[s];for(let o=s*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);return i.createInterpolant=this.createInterpolant,go(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Jd(r,e){for(let t=0,i=r.length;t!==i;t+=2)r[t]+=e}function Kd(r,e){for(let t=0,i=r.length;t!==i;t+=2)r[t]*=e}Kt.prototype.ValueTypeName="",Kt.prototype.TimeBufferType=Float32Array,Kt.prototype.ValueBufferType=Float32Array,Kt.prototype.DefaultInterpolation=2301;var Sn=class extends Kt{constructor(e,t,i){super(e,t,i)}};Sn.prototype.ValueTypeName="bool",Sn.prototype.ValueBufferType=Array,Sn.prototype.DefaultInterpolation=2300,Sn.prototype.InterpolantFactoryMethodLinear=void 0,Sn.prototype.InterpolantFactoryMethodSmooth=void 0;var el=class extends Kt{constructor(e,t,i,n){super(e,t,i,n)}};el.prototype.ValueTypeName="color";var tl=class extends Kt{constructor(e,t,i,n){super(e,t,i,n)}};tl.prototype.ValueTypeName="number";var il=class extends wn{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(n-t),c=e*o;for(let h=c+o;c!==h;c+=4)Ht.slerpFlat(s,0,a,c-o,a,c,l);return s}},ha=class extends Kt{constructor(e,t,i,n){super(e,t,i,n)}InterpolantFactoryMethodLinear(e){return new il(this.times,this.values,this.getValueSize(),e)}};ha.prototype.ValueTypeName="quaternion",ha.prototype.InterpolantFactoryMethodSmooth=void 0;var Mn=class extends Kt{constructor(e,t,i){super(e,t,i)}};Mn.prototype.ValueTypeName="string",Mn.prototype.ValueBufferType=Array,Mn.prototype.DefaultInterpolation=2300,Mn.prototype.InterpolantFactoryMethodLinear=void 0,Mn.prototype.InterpolantFactoryMethodSmooth=void 0;var nl=class extends Kt{constructor(e,t,i,n){super(e,t,i,n)}};nl.prototype.ValueTypeName="vector";var rl=class{constructor(e,t,i){let n=this,s,a=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){l++,a===!1&&n.onStart!==void 0&&n.onStart(h,o,l),a=!0},this.itemEnd=function(h){o++,n.onProgress!==void 0&&n.onProgress(h,o,l),o===l&&(a=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),s?s(h):h},this.setURLModifier=function(h){return s=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,m=c.length;u<m;u+=2){let p=c[u],d=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},lm=new rl,sl=class{constructor(e){this.manager=e!==void 0?e:lm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(n,s){i.load(e,n,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};sl.DEFAULT_MATERIAL_NAME="__DEFAULT";var ua=class extends At{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ce(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var Hc=new ze,Qd=new w,ep=new w,al=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ie(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qi,this._frameExtents=new ie(1,1),this._viewportCount=1,this._viewports=[new nt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Qd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Qd),ep.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ep),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,n){Hc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Hc,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,a=n?n.z/s.x:1,o=n?n.w/s.y:1,l=n?n.x/s.x:0,c=n?n.y/s.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Hc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},_o=new w,vo=new Ht,Ri=new w,Zr=class extends At{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ze,this.projectionMatrix=new ze,this.projectionMatrixInverse=new ze,this.coordinateSystem=2e3,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(_o,vo,Ri),Ri.x===1&&Ri.y===1&&Ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_o,vo,Ri.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(_o,vo,Ri),Ri.x===1&&Ri.y===1&&Ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_o,vo,Ri.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},yn=new w,tp=new ie,ip=new ie,Jt=class extends Zr{constructor(e=50,t=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*yo*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*xo*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*yo*Math.atan(Math.tan(.5*xo*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){yn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(yn.x,yn.y).multiplyScalar(-e/yn.z),yn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(yn.x,yn.y).multiplyScalar(-e/yn.z)}getViewSize(e,t){return this.getViewBounds(e,tp,ip),t.subVectors(ip,tp)}setViewOffset(e,t,i,n,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*xo*this.fov)/this.zoom,i=2*t,n=this.aspect*i,s=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*n/l,t-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Kn=class extends Zr{constructor(e=-1,t=1,i=1,n=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=n,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,n,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,s=i-e,a=i+e,o=n+t,l=n-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},$c=class extends al{constructor(){super(new Kn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},da=class extends ua{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.target=new At,this.shadow=new $c}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},pa=class extends ua{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var pS=new ze,mS=new ze,fS=new ze;var Jr=class extends At{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new Jt(-90,1,e,t);n.layers=this.layers,this.add(n);let s=new Jt(-90,1,e,t);s.layers=this.layers,this.add(s);let a=new Jt(-90,1,e,t);a.layers=this.layers,this.add(a);let o=new Jt(-90,1,e,t);o.layers=this.layers,this.add(o);let l=new Jt(-90,1,e,t);l.layers=this.layers,this.add(l);let c=new Jt(-90,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,n,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===2e3)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==2001)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,u=e.getRenderTarget(),m=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),d=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;g=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(i,0,n),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,n),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,n),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,n),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,n),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=_,e.setRenderTarget(i,5,n),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,m,p),e.xr.enabled=d,i.texture.needsPMREMUpdate=!0}},ol=class extends Jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var gS=new w,_S=new Ht,vS=new w,xS=new w,yS=new w;var SS=new w,MS=new Ht,bS=new w,TS=new w;var zg=new RegExp("[\\[\\]\\.:\\/]","g"),cu="[^\\[\\]\\.:\\/]",kg="[^"+"\\[\\]\\.:\\/".replace("\\.","")+"]",Gg=/((?:WC+[\/:])*)/.source.replace("WC",cu),Vg=/(WCOD+)?/.source.replace("WCOD",kg),Hg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",cu),Wg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",cu),Xg=new RegExp("^"+Gg+Vg+Hg+Wg+"$"),jg=["material","materials","bones","map"],Zc=class{constructor(e,t,i){let n=i||lt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,n)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,s=i.length;n!==s;++n)i[n].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},lt=class r{constructor(e,t,i){this.path=t,this.parsedPath=i||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,i):new r(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(zg,"")}static parseTrackName(e){let t=Xg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let s=i.nodeName.substring(n+1);jg.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},n=i(e.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)e[t++]=i[n]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,n=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void Ie("PropertyBinding: No target node found for track: "+this.path+".");if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material)return void Le("PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void Le("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void Le("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void Le("PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void Le("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[i]===void 0)return void Le("PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[i]}if(c!==void 0){if(e[c]===void 0)return void Le("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let a=e[n];if(a===void 0)return void Le("PropertyBinding: Trying to update property for track: "+t.nodeName+"."+n+" but it wasn't found.",e);let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(n==="morphTargetInfluences"){if(!e.geometry)return void Le("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void Le("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};lt.Composite=Zc,lt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},lt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},lt.prototype.GetterByBindingType=[lt.prototype._getValue_direct,lt.prototype._getValue_array,lt.prototype._getValue_arrayElement,lt.prototype._getValue_toArray],lt.prototype.SetterByBindingTypeAndVersioning=[[lt.prototype._setValue_direct,lt.prototype._setValue_direct_setNeedsUpdate,lt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_array,lt.prototype._setValue_array_setNeedsUpdate,lt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_arrayElement,lt.prototype._setValue_arrayElement_setNeedsUpdate,lt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_fromArray,lt.prototype._setValue_fromArray_setNeedsUpdate,lt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ES=new Float32Array(1);var np=new ze,ma=class{constructor(e,t,i=0,n=1/0){this.ray=new bn(e,t),this.near=i,this.far=n,this.camera=null,this.layers=new kr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Le("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return np.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(np),this}intersectObject(e,t=!0,i=[]){return Jc(e,this,i,t),i.sort(rp),i}intersectObjects(e,t=!0,i=[]){for(let n=0,s=e.length;n<s;n++)Jc(e[n],this,i,t);return i.sort(rp),i}};function rp(r,e){return r.distance-e.distance}function Jc(r,e,t,i){let n=!0;if(r.layers.test(e.layers)&&r.raycast(e,t)===!1&&(n=!1),n===!0&&i===!0){let s=r.children;for(let a=0,o=s.length;a<o;a++)Jc(s[a],e,t,!0)}}var fu=class fu{constructor(e,t,i,n){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,n){let s=this.elements;return s[0]=e,s[2]=t,s[1]=i,s[3]=n,this}};fu.prototype.isMatrix2=!0;var Kc=fu,wS=new ie;var AS=new w,RS=new w,CS=new w,IS=new w,PS=new w,LS=new w,NS=new w;var DS=new w;var US=new w,OS=new ze,FS=new ze;var BS=new w,zS=new Ce,kS=new Ce;var GS=new w,VS=new w,HS=new w;var WS=new w,XS=new Zr;var jS=new li;var qS=new w;function hu(r,e,t,i){let n=qg(i);switch(t){case 1021:return r*e;case 1028:case 1029:return r*e/n.components*n.byteLength;case 1030:case 1031:return r*e*2/n.components*n.byteLength;case 1022:return r*e*3/n.components*n.byteLength;case 1023:case 1033:return r*e*4/n.components*n.byteLength;case 33776:case 33777:case 36196:case 37492:case 37488:case 37489:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:case 37496:case 37490:case 37491:case 37808:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(r,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(r,8)*Math.max(e,8)/2;case 37809:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:case 36285:case 36286:return Math.ceil(r/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(r/4)*Math.ceil(e/4)*8}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function qg(r){switch(r){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}})),typeof window<"u"&&(window.__THREE__?Ie("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Cm(){let r=null,e=!1,t=null,i=null;function n(s,a){i=r.requestAnimationFrame(n),t(s,a)}return{start:function(){e!==!0&&t!==null&&r!==null&&(i=r.requestAnimationFrame(n),e=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function $g(r){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let i=e.get(t);i&&(r.deleteBuffer(i.buffer),e.delete(t))},update:function(t,i){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let s=e.get(t);return void((!s||s.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let n=e.get(t);if(n===void 0)e.set(t,(function(s,a){let o=s.array,l=s.usage,c=o.byteLength,h=r.createBuffer(),u;if(r.bindBuffer(a,h),r.bufferData(a,o,l),s.onUploadCallback(),o instanceof Float32Array)u=r.FLOAT;else if(typeof Float16Array<"u"&&o instanceof Float16Array)u=r.HALF_FLOAT;else if(o instanceof Uint16Array)u=s.isFloat16BufferAttribute?r.HALF_FLOAT:r.UNSIGNED_SHORT;else if(o instanceof Int16Array)u=r.SHORT;else if(o instanceof Uint32Array)u=r.UNSIGNED_INT;else if(o instanceof Int32Array)u=r.INT;else if(o instanceof Int8Array)u=r.BYTE;else if(o instanceof Uint8Array)u=r.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);u=r.UNSIGNED_BYTE}return{buffer:h,type:u,bytesPerElement:o.BYTES_PER_ELEMENT,version:s.version,size:c}})(t,i));else if(n.version<t.version){if(n.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(s,a,o){let l=a.array,c=a.updateRanges;if(r.bindBuffer(o,s),c.length===0)r.bufferSubData(o,0,l);else{c.sort((u,m)=>u.start-m.start);let h=0;for(let u=1;u<c.length;u++){let m=c[h],p=c[u];p.start<=m.start+m.count+1?m.count=Math.max(m.count,p.start+p.count-m.start):(++h,c[h]=p)}c.length=h+1;for(let u=0,m=c.length;u<m;u++){let p=c[u];r.bufferSubData(o,p.start*l.BYTES_PER_ELEMENT,l,p.start,p.count)}a.clearUpdateRanges()}a.onUploadCallback()})(n.buffer,t,i),n.version=t.version}}}}var Zg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Jg=`#ifdef USE_ALPHAHASH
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
#endif`,Kg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,e0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,t0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,i0=`#ifdef USE_AOMAP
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
#endif`,n0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,r0=`#ifdef USE_BATCHING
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
#endif`,s0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,a0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,o0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,l0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,c0=`#ifdef USE_IRIDESCENCE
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
#endif`,h0=`#ifdef USE_BUMPMAP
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
#endif`,u0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,d0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,p0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,m0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,f0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,g0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,_0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,v0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,x0=`#define PI 3.141592653589793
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
} // validated`,y0=`vec3 transformedNormal = objectNormal;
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
#endif`,S0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,M0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,b0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,T0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,E0="gl_FragColor = linearToOutputTexel( gl_FragColor );",w0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,A0=`#ifdef USE_ENVMAP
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
#endif`,R0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,C0=`#ifdef USE_ENVMAP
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
#endif`,I0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,P0=`#ifdef USE_ENVMAP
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
#endif`,L0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,N0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,D0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,U0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,O0=`#ifdef USE_GRADIENTMAP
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
}`,F0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,B0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,z0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,k0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,G0=`#ifdef USE_ENVMAP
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
#endif`,V0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,H0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,W0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,X0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,j0=`PhysicalMaterial material;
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
#endif`,q0=`uniform sampler2D dfgLUT;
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
}`,Y0=`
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
#endif`,$0=`#if defined( RE_IndirectDiffuse )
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
#endif`,Z0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,J0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,K0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Q0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,e_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,t_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,i_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,n_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,r_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,s_=`#if defined( USE_POINTS_UV )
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
#endif`,a_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,o_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,l_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,c_=`#if defined( USE_MORPHCOLORS )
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
#endif`,h_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,u_=`#ifdef USE_MORPHTARGETS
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
#endif`,d_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,p_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,m_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,f_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,g_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,__=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,v_=`#ifdef USE_NORMALMAP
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
#endif`,x_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,y_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,S_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,M_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,b_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,T_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,E_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,w_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,A_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,R_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,C_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,I_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,P_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,L_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,N_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,D_=`float getShadowMask() {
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
}`,U_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,O_=`#ifdef USE_SKINNING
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
#endif`,F_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,B_=`#ifdef USE_SKINNING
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
#endif`,z_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,k_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,G_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,V_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,H_=`#ifdef USE_TRANSMISSION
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
#endif`,W_=`#ifdef USE_TRANSMISSION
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
#endif`,X_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,j_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,q_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Y_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,$_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Z_=`uniform sampler2D t2D;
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
}`,J_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,K_=`uniform float backgroundBlurriness;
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
}`,Q_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ev=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tv=`#include <common>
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
}`,iv=`#if DEPTH_PACKING == 3200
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
}`,nv=`#define DISTANCE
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
}`,rv=`#define DISTANCE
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
}`,sv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,av=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ov=`uniform float scale;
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
}`,lv=`uniform vec3 diffuse;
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
}`,cv=`#include <common>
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
}`,hv=`uniform vec3 diffuse;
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
}`,uv=`#define LAMBERT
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
}`,dv=`#define LAMBERT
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
}`,pv=`#define MATCAP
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
}`,mv=`#define MATCAP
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
}`,fv=`#define NORMAL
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
}`,gv=`#define NORMAL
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
}`,_v=`#define PHONG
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
}`,vv=`#define PHONG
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
}`,xv=`#define STANDARD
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
}`,yv=`#define STANDARD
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
}`,Sv=`#define TOON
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
}`,Mv=`#define TOON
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
}`,bv=`uniform float size;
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
}`,Tv=`uniform vec3 diffuse;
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
}`,Ev=`#include <common>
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
}`,wv=`uniform vec3 color;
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
}`,Av=`uniform float rotation;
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
}`,Rv=`uniform vec3 diffuse;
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
}`,He={alphahash_fragment:Zg,alphahash_pars_fragment:Jg,alphamap_fragment:Kg,alphamap_pars_fragment:Qg,alphatest_fragment:e0,alphatest_pars_fragment:t0,aomap_fragment:i0,aomap_pars_fragment:n0,batching_pars_vertex:r0,batching_vertex:s0,begin_vertex:a0,beginnormal_vertex:o0,bsdfs:l0,iridescence_fragment:c0,bumpmap_pars_fragment:h0,clipping_planes_fragment:u0,clipping_planes_pars_fragment:d0,clipping_planes_pars_vertex:p0,clipping_planes_vertex:m0,color_fragment:f0,color_pars_fragment:g0,color_pars_vertex:_0,color_vertex:v0,common:x0,defaultnormal_vertex:y0,displacementmap_pars_vertex:S0,displacementmap_vertex:M0,emissivemap_fragment:b0,emissivemap_pars_fragment:T0,colorspace_fragment:E0,colorspace_pars_fragment:w0,envmap_fragment:A0,envmap_common_pars_fragment:R0,envmap_pars_fragment:C0,envmap_pars_vertex:I0,envmap_physical_pars_fragment:G0,envmap_vertex:P0,fog_vertex:L0,fog_pars_vertex:N0,fog_fragment:D0,fog_pars_fragment:U0,gradientmap_pars_fragment:O0,lightmap_pars_fragment:F0,lights_lambert_fragment:B0,lights_lambert_pars_fragment:z0,lights_pars_begin:k0,lights_toon_fragment:V0,lights_toon_pars_fragment:H0,lights_phong_fragment:W0,lights_phong_pars_fragment:X0,lights_physical_fragment:j0,lights_physical_pars_fragment:q0,lights_fragment_begin:Y0,lights_fragment_maps:$0,lights_fragment_end:Z0,lightprobes_pars_fragment:J0,logdepthbuf_fragment:K0,logdepthbuf_pars_fragment:Q0,logdepthbuf_pars_vertex:e_,logdepthbuf_vertex:t_,map_fragment:i_,map_pars_fragment:n_,map_particle_fragment:r_,map_particle_pars_fragment:s_,metalnessmap_fragment:a_,metalnessmap_pars_fragment:o_,morphinstance_vertex:l_,morphcolor_vertex:c_,morphnormal_vertex:h_,morphtarget_pars_vertex:u_,morphtarget_vertex:d_,normal_fragment_begin:p_,normal_fragment_maps:m_,normal_pars_fragment:f_,normal_pars_vertex:g_,normal_vertex:__,normalmap_pars_fragment:v_,clearcoat_normal_fragment_begin:x_,clearcoat_normal_fragment_maps:y_,clearcoat_pars_fragment:S_,iridescence_pars_fragment:M_,opaque_fragment:b_,packing:T_,premultiplied_alpha_fragment:E_,project_vertex:w_,dithering_fragment:A_,dithering_pars_fragment:R_,roughnessmap_fragment:C_,roughnessmap_pars_fragment:I_,shadowmap_pars_fragment:P_,shadowmap_pars_vertex:L_,shadowmap_vertex:N_,shadowmask_pars_fragment:D_,skinbase_vertex:U_,skinning_pars_vertex:O_,skinning_vertex:F_,skinnormal_vertex:B_,specularmap_fragment:z_,specularmap_pars_fragment:k_,tonemapping_fragment:G_,tonemapping_pars_fragment:V_,transmission_fragment:H_,transmission_pars_fragment:W_,uv_pars_fragment:X_,uv_pars_vertex:j_,uv_vertex:q_,worldpos_vertex:Y_,background_vert:$_,background_frag:Z_,backgroundCube_vert:J_,backgroundCube_frag:K_,cube_vert:Q_,cube_frag:ev,depth_vert:tv,depth_frag:iv,distance_vert:nv,distance_frag:rv,equirect_vert:sv,equirect_frag:av,linedashed_vert:ov,linedashed_frag:lv,meshbasic_vert:cv,meshbasic_frag:hv,meshlambert_vert:uv,meshlambert_frag:dv,meshmatcap_vert:pv,meshmatcap_frag:mv,meshnormal_vert:fv,meshnormal_frag:gv,meshphong_vert:_v,meshphong_frag:vv,meshphysical_vert:xv,meshphysical_frag:yv,meshtoon_vert:Sv,meshtoon_frag:Mv,points_vert:bv,points_frag:Tv,shadow_vert:Ev,shadow_frag:wv,sprite_vert:Av,sprite_frag:Rv},de={common:{diffuse:{value:new Ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Fe}},envmap:{envMap:{value:null},envMapRotation:{value:new Fe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Fe},normalScale:{value:new ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ce(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0},uvTransform:{value:new Fe}},sprite:{diffuse:{value:new Ce(16777215)},opacity:{value:1},center:{value:new ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}}},Fi={basic:{uniforms:Ot([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.fog]),vertexShader:He.meshbasic_vert,fragmentShader:He.meshbasic_frag},lambert:{uniforms:Ot([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new Ce(0)},envMapIntensity:{value:1}}]),vertexShader:He.meshlambert_vert,fragmentShader:He.meshlambert_frag},phong:{uniforms:Ot([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new Ce(0)},specular:{value:new Ce(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:He.meshphong_vert,fragmentShader:He.meshphong_frag},standard:{uniforms:Ot([de.common,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.roughnessmap,de.metalnessmap,de.fog,de.lights,{emissive:{value:new Ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag},toon:{uniforms:Ot([de.common,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.gradientmap,de.fog,de.lights,{emissive:{value:new Ce(0)}}]),vertexShader:He.meshtoon_vert,fragmentShader:He.meshtoon_frag},matcap:{uniforms:Ot([de.common,de.bumpmap,de.normalmap,de.displacementmap,de.fog,{matcap:{value:null}}]),vertexShader:He.meshmatcap_vert,fragmentShader:He.meshmatcap_frag},points:{uniforms:Ot([de.points,de.fog]),vertexShader:He.points_vert,fragmentShader:He.points_frag},dashed:{uniforms:Ot([de.common,de.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:He.linedashed_vert,fragmentShader:He.linedashed_frag},depth:{uniforms:Ot([de.common,de.displacementmap]),vertexShader:He.depth_vert,fragmentShader:He.depth_frag},normal:{uniforms:Ot([de.common,de.bumpmap,de.normalmap,de.displacementmap,{opacity:{value:1}}]),vertexShader:He.meshnormal_vert,fragmentShader:He.meshnormal_frag},sprite:{uniforms:Ot([de.sprite,de.fog]),vertexShader:He.sprite_vert,fragmentShader:He.sprite_frag},background:{uniforms:{uvTransform:{value:new Fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:He.background_vert,fragmentShader:He.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Fe}},vertexShader:He.backgroundCube_vert,fragmentShader:He.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:He.cube_vert,fragmentShader:He.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:He.equirect_vert,fragmentShader:He.equirect_frag},distance:{uniforms:Ot([de.common,de.displacementmap,{referencePosition:{value:new w},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:He.distance_vert,fragmentShader:He.distance_frag},shadow:{uniforms:Ot([de.lights,de.fog,{color:{value:new Ce(0)},opacity:{value:1}}]),vertexShader:He.shadow_vert,fragmentShader:He.shadow_frag}};Fi.physical={uniforms:Ot([Fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Fe},clearcoatNormalScale:{value:new ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Fe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Fe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Fe},sheen:{value:0},sheenColor:{value:new Ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Fe},transmissionSamplerSize:{value:new ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Fe},attenuationDistance:{value:0},attenuationColor:{value:new Ce(0)},specularColor:{value:new Ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Fe},anisotropyVector:{value:new ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Fe}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag};var Ml={r:0,b:0,g:0},Cv=new ze,Im=new Fe;function Iv(r,e,t,i,n,s){let a=new Ce(0),o,l,c=n===!0?0:1,h=null,u=0,m=null;function p(_){let g=_.isScene===!0?_.background:null;if(g&&g.isTexture){let f=_.backgroundBlurriness>0;g=e.get(g,f)}return g}function d(_,g){_.getRGB(Ml,lu(r)),t.buffers.color.setClear(Ml.r,Ml.g,Ml.b,g,s)}return{getClearColor:function(){return a},setClearColor:function(_,g=1){a.set(_),c=g,d(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,d(a,c)},render:function(_){let g=!1,f=p(_);f===null?d(a,c):f&&f.isColor&&(d(f,1),g=!0);let v=r.xr.getEnvironmentBlendMode();v==="additive"?t.buffers.color.setClear(0,0,0,1,s):v==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(r.autoClear||g)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))},addToRenderList:function(_,g){let f=p(g);f&&f.isCubeTexture?(l===void 0&&(l=new Pt(new Si(1,1,1),new hi({name:"BackgroundCubeMaterial",uniforms:nr(Fi.backgroundCube.uniforms),vertexShader:Fi.backgroundCube.vertexShader,fragmentShader:Fi.backgroundCube.fragmentShader,side:Wt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(v,y,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=f,l.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Cv.makeRotationFromEuler(g.backgroundRotation)).transpose(),f.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Im),l.material.toneMapped=Ze.getTransfer(f.colorSpace)!==st,h===f&&u===f.version&&m===r.toneMapping||(l.material.needsUpdate=!0,h=f,u=f.version,m=r.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null)):f&&f.isTexture&&(o===void 0&&(o=new Pt(new En(2,2),new hi({name:"BackgroundMaterial",uniforms:nr(Fi.background.uniforms),vertexShader:Fi.background.vertexShader,fragmentShader:Fi.background.fragmentShader,side:Qr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(o)),o.material.uniforms.t2D.value=f,o.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,o.material.toneMapped=Ze.getTransfer(f.colorSpace)!==st,f.matrixAutoUpdate===!0&&f.updateMatrix(),o.material.uniforms.uvTransform.value.copy(f.matrix),h===f&&u===f.version&&m===r.toneMapping||(o.material.needsUpdate=!0,h=f,u=f.version,m=r.toneMapping),o.layers.enableAll(),_.unshift(o,o.geometry,o.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0)}}}function Pv(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),i={},n=c(null),s=n,a=!1;function o(f){return r.bindVertexArray(f)}function l(f){return r.deleteVertexArray(f)}function c(f){let v=[],y=[],E=[];for(let T=0;T<t;T++)v[T]=0,y[T]=0,E[T]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:v,enabledAttributes:y,attributeDivisors:E,object:f,attributes:{},index:null}}function h(){let f=s.newAttributes;for(let v=0,y=f.length;v<y;v++)f[v]=0}function u(f){m(f,0)}function m(f,v){let y=s.newAttributes,E=s.enabledAttributes,T=s.attributeDivisors;y[f]=1,E[f]===0&&(r.enableVertexAttribArray(f),E[f]=1),T[f]!==v&&(r.vertexAttribDivisor(f,v),T[f]=v)}function p(){let f=s.newAttributes,v=s.enabledAttributes;for(let y=0,E=v.length;y<E;y++)v[y]!==f[y]&&(r.disableVertexAttribArray(y),v[y]=0)}function d(f,v,y,E,T,M,A){A===!0?r.vertexAttribIPointer(f,v,y,T,M):r.vertexAttribPointer(f,v,y,E,T,M)}function _(){g(),a=!0,s!==n&&(s=n,o(s.object))}function g(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:function(f,v,y,E,T){let M=!1,A=(function(N,D,P,W){let L=W.wireframe===!0,k=i[D.id];k===void 0&&(k={},i[D.id]=k);let q=N.isInstancedMesh===!0?N.id:0,Q=k[q];Q===void 0&&(Q={},k[q]=Q);let j=Q[P.id];j===void 0&&(j={},Q[P.id]=j);let B=j[L];return B===void 0&&(B=c(r.createVertexArray()),j[L]=B),B})(f,E,y,v);s!==A&&(s=A,o(s.object)),M=(function(N,D,P,W){let L=s.attributes,k=D.attributes,q=0,Q=P.getAttributes();for(let j in Q)if(Q[j].location>=0){let B=L[j],V=k[j];if(V===void 0&&(j==="instanceMatrix"&&N.instanceMatrix&&(V=N.instanceMatrix),j==="instanceColor"&&N.instanceColor&&(V=N.instanceColor)),B===void 0||B.attribute!==V||V&&B.data!==V.data)return!0;q++}return s.attributesNum!==q||s.index!==W})(f,E,y,T),M&&(function(N,D,P,W){let L={},k=D.attributes,q=0,Q=P.getAttributes();for(let j in Q)if(Q[j].location>=0){let B=k[j];B===void 0&&(j==="instanceMatrix"&&N.instanceMatrix&&(B=N.instanceMatrix),j==="instanceColor"&&N.instanceColor&&(B=N.instanceColor));let V={};V.attribute=B,B&&B.data&&(V.data=B.data),L[j]=V,q++}s.attributes=L,s.attributesNum=q,s.index=W})(f,E,y,T),T!==null&&e.update(T,r.ELEMENT_ARRAY_BUFFER),(M||a)&&(a=!1,(function(N,D,P,W){h();let L=W.attributes,k=P.getAttributes(),q=D.defaultAttributeValues;for(let Q in k){let j=k[Q];if(j.location>=0){let B=L[Q];if(B===void 0&&(Q==="instanceMatrix"&&N.instanceMatrix&&(B=N.instanceMatrix),Q==="instanceColor"&&N.instanceColor&&(B=N.instanceColor)),B!==void 0){let V=B.normalized,ne=B.itemSize,_e=e.get(B);if(_e===void 0)continue;let Te=_e.buffer,$=_e.type,ae=_e.bytesPerElement,he=$===r.INT||$===r.UNSIGNED_INT||B.gpuType===_h;if(B.isInterleavedBufferAttribute){let oe=B.data,Me=oe.isInterleavedBuffer===!0?oe.stride:oe.itemSize,le=B.offset;if(oe.isInstancedInterleavedBuffer||oe.isInstancedBufferAttribute){for(let we=0;we<j.locationSize;we++)m(j.location+we,oe.meshPerAttribute);N.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let we=0;we<j.locationSize;we++)u(j.location+we);r.bindBuffer(r.ARRAY_BUFFER,Te);for(let we=0;we<j.locationSize;we++)d(j.location+we,ne/j.locationSize,$,V,Me*ae,(le+ne/j.locationSize*we)*ae,he)}else{if(B.isInstancedBufferAttribute){for(let oe=0;oe<j.locationSize;oe++)m(j.location+oe,B.meshPerAttribute);N.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let oe=0;oe<j.locationSize;oe++)u(j.location+oe);r.bindBuffer(r.ARRAY_BUFFER,Te);for(let oe=0;oe<j.locationSize;oe++)d(j.location+oe,ne/j.locationSize,$,V,ne*ae,ne/j.locationSize*oe*ae,he)}}else if(q!==void 0){let V=q[Q];if(V!==void 0)switch(V.length){case 2:r.vertexAttrib2fv(j.location,V);break;case 3:r.vertexAttrib3fv(j.location,V);break;case 4:r.vertexAttrib4fv(j.location,V);break;default:r.vertexAttrib1fv(j.location,V)}}}}p()})(f,v,y,E),T!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(T).buffer))},reset:_,resetDefaultState:g,dispose:function(){_();for(let f in i){let v=i[f];for(let y in v){let E=v[y];for(let T in E){let M=E[T];for(let A in M)l(M[A].object),delete M[A];delete E[T]}}delete i[f]}},releaseStatesOfGeometry:function(f){if(i[f.id]===void 0)return;let v=i[f.id];for(let y in v){let E=v[y];for(let T in E){let M=E[T];for(let A in M)l(M[A].object),delete M[A];delete E[T]}}delete i[f.id]},releaseStatesOfObject:function(f){for(let v in i){let y=i[v],E=f.isInstancedMesh===!0?f.id:0,T=y[E];if(T!==void 0){for(let M in T){let A=T[M];for(let N in A)l(A[N].object),delete A[N];delete T[M]}delete y[E],Object.keys(y).length===0&&delete i[v]}}},releaseStatesOfProgram:function(f){for(let v in i){let y=i[v];for(let E in y){let T=y[E];if(T[f.id]===void 0)continue;let M=T[f.id];for(let A in M)l(M[A].object),delete M[A];delete T[f.id]}}},initAttributes:h,enableAttribute:u,disableUnusedAttributes:p}}function Lv(r,e,t){let i;this.setMode=function(n){i=n},this.render=function(n,s){r.drawArrays(i,n,s),t.update(s,i,1)},this.renderInstances=function(n,s,a){a!==0&&(r.drawArraysInstanced(i,n,s,a),t.update(s,i,a))},this.renderMultiDraw=function(n,s,a){if(a===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,n,0,s,0,a);let o=0;for(let l=0;l<a;l++)o+=s[l];t.update(o,i,1)}}function Nv(r,e,t,i){let n;function s(h){if(h==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";h="mediump"}return h==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=t.precision!==void 0?t.precision:"highp",o=s(a);o!==a&&(Ie("WebGLRenderer:",a,"not supported, using",o,"instead."),a=o);let l=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),c=t.logarithmicDepthBuffer===!0&&l===!1;return t.reversedDepthBuffer===!0&&l===!1&&Ie("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&l===!0&&Ie("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled."),{isWebGL2:!0,getMaxAnisotropy:function(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let h=e.get("EXT_texture_filter_anisotropic");n=r.getParameter(h.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n},getMaxPrecision:s,textureFormatReadable:function(h){return h===nn||i.convert(h)===r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(h){let u=h===Ui&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(h!==Mi&&h!==tn&&!u&&i.convert(h)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))},precision:a,logarithmicDepthBuffer:c,reversedDepthBuffer:l,maxTextures:r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),maxVertexTextures:r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),maxTextureSize:r.getParameter(r.MAX_TEXTURE_SIZE),maxCubemapSize:r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:r.getParameter(r.MAX_VERTEX_ATTRIBS),maxVertexUniforms:r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:r.getParameter(r.MAX_VARYING_VECTORS),maxFragmentUniforms:r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),maxSamples:r.getParameter(r.MAX_SAMPLES),samples:r.getParameter(r.SAMPLES)}}function Dv(r){let e=this,t=null,i=0,n=!1,s=!1,a=new xi,o=new Fe,l={value:null,needsUpdate:!1};function c(h,u,m,p){let d=h!==null?h.length:0,_=null;if(d!==0){if(_=l.value,p!==!0||_===null){let g=m+4*d,f=u.matrixWorldInverse;o.getNormalMatrix(f),(_===null||_.length<g)&&(_=new Float32Array(g));for(let v=0,y=m;v!==d;++v,y+=4)a.copy(h[v]).applyMatrix4(f,o),a.normal.toArray(_,y),_[y+3]=a.constant}l.value=_,l.needsUpdate=!0}return e.numPlanes=d,e.numIntersection=0,_}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let m=h.length!==0||u||i!==0||n;return n=u,i=h.length,m},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,u){t=c(h,u,0)},this.setState=function(h,u,m){let p=h.clippingPlanes,d=h.clipIntersection,_=h.clipShadows,g=r.get(h);if(!n||p===null||p.length===0||s&&!_)s?c(null):(function(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0})();else{let f=s?0:i,v=4*f,y=g.clippingState||null;l.value=y,y=c(p,u,v,m);for(let E=0;E!==v;++E)y[E]=t[E];g.clippingState=y,this.numIntersection=d?this.numPlanes:0,this.numPlanes+=f}}}Im.set(-1,0,0,0,1,0,0,0,1);var Ma=class extends Qt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},n=[i,i,i,i,i,i];this.texture=new Js(n),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new Si(5,5,5),s=new hi({name:"CubemapFromEquirect",uniforms:nr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Wt,blending:Qn});s.uniforms.tEquirect.value=t;let a=new Pt(n,s),o=t.minFilter;return t.minFilter===Rn&&(t.minFilter=Gt),new Jr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,n=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,n);e.setRenderTarget(s)}};var Uv=new w,Ov=new Ce,Tl=class r{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Jr(1,10,null),this._boxMesh=new Pt(new Si(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,n=100,s={}){let{size:a=256,position:o=Uv}=s,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,m=l.autoClearColor,p=l.autoClearDepth,d=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(Ov));let g=new Jr(i,n,h);return g.position.copy(o),g.update(l,e),l.autoClear=u,l.autoClearColor=m,l.autoClearDepth=p,l.autoClearStencil=d,e.background=_,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=um(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(256,Jp(e))}_fromTexture(e,t){e.mapping===_a||e.mapping===ts?this._setSize(e.image.length===0?256:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=cm(e,!1,!1),i=Math.log2(e)-3;for(let n=0;n<=i;n++)t.texture.mipmaps.push({width:e>>n,height:e>>n});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=cm(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let n=this._boxMesh,s=this._cubeCamera;n.material=i,s.renderTarget=e,s.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),s.update(this._renderer,n),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===_a||e.mapping===ts?(this._cubemapMaterial===null&&(this._cubemapMaterial=um()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=hm()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Fv(),this._integrationMaterial=Bv());let t=this._cubeSize,i=e.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/16);for(let a=0;a<=i;a++){let o=r.lodToRoughness(a,i);if(a>i-3)s.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(256*Math.pow(o,4)))+.5:0;n.roughness.value=o,n.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=zv());let i=this._blurMaterial,n=i.uniforms,s=this._sourceTarget;n.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,n.envMap.value=s.texture,this._renderCube(e,0,i),n.envMap.value=e.texture,this._renderCube(s,0,i)}};function cm(r,e,t){return new Ma(r,{minFilter:Rn,generateMipmaps:e,type:Ui,colorSpace:yl,depthBuffer:t})}function ba(r,e,t){return new hi({name:r,uniforms:e,vertexShader:He.cube_vert,fragmentShader:t,side:Wt,blending:Qn,depthTest:!1,depthWrite:!1})}function Fv(){return ba("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES 256u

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
	`)}function Bv(){return ba("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:16}},`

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
	`)}function zv(){return ba("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES 20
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
	`)}function hm(){return ba("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function um(){return ba("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function kv(r){let e=new WeakMap,t=new WeakMap,i=null;function n(o,l){return l===hl?o.mapping=_a:l===ul&&(o.mapping=ts),o}function s(o){let l=o.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(o){let l=o.target;l.removeEventListener("dispose",a);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}return{get:function(o,l=!1){return o==null?null:l?(function(c){if(c&&c.isTexture&&c.isPMREMTexture!==!0){let h=c.mapping,u=h===hl||h===ul,m=h===_a||h===ts;if(u||m){let p=t.get(c),d=p!==void 0?p.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==d)return i===null&&(i=new Tl(r)),p=u?i.fromEquirectangular(c,p):i.fromCubemap(c,p),p.texture.pmremVersion=c.pmremVersion,t.set(c,p),p.texture;if(p!==void 0)return p.texture;{let _=c.image;return u&&_&&_.height>0||m&&_&&(function(g){let f=0,v=6;for(let y=0;y<v;y++)g[y]!==void 0&&f++;return f===v})(_)?(i===null&&(i=new Tl(r)),p=u?i.fromEquirectangular(c):i.fromCubemap(c),p.texture.pmremVersion=c.pmremVersion,t.set(c,p),c.addEventListener("dispose",a),p.texture):null}}}return c})(o):(function(c){if(c&&c.isTexture){let h=c.mapping;if(h===hl||h===ul){if(e.has(c))return n(e.get(c).texture,c.mapping);{let u=c.image;if(u&&u.height>0){let m=new Ma(u.height);return m.fromEquirectangularTexture(r,c),e.set(c,m),c.addEventListener("dispose",s),n(m.texture,c.mapping)}return null}}}return c})(o)},dispose:function(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}}}function Gv(r){let e={};function t(i){if(e[i]!==void 0)return e[i];let n=r.getExtension(i);return e[i]=n,n}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let n=t(i);return n===null&&Fs("WebGLRenderer: "+i+" extension not supported."),n}}}function Vv(r,e,t,i){let n={},s=new WeakMap,a=new FinalizationRegistry(h=>delete n[h]);function o(h){l(h.target)}function l(h){h.index!==null&&e.remove(h.index);for(let m in h.attributes)e.remove(h.attributes[m]);h.removeEventListener("dispose",o),delete n[h.id],a.unregister(h);let u=s.get(h);u&&(e.remove(u),s.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function c(h){let u=h.index,m=h.attributes.position,p=0;if(m===void 0)return;let d=u!==null?u.array.length:m.array.length/3-1,_=new(m.count>=65535?Xs:Ws)(6*Math.ceil(d/3),1),g=_.array;if(u!==null){let v=u.array;p=u.version;for(let y=0,E=0;y<d;y+=3){let T=v[y+0],M=v[y+1],A=v[y+2];g[E++]=T,g[E++]=M,g[E++]=M,g[E++]=A,g[E++]=A,g[E++]=T}}else{p=m.version;for(let v=0,y=0;v<d;v+=3){let E=v+0,T=v+1,M=v+2;g[y++]=E,g[y++]=T,g[y++]=T,g[y++]=M,g[y++]=M,g[y++]=E}}_.version=p;let f=s.get(h);f&&e.remove(f),s.set(h,_)}return{get:function(h,u){return n[u.id]!==void 0||(u.addEventListener("dispose",o),n[u.id]=new WeakRef(u),a.register(u,u.id,u),t.memory.geometries++),u},update:function(h){let u=h.attributes;for(let m in u)e.update(u[m],r.ARRAY_BUFFER)},getWireframeAttribute:function(h){let u=s.get(h);if(u){let m=h.index;m!==null&&u.version<m.version&&c(h)}else c(h);return s.get(h)},dispose:function(){for(let h in n){let u=n[h].deref();u!==void 0&&l(u)}}}}function Hv(r,e,t){let i,n,s;this.setMode=function(a){i=a},this.setIndex=function(a){n=a.type,s=a.bytesPerElement},this.render=function(a,o){r.drawElements(i,o,n,a*s),t.update(o,i,1)},this.renderInstances=function(a,o,l){l!==0&&(r.drawElementsInstanced(i,o,n,a*s,l),t.update(o,i,l))},this.renderMultiDraw=function(a,o,l){if(l===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,o,0,n,a,0,l);let c=0;for(let h=0;h<l;h++)c+=o[h];t.update(c,i,1)}}function Wv(r){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,i,n){switch(e.calls++,i){case r.TRIANGLES:e.triangles+=n*(t/3);break;case r.LINES:e.lines+=n*(t/2);break;case r.LINE_STRIP:e.lines+=n*(t-1);break;case r.LINE_LOOP:e.lines+=n*t;break;case r.POINTS:e.points+=n*t;break;default:Le("WebGLInfo: Unknown draw mode:",i)}}}}function Xv(r,e,t){let i=new WeakMap,n=new nt;return{update:function(s,a,o){let l=s.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=c!==void 0?c.length:0,u=i.get(a);if(u===void 0||u.count!==h){u!==void 0&&u.texture.dispose();let m=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,d=a.morphAttributes.color!==void 0,_=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],f=a.morphAttributes.color||[],v=0;m===!0&&(v=1),p===!0&&(v=2),d===!0&&(v=3);let y=a.attributes.position.count*v,E=1;y>e.maxTextureSize&&(E=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let T=new Float32Array(y*E*4*h),M=new Vs(T,y,E,h);M.type=tn,M.needsUpdate=!0;let A=4*v;for(let N=0;N<h;N++){let D=_[N],P=g[N],W=f[N],L=y*E*4*N;for(let k=0;k<D.count;k++){let q=k*A;m===!0&&(n.fromBufferAttribute(D,k),T[L+q+0]=n.x,T[L+q+1]=n.y,T[L+q+2]=n.z,T[L+q+3]=0),p===!0&&(n.fromBufferAttribute(P,k),T[L+q+4]=n.x,T[L+q+5]=n.y,T[L+q+6]=n.z,T[L+q+7]=0),d===!0&&(n.fromBufferAttribute(W,k),T[L+q+8]=n.x,T[L+q+9]=n.y,T[L+q+10]=n.z,T[L+q+11]=W.itemSize===4?n.w:1)}}u={count:h,texture:M,size:new ie(y,E)},i.set(a,u),a.addEventListener("dispose",function N(){M.dispose(),i.delete(a),a.removeEventListener("dispose",N)})}if(s.isInstancedMesh===!0&&s.morphTexture!==null)o.getUniforms().setValue(r,"morphTexture",s.morphTexture,t);else{let m=0;for(let d=0;d<l.length;d++)m+=l[d];let p=a.morphTargetsRelative?1:1-m;o.getUniforms().setValue(r,"morphTargetBaseInfluence",p),o.getUniforms().setValue(r,"morphTargetInfluences",l)}o.getUniforms().setValue(r,"morphTargetsTexture",u.texture,t),o.getUniforms().setValue(r,"morphTargetsTextureSize",u.size)}}}function jv(r,e,t,i,n){let s=new WeakMap;function a(o){let l=o.target;l.removeEventListener("dispose",a),i.releaseStatesOfObject(l),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:function(o){let l=n.render.frame,c=o.geometry,h=e.get(o,c);if(s.get(h)!==l&&(e.update(h),s.set(h,l)),o.isInstancedMesh&&(o.hasEventListener("dispose",a)===!1&&o.addEventListener("dispose",a),s.get(o)!==l&&(t.update(o.instanceMatrix,r.ARRAY_BUFFER),o.instanceColor!==null&&t.update(o.instanceColor,r.ARRAY_BUFFER),s.set(o,l))),o.isSkinnedMesh){let u=o.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return h},dispose:function(){s=new WeakMap}}}var qv={[hh]:"LINEAR_TONE_MAPPING",[uh]:"REINHARD_TONE_MAPPING",[dh]:"CINEON_TONE_MAPPING",[ph]:"ACES_FILMIC_TONE_MAPPING",[fh]:"AGX_TONE_MAPPING",[gh]:"NEUTRAL_TONE_MAPPING",[mh]:"CUSTOM_TONE_MAPPING"};function Yv(r,e,t,i,n,s){let a=new Qt(e,t,{type:r,depthBuffer:n,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new et;h.setAttribute("position",new Ne([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ne([0,2,0,0,2,0],2));let u=new qo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),m=new Pt(h,u),p=new Kn(-1,1,1,-1,0,1),d,_=null,g=null,f=!1,v=null,y=[],E=!1;this.setSize=function(T,M){a.setSize(T,M),o!==null&&o.setSize(T,M),l!==null&&l.setSize(T,M);for(let A=0;A<y.length;A++){let N=y[A];N.setSize&&N.setSize(T,M)}},this.setEffects=function(T){y=T,E=y.length>0&&y[0].isRenderPass===!0;let M=a.width,A=a.height;y.length>0&&o===null&&(o=new Qt(M,A,{type:Ui,depthBuffer:!1,stencilBuffer:!1}),l=new Qt(M,A,{type:Ui,depthBuffer:!1,stencilBuffer:!1}));let N=n===!0&&y.some(D=>D.needsDepthTexture===!0);N!==(a.depthTexture!==null)&&(N===!0&&c===null&&(c=new en(M,A),s===!0&&(c.format=In,c.type=er)),a.dispose(),a.depthTexture=N?c:null,a.resolveDepthBuffer=N,a.storeMultisampledDepthBuffer=N);for(let D=0;D<y.length;D++){let P=y[D];P.setSize&&P.setSize(M,A),N&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(T,M){if(f||T.toneMapping===Di&&y.length===0)return!1;if(v=M,M!==null){let A=M.width,N=M.height;a.width===A&&a.height===N||this.setSize(A,N)}return E===!1&&T.setRenderTarget(a),d=T.toneMapping,T.toneMapping=Di,!0},this.hasRenderPass=function(){return E},this.end=function(T,M){T.toneMapping=d,f=!0;let A=a,N=o;for(let D=0;D<y.length;D++){let P=y[D];P.enabled!==!1&&(P.render(T,N,A,M),P.needsSwap!==!1&&(A=N,N=N===o?l:o))}if(_!==T.outputColorSpace||g!==T.toneMapping){_=T.outputColorSpace,g=T.toneMapping,u.defines={},Ze.getTransfer(_)===st&&(u.defines.SRGB_TRANSFER="");let D=qv[g];D&&(u.defines[D]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=A.texture,T.setRenderTarget(v),T.render(m,p),v=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var Pm=new kt,Lm=new en(1,1),Nm=new Ks(1),Dm=new Vs,Um=new bo,Om=new Js,dm=[],pm=[],mm=new Float32Array(16),fm=new Float32Array(9),gm=new Float32Array(4);function rs(r,e,t){let i=r[0];if(i<=0||i>0)return r;let n=e*t,s=dm[n];if(s===void 0&&(s=new Float32Array(n),dm[n]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,r[a].toArray(s,o)}return s}function Mt(r,e){if(r.length!==e.length)return!1;for(let t=0,i=r.length;t<i;t++)if(r[t]!==e[t])return!1;return!0}function bt(r,e){for(let t=0,i=e.length;t<i;t++)r[t]=e[t]}function wl(r,e){let t=pm[e];t===void 0&&(t=new Int32Array(e),pm[e]=t);for(let i=0;i!==e;++i)t[i]=r.allocateTextureUnit();return t}function $v(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function Zv(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mt(t,e))return;r.uniform2fv(this.addr,e),bt(t,e)}}function Jv(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Mt(t,e))return;r.uniform3fv(this.addr,e),bt(t,e)}}function Kv(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mt(t,e))return;r.uniform4fv(this.addr,e),bt(t,e)}}function Qv(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(Mt(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),bt(t,e)}else{if(Mt(t,i))return;gm.set(i),r.uniformMatrix2fv(this.addr,!1,gm),bt(t,i)}}function ex(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(Mt(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),bt(t,e)}else{if(Mt(t,i))return;fm.set(i),r.uniformMatrix3fv(this.addr,!1,fm),bt(t,i)}}function tx(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(Mt(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),bt(t,e)}else{if(Mt(t,i))return;mm.set(i),r.uniformMatrix4fv(this.addr,!1,mm),bt(t,i)}}function ix(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function nx(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mt(t,e))return;r.uniform2iv(this.addr,e),bt(t,e)}}function rx(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mt(t,e))return;r.uniform3iv(this.addr,e),bt(t,e)}}function sx(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mt(t,e))return;r.uniform4iv(this.addr,e),bt(t,e)}}function ax(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function ox(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mt(t,e))return;r.uniform2uiv(this.addr,e),bt(t,e)}}function lx(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mt(t,e))return;r.uniform3uiv(this.addr,e),bt(t,e)}}function cx(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mt(t,e))return;r.uniform4uiv(this.addr,e),bt(t,e)}}function Al(r){return r.version===0&&(r.compareFunction=ru,r.needsUpdate=!0),r}function hx(r,e,t){let i=this.cache,n=t.allocateTextureUnit(),s;i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),s=this.type===r.SAMPLER_2D_SHADOW?Al(Lm):Pm,t.setTexture2D(e||s,n)}function ux(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTexture3D(e||Um,n)}function dx(r,e,t){let i=this.cache,n=t.allocateTextureUnit(),s;i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),s=this.type===r.SAMPLER_CUBE_SHADOW?Al(Nm):Om,t.setTextureCube(e||s,n)}function px(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTexture2DArray(e||Dm,n)}function mx(r){switch(r){case 5126:return $v;case 35664:return Zv;case 35665:return Jv;case 35666:return Kv;case 35674:return Qv;case 35675:return ex;case 35676:return tx;case 5124:case 35670:return ix;case 35667:case 35671:return nx;case 35668:case 35672:return rx;case 35669:case 35673:return sx;case 5125:return ax;case 36294:return ox;case 36295:return lx;case 36296:return cx;case 35678:case 36198:case 36298:case 36306:case 35682:return hx;case 35679:case 36299:case 36307:return ux;case 35680:case 36300:case 36308:case 36293:return dx;case 36289:case 36303:case 36311:case 36292:return px}}function fx(r,e){r.uniform1fv(this.addr,e)}function gx(r,e){let t=rs(e,this.size,2);r.uniform2fv(this.addr,t)}function _x(r,e){let t=rs(e,this.size,3);r.uniform3fv(this.addr,t)}function vx(r,e){let t=rs(e,this.size,4);r.uniform4fv(this.addr,t)}function xx(r,e){let t=rs(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function yx(r,e){let t=rs(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function Sx(r,e){let t=rs(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function Mx(r,e){r.uniform1iv(this.addr,e)}function bx(r,e){r.uniform2iv(this.addr,e)}function Tx(r,e){r.uniform3iv(this.addr,e)}function Ex(r,e){r.uniform4iv(this.addr,e)}function wx(r,e){r.uniform1uiv(this.addr,e)}function Ax(r,e){r.uniform2uiv(this.addr,e)}function Rx(r,e){r.uniform3uiv(this.addr,e)}function Cx(r,e){r.uniform4uiv(this.addr,e)}function Ix(r,e,t){let i=this.cache,n=e.length,s=wl(t,n),a;Mt(i,s)||(r.uniform1iv(this.addr,s),bt(i,s)),a=this.type===r.SAMPLER_2D_SHADOW?Al(Lm):Pm;for(let o=0;o!==n;++o)t.setTexture2D(e[o]||a,s[o])}function Px(r,e,t){let i=this.cache,n=e.length,s=wl(t,n);Mt(i,s)||(r.uniform1iv(this.addr,s),bt(i,s));for(let a=0;a!==n;++a)t.setTexture3D(e[a]||Um,s[a])}function Lx(r,e,t){let i=this.cache,n=e.length,s=wl(t,n),a;Mt(i,s)||(r.uniform1iv(this.addr,s),bt(i,s)),a=this.type===r.SAMPLER_CUBE_SHADOW?Al(Nm):Om;for(let o=0;o!==n;++o)t.setTextureCube(e[o]||a,s[o])}function Nx(r,e,t){let i=this.cache,n=e.length,s=wl(t,n);Mt(i,s)||(r.uniform1iv(this.addr,s),bt(i,s));for(let a=0;a!==n;++a)t.setTexture2DArray(e[a]||Dm,s[a])}function Dx(r){switch(r){case 5126:return fx;case 35664:return gx;case 35665:return _x;case 35666:return vx;case 35674:return xx;case 35675:return yx;case 35676:return Sx;case 5124:case 35670:return Mx;case 35667:case 35671:return bx;case 35668:case 35672:return Tx;case 35669:case 35673:return Ex;case 5125:return wx;case 36294:return Ax;case 36295:return Rx;case 36296:return Cx;case 35678:case 36198:case 36298:case 36306:case 35682:return Ix;case 35679:case 36299:case 36307:return Px;case 35680:case 36300:case 36308:case 36293:return Lx;case 36289:case 36303:case 36311:case 36292:return Nx}}var vu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=mx(t.type)}},xu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Dx(t.type)}},yu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let n=this.seq;for(let s=0,a=n.length;s!==a;++s){let o=n[s];o.setValue(e,t[o.id],i)}}},gu=/(\w+)(\])?(\[|\.)?/g;function _m(r,e){r.seq.push(e),r.map[e.id]=e}function Ux(r,e,t){let i=r.name,n=i.length;for(gu.lastIndex=0;;){let s=gu.exec(i),a=gu.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o|=0),c===void 0||c==="["&&a+2===n){_m(t,c===void 0?new vu(o,r,e):new xu(o,r,e));break}{let h=t.map[o];h===void 0&&(h=new yu(o),_m(t,h)),t=h}}}var ns=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a);Ux(o,e.getUniformLocation(t,o.name),this)}let n=[],s=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?n.push(a):s.push(a);n.length>0&&(this.seq=n.concat(s))}setValue(e,t,i,n){let s=this.map[t];s!==void 0&&s.setValue(e,i,n)}setOptional(e,t,i){let n=t[i];n!==void 0&&this.setValue(e,i,n)}static upload(e,t,i,n){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,n)}}static seqWithValue(e,t){let i=[];for(let n=0,s=e.length;n!==s;++n){let a=e[n];a.id in t&&i.push(a)}return i}};function vm(r,e,t){let i=r.createShader(e);return r.shaderSource(i,t),r.compileShader(i),i}var Ox=0;function Fx(r,e){let t=r.split(`
`),i=[],n=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=n;a<s;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var xm=new Fe;function Bx(r){Ze._getMatrix(xm,Ze.workingColorSpace,r);let e=`mat3( ${xm.elements.map(t=>t.toFixed(4))} )`;switch(Ze.getTransfer(r)){case tu:return[e,"LinearTransferOETF"];case st:return[e,"sRGBTransferOETF"];default:return Ie("WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function ym(r,e,t){let i=r.getShaderParameter(e,r.COMPILE_STATUS),n=(r.getShaderInfoLog(e)||"").trim();if(i&&n==="")return"";let s=/ERROR: 0:(\d+)/.exec(n);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+n+`

`+Fx(r.getShaderSource(e),a)}return n}function zx(r,e){let t=Bx(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var kx={[hh]:"Linear",[uh]:"Reinhard",[dh]:"Cineon",[ph]:"ACESFilmic",[fh]:"AgX",[gh]:"Neutral",[mh]:"Custom"};function Gx(r,e){let t=kx[e];return t===void 0?(Ie("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var bl=new w;function Vx(){return Ze.getLuminanceCoefficients(bl),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${bl.x.toFixed(4)}, ${bl.y.toFixed(4)}, ${bl.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Hx(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Sa).join(`
`)}function Wx(r){let e=[];for(let t in r){let i=r[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Xx(r,e){let t={},i=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let s=r.getActiveAttrib(e,n),a=s.name,o=1;s.type===r.FLOAT_MAT2&&(o=2),s.type===r.FLOAT_MAT3&&(o=3),s.type===r.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:r.getAttribLocation(e,a),locationSize:o}}return t}function Sa(r){return r!==""}function Sm(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Mm(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var jx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Su(r){return r.replace(jx,qx)}function qx(r,e){let t=He[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Su(t)}var Yx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bm(r){return r.replace(Yx,$x)}function $x(r,e,t,i){let n="";for(let s=parseInt(e);s<parseInt(t);s++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function Tm(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Zx={[fa]:"SHADOWMAP_TYPE_PCF",[Kr]:"SHADOWMAP_TYPE_VSM"};function Jx(r){return Zx[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Kx={[ts]:"ENVMAP_MODE_REFRACTION"};function Qx(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":Kx[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}var ey={[Rp]:"ENVMAP_BLENDING_MULTIPLY",[Cp]:"ENVMAP_BLENDING_MIX",[Ip]:"ENVMAP_BLENDING_ADD"};function ty(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":ey[r.combine]||"ENVMAP_BLENDING_NONE"}function iy(r,e,t,i){let n=r.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Jx(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Qx(t),u=ty(t),m=Hx(t),p=Wx(s),d=n.createProgram(),_,g,f=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Sa).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Sa).join(`
`),g.length>0&&(g+=`
`)):(_=[Tm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Sa).join(`
`),g=[Tm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Di?"#define TONE_MAPPING":"",t.toneMapping!==Di?He.tonemapping_pars_fragment:"",t.toneMapping!==Di?Gx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",He.colorspace_pars_fragment,zx("linearToOutputTexel",t.outputColorSpace),Vx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Sa).join(`
`)),a=Su(a),a=Sm(a,t),a=Mm(a,t),o=Su(o),o=Sm(o,t),o=Mm(o,t),a=bm(a),o=bm(o),t.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,_=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",t.glslVersion===su?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===su?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=f+_+a,y=f+g+o,E=vm(n,n.VERTEX_SHADER,v),T=vm(n,n.FRAGMENT_SHADER,y);function M(P){if(r.debug.checkShaderErrors){let W=n.getProgramInfoLog(d)||"",L=n.getShaderInfoLog(E)||"",k=n.getShaderInfoLog(T)||"",q=W.trim(),Q=L.trim(),j=k.trim(),B=!0,V=!0;if(n.getProgramParameter(d,n.LINK_STATUS)===!1)if(B=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(n,d,E,T);else{let ne=ym(n,E,"vertex"),_e=ym(n,T,"fragment");Le("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(d,n.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+q+`
`+ne+`
`+_e)}else q!==""?Ie("WebGLProgram: Program Info Log:",q):Q!==""&&j!==""||(V=!1);V&&(P.diagnostics={runnable:B,programLog:q,vertexShader:{log:Q,prefix:_},fragmentShader:{log:j,prefix:g}})}n.deleteShader(E),n.deleteShader(T),A=new ns(n,d),N=Xx(n,d)}let A,N;n.attachShader(d,E),n.attachShader(d,T),t.index0AttributeName!==void 0?n.bindAttribLocation(d,0,t.index0AttributeName):t.hasPositionAttribute===!0&&n.bindAttribLocation(d,0,"position"),n.linkProgram(d),this.getUniforms=function(){return A===void 0&&M(this),A},this.getAttributes=function(){return N===void 0&&M(this),N};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=n.getProgramParameter(d,37297)),D},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(d),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ox++,this.cacheKey=e,this.usedTimes=1,this.program=d,this.vertexShader=E,this.fragmentShader=T,this}var ny=0,Mu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let n=this._getShaderCacheForMaterial(e);return n.has(t)===!1&&(n.add(t),t.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new bu(e),t.set(e,i)),i}},bu=class{constructor(e){this.id=ny++,this.code=e,this.usedTimes=0}};function ry(r){return r===tr||r===vl||r===xl}function sy(r,e,t,i,n,s){let a=new kr,o=new Mu,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(d){return l.add(d),d===0?"uv":`uv${d}`}return{getParameters:function(d,_,g,f,v,y){let E=f.fog,T=v.geometry,M=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?f.environment:null,A=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,N=e.get(d.envMap||M,A),D=m[d.type],P=i.precision;d.precision!==null&&(P=i.getMaxPrecision(d.precision),P!==d.precision&&Ie("WebGLProgram.getParameters:",d.precision,"not supported, using",P,"instead."));let W=T.morphAttributes.position||T.morphAttributes.normal||T.morphAttributes.color,L=W!==void 0?W.length:0,k,q,Q,j,B=0;if(T.morphAttributes.position!==void 0&&(B=1),T.morphAttributes.normal!==void 0&&(B=2),T.morphAttributes.color!==void 0&&(B=3),D){let vt=Fi[D];k=vt.vertexShader,q=vt.fragmentShader}else{k=d.vertexShader,q=d.fragmentShader;let vt=o.getVertexShaderStage(d),Nt=o.getFragmentShaderStage(d);o.update(d,vt,Nt),Q=vt.id,j=Nt.id}let V=r.getRenderTarget(),ne=r.state.buffers.depth.getReversed(),_e=v.isInstancedMesh===!0,Te=v.isBatchedMesh===!0,$=!!d.map,ae=!!d.matcap,he=!!N,oe=he&&N.isPMREMTexture===!0,Me=!!d.aoMap,le=!!d.lightMap,we=!!d.bumpMap&&d.wireframe===!1,Pe=!!d.normalMap,De=!!d.displacementMap,ee=!!d.emissiveMap,se=!!d.metalnessMap,C=!!d.roughnessMap,Y=d.anisotropy>0,S=d.clearcoat>0,x=d.diffuseRoughness>0,R=d.dispersion>0,z=d.retroreflectivity>0,F=d.iridescence>0,H=d.sheen>0,K=d.transmission>0,I=Y&&!!d.anisotropyMap,J=S&&!!d.clearcoatMap,ue=S&&!!d.clearcoatNormalMap,fe=S&&!!d.clearcoatRoughnessMap,te=x&&!!d.diffuseRoughnessMap,ke=F&&!!d.iridescenceMap,ve=F&&!!d.iridescenceThicknessMap,ye=H&&!!d.sheenColorMap,it=H&&!!d.sheenRoughnessMap,Je=!!d.specularMap,me=!!d.specularColorMap,Ae=!!d.specularIntensityMap,Ve=K&&!!d.transmissionMap,_t=K&&!!d.thicknessMap,rt=!!d.gradientMap,dt=!!d.alphaMap,pt=d.alphaTest>0,be=!!d.alphaHash,qe=!!d.extensions,Xe=Di;d.toneMapped&&(V!==null&&V.isXRRenderTarget!==!0||(Xe=r.toneMapping));let Lt=oe?N.isCompressedCubeTexture?N.image[0].mipmaps:N.mipmaps:null,Tt={shaderID:D,shaderType:d.type,shaderName:d.name,vertexShader:k,fragmentShader:q,defines:d.defines,customVertexShaderID:Q,customFragmentShaderID:j,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:P,batching:Te,batchingColor:Te&&v._colorsTexture!==null,instancing:_e,instancingColor:_e&&v.instanceColor!==null,instancingMorph:_e&&v.morphTexture!==null,outputColorSpace:V===null?r.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:Ze.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:$,matcap:ae,envMap:he,envMapMode:he&&N.mapping,envMapPMREM:oe,envMapMaxLod:oe?Lt.length-1:null,envMapSize:oe?Lt[0].width:null,aoMap:Me,lightMap:le,bumpMap:we,normalMap:Pe,displacementMap:De,emissiveMap:ee,normalMapObjectSpace:Pe&&d.normalMapType===Gp,normalMapTangentSpace:Pe&&d.normalMapType===Qh,packedNormalMap:Pe&&d.normalMapType===Qh&&ry(d.normalMap.format),metalnessMap:se,roughnessMap:C,anisotropy:Y,anisotropyMap:I,clearcoat:S,clearcoatMap:J,clearcoatNormalMap:ue,clearcoatRoughnessMap:fe,diffuseRoughness:x,diffuseRoughnessMap:te,dispersion:R,retroreflection:z,iridescence:F,iridescenceMap:ke,iridescenceThicknessMap:ve,sheen:H,sheenColorMap:ye,sheenRoughnessMap:it,specularMap:Je,specularColorMap:me,specularIntensityMap:Ae,transmission:K,transmissionMap:Ve,thicknessMap:_t,gradientMap:rt,opaque:d.transparent===!1&&d.blending===ga&&d.alphaToCoverage===!1,alphaMap:dt,alphaTest:pt,alphaHash:be,combine:d.combine,mapUv:$&&p(d.map.channel),aoMapUv:Me&&p(d.aoMap.channel),lightMapUv:le&&p(d.lightMap.channel),bumpMapUv:we&&p(d.bumpMap.channel),normalMapUv:Pe&&p(d.normalMap.channel),displacementMapUv:De&&p(d.displacementMap.channel),emissiveMapUv:ee&&p(d.emissiveMap.channel),metalnessMapUv:se&&p(d.metalnessMap.channel),roughnessMapUv:C&&p(d.roughnessMap.channel),anisotropyMapUv:I&&p(d.anisotropyMap.channel),clearcoatMapUv:J&&p(d.clearcoatMap.channel),clearcoatNormalMapUv:ue&&p(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:fe&&p(d.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:te&&p(d.diffuseRoughnessMap.channel),iridescenceMapUv:ke&&p(d.iridescenceMap.channel),iridescenceThicknessMapUv:ve&&p(d.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&p(d.sheenColorMap.channel),sheenRoughnessMapUv:it&&p(d.sheenRoughnessMap.channel),specularMapUv:Je&&p(d.specularMap.channel),specularColorMapUv:me&&p(d.specularColorMap.channel),specularIntensityMapUv:Ae&&p(d.specularIntensityMap.channel),transmissionMapUv:Ve&&p(d.transmissionMap.channel),thicknessMapUv:_t&&p(d.thicknessMap.channel),alphaMapUv:dt&&p(d.alphaMap.channel),vertexTangents:!!T.attributes.tangent&&(Pe||Y),vertexNormals:!!T.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!T.attributes.color&&T.attributes.color.itemSize===4,pointsUvs:v.isPoints===!0&&!!T.attributes.uv&&($||dt),fog:!!E,useFog:d.fog===!0,fogExp2:!!E&&E.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||T.attributes.normal===void 0&&Pe===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ne,skinning:v.isSkinnedMesh===!0,hasPositionAttribute:T.attributes.position!==void 0,morphTargets:T.morphAttributes.position!==void 0,morphNormals:T.morphAttributes.normal!==void 0,morphColors:T.morphAttributes.color!==void 0,morphTargetsCount:L,morphTextureStride:B,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numLightProbeGrids:y.filter(vt=>vt.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:d.dithering,shadowMapEnabled:r.shadowMap.enabled&&g.length>0,shadowMapType:r.shadowMap.type,toneMapping:Xe,decodeVideoTexture:$&&d.map.isVideoTexture===!0&&Ze.getTransfer(d.map.colorSpace)===st,decodeVideoTextureEmissive:ee&&d.emissiveMap.isVideoTexture===!0&&Ze.getTransfer(d.emissiveMap.colorSpace)===st,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===ti,flipSided:d.side===Wt,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:qe&&d.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qe&&d.extensions.multiDraw===!0||Te)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return Tt.vertexUv1s=l.has(1),Tt.vertexUv2s=l.has(2),Tt.vertexUv3s=l.has(3),l.clear(),Tt},getProgramCacheKey:function(d){let _=[];if(d.shaderID?_.push(d.shaderID):(_.push(d.customVertexShaderID),_.push(d.customFragmentShaderID)),d.defines!==void 0)for(let g in d.defines)_.push(g),_.push(d.defines[g]);return d.isRawShaderMaterial===!1&&((function(g,f){g.push(f.precision),g.push(f.outputColorSpace),g.push(f.envMapMode),g.push(f.envMapPMREM),g.push(f.envMapMaxLod),g.push(f.envMapSize),g.push(f.mapUv),g.push(f.alphaMapUv),g.push(f.lightMapUv),g.push(f.aoMapUv),g.push(f.bumpMapUv),g.push(f.normalMapUv),g.push(f.displacementMapUv),g.push(f.emissiveMapUv),g.push(f.metalnessMapUv),g.push(f.roughnessMapUv),g.push(f.anisotropyMapUv),g.push(f.clearcoatMapUv),g.push(f.clearcoatNormalMapUv),g.push(f.clearcoatRoughnessMapUv),g.push(f.diffuseRoughnessMapUv),g.push(f.iridescenceMapUv),g.push(f.iridescenceThicknessMapUv),g.push(f.sheenColorMapUv),g.push(f.sheenRoughnessMapUv),g.push(f.specularMapUv),g.push(f.specularColorMapUv),g.push(f.specularIntensityMapUv),g.push(f.transmissionMapUv),g.push(f.thicknessMapUv),g.push(f.combine),g.push(f.fogExp2),g.push(f.sizeAttenuation),g.push(f.morphTargetsCount),g.push(f.numSunLights),g.push(f.numDirLights),g.push(f.numPointLights),g.push(f.numSpotLights),g.push(f.numSpotLightMaps),g.push(f.numHemiLights),g.push(f.numRectAreaLights),g.push(f.numSunLightShadows),g.push(f.numDirLightShadows),g.push(f.numPointLightShadows),g.push(f.numSpotLightShadows),g.push(f.numSpotLightShadowsWithMaps),g.push(f.numLightProbes),g.push(f.numLightProbeGrids),g.push(f.shadowMapType),g.push(f.toneMapping),g.push(f.numClippingPlanes),g.push(f.numClipIntersection),g.push(f.depthPacking)})(_,d),(function(g,f){a.disableAll(),f.instancing&&a.enable(0),f.instancingColor&&a.enable(1),f.instancingMorph&&a.enable(2),f.matcap&&a.enable(3),f.envMap&&a.enable(4),f.normalMapObjectSpace&&a.enable(5),f.normalMapTangentSpace&&a.enable(6),f.clearcoat&&a.enable(7),f.iridescence&&a.enable(8),f.alphaTest&&a.enable(9),f.vertexColors&&a.enable(10),f.vertexAlphas&&a.enable(11),f.vertexUv1s&&a.enable(12),f.vertexUv2s&&a.enable(13),f.vertexUv3s&&a.enable(14),f.vertexTangents&&a.enable(15),f.anisotropy&&a.enable(16),f.alphaHash&&a.enable(17),f.batching&&a.enable(18),f.dispersion&&a.enable(19),f.retroreflection&&a.enable(24),f.diffuseRoughness&&a.enable(25),f.batchingColor&&a.enable(20),f.gradientMap&&a.enable(21),f.packedNormalMap&&a.enable(22),f.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),f.fog&&a.enable(0),f.useFog&&a.enable(1),f.flatShading&&a.enable(2),f.logarithmicDepthBuffer&&a.enable(3),f.reversedDepthBuffer&&a.enable(4),f.skinning&&a.enable(5),f.morphTargets&&a.enable(6),f.morphNormals&&a.enable(7),f.morphColors&&a.enable(8),f.premultipliedAlpha&&a.enable(9),f.shadowMapEnabled&&a.enable(10),f.doubleSided&&a.enable(11),f.flipSided&&a.enable(12),f.useDepthPacking&&a.enable(13),f.dithering&&a.enable(14),f.transmission&&a.enable(15),f.sheen&&a.enable(16),f.opaque&&a.enable(17),f.pointsUvs&&a.enable(18),f.decodeVideoTexture&&a.enable(19),f.decodeVideoTextureEmissive&&a.enable(20),f.alphaToCoverage&&a.enable(21),f.numLightProbeGrids>0&&a.enable(22),f.hasPositionAttribute&&a.enable(23),g.push(a.mask)})(_,d),_.push(r.outputColorSpace)),_.push(d.customProgramCacheKey),_.join()},getUniforms:function(d){let _=m[d.type],g;if(_){let f=Fi[_];g=am.clone(f.uniforms)}else g=d.uniforms;return g},acquireProgram:function(d,_){let g=h.get(_);return g!==void 0?++g.usedTimes:(g=new iy(r,_,d,n),c.push(g),h.set(_,g)),g},releaseProgram:function(d){if(--d.usedTimes===0){let _=c.indexOf(d);c[_]=c[c.length-1],c.pop(),h.delete(d.cacheKey),d.destroy()}},releaseShaderCache:function(d){o.remove(d)},programs:c,dispose:function(){o.dispose()}}}function ay(){let r=new WeakMap;return{has:function(e){return r.has(e)},get:function(e){let t=r.get(e);return t===void 0&&(t={},r.set(e,t)),t},remove:function(e){r.delete(e)},update:function(e,t,i){r.get(e)[t]=i},dispose:function(){r=new WeakMap}}}function oy(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.materialVariant!==e.materialVariant?r.materialVariant-e.materialVariant:r.z!==e.z?r.z-e.z:r.id-e.id}function Em(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function wm(){let r=[],e=0,t=[],i=[],n=[];function s(o){let l=0;return o.isInstancedMesh&&(l+=2),o.isSkinnedMesh&&(l+=1),l}function a(o,l,c,h,u,m){let p=r[e];return p===void 0?(p={id:o.id,object:o,geometry:l,material:c,materialVariant:s(o),groupOrder:h,renderOrder:o.renderOrder,z:u,group:m},r[e]=p):(p.id=o.id,p.object=o,p.geometry=l,p.material=c,p.materialVariant=s(o),p.groupOrder=h,p.renderOrder=o.renderOrder,p.z=u,p.group=m),e++,p}return{opaque:t,transmissive:i,transparent:n,init:function(){e=0,t.length=0,i.length=0,n.length=0},push:function(o,l,c,h,u,m,p){p.reversedDepth===!0&&(u=-u);let d=a(o,l,c,h,u,m);c.transmission>0?i.push(d):c.transparent===!0?n.push(d):t.push(d)},unshift:function(o,l,c,h,u,m){let p=a(o,l,c,h,u,m);c.transmission>0?i.unshift(p):c.transparent===!0?n.unshift(p):t.unshift(p)},finish:function(){for(let o=e,l=r.length;o<l;o++){let c=r[o];if(c.id===null)break;c.id=null,c.object=null,c.geometry=null,c.material=null,c.group=null}},sort:function(o,l){t.length>1&&t.sort(o||oy),i.length>1&&i.sort(l||Em),n.length>1&&n.sort(l||Em)}}}function ly(){let r=new WeakMap;return{get:function(e,t){let i=r.get(e),n;return i===void 0?(n=new wm,r.set(e,[n])):t>=i.length?(n=new wm,i.push(n)):n=i[t],n},dispose:function(){r=new WeakMap}}}function cy(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new w,color:new Ce};break;case"SpotLight":t={position:new w,direction:new w,color:new Ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new w,color:new Ce,distance:0,decay:0};break;case"HemisphereLight":t={direction:new w,skyColor:new Ce,groundColor:new Ce};break;case"RectAreaLight":t={color:new Ce,position:new w,halfWidth:new w,halfHeight:new w}}return r[e.id]=t,t}}}function hy(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie,shadowCameraNear:1,shadowCameraFar:1e3}}return r[e.id]=t,t}}}var uy=0;function dy(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function py(r){let e=new cy,t=hy(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)i.probe.push(new w);let n=new w,s=new ze,a=new ze;return{setup:function(o){let l=0,c=0,h=0;for(let P=0;P<9;P++)i.probe[P].set(0,0,0);let u=0,m=0,p=0,d=0,_=0,g=0,f=0,v=0,y=0,E=0,T=0,M=0,A=0,N=0;o.sort(dy);for(let P=0,W=o.length;P<W;P++){let L=o[P],k=L.color,q=L.intensity,Q=L.distance,j=null;if(L.shadow&&L.shadow.map&&(j=L.shadow.map.texture.format===tr?L.shadow.map.texture:L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)l+=k.r*q,c+=k.g*q,h+=k.b*q;else if(L.isLightProbe){for(let B=0;B<9;B++)i.probe[B].addScaledVector(L.sh.coefficients[B],q);N++}else if(L.isSunLight){let B=e.get(L);if(B.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let V=L.shadow,ne=t.get(L);ne.shadowIntensity=V.intensity,ne.shadowBias=V.bias,ne.shadowNormalBias=V.normalBias,ne.shadowRadius=V.radius,ne.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),i.sunShadow[m]=ne,i.sunShadowMap[m]=j;let _e=V.getViewportCount();for(let Te=0;Te<_e;Te++)i.sunShadowMatrix[p+Te]=V.getMatrix(Te),i.sunShadowCascade[p+Te]=V._cascadeData[Te];p+=_e,m++}i.sun[u]=B,u++}else if(L.isDirectionalLight){let B=e.get(L);if(B.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let V=L.shadow,ne=t.get(L);ne.shadowIntensity=V.intensity,ne.shadowBias=V.bias,ne.shadowNormalBias=V.normalBias,ne.shadowRadius=V.radius,ne.shadowMapSize=V.mapSize,i.directionalShadow[d]=ne,i.directionalShadowMap[d]=j,i.directionalShadowMatrix[d]=L.shadow.matrix,y++}i.directional[d]=B,d++}else if(L.isSpotLight){let B=e.get(L);B.position.setFromMatrixPosition(L.matrixWorld),B.color.copy(k).multiplyScalar(q),B.distance=Q,B.coneCos=Math.cos(L.angle),B.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),B.decay=L.decay,i.spot[g]=B;let V=L.shadow;if(L.map&&(i.spotLightMap[M]=L.map,M++,V.updateMatrices(L),L.castShadow&&A++),i.spotLightMatrix[g]=V.matrix,L.castShadow){let ne=t.get(L);ne.shadowIntensity=V.intensity,ne.shadowBias=V.bias,ne.shadowNormalBias=V.normalBias,ne.shadowRadius=V.radius,ne.shadowMapSize=V.mapSize,i.spotShadow[g]=ne,i.spotShadowMap[g]=j,T++}g++}else if(L.isRectAreaLight){let B=e.get(L);B.color.copy(k).multiplyScalar(q),B.halfWidth.set(.5*L.width,0,0),B.halfHeight.set(0,.5*L.height,0),i.rectArea[f]=B,f++}else if(L.isPointLight){let B=e.get(L);if(B.color.copy(L.color).multiplyScalar(L.intensity),B.distance=L.distance,B.decay=L.decay,L.castShadow){let V=L.shadow,ne=t.get(L);ne.shadowIntensity=V.intensity,ne.shadowBias=V.bias,ne.shadowNormalBias=V.normalBias,ne.shadowRadius=V.radius,ne.shadowMapSize=V.mapSize,ne.shadowCameraNear=V.camera.near,ne.shadowCameraFar=V.camera.far,i.pointShadow[_]=ne,i.pointShadowMap[_]=j,i.pointShadowMatrix[_]=L.shadow.matrix,E++}i.point[_]=B,_++}else if(L.isHemisphereLight){let B=e.get(L);B.skyColor.copy(L.color).multiplyScalar(q),B.groundColor.copy(L.groundColor).multiplyScalar(q),i.hemi[v]=B,v++}}f>0&&(r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=de.LTC_FLOAT_1,i.rectAreaLTC2=de.LTC_FLOAT_2):(i.rectAreaLTC1=de.LTC_HALF_1,i.rectAreaLTC2=de.LTC_HALF_2)),i.ambient[0]=l,i.ambient[1]=c,i.ambient[2]=h;let D=i.hash;D.sunLength===u&&D.directionalLength===d&&D.pointLength===_&&D.spotLength===g&&D.rectAreaLength===f&&D.hemiLength===v&&D.numSunShadows===m&&D.numDirectionalShadows===y&&D.numPointShadows===E&&D.numSpotShadows===T&&D.numSpotMaps===M&&D.numLightProbes===N||(i.sun.length=u,i.directional.length=d,i.spot.length=g,i.rectArea.length=f,i.point.length=_,i.hemi.length=v,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=p,i.sunShadowCascade.length=p,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.directionalShadowMatrix.length=y,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=T,i.spotShadowMap.length=T,i.spotLightMatrix.length=T+M-A,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=N,D.sunLength=u,D.directionalLength=d,D.pointLength=_,D.spotLength=g,D.rectAreaLength=f,D.hemiLength=v,D.numSunShadows=m,D.numDirectionalShadows=y,D.numPointShadows=E,D.numSpotShadows=T,D.numSpotMaps=M,D.numLightProbes=N,i.version=uy++)},setupView:function(o,l){let c=0,h=0,u=0,m=0,p=0,d=0,_=l.matrixWorldInverse;for(let g=0,f=o.length;g<f;g++){let v=o[g];if(v.isSunLight){let y=i.sun[c];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(_),c++}else if(v.isDirectionalLight){let y=i.directional[h];y.direction.setFromMatrixPosition(v.matrixWorld),n.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(n),y.direction.transformDirection(_),h++}else if(v.isSpotLight){let y=i.spot[m];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(_),y.direction.setFromMatrixPosition(v.matrixWorld),n.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(n),y.direction.transformDirection(_),m++}else if(v.isRectAreaLight){let y=i.rectArea[p];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(_),a.identity(),s.copy(v.matrixWorld),s.premultiply(_),a.extractRotation(s),y.halfWidth.set(.5*v.width,0,0),y.halfHeight.set(0,.5*v.height,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),p++}else if(v.isPointLight){let y=i.point[u];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(_),u++}else if(v.isHemisphereLight){let y=i.hemi[d];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(_),d++}}},state:i}}function Am(r){let e=new py(r),t=[],i=[],n=[],s={lightsArray:t,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:function(a){s.camera=a,t.length=0,i.length=0,n.length=0},state:s,setupLights:function(){e.setup(t),n.sort((a,o)=>a.priority-o.priority||a.id-o.id)},setupLightsView:function(a){e.setupView(t,a)},pushLight:function(a){a.isLightProbeGrid?n.push(a):t.push(a)},pushShadow:function(a){i.push(a)}}}function my(r){let e=new WeakMap;return{get:function(t,i=0){let n=e.get(t),s;return n===void 0?(s=new Am(r),e.set(t,[s])):i>=n.length?(s=new Am(r),n.push(s)):s=n[i],s},dispose:function(){e=new WeakMap}}}var fy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,gy=`uniform sampler2D shadow_pass;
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
}`,_y=[new w(1,0,0),new w(-1,0,0),new w(0,1,0),new w(0,-1,0),new w(0,0,1),new w(0,0,-1)],vy=[new w(0,-1,0),new w(0,-1,0),new w(0,0,1),new w(0,0,-1),new w(0,-1,0),new w(0,-1,0)],Rm=new ze,ya=new w,_u=new w;function xy(r,e,t){let i=new Qi,n=new ie,s=new ie,a=new nt,o=new Yo,l=new $o,c={},h=t.maxTextureSize,u={[Qr]:Wt,[Wt]:Qr,[ti]:ti},m=new hi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ie},radius:{value:4}},vertexShader:fy,fragmentShader:gy}),p=m.clone();p.defines.HORIZONTAL_PASS=1;let d=new et;d.setAttribute("position",new Rt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Pt(d,m),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fa;let f=this.type;function v(M,A){let N=e.update(_);m.defines.VSM_SAMPLES!==M.blurSamples&&(m.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,m.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null?M.mapPass=new Qt(n.x,n.y,{format:tr,type:Ui}):M.mapPass.width===M.map.width&&M.mapPass.height===M.map.height||M.mapPass.setSize(M.map.width,M.map.height),m.uniforms.shadow_pass.value=M.map.depthTexture,m.uniforms.resolution.value.set(M.map.width,M.map.height),m.uniforms.radius.value=M.radius,r.setRenderTarget(M.mapPass),r.clear(),r.renderBufferDirect(A,null,N,m,_,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value.set(M.map.width,M.map.height),p.uniforms.radius.value=M.radius,r.setRenderTarget(M.map),r.clear(),r.renderBufferDirect(A,null,N,p,_,null)}function y(M,A,N,D){let P=null,W=N.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(W!==void 0)P=W;else if(P=N.isPointLight===!0?l:o,r.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let L=P.uuid,k=A.uuid,q=c[L];q===void 0&&(q={},c[L]=q);let Q=q[k];Q===void 0&&(Q=P.clone(),q[k]=Q,A.addEventListener("dispose",T)),P=Q}return P.visible=A.visible,P.wireframe=A.wireframe,P.side=D===Kr?A.shadowSide!==null?A.shadowSide:A.side:A.shadowSide!==null?A.shadowSide:u[A.side],P.alphaMap=A.alphaMap,P.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,P.map=A.map,P.clipShadows=A.clipShadows,P.clippingPlanes=A.clippingPlanes,P.clipIntersection=A.clipIntersection,P.displacementMap=A.displacementMap,P.displacementScale=A.displacementScale,P.displacementBias=A.displacementBias,P.wireframeLinewidth=A.wireframeLinewidth,P.linewidth=A.linewidth,N.isPointLight===!0&&P.isMeshDistanceMaterial===!0&&(r.properties.get(P).light=N),P}function E(M,A,N,D,P,W){if(M.visible===!1)return;if(M.layers.test(P)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&W===Kr)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,M.matrixWorld);let k=e.update(M),q=M.material;if(Array.isArray(q)){let Q=k.groups;for(let j=0,B=Q.length;j<B;j++){let V=Q[j],ne=q[V.materialIndex];if(ne&&ne.visible){let _e=y(M,ne,D,W);M.onBeforeShadow(r,M,A,N,k,_e,V),r.renderBufferDirect(N,null,k,_e,M,V),M.onAfterShadow(r,M,A,N,k,_e,V)}}}else if(q.visible){let Q=y(M,q,D,W);M.onBeforeShadow(r,M,A,N,k,Q,null),r.renderBufferDirect(N,null,k,Q,M,null),M.onAfterShadow(r,M,A,N,k,Q,null)}}let L=M.children;for(let k=0,q=L.length;k<q;k++)E(L[k],A,N,D,P,W)}function T(M){M.target.removeEventListener("dispose",T);for(let A in c){let N=c[A],D=M.target.uuid;D in N&&(N[D].dispose(),delete N[D])}}this.render=function(M,A,N){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;this.type===op&&(Ie("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=fa);let D=r.getRenderTarget(),P=r.getActiveCubeFace(),W=r.getActiveMipmapLevel(),L=r.state;L.setBlending(Qn),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let k=f!==this.type;k&&A.traverse(function(q){q.material&&(Array.isArray(q.material)?q.material.forEach(Q=>Q.needsUpdate=!0):q.material.needsUpdate=!0)});for(let q=0,Q=M.length;q<Q;q++){let j=M[q],B=j.shadow;if(B===void 0){Ie("WebGLShadowMap:",j,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;n.copy(B.mapSize);let V=B.getFrameExtents();n.multiply(V),s.copy(B.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(s.x=Math.floor(h/V.x),n.x=s.x*V.x,B.mapSize.x=s.x),n.y>h&&(s.y=Math.floor(h/V.y),n.y=s.y*V.y,B.mapSize.y=s.y));let ne=r.state.buffers.depth.getReversed();if(B.camera._reversedDepth=ne,B.map===null||k===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===Kr){if(j.isPointLight){Ie("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Qt(n.x,n.y,{format:tr,type:Ui,minFilter:Gt,magFilter:Gt,generateMipmaps:!1}),B.map.texture.name=j.name+".shadowMap",B.map.depthTexture=new en(n.x,n.y,tn),B.map.depthTexture.name=j.name+".shadowMapDepth",B.map.depthTexture.format=is,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=An,B.map.depthTexture.magFilter=An}else j.isPointLight?(B.map=new Ma(n.x),B.map.depthTexture=new Ks(n.x,Cn)):(B.map=new Qt(n.x,n.y),B.map.depthTexture=new en(n.x,n.y,Cn)),B.map.depthTexture.name=j.name+".shadowMap",B.map.depthTexture.format=is,this.type===fa?(B.map.depthTexture.compareFunction=ne?nu:iu,B.map.depthTexture.minFilter=Gt,B.map.depthTexture.magFilter=Gt):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=An,B.map.depthTexture.magFilter=An);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget===!0||B.map.width===n.x&&B.map.height===n.y||B.map.setSize(n.x,n.y);let _e=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();j.isPointLight!==!0&&B.updateMatrices(j,N);let Te=4294967294&B.camera.layers.mask?B.camera.layers:N.layers;for(let $=0;$<_e;$++){let ae=B.getCamera($);if(j.isPointLight){let he=B.camera,oe=B.matrix,Me=j.distance||he.far;Me!==he.far&&(he.far=Me,he.updateProjectionMatrix()),ya.setFromMatrixPosition(j.matrixWorld),he.position.copy(ya),_u.copy(he.position),_u.add(_y[$]),he.up.copy(vy[$]),he.lookAt(_u),he.updateMatrixWorld(),oe.makeTranslation(-ya.x,-ya.y,-ya.z),Rm.multiplyMatrices(he.projectionMatrix,he.matrixWorldInverse),B._frustum.setFromProjectionMatrix(Rm,he.coordinateSystem,he.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)r.setRenderTarget(B.map,$),r.clear();else{$===0&&(r.setRenderTarget(B.map),r.clear());let he=B.getViewport($);a.set(s.x*he.x,s.y*he.y,s.x*he.z,s.y*he.w),L.viewport(a)}i=B.getFrustum($),E(A,N,ae,j,Te,this.type)}B.isPointLightShadow!==!0&&this.type===Kr&&v(B,N),B.needsUpdate=!1}f=this.type,g.needsUpdate=!1,r.setRenderTarget(D,P,W)}}function yy(r,e){let t=new function(){let C=!1,Y=new nt,S=null,x=new nt(0,0,0,0);return{setMask:function(R){S===R||C||(r.colorMask(R,R,R,R),S=R)},setLocked:function(R){C=R},setClear:function(R,z,F,H,K){K===!0&&(R*=H,z*=H,F*=H),Y.set(R,z,F,H),x.equals(Y)===!1&&(r.clearColor(R,z,F,H),x.copy(Y))},reset:function(){C=!1,S=null,x.set(-1,0,0,0)}}},i=new function(){let C=!1,Y=!1,S=null,x=null,R=null;return{setReversed:function(z){if(Y!==z){let F=e.get("EXT_clip_control");z?F.clipControlEXT(F.LOWER_LEFT_EXT,F.ZERO_TO_ONE_EXT):F.clipControlEXT(F.LOWER_LEFT_EXT,F.NEGATIVE_ONE_TO_ONE_EXT),Y=z;let H=R;R=null,this.setClear(H)}},getReversed:function(){return Y},setTest:function(z){z?oe(r.DEPTH_TEST):Me(r.DEPTH_TEST)},setMask:function(z){S===z||C||(r.depthMask(z),S=z)},setFunc:function(z){if(Y&&(z=Zp[z]),x!==z){switch(z){case nh:r.depthFunc(r.NEVER);break;case rh:r.depthFunc(r.ALWAYS);break;case sh:r.depthFunc(r.LESS);break;case cl:r.depthFunc(r.LEQUAL);break;case ah:r.depthFunc(r.EQUAL);break;case oh:r.depthFunc(r.GEQUAL);break;case lh:r.depthFunc(r.GREATER);break;case ch:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}x=z}},setLocked:function(z){C=z},setClear:function(z){R!==z&&(R=z,Y&&(z=1-z),r.clearDepth(z))},reset:function(){C=!1,S=null,x=null,R=null,Y=!1}}},n=new function(){let C=!1,Y=null,S=null,x=null,R=null,z=null,F=null,H=null,K=null;return{setTest:function(I){C||(I?oe(r.STENCIL_TEST):Me(r.STENCIL_TEST))},setMask:function(I){Y===I||C||(r.stencilMask(I),Y=I)},setFunc:function(I,J,ue){S===I&&x===J&&R===ue||(r.stencilFunc(I,J,ue),S=I,x=J,R=ue)},setOp:function(I,J,ue){z===I&&F===J&&H===ue||(r.stencilOp(I,J,ue),z=I,F=J,H=ue)},setLocked:function(I){C=I},setClear:function(I){K!==I&&(r.clearStencil(I),K=I)},reset:function(){C=!1,Y=null,S=null,x=null,R=null,z=null,F=null,H=null,K=null}}},s={},a=new WeakMap,o={},l={},c={},h=new WeakMap,u=[],m=null,p=!1,d=null,_=null,g=null,f=null,v=null,y=null,E=null,T=new Ce(0,0,0),M=0,A=!1,N=null,D=null,P=null,W=null,L=null,k=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,Q=0,j=r.getParameter(r.VERSION);j.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(j)[1]),q=Q>=1):j.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),q=Q>=2);let B=null,V={},ne=r.getParameter(r.SCISSOR_BOX),_e=r.getParameter(r.VIEWPORT),Te=new nt().fromArray(ne),$=new nt().fromArray(_e);function ae(C,Y,S,x){let R=new Uint8Array(4),z=r.createTexture();r.bindTexture(C,z),r.texParameteri(C,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(C,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let F=0;F<S;F++)C===r.TEXTURE_3D||C===r.TEXTURE_2D_ARRAY?r.texImage3D(Y,0,r.RGBA,1,1,x,0,r.RGBA,r.UNSIGNED_BYTE,R):r.texImage2D(Y+F,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,R);return z}let he={};function oe(C){o[C]!==!0&&(r.enable(C),o[C]=!0)}function Me(C){o[C]!==!1&&(r.disable(C),o[C]=!1)}he[r.TEXTURE_2D]=ae(r.TEXTURE_2D,r.TEXTURE_2D,1),he[r.TEXTURE_CUBE_MAP]=ae(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),he[r.TEXTURE_2D_ARRAY]=ae(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),he[r.TEXTURE_3D]=ae(r.TEXTURE_3D,r.TEXTURE_3D,1,1),t.setClear(0,0,0,1),i.setClear(1),n.setClear(0),oe(r.DEPTH_TEST),i.setFunc(cl),De(!1),ee(Qc),oe(r.CULL_FACE),Pe(Qn);let le={[es]:r.FUNC_ADD,[cp]:r.FUNC_SUBTRACT,[hp]:r.FUNC_REVERSE_SUBTRACT};le[up]=r.MIN,le[dp]=r.MAX;let we={[pp]:r.ZERO,[mp]:r.ONE,[fp]:r.SRC_COLOR,[_p]:r.SRC_ALPHA,[bp]:r.SRC_ALPHA_SATURATE,[Sp]:r.DST_COLOR,[xp]:r.DST_ALPHA,[gp]:r.ONE_MINUS_SRC_COLOR,[vp]:r.ONE_MINUS_SRC_ALPHA,[Mp]:r.ONE_MINUS_DST_COLOR,[yp]:r.ONE_MINUS_DST_ALPHA,[Tp]:r.CONSTANT_COLOR,[Ep]:r.ONE_MINUS_CONSTANT_COLOR,[wp]:r.CONSTANT_ALPHA,[Ap]:r.ONE_MINUS_CONSTANT_ALPHA};function Pe(C,Y,S,x,R,z,F,H,K,I){if(C!==Qn){if(p===!1&&(oe(r.BLEND),p=!0),C===lp)R=R||Y,z=z||S,F=F||x,Y===_&&R===v||(r.blendEquationSeparate(le[Y],le[R]),_=Y,v=R),S===g&&x===f&&z===y&&F===E||(r.blendFuncSeparate(we[S],we[x],we[z],we[F]),g=S,f=x,y=z,E=F),H.equals(T)!==!1&&K===M||(r.blendColor(H.r,H.g,H.b,K),T.copy(H),M=K),d=C,A=!1;else if(C!==d||I!==A){if(_===es&&v===es||(r.blendEquation(r.FUNC_ADD),_=es,v=es),I)switch(C){case ga:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case eh:r.blendFunc(r.ONE,r.ONE);break;case th:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case ih:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:Le("WebGLState: Invalid blending: ",C)}else switch(C){case ga:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case eh:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case th:Le("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ih:Le("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Le("WebGLState: Invalid blending: ",C)}g=null,f=null,y=null,E=null,T.set(0,0,0),M=0,d=C,A=I}}else p===!0&&(Me(r.BLEND),p=!1)}function De(C){N!==C&&(C?r.frontFace(r.CW):r.frontFace(r.CCW),N=C)}function ee(C){C!==sp?(oe(r.CULL_FACE),C!==D&&(C===Qc?r.cullFace(r.BACK):C===ap?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Me(r.CULL_FACE),D=C}function se(C,Y,S){C?(oe(r.POLYGON_OFFSET_FILL),W===Y&&L===S||(W=Y,L=S,i.getReversed()&&(Y=-Y,S=-S),r.polygonOffset(Y,S))):Me(r.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:i,stencil:n},enable:oe,disable:Me,bindFramebuffer:function(C,Y){return c[C]!==Y&&(r.bindFramebuffer(C,Y),c[C]=Y,C===r.DRAW_FRAMEBUFFER&&(c[r.FRAMEBUFFER]=Y),C===r.FRAMEBUFFER&&(c[r.DRAW_FRAMEBUFFER]=Y),!0)},drawBuffers:function(C,Y){let S=u,x=!1;if(C){S=h.get(Y),S===void 0&&(S=[],h.set(Y,S));let R=C.textures;if(S.length!==R.length||S[0]!==r.COLOR_ATTACHMENT0){for(let z=0,F=R.length;z<F;z++)S[z]=r.COLOR_ATTACHMENT0+z;S.length=R.length,x=!0}}else S[0]!==r.BACK&&(S[0]=r.BACK,x=!0);x&&r.drawBuffers(S)},useProgram:function(C){return m!==C&&(r.useProgram(C),m=C,!0)},setBlending:Pe,setMaterial:function(C,Y){C.side===ti?Me(r.CULL_FACE):oe(r.CULL_FACE);let S=C.side===Wt;Y&&(S=!S),De(S),C.blending===ga&&C.transparent===!1?Pe(Qn):Pe(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),i.setFunc(C.depthFunc),i.setTest(C.depthTest),i.setMask(C.depthWrite),t.setMask(C.colorWrite);let x=C.stencilWrite;n.setTest(x),x&&(n.setMask(C.stencilWriteMask),n.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),n.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),se(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?oe(r.SAMPLE_ALPHA_TO_COVERAGE):Me(r.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:De,setCullFace:ee,setLineWidth:function(C){C!==P&&(q&&r.lineWidth(C),P=C)},setPolygonOffset:se,setScissorTest:function(C){C?oe(r.SCISSOR_TEST):Me(r.SCISSOR_TEST)},activeTexture:function(C){C===void 0&&(C=r.TEXTURE0+k-1),B!==C&&(r.activeTexture(C),B=C)},bindTexture:function(C,Y,S){S===void 0&&(S=B===null?r.TEXTURE0+k-1:B);let x=V[S];x===void 0&&(x={type:void 0,texture:void 0},V[S]=x),x.type===C&&x.texture===Y||(B!==S&&(r.activeTexture(S),B=S),r.bindTexture(C,Y||he[C]),x.type=C,x.texture=Y)},unbindTexture:function(){let C=V[B];C!==void 0&&C.type!==void 0&&(r.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)},compressedTexImage2D:function(){try{r.compressedTexImage2D(...arguments)}catch(C){Le("WebGLState:",C)}},compressedTexImage3D:function(){try{r.compressedTexImage3D(...arguments)}catch(C){Le("WebGLState:",C)}},texImage2D:function(){try{r.texImage2D(...arguments)}catch(C){Le("WebGLState:",C)}},texImage3D:function(){try{r.texImage3D(...arguments)}catch(C){Le("WebGLState:",C)}},pixelStorei:function(C,Y){l[C]!==Y&&(r.pixelStorei(C,Y),l[C]=Y)},getParameter:function(C){return l[C]!==void 0?l[C]:r.getParameter(C)},updateUBOMapping:function(C,Y){let S=a.get(Y);S===void 0&&(S=new WeakMap,a.set(Y,S));let x=S.get(C);x===void 0&&(x=r.getUniformBlockIndex(Y,C.name),r.uniformBlockBinding(Y,x,x),S.set(C,x))},uniformBlockBinding:function(C,Y,S){let x=a.get(Y).get(C);s[x]!==S&&(r.bindBufferBase(r.UNIFORM_BUFFER,x,S),s[x]=S)},texStorage2D:function(){try{r.texStorage2D(...arguments)}catch(C){Le("WebGLState:",C)}},texStorage3D:function(){try{r.texStorage3D(...arguments)}catch(C){Le("WebGLState:",C)}},texSubImage2D:function(){try{r.texSubImage2D(...arguments)}catch(C){Le("WebGLState:",C)}},texSubImage3D:function(){try{r.texSubImage3D(...arguments)}catch(C){Le("WebGLState:",C)}},compressedTexSubImage2D:function(){try{r.compressedTexSubImage2D(...arguments)}catch(C){Le("WebGLState:",C)}},compressedTexSubImage3D:function(){try{r.compressedTexSubImage3D(...arguments)}catch(C){Le("WebGLState:",C)}},scissor:function(C){Te.equals(C)===!1&&(r.scissor(C.x,C.y,C.z,C.w),Te.copy(C))},viewport:function(C){$.equals(C)===!1&&(r.viewport(C.x,C.y,C.z,C.w),$.copy(C))},reset:function(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),i.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),o={},l={},B=null,V={},c={},s={},h=new WeakMap,u=[],m=null,p=!1,d=null,_=null,g=null,f=null,v=null,y=null,E=null,T=new Ce(0,0,0),M=0,A=!1,N=null,D=null,P=null,W=null,L=null,Te.set(0,0,r.canvas.width,r.canvas.height),$.set(0,0,r.canvas.width,r.canvas.height),t.reset(),i.reset(),n.reset()}}}function Sy(r,e,t,i,n,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),c=new ie,h=new WeakMap,u=new Set,m,p=new WeakMap,d=new Set,_=new FinalizationRegistry(S=>d.delete(S)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(S,x){return g?new OffscreenCanvas(S,x):ks("canvas")}function v(S,x,R){let z=1,F=Y(S);if((F.width>R||F.height>R)&&(z=R/Math.max(F.width,F.height)),z<1){if(typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&S instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&S instanceof ImageBitmap||typeof VideoFrame<"u"&&S instanceof VideoFrame){let H=Math.floor(z*F.width),K=Math.floor(z*F.height);m===void 0&&(m=f(H,K));let I=x?f(H,K):m;return I.width=H,I.height=K,I.getContext("2d").drawImage(S,0,0,H,K),Ie("WebGLRenderer: Texture has been resized from ("+F.width+"x"+F.height+") to ("+H+"x"+K+")."),I}return"data"in S&&Ie("WebGLRenderer: Image in DataTexture is too big ("+F.width+"x"+F.height+")."),S}return S}function y(S){return S.generateMipmaps}function E(S){r.generateMipmap(S)}function T(S){return S.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:S.isWebGL3DRenderTarget?r.TEXTURE_3D:S.isWebGLArrayRenderTarget||S.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function M(S,x,R,z,F,H=!1){if(S!==null){if(r[S]!==void 0)return r[S];Ie("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let K;z&&(K=e.get("EXT_texture_norm16"),K||Ie("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let I=x;if(x===r.RED&&(R===r.FLOAT&&(I=r.R32F),R===r.HALF_FLOAT&&(I=r.R16F),R===r.UNSIGNED_BYTE&&(I=r.R8),R===r.UNSIGNED_SHORT&&K&&(I=K.R16_EXT),R===r.SHORT&&K&&(I=K.R16_SNORM_EXT)),x===r.RED_INTEGER&&(R===r.UNSIGNED_BYTE&&(I=r.R8UI),R===r.UNSIGNED_SHORT&&(I=r.R16UI),R===r.UNSIGNED_INT&&(I=r.R32UI),R===r.BYTE&&(I=r.R8I),R===r.SHORT&&(I=r.R16I),R===r.INT&&(I=r.R32I)),x===r.RG&&(R===r.FLOAT&&(I=r.RG32F),R===r.HALF_FLOAT&&(I=r.RG16F),R===r.UNSIGNED_BYTE&&(I=r.RG8),R===r.UNSIGNED_SHORT&&K&&(I=K.RG16_EXT),R===r.SHORT&&K&&(I=K.RG16_SNORM_EXT)),x===r.RG_INTEGER&&(R===r.UNSIGNED_BYTE&&(I=r.RG8UI),R===r.UNSIGNED_SHORT&&(I=r.RG16UI),R===r.UNSIGNED_INT&&(I=r.RG32UI),R===r.BYTE&&(I=r.RG8I),R===r.SHORT&&(I=r.RG16I),R===r.INT&&(I=r.RG32I)),x===r.RGB_INTEGER&&(R===r.UNSIGNED_BYTE&&(I=r.RGB8UI),R===r.UNSIGNED_SHORT&&(I=r.RGB16UI),R===r.UNSIGNED_INT&&(I=r.RGB32UI),R===r.BYTE&&(I=r.RGB8I),R===r.SHORT&&(I=r.RGB16I),R===r.INT&&(I=r.RGB32I)),x===r.RGBA_INTEGER&&(R===r.UNSIGNED_BYTE&&(I=r.RGBA8UI),R===r.UNSIGNED_SHORT&&(I=r.RGBA16UI),R===r.UNSIGNED_INT&&(I=r.RGBA32UI),R===r.BYTE&&(I=r.RGBA8I),R===r.SHORT&&(I=r.RGBA16I),R===r.INT&&(I=r.RGBA32I)),x===r.RGB&&(R===r.UNSIGNED_SHORT&&K&&(I=K.RGB16_EXT),R===r.SHORT&&K&&(I=K.RGB16_SNORM_EXT),R===r.UNSIGNED_INT_5_9_9_9_REV&&(I=r.RGB9_E5),R===r.UNSIGNED_INT_10F_11F_11F_REV&&(I=r.R11F_G11F_B10F)),x===r.RGBA){let J=H?tu:Ze.getTransfer(F);R===r.FLOAT&&(I=r.RGBA32F),R===r.HALF_FLOAT&&(I=r.RGBA16F),R===r.UNSIGNED_BYTE&&(I=J===st?r.SRGB8_ALPHA8:r.RGBA8),R===r.UNSIGNED_SHORT&&K&&(I=K.RGBA16_EXT),R===r.SHORT&&K&&(I=K.RGBA16_SNORM_EXT),R===r.UNSIGNED_SHORT_4_4_4_4&&(I=r.RGBA4),R===r.UNSIGNED_SHORT_5_5_5_1&&(I=r.RGB5_A1)}return I!==r.R16F&&I!==r.R32F&&I!==r.RG16F&&I!==r.RG32F&&I!==r.RGBA16F&&I!==r.RGBA32F||e.get("EXT_color_buffer_float"),I}function A(S,x){let R;return S?x===null||x===Cn||x===er?R=r.DEPTH24_STENCIL8:x===tn?R=r.DEPTH32F_STENCIL8:x===xa&&(R=r.DEPTH24_STENCIL8,Ie("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Cn||x===er?R=r.DEPTH_COMPONENT24:x===tn?R=r.DEPTH_COMPONENT32F:x===xa&&(R=r.DEPTH_COMPONENT16),R}function N(S,x){return y(S)===!0||S.isFramebufferTexture&&S.minFilter!==An&&S.minFilter!==Gt?Math.log2(Math.max(x.width,x.height))+1:S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?x.mipmaps.length:1}function D(S){let x=new WeakRef(S);i.get(S).__ref=x,d.add(x),_.register(S,x,x)}function P(S){let x=i.get(S).__ref;x!==void 0&&(d.delete(x),_.unregister(x))}function W(S){k(S.target)}function L(S){q(S.target)}function k(S){S.removeEventListener("dispose",W),P(S),(function(x){let R=i.get(x);if(R.__webglInit===void 0)return;let z=x.source,F=p.get(z);if(F){let H=F[R.__cacheKey];H.usedTimes--,H.usedTimes===0&&Q(x),Object.keys(F).length===0&&p.delete(z)}i.remove(x)})(S),S.isVideoTexture&&h.delete(S),S.isHTMLTexture&&u.delete(S)}function q(S){S.removeEventListener("dispose",L),P(S),(function(x){let R=i.get(x);R.__depthDisposeCallback&&R.__depthDisposeCallback();let z=x.depthTexture;if(z&&z.renderTarget===x&&k(z),x.isWebGLCubeRenderTarget)for(let H=0;H<6;H++){if(Array.isArray(R.__webglFramebuffer[H]))for(let K=0;K<R.__webglFramebuffer[H].length;K++)r.deleteFramebuffer(R.__webglFramebuffer[H][K]);else r.deleteFramebuffer(R.__webglFramebuffer[H]);R.__webglDepthbuffer&&r.deleteRenderbuffer(R.__webglDepthbuffer[H])}else{if(Array.isArray(R.__webglFramebuffer))for(let H=0;H<R.__webglFramebuffer.length;H++)r.deleteFramebuffer(R.__webglFramebuffer[H]);else r.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&r.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&r.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let H=0;H<R.__webglColorRenderbuffer.length;H++)R.__webglColorRenderbuffer[H]&&r.deleteRenderbuffer(R.__webglColorRenderbuffer[H]);R.__webglDepthRenderbuffer&&r.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let F=x.textures;for(let H=0,K=F.length;H<K;H++){let I=i.get(F[H]);I.__webglTexture&&(r.deleteTexture(I.__webglTexture),a.memory.textures--),i.remove(F[H])}i.remove(x)})(S)}function Q(S){let x=i.get(S);r.deleteTexture(x.__webglTexture);let R=S.source;delete p.get(R)[x.__cacheKey],a.memory.textures--}let j=0;function B(S,x){let R=i.get(S);if(S.isVideoTexture&&(function(z){let F=a.render.frame;h.get(z)!==F&&(h.set(z,F),z.update())})(S),S.isRenderTargetTexture===!1&&S.isExternalTexture!==!0&&S.version>0&&R.__version!==S.version){let z=S.image;if(z===null)Ie("WebGLRenderer: Texture marked for update but no image data found.");else{if(z.complete!==!1)return void oe(R,S,x);Ie("WebGLRenderer: Texture marked for update but image is incomplete")}}else S.isExternalTexture&&(R.__webglTexture=S.sourceTexture?S.sourceTexture:null);t.bindTexture(r.TEXTURE_2D,R.__webglTexture,r.TEXTURE0+x)}function V(S,x){let R=i.get(S);S.version>0&&R.__version!==S.version?(function(z,F,H){if(F.image.length!==6)return;let K=ae(z,F),I=F.source;t.bindTexture(r.TEXTURE_CUBE_MAP,z.__webglTexture,r.TEXTURE0+H);let J=i.get(I);if(I.version!==J.__version||K===!0){t.activeTexture(r.TEXTURE0+H);let ue=Ze.getPrimaries(Ze.workingColorSpace),fe=F.colorSpace===ir?null:Ze.getPrimaries(F.colorSpace),te=F.colorSpace===ir||ue===fe?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,F.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),t.pixelStorei(r.UNPACK_ALIGNMENT,F.unpackAlignment),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let ke=F.isCompressedTexture||F.image[0].isCompressedTexture,ve=F.image[0]&&F.image[0].isDataTexture,ye=[];for(let be=0;be<6;be++)ye[be]=ke||ve?ve?F.image[be].image:F.image[be]:v(F.image[be],!0,n.maxCubemapSize),ye[be]=C(F,ye[be]);let it=ye[0],Je=s.convert(F.format,F.colorSpace),me=s.convert(F.type),Ae=M(F.internalFormat,Je,me,F.normalized,F.colorSpace),Ve=F.isVideoTexture!==!0,_t=J.__version===void 0||K===!0,rt=I.dataReady,dt,pt=N(F,it);if($(r.TEXTURE_CUBE_MAP,F),F.isDepthTexture){if(Ae=A(F.format===In,F.type),_t)if(Ve)t.texStorage2D(r.TEXTURE_CUBE_MAP,1,Ae,it.width,it.height);else for(let be=0;be<6;be++)t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,Ae,it.width,it.height,0,Je,me,null)}else if(ke){Ve&&_t&&t.texStorage2D(r.TEXTURE_CUBE_MAP,pt,Ae,it.width,it.height);for(let be=0;be<6;be++){dt=ye[be].mipmaps;for(let qe=0;qe<dt.length;qe++){let Xe=dt[qe];F.format!==nn?Je!==null?Ve?rt&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+be,qe,0,0,Xe.width,Xe.height,Je,Xe.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+be,qe,Ae,Xe.width,Xe.height,0,Xe.data):Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ve?rt&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+be,qe,0,0,Xe.width,Xe.height,Je,me,Xe.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+be,qe,Ae,Xe.width,Xe.height,0,Je,me,Xe.data)}}}else{if(dt=F.mipmaps,Ve&&_t){dt.length>0&&pt++;let be=Y(ye[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,pt,Ae,be.width,be.height)}for(let be=0;be<6;be++)if(ve){Ve?rt&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,ye[be].width,ye[be].height,Je,me,ye[be].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,Ae,ye[be].width,ye[be].height,0,Je,me,ye[be].data);for(let qe=0;qe<dt.length;qe++){let Xe=dt[qe].image[be].image;Ve?rt&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+be,qe+1,0,0,Xe.width,Xe.height,Je,me,Xe.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+be,qe+1,Ae,Xe.width,Xe.height,0,Je,me,Xe.data)}}else{Ve?rt&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,Je,me,ye[be]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,Ae,Je,me,ye[be]);for(let qe=0;qe<dt.length;qe++){let Xe=dt[qe];Ve?rt&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+be,qe+1,0,0,Je,me,Xe.image[be]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+be,qe+1,Ae,Je,me,Xe.image[be])}}}y(F)&&F.mipmapsAutoUpdate===!0&&E(r.TEXTURE_CUBE_MAP),J.__version=I.version,F.onUpdate&&F.onUpdate(F)}z.__version=F.version})(R,S,x):t.bindTexture(r.TEXTURE_CUBE_MAP,R.__webglTexture,r.TEXTURE0+x)}let ne={[Pp]:r.REPEAT,[dl]:r.CLAMP_TO_EDGE,[Lp]:r.MIRRORED_REPEAT},_e={[An]:r.NEAREST,[Np]:r.NEAREST_MIPMAP_NEAREST,[va]:r.NEAREST_MIPMAP_LINEAR,[Gt]:r.LINEAR,[pl]:r.LINEAR_MIPMAP_NEAREST,[Rn]:r.LINEAR_MIPMAP_LINEAR},Te={[Vp]:r.NEVER,[ru]:r.ALWAYS,[Hp]:r.LESS,[iu]:r.LEQUAL,[Wp]:r.EQUAL,[nu]:r.GEQUAL,[Xp]:r.GREATER,[jp]:r.NOTEQUAL};function $(S,x){if(x.type!==tn||e.has("OES_texture_float_linear")!==!1||x.magFilter!==Gt&&x.magFilter!==pl&&x.magFilter!==va&&x.magFilter!==Rn&&x.minFilter!==Gt&&x.minFilter!==pl&&x.minFilter!==va&&x.minFilter!==Rn||Ie("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(S,r.TEXTURE_WRAP_S,ne[x.wrapS]),r.texParameteri(S,r.TEXTURE_WRAP_T,ne[x.wrapT]),S!==r.TEXTURE_3D&&S!==r.TEXTURE_2D_ARRAY||r.texParameteri(S,r.TEXTURE_WRAP_R,ne[x.wrapR]),r.texParameteri(S,r.TEXTURE_MAG_FILTER,_e[x.magFilter]),r.texParameteri(S,r.TEXTURE_MIN_FILTER,_e[x.minFilter]),x.compareFunction&&(r.texParameteri(S,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(S,r.TEXTURE_COMPARE_FUNC,Te[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===An||x.minFilter!==va&&x.minFilter!==Rn||x.type===tn&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){let R=e.get("EXT_texture_filter_anisotropic");r.texParameterf(S,R.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,n.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function ae(S,x){let R=!1;S.__webglInit===void 0&&(S.__webglInit=!0,x.addEventListener("dispose",W),D(x));let z=x.source,F=p.get(z);F===void 0&&(F={},p.set(z,F));let H=(function(K){let I=[];return I.push(K.wrapS),I.push(K.wrapT),I.push(K.wrapR||0),I.push(K.magFilter),I.push(K.minFilter),I.push(K.anisotropy),I.push(K.internalFormat),I.push(K.format),I.push(K.type),I.push(K.generateMipmaps),I.push(K.mipmapsAutoUpdate),I.push(K.premultiplyAlpha),I.push(K.flipY),I.push(K.unpackAlignment),I.push(K.colorSpace),I.join()})(x);if(H!==S.__cacheKey){F[H]===void 0&&(F[H]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,R=!0),F[H].usedTimes++;let K=F[S.__cacheKey];K!==void 0&&(F[S.__cacheKey].usedTimes--,K.usedTimes===0&&Q(x)),S.__cacheKey=H,S.__webglTexture=F[H].texture}return R}function he(S,x,R){return Math.floor(Math.floor(S/R)/x)}function oe(S,x,R){let z=r.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(z=r.TEXTURE_2D_ARRAY),x.isData3DTexture&&(z=r.TEXTURE_3D);let F=ae(S,x),H=x.source;t.bindTexture(z,S.__webglTexture,r.TEXTURE0+R);let K=i.get(H);if(H.version!==K.__version||F===!0){if(t.activeTexture(r.TEXTURE0+R),!(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)){let me=Ze.getPrimaries(Ze.workingColorSpace),Ae=x.colorSpace===ir?null:Ze.getPrimaries(x.colorSpace),Ve=x.colorSpace===ir||me===Ae?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve)}t.pixelStorei(r.UNPACK_ALIGNMENT,x.unpackAlignment);let I=v(x.image,!1,n.maxTextureSize);I=C(x,I);let J=s.convert(x.format,x.colorSpace),ue=s.convert(x.type),fe,te=M(x.internalFormat,J,ue,x.normalized,x.colorSpace,x.isVideoTexture);$(z,x);let ke=x.mipmaps,ve=x.isVideoTexture!==!0,ye=K.__version===void 0||F===!0,it=H.dataReady,Je=N(x,I);if(x.isDepthTexture)te=A(x.format===In,x.type),ye&&(ve?t.texStorage2D(r.TEXTURE_2D,1,te,I.width,I.height):t.texImage2D(r.TEXTURE_2D,0,te,I.width,I.height,0,J,ue,null));else if(x.isDataTexture)if(ke.length>0){ve&&ye&&t.texStorage2D(r.TEXTURE_2D,Je,te,ke[0].width,ke[0].height);for(let me=0,Ae=ke.length;me<Ae;me++)fe=ke[me],ve?it&&t.texSubImage2D(r.TEXTURE_2D,me,0,0,fe.width,fe.height,J,ue,fe.data):t.texImage2D(r.TEXTURE_2D,me,te,fe.width,fe.height,0,J,ue,fe.data);x.generateMipmaps=!1}else ve?(ye&&t.texStorage2D(r.TEXTURE_2D,Je,te,I.width,I.height),it&&(function(me,Ae,Ve,_t){let rt=me.updateRanges;if(rt.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,Ae.width,Ae.height,Ve,_t,Ae.data);else{rt.sort((Xe,Lt)=>Xe.start-Lt.start);let dt=0;for(let Xe=1;Xe<rt.length;Xe++){let Lt=rt[dt],Tt=rt[Xe],vt=Lt.start+Lt.count,Nt=he(Tt.start,Ae.width,4),Vi=he(Lt.start,Ae.width,4);Tt.start<=vt+1&&Nt===Vi&&he(Tt.start+Tt.count-1,Ae.width,4)===Nt?Lt.count=Math.max(Lt.count,Tt.start+Tt.count-Lt.start):(++dt,rt[dt]=Tt)}rt.length=dt+1;let pt=t.getParameter(r.UNPACK_ROW_LENGTH),be=t.getParameter(r.UNPACK_SKIP_PIXELS),qe=t.getParameter(r.UNPACK_SKIP_ROWS);t.pixelStorei(r.UNPACK_ROW_LENGTH,Ae.width);for(let Xe=0,Lt=rt.length;Xe<Lt;Xe++){let Tt=rt[Xe],vt=Math.floor(Tt.start/4),Nt=Math.ceil(Tt.count/4),Vi=vt%Ae.width,U=Math.floor(vt/Ae.width),Fa=Nt;t.pixelStorei(r.UNPACK_SKIP_PIXELS,Vi),t.pixelStorei(r.UNPACK_SKIP_ROWS,U),t.texSubImage2D(r.TEXTURE_2D,0,Vi,U,Fa,1,Ve,_t,Ae.data)}me.clearUpdateRanges(),t.pixelStorei(r.UNPACK_ROW_LENGTH,pt),t.pixelStorei(r.UNPACK_SKIP_PIXELS,be),t.pixelStorei(r.UNPACK_SKIP_ROWS,qe)}})(x,I,J,ue)):t.texImage2D(r.TEXTURE_2D,0,te,I.width,I.height,0,J,ue,I.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){ve&&ye&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Je,te,ke[0].width,ke[0].height,I.depth);for(let me=0,Ae=ke.length;me<Ae;me++)if(fe=ke[me],x.format!==nn)if(J!==null)if(ve){if(it)if(x.layerUpdates.size>0){let Ve=hu(fe.width,fe.height,x.format,x.type);for(let _t of x.layerUpdates){let rt=fe.data.subarray(_t*Ve/fe.data.BYTES_PER_ELEMENT,(_t+1)*Ve/fe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,me,0,0,_t,fe.width,fe.height,1,J,rt)}}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,me,0,0,0,fe.width,fe.height,I.depth,J,fe.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,me,te,fe.width,fe.height,I.depth,0,fe.data,0,0);else Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ve?it&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,me,0,0,0,fe.width,fe.height,I.depth,J,ue,fe.data):t.texImage3D(r.TEXTURE_2D_ARRAY,me,te,fe.width,fe.height,I.depth,0,J,ue,fe.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{ve&&ye&&t.texStorage2D(r.TEXTURE_2D,Je,te,ke[0].width,ke[0].height);for(let me=0,Ae=ke.length;me<Ae;me++)fe=ke[me],x.format!==nn?J!==null?ve?it&&t.compressedTexSubImage2D(r.TEXTURE_2D,me,0,0,fe.width,fe.height,J,fe.data):t.compressedTexImage2D(r.TEXTURE_2D,me,te,fe.width,fe.height,0,fe.data):Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ve?it&&t.texSubImage2D(r.TEXTURE_2D,me,0,0,fe.width,fe.height,J,ue,fe.data):t.texImage2D(r.TEXTURE_2D,me,te,fe.width,fe.height,0,J,ue,fe.data)}else if(x.isDataArrayTexture)if(ve){if(ye&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Je,te,I.width,I.height,I.depth),it)if(x.layerUpdates.size>0){let me=hu(I.width,I.height,x.format,x.type);for(let Ae of x.layerUpdates){let Ve=I.data.subarray(Ae*me/I.data.BYTES_PER_ELEMENT,(Ae+1)*me/I.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,Ae,I.width,I.height,1,J,ue,Ve)}x.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,I.width,I.height,I.depth,J,ue,I.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,te,I.width,I.height,I.depth,0,J,ue,I.data);else if(x.isData3DTexture)ve?(ye&&t.texStorage3D(r.TEXTURE_3D,Je,te,I.width,I.height,I.depth),it&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,I.width,I.height,I.depth,J,ue,I.data)):t.texImage3D(r.TEXTURE_3D,0,te,I.width,I.height,I.depth,0,J,ue,I.data);else if(x.isFramebufferTexture){if(ye)if(ve)t.texStorage2D(r.TEXTURE_2D,Je,te,I.width,I.height);else{let me=I.width,Ae=I.height;for(let Ve=0;Ve<Je;Ve++)t.texImage2D(r.TEXTURE_2D,Ve,te,me,Ae,0,J,ue,null),me>>=1,Ae>>=1}}else if(x.isHTMLTexture){if("texElementImage2D"in r){let me=r.canvas;if(me.hasAttribute("layoutsubtree")||me.setAttribute("layoutsubtree","true"),I.parentNode!==me)return me.appendChild(I),u.add(x),me.onpaint=Ae=>{let Ve=Ae.changedElements;for(let _t of u)Ve.includes(_t.image)&&(_t.needsUpdate=!0)},void me.requestPaint();if(r.texElementImage2D.length===3)r.texElementImage2D(r.TEXTURE_2D,r.RGBA8,I);else{let Ve=r.RGBA,_t=r.RGBA,rt=r.UNSIGNED_BYTE;r.texElementImage2D(r.TEXTURE_2D,0,Ve,_t,rt,I)}r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(ke.length>0){if(ve&&ye){let me=Y(ke[0]);t.texStorage2D(r.TEXTURE_2D,Je,te,me.width,me.height)}for(let me=0,Ae=ke.length;me<Ae;me++)fe=ke[me],ve?it&&t.texSubImage2D(r.TEXTURE_2D,me,0,0,J,ue,fe):t.texImage2D(r.TEXTURE_2D,me,te,J,ue,fe);x.generateMipmaps=!1}else if(ve){if(ye){let me=Y(I);t.texStorage2D(r.TEXTURE_2D,Je,te,me.width,me.height)}it&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,J,ue,I)}else t.texImage2D(r.TEXTURE_2D,0,te,J,ue,I);y(x)&&x.mipmapsAutoUpdate===!0&&E(z),K.__version=H.version,x.onUpdate&&x.onUpdate(x)}S.__version=x.version}function Me(S,x,R,z,F,H){let K=s.convert(R.format,R.colorSpace),I=s.convert(R.type),J=M(R.internalFormat,K,I,R.normalized,R.colorSpace),ue=i.get(x),fe=i.get(R);if(fe.__renderTarget=x,!ue.__hasExternalTextures){let te=Math.max(1,x.width>>H),ke=Math.max(1,x.height>>H);F===r.TEXTURE_3D||F===r.TEXTURE_2D_ARRAY?t.texImage3D(F,H,J,te,ke,x.depth,0,K,I,null):t.texImage2D(F,H,J,te,ke,0,K,I,null)}t.bindFramebuffer(r.FRAMEBUFFER,S),se(x)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,z,F,fe.__webglTexture,0,ee(x)):(F===r.TEXTURE_2D||F>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&F<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,z,F,fe.__webglTexture,H),t.bindFramebuffer(r.FRAMEBUFFER,null)}function le(S,x,R){if(r.bindRenderbuffer(r.RENDERBUFFER,S),x.depthBuffer){let z=x.depthTexture,F=z&&z.isDepthTexture?z.type:null,H=A(x.stencilBuffer,F),K=x.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;se(x)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ee(x),H,x.width,x.height):R?r.renderbufferStorageMultisample(r.RENDERBUFFER,ee(x),H,x.width,x.height):r.renderbufferStorage(r.RENDERBUFFER,H,x.width,x.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,K,r.RENDERBUFFER,S)}else{let z=x.textures;for(let F=0;F<z.length;F++){let H=z[F],K=s.convert(H.format,H.colorSpace),I=s.convert(H.type),J=M(H.internalFormat,K,I,H.normalized,H.colorSpace);se(x)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ee(x),J,x.width,x.height):R?r.renderbufferStorageMultisample(r.RENDERBUFFER,ee(x),J,x.width,x.height):r.renderbufferStorage(r.RENDERBUFFER,J,x.width,x.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function we(S,x,R){let z=x.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(r.FRAMEBUFFER,S),!x.depthTexture||!x.depthTexture.isDepthTexture)throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let F=i.get(x.depthTexture);F.__renderTarget=x;let H=z?x.depthTexture.image[0]:x.depthTexture.image;F.__webglTexture&&H.width===x.width&&H.height===x.height||(H.width=x.width,H.height=x.height,x.depthTexture.needsUpdate=!0),z?V(x.depthTexture,0):B(x.depthTexture,0);let K=F.__webglTexture,I=ee(x),J=z?r.TEXTURE_CUBE_MAP_POSITIVE_X+R:r.TEXTURE_2D,ue=x.depthTexture.format===In?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(x.depthTexture.format===is)se(x)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ue,J,K,0,I):r.framebufferTexture2D(r.FRAMEBUFFER,ue,J,K,0);else{if(x.depthTexture.format!==In)throw new Error("THREE.WebGLTextures: Unknown depthTexture format.");se(x)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ue,J,K,0,I):r.framebufferTexture2D(r.FRAMEBUFFER,ue,J,K,0)}}function Pe(S){let x=i.get(S),R=S.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==S.depthTexture){let z=S.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),z){let F=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,z.removeEventListener("dispose",F)};z.addEventListener("dispose",F),x.__depthDisposeCallback=F}x.__boundDepthTexture=z}if(S.depthTexture&&!x.__autoAllocateDepthBuffer)if(R)for(let z=0;z<6;z++)we(x.__webglFramebuffer[z],S,z);else S.texture.mipmaps.length>0?we(x.__webglFramebuffer[0],S,0):we(x.__webglFramebuffer,S,0);else if(R){x.__webglDepthbuffer=[];for(let z=0;z<6;z++)if(t.bindFramebuffer(r.FRAMEBUFFER,x.__webglFramebuffer[z]),x.__webglDepthbuffer[z]===void 0)x.__webglDepthbuffer[z]=r.createRenderbuffer(),le(x.__webglDepthbuffer[z],S,!1);else{let F=S.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,H=x.__webglDepthbuffer[z];r.bindRenderbuffer(r.RENDERBUFFER,H),r.framebufferRenderbuffer(r.FRAMEBUFFER,F,r.RENDERBUFFER,H)}}else if(S.texture.mipmaps.length>0?t.bindFramebuffer(r.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=r.createRenderbuffer(),le(x.__webglDepthbuffer,S,!1);else{let z=S.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,F=x.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,F),r.framebufferRenderbuffer(r.FRAMEBUFFER,z,r.RENDERBUFFER,F)}t.bindFramebuffer(r.FRAMEBUFFER,null)}let De=[];function ee(S){return Math.min(n.maxSamples,S.samples)}function se(S){let x=i.get(S);return S.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function C(S,x){let R=S.colorSpace,z=S.format,F=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||R!==yl&&R!==ir&&(Ze.getTransfer(R)===st?z===nn&&F===Mi||Ie("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Le("WebGLTextures: Unsupported texture color space:",R)),x}function Y(S){return typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement?(c.width=S.naturalWidth||S.width,c.height=S.naturalHeight||S.height):typeof VideoFrame<"u"&&S instanceof VideoFrame?(c.width=S.displayWidth,c.height=S.displayHeight):(c.width=S.width,c.height=S.height),c}this.allocateTextureUnit=function(){let S=j;return S>=n.maxTextures&&Ie("WebGLTextures: Trying to use "+(S+1)+" texture units while this GPU supports only "+n.maxTextures),j+=1,S},this.resetTextureUnits=function(){j=0},this.getTextureUnits=function(){return j},this.setTextureUnits=function(S){j=S},this.setTexture2D=B,this.setTexture2DArray=function(S,x){let R=i.get(S);S.isRenderTargetTexture===!1&&S.version>0&&R.__version!==S.version?oe(R,S,x):(S.isExternalTexture&&(R.__webglTexture=S.sourceTexture?S.sourceTexture:null),t.bindTexture(r.TEXTURE_2D_ARRAY,R.__webglTexture,r.TEXTURE0+x))},this.setTexture3D=function(S,x){let R=i.get(S);S.isRenderTargetTexture===!1&&S.version>0&&R.__version!==S.version?oe(R,S,x):t.bindTexture(r.TEXTURE_3D,R.__webglTexture,r.TEXTURE0+x)},this.setTextureCube=V,this.rebindTextures=function(S,x,R){let z=i.get(S);x!==void 0&&Me(z.__webglFramebuffer,S,S.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),R!==void 0&&Pe(S)},this.setupRenderTarget=function(S){let x=S.texture,R=i.get(S),z=i.get(x);S.addEventListener("dispose",L),D(S);let F=S.textures,H=S.isWebGLCubeRenderTarget===!0,K=F.length>1;if(K||(z.__webglTexture===void 0&&(z.__webglTexture=r.createTexture()),z.__version=x.version,a.memory.textures++),H){R.__webglFramebuffer=[];for(let I=0;I<6;I++)if(x.mipmaps.length>0){R.__webglFramebuffer[I]=[];for(let J=0;J<x.mipmaps.length;J++)R.__webglFramebuffer[I][J]=r.createFramebuffer()}else R.__webglFramebuffer[I]=r.createFramebuffer()}else{if(x.mipmaps.length>0){R.__webglFramebuffer=[];for(let I=0;I<x.mipmaps.length;I++)R.__webglFramebuffer[I]=r.createFramebuffer()}else R.__webglFramebuffer=r.createFramebuffer();if(K)for(let I=0,J=F.length;I<J;I++){let ue=i.get(F[I]);ue.__webglTexture===void 0&&(ue.__webglTexture=r.createTexture(),a.memory.textures++)}if(S.samples>0&&se(S)===!1){R.__webglMultisampledFramebuffer=r.createFramebuffer(),R.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,R.__webglMultisampledFramebuffer);for(let I=0;I<F.length;I++){let J=F[I];R.__webglColorRenderbuffer[I]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,R.__webglColorRenderbuffer[I]);let ue=s.convert(J.format,J.colorSpace),fe=s.convert(J.type),te=M(J.internalFormat,ue,fe,J.normalized,J.colorSpace,S.isXRRenderTarget===!0),ke=ee(S);r.renderbufferStorageMultisample(r.RENDERBUFFER,ke,te,S.width,S.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+I,r.RENDERBUFFER,R.__webglColorRenderbuffer[I])}r.bindRenderbuffer(r.RENDERBUFFER,null),S.depthBuffer&&(R.__webglDepthRenderbuffer=r.createRenderbuffer(),le(R.__webglDepthRenderbuffer,S,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(H){t.bindTexture(r.TEXTURE_CUBE_MAP,z.__webglTexture),$(r.TEXTURE_CUBE_MAP,x);for(let I=0;I<6;I++)if(x.mipmaps.length>0)for(let J=0;J<x.mipmaps.length;J++)Me(R.__webglFramebuffer[I][J],S,x,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+I,J);else Me(R.__webglFramebuffer[I],S,x,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+I,0);y(x)?E(r.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}else if(K){for(let I=0,J=F.length;I<J;I++){let ue=F[I],fe=i.get(ue),te=r.TEXTURE_2D;(S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(te=S.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(te,fe.__webglTexture),$(te,ue),Me(R.__webglFramebuffer,S,ue,r.COLOR_ATTACHMENT0+I,te,0),y(ue)&&E(te)}t.unbindTexture()}else{let I=r.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(I=S.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(I,z.__webglTexture),$(I,x),x.mipmaps.length>0)for(let J=0;J<x.mipmaps.length;J++)Me(R.__webglFramebuffer[J],S,x,r.COLOR_ATTACHMENT0,I,J);else Me(R.__webglFramebuffer,S,x,r.COLOR_ATTACHMENT0,I,0);y(x)?E(I):x.mipmaps.length>0&&r.texParameteri(I,r.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}S.depthBuffer&&Pe(S)},this.updateRenderTargetMipmap=function(S){let x=S.textures;for(let R=0,z=x.length;R<z;R++){let F=x[R];if(y(F)&&F.mipmapsAutoUpdate===!0){let H=T(S),K=i.get(F).__webglTexture;t.bindTexture(H,K),E(H),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(S){if(S.samples>0){if(se(S)===!1){let x=S.textures,R=S.width,z=S.height,F=r.COLOR_BUFFER_BIT,H=S.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,K=i.get(S),I=x.length>1;if(I)for(let J=0;J<x.length;J++)t.bindFramebuffer(r.FRAMEBUFFER,K.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+J,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,K.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+J,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,K.__webglMultisampledFramebuffer),S.texture.mipmaps.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,K.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,K.__webglFramebuffer);for(let J=0;J<x.length;J++){if(S.resolveDepthBuffer&&(S.depthBuffer&&(F|=r.DEPTH_BUFFER_BIT),S.stencilBuffer&&S.resolveStencilBuffer&&(F|=r.STENCIL_BUFFER_BIT)),I){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,K.__webglColorRenderbuffer[J]);let ue=i.get(x[J]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,ue,0)}r.blitFramebuffer(0,0,R,z,0,0,R,z,F,r.NEAREST),l===!0&&(De.length=0,De.push(r.COLOR_ATTACHMENT0+J),S.depthBuffer&&S.storeMultisampledDepthBuffer===!1&&De.push(H),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,De))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),I)for(let J=0;J<x.length;J++){t.bindFramebuffer(r.FRAMEBUFFER,K.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+J,r.RENDERBUFFER,K.__webglColorRenderbuffer[J]);let ue=i.get(x[J]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,K.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+J,r.TEXTURE_2D,ue,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,K.__webglMultisampledFramebuffer)}else if(S.depthBuffer&&S.storeMultisampledDepthBuffer===!1&&l){let x=S.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[x])}}},this.setupDepthRenderbuffer=Pe,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=se,this.dispose=function(){for(let S of d){let x=S.deref();x!==void 0&&(x.isRenderTarget===!0?q(x):k(x))}d.clear(),u.clear()}}function My(r,e){return{convert:function(t,i=ir){let n,s=Ze.getTransfer(i);if(t===Mi)return r.UNSIGNED_BYTE;if(t===vh)return r.UNSIGNED_SHORT_4_4_4_4;if(t===xh)return r.UNSIGNED_SHORT_5_5_5_1;if(t===Op)return r.UNSIGNED_INT_5_9_9_9_REV;if(t===Fp)return r.UNSIGNED_INT_10F_11F_11F_REV;if(t===Dp)return r.BYTE;if(t===Up)return r.SHORT;if(t===xa)return r.UNSIGNED_SHORT;if(t===_h)return r.INT;if(t===Cn)return r.UNSIGNED_INT;if(t===tn)return r.FLOAT;if(t===Ui)return r.HALF_FLOAT;if(t===Bp)return r.ALPHA;if(t===zp)return r.RGB;if(t===nn)return r.RGBA;if(t===is)return r.DEPTH_COMPONENT;if(t===In)return r.DEPTH_STENCIL;if(t===kp)return r.RED;if(t===yh)return r.RED_INTEGER;if(t===tr)return r.RG;if(t===Sh)return r.RG_INTEGER;if(t===Mh)return r.RGBA_INTEGER;if(t===ml||t===fl||t===gl||t===_l)if(s===st){if(n=e.get("WEBGL_compressed_texture_s3tc_srgb"),n===null)return null;if(t===ml)return n.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===fl)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===gl)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===_l)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(n=e.get("WEBGL_compressed_texture_s3tc"),n===null)return null;if(t===ml)return n.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===fl)return n.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===gl)return n.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===_l)return n.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===bh||t===Th||t===Eh||t===wh){if(n=e.get("WEBGL_compressed_texture_pvrtc"),n===null)return null;if(t===bh)return n.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===Th)return n.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===Eh)return n.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===wh)return n.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===Ah||t===Rh||t===Ch||t===Ih||t===Ph||t===vl||t===Lh){if(n=e.get("WEBGL_compressed_texture_etc"),n===null)return null;if(t===Ah||t===Rh)return s===st?n.COMPRESSED_SRGB8_ETC2:n.COMPRESSED_RGB8_ETC2;if(t===Ch)return s===st?n.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:n.COMPRESSED_RGBA8_ETC2_EAC;if(t===Ih)return n.COMPRESSED_R11_EAC;if(t===Ph)return n.COMPRESSED_SIGNED_R11_EAC;if(t===vl)return n.COMPRESSED_RG11_EAC;if(t===Lh)return n.COMPRESSED_SIGNED_RG11_EAC}if(t===Nh||t===Dh||t===Uh||t===Oh||t===Fh||t===Bh||t===zh||t===kh||t===Gh||t===Vh||t===Hh||t===Wh||t===Xh||t===jh){if(n=e.get("WEBGL_compressed_texture_astc"),n===null)return null;if(t===Nh)return s===st?n.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:n.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===Dh)return s===st?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:n.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===Uh)return s===st?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:n.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===Oh)return s===st?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:n.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===Fh)return s===st?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:n.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===Bh)return s===st?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:n.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===zh)return s===st?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:n.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===kh)return s===st?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:n.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===Gh)return s===st?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:n.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===Vh)return s===st?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:n.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===Hh)return s===st?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:n.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===Wh)return s===st?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:n.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===Xh)return s===st?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:n.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===jh)return s===st?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:n.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===qh||t===Yh||t===$h){if(n=e.get("EXT_texture_compression_bptc"),n===null)return null;if(t===qh)return s===st?n.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:n.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===Yh)return n.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===$h)return n.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===Zh||t===Jh||t===xl||t===Kh){if(n=e.get("EXT_texture_compression_rgtc"),n===null)return null;if(t===Zh)return n.COMPRESSED_RED_RGTC1_EXT;if(t===Jh)return n.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===xl)return n.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===Kh)return n.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===er?r.UNSIGNED_INT_24_8:r[t]!==void 0?r[t]:null}}}var by=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ty=`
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

}`,Tu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Qs(e.texture);e.depthNear===t.depthNear&&e.depthFar===t.depthFar||(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new hi({vertexShader:by,fragmentShader:Ty,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Pt(new En(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Eu=class extends Pi{constructor(e,t){super();let i=this,n=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,m=null,p=null,d=null,_=typeof XRWebGLBinding<"u",g=new Tu,f={},v=t.getContextAttributes(),y=null,E=null,T=[],M=[],A=new ie,N=null,D=null,P=new Jt;P.viewport=new nt;let W=new Jt;W.viewport=new nt;let L=[P,W],k=new ol,q=null,Q=null;function j($){let ae=M.indexOf($.inputSource);if(ae===-1)return;let he=T[ae];he!==void 0&&(he.update($.inputSource,$.frame,c||a),he.dispatchEvent({type:$.type,data:$.inputSource}))}function B(){n.removeEventListener("select",j),n.removeEventListener("selectstart",j),n.removeEventListener("selectend",j),n.removeEventListener("squeeze",j),n.removeEventListener("squeezestart",j),n.removeEventListener("squeezeend",j),n.removeEventListener("end",B),n.removeEventListener("inputsourceschange",V);for(let $=0;$<T.length;$++){let ae=M[$];ae!==null&&(M[$]=null,T[$].disconnect(ae))}q=null,Q=null,g.reset();for(let $ in f)delete f[$];if(e.setRenderTarget(y),p=null,m=null,u=null,n=null,E=null,Te.stop(),i.isPresenting=!1,e.setPixelRatio(N),e.setSize(A.width,A.height,!1),D!==null){let $=D.camera;$.fov=D.fov,$.zoom=D.zoom,$.updateProjectionMatrix(),D=null}i.dispatchEvent({type:"sessionend"})}function V($){for(let ae=0;ae<$.removed.length;ae++){let he=$.removed[ae],oe=M.indexOf(he);oe>=0&&(M[oe]=null,T[oe].disconnect(he))}for(let ae=0;ae<$.added.length;ae++){let he=$.added[ae],oe=M.indexOf(he);if(oe===-1){for(let le=0;le<T.length;le++){if(le>=M.length){M.push(he),oe=le;break}if(M[le]===null){M[le]=he,oe=le;break}}if(oe===-1)break}let Me=T[oe];Me&&Me.connect(he)}}function ne($,ae){ae===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(ae.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let ae=T[$];return ae===void 0&&(ae=new Gr,T[$]=ae),ae.getTargetRaySpace()},this.getControllerGrip=function($){let ae=T[$];return ae===void 0&&(ae=new Gr,T[$]=ae),ae.getGripSpace()},this.getHand=function($){let ae=T[$];return ae===void 0&&(ae=new Gr,T[$]=ae),ae.getHandSpace()},this.setFramebufferScaleFactor=function($){s=$,i.isPresenting===!0&&Ie("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,i.isPresenting===!0&&Ie("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return m!==null?m:p},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(n,t)),u},this.getFrame=function(){return d},this.getSession=function(){return n},this.setSession=async function($){if(n=$,n!==null){if(y=e.getRenderTarget(),n.addEventListener("select",j),n.addEventListener("selectstart",j),n.addEventListener("selectend",j),n.addEventListener("squeeze",j),n.addEventListener("squeezestart",j),n.addEventListener("squeezeend",j),n.addEventListener("end",B),n.addEventListener("inputsourceschange",V),v.xrCompatible!==!0&&await t.makeXRCompatible(),N=e.getPixelRatio(),e.getSize(A),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ae=null,he=null,oe=null;v.depth&&(oe=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ae=v.stencil?In:is,he=v.stencil?er:Cn);let Me={colorFormat:t.RGBA8,depthFormat:oe,scaleFactor:s};u=this.getBinding(),m=u.createProjectionLayer(Me),n.updateRenderState({layers:[m]}),e.setPixelRatio(1),e.setSize(m.textureWidth,m.textureHeight,!1),E=new Qt(m.textureWidth,m.textureHeight,{format:nn,type:Mi,depthTexture:new en(m.textureWidth,m.textureHeight,he,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}else{let ae={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(n,t,ae),n.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),E=new Qt(p.framebufferWidth,p.framebufferHeight,{format:nn,type:Mi,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),Te.setContext(n),Te.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()},this.updateCamera=function($){if(n===null)return;let ae=$.near,he=$.far;g.texture!==null&&(g.depthNear>0&&(ae=g.depthNear),g.depthFar>0&&(he=g.depthFar)),k.near=W.near=P.near=ae,k.far=W.far=P.far=he,q===k.near&&Q===k.far||(n.updateRenderState({depthNear:k.near,depthFar:k.far}),q=k.near,Q=k.far),k.layers.mask=6|$.layers.mask,P.layers.mask=-5&k.layers.mask,W.layers.mask=-3&k.layers.mask;let oe=$.parent,Me=k.cameras;ne(k,oe);for(let le=0;le<Me.length;le++)ne(Me[le],oe);k.projectionMatrix.copy(P.projectionMatrix),k.projectionMatrixInverse.copy(P.projectionMatrixInverse),D===null&&$.isPerspectiveCamera&&(D={camera:$,fov:$.fov,zoom:$.zoom}),(function(le,we,Pe){Pe===null?le.matrix.copy(we.matrixWorld):(le.matrix.copy(Pe.matrixWorld),le.matrix.invert(),le.matrix.multiply(we.matrixWorld)),le.matrix.decompose(le.position,le.quaternion,le.scale),le.updateMatrixWorld(!0),le.projectionMatrix.copy(we.projectionMatrix),le.projectionMatrixInverse.copy(we.projectionMatrixInverse),le.isPerspectiveCamera&&(le.fov=2*yo*Math.atan(1/le.projectionMatrix.elements[5]),le.zoom=1)})($,k,oe)},this.getCamera=function(){return k},this.getFoveation=function(){if(m!==null||p!==null)return l},this.setFoveation=function($){l=$,m!==null&&(m.fixedFoveation=$),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=$)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(k)},this.getCameraTexture=function($){return f[$]};let _e=null,Te=new Cm;Te.setAnimationLoop(function($,ae){if(h=ae.getViewerPose(c||a),d=ae,h!==null){let he=h.views;p!==null&&(e.setRenderTargetFramebuffer(E,p.framebuffer),e.setRenderTarget(E));let oe=!1;he.length!==k.cameras.length&&(k.cameras.length=0,oe=!0);for(let le=0;le<he.length;le++){let we=he[le],Pe=null;if(p!==null)Pe=p.getViewport(we);else{let ee=u.getViewSubImage(m,we);Pe=ee.viewport,le===0&&(e.setRenderTargetTextures(E,ee.colorTexture,ee.depthStencilTexture),e.setRenderTarget(E))}let De=L[le];De===void 0&&(De=new Jt,De.layers.enable(le),De.viewport=new nt,L[le]=De),De.matrix.fromArray(we.transform.matrix),De.matrix.decompose(De.position,De.quaternion,De.scale),De.projectionMatrix.fromArray(we.projectionMatrix),De.projectionMatrixInverse.copy(De.projectionMatrix).invert(),De.viewport.set(Pe.x,Pe.y,Pe.width,Pe.height),le===0&&(k.matrix.copy(De.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),oe===!0&&k.cameras.push(De)}let Me=n.enabledFeatures;if(Me&&Me.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&_){u=i.getBinding();let le=u.getDepthInformation(he[0]);le&&le.isValid&&le.texture&&g.init(le,n.renderState)}if(Me&&Me.includes("camera-access")&&_){e.state.unbindTexture(),u=i.getBinding();for(let le=0;le<he.length;le++){let we=he[le].camera;if(we){let Pe=f[we];Pe||(Pe=new Qs,f[we]=Pe);let De=u.getCameraImage(we);Pe.sourceTexture=De}}}}for(let he=0;he<T.length;he++){let oe=M[he],Me=T[he];oe!==null&&Me!==void 0&&Me.update(oe,ae,c||a)}_e&&_e($,ae),ae.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ae}),d=null}),this.setAnimationLoop=function($){_e=$},this.dispose=function(){}}},Ey=new ze,Fm=new Fe;function wy(r,e){function t(n,s){n.matrixAutoUpdate===!0&&n.updateMatrix(),s.value.copy(n.matrix)}function i(n,s){n.opacity.value=s.opacity,s.color&&n.diffuse.value.copy(s.color),s.emissive&&n.emissive.value.copy(s.emissive).multiplyScalar(s.emissiveIntensity),s.map&&(n.map.value=s.map,t(s.map,n.mapTransform)),s.alphaMap&&(n.alphaMap.value=s.alphaMap,t(s.alphaMap,n.alphaMapTransform)),s.bumpMap&&(n.bumpMap.value=s.bumpMap,t(s.bumpMap,n.bumpMapTransform),n.bumpScale.value=s.bumpScale,s.side===Wt&&(n.bumpScale.value*=-1)),s.normalMap&&(n.normalMap.value=s.normalMap,t(s.normalMap,n.normalMapTransform),n.normalScale.value.copy(s.normalScale),s.side===Wt&&n.normalScale.value.negate()),s.displacementMap&&(n.displacementMap.value=s.displacementMap,t(s.displacementMap,n.displacementMapTransform),n.displacementScale.value=s.displacementScale,n.displacementBias.value=s.displacementBias),s.emissiveMap&&(n.emissiveMap.value=s.emissiveMap,t(s.emissiveMap,n.emissiveMapTransform)),s.specularMap&&(n.specularMap.value=s.specularMap,t(s.specularMap,n.specularMapTransform)),s.alphaTest>0&&(n.alphaTest.value=s.alphaTest);let a=e.get(s),o=a.envMap,l=a.envMapRotation;o&&(n.envMap.value=o,n.envMapRotation.value.setFromMatrix4(Ey.makeRotationFromEuler(l)).transpose(),o.isCubeTexture&&o.isRenderTargetTexture===!1&&n.envMapRotation.value.premultiply(Fm),n.reflectivity.value=s.reflectivity,n.ior.value=s.ior,n.refractionRatio.value=s.refractionRatio),s.lightMap&&(n.lightMap.value=s.lightMap,n.lightMapIntensity.value=s.lightMapIntensity,t(s.lightMap,n.lightMapTransform)),s.aoMap&&(n.aoMap.value=s.aoMap,n.aoMapIntensity.value=s.aoMapIntensity,t(s.aoMap,n.aoMapTransform))}return{refreshFogUniforms:function(n,s){s.color.getRGB(n.fogColor.value,lu(r)),s.isFog?(n.fogNear.value=s.near,n.fogFar.value=s.far):s.isFogExp2&&(n.fogDensity.value=s.density)},refreshMaterialUniforms:function(n,s,a,o,l){s.isNodeMaterial?s.uniformsNeedUpdate=!1:s.isMeshBasicMaterial?i(n,s):s.isMeshLambertMaterial?(i(n,s),s.envMap&&(n.envMapIntensity.value=s.envMapIntensity)):s.isMeshToonMaterial?(i(n,s),(function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)})(n,s)):s.isMeshPhongMaterial?(i(n,s),(function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)})(n,s),s.envMap&&(n.envMapIntensity.value=s.envMapIntensity)):s.isMeshStandardMaterial?(i(n,s),(function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,c.roughnessMapTransform)),h.envMap&&(c.envMapIntensity.value=h.envMapIntensity)})(n,s),s.isMeshPhysicalMaterial&&(function(c,h,u){c.ior.value=h.ior,h.diffuseRoughness>0&&(c.diffuseRoughness.value=h.diffuseRoughness,h.diffuseRoughnessMap&&(c.diffuseRoughnessMap.value=h.diffuseRoughnessMap,t(h.diffuseRoughnessMap,c.diffuseRoughnessMapTransform))),h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Wt&&c.clearcoatNormalScale.value.negate())),h.dispersion>0&&(c.dispersion.value=h.dispersion),h.retroreflectivity>0&&(c.retroreflectivity.value=h.retroreflectivity),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessMinimum,c.iridescenceThicknessMaximum.value=h.iridescenceThicknessMaximum,h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=u.texture,c.transmissionSamplerSize.value.set(u.width,u.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,c.specularIntensityMapTransform))})(n,s,l)):s.isMeshMatcapMaterial?(i(n,s),(function(c,h){h.matcap&&(c.matcap.value=h.matcap)})(n,s)):s.isMeshDepthMaterial?i(n,s):s.isMeshDistanceMaterial?(i(n,s),(function(c,h){let u=e.get(h).light;c.referencePosition.value.setFromMatrixPosition(u.matrixWorld),c.nearDistance.value=u.shadow.camera.near,c.farDistance.value=u.shadow.camera.far})(n,s)):s.isMeshNormalMaterial?i(n,s):s.isLineBasicMaterial?((function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform))})(n,s),s.isLineDashedMaterial&&(function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale})(n,s)):s.isPointsMaterial?(function(c,h,u,m){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*u,c.scale.value=.5*m,h.map&&(c.map.value=h.map,t(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(n,s,a,o):s.isSpriteMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(n,s):s.isShadowMaterial?(n.color.value.copy(s.color),n.opacity.value=s.opacity):s.isShaderMaterial&&(s.uniformsNeedUpdate=!1)}}}function Ay(r,e,t,i){let n={},s={};function a(u,m,p,d){if((function(_,g,f,v){let y=_.value,E=g+"_"+f;if(Array.isArray(y)){v[E]===void 0&&(v[E]=[]);let T=v[E],M=!1;for(let A=0;A<y.length;A++)l(y[A],T,A)===!0&&(M=!0);return M}return l(y,v,E)})(u,m,p,d)===!0){let _=u.__offset,g=u.value;if(Array.isArray(g)){let f=0;for(let v=0;v<g.length;v++){let y=g[v],E=c(y,!0);o(y,u.__data,f),f+=E.storage/Float32Array.BYTES_PER_ELEMENT}}else o(g,u.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,_,u.__data)}}function o(u,m,p){typeof u=="number"||typeof u=="boolean"?m[p]=u:u.isMatrix3?(m[p]=u.elements[0],m[p+1]=u.elements[1],m[p+2]=u.elements[2],m[p+3]=0,m[p+4]=u.elements[3],m[p+5]=u.elements[4],m[p+6]=u.elements[5],m[p+7]=0,m[p+8]=u.elements[6],m[p+9]=u.elements[7],m[p+10]=u.elements[8],m[p+11]=0):ArrayBuffer.isView(u)?m.set(u.subarray(0,m.length-p),p):u.toArray(m,p)}function l(u,m,p){if(m[p]===void 0)return typeof u=="number"||typeof u=="boolean"?m[p]=u:ArrayBuffer.isView(u)?m[p]=u.slice():m[p]=u.clone(),!0;{let d=m[p];if(typeof u=="number"||typeof u=="boolean"){if(d!==u)return m[p]=u,!0}else{if(ArrayBuffer.isView(u))return!0;if(d.equals(u)===!1)return d.copy(u),!0}}return!1}function c(u,m){let p={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(p.boundary=4,p.storage=4):u.isVector2?(p.boundary=8,p.storage=8):u.isVector3||u.isColor?(p.boundary=16,p.storage=12):u.isVector4?(p.boundary=16,p.storage=16):u.isMatrix3?(p.boundary=16,p.storage=48):u.isMatrix4?(p.boundary=16,p.storage=64):u.isTexture?Ie("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(u)?(p.boundary=16,p.storage=u.byteLength):Ie("WebGLRenderer: Unsupported uniform value type.",u),m===!0&&(p.boundary=16,p.storage=16*Math.ceil(p.storage/16)),p}function h(u){let m=u.target;m.removeEventListener("dispose",h),r.deleteBuffer(n[m.id]),delete n[m.id],delete s[m.id]}return{bind:function(u,m){let p=m.program;i.uniformBlockBinding(u,p,n[u.id])},update:function(u,m){let p=n[u.id];p===void 0&&((function(g){let f=g.uniforms,v=0,y=16;for(let T=0,M=f.length;T<M;T++){let A=Array.isArray(f[T])?f[T]:[f[T]];for(let N=0,D=A.length;N<D;N++){let P=A[N],W=Array.isArray(P.value)?P.value:[P.value],L=Array.isArray(f[T])||Array.isArray(P.value),k=v;for(let Q=0,j=W.length;Q<j;Q++){let B=c(W[Q],L),V=v%y,ne=V%B.boundary,_e=V+ne;v+=ne,_e!==0&&y-_e<B.storage&&(v+=y-_e),Q===0&&(k=v),v+=B.storage}let q=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new q((v-k)/Float32Array.BYTES_PER_ELEMENT),P.__offset=k}}let E=v%y;E>0&&(v+=y-E),g.__size=v,g.__cache={}})(u),p=(function(g){let f=r.createBuffer(),v=g.__size,y=g.usage;return r.bindBuffer(r.UNIFORM_BUFFER,f),r.bufferData(r.UNIFORM_BUFFER,v,y),r.bindBuffer(r.UNIFORM_BUFFER,null),f})(u),n[u.id]=p,u.addEventListener("dispose",h));let d=m.program;i.updateUBOMapping(u,d);let _=e.render.frame;s[u.id]!==_&&((function(g){let f=n[g.id],v=g.uniforms,y=g.__cache;r.bindBuffer(r.UNIFORM_BUFFER,f);for(let E=0,T=v.length;E<T;E++){let M=v[E];if(Array.isArray(M))for(let A=0,N=M.length;A<N;A++)a(M[A],E,A,y);else a(M,E,0,y)}r.bindBuffer(r.UNIFORM_BUFFER,null)})(u),s[u.id]=_)},dispose:function(){for(let u in n)r.deleteBuffer(n[u]);n={},s={}}}}Fm.set(-1,0,0,0,1,0,0,0,1);var Ry=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Oi=null;function Cy(){return Oi===null&&(Oi=new Ys(Ry,16,16,tr,Ui),Oi.name="DFG_LUT",Oi.minFilter=Gt,Oi.magFilter=Gt,Oi.wrapS=dl,Oi.wrapT=dl,Oi.generateMipmaps=!1,Oi.needsUpdate=!0),Oi}var El=class{constructor(e={}){let{canvas:t=qp(),context:i=null,depth:n=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:m=!1,outputBufferType:p=Mi}=e,d;if(this.isWebGLRenderer=!0,i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=a;let _=p,g=new Set([Mh,Sh,yh]),f=new Set([Mi,Cn,xa,er,vh,xh]),v=new Uint32Array(4),y=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[]},T=null,M=null,A=[],N=[],D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,W=!1,L=null,k=null,q=null,Q=null;this._outputColorSpace=eu;let j=0,B=0,V=null,ne=-1,_e=null,Te=new nt,$=new nt,ae=null,he=new Ce(0),oe=0,Me=t.width,le=t.height,we=1,Pe=null,De=null,ee=new nt(0,0,Me,le),se=new nt(0,0,Me,le),C=!1,Y=new Qi,S=new $s,x=!1,R=!1,z=new ze,F=new w,H=new nt,K={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},I=!1;function J(){return V===null?we:1}let ue,fe,te,ke,ve,ye,it,Je,me,Ae,Ve,_t,rt,dt,pt,be,qe,Xe,Lt,Tt,vt,Nt,Vi,U=i;function Fa(b,O){return t.getContext(b,O)}try{let b={alpha:!0,depth:n,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",ac,!1),t.addEventListener("webglcontextrestored",oc,!1),t.addEventListener("webglcontextcreationerror",lc,!1),U===null){let O="webgl2";if(U=Fa(O,b),U===null)throw Fa(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}sc()}catch(b){throw t.removeEventListener("webglcontextlost",ac,!1),t.removeEventListener("webglcontextrestored",oc,!1),t.removeEventListener("webglcontextcreationerror",lc,!1),Le("WebGLRenderer: "+b.message),b}function sc(){ue=new Gv(U),ue.init(),vt=new My(U,ue),fe=new Nv(U,ue,e,vt),te=new yy(U,ue),fe.reversedDepthBuffer&&m&&te.buffers.depth.setReversed(!0),k=U.createFramebuffer(),q=U.createFramebuffer(),Q=U.createFramebuffer(),ke=new Wv(U),ve=new ay,ye=new Sy(U,ue,te,ve,fe,vt,ke),it=new kv(P),Je=new $g(U),Nt=new Pv(U,Je),me=new Vv(U,Je,ke,Nt),Ae=new jv(U,me,Je,Nt,ke),Xe=new Xv(U,fe,ye),pt=new Dv(ve),Ve=new sy(P,it,ue,fe,Nt,pt),_t=new wy(P,ve),rt=new ly,dt=new my(ue),qe=new Iv(P,it,te,Ae,d,l),be=new xy(P,Ae,fe),Vi=new Ay(U,ke,fe,te),Lt=new Lv(U,ue,ke),Tt=new Hv(U,ue,ke),ke.programs=Ve.programs,P.capabilities=fe,P.extensions=ue,P.properties=ve,P.renderLists=rt,P.shadowMap=be,P.state=te,P.info=ke}_!==Mi&&(D=new Yv(_,t.width,t.height,o,n,s));let yt=new Eu(P,U);function ac(b){b.preventDefault(),Gs("WebGLRenderer: Context Lost."),W=!0}function oc(){Gs("WebGLRenderer: Context Restored."),W=!1;let b=ke.autoReset,O=be.enabled,G=be.autoUpdate,Z=be.needsUpdate,X=be.type;sc(),ke.autoReset=b,be.enabled=O,be.autoUpdate=G,be.needsUpdate=Z,be.type=X}function lc(b){Le("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function nd(b){let O=b.target;O.removeEventListener("dispose",nd),(function(G){(function(Z){let X=ve.get(Z).programs;X!==void 0&&(X.forEach(function(ce){Ve.releaseProgram(ce)}),Z.isShaderMaterial&&Ve.releaseShaderCache(Z))})(G),ve.remove(G)})(O)}function rd(b,O,G,Z){L!==null&&b.isNodeMaterial&&L.setObject(Z,b),x===!0&&pt.setState(b,G,!1),b.transparent===!0&&b.side===ti&&b.forceSinglePass===!1?(b.side=Wt,b.needsUpdate=!0,ys(b,O,Z),b.side=Qr,b.needsUpdate=!0,ys(b,O,Z),b.side=ti):ys(b,O,Z)}this.xr=yt,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let b=ue.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=ue.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return we},this.setPixelRatio=function(b){b!==void 0&&(we=b,this.setSize(Me,le,!1))},this.getSize=function(b){return b.set(Me,le)},this.setSize=function(b,O,G=!0){yt.isPresenting?Ie("WebGLRenderer: Can't change size while VR device is presenting."):(Me=b,le=O,t.width=Math.floor(b*we),t.height=Math.floor(O*we),G===!0&&(t.style.width=b+"px",t.style.height=O+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,b,O))},this.getDrawingBufferSize=function(b){return b.set(Me*we,le*we).floor()},this.setDrawingBufferSize=function(b,O,G){Me=b,le=O,we=G,t.width=Math.floor(b*G),t.height=Math.floor(O*G),this.setViewport(0,0,b,O)},this.setEffects=function(b){if(_!==Mi){if(b){for(let O=0;O<b.length;O++)if(b[O].isOutputPass===!0){Ie("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(b||[])}else Le("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.")},this.getCurrentViewport=function(b){return b.copy(Te)},this.getViewport=function(b){return b.copy(ee)},this.setViewport=function(b,O,G,Z){b.isVector4?ee.set(b.x,b.y,b.z,b.w):ee.set(b,O,G,Z),te.viewport(Te.copy(ee).multiplyScalar(J()).round())},this.getScissor=function(b){return b.copy(se)},this.setScissor=function(b,O,G,Z){b.isVector4?se.set(b.x,b.y,b.z,b.w):se.set(b,O,G,Z),te.scissor($.copy(se).multiplyScalar(J()).round())},this.getScissorTest=function(){return C},this.setScissorTest=function(b){te.setScissorTest(C=b)},this.setOpaqueSort=function(b){Pe=b},this.setTransparentSort=function(b){De=b},this.getClearColor=function(b){return b.copy(qe.getClearColor())},this.setClearColor=function(){qe.setClearColor(...arguments)},this.getClearAlpha=function(){return qe.getClearAlpha()},this.setClearAlpha=function(){qe.setClearAlpha(...arguments)},this.clear=function(b=!0,O=!0,G=!0){let Z=0;if(b){let X=!1;if(V!==null){let ce=V.texture.format;X=g.has(ce)}if(X){let ce=V.texture.type,ge=f.has(ce),xe=qe.getClearColor(),Se=qe.getClearAlpha(),Re=xe.r,Ke=xe.g,Qe=xe.b;ge?(v[0]=Re,v[1]=Ke,v[2]=Qe,v[3]=Se,U.clearBufferuiv(U.COLOR,0,v)):(y[0]=Re,y[1]=Ke,y[2]=Qe,y[3]=Se,U.clearBufferiv(U.COLOR,0,y))}else Z|=U.COLOR_BUFFER_BIT}O&&(Z|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),G&&(Z|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&U.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),L=b},this.dispose=function(){t.removeEventListener("webglcontextlost",ac,!1),t.removeEventListener("webglcontextrestored",oc,!1),t.removeEventListener("webglcontextcreationerror",lc,!1),qe.dispose(),rt.dispose(),dt.dispose(),ye.dispose(),ve.dispose(),it.dispose(),Ae.dispose(),me.dispose(),Nt.dispose(),Vi.dispose(),Ve.dispose(),yt.dispose(),yt.removeEventListener("sessionstart",sd),yt.removeEventListener("sessionend",ad),zn.stop()},this.renderBufferDirect=function(b,O,G,Z,X,ce){O===null&&(O=K);let ge=X.isMesh&&X.matrixWorld.determinantAffine()<0,xe=(function($e,ct,It,Ue,Be){ct.isScene!==!0&&(ct=K),ye.resetTextureUnits();let pi=ct.fog,uc=Ue.isMeshStandardMaterial||Ue.isMeshLambertMaterial||Ue.isMeshPhongMaterial?ct.environment:null,Ss=V===null?P.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:Ze.workingColorSpace,Ms=Ue.isMeshStandardMaterial||Ue.isMeshLambertMaterial&&!Ue.envMap||Ue.isMeshPhongMaterial&&!Ue.envMap,Ai=it.get(Ue.envMap||uc,Ms),xr=Ue.vertexColors===!0&&!!It.attributes.color&&It.attributes.color.itemSize===4,Hi=!!It.attributes.tangent&&(!!Ue.normalMap||Ue.anisotropy>0),dc=!!It.morphAttributes.position,yr=!!It.morphAttributes.normal,Of=!!It.morphAttributes.color,pc=Di;Ue.toneMapped&&(V!==null&&V.isXRRenderTarget!==!0||(pc=P.toneMapping));let md=It.morphAttributes.position||It.morphAttributes.normal||It.morphAttributes.color,Ff=md!==void 0?md.length:0,Ge=ve.get(Ue),Wi=M.state.lights;if(x===!0&&(R===!0||$e!==_e)){let ot=$e===_e&&Ue.id===ne;pt.setState(Ue,$e,ot)}let mi=!1,mc=!1;Ue.version===Ge.__version?Ge.needsLights&&Ge.lightsStateVersion!==Wi.state.version||Be.isBatchedMesh&&Ge.batching===!1?mi=!0:Be.isBatchedMesh||Ge.batching!==!0?Be.isBatchedMesh&&Ge.batchingColor===!0&&Be._colorsTexture===null||Be.isBatchedMesh&&Ge.batchingColor===!1&&Be._colorsTexture!==null||Be.isInstancedMesh&&Ge.instancing===!1?mi=!0:Be.isInstancedMesh||Ge.instancing!==!0?Be.isSkinnedMesh&&Ge.skinning===!1?mi=!0:Be.isSkinnedMesh||Ge.skinning!==!0?Be.isInstancedMesh&&Ge.instancingColor===!0&&Be.instanceColor===null||Be.isInstancedMesh&&Ge.instancingColor===!1&&Be.instanceColor!==null||Be.isInstancedMesh&&Ge.instancingMorph===!0&&Be.morphTexture===null||Be.isInstancedMesh&&Ge.instancingMorph===!1&&Be.morphTexture!==null||Ge.envMap!==Ai||Ue.fog===!0&&Ge.fog!==pi?mi=!0:Ge.numClippingPlanes===void 0||Ge.numClippingPlanes===pt.numPlanes&&Ge.numIntersection===pt.numIntersection?Ge.vertexAlphas!==xr||Ge.vertexTangents!==Hi||Ge.morphTargets!==dc||Ge.morphNormals!==yr||Ge.morphColors!==Of||Ge.morphTargetsCount!==Ff||Ge.numLightProbeGrids!==hd(M.state.lightProbeGridArray)?mi=!0:Ge.outputColorSpace===Ss&&Ge.toneMapping===pc||(mc=!0):mi=!0:mi=!0:mi=!0:mi=!0:(mi=!0,Ge.__version=Ue.version);let fn=Ge.currentProgram;mi!==!0&&mc!==!0||(fn=mc===!0?(function(ot,ai,fi,Ts,gd){let kn=ve.get(ot),_d=kn.currentProgram.id+","+Ts+","+gd,Es=kn.programVariants.get(_d);return Es===void 0?(Es=ys(ot,ai,fi),kn.programVariants.set(_d,Es)):(kn.currentProgram=Es,kn.uniformsList=null,kn.outputColorSpace=Ts,kn.toneMapping=gd),Es})(Ue,ct,Be,Ss,pc):ys(Ue,ct,Be),L&&Ue.isNodeMaterial&&L.onUpdateProgram(Ue,fn,Ge));let fd=!1,bs=!1,fc=!1,ht=fn.getUniforms(),ri=Ge.uniforms;if(te.useProgram(fn.program)&&(fd=!0,bs=!0,fc=!0),Ue.id!==ne&&(ne=Ue.id,bs=!0),fd||_e!==$e){te.buffers.depth.getReversed()&&$e.reversedDepth!==!0&&($e._reversedDepth=!0,$e.updateProjectionMatrix()),ht.setValue(U,"projectionMatrix",$e.projectionMatrix),ht.setValue(U,"viewMatrix",$e.matrixWorldInverse);let ot=ht.map.cameraPosition;ot!==void 0&&ot.setValue(U,F.setFromMatrixPosition($e.matrixWorld)),fe.logarithmicDepthBuffer&&ht.setValue(U,"logDepthBufFC",2/(Math.log($e.far+1)/Math.LN2)),(Ue.isMeshPhongMaterial||Ue.isMeshToonMaterial||Ue.isMeshLambertMaterial||Ue.isMeshBasicMaterial||Ue.isMeshStandardMaterial||Ue.isShaderMaterial)&&ht.setValue(U,"isOrthographic",$e.isOrthographicCamera===!0),_e!==$e&&(_e=$e,bs=!0,fc=!0)}if(Ge.needsLights&&(Wi.state.sunShadowMap.length>0&&ht.setValue(U,"sunShadowMap",Wi.state.sunShadowMap,ye),Wi.state.directionalShadowMap.length>0&&ht.setValue(U,"directionalShadowMap",Wi.state.directionalShadowMap,ye),Wi.state.spotShadowMap.length>0&&ht.setValue(U,"spotShadowMap",Wi.state.spotShadowMap,ye),Wi.state.pointShadowMap.length>0&&ht.setValue(U,"pointShadowMap",Wi.state.pointShadowMap,ye)),Be.isSkinnedMesh){ht.setOptional(U,Be,"bindMatrix"),ht.setOptional(U,Be,"bindMatrixInverse");let ot=Be.skeleton;ot&&(ot.boneTexture===null&&ot.computeBoneTexture(),ht.setValue(U,"boneTexture",ot.boneTexture,ye))}Be.isBatchedMesh&&(ht.setOptional(U,Be,"batchingTexture"),ht.setValue(U,"batchingTexture",Be._matricesTexture,ye),ht.setOptional(U,Be,"batchingIdTexture"),ht.setValue(U,"batchingIdTexture",Be._indirectTexture,ye),ht.setOptional(U,Be,"batchingColorTexture"),Be._colorsTexture!==null&&ht.setValue(U,"batchingColorTexture",Be._colorsTexture,ye));let gc=It.morphAttributes;if(gc.position===void 0&&gc.normal===void 0&&gc.color===void 0||Xe.update(Be,It,fn),(bs||Ge.receiveShadow!==Be.receiveShadow)&&(Ge.receiveShadow=Be.receiveShadow,ht.setValue(U,"receiveShadow",Be.receiveShadow)),(Ue.isMeshStandardMaterial||Ue.isMeshLambertMaterial||Ue.isMeshPhongMaterial)&&Ue.envMap===null&&ct.environment!==null&&(ri.envMapIntensity.value=ct.environmentIntensity),ri.dfgLUT!==void 0&&(ri.dfgLUT.value=Cy()),bs){if(ht.setValue(U,"toneMappingExposure",P.toneMappingExposure),Ge.needsLights&&(Yt=fc,(si=ri).ambientLightColor.needsUpdate=Yt,si.lightProbe.needsUpdate=Yt,si.sunLights.needsUpdate=Yt,si.sunLightShadows.needsUpdate=Yt,si.directionalLights.needsUpdate=Yt,si.directionalLightShadows.needsUpdate=Yt,si.pointLights.needsUpdate=Yt,si.pointLightShadows.needsUpdate=Yt,si.spotLights.needsUpdate=Yt,si.spotLightShadows.needsUpdate=Yt,si.rectAreaLights.needsUpdate=Yt,si.hemisphereLights.needsUpdate=Yt),pi&&Ue.fog===!0&&_t.refreshFogUniforms(ri,pi),_t.refreshMaterialUniforms(ri,Ue,we,le,M.state.transmissionRenderTarget[$e.id]),Ge.needsLights&&Ge.numLightProbeGrids>0){let ot=E,ai=0;for(let fi of M.state.lightProbeGridArray)fi.texture!==null&&(ot.textures[ai]=fi.texture,ot.min[ai]=fi.boundingBox.min,ot.max[ai]=fi.boundingBox.max,ot.resolution[ai]=fi.resolution,ai++);for(let fi in ot)ot[fi].length=ai;ri.probesSH.value=ot.textures,ri.probesMin.value=ot.min,ri.probesMax.value=ot.max,ri.probesResolution.value=ot.resolution}ns.upload(U,ud(Ge),ri,ye)}var si,Yt;if(Ue.isShaderMaterial&&Ue.uniformsNeedUpdate===!0&&(ns.upload(U,ud(Ge),ri,ye),Ue.uniformsNeedUpdate=!1),Ue.isSpriteMaterial&&ht.setValue(U,"center",Be.center),ht.setValue(U,"modelViewMatrix",Be.modelViewMatrix),ht.setValue(U,"normalMatrix",Be.normalMatrix),ht.setValue(U,"modelMatrix",Be.matrixWorld),Ue.uniformsGroups!==void 0){let ot=Ue.uniformsGroups;for(let ai=0,fi=ot.length;ai<fi;ai++){let Ts=ot[ai];Vi.update(Ts,fn),Vi.bind(Ts,fn)}}return fn})(b,O,G,Z,X);te.setMaterial(Z,ge);let Se=G.index,Re=1;if(Z.wireframe===!0){if(Se=me.getWireframeAttribute(G),Se===void 0)return;Re=2}let Ke=G.drawRange,Qe=G.attributes.position,Ee=Ke.start*Re,Ye=(Ke.start+Ke.count)*Re;ce!==null&&(Ee=Math.max(Ee,ce.start*Re),Ye=Math.min(Ye,(ce.start+ce.count)*Re)),Se!==null?(Ee=Math.max(Ee,0),Ye=Math.min(Ye,Se.count)):Qe!=null&&(Ee=Math.max(Ee,0),Ye=Math.min(Ye,Qe.count));let Et=Ye-Ee;if(Et<0||Et===1/0)return;let mt;Nt.setup(X,Z,xe,G,Se);let ft=Lt;if(Se!==null&&(mt=Je.get(Se),ft=Tt,ft.setIndex(mt)),X.isMesh)Z.wireframe===!0?(te.setLineWidth(Z.wireframeLinewidth*J()),ft.setMode(U.LINES)):ft.setMode(U.TRIANGLES);else if(X.isLine){let $e=Z.linewidth;$e===void 0&&($e=1),te.setLineWidth($e*J()),X.isLineSegments?ft.setMode(U.LINES):X.isLineLoop?ft.setMode(U.LINE_LOOP):ft.setMode(U.LINE_STRIP)}else X.isPoints?ft.setMode(U.POINTS):X.isSprite&&ft.setMode(U.TRIANGLES);if(X.isBatchedMesh)if(ue.get("WEBGL_multi_draw"))ft.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let $e=X._multiDrawStarts,ct=X._multiDrawCounts,It=X._multiDrawCount,Ue=Se?Je.get(Se).bytesPerElement:1,Be=ve.get(Z).currentProgram.getUniforms();for(let pi=0;pi<It;pi++)Be.setValue(U,"_gl_DrawID",pi),ft.render($e[pi]/Ue,ct[pi])}else if(X.isInstancedMesh)ft.renderInstances(Ee,Et,X.count);else if(G.isInstancedBufferGeometry){let $e=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,ct=Math.min(G.instanceCount,$e);ft.renderInstances(Ee,Et,ct)}else ft.render(Ee,Et)},this.compile=function(b,O,G=null){G===null&&(G=b),L!==null&&L.renderStart(b,O,G),M=dt.get(G),M.init(O),N.push(M),G.traverseVisible(function(X){X.isLight&&X.layers.test(O.layers)&&(M.pushLight(X),X.castShadow&&M.pushShadow(X))}),b!==G&&b.traverseVisible(function(X){X.isLight&&X.layers.test(O.layers)&&(M.pushLight(X),X.castShadow&&M.pushShadow(X))}),M.setupLights(),L!==null&&L.updateLights(M.state.lightsArray),R=this.localClippingEnabled,x=pt.init(this.clippingPlanes,R),x===!0&&pt.setGlobalState(this.clippingPlanes,O),L!==null&&be.render(M.state.shadowsArray,G,O);let Z=new Set;return b.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let ce=X.material;if(ce)if(Array.isArray(ce))for(let ge=0;ge<ce.length;ge++){let xe=ce[ge];rd(xe,G,O,X),Z.add(xe)}else rd(ce,G,O,X),Z.add(ce)}),M=N.pop(),L!==null&&L.renderEnd(),Z},this.compileAsync=function(b,O,G=null){let Z=this.compile(b,O,G);return new Promise(X=>{function ce(){Z.forEach(function(ge){let xe=ve.get(ge).currentProgram;(xe===void 0||xe.isReady())&&Z.delete(ge)}),Z.size!==0?setTimeout(ce,10):X(b)}ue.get("KHR_parallel_shader_compile")!==null?ce():setTimeout(ce,10)})};let cc=null;function sd(){zn.stop()}function ad(){zn.start()}let zn=new Cm;function hc(b,O,G,Z){if(b.visible===!1)return;if(b.layers.test(O.layers)){if(b.isGroup)G=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(O);else if(b.isLight)M.pushLight(b),b.castShadow&&M.pushShadow(b);else if(b.isSprite){let ce=O.isArrayCamera?S:Y;if(!b.frustumCulled||b.intersectsFrustum(ce)){Z&&H.setFromMatrixPosition(b.matrixWorld).applyMatrix4(z);let ge=Ae.update(b),xe=b.material;xe.visible&&T.push(b,ge,xe,G,H.z,null,O)}}else if(b.isMesh||b.isLine||b.isPoints){let ce=O.isArrayCamera?S:Y;if(!b.frustumCulled||b.intersectsFrustum(ce)){let ge=Ae.update(b),xe=b.material;if(Z&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),H.copy(b.boundingSphere.center)):(ge.boundingSphere===null&&ge.computeBoundingSphere(),H.copy(ge.boundingSphere.center)),H.applyMatrix4(b.matrixWorld).applyMatrix4(z)),Array.isArray(xe)){let Se=ge.groups;for(let Re=0,Ke=Se.length;Re<Ke;Re++){let Qe=Se[Re],Ee=xe[Qe.materialIndex];Ee&&Ee.visible&&T.push(b,ge,Ee,G,H.z,Qe,O)}}else xe.visible&&T.push(b,ge,xe,G,H.z,null,O)}}}let X=b.children;for(let ce=0,ge=X.length;ce<ge;ce++)hc(X[ce],O,G,Z)}function od(b,O,G,Z){let{opaque:X,transmissive:ce,transparent:ge}=b;M.setupLightsView(G),x===!0&&pt.setGlobalState(P.clippingPlanes,G),Z&&te.viewport(Te.copy(Z)),X.length>0&&Ba(X,O,G),ce.length>0&&Ba(ce,O,G),ge.length>0&&Ba(ge,O,G),te.buffers.depth.setTest(!0),te.buffers.depth.setMask(!0),te.buffers.color.setMask(!0),te.setPolygonOffset(!1)}function ld(b,O,G,Z){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[Z.id]===void 0){let Qe=ue.has("EXT_color_buffer_half_float")||ue.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[Z.id]=new Qt(1,1,{generateMipmaps:!0,type:Qe?Ui:Mi,minFilter:Rn,samples:Math.max(4,fe.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ze.workingColorSpace})}let X=M.state.transmissionRenderTarget[Z.id],ce=Z.viewport||Te;X.setSize(ce.z*P.transmissionResolutionScale,ce.w*P.transmissionResolutionScale);let ge=P.getRenderTarget(),xe=P.getActiveCubeFace(),Se=P.getActiveMipmapLevel();P.setRenderTarget(X),P.getClearColor(he),oe=P.getClearAlpha(),oe<1&&P.setClearColor(16777215,.5),P.clear(),I&&qe.render(G);let Re=P.toneMapping;P.toneMapping=Di;let Ke=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),M.setupLightsView(Z),x===!0&&pt.setGlobalState(P.clippingPlanes,Z),Ba(b,G,Z),ye.updateMultisampleRenderTarget(X),ye.updateRenderTargetMipmap(X),ue.has("WEBGL_multisampled_render_to_texture")===!1){let Qe=!1;for(let Ee=0,Ye=O.length;Ee<Ye;Ee++){let Et=O[Ee],{object:mt,geometry:ft,material:$e,group:ct}=Et;if($e.side===ti&&mt.layers.test(Z.layers)){let It=$e.side;$e.side=Wt,$e.needsUpdate=!0,cd(mt,G,Z,ft,$e,ct),$e.side=It,$e.needsUpdate=!0,Qe=!0}}Qe===!0&&(ye.updateMultisampleRenderTarget(X),ye.updateRenderTargetMipmap(X))}P.setRenderTarget(ge,xe,Se),P.setClearColor(he,oe),Ke!==void 0&&(Z.viewport=Ke),P.toneMapping=Re}function Ba(b,O,G){let Z=O.isScene===!0?O.overrideMaterial:null;for(let X=0,ce=b.length;X<ce;X++){let ge=b[X],{object:xe,geometry:Se,group:Re}=ge,Ke=ge.material;Ke.allowOverride===!0&&Z!==null&&(Ke=Z),xe.layers.test(G.layers)&&cd(xe,O,G,Se,Ke,Re)}}function cd(b,O,G,Z,X,ce){L!==null&&X.isNodeMaterial&&L.setObject(b,X),b.onBeforeRender(P,O,G,Z,X,ce),b.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),X.onBeforeRender(P,O,G,Z,b,ce),X.transparent===!0&&X.side===ti&&X.forceSinglePass===!1?(X.side=Wt,X.needsUpdate=!0,P.renderBufferDirect(G,O,Z,X,b,ce),X.side=Qr,X.needsUpdate=!0,P.renderBufferDirect(G,O,Z,X,b,ce),X.side=ti):P.renderBufferDirect(G,O,Z,X,b,ce),b.onAfterRender(P,O,G,Z,X,ce)}function hd(b){let O=0;for(let G of b)G.texture!==null&&O++;return O}function ys(b,O,G){O.isScene!==!0&&(O=K);let Z=ve.get(b),X=M.state.lights,ce=M.state.shadowsArray,ge=X.state.version,xe=Ve.getParameters(b,X.state,ce,O,G,M.state.lightProbeGridArray),Se=Ve.getProgramCacheKey(xe),Re=Z.programs;Z.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?O.environment:null,Z.fog=O.fog;let Ke=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;Z.envMap=it.get(b.envMap||Z.environment,Ke),Z.envMapRotation=Z.environment!==null&&b.envMap===null?O.environmentRotation:b.envMapRotation,Re===void 0&&(b.addEventListener("dispose",nd),Re=new Map,Z.programs=Re,Z.programVariants=new Map);let Qe=Re.get(Se);if(Qe!==void 0){if(Z.currentProgram===Qe&&Z.lightsStateVersion===ge)return dd(b,xe),Qe}else xe.uniforms=Ve.getUniforms(b),L!==null&&b.isNodeMaterial&&L.build(b,G,xe),b.onBeforeCompile(xe,P),Qe=Ve.acquireProgram(xe,Se),Re.set(Se,Qe),Z.uniforms=xe.uniforms;let Ee=Z.uniforms;return(b.isShaderMaterial||b.isRawShaderMaterial)&&b.clipping!==!0||(Ee.clippingPlanes=pt.uniform),dd(b,xe),Z.needsLights=(function(Ye){return Ye.isMeshLambertMaterial||Ye.isMeshToonMaterial||Ye.isMeshPhongMaterial||Ye.isMeshStandardMaterial||Ye.isShadowMaterial||Ye.isShaderMaterial&&Ye.lights===!0})(b),Z.lightsStateVersion=ge,Z.needsLights&&(Ee.ambientLightColor.value=X.state.ambient,Ee.lightProbe.value=X.state.probe,Ee.sunLights.value=X.state.sun,Ee.sunLightShadows.value=X.state.sunShadow,Ee.directionalLights.value=X.state.directional,Ee.directionalLightShadows.value=X.state.directionalShadow,Ee.spotLights.value=X.state.spot,Ee.spotLightShadows.value=X.state.spotShadow,Ee.rectAreaLights.value=X.state.rectArea,Ee.ltc_1.value=X.state.rectAreaLTC1,Ee.ltc_2.value=X.state.rectAreaLTC2,Ee.pointLights.value=X.state.point,Ee.pointLightShadows.value=X.state.pointShadow,Ee.hemisphereLights.value=X.state.hemi,Ee.sunShadowMatrix.value=X.state.sunShadowMatrix,Ee.sunShadowCascade.value=X.state.sunShadowCascade,Ee.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Ee.spotLightMatrix.value=X.state.spotLightMatrix,Ee.spotLightMap.value=X.state.spotLightMap,Ee.pointShadowMatrix.value=X.state.pointShadowMatrix),Z.numLightProbeGrids=hd(M.state.lightProbeGridArray),Z.currentProgram=Qe,Z.uniformsList=null,Qe}function ud(b){if(b.uniformsList===null){let O=b.currentProgram.getUniforms();b.uniformsList=ns.seqWithValue(O.seq,b.uniforms)}return b.uniformsList}function dd(b,O){let G=ve.get(b);G.outputColorSpace=O.outputColorSpace,G.batching=O.batching,G.batchingColor=O.batchingColor,G.instancing=O.instancing,G.instancingColor=O.instancingColor,G.instancingMorph=O.instancingMorph,G.skinning=O.skinning,G.morphTargets=O.morphTargets,G.morphNormals=O.morphNormals,G.morphColors=O.morphColors,G.morphTargetsCount=O.morphTargetsCount,G.numClippingPlanes=O.numClippingPlanes,G.numIntersection=O.numClipIntersection,G.vertexAlphas=O.vertexAlphas,G.vertexTangents=O.vertexTangents,G.toneMapping=O.toneMapping}function pd(b){let O=ve.get(b);return O.__readFormat===b.format&&O.__readType===b.type||(O.__readFormat=b.format,O.__readType=b.type,O.__formatReadable=fe.textureFormatReadable(b.format),O.__typeReadable=fe.textureTypeReadable(b.type)),O}zn.setAnimationLoop(function(b){cc&&cc(b)}),typeof self<"u"&&zn.setContext(self),this.setAnimationLoop=function(b){cc=b,yt.setAnimationLoop(b),b===null?zn.stop():zn.start()},yt.addEventListener("sessionstart",sd),yt.addEventListener("sessionend",ad),this.render=function(b,O){if(O!==void 0&&O.isCamera!==!0)return void Le("WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(W===!0)return;L!==null&&L.renderStart(b,O);let G=yt.enabled===!0&&yt.isPresenting===!0,Z=D!==null&&(V===null||G)&&D.begin(P,V);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),yt.enabled!==!0||yt.isPresenting!==!0||D!==null&&D.isCompositing()!==!1||(yt.cameraAutoUpdate===!0&&yt.updateCamera(O),O=yt.getCamera()),b.isScene===!0&&b.onBeforeRender(P,b,O,V),M=dt.get(b,N.length),M.init(O),M.state.textureUnits=ye.getTextureUnits(),N.push(M),z.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?S.setFromArrayCamera(O):Y.setFromProjectionMatrix(z,au,O.reversedDepth),R=this.localClippingEnabled,x=pt.init(this.clippingPlanes,R),T=rt.get(b,A.length),T.init(),A.push(T),this.info.render.frame++,yt.enabled===!0&&yt.isPresenting===!0){let ce=P.xr.getDepthSensingMesh();ce!==null&&hc(ce,O,-1/0,P.sortObjects)}hc(b,O,0,P.sortObjects),T.finish(),L!==null&&L.updateLights(M.state.lightsArray),P.sortObjects===!0&&T.sort(Pe,De),I=yt.enabled===!1||yt.isPresenting===!1||yt.hasDepthSensing()===!1,I&&qe.addToRenderList(T,b),this.info.autoReset===!0&&this.info.reset(),x===!0&&pt.beginShadows();let X=M.state.shadowsArray;if(be.render(X,b,O),x===!0&&pt.endShadows(),(Z&&D.hasRenderPass())===!1){let ce=T.opaque,ge=T.transmissive;if(M.setupLights(),O.isArrayCamera){let xe=O.cameras;if(ge.length>0)for(let Se=0,Re=xe.length;Se<Re;Se++)ld(ce,ge,b,xe[Se]);I&&qe.render(b);for(let Se=0,Re=xe.length;Se<Re;Se++){let Ke=xe[Se];od(T,b,Ke,Ke.viewport)}}else ge.length>0&&ld(ce,ge,b,O),I&&qe.render(b),od(T,b,O)}V!==null&&B===0&&(ye.updateMultisampleRenderTarget(V),ye.updateRenderTargetMipmap(V)),Z&&D.end(P),b.isScene===!0&&b.onAfterRender(P,b,O),Nt.resetDefaultState(),ne=-1,_e=null,N.pop(),N.length>0?(M=N[N.length-1],ye.setTextureUnits(M.state.textureUnits),x===!0&&pt.setGlobalState(P.clippingPlanes,M.state.camera)):M=null,A.pop(),T=A.length>0?A[A.length-1]:null,L!==null&&L.renderEnd()},this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(b,O,G){let Z=ve.get(b);Z.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),ve.get(b.texture).__webglTexture=O,ve.get(b.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:G,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,O){let G=ve.get(b);G.__webglFramebuffer=O,G.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(b,O=0,G=0){V=b,j=O,B=G;let Z=null,X=!1,ce=!1;if(b){let ge=ve.get(b);if(ge.__useDefaultFramebuffer!==void 0)return te.bindFramebuffer(U.FRAMEBUFFER,ge.__webglFramebuffer),Te.copy(b.viewport),$.copy(b.scissor),ae=b.scissorTest,te.viewport(Te),te.scissor($),te.setScissorTest(ae),void(ne=-1);if(ge.__webglFramebuffer===void 0)ye.setupRenderTarget(b);else if(ge.__hasExternalTextures)ye.rebindTextures(b,ve.get(b.texture).__webglTexture,ve.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Re=b.depthTexture;if(ge.__boundDepthTexture!==Re){if(Re!==null&&ve.has(Re)&&(b.width!==Re.image.width||b.height!==Re.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ye.setupDepthRenderbuffer(b)}}let xe=b.texture;(xe.isData3DTexture||xe.isDataArrayTexture||xe.isCompressedArrayTexture)&&(ce=!0);let Se=ve.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Z=Array.isArray(Se[O])?Se[O][G]:Se[O],X=!0):Z=b.samples>0&&ye.useMultisampledRTT(b)===!1?ve.get(b).__webglMultisampledFramebuffer:Array.isArray(Se)?Se[G]:Se,Te.copy(b.viewport),$.copy(b.scissor),ae=b.scissorTest}else Te.copy(ee).multiplyScalar(we).floor(),$.copy(se).multiplyScalar(we).floor(),ae=C;if(G!==0&&(Z=k),te.bindFramebuffer(U.FRAMEBUFFER,Z)&&te.drawBuffers(b,Z),te.viewport(Te),te.scissor($),te.setScissorTest(ae),X){let ge=ve.get(b.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+O,ge.__webglTexture,G)}else if(ce){let ge=O;for(let xe=0;xe<b.textures.length;xe++){let Se=ve.get(b.textures[xe]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+xe,Se.__webglTexture,G,ge)}}else if(b!==null&&G!==0){let ge=ve.get(b.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ge.__webglTexture,G)}ne=-1},this.readRenderTargetPixels=function(b,O,G,Z,X,ce,ge,xe=0){if(!b||!b.isWebGLRenderTarget)return void Le("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=ve.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ge!==void 0&&(Se=Se[ge],Array.isArray(Se)&&(Se=Se[0])),Se){te.bindFramebuffer(U.FRAMEBUFFER,Se);try{let Re=b.textures[xe],Ke=Re.format,Qe=Re.type;b.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+xe);let Ee=pd(Re);if(Ee.__formatReadable===!1)return void Le("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(Ee.__typeReadable===!1)return void Le("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");O>=0&&O<=b.width-Z&&G>=0&&G<=b.height-X&&U.readPixels(O,G,Z,X,vt.convert(Ke),vt.convert(Qe),ce)}finally{let Re=V!==null?ve.get(V).__webglFramebuffer:null;te.bindFramebuffer(U.FRAMEBUFFER,Re)}}},this.readRenderTargetPixelsAsync=async function(b,O,G,Z,X,ce,ge,xe=0){if(!b||!b.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=ve.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ge!==void 0&&(Se=Se[ge],Array.isArray(Se)&&(Se=Se[0])),Se){if(O>=0&&O<=b.width-Z&&G>=0&&G<=b.height-X){te.bindFramebuffer(U.FRAMEBUFFER,Se);let Re=b.textures[xe],Ke=Re.format,Qe=Re.type;b.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+xe);let Ee=pd(Re);if(Ee.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ee.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ye=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Ye),U.bufferData(U.PIXEL_PACK_BUFFER,ce.byteLength,U.STREAM_READ),U.readPixels(O,G,Z,X,vt.convert(Ke),vt.convert(Qe),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null);let Et=V!==null?ve.get(V).__webglFramebuffer:null;te.bindFramebuffer(U.FRAMEBUFFER,Et);let mt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await $p(U,mt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Ye),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,ce),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(Ye),U.deleteSync(mt),ce}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,O=null,G=0){let Z=Math.pow(2,-G),X=Math.floor(b.image.width*Z),ce=Math.floor(b.image.height*Z),ge=O!==null?O.x:0,xe=O!==null?O.y:0;ye.setTexture2D(b,0),U.copyTexSubImage2D(U.TEXTURE_2D,G,0,0,ge,xe,X,ce),te.unbindTexture()},this.copyTextureToTexture=function(b,O,G=null,Z=null,X=0,ce=0){let ge,xe,Se,Re,Ke,Qe,Ee,Ye,Et,mt=b.isCompressedTexture?b.mipmaps[ce]:b.image;if(G!==null)ge=G.max.x-G.min.x,xe=G.max.y-G.min.y,Se=G.isBox3?G.max.z-G.min.z:1,Re=G.min.x,Ke=G.min.y,Qe=G.isBox3?G.min.z:0;else{let Ai=Math.pow(2,-X);ge=Math.floor(mt.width*Ai),xe=Math.floor(mt.height*Ai),Se=b.isDataArrayTexture?mt.depth:b.isData3DTexture?Math.floor(mt.depth*Ai):1,Re=0,Ke=0,Qe=0}Z!==null?(Ee=Z.x,Ye=Z.y,Et=Z.z):(Ee=0,Ye=0,Et=0);let ft=vt.convert(O.format),$e=vt.convert(O.type),ct;O.isData3DTexture?(ye.setTexture3D(O,0),ct=U.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(ye.setTexture2DArray(O,0),ct=U.TEXTURE_2D_ARRAY):(ye.setTexture2D(O,0),ct=U.TEXTURE_2D),te.activeTexture(U.TEXTURE0),te.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,O.flipY),te.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),te.pixelStorei(U.UNPACK_ALIGNMENT,O.unpackAlignment);let It=te.getParameter(U.UNPACK_ROW_LENGTH),Ue=te.getParameter(U.UNPACK_IMAGE_HEIGHT),Be=te.getParameter(U.UNPACK_SKIP_PIXELS),pi=te.getParameter(U.UNPACK_SKIP_ROWS),uc=te.getParameter(U.UNPACK_SKIP_IMAGES);te.pixelStorei(U.UNPACK_ROW_LENGTH,mt.width),te.pixelStorei(U.UNPACK_IMAGE_HEIGHT,mt.height),te.pixelStorei(U.UNPACK_SKIP_PIXELS,Re),te.pixelStorei(U.UNPACK_SKIP_ROWS,Ke),te.pixelStorei(U.UNPACK_SKIP_IMAGES,Qe);let Ss=b.isDataArrayTexture||b.isData3DTexture,Ms=O.isDataArrayTexture||O.isData3DTexture;if(b.isDepthTexture){let Ai=ve.get(b),xr=ve.get(O),Hi=ve.get(Ai.__renderTarget),dc=ve.get(xr.__renderTarget);te.bindFramebuffer(U.READ_FRAMEBUFFER,Hi.__webglFramebuffer),te.bindFramebuffer(U.DRAW_FRAMEBUFFER,dc.__webglFramebuffer);for(let yr=0;yr<Se;yr++)Ss&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ve.get(b).__webglTexture,X,Qe+yr),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ve.get(O).__webglTexture,ce,Et+yr)),U.blitFramebuffer(Re,Ke,Re+ge,Ke+xe,Ee,Ye,Ee+ge,Ye+xe,U.DEPTH_BUFFER_BIT,U.NEAREST);te.bindFramebuffer(U.READ_FRAMEBUFFER,null),te.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(X!==0||b.isRenderTargetTexture||ve.has(b)){let Ai=ve.get(b),xr=ve.get(O);te.bindFramebuffer(U.READ_FRAMEBUFFER,q),te.bindFramebuffer(U.DRAW_FRAMEBUFFER,Q);for(let Hi=0;Hi<Se;Hi++)Ss?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ai.__webglTexture,X,Qe+Hi):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ai.__webglTexture,X),Ms?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,xr.__webglTexture,ce,Et+Hi):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,xr.__webglTexture,ce),X!==0?U.blitFramebuffer(Re,Ke,Re+ge,Ke+xe,Ee,Ye,Ee+ge,Ye+xe,U.COLOR_BUFFER_BIT,U.NEAREST):Ms?U.copyTexSubImage3D(ct,ce,Ee,Ye,Et+Hi,Re,Ke,ge,xe):U.copyTexSubImage2D(ct,ce,Ee,Ye,Re,Ke,ge,xe);te.bindFramebuffer(U.READ_FRAMEBUFFER,null),te.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Ms?b.isDataTexture||b.isData3DTexture?U.texSubImage3D(ct,ce,Ee,Ye,Et,ge,xe,Se,ft,$e,mt.data):O.isCompressedArrayTexture?U.compressedTexSubImage3D(ct,ce,Ee,Ye,Et,ge,xe,Se,ft,mt.data):U.texSubImage3D(ct,ce,Ee,Ye,Et,ge,xe,Se,ft,$e,mt):b.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,ce,Ee,Ye,ge,xe,ft,$e,mt.data):b.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,ce,Ee,Ye,mt.width,mt.height,ft,mt.data):U.texSubImage2D(U.TEXTURE_2D,ce,Ee,Ye,ge,xe,ft,$e,mt);te.pixelStorei(U.UNPACK_ROW_LENGTH,It),te.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ue),te.pixelStorei(U.UNPACK_SKIP_PIXELS,Be),te.pixelStorei(U.UNPACK_SKIP_ROWS,pi),te.pixelStorei(U.UNPACK_SKIP_IMAGES,uc),ce===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&U.generateMipmap(ct),te.unbindTexture()},this.initRenderTarget=function(b){ve.get(b).__webglFramebuffer===void 0&&ye.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?ye.setTextureCube(b,0):b.isData3DTexture?ye.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?ye.setTexture2DArray(b,0):ye.setTexture2D(b,0),te.unbindTexture()},this.resetState=function(){j=0,B=0,V=null,te.reset(),Nt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return au}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ze._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ze._getUnpackColorSpace()}};var Bm=[[-1,0],[1,0],[0,-1],[0,1]],wu=[["TOP",-1,0],["BOTTOM",1,0],["LEFT",0,-1],["RIGHT",0,1]];function Rl(r){let e=r.length,t=e>0?r[0].length:0,i=new Uint8Array(e*t);if(e===0||t===0)return i;let n=[],s=(o,l)=>{if(r[o][l]!==".")return;let c=o*t+l;i[c]||(i[c]=1,n.push(o,l))};for(let o=0;o<t;o++)s(0,o),s(e-1,o);for(let o=1;o<e-1;o++)s(o,0),s(o,t-1);let a=0;for(;a<n.length;){let o=n[a++],l=n[a++];for(let c=0;c<4;c++){let h=o+Bm[c][0],u=l+Bm[c][1];if(h<0||h>=e||u<0||u>=t||r[h][u]!==".")continue;let m=h*t+u;i[m]||(i[m]=1,n.push(h,u))}}return i}function zm(r,e=[]){let t=r.length,i=t>0?r[0].length:0,n=Rl(r),s={},a={TOP:{},RIGHT:{},BOTTOM:{},LEFT:{}};for(let o=0;o<e.length;o++){let l=e[o];s[l]=[],a.TOP[l]=[],a.RIGHT[l]=[],a.BOTTOM[l]=[],a.LEFT[l]=[]}for(let o=0;o<t;o++){let l=r[o];for(let c=0;c<i;c++){let h=l[c];if(h===".")continue;let u=!1;for(let m=0;m<4;m++){let p=wu[m][0],d=o+wu[m][1],_=c+wu[m][2];(d<0||d>=t||_<0||_>=i||n[d*i+_]===1)&&(u=!0,a[p][h]||(a[p][h]=[]),a[p][h].push([o,c]))}u&&(s[h]||(s[h]=[]),s[h].push([o,c]))}}return{exposedByColor:s,exposedBySide:a}}var Vm=60,Py=180,Cl=Object.freeze({1:30,2:50,3:280}),Ft=Object.freeze({REVIVE:5,DISPATCH:10,DISPATCH_SLOT:11,RESCUE:12,FIRE:20,PIXEL_CLEARED:30,COLOR_COMPLETE:40,LEFT:50,PARKED:60,WIN:90,LOSE:95}),Ly=Object.freeze({TOP:[-1,0],BOTTOM:[1,0],LEFT:[0,-1],RIGHT:[0,1]});function Ny(r){let e=2166136261;for(let t=0;t<r.length;t++)e^=r.charCodeAt(t),e=Math.imul(e,16777619);return(e>>>0).toString(16).padStart(8,"0")}function km(r,e,t){let i=e*1e3,n=t*1e3,s=2*(i+n),a=(r%s+s)%s;return a<i?"TOP":a<i+n?"RIGHT":a<2*i+n?"BOTTOM":"LEFT"}function Au(r,e,t){let i=e*1e3,n=t*1e3,s=2*(i+n),a=(r%s+s)%s;return a<i?[0,a]:a<i+n?[a-i,i]:a<2*i+n?[n,2*i+n-a]:[s-a,0]}function Dy(r,e,t,i){let n=r.length,s=n>0?r[0].length:0,[a,o]=Ly[i],l=[];for(let c=0;c<n;c++){let h=r[c];for(let u=0;u<s;u++){if(h[u]!==t)continue;let m=c+a,p=u+o;(m<0||m>=n||p<0||p>=s||e[m*s+p]===1)&&l.push([c,u])}}return l}function Gm(r,e){let t=r.length,i=t>0?r[0].length:0,n=Rl(r),s=0;for(let a=0;a<t;a++){let o=r[a];for(let l=0;l<i;l++)o[l]===e&&(a===0||a===t-1||l===0||l===i-1||n[(a-1)*i+l]===1||n[(a+1)*i+l]===1||n[a*i+(l-1)]===1||n[a*i+(l+1)]===1)&&(s+=1)}return s}var Ta=class r{constructor(e){if(!e||!Array.isArray(e.grid)||e.grid.length===0)throw new Error("Invalid level: grid must be a non-empty string array");if(this.level=e,this.paletteSymbols=Object.keys(e.palette||{}),this.height=e.grid.length,this.width=e.grid[0].length,this.lapCells=2*(this.width+this.height),this.lapLength=this.lapCells*1e3,this.beltCap=e.beltCap!==void 0?e.beltCap:5,this.slotsCap=e.slots!==void 0?e.slots:5,this.beltTier=e.beltTier!==void 0?e.beltTier:2,this.beltSpeed=Cl[this.beltTier],this.beltSpeed===void 0)throw new Error(`Invalid beltTier: ${this.beltTier}`);this.lapTicks=Math.ceil(this.lapLength/this.beltSpeed),this.tick=0,this.over=!1,this.won=!1,this.rescueUsed=!1,this.lastClearTick=0,this.grid=e.grid.map(t=>t.split("")),this.columns=(e.columns||[]).map(t=>t.map(i=>({c:i.c,a:i.a}))),this.belt=[],this.slots=[],this.pendingPark=null,this._nextId=1,this._nextSeq=1,this._tickEventSeq=0,this._pendingEvents=[],this.stats={dispatches:0,slotDispatches:0,fires:0,pixelsCleared:0,parked:0,misdispatches:0},this.events=[],this._recomputePixelCounts()}_pushEvent(e,t,i,n,s){e.push({tick:t,prio:i,seq:this._tickEventSeq++,type:n,data:s})}_recomputePixelCounts(){let e=0,t={};for(let i=0;i<this.paletteSymbols.length;i++)t[this.paletteSymbols[i]]=0;for(let i=0;i<this.height;i++){let n=this.grid[i];for(let s=0;s<this.width;s++){let a=n[s];a!=="."&&(e+=1,t[a]=(t[a]||0)+1)}}this.remaining=e,this.colorRemaining=t}dispatch(e){if(this.over)return{ok:!1,reason:"game-over"};if(!Number.isInteger(e)||e<0||e>=this.columns.length)return{ok:!1,reason:"invalid-col"};if(this.belt.length>=this.beltCap)return{ok:!1,reason:"belt-full"};let t=this.columns[e];if(t.length===0)return{ok:!1,reason:"empty-col"};let i=t.shift();Gm(this.grid,i.c)===0&&(this.stats.misdispatches+=1);let n={id:this._nextId++,seq:this._nextSeq++,c:i.c,a:i.a,s:0,cd:0,originCol:e};return this.belt.push(n),this.stats.dispatches+=1,this._pushEvent(this._pendingEvents,this.tick,Ft.DISPATCH,"DISPATCH",{id:n.id,seq:n.seq,c:n.c,a:n.a,col:e}),{ok:!0}}dispatchSlot(e){if(this.over)return{ok:!1,reason:"game-over"};if(!Number.isInteger(e)||e<0||e>=this.slotsCap)return{ok:!1,reason:"invalid-slot"};if(this.belt.length>=this.beltCap)return{ok:!1,reason:"belt-full"};if(e>=this.slots.length)return{ok:!1,reason:"empty-slot"};let[t]=this.slots.splice(e,1);Gm(this.grid,t.c)===0&&(this.stats.misdispatches+=1);let i={id:t.id,seq:this._nextSeq++,c:t.c,a:t.a,s:0,cd:0,originCol:t.originCol};return this.belt.push(i),this.stats.dispatches+=1,this.stats.slotDispatches+=1,this._pushEvent(this._pendingEvents,this.tick,Ft.DISPATCH_SLOT,"DISPATCH_SLOT",{id:i.id,seq:i.seq,c:i.c,a:i.a,slot:e,originCol:i.originCol}),{ok:!0}}rescueReturn(e=0){if(this.over)return{ok:!1,reason:"game-over"};if(this.rescueUsed)return{ok:!1,reason:"rescue-used"};if(this.slots.length===0)return{ok:!1,reason:"empty-slot"};if(!Number.isInteger(e)||e<0||e>=this.slots.length)return{ok:!1,reason:"invalid-slot"};let i=this.slots[e].originCol;if(!Number.isInteger(i)||i<0||i>=this.columns.length)return{ok:!1,reason:"invalid-col"};let[n]=this.slots.splice(e,1);return this.columns[i].push({c:n.c,a:n.a}),this.rescueUsed=!0,this._pushEvent(this._pendingEvents,this.tick,Ft.RESCUE,"RESCUE",{mode:"return",slot:e,id:n.id,c:n.c,a:n.a,originCol:i}),{ok:!0}}rescueExtraSlot(){return this.over?{ok:!1,reason:"game-over"}:this.rescueUsed?{ok:!1,reason:"rescue-used"}:(this.slotsCap+=1,this.rescueUsed=!0,this._pushEvent(this._pendingEvents,this.tick,Ft.RESCUE,"RESCUE",{mode:"extra-slot",slotsCap:this.slotsCap}),{ok:!0})}revive(e,t=0){if(!this.over||this.won)return{ok:!1,reason:"not-lost"};if(this.rescueUsed)return{ok:!1,reason:"rescue-used"};if(!this.pendingPark)return{ok:!1,reason:"no-pending-park"};if(e==="return"){if(this.slots.length===0)return{ok:!1,reason:"empty-slot"};if(!Number.isInteger(t)||t<0||t>=this.slots.length)return{ok:!1,reason:"invalid-slot"};let n=this.slots[t].originCol;if(!Number.isInteger(n)||n<0||n>=this.columns.length)return{ok:!1,reason:"invalid-col"};let[s]=this.slots.splice(t,1);this.columns[n].push({c:s.c,a:s.a});let a=this.pendingPark;return this.pendingPark=null,this.slots.push({id:a.id,c:a.c,a:a.a,originCol:a.originCol}),this.stats.parked+=1,this.over=!1,this.won=!1,this.rescueUsed=!0,this._pushEvent(this._pendingEvents,this.tick,Ft.REVIVE,"REVIVE",{mode:"return",slot:t,returnedId:s.id,returnedColor:s.c,returnedAmmo:s.a,originCol:n,parkedId:a.id,parkedColor:a.c,parkedAmmo:a.a,parkedSlot:this.slots.length-1}),{ok:!0}}if(e==="slot"){this.slotsCap+=1;let i=this.pendingPark;return this.pendingPark=null,this.slots.push({id:i.id,c:i.c,a:i.a,originCol:i.originCol}),this.stats.parked+=1,this.over=!1,this.won=!1,this.rescueUsed=!0,this._pushEvent(this._pendingEvents,this.tick,Ft.REVIVE,"REVIVE",{mode:"slot",slotsCap:this.slotsCap,parkedId:i.id,parkedColor:i.c,parkedAmmo:i.a,parkedSlot:this.slots.length-1}),{ok:!0}}return{ok:!1,reason:"invalid-mode"}}step(){if(this.over)return;let e=this.tick,t=this._pendingEvents;this._pendingEvents=[];let i=this.belt.slice().sort((l,c)=>l.seq-c.seq),n=new Set,s=new Set;for(let l=0;l<i.length;l++){let c=i[l];c.s+=this.beltSpeed,c.cd>0&&(c.cd-=1),c.s>=this.lapLength&&n.add(c.id)}let a=null;for(let l=0;l<i.length&&this.remaining!==0;l++){let c=i[l];if(s.has(c.id)||c.cd!==0||c.a<=0)continue;a===null&&(a=Rl(this.grid));let h=km(c.s,this.width,this.height),u=Dy(this.grid,a,c.c,h);if(u.length===0)continue;let[m,p]=Au(c.s,this.width,this.height),d=h==="TOP"||h==="BOTTOM",_=u[0][0],g=u[0][1],f=Math.abs(d?p-(g*1e3+500):m-(_*1e3+500));for(let v=1;v<u.length;v++){let y=u[v][0],E=u[v][1],T=Math.abs(d?p-(E*1e3+500):m-(y*1e3+500));(T<f||T===f&&(y<_||y===_&&E<g))&&(f=T,_=y,g=E)}if(c.a-=1,c.cd=Py,this.grid[_][g]=".",a=null,this.remaining-=1,this.colorRemaining[c.c]-=1,this.lastClearTick=e,this.stats.fires+=1,this.stats.pixelsCleared+=1,this._pushEvent(t,e,Ft.FIRE,"FIRE",{id:c.id,c:c.c,side:h,row:_,col:g,ammoLeft:c.a}),this._pushEvent(t,e,Ft.PIXEL_CLEARED,"PIXEL_CLEARED",{c:c.c,row:_,col:g,remaining:this.remaining}),c.a===0&&(s.add(c.id),n.delete(c.id),this._pushEvent(t,e,Ft.LEFT,"LEFT",{id:c.id,c:c.c,reason:"ammo-empty"})),this.colorRemaining[c.c]===0){let v=c.c;this._pushEvent(t,e,Ft.COLOR_COMPLETE,"COLOR_COMPLETE",{c:v});for(let y=0;y<i.length;y++){let E=i[y];E.c===v&&!s.has(E.id)&&(s.add(E.id),n.delete(E.id),this._pushEvent(t,e,Ft.LEFT,"LEFT",{id:E.id,c:E.c,a:E.a,from:"belt",reason:"color-complete"}))}if(this.slots.length>0){let y=[];for(let E=0;E<this.slots.length;E++){let T=this.slots[E];T.c===v?this._pushEvent(t,e,Ft.LEFT,"LEFT",{id:T.id,c:T.c,a:T.a,from:"slot",reason:"color-complete"}):y.push(T)}this.slots=y}for(let y=0;y<this.columns.length;y++){let E=this.columns[y];if(E.length===0)continue;let T=[];for(let M=0;M<E.length;M++){let A=E[M];A.c===v?this._pushEvent(t,e,Ft.LEFT,"LEFT",{c:A.c,a:A.a,from:"column",col:y,reason:"color-complete"}):T.push(A)}this.columns[y]=T}}}let o=[];for(let l=0;l<i.length;l++)s.has(i[l].id)||o.push(i[l]);if(this.remaining===0)this.belt=o,this.over=!0,this.won=!0,this._pushEvent(t,e,Ft.WIN,"WIN",{ticks:e+1,dispatches:this.stats.dispatches});else{let l=[];for(let c=0;c<o.length;c++){let h=o[c];if(!this.over&&n.has(h.id)){this.slots.length<this.slotsCap?(this.slots.push({id:h.id,c:h.c,a:h.a,originCol:h.originCol}),this.stats.parked+=1,this._pushEvent(t,e,Ft.PARKED,"PARKED",{id:h.id,c:h.c,a:h.a,slot:this.slots.length-1,originCol:h.originCol})):(this.pendingPark={id:h.id,c:h.c,a:h.a,originCol:h.originCol},this.over=!0,this.won=!1,this._pushEvent(t,e,Ft.LOSE,"LOSE",{reason:"slots-full",id:h.id,c:h.c,a:h.a,remaining:this.remaining}));continue}l.push(h)}this.belt=l}t.length>1&&t.sort((l,c)=>l.prio-c.prio||l.seq-c.seq);for(let l=0;l<t.length;l++)this.events.push(t[l]);this._tickEventSeq=0,this.tick+=1}_isStuck(e){if(this.over||this.remaining<=0||this.belt.length>0||this.tick-this.lastClearTick<this.lapTicks)return!1;for(let t=0;t<this.columns.length;t++){let i=this.columns[t];if(i.length>0){let n=e[i[0].c];if(n&&n.length>0)return!1}}for(let t=0;t<this.slots.length;t++){let i=e[this.slots[t].c];if(i&&i.length>0)return!1}return!0}getView(){let{exposedByColor:e,exposedBySide:t}=zm(this.grid,this.paletteSymbols),i=this._isStuck(e);return{tick:this.tick,over:this.over,won:this.won,stuck:i,remaining:this.remaining,exposedByColor:e,exposedBySide:t,columns:this.columns.map(n=>n.map(s=>({c:s.c,a:s.a}))),belt:this.belt.map(n=>({id:n.id,c:n.c,a:n.a,s:n.s,side:km(n.s,this.width,this.height)})),slots:this.slots.map(n=>({c:n.c,a:n.a})),pendingPark:this.pendingPark?{id:this.pendingPark.id,c:this.pendingPark.c,a:this.pendingPark.a,originCol:this.pendingPark.originCol}:null,beltCap:this.beltCap,slotsCap:this.slotsCap,slotsFree:this.slotsCap-this.slots.length,rescueUsed:this.rescueUsed}}run(e,t=3e5){let i=0;for(;!this.over&&i<t;){let s=this.getView();if(s.stuck)return{won:this.won,stuck:!0,ticks:this.tick,events:this.events};let a=typeof e=="function"?e(s):null;a&&(a.type==="dispatch"?this.dispatch(a.col):a.type==="slot"&&this.dispatchSlot(a.slot)),this.step(),i+=1}let n=!this.over&&this.getView().stuck;return{won:this.won,stuck:n,ticks:this.tick,events:this.events}}serialize(){return{v:1,levelId:this.level.id??null,w:this.width,h:this.height,tick:this.tick,over:this.over,won:this.won,lastClearTick:this.lastClearTick,grid:this.grid.map(e=>e.join("")),columns:this.columns.map(e=>e.map(t=>({c:t.c,a:t.a}))),belt:this.belt.map(e=>({id:e.id,seq:e.seq,c:e.c,a:e.a,s:e.s,cd:e.cd,originCol:e.originCol})),slots:this.slots.map(e=>({id:e.id,c:e.c,a:e.a,originCol:e.originCol})),pendingPark:this.pendingPark?{id:this.pendingPark.id,c:this.pendingPark.c,a:this.pendingPark.a,originCol:this.pendingPark.originCol}:null,beltCap:this.beltCap,slotsCap:this.slotsCap,beltTier:this.beltTier,rescueUsed:this.rescueUsed,nextId:this._nextId,nextSeq:this._nextSeq,stats:{dispatches:this.stats.dispatches,slotDispatches:this.stats.slotDispatches,fires:this.stats.fires,pixelsCleared:this.stats.pixelsCleared,parked:this.stats.parked,misdispatches:this.stats.misdispatches}}}static restore(e,t){if(!t||typeof t!="object")throw new Error("Invalid save: expected an object");if(t.v!==1)throw new Error(`Invalid save version: expected 1, got ${t.v}`);let i=new r(e),n=e.id??null;if(t.levelId!==n)throw new Error(`Save levelId mismatch: expected '${n}', got '${t.levelId}'`);if(t.w!==i.width||t.h!==i.height)throw new Error(`Save dimensions mismatch: expected ${i.width}x${i.height}, got ${t.w}x${t.h}`);if(!Array.isArray(t.grid)||t.grid.length!==i.height||t.grid.some(s=>typeof s!="string"||s.length!==i.width))throw new Error("Invalid save grid dimensions");if(i.tick=t.tick,i.over=!!t.over,i.won=!!t.won,i.lastClearTick=typeof t.lastClearTick=="number"?t.lastClearTick:0,i.grid=t.grid.map(s=>s.split("")),i.columns=t.columns.map(s=>s.map(a=>({c:a.c,a:a.a}))),i.belt=t.belt.map(s=>({id:s.id,seq:s.seq,c:s.c,a:s.a,s:s.s,cd:s.cd,originCol:s.originCol})),i.slots=t.slots.map(s=>({id:s.id,c:s.c,a:s.a,originCol:s.originCol})),i.pendingPark=t.pendingPark?{id:t.pendingPark.id,c:t.pendingPark.c,a:t.pendingPark.a,originCol:t.pendingPark.originCol}:null,i.beltCap=t.beltCap,i.slotsCap=t.slotsCap,i.beltTier=t.beltTier,i.beltSpeed=Cl[i.beltTier],i.beltSpeed===void 0)throw new Error(`Invalid beltTier in save: ${i.beltTier}`);return i.lapTicks=Math.ceil(i.lapLength/i.beltSpeed),i.rescueUsed=!!t.rescueUsed,i._nextId=t.nextId,i._nextSeq=t.nextSeq,i._tickEventSeq=0,i._pendingEvents=[],i.stats={dispatches:t.stats.dispatches,slotDispatches:t.stats.slotDispatches||0,fires:t.stats.fires,pixelsCleared:t.stats.pixelsCleared,parked:t.stats.parked,misdispatches:t.stats.misdispatches||0},i.events=[],i._recomputePixelCounts(),i}hash(){let e=JSON.stringify(this.serialize());return Ny(e)}};function Ru(r,e){let t=r.exposedByColor[e];return t?t.length:0}function Hm(r){if(r.over||r.belt.length>=r.beltCap)return null;let e=-1,t=0;for(let s=0;s<r.slots.length;s++){let a=Ru(r,r.slots[s].c);a>t&&(t=a,e=s)}if(e!==-1)return{type:"slot",slot:e};let i=-1,n=0;for(let s=0;s<r.columns.length;s++){let a=r.columns[s];if(a.length===0)continue;let o=Ru(r,a[0].c);o>n&&(n=o,i=s)}if(i!==-1)return{type:"dispatch",col:i};if(r.slotsFree>0){let s=-1,a=1/0;for(let o=0;o<r.columns.length;o++){let l=r.columns[o];if(!(l.length<2)){for(let c=1;c<l.length;c++)if(Ru(r,l[c].c)>0){let h=c;h<a&&(a=h,s=o);break}}}if(s!==-1)return{type:"dispatch",col:s}}return null}function Uy(r){let e=Object.keys(r.palette),t={};for(let n of e)t[n]=[];for(let n of r.columns)for(let s of n)t[s.c]||(t[s.c]=[]),t[s.c].push(s.a);return[`palette: ${e.join(" ")}`,"grid:",...r.grid,"ammo:",...e.map(n=>`${n} ${t[n].join(" ")}`)].join(`
`)}function Il(r){return{...r,special:r.special||{},text:Uy(r)}}var Oy=Il({id:"L1",artId:"art-l1",title:"\u5411\u9633\u90C1\u91D1\u9999",palette:{R:"#e85d75",G:"#52b788"},grid:["..RRRR..",".RRRRRR.",".RRRRRR.","..RGGR..","..RGGR..","..RGGR..","..GGGG..","...GG..."],columns:[[{c:"R",a:3},{c:"R",a:15},{c:"G",a:15}],[{c:"G",a:3},{c:"R",a:15}]],beltCap:5,slots:5,beltTier:1,special:{}}),Fy=Il({id:"L2",artId:"art-l2",title:"\u84DD\u5B9D\u51A0\u76D2",palette:{R:"#e85d75",Y:"#ffd166",B:"#4ea8de"},grid:["..BBB..",".RRRRR.","RYBBBYR","RYBBBYR","RYBBBYR",".RRRRR.","..YYY.."],columns:[[{c:"B",a:10},{c:"R",a:3}],[{c:"Y",a:3},{c:"Y",a:7}],[{c:"B",a:3},{c:"R",a:15}]],beltCap:5,slots:5,beltTier:2,special:{}}),By=Il({id:"L3",artId:"art-l3",title:"\u626C\u5E06\u8D77\u822A",palette:{R:"#e05a47",W:"#f4f1de",B:"#4d8fd6"},grid:["...RR...","...RRR..","..RRRR..","..RRRRR.","WWWWWWWW",".WWWWWW.","BBBBBBBB",".BBBBBB."],columns:[[{c:"R",a:3},{c:"R",a:12}],[{c:"B",a:3},{c:"B",a:12}],[{c:"W",a:3},{c:"W",a:12}]],beltCap:5,slots:5,beltTier:2,special:{}}),zy=Il({id:"L4",artId:"art-l4",title:"\u6DF1\u5821\u79D8\u5B9D",palette:{R:"#e05a47",Y:"#f4c95d",G:"#4ea75c",B:"#4d8fd6"},grid:["RRRRRRRRRRRR","YRRRRRRRRRRR","YRRRRRRRRRRR","YRYYYYYYYYRR","GRYGGGGGGYRR","GRYGBBBBGYRR","GRYGBBBBGYRR","BRYGBBBBGYRR","BRYGGGGGGYRR","BRYYYYYYYYRR","RRRRRRRRRRRR","RRRRRRRRRRRR"],columns:[[...Array.from({length:8},()=>({c:"R",a:3})),...Array.from({length:4},()=>({c:"Y",a:3})),{c:"B",a:4},{c:"B",a:4},{c:"G",a:5},{c:"G",a:5},{c:"R",a:6}],[...Array.from({length:8},()=>({c:"R",a:3})),...Array.from({length:4},()=>({c:"Y",a:3})),{c:"B",a:4},{c:"B",a:4},{c:"G",a:5},{c:"G",a:5},{c:"R",a:6}],[...Array.from({length:9},()=>({c:"R",a:3})),...Array.from({length:3},()=>({c:"Y",a:3})),{c:"B",a:3},{c:"G",a:4},{c:"G",a:3},{c:"R",a:6}]],beltCap:5,slots:5,beltTier:3,special:{}}),Bi=[Oy,Fy,By,zy];var Xm="g02_mute_v1";function ky(){try{return window.localStorage.getItem(Xm)==="1"}catch{return!1}}function Gy(r){try{window.localStorage.setItem(Xm,r?"1":"0")}catch{}}function Wm(r){let e=Math.max(0,Math.min(8,Math.floor(r||0)));return 440*Math.pow(2,e/12)}var Cu=class{constructor(){this._ctx=null,this._muted=ky(),this._unlocked=!1,this._bindUnlockGesture()}_bindUnlockGesture(){if(typeof window>"u")return;let e=()=>{this.unlock(),window.removeEventListener("pointerdown",e,!0),window.removeEventListener("keydown",e,!0),window.removeEventListener("touchstart",e,!0)};window.addEventListener("pointerdown",e,!0),window.addEventListener("keydown",e,!0),window.addEventListener("touchstart",e,!0)}unlock(){if(typeof window>"u")return!1;let e=window.AudioContext||window.webkitAudioContext;if(!e)return!1;try{return this._ctx||(this._ctx=new e),this._ctx.state==="suspended"&&this._ctx.resume().catch(()=>{}),this._unlocked=!0,!0}catch{return!1}}isMuted(){return this._muted}setMuted(e){return this._muted=!!e,Gy(this._muted),this._muted}toggleMute(){return this.setMuted(!this._muted)}noteFor(e){return Wm(e)}_tone(e,t,i,n,s,a=null){if(!this._ctx||this._muted)return;let o=this._ctx;if(o.state==="suspended")return;let l=o.currentTime+t,c=o.createOscillator(),h=o.createGain();c.type=n,c.frequency.setValueAtTime(e,l),a!==null&&a>0&&c.frequency.exponentialRampToValueAtTime(a,l+i),h.gain.setValueAtTime(1e-4,l),h.gain.linearRampToValueAtTime(s,l+Math.min(.008,i*.25)),h.gain.exponentialRampToValueAtTime(1e-4,l+i),c.connect(h),h.connect(o.destination),c.start(l),c.stop(l+i+.01)}play(e,t={}){if(!this._muted){if(!this._ctx){if(!this._unlocked)return;this.unlock()}if(!(!this._ctx||this._ctx.state!=="running"))switch(e){case"click":{this._tone(620,0,.045,"triangle",.14,860);break}case"reject":{this._tone(180,0,.09,"sawtooth",.11,115),this._tone(145,.06,.08,"sawtooth",.09,105);break}case"fire":{let i=Wm(t.combo||0);this._tone(i,0,.075,"sine",.14,i*1.18),this._tone(i*2,.005,.045,"triangle",.05,i*1.6);break}case"park":{this._tone(330,0,.08,"triangle",.1,262);break}case"colorComplete":{let i=[523.25,659.25,783.99,1046.5];for(let n=0;n<i.length;n++)this._tone(i[n],n*.065,.14,"triangle",.13);break}case"win":{let i=[523.25,659.25,783.99,987.77,1046.5];for(let n=0;n<i.length;n++)this._tone(i[n],n*.08,.22,"triangle",.15);this._tone(1046.5,.36,.42,"sine",.14),this._tone(1318.51,.36,.42,"sine",.1);break}case"lose":{let i=[392,349.23,311.13,261.63];for(let n=0;n<i.length;n++)this._tone(i[n],n*.1,.18,"sine",.12,i[n]*.96);break}case"revive":{let i=[440,554.37,659.25];for(let n=0;n<i.length;n++)this._tone(i[n],n*.07,.16,"triangle",.13);break}default:break}}}},We=new Cu;var jm=0,qm=0,Iu=!1;function Ym(r="rescue",e={}){let t=h=>{if(typeof e.onClose=="function")try{e.onClose(h)}catch(u){console.error("[g02:ads] onClose error:",u)}return h};if(Iu)return Promise.resolve(t({isEnded:!1,reason:"busy"}));if(qm>=5)return Promise.resolve(t({isEnded:!1,reason:"session-cap"}));let i=typeof document<"u"?document.getElementById("adOverlay"):null,n=typeof document<"u"?document.getElementById("adTitle"):null,s=typeof document<"u"?document.getElementById("adCountdown"):null,a=typeof document<"u"?document.getElementById("adBarFill"):null,o=typeof document<"u"?document.getElementById("adCloseBtn"):null;if(!i||!s||!o)return Promise.resolve(t({isEnded:!1,reason:"no-overlay"}));Iu=!0;let l=Math.max(300,Number(e.durationMs)||3e3),c=performance.now();return n&&(n.textContent=`\u6FC0\u52B1\u89C6\u9891\u5360\u4F4D\uFF08${r}\uFF09`),i.classList.remove("hidden"),new Promise(h=>{let u=!1,m=0,p=(g,f)=>{if(u)return;u=!0,Iu=!1,m&&(window.clearInterval(m),m=0),o.removeEventListener("click",d),i.classList.add("hidden"),g&&(qm+=1);let v=f?{isEnded:g,reason:f}:{isEnded:g};t(v),h(v)},d=()=>{let f=performance.now()-c>=l;p(f,f?"completed":"closed-early")},_=()=>{let g=performance.now()-c,f=Math.max(0,l-g),v=Math.ceil(f/1e3),y=Math.min(100,g/l*100);s.textContent=f>0?`\u5E7F\u544A\u64AD\u653E\u4E2D \xB7 \u5269\u4F59 ${v} \u79D2`:"\u5DF2\u770B\u5B8C\uFF0C\u6B63\u5728\u53D1\u653E\u6551\u63F4",a&&(a.style.width=`${y.toFixed(1)}%`),o.textContent=f>0?"\u5173\u95ED\uFF08\u63D0\u524D\u9000\u51FA\u4E0D\u83B7\u6551\u63F4\uFF09":"\u5B8C\u6210",f<=0&&p(!0,"completed")};o.addEventListener("click",d),_(),m=window.setInterval(_,80)})}function $m(r="win_settle"){let e=Date.now();return e-jm<9e4?Promise.resolve({shown:!1,reason:"cooldown"}):(jm=e,Promise.resolve({shown:!1,reason:`noop:${r}`}))}var Hu="g02_save_v1",tf="g02_album_v1",nf="g02_stats_v1",Pu=1/Vm,Vy=.1,Hy=2,Wy=.065,Xy=1.25,jy=8,Ou=.95,Ra=Object.freeze({glow:3,finger:5,bubble:8,autoDemo:12}),qy=60,Yy=20,$y=16.5,_r=64,un=200,Ua=8,vr=96,mr=8,on=8,Zy=6,La=6.4,Xt=2.95,Zm=.82,Jy=-2.15,Ky=-3.75,Qy=1,ut=new ze,pe=new w,or=new w,bi=new Ht,xt=new w(1,1,1),at=new Ce,hE=new Ce,e1=new Ce(16777215),Ul=new Ce(16769126),Jm=new Ce(16726876),Fu=new Ce(6453148),Lu=new ie,Ea={x:0,y:0},Nu=new ma,re={canvas:document.getElementById("gameCanvas"),canvasWrap:document.getElementById("canvasWrap"),homeScreen:document.getElementById("homeScreen"),levelGrid:document.getElementById("levelGrid"),albumCount:document.getElementById("albumCount"),btnContinueSave:document.getElementById("btnContinueSave"),inGameStrip:document.getElementById("inGameStrip"),hudLevel:document.getElementById("hudLevel"),hudRemaining:document.getElementById("hudRemaining"),hudSlots:document.getElementById("hudSlots"),hudBeltInfo:document.getElementById("hudBeltInfo"),toast:document.getElementById("toast"),hintFinger:document.getElementById("hintFinger"),hintBubble:document.getElementById("hintBubble"),hintBubbleText:document.getElementById("hintBubbleText"),revealBanner:document.getElementById("revealBanner"),stuckBanner:document.getElementById("stuckBanner"),btnStuckRestart:document.getElementById("btnStuckRestart"),btnMuteTop:document.getElementById("btnMuteTop"),btnMuteHome:document.getElementById("btnMuteHome"),btnRestartTop:document.getElementById("btnRestartTop"),btnHomeTop:document.getElementById("btnHomeTop"),resultOverlay:document.getElementById("resultOverlay"),resultTitle:document.getElementById("resultTitle"),resultArtTag:document.getElementById("resultArtTag"),resultSub:document.getElementById("resultSub"),resultStats:document.getElementById("resultStats"),winActions:document.getElementById("winActions"),loseActions:document.getElementById("loseActions"),btnNextLevel:document.getElementById("btnNextLevel"),btnWinRestart:document.getElementById("btnWinRestart"),btnWinHome:document.getElementById("btnWinHome"),btnLoseRestart:document.getElementById("btnLoseRestart"),btnLoseRescue:document.getElementById("btnLoseRescue"),btnLoseHome:document.getElementById("btnLoseHome")};function t1(){let i=document.createElement("canvas");i.width=512,i.height=256;let n=i.getContext("2d");n.clearRect(0,0,i.width,i.height);for(let a=0;a<32;a++){let o=a%8,l=Math.floor(a/8),c=o*64+64*.5,h=l*64+64*.5;n.beginPath(),n.arc(c,h,64*.42,0,Math.PI*2),n.fillStyle="rgba(15, 20, 30, 0.86)",n.fill(),n.lineWidth=3,n.strokeStyle="rgba(255, 255, 255, 0.92)",n.stroke(),n.fillStyle="#ffffff",n.font="bold 30px system-ui, -apple-system, sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText(String(a),c,h+1)}let s=new Yn(i);return s.needsUpdate=!0,s.minFilter=Gt,s.magFilter=Gt,s}function rf(r){let t=document.createElement("canvas");t.width=64,t.height=64;let i=t.getContext("2d"),n=64*.5,s=64*.5,a=i.createRadialGradient(n-64*.12,s-64*.12,64*.04,n,s,64*.48);r?(a.addColorStop(0,"rgba(255,255,255,1)"),a.addColorStop(.55,"rgba(255,255,255,0.92)"),a.addColorStop(1,"rgba(255,255,255,0)")):(a.addColorStop(0,"rgba(255,255,255,1)"),a.addColorStop(.7,"rgba(240,245,255,0.98)"),a.addColorStop(.92,"rgba(210,220,235,0.85)"),a.addColorStop(1,"rgba(255,255,255,0)")),i.fillStyle=a,i.fillRect(0,0,64,64);let o=new Yn(t);return o.needsUpdate=!0,o}function i1(){let r={c2:"\u8FDE\u51FB x2",c3:"\u8FDE\u51FB x3",c4:"\u8FDE\u51FB x4",c5:"\u8FDE\u51FB x5",c6:"\u8FDE\u51FB x6",c7:"\u8FDE\u51FB x7",c8:"\u8FDE\u51FB x8!",colorDone:"\u989C\u8272\u5B8C\u7ED3!",beltFull:"\u5E26\u5DF2\u6EE1",headOnly:"\u70B9\u5217\u9996"},e={};for(let[t,i]of Object.entries(r)){let n=document.createElement("canvas");n.width=256,n.height=64;let s=n.getContext("2d");s.clearRect(0,0,256,64),s.font='800 32px system-ui, -apple-system, "PingFang SC", sans-serif',s.textAlign="center",s.textBaseline="middle",s.lineWidth=6,s.strokeStyle="rgba(12, 16, 24, 0.9)",s.strokeText(i,128,34),s.fillStyle=t==="colorDone"?"#ffd166":t==="beltFull"||t==="headOnly"?"#ff7b93":"#ffffff",s.fillText(i,128,34);let a=new Yn(n);a.needsUpdate=!0,e[t]=a}return e}var fr=new El({canvas:re.canvas,antialias:!0,alpha:!1,powerPreference:"high-performance"});fr.setPixelRatio(Math.min(window.devicePixelRatio||1,2));fr.setClearColor(1251362,1);var Vt=new Hs,ss=9.2,ki=new Kn(-5.2,5.2,ss,-ss,.1,60);ki.position.set(0,-.6,18);ki.lookAt(0,-.6,0);var n1=new pa(16777215,1.35);Vt.add(n1);var sf=new da(16777215,.95);sf.position.set(5,8,14);Vt.add(sf);var Jl=new Zi;Vt.add(Jl);var r1=new Ni({color:1910070,roughness:.85,metalness:.05}),Wu=new Pt(new Si(La+.5,La+.5,.35),r1);Wu.position.set(0,Xt,-.35);Jl.add(Wu);var s1=new Ni({color:2831949,roughness:.7,metalness:.12}),os=new Pt(new et,s1);os.position.set(0,0,-.2);os.frustumCulled=!1;Jl.add(os);var Xl=new Hr({color:6453148}),ls=new Zs(new et,Xl);ls.position.set(0,0,-.05);ls.frustumCulled=!1;Jl.add(ls);var a1=new Si(.98,.98,.16),o1=new Ni({color:16777215,roughness:.75,metalness:.08}),Ti=new Li(a1,o1,mr);Ti.frustumCulled=!1;Ti.count=0;Vt.add(Ti);var l1=new Jn(.42,.52,24),c1=new Xn({color:16765286,side:ti,transparent:!0,opacity:.9}),sn=new Li(l1,c1,16);sn.frustumCulled=!1;sn.count=0;Vt.add(sn);var h1=new Jn(.46,.66,28),af=new Xn({color:16769126,side:ti,transparent:!0,opacity:.92,depthTest:!1}),hr=new Pt(h1,af);hr.visible=!1;hr.renderOrder=4;Vt.add(hr);var u1=new Si(.88,.88,.42),d1=new Ni({color:16777215,roughness:.42,metalness:.05}),jt=[],dn=576;for(let r=0;r<on;r++){let e=new Li(u1,d1,dn);e.frustumCulled=!1,e.count=0,e.visible=!1,Vt.add(e),jt.push({mesh:e,symbol:"",baseColor:new Ce(16777215),exposedColor:new Ce(16777215),dimColor:new Ce(10066329),instToCell:new Int16Array(dn)})}var cs=new Int16Array(dn),Na=new Int8Array(dn),Ca=new Uint8Array(dn);cs.fill(-1);Na.fill(-1);var p1=new $r(.4,16,12),m1=new Ni({color:16777215,roughness:.38,metalness:.08}),ni=new Li(p1,m1,vr);ni.frustumCulled=!1;ni.count=0;Vt.add(ni);var f1=new Xr(.14,.28,8),g1=new Ni({color:16777215,roughness:.45,metalness:.05}),ii=new Li(f1,g1,vr*2);ii.frustumCulled=!1;ii.count=0;Vt.add(ii);var _1=t1(),of=new En(.56,.56),lf=new Float32Array(vr),cf=new jn(lf,1);of.setAttribute("aTile",cf);var v1=new hi({uniforms:{uMap:{value:_1}},vertexShader:`
    attribute float aTile;
    varying vec2 vUv;
    void main() {
      float col = mod(aTile, 8.0);
      float row = floor(aTile / 8.0);
      vUv = vec2((uv.x + col) / 8.0, (uv.y + (3.0 - row)) / 4.0);
      gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0);
    }
  `,fragmentShader:`
    uniform sampler2D uMap;
    varying vec2 vUv;
    void main() {
      vec4 tex = texture2D(uMap, vUv);
      if (tex.a < 0.05) discard;
      gl_FragColor = tex;
    }
  `,transparent:!0,depthTest:!1}),ln=new Li(of,v1,vr);ln.frustumCulled=!1;ln.count=0;ln.renderOrder=5;Vt.add(ln);var Bu=Array.from({length:vr},()=>({active:!1,kind:"none",id:-1,colIdx:-1,depthIdx:-1,slotIdx:-1,color:"",ammo:0,x:0,y:0,z:0,scale:1})),Da=0,sr=new Map,rr=Array.from({length:mr},()=>({color:"",ammo:0,popTimer:0})),Kl=Array.from({length:dn},()=>({r:0,c:0,bIdx:0,instIdx:0,sx:0,sy:0,sz:0,tx:0,ty:0,delay:0})),pn=0,zu=new Uint8Array(dn),Ol=new Float32Array(_r*3),Fl=new Float32Array(_r*3),gs=new et,hf=new Rt(Ol,3),uf=new Rt(Fl,3);gs.setAttribute("position",hf);gs.setAttribute("color",uf);gs.setDrawRange(0,0);var x1=new qn({size:26,sizeAttenuation:!1,vertexColors:!0,map:rf(!1),transparent:!0,alphaTest:.08,depthTest:!1}),Xu=new Wr(gs,x1);Xu.frustumCulled=!1;Xu.renderOrder=7;Vt.add(Xu);var ju=Array.from({length:_r},()=>({active:!1,sx:0,sy:0,sz:0,tx:0,ty:0,tz:0,t:0,dur:.095,r:1,g:1,b:1})),qu=0,Bl=new Float32Array(un*3),zl=new Float32Array(un*3),_s=new et,df=new Rt(Bl,3),pf=new Rt(zl,3);_s.setAttribute("position",df);_s.setAttribute("color",pf);_s.setDrawRange(0,0);var y1=new qn({size:14,sizeAttenuation:!1,vertexColors:!0,map:rf(!0),transparent:!0,alphaTest:.05,depthTest:!1}),Yu=new Wr(_s,y1);Yu.frustumCulled=!1;Yu.renderOrder=8;Vt.add(Yu);var Ql=Array.from({length:un},()=>({active:!1,x:0,y:0,z:0,vx:0,vy:0,vz:0,life:0,maxLife:.35,r:1,g:1,b:1})),$u=0,wa=305419896;function Pl(){wa=wa+1831565813|0;let r=Math.imul(wa^wa>>>15,1|wa);return r=r+Math.imul(r^r>>>7,61|r)^r,((r^r>>>14)>>>0)/4294967296}var mf=i1(),jl=Array.from({length:Ua},()=>{let r=new Vr({map:mf.c2,transparent:!0,opacity:0,depthTest:!1}),e=new qs(r);return e.visible=!1,e.scale.set(2.8,.7,1),e.renderOrder=10,Vt.add(e),{active:!1,sprite:e,x:0,y:0,vy:1.4,life:0,maxLife:.65}}),Zu=0,Oe=null,Gi=0,tt=null,ui=2,ku=null,di=!0,Ct=8,wi=8,Bt=.8,lr=4,Dn=4,kl={},as=0,hs=0,Gl=0,Nn=0,us=0,ar=0,Vl=0,ql=!1,ur=!1,ds=!1,rn=0,Ia=1,Ei=0,zi=null,Ju=0,S1=0,Gu=0,Yl=[],qt=!1,dr=0,ff=0,ec=null,Ku=0,tc=0,ms=!1,Fn=0,gr=0,cr=null,Ln=null,cn=new Map,On=new Map,Du=0,Ll=0,gf=60,_f=0,Km=performance.now(),an=0,Nl=0,Uu=0,vf=16.67,Aa=0;function Qu(){return an>=1?Math.floor(un/2):un}function M1(){let r=Qu();for(let e=r;e<un;e++)Ql[e].active=!1}function b1(r){if(r<=0||r>.5||(Uu+=r*1e3,Nl+=1,Nl<qy))return;let e=Uu/Nl;vf=Math.round(e*100)/100,Nl=0,Uu=0,e>Yy?(Aa=0,an<2&&(an+=1,M1())):e<=$y&&an>0?(Aa+=1,Aa>=2&&(an-=1,Aa=0)):Aa=0}function Qm(r=0){Ku=Math.max(0,Number(r)||0),tc=performance.now(),ms=!0}function fs(){ms&&(Ku+=Math.max(0,performance.now()-tc),ms=!1)}function xf(){ms||(tc=performance.now(),ms=!0)}function $l(){let r=ms?Math.max(0,performance.now()-tc):0;return Math.max(0,Math.round(Ku+r))}function ic(r,e,t){return t.set((e+.5-Ct*.5)*Bt,Xt+(wi*.5-(r+.5))*Bt,0),t}function Oa(r,e){let[t,i]=Au(r,Ct,wi),n=Ct*1e3,s=wi*1e3,a=2*(n+s),o=(r%a+a)%a,l=(i/1e3-Ct*.5)*Bt,c=Xt+(wi*.5-t/1e3)*Bt,h=Ct*Bt*.5,u=wi*Bt*.5,m=lr/Math.max(.01,h),p=Dn/Math.max(.01,u);l*=m,c=Xt+(c-Xt)*p;let d=.45,_=Math.abs(l)-(lr-d),g=Math.abs(c-Xt)-(Dn-d);if(_>0&&g>0){let f=Math.hypot(_,g);if(f>d){let v=d/f;l=Math.sign(l)*(lr-d+_*v),c=Xt+Math.sign(c-Xt)*(Dn-d+g*v)}}return e.set(l,c,.25),e}function T1(){let r=Ct*Bt*.5,e=wi*Bt*.5;lr=r+Zm,Dn=e+Zm,Wu.scale.set((r*2+.45)/(La+.5),(e*2+.45)/(La+.5),1);let t=(u,m,p)=>{let d=new $n;return d.moveTo(-u+p,-m),d.lineTo(u-p,-m),d.quadraticCurveTo(u,-m,u,-m+p),d.lineTo(u,m-p),d.quadraticCurveTo(u,m,u-p,m),d.lineTo(-u+p,m),d.quadraticCurveTo(-u,m,-u,m-p),d.lineTo(-u,-m+p),d.quadraticCurveTo(-u,-m,-u+p,-m),d},i=.36,n=t(lr+i,Dn+i,.72),s=t(Math.max(.5,lr-i),Math.max(.5,Dn-i),.35);n.holes.push(s),os.geometry&&os.geometry.dispose();let a=new Yr(n,12);a.translate(0,Xt,0),os.geometry=a;let l=t(lr,Dn,.48).getPoints(48),c=new Float32Array(l.length*3);for(let u=0;u<l.length;u++)c[u*3]=l[u].x,c[u*3+1]=l[u].y+Xt,c[u*3+2]=0;ls.geometry&&ls.geometry.dispose();let h=new et;h.setAttribute("position",new Rt(c,3)),ls.geometry=h}function yf(r,e,t,i,n,s,a){for(let o=0;o<_r;o++){let l=ju[o];if(!l.active){l.active=!0,l.sx=r,l.sy=e,l.sz=t,l.tx=i,l.ty=n,l.tz=s,l.t=0,l.dur=.095,at.set(a),l.r=at.r,l.g=at.g,l.b=at.b;return}}}function Pa(r,e,t,i,n,s,a){let o=Qu(),l=0;for(let c=0;c<o&&l<a;c++){let h=Ql[c];if(!h.active){let u=Pl()*Math.PI*2,m=1.6+Pl()*3.4;h.active=!0,h.x=r,h.y=e,h.z=t+.3,h.vx=Math.cos(u)*m,h.vy=Math.sin(u)*m,h.vz=.8+Pl()*1.4,h.life=0,h.maxLife=.28+Pl()*.22,h.r=Math.min(1,i*1.15),h.g=Math.min(1,n*1.15),h.b=Math.min(1,s*1.15),l+=1}}}function Vu(r,e,t){let i=mf[r];if(i)for(let n=0;n<Ua;n++){let s=jl[n];if(!s.active){s.active=!0,s.x=e,s.y=t,s.vy=1.35,s.life=0,s.maxLife=.65,s.sprite.material.map=i,s.sprite.material.opacity=1,s.sprite.position.set(e,t,2.5),s.sprite.visible=!0;return}}}function E1(){for(let r=0;r<_r;r++)ju[r].active=!1;for(let r=0;r<un;r++)Ql[r].active=!1;for(let r=0;r<Ua;r++)jl[r].active=!1,jl[r].sprite.visible=!1;gs.setDrawRange(0,0),_s.setDrawRange(0,0),qu=0,$u=0,Zu=0}function w1(r,e){cs.fill(-1),Na.fill(-1),Ca.fill(0),kl={};let t=Object.keys(e);for(let i=0;i<on;i++){let n=jt[i];n.mesh.count=0,n.mesh.visible=!1,n.symbol=""}for(let i=0;i<t.length&&i<on;i++){let n=t[i],s=jt[i];s.symbol=n,s.baseColor.set(e[n]),s.exposedColor.copy(s.baseColor).lerp(e1,.2),s.dimColor.copy(s.baseColor).multiplyScalar(.62),s.mesh.visible=!0,kl[n]=i}for(let i=0;i<wi;i++){let n=r[i];for(let s=0;s<Ct;s++){let a=n[s];if(a===".")continue;let o=kl[a];if(o===void 0)continue;let l=jt[o],c=l.mesh.count,h=i*Ct+s;ic(i,s,pe),xt.set(Bt,Bt,1),ut.compose(pe,bi,xt),l.mesh.setMatrixAt(c,ut),l.mesh.setColorAt(c,l.dimColor),l.instToCell[c]=h,cs[h]=c,Na[h]=o,l.mesh.count=c+1}}for(let i=0;i<t.length&&i<on;i++){let n=jt[i];n.mesh.instanceMatrix.needsUpdate=!0,n.mesh.instanceColor&&(n.mesh.instanceColor.needsUpdate=!0)}}function A1(r,e){let t=r*Ct+e,i=Na[t],n=cs[t];if(i<0||n<0)return;let s=jt[i],a=s.mesh,o=a.count-1;if(n!==o){let l=s.instToCell[o];a.getMatrixAt(o,ut),a.setMatrixAt(n,ut),a.instanceColor&&(a.getColorAt(o,at),a.setColorAt(n,at)),s.instToCell[n]=l,cs[l]=n}cs[t]=-1,Na[t]=-1,Ca[t]=0,a.count=Math.max(0,o),a.instanceMatrix.needsUpdate=!0,a.instanceColor&&(a.instanceColor.needsUpdate=!0)}function Sf(r){Ca.fill(0);let e=r.exposedByColor;for(let t in e){let i=e[t];for(let n=0;n<i.length;n++){let s=i[n][0],a=i[n][1];Ca[s*Ct+a]=1}}for(let t=0;t<on;t++){let i=jt[t];if(!i.symbol||i.mesh.count===0)continue;let n=i.mesh;for(let s=0;s<n.count;s++){let a=i.instToCell[s],o=Ca[a]===1;n.setColorAt(s,o?i.exposedColor:i.dimColor);let l=Math.floor(a/Ct),c=a-l*Ct;ic(l,c,pe),pe.z=o?.08:0,xt.set(Bt*(o?.98:.92),Bt*(o?.98:.92),o?1.15:.95),ut.compose(pe,bi,xt),n.setMatrixAt(s,ut)}n.instanceMatrix.needsUpdate=!0,n.instanceColor&&(n.instanceColor.needsUpdate=!0)}}function ed(r,e,t){let i=r*Ct+e;if(i<0||i>=dn||zu[i]===1)return;let n=kl[t];if(n===void 0||pn>=dn)return;zu[i]=1;let s=Kl[pn++];s.r=r,s.c=e,s.bIdx=n}function R1(){if(!tt)return;let r=tt.grid;for(let t=0;t<wi;t++){let i=r[t];for(let n=0;n<Ct;n++){let s=i[n];s!=="."&&ed(t,n,s)}}for(let t=0;t<on;t++){let i=jt[t];i.mesh.count=0,i.mesh.visible=!!i.symbol}let e=Math.max(1,pn);for(let t=0;t<pn;t++){let i=Kl[t],n=jt[i.bIdx];if(!n)continue;ic(i.r,i.c,pe),i.tx=pe.x,i.ty=pe.y;let s=i.tx,a=i.ty-Xt,o=Math.atan2(a,s)+(t%7-3)*.14,l=2.3+t*37%100/55;i.sx=i.tx+Math.cos(o)*l,i.sy=i.ty+Math.sin(o)*l,i.sz=.7+t*19%10*.11,i.delay=t/e*.28,i.instIdx=n.mesh.count,n.instToCell[i.instIdx]=i.r*Ct+i.c,n.mesh.count+=1,n.mesh.setColorAt(i.instIdx,n.baseColor)}for(let t=0;t<on;t++){let i=jt[t];i.symbol&&i.mesh.instanceColor&&(i.mesh.instanceColor.needsUpdate=!0)}ql=!1,Bn(),re.stuckBanner.classList.add("hidden"),ni.count=0,ii.count=0,ln.count=0,sn.count=0,ni.instanceMatrix.needsUpdate=!0,ii.instanceMatrix.needsUpdate=!0,ln.instanceMatrix.needsUpdate=!0,sn.instanceMatrix.needsUpdate=!0,Da=0,qt=!0,dr=0,ff=performance.now(),ec=null,re.revealBanner.classList.remove("hidden"),Mf(0)}function Mf(r){if(!qt)return;dr+=r;let e=Math.max(.15,Ou-.3);for(let t=0;t<pn;t++){let i=Kl[t],n=jt[i.bIdx];if(!n)continue;let a=1-Math.min(1,Math.max(0,(dr-i.delay)/e)),o=1-a*a*a,l=i.sx+(i.tx-i.sx)*o,c=i.sy+(i.ty-i.sy)*o,h=i.sz*(1-o),u=Bt*(.38+.6*o);pe.set(l,c,h),xt.set(u,u,1),ut.compose(pe,bi,xt),n.mesh.setMatrixAt(i.instIdx,ut)}for(let t=0;t<on;t++){let i=jt[t];i.symbol&&i.mesh.count>0&&(i.mesh.instanceMatrix.needsUpdate=!0)}dr>=Ou&&bf(!1)}function bf(r){if(!qt)return;for(let t=0;t<pn;t++){let i=Kl[t],n=jt[i.bIdx];n&&(pe.set(i.tx,i.ty,.04),xt.set(Bt*.98,Bt*.98,1.05),ut.compose(pe,bi,xt),n.mesh.setMatrixAt(i.instIdx,ut),n.mesh.setColorAt(i.instIdx,n.baseColor))}for(let t=0;t<on;t++){let i=jt[t];i.symbol&&i.mesh.count>0&&(i.mesh.instanceMatrix.needsUpdate=!0,i.mesh.instanceColor&&(i.mesh.instanceColor.needsUpdate=!0))}qt=!1,re.revealBanner.classList.add("hidden");let e=Math.round(performance.now()-ff);ec={completed:!0,skipped:!!r,durationMs:e,elapsedSec:Number(dr.toFixed(3)),pixelCount:pn},$m("win_settle"),!ur&&Oe&&Rf(!0,Oe.getView())}function td(){qt&&bf(!0)}function C1(r,e,t,i){or.set(r,e,t).project(ki);let n=re.canvasWrap.clientWidth||1,s=re.canvasWrap.clientHeight||1;return i.x=(or.x*.5+.5)*n,i.y=(-or.y*.5+.5)*s,i}function Hl(){hr.visible=!1,re.hintFinger.classList.add("hidden"),re.hintBubble.classList.add("hidden")}function Bn(){rn=0,Ei=0,zi=null,Hl()}function I1(r,e,t){if(!r||!e)return!1;if(r.type==="dispatch"){let i=e.columns[r.col];return!i||i.length===0?!1:(Lf(r.col,e.columns.length,0,t),t.z=.28,!0)}return r.type==="slot"?r.slot<0||r.slot>=e.slots.length?!1:(Zl(r.slot,Math.min(mr,e.slotsCap),t),t.z=.25,!0):!1}function P1(r,e,t,i){Oa(0,or);let n=or.x,s=or.y,a=or.z;yf(r,e,t+.2,n,s,a+.2,"#ffe066"),at.set(i||"#ffe066");for(let o=0;o<4;o++){let l=o/3,c=r+(n-r)*l,h=e+(s-e)*l;Pa(c,h,.35,at.r,at.g,at.b,3)}}function L1(r,e,t){if(di||!Oe||!r||r.over||qt||ds){Hl();return}let i=Hm(r);if(!i||!I1(i,r,pe)){zi=null,Ei=0,Hl();return}zi=i;let n=Ia>1?Math.min(e*Ia,.5):e;if(rn+=n,rn>=Ra.autoDemo){let o=pe.x,l=pe.y,c=pe.z,h=i.type==="dispatch"?r.columns[i.col]?.[0]?.c:r.slots[i.slot]?.c,u=tt&&tt.palette[h]||"#ffe066";Yl.push({stage:4,idleSec:Number(rn.toFixed(3)),wallMs:Math.round(performance.now()-Gu),target:i}),ps(i,r,{isAutoDemo:!0}).ok&&(P1(o,l,c,u),Ju+=1,S1=performance.now()),Bn();return}let s=0;if(rn>=Ra.bubble?s=3:rn>=Ra.finger?s=2:rn>=Ra.glow&&(s=1),s>Ei&&Yl.push({stage:s,idleSec:Number(rn.toFixed(3)),wallMs:Math.round(performance.now()-Gu),target:i}),Ei=s,Ei===0){Hl();return}let a=1+.16*Math.sin(t*.012);hr.visible=!0,hr.position.set(pe.x,pe.y,.06),hr.scale.set(a,a,1),af.opacity=.65+.3*(.5+.5*Math.sin(t*.012)),C1(pe.x,pe.y,pe.z,Ea),Ei>=2?(re.hintFinger.style.left=`${Ea.x.toFixed(1)}px`,re.hintFinger.style.top=`${(Ea.y+18).toFixed(1)}px`,re.hintFinger.classList.remove("hidden")):re.hintFinger.classList.add("hidden"),Ei>=3?(re.hintBubbleText.textContent="\u70B9\u8FD9\u91CC",re.hintBubble.style.left=`${Ea.x.toFixed(1)}px`,re.hintBubble.style.top=`${Math.max(54,Ea.y-24).toFixed(1)}px`,re.hintBubble.classList.remove("hidden")):re.hintBubble.classList.add("hidden")}function nc(){try{let r=window.localStorage.getItem(Hu);if(!r)return null;let e=JSON.parse(r);return!e||typeof e!="object"||!e.state?null:e}catch{return null}}function vs(){if(!(!Oe||!tt||Oe.getView().over))try{let e={v:1,levelId:tt.id,levelIndex:Gi,beltTier:tt.beltTier,hash:Oe.hash(),savedAt:Date.now(),elapsedMs:$l(),dispatches:Fn,misdispatches:gr,state:Oe.serialize()};window.localStorage.setItem(Hu,JSON.stringify(e))}catch{}}function hn(r=null){try{if(r){let e=nc();if(!e||e.levelId!==r)return}window.localStorage.removeItem(Hu)}catch{}}function Tf(r,e){if(!r||!r.state||r.state.over||r.levelId!==e.id)return{ok:!1,reason:"no-valid-save"};let t=r.state.beltTier===1||r.state.beltTier===2||r.state.beltTier===3?r.state.beltTier:e.beltTier,i={...e,beltTier:t};try{let n=Ta.restore(i,r.state),s=n.hash();if(!r.hash||s!==r.hash)return console.warn("[g02] \u5B58\u6863 hash \u6821\u9A8C\u4E0D\u4E00\u81F4\uFF0C\u5DF2\u4E22\u5F03\u574F\u6863:",{levelId:r.levelId,expected:r.hash,actual:s}),hn(),Ln={ok:!1,reason:"hash-mismatch",expectedHash:r.hash,restoredHash:s},Ln;let a=n.getView();return a.over?(hn(),Ln={ok:!1,reason:"already-over",expectedHash:r.hash,restoredHash:s},Ln):(Ln={ok:!0,expectedHash:r.hash,restoredHash:s,tick:a.tick,remaining:a.remaining,slotsLen:a.slots.length,rescueUsed:a.rescueUsed,over:a.over},{ok:!0,game:n,levelClone:i,saved:r})}catch(n){return console.warn("[g02] \u5B58\u6863\u6062\u590D\u5F02\u5E38\uFF0C\u5DF2\u4E22\u5F03\u574F\u6863:",n),hn(),Ln={ok:!1,reason:"restore-exception"},Ln}}function Ef(){try{let r=window.localStorage.getItem(tf);if(!r)return[];let e=JSON.parse(r);return Array.isArray(e)?e:[]}catch{return[]}}function N1(r,e,t){if(!(!r||!e)){try{let i=Ef(),n={artId:r.artId,title:r.title,levelId:r.id,clearedAtTicks:e.tick,dispatches:t},s=i.findIndex(a=>a&&a.artId===n.artId);s>=0?i[s]=n:i.push(n),window.localStorage.setItem(tf,JSON.stringify(i))}catch{}wf()}}function D1(){try{let r=window.localStorage.getItem(nf);if(!r)return{};let e=JSON.parse(r);return e&&typeof e=="object"&&!Array.isArray(e)?e:{}}catch{return{}}}function ef(r,e,t,i,n,s){if(!r)return null;let a={levelId:r.id,beltTier:e,durationMs:t,dispatches:i,misdispatches:n,won:!!s};try{let o=D1();o[r.id]=a,window.localStorage.setItem(nf,JSON.stringify(o))}catch{}return a}function wf(){let r=Ef().length;re.albumCount.textContent=`\u56FE\u9274 ${r} \u5E45`}function pr(r){re.toast.textContent=r,re.toast.classList.add("show"),Vl=1.1}function Af(){let r=We.isMuted()?"\u97F3\u6548\u5173":"\u97F3\u6548\u5F00";re.btnMuteTop.textContent=r,re.btnMuteHome.textContent=r}function id(){document.querySelectorAll(".tier-btn").forEach(e=>{let t=Number(e.getAttribute("data-tier"));e.classList.toggle("active",t===ui)})}function U1(r){if(!Array.isArray(r))return 0;let e=0;for(let t=0;t<r.length;t++){let i=r[t];for(let n=0;n<i.length;n++)i[n]!=="."&&(e+=1)}return e}function Wl(){wf();let r=nc(),e=r&&r.state&&!r.state.over?Bi.findIndex(t=>t.id===r.levelId):-1;if(e>=0){let t=Bi[e],i=U1(r.state.grid);re.btnContinueSave.innerHTML=`<span>\u7EE7\u7EED\u4E0A\u4E00\u5C40 \xB7 ${t.id} ${t.title}</span><span class="continue-meta">\u5269\u4F59 ${i} \u683C</span>`,re.btnContinueSave.classList.remove("hidden")}else re.btnContinueSave.classList.add("hidden");re.levelGrid.innerHTML="",Bi.forEach((t,i)=>{let n=document.createElement("button");n.type="button",n.className="level-btn",n.dataset.levelIndex=String(i);let s=e===i,a=t.grid.length,o=t.grid[0].length,l=Object.keys(t.palette).length;n.innerHTML=`
      <span class="lv-id"><span>${t.id}</span>${s?'<span class="save-tag">\u53EF\u7EED\u5C40</span>':""}</span>
      <span class="lv-title">${t.title}</span>
      <span class="lv-info">${o}\xD7${a} \xB7 ${l}\u8272 \xB7 \u9ED8\u8BA4${t.beltTier}\u6863</span>
    `,n.addEventListener("click",()=>{We.unlock(),We.play("click"),ku!==null?mn(i,{beltTier:ku,fresh:!0}):mn(i,{useSelectedTier:!1})}),re.levelGrid.appendChild(n)})}function xs(){Oe&&!Oe.getView().over&&(fs(),vs()),qt=!1,re.revealBanner.classList.add("hidden"),re.stuckBanner.classList.add("hidden"),Bn(),di=!0,re.homeScreen.classList.remove("hidden"),re.inGameStrip.classList.add("hidden"),re.resultOverlay.classList.add("hidden"),Wl(),id()}function rc(r){!tt||!r||(re.hudLevel.textContent=`${tt.id} ${tt.title}`,re.hudRemaining.textContent=`\u5269\u4F59 ${r.remaining}`,re.hudSlots.textContent=`\u5019\u573A ${r.slots.length}/${r.slotsCap}`,re.hudSlots.classList.toggle("warn",r.slotsFree<=1),re.hudBeltInfo.textContent=`\u5E26\u4E0A ${r.belt.length}/${r.beltCap} \xB7 ${ui}\u6863`)}function Rf(r,e){ur=!0,re.resultOverlay.classList.remove("hidden"),re.resultTitle.className=r?"win":"lose";let t=Oe.serialize(),i=cr?cr.dispatches:Math.max(Fn,t.stats.dispatches),s=((cr?cr.durationMs:$l())/1e3).toFixed(1);if(r)re.resultTitle.textContent=tt.title,re.resultArtTag.textContent=`\u6210\u56FE\u5165\u9986 \xB7 ${tt.id} \xB7 ${tt.artId}`,re.resultArtTag.classList.remove("hidden"),re.resultSub.textContent=`\u5B8C\u6574\u50CF\u7D20\u753B\u300C${tt.title}\u300D\u5DF2\u89E3\u9501\u5165\u56FE\u9274`,re.resultStats.textContent=`\u7528\u65F6 ${s} \u79D2 \xB7 \u6D3E\u53D1 ${i} \u6B21`,re.resultStats.classList.remove("hidden"),re.winActions.classList.remove("hidden"),re.loseActions.classList.add("hidden"),re.btnNextLevel.classList.toggle("hidden",Gi>=Bi.length-1);else{re.resultTitle.textContent="\u5019\u573A\u5DF2\u6EE1",re.resultArtTag.classList.add("hidden"),re.resultSub.textContent=`\u53EA\u5DEE ${e.remaining} \u4E2A\u50CF\u7D20\u5373\u53EF\u5B8C\u6210\uFF0C\u53EF\u514D\u8D39\u91CD\u5F00\u6216\u770B\u89C6\u9891\u6551\u63F4\u7EE7\u7EED`,re.resultStats.textContent=`\u7528\u65F6 ${s} \u79D2 \xB7 \u6D3E\u53D1 ${i} \u6B21`,re.resultStats.classList.remove("hidden"),re.winActions.classList.add("hidden"),re.loseActions.classList.remove("hidden");let o=e.slots.length>0?"\u770B\u89C6\u9891 \xB7 \u9063\u8FD4 1 \u540D\u5C04\u624B":"\u770B\u89C6\u9891 \xB7 \u5019\u573A\u69FD +1";re.btnLoseRescue.textContent=e.rescueUsed?`${o}\uFF08\u5DF2\u7528\uFF09`:o,re.btnLoseRescue.disabled=!!e.rescueUsed}}function Cf(r,e,t,i=null){Gi=r,tt=e,ui=e.beltTier,Oe=t;let n=Oe.serialize();Ct=n.w,wi=n.h,Bt=La/Math.max(Ct,wi),E1(),sr.clear(),cn.clear(),On.clear();for(let o=0;o<mr;o++)rr[o].color="",rr[o].ammo=0,rr[o].popTimer=0;as=0,hs=0,Gl=0,Nn=0,us=0,ar=0,Xl.color.copy(Fu),ur=!1,ds=!1,qt=!1,dr=0,ec=null,cr=null,re.revealBanner.classList.add("hidden"),re.stuckBanner.classList.add("hidden"),Bn(),Ju=0,Yl=[],Gu=performance.now(),i?(Qm(i.elapsedMs||0),Fn=Math.max(Number(i.dispatches)||0,n.stats.dispatches),gr=Math.max(Number(i.misdispatches)||0,n.stats.misdispatches||0)):(Qm(0),Fn=n.stats.dispatches,gr=n.stats.misdispatches||0),T1(),w1(n.grid,tt.palette),pn=0,zu.fill(0);let s=tt.grid;for(let o=0;o<wi;o++){let l=s[o],c=n.grid[o];for(let h=0;h<Ct;h++)l[h]!=="."&&c[h]==="."&&ed(o,h,l[h])}let a=Oe.getView();for(let o=0;o<a.belt.length;o++){let l=a.belt[o];cn.set(l.id,l.s),Oa(l.s,pe),On.set(l.id,{x:pe.x,y:pe.y,z:pe.z})}for(let o=0;o<a.slots.length&&o<mr;o++)rr[o].color=a.slots[o].c,rr[o].ammo=a.slots[o].a,rr[o].popTimer=0;return Sf(a),Un(a,0,0),di=!1,re.homeScreen.classList.add("hidden"),re.inGameStrip.classList.remove("hidden"),re.resultOverlay.classList.add("hidden"),id(),rc(a),i&&pr("\u5DF2\u6062\u590D\u4E0A\u6B21\u8FDB\u5EA6"),Oe}function If(){let r=nc();if(!r)return Wl(),null;let e=Bi.findIndex(i=>i.id===r.levelId);if(e<0)return console.warn("[g02] \u5B58\u6863\u5173\u5361\u4E0D\u5B58\u5728\uFF0C\u5DF2\u4E22\u5F03\u5B58\u6863:",r.levelId),hn(),Wl(),null;let t=Tf(r,Bi[e]);return t.ok?Cf(e,t.levelClone,t.game,t.saved):(Wl(),pr("\u5B58\u6863\u6821\u9A8C\u5931\u8D25\uFF0C\u5DF2\u6E05\u7406"),null)}function mn(r,e={}){let t=Math.max(0,Math.min(Bi.length-1,Number(r)||0)),i=Bi[t],n=i.beltTier;e.beltTier===1||e.beltTier===2||e.beltTier===3?n=e.beltTier:e.useSelectedTier&&(n=ui);let s={...i,beltTier:n},a=null,o=null;if(!e.fresh&&e.beltTier===void 0){let c=nc();if(c&&c.levelId===s.id&&c.state&&!c.state.over){let h=Tf(c,i);h.ok&&(a=h.game,s=h.levelClone,o=h.saved)}}let l=a||new Ta(s);return Cf(t,s,l,o)}function Pf(){if(!Oe)return;let r=Oe.events;if(r.length===0)return;let e=tt.palette,t=Cl[ui]||50;for(let i=0;i<r.length;i++){let n=r[i],s=n.data;switch(n.type){case"FIRE":{let a=0,o=Xt+Dn,l=.3,c=On.get(s.id);c?(a=c.x,o=c.y,l=c.z):cn.has(s.id)&&(Oa(cn.get(s.id)+t,pe),a=pe.x,o=pe.y,l=pe.z),ic(s.row,s.col,pe);let h=e[s.c]||"#ffffff";yf(a,o,l,pe.x,pe.y,.25,h),Nn=us>0?Math.min(8,Nn+1):1,us=Xy,We.play("fire",{combo:Nn-1}),Nn>=2&&Vu(`c${Math.min(8,Nn)}`,pe.x,pe.y+.5),Nn>=jy&&an<2&&(ar=.26,Pa(pe.x,pe.y,.45,Ul.r,Ul.g,Ul.b,6));break}case"PIXEL_CLEARED":{ed(s.row,s.col,s.c),A1(s.row,s.col),ql=!0;break}case"COLOR_COMPLETE":{let a=e[s.c]||"#ffd166";at.set(a),Pa(0,Xt,.6,at.r,at.g,at.b,24),hs=Wy,We.play("colorComplete"),Vu("colorDone",0,Xt+.4);break}case"PARKED":{We.play("park");break}case"LEFT":{if(s.id!==void 0){let a=On.get(s.id);if(a){let o=e[s.c]||"#ffffff";at.set(o),Pa(a.x,a.y,a.z,at.r,at.g,at.b,6)}cn.delete(s.id),On.delete(s.id)}break}case"WIN":{We.play("win"),fs(),hn(tt.id);let a=Oe.getView(),o=Oe.serialize(),l=Math.max(Fn,o.stats.dispatches),c=Math.max(gr,o.stats.misdispatches||0),h=$l();cr=ef(tt,ui,h,l,c,!0),N1(tt,a,l),!qt&&!ur&&R1();break}case"LOSE":{We.play("lose"),fs(),Bn(),re.stuckBanner.classList.add("hidden");let a=Oe.getView(),o=Oe.serialize(),l=Math.max(Fn,o.stats.dispatches),c=Math.max(gr,o.stats.misdispatches||0),h=$l();cr=ef(tt,ui,h,l,c,!1),ur||Rf(!1,a);break}case"REVIVE":{ur=!1,re.resultOverlay.classList.add("hidden");break}default:break}}r.length=0}function Zl(r,e,t){let i=Math.min(1.22,7.6/Math.max(1,e)),n=-((e-1)*i)*.5;return t.set(n+r*i,Jy,0),t}function Lf(r,e,t,i){let n=Math.min(2.15,7.4/Math.max(1,e)),s=-((e-1)*n)*.5;return i.set(s+r*n,Ky-t*Qy,0),i}function Un(r,e,t){if(!r||!tt)return;let i=tt.palette;if(t>0&&sr.size>0)for(let[p,d]of sr.entries())d.timer-=t,d.timer<=0&&sr.delete(p);let n=Math.min(mr,r.slotsCap),s=r.slotsFree<=1?.5+.5*Math.sin(performance.now()*.012):0;for(let p=0;p<n;p++)Zl(p,n,pe),pe.z=-.15,xt.set(1,1,1),ut.compose(pe,bi,xt),Ti.setMatrixAt(p,ut),r.slotsFree<=1&&p>=r.slots.length?at.setHex(4857904).lerp(Jm,.35+s*.5):p<r.slots.length?at.setHex(2766930):at.setHex(2042430),Ti.setColorAt(p,at);Ti.count=n,Ti.instanceMatrix.needsUpdate=!0,Ti.boundingSphere=null,Ti.instanceColor&&(Ti.instanceColor.needsUpdate=!0);let a=0,o=0,l=(p,d,_,g,f,v,y,E,T,M,A,N,D)=>{if(a>=vr)return;let P=E,W=0;if(D&&sr.has(D)){let q=sr.get(D);P+=Math.sin(q.timer*55)*.16,W=Math.min(1,q.timer/.22)}let L=Bu[a];L.active=!0,L.kind=p,L.id=d,L.colIdx=_,L.depthIdx=g,L.slotIdx=f,L.color=v,L.ammo=y,L.x=P,L.y=T,L.z=M,L.scale=A,pe.set(P,T,M),xt.set(A,A,A),ut.compose(pe,bi,xt),ni.setMatrixAt(a,ut),at.set(i[v]||"#cccccc").multiplyScalar(N),W>0&&at.lerp(Jm,W*.85),ni.setColorAt(a,at);let k=A*.85;xt.set(k,k,k),pe.set(P-.22*A,T+.34*A,M-.02),ut.compose(pe,bi,xt),ii.setMatrixAt(a*2,ut),ii.setColorAt(a*2,at),pe.set(P+.22*A,T+.34*A,M-.02),ut.compose(pe,bi,xt),ii.setMatrixAt(a*2+1,ut),ii.setColorAt(a*2+1,at),pe.set(P,T+.02,M+.5),xt.set(A,A,1),ut.compose(pe,bi,xt),ln.setMatrixAt(a,ut),lf[a]=Math.max(0,Math.min(31,y)),a+=1},c=hs>0?0:e;for(let p=0;p<r.belt.length;p++){let d=r.belt[p],_=cn.has(d.id)?cn.get(d.id):d.s,g=_+(d.s-_)*c;Oa(g,pe);let f=On.get(d.id);f?(f.x=pe.x,f.y=pe.y,f.z=pe.z):(f={x:pe.x,y:pe.y,z:pe.z},On.set(d.id,f)),l("belt",d.id,-1,-1,-1,d.c,d.a,pe.x,pe.y,pe.z,.92,1.08,null)}let h=performance.now(),u=Ei>=1?.5+.5*Math.sin(h*.012):0;for(let p=0;p<mr;p++){let d=rr[p];if(p<r.slots.length){let _=r.slots[p];d.color!==_.c?(d.color=_.c,d.ammo=_.a,d.popTimer=.22):(d.ammo=_.a,d.popTimer>0&&t>0&&(d.popTimer=Math.max(0,d.popTimer-t)));let g=d.popTimer>0?Math.sin(d.popTimer/.22*Math.PI)*.16:0,f=Ei>=1&&zi&&zi.type==="slot"&&zi.slot===p,v=f?u*.1:0,y=f?1+u*.35:1;if(Zl(p,n,pe),l("slot",-1,-1,-1,p,_.c,_.a,pe.x,pe.y,.25,.96+g+v,y,`slot:${p}`),o<16){pe.z=.02;let E=f?1.08+u*.12:1.02;xt.set(E,E,1),ut.compose(pe,bi,xt),sn.setMatrixAt(o++,ut)}}else d.color="",d.ammo=0,d.popTimer=0}let m=r.columns.length;for(let p=0;p<m;p++){let d=r.columns[p],_=Math.min(d.length,Zy);for(let g=0;g<_;g++){let f=d[g];Lf(p,m,g,pe);let v=g===0,y=v&&Ei>=1&&zi&&zi.type==="dispatch"&&zi.col===p,E=v?1.08+(y?u*.1:0):Math.max(.76,.9-g*.04),T=v?y?1.15+u*.35:1.08:.65;if(l("col",-1,p,g,-1,f.c,f.a,pe.x,pe.y,v?.28:.12,E,T,`col:${p}:${g}`),v&&o<16){pe.z=.02;let M=y?1.2+u*.12:1.16;xt.set(M,M,1),ut.compose(pe,bi,xt),sn.setMatrixAt(o++,ut)}}}for(let p=a;p<Da;p++)Bu[p].active=!1;Da=a,ni.count=a,ni.instanceMatrix.needsUpdate=!0,ni.boundingSphere=null,ni.instanceColor&&(ni.instanceColor.needsUpdate=!0),ii.count=a*2,ii.instanceMatrix.needsUpdate=!0,ii.instanceColor&&(ii.instanceColor.needsUpdate=!0),ln.count=a,ln.instanceMatrix.needsUpdate=!0,cf.needsUpdate=!0,sn.count=o,sn.instanceMatrix.needsUpdate=!0}function O1(r){let e=0;for(let n=0;n<_r;n++){let s=ju[n];if(!s.active)continue;s.t+=r;let a=Math.min(1,s.t/s.dur),o=s.sx+(s.tx-s.sx)*a,l=s.sy+(s.ty-s.sy)*a,c=s.sz+(s.tz-s.sz)*a+Math.sin(a*Math.PI)*.8;if(a>=1){s.active=!1,Pa(s.tx,s.ty,s.tz,s.r,s.g,s.b,8);continue}let h=e*3;Ol[h]=o,Ol[h+1]=l,Ol[h+2]=c,Fl[h]=s.r,Fl[h+1]=s.g,Fl[h+2]=s.b,e+=1}qu=e,gs.setDrawRange(0,e),e>0&&(hf.needsUpdate=!0,uf.needsUpdate=!0);let t=0;for(let n=0;n<un;n++){let s=Ql[n];if(!s.active)continue;if(s.life+=r,s.life>=s.maxLife){s.active=!1;continue}s.x+=s.vx*r,s.y+=s.vy*r,s.z+=s.vz*r,s.vy-=4.2*r;let a=1-s.life/s.maxLife,o=t*3;Bl[o]=s.x,Bl[o+1]=s.y,Bl[o+2]=s.z,zl[o]=s.r*a,zl[o+1]=s.g*a,zl[o+2]=s.b*a,t+=1}$u=t,_s.setDrawRange(0,t),t>0&&(df.needsUpdate=!0,pf.needsUpdate=!0);let i=0;for(let n=0;n<Ua;n++){let s=jl[n];if(s.active){if(s.life+=r,s.life>=s.maxLife){s.active=!1,s.sprite.visible=!1;continue}s.y+=s.vy*r,s.sprite.position.set(s.x,s.y,2.5),s.sprite.material.opacity=1-s.life/s.maxLife,i+=1}}Zu=i}function Dl(r,e,t,i,n){sr.set(r,{timer:.26}),We.play("reject"),pr(i),n&&Vu(n,e,t+.55)}function ps(r,e,t={}){if(!Oe||!e||e.over)return{ok:!1,reason:"game-over"};let i="",n={ok:!1,reason:"invalid"};if(r.type==="dispatch"){let s=e.columns[r.col];i=s&&s.length>0?s[0].c:"";let a=i?e.exposedByColor[i]:null,o=!!i&&(!a||a.length===0);n=Oe.dispatch(r.col),n.ok&&(Fn+=1,o&&(gr+=1))}else if(r.type==="slot"){let s=e.slots[r.slot];i=s?s.c:"";let a=i?e.exposedByColor[i]:null,o=!!i&&(!a||a.length===0);n=Oe.dispatchSlot(r.slot),n.ok&&(Fn+=1,o&&(gr+=1))}if(n.ok){We.play("click"),t.isAutoDemo||Bn();let s=Oe.getView();Un(s,0,0),rc(s)}return n}function F1(r){if(We.unlock(),di||!Oe)return;if(qt){td();return}let e=Oe.getView();if(e.over)return;Bn();let t=re.canvas.getBoundingClientRect();if(t.width<=0||t.height<=0)return;Lu.x=(r.clientX-t.left)/t.width*2-1,Lu.y=-((r.clientY-t.top)/t.height)*2+1,Nu.setFromCamera(Lu,ki);let i=Nu.intersectObject(ni,!1);if(i.length>0){let s=i[0].instanceId;if(s!==void 0&&s<Da){let a=Bu[s];if(a.kind==="col"){if(a.depthIdx!==0){Dl(`col:${a.colIdx}:${a.depthIdx}`,a.x,a.y,"\u4EC5\u5217\u9996\u53EF\u6D3E\u53D1","headOnly"),Un(e,0,0);return}let o=ps({type:"dispatch",col:a.colIdx},e);if(!o.ok){let l=o.reason==="belt-full"?"\u4F20\u9001\u5E26\u5DF2\u6EE1":"\u5F53\u524D\u65E0\u6CD5\u6D3E\u53D1";Dl(`col:${a.colIdx}:0`,a.x,a.y,l,o.reason==="belt-full"?"beltFull":null),Un(e,0,0)}return}if(a.kind==="slot"){let o=ps({type:"slot",slot:a.slotIdx},e);if(!o.ok){let l=o.reason==="belt-full"?"\u4F20\u9001\u5E26\u5DF2\u6EE1":"\u5F53\u524D\u65E0\u6CD5\u6D3E\u53D1";Dl(`slot:${a.slotIdx}`,a.x,a.y,l,o.reason==="belt-full"?"beltFull":null),Un(e,0,0)}return}}}let n=Nu.intersectObject(Ti,!1);if(n.length>0){let s=n[0].instanceId;if(s!==void 0&&s<e.slots.length){let a=ps({type:"slot",slot:s},e);a.ok||(Zl(s,e.slotsCap,pe),Dl(`slot:${s}`,pe.x,pe.y,a.reason==="belt-full"?"\u4F20\u9001\u5E26\u5DF2\u6EE1":"\u5F53\u524D\u65E0\u6CD5\u6D3E\u53D1",a.reason==="belt-full"?"beltFull":null),Un(e,0,0))}}}function Nf(){let r=re.canvasWrap.getBoundingClientRect(),e=Math.max(1,Math.floor(r.width)),t=Math.max(1,Math.floor(r.height));fr.setSize(e,t,!1);let i=e/t;ki.top=ss,ki.bottom=-ss,ki.left=-ss*i,ki.right=ss*i,ki.updateProjectionMatrix()}function Df(r){window.requestAnimationFrame(Df);let e=(r-Km)/1e3;Km=r;let t=Math.min(Vy,Math.max(0,e));if(Du+=1,Ll+=e>0?e:0,Ll>=.5&&(gf=Math.round(Du/Ll*10)/10,Du=0,Ll=0),b1(e),Vl>0&&(Vl-=t,Vl<=0&&re.toast.classList.remove("show")),us>0&&(us-=t,us<=0&&(Nn=0)),ar>0)if(ar=Math.max(0,ar-t),an<2&&ar>0){let i=Math.min(1,ar/.26);Xl.color.copy(Fu).lerp(Ul,i)}else Xl.color.copy(Fu);if(!di&&Oe)if(qt)Mf(t);else{if(hs>0)hs=Math.max(0,hs-t);else if(!Oe.getView().over){as+=t;let i=0;for(;as>=Pu&&i<6;){let n=Oe.getView();if(n.over)break;for(let s=0;s<n.belt.length;s++){let a=n.belt[s];cn.set(a.id,a.s)}Oe.step(),as-=Pu,i+=1}}if(Pf(),!qt){let i=Oe.getView();ql&&!i.over&&(Sf(i),ql=!1),L1(i,t,r);let n=Math.min(1,Math.max(0,as/Pu));Un(i,n,t),rc(i);let s=!i.over&&!!i.stuck;re.stuckBanner.classList.toggle("hidden",!s),i.over||(Gl+=t,Gl>=Hy&&(Gl=0,vs()))}}O1(t),fr.render(Vt,ki),_f=fr.info.render.calls}re.canvas.addEventListener("pointerdown",F1);window.addEventListener("resize",Nf);var Uf=()=>{We.unlock(),We.toggleMute(),Af(),We.isMuted()||We.play("click")};re.btnMuteTop.addEventListener("click",Uf);re.btnMuteHome.addEventListener("click",Uf);re.btnRestartTop.addEventListener("click",()=>{We.unlock(),We.play("click"),di||(hn(tt?.id),mn(Gi,{beltTier:ui,fresh:!0}))});re.btnHomeTop.addEventListener("click",()=>{We.unlock(),We.play("click"),xs()});document.querySelectorAll(".tier-btn").forEach(r=>{r.addEventListener("click",()=>{We.unlock(),We.play("click");let e=Number(r.getAttribute("data-tier"));e!==1&&e!==2&&e!==3||(ui=e,di&&(ku=e),id(),!di&&tt&&(hn(tt.id),mn(Gi,{beltTier:e,fresh:!0}),pr(`\u5DF2\u5207\u6362\u81F3 ${e} \u6863\u5E26\u901F`)))})});re.btnNextLevel.addEventListener("click",()=>{We.unlock(),We.play("click"),Gi<Bi.length-1?mn(Gi+1,{fresh:!0}):xs()});re.btnWinRestart.addEventListener("click",()=>{We.unlock(),We.play("click"),mn(Gi,{beltTier:ui,fresh:!0})});re.btnWinHome.addEventListener("click",()=>{We.unlock(),We.play("click"),xs()});re.btnLoseRestart.addEventListener("click",()=>{We.unlock(),We.play("click"),hn(tt?.id),mn(Gi,{beltTier:ui,fresh:!0})});re.btnLoseHome.addEventListener("click",()=>{We.unlock(),We.play("click"),xs()});re.btnContinueSave.addEventListener("click",()=>{We.unlock(),We.play("click"),If()});re.revealBanner.addEventListener("click",()=>{We.unlock(),td()});re.btnStuckRestart.addEventListener("click",()=>{We.unlock(),We.play("click"),!di&&tt&&(hn(tt.id),mn(Gi,{beltTier:ui,fresh:!0}))});re.btnLoseRescue.addEventListener("click",()=>{if(We.unlock(),We.play("click"),!Oe||ds)return;let r=Oe.getView();if(!r.over||r.won||r.rescueUsed)return;let e=Oe,t=r.slots.length>0?"return":"slot",i=!1;ds=!0,re.btnLoseRescue.disabled=!0,fs(),Ym("lose_rescue",{onClose(n){if(ds=!1,!n||n.isEnded!==!0){Oe===e&&(re.btnLoseRescue.disabled=!!e.getView().rescueUsed),pr("\u672A\u5B8C\u6574\u89C2\u770B\uFF0C\u672A\u53D1\u653E\u6551\u63F4");return}if(i||Oe!==e)return;let s=e.getView();if(!s.over||s.won||s.rescueUsed){re.btnLoseRescue.disabled=!!s.rescueUsed;return}if(i=!0,e.revive(t,0).ok){We.play("revive"),Pf();let o=e.getView();ur=!1,as=0,re.resultOverlay.classList.add("hidden"),re.stuckBanner.classList.add("hidden"),Bn(),xf();for(let l=0;l<o.belt.length;l++){let c=o.belt[l];cn.set(c.id,c.s),Oa(c.s,pe),On.set(c.id,{x:pe.x,y:pe.y,z:pe.z})}Un(o,0,0),rc(o),vs(),pr(t==="return"?"\u5DF2\u9063\u8FD4 1 \u540D\u5C04\u624B\uFF0C\u7EE7\u7EED\u6D88\u9664":"\u5DF2\u6269\u5145 1 \u4E2A\u5019\u573A\u69FD\uFF0C\u7EE7\u7EED\u6D88\u9664")}else re.btnLoseRescue.disabled=!!e.getView().rescueUsed,pr("\u6551\u63F4\u4E0D\u53EF\u7528")}})});document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"?!di&&Oe&&!Oe.getView().over&&(fs(),vs()):document.visibilityState==="visible"&&!di&&Oe&&!Oe.getView().over&&!ds&&!qt&&xf()});window.addEventListener("pagehide",()=>{!di&&Oe&&!Oe.getView().over&&(fs(),vs())});window.__g02={get game(){return Oe},renderer:fr,scene:Vt,startLevel:mn,continueSaved:If,goHome:xs,saveNow:vs,dispatch(r){return Oe?ps({type:"dispatch",col:r},Oe.getView()):{ok:!1,reason:"no-game"}},dispatchSlot(r){return Oe?ps({type:"slot",slot:r},Oe.getView()):{ok:!1,reason:"no-game"}},setHintTimeScale(r){let e=Number(r);return Ia=Number.isFinite(e)&&e>0?e:1,Ia},getHintState(){return{idleSec:Number(rn.toFixed(3)),stage:Ei,target:zi,thresholds:Ra,timeScale:Ia,autoDemoCount:Ju,stageLog:Yl.slice()}},getRevealState(){return{active:qt,elapsedSec:Number(dr.toFixed(3)),durationLimitSec:Ou,pixelCount:pn,lastResult:ec}},skipReveal:td,getLastRestoreCheck(){return Ln},getPerf(){return{drawCalls:_f||fr.info.render.calls,fps:gf,degradeLevel:an,avgFrameMs:vf,comboBurstEnabled:an<2,poolStats:{balls:{active:qu,cap:_r},particles:{active:$u,cap:Qu(),maxCap:un},floats:{active:Zu,cap:Ua},shooters:{active:Da,cap:vr}}}}};Nf();Af();xs();window.requestAnimationFrame(Df);
