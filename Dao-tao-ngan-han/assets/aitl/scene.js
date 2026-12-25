/* PSO AI Transformation scenes. Includes three.js 0.188, MIT, threejs.org */
(()=>{var rl=0,xa=1,ol=2;var hs=1,al=2,Pi=3,jn=0,De=1,wn=2,oi=0,Fi=1,rn=2,wa=3,Ea=4,cl=5;var ai=100,ll=101,hl=102,ul=103,fl=104,dl=200,Al=201,pl=202,gl=203,va=204,Ma=205,ml=206,Bl=207,xl=208,wl=209,El=210,vl=211,Ml=212,yl=213,Sl=214,or=0,ar=1,cr=2,Si=3,lr=4,hr=5,ur=6,fr=7,ya=0,Tl=1,bl=2,En=0,Sa=1,Ta=2,ba=3,Ca=4,Ra=5,Da=6,Ia=7;var Pa=300,Fn=301,Kn=302,us=303,fs=304,dr=1e3,dn=1001,Ar=1002,ae=1003,kr=1004;var Fa=1005;var Re=1006,Cl=1007;var ci=1008;var He=1009,_a=1010,Ua=1011,_i=1012,Vr=1013,on=1014,je=1015,an=1016,Xr=1017,Yr=1018,li=1020,Na=35902,Qa=35899,La=1021,Ha=1022,cn=1023,gn=1026,vn=1027,Oa=1028,Wr=1029,Jn=1030,jr=1031;var Kr=1033,ds=33776,As=33777,ps=33778,gs=33779,Jr=35840,qr=35841,Zr=35842,$r=35843,to=36196,eo=37492,no=37496,io=37488,so=37489,ms=37490,ro=37491,oo=37808,ao=37809,co=37810,lo=37811,ho=37812,uo=37813,fo=37814,Ao=37815,po=37816,go=37817,mo=37818,Bo=37819,xo=37820,wo=37821,Eo=36492,vo=36494,Mo=36495,yo=36283,So=36284,Bs=36285,To=36286;var Xi=2300,pr=2301,sr=2302,fa=2303,da=2400,Aa=2401,pa=2402;var Rl=3200;var Ga=0,Dl=1,_n="",Ne="srgb",Yi="srgb-linear",Wi="linear",jt="srgb";var rr=7680;var Il=519,Pl=512,Fl=513,_l=514,za=515,Ul=516,Nl=517,ka=518,Va=519,Ql=35044;var Xa="300 es",Xe=2e3,ji=2001;function Uh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Nh={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Nh.Float16Array=Float16Array);function Qh(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ki(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ll(){let i=Ki("canvas");return i.style.display="block",i}var Rc={},Ti=null;function Ya(...i){let t="THREE."+i.shift();Ti?Ti("log",t,...i):console.log(t,...i)}function Hl(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Tt(...i){i=Hl(i);let t="THREE."+i.shift();if(Ti)Ti("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Dt(...i){i=Hl(i);let t="THREE."+i.shift();if(Ti)Ti("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function An(...i){let t=i.join(" ");t in Rc||(Rc[t]=!0,Tt(...i))}function Ol(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Gl={[or]:or,[cr]:ur,[lr]:lr,[Si]:hr,[ar]:ar,[ur]:cr,[fr]:fr,[hr]:Si},mn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},ye=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var zo=Math.PI/180,gr=180/Math.PI;function xs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ye[i&255]+ye[i>>8&255]+ye[i>>16&255]+ye[i>>24&255]+"-"+ye[t&255]+ye[t>>8&255]+"-"+ye[t>>16&15|64]+ye[t>>24&255]+"-"+ye[e&63|128]+ye[e>>8&255]+"-"+ye[e>>16&255]+ye[e>>24&255]+ye[n&255]+ye[n>>8&255]+ye[n>>16&255]+ye[n>>24&255]).toLowerCase()}function Xt(i,t,e){return Math.max(t,Math.min(e,i))}function Lh(i,t){return(i%t+t)%t}function ko(i,t,e){return(1-e)*i+e*t}function bo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Wa(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Hh(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Wa(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Oh(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Wa(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Ht=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Xt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Bn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],p=n[s+3],u=r[o+0],g=r[o+1],m=r[o+2],w=r[o+3];if(p!==w||c!==u||l!==g||h!==m){let d=c*u+l*g+h*m+p*w;d<0&&(u=-u,g=-g,m=-m,w=-w,d=-d);let A=1-a;if(d<.9995){let M=Math.acos(d),C=Math.sin(M);A=Math.sin(A*M)/C,a=Math.sin(a*M)/C,c=c*A+u*a,l=l*A+g*a,h=h*A+m*a,p=p*A+w*a}else{c=c*A+u*a,l=l*A+g*a,h=h*A+m*a,p=p*A+w*a;let M=1/Math.sqrt(c*c+l*l+h*h+p*p);c*=M,l*=M,h*=M,p*=M}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=p}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],p=r[o],u=r[o+1],g=r[o+2],m=r[o+3];return t[e]=a*m+h*p+c*g-l*u,t[e+1]=c*m+h*u+l*p-a*g,t[e+2]=l*m+h*g+a*u-c*p,t[e+3]=h*m-a*p-c*u-l*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),p=a(r/2),u=c(n/2),g=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=u*h*p+l*g*m,this._y=l*g*p-u*h*m,this._z=l*h*m+u*g*p,this._w=l*h*p-u*g*m;break;case"YXZ":this._x=u*h*p+l*g*m,this._y=l*g*p-u*h*m,this._z=l*h*m-u*g*p,this._w=l*h*p+u*g*m;break;case"ZXY":this._x=u*h*p-l*g*m,this._y=l*g*p+u*h*m,this._z=l*h*m+u*g*p,this._w=l*h*p-u*g*m;break;case"ZYX":this._x=u*h*p-l*g*m,this._y=l*g*p+u*h*m,this._z=l*h*m-u*g*p,this._w=l*h*p+u*g*m;break;case"YZX":this._x=u*h*p+l*g*m,this._y=l*g*p+u*h*m,this._z=l*h*m-u*g*p,this._w=l*h*p-u*g*m;break;case"XZY":this._x=u*h*p-l*g*m,this._y=l*g*p-u*h*m,this._z=l*h*m+u*g*p,this._w=l*h*p+u*g*m;break;default:Tt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],p=e[10],u=n+a+p;if(u>0){let g=.5/Math.sqrt(u+1);this._w=.25/g,this._x=(h-c)*g,this._y=(r-l)*g,this._z=(o-s)*g}else if(n>a&&n>p){let g=2*Math.sqrt(1+n-a-p);this._w=(h-c)/g,this._x=.25*g,this._y=(s+o)/g,this._z=(r+l)/g}else if(a>p){let g=2*Math.sqrt(1+a-n-p);this._w=(r-l)/g,this._x=(s+o)/g,this._y=.25*g,this._z=(c+h)/g}else{let g=2*Math.sqrt(1+p-n-a);this._w=(o-s)/g,this._x=(r+l)/g,this._y=(c+h)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Xt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-e;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Dc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Dc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),p=2*(r*n-o*e);return this.x=e+c*l+o*p-a*h,this.y=n+c*h+a*l-r*p,this.z=s+c*p+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this.z=Xt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this.z=Xt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Vo.copy(this).projectOnVector(t),this.sub(Vo)}reflect(t){return this.sub(Vo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Xt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Vo=new L,Dc=new Bn,Pt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],p=n[7],u=n[2],g=n[5],m=n[8],w=s[0],d=s[3],A=s[6],M=s[1],C=s[4],S=s[7],b=s[2],y=s[5],f=s[8];return r[0]=o*w+a*M+c*b,r[3]=o*d+a*C+c*y,r[6]=o*A+a*S+c*f,r[1]=l*w+h*M+p*b,r[4]=l*d+h*C+p*y,r[7]=l*A+h*S+p*f,r[2]=u*w+g*M+m*b,r[5]=u*d+g*C+m*y,r[8]=u*A+g*S+m*f,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],p=h*o-a*l,u=a*c-h*r,g=l*r-o*c,m=e*p+n*u+s*g;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let w=1/m;return t[0]=p*w,t[1]=(s*l-h*n)*w,t[2]=(a*n-s*o)*w,t[3]=u*w,t[4]=(h*e-s*c)*w,t[5]=(s*r-a*e)*w,t[6]=g*w,t[7]=(n*c-l*e)*w,t[8]=(o*e-n*r)*w,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return An("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Xo.makeScale(t,e)),this}rotate(t){return An("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Xo.makeRotation(-t)),this}translate(t,e){return An("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Xo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Xo=new Pt,Ic=new Pt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Pc=new Pt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Gh(){let i={enabled:!0,workingColorSpace:Yi,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===jt&&(s.r=Dn(s.r),s.g=Dn(s.g),s.b=Dn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===jt&&(s.r=yi(s.r),s.g=yi(s.g),s.b=yi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===_n?Wi:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Yi]:{primaries:t,whitePoint:n,transfer:Wi,toXYZ:Ic,fromXYZ:Pc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ne},outputColorSpaceConfig:{drawingBufferColorSpace:Ne}},[Ne]:{primaries:t,whitePoint:n,transfer:jt,toXYZ:Ic,fromXYZ:Pc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ne}}}),i}var Vt=Gh();function Dn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function yi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ui,mr=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ui===void 0&&(ui=Ki("canvas")),ui.width=t.width,ui.height=t.height;let s=ui.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ui}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ki("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Dn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Dn(e[n]/255)*255):e[n]=Dn(e[n]);return{data:e,width:t.width,height:t.height}}else return Tt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},zh=0,bi=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:zh++}),this.uuid=xs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Yo(s[o].image)):r.push(Yo(s[o]))}else r=Yo(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Yo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?mr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Tt("Texture: Unable to serialize Texture."),{})}var kh=0,Wo=new L,Pe=class i extends mn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=dn,s=dn,r=Re,o=ci,a=cn,c=He,l=i.DEFAULT_ANISOTROPY,h=_n){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:kh++}),this.uuid=xs(),this.name="",this.source=new bi(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ht(0,0),this.repeat=new Ht(1,1),this.center=new Ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Pt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Wo).x}get height(){return this.source.getSize(Wo).y}get depth(){return this.source.getSize(Wo).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Tt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Tt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Pa)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case dr:t.x=t.x-Math.floor(t.x);break;case dn:t.x=t.x<0?0:1;break;case Ar:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case dr:t.y=t.y-Math.floor(t.y);break;case dn:t.y=t.y<0?0:1;break;case Ar:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Pe.DEFAULT_IMAGE=null;Pe.DEFAULT_MAPPING=Pa;Pe.DEFAULT_ANISOTROPY=1;var ee=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Xt(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],p=c[8],u=c[1],g=c[5],m=c[9],w=c[2],d=c[6],A=c[10];if(Math.abs(h-u)<.01&&Math.abs(p-w)<.01&&Math.abs(m-d)<.01){if(Math.abs(h+u)<.1&&Math.abs(p+w)<.1&&Math.abs(m+d)<.1&&Math.abs(l+g+A-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let C=(l+1)/2,S=(g+1)/2,b=(A+1)/2,y=(h+u)/4,f=(p+w)/4,v=(m+d)/4;return C>S&&C>b?C<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(C),s=y/n,r=f/n):S>b?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=y/s,r=v/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=f/r,s=v/r),this.set(n,s,r,e),this}let M=Math.sqrt((d-m)*(d-m)+(p-w)*(p-w)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(d-m)/M,this.y=(p-w)/M,this.z=(u-h)/M,this.w=Math.acos((l+g+A-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this.z=Xt(this.z,t.z,e.z),this.w=Xt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this.z=Xt(this.z,t,e),this.w=Xt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Br=class extends mn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Re,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ee(0,0,t,e),this.scissorTest=!1,this.viewport=new ee(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Pe({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Re,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],c=a.images?a.images[0]:a.image;c.width=t,c.height=e,c.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new bi(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qe=class extends Br{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ji=class extends Pe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ae,this.minFilter=ae,this.wrapR=dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var xr=class extends Pe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ae,this.minFilter=ae,this.wrapR=dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var oe=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,c,l,h,p,u,g,m,w,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,p,u,g,m,w,d)}set(t,e,n,s,r,o,a,c,l,h,p,u,g,m,w,d){let A=this.elements;return A[0]=t,A[4]=e,A[8]=n,A[12]=s,A[1]=r,A[5]=o,A[9]=a,A[13]=c,A[2]=l,A[6]=h,A[10]=p,A[14]=u,A[3]=g,A[7]=m,A[11]=w,A[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/fi.setFromMatrixColumn(t,0).length(),r=1/fi.setFromMatrixColumn(t,1).length(),o=1/fi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),p=Math.sin(r);if(t.order==="XYZ"){let u=o*h,g=o*p,m=a*h,w=a*p;e[0]=c*h,e[4]=-c*p,e[8]=l,e[1]=g+m*l,e[5]=u-w*l,e[9]=-a*c,e[2]=w-u*l,e[6]=m+g*l,e[10]=o*c}else if(t.order==="YXZ"){let u=c*h,g=c*p,m=l*h,w=l*p;e[0]=u+w*a,e[4]=m*a-g,e[8]=o*l,e[1]=o*p,e[5]=o*h,e[9]=-a,e[2]=g*a-m,e[6]=w+u*a,e[10]=o*c}else if(t.order==="ZXY"){let u=c*h,g=c*p,m=l*h,w=l*p;e[0]=u-w*a,e[4]=-o*p,e[8]=m+g*a,e[1]=g+m*a,e[5]=o*h,e[9]=w-u*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let u=o*h,g=o*p,m=a*h,w=a*p;e[0]=c*h,e[4]=m*l-g,e[8]=u*l+w,e[1]=c*p,e[5]=w*l+u,e[9]=g*l-m,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let u=o*c,g=o*l,m=a*c,w=a*l;e[0]=c*h,e[4]=w-u*p,e[8]=m*p+g,e[1]=p,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=g*p+m,e[10]=u-w*p}else if(t.order==="XZY"){let u=o*c,g=o*l,m=a*c,w=a*l;e[0]=c*h,e[4]=-p,e[8]=l*h,e[1]=u*p+w,e[5]=o*h,e[9]=g*p-m,e[2]=m*p-g,e[6]=a*h,e[10]=w*p+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Vh,t,Xh)}lookAt(t,e,n){let s=this.elements;return _e.subVectors(t,e),_e.lengthSq()===0&&(_e.z=1),_e.normalize(),Qn.crossVectors(n,_e),Qn.lengthSq()===0&&(Math.abs(n.z)===1?_e.x+=1e-4:_e.z+=1e-4,_e.normalize(),Qn.crossVectors(n,_e)),Qn.normalize(),Rs.crossVectors(_e,Qn),s[0]=Qn.x,s[4]=Rs.x,s[8]=_e.x,s[1]=Qn.y,s[5]=Rs.y,s[9]=_e.y,s[2]=Qn.z,s[6]=Rs.z,s[10]=_e.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],p=n[5],u=n[9],g=n[13],m=n[2],w=n[6],d=n[10],A=n[14],M=n[3],C=n[7],S=n[11],b=n[15],y=s[0],f=s[4],v=s[8],F=s[12],R=s[1],N=s[5],z=s[9],P=s[13],H=s[2],k=s[6],J=s[10],G=s[14],q=s[3],V=s[7],Z=s[11],gt=s[15];return r[0]=o*y+a*R+c*H+l*q,r[4]=o*f+a*N+c*k+l*V,r[8]=o*v+a*z+c*J+l*Z,r[12]=o*F+a*P+c*G+l*gt,r[1]=h*y+p*R+u*H+g*q,r[5]=h*f+p*N+u*k+g*V,r[9]=h*v+p*z+u*J+g*Z,r[13]=h*F+p*P+u*G+g*gt,r[2]=m*y+w*R+d*H+A*q,r[6]=m*f+w*N+d*k+A*V,r[10]=m*v+w*z+d*J+A*Z,r[14]=m*F+w*P+d*G+A*gt,r[3]=M*y+C*R+S*H+b*q,r[7]=M*f+C*N+S*k+b*V,r[11]=M*v+C*z+S*J+b*Z,r[15]=M*F+C*P+S*G+b*gt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],p=t[6],u=t[10],g=t[14],m=t[3],w=t[7],d=t[11],A=t[15],M=c*g-l*u,C=a*g-l*p,S=a*u-c*p,b=o*g-l*h,y=o*u-c*h,f=o*p-a*h;return e*(w*M-d*C+A*S)-n*(m*M-d*b+A*y)+s*(m*C-w*b+A*f)-r*(m*S-w*y+d*f)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],c=t[2],l=t[6],h=t[10];return e*(o*h-a*l)-n*(r*h-a*c)+s*(r*l-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],p=t[9],u=t[10],g=t[11],m=t[12],w=t[13],d=t[14],A=t[15],M=e*a-n*o,C=e*c-s*o,S=e*l-r*o,b=n*c-s*a,y=n*l-r*a,f=s*l-r*c,v=h*w-p*m,F=h*d-u*m,R=h*A-g*m,N=p*d-u*w,z=p*A-g*w,P=u*A-g*d,H=M*P-C*z+S*N+b*R-y*F+f*v;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/H;return t[0]=(a*P-c*z+l*N)*k,t[1]=(s*z-n*P-r*N)*k,t[2]=(w*f-d*y+A*b)*k,t[3]=(u*y-p*f-g*b)*k,t[4]=(c*R-o*P-l*F)*k,t[5]=(e*P-s*R+r*F)*k,t[6]=(d*S-m*f-A*C)*k,t[7]=(h*f-u*S+g*C)*k,t[8]=(o*z-a*R+l*v)*k,t[9]=(n*R-e*z-r*v)*k,t[10]=(m*y-w*S+A*M)*k,t[11]=(p*S-h*y-g*M)*k,t[12]=(a*F-o*N-c*v)*k,t[13]=(e*N-n*F+s*v)*k,t[14]=(w*C-m*b-d*M)*k,t[15]=(h*b-p*C+u*M)*k,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,p=a+a,u=r*l,g=r*h,m=r*p,w=o*h,d=o*p,A=a*p,M=c*l,C=c*h,S=c*p,b=n.x,y=n.y,f=n.z;return s[0]=(1-(w+A))*b,s[1]=(g+S)*b,s[2]=(m-C)*b,s[3]=0,s[4]=(g-S)*y,s[5]=(1-(u+A))*y,s[6]=(d+M)*y,s[7]=0,s[8]=(m+C)*f,s[9]=(d-M)*f,s[10]=(1-(u+w))*f,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=fi.set(s[0],s[1],s[2]).length(),a=fi.set(s[4],s[5],s[6]).length(),c=fi.set(s[8],s[9],s[10]).length();r<0&&(o=-o),$e.copy(this);let l=1/o,h=1/a,p=1/c;return $e.elements[0]*=l,$e.elements[1]*=l,$e.elements[2]*=l,$e.elements[4]*=h,$e.elements[5]*=h,$e.elements[6]*=h,$e.elements[8]*=p,$e.elements[9]*=p,$e.elements[10]*=p,e.setFromRotationMatrix($e),n.x=o,n.y=a,n.z=c,this}makePerspective(t,e,n,s,r,o,a=Xe,c=!1){let l=this.elements,h=2*r/(e-t),p=2*r/(n-s),u=(e+t)/(e-t),g=(n+s)/(n-s),m,w;if(c)m=r/(o-r),w=o*r/(o-r);else if(a===Xe)m=-(o+r)/(o-r),w=-2*o*r/(o-r);else if(a===ji)m=-o/(o-r),w=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=p,l[9]=g,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=w,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Xe,c=!1){let l=this.elements,h=2/(e-t),p=2/(n-s),u=-(e+t)/(e-t),g=-(n+s)/(n-s),m,w;if(c)m=1/(o-r),w=o/(o-r);else if(a===Xe)m=-2/(o-r),w=-(o+r)/(o-r);else if(a===ji)m=-1/(o-r),w=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=p,l[9]=0,l[13]=g,l[2]=0,l[6]=0,l[10]=m,l[14]=w,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},fi=new L,$e=new oe,Vh=new L(0,0,0),Xh=new L(1,1,1),Qn=new L,Rs=new L,_e=new L,Fc=new oe,_c=new Bn,Gn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],p=s[2],u=s[6],g=s[10];switch(e){case"XYZ":this._y=Math.asin(Xt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,g),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Xt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,g),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(Xt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-p,g),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Xt(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(u,g),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Xt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(a,g));break;case"XZY":this._z=Math.asin(-Xt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,g),this._y=0);break;default:Tt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Fc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Fc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return _c.setFromEuler(this),this.setFromQuaternion(_c,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Gn.DEFAULT_ORDER="XYZ";var qi=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Yh=0,Uc=new L,di=new Bn,Sn=new oe,Ds=new L,Oi=new L,Wh=new L,jh=new Bn,Nc=new L(1,0,0),Qc=new L(0,1,0),Lc=new L(0,0,1),Hc={type:"added"},Kh={type:"removed"},Ai={type:"childadded",child:null},jo={type:"childremoved",child:null},Ko=!0,Jo=!0,Ye=class i extends mn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Yh++}),this.uuid=xs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new L,e=new Gn,n=new Bn,s=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new oe},normalMatrix:{value:new Pt}}),this.matrix=new oe,this.matrixWorld=new oe,this.matrixAutoUpdate=Ko,this.matrixWorldAutoUpdate=Jo,this.matrixWorldNeedsUpdate=!1,this.layers=new qi,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return di.setFromAxisAngle(t,e),this.quaternion.multiply(di),this}rotateOnWorldAxis(t,e){return di.setFromAxisAngle(t,e),this.quaternion.premultiply(di),this}rotateX(t){return this.rotateOnAxis(Nc,t)}rotateY(t){return this.rotateOnAxis(Qc,t)}rotateZ(t){return this.rotateOnAxis(Lc,t)}translateOnAxis(t,e){return Uc.copy(t).applyQuaternion(this.quaternion),this.position.add(Uc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Nc,t)}translateY(t){return this.translateOnAxis(Qc,t)}translateZ(t){return this.translateOnAxis(Lc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Sn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ds.copy(t):Ds.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Oi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Sn.lookAt(Oi,Ds,this.up):Sn.lookAt(Ds,Oi,this.up),this.quaternion.setFromRotationMatrix(Sn),s&&(Sn.extractRotation(s.matrixWorld),di.setFromRotationMatrix(Sn),this.quaternion.premultiply(di.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Dt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Hc),Ai.child=t,this.dispatchEvent(Ai),Ai.child=null):Dt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Kh),jo.child=t,this.dispatchEvent(jo),jo.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Sn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Sn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Sn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Hc),Ai.child=t,this.dispatchEvent(Ai),Ai.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Oi,t,Wh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Oi,jh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let p=c[l];r(t.shapes,p)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),p=o(t.shapes),u=o(t.skeletons),g=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),p.length>0&&(n.shapes=p),u.length>0&&(n.skeletons=u),g.length>0&&(n.animations=g),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return An('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ko}static set DEFAULT_MATRIX_AUTO_UPDATE(t){An('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ko=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return An('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Jo}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){An('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Jo=t}};Ye.DEFAULT_UP=new L(0,1,0);var pn=class extends Ye{constructor(){super(),this.isGroup=!0,this.type="Group"}},Jh={type:"move"},Ci=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let w of t.hand.values()){let d=e.getJointPose(w,n),A=this._getHandJoint(l,w);d!==null&&(A.matrix.fromArray(d.transform.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale),A.matrixWorldNeedsUpdate=!0,A.jointRadius=d.radius),A.visible=d!==null}let h=l.joints["index-finger-tip"],p=l.joints["thumb-tip"],u=h.position.distanceTo(p.position),g=.02,m=.005;l.inputState.pinching&&u>g+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=g-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Jh)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new pn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},zl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},tn={h:0,s:0,l:0},ti={h:0,s:0,l:0};function qo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Gt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ne){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Vt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Vt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Vt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Vt.workingColorSpace){if(t=Lh(t,1),e=Xt(e,0,1),n=Xt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=qo(o,r,t+1/3),this.g=qo(o,r,t),this.b=qo(o,r,t-1/3)}return Vt.colorSpaceToWorking(this,s),this}setStyle(t,e=Ne){function n(r){r!==void 0&&parseFloat(r)<1&&Tt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Tt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Tt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ne){let n=zl[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Tt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Dn(t.r),this.g=Dn(t.g),this.b=Dn(t.b),this}copyLinearToSRGB(t){return this.r=yi(t.r),this.g=yi(t.g),this.b=yi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ne){return Vt.workingToColorSpace(Se.copy(this),t),Math.round(Xt(Se.r*255,0,255))*65536+Math.round(Xt(Se.g*255,0,255))*256+Math.round(Xt(Se.b*255,0,255))}getHexString(t=Ne){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Vt.workingColorSpace){Vt.workingToColorSpace(Se.copy(this),e);let n=Se.r,s=Se.g,r=Se.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let p=o-a;switch(l=h<=.5?p/(o+a):p/(2-o-a),o){case n:c=(s-r)/p+(s<r?6:0);break;case s:c=(r-n)/p+2;break;case r:c=(n-s)/p+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Vt.workingColorSpace){return Vt.workingToColorSpace(Se.copy(this),e),t.r=Se.r,t.g=Se.g,t.b=Se.b,t}getStyle(t=Ne){Vt.workingToColorSpace(Se.copy(this),t);let e=Se.r,n=Se.g,s=Se.b;return t!==Ne?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(tn),this.setHSL(tn.h+t,tn.s+e,tn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(tn),t.getHSL(ti),tn.s===0&&(tn.h=ti.h),ti.s===0&&(ti.h=tn.h);let n=ko(tn.h,ti.h,e),s=ko(tn.s,ti.s,e),r=ko(tn.l,ti.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Se=new Gt;Gt.NAMES=zl;var Ri=class extends Ye{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gn,this.environmentIntensity=1,this.environmentRotation=new Gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},en=new L,Tn=new L,Zo=new L,bn=new L,pi=new L,gi=new L,Oc=new L,$o=new L,ta=new L,ea=new L,na=new ee,ia=new ee,sa=new ee,Zi=class i{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),en.subVectors(t,e),s.cross(en);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){en.subVectors(s,e),Tn.subVectors(n,e),Zo.subVectors(t,e);let o=en.dot(en),a=en.dot(Tn),c=en.dot(Zo),l=Tn.dot(Tn),h=Tn.dot(Zo),p=o*l-a*a;if(p===0)return r.set(0,0,0),null;let u=1/p,g=(l*c-a*h)*u,m=(o*h-a*c)*u;return r.set(1-g-m,m,g)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,bn)===null?!1:bn.x>=0&&bn.y>=0&&bn.x+bn.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,bn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,bn.x),c.addScaledVector(o,bn.y),c.addScaledVector(a,bn.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return na.setScalar(0),ia.setScalar(0),sa.setScalar(0),na.fromBufferAttribute(t,e),ia.fromBufferAttribute(t,n),sa.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(na,r.x),o.addScaledVector(ia,r.y),o.addScaledVector(sa,r.z),o}static isFrontFacing(t,e,n,s){return en.subVectors(n,e),Tn.subVectors(t,e),en.cross(Tn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return en.subVectors(this.c,this.b),Tn.subVectors(this.a,this.b),en.cross(Tn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;pi.subVectors(s,n),gi.subVectors(r,n),$o.subVectors(t,n);let c=pi.dot($o),l=gi.dot($o);if(c<=0&&l<=0)return e.copy(n);ta.subVectors(t,s);let h=pi.dot(ta),p=gi.dot(ta);if(h>=0&&p<=h)return e.copy(s);let u=c*p-h*l;if(u<=0&&c>=0&&h<=0&&c-h>0)return o=c/(c-h),e.copy(n).addScaledVector(pi,o);ea.subVectors(t,r);let g=pi.dot(ea),m=gi.dot(ea);if(m>=0&&g<=m)return e.copy(r);let w=g*l-c*m;if(w<=0&&l>=0&&m<=0)return a=l/(l-m),e.copy(n).addScaledVector(gi,a);let d=h*m-g*p;if(d<=0&&p-h>=0&&g-m>=0)return Oc.subVectors(r,s),a=(p-h)/(p-h+(g-m)),e.copy(s).addScaledVector(Oc,a);let A=1/(d+w+u);return o=w*A,a=u*A,e.copy(n).addScaledVector(pi,o).addScaledVector(gi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},zn=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(nn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(nn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=nn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,nn):nn.fromBufferAttribute(r,o),nn.applyMatrix4(t.matrixWorld),this.expandByPoint(nn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Is.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Is.copy(n.boundingBox)),Is.applyMatrix4(t.matrixWorld),this.union(Is)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,nn),nn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Gi),Ps.subVectors(this.max,Gi),mi.subVectors(t.a,Gi),Bi.subVectors(t.b,Gi),xi.subVectors(t.c,Gi),!ra(qh,mi,Bi,xi,Ps)))return!1;Ln.subVectors(Bi,mi),Hn.subVectors(xi,Bi),ei.subVectors(mi,xi);let e=[0,-Ln.z,Ln.y,0,-Hn.z,Hn.y,0,-ei.z,ei.y,Ln.z,0,-Ln.x,Hn.z,0,-Hn.x,ei.z,0,-ei.x,-Ln.y,Ln.x,0,-Hn.y,Hn.x,0,-ei.y,ei.x,0];return ra(e,mi,Bi,xi,Ps)?(Fs.crossVectors(Ln,Hn),e=[Fs.x,Fs.y,Fs.z],ra(e,mi,Bi,xi,Ps)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,nn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(nn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Cn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Cn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Cn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Cn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Cn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Cn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Cn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Cn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Cn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Cn=[new L,new L,new L,new L,new L,new L,new L,new L],nn=new L,Is=new zn,mi=new L,Bi=new L,xi=new L,Ln=new L,Hn=new L,ei=new L,Gi=new L,Ps=new L,Fs=new L,ni=new L,qh=[1,0,0,0,1,0,0,0,1];function ra(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ni.fromArray(i,r);let a=s.x*Math.abs(ni.x)+s.y*Math.abs(ni.y)+s.z*Math.abs(ni.z),c=t.dot(ni),l=e.dot(ni),h=n.dot(ni);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var fe=new L,_s=new Ht,Zh=0,qt=class extends mn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Zh++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ql,this.updateRanges=[],this.gpuType=je,this.version=0,this._normalizationScale=t!==void 0?Wa(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)_s.fromBufferAttribute(this,e),_s.applyMatrix3(t),this.setXY(e,_s.x,_s.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)fe.fromBufferAttribute(this,e),fe.applyMatrix3(t),this.setXYZ(e,fe.x,fe.y,fe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)fe.fromBufferAttribute(this,e),fe.applyMatrix4(t),this.setXYZ(e,fe.x,fe.y,fe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)fe.fromBufferAttribute(this,e),fe.applyNormalMatrix(t),this.setXYZ(e,fe.x,fe.y,fe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)fe.fromBufferAttribute(this,e),fe.transformDirection(t),this.setXYZ(e,fe.x,fe.y,fe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Hh(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Oh(t,this.array)}};var $i=class extends qt{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ts=class extends qt{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ie=class extends qt{constructor(t,e,n){super(new Float32Array(t),e,n)}},$h=new zn,zi=new L,oa=new L,kn=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):$h.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;zi.subVectors(t,this.center);let e=zi.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(zi,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(oa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(zi.copy(t.center).add(oa)),this.expandByPoint(zi.copy(t.center).sub(oa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},tu=0,Ve=new oe,aa=new Ye,wi=new L,Ue=new zn,ki=new zn,un=new L,Us=new L,Ns=new L,pe=class i extends mn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:tu++}),this.uuid=xs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Uh(t)?ts:$i)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Pt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ve.makeRotationFromQuaternion(t),this.applyMatrix4(Ve),this}rotateX(t){return Ve.makeRotationX(t),this.applyMatrix4(Ve),this}rotateY(t){return Ve.makeRotationY(t),this.applyMatrix4(Ve),this}rotateZ(t){return Ve.makeRotationZ(t),this.applyMatrix4(Ve),this}translate(t,e,n){return Ve.makeTranslation(t,e,n),this.applyMatrix4(Ve),this}scale(t,e,n){return Ve.makeScale(t,e,n),this.applyMatrix4(Ve),this}lookAt(t){return aa.lookAt(t),aa.updateMatrix(),this.applyMatrix4(aa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wi).negate(),this.translate(wi.x,wi.y,wi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ie(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Tt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Dt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ue.setFromBufferAttribute(r),this.morphTargetsRelative?(Us.addVectors(this.boundingBox.min,Ue.min),Ns.addVectors(this.boundingBox.max,Ue.max),this.boundingBox.expandByPoint(Us),this.boundingBox.expandByPoint(Ns)):(this.boundingBox.expandByPoint(Ue.min),this.boundingBox.expandByPoint(Ue.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Dt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new kn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Dt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let n=this.boundingSphere.center;if(Ue.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];ki.setFromBufferAttribute(a),this.morphTargetsRelative?(Us.addVectors(Ue.min,ki.min),Ns.addVectors(Ue.max,ki.max),Ue.expandByPoint(Us),Ue.expandByPoint(Ns)):(Ue.expandByPoint(ki.min),Ue.expandByPoint(ki.max))}Ue.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)un.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(un));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)un.fromBufferAttribute(a,l),c&&(wi.fromBufferAttribute(t,l),un.add(wi)),s=Math.max(s,n.distanceToSquared(un))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Dt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Dt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new qt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(n.count);for(let F=0;F<n.count;F++)a[F]=new L,c[F]=new L;let h=new L,p=new L,u=new L,g=new Ht,m=new Ht,w=new Ht,d=new L,A=new L;function M(F,R,N){l[F]=l[R]=l[N]=1,h.fromBufferAttribute(n,F),p.fromBufferAttribute(n,R),u.fromBufferAttribute(n,N),g.fromBufferAttribute(r,F),m.fromBufferAttribute(r,R),w.fromBufferAttribute(r,N),p.sub(h),u.sub(h),m.sub(g),w.sub(g);let z=1/(m.x*w.y-w.x*m.y);isFinite(z)&&(d.copy(p).multiplyScalar(w.y).addScaledVector(u,-m.y).multiplyScalar(z),A.copy(u).multiplyScalar(m.x).addScaledVector(p,-w.x).multiplyScalar(z),a[F].add(d),a[R].add(d),a[N].add(d),c[F].add(A),c[R].add(A),c[N].add(A))}let C=this.groups;C.length===0&&(C=[{start:0,count:t.count}]);for(let F=0,R=C.length;F<R;++F){let N=C[F],z=N.start,P=N.count;for(let H=z,k=Math.min(t.count,z+P);H<k;H+=3)M(t.getX(H+0),t.getX(H+1),t.getX(H+2))}let S=new L,b=new L,y=new L,f=new L;function v(F){y.fromBufferAttribute(s,F),f.copy(y);let R=a[F];S.copy(R),S.sub(y.multiplyScalar(y.dot(R))).normalize(),S.lengthSq()===0&&(Math.abs(f.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(f,S).normalize()),b.crossVectors(f,R);let z=b.dot(c[F])<0?-1:1;o.setXYZW(F,S.x,S.y,S.z,z)}for(let F=0,R=n.count;F<R;++F)l[F]&&v(F);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new qt(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,g=n.count;u<g;u++)n.setXYZ(u,0,0,0);let s=new L,r=new L,o=new L,a=new L,c=new L,l=new L,h=new L,p=new L;if(t)for(let u=0,g=t.count;u<g;u+=3){let m=t.getX(u+0),w=t.getX(u+1),d=t.getX(u+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,w),o.fromBufferAttribute(e,d),h.subVectors(o,r),p.subVectors(s,r),h.cross(p),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,w),l.fromBufferAttribute(n,d),a.add(h),c.add(h),l.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(w,c.x,c.y,c.z),n.setXYZ(d,l.x,l.y,l.z)}else for(let u=0,g=e.count;u<g;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),p.subVectors(s,r),h.cross(p),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)un.fromBufferAttribute(t,e),un.normalize(),t.setXYZ(e,un.x,un.y,un.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,p=a.normalized,u=new l.constructor(c.length*h),g=0,m=0;for(let w=0,d=c.length;w<d;w++){a.isInterleavedBufferAttribute?g=c[w]*a.data.stride+a.offset:g=c[w]*h;for(let A=0;A<h;A++)u[m++]=l[g++]}return new qt(u,h,p)}if(this.index===null)return Tt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,p=l.length;h<p;h++){let u=l[h],g=t(u,n);c.push(g)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let p=0,u=l.length;p<u;p++){let g=l[p];h.push(g.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],p=r[l];for(let u=0,g=p.length;u<g;u++)h.push(p[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let p=o[l];this.addGroup(p.start,p.count,p.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var ca=new L,eu=new L,nu=new Pt,sn=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=ca.subVectors(n,e).cross(eu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(ca),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||nu.getNormalMatrix(t),s=this.coplanarPoint(ca).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},iu=0,In=class extends mn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:iu++}),this.uuid=xs(),this.name="",this.type="Material",this.blending=Fi,this.side=jn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=va,this.blendDst=Ma,this.blendEquation=ai,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Gt(0,0,0),this.blendAlpha=0,this.depthFunc=Si,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Il,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=rr,this.stencilZFail=rr,this.stencilZPass=rr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Tt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Tt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Gt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new sn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ht().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ht().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Rn=new L,la=new L,Qs=new L,Ls=new L,Di=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Rn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Rn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Rn.copy(this.origin).addScaledVector(this.direction,e),Rn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){la.copy(t).add(e).multiplyScalar(.5),Qs.copy(e).sub(t).normalize(),Ls.copy(this.origin).sub(la);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Qs),a=Ls.dot(this.direction),c=-Ls.dot(Qs),l=Ls.lengthSq(),h=Math.abs(1-o*o),p,u,g,m;if(h>0)if(p=o*c-a,u=o*a-c,m=r*h,p>=0)if(u>=-m)if(u<=m){let w=1/h;p*=w,u*=w,g=p*(p+o*u+2*a)+u*(o*p+u+2*c)+l}else u=r,p=Math.max(0,-(o*u+a)),g=-p*p+u*(u+2*c)+l;else u=-r,p=Math.max(0,-(o*u+a)),g=-p*p+u*(u+2*c)+l;else u<=-m?(p=Math.max(0,-(-o*r+a)),u=p>0?-r:Math.min(Math.max(-r,-c),r),g=-p*p+u*(u+2*c)+l):u<=m?(p=0,u=Math.min(Math.max(-r,-c),r),g=u*(u+2*c)+l):(p=Math.max(0,-(o*r+a)),u=p>0?r:Math.min(Math.max(-r,-c),r),g=-p*p+u*(u+2*c)+l);else u=o>0?-r:r,p=Math.max(0,-(o*u+a)),g=-p*p+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(la).addScaledVector(Qs,u),g}intersectSphere(t,e){if(t.radius<0)return null;Rn.subVectors(t.center,this.origin);let n=Rn.dot(this.direction),s=Rn.dot(Rn)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),p>=0?(a=(t.min.z-u.z)*p,c=(t.max.z-u.z)*p):(a=(t.max.z-u.z)*p,c=(t.min.z-u.z)*p),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Rn)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,h=a.z,p=t.x-o.x,u=t.y-o.y,g=t.z-o.z,m=e.x-o.x,w=e.y-o.y,d=e.z-o.z,A=n.x-o.x,M=n.y-o.y,C=n.z-o.z,S=Math.abs(c),b=Math.abs(l),y=Math.abs(h),f,v,F,R,N,z,P,H,k,J,G,q;if(S>=b&&S>=y?(F=c,z=p,k=m,q=A,c>=0?(f=l,v=h,R=u,N=g,P=w,H=d,J=M,G=C):(f=h,v=l,R=g,N=u,P=d,H=w,J=C,G=M)):b>=y?(F=l,z=u,k=w,q=M,l>=0?(f=h,v=c,R=g,N=p,P=d,H=m,J=C,G=A):(f=c,v=h,R=p,N=g,P=m,H=d,J=A,G=C)):(F=h,z=g,k=d,q=C,h>=0?(f=c,v=l,R=p,N=u,P=m,H=w,J=A,G=M):(f=l,v=c,R=u,N=p,P=w,H=m,J=M,G=A)),F===0)return null;let V=f/F,Z=v/F,gt=1/F,mt=R-V*z,Ot=N-Z*z,j=P-V*k,dt=H-Z*k,xt=J-V*q,St=G-Z*q,At=xt*dt-St*j,_t=mt*St-Ot*xt,he=j*Ot-dt*mt;if(s){if(At<0||_t<0||he<0)return null}else if((At<0||_t<0||he<0)&&(At>0||_t>0||he>0))return null;let bt=At+_t+he;if(bt===0)return null;let Kt=gt*(At*z+_t*k+he*q);return(bt>0?Kt<0:Kt>0)?null:this.at(Kt/bt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},wr=class extends In{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.combine=ya,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Gc=new oe,ii=new Di,Hs=new kn,zc=new L,Os=new L,Gs=new L,zs=new L,kc=new L,Vc=new L,Xc=new L,ks=new Ht,Vs=new Ht,Xs=new Ht,ha=new ee,Ys=new ee,Yc=new L,Ws=new L,We=class extends Ye{constructor(t=new pe,e=new wr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let c=this.morphTargetInfluences;if(o&&c){Ys.setScalar(0);for(let l=0,h=o.length;l<h;l++){let p=c[l];p!==0&&(ha.fromBufferAttribute(o[l],e),a?Ys.addScaledVector(ha,p):Ys.addScaledVector(ha.sub(n),p))}n.add(Ys)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Hs.copy(n.boundingSphere),Hs.applyMatrix4(r),ii.copy(t.ray).recast(t.near),!(Hs.containsPoint(ii.origin)===!1&&(ii.intersectSphere(Hs,zc)===null||ii.origin.distanceToSquared(zc)>(t.far-t.near)**2))&&(Gc.copy(r).invert(),ii.copy(t.ray).applyMatrix4(Gc),!(n.boundingBox!==null&&ii.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ii)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,p=r.attributes.normal,u=r.groups,g=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,w=u.length;m<w;m++){let d=u[m],A=o[d.materialIndex],M=Math.max(d.start,g.start),C=Math.min(a.count,Math.min(d.start+d.count,g.start+g.count));for(let S=M,b=C;S<b;S+=3){let y=a.getX(S),f=a.getX(S+1),v=a.getX(S+2);s=js(this,A,t,n,l,h,p,y,f,v),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let m=Math.max(0,g.start),w=Math.min(a.count,g.start+g.count);for(let d=m,A=w;d<A;d+=3){let M=a.getX(d),C=a.getX(d+1),S=a.getX(d+2);s=js(this,o,t,n,l,h,p,M,C,S),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,w=u.length;m<w;m++){let d=u[m],A=o[d.materialIndex],M=Math.max(d.start,g.start),C=Math.min(c.count,Math.min(d.start+d.count,g.start+g.count));for(let S=M,b=C;S<b;S+=3){let y=S,f=S+1,v=S+2;s=js(this,A,t,n,l,h,p,y,f,v),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let m=Math.max(0,g.start),w=Math.min(c.count,g.start+g.count);for(let d=m,A=w;d<A;d+=3){let M=d,C=d+1,S=d+2;s=js(this,o,t,n,l,h,p,M,C,S),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}}};function su(i,t,e,n,s,r,o,a){let c;if(t.side===De?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===jn,a),c===null)return null;Ws.copy(a),Ws.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Ws);return l<e.near||l>e.far?null:{distance:l,point:Ws.clone(),object:i}}function js(i,t,e,n,s,r,o,a,c,l){i.getVertexAttribute("position",a,Os),i.getVertexAttribute("position",c,Gs),i.getVertexAttribute("position",l,zs);let h=su(i,t,e,n,Os,Gs,zs,Yc);if(h){let p=new L;Zi.getBarycoord(Yc,Os,Gs,zs,p),s&&(i.getVertexAttribute("uv",a,ks),i.getVertexAttribute("uv",c,Vs),i.getVertexAttribute("uv",l,Xs),h.uv=new Ht().addScaledVector(ks,p.x).addScaledVector(Vs,p.y).addScaledVector(Xs,p.z)),r&&(i.getVertexAttribute("uv1",a,ks),i.getVertexAttribute("uv1",c,Vs),i.getVertexAttribute("uv1",l,Xs),h.uv1=new Ht().addScaledVector(ks,p.x).addScaledVector(Vs,p.y).addScaledVector(Xs,p.z)),o&&(i.getVertexAttribute("normal",a,kc),i.getVertexAttribute("normal",c,Vc),i.getVertexAttribute("normal",l,Xc),h.normal=new L().addScaledVector(kc,p.x).addScaledVector(Vc,p.y).addScaledVector(Xc,p.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new L,materialIndex:0};Zi.getNormal(Os,Gs,zs,u.normal),h.face=u,h.barycoord=p}return h}var Er=class extends Pe{constructor(t=null,e=1,n=1,s,r,o,a,c,l=ae,h=ae,p,u){super(null,o,a,c,l,h,s,r,p,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var es=class extends qt{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var si=new kn,ru=new Ht(.5,.5),Ks=new L,ri=class{constructor(t=new sn,e=new sn,n=new sn,s=new sn,r=new sn,o=new sn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Xe,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],p=r[5],u=r[6],g=r[7],m=r[8],w=r[9],d=r[10],A=r[11],M=r[12],C=r[13],S=r[14],b=r[15];if(s[0].setComponents(l-o,g-h,A-m,b-M).normalize(),s[1].setComponents(l+o,g+h,A+m,b+M).normalize(),s[2].setComponents(l+a,g+p,A+w,b+C).normalize(),s[3].setComponents(l-a,g-p,A-w,b-C).normalize(),n)s[4].setComponents(c,u,d,S).normalize(),s[5].setComponents(l-c,g-u,A-d,b-S).normalize();else if(s[4].setComponents(l-c,g-u,A-d,b-S).normalize(),e===Xe)s[5].setComponents(l+c,g+u,A+d,b+S).normalize();else if(e===ji)s[5].setComponents(c,u,d,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),si.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),si.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(si)}intersectsSprite(t){si.center.set(0,0,0);let e=ru.distanceTo(t.center);return si.radius=.7071067811865476+e,si.applyMatrix4(t.matrixWorld),this.intersectsSphere(si)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ks.x=s.normal.x>0?t.max.x:t.min.x,Ks.y=s.normal.y>0?t.max.y:t.min.y,Ks.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ks)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Wc=new oe,vr=class i{constructor(){this.coordinateSystem=Xe,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Wc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ri),n[s].setFromProjectionMatrix(Wc,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ri),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Mr=class extends In{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Gt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},yr=new L,Sr=new L,jc=new oe,Vi=new Di,Js=new kn,ua=new L,Kc=new L,Tr=class extends Ye{constructor(t=new pe,e=new Mr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)yr.fromBufferAttribute(e,s-1),Sr.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=yr.distanceTo(Sr);t.setAttribute("lineDistance",new Ie(n,1))}else Tt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Js.copy(n.boundingSphere),Js.applyMatrix4(s),Js.radius+=r,t.ray.intersectsSphere(Js)===!1)return;jc.copy(s).invert(),Vi.copy(t.ray).applyMatrix4(jc);let a=r/s.getMaxScaleOnAxis(),c=a*a,l=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let g=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let w=g,d=m-1;w<d;w+=l){let A=h.getX(w),M=h.getX(w+1),C=qs(this,t,Vi,c,A,M,w);C&&e.push(C)}if(this.isLineLoop){let w=h.getX(m-1),d=h.getX(g),A=qs(this,t,Vi,c,w,d,m-1);A&&e.push(A)}}else{let g=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let w=g,d=m-1;w<d;w+=l){let A=qs(this,t,Vi,c,w,w+1,w);A&&e.push(A)}if(this.isLineLoop){let w=qs(this,t,Vi,c,m-1,g,m-1);w&&e.push(w)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function qs(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(yr.fromBufferAttribute(a,s),Sr.fromBufferAttribute(a,r),e.distanceSqToSegment(yr,Sr,ua,Kc)>n)return;ua.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(ua);if(!(l<t.near||l>t.far))return{distance:l,point:Kc.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Jc=new L,qc=new L,ns=class extends Tr{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Jc.fromBufferAttribute(e,s),qc.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Jc.distanceTo(qc);t.setAttribute("lineDistance",new Ie(n,1))}else Tt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var br=class extends In{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Gt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Zc=new oe,ga=new Di,Zs=new kn,$s=new L,xn=class extends Ye{constructor(t=new pe,e=new br){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Zs.copy(n.boundingSphere),Zs.applyMatrix4(s),Zs.radius+=r,t.ray.intersectsSphere(Zs)===!1)return;Zc.copy(s).invert(),ga.copy(t.ray).applyMatrix4(Zc);let a=r/s.getMaxScaleOnAxis(),c=a*a,l=n.index,p=n.attributes.position;if(l!==null){let u=Math.max(0,o.start),g=Math.min(l.count,o.start+o.count);for(let m=u,w=g;m<w;m++){let d=l.getX(m);$s.fromBufferAttribute(p,d),$c($s,d,c,s,t,e,this)}}else{let u=Math.max(0,o.start),g=Math.min(p.count,o.start+o.count);for(let m=u,w=g;m<w;m++)$s.fromBufferAttribute(p,m),$c($s,m,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function $c(i,t,e,n,s,r,o){let a=ga.distanceSqToPoint(i);if(a<e){let c=new L;ga.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var is=class extends Pe{constructor(t=[],e=Fn,n,s,r,o,a,c,l,h){super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var Pn=class extends Pe{constructor(t,e,n=on,s,r,o,a=ae,c=ae,l,h=gn,p=1){if(h!==gn&&h!==vn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:p};super(u,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new bi(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ss=class extends Pn{constructor(t,e=on,n=Fn,s,r,o=ae,a=ae,c,l=gn){let h={width:t,height:t,depth:1},p=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,c,l),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},rs=class extends Pe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Vn=class i extends pe{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],p=[],u=0,g=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Ie(l,3)),this.setAttribute("normal",new Ie(h,3)),this.setAttribute("uv",new Ie(p,2));function m(w,d,A,M,C,S,b,y,f,v,F){let R=S/f,N=b/v,z=S/2,P=b/2,H=y/2,k=f+1,J=v+1,G=0,q=0,V=new L;for(let Z=0;Z<J;Z++){let gt=Z*N-P;for(let mt=0;mt<k;mt++){let Ot=mt*R-z;V[w]=Ot*M,V[d]=gt*C,V[A]=H,l.push(V.x,V.y,V.z),V[w]=0,V[d]=0,V[A]=y>0?1:-1,h.push(V.x,V.y,V.z),p.push(mt/f),p.push(1-Z/v),G+=1}}for(let Z=0;Z<v;Z++)for(let gt=0;gt<f;gt++){let mt=u+gt+k*Z,Ot=u+gt+k*(Z+1),j=u+(gt+1)+k*(Z+1),dt=u+(gt+1)+k*Z;c.push(mt,Ot,dt),c.push(Ot,j,dt),q+=6}a.addGroup(g,q,F),g+=q,u+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var os=class i extends pe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,p=t/a,u=e/c,g=[],m=[],w=[],d=[];for(let A=0;A<h;A++){let M=A*u-o;for(let C=0;C<l;C++){let S=C*p-r;m.push(S,-M,0),w.push(0,0,1),d.push(C/a),d.push(1-A/c)}}for(let A=0;A<c;A++)for(let M=0;M<a;M++){let C=M+l*A,S=M+l*(A+1),b=M+1+l*(A+1),y=M+1+l*A;g.push(C,S,y),g.push(S,b,y)}this.setIndex(g),this.setAttribute("position",new Ie(m,3)),this.setAttribute("normal",new Ie(w,3)),this.setAttribute("uv",new Ie(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};function hi(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(tl(s))s.isRenderTargetTexture?(Tt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(tl(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function be(i){let t={};for(let e=0;e<i.length;e++){let n=hi(i[e]);for(let s in n)t[s]=n[s]}return t}function tl(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function ou(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function ja(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Vt.workingColorSpace}var kl={clone:hi,merge:be},au=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ge=class extends In{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=au,this.fragmentShader=cu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=hi(t.uniforms),this.uniformsGroups=ou(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Gt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ht().fromArray(s.value);break;case"v3":this.uniforms[n].value=new L().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ee().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Pt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new oe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Cr=class extends ge{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Rr=class extends In{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Rl,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Dr=class extends In{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ei(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function tr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Xn=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ir=class extends Xn{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:da,endingEnd:da}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Aa:r=t,a=2*e-n;break;case pa:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Aa:o=t,c=2*n-e;break;case pa:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,p=this._offsetNext,u=this._weightPrev,g=this._weightNext,m=(n-e)/(s-e),w=m*m,d=w*m,A=-u*d+2*u*w-u*m,M=(1+u)*d+(-1.5-2*u)*w+(-.5+u)*m+1,C=(-1-g)*d+(1.5+g)*w+.5*m,S=g*d-g*w;for(let b=0;b!==a;++b)r[b]=A*o[h+b]+M*o[l+b]+C*o[c+b]+S*o[p+b];return r}},Pr=class extends Xn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),p=1-h;for(let u=0;u!==a;++u)r[u]=o[l+u]*p+o[c+u]*h;return r}},Fr=class extends Xn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},_r=class extends Xn{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this.inTangents,p=this.outTangents;if(!h||!p){let m=(n-e)/(s-e),w=1-m;for(let d=0;d!==a;++d)r[d]=o[l+d]*w+o[c+d]*m;return r}let u=a*2,g=t-1;for(let m=0;m!==a;++m){let w=o[l+m],d=o[c+m],A=g*u+m*2,M=p[A],C=p[A+1],S=t*u+m*2,b=h[S],y=h[S+1],f=hu(n,e,M,b,s);r[m]=Vl(f,w,C,y,d)}return r}};function Vl(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function lu(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function hu(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=Vl(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let c=lu(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var Le=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ei(e,this.TimeBufferType),this.values=Ei(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ei(t.times,Array),values:Ei(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),tr(t.settings)&&(n.settings={inTangents:Ei(t.settings.inTangents,Array),outTangents:Ei(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Fr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Pr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ir(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new _r(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Xi:e=this.InterpolantFactoryMethodDiscrete;break;case pr:e=this.InterpolantFactoryMethodLinear;break;case sr:e=this.InterpolantFactoryMethodSmooth;break;case fa:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Tt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Xi;case this.InterpolantFactoryMethodLinear:return pr;case this.InterpolantFactoryMethodSmooth:return sr;case this.InterpolantFactoryMethodBezier:return fa}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;tr(this.settings)&&(el(this.settings.inTangents,t),el(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;tr(this.settings)&&(nl(this.settings.inTangents,t),nl(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Dt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Dt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){Dt("KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){Dt("KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&Qh(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){Dt("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===sr,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let p=a*n,u=p-n,g=p+n;for(let m=0;m!==n;++m){let w=e[p+m];if(w!==e[u+m]||w!==e[g+m]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let p=a*n,u=o*n;for(let g=0;g!==n;++g)e[u+g]=e[p+g]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,tr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function el(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function nl(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Le.prototype.ValueTypeName="";Le.prototype.TimeBufferType=Float32Array;Le.prototype.ValueBufferType=Float32Array;Le.prototype.DefaultInterpolation=pr;var Yn=class extends Le{constructor(t,e,n){super(t,e,n)}};Yn.prototype.ValueTypeName="bool";Yn.prototype.ValueBufferType=Array;Yn.prototype.DefaultInterpolation=Xi;Yn.prototype.InterpolantFactoryMethodLinear=void 0;Yn.prototype.InterpolantFactoryMethodSmooth=void 0;var Ur=class extends Le{constructor(t,e,n,s){super(t,e,n,s)}};Ur.prototype.ValueTypeName="color";var Nr=class extends Le{constructor(t,e,n,s){super(t,e,n,s)}};Nr.prototype.ValueTypeName="number";var Qr=class extends Xn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)Bn.slerpFlat(r,0,o,l-a,o,l,c);return r}},as=class extends Le{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Qr(this.times,this.values,this.getValueSize(),t)}};as.prototype.ValueTypeName="quaternion";as.prototype.InterpolantFactoryMethodSmooth=void 0;var Wn=class extends Le{constructor(t,e,n){super(t,e,n)}};Wn.prototype.ValueTypeName="string";Wn.prototype.ValueBufferType=Array;Wn.prototype.DefaultInterpolation=Xi;Wn.prototype.InterpolantFactoryMethodLinear=void 0;Wn.prototype.InterpolantFactoryMethodSmooth=void 0;var Lr=class extends Le{constructor(t,e,n,s){super(t,e,n,s)}};Lr.prototype.ValueTypeName="vector";var Hr=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,p){return l.push(h,p),this},this.removeHandler=function(h){let p=l.indexOf(h);return p!==-1&&l.splice(p,2),this},this.getHandler=function(h){for(let p=0,u=l.length;p<u;p+=2){let g=l[p],m=l[p+1];if(g.global&&(g.lastIndex=0),g.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Xl=new Hr,Or=class{constructor(t){this.manager=t!==void 0?t:Xl,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Or.DEFAULT_MATERIAL_NAME="__DEFAULT";var er=new L,nr=new Bn,fn=new L,cs=class extends Ye{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new oe,this.projectionMatrix=new oe,this.projectionMatrixInverse=new oe,this.coordinateSystem=Xe,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(er,nr,fn),fn.x===1&&fn.y===1&&fn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(er,nr,fn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(er,nr,fn),fn.x===1&&fn.y===1&&fn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(er,nr,fn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},On=new L,il=new Ht,sl=new Ht,Te=class extends cs{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=gr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(zo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return gr*2*Math.atan(Math.tan(zo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){On.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(On.x,On.y).multiplyScalar(-t/On.z),On.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(On.x,On.y).multiplyScalar(-t/On.z)}getViewSize(t,e){return this.getViewBounds(t,il,sl),e.subVectors(sl,il)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(zo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Gr=class extends cs{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var ls=class extends pe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var vi=-90,Mi=1,Ii=class extends Ye{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Te(vi,Mi,t,e);s.layers=this.layers,this.add(s);let r=new Te(vi,Mi,t,e);r.layers=this.layers,this.add(r);let o=new Te(vi,Mi,t,e);o.layers=this.layers,this.add(o);let a=new Te(vi,Mi,t,e);a.layers=this.layers,this.add(a);let c=new Te(vi,Mi,t,e);c.layers=this.layers,this.add(c);let l=new Te(vi,Mi,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Xe)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ji)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,p=t.getRenderTarget(),u=t.getActiveCubeFace(),g=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let w=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let d=!1;t.isWebGLRenderer===!0?d=t.state.buffers.depth.getReversed():d=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=w,t.setRenderTarget(n,5,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(p,u,g),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},zr=class extends Te{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Ka="\\[\\]\\.:\\/",uu=new RegExp("["+Ka+"]","g"),Ja="[^"+Ka+"]",fu="[^"+Ka.replace("\\.","")+"]",du=/((?:WC+[\/:])*)/.source.replace("WC",Ja),Au=/(WCOD+)?/.source.replace("WCOD",fu),pu=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ja),gu=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ja),mu=new RegExp("^"+du+Au+pu+gu+"$"),Bu=["material","materials","bones","map"],ir=["__proto__","constructor","prototype"],ma=class{constructor(t,e,n){let s=n||te.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},te=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(uu,"")}static parseTrackName(t){let e=mu.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Bu.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Tt("PropertyBinding: No target node found for track: "+this.path+".");return}if(ir.includes(n)||ir.includes(e.objectIndex)||ir.includes(s)||ir.includes(r)){Dt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Dt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Dt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Dt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Dt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Dt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Dt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Dt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;Dt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Dt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Dt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){Dt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};te.Composite=ma;te.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};te.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};te.prototype.GetterByBindingType=[te.prototype._getValue_direct,te.prototype._getValue_array,te.prototype._getValue_arrayElement,te.prototype._getValue_toArray];te.prototype.SetterByBindingTypeAndVersioning=[[te.prototype._setValue_direct,te.prototype._setValue_direct_setNeedsUpdate,te.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[te.prototype._setValue_array,te.prototype._setValue_array_setNeedsUpdate,te.prototype._setValue_array_setMatrixWorldNeedsUpdate],[te.prototype._setValue_arrayElement,te.prototype._setValue_arrayElement_setNeedsUpdate,te.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[te.prototype._setValue_fromArray,te.prototype._setValue_fromArray_setNeedsUpdate,te.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ag=new Float32Array(1);var Ba=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function qa(i,t,e,n){let s=xu(n);switch(e){case La:return i*t;case Oa:return i*t/s.components*s.byteLength;case Wr:return i*t/s.components*s.byteLength;case Jn:return i*t*2/s.components*s.byteLength;case jr:return i*t*2/s.components*s.byteLength;case Ha:return i*t*3/s.components*s.byteLength;case cn:return i*t*4/s.components*s.byteLength;case Kr:return i*t*4/s.components*s.byteLength;case ds:case As:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ps:case gs:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case qr:case $r:return Math.max(i,16)*Math.max(t,8)/4;case Jr:case Zr:return Math.max(i,8)*Math.max(t,8)/2;case to:case eo:case io:case so:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case no:case ms:case ro:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case oo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ao:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case co:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case lo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ho:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case uo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case fo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ao:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case po:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case go:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case mo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Bo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case xo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case wo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Eo:case vo:case Mo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case yo:case So:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Bs:case To:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function xu(i){switch(i){case He:case _a:return{byteLength:1,components:1};case _i:case Ua:case an:return{byteLength:2,components:1};case Xr:case Yr:return{byteLength:2,components:4};case on:case Vr:case je:return{byteLength:4,components:1};case Na:case Qa:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Tt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function dh(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Eu(i){let t=new WeakMap;function e(c,l){let h=c.array,p=c.usage,u=h.byteLength,g=i.createBuffer();i.bindBuffer(l,g),i.bufferData(l,h,p),c.onUploadCallback();let m;if(h instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=i.HALF_FLOAT;else if(h instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=i.SHORT;else if(h instanceof Uint32Array)m=i.UNSIGNED_INT;else if(h instanceof Int32Array)m=i.INT;else if(h instanceof Int8Array)m=i.BYTE;else if(h instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:g,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:u}}function n(c,l,h){let p=l.array,u=l.updateRanges;if(i.bindBuffer(h,c),u.length===0)i.bufferSubData(h,0,p);else{u.sort(s);let g=0;for(let m=1;m<u.length;m++){let w=u[g],d=u[m];d.start<=w.start+w.count+1?w.count=Math.max(w.count,d.start+d.count-w.start):(++g,u[g]=d)}u.length=g+1;for(let m=0,w=u.length;m<w;m++){let d=u[m];i.bufferSubData(h,d.start*p.BYTES_PER_ELEMENT,p,d.start,d.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=t.get(c);l&&(i.deleteBuffer(l.buffer),t.delete(c))}function a(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let p=t.get(c);(!p||p.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=t.get(c);if(h===void 0)t.set(c,e(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,c,l),h.version=c.version}}return{get:r,remove:o,update:a}}var vu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Mu=`#ifdef USE_ALPHAHASH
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
#endif`,yu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Su=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Tu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,bu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Cu=`#ifdef USE_AOMAP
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
#endif`,Ru=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Du=`#ifdef USE_BATCHING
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
#endif`,Iu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Pu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Fu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_u=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Uu=`#ifdef USE_IRIDESCENCE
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
#endif`,Nu=`#ifdef USE_BUMPMAP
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
#endif`,Qu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Lu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ou=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Gu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,zu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ku=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Vu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Xu=`#define PI 3.141592653589793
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
} // validated`,Yu=`vec3 transformedNormal = objectNormal;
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
#endif`,Wu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ju=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ku=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ju=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,qu="gl_FragColor = linearToOutputTexel( gl_FragColor );",Zu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$u=`#ifdef USE_ENVMAP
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
#endif`,tf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ef=`#ifdef USE_ENVMAP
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
#endif`,nf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,sf=`#ifdef USE_ENVMAP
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
#endif`,rf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,of=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,af=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,lf=`#ifdef USE_GRADIENTMAP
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
}`,hf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,uf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ff=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,df=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Af=`#ifdef USE_ANISOTROPY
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
#endif`,pf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,gf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,mf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Bf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,xf=`PhysicalMaterial material;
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
#endif`,wf=`uniform sampler2D dfgLUT;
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
}`,Ef=`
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
#endif`,vf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Mf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,yf=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Sf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Tf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Rf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Df=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,If=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Pf=`#if defined( USE_POINTS_UV )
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
#endif`,Ff=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_f=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Uf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Nf=`#if defined( USE_MORPHCOLORS )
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
#endif`,Qf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lf=`#ifdef USE_MORPHTARGETS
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
#endif`,Hf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Of=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Gf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,zf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Xf=`#ifdef USE_NORMALMAP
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
#endif`,Yf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Wf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,jf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Kf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Jf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,qf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Zf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$f=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,td=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ed=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,nd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,id=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,sd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,od=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ad=`float getShadowMask() {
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
}`,cd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ld=`#ifdef USE_SKINNING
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
#endif`,hd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ud=`#ifdef USE_SKINNING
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
#endif`,fd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,dd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ad=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,pd=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,gd=`#ifdef USE_TRANSMISSION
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
#endif`,md=`#ifdef USE_TRANSMISSION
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
#endif`,Bd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ed=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,vd=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Md=`uniform sampler2D t2D;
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
}`,yd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sd=`uniform float backgroundBlurriness;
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
}`,Td=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bd=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cd=`#include <common>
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
}`,Rd=`#if DEPTH_PACKING == 3200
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
}`,Dd=`#define DISTANCE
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
}`,Id=`#define DISTANCE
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
}`,Pd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Fd=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_d=`uniform float scale;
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
}`,Ud=`uniform vec3 diffuse;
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
}`,Nd=`#include <common>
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
}`,Qd=`uniform vec3 diffuse;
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
}`,Ld=`#define LAMBERT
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
}`,Hd=`#define LAMBERT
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
}`,Od=`#define MATCAP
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
}`,Gd=`#define MATCAP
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
}`,zd=`#define NORMAL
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
}`,kd=`#define NORMAL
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
}`,Vd=`#define PHONG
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
}`,Xd=`#define PHONG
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
}`,Yd=`#define STANDARD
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
}`,Wd=`#define STANDARD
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
}`,jd=`#define TOON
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
}`,Kd=`#define TOON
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
}`,Jd=`uniform float size;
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
}`,qd=`uniform vec3 diffuse;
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
}`,Zd=`#include <common>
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
}`,$d=`uniform vec3 color;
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
}`,tA=`uniform float rotation;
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
}`,eA=`uniform vec3 diffuse;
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
}`,Qt={alphahash_fragment:vu,alphahash_pars_fragment:Mu,alphamap_fragment:yu,alphamap_pars_fragment:Su,alphatest_fragment:Tu,alphatest_pars_fragment:bu,aomap_fragment:Cu,aomap_pars_fragment:Ru,batching_pars_vertex:Du,batching_vertex:Iu,begin_vertex:Pu,beginnormal_vertex:Fu,bsdfs:_u,iridescence_fragment:Uu,bumpmap_pars_fragment:Nu,clipping_planes_fragment:Qu,clipping_planes_pars_fragment:Lu,clipping_planes_pars_vertex:Hu,clipping_planes_vertex:Ou,color_fragment:Gu,color_pars_fragment:zu,color_pars_vertex:ku,color_vertex:Vu,common:Xu,defaultnormal_vertex:Yu,displacementmap_pars_vertex:Wu,displacementmap_vertex:ju,emissivemap_fragment:Ku,emissivemap_pars_fragment:Ju,colorspace_fragment:qu,colorspace_pars_fragment:Zu,envmap_fragment:$u,envmap_common_pars_fragment:tf,envmap_pars_fragment:ef,envmap_pars_vertex:nf,envmap_physical_pars_fragment:Af,envmap_vertex:sf,fog_vertex:rf,fog_pars_vertex:of,fog_fragment:af,fog_pars_fragment:cf,gradientmap_pars_fragment:lf,lightmap_pars_fragment:hf,lights_lambert_fragment:uf,lights_lambert_pars_fragment:ff,lights_pars_begin:df,lights_toon_fragment:pf,lights_toon_pars_fragment:gf,lights_phong_fragment:mf,lights_phong_pars_fragment:Bf,lights_physical_fragment:xf,lights_physical_pars_fragment:wf,lights_fragment_begin:Ef,lights_fragment_maps:vf,lights_fragment_end:Mf,lightprobes_pars_fragment:yf,logdepthbuf_fragment:Sf,logdepthbuf_pars_fragment:Tf,logdepthbuf_pars_vertex:bf,logdepthbuf_vertex:Cf,map_fragment:Rf,map_pars_fragment:Df,map_particle_fragment:If,map_particle_pars_fragment:Pf,metalnessmap_fragment:Ff,metalnessmap_pars_fragment:_f,morphinstance_vertex:Uf,morphcolor_vertex:Nf,morphnormal_vertex:Qf,morphtarget_pars_vertex:Lf,morphtarget_vertex:Hf,normal_fragment_begin:Of,normal_fragment_maps:Gf,normal_pars_fragment:zf,normal_pars_vertex:kf,normal_vertex:Vf,normalmap_pars_fragment:Xf,clearcoat_normal_fragment_begin:Yf,clearcoat_normal_fragment_maps:Wf,clearcoat_pars_fragment:jf,iridescence_pars_fragment:Kf,opaque_fragment:Jf,packing:qf,premultiplied_alpha_fragment:Zf,project_vertex:$f,dithering_fragment:td,dithering_pars_fragment:ed,roughnessmap_fragment:nd,roughnessmap_pars_fragment:id,shadowmap_pars_fragment:sd,shadowmap_pars_vertex:rd,shadowmap_vertex:od,shadowmask_pars_fragment:ad,skinbase_vertex:cd,skinning_pars_vertex:ld,skinning_vertex:hd,skinnormal_vertex:ud,specularmap_fragment:fd,specularmap_pars_fragment:dd,tonemapping_fragment:Ad,tonemapping_pars_fragment:pd,transmission_fragment:gd,transmission_pars_fragment:md,uv_pars_fragment:Bd,uv_pars_vertex:xd,uv_vertex:wd,worldpos_vertex:Ed,background_vert:vd,background_frag:Md,backgroundCube_vert:yd,backgroundCube_frag:Sd,cube_vert:Td,cube_frag:bd,depth_vert:Cd,depth_frag:Rd,distance_vert:Dd,distance_frag:Id,equirect_vert:Pd,equirect_frag:Fd,linedashed_vert:_d,linedashed_frag:Ud,meshbasic_vert:Nd,meshbasic_frag:Qd,meshlambert_vert:Ld,meshlambert_frag:Hd,meshmatcap_vert:Od,meshmatcap_frag:Gd,meshnormal_vert:zd,meshnormal_frag:kd,meshphong_vert:Vd,meshphong_frag:Xd,meshphysical_vert:Yd,meshphysical_frag:Wd,meshtoon_vert:jd,meshtoon_frag:Kd,points_vert:Jd,points_frag:qd,shadow_vert:Zd,shadow_frag:$d,sprite_vert:tA,sprite_frag:eA},vs=class extends Qe{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new is(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Vn(5,5,5),r=new ge({name:"CubemapFromEquirect",uniforms:hi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:De,blending:oi});r.uniforms.tEquirect.value=e;let o=new We(s,r),a=e.minFilter;return e.minFilter===ci&&(e.minFilter=Re),new Ii(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Do=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Ii(1,10,null),this._boxMesh=new We(new Vn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Fn||t.mapping===Kn?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wl(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Yl(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wl(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Yl(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Io(i,t,e){return new vs(i,{minFilter:ci,generateMipmaps:t,type:an,colorSpace:Yi,depthBuffer:e})}function Ni(i,t,e){return new ge({name:i,uniforms:t,vertexShader:Qt.cube_vert,fragmentShader:e,side:De,blending:oi,depthTest:!1,depthWrite:!1})}function Yl(i){return Ni(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Wl(i){return Ni(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var nA=256,jl=256,iA=512,tc=class{constructor(t){this._cubeMapGenerator=new Do(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(bo(6/r),16),nA),a=Math.min(2*o,jl),c=2/a,l=2/o,h=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Io(o,!1,!1),n.texture.minFilter=Re);let p=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=sA());let u=this._blurMaterial.uniforms;return u.envMap.value=p.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(p.width/a),u.sourceSize.value=a,u.radius.value=o>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Fn||t.mapping===Kn?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(bo(s),jl),iA);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Io(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function sA(){return Ni("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var ft={common:{diffuse:{value:new Gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Pt},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Pt}},envmap:{envMap:{value:null},envMapRotation:{value:new Pt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Pt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Pt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Pt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Pt},normalScale:{value:new Ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Pt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Pt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Pt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Pt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Gt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0},uvTransform:{value:new Pt}},sprite:{diffuse:{value:new Gt(16777215)},opacity:{value:1},center:{value:new Ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Pt},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0}}},yn={basic:{uniforms:be([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:be([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new Gt(0)},envMapIntensity:{value:1}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:be([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new Gt(0)},specular:{value:new Gt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:be([ft.common,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.roughnessmap,ft.metalnessmap,ft.fog,ft.lights,{emissive:{value:new Gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:be([ft.common,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.gradientmap,ft.fog,ft.lights,{emissive:{value:new Gt(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:be([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:be([ft.points,ft.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:be([ft.common,ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:be([ft.common,ft.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:be([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:be([ft.sprite,ft.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Pt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Pt}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distance:{uniforms:be([ft.common,ft.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distance_vert,fragmentShader:Qt.distance_frag},shadow:{uniforms:be([ft.lights,ft.fog,{color:{value:new Gt(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};yn.physical={uniforms:be([yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Pt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Pt},clearcoatNormalScale:{value:new Ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Pt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Pt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Pt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Pt},sheen:{value:0},sheenColor:{value:new Gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Pt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Pt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Pt},transmissionSamplerSize:{value:new Ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Pt},attenuationDistance:{value:0},attenuationColor:{value:new Gt(0)},specularColor:{value:new Gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Pt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Pt},anisotropyVector:{value:new Ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Pt}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};var Co={r:0,b:0,g:0},rA=new oe,Ah=new Pt;Ah.set(-1,0,0,0,1,0,0,0,1);function oA(i,t,e,n,s,r){let o=new Gt(0),a=s===!0?0:1,c,l,h=null,p=0,u=null,g=new WeakMap,m=null;function w(b){let y=b.isScene===!0?b.background:null;if(y&&y.isTexture){let f=y.mapping;(f===Fn||f===Kn||f===us||f===fs)&&b.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=d(b):y=t.get(y)}return y}function d(b){let y=b.background,f=g.get(b);f===void 0&&(f={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){f.texture.removeEventListener("dispose",f.onTextureDispose),f.texture=null,f.renderTarget.dispose(),f.renderTarget=null}},g.set(b,f));let v=b.backgroundBlurriness;if(f.texture!==y||f.version!==y.pmremVersion||f.blurriness!==v){let F=y.image;if(!(F&&(y.isCubeTexture===!0?F.length===6&&F.includes(void 0)===!1:F.height>0)))return null;m===null&&(m=new tc(i)),f.renderTarget=m.fromTexture(y,v,f.renderTarget),f.texture!==y&&(f.texture!==null&&f.texture.removeEventListener("dispose",f.onTextureDispose),y.addEventListener("dispose",f.onTextureDispose),f.texture=y),f.version=y.pmremVersion,f.blurriness=v}return f.renderTarget.texture}function A(b){let y=!1,f=w(b);f===null?C(o,a):f&&f.isColor&&(C(f,1),y=!0);let v=i.xr.getEnvironmentBlendMode();v==="additive"?e.buffers.color.setClear(0,0,0,1,r):v==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(b,y){let f=w(y);f&&f.isCubeTexture?(l===void 0&&(l=new We(new Vn(1,1,1),new ge({name:"BackgroundCubeMaterial",uniforms:hi(yn.backgroundCube.uniforms),vertexShader:yn.backgroundCube.vertexShader,fragmentShader:yn.backgroundCube.fragmentShader,side:De,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(v,F,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=f,l.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(rA.makeRotationFromEuler(y.backgroundRotation)).transpose(),f.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Ah),l.material.toneMapped=Vt.getTransfer(f.colorSpace)!==jt,(h!==f||p!==f.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=f,p=f.version,u=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null)):f&&f.isTexture&&(c===void 0&&(c=new We(new os(2,2),new ge({name:"BackgroundMaterial",uniforms:hi(yn.background.uniforms),vertexShader:yn.background.vertexShader,fragmentShader:yn.background.fragmentShader,side:jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=f,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=Vt.getTransfer(f.colorSpace)!==jt,f.matrixAutoUpdate===!0&&f.updateMatrix(),c.material.uniforms.uvTransform.value.copy(f.matrix),(h!==f||p!==f.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=f,p=f.version,u=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function C(b,y){b.getRGB(Co,ja(i)),e.buffers.color.setClear(Co.r,Co.g,Co.b,y,r)}function S(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),g=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return o},setClearColor:function(b,y=1){o.set(b),a=y,C(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(b){a=b,C(o,a)},render:A,addToRenderList:M,dispose:S}}function aA(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(N,z,P,H,k){let J=!1,G=p(N,H,P,z);r!==G&&(r=G,l(r.object)),J=g(N,H,P,k),J&&m(N,H,P,k),k!==null&&t.update(k,i.ELEMENT_ARRAY_BUFFER),(J||o)&&(o=!1,S(N,z,P,H),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function c(){return i.createVertexArray()}function l(N){return i.bindVertexArray(N)}function h(N){return i.deleteVertexArray(N)}function p(N,z,P,H){let k=H.wireframe===!0,J=n[z.id];J===void 0&&(J={},n[z.id]=J);let G=N.isInstancedMesh===!0?N.id:0,q=J[G];q===void 0&&(q={},J[G]=q);let V=q[P.id];V===void 0&&(V={},q[P.id]=V);let Z=V[k];return Z===void 0&&(Z=u(c()),V[k]=Z),Z}function u(N){let z=[],P=[],H=[];for(let k=0;k<e;k++)z[k]=0,P[k]=0,H[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:P,attributeDivisors:H,object:N,attributes:{},index:null}}function g(N,z,P,H){let k=r.attributes,J=z.attributes,G=0,q=P.getAttributes();for(let V in q)if(q[V].location>=0){let gt=k[V],mt=J[V];if(mt===void 0&&(V==="instanceMatrix"&&N.instanceMatrix&&(mt=N.instanceMatrix),V==="instanceColor"&&N.instanceColor&&(mt=N.instanceColor)),gt===void 0||gt.attribute!==mt||mt&&gt.data!==mt.data)return!0;G++}return r.attributesNum!==G||r.index!==H}function m(N,z,P,H){let k={},J=z.attributes,G=0,q=P.getAttributes();for(let V in q)if(q[V].location>=0){let gt=J[V];gt===void 0&&(V==="instanceMatrix"&&N.instanceMatrix&&(gt=N.instanceMatrix),V==="instanceColor"&&N.instanceColor&&(gt=N.instanceColor));let mt={};mt.attribute=gt,gt&&gt.data&&(mt.data=gt.data),k[V]=mt,G++}r.attributes=k,r.attributesNum=G,r.index=H}function w(){let N=r.newAttributes;for(let z=0,P=N.length;z<P;z++)N[z]=0}function d(N){A(N,0)}function A(N,z){let P=r.newAttributes,H=r.enabledAttributes,k=r.attributeDivisors;P[N]=1,H[N]===0&&(i.enableVertexAttribArray(N),H[N]=1),k[N]!==z&&(i.vertexAttribDivisor(N,z),k[N]=z)}function M(){let N=r.newAttributes,z=r.enabledAttributes;for(let P=0,H=z.length;P<H;P++)z[P]!==N[P]&&(i.disableVertexAttribArray(P),z[P]=0)}function C(N,z,P,H,k,J,G){G===!0?i.vertexAttribIPointer(N,z,P,k,J):i.vertexAttribPointer(N,z,P,H,k,J)}function S(N,z,P,H){w();let k=H.attributes,J=P.getAttributes(),G=z.defaultAttributeValues;for(let q in J){let V=J[q];if(V.location>=0){let Z=k[q];if(Z===void 0&&(q==="instanceMatrix"&&N.instanceMatrix&&(Z=N.instanceMatrix),q==="instanceColor"&&N.instanceColor&&(Z=N.instanceColor)),Z!==void 0){let gt=Z.normalized,mt=Z.itemSize,Ot=t.get(Z);if(Ot===void 0)continue;let j=Ot.buffer,dt=Ot.type,xt=Ot.bytesPerElement,St=dt===i.INT||dt===i.UNSIGNED_INT||Z.gpuType===Vr;if(Z.isInterleavedBufferAttribute){let At=Z.data,_t=At.isInterleavedBuffer===!0?At.stride:At.itemSize,he=Z.offset;if(At.isInstancedInterleavedBuffer||At.isInstancedBufferAttribute){for(let bt=0;bt<V.locationSize;bt++)A(V.location+bt,At.meshPerAttribute);N.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=At.meshPerAttribute*At.count)}else for(let bt=0;bt<V.locationSize;bt++)d(V.location+bt);i.bindBuffer(i.ARRAY_BUFFER,j);for(let bt=0;bt<V.locationSize;bt++)C(V.location+bt,mt/V.locationSize,dt,gt,_t*xt,(he+mt/V.locationSize*bt)*xt,St)}else{if(Z.isInstancedBufferAttribute){for(let At=0;At<V.locationSize;At++)A(V.location+At,Z.meshPerAttribute);N.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let At=0;At<V.locationSize;At++)d(V.location+At);i.bindBuffer(i.ARRAY_BUFFER,j);for(let At=0;At<V.locationSize;At++)C(V.location+At,mt/V.locationSize,dt,gt,mt*xt,mt/V.locationSize*At*xt,St)}}else if(G!==void 0){let gt=G[q];if(gt!==void 0)switch(gt.length){case 2:i.vertexAttrib2fv(V.location,gt);break;case 3:i.vertexAttrib3fv(V.location,gt);break;case 4:i.vertexAttrib4fv(V.location,gt);break;default:i.vertexAttrib1fv(V.location,gt)}}}}M()}function b(){F();for(let N in n){let z=n[N];for(let P in z){let H=z[P];for(let k in H){let J=H[k];for(let G in J)h(J[G].object),delete J[G];delete H[k]}}delete n[N]}}function y(N){if(n[N.id]===void 0)return;let z=n[N.id];for(let P in z){let H=z[P];for(let k in H){let J=H[k];for(let G in J)h(J[G].object),delete J[G];delete H[k]}}delete n[N.id]}function f(N){for(let z in n){let P=n[z];for(let H in P){let k=P[H];if(k[N.id]===void 0)continue;let J=k[N.id];for(let G in J)h(J[G].object),delete J[G];delete k[N.id]}}}function v(N){for(let z in n){let P=n[z],H=N.isInstancedMesh===!0?N.id:0,k=P[H];if(k!==void 0){for(let J in k){let G=k[J];for(let q in G)h(G[q].object),delete G[q];delete k[J]}delete P[H],Object.keys(P).length===0&&delete n[z]}}}function F(){R(),o=!0,r!==s&&(r=s,l(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:F,resetDefaultState:R,dispose:b,releaseStatesOfGeometry:y,releaseStatesOfObject:v,releaseStatesOfProgram:f,initAttributes:w,enableAttribute:d,disableUnusedAttributes:M}}function cA(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function o(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),e.update(l,n,h))}function a(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let u=0;for(let g=0;g<h;g++)u+=l[g];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function lA(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let f=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(f.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(f){return!(f!==cn&&n.convert(f)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(f){let v=f===an&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(f!==He&&f!==je&&!v&&n.convert(f)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(f){if(f==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";f="mediump"}return f==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(Tt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&p===!1;e.reversedDepthBuffer===!0&&p===!1&&Tt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&p===!0&&Tt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),A=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),C=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),y=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:p,maxTextures:g,maxVertexTextures:m,maxTextureSize:w,maxCubemapSize:d,maxAttributes:A,maxVertexUniforms:M,maxVaryings:C,maxFragmentUniforms:S,maxSamples:b,samples:y}}function hA(i){let t=this,e=null,n=0,s=!1,r=!1,o=new sn,a=new Pt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(p,u){let g=p.length!==0||u||n!==0||s;return s=u,n=p.length,g},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,u){e=h(p,u,0)},this.setState=function(p,u,g){let m=p.clippingPlanes,w=p.clipIntersection,d=p.clipShadows,A=i.get(p);if(!s||m===null||m.length===0||r&&!d)r?h(null):l();else{let M=r?0:n,C=M*4,S=A.clippingState||null;c.value=S,S=h(m,u,C,g);for(let b=0;b!==C;++b)S[b]=e[b];A.clippingState=S,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(p,u,g,m){let w=p!==null?p.length:0,d=null;if(w!==0){if(d=c.value,m!==!0||d===null){let A=g+w*4,M=u.matrixWorldInverse;a.getNormalMatrix(M),(d===null||d.length<A)&&(d=new Float32Array(A));for(let C=0,S=g;C!==w;++C,S+=4)o.copy(p[C]).applyMatrix4(M,a),o.normal.toArray(d,S),d[S+3]=o.constant}c.value=d,c.needsUpdate=!0}return t.numPlanes=w,t.numIntersection=0,d}}var Kl=256,uA=3,fA=20,ph=256,gh=16,dA=3,AA=new L,pA=new Gt,Po=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Do(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=AA}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let p=c.autoClear,u=c.autoClearColor,g=c.autoClearDepth,m=c.autoClearStencil,w=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,w===null&&(t.background=c.getClearColor(pA));let d=new Ii(n,s,h);return d.position.copy(a),d.update(c,t),c.autoClear=p,c.autoClearColor=u,c.autoClearDepth=g,c.autoClearStencil=m,t.background=w,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Kl,bo(t))}_fromTexture(t,e){t.mapping===Fn||t.mapping===Kn?this._setSize(t.image.length===0?Kl:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Io(t,!1,!1),n=Math.log2(t)-uA;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Io(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=gA(),this._integrationMaterial=mA());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/gh);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-dA)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let c=a>0?Math.log2(e)+.5*Math.log2(6/(ph*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=BA());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function gA(){return Ni("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ph}u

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
	`)}function mA(){return Ni("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:gh}},`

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
	`)}function BA(){return Ni("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${fA}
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
	`)}function xA(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,g=!1){return u==null?null:g?o(u):r(u)}function r(u){if(u&&u.isTexture){let g=u.mapping;if(g===us||g===fs)if(t.has(u)){let m=t.get(u).texture;return a(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let w=new vs(m.height);return w.fromEquirectangularTexture(i,u),t.set(u,w),u.addEventListener("dispose",l),a(w.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let g=u.mapping,m=g===us||g===fs,w=g===Fn||g===Kn;if(m||w){let d=e.get(u),A=d!==void 0?d.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==A)return n===null&&(n=new Po(i)),d=m?n.fromEquirectangular(u,d):n.fromCubemap(u,d),d.texture.pmremVersion=u.pmremVersion,e.set(u,d),d.texture;if(d!==void 0)return d.texture;{let M=u.image;return m&&M&&M.height>0||w&&M&&c(M)?(n===null&&(n=new Po(i)),d=m?n.fromEquirectangular(u):n.fromCubemap(u),d.texture.pmremVersion=u.pmremVersion,e.set(u,d),u.addEventListener("dispose",h),d.texture):null}}}return u}function a(u,g){return g===us?u.mapping=Fn:g===fs&&(u.mapping=Kn),u}function c(u){let g=0,m=6;for(let w=0;w<m;w++)u[w]!==void 0&&g++;return g===m}function l(u){let g=u.target;g.removeEventListener("dispose",l);let m=t.get(g);m!==void 0&&(t.delete(g),m.dispose())}function h(u){let g=u.target;g.removeEventListener("dispose",h);let m=e.get(g);m!==void 0&&(e.delete(g),m.dispose())}function p(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:p}}function wA(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&An("WebGLRenderer: "+n+" extension not supported."),s}}}function EA(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){c(m.target)}function c(m){m.index!==null&&t.remove(m.index);for(let d in m.attributes)t.remove(m.attributes[d]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let w=r.get(m);w&&(t.remove(w),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function l(m,w){return s[w.id]!==void 0||(w.addEventListener("dispose",a),s[w.id]=new WeakRef(w),o.register(w,w.id,w),e.memory.geometries++),w}function h(m){let w=m.attributes;for(let d in w)t.update(w[d],i.ARRAY_BUFFER)}function p(m){let w=m.index,d=m.attributes.position,A=0;if(d===void 0)return;let M=w!==null?w.count:d.count-1,C=d.count>=65535?ts:$i,S=new C(Math.ceil(M/3)*6,1),b=S.array;if(w!==null){let f=w.array;A=w.version;for(let v=0,F=0;v<M;v+=3){let R=f[v+0],N=f[v+1],z=f[v+2];b[F++]=R,b[F++]=N,b[F++]=N,b[F++]=z,b[F++]=z,b[F++]=R}}else{A=d.version;for(let f=0,v=0;f<M;f+=3){let F=f+0,R=f+1,N=f+2;b[v++]=F,b[v++]=R,b[v++]=R,b[v++]=N,b[v++]=N,b[v++]=F}}S.version=A;let y=r.get(m);y&&t.remove(y),r.set(m,S)}function u(m){let w=r.get(m);if(w){let d=m.index;d!==null&&w.version<d.version&&p(m)}else p(m);return r.get(m)}function g(){for(let m in s){let w=s[m].deref();w!==void 0&&c(w)}}return{get:l,update:h,getWireframeAttribute:u,dispose:g}}function vA(i,t,e){let n;function s(p){n=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function c(p,u){i.drawElements(n,u,r,p*o),e.update(u,n,1)}function l(p,u,g){g!==0&&(i.drawElementsInstanced(n,u,r,p*o,g),e.update(u,n,g))}function h(p,u,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,p,0,g);let w=0;for(let d=0;d<g;d++)w+=u[d];e.update(w,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function MA(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Dt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function yA(i,t,e){let n=new WeakMap,s=new ee;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,p=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==p){let F=function(){f.dispose(),n.delete(a),a.removeEventListener("dispose",F)};u!==void 0&&u.texture.dispose();let g=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,w=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],A=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],C=0;g===!0&&(C=1),m===!0&&(C=2),w===!0&&(C=3);let S=a.attributes.position.count*C,b=1;S>t.maxTextureSize&&(b=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let y=new Float32Array(S*b*4*p),f=new Ji(y,S,b,p);f.type=je,f.needsUpdate=!0;let v=C*4;for(let R=0;R<p;R++){let N=d[R],z=A[R],P=M[R],H=S*b*4*R;for(let k=0;k<N.count;k++){let J=k*v;g===!0&&(s.fromBufferAttribute(N,k),y[H+J+0]=s.x,y[H+J+1]=s.y,y[H+J+2]=s.z,y[H+J+3]=0),m===!0&&(s.fromBufferAttribute(z,k),y[H+J+4]=s.x,y[H+J+5]=s.y,y[H+J+6]=s.z,y[H+J+7]=0),w===!0&&(s.fromBufferAttribute(P,k),y[H+J+8]=s.x,y[H+J+9]=s.y,y[H+J+10]=s.z,y[H+J+11]=P.itemSize===4?s.w:1)}}u={count:p,texture:f,size:new Ht(S,b)},n.set(a,u),a.addEventListener("dispose",F)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let g=0;for(let w=0;w<l.length;w++)g+=l[w];let m=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function SA(i,t,e,n,s){let r=new WeakMap;function o(l){let h=s.render.frame,p=l.geometry,u=t.get(l,p);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let g=l.skeleton;r.get(g)!==h&&(g.update(),r.set(g,h))}return u}function a(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var TA={[Sa]:"LINEAR_TONE_MAPPING",[Ta]:"REINHARD_TONE_MAPPING",[ba]:"CINEON_TONE_MAPPING",[Ca]:"ACES_FILMIC_TONE_MAPPING",[Da]:"AGX_TONE_MAPPING",[Ia]:"NEUTRAL_TONE_MAPPING",[Ra]:"CUSTOM_TONE_MAPPING"};function bA(i,t,e,n,s,r){let o=new Qe(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,h=new pe;h.setAttribute("position",new Ie([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ie([0,2,0,0,2,0],2));let p=new Cr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new We(h,p),g=new Gr(-1,1,1,-1,0,1),m=null,w=null,d=!1,A,M=null,C=[],S=!1,b=performance.now();this.setSize=function(y,f){o.setSize(y,f),a!==null&&a.setSize(y,f),c!==null&&c.setSize(y,f);for(let v=0;v<C.length;v++){let F=C[v];F.setSize&&F.setSize(y,f)}},this.setEffects=function(y){C=y,S=C.length>0&&C[0].isRenderPass===!0;let f=o.width,v=o.height;C.length>0&&a===null&&(a=new Qe(f,v,{type:an,depthBuffer:!1,stencilBuffer:!1}),c=new Qe(f,v,{type:an,depthBuffer:!1,stencilBuffer:!1}));let F=s===!0&&C.some(R=>R.needsDepthTexture===!0);F!==(o.depthTexture!==null)&&(F===!0&&l===null&&(l=new Pn(f,v),r===!0&&(l.format=vn,l.type=li)),o.dispose(),o.depthTexture=F?l:null,o.resolveDepthBuffer=F,o.storeMultisampledDepthBuffer=F);for(let R=0;R<C.length;R++){let N=C[R];N.setSize&&N.setSize(f,v),F&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(l)}},this.begin=function(y,f){if(d||y.toneMapping===En&&C.length===0)return!1;if(M=f,f!==null){let v=f.width,F=f.height;(o.width!==v||o.height!==F)&&this.setSize(v,F)}return S===!1&&y.setRenderTarget(o),A=y.toneMapping,y.toneMapping=En,!0},this.hasRenderPass=function(){return S},this.end=function(y){y.toneMapping=A,d=!0;let f=performance.now(),v=(f-b)/1e3;b=f;let F=o,R=a;for(let N=0;N<C.length;N++){let z=C[N];z.enabled!==!1&&(z.render(y,R,F,v),z.needsSwap!==!1&&(F=R,R=R===a?c:a))}if(m!==y.outputColorSpace||w!==y.toneMapping){m=y.outputColorSpace,w=y.toneMapping,p.defines={},Vt.getTransfer(m)===jt&&(p.defines.SRGB_TRANSFER="");let N=TA[w];N&&(p.defines[N]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=F.texture,y.setRenderTarget(M),y.render(u,g),M=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),h.dispose(),p.dispose()}}var mh=new Pe,Bh=new Pn(1,1),xh=new ss(1),wh=new Ji,Eh=new xr,vh=new is,Jl=[],ql=[],Zl=new Float32Array(16),$l=new Float32Array(9),th=new Float32Array(4);function Qi(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Jl[s];if(r===void 0&&(r=new Float32Array(s),Jl[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function me(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Be(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function _o(i,t){let e=ql[t];e===void 0&&(e=new Int32Array(t),ql[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function CA(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function RA(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(me(e,t))return;i.uniform2fv(this.addr,t),Be(e,t)}}function DA(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(me(e,t))return;i.uniform3fv(this.addr,t),Be(e,t)}}function IA(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(me(e,t))return;i.uniform4fv(this.addr,t),Be(e,t)}}function PA(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(me(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Be(e,t)}else{if(me(e,n))return;th.set(n),i.uniformMatrix2fv(this.addr,!1,th),Be(e,n)}}function FA(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(me(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Be(e,t)}else{if(me(e,n))return;$l.set(n),i.uniformMatrix3fv(this.addr,!1,$l),Be(e,n)}}function _A(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(me(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Be(e,t)}else{if(me(e,n))return;Zl.set(n),i.uniformMatrix4fv(this.addr,!1,Zl),Be(e,n)}}function UA(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function NA(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(me(e,t))return;i.uniform2iv(this.addr,t),Be(e,t)}}function QA(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(me(e,t))return;i.uniform3iv(this.addr,t),Be(e,t)}}function LA(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(me(e,t))return;i.uniform4iv(this.addr,t),Be(e,t)}}function HA(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function OA(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(me(e,t))return;i.uniform2uiv(this.addr,t),Be(e,t)}}function GA(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(me(e,t))return;i.uniform3uiv(this.addr,t),Be(e,t)}}function zA(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(me(e,t))return;i.uniform4uiv(this.addr,t),Be(e,t)}}function Uo(i){return i.version===0&&(i.compareFunction=Va,i.needsUpdate=!0),i}function kA(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Uo(Bh):r=mh,e.setTexture2D(t||r,s)}function VA(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Eh,s)}function XA(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Uo(xh):r=vh,e.setTextureCube(t||r,s)}function YA(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||wh,s)}function WA(i){switch(i){case 5126:return CA;case 35664:return RA;case 35665:return DA;case 35666:return IA;case 35674:return PA;case 35675:return FA;case 35676:return _A;case 5124:case 35670:return UA;case 35667:case 35671:return NA;case 35668:case 35672:return QA;case 35669:case 35673:return LA;case 5125:return HA;case 36294:return OA;case 36295:return GA;case 36296:return zA;case 35678:case 36198:case 36298:case 36306:case 35682:return kA;case 35679:case 36299:case 36307:return VA;case 35680:case 36300:case 36308:case 36293:return XA;case 36289:case 36303:case 36311:case 36292:return YA}}function jA(i,t){i.uniform1fv(this.addr,t)}function KA(i,t){let e=Qi(t,this.size,2);i.uniform2fv(this.addr,e)}function JA(i,t){let e=Qi(t,this.size,3);i.uniform3fv(this.addr,e)}function qA(i,t){let e=Qi(t,this.size,4);i.uniform4fv(this.addr,e)}function ZA(i,t){let e=Qi(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function $A(i,t){let e=Qi(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function tp(i,t){let e=Qi(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function ep(i,t){i.uniform1iv(this.addr,t)}function np(i,t){i.uniform2iv(this.addr,t)}function ip(i,t){i.uniform3iv(this.addr,t)}function sp(i,t){i.uniform4iv(this.addr,t)}function rp(i,t){i.uniform1uiv(this.addr,t)}function op(i,t){i.uniform2uiv(this.addr,t)}function ap(i,t){i.uniform3uiv(this.addr,t)}function cp(i,t){i.uniform4uiv(this.addr,t)}function lp(i,t,e){let n=this.cache,s=t.length,r=_o(e,s);me(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Uo(Bh):o=mh;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function hp(i,t,e){let n=this.cache,s=t.length,r=_o(e,s);me(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Eh,r[o])}function up(i,t,e){let n=this.cache,s=t.length,r=_o(e,s);me(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Uo(xh):o=vh;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function fp(i,t,e){let n=this.cache,s=t.length,r=_o(e,s);me(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||wh,r[o])}function dp(i){switch(i){case 5126:return jA;case 35664:return KA;case 35665:return JA;case 35666:return qA;case 35674:return ZA;case 35675:return $A;case 35676:return tp;case 5124:case 35670:return ep;case 35667:case 35671:return np;case 35668:case 35672:return ip;case 35669:case 35673:return sp;case 5125:return rp;case 36294:return op;case 36295:return ap;case 36296:return cp;case 35678:case 36198:case 36298:case 36306:case 35682:return lp;case 35679:case 36299:case 36307:return hp;case 35680:case 36300:case 36308:case 36293:return up;case 36289:case 36303:case 36311:case 36292:return fp}}var ec=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=WA(e.type)}},nc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=dp(e.type)}},ic=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Za=/(\w+)(\])?(\[|\.)?/g;function eh(i,t){i.seq.push(t),i.map[t.id]=t}function Ap(i,t,e){let n=i.name,s=n.length;for(Za.lastIndex=0;;){let r=Za.exec(n),o=Za.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){eh(e,l===void 0?new ec(a,i,t):new nc(a,i,t));break}else{let p=e.map[a];p===void 0&&(p=new ic(a),eh(e,p)),e=p}}}var Ui=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);Ap(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function nh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var pp=37297,gp=0;function mp(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var ih=new Pt;function Bp(i){Vt._getMatrix(ih,Vt.workingColorSpace,i);let t=`mat3( ${ih.elements.map(e=>e.toFixed(4))} )`;switch(Vt.getTransfer(i)){case Wi:return[t,"LinearTransferOETF"];case jt:return[t,"sRGBTransferOETF"];default:return Tt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function sh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+mp(i.getShaderSource(t),a)}else return r}function xp(i,t){let e=Bp(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var wp={[Sa]:"Linear",[Ta]:"Reinhard",[ba]:"Cineon",[Ca]:"ACESFilmic",[Da]:"AgX",[Ia]:"Neutral",[Ra]:"Custom"};function Ep(i,t){let e=wp[t];return e===void 0?(Tt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ro=new L;function vp(){Vt.getLuminanceCoefficients(Ro);let i=Ro.x.toFixed(4),t=Ro.y.toFixed(4),e=Ro.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Mp(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Es).join(`
`)}function yp(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Sp(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Es(i){return i!==""}function rh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function oh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Tp=/^[ \t]*#include +<([\w\d./]+)>/gm;function sc(i){return i.replace(Tp,bp)}function bp(i,t){let e=Qt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return sc(e)}var Cp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ah(i){return i.replace(Cp,Rp)}function Rp(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ch(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Dp={[hs]:"SHADOWMAP_TYPE_PCF",[Pi]:"SHADOWMAP_TYPE_VSM"};function Ip(i){return Dp[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Pp={[Kn]:"ENVMAP_MODE_REFRACTION"};function Fp(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Pp[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var _p={[ya]:"ENVMAP_BLENDING_MULTIPLY",[Tl]:"ENVMAP_BLENDING_MIX",[bl]:"ENVMAP_BLENDING_ADD"};function Up(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":_p[i.combine]||"ENVMAP_BLENDING_NONE"}function Np(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=Ip(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Fp(e),p=Up(e),u=Mp(e),g=yp(r),m=s.createProgram(),w,d,A=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(w=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Es).join(`
`),w.length>0&&(w+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Es).join(`
`),d.length>0&&(d+=`
`)):(w=[ch(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Es).join(`
`),d=[ch(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+p:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==En?"#define TONE_MAPPING":"",e.toneMapping!==En?Qt.tonemapping_pars_fragment:"",e.toneMapping!==En?Ep("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,xp("linearToOutputTexel",e.outputColorSpace),vp(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Es).join(`
`)),o=sc(o),o=rh(o,e),o=oh(o,e),a=sc(a),a=rh(a,e),a=oh(a,e),o=ah(o),a=ah(a),e.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,w=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+w,d=["#define varying in",e.glslVersion===Xa?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Xa?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let M=A+w+o,C=A+d+a,S=nh(s,s.VERTEX_SHADER,M),b=nh(s,s.FRAGMENT_SHADER,C);s.attachShader(m,S),s.attachShader(m,b),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function y(R){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(m)||"",z=s.getShaderInfoLog(S)||"",P=s.getShaderInfoLog(b)||"",H=N.trim(),k=z.trim(),J=P.trim(),G=!0,q=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,S,b);else{let V=sh(s,S,"vertex"),Z=sh(s,b,"fragment");Dt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+H+`
`+V+`
`+Z)}else H!==""?Tt("WebGLProgram: Program Info Log:",H):(k===""||J==="")&&(q=!1);q&&(R.diagnostics={runnable:G,programLog:H,vertexShader:{log:k,prefix:w},fragmentShader:{log:J,prefix:d}})}s.deleteShader(S),s.deleteShader(b),f=new Ui(s,m),v=Sp(s,m)}let f;this.getUniforms=function(){return f===void 0&&y(this),f};let v;this.getAttributes=function(){return v===void 0&&y(this),v};let F=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=s.getProgramParameter(m,pp)),F},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=gp++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=S,this.fragmentShader=b,this}var Qp=0,rc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new oc(t),e.set(t,n)),n}},oc=class{constructor(t){this.id=Qp++,this.code=t,this.usedTimes=0}};function Lp(i){return i===Jn||i===ms||i===Bs}function Hp(i,t,e,n,s,r){let o=new qi,a=new rc,c=new Set,l=[],h=new Map,p=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(f){return c.add(f),f===0?"uv":`uv${f}`}function m(f,v,F,R,N,z){let P=R.fog,H=N.geometry,k=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?R.environment:null,J=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap,G=t.get(f.envMap||k,J),q=u[f.type],V=n.precision;f.precision!==null&&(V=n.getMaxPrecision(f.precision),V!==f.precision&&Tt("WebGLProgram.getParameters:",f.precision,"not supported, using",V,"instead."));let Z=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,gt=Z!==void 0?Z.length:0,mt=0;H.morphAttributes.position!==void 0&&(mt=1),H.morphAttributes.normal!==void 0&&(mt=2),H.morphAttributes.color!==void 0&&(mt=3);let Ot,j,dt,xt;if(q){let ut=yn[q];Ot=ut.vertexShader,j=ut.fragmentShader}else{Ot=f.vertexShader,j=f.fragmentShader;let ut=a.getVertexShaderStage(f),Nt=a.getFragmentShaderStage(f);a.update(f,ut,Nt),dt=ut.id,xt=Nt.id}let St=i.getRenderTarget(),At=i.state.buffers.depth.getReversed(),_t=N.isInstancedMesh===!0,he=N.isBatchedMesh===!0,bt=!!f.map,Kt=!!f.matcap,ne=!!G,zt=ne&&G.isPMREMTexture===!0,we=!!f.aoMap,ce=!!f.lightMap,Oe=!!f.bumpMap&&f.wireframe===!1,ie=!!f.normalMap,Je=!!f.displacementMap,Ee=!!f.emissiveMap,Fe=!!f.metalnessMap,Ge=!!f.roughnessMap,ze=f.anisotropy>0,I=f.clearcoat>0,ke=f.diffuseRoughness>0,se=f.dispersion>0,re=f.retroreflectivity>0,rt=f.iridescence>0,de=f.sheen>0,Ct=f.transmission>0,Ft=ze&&!!f.anisotropyMap,E=I&&!!f.clearcoatMap,B=I&&!!f.clearcoatNormalMap,_=I&&!!f.clearcoatRoughnessMap,$=ke&&!!f.diffuseRoughnessMap,K=rt&&!!f.iridescenceMap,it=rt&&!!f.iridescenceThicknessMap,ot=de&&!!f.sheenColorMap,Y=de&&!!f.sheenRoughnessMap,W=!!f.specularMap,st=!!f.specularColorMap,Bt=!!f.specularIntensityMap,T=Ct&&!!f.transmissionMap,X=Ct&&!!f.thicknessMap,tt=!!f.gradientMap,nt=!!f.alphaMap,lt=f.alphaTest>0,ht=!!f.alphaHash,Rt=!!f.extensions,et=En;f.toneMapped&&(St===null||St.isXRRenderTarget===!0)&&(et=i.toneMapping);let Ut=zt?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Mt={shaderID:q,shaderType:f.type,shaderName:f.name,vertexShader:Ot,fragmentShader:j,defines:f.defines,customVertexShaderID:dt,customFragmentShaderID:xt,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:V,batching:he,batchingColor:he&&N._colorsTexture!==null,instancing:_t,instancingColor:_t&&N.instanceColor!==null,instancingMorph:_t&&N.morphTexture!==null,outputColorSpace:St===null?i.outputColorSpace:St.isXRRenderTarget===!0?St.texture.colorSpace:Vt.workingColorSpace,alphaToCoverage:!!f.alphaToCoverage,map:bt,matcap:Kt,envMap:ne,envMapMode:ne&&G.mapping,envMapPMREM:zt,envMapMaxLod:zt?Ut.length-1:null,envMapSize:zt?Ut[0].width:null,aoMap:we,lightMap:ce,bumpMap:Oe,normalMap:ie,displacementMap:Je,emissiveMap:Ee,normalMapObjectSpace:ie&&f.normalMapType===Dl,normalMapTangentSpace:ie&&f.normalMapType===Ga,packedNormalMap:ie&&f.normalMapType===Ga&&Lp(f.normalMap.format),metalnessMap:Fe,roughnessMap:Ge,anisotropy:ze,anisotropyMap:Ft,clearcoat:I,clearcoatMap:E,clearcoatNormalMap:B,clearcoatRoughnessMap:_,diffuseRoughness:ke,diffuseRoughnessMap:$,dispersion:se,retroreflection:re,iridescence:rt,iridescenceMap:K,iridescenceThicknessMap:it,sheen:de,sheenColorMap:ot,sheenRoughnessMap:Y,specularMap:W,specularColorMap:st,specularIntensityMap:Bt,transmission:Ct,transmissionMap:T,thicknessMap:X,gradientMap:tt,opaque:f.transparent===!1&&f.blending===Fi&&f.alphaToCoverage===!1,alphaMap:nt,alphaTest:lt,alphaHash:ht,combine:f.combine,mapUv:bt&&g(f.map.channel),aoMapUv:we&&g(f.aoMap.channel),lightMapUv:ce&&g(f.lightMap.channel),bumpMapUv:Oe&&g(f.bumpMap.channel),normalMapUv:ie&&g(f.normalMap.channel),displacementMapUv:Je&&g(f.displacementMap.channel),emissiveMapUv:Ee&&g(f.emissiveMap.channel),metalnessMapUv:Fe&&g(f.metalnessMap.channel),roughnessMapUv:Ge&&g(f.roughnessMap.channel),anisotropyMapUv:Ft&&g(f.anisotropyMap.channel),clearcoatMapUv:E&&g(f.clearcoatMap.channel),clearcoatNormalMapUv:B&&g(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_&&g(f.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:$&&g(f.diffuseRoughnessMap.channel),iridescenceMapUv:K&&g(f.iridescenceMap.channel),iridescenceThicknessMapUv:it&&g(f.iridescenceThicknessMap.channel),sheenColorMapUv:ot&&g(f.sheenColorMap.channel),sheenRoughnessMapUv:Y&&g(f.sheenRoughnessMap.channel),specularMapUv:W&&g(f.specularMap.channel),specularColorMapUv:st&&g(f.specularColorMap.channel),specularIntensityMapUv:Bt&&g(f.specularIntensityMap.channel),transmissionMapUv:T&&g(f.transmissionMap.channel),thicknessMapUv:X&&g(f.thicknessMap.channel),alphaMapUv:nt&&g(f.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(ie||ze),vertexNormals:!!H.attributes.normal,vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!H.attributes.uv&&(bt||nt),fog:!!P,useFog:f.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:f.wireframe===!1&&(f.flatShading===!0||H.attributes.normal===void 0&&ie===!1&&(f.isMeshLambertMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isMeshPhysicalMaterial)),sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:At,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:H.attributes.position!==void 0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:gt,morphTextureStride:mt,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbeGrids:z.filter(ut=>ut.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:f.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:et,decodeVideoTexture:bt&&f.map.isVideoTexture===!0&&Vt.getTransfer(f.map.colorSpace)===jt,decodeVideoTextureEmissive:Ee&&f.emissiveMap.isVideoTexture===!0&&Vt.getTransfer(f.emissiveMap.colorSpace)===jt,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===wn,flipSided:f.side===De,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:Rt&&f.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Rt&&f.extensions.multiDraw===!0||he)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return Mt.vertexUv1s=c.has(1),Mt.vertexUv2s=c.has(2),Mt.vertexUv3s=c.has(3),c.clear(),Mt}function w(f){let v=[];if(f.shaderID?v.push(f.shaderID):(v.push(f.customVertexShaderID),v.push(f.customFragmentShaderID)),f.defines!==void 0)for(let F in f.defines)v.push(F),v.push(f.defines[F]);return f.isRawShaderMaterial===!1&&(d(v,f),A(v,f)),v.push(f.customProgramCacheKey),v.join()}function d(f,v){f.push(v.precision),f.push(v.outputColorSpace),f.push(v.envMapMode),f.push(v.envMapPMREM),f.push(v.envMapMaxLod),f.push(v.envMapSize),f.push(v.mapUv),f.push(v.alphaMapUv),f.push(v.lightMapUv),f.push(v.aoMapUv),f.push(v.bumpMapUv),f.push(v.normalMapUv),f.push(v.displacementMapUv),f.push(v.emissiveMapUv),f.push(v.metalnessMapUv),f.push(v.roughnessMapUv),f.push(v.anisotropyMapUv),f.push(v.clearcoatMapUv),f.push(v.clearcoatNormalMapUv),f.push(v.clearcoatRoughnessMapUv),f.push(v.diffuseRoughnessMapUv),f.push(v.iridescenceMapUv),f.push(v.iridescenceThicknessMapUv),f.push(v.sheenColorMapUv),f.push(v.sheenRoughnessMapUv),f.push(v.specularMapUv),f.push(v.specularColorMapUv),f.push(v.specularIntensityMapUv),f.push(v.transmissionMapUv),f.push(v.thicknessMapUv),f.push(v.combine),f.push(v.fogExp2),f.push(v.sizeAttenuation),f.push(v.morphTargetsCount),f.push(v.numSunLights),f.push(v.numDirLights),f.push(v.numPointLights),f.push(v.numSpotLights),f.push(v.numSpotLightMaps),f.push(v.numHemiLights),f.push(v.numRectAreaLights),f.push(v.numSunLightShadows),f.push(v.numDirLightShadows),f.push(v.numPointLightShadows),f.push(v.numSpotLightShadows),f.push(v.numSpotLightShadowsWithMaps),f.push(v.numLightProbeGrids),f.push(v.shadowMapType),f.push(v.toneMapping),f.push(v.numClippingPlanes),f.push(v.numClipIntersection),f.push(v.depthPacking)}function A(f,v){o.disableAll(),v.instancing&&o.enable(0),v.instancingColor&&o.enable(1),v.instancingMorph&&o.enable(2),v.matcap&&o.enable(3),v.envMap&&o.enable(4),v.normalMapObjectSpace&&o.enable(5),v.normalMapTangentSpace&&o.enable(6),v.clearcoat&&o.enable(7),v.iridescence&&o.enable(8),v.alphaTest&&o.enable(9),v.vertexColors&&o.enable(10),v.vertexAlphas&&o.enable(11),v.vertexUv1s&&o.enable(12),v.vertexUv2s&&o.enable(13),v.vertexUv3s&&o.enable(14),v.vertexTangents&&o.enable(15),v.anisotropy&&o.enable(16),v.alphaHash&&o.enable(17),v.batching&&o.enable(18),v.dispersion&&o.enable(19),v.retroreflection&&o.enable(24),v.diffuseRoughness&&o.enable(25),v.batchingColor&&o.enable(20),v.gradientMap&&o.enable(21),v.packedNormalMap&&o.enable(22),v.vertexNormals&&o.enable(23),f.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reversedDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),v.numLightProbeGrids>0&&o.enable(22),v.hasPositionAttribute&&o.enable(23),f.push(o.mask)}function M(f){let v=u[f.type],F;if(v){let R=yn[v];F=kl.clone(R.uniforms)}else F=f.uniforms;return F}function C(f,v){let F=h.get(v);return F!==void 0?++F.usedTimes:(F=new Np(i,v,f,s),l.push(F),h.set(v,F)),F}function S(f){if(--f.usedTimes===0){let v=l.indexOf(f);l[v]=l[l.length-1],l.pop(),h.delete(f.cacheKey),f.destroy()}}function b(f){a.remove(f)}function y(){a.dispose()}return{getParameters:m,getProgramCacheKey:w,getUniforms:M,acquireProgram:C,releaseProgram:S,releaseShaderCache:b,programs:l,dispose:y}}function Op(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Gp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function lh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function hh(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u){let g=0;return u.isInstancedMesh&&(g+=2),u.isSkinnedMesh&&(g+=1),g}function a(u,g,m,w,d,A){let M=i[t];return M===void 0?(M={id:u.id,object:u,geometry:g,material:m,materialVariant:o(u),groupOrder:w,renderOrder:u.renderOrder,z:d,group:A},i[t]=M):(M.id=u.id,M.object=u,M.geometry=g,M.material=m,M.materialVariant=o(u),M.groupOrder=w,M.renderOrder=u.renderOrder,M.z=d,M.group=A),t++,M}function c(u,g,m,w,d,A,M){M.reversedDepth===!0&&(d=-d);let C=a(u,g,m,w,d,A);m.transmission>0?n.push(C):m.transparent===!0?s.push(C):e.push(C)}function l(u,g,m,w,d,A){let M=a(u,g,m,w,d,A);m.transmission>0?n.unshift(M):m.transparent===!0?s.unshift(M):e.unshift(M)}function h(u,g){e.length>1&&e.sort(u||Gp),n.length>1&&n.sort(g||lh),s.length>1&&s.sort(g||lh)}function p(){for(let u=t,g=i.length;u<g;u++){let m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:p,sort:h}}function zp(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new hh,i.set(n,[o])):s>=r.length?(o=new hh,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function kp(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new L,color:new Gt};break;case"SpotLight":e={position:new L,direction:new L,color:new Gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new Gt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new Gt,groundColor:new Gt};break;case"RectAreaLight":e={color:new Gt,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function Vp(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Xp=0;function Yp(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Wp(i){let t=new kp,e=Vp(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new L,r=new oe,o=new oe;function a(l){let h=0,p=0,u=0,g=0,m=0,w=0,d=0,A=0,M=0,C=0,S=0,b=0,y=0,f=0,v=0,F=0;l.sort(Yp);for(let N=0,z=l.length;N<z;N++){let P=l[N],H=P.color,k=P.intensity,J=P.distance,G=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Jn?G=P.shadow.map.texture:G=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=H.r*k,p+=H.g*k,u+=H.b*k;else if(P.isSunLight){let q=t.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let V=P.shadow,Z=e.get(P);Z.shadowIntensity=V.intensity,Z.shadowBias=V.bias,Z.shadowNormalBias=V.normalBias,Z.shadowRadius=V.radius,Z.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),n.sunShadow[m]=Z,n.sunShadowMap[m]=G;let gt=V.getViewportCount();for(let mt=0;mt<gt;mt++)n.sunShadowMatrix[w+mt]=V.getMatrix(mt),n.sunShadowCascade[w+mt]=V._cascadeData[mt];w+=gt,m++}n.sun[g]=q,g++}else if(P.isDirectionalLight){let q=t.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let V=P.shadow,Z=e.get(P);Z.shadowIntensity=V.intensity,Z.shadowBias=V.bias,Z.shadowNormalBias=V.normalBias,Z.shadowRadius=V.radius,Z.shadowMapSize=V.mapSize,n.directionalShadow[d]=Z,n.directionalShadowMap[d]=G,n.directionalShadowMatrix[d]=P.shadow.matrix,b++}n.directional[d]=q,d++}else if(P.isSpotLight){let q=t.get(P);q.position.setFromMatrixPosition(P.matrixWorld),q.color.copy(H).multiplyScalar(k),q.distance=J,q.coneCos=Math.cos(P.angle),q.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),q.decay=P.decay,n.spot[M]=q;let V=P.shadow;if(P.map&&(n.spotLightMap[v]=P.map,v++,V.updateMatrices(P),P.castShadow&&F++),n.spotLightMatrix[M]=V.matrix,P.castShadow){let Z=e.get(P);Z.shadowIntensity=V.intensity,Z.shadowBias=V.bias,Z.shadowNormalBias=V.normalBias,Z.shadowRadius=V.radius,Z.shadowMapSize=V.mapSize,n.spotShadow[M]=Z,n.spotShadowMap[M]=G,f++}M++}else if(P.isRectAreaLight){let q=t.get(P);q.color.copy(H).multiplyScalar(k),q.halfWidth.set(P.width*.5,0,0),q.halfHeight.set(0,P.height*.5,0),n.rectArea[C]=q,C++}else if(P.isPointLight){let q=t.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity),q.distance=P.distance,q.decay=P.decay,P.castShadow){let V=P.shadow,Z=e.get(P);Z.shadowIntensity=V.intensity,Z.shadowBias=V.bias,Z.shadowNormalBias=V.normalBias,Z.shadowRadius=V.radius,Z.shadowMapSize=V.mapSize,Z.shadowCameraNear=V.camera.near,Z.shadowCameraFar=V.camera.far,n.pointShadow[A]=Z,n.pointShadowMap[A]=G,n.pointShadowMatrix[A]=P.shadow.matrix,y++}n.point[A]=q,A++}else if(P.isHemisphereLight){let q=t.get(P);q.skyColor.copy(P.color).multiplyScalar(k),q.groundColor.copy(P.groundColor).multiplyScalar(k),n.hemi[S]=q,S++}}C>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ft.LTC_FLOAT_1,n.rectAreaLTC2=ft.LTC_FLOAT_2):(n.rectAreaLTC1=ft.LTC_HALF_1,n.rectAreaLTC2=ft.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=p,n.ambient[2]=u;let R=n.hash;(R.sunLength!==g||R.directionalLength!==d||R.pointLength!==A||R.spotLength!==M||R.rectAreaLength!==C||R.hemiLength!==S||R.numSunShadows!==m||R.numDirectionalShadows!==b||R.numPointShadows!==y||R.numSpotShadows!==f||R.numSpotMaps!==v)&&(n.sun.length=g,n.directional.length=d,n.spot.length=M,n.rectArea.length=C,n.point.length=A,n.hemi.length=S,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=w,n.sunShadowCascade.length=w,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=y,n.pointShadowMap.length=y,n.pointShadowMatrix.length=y,n.spotShadow.length=f,n.spotShadowMap.length=f,n.spotLightMatrix.length=f+v-F,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=F,R.sunLength=g,R.directionalLength=d,R.pointLength=A,R.spotLength=M,R.rectAreaLength=C,R.hemiLength=S,R.numSunShadows=m,R.numDirectionalShadows=b,R.numPointShadows=y,R.numSpotShadows=f,R.numSpotMaps=v,n.version=Xp++)}function c(l,h){let p=0,u=0,g=0,m=0,w=0,d=0,A=h.matrixWorldInverse;for(let M=0,C=l.length;M<C;M++){let S=l[M];if(S.isSunLight){let b=n.sun[p];b.direction.setFromMatrixPosition(S.matrixWorld),b.direction.transformDirection(A),p++}else if(S.isDirectionalLight){let b=n.directional[u];b.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(A),u++}else if(S.isSpotLight){let b=n.spot[m];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(A),b.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(A),m++}else if(S.isRectAreaLight){let b=n.rectArea[w];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(A),o.identity(),r.copy(S.matrixWorld),r.premultiply(A),o.extractRotation(r),b.halfWidth.set(S.width*.5,0,0),b.halfHeight.set(0,S.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),w++}else if(S.isPointLight){let b=n.point[g];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(A),g++}else if(S.isHemisphereLight){let b=n.hemi[d];b.direction.setFromMatrixPosition(S.matrixWorld),b.direction.transformDirection(A),d++}}}return{setup:a,setupView:c,state:n}}function uh(i){let t=new Wp(i),e=[],n=[],s=[];function r(p){h.camera=p,e.length=0,n.length=0,s.length=0}function o(p){p.isLightProbeGrid?s.push(p):e.push(p)}function a(p){n.push(p)}function c(){t.setup(e),s.sort((p,u)=>p.priority-u.priority||p.id-u.id)}function l(p){t.setupView(e,p)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function jp(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new uh(i),t.set(s,[a])):r>=o.length?(a=new uh(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Kp=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Jp=`uniform sampler2D shadow_pass;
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
}`,qp=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],Zp=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],fh=new oe,ws=new L,$a=new L;function $p(i,t,e){let n=new ri,s=new Ht,r=new Ht,o=new ee,a=new Rr,c=new Dr,l={},h=e.maxTextureSize,p={[jn]:De,[De]:jn,[wn]:wn},u=new ge({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ht},radius:{value:4}},vertexShader:Kp,fragmentShader:Jp}),g=u.clone();g.defines.HORIZONTAL_PASS=1;let m=new pe;m.setAttribute("position",new qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let w=new We(m,u),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=hs;let A=this.type;this.render=function(y,f,v){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||y.length===0)return;this.type===al&&(Tt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=hs);let F=i.getRenderTarget(),R=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),z=i.state;z.setBlending(oi),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let P=A!==this.type;P&&f.traverse(function(H){H.material&&(Array.isArray(H.material)?H.material.forEach(k=>k.needsUpdate=!0):H.material.needsUpdate=!0)});for(let H=0,k=y.length;H<k;H++){let J=y[H],G=J.shadow;if(G===void 0){Tt("WebGLShadowMap:",J,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let q=G.getFrameExtents();s.multiply(q),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/q.x),s.x=r.x*q.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/q.y),s.y=r.y*q.y,G.mapSize.y=r.y));let V=i.state.buffers.depth.getReversed();if(G.camera._reversedDepth=V,G.map===null||P===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Pi){if(J.isPointLight){Tt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new Qe(s.x,s.y,{format:Jn,type:an,minFilter:Re,magFilter:Re,generateMipmaps:!1}),G.map.texture.name=J.name+".shadowMap",G.map.depthTexture=new Pn(s.x,s.y,je),G.map.depthTexture.name=J.name+".shadowMapDepth",G.map.depthTexture.format=gn,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=ae,G.map.depthTexture.magFilter=ae}else J.isPointLight?(G.map=new vs(s.x),G.map.depthTexture=new ss(s.x,on)):(G.map=new Qe(s.x,s.y),G.map.depthTexture=new Pn(s.x,s.y,on)),G.map.depthTexture.name=J.name+".shadowMap",G.map.depthTexture.format=gn,this.type===hs?(G.map.depthTexture.compareFunction=V?ka:za,G.map.depthTexture.minFilter=Re,G.map.depthTexture.magFilter=Re):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=ae,G.map.depthTexture.magFilter=ae);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);let Z=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();J.isPointLight!==!0&&G.updateMatrices(J,v);let gt=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:v.layers;for(let mt=0;mt<Z;mt++){let Ot=G.getCamera(mt);if(J.isPointLight){let j=G.camera,dt=G.matrix,xt=J.distance||j.far;xt!==j.far&&(j.far=xt,j.updateProjectionMatrix()),ws.setFromMatrixPosition(J.matrixWorld),j.position.copy(ws),$a.copy(j.position),$a.add(qp[mt]),j.up.copy(Zp[mt]),j.lookAt($a),j.updateMatrixWorld(),dt.makeTranslation(-ws.x,-ws.y,-ws.z),fh.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),G._frustum.setFromProjectionMatrix(fh,j.coordinateSystem,j.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)i.setRenderTarget(G.map,mt),i.clear();else{mt===0&&(i.setRenderTarget(G.map),i.clear());let j=G.getViewport(mt);o.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),z.viewport(o)}n=G.getFrustum(mt),S(f,v,Ot,J,gt,this.type)}G.isPointLightShadow!==!0&&this.type===Pi&&M(G,v),G.needsUpdate=!1}A=this.type,d.needsUpdate=!1,i.setRenderTarget(F,R,N)};function M(y,f){let v=t.update(w);u.defines.VSM_SAMPLES!==y.blurSamples&&(u.defines.VSM_SAMPLES=y.blurSamples,g.defines.VSM_SAMPLES=y.blurSamples,u.needsUpdate=!0,g.needsUpdate=!0),y.mapPass===null?y.mapPass=new Qe(s.x,s.y,{format:Jn,type:an}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),u.uniforms.shadow_pass.value=y.map.depthTexture,u.uniforms.resolution.value.set(y.map.width,y.map.height),u.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(f,null,v,u,w,null),g.uniforms.shadow_pass.value=y.mapPass.texture,g.uniforms.resolution.value.set(y.map.width,y.map.height),g.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(f,null,v,g,w,null)}function C(y,f,v,F){let R=null,N=v.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(N!==void 0)R=N;else if(R=v.isPointLight===!0?c:a,i.localClippingEnabled&&f.clipShadows===!0&&Array.isArray(f.clippingPlanes)&&f.clippingPlanes.length!==0||f.displacementMap&&f.displacementScale!==0||f.alphaMap&&f.alphaTest>0||f.map&&f.alphaTest>0||f.alphaToCoverage===!0){let z=R.uuid,P=f.uuid,H=l[z];H===void 0&&(H={},l[z]=H);let k=H[P];k===void 0&&(k=R.clone(),H[P]=k,f.addEventListener("dispose",b)),R=k}if(R.visible=f.visible,R.wireframe=f.wireframe,F===Pi?R.side=f.shadowSide!==null?f.shadowSide:f.side:R.side=f.shadowSide!==null?f.shadowSide:p[f.side],R.alphaMap=f.alphaMap,R.alphaTest=f.alphaToCoverage===!0?.5:f.alphaTest,R.map=f.map,R.clipShadows=f.clipShadows,R.clippingPlanes=f.clippingPlanes,R.clipIntersection=f.clipIntersection,R.displacementMap=f.displacementMap,R.displacementScale=f.displacementScale,R.displacementBias=f.displacementBias,R.wireframeLinewidth=f.wireframeLinewidth,R.linewidth=f.linewidth,v.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let z=i.properties.get(R);z.light=v}return R}function S(y,f,v,F,R,N){if(y.visible===!1)return;if(y.layers.test(R)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&N===Pi)&&(!y.frustumCulled||y.intersectsFrustum(n))){y.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,y.matrixWorld);let H=t.update(y),k=y.material;if(Array.isArray(k)){let J=H.groups;for(let G=0,q=J.length;G<q;G++){let V=J[G],Z=k[V.materialIndex];if(Z&&Z.visible){let gt=C(y,Z,F,N);y.onBeforeShadow(i,y,f,v,H,gt,V),i.renderBufferDirect(v,null,H,gt,y,V),y.onAfterShadow(i,y,f,v,H,gt,V)}}}else if(k.visible){let J=C(y,k,F,N);y.onBeforeShadow(i,y,f,v,H,J,null),i.renderBufferDirect(v,null,H,J,y,null),y.onAfterShadow(i,y,f,v,H,J,null)}}let P=y.children;for(let H=0,k=P.length;H<k;H++)S(P[H],f,v,F,R,N)}function b(y){y.target.removeEventListener("dispose",b);for(let v in l){let F=l[v],R=y.target.uuid;R in F&&(F[R].dispose(),delete F[R])}}}function tg(i,t){function e(){let T=!1,X=new ee,tt=null,nt=new ee(0,0,0,0);return{setMask:function(lt){tt!==lt&&!T&&(i.colorMask(lt,lt,lt,lt),tt=lt)},setLocked:function(lt){T=lt},setClear:function(lt,ht,Rt,et,Ut){Ut===!0&&(lt*=et,ht*=et,Rt*=et),X.set(lt,ht,Rt,et),nt.equals(X)===!1&&(i.clearColor(lt,ht,Rt,et),nt.copy(X))},reset:function(){T=!1,tt=null,nt.set(-1,0,0,0)}}}function n(){let T=!1,X=!1,tt=null,nt=null,lt=null;return{setReversed:function(ht){if(X!==ht){let Rt=t.get("EXT_clip_control");ht?Rt.clipControlEXT(Rt.LOWER_LEFT_EXT,Rt.ZERO_TO_ONE_EXT):Rt.clipControlEXT(Rt.LOWER_LEFT_EXT,Rt.NEGATIVE_ONE_TO_ONE_EXT),X=ht;let et=lt;lt=null,this.setClear(et)}},getReversed:function(){return X},setTest:function(ht){ht?At(i.DEPTH_TEST):_t(i.DEPTH_TEST)},setMask:function(ht){tt!==ht&&!T&&(i.depthMask(ht),tt=ht)},setFunc:function(ht){if(X&&(ht=Gl[ht]),nt!==ht){switch(ht){case or:i.depthFunc(i.NEVER);break;case ar:i.depthFunc(i.ALWAYS);break;case cr:i.depthFunc(i.LESS);break;case Si:i.depthFunc(i.LEQUAL);break;case lr:i.depthFunc(i.EQUAL);break;case hr:i.depthFunc(i.GEQUAL);break;case ur:i.depthFunc(i.GREATER);break;case fr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}nt=ht}},setLocked:function(ht){T=ht},setClear:function(ht){lt!==ht&&(lt=ht,X&&(ht=1-ht),i.clearDepth(ht))},reset:function(){T=!1,tt=null,nt=null,lt=null,X=!1}}}function s(){let T=!1,X=null,tt=null,nt=null,lt=null,ht=null,Rt=null,et=null,Ut=null;return{setTest:function(Mt){T||(Mt?At(i.STENCIL_TEST):_t(i.STENCIL_TEST))},setMask:function(Mt){X!==Mt&&!T&&(i.stencilMask(Mt),X=Mt)},setFunc:function(Mt,ut,Nt){(tt!==Mt||nt!==ut||lt!==Nt)&&(i.stencilFunc(Mt,ut,Nt),tt=Mt,nt=ut,lt=Nt)},setOp:function(Mt,ut,Nt){(ht!==Mt||Rt!==ut||et!==Nt)&&(i.stencilOp(Mt,ut,Nt),ht=Mt,Rt=ut,et=Nt)},setLocked:function(Mt){T=Mt},setClear:function(Mt){Ut!==Mt&&(i.clearStencil(Mt),Ut=Mt)},reset:function(){T=!1,X=null,tt=null,nt=null,lt=null,ht=null,Rt=null,et=null,Ut=null}}}let r=new e,o=new n,a=new s,c={},l=new WeakMap,h={},p={},u={},g=new WeakMap,m=[],w=null,d=!1,A=null,M=null,C=null,S=null,b=null,y=null,f=null,v=new Gt(0,0,0),F=0,R=!1,N=null,z=null,P=null,H=null,k=null,J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,q=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(V)[1]),G=q>=1):V.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),G=q>=2);let Z=null,gt={},mt=i.getParameter(i.SCISSOR_BOX),Ot=i.getParameter(i.VIEWPORT),j=new ee().fromArray(mt),dt=new ee().fromArray(Ot);function xt(T,X,tt,nt){let lt=new Uint8Array(4),ht=i.createTexture();i.bindTexture(T,ht),i.texParameteri(T,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(T,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Rt=0;Rt<tt;Rt++)T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY?i.texImage3D(X,0,i.RGBA,1,1,nt,0,i.RGBA,i.UNSIGNED_BYTE,lt):i.texImage2D(X+Rt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,lt);return ht}let St={};St[i.TEXTURE_2D]=xt(i.TEXTURE_2D,i.TEXTURE_2D,1),St[i.TEXTURE_CUBE_MAP]=xt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),St[i.TEXTURE_2D_ARRAY]=xt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),St[i.TEXTURE_3D]=xt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),At(i.DEPTH_TEST),o.setFunc(Si),ie(!1),Je(xa),At(i.CULL_FACE),ce(oi);function At(T){h[T]!==!0&&(i.enable(T),h[T]=!0)}function _t(T){h[T]!==!1&&(i.disable(T),h[T]=!1)}function he(T,X){return T===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===X&&u[i.READ_FRAMEBUFFER]===X?!1:(i.bindFramebuffer(i.FRAMEBUFFER,X),u[i.DRAW_FRAMEBUFFER]=X,u[i.READ_FRAMEBUFFER]=X,!0):u[T]===X?!1:(i.bindFramebuffer(T,X),u[T]=X,!0)}function bt(T){return T===i.FRAMEBUFFER&&(T=i.DRAW_FRAMEBUFFER),u[T]||null}function Kt(T,X){let tt=m,nt=!1;if(T){tt=g.get(X),tt===void 0&&(tt=[],g.set(X,tt));let lt=T.textures;if(tt.length!==lt.length||tt[0]!==i.COLOR_ATTACHMENT0){for(let ht=0,Rt=lt.length;ht<Rt;ht++)tt[ht]=i.COLOR_ATTACHMENT0+ht;tt.length=lt.length,nt=!0}}else tt[0]!==i.BACK&&(tt[0]=i.BACK,nt=!0);nt&&i.drawBuffers(tt)}function ne(T){return w!==T?(i.useProgram(T),w=T,!0):!1}let zt={[ai]:i.FUNC_ADD,[ll]:i.FUNC_SUBTRACT,[hl]:i.FUNC_REVERSE_SUBTRACT};zt[ul]=i.MIN,zt[fl]=i.MAX;let we={[dl]:i.ZERO,[Al]:i.ONE,[pl]:i.SRC_COLOR,[va]:i.SRC_ALPHA,[El]:i.SRC_ALPHA_SATURATE,[xl]:i.DST_COLOR,[ml]:i.DST_ALPHA,[gl]:i.ONE_MINUS_SRC_COLOR,[Ma]:i.ONE_MINUS_SRC_ALPHA,[wl]:i.ONE_MINUS_DST_COLOR,[Bl]:i.ONE_MINUS_DST_ALPHA,[vl]:i.CONSTANT_COLOR,[Ml]:i.ONE_MINUS_CONSTANT_COLOR,[yl]:i.CONSTANT_ALPHA,[Sl]:i.ONE_MINUS_CONSTANT_ALPHA};function ce(T,X,tt,nt,lt,ht,Rt,et,Ut,Mt){if(T===oi){d===!0&&(_t(i.BLEND),d=!1);return}if(d===!1&&(At(i.BLEND),d=!0),T!==cl){if(T!==A||Mt!==R){if((M!==ai||b!==ai)&&(i.blendEquation(i.FUNC_ADD),M=ai,b=ai),Mt)switch(T){case Fi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case rn:i.blendFunc(i.ONE,i.ONE);break;case wa:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ea:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Dt("WebGLState: Invalid blending: ",T);break}else switch(T){case Fi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case rn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case wa:Dt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ea:Dt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Dt("WebGLState: Invalid blending: ",T);break}C=null,S=null,y=null,f=null,v.set(0,0,0),F=0,A=T,R=Mt}return}lt=lt||X,ht=ht||tt,Rt=Rt||nt,(X!==M||lt!==b)&&(i.blendEquationSeparate(zt[X],zt[lt]),M=X,b=lt),(tt!==C||nt!==S||ht!==y||Rt!==f)&&(i.blendFuncSeparate(we[tt],we[nt],we[ht],we[Rt]),C=tt,S=nt,y=ht,f=Rt),(et.equals(v)===!1||Ut!==F)&&(i.blendColor(et.r,et.g,et.b,Ut),v.copy(et),F=Ut),A=T,R=!1}function Oe(T,X){T.side===wn?_t(i.CULL_FACE):At(i.CULL_FACE);let tt=T.side===De;X&&(tt=!tt),ie(tt),T.blending===Fi&&T.transparent===!1?ce(oi):ce(T.blending,T.blendEquation,T.blendSrc,T.blendDst,T.blendEquationAlpha,T.blendSrcAlpha,T.blendDstAlpha,T.blendColor,T.blendAlpha,T.premultipliedAlpha),o.setFunc(T.depthFunc),o.setTest(T.depthTest),o.setMask(T.depthWrite),r.setMask(T.colorWrite);let nt=T.stencilWrite;a.setTest(nt),nt&&(a.setMask(T.stencilWriteMask),a.setFunc(T.stencilFunc,T.stencilRef,T.stencilFuncMask),a.setOp(T.stencilFail,T.stencilZFail,T.stencilZPass)),Fe(T.polygonOffset,T.polygonOffsetFactor,T.polygonOffsetUnits),T.alphaToCoverage===!0?At(i.SAMPLE_ALPHA_TO_COVERAGE):_t(i.SAMPLE_ALPHA_TO_COVERAGE)}function ie(T){N!==T&&(T?i.frontFace(i.CW):i.frontFace(i.CCW),N=T)}function Je(T){T!==rl?(At(i.CULL_FACE),T!==z&&(T===xa?i.cullFace(i.BACK):T===ol?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):_t(i.CULL_FACE),z=T}function Ee(T){T!==P&&(G&&i.lineWidth(T),P=T)}function Fe(T,X,tt){T?(At(i.POLYGON_OFFSET_FILL),(H!==X||k!==tt)&&(H=X,k=tt,o.getReversed()&&(X=-X,tt=-tt),i.polygonOffset(X,tt))):_t(i.POLYGON_OFFSET_FILL)}function Ge(T){T?At(i.SCISSOR_TEST):_t(i.SCISSOR_TEST)}function ze(T){T===void 0&&(T=i.TEXTURE0+J-1),Z!==T&&(i.activeTexture(T),Z=T)}function I(T,X,tt){tt===void 0&&(Z===null?tt=i.TEXTURE0+J-1:tt=Z);let nt=gt[tt];nt===void 0&&(nt={type:void 0,texture:void 0},gt[tt]=nt),(nt.type!==T||nt.texture!==X)&&(Z!==tt&&(i.activeTexture(tt),Z=tt),i.bindTexture(T,X||St[T]),nt.type=T,nt.texture=X)}function ke(){let T=gt[Z];T!==void 0&&T.type!==void 0&&(i.bindTexture(T.type,null),T.type=void 0,T.texture=void 0)}function se(){try{i.compressedTexImage2D(...arguments)}catch(T){Dt("WebGLState:",T)}}function re(){try{i.compressedTexImage3D(...arguments)}catch(T){Dt("WebGLState:",T)}}function rt(){try{i.texSubImage2D(...arguments)}catch(T){Dt("WebGLState:",T)}}function de(){try{i.texSubImage3D(...arguments)}catch(T){Dt("WebGLState:",T)}}function Ct(){try{i.compressedTexSubImage2D(...arguments)}catch(T){Dt("WebGLState:",T)}}function Ft(){try{i.compressedTexSubImage3D(...arguments)}catch(T){Dt("WebGLState:",T)}}function E(){try{i.texStorage2D(...arguments)}catch(T){Dt("WebGLState:",T)}}function B(){try{i.texStorage3D(...arguments)}catch(T){Dt("WebGLState:",T)}}function _(){try{i.texImage2D(...arguments)}catch(T){Dt("WebGLState:",T)}}function $(){try{i.texImage3D(...arguments)}catch(T){Dt("WebGLState:",T)}}function K(T){return p[T]!==void 0?p[T]:i.getParameter(T)}function it(T,X){p[T]!==X&&(i.pixelStorei(T,X),p[T]=X)}function ot(T){j.equals(T)===!1&&(i.scissor(T.x,T.y,T.z,T.w),j.copy(T))}function Y(T){dt.equals(T)===!1&&(i.viewport(T.x,T.y,T.z,T.w),dt.copy(T))}function W(T,X){let tt=l.get(X);tt===void 0&&(tt=new WeakMap,l.set(X,tt));let nt=tt.get(T);nt===void 0&&(nt=i.getUniformBlockIndex(X,T.name),i.uniformBlockBinding(X,nt,nt),tt.set(T,nt))}function st(T,X,tt){let lt=l.get(X).get(T);c[lt]!==tt&&(i.bindBufferBase(i.UNIFORM_BUFFER,lt,tt),c[lt]=tt)}function Bt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},p={},Z=null,gt={},u={},c={},g=new WeakMap,m=[],w=null,d=!1,A=null,M=null,C=null,S=null,b=null,y=null,f=null,v=new Gt(0,0,0),F=0,R=!1,N=null,z=null,P=null,H=null,k=null,j.set(0,0,i.canvas.width,i.canvas.height),dt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:At,disable:_t,bindFramebuffer:he,getBoundFramebuffer:bt,drawBuffers:Kt,useProgram:ne,setBlending:ce,setMaterial:Oe,setFlipSided:ie,setCullFace:Je,setLineWidth:Ee,setPolygonOffset:Fe,setScissorTest:Ge,activeTexture:ze,bindTexture:I,unbindTexture:ke,compressedTexImage2D:se,compressedTexImage3D:re,texImage2D:_,texImage3D:$,pixelStorei:it,getParameter:K,updateUBOMapping:W,uniformBlockBinding:st,texStorage2D:E,texStorage3D:B,texSubImage2D:rt,texSubImage3D:de,compressedTexSubImage2D:Ct,compressedTexSubImage3D:Ft,scissor:ot,viewport:Y,reset:Bt}}function eg(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ht,h=new WeakMap,p=new Set,u,g=new WeakMap,m=new Set,w=new FinalizationRegistry(E=>m.delete(E)),d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function A(E,B){return d?new OffscreenCanvas(E,B):Ki("canvas")}function M(E,B,_){let $=1,K=Ft(E);if((K.width>_||K.height>_)&&($=_/Math.max(K.width,K.height)),$<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let it=Math.floor($*K.width),ot=Math.floor($*K.height);u===void 0&&(u=A(it,ot));let Y=B?A(it,ot):u;return Y.width=it,Y.height=ot,Y.getContext("2d").drawImage(E,0,0,it,ot),Tt("WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+it+"x"+ot+")."),Y}else return"data"in E&&Tt("WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),E;return E}function C(E){return E.type===je&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:E.generateMipmaps}function S(E){i.generateMipmap(E)}function b(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(E,B,_,$,K,it=!1){if(E!==null){if(i[E]!==void 0)return i[E];Tt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let ot;$&&(ot=t.get("EXT_texture_norm16"),ot||Tt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=B;if(B===i.RED&&(_===i.FLOAT&&(Y=i.R32F),_===i.HALF_FLOAT&&(Y=i.R16F),_===i.UNSIGNED_BYTE&&(Y=i.R8),_===i.UNSIGNED_SHORT&&ot&&(Y=ot.R16_EXT),_===i.SHORT&&ot&&(Y=ot.R16_SNORM_EXT)),B===i.RED_INTEGER&&(_===i.UNSIGNED_BYTE&&(Y=i.R8UI),_===i.UNSIGNED_SHORT&&(Y=i.R16UI),_===i.UNSIGNED_INT&&(Y=i.R32UI),_===i.BYTE&&(Y=i.R8I),_===i.SHORT&&(Y=i.R16I),_===i.INT&&(Y=i.R32I)),B===i.RG&&(_===i.FLOAT&&(Y=i.RG32F),_===i.HALF_FLOAT&&(Y=i.RG16F),_===i.UNSIGNED_BYTE&&(Y=i.RG8),_===i.UNSIGNED_SHORT&&ot&&(Y=ot.RG16_EXT),_===i.SHORT&&ot&&(Y=ot.RG16_SNORM_EXT)),B===i.RG_INTEGER&&(_===i.UNSIGNED_BYTE&&(Y=i.RG8UI),_===i.UNSIGNED_SHORT&&(Y=i.RG16UI),_===i.UNSIGNED_INT&&(Y=i.RG32UI),_===i.BYTE&&(Y=i.RG8I),_===i.SHORT&&(Y=i.RG16I),_===i.INT&&(Y=i.RG32I)),B===i.RGB_INTEGER&&(_===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),_===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),_===i.UNSIGNED_INT&&(Y=i.RGB32UI),_===i.BYTE&&(Y=i.RGB8I),_===i.SHORT&&(Y=i.RGB16I),_===i.INT&&(Y=i.RGB32I)),B===i.RGBA_INTEGER&&(_===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),_===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),_===i.UNSIGNED_INT&&(Y=i.RGBA32UI),_===i.BYTE&&(Y=i.RGBA8I),_===i.SHORT&&(Y=i.RGBA16I),_===i.INT&&(Y=i.RGBA32I)),B===i.RGB&&(_===i.UNSIGNED_SHORT&&ot&&(Y=ot.RGB16_EXT),_===i.SHORT&&ot&&(Y=ot.RGB16_SNORM_EXT),_===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),_===i.UNSIGNED_INT_10F_11F_11F_REV&&(Y=i.R11F_G11F_B10F)),B===i.RGBA){let W=it?Wi:Vt.getTransfer(K);_===i.FLOAT&&(Y=i.RGBA32F),_===i.HALF_FLOAT&&(Y=i.RGBA16F),_===i.UNSIGNED_BYTE&&(Y=W===jt?i.SRGB8_ALPHA8:i.RGBA8),_===i.UNSIGNED_SHORT&&ot&&(Y=ot.RGBA16_EXT),_===i.SHORT&&ot&&(Y=ot.RGBA16_SNORM_EXT),_===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),_===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function f(E,B){let _;return E?B===null||B===on||B===li?_=i.DEPTH24_STENCIL8:B===je?_=i.DEPTH32F_STENCIL8:B===_i&&(_=i.DEPTH24_STENCIL8,Tt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):B===null||B===on||B===li?_=i.DEPTH_COMPONENT24:B===je?_=i.DEPTH_COMPONENT32F:B===_i&&(_=i.DEPTH_COMPONENT16),_}function v(E,B){return C(E)===!0||E.isFramebufferTexture&&E.minFilter!==ae&&E.minFilter!==Re?Math.log2(Math.max(B.width,B.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?B.mipmaps.length:1}function F(E){let B=new WeakRef(E);n.get(E).__ref=B,m.add(B),w.register(E,B,B)}function R(E){let B=n.get(E).__ref;B!==void 0&&(m.delete(B),w.unregister(B))}function N(E){P(E.target)}function z(E){H(E.target)}function P(E){E.removeEventListener("dispose",N),R(E),J(E),E.isVideoTexture&&h.delete(E),E.isHTMLTexture&&p.delete(E)}function H(E){E.removeEventListener("dispose",z),R(E),q(E)}function k(){for(let E of m){let B=E.deref();B!==void 0&&(B.isRenderTarget===!0?H(B):P(B))}m.clear(),p.clear()}function J(E){let B=n.get(E);if(B.__webglInit===void 0)return;let _=E.source,$=g.get(_);if($){let K=$[B.__cacheKey];K.usedTimes--,K.usedTimes===0&&G(E),Object.keys($).length===0&&g.delete(_)}n.remove(E)}function G(E){let B=n.get(E);i.deleteTexture(B.__webglTexture);let _=E.source,$=g.get(_);delete $[B.__cacheKey],o.memory.textures--}function q(E){let B=n.get(E);B.__depthDisposeCallback&&B.__depthDisposeCallback();let _=E.depthTexture;if(_&&_.renderTarget===E&&P(_),E.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(B.__webglFramebuffer[K]))for(let it=0;it<B.__webglFramebuffer[K].length;it++)i.deleteFramebuffer(B.__webglFramebuffer[K][it]);else i.deleteFramebuffer(B.__webglFramebuffer[K]);B.__webglDepthbuffer&&i.deleteRenderbuffer(B.__webglDepthbuffer[K])}else{if(Array.isArray(B.__webglFramebuffer))for(let K=0;K<B.__webglFramebuffer.length;K++)i.deleteFramebuffer(B.__webglFramebuffer[K]);else i.deleteFramebuffer(B.__webglFramebuffer);if(B.__webglDepthbuffer&&i.deleteRenderbuffer(B.__webglDepthbuffer),B.__webglMultisampledFramebuffer&&i.deleteFramebuffer(B.__webglMultisampledFramebuffer),B.__webglColorRenderbuffer)for(let K=0;K<B.__webglColorRenderbuffer.length;K++)B.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(B.__webglColorRenderbuffer[K]);B.__webglDepthRenderbuffer&&i.deleteRenderbuffer(B.__webglDepthRenderbuffer)}let $=E.textures;for(let K=0,it=$.length;K<it;K++){let ot=n.get($[K]);ot.__webglTexture&&(i.deleteTexture(ot.__webglTexture),o.memory.textures--),n.remove($[K])}n.remove(E)}let V=0;function Z(){V=0}function gt(){return V}function mt(E){V=E}function Ot(){let E=V;return E>=s.maxTextures&&Tt("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,E}function j(E){let B=[];return B.push(E.wrapS),B.push(E.wrapT),B.push(E.wrapR||0),B.push(E.magFilter),B.push(E.minFilter),B.push(E.anisotropy),B.push(E.internalFormat),B.push(E.format),B.push(E.type),B.push(E.generateMipmaps),B.push(E.mipmapsAutoUpdate),B.push(E.premultiplyAlpha),B.push(E.flipY),B.push(E.unpackAlignment),B.push(E.colorSpace),B.join()}function dt(E,B){let _=n.get(E);if(E.isVideoTexture&&de(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&_.__version!==E.version){let $=E.image;if($===null)Tt("WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)Tt("WebGLRenderer: Texture marked for update but image is incomplete");else{ce(_,E,B);return}}else E.isExternalTexture&&(_.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,_.__webglTexture,i.TEXTURE0+B)}function xt(E,B){let _=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&_.__version!==E.version){ce(_,E,B);return}else E.isExternalTexture&&(_.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,_.__webglTexture,i.TEXTURE0+B)}function St(E,B){let _=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&_.__version!==E.version){ce(_,E,B);return}e.bindTexture(i.TEXTURE_3D,_.__webglTexture,i.TEXTURE0+B)}function At(E,B){let _=n.get(E);if(E.version>0&&_.__version!==E.version){Oe(_,E,B);return}e.bindTexture(i.TEXTURE_CUBE_MAP,_.__webglTexture,i.TEXTURE0+B)}let _t={[dr]:i.REPEAT,[dn]:i.CLAMP_TO_EDGE,[Ar]:i.MIRRORED_REPEAT},he={[ae]:i.NEAREST,[kr]:i.NEAREST_MIPMAP_NEAREST,[Fa]:i.NEAREST_MIPMAP_LINEAR,[Re]:i.LINEAR,[Cl]:i.LINEAR_MIPMAP_NEAREST,[ci]:i.LINEAR_MIPMAP_LINEAR},bt={[Pl]:i.NEVER,[Va]:i.ALWAYS,[Fl]:i.LESS,[za]:i.LEQUAL,[_l]:i.EQUAL,[ka]:i.GEQUAL,[Ul]:i.GREATER,[Nl]:i.NOTEQUAL};function Kt(E,B){let _=B.magFilter,$=B.minFilter;if(B.type===je&&B.format!==gn&&B.format!==vn&&t.has("OES_texture_float_linear")===!1&&((_!==ae||$!==ae&&$!==kr)&&An("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),_=ae,$=$!==ae&&$!==Re&&B.mipmaps.length>0?kr:ae),i.texParameteri(E,i.TEXTURE_WRAP_S,_t[B.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,_t[B.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,_t[B.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,he[_]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,he[$]),B.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,bt[B.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(B.magFilter===ae||B.minFilter!==Fa&&B.minFilter!==ci||B.type===je&&t.has("OES_texture_float_linear")===!1)return;if(B.anisotropy>1||n.get(B).__currentAnisotropy){let K=t.get("EXT_texture_filter_anisotropic");i.texParameterf(E,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(B.anisotropy,s.getMaxAnisotropy())),n.get(B).__currentAnisotropy=B.anisotropy}}}function ne(E,B){let _=!1;E.__webglInit===void 0&&(E.__webglInit=!0,B.addEventListener("dispose",N),F(B));let $=B.source,K=g.get($);K===void 0&&(K={},g.set($,K));let it=j(B);if(it!==E.__cacheKey){K[it]===void 0&&(K[it]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,_=!0),K[it].usedTimes++;let ot=K[E.__cacheKey];ot!==void 0&&(K[E.__cacheKey].usedTimes--,ot.usedTimes===0&&G(B)),E.__cacheKey=it,E.__webglTexture=K[it].texture}return _}function zt(E,B,_){return Math.floor(Math.floor(E/_)/B)}function we(E,B,_,$){let it=E.updateRanges;if(it.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,B.width,B.height,_,$,B.data);else{it.sort((Bt,T)=>Bt.start-T.start);let ot=0;for(let Bt=1;Bt<it.length;Bt++){let T=it[ot],X=it[Bt],tt=T.start+T.count,nt=zt(X.start,B.width,4),lt=zt(T.start,B.width,4);X.start<=tt+1&&nt===lt&&zt(X.start+X.count-1,B.width,4)===nt?T.count=Math.max(T.count,X.start+X.count-T.start):(++ot,it[ot]=X)}it.length=ot+1;let Y=e.getParameter(i.UNPACK_ROW_LENGTH),W=e.getParameter(i.UNPACK_SKIP_PIXELS),st=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,B.width);for(let Bt=0,T=it.length;Bt<T;Bt++){let X=it[Bt],tt=Math.floor(X.start/4),nt=Math.ceil(X.count/4),lt=tt%B.width,ht=Math.floor(tt/B.width),Rt=nt,et=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,lt),e.pixelStorei(i.UNPACK_SKIP_ROWS,ht),e.texSubImage2D(i.TEXTURE_2D,0,lt,ht,Rt,et,_,$,B.data)}E.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Y),e.pixelStorei(i.UNPACK_SKIP_PIXELS,W),e.pixelStorei(i.UNPACK_SKIP_ROWS,st)}}function ce(E,B,_){let $=i.TEXTURE_2D;(B.isDataArrayTexture||B.isCompressedArrayTexture)&&($=i.TEXTURE_2D_ARRAY),B.isData3DTexture&&($=i.TEXTURE_3D);let K=ne(E,B),it=B.source;e.bindTexture($,E.__webglTexture,i.TEXTURE0+_);let ot=n.get(it);if(it.version!==ot.__version||K===!0){if(e.activeTexture(i.TEXTURE0+_),(typeof ImageBitmap<"u"&&B.image instanceof ImageBitmap)===!1){let et=Vt.getPrimaries(Vt.workingColorSpace),Ut=B.colorSpace===_n?null:Vt.getPrimaries(B.colorSpace),Mt=B.colorSpace===_n||et===Ut?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,B.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt)}e.pixelStorei(i.UNPACK_ALIGNMENT,B.unpackAlignment);let W=M(B.image,!1,s.maxTextureSize);W=Ct(B,W);let st=r.convert(B.format,B.colorSpace),Bt=r.convert(B.type),T=y(B.internalFormat,st,Bt,B.normalized,B.colorSpace,B.isVideoTexture);Kt($,B);let X,tt=B.mipmaps,nt=B.isVideoTexture!==!0,lt=ot.__version===void 0||K===!0,ht=it.dataReady,Rt=v(B,W);if(B.isDepthTexture)T=f(B.format===vn,B.type),lt&&(nt?e.texStorage2D(i.TEXTURE_2D,1,T,W.width,W.height):e.texImage2D(i.TEXTURE_2D,0,T,W.width,W.height,0,st,Bt,null));else if(B.isDataTexture)if(tt.length>0){nt&&lt&&e.texStorage2D(i.TEXTURE_2D,Rt,T,tt[0].width,tt[0].height);for(let et=0,Ut=tt.length;et<Ut;et++)X=tt[et],nt?ht&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,X.width,X.height,st,Bt,X.data):e.texImage2D(i.TEXTURE_2D,et,T,X.width,X.height,0,st,Bt,X.data);B.generateMipmaps=!1}else nt?(lt&&e.texStorage2D(i.TEXTURE_2D,Rt,T,W.width,W.height),ht&&we(B,W,st,Bt)):e.texImage2D(i.TEXTURE_2D,0,T,W.width,W.height,0,st,Bt,W.data);else if(B.isCompressedTexture)if(B.isCompressedArrayTexture){nt&&lt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Rt,T,tt[0].width,tt[0].height,W.depth);for(let et=0,Ut=tt.length;et<Ut;et++)if(X=tt[et],B.format!==cn)if(st!==null)if(nt){if(ht)if(B.layerUpdates.size>0){let Mt=qa(X.width,X.height,B.format,B.type);for(let ut of B.layerUpdates){let Nt=X.data.subarray(ut*Mt/X.data.BYTES_PER_ELEMENT,(ut+1)*Mt/X.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,ut,X.width,X.height,1,st,Nt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,X.width,X.height,W.depth,st,X.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,et,T,X.width,X.height,W.depth,0,X.data,0,0);else Tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else nt?ht&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,X.width,X.height,W.depth,st,Bt,X.data):e.texImage3D(i.TEXTURE_2D_ARRAY,et,T,X.width,X.height,W.depth,0,st,Bt,X.data);B.layerUpdates.size>0&&B.clearLayerUpdates()}else{nt&&lt&&e.texStorage2D(i.TEXTURE_2D,Rt,T,tt[0].width,tt[0].height);for(let et=0,Ut=tt.length;et<Ut;et++)X=tt[et],B.format!==cn?st!==null?nt?ht&&e.compressedTexSubImage2D(i.TEXTURE_2D,et,0,0,X.width,X.height,st,X.data):e.compressedTexImage2D(i.TEXTURE_2D,et,T,X.width,X.height,0,X.data):Tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):nt?ht&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,X.width,X.height,st,Bt,X.data):e.texImage2D(i.TEXTURE_2D,et,T,X.width,X.height,0,st,Bt,X.data)}else if(B.isDataArrayTexture)if(nt){if(lt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Rt,T,W.width,W.height,W.depth),ht)if(B.layerUpdates.size>0){let et=qa(W.width,W.height,B.format,B.type);for(let Ut of B.layerUpdates){let Mt=W.data.subarray(Ut*et/W.data.BYTES_PER_ELEMENT,(Ut+1)*et/W.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ut,W.width,W.height,1,st,Bt,Mt)}B.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,W.width,W.height,W.depth,st,Bt,W.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,T,W.width,W.height,W.depth,0,st,Bt,W.data);else if(B.isData3DTexture)nt?(lt&&e.texStorage3D(i.TEXTURE_3D,Rt,T,W.width,W.height,W.depth),ht&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,W.width,W.height,W.depth,st,Bt,W.data)):e.texImage3D(i.TEXTURE_3D,0,T,W.width,W.height,W.depth,0,st,Bt,W.data);else if(B.isFramebufferTexture){if(lt)if(nt)e.texStorage2D(i.TEXTURE_2D,Rt,T,W.width,W.height);else{let et=W.width,Ut=W.height;for(let Mt=0;Mt<Rt;Mt++)e.texImage2D(i.TEXTURE_2D,Mt,T,et,Ut,0,st,Bt,null),et>>=1,Ut>>=1}}else if(B.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let et=i.canvas;if(et.getAttribute("content")!=="drawable"&&et.setAttribute("content","drawable"),W.hasAttribute("drawable")||W.setAttribute("drawable",""),W.parentNode!==et){et.appendChild(W),p.add(B),et.onpaint=Nt=>{let ue=Nt.changedElements;for(let qe of p)ue.includes(qe.image)&&(qe.needsUpdate=!0)},et.requestPaint();return}let Ut;try{Ut=et.getElementImageDefaultSize(W)}catch(Nt){if(Nt.name!=="InvalidStateError")throw Nt;et.requestPaint();return}let Mt=Math.ceil(Ut.width),ut=Math.ceil(Ut.height);if(Mt===0||ut===0)return;(lt||E.__width!==Mt||E.__height!==ut)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Mt,ut,0,i.RGBA,i.UNSIGNED_BYTE,null),E.__width=Mt,E.__height=ut),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,W,{width:Mt,height:ut}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(tt.length>0){if(nt&&lt){let et=Ft(tt[0]);e.texStorage2D(i.TEXTURE_2D,Rt,T,et.width,et.height)}for(let et=0,Ut=tt.length;et<Ut;et++)X=tt[et],nt?ht&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,st,Bt,X):e.texImage2D(i.TEXTURE_2D,et,T,st,Bt,X);B.generateMipmaps=!1}else if(nt){if(lt){let et=Ft(W);e.texStorage2D(i.TEXTURE_2D,Rt,T,et.width,et.height)}ht&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,st,Bt,W)}else e.texImage2D(i.TEXTURE_2D,0,T,st,Bt,W);C(B)&&B.mipmapsAutoUpdate===!0&&S($),ot.__version=it.version,B.onUpdate&&B.onUpdate(B)}E.__version=B.version}function Oe(E,B,_){if(B.image.length!==6)return;let $=ne(E,B),K=B.source;e.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+_);let it=n.get(K);if(K.version!==it.__version||$===!0){e.activeTexture(i.TEXTURE0+_);let ot=Vt.getPrimaries(Vt.workingColorSpace),Y=B.colorSpace===_n?null:Vt.getPrimaries(B.colorSpace),W=B.colorSpace===_n||ot===Y?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,B.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,B.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,W);let st=B.isCompressedTexture||B.image[0].isCompressedTexture,Bt=B.image[0]&&B.image[0].isDataTexture,T=[];for(let ut=0;ut<6;ut++)!st&&!Bt?T[ut]=M(B.image[ut],!0,s.maxCubemapSize):T[ut]=Bt?B.image[ut].image:B.image[ut],T[ut]=Ct(B,T[ut]);let X=T[0],tt=r.convert(B.format,B.colorSpace),nt=r.convert(B.type),lt=y(B.internalFormat,tt,nt,B.normalized,B.colorSpace),ht=B.isVideoTexture!==!0,Rt=it.__version===void 0||$===!0,et=K.dataReady,Ut=v(B,X);Kt(i.TEXTURE_CUBE_MAP,B);let Mt;if(B.isDepthTexture){if(lt=f(B.format===vn,B.type),Rt)if(ht)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,lt,X.width,X.height);else for(let ut=0;ut<6;ut++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,lt,X.width,X.height,0,tt,nt,null)}else if(st){ht&&Rt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ut,lt,X.width,X.height);for(let ut=0;ut<6;ut++){Mt=T[ut].mipmaps;for(let Nt=0;Nt<Mt.length;Nt++){let ue=Mt[Nt];B.format!==cn?tt!==null?ht?et&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Nt,0,0,ue.width,ue.height,tt,ue.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Nt,lt,ue.width,ue.height,0,ue.data):Tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ht?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Nt,0,0,ue.width,ue.height,tt,nt,ue.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Nt,lt,ue.width,ue.height,0,tt,nt,ue.data)}}}else{if(Mt=B.mipmaps,ht&&Rt){Mt.length>0&&Ut++;let ut=Ft(T[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ut,lt,ut.width,ut.height)}for(let ut=0;ut<6;ut++)if(Bt){ht?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,T[ut].width,T[ut].height,tt,nt,T[ut].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,lt,T[ut].width,T[ut].height,0,tt,nt,T[ut].data);for(let Nt=0;Nt<Mt.length;Nt++){let qe=Mt[Nt].image[ut].image;ht?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Nt+1,0,0,qe.width,qe.height,tt,nt,qe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Nt+1,lt,qe.width,qe.height,0,tt,nt,qe.data)}}else{ht?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,tt,nt,T[ut]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,lt,tt,nt,T[ut]);for(let Nt=0;Nt<Mt.length;Nt++){let ue=Mt[Nt];ht?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Nt+1,0,0,tt,nt,ue.image[ut]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Nt+1,lt,tt,nt,ue.image[ut])}}}C(B)&&B.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),it.__version=K.version,B.onUpdate&&B.onUpdate(B)}E.__version=B.version}function ie(E,B,_,$,K,it){let ot=r.convert(_.format,_.colorSpace),Y=r.convert(_.type),W=y(_.internalFormat,ot,Y,_.normalized,_.colorSpace),st=n.get(B),Bt=n.get(_);if(Bt.__renderTarget=B,!st.__hasExternalTextures){let T=Math.max(1,B.width>>it),X=Math.max(1,B.height>>it);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?e.texImage3D(K,it,W,T,X,B.depth,0,ot,Y,null):e.texImage2D(K,it,W,T,X,0,ot,Y,null)}e.bindFramebuffer(i.FRAMEBUFFER,E),rt(B)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,$,K,Bt.__webglTexture,0,re(B)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,$,K,Bt.__webglTexture,it),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Je(E,B,_){if(i.bindRenderbuffer(i.RENDERBUFFER,E),B.depthBuffer){let $=B.depthTexture,K=$&&$.isDepthTexture?$.type:null,it=f(B.stencilBuffer,K),ot=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;rt(B)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,re(B),it,B.width,B.height):_?i.renderbufferStorageMultisample(i.RENDERBUFFER,re(B),it,B.width,B.height):i.renderbufferStorage(i.RENDERBUFFER,it,B.width,B.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ot,i.RENDERBUFFER,E)}else{let $=B.textures;for(let K=0;K<$.length;K++){let it=$[K],ot=r.convert(it.format,it.colorSpace),Y=r.convert(it.type),W=y(it.internalFormat,ot,Y,it.normalized,it.colorSpace);rt(B)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,re(B),W,B.width,B.height):_?i.renderbufferStorageMultisample(i.RENDERBUFFER,re(B),W,B.width,B.height):i.renderbufferStorage(i.RENDERBUFFER,W,B.width,B.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ee(E,B,_){let $=B.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,E),!(B.depthTexture&&B.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let K=n.get(B.depthTexture);K.__renderTarget=B;let it=$?B.depthTexture.image[0]:B.depthTexture.image;(!K.__webglTexture||it.width!==B.width||it.height!==B.height)&&(it.width=B.width,it.height=B.height,B.depthTexture.needsUpdate=!0),$?At(B.depthTexture,0):dt(B.depthTexture,0);let ot=K.__webglTexture,Y=re(B),W=$?i.TEXTURE_CUBE_MAP_POSITIVE_X+_:i.TEXTURE_2D,st=B.depthTexture.format===vn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(B.depthTexture.format===gn)rt(B)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,W,ot,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,st,W,ot,0);else if(B.depthTexture.format===vn)rt(B)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,W,ot,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,st,W,ot,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Fe(E){let B=n.get(E),_=E.isWebGLCubeRenderTarget===!0;if(B.__boundDepthTexture!==E.depthTexture){let $=E.depthTexture;if(B.__depthDisposeCallback&&B.__depthDisposeCallback(),$){let K=()=>{delete B.__boundDepthTexture,delete B.__depthDisposeCallback,$.removeEventListener("dispose",K)};$.addEventListener("dispose",K),B.__depthDisposeCallback=K}B.__boundDepthTexture=$}if(E.depthTexture&&!B.__autoAllocateDepthBuffer)if(_)for(let $=0;$<6;$++)Ee(B.__webglFramebuffer[$],E,$);else E.texture.mipmaps.length>0?Ee(B.__webglFramebuffer[0],E,0):Ee(B.__webglFramebuffer,E,0);else if(_){B.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(i.FRAMEBUFFER,B.__webglFramebuffer[$]),B.__webglDepthbuffer[$]===void 0)B.__webglDepthbuffer[$]=i.createRenderbuffer(),Je(B.__webglDepthbuffer[$],E,!1);else{let K=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=B.__webglDepthbuffer[$];i.bindRenderbuffer(i.RENDERBUFFER,it),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,it)}}else if(E.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,B.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,B.__webglFramebuffer),B.__webglDepthbuffer===void 0)B.__webglDepthbuffer=i.createRenderbuffer(),Je(B.__webglDepthbuffer,E,!1);else{let K=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=B.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,it),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,it)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ge(E,B,_){let $=n.get(E);B!==void 0&&ie($.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),_!==void 0&&Fe(E)}function ze(E){let B=E.texture,_=n.get(E),$=n.get(B);E.addEventListener("dispose",z),F(E);let K=E.textures,it=E.isWebGLCubeRenderTarget===!0,ot=K.length>1;if(ot||($.__webglTexture===void 0&&($.__webglTexture=i.createTexture()),$.__version=B.version,o.memory.textures++),it){_.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(B.mipmaps.length>0){_.__webglFramebuffer[Y]=[];for(let W=0;W<B.mipmaps.length;W++)_.__webglFramebuffer[Y][W]=i.createFramebuffer()}else _.__webglFramebuffer[Y]=i.createFramebuffer()}else{if(B.mipmaps.length>0){_.__webglFramebuffer=[];for(let Y=0;Y<B.mipmaps.length;Y++)_.__webglFramebuffer[Y]=i.createFramebuffer()}else _.__webglFramebuffer=i.createFramebuffer();if(ot)for(let Y=0,W=K.length;Y<W;Y++){let st=n.get(K[Y]);st.__webglTexture===void 0&&(st.__webglTexture=i.createTexture(),o.memory.textures++)}if(E.samples>0&&rt(E)===!1){_.__webglMultisampledFramebuffer=i.createFramebuffer(),_.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,_.__webglMultisampledFramebuffer);for(let Y=0;Y<K.length;Y++){let W=K[Y];_.__webglColorRenderbuffer[Y]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,_.__webglColorRenderbuffer[Y]);let st=r.convert(W.format,W.colorSpace),Bt=r.convert(W.type),T=y(W.internalFormat,st,Bt,W.normalized,W.colorSpace,E.isXRRenderTarget===!0),X=re(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,X,T,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Y,i.RENDERBUFFER,_.__webglColorRenderbuffer[Y])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(_.__webglDepthRenderbuffer=i.createRenderbuffer(),Je(_.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(it){e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture),Kt(i.TEXTURE_CUBE_MAP,B);for(let Y=0;Y<6;Y++)if(B.mipmaps.length>0)for(let W=0;W<B.mipmaps.length;W++)ie(_.__webglFramebuffer[Y][W],E,B,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,W);else ie(_.__webglFramebuffer[Y],E,B,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);C(B)?S(i.TEXTURE_CUBE_MAP):B.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,B.mipmaps.length-1),e.unbindTexture()}else if(ot){for(let Y=0,W=K.length;Y<W;Y++){let st=K[Y],Bt=n.get(st),T=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(T=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(T,Bt.__webglTexture),Kt(T,st),ie(_.__webglFramebuffer,E,st,i.COLOR_ATTACHMENT0+Y,T,0),C(st)&&S(T)}e.unbindTexture()}else{let Y=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(Y=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Y,$.__webglTexture),Kt(Y,B),B.mipmaps.length>0)for(let W=0;W<B.mipmaps.length;W++)ie(_.__webglFramebuffer[W],E,B,i.COLOR_ATTACHMENT0,Y,W);else ie(_.__webglFramebuffer,E,B,i.COLOR_ATTACHMENT0,Y,0);C(B)?S(Y):B.mipmaps.length>0&&i.texParameteri(Y,i.TEXTURE_MAX_LEVEL,B.mipmaps.length-1),e.unbindTexture()}E.depthBuffer&&Fe(E)}function I(E){let B=E.textures;for(let _=0,$=B.length;_<$;_++){let K=B[_];if(C(K)&&K.mipmapsAutoUpdate===!0){let it=b(E),ot=n.get(K).__webglTexture;e.bindTexture(it,ot),S(it),e.unbindTexture()}}}let ke=[];function se(E){if(E.samples>0){if(rt(E)===!1){let B=E.textures,_=E.width,$=E.height,K=i.COLOR_BUFFER_BIT,it=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=n.get(E),Y=B.length>1;if(Y)for(let st=0;st<B.length;st++)e.bindFramebuffer(i.FRAMEBUFFER,ot.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ot.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ot.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ot.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ot.__webglFramebuffer);for(let st=0;st<B.length;st++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),Y){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ot.__webglColorRenderbuffer[st]);let Bt=n.get(B[st]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Bt,0)}i.blitFramebuffer(0,0,_,$,0,0,_,$,K,i.NEAREST),c===!0&&(ke.length=0,ke.push(i.COLOR_ATTACHMENT0+st),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&ke.push(it),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ke))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Y)for(let st=0;st<B.length;st++){e.bindFramebuffer(i.FRAMEBUFFER,ot.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.RENDERBUFFER,ot.__webglColorRenderbuffer[st]);let Bt=n.get(B[st]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ot.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.TEXTURE_2D,Bt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ot.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&c){let B=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[B])}}}function re(E){return Math.min(s.maxSamples,E.samples)}function rt(E){let B=n.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&B.__useRenderToTexture!==!1}function de(E){let B=o.render.frame;h.get(E)!==B&&(h.set(E,B),E.update())}function Ct(E,B){let _=E.colorSpace,$=E.format,K=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||_!==Yi&&_!==_n&&(Vt.getTransfer(_)===jt?($!==cn||K!==He)&&Tt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Dt("WebGLTextures: Unsupported texture color space:",_)),B}function Ft(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(l.width=E.naturalWidth||E.width,l.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(l.width=E.displayWidth,l.height=E.displayHeight):(l.width=E.width,l.height=E.height),l}this.allocateTextureUnit=Ot,this.resetTextureUnits=Z,this.getTextureUnits=gt,this.setTextureUnits=mt,this.setTexture2D=dt,this.setTexture2DArray=xt,this.setTexture3D=St,this.setTextureCube=At,this.rebindTextures=Ge,this.setupRenderTarget=ze,this.updateRenderTargetMipmap=I,this.updateMultisampleRenderTarget=se,this.setupDepthRenderbuffer=Fe,this.setupFrameBufferTexture=ie,this.useMultisampledRTT=rt,this.dispose=k}function ng(i,t){function e(n,s=_n){let r,o=Vt.getTransfer(s);if(n===He)return i.UNSIGNED_BYTE;if(n===Xr)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Yr)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Na)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Qa)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===_a)return i.BYTE;if(n===Ua)return i.SHORT;if(n===_i)return i.UNSIGNED_SHORT;if(n===Vr)return i.INT;if(n===on)return i.UNSIGNED_INT;if(n===je)return i.FLOAT;if(n===an)return i.HALF_FLOAT;if(n===La)return i.ALPHA;if(n===Ha)return i.RGB;if(n===cn)return i.RGBA;if(n===gn)return i.DEPTH_COMPONENT;if(n===vn)return i.DEPTH_STENCIL;if(n===Oa)return i.RED;if(n===Wr)return i.RED_INTEGER;if(n===Jn)return i.RG;if(n===jr)return i.RG_INTEGER;if(n===Kr)return i.RGBA_INTEGER;if(n===ds||n===As||n===ps||n===gs)if(o===jt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ds)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===As)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ps)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===gs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ds)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===As)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ps)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===gs)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Jr||n===qr||n===Zr||n===$r)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Jr)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===qr)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Zr)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===$r)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===to||n===eo||n===no||n===io||n===so||n===ms||n===ro)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===to||n===eo)return o===jt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===no)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===io)return r.COMPRESSED_R11_EAC;if(n===so)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ms)return r.COMPRESSED_RG11_EAC;if(n===ro)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===oo||n===ao||n===co||n===lo||n===ho||n===uo||n===fo||n===Ao||n===po||n===go||n===mo||n===Bo||n===xo||n===wo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===oo)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ao)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===co)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===lo)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ho)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===uo)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===fo)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ao)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===po)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===go)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===mo)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Bo)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===xo)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===wo)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Eo||n===vo||n===Mo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Eo)return o===jt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===vo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Mo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===yo||n===So||n===Bs||n===To)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===yo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===So)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Bs)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===To)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===li?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var ig=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,sg=`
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

}`,ac=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new rs(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ge({vertexShader:ig,fragmentShader:sg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new We(new os(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},cc=class extends mn{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,p=null,u=null,g=null,m=null,w=typeof XRWebGLBinding<"u",d=new ac,A={},M=e.getContextAttributes(),C=null,S=null,b=[],y=[],f=new Ht,v=null,F=null,R=new Te;R.viewport=new ee;let N=new Te;N.viewport=new ee;let z=[R,N],P=new zr,H=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let dt=b[j];return dt===void 0&&(dt=new Ci,b[j]=dt),dt.getTargetRaySpace()},this.getControllerGrip=function(j){let dt=b[j];return dt===void 0&&(dt=new Ci,b[j]=dt),dt.getGripSpace()},this.getHand=function(j){let dt=b[j];return dt===void 0&&(dt=new Ci,b[j]=dt),dt.getHandSpace()};function J(j){let dt=y.indexOf(j.inputSource);if(dt===-1)return;let xt=b[dt];xt!==void 0&&(xt.update(j.inputSource,j.frame,l||o),xt.dispatchEvent({type:j.type,data:j.inputSource}))}function G(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",q);for(let j=0;j<b.length;j++){let dt=y[j];dt!==null&&(y[j]=null,b[j].disconnect(dt))}H=null,k=null,d.reset();for(let j in A)delete A[j];if(t.setRenderTarget(C),g=null,u=null,p=null,s=null,S=null,Ot.stop(),n.isPresenting=!1,t.setPixelRatio(v),t.setSize(f.width,f.height,!1),F!==null){let j=F.camera;j.fov=F.fov,j.zoom=F.zoom,j.updateProjectionMatrix(),F=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&Tt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,n.isPresenting===!0&&Tt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return u!==null?u:g},this.getBinding=function(){return p===null&&w&&(p=new XRWebGLBinding(s,e)),p},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(C=t.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",G),s.addEventListener("inputsourceschange",q),M.xrCompatible!==!0&&await e.makeXRCompatible(),v=t.getPixelRatio(),t.getSize(f),w&&"createProjectionLayer"in XRWebGLBinding.prototype){let xt=null,St=null,At=null;M.depth&&(At=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,xt=M.stencil?vn:gn,St=M.stencil?li:on);let _t={colorFormat:e.RGBA8,depthFormat:At,scaleFactor:r};p=this.getBinding(),u=p.createProjectionLayer(_t),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),S=new Qe(u.textureWidth,u.textureHeight,{format:cn,type:He,depthTexture:new Pn(u.textureWidth,u.textureHeight,St,void 0,void 0,void 0,void 0,void 0,void 0,xt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let xt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,e,xt),s.updateRenderState({baseLayer:g}),t.setPixelRatio(1),t.setSize(g.framebufferWidth,g.framebufferHeight,!1),S=new Qe(g.framebufferWidth,g.framebufferHeight,{format:cn,type:He,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Ot.setContext(s),Ot.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function q(j){for(let dt=0;dt<j.removed.length;dt++){let xt=j.removed[dt],St=y.indexOf(xt);St>=0&&(y[St]=null,b[St].disconnect(xt))}for(let dt=0;dt<j.added.length;dt++){let xt=j.added[dt],St=y.indexOf(xt);if(St===-1){for(let _t=0;_t<b.length;_t++)if(_t>=y.length){y.push(xt),St=_t;break}else if(y[_t]===null){y[_t]=xt,St=_t;break}if(St===-1)break}let At=b[St];At&&At.connect(xt)}}function V(j,dt){dt===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(dt.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let dt=j.near,xt=j.far;d.texture!==null&&(d.depthNear>0&&(dt=d.depthNear),d.depthFar>0&&(xt=d.depthFar)),P.near=N.near=R.near=dt,P.far=N.far=R.far=xt,(H!==P.near||k!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),H=P.near,k=P.far),P.layers.mask=j.layers.mask|6,R.layers.mask=P.layers.mask&-5,N.layers.mask=P.layers.mask&-3;let St=j.parent,At=P.cameras;V(P,St);for(let _t=0;_t<At.length;_t++)V(At[_t],St);P.projectionMatrix.copy(R.projectionMatrix),P.projectionMatrixInverse.copy(R.projectionMatrixInverse),F===null&&j.isPerspectiveCamera&&(F={camera:j,fov:j.fov,zoom:j.zoom}),Z(j,P,St)};function Z(j,dt,xt){xt===null?j.matrix.copy(dt.matrixWorld):(j.matrix.copy(xt.matrixWorld),j.matrix.invert(),j.matrix.multiply(dt.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(dt.projectionMatrix),j.projectionMatrixInverse.copy(dt.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=gr*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(u===null&&g===null))return c},this.setFoveation=function(j){c=j,u!==null&&(u.fixedFoveation=j),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=j)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(P)},this.getCameraTexture=function(j){return A[j]};let gt=null;function mt(j,dt){if(h=dt.getViewerPose(l||o),m=dt,h!==null){let xt=h.views;g!==null&&(t.setRenderTargetFramebuffer(S,g.framebuffer),t.setRenderTarget(S));let St=!1;xt.length!==P.cameras.length&&(P.cameras.length=0,St=!0);for(let bt=0;bt<xt.length;bt++){let Kt=xt[bt],ne=null;if(g!==null)ne=g.getViewport(Kt);else{let we=p.getViewSubImage(u,Kt);ne=we.viewport,bt===0&&(t.setRenderTargetTextures(S,we.colorTexture,we.depthStencilTexture),t.setRenderTarget(S))}let zt=z[bt];zt===void 0&&(zt=new Te,zt.layers.enable(bt),zt.viewport=new ee,z[bt]=zt),zt.matrix.fromArray(Kt.transform.matrix),zt.matrix.decompose(zt.position,zt.quaternion,zt.scale),zt.projectionMatrix.fromArray(Kt.projectionMatrix),zt.projectionMatrixInverse.copy(zt.projectionMatrix).invert(),zt.viewport.set(ne.x,ne.y,ne.width,ne.height),bt===0&&(P.matrix.copy(zt.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),St===!0&&P.cameras.push(zt)}let At=s.enabledFeatures;if(At&&At.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&w){p=n.getBinding();let bt=p.getDepthInformation(xt[0]);bt&&bt.isValid&&bt.texture&&d.init(bt,s.renderState)}if(At&&At.includes("camera-access")&&w){t.state.unbindTexture(),p=n.getBinding();for(let bt=0;bt<xt.length;bt++){let Kt=xt[bt].camera;if(Kt){let ne=A[Kt];ne||(ne=new rs,A[Kt]=ne);let zt=p.getCameraImage(Kt);ne.sourceTexture=zt}}}}for(let xt=0;xt<b.length;xt++){let St=y[xt],At=b[xt];St!==null&&At!==void 0&&At.update(St,dt,l||o)}gt&&gt(j,dt),dt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:dt}),m=null}let Ot=new dh;Ot.setAnimationLoop(mt),this.setAnimationLoop=function(j){gt=j},this.dispose=function(){}}},rg=new oe,Mh=new Pt;Mh.set(-1,0,0,0,1,0,0,0,1);function og(i,t){function e(d,A){d.matrixAutoUpdate===!0&&d.updateMatrix(),A.value.copy(d.matrix)}function n(d,A){A.color.getRGB(d.fogColor.value,ja(i)),A.isFog?(d.fogNear.value=A.near,d.fogFar.value=A.far):A.isFogExp2&&(d.fogDensity.value=A.density)}function s(d,A,M,C,S){A.isNodeMaterial?A.uniformsNeedUpdate=!1:A.isMeshBasicMaterial?r(d,A):A.isMeshLambertMaterial?(r(d,A),A.envMap&&(d.envMapIntensity.value=A.envMapIntensity)):A.isMeshToonMaterial?(r(d,A),p(d,A)):A.isMeshPhongMaterial?(r(d,A),h(d,A),A.envMap&&(d.envMapIntensity.value=A.envMapIntensity)):A.isMeshStandardMaterial?(r(d,A),u(d,A),A.isMeshPhysicalMaterial&&g(d,A,S)):A.isMeshMatcapMaterial?(r(d,A),m(d,A)):A.isMeshDepthMaterial?r(d,A):A.isMeshDistanceMaterial?(r(d,A),w(d,A)):A.isMeshNormalMaterial?r(d,A):A.isLineBasicMaterial?(o(d,A),A.isLineDashedMaterial&&a(d,A)):A.isPointsMaterial?c(d,A,M,C):A.isSpriteMaterial?l(d,A):A.isShadowMaterial?(d.color.value.copy(A.color),d.opacity.value=A.opacity):A.isShaderMaterial&&(A.uniformsNeedUpdate=!1)}function r(d,A){d.opacity.value=A.opacity,A.color&&d.diffuse.value.copy(A.color),A.emissive&&d.emissive.value.copy(A.emissive).multiplyScalar(A.emissiveIntensity),A.map&&(d.map.value=A.map,e(A.map,d.mapTransform)),A.alphaMap&&(d.alphaMap.value=A.alphaMap,e(A.alphaMap,d.alphaMapTransform)),A.bumpMap&&(d.bumpMap.value=A.bumpMap,e(A.bumpMap,d.bumpMapTransform),d.bumpScale.value=A.bumpScale,A.side===De&&(d.bumpScale.value*=-1)),A.normalMap&&(d.normalMap.value=A.normalMap,e(A.normalMap,d.normalMapTransform),d.normalScale.value.copy(A.normalScale),A.side===De&&d.normalScale.value.negate()),A.displacementMap&&(d.displacementMap.value=A.displacementMap,e(A.displacementMap,d.displacementMapTransform),d.displacementScale.value=A.displacementScale,d.displacementBias.value=A.displacementBias),A.emissiveMap&&(d.emissiveMap.value=A.emissiveMap,e(A.emissiveMap,d.emissiveMapTransform)),A.specularMap&&(d.specularMap.value=A.specularMap,e(A.specularMap,d.specularMapTransform)),A.alphaTest>0&&(d.alphaTest.value=A.alphaTest);let M=t.get(A),C=M.envMap,S=M.envMapRotation;C&&(d.envMap.value=C,d.envMapRotation.value.setFromMatrix4(rg.makeRotationFromEuler(S)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(Mh),d.reflectivity.value=A.reflectivity,d.ior.value=A.ior,d.refractionRatio.value=A.refractionRatio),A.lightMap&&(d.lightMap.value=A.lightMap,d.lightMapIntensity.value=A.lightMapIntensity,e(A.lightMap,d.lightMapTransform)),A.aoMap&&(d.aoMap.value=A.aoMap,d.aoMapIntensity.value=A.aoMapIntensity,e(A.aoMap,d.aoMapTransform))}function o(d,A){d.diffuse.value.copy(A.color),d.opacity.value=A.opacity,A.map&&(d.map.value=A.map,e(A.map,d.mapTransform))}function a(d,A){d.dashSize.value=A.dashSize,d.totalSize.value=A.dashSize+A.gapSize,d.scale.value=A.scale}function c(d,A,M,C){d.diffuse.value.copy(A.color),d.opacity.value=A.opacity,d.size.value=A.size*M,d.scale.value=C*.5,A.map&&(d.map.value=A.map,e(A.map,d.uvTransform)),A.alphaMap&&(d.alphaMap.value=A.alphaMap,e(A.alphaMap,d.alphaMapTransform)),A.alphaTest>0&&(d.alphaTest.value=A.alphaTest)}function l(d,A){d.diffuse.value.copy(A.color),d.opacity.value=A.opacity,d.rotation.value=A.rotation,A.map&&(d.map.value=A.map,e(A.map,d.mapTransform)),A.alphaMap&&(d.alphaMap.value=A.alphaMap,e(A.alphaMap,d.alphaMapTransform)),A.alphaTest>0&&(d.alphaTest.value=A.alphaTest)}function h(d,A){d.specular.value.copy(A.specular),d.shininess.value=Math.max(A.shininess,1e-4)}function p(d,A){A.gradientMap&&(d.gradientMap.value=A.gradientMap)}function u(d,A){d.metalness.value=A.metalness,A.metalnessMap&&(d.metalnessMap.value=A.metalnessMap,e(A.metalnessMap,d.metalnessMapTransform)),d.roughness.value=A.roughness,A.roughnessMap&&(d.roughnessMap.value=A.roughnessMap,e(A.roughnessMap,d.roughnessMapTransform)),A.envMap&&(d.envMapIntensity.value=A.envMapIntensity)}function g(d,A,M){d.ior.value=A.ior,A.diffuseRoughness>0&&(d.diffuseRoughness.value=A.diffuseRoughness,A.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=A.diffuseRoughnessMap,e(A.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),A.sheen>0&&(d.sheenColor.value.copy(A.sheenColor).multiplyScalar(A.sheen),d.sheenRoughness.value=A.sheenRoughness,A.sheenColorMap&&(d.sheenColorMap.value=A.sheenColorMap,e(A.sheenColorMap,d.sheenColorMapTransform)),A.sheenRoughnessMap&&(d.sheenRoughnessMap.value=A.sheenRoughnessMap,e(A.sheenRoughnessMap,d.sheenRoughnessMapTransform))),A.clearcoat>0&&(d.clearcoat.value=A.clearcoat,d.clearcoatRoughness.value=A.clearcoatRoughness,A.clearcoatMap&&(d.clearcoatMap.value=A.clearcoatMap,e(A.clearcoatMap,d.clearcoatMapTransform)),A.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=A.clearcoatRoughnessMap,e(A.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),A.clearcoatNormalMap&&(d.clearcoatNormalMap.value=A.clearcoatNormalMap,e(A.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(A.clearcoatNormalScale),A.side===De&&d.clearcoatNormalScale.value.negate())),A.dispersion>0&&(d.dispersion.value=A.dispersion),A.retroreflectivity>0&&(d.retroreflectivity.value=A.retroreflectivity),A.iridescence>0&&(d.iridescence.value=A.iridescence,d.iridescenceIOR.value=A.iridescenceIOR,d.iridescenceThicknessMinimum.value=A.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=A.iridescenceThicknessMaximum,A.iridescenceMap&&(d.iridescenceMap.value=A.iridescenceMap,e(A.iridescenceMap,d.iridescenceMapTransform)),A.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=A.iridescenceThicknessMap,e(A.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),A.transmission>0&&(d.transmission.value=A.transmission,d.transmissionSamplerMap.value=M.texture,d.transmissionSamplerSize.value.set(M.width,M.height),A.transmissionMap&&(d.transmissionMap.value=A.transmissionMap,e(A.transmissionMap,d.transmissionMapTransform)),d.thickness.value=A.thickness,A.thicknessMap&&(d.thicknessMap.value=A.thicknessMap,e(A.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=A.attenuationDistance,d.attenuationColor.value.copy(A.attenuationColor)),A.anisotropy>0&&(d.anisotropyVector.value.set(A.anisotropy*Math.cos(A.anisotropyRotation),A.anisotropy*Math.sin(A.anisotropyRotation)),A.anisotropyMap&&(d.anisotropyMap.value=A.anisotropyMap,e(A.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=A.specularIntensity,d.specularColor.value.copy(A.specularColor),A.specularColorMap&&(d.specularColorMap.value=A.specularColorMap,e(A.specularColorMap,d.specularColorMapTransform)),A.specularIntensityMap&&(d.specularIntensityMap.value=A.specularIntensityMap,e(A.specularIntensityMap,d.specularIntensityMapTransform))}function m(d,A){A.matcap&&(d.matcap.value=A.matcap)}function w(d,A){let M=t.get(A).light;d.referencePosition.value.setFromMatrixPosition(M.matrixWorld),d.nearDistance.value=M.shadow.camera.near,d.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ag(i,t,e,n){let s={},r={};function o(M,C){let S=C.program;n.uniformBlockBinding(M,S,s[M.id])}function a(M,C){let S=s[M.id];S===void 0&&(m(M),S=c(M),s[M.id]=S,M.addEventListener("dispose",d));let b=C.program;n.updateUBOMapping(M,b);let y=t.render.frame;r[M.id]!==y&&(l(M),r[M.id]=y)}function c(M){let C=i.createBuffer(),S=M.__size,b=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,C),i.bufferData(i.UNIFORM_BUFFER,S,b),i.bindBuffer(i.UNIFORM_BUFFER,null),C}function l(M){let C=s[M.id],S=M.uniforms,b=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,C);for(let y=0,f=S.length;y<f;y++){let v=S[y];if(Array.isArray(v))for(let F=0,R=v.length;F<R;F++)h(v[F],y,F,b);else h(v,y,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(M,C,S,b){if(u(M,C,S,b)===!0){let y=M.__offset,f=M.value;if(Array.isArray(f)){let v=0;for(let F=0;F<f.length;F++){let R=f[F],N=w(R,!0);p(R,M.__data,v),v+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else p(f,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,y,M.__data)}}function p(M,C,S){typeof M=="number"||typeof M=="boolean"?C[S]=M:M.isMatrix3?(C[S]=M.elements[0],C[S+1]=M.elements[1],C[S+2]=M.elements[2],C[S+3]=0,C[S+4]=M.elements[3],C[S+5]=M.elements[4],C[S+6]=M.elements[5],C[S+7]=0,C[S+8]=M.elements[6],C[S+9]=M.elements[7],C[S+10]=M.elements[8],C[S+11]=0):ArrayBuffer.isView(M)?C.set(M.subarray(0,C.length-S),S):M.toArray(C,S)}function u(M,C,S,b){let y=M.value,f=C+"_"+S;if(Array.isArray(y)){b[f]===void 0&&(b[f]=[]);let v=b[f],F=!1;for(let R=0;R<y.length;R++)g(y[R],v,R)===!0&&(F=!0);return F}return g(y,b,f)}function g(M,C,S){if(C[S]===void 0)return typeof M=="number"||typeof M=="boolean"?C[S]=M:ArrayBuffer.isView(M)?C[S]=M.slice():C[S]=M.clone(),!0;{let b=C[S];if(typeof M=="number"||typeof M=="boolean"){if(b!==M)return C[S]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(b.equals(M)===!1)return b.copy(M),!0}}return!1}function m(M){let C=M.uniforms,S=0,b=16;for(let f=0,v=C.length;f<v;f++){let F=Array.isArray(C[f])?C[f]:[C[f]];for(let R=0,N=F.length;R<N;R++){let z=F[R],P=Array.isArray(z.value)?z.value:[z.value],H=Array.isArray(C[f])||Array.isArray(z.value),k=S;for(let G=0,q=P.length;G<q;G++){let V=P[G],Z=w(V,H),gt=S%b,mt=gt%Z.boundary,Ot=gt+mt;S+=mt,Ot!==0&&b-Ot<Z.storage&&(S+=b-Ot),G===0&&(k=S),S+=Z.storage}let J=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new J((S-k)/Float32Array.BYTES_PER_ELEMENT),z.__offset=k}}let y=S%b;return y>0&&(S+=b-y),M.__size=S,M.__cache={},this}function w(M,C){let S={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(S.boundary=4,S.storage=4):M.isVector2?(S.boundary=8,S.storage=8):M.isVector3||M.isColor?(S.boundary=16,S.storage=12):M.isVector4?(S.boundary=16,S.storage=16):M.isMatrix3?(S.boundary=16,S.storage=48):M.isMatrix4?(S.boundary=16,S.storage=64):M.isTexture?Tt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(S.boundary=16,S.storage=M.byteLength):Tt("WebGLRenderer: Unsupported uniform value type.",M),C===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function d(M){let C=M.target;C.removeEventListener("dispose",d),i.deleteBuffer(s[C.id]),delete s[C.id],delete r[C.id]}function A(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:o,update:a,dispose:A}}var cg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Mn=null;function lg(){return Mn===null&&(Mn=new Er(cg,16,16,Jn,an),Mn.name="DFG_LUT",Mn.minFilter=Re,Mn.magFilter=Re,Mn.wrapS=dn,Mn.wrapT=dn,Mn.generateMipmaps=!1,Mn.needsUpdate=!0),Mn}var Fo=class{constructor(t={}){let{canvas:e=Ll(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:u=!1,outputBufferType:g=He}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let w=g,d=new Set([Kr,jr,Wr]),A=new Set([He,on,_i,li,Xr,Yr]),M=new Uint32Array(4),C=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,y=null,f=[],v=[],F=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=En,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,N=!1,z=null,P=null,H=null,k=null;this._outputColorSpace=Ne;let J=0,G=0,q=null,V=-1,Z=null,gt=new ee,mt=new ee,Ot=null,j=new Gt(0),dt=0,xt=e.width,St=e.height,At=1,_t=null,he=null,bt=new ee(0,0,xt,St),Kt=new ee(0,0,xt,St),ne=!1,zt=new ri,we=new vr,ce=!1,Oe=!1,ie=new oe,Je=new L,Ee=new ee,Fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ge=!1;function ze(){return q===null?At:1}let I=n;function ke(x,D){return e.getContext(x,D)}let se,re,rt,de,Ct,Ft,E,B,_,$,K,it,ot,Y,W,st,Bt,T,X,tt,nt,lt,ht;try{let x={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Ut,!1),e.addEventListener("webglcontextrestored",Mt,!1),e.addEventListener("webglcontextcreationerror",ut,!1),I===null){let D="webgl2";if(I=ke(D,x),I===null)throw ke(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Rt()}catch(x){throw e.removeEventListener("webglcontextlost",Ut,!1),e.removeEventListener("webglcontextrestored",Mt,!1),e.removeEventListener("webglcontextcreationerror",ut,!1),Dt("WebGLRenderer: "+x.message),x}function Rt(){se=new wA(I),se.init(),nt=new ng(I,se),re=new lA(I,se,t,nt),rt=new tg(I,se),re.reversedDepthBuffer&&u&&rt.buffers.depth.setReversed(!0),P=I.createFramebuffer(),H=I.createFramebuffer(),k=I.createFramebuffer(),de=new MA(I),Ct=new Op,Ft=new eg(I,se,rt,Ct,re,nt,de),E=new xA(R),B=new Eu(I),lt=new aA(I,B),_=new EA(I,B,de,lt),$=new SA(I,_,B,lt,de),T=new yA(I,re,Ft),W=new hA(Ct),K=new Hp(R,E,se,re,lt,W),it=new og(R,Ct),ot=new zp,Y=new jp(se),Bt=new oA(R,E,rt,$,m,c),st=new $p(R,$,re),ht=new ag(I,de,re,rt),X=new cA(I,se,de),tt=new vA(I,se,de),de.programs=K.programs,R.capabilities=re,R.extensions=se,R.properties=Ct,R.renderLists=ot,R.shadowMap=st,R.state=rt,R.info=de}w!==He&&(F=new bA(w,e.width,e.height,a,s,r));let et=new cc(R,I);this.xr=et,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let x=se.get("WEBGL_lose_context");x&&x.loseContext()},this.forceContextRestore=function(){let x=se.get("WEBGL_lose_context");x&&x.restoreContext()},this.getPixelRatio=function(){return At},this.setPixelRatio=function(x){x===void 0||x===At||(At=x,this.setSize(xt,St,!1))},this.getSize=function(x){return x.set(xt,St)},this.setSize=function(x,D,O=!0){if(et.isPresenting){Tt("WebGLRenderer: Can't change size while VR device is presenting.");return}xt=x,St=D,e.width=Math.floor(x*At),e.height=Math.floor(D*At),O===!0&&(e.style.width=x+"px",e.style.height=D+"px"),F!==null&&F.setSize(e.width,e.height),this.setViewport(0,0,x,D)},this.getDrawingBufferSize=function(x){return x.set(xt*At,St*At).floor()},this.setDrawingBufferSize=function(x,D,O){xt=x,St=D,At=O,e.width=Math.floor(x*O),e.height=Math.floor(D*O),F!==null&&F.setSize(e.width,e.height),this.setViewport(0,0,x,D)},this.setEffects=function(x){if(w===He){Dt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(x){for(let D=0;D<x.length;D++)if(x[D].isOutputPass===!0){Tt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}F.setEffects(x||[])},this.getCurrentViewport=function(x){return x.copy(gt)},this.getViewport=function(x){return x.copy(bt)},this.setViewport=function(x,D,O,U){x.isVector4?bt.set(x.x,x.y,x.z,x.w):bt.set(x,D,O,U),rt.viewport(gt.copy(bt).multiplyScalar(ze()).round())},this.getScissor=function(x){return x.copy(Kt)},this.setScissor=function(x,D,O,U){x.isVector4?Kt.set(x.x,x.y,x.z,x.w):Kt.set(x,D,O,U),rt.scissor(mt.copy(Kt).multiplyScalar(ze()).round())},this.getScissorTest=function(){return ne},this.setScissorTest=function(x){rt.setScissorTest(ne=x)},this.setOpaqueSort=function(x){_t=x},this.setTransparentSort=function(x){he=x},this.getClearColor=function(x){return x.copy(Bt.getClearColor())},this.setClearColor=function(){Bt.setClearColor(...arguments)},this.getClearAlpha=function(){return Bt.getClearAlpha()},this.setClearAlpha=function(){Bt.setClearAlpha(...arguments)},this.clear=function(x=!0,D=!0,O=!0){let U=0;if(x){let Q=!1;if(q!==null){let at=q.texture.format;Q=d.has(at)}if(Q){let at=q.texture.type,wt=A.has(at),ct=Bt.getClearColor(),pt=Bt.getClearAlpha(),yt=ct.r,It=ct.g,kt=ct.b;wt?(M[0]=yt,M[1]=It,M[2]=kt,M[3]=pt,I.clearBufferuiv(I.COLOR,0,M)):(C[0]=yt,C[1]=It,C[2]=kt,C[3]=pt,I.clearBufferiv(I.COLOR,0,C))}else U|=I.COLOR_BUFFER_BIT}D&&(U|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),O&&(U|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U!==0&&I.clear(U)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(x){x.setRenderer(this),z=x},this.dispose=function(){e.removeEventListener("webglcontextlost",Ut,!1),e.removeEventListener("webglcontextrestored",Mt,!1),e.removeEventListener("webglcontextcreationerror",ut,!1),F!==null&&F.dispose(),Bt.dispose(),ot.dispose(),Y.dispose(),Ft.dispose(),Ct.dispose(),E.dispose(),$.dispose(),_.dispose(),lt.dispose(),ht.dispose(),K.dispose(),et.dispose(),et.removeEventListener("sessionstart",xc),et.removeEventListener("sessionend",wc),qn.stop()};function Ut(x){x.preventDefault(),Ya("WebGLRenderer: Context Lost."),N=!0}function Mt(){Ya("WebGLRenderer: Context Restored."),N=!1;let x=de.autoReset,D=st.enabled,O=st.autoUpdate,U=st.needsUpdate,Q=st.type;Rt(),de.autoReset=x,st.enabled=D,st.autoUpdate=O,st.needsUpdate=U,st.type=Q}function ut(x){Dt("WebGLRenderer: A WebGL context could not be created. Reason: ",x.statusMessage)}function Nt(x){let D=x.target;D.removeEventListener("dispose",Nt),ue(D)}function ue(x){qe(x),Ct.remove(x)}function qe(x){let D=Ct.get(x).programs;D!==void 0&&(D.forEach(function(O){K.releaseProgram(O)}),(x.isShaderMaterial||x.isNodeMaterial)&&K.releaseShaderCache(x))}this.renderBufferDirect=function(x,D,O,U,Q,at){D===null&&(D=Fe);let wt=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,ct=Ph(x,D,O,U,Q);rt.setMaterial(U,wt);let pt=O.index,yt=1;if(U.wireframe===!0){if(pt=_.getWireframeAttribute(O),pt===void 0)return;yt=2}let It=O.drawRange,kt=O.attributes.position,vt=It.start*yt,Lt=(It.start+It.count)*yt;at!==null&&(vt=Math.max(vt,at.start*yt),Lt=Math.min(Lt,(at.start+at.count)*yt)),pt!==null?(vt=Math.max(vt,0),Lt=Math.min(Lt,pt.count)):kt!=null&&(vt=Math.max(vt,0),Lt=Math.min(Lt,kt.count));let le=Lt-vt;if(le<0||le===1/0)return;lt.setup(Q,U,ct,O,pt);let Zt,Jt=X;if(pt!==null&&(Zt=B.get(pt),Jt=tt,Jt.setIndex(Zt)),Q.isMesh)U.wireframe===!0?(rt.setLineWidth(U.wireframeLinewidth*ze()),Jt.setMode(I.LINES)):Jt.setMode(I.TRIANGLES);else if(Q.isLine){let ve=U.linewidth;ve===void 0&&(ve=1),rt.setLineWidth(ve*ze()),Q.isLineSegments?Jt.setMode(I.LINES):Q.isLineLoop?Jt.setMode(I.LINE_LOOP):Jt.setMode(I.LINE_STRIP)}else Q.isPoints?Jt.setMode(I.POINTS):Q.isSprite&&Jt.setMode(I.TRIANGLES);if(Q.isBatchedMesh)if(se.get("WEBGL_multi_draw"))Jt.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let ve=Q._multiDrawStarts,Et=Q._multiDrawCounts,Ce=Q._multiDrawCount,Wt=pt?B.get(pt).bytesPerElement:1,Zn=Ct.get(U).currentProgram.getUniforms();for(let Me=0;Me<Ce;Me++)Zn.setValue(I,"_gl_DrawID",Me),Jt.render(ve[Me]/Wt,Et[Me])}else if(Q.isInstancedMesh)Jt.renderInstances(vt,le,Q.count);else if(O.isInstancedBufferGeometry){let ve=O._maxInstanceCount!==void 0?O._maxInstanceCount:1/0,Et=Math.min(O.instanceCount,ve);Jt.renderInstances(vt,le,Et)}else Jt.render(vt,le)};function Bc(x,D,O,U){z!==null&&x.isNodeMaterial&&z.setObject(U,x),ce===!0&&W.setState(x,O,!1),x.transparent===!0&&x.side===wn&&x.forceSinglePass===!1?(x.side=De,x.needsUpdate=!0,Hi(x,D,U),x.side=jn,x.needsUpdate=!0,Hi(x,D,U),x.side=wn):Hi(x,D,U)}this.compile=function(x,D,O=null){O===null&&(O=x),z!==null&&z.renderStart(x,D,O),y=Y.get(O),y.init(D),v.push(y),O.traverseVisible(function(Q){Q.isLight&&Q.layers.test(D.layers)&&(y.pushLight(Q),Q.castShadow&&y.pushShadow(Q))}),x!==O&&x.traverseVisible(function(Q){Q.isLight&&Q.layers.test(D.layers)&&(y.pushLight(Q),Q.castShadow&&y.pushShadow(Q))}),y.setupLights(),z!==null&&z.updateLights(y.state.lightsArray),Oe=this.localClippingEnabled,ce=W.init(this.clippingPlanes,Oe),ce===!0&&W.setGlobalState(this.clippingPlanes,D),z!==null&&st.render(y.state.shadowsArray,O,D);let U=new Set;return x.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let at=Q.material;if(at)if(Array.isArray(at))for(let wt=0;wt<at.length;wt++){let ct=at[wt];Bc(ct,O,D,Q),U.add(ct)}else Bc(at,O,D,Q),U.add(at)}),y=v.pop(),z!==null&&z.renderEnd(),U},this.compileAsync=function(x,D,O=null){let U=this.compile(x,D,O);return new Promise(Q=>{function at(){if(U.forEach(function(wt){let pt=Ct.get(wt).currentProgram;(pt===void 0||pt.isReady())&&U.delete(wt)}),U.size===0){Q(x);return}setTimeout(at,10)}se.get("KHR_parallel_shader_compile")!==null?at():setTimeout(at,10)})};let Oo=null;function Dh(x){Oo&&Oo(x)}function xc(){qn.stop()}function wc(){qn.start()}let qn=new dh;qn.setAnimationLoop(Dh),typeof self<"u"&&qn.setContext(self),this.setAnimationLoop=function(x){Oo=x,et.setAnimationLoop(x),x===null?qn.stop():qn.start()},et.addEventListener("sessionstart",xc),et.addEventListener("sessionend",wc),this.render=function(x,D){if(D!==void 0&&D.isCamera!==!0){Dt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;z!==null&&z.renderStart(x,D);let O=et.enabled===!0&&et.isPresenting===!0,U=F!==null&&(q===null||O)&&F.begin(R,q);if(x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),et.enabled===!0&&et.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(et.cameraAutoUpdate===!0&&et.updateCamera(D),D=et.getCamera()),x.isScene===!0&&x.onBeforeRender(R,x,D,q),y=Y.get(x,v.length),y.init(D),y.state.textureUnits=Ft.getTextureUnits(),v.push(y),ie.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?we.setFromArrayCamera(D):zt.setFromProjectionMatrix(ie,Xe,D.reversedDepth),Oe=this.localClippingEnabled,ce=W.init(this.clippingPlanes,Oe),b=ot.get(x,f.length),b.init(),f.push(b),this.info.render.frame++,et.enabled===!0&&et.isPresenting===!0){let wt=R.xr.getDepthSensingMesh();wt!==null&&Go(wt,D,-1/0,R.sortObjects)}Go(x,D,0,R.sortObjects),b.finish(),z!==null&&z.updateLights(y.state.lightsArray),R.sortObjects===!0&&b.sort(_t,he),Ge=et.enabled===!1||et.isPresenting===!1||et.hasDepthSensing()===!1,Ge&&Bt.addToRenderList(b,x),this.info.autoReset===!0&&this.info.reset(),ce===!0&&W.beginShadows();let Q=y.state.shadowsArray;if(st.render(Q,x,D),ce===!0&&W.endShadows(),(U&&F.hasRenderPass())===!1){let wt=b.opaque,ct=b.transmissive;if(y.setupLights(),D.isArrayCamera){let pt=D.cameras;if(ct.length>0)for(let yt=0,It=pt.length;yt<It;yt++){let kt=pt[yt];vc(wt,ct,x,kt)}Ge&&Bt.render(x);for(let yt=0,It=pt.length;yt<It;yt++){let kt=pt[yt];Ec(b,x,kt,kt.viewport)}}else ct.length>0&&vc(wt,ct,x,D),Ge&&Bt.render(x),Ec(b,x,D)}q!==null&&G===0&&(Ft.updateMultisampleRenderTarget(q),Ft.updateRenderTargetMipmap(q)),U&&F.end(R),x.isScene===!0&&x.onAfterRender(R,x,D),lt.resetDefaultState(),V=-1,Z=null,v.pop(),v.length>0?(y=v[v.length-1],Ft.setTextureUnits(y.state.textureUnits),ce===!0&&W.setGlobalState(R.clippingPlanes,y.state.camera)):y=null,f.pop(),f.length>0?b=f[f.length-1]:b=null,z!==null&&z.renderEnd()};function Go(x,D,O,U){if(x.visible===!1)return;if(x.layers.test(D.layers)){if(x.isGroup)O=x.renderOrder;else if(x.isLOD)x.autoUpdate===!0&&x.update(D);else if(x.isLight)y.pushLight(x),x.castShadow&&y.pushShadow(x);else if(x.isSprite){let wt=D.isArrayCamera?we:zt;if(!x.frustumCulled||x.intersectsFrustum(wt)){U&&Ee.setFromMatrixPosition(x.matrixWorld).applyMatrix4(ie);let ct=$.update(x),pt=x.material;pt.visible&&b.push(x,ct,pt,O,Ee.z,null,D)}}else if(x.isMesh||x.isLine||x.isPoints){let wt=D.isArrayCamera?we:zt;if(!x.frustumCulled||x.intersectsFrustum(wt)){let ct=$.update(x),pt=x.material;if(U&&(x.boundingSphere!==void 0?(x.boundingSphere===null&&x.computeBoundingSphere(),Ee.copy(x.boundingSphere.center)):(ct.boundingSphere===null&&ct.computeBoundingSphere(),Ee.copy(ct.boundingSphere.center)),Ee.applyMatrix4(x.matrixWorld).applyMatrix4(ie)),Array.isArray(pt)){let yt=ct.groups;for(let It=0,kt=yt.length;It<kt;It++){let vt=yt[It],Lt=pt[vt.materialIndex];Lt&&Lt.visible&&b.push(x,ct,Lt,O,Ee.z,vt,D)}}else pt.visible&&b.push(x,ct,pt,O,Ee.z,null,D)}}}let at=x.children;for(let wt=0,ct=at.length;wt<ct;wt++)Go(at[wt],D,O,U)}function Ec(x,D,O,U){let{opaque:Q,transmissive:at,transparent:wt}=x;y.setupLightsView(O),ce===!0&&W.setGlobalState(R.clippingPlanes,O),U&&rt.viewport(gt.copy(U)),Q.length>0&&bs(Q,D,O),at.length>0&&bs(at,D,O),wt.length>0&&bs(wt,D,O),rt.buffers.depth.setTest(!0),rt.buffers.depth.setMask(!0),rt.buffers.color.setMask(!0),rt.setPolygonOffset(!1)}function vc(x,D,O,U){if((O.isScene===!0?O.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[U.id]===void 0){let vt=se.has("EXT_color_buffer_half_float")||se.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[U.id]=new Qe(1,1,{generateMipmaps:!0,type:vt?an:He,minFilter:ci,samples:Math.max(4,re.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Vt.workingColorSpace})}let at=y.state.transmissionRenderTarget[U.id],wt=U.viewport||gt;at.setSize(wt.z*R.transmissionResolutionScale,wt.w*R.transmissionResolutionScale);let ct=R.getRenderTarget(),pt=R.getActiveCubeFace(),yt=R.getActiveMipmapLevel();R.setRenderTarget(at),R.getClearColor(j),dt=R.getClearAlpha(),dt<1&&R.setClearColor(16777215,.5),R.clear(),Ge&&Bt.render(O);let It=R.toneMapping;R.toneMapping=En;let kt=U.viewport;if(U.viewport!==void 0&&(U.viewport=void 0),y.setupLightsView(U),ce===!0&&W.setGlobalState(R.clippingPlanes,U),bs(x,O,U),Ft.updateMultisampleRenderTarget(at),Ft.updateRenderTargetMipmap(at),se.has("WEBGL_multisampled_render_to_texture")===!1){let vt=!1;for(let Lt=0,le=D.length;Lt<le;Lt++){let Zt=D[Lt],{object:Jt,geometry:ve,material:Et,group:Ce}=Zt;if(Et.side===wn&&Jt.layers.test(U.layers)){let Wt=Et.side;Et.side=De,Et.needsUpdate=!0,Mc(Jt,O,U,ve,Et,Ce),Et.side=Wt,Et.needsUpdate=!0,vt=!0}}vt===!0&&(Ft.updateMultisampleRenderTarget(at),Ft.updateRenderTargetMipmap(at))}R.setRenderTarget(ct,pt,yt),R.setClearColor(j,dt),kt!==void 0&&(U.viewport=kt),R.toneMapping=It}function bs(x,D,O){let U=D.isScene===!0?D.overrideMaterial:null;for(let Q=0,at=x.length;Q<at;Q++){let wt=x[Q],{object:ct,geometry:pt,group:yt}=wt,It=wt.material;It.allowOverride===!0&&U!==null&&(It=U),ct.layers.test(O.layers)&&Mc(ct,D,O,pt,It,yt)}}function Mc(x,D,O,U,Q,at){z!==null&&Q.isNodeMaterial&&z.setObject(x,Q),x.onBeforeRender(R,D,O,U,Q,at),x.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,x.matrixWorld),x.normalMatrix.getNormalMatrix(x.modelViewMatrix),Q.onBeforeRender(R,D,O,U,x,at),Q.transparent===!0&&Q.side===wn&&Q.forceSinglePass===!1?(Q.side=De,Q.needsUpdate=!0,R.renderBufferDirect(O,D,U,Q,x,at),Q.side=jn,Q.needsUpdate=!0,R.renderBufferDirect(O,D,U,Q,x,at),Q.side=wn):R.renderBufferDirect(O,D,U,Q,x,at),x.onAfterRender(R,D,O,U,Q,at)}function yc(x){let D=0;for(let O of x)O.texture!==null&&D++;return D}function Hi(x,D,O){D.isScene!==!0&&(D=Fe);let U=Ct.get(x),Q=y.state.lights,at=y.state.shadowsArray,wt=Q.state.version,ct=K.getParameters(x,Q.state,at,D,O,y.state.lightProbeGridArray),pt=K.getProgramCacheKey(ct),yt=U.programs;U.environment=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?D.environment:null,U.fog=D.fog;let It=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap;U.envMap=E.get(x.envMap||U.environment,It),U.envMapRotation=U.environment!==null&&x.envMap===null?D.environmentRotation:x.envMapRotation,yt===void 0&&(x.addEventListener("dispose",Nt),yt=new Map,U.programs=yt,U.programVariants=new Map);let kt=yt.get(pt);if(kt!==void 0){if(U.currentProgram===kt&&U.lightsStateVersion===wt)return Tc(x,ct),kt}else ct.uniforms=K.getUniforms(x),z!==null&&x.isNodeMaterial&&z.build(x,O,ct),x.onBeforeCompile(ct,R),kt=K.acquireProgram(ct,pt),yt.set(pt,kt),U.uniforms=ct.uniforms;let vt=U.uniforms;return(!x.isShaderMaterial&&!x.isRawShaderMaterial||x.clipping===!0)&&(vt.clippingPlanes=W.uniform),Tc(x,ct),U.needsLights=_h(x),U.lightsStateVersion=wt,U.needsLights&&(vt.ambientLightColor.value=Q.state.ambient,vt.sunLights.value=Q.state.sun,vt.sunLightShadows.value=Q.state.sunShadow,vt.directionalLights.value=Q.state.directional,vt.directionalLightShadows.value=Q.state.directionalShadow,vt.spotLights.value=Q.state.spot,vt.spotLightShadows.value=Q.state.spotShadow,vt.rectAreaLights.value=Q.state.rectArea,vt.ltc_1.value=Q.state.rectAreaLTC1,vt.ltc_2.value=Q.state.rectAreaLTC2,vt.pointLights.value=Q.state.point,vt.pointLightShadows.value=Q.state.pointShadow,vt.hemisphereLights.value=Q.state.hemi,vt.sunShadowMatrix.value=Q.state.sunShadowMatrix,vt.sunShadowCascade.value=Q.state.sunShadowCascade,vt.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,vt.spotLightMatrix.value=Q.state.spotLightMatrix,vt.spotLightMap.value=Q.state.spotLightMap,vt.pointShadowMatrix.value=Q.state.pointShadowMatrix),U.numLightProbeGrids=yc(y.state.lightProbeGridArray),U.currentProgram=kt,U.uniformsList=null,kt}function Ih(x,D,O,U,Q){let at=Ct.get(x),wt=at.currentProgram.id+","+U+","+Q,ct=at.programVariants.get(wt);return ct===void 0?(ct=Hi(x,D,O),at.programVariants.set(wt,ct)):(at.currentProgram=ct,at.uniformsList=null,at.outputColorSpace=U,at.toneMapping=Q),ct}function Sc(x){if(x.uniformsList===null){let D=x.currentProgram.getUniforms();x.uniformsList=Ui.seqWithValue(D.seq,x.uniforms)}return x.uniformsList}function Tc(x,D){let O=Ct.get(x);O.outputColorSpace=D.outputColorSpace,O.batching=D.batching,O.batchingColor=D.batchingColor,O.instancing=D.instancing,O.instancingColor=D.instancingColor,O.instancingMorph=D.instancingMorph,O.skinning=D.skinning,O.morphTargets=D.morphTargets,O.morphNormals=D.morphNormals,O.morphColors=D.morphColors,O.morphTargetsCount=D.morphTargetsCount,O.numClippingPlanes=D.numClippingPlanes,O.numIntersection=D.numClipIntersection,O.vertexAlphas=D.vertexAlphas,O.vertexTangents=D.vertexTangents,O.toneMapping=D.toneMapping}function Ph(x,D,O,U,Q){D.isScene!==!0&&(D=Fe),Ft.resetTextureUnits();let at=D.fog,wt=U.isMeshStandardMaterial||U.isMeshLambertMaterial||U.isMeshPhongMaterial?D.environment:null,ct=q===null?R.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:Vt.workingColorSpace,pt=U.isMeshStandardMaterial||U.isMeshLambertMaterial&&!U.envMap||U.isMeshPhongMaterial&&!U.envMap,yt=E.get(U.envMap||wt,pt),It=U.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,kt=!!O.attributes.tangent&&(!!U.normalMap||U.anisotropy>0),vt=!!O.morphAttributes.position,Lt=!!O.morphAttributes.normal,le=!!O.morphAttributes.color,Zt=En;U.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(Zt=R.toneMapping);let Jt=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,ve=Jt!==void 0?Jt.length:0,Et=Ct.get(U),Ce=y.state.lights;if(ce===!0&&(Oe===!0||x!==Z)){let $t=x===Z&&U.id===V;W.setState(U,x,$t)}let Wt=!1,Zn=!1;U.version===Et.__version?Et.needsLights&&Et.lightsStateVersion!==Ce.state.version||Q.isBatchedMesh&&Et.batching===!1||!Q.isBatchedMesh&&Et.batching===!0||Q.isBatchedMesh&&Et.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&Et.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&Et.instancing===!1||!Q.isInstancedMesh&&Et.instancing===!0||Q.isSkinnedMesh&&Et.skinning===!1||!Q.isSkinnedMesh&&Et.skinning===!0||Q.isInstancedMesh&&Et.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&Et.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&Et.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&Et.instancingMorph===!1&&Q.morphTexture!==null||Et.envMap!==yt||U.fog===!0&&Et.fog!==at||Et.numClippingPlanes!==void 0&&(Et.numClippingPlanes!==W.numPlanes||Et.numIntersection!==W.numIntersection)||Et.vertexAlphas!==It||Et.vertexTangents!==kt||Et.morphTargets!==vt||Et.morphNormals!==Lt||Et.morphColors!==le||Et.morphTargetsCount!==ve||Et.numLightProbeGrids!==yc(y.state.lightProbeGridArray)?Wt=!0:(Et.outputColorSpace!==ct||Et.toneMapping!==Zt)&&(Zn=!0):(Wt=!0,Et.__version=U.version);let Me=Et.currentProgram;(Wt===!0||Zn===!0)&&(Me=Zn===!0?Ih(U,D,Q,ct,Zt):Hi(U,D,Q),z&&U.isNodeMaterial&&z.onUpdateProgram(U,Me,Et));let Cs=!1,Nn=!1,$n=!1,Yt=Me.getUniforms(),xe=Et.uniforms;if(rt.useProgram(Me.program)&&(Cs=!0,Nn=!0,$n=!0),U.id!==V&&(V=U.id,Nn=!0),Cs||Z!==x){rt.buffers.depth.getReversed()&&x.reversedDepth!==!0&&(x._reversedDepth=!0,x.updateProjectionMatrix()),Yt.setValue(I,"projectionMatrix",x.projectionMatrix),Yt.setValue(I,"viewMatrix",x.matrixWorldInverse);let Ae=Yt.map.cameraPosition;Ae!==void 0&&Ae.setValue(I,Je.setFromMatrixPosition(x.matrixWorld)),re.logarithmicDepthBuffer&&Yt.setValue(I,"logDepthBufFC",2/(Math.log(x.far+1)/Math.LN2)),(U.isMeshPhongMaterial||U.isMeshToonMaterial||U.isMeshLambertMaterial||U.isMeshBasicMaterial||U.isMeshStandardMaterial||U.isShaderMaterial)&&Yt.setValue(I,"isOrthographic",x.isOrthographicCamera===!0),Z!==x&&(Z=x,Nn=!0,$n=!0)}if(Et.needsLights&&(Ce.state.sunShadowMap.length>0&&Yt.setValue(I,"sunShadowMap",Ce.state.sunShadowMap,Ft),Ce.state.directionalShadowMap.length>0&&Yt.setValue(I,"directionalShadowMap",Ce.state.directionalShadowMap,Ft),Ce.state.spotShadowMap.length>0&&Yt.setValue(I,"spotShadowMap",Ce.state.spotShadowMap,Ft),Ce.state.pointShadowMap.length>0&&Yt.setValue(I,"pointShadowMap",Ce.state.pointShadowMap,Ft)),Q.isSkinnedMesh){Yt.setOptional(I,Q,"bindMatrix"),Yt.setOptional(I,Q,"bindMatrixInverse");let $t=Q.skeleton;$t&&($t.boneTexture===null&&$t.computeBoneTexture(),Yt.setValue(I,"boneTexture",$t.boneTexture,Ft))}Q.isBatchedMesh&&(Yt.setOptional(I,Q,"batchingTexture"),Yt.setValue(I,"batchingTexture",Q._matricesTexture,Ft),Yt.setOptional(I,Q,"batchingIdTexture"),Yt.setValue(I,"batchingIdTexture",Q._indirectTexture,Ft),Yt.setOptional(I,Q,"batchingColorTexture"),Q._colorsTexture!==null&&Yt.setValue(I,"batchingColorTexture",Q._colorsTexture,Ft));let Ze=O.morphAttributes;if((Ze.position!==void 0||Ze.normal!==void 0||Ze.color!==void 0)&&T.update(Q,O,Me),(Nn||Et.receiveShadow!==Q.receiveShadow)&&(Et.receiveShadow=Q.receiveShadow,Yt.setValue(I,"receiveShadow",Q.receiveShadow)),(U.isMeshStandardMaterial||U.isMeshLambertMaterial||U.isMeshPhongMaterial)&&U.envMap===null&&D.environment!==null&&(xe.envMapIntensity.value=D.environmentIntensity),xe.dfgLUT!==void 0&&(xe.dfgLUT.value=lg()),Nn){if(Yt.setValue(I,"toneMappingExposure",R.toneMappingExposure),Et.needsLights&&Fh(xe,$n),at&&U.fog===!0&&it.refreshFogUniforms(xe,at),it.refreshMaterialUniforms(xe,U,At,St,y.state.transmissionRenderTarget[x.id]),Et.needsLights&&Et.numLightProbeGrids>0){let $t=S,Ae=0;for(let hn of y.state.lightProbeGridArray)hn.texture!==null&&($t.textures[Ae]=hn.texture,$t.min[Ae]=hn.boundingBox.min,$t.max[Ae]=hn.boundingBox.max,$t.resolution[Ae]=hn.resolution,$t.intensity[Ae]=hn.intensity,Ae++);for(let hn in $t)$t[hn].length=Ae;xe.probesSH.value=$t.textures,xe.probesMin.value=$t.min,xe.probesMax.value=$t.max,xe.probesResolution.value=$t.resolution,xe.probesIntensity.value=$t.intensity}Ui.upload(I,Sc(Et),xe,Ft)}if(U.isShaderMaterial&&U.uniformsNeedUpdate===!0&&(Ui.upload(I,Sc(Et),xe,Ft),U.uniformsNeedUpdate=!1),U.isSpriteMaterial&&Yt.setValue(I,"center",Q.center),Yt.setValue(I,"modelViewMatrix",Q.modelViewMatrix),Yt.setValue(I,"normalMatrix",Q.normalMatrix),Yt.setValue(I,"modelMatrix",Q.matrixWorld),U.uniformsGroups!==void 0){let $t=U.uniformsGroups;for(let Ae=0,hn=$t.length;Ae<hn;Ae++){let Cc=$t[Ae];ht.update(Cc,Me),ht.bind(Cc,Me)}}return Me}function Fh(x,D){x.ambientLightColor.needsUpdate=D,x.sunLights.needsUpdate=D,x.sunLightShadows.needsUpdate=D,x.directionalLights.needsUpdate=D,x.directionalLightShadows.needsUpdate=D,x.pointLights.needsUpdate=D,x.pointLightShadows.needsUpdate=D,x.spotLights.needsUpdate=D,x.spotLightShadows.needsUpdate=D,x.rectAreaLights.needsUpdate=D,x.hemisphereLights.needsUpdate=D}function _h(x){return x.isMeshLambertMaterial||x.isMeshToonMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isShadowMaterial||x.isShaderMaterial&&x.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(x,D,O){let U=Ct.get(x);U.__autoAllocateDepthBuffer=x.resolveDepthBuffer===!1,U.__autoAllocateDepthBuffer===!1&&(U.__useRenderToTexture=!1),Ct.get(x.texture).__webglTexture=D,Ct.get(x.depthTexture).__webglTexture=U.__autoAllocateDepthBuffer?void 0:O,U.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(x,D){let O=Ct.get(x);O.__webglFramebuffer=D,O.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(x,D=0,O=0){q=x,J=D,G=O;let U=null,Q=!1,at=!1;if(x){let ct=Ct.get(x);if(ct.__useDefaultFramebuffer!==void 0){rt.bindFramebuffer(I.FRAMEBUFFER,ct.__webglFramebuffer),gt.copy(x.viewport),mt.copy(x.scissor),Ot=x.scissorTest,rt.viewport(gt),rt.scissor(mt),rt.setScissorTest(Ot),V=-1;return}else if(ct.__webglFramebuffer===void 0)Ft.setupRenderTarget(x);else if(ct.__hasExternalTextures)Ft.rebindTextures(x,Ct.get(x.texture).__webglTexture,Ct.get(x.depthTexture).__webglTexture);else if(x.depthBuffer){let It=x.depthTexture;if(ct.__boundDepthTexture!==It){if(It!==null&&Ct.has(It)&&(x.width!==It.image.width||x.height!==It.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ft.setupDepthRenderbuffer(x)}}let pt=x.texture;(pt.isData3DTexture||pt.isDataArrayTexture||pt.isCompressedArrayTexture)&&(at=!0);let yt=Ct.get(x).__webglFramebuffer;x.isWebGLCubeRenderTarget?(Array.isArray(yt[D])?U=yt[D][O]:U=yt[D],Q=!0):x.samples>0&&Ft.useMultisampledRTT(x)===!1?U=Ct.get(x).__webglMultisampledFramebuffer:Array.isArray(yt)?U=yt[O]:U=yt,gt.copy(x.viewport),mt.copy(x.scissor),Ot=x.scissorTest}else gt.copy(bt).multiplyScalar(At).round(),mt.copy(Kt).multiplyScalar(At).round(),Ot=ne;if(O!==0&&(U=P),rt.bindFramebuffer(I.FRAMEBUFFER,U)&&rt.drawBuffers(x,U),rt.viewport(gt),rt.scissor(mt),rt.setScissorTest(Ot),Q){let ct=Ct.get(x.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+D,ct.__webglTexture,O)}else if(at){let ct=D;for(let pt=0;pt<x.textures.length;pt++){let yt=Ct.get(x.textures[pt]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+pt,yt.__webglTexture,O,ct)}}else if(x!==null&&O!==0){let ct=Ct.get(x.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,ct.__webglTexture,O)}V=-1};function bc(x){let D=Ct.get(x);return(D.__readFormat!==x.format||D.__readType!==x.type)&&(D.__readFormat=x.format,D.__readType=x.type,D.__formatReadable=re.textureFormatReadable(x.format),D.__typeReadable=re.textureTypeReadable(x.type)),D}this.readRenderTargetPixels=function(x,D,O,U,Q,at,wt,ct=0){if(!(x&&x.isWebGLRenderTarget)){Dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let pt=Ct.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&wt!==void 0&&(pt=pt[wt]),Array.isArray(pt)&&(pt=pt[0]),pt){let yt=rt.getBoundFramebuffer(I.READ_FRAMEBUFFER);rt.bindFramebuffer(I.READ_FRAMEBUFFER,pt);try{let It=x.textures[ct],kt=It.format,vt=It.type;x.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+ct);let Lt=bc(It);if(Lt.__formatReadable===!1){Dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Lt.__typeReadable===!1){Dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=x.width-U&&O>=0&&O<=x.height-Q&&I.readPixels(D,O,U,Q,nt.convert(kt),nt.convert(vt),at)}finally{rt.bindFramebuffer(I.READ_FRAMEBUFFER,yt)}}},this.readRenderTargetPixelsAsync=async function(x,D,O,U,Q,at,wt,ct=0){if(!(x&&x.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let pt=Ct.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&wt!==void 0&&(pt=pt[wt]),Array.isArray(pt)&&(pt=pt[0]),pt)if(D>=0&&D<=x.width-U&&O>=0&&O<=x.height-Q){let yt=rt.getBoundFramebuffer(I.READ_FRAMEBUFFER);rt.bindFramebuffer(I.READ_FRAMEBUFFER,pt);let It=x.textures[ct],kt=It.format,vt=It.type;x.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+ct);let Lt=bc(It);if(Lt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Lt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let le=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,le),I.bufferData(I.PIXEL_PACK_BUFFER,at.byteLength,I.STREAM_READ),I.readPixels(D,O,U,Q,nt.convert(kt),nt.convert(vt),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),rt.bindFramebuffer(I.READ_FRAMEBUFFER,yt);let Zt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Ol(I,Zt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,le),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,at),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(le),I.deleteSync(Zt),at}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(x,D=null,O=0){let U=Math.pow(2,-O),Q=Math.floor(x.image.width*U),at=Math.floor(x.image.height*U),wt=D!==null?D.x:0,ct=D!==null?D.y:0;Ft.setTexture2D(x,0),rt.activeTexture(I.TEXTURE0),I.copyTexSubImage2D(I.TEXTURE_2D,O,0,0,wt,ct,Q,at),rt.unbindTexture()},this.copyTextureToTexture=function(x,D,O=null,U=null,Q=0,at=0){let wt,ct,pt,yt,It,kt,vt,Lt,le,Zt=x.isCompressedTexture?x.mipmaps[at]:x.image;if(O!==null)wt=O.max.x-O.min.x,ct=O.max.y-O.min.y,pt=O.isBox3?O.max.z-O.min.z:1,yt=O.min.x,It=O.min.y,kt=O.isBox3?O.min.z:0;else{let Yt=Math.pow(2,-Q);wt=Math.floor(x.width*Yt),ct=Math.floor(x.height*Yt),x.isDataArrayTexture?pt=Zt.depth:x.isData3DTexture?pt=Math.floor(Zt.depth*Yt):pt=1,yt=0,It=0,kt=0}U!==null?(vt=U.x,Lt=U.y,le=U.z):(vt=0,Lt=0,le=0);let Jt=nt.convert(D.format),ve=nt.convert(D.type),Et;D.isData3DTexture?(Ft.setTexture3D(D,0),Et=I.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(Ft.setTexture2DArray(D,0),Et=I.TEXTURE_2D_ARRAY):(Ft.setTexture2D(D,0),Et=I.TEXTURE_2D),rt.activeTexture(I.TEXTURE0),rt.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,D.flipY),rt.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),rt.pixelStorei(I.UNPACK_ALIGNMENT,D.unpackAlignment);let Ce=rt.getParameter(I.UNPACK_ROW_LENGTH),Wt=rt.getParameter(I.UNPACK_IMAGE_HEIGHT),Zn=rt.getParameter(I.UNPACK_SKIP_PIXELS),Me=rt.getParameter(I.UNPACK_SKIP_ROWS),Cs=rt.getParameter(I.UNPACK_SKIP_IMAGES);rt.pixelStorei(I.UNPACK_ROW_LENGTH,Zt.width),rt.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Zt.height),rt.pixelStorei(I.UNPACK_SKIP_PIXELS,yt),rt.pixelStorei(I.UNPACK_SKIP_ROWS,It),rt.pixelStorei(I.UNPACK_SKIP_IMAGES,kt);let Nn=x.isDataArrayTexture||x.isData3DTexture,$n=D.isDataArrayTexture||D.isData3DTexture;if(x.isDepthTexture){let Yt=Ct.get(x),xe=Ct.get(D),Ze=Ct.get(Yt.__renderTarget),$t=Ct.get(xe.__renderTarget);rt.bindFramebuffer(I.READ_FRAMEBUFFER,Ze.__webglFramebuffer),rt.bindFramebuffer(I.DRAW_FRAMEBUFFER,$t.__webglFramebuffer);for(let Ae=0;Ae<pt;Ae++)Nn&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ct.get(x).__webglTexture,Q,kt+Ae),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ct.get(D).__webglTexture,at,le+Ae)),I.blitFramebuffer(yt,It,yt+wt,It+ct,vt,Lt,vt+wt,Lt+ct,I.DEPTH_BUFFER_BIT,I.NEAREST);rt.bindFramebuffer(I.READ_FRAMEBUFFER,null),rt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(Q!==0||x.isRenderTargetTexture||Ct.has(x)){let Yt=Ct.get(x),xe=Ct.get(D);rt.bindFramebuffer(I.READ_FRAMEBUFFER,H),rt.bindFramebuffer(I.DRAW_FRAMEBUFFER,k);for(let Ze=0;Ze<pt;Ze++)Nn?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Yt.__webglTexture,Q,kt+Ze):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Yt.__webglTexture,Q),$n?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,xe.__webglTexture,at,le+Ze):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,xe.__webglTexture,at),Q!==0?I.blitFramebuffer(yt,It,yt+wt,It+ct,vt,Lt,vt+wt,Lt+ct,I.COLOR_BUFFER_BIT,I.NEAREST):$n?I.copyTexSubImage3D(Et,at,vt,Lt,le+Ze,yt,It,wt,ct):I.copyTexSubImage2D(Et,at,vt,Lt,yt,It,wt,ct);rt.bindFramebuffer(I.READ_FRAMEBUFFER,null),rt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else $n?x.isDataTexture||x.isData3DTexture?I.texSubImage3D(Et,at,vt,Lt,le,wt,ct,pt,Jt,ve,Zt.data):D.isCompressedArrayTexture?I.compressedTexSubImage3D(Et,at,vt,Lt,le,Zt.width,Zt.height,pt,Jt,Zt.data):I.texSubImage3D(Et,at,vt,Lt,le,wt,ct,pt,Jt,ve,Zt):x.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,at,vt,Lt,wt,ct,Jt,ve,Zt.data):x.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,at,vt,Lt,Zt.width,Zt.height,Jt,Zt.data):I.texSubImage2D(I.TEXTURE_2D,at,vt,Lt,wt,ct,Jt,ve,Zt);rt.pixelStorei(I.UNPACK_ROW_LENGTH,Ce),rt.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Wt),rt.pixelStorei(I.UNPACK_SKIP_PIXELS,Zn),rt.pixelStorei(I.UNPACK_SKIP_ROWS,Me),rt.pixelStorei(I.UNPACK_SKIP_IMAGES,Cs),at===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&I.generateMipmap(Et),rt.unbindTexture()},this.initRenderTarget=function(x){Ct.get(x).__webglFramebuffer===void 0&&Ft.setupRenderTarget(x)},this.initTexture=function(x){x.isCubeTexture?Ft.setTextureCube(x,0):x.isData3DTexture?Ft.setTexture3D(x,0):x.isDataArrayTexture||x.isCompressedArrayTexture?Ft.setTexture2DArray(x,0):Ft.setTexture2D(x,0),rt.unbindTexture()},this.resetState=function(){J=0,G=0,q=null,rt.reset(),lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xe}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Vt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Vt._getUnpackColorSpace()}};var yh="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";var Un=matchMedia("(prefers-reduced-motion: reduce)").matches,pc=(i,t,e)=>Math.min(Math.max(i,t),e),ln=(i,t,e,n)=>i+(t-i)*(1-Math.exp(-e*n)),Ts=i=>new Gt().setHex(i,"srgb-linear"),No=Ts(7528703),gc=Ts(3107839),Ms=Ts(10053116),ys=Ts(16727454),hg=Ts(16719691),Ke={x:0,y:0,cx:-9999,cy:-9999};addEventListener("pointermove",i=>{Ke.cx=i.clientX,Ke.cy=i.clientY,Ke.x=i.clientX/innerWidth*2-1,Ke.y=i.clientY/innerHeight*2-1},{passive:!0});var Ho="float d=length(gl_PointCoord-.5)*2.;float a=smoothstep(1.,.0,d);a*=a;",bh="vec2 q=abs(gl_PointCoord-.5)*2.;float a=smoothstep(1.,.0,pow(pow(q.x,.55)+pow(q.y,.55),1.82));a+=.5*smoothstep(.5,.0,length(q));";function ug(i,t,e,n){let s=i*t,r=new Float32Array(s*3),o=new Float32Array(s);for(let h=0,p=0;p<t;p++)for(let u=0;u<i;u++,h++)r[h*3]=(u/(i-1)-.5)*e,r[h*3+2]=(p/(t-1)-.5)*n,o[h]=Math.random();let a=new pe;a.setAttribute("position",new qt(r,3)),a.setAttribute("rnd",new qt(o,1));let c=new ge({transparent:!0,depthWrite:!1,blending:rn,uniforms:{t:{value:0},px:{value:1},m:{value:new Ht(99,99)},w:{value:e},A:{value:gc},B:{value:Ms},D:{value:ys},o:{value:1}},vertexShader:`uniform float t,px,w;uniform vec2 m;uniform vec3 A,B,D;attribute float rnd;varying vec3 c;varying float al;
      void main(){vec3 p=position;float u=p.x/w+.5;
        float h=sin(p.x*.62+t*.42)*.42+sin(p.x*.31-p.z*.75+t*.3)*.5+sin(p.z*1.2+t*.55+p.x*.2)*.16;
        float edge=smoothstep(.0,1.,abs(u-.42)*1.9);p.y+=h*(.45+edge*.9);
        float r=length(p.xz-m);float rip=exp(-r*r*.42);p.y+=rip*(.42+.18*sin(r*4.-t*4.));
        vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;
        float crest=smoothstep(-.4,1.1,h);
        c=mix(mix(D,B,smoothstep(.0,.35,u)),mix(A,D,smoothstep(.62,1.,u+rnd*.12)),smoothstep(.3,.62,u));
        c=mix(c,vec3(1.),rip*.45);
        al=(.5+.9*crest+rip*.6)*smoothstep(-11.,-5.,mv.z)*(.6+.4*sin(t*1.4+rnd*40.));
        gl_PointSize=px*(1.+crest*.8+rip)*27./-mv.z;}`,fragmentShader:`uniform float o;varying vec3 c;varying float al;void main(){${Ho}gl_FragColor=vec4(c,a*al*o);}`}),l=new xn(a,c);return l.frustumCulled=!1,l}function Qo(i,t,e,n){let s=new Float32Array(i*3),r=new Float32Array(i*2),o=new Float32Array(i*3),a=[ys,hg,Ms,No];for(let p=0;p<i;p++){for(let g=0;g<3;g++)s[p*3+g]=(Math.random()-.5)*t[g];r[p*2]=Math.pow(Math.random(),3)*.9+.25,r[p*2+1]=Math.random()*6.28;let u=a[Math.random()<.5?0:Math.floor(Math.random()*4)];o[p*3]=u.r,o[p*3+1]=u.g,o[p*3+2]=u.b}let c=new pe;c.setAttribute("position",new qt(s,3)),c.setAttribute("s",new qt(r,2)),c.setAttribute("col",new qt(o,3));let l=new ge({transparent:!0,depthWrite:!1,blending:rn,uniforms:{t:{value:0},px:{value:1},z:{value:n}},vertexShader:`uniform float t,px,z;attribute vec2 s;attribute vec3 col;varying vec3 c;varying float al;
      void main(){vec3 p=position;p.y+=sin(t*.25+s.y)*.22;p.x+=cos(t*.18+s.y*2.)*.2;vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;
      c=col;al=.35+.65*pow(.5+.5*sin(t*1.1+s.y*3.),2.);gl_PointSize=px*z*s.x*6./-mv.z;}`,fragmentShader:`varying vec3 c;varying float al;void main(){${e?bh:Ho}gl_FragColor=vec4(mix(c,vec3(1.),a*a*.4),a*al);}`}),h=new xn(c,l);return h.frustumCulled=!1,h}var lc=null;function Sh(){if(lc)return lc;let i=atob(yh),t=new Uint8Array(i.length);for(let o=0;o<i.length;o++)t[o]=i.charCodeAt(o);let e=new DataView(t.buffer),n=new Float32Array(19e3*3),s=new Float32Array(19e3*3),r=new Float32Array(19e3*2);for(let o=0;o<19e3;o++){let a=o*10;for(let c=0;c<3;c++)n[o*3+c]=e.getInt16(a+c*2,!0)/32767*1.4,s[o*3+c]=e.getInt8(a+6+c)/127;r[o*2]=e.getUint8(a+9),r[o*2+1]=Math.random()}return lc={p:n,n:s,k:r}}var Lo=class{constructor(t,e){let n=Sh(),s=new pe,{p:r,n:o,k:a}=n;if(e>1){let c=Math.floor(19e3/e),l=new Float32Array(c*3),h=new Float32Array(c*3),p=new Float32Array(c*2);for(let u=0;u<c;u++){let g=u*e;for(let m=0;m<3;m++)l[u*3+m]=r[g*3+m],h[u*3+m]=o[g*3+m];p[u*2]=a[g*2],p[u*2+1]=a[g*2+1]}r=l,o=h,a=p}s.setAttribute("position",new qt(r,3)),s.setAttribute("normal",new qt(o,3)),s.setAttribute("k",new qt(a,2)),this.u={t:{value:0},px:{value:1},z:{value:t},r:{value:Un?1:0},f:{value:new L},fa:{value:0},A:{value:gc},L:{value:No},B:{value:Ms},D:{value:ys}},this.mat=new ge({transparent:!0,depthWrite:!1,blending:rn,uniforms:this.u,vertexShader:`uniform float t,px,z,r,fa;uniform vec3 f,A,L,B,D;attribute vec2 k;varying vec3 c;varying float al;
        void main(){vec3 p=position;float q=clamp(r*1.6-k.y*.6,0.,1.);q=1.-pow(1.-q,3.);
          p+=normal*(1.-q)*(1.2+k.y*2.2);p=mix(p,p*vec3(1.)+vec3(sin(k.y*50.),cos(k.y*70.),sin(k.y*90.))*(1.-q),1.);
          vec3 df=position-f;float fo=exp(-dot(df,df)/.13)*fa;p+=normal*fo*.05*(1.+sin(t*3.+k.y*9.)*.5);
          vec4 mv=modelViewMatrix*vec4(p,1.);vec3 n=normalize(normalMatrix*normal),v=normalize(-mv.xyz);float nv=dot(n,v);
          float front=smoothstep(-.12,.3,nv),rim=pow(1.-abs(nv),2.2)*step(-.1,nv);
          float w=sin(position.x*3.2+position.y*2.4+position.z*1.5-t*1.7+k.y*.5),pu=smoothstep(.88,1.,w);
          float x=position.x+position.y*.12;
          c=mix(mix(A,L,.42+.32*sin(position.y*4.+position.x*3.)),B,smoothstep(-.12,.16,x));c=mix(c,D,smoothstep(.12,.46,x));
          c=mix(c,vec3(1.),pu*.35+fo*.4);
          al=((k.x>.5?.7:.16)*front+rim*.22+.04+pu*.4*front+fo*.55)*q;
          gl_Position=projectionMatrix*mv;gl_PointSize=px*z*(k.x>.5?1.:.8)*(1.+pu*.7+fo*1.1)*3.4/-mv.z;}`,fragmentShader:"varying vec3 c;varying float al;void main(){float d=length(gl_PointCoord-.5)*2.;float a=smoothstep(1.,.25,d);gl_FragColor=vec4(c,a*al);}"}),this.group=new pn,this.pts=new xn(s,this.mat),this.pts.frustumCulled=!1,this.group.add(this.pts),this.net()}net(){let{p:t,k:e}=Sh(),n=24,s=[],r=[],o=[],a=d=>d<-.05?No:d<.3?Ms:ys;for(let d=0;d<n;d++){let A=d/n*6.283+Math.random()*.2,M=1.18+Math.random()*.42;s.push([Math.cos(A)*M*1.08,.02+Math.sin(A)*M*.84,(Math.random()-.5)*.9])}let c=(d,A)=>{r.push(...d,...A);let M=a(d[0]),C=a(A[0]);o.push(M.r,M.g,M.b,C.r,C.g,C.b)};s.forEach((d,A)=>{let M=9,C=0;for(let S=0;S<19e3;S+=9){let b=Math.hypot(d[0]-t[S*3],d[1]-t[S*3+1],d[2]-t[S*3+2]);b<M&&(M=b,C=S)}A%3!==2&&c(d,[t[C*3],t[C*3+1],t[C*3+2]]),A%2&&c(d,s[(A+1)%n])});let l=new pe;l.setAttribute("position",new qt(new Float32Array(r),3)),l.setAttribute("col",new qt(new Float32Array(o),3));let h=new ge({transparent:!0,depthWrite:!1,blending:rn,uniforms:this.u,vertexShader:"attribute vec3 col;varying vec3 c;void main(){c=col;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform float r;varying vec3 c;void main(){gl_FragColor=vec4(c,.42*smoothstep(.6,1.,r));}"});this.group.add(new ns(l,h));let p=new Float32Array(s.flat()),u=new Float32Array(s.flatMap(d=>{let A=a(d[0]);return[A.r,A.g,A.b]})),g=new pe;g.setAttribute("position",new qt(p,3)),g.setAttribute("col",new qt(u,3));let m=new ge({transparent:!0,depthWrite:!1,blending:rn,uniforms:this.u,vertexShader:"uniform float t,px,z;attribute vec3 col;varying vec3 c;varying float al;void main(){c=col;vec4 mv=modelViewMatrix*vec4(position,1.);al=.7+.3*sin(t*2.+position.x*9.);gl_Position=projectionMatrix*mv;gl_PointSize=px*z*7./-mv.z;}",fragmentShader:`uniform float r;varying vec3 c;varying float al;void main(){${Ho}float core=smoothstep(.34,.2,d);gl_FragColor=vec4(mix(c,vec3(1.),core*.6),(a*.55+core)*al*smoothstep(.5,1.,r));}`}),w=new xn(g,m);w.frustumCulled=!1,this.group.add(w)}},Ss=class{constructor(t){this.cv=t,this.t=0,this.on=!1,this.mx=0,this.my=0}boot(){this.gl=new Fo({canvas:this.cv,alpha:!0,antialias:!0,powerPreference:"high-performance"}),this.gl.setClearColor(0,0),this.scene=new Ri,this.cam=new Te(40,1,.1,60),this.build(),this.size(),new ResizeObserver(()=>{this.size(),(Un||!this.on||this.done)&&this.draw(0)}).observe(this.cv),this.cv.classList.add("on")}size(){let t=this.cv.clientWidth||1,e=this.cv.clientHeight||1;this.w=t,this.h=e,this.dpr=Math.min(devicePixelRatio||1,1.75),this.gl.setPixelRatio(this.dpr),this.gl.setSize(t,e,!1),this.cam.aspect=t/e,this.fit(),this.cam.updateProjectionMatrix()}fit(){}local(){let t=this.cv.getBoundingClientRect();return{x:(Ke.cx-t.left)/t.width*2-1,y:-((Ke.cy-t.top)/t.height*2-1),in:Ke.cx>t.left&&Ke.cx<t.right&&Ke.cy>t.top&&Ke.cy<t.bottom}}tick(t){this.t+=t,this.mx=ln(this.mx,Ke.x,3,t),this.my=ln(this.my,Ke.y,3,t),this.draw(t)}},hc=class extends Ss{constructor(t,e){super(t),this.mini=e,this.slot=e?null:document.querySelector("[data-brain-slot]"),this.stage=document.querySelector(".k-stage"),this.hit=new Ht(99,99)}build(){let t=this.cv.clientWidth<768;this.wave=ug(t?110:230,t?44:64,20,9),this.wave.position.y=this.mini?-2.3:-1.75,this.mini&&(this.wave.material.uniforms.o.value=.6),this.scene.add(this.wave),this.dust=Qo(this.mini?40:t?60:130,[15,8,5],!1,26),this.scene.add(this.dust),this.stars=Qo(this.mini?4:12,[14,6,3],!0,62),this.scene.add(this.stars),this.slot&&(this.bs=new Ri,this.bc=new Te(30,1,.1,20),this.bc.position.set(0,-.08,5.6),this.brain=new Lo(t?3.6:3.8,1),this.bs.add(this.brain.group))}fit(){this.cam.position.set(0,.9,this.cam.aspect<1?8.6:7)}draw(t){let e=this.local(),n=e.in?e.x*5.2*Math.min(this.cam.aspect/1.6,1.3):99,s=e.in?1.6-(e.y+1)*2.4:99;e.in&&this.hit.x>50&&this.hit.set(n,s),this.hit.x=ln(this.hit.x,e.in?n:this.hit.x,5,t||.016),this.hit.y=ln(this.hit.y,e.in?s:this.hit.y,5,t||.016),this.amp=ln(this.amp||0,e.in?1:0,3,t||.016),this.wave.material.uniforms.m.value.set(this.hit.x+(1-this.amp)*40,this.hit.y),this.cam.position.x=this.mx*.5,this.cam.position.y=.9-this.my*.22,this.cam.lookAt(0,-.15,0);for(let o of[this.wave,this.dust,this.stars])o.material.uniforms.t.value=this.t,o.material.uniforms.px.value=this.dpr;let r=this.gl;if(r.setScissorTest(!1),r.setViewport(0,0,this.w,this.h),r.autoClear=!0,r.render(this.scene,this.cam),this.brain&&this.slot.offsetWidth){let o=this.cv.getBoundingClientRect(),a=this.slot.getBoundingClientRect(),c=a.width*.06,l=a.left-o.left-c,h=o.bottom-a.bottom-c,p=a.width+c*2,u=a.height+c*2,g=this.brain;g.u.t.value=this.t,g.u.px.value=this.dpr*(u/240),Un||(g.u.r.value=pc((this.t-.9)/2,0,1)),g.group.rotation.set(this.my*.18,Math.sin(this.t*.35)*.32+this.mx*.5,0),this.bc.aspect=p/u,this.bc.position.z=5.6*Math.max(1,1.12/this.bc.aspect),this.bc.updateProjectionMatrix(),r.autoClear=!1,r.setViewport(l,h,p,u),r.setScissor(l,h,p,u),r.setScissorTest(!0),r.render(this.bs,this.bc)}!this.mini&&this.stage&&!Un&&(this.stage.style.setProperty("--px",this.mx.toFixed(4)),this.stage.style.setProperty("--py",this.my.toFixed(4)))}},uc=class extends Ss{build(){let n=new Vn(.044,.34,.12),s=new ls;s.index=n.index,s.setAttribute("position",n.attributes.position),s.setAttribute("normal",n.attributes.normal);let r=new Float32Array(90);for(let w=0;w<90;w++)r[w]=w;s.setAttribute("i",new es(r,1)),s.instanceCount=90,this.u={t:{value:0},px:{value:1},p:{value:0},A:{value:No},B:{value:gc},D:{value:Ms},E:{value:ys}};let o=`uniform float t,px,p;uniform vec3 A,B,D,E;attribute float i;varying vec3 c;varying float al;varying vec3 vn;
      vec3 grad(float q){return q<.33?mix(A,B,q*3.):q<.7?mix(B,D,(q-.33)/.37):mix(D,E,(q-.7)/.3);}`,a=new ge({transparent:!0,uniforms:this.u,vertexShader:o+`void main(){float a=1.5708-(i+.5)/90.*6.28318;float on=smoothstep(i,i+1.,p);
        vec3 q=position;q.y+=${1.42}-(1.-on)*.05;q.z+=sin(t*1.3+i*.21)*.025;
        float s=sin(a-1.5708),k=cos(a-1.5708);q.xy=mat2(k,s,-s,k)*q.xy;vec3 nn=normal;nn.xy=mat2(k,s,-s,k)*nn.xy;
        vn=normalize(normalMatrix*nn);c=grad(i/90.);al=mix(.16,1.,on);gl_Position=projectionMatrix*modelViewMatrix*vec4(q,1.);}`,fragmentShader:"varying vec3 c;varying float al;varying vec3 vn;void main(){float l=.55+.45*max(dot(normalize(vn),normalize(vec3(-.4,.7,.8))),0.);gl_FragColor=vec4(c*l+vec3(.12)*pow(1.-abs(vn.z),2.),al);}"}),c=new We(s,a);c.frustumCulled=!1;let l=new pe;l.setAttribute("position",new qt(new Float32Array(270),3)),l.setAttribute("i",new qt(r.slice(),1));let h=new ge({transparent:!0,depthWrite:!1,depthTest:!1,blending:rn,uniforms:this.u,vertexShader:o+`void main(){float a=1.5708-(i+.5)/90.*6.28318;vec3 q=vec3(cos(a),sin(a),0.)*${1.42};c=grad(i/90.);al=.13*smoothstep(i,i+1.,p);vec4 mv=modelViewMatrix*vec4(q,1.);gl_Position=projectionMatrix*mv;gl_PointSize=px*330./-mv.z;}`,fragmentShader:`varying vec3 c;varying float al;void main(){${Ho}gl_FragColor=vec4(c,a*al);}`}),p=new xn(l,h);p.frustumCulled=!1;let u=new pe;u.setAttribute("position",new qt(new Float32Array(3),3));let g=new ge({transparent:!0,depthWrite:!1,depthTest:!1,blending:rn,uniforms:this.u,vertexShader:`uniform float p,px,t;void main(){float a=1.5708-p/90.*6.28318;vec4 mv=modelViewMatrix*vec4(vec3(cos(a),sin(a),.12)*vec3(${1.42},${1.42},1.),1.);gl_Position=projectionMatrix*mv;gl_PointSize=px*(420.+40.*sin(t*2.5))/-mv.z;}`,fragmentShader:`void main(){${bh}vec2 u=gl_PointCoord;vec3 c=mix(vec3(1.,.12,.3),vec3(.45,.88,1.),smoothstep(.25,.75,u.x+.25-u.y*.5));gl_FragColor=vec4(mix(c,vec3(1.),smoothstep(.55,1.,a)),a);}`}),m=new xn(u,g);m.frustumCulled=!1,this.dust=Qo(46,[4.6,4.2,2],!1,13),this.g=new pn,this.g.add(p,c,m),this.scene.add(this.g,this.dust),this.num=document.querySelector("[data-ring-num]"),this.shown=90,this.q=Un?1:0}fit(){this.cam.fov=34,this.cam.position.set(0,0,6.3*Math.max(1,1/this.cam.aspect))}draw(t){if(!this.go){let o=this.cv.getBoundingClientRect(),a=o.top+o.height*.5;this.go=a>0&&a<innerHeight*.9}this.go&&(this.q=pc(this.q+t/2.8,0,1));let e=this.u,n=1-Math.pow(1-this.q,3),s=4+n*3,r=Math.round(n*90);e.p.value=n*90,e.t.value=s,e.px.value=this.dpr*this.h/560,this.dust.material.uniforms.t.value=s,this.dust.material.uniforms.px.value=this.dpr,this.g.rotation.set(-.12,.2,0),this.num&&r!==this.shown&&(this.shown=r,this.num.textContent=r),this.gl.render(this.scene,this.cam),this.done=this.q===1}},Th=[[-.1,.78,.32],[-.86,-.02,.34],[-.74,.52,.34],[.42,.66,.34],[.9,.1,.3],[-.22,-.42,.6]],fg=[.05,.42,.34,-.22,-.44,.08],fc=class extends Ss{build(){this.brain=new Lo(4,1),this.scene.add(this.brain.group),this.dust=Qo(50,[5,4,2],!1,11),this.scene.add(this.dust),this.ry=0,this.rx=0,this.drag=0,this.vy=0,this.f=new L(...Th[0]),this.i=0;let t=this.cv,e=null;t.addEventListener("pointerdown",s=>{e=s.clientX;try{t.setPointerCapture(s.pointerId)}catch{}t.classList.add("grab")}),t.addEventListener("pointermove",s=>{e!==null&&(this.vy=(s.clientX-e)*.008,this.drag+=this.vy,e=s.clientX)});let n=()=>{e=null,t.classList.remove("grab")};t.addEventListener("pointerup",n),t.addEventListener("pointercancel",n),this.held=()=>e!==null,addEventListener("aitl:skill",s=>{this.i=s.detail,Un&&this.draw(0)})}fit(){this.cam.fov=32,this.cam.position.set(0,-.04,4.9*Math.max(1,1.14/this.cam.aspect))}draw(t){let e=this.brain,n=Th[this.i],s=t||1;this.f.set(ln(this.f.x,n[0],4,s),ln(this.f.y,n[1],4,s),ln(this.f.z,n[2],4,s)),e.u.f.value.copy(this.f),Un||(e.u.r.value=pc(e.u.r.value+t/2.2,0,1)),e.u.fa.value=ln(e.u.fa.value,e.u.r.value>.85?1:0,3,s),this.held()||(this.drag+=this.vy,this.vy*=Math.exp(-4*t),this.drag=ln(this.drag,Math.round(this.drag/6.28318)*6.28318,.7,t)),this.ry=ln(this.ry,fg[this.i],2.2,s),e.group.rotation.set(this.my*.16,this.ry+this.drag+this.mx*.22+Math.sin(this.t*.4)*.06,0),e.u.t.value=this.t,e.u.px.value=this.dpr*this.h/520,this.dust.material.uniforms.t.value=this.t,this.dust.material.uniforms.px.value=this.dpr,this.gl.render(this.scene,this.cam)}},mc=[],dg=new IntersectionObserver(i=>i.forEach(t=>{let e=mc.find(n=>n.cv===t.target);if(!(!e||e.dead)){if(t.isIntersecting&&!e.gl){try{e.boot()}catch{e.dead=!0,e.cv.classList.add("off");return}Un&&(e.t=4,e.draw(0))}e.on=t.isIntersecting,Rh()}}),{rootMargin:"120px 0px"});document.querySelectorAll("canvas[data-scene]").forEach(i=>{let t=i.dataset.scene,e=t==="ring"?new uc(i):t==="brain"?new fc(i):new hc(i,t==="wave");i._view=e,mc.push(e),dg.observe(i)});var dc=0,Ac=0;function Ch(i){let t=Math.min((i-Ac)/1e3||.016,.05);Ac=i;let e=!1;for(let n of mc)n.on&&n.gl&&!n.done&&(n.tick(t),e=!0);dc=e&&!document.hidden?requestAnimationFrame(Ch):0}function Rh(){!dc&&!Un&&!document.hidden&&(Ac=performance.now(),dc=requestAnimationFrame(Ch))}document.addEventListener("visibilitychange",Rh);})();
