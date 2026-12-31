/*! Kantor AI. Berisi three.js r170 (MIT, lihat LISENSI-three.txt). */
var Bc=2;var Oc=1,Co=2,Io=0;var zc=5;var Po=201;var Lo=1;var Hc=4;var Gc=1000;var Os=1003;var Do=1006;var Uo=1014;var Wc=1016;var Vc="",No="srgb";class rs{addEventListener(t,e){if(this._listeners===void 0)this._listeners={};let n=this._listeners;if(n[t]===void 0)n[t]=[];if(n[t].indexOf(e)===-1)n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let i=this._listeners[t];if(i!==void 0){let s=i.indexOf(e);if(s!==-1)i.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,t);t.target=null}}}var fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var qa=Math.PI/180,wo=180/Math.PI;function dr(){let t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(fn[t&255]+fn[t>>8&255]+fn[t>>16&255]+fn[t>>24&255]+"-"+fn[e&255]+fn[e>>8&255]+"-"+fn[e>>16&15|64]+fn[e>>24&255]+"-"+fn[n&63|128]+fn[n>>8&255]+"-"+fn[n>>16&255]+fn[n>>24&255]+fn[i&255]+fn[i>>8&255]+fn[i>>16&255]+fn[i>>24&255]).toLowerCase()}function mn(t,e,n){return Math.max(e,Math.min(n,t))}function Hu(t,e){return(t%e+e)%e}function Ya(t,e,n){return(1-n)*t+n*e}function nr(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw Error("Invalid component type.")}}function Tn(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw Error("Invalid component type.")}}class ie{constructor(t=0,e=0){ie.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(mn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,r=this.y-t.y;return this.x=s*n-r*i+t.x,this.y=s*i+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ee{constructor(t,e,n,i,s,r,o,a,c){if(ee.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0)this.set(t,e,n,i,s,r,o,a,c)}set(t,e,n,i,s,r,o,a,c){let l=this.elements;return l[0]=t,l[1]=i,l[2]=o,l[3]=e,l[4]=s,l[5]=a,l[6]=n,l[7]=r,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,r=n[0],o=n[3],a=n[6],c=n[1],l=n[4],h=n[7],u=n[2],d=n[5],f=n[8],_=i[0],x=i[3],p=i[6],m=i[1],v=i[4],y=i[7],w=i[2],R=i[5],E=i[8];return s[0]=r*_+o*m+a*w,s[3]=r*x+o*v+a*R,s[6]=r*p+o*y+a*E,s[1]=c*_+l*m+h*w,s[4]=c*x+l*v+h*R,s[7]=c*p+l*y+h*E,s[2]=u*_+d*m+f*w,s[5]=u*x+d*v+f*R,s[8]=u*p+d*y+f*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],o=t[5],a=t[6],c=t[7],l=t[8];return e*r*l-e*o*c-n*s*l+n*o*a+i*s*c-i*r*a}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],o=t[5],a=t[6],c=t[7],l=t[8],h=l*r-o*c,u=o*a-l*s,d=c*s-r*a,f=e*h+n*u+i*d;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/f;return t[0]=h*_,t[1]=(i*c-l*n)*_,t[2]=(o*n-i*r)*_,t[3]=u*_,t[4]=(l*e-i*a)*_,t[5]=(i*s-o*e)*_,t[6]=d*_,t[7]=(n*a-c*e)*_,t[8]=(r*e-n*s)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,r,o){let a=Math.cos(s),c=Math.sin(s);return this.set(n*a,n*c,-n*(a*r+c*o)+r+t,-i*c,i*a,-i*(-c*r+a*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Za.makeScale(t,e)),this}rotate(t){return this.premultiply(Za.makeRotation(-t)),this}translate(t,e){return this.premultiply(Za.makeTranslation(t,e)),this}makeTranslation(t,e){if(t.isVector2)this.set(1,0,t.x,0,1,t.y,0,0,1);else this.set(1,0,t,0,1,e,0,0,1);return this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}var Za=new ee;function Xc(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function aa(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function Gu(){let t=aa("canvas");return t.style.display="block",t}var Wl={};function lr(t){if(t in Wl)return;Wl[t]=!0,console.warn(t)}function Wu(t,e,n){return new Promise(function(i,s){function r(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:s();break;case t.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}function Vu(t){let e=t.elements;e[2]=0.5*e[2]+0.5*e[3],e[6]=0.5*e[6]+0.5*e[7],e[10]=0.5*e[10]+0.5*e[11],e[14]=0.5*e[14]+0.5*e[15]}function Xu(t){let e=t.elements;if(e[11]===-1)e[10]=-e[10]-1,e[14]=-e[14];else e[10]=-e[10],e[14]=-e[14]+1}var me={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(t,e,n){if(this.enabled===!1||e===n||!e||!n)return t;if(this.spaces[e].transfer==="srgb")t.r=yi(t.r),t.g=yi(t.g),t.b=yi(t.b);if(this.spaces[e].primaries!==this.spaces[n].primaries)t.applyMatrix3(this.spaces[e].toXYZ),t.applyMatrix3(this.spaces[n].fromXYZ);if(this.spaces[n].transfer==="srgb")t.r=Fs(t.r),t.g=Fs(t.g),t.b=Fs(t.b);return t},fromWorkingColorSpace:function(t,e){return this.convert(t,this.workingColorSpace,e)},toWorkingColorSpace:function(t,e){return this.convert(t,e,this.workingColorSpace)},getPrimaries:function(t){return this.spaces[t].primaries},getTransfer:function(t){if(t==="")return"linear";return this.spaces[t].transfer},getLuminanceCoefficients:function(t,e=this.workingColorSpace){return t.fromArray(this.spaces[e].luminanceCoefficients)},define:function(t){Object.assign(this.spaces,t)},_getMatrix:function(t,e,n){return t.copy(this.spaces[e].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(t){return this.spaces[t].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(t=this.workingColorSpace){return this.spaces[t].workingColorSpaceConfig.unpackColorSpace}};function yi(t){return t<0.04045?t*0.0773993808:Math.pow(t*0.9478672986+0.0521327014,2.4)}function Fs(t){return t<0.0031308?t*12.92:1.055*Math.pow(t,0.41666)-0.055}var Vl=[0.64,0.33,0.3,0.6,0.15,0.06],Xl=[0.2126,0.7152,0.0722],ql=[0.3127,0.329],Yl=new ee().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),Zl=new ee().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);me.define({["srgb-linear"]:{primaries:Vl,whitePoint:ql,transfer:"linear",toXYZ:Yl,fromXYZ:Zl,luminanceCoefficients:Xl,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:Vl,whitePoint:ql,transfer:"srgb",toXYZ:Yl,fromXYZ:Zl,luminanceCoefficients:Xl,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}});var Ms;class qc{static getDataURL(t){if(/^data:/i.test(t.src))return t.src;if(typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{if(Ms===void 0)Ms=aa("canvas");Ms.width=t.width,Ms.height=t.height;let n=Ms.getContext("2d");if(t instanceof ImageData)n.putImageData(t,0,0);else n.drawImage(t,0,0,t.width,t.height);e=Ms}if(e.width>2048||e.height>2048)return console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",0.6);else return e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=aa("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=yi(s[r]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)if(e instanceof Uint8Array||e instanceof Uint8ClampedArray)e[n]=Math.floor(yi(e[n]/255)*255);else e[n]=yi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}var qu=0;class ko{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:qu++}),this.uuid=dr(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){if(t===!0)this.version++}toJSON(t){let e=t===void 0||typeof t==="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,o=i.length;r<o;r++)if(i[r].isDataTexture)s.push($a(i[r].image));else s.push($a(i[r]))}else s=$a(i);n.url=s}if(!e)t.images[this.uuid]=n;return n}}function $a(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap)return qc.getDataURL(t);else if(t.data)return{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name};else return console.warn("THREE.Texture: Unable to serialize Texture."),{}}var Yu=0;class gn extends rs{constructor(t=gn.DEFAULT_IMAGE,e=gn.DEFAULT_MAPPING,n=1001,i=1001,s=1006,r=1008,o=1023,a=1009,c=gn.DEFAULT_ANISOTROPY,l=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:Yu++}),this.uuid=dr(),this.name="",this.source=new ko(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=a,this.offset=new ie(0,0),this.repeat=new ie(1,1),this.center=new ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ee,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t==="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)n.userData=this.userData;if(!e)t.textures[this.uuid]=n;return n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==300)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case 1000:t.x=t.x-Math.floor(t.x);break;case 1001:t.x=t.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(t.x)%2)===1)t.x=Math.ceil(t.x)-t.x;else t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case 1000:t.y=t.y-Math.floor(t.y);break;case 1001:t.y=t.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(t.y)%2)===1)t.y=Math.ceil(t.y)-t.y;else t.y=t.y-Math.floor(t.y);break}if(this.flipY)t.y=1-t.y;return t}set needsUpdate(t){if(t===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(t){if(t===!0)this.pmremVersion++}}gn.DEFAULT_IMAGE=null;gn.DEFAULT_MAPPING=300;gn.DEFAULT_ANISOTROPY=1;class Me{constructor(t=0,e=0,n=0,i=1){Me.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*e+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*e+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*e+r[7]*n+r[11]*i+r[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);if(e<0.0001)this.x=1,this.y=0,this.z=0;else this.x=t.x/e,this.y=t.y/e,this.z=t.z/e;return this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,r=0.01,o=0.1,a=t.elements,c=a[0],l=a[4],h=a[8],u=a[1],d=a[5],f=a[9],_=a[2],x=a[6],p=a[10];if(Math.abs(l-u)<0.01&&Math.abs(h-_)<0.01&&Math.abs(f-x)<0.01){if(Math.abs(l+u)<0.1&&Math.abs(h+_)<0.1&&Math.abs(f+x)<0.1&&Math.abs(c+d+p-3)<0.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,y=(d+1)/2,w=(p+1)/2,R=(l+u)/4,E=(h+_)/4,T=(f+x)/4;if(v>y&&v>w)if(v<0.01)n=0,i=0.707106781,s=0.707106781;else n=Math.sqrt(v),i=R/n,s=E/n;else if(y>w)if(y<0.01)n=0.707106781,i=0,s=0.707106781;else i=Math.sqrt(y),n=R/i,s=T/i;else if(w<0.01)n=0.707106781,i=0.707106781,s=0;else s=Math.sqrt(w),n=E/s,i=T/s;return this.set(n,i,s,e),this}let m=Math.sqrt((x-f)*(x-f)+(h-_)*(h-_)+(u-l)*(u-l));if(Math.abs(m)<0.001)m=1;return this.x=(x-f)/m,this.y=(h-_)/m,this.z=(u-l)/m,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Yc extends rs{constructor(t=1,e=1,n={}){super();this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Me(0,0,t,e),this.scissorTest=!1,this.viewport=new Me(0,0,t,e);let i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new gn(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let r=n.count;for(let o=0;o<r;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);if(this.texture.source=new ko(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null)this.depthTexture=t.depthTexture.clone();return this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ii extends Yc{constructor(t=1,e=1,n={}){super(t,e,n);this.isWebGLRenderTarget=!0}}class Fo extends gn{constructor(t=null,e=1,n=1,i=1){super(null);this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Zc extends gn{constructor(t=null,e=1,n=1,i=1){super(null);this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Nn{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,r,o){let a=n[i+0],c=n[i+1],l=n[i+2],h=n[i+3],u=s[r+0],d=s[r+1],f=s[r+2],_=s[r+3];if(o===0){t[e+0]=a,t[e+1]=c,t[e+2]=l,t[e+3]=h;return}if(o===1){t[e+0]=u,t[e+1]=d,t[e+2]=f,t[e+3]=_;return}if(h!==_||a!==u||c!==d||l!==f){let x=1-o,p=a*u+c*d+l*f+h*_,m=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let w=Math.sqrt(v),R=Math.atan2(w,p*m);x=Math.sin(x*R)/w,o=Math.sin(o*R)/w}let y=o*m;if(a=a*x+u*y,c=c*x+d*y,l=l*x+f*y,h=h*x+_*y,x===1-o){let w=1/Math.sqrt(a*a+c*c+l*l+h*h);a*=w,c*=w,l*=w,h*=w}}t[e]=a,t[e+1]=c,t[e+2]=l,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,i,s,r){let o=n[i],a=n[i+1],c=n[i+2],l=n[i+3],h=s[r],u=s[r+1],d=s[r+2],f=s[r+3];return t[e]=o*f+l*h+a*d-c*u,t[e+1]=a*f+l*u+c*h-o*d,t[e+2]=c*f+l*d+o*u-a*h,t[e+3]=l*f-o*h-a*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let{_x:n,_y:i,_z:s,_order:r}=t,{cos:o,sin:a}=Math,c=o(n/2),l=o(i/2),h=o(s/2),u=a(n/2),d=a(i/2),f=a(s/2);switch(r){case"XYZ":this._x=u*l*h+c*d*f,this._y=c*d*h-u*l*f,this._z=c*l*f+u*d*h,this._w=c*l*h-u*d*f;break;case"YXZ":this._x=u*l*h+c*d*f,this._y=c*d*h-u*l*f,this._z=c*l*f-u*d*h,this._w=c*l*h+u*d*f;break;case"ZXY":this._x=u*l*h-c*d*f,this._y=c*d*h+u*l*f,this._z=c*l*f+u*d*h,this._w=c*l*h-u*d*f;break;case"ZYX":this._x=u*l*h-c*d*f,this._y=c*d*h+u*l*f,this._z=c*l*f-u*d*h,this._w=c*l*h+u*d*f;break;case"YZX":this._x=u*l*h+c*d*f,this._y=c*d*h+u*l*f,this._z=c*l*f-u*d*h,this._w=c*l*h-u*d*f;break;case"XZY":this._x=u*l*h-c*d*f,this._y=c*d*h-u*l*f,this._z=c*l*f+u*d*h,this._w=c*l*h+u*d*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}if(e===!0)this._onChangeCallback();return this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],r=e[1],o=e[5],a=e[9],c=e[2],l=e[6],h=e[10],u=n+o+h;if(u>0){let d=0.5/Math.sqrt(u+1);this._w=0.25/d,this._x=(l-a)*d,this._y=(s-c)*d,this._z=(r-i)*d}else if(n>o&&n>h){let d=2*Math.sqrt(1+n-o-h);this._w=(l-a)/d,this._x=0.25*d,this._y=(i+r)/d,this._z=(s+c)/d}else if(o>h){let d=2*Math.sqrt(1+o-n-h);this._w=(s-c)/d,this._x=(i+r)/d,this._y=0.25*d,this._z=(a+l)/d}else{let d=2*Math.sqrt(1+h-n-o);this._w=(r-i)/d,this._x=(s+c)/d,this._y=(a+l)/d,this._z=0.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;if(n<Number.EPSILON)if(n=0,Math.abs(t.x)>Math.abs(t.z))this._x=-t.y,this._y=t.x,this._z=0,this._w=n;else this._x=0,this._y=-t.z,this._z=t.y,this._w=n;else this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n;return this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(mn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();if(t===0)this._x=0,this._y=0,this._z=0,this._w=1;else t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t;return this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let{_x:n,_y:i,_z:s,_w:r}=t,{_x:o,_y:a,_z:c,_w:l}=e;return this._x=n*l+r*o+i*c-s*a,this._y=i*l+r*a+s*o-n*c,this._z=s*l+r*c+n*a-i*o,this._w=r*l-n*o-i*a-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,s=this._z,r=this._w,o=r*t._w+n*t._x+i*t._y+s*t._z;if(o<0)this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o;else this.copy(t);if(o>=1)return this._w=r,this._x=n,this._y=i,this._z=s,this;let a=1-o*o;if(a<=Number.EPSILON){let d=1-e;return this._w=d*r+e*this._w,this._x=d*n+e*this._x,this._y=d*i+e*this._y,this._z=d*s+e*this._z,this.normalize(),this}let c=Math.sqrt(a),l=Math.atan2(c,o),h=Math.sin((1-e)*l)/c,u=Math.sin(e*l)/c;return this._w=r*h+this._w*u,this._x=n*h+this._x*u,this._y=i*h+this._y*u,this._z=s*h+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class F{constructor(t=0,e=0,n=0){F.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){if(n===void 0)n=this.z;return this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion($l.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion($l.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,r=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,{x:s,y:r,z:o,w:a}=t,c=2*(r*i-o*n),l=2*(o*e-s*i),h=2*(s*n-r*e);return this.x=e+a*c+r*h-o*l,this.y=n+a*l+o*c-s*h,this.z=i+a*h+s*l-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let{x:n,y:i,z:s}=t,{x:r,y:o,z:a}=e;return this.x=i*a-s*o,this.y=s*r-n*a,this.z=n*o-i*r,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ja.copy(this).projectOnVector(t),this.sub(ja)}reflect(t){return this.sub(ja.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(mn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var ja=new F,$l=new Nn;class Ni{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint($n.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint($n.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=$n.copy(e).multiplyScalar(0.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let r=0,o=s.count;r<o;r++){if(t.isMesh===!0)t.getVertexPosition(r,$n);else $n.fromBufferAttribute(s,r);$n.applyMatrix4(t.matrixWorld),this.expandByPoint($n)}else{if(t.boundingBox!==void 0){if(t.boundingBox===null)t.computeBoundingBox();Fr.copy(t.boundingBox)}else{if(n.boundingBox===null)n.computeBoundingBox();Fr.copy(n.boundingBox)}Fr.applyMatrix4(t.matrixWorld),this.union(Fr)}}let i=t.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,$n),$n.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;if(t.normal.x>0)e=t.normal.x*this.min.x,n=t.normal.x*this.max.x;else e=t.normal.x*this.max.x,n=t.normal.x*this.min.x;if(t.normal.y>0)e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y;else e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y;if(t.normal.z>0)e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z;else e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z;return e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ir),Br.subVectors(this.max,ir),Es.subVectors(t.a,ir),Ts.subVectors(t.b,ir),ws.subVectors(t.c,ir),Ri.subVectors(Ts,Es),Ci.subVectors(ws,Ts),Ji.subVectors(Es,ws);let e=[0,-Ri.z,Ri.y,0,-Ci.z,Ci.y,0,-Ji.z,Ji.y,Ri.z,0,-Ri.x,Ci.z,0,-Ci.x,Ji.z,0,-Ji.x,-Ri.y,Ri.x,0,-Ci.y,Ci.x,0,-Ji.y,Ji.x,0];if(!Ja(e,Es,Ts,ws,Br))return!1;if(e=[1,0,0,0,1,0,0,0,1],!Ja(e,Es,Ts,ws,Br))return!1;return Or.crossVectors(Ri,Ci),e=[Or.x,Or.y,Or.z],Ja(e,Es,Ts,ws,Br)}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,$n).distanceTo(t)}getBoundingSphere(t){if(this.isEmpty())t.makeEmpty();else this.getCenter(t.center),t.radius=this.getSize($n).length()*0.5;return t}intersect(t){if(this.min.max(t.min),this.max.min(t.max),this.isEmpty())this.makeEmpty();return this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){if(this.isEmpty())return this;return pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(pi),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}var pi=[new F,new F,new F,new F,new F,new F,new F,new F],$n=new F,Fr=new Ni,Es=new F,Ts=new F,ws=new F,Ri=new F,Ci=new F,Ji=new F,ir=new F,Br=new F,Or=new F,Ki=new F;function Ja(t,e,n,i,s){for(let r=0,o=t.length-3;r<=o;r+=3){Ki.fromArray(t,r);let a=s.x*Math.abs(Ki.x)+s.y*Math.abs(Ki.y)+s.z*Math.abs(Ki.z),c=e.dot(Ki),l=n.dot(Ki),h=i.dot(Ki);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Zu=new Ni,sr=new F,Ka=new F;class oa{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;if(e!==void 0)n.copy(e);else Zu.setFromPoints(t).getCenter(n);let i=0;for(let s=0,r=t.length;s<r;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);if(e.copy(t),n>this.radius*this.radius)e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center);return e}getBoundingBox(t){if(this.isEmpty())return t.makeEmpty(),t;return t.set(this.center,this.center),t.expandByScalar(this.radius),t}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;sr.subVectors(t,this.center);let e=sr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*0.5;this.center.addScaledVector(sr,i/n),this.radius+=i}return this}union(t){if(t.isEmpty())return this;if(this.isEmpty())return this.copy(t),this;if(this.center.equals(t.center)===!0)this.radius=Math.max(this.radius,t.radius);else Ka.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(sr.copy(t.center).add(Ka)),this.expandByPoint(sr.copy(t.center).sub(Ka));return this}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}var mi=new F,Qa=new F,zr=new F,Ii=new F,to=new F,Hr=new F,eo=new F;class Bo{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,mi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);if(n<0)return e.copy(this.origin);return e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=mi.subVectors(t,this.origin).dot(this.direction);if(e<0)return this.origin.distanceToSquared(t);return mi.copy(this.origin).addScaledVector(this.direction,e),mi.distanceToSquared(t)}distanceSqToSegment(t,e,n,i){Qa.copy(t).add(e).multiplyScalar(0.5),zr.copy(e).sub(t).normalize(),Ii.copy(this.origin).sub(Qa);let s=t.distanceTo(e)*0.5,r=-this.direction.dot(zr),o=Ii.dot(this.direction),a=-Ii.dot(zr),c=Ii.lengthSq(),l=Math.abs(1-r*r),h,u,d,f;if(l>0)if(h=r*a-o,u=r*o-a,f=s*l,h>=0)if(u>=-f)if(u<=f){let _=1/l;h*=_,u*=_,d=h*(h+r*u+2*o)+u*(r*h+u+2*a)+c}else u=s,h=Math.max(0,-(r*u+o)),d=-h*h+u*(u+2*a)+c;else u=-s,h=Math.max(0,-(r*u+o)),d=-h*h+u*(u+2*a)+c;else if(u<=-f)h=Math.max(0,-(-r*s+o)),u=h>0?-s:Math.min(Math.max(-s,-a),s),d=-h*h+u*(u+2*a)+c;else if(u<=f)h=0,u=Math.min(Math.max(-s,-a),s),d=u*(u+2*a)+c;else h=Math.max(0,-(r*s+o)),u=h>0?s:Math.min(Math.max(-s,-a),s),d=-h*h+u*(u+2*a)+c;else u=r>0?-s:s,h=Math.max(0,-(r*u+o)),d=-h*h+u*(u+2*a)+c;if(n)n.copy(this.origin).addScaledVector(this.direction,h);if(i)i.copy(Qa).addScaledVector(zr,u);return d}intersectSphere(t,e){mi.subVectors(t.center,this.origin);let n=mi.dot(this.direction),i=mi.dot(mi)-n*n,s=t.radius*t.radius;if(i>s)return null;let r=Math.sqrt(s-i),o=n-r,a=n+r;if(a<0)return null;if(o<0)return this.at(a,e);return this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0){if(t.distanceToPoint(this.origin)===0)return 0;return null}let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);if(n===null)return null;return this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);if(e===0)return!0;if(t.normal.dot(this.direction)*e<0)return!0;return!1}intersectBox(t,e){let n,i,s,r,o,a,c=1/this.direction.x,l=1/this.direction.y,h=1/this.direction.z,u=this.origin;if(c>=0)n=(t.min.x-u.x)*c,i=(t.max.x-u.x)*c;else n=(t.max.x-u.x)*c,i=(t.min.x-u.x)*c;if(l>=0)s=(t.min.y-u.y)*l,r=(t.max.y-u.y)*l;else s=(t.max.y-u.y)*l,r=(t.min.y-u.y)*l;if(n>r||s>i)return null;if(s>n||isNaN(n))n=s;if(r<i||isNaN(i))i=r;if(h>=0)o=(t.min.z-u.z)*h,a=(t.max.z-u.z)*h;else o=(t.max.z-u.z)*h,a=(t.min.z-u.z)*h;if(n>a||o>i)return null;if(o>n||n!==n)n=o;if(a<i||i!==i)i=a;if(i<0)return null;return this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,mi)!==null}intersectTriangle(t,e,n,i,s){to.subVectors(e,t),Hr.subVectors(n,t),eo.crossVectors(to,Hr);let r=this.direction.dot(eo),o;if(r>0){if(i)return null;o=1}else if(r<0)o=-1,r=-r;else return null;Ii.subVectors(this.origin,t);let a=o*this.direction.dot(Hr.crossVectors(Ii,Hr));if(a<0)return null;let c=o*this.direction.dot(to.cross(Ii));if(c<0)return null;if(a+c>r)return null;let l=-o*Ii.dot(eo);if(l<0)return null;return this.at(l/r,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ne{constructor(t,e,n,i,s,r,o,a,c,l,h,u,d,f,_,x){if(ne.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0)this.set(t,e,n,i,s,r,o,a,c,l,h,u,d,f,_,x)}set(t,e,n,i,s,r,o,a,c,l,h,u,d,f,_,x){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=s,p[5]=r,p[9]=o,p[13]=a,p[2]=c,p[6]=l,p[10]=h,p[14]=u,p[3]=d,p[7]=f,p[11]=_,p[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ne().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/As.setFromMatrixColumn(t,0).length(),s=1/As.setFromMatrixColumn(t,1).length(),r=1/As.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,{x:n,y:i,z:s}=t,r=Math.cos(n),o=Math.sin(n),a=Math.cos(i),c=Math.sin(i),l=Math.cos(s),h=Math.sin(s);if(t.order==="XYZ"){let u=r*l,d=r*h,f=o*l,_=o*h;e[0]=a*l,e[4]=-a*h,e[8]=c,e[1]=d+f*c,e[5]=u-_*c,e[9]=-o*a,e[2]=_-u*c,e[6]=f+d*c,e[10]=r*a}else if(t.order==="YXZ"){let u=a*l,d=a*h,f=c*l,_=c*h;e[0]=u+_*o,e[4]=f*o-d,e[8]=r*c,e[1]=r*h,e[5]=r*l,e[9]=-o,e[2]=d*o-f,e[6]=_+u*o,e[10]=r*a}else if(t.order==="ZXY"){let u=a*l,d=a*h,f=c*l,_=c*h;e[0]=u-_*o,e[4]=-r*h,e[8]=f+d*o,e[1]=d+f*o,e[5]=r*l,e[9]=_-u*o,e[2]=-r*c,e[6]=o,e[10]=r*a}else if(t.order==="ZYX"){let u=r*l,d=r*h,f=o*l,_=o*h;e[0]=a*l,e[4]=f*c-d,e[8]=u*c+_,e[1]=a*h,e[5]=_*c+u,e[9]=d*c-f,e[2]=-c,e[6]=o*a,e[10]=r*a}else if(t.order==="YZX"){let u=r*a,d=r*c,f=o*a,_=o*c;e[0]=a*l,e[4]=_-u*h,e[8]=f*h+d,e[1]=h,e[5]=r*l,e[9]=-o*l,e[2]=-c*l,e[6]=d*h+f,e[10]=u-_*h}else if(t.order==="XZY"){let u=r*a,d=r*c,f=o*a,_=o*c;e[0]=a*l,e[4]=-h,e[8]=c*l,e[1]=u*h+_,e[5]=r*l,e[9]=d*h-f,e[2]=f*h-d,e[6]=o*l,e[10]=_*h+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose($u,t,ju)}lookAt(t,e,n){let i=this.elements;if(Ln.subVectors(t,e),Ln.lengthSq()===0)Ln.z=1;if(Ln.normalize(),Pi.crossVectors(n,Ln),Pi.lengthSq()===0){if(Math.abs(n.z)===1)Ln.x+=0.0001;else Ln.z+=0.0001;Ln.normalize(),Pi.crossVectors(n,Ln)}return Pi.normalize(),Gr.crossVectors(Ln,Pi),i[0]=Pi.x,i[4]=Gr.x,i[8]=Ln.x,i[1]=Pi.y,i[5]=Gr.y,i[9]=Ln.y,i[2]=Pi.z,i[6]=Gr.z,i[10]=Ln.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,r=n[0],o=n[4],a=n[8],c=n[12],l=n[1],h=n[5],u=n[9],d=n[13],f=n[2],_=n[6],x=n[10],p=n[14],m=n[3],v=n[7],y=n[11],w=n[15],R=i[0],E=i[4],T=i[8],L=i[12],b=i[1],S=i[5],C=i[9],G=i[13],z=i[2],H=i[6],q=i[10],V=i[14],Z=i[3],B=i[7],rt=i[11],et=i[15];return s[0]=r*R+o*b+a*z+c*Z,s[4]=r*E+o*S+a*H+c*B,s[8]=r*T+o*C+a*q+c*rt,s[12]=r*L+o*G+a*V+c*et,s[1]=l*R+h*b+u*z+d*Z,s[5]=l*E+h*S+u*H+d*B,s[9]=l*T+h*C+u*q+d*rt,s[13]=l*L+h*G+u*V+d*et,s[2]=f*R+_*b+x*z+p*Z,s[6]=f*E+_*S+x*H+p*B,s[10]=f*T+_*C+x*q+p*rt,s[14]=f*L+_*G+x*V+p*et,s[3]=m*R+v*b+y*z+w*Z,s[7]=m*E+v*S+y*H+w*B,s[11]=m*T+v*C+y*q+w*rt,s[15]=m*L+v*G+y*V+w*et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],r=t[1],o=t[5],a=t[9],c=t[13],l=t[2],h=t[6],u=t[10],d=t[14],f=t[3],_=t[7],x=t[11],p=t[15];return f*(+s*a*h-i*c*h-s*o*u+n*c*u+i*o*d-n*a*d)+_*(+e*a*d-e*c*u+s*r*u-i*r*d+i*c*l-s*a*l)+x*(+e*c*h-e*o*d-s*r*h+n*r*d+s*o*l-n*c*l)+p*(-i*o*l-e*a*h+e*o*u+i*r*h-n*r*u+n*a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;if(t.isVector3)i[12]=t.x,i[13]=t.y,i[14]=t.z;else i[12]=t,i[13]=e,i[14]=n;return this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],o=t[5],a=t[6],c=t[7],l=t[8],h=t[9],u=t[10],d=t[11],f=t[12],_=t[13],x=t[14],p=t[15],m=h*x*c-_*u*c+_*a*d-o*x*d-h*a*p+o*u*p,v=f*u*c-l*x*c-f*a*d+r*x*d+l*a*p-r*u*p,y=l*_*c-f*h*c+f*o*d-r*_*d-l*o*p+r*h*p,w=f*h*a-l*_*a-f*o*u+r*_*u+l*o*x-r*h*x,R=e*m+n*v+i*y+s*w;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/R;return t[0]=m*E,t[1]=(_*u*s-h*x*s-_*i*d+n*x*d+h*i*p-n*u*p)*E,t[2]=(o*x*s-_*a*s+_*i*c-n*x*c-o*i*p+n*a*p)*E,t[3]=(h*a*s-o*u*s-h*i*c+n*u*c+o*i*d-n*a*d)*E,t[4]=v*E,t[5]=(l*x*s-f*u*s+f*i*d-e*x*d-l*i*p+e*u*p)*E,t[6]=(f*a*s-r*x*s-f*i*c+e*x*c+r*i*p-e*a*p)*E,t[7]=(r*u*s-l*a*s+l*i*c-e*u*c-r*i*d+e*a*d)*E,t[8]=y*E,t[9]=(f*h*s-l*_*s-f*n*d+e*_*d+l*n*p-e*h*p)*E,t[10]=(r*_*s-f*o*s+f*n*c-e*_*c-r*n*p+e*o*p)*E,t[11]=(l*o*s-r*h*s-l*n*c+e*h*c+r*n*d-e*o*d)*E,t[12]=w*E,t[13]=(l*_*i-f*h*i+f*n*u-e*_*u-l*n*x+e*h*x)*E,t[14]=(f*o*i-r*_*i-f*n*a+e*_*a+r*n*x-e*o*x)*E,t[15]=(r*h*i-l*o*i+l*n*a-e*h*a-r*n*u+e*o*u)*E,this}scale(t){let e=this.elements,{x:n,y:i,z:s}=t;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){if(t.isVector3)this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1);else this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1);return this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,{x:r,y:o,z:a}=t,c=s*r,l=s*o;return this.set(c*r+n,c*o-i*a,c*a+i*o,0,c*o+i*a,l*o+n,l*a-i*r,0,c*a-i*o,l*a+i*r,s*a*a+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,r){return this.set(1,n,s,0,t,1,r,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,{_x:s,_y:r,_z:o,_w:a}=e,c=s+s,l=r+r,h=o+o,u=s*c,d=s*l,f=s*h,_=r*l,x=r*h,p=o*h,m=a*c,v=a*l,y=a*h,{x:w,y:R,z:E}=n;return i[0]=(1-(_+p))*w,i[1]=(d+y)*w,i[2]=(f-v)*w,i[3]=0,i[4]=(d-y)*R,i[5]=(1-(u+p))*R,i[6]=(x+m)*R,i[7]=0,i[8]=(f+v)*E,i[9]=(x-m)*E,i[10]=(1-(u+_))*E,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,s=As.set(i[0],i[1],i[2]).length(),r=As.set(i[4],i[5],i[6]).length(),o=As.set(i[8],i[9],i[10]).length();if(this.determinant()<0)s=-s;t.x=i[12],t.y=i[13],t.z=i[14],jn.copy(this);let c=1/s,l=1/r,h=1/o;return jn.elements[0]*=c,jn.elements[1]*=c,jn.elements[2]*=c,jn.elements[4]*=l,jn.elements[5]*=l,jn.elements[6]*=l,jn.elements[8]*=h,jn.elements[9]*=h,jn.elements[10]*=h,e.setFromRotationMatrix(jn),n.x=s,n.y=r,n.z=o,this}makePerspective(t,e,n,i,s,r,o=2000){let a=this.elements,c=2*s/(e-t),l=2*s/(n-i),h=(e+t)/(e-t),u=(n+i)/(n-i),d,f;if(o===2000)d=-(r+s)/(r-s),f=-2*r*s/(r-s);else if(o===2001)d=-r/(r-s),f=-r*s/(r-s);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return a[0]=c,a[4]=0,a[8]=h,a[12]=0,a[1]=0,a[5]=l,a[9]=u,a[13]=0,a[2]=0,a[6]=0,a[10]=d,a[14]=f,a[3]=0,a[7]=0,a[11]=-1,a[15]=0,this}makeOrthographic(t,e,n,i,s,r,o=2000){let a=this.elements,c=1/(e-t),l=1/(n-i),h=1/(r-s),u=(e+t)*c,d=(n+i)*l,f,_;if(o===2000)f=(r+s)*h,_=-2*h;else if(o===2001)f=s*h,_=-1*h;else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return a[0]=2*c,a[4]=0,a[8]=0,a[12]=-u,a[1]=0,a[5]=2*l,a[9]=0,a[13]=-d,a[2]=0,a[6]=0,a[10]=_,a[14]=-f,a[3]=0,a[7]=0,a[11]=0,a[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}var As=new F,jn=new ne,$u=new F(0,0,0),ju=new F(1,1,1),Pi=new F,Gr=new F,Ln=new F,jl=new ne,Jl=new Nn;class Mn{constructor(t=0,e=0,n=0,i=Mn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],r=i[4],o=i[8],a=i[1],c=i[5],l=i[9],h=i[2],u=i[6],d=i[10];switch(e){case"XYZ":if(this._y=Math.asin(mn(o,-1,1)),Math.abs(o)<0.9999999)this._x=Math.atan2(-l,d),this._z=Math.atan2(-r,s);else this._x=Math.atan2(u,c),this._z=0;break;case"YXZ":if(this._x=Math.asin(-mn(l,-1,1)),Math.abs(l)<0.9999999)this._y=Math.atan2(o,d),this._z=Math.atan2(a,c);else this._y=Math.atan2(-h,s),this._z=0;break;case"ZXY":if(this._x=Math.asin(mn(u,-1,1)),Math.abs(u)<0.9999999)this._y=Math.atan2(-h,d),this._z=Math.atan2(-r,c);else this._y=0,this._z=Math.atan2(a,s);break;case"ZYX":if(this._y=Math.asin(-mn(h,-1,1)),Math.abs(h)<0.9999999)this._x=Math.atan2(u,d),this._z=Math.atan2(a,s);else this._x=0,this._z=Math.atan2(-r,c);break;case"YZX":if(this._z=Math.asin(mn(a,-1,1)),Math.abs(a)<0.9999999)this._x=Math.atan2(-l,c),this._y=Math.atan2(-h,s);else this._x=0,this._y=Math.atan2(o,d);break;case"XZY":if(this._z=Math.asin(-mn(r,-1,1)),Math.abs(r)<0.9999999)this._x=Math.atan2(u,c),this._y=Math.atan2(o,s);else this._x=Math.atan2(-l,d),this._y=0;break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}if(this._order=e,n===!0)this._onChangeCallback();return this}setFromQuaternion(t,e,n){return jl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(jl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Jl.setFromEuler(this),this.setFromQuaternion(Jl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){if(this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0)this._order=t[3];return this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Mn.DEFAULT_ORDER="XYZ";class la{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}var Ju=0,Kl=new F,Rs=new Nn,gi=new ne,Wr=new F,rr=new F,Ku=new F,Qu=new Nn,Ql=new F(1,0,0),tc=new F(0,1,0),ec=new F(0,0,1),nc={type:"added"},td={type:"removed"},Cs={type:"childadded",child:null},no={type:"childremoved",child:null};class cn extends rs{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ju++}),this.uuid=dr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=cn.DEFAULT_UP.clone();let t=new F,e=new Mn,n=new Nn,i=new F(1,1,1);function s(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ne},normalMatrix:{value:new ee}}),this.matrix=new ne,this.matrixWorld=new ne,this.matrixAutoUpdate=cn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new la,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){if(this.matrixAutoUpdate)this.updateMatrix();this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Rs.setFromAxisAngle(t,e),this.quaternion.multiply(Rs),this}rotateOnWorldAxis(t,e){return Rs.setFromAxisAngle(t,e),this.quaternion.premultiply(Rs),this}rotateX(t){return this.rotateOnAxis(Ql,t)}rotateY(t){return this.rotateOnAxis(tc,t)}rotateZ(t){return this.rotateOnAxis(ec,t)}translateOnAxis(t,e){return Kl.copy(t).applyQuaternion(this.quaternion),this.position.add(Kl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ql,t)}translateY(t){return this.translateOnAxis(tc,t)}translateZ(t){return this.translateOnAxis(ec,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(gi.copy(this.matrixWorld).invert())}lookAt(t,e,n){if(t.isVector3)Wr.copy(t);else Wr.set(t,e,n);let i=this.parent;if(this.updateWorldMatrix(!0,!1),rr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)gi.lookAt(rr,Wr,this.up);else gi.lookAt(Wr,rr,this.up);if(this.quaternion.setFromRotationMatrix(gi),i)gi.extractRotation(i.matrixWorld),Rs.setFromRotationMatrix(gi),this.quaternion.premultiply(Rs.invert())}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}if(t===this)return console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this;if(t&&t.isObject3D)t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(nc),Cs.child=t,this.dispatchEvent(Cs),Cs.child=null;else console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t);return this}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);if(e!==-1)t.parent=null,this.children.splice(e,1),t.dispatchEvent(td),no.child=t,this.dispatchEvent(no),no.child=null;return this}removeFromParent(){let t=this.parent;if(t!==null)t.remove(this);return this}clear(){return this.remove(...this.children)}attach(t){if(this.updateWorldMatrix(!0,!1),gi.copy(this.matrixWorld).invert(),t.parent!==null)t.parent.updateWorldMatrix(!0,!1),gi.multiply(t.parent.matrixWorld);return t.applyMatrix4(gi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(nc),Cs.child=t,this.dispatchEvent(Cs),Cs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}return}getObjectsByProperty(t,e,n=[]){if(this[t]===e)n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rr,t,Ku),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rr,Qu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;if(e!==null)t(e),e.traverseAncestors(t)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||t){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,t=!0}let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null)n.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);if(e===!0){let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t==="string",n={};if(e)t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"};let i={};if(i.uuid=this.uuid,i.type=this.type,this.name!=="")i.name=this.name;if(this.castShadow===!0)i.castShadow=!0;if(this.receiveShadow===!0)i.receiveShadow=!0;if(this.visible===!1)i.visible=!1;if(this.frustumCulled===!1)i.frustumCulled=!1;if(this.renderOrder!==0)i.renderOrder=this.renderOrder;if(Object.keys(this.userData).length>0)i.userData=this.userData;if(i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1)i.matrixAutoUpdate=!1;if(this.isInstancedMesh){if(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)i.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map((o)=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null)i.colorsTexture=this._colorsTexture.toJSON(t);if(this.boundingSphere!==null)i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius};if(this.boundingBox!==null)i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}}function s(o,a){if(o[a.uuid]===void 0)o[a.uuid]=a.toJSON(t);return a.uuid}if(this.isScene){if(this.background){if(this.background.isColor)i.background=this.background.toJSON();else if(this.background.isTexture)i.background=this.background.toJSON(t).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)i.environment=this.environment.toJSON(t).uuid}else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let a=o.shapes;if(Array.isArray(a))for(let c=0,l=a.length;c<l;c++){let h=a[c];s(t.shapes,h)}else s(t.shapes,a)}}if(this.isSkinnedMesh){if(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let a=0,c=this.material.length;a<c;a++)o.push(s(t.materials,this.material[a]));i.material=o}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let a=this.animations[o];i.animations.push(s(t.animations,a))}}if(e){let o=r(t.geometries),a=r(t.materials),c=r(t.textures),l=r(t.images),h=r(t.shapes),u=r(t.skeletons),d=r(t.animations),f=r(t.nodes);if(o.length>0)n.geometries=o;if(a.length>0)n.materials=a;if(c.length>0)n.textures=c;if(l.length>0)n.images=l;if(h.length>0)n.shapes=h;if(u.length>0)n.skeletons=u;if(d.length>0)n.animations=d;if(f.length>0)n.nodes=f}return n.object=i,n;function r(o){let a=[];for(let c in o){let l=o[c];delete l.metadata,a.push(l)}return a}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}}cn.DEFAULT_UP=new F(0,1,0);cn.DEFAULT_MATRIX_AUTO_UPDATE=!0;cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Jn=new F,_i=new F,io=new F,xi=new F,Is=new F,Ps=new F,ic=new F,so=new F,ro=new F,ao=new F,oo=new Me,lo=new Me,co=new Me;class Kn{constructor(t=new F,e=new F,n=new F){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Jn.subVectors(t,e),i.cross(Jn);let s=i.lengthSq();if(s>0)return i.multiplyScalar(1/Math.sqrt(s));return i.set(0,0,0)}static getBarycoord(t,e,n,i,s){Jn.subVectors(i,e),_i.subVectors(n,e),io.subVectors(t,e);let r=Jn.dot(Jn),o=Jn.dot(_i),a=Jn.dot(io),c=_i.dot(_i),l=_i.dot(io),h=r*c-o*o;if(h===0)return s.set(0,0,0),null;let u=1/h,d=(c*a-o*l)*u,f=(r*l-o*a)*u;return s.set(1-d-f,f,d)}static containsPoint(t,e,n,i){if(this.getBarycoord(t,e,n,i,xi)===null)return!1;return xi.x>=0&&xi.y>=0&&xi.x+xi.y<=1}static getInterpolation(t,e,n,i,s,r,o,a){if(this.getBarycoord(t,e,n,i,xi)===null){if(a.x=0,a.y=0,"z"in a)a.z=0;if("w"in a)a.w=0;return null}return a.setScalar(0),a.addScaledVector(s,xi.x),a.addScaledVector(r,xi.y),a.addScaledVector(o,xi.z),a}static getInterpolatedAttribute(t,e,n,i,s,r){return oo.setScalar(0),lo.setScalar(0),co.setScalar(0),oo.fromBufferAttribute(t,e),lo.fromBufferAttribute(t,n),co.fromBufferAttribute(t,i),r.setScalar(0),r.addScaledVector(oo,s.x),r.addScaledVector(lo,s.y),r.addScaledVector(co,s.z),r}static isFrontFacing(t,e,n,i){return Jn.subVectors(n,e),_i.subVectors(t,e),Jn.cross(_i).dot(i)<0?!0:!1}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Jn.subVectors(this.c,this.b),_i.subVectors(this.a,this.b),Jn.cross(_i).length()*0.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(t){return Kn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Kn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return Kn.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return Kn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Kn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,r,o;Is.subVectors(i,n),Ps.subVectors(s,n),so.subVectors(t,n);let a=Is.dot(so),c=Ps.dot(so);if(a<=0&&c<=0)return e.copy(n);ro.subVectors(t,i);let l=Is.dot(ro),h=Ps.dot(ro);if(l>=0&&h<=l)return e.copy(i);let u=a*h-l*c;if(u<=0&&a>=0&&l<=0)return r=a/(a-l),e.copy(n).addScaledVector(Is,r);ao.subVectors(t,s);let d=Is.dot(ao),f=Ps.dot(ao);if(f>=0&&d<=f)return e.copy(s);let _=d*c-a*f;if(_<=0&&c>=0&&f<=0)return o=c/(c-f),e.copy(n).addScaledVector(Ps,o);let x=l*f-d*h;if(x<=0&&h-l>=0&&d-f>=0)return ic.subVectors(s,i),o=(h-l)/(h-l+(d-f)),e.copy(i).addScaledVector(ic,o);let p=1/(x+_+u);return r=_*p,o=u*p,e.copy(n).addScaledVector(Is,r).addScaledVector(Ps,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}var $c={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Li={h:0,s:0,l:0},Vr={h:0,s:0,l:0};function ho(t,e,n){if(n<0)n+=1;if(n>1)n-=1;if(n<0.16666666666666666)return t+(e-t)*6*n;if(n<0.5)return e;if(n<0.6666666666666666)return t+(e-t)*6*(0.6666666666666666-n);return t}class he{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;if(i&&i.isColor)this.copy(i);else if(typeof i==="number")this.setHex(i);else if(typeof i==="string")this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e="srgb"){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,me.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=me.workingColorSpace){return this.r=t,this.g=e,this.b=n,me.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=me.workingColorSpace){if(t=Hu(t,1),e=mn(e,0,1),n=mn(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=0.5?n*(1+e):n+e-n*e,r=2*n-s;this.r=ho(r,s,t+0.3333333333333333),this.g=ho(r,s,t),this.b=ho(r,s,t-0.3333333333333333)}return me.toWorkingColorSpace(this,i),this}setStyle(t,e="srgb"){function n(s){if(s===void 0)return;if(parseFloat(s)<1)console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,r=i[1],o=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);else if(r===6)return this.setHex(parseInt(s,16),e);else console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e="srgb"){let n=$c[t.toLowerCase()];if(n!==void 0)this.setHex(n,e);else console.warn("THREE.Color: Unknown color "+t);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=yi(t.r),this.g=yi(t.g),this.b=yi(t.b),this}copyLinearToSRGB(t){return this.r=Fs(t.r),this.g=Fs(t.g),this.b=Fs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t="srgb"){return me.fromWorkingColorSpace(pn.copy(this),t),Math.round(mn(pn.r*255,0,255))*65536+Math.round(mn(pn.g*255,0,255))*256+Math.round(mn(pn.b*255,0,255))}getHexString(t="srgb"){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=me.workingColorSpace){me.fromWorkingColorSpace(pn.copy(this),e);let{r:n,g:i,b:s}=pn,r=Math.max(n,i,s),o=Math.min(n,i,s),a,c,l=(o+r)/2;if(o===r)a=0,c=0;else{let h=r-o;switch(c=l<=0.5?h/(r+o):h/(2-r-o),r){case n:a=(i-s)/h+(i<s?6:0);break;case i:a=(s-n)/h+2;break;case s:a=(n-i)/h+4;break}a/=6}return t.h=a,t.s=c,t.l=l,t}getRGB(t,e=me.workingColorSpace){return me.fromWorkingColorSpace(pn.copy(this),e),t.r=pn.r,t.g=pn.g,t.b=pn.b,t}getStyle(t="srgb"){me.fromWorkingColorSpace(pn.copy(this),t);let{r:e,g:n,b:i}=pn;if(t!=="srgb")return`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`;return`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Li),this.setHSL(Li.h+t,Li.s+e,Li.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Li),t.getHSL(Vr);let n=Ya(Li.h,Vr.h,e),i=Ya(Li.s,Vr.s,e),s=Ya(Li.l,Vr.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var pn=new he;he.NAMES=$c;var ed=0;class as extends rs{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:ed++}),this.uuid=dr(),this.name="",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new he(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){if(this._alphaTest>0!==t>0)this.version++;this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t===void 0)return;for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}if(i&&i.isColor)i.set(n);else if(i&&i.isVector3&&(n&&n.isVector3))i.copy(n);else this[e]=n}}toJSON(t){let e=t===void 0||typeof t==="string";if(e)t={textures:{},images:{}};let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,this.name!=="")n.name=this.name;if(this.color&&this.color.isColor)n.color=this.color.getHex();if(this.roughness!==void 0)n.roughness=this.roughness;if(this.metalness!==void 0)n.metalness=this.metalness;if(this.sheen!==void 0)n.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)n.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)n.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)n.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1)n.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)n.specular=this.specular.getHex();if(this.specularIntensity!==void 0)n.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)n.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)n.shininess=this.shininess;if(this.clearcoat!==void 0)n.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)n.clearcoatRoughness=this.clearcoatRoughness;if(this.clearcoatMap&&this.clearcoatMap.isTexture)n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.dispersion!==void 0)n.dispersion=this.dispersion;if(this.iridescence!==void 0)n.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)n.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessRange!==void 0)n.iridescenceThicknessRange=this.iridescenceThicknessRange;if(this.iridescenceMap&&this.iridescenceMap.isTexture)n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid;if(this.anisotropy!==void 0)n.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)n.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid;if(this.map&&this.map.isTexture)n.map=this.map.toJSON(t).uuid;if(this.matcap&&this.matcap.isTexture)n.matcap=this.matcap.toJSON(t).uuid;if(this.alphaMap&&this.alphaMap.isTexture)n.alphaMap=this.alphaMap.toJSON(t).uuid;if(this.lightMap&&this.lightMap.isTexture)n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)n.roughnessMap=this.roughnessMap.toJSON(t).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)n.metalnessMap=this.metalnessMap.toJSON(t).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)n.emissiveMap=this.emissiveMap.toJSON(t).uuid;if(this.specularMap&&this.specularMap.isTexture)n.specularMap=this.specularMap.toJSON(t).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)n.specularColorMap=this.specularColorMap.toJSON(t).uuid;if(this.envMap&&this.envMap.isTexture){if(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0)n.combine=this.combine}if(this.envMapRotation!==void 0)n.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)n.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)n.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)n.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)n.gradientMap=this.gradientMap.toJSON(t).uuid;if(this.transmission!==void 0)n.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)n.transmissionMap=this.transmissionMap.toJSON(t).uuid;if(this.thickness!==void 0)n.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)n.thicknessMap=this.thicknessMap.toJSON(t).uuid;if(this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0)n.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)n.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)n.size=this.size;if(this.shadowSide!==null)n.shadowSide=this.shadowSide;if(this.sizeAttenuation!==void 0)n.sizeAttenuation=this.sizeAttenuation;if(this.blending!==1)n.blending=this.blending;if(this.side!==0)n.side=this.side;if(this.vertexColors===!0)n.vertexColors=!0;if(this.opacity<1)n.opacity=this.opacity;if(this.transparent===!0)n.transparent=!0;if(this.blendSrc!==204)n.blendSrc=this.blendSrc;if(this.blendDst!==205)n.blendDst=this.blendDst;if(this.blendEquation!==100)n.blendEquation=this.blendEquation;if(this.blendSrcAlpha!==null)n.blendSrcAlpha=this.blendSrcAlpha;if(this.blendDstAlpha!==null)n.blendDstAlpha=this.blendDstAlpha;if(this.blendEquationAlpha!==null)n.blendEquationAlpha=this.blendEquationAlpha;if(this.blendColor&&this.blendColor.isColor)n.blendColor=this.blendColor.getHex();if(this.blendAlpha!==0)n.blendAlpha=this.blendAlpha;if(this.depthFunc!==3)n.depthFunc=this.depthFunc;if(this.depthTest===!1)n.depthTest=this.depthTest;if(this.depthWrite===!1)n.depthWrite=this.depthWrite;if(this.colorWrite===!1)n.colorWrite=this.colorWrite;if(this.stencilWriteMask!==255)n.stencilWriteMask=this.stencilWriteMask;if(this.stencilFunc!==519)n.stencilFunc=this.stencilFunc;if(this.stencilRef!==0)n.stencilRef=this.stencilRef;if(this.stencilFuncMask!==255)n.stencilFuncMask=this.stencilFuncMask;if(this.stencilFail!==7680)n.stencilFail=this.stencilFail;if(this.stencilZFail!==7680)n.stencilZFail=this.stencilZFail;if(this.stencilZPass!==7680)n.stencilZPass=this.stencilZPass;if(this.stencilWrite===!0)n.stencilWrite=this.stencilWrite;if(this.rotation!==void 0&&this.rotation!==0)n.rotation=this.rotation;if(this.polygonOffset===!0)n.polygonOffset=!0;if(this.polygonOffsetFactor!==0)n.polygonOffsetFactor=this.polygonOffsetFactor;if(this.polygonOffsetUnits!==0)n.polygonOffsetUnits=this.polygonOffsetUnits;if(this.linewidth!==void 0&&this.linewidth!==1)n.linewidth=this.linewidth;if(this.dashSize!==void 0)n.dashSize=this.dashSize;if(this.gapSize!==void 0)n.gapSize=this.gapSize;if(this.scale!==void 0)n.scale=this.scale;if(this.dithering===!0)n.dithering=!0;if(this.alphaTest>0)n.alphaTest=this.alphaTest;if(this.alphaHash===!0)n.alphaHash=!0;if(this.alphaToCoverage===!0)n.alphaToCoverage=!0;if(this.premultipliedAlpha===!0)n.premultipliedAlpha=!0;if(this.forceSinglePass===!0)n.forceSinglePass=!0;if(this.wireframe===!0)n.wireframe=!0;if(this.wireframeLinewidth>1)n.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!=="round")n.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!=="round")n.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading===!0)n.flatShading=!0;if(this.visible===!1)n.visible=!1;if(this.toneMapped===!1)n.toneMapped=!1;if(this.fog===!1)n.fog=!1;if(Object.keys(this.userData).length>0)n.userData=this.userData;function i(s){let r=[];for(let o in s){let a=s[o];delete a.metadata,r.push(a)}return r}if(e){let s=i(t.textures),r=i(t.images);if(s.length>0)n.textures=s;if(r.length>0)n.images=r}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){if(t===!0)this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Qn extends as{static get type(){return"MeshBasicMaterial"}constructor(t){super();this.isMeshBasicMaterial=!0,this.color=new he(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}var Ye=new F,Xr=new ie;class sn{constructor(t,e,n=!1){if(Array.isArray(t))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(t){if(t===!0)this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Xr.fromBufferAttribute(this,e),Xr.applyMatrix3(t),this.setXY(e,Xr.x,Xr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix3(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix4(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyNormalMatrix(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.transformDirection(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];if(this.normalized)n=nr(n,this.array);return n}setComponent(t,e,n){if(this.normalized)n=Tn(n,this.array);return this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];if(this.normalized)e=nr(e,this.array);return e}setX(t,e){if(this.normalized)e=Tn(e,this.array);return this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];if(this.normalized)e=nr(e,this.array);return e}setY(t,e){if(this.normalized)e=Tn(e,this.array);return this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];if(this.normalized)e=nr(e,this.array);return e}setZ(t,e){if(this.normalized)e=Tn(e,this.array);return this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];if(this.normalized)e=nr(e,this.array);return e}setW(t,e){if(this.normalized)e=Tn(e,this.array);return this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){if(t*=this.itemSize,this.normalized)e=Tn(e,this.array),n=Tn(n,this.array);return this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){if(t*=this.itemSize,this.normalized)e=Tn(e,this.array),n=Tn(n,this.array),i=Tn(i,this.array);return this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){if(t*=this.itemSize,this.normalized)e=Tn(e,this.array),n=Tn(n,this.array),i=Tn(i,this.array),s=Tn(s,this.array);return this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};if(this.name!=="")t.name=this.name;if(this.usage!==35044)t.usage=this.usage;return t}}class Oo extends sn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class zo extends sn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ve extends sn{constructor(t,e,n){super(new Float32Array(t),e,n)}}var nd=0,Gn=new ne,uo=new cn,Ls=new F,Dn=new Ni,ar=new Ni,en=new F;class hn extends rs{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:nd++}),this.uuid=dr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){if(Array.isArray(t))this.index=new((Xc(t))?zo:Oo)(t,1);else this.index=t;return this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;if(e!==void 0)e.applyMatrix4(t),e.needsUpdate=!0;let n=this.attributes.normal;if(n!==void 0){let s=new ee().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;if(i!==void 0)i.transformDirection(t),i.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this}applyQuaternion(t){return Gn.makeRotationFromQuaternion(t),this.applyMatrix4(Gn),this}rotateX(t){return Gn.makeRotationX(t),this.applyMatrix4(Gn),this}rotateY(t){return Gn.makeRotationY(t),this.applyMatrix4(Gn),this}rotateZ(t){return Gn.makeRotationZ(t),this.applyMatrix4(Gn),this}translate(t,e,n){return Gn.makeTranslation(t,e,n),this.applyMatrix4(Gn),this}scale(t,e,n){return Gn.makeScale(t,e,n),this.applyMatrix4(Gn),this}lookAt(t){return uo.lookAt(t),uo.updateMatrix(),this.applyMatrix4(uo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ls).negate(),this.translate(Ls.x,Ls.y,Ls.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let r=t[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new ve(n,3))}else{for(let n=0,i=e.count;n<i;n++){let s=t[n];e.setXYZ(n,s.x,s.y,s.z||0)}if(t.length>e.count)console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");e.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new Ni;let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];if(Dn.setFromBufferAttribute(s),this.morphTargetsRelative)en.addVectors(this.boundingBox.min,Dn.min),this.boundingBox.expandByPoint(en),en.addVectors(this.boundingBox.max,Dn.max),this.boundingBox.expandByPoint(en);else this.boundingBox.expandByPoint(Dn.min),this.boundingBox.expandByPoint(Dn.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new oa;let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let n=this.boundingSphere.center;if(Dn.setFromBufferAttribute(t),e)for(let s=0,r=e.length;s<r;s++){let o=e[s];if(ar.setFromBufferAttribute(o),this.morphTargetsRelative)en.addVectors(Dn.min,ar.min),Dn.expandByPoint(en),en.addVectors(Dn.max,ar.max),Dn.expandByPoint(en);else Dn.expandByPoint(ar.min),Dn.expandByPoint(ar.max)}Dn.getCenter(n);let i=0;for(let s=0,r=t.count;s<r;s++)en.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(en));if(e)for(let s=0,r=e.length;s<r;s++){let o=e[s],a=this.morphTargetsRelative;for(let c=0,l=o.count;c<l;c++){if(en.fromBufferAttribute(o,c),a)Ls.fromBufferAttribute(t,c),en.add(Ls);i=Math.max(i,n.distanceToSquared(en))}}if(this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius))console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:n,normal:i,uv:s}=e;if(this.hasAttribute("tangent")===!1)this.setAttribute("tangent",new sn(new Float32Array(4*n.count),4));let r=this.getAttribute("tangent"),o=[],a=[];for(let T=0;T<n.count;T++)o[T]=new F,a[T]=new F;let c=new F,l=new F,h=new F,u=new ie,d=new ie,f=new ie,_=new F,x=new F;function p(T,L,b){c.fromBufferAttribute(n,T),l.fromBufferAttribute(n,L),h.fromBufferAttribute(n,b),u.fromBufferAttribute(s,T),d.fromBufferAttribute(s,L),f.fromBufferAttribute(s,b),l.sub(c),h.sub(c),d.sub(u),f.sub(u);let S=1/(d.x*f.y-f.x*d.y);if(!isFinite(S))return;_.copy(l).multiplyScalar(f.y).addScaledVector(h,-d.y).multiplyScalar(S),x.copy(h).multiplyScalar(d.x).addScaledVector(l,-f.x).multiplyScalar(S),o[T].add(_),o[L].add(_),o[b].add(_),a[T].add(x),a[L].add(x),a[b].add(x)}let m=this.groups;if(m.length===0)m=[{start:0,count:t.count}];for(let T=0,L=m.length;T<L;++T){let b=m[T],{start:S,count:C}=b;for(let G=S,z=S+C;G<z;G+=3)p(t.getX(G+0),t.getX(G+1),t.getX(G+2))}let v=new F,y=new F,w=new F,R=new F;function E(T){w.fromBufferAttribute(i,T),R.copy(w);let L=o[T];v.copy(L),v.sub(w.multiplyScalar(w.dot(L))).normalize(),y.crossVectors(R,L);let S=y.dot(a[T])<0?-1:1;r.setXYZW(T,v.x,v.y,v.z,S)}for(let T=0,L=m.length;T<L;++T){let b=m[T],{start:S,count:C}=b;for(let G=S,z=S+C;G<z;G+=3)E(t.getX(G+0)),E(t.getX(G+1)),E(t.getX(G+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new sn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let i=new F,s=new F,r=new F,o=new F,a=new F,c=new F,l=new F,h=new F;if(t)for(let u=0,d=t.count;u<d;u+=3){let f=t.getX(u+0),_=t.getX(u+1),x=t.getX(u+2);i.fromBufferAttribute(e,f),s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,x),l.subVectors(r,s),h.subVectors(i,s),l.cross(h),o.fromBufferAttribute(n,f),a.fromBufferAttribute(n,_),c.fromBufferAttribute(n,x),o.add(l),a.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)i.fromBufferAttribute(e,u+0),s.fromBufferAttribute(e,u+1),r.fromBufferAttribute(e,u+2),l.subVectors(r,s),h.subVectors(i,s),l.cross(h),n.setXYZ(u+0,l.x,l.y,l.z),n.setXYZ(u+1,l.x,l.y,l.z),n.setXYZ(u+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)en.fromBufferAttribute(t,e),en.normalize(),t.setXYZ(e,en.x,en.y,en.z)}toNonIndexed(){function t(o,a){let{array:c,itemSize:l,normalized:h}=o,u=new c.constructor(a.length*l),d=0,f=0;for(let _=0,x=a.length;_<x;_++){if(o.isInterleavedBufferAttribute)d=a[_]*o.data.stride+o.offset;else d=a[_]*l;for(let p=0;p<l;p++)u[f++]=c[d++]}return new sn(u,l,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new hn,n=this.index.array,i=this.attributes;for(let o in i){let a=i[o],c=t(a,n);e.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let a=[],c=s[o];for(let l=0,h=c.length;l<h;l++){let u=c[l],d=t(u,n);a.push(d)}e.morphAttributes[o]=a}e.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,a=r.length;o<a;o++){let c=r[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!=="")t.name=this.name;if(Object.keys(this.userData).length>0)t.userData=this.userData;if(this.parameters!==void 0){let a=this.parameters;for(let c in a)if(a[c]!==void 0)t[c]=a[c];return t}t.data={attributes:{}};let e=this.index;if(e!==null)t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)};let n=this.attributes;for(let a in n){let c=n[a];t.data.attributes[a]=c.toJSON(t.data)}let i={},s=!1;for(let a in this.morphAttributes){let c=this.morphAttributes[a],l=[];for(let h=0,u=c.length;h<u;h++){let d=c[h];l.push(d.toJSON(t.data))}if(l.length>0)i[a]=l,s=!0}if(s)t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;if(r.length>0)t.data.groups=JSON.parse(JSON.stringify(r));let o=this.boundingSphere;if(o!==null)t.data.boundingSphere={center:o.center.toArray(),radius:o.radius};return t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;if(n!==null)this.setIndex(n.clone(e));let i=t.attributes;for(let c in i){let l=i[c];this.setAttribute(c,l.clone(e))}let s=t.morphAttributes;for(let c in s){let l=[],h=s[c];for(let u=0,d=h.length;u<d;u++)l.push(h[u].clone(e));this.morphAttributes[c]=l}this.morphTargetsRelative=t.morphTargetsRelative;let r=t.groups;for(let c=0,l=r.length;c<l;c++){let h=r[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=t.boundingBox;if(o!==null)this.boundingBox=o.clone();let a=t.boundingSphere;if(a!==null)this.boundingSphere=a.clone();return this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}var sc=new ne,Qi=new Bo,qr=new oa,rc=new F,Yr=new F,Zr=new F,$r=new F,fo=new F,jr=new F,ac=new F,Jr=new F;class Pe extends cn{constructor(t=new hn,e=new Qn){super();this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){if(super.copy(t,e),t.morphTargetInfluences!==void 0)this.morphTargetInfluences=t.morphTargetInfluences.slice();if(t.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary);return this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let o=this.morphTargetInfluences;if(s&&o){jr.set(0,0,0);for(let a=0,c=s.length;a<c;a++){let l=o[a],h=s[a];if(l===0)continue;if(fo.fromBufferAttribute(h,t),r)jr.addScaledVector(fo,l);else jr.addScaledVector(fo.sub(e),l)}e.add(jr)}return e}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i===void 0)return;if(n.boundingSphere===null)n.computeBoundingSphere();if(qr.copy(n.boundingSphere),qr.applyMatrix4(s),Qi.copy(t.ray).recast(t.near),qr.containsPoint(Qi.origin)===!1){if(Qi.intersectSphere(qr,rc)===null)return;if(Qi.origin.distanceToSquared(rc)>(t.far-t.near)**2)return}if(sc.copy(s).invert(),Qi.copy(t.ray).applyMatrix4(sc),n.boundingBox!==null){if(Qi.intersectsBox(n.boundingBox)===!1)return}this._computeIntersections(t,e,Qi)}_computeIntersections(t,e,n){let i,s=this.geometry,r=this.material,o=s.index,a=s.attributes.position,c=s.attributes.uv,l=s.attributes.uv1,h=s.attributes.normal,{groups:u,drawRange:d}=s;if(o!==null)if(Array.isArray(r))for(let f=0,_=u.length;f<_;f++){let x=u[f],p=r[x.materialIndex],m=Math.max(x.start,d.start),v=Math.min(o.count,Math.min(x.start+x.count,d.start+d.count));for(let y=m,w=v;y<w;y+=3){let R=o.getX(y),E=o.getX(y+1),T=o.getX(y+2);if(i=Kr(this,p,t,n,c,l,h,R,E,T),i)i.faceIndex=Math.floor(y/3),i.face.materialIndex=x.materialIndex,e.push(i)}}else{let f=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let x=f,p=_;x<p;x+=3){let m=o.getX(x),v=o.getX(x+1),y=o.getX(x+2);if(i=Kr(this,r,t,n,c,l,h,m,v,y),i)i.faceIndex=Math.floor(x/3),e.push(i)}}else if(a!==void 0)if(Array.isArray(r))for(let f=0,_=u.length;f<_;f++){let x=u[f],p=r[x.materialIndex],m=Math.max(x.start,d.start),v=Math.min(a.count,Math.min(x.start+x.count,d.start+d.count));for(let y=m,w=v;y<w;y+=3){let R=y,E=y+1,T=y+2;if(i=Kr(this,p,t,n,c,l,h,R,E,T),i)i.faceIndex=Math.floor(y/3),i.face.materialIndex=x.materialIndex,e.push(i)}}else{let f=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let x=f,p=_;x<p;x+=3){let m=x,v=x+1,y=x+2;if(i=Kr(this,r,t,n,c,l,h,m,v,y),i)i.faceIndex=Math.floor(x/3),e.push(i)}}}}function id(t,e,n,i,s,r,o,a){let c;if(e.side===1)c=i.intersectTriangle(o,r,s,!0,a);else c=i.intersectTriangle(s,r,o,e.side===0,a);if(c===null)return null;Jr.copy(a),Jr.applyMatrix4(t.matrixWorld);let l=n.ray.origin.distanceTo(Jr);if(l<n.near||l>n.far)return null;return{distance:l,point:Jr.clone(),object:t}}function Kr(t,e,n,i,s,r,o,a,c,l){t.getVertexPosition(a,Yr),t.getVertexPosition(c,Zr),t.getVertexPosition(l,$r);let h=id(t,e,n,i,Yr,Zr,$r,ac);if(h){let u=new F;if(Kn.getBarycoord(ac,Yr,Zr,$r,u),s)h.uv=Kn.getInterpolatedAttribute(s,a,c,l,u,new ie);if(r)h.uv1=Kn.getInterpolatedAttribute(r,a,c,l,u,new ie);if(o){if(h.normal=Kn.getInterpolatedAttribute(o,a,c,l,u,new F),h.normal.dot(i.direction)>0)h.normal.multiplyScalar(-1)}let d={a,b:c,c:l,normal:new F,materialIndex:0};Kn.getNormal(Yr,Zr,$r,d.normal),h.face=d,h.barycoord=u}return h}class vi extends hn{constructor(t=1,e=1,n=1,i=1,s=1,r=1){super();this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let o=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let a=[],c=[],l=[],h=[],u=0,d=0;f("z","y","x",-1,-1,n,e,t,r,s,0),f("z","y","x",1,-1,n,e,-t,r,s,1),f("x","z","y",1,1,t,n,e,i,r,2),f("x","z","y",1,-1,t,n,-e,i,r,3),f("x","y","z",1,-1,t,e,n,i,s,4),f("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(a),this.setAttribute("position",new ve(c,3)),this.setAttribute("normal",new ve(l,3)),this.setAttribute("uv",new ve(h,2));function f(_,x,p,m,v,y,w,R,E,T,L){let b=y/E,S=w/T,C=y/2,G=w/2,z=R/2,H=E+1,q=T+1,V=0,Z=0,B=new F;for(let rt=0;rt<q;rt++){let et=rt*S-G;for(let pt=0;pt<H;pt++){let bt=pt*b-C;B[_]=bt*m,B[x]=et*v,B[p]=z,c.push(B.x,B.y,B.z),B[_]=0,B[x]=0,B[p]=R>0?1:-1,l.push(B.x,B.y,B.z),h.push(pt/E),h.push(1-rt/T),V+=1}}for(let rt=0;rt<T;rt++)for(let et=0;et<E;et++){let pt=u+et+H*rt,bt=u+et+H*(rt+1),j=u+(et+1)+H*(rt+1),W=u+(et+1)+H*rt;a.push(pt,bt,W),a.push(bt,j,W),Z+=6}o.addGroup(d,Z,L),d+=Z,u+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new vi(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Bs(t){let e={};for(let n in t){e[n]={};for(let i in t[n]){let s=t[n][i];if(s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion))if(s.isRenderTargetTexture)console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null;else e[n][i]=s.clone();else if(Array.isArray(s))e[n][i]=s.slice();else e[n][i]=s}}return e}function bn(t){let e={};for(let n=0;n<t.length;n++){let i=Bs(t[n]);for(let s in i)e[s]=i[s]}return e}function sd(t){let e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function jc(t){let e=t.getRenderTarget();if(e===null)return t.outputColorSpace;if(e.isXRRenderTarget===!0)return e.texture.colorSpace;return me.workingColorSpace}var rd={clone:Bs,merge:bn},ad=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,od=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Un extends as{static get type(){return"ShaderMaterial"}constructor(t){super();if(this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ad,this.fragmentShader=od,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0)this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Bs(t.uniforms),this.uniformsGroups=sd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;if(r&&r.isTexture)e.uniforms[i]={type:"t",value:r.toJSON(t).uuid};else if(r&&r.isColor)e.uniforms[i]={type:"c",value:r.getHex()};else if(r&&r.isVector2)e.uniforms[i]={type:"v2",value:r.toArray()};else if(r&&r.isVector3)e.uniforms[i]={type:"v3",value:r.toArray()};else if(r&&r.isVector4)e.uniforms[i]={type:"v4",value:r.toArray()};else if(r&&r.isMatrix3)e.uniforms[i]={type:"m3",value:r.toArray()};else if(r&&r.isMatrix4)e.uniforms[i]={type:"m4",value:r.toArray()};else e.uniforms[i]={value:r}}if(Object.keys(this.defines).length>0)e.defines=this.defines;e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)if(this.extensions[i]===!0)n[i]=!0;if(Object.keys(n).length>0)e.extensions=n;return e}}class Ho extends cn{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ne,this.projectionMatrix=new ne,this.projectionMatrixInverse=new ne,this.coordinateSystem=2000}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}var Di=new F,oc=new ie,lc=new ie;class Sn extends Ho{constructor(t=50,e=1,n=0.1,i=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=0.5*this.getFilmHeight()/t;this.fov=wo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(qa*0.5*this.fov);return 0.5*this.getFilmHeight()/t}getEffectiveFOV(){return wo*2*Math.atan(Math.tan(qa*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Di.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),e.set(Di.x,Di.y).multiplyScalar(-t/Di.z),Di.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),n.set(Di.x,Di.y).multiplyScalar(-t/Di.z)}getViewSize(t,e){return this.getViewBounds(t,oc,lc),e.subVectors(lc,oc)}setViewOffset(t,e,n,i,s,r){if(this.aspect=t/e,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(qa*0.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-0.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:a,fullHeight:c}=r;s+=r.offsetX*i/a,e-=r.offsetY*n/c,i*=r.width/a,n*=r.height/c}let o=this.filmOffset;if(o!==0)s+=t*o/this.getFilmWidth();this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);if(e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null)e.object.view=Object.assign({},this.view);return e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}var Ds=-90,Us=1;class Jc extends cn{constructor(t,e,n){super();this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Sn(Ds,Us,t,e);i.layers=this.layers,this.add(i);let s=new Sn(Ds,Us,t,e);s.layers=this.layers,this.add(s);let r=new Sn(Ds,Us,t,e);r.layers=this.layers,this.add(r);let o=new Sn(Ds,Us,t,e);o.layers=this.layers,this.add(o);let a=new Sn(Ds,Us,t,e);a.layers=this.layers,this.add(a);let c=new Sn(Ds,Us,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,s,r,o,a]=e;for(let c of e)this.remove(c);if(t===2000)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(t===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;if(this.coordinateSystem!==t.coordinateSystem)this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem();let[s,r,o,a,c,l]=this.children,h=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),f=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,s),t.setRenderTarget(n,1,i),t.render(e,r),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,a),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,i),t.render(e,l),t.setRenderTarget(h,u,d),t.xr.enabled=f,n.texture.needsPMREMUpdate=!0}}class Go extends gn{constructor(t,e,n,i,s,r,o,a,c,l){t=t!==void 0?t:[],e=e!==void 0?e:301;super(t,e,n,i,s,r,o,a,c,l);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Kc extends ii{constructor(t=1,e={}){super(t,t,e);this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Go(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:1006}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new vi(5,5,5),s=new Un({name:"CubemapFromEquirect",uniforms:Bs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});s.uniforms.tEquirect.value=e;let r=new Pe(i,s),o=e.minFilter;if(e.minFilter===1008)e.minFilter=1006;return new Jc(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,n,i){let s=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,i);t.setRenderTarget(s)}}var po=new F,ld=new F,cd=new ee;class Ui{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=po.subVectors(n,e).cross(ld.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(po),i=this.normal.dot(n);if(i===0){if(this.distanceToPoint(t.start)===0)return e.copy(t.start);return null}let s=-(t.start.dot(this.normal)+this.constant)/i;if(s<0||s>1)return null;return e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||cd.getNormalMatrix(t),i=this.coplanarPoint(po).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}var ts=new oa,Qr=new F;class ca{constructor(t=new Ui,e=new Ui,n=new Ui,i=new Ui,s=new Ui,r=new Ui){this.planes=[t,e,n,i,s,r]}set(t,e,n,i,s,r){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(r),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=2000){let n=this.planes,i=t.elements,s=i[0],r=i[1],o=i[2],a=i[3],c=i[4],l=i[5],h=i[6],u=i[7],d=i[8],f=i[9],_=i[10],x=i[11],p=i[12],m=i[13],v=i[14],y=i[15];if(n[0].setComponents(a-s,u-c,x-d,y-p).normalize(),n[1].setComponents(a+s,u+c,x+d,y+p).normalize(),n[2].setComponents(a+r,u+l,x+f,y+m).normalize(),n[3].setComponents(a-r,u-l,x-f,y-m).normalize(),n[4].setComponents(a-o,u-h,x-_,y-v).normalize(),e===2000)n[5].setComponents(a+o,u+h,x+_,y+v).normalize();else if(e===2001)n[5].setComponents(o,h,_,v).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0){if(t.boundingSphere===null)t.computeBoundingSphere();ts.copy(t.boundingSphere).applyMatrix4(t.matrixWorld)}else{let e=t.geometry;if(e.boundingSphere===null)e.computeBoundingSphere();ts.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ts)}intersectsSprite(t){return ts.center.set(0,0,0),ts.radius=0.7071067811865476,ts.applyMatrix4(t.matrixWorld),this.intersectsSphere(ts)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Qr.x=i.normal.x>0?t.max.x:t.min.x,Qr.y=i.normal.y>0?t.max.y:t.min.y,Qr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Qr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Qc(){let t=null,e=!1,n=null,i=null;function s(r,o){n(r,o),i=t.requestAnimationFrame(s)}return{start:function(){if(e===!0)return;if(n===null)return;i=t.requestAnimationFrame(s),e=!0},stop:function(){t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){n=r},setContext:function(r){t=r}}}function hd(t){let e=new WeakMap;function n(a,c){let{array:l,usage:h}=a,u=l.byteLength,d=t.createBuffer();t.bindBuffer(c,d),t.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=t.FLOAT;else if(l instanceof Uint16Array)if(a.isFloat16BufferAttribute)f=t.HALF_FLOAT;else f=t.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=t.SHORT;else if(l instanceof Uint32Array)f=t.UNSIGNED_INT;else if(l instanceof Int32Array)f=t.INT;else if(l instanceof Int8Array)f=t.BYTE;else if(l instanceof Uint8Array)f=t.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=t.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,l){let{array:h,updateRanges:u}=c;if(t.bindBuffer(l,a),u.length===0)t.bufferSubData(l,0,h);else{u.sort((f,_)=>f.start-_.start);let d=0;for(let f=1;f<u.length;f++){let _=u[d],x=u[f];if(x.start<=_.start+_.count+1)_.count=Math.max(_.count,x.start+x.count-_.start);else++d,u[d]=x}u.length=d+1;for(let f=0,_=u.length;f<_;f++){let x=u[f];t.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){if(a.isInterleavedBufferAttribute)a=a.data;return e.get(a)}function r(a){if(a.isInterleavedBufferAttribute)a=a.data;let c=e.get(a);if(c)t.deleteBuffer(c.buffer),e.delete(a)}function o(a,c){if(a.isInterleavedBufferAttribute)a=a.data;if(a.isGLBufferAttribute){let h=e.get(a);if(!h||h.version<a.version)e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,n(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}class si extends hn{constructor(t=1,e=1,n=1,i=1){super();this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let s=t/2,r=e/2,o=Math.floor(n),a=Math.floor(i),c=o+1,l=a+1,h=t/o,u=e/a,d=[],f=[],_=[],x=[];for(let p=0;p<l;p++){let m=p*u-r;for(let v=0;v<c;v++){let y=v*h-s;f.push(y,-m,0),_.push(0,0,1),x.push(v/o),x.push(1-p/a)}}for(let p=0;p<a;p++)for(let m=0;m<o;m++){let v=m+c*p,y=m+c*(p+1),w=m+1+c*(p+1),R=m+1+c*p;d.push(v,y,R),d.push(y,w,R)}this.setIndex(d),this.setAttribute("position",new ve(f,3)),this.setAttribute("normal",new ve(_,3)),this.setAttribute("uv",new ve(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new si(t.width,t.height,t.widthSegments,t.heightSegments)}}var ud=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,dd=`#ifdef USE_ALPHAHASH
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
#endif`,fd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,pd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,md=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,gd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_d=`#ifdef USE_AOMAP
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
#endif`,xd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,yd=`#ifdef USE_BATCHING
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
#endif`,vd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,bd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Sd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Md=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ed=`#ifdef USE_IRIDESCENCE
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
#endif`,Td=`#ifdef USE_BUMPMAP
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
#endif`,wd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ad=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Rd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Cd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Id=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Pd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ld=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Dd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ud=`#define PI 3.141592653589793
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
} // validated`,Nd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,kd=`vec3 transformedNormal = objectNormal;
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
#endif`,Fd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Bd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Od=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,zd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Hd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Gd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Wd=`#ifdef USE_ENVMAP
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
#endif`,Vd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Xd=`#ifdef USE_ENVMAP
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
#endif`,qd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Yd=`#ifdef USE_ENVMAP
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
#endif`,Zd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$d=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Jd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Kd=`#ifdef USE_GRADIENTMAP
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
}`,Qd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,tf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ef=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,nf=`uniform bool receiveShadow;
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
#endif`,sf=`#ifdef USE_ENVMAP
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
#endif`,rf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,af=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,of=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,cf=`PhysicalMaterial material;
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
#endif`,hf=`struct PhysicalMaterial {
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
}`,uf=`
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
#endif`;var df=`#if defined( RE_IndirectDiffuse )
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
#endif`,ff=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,pf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,mf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_f=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,xf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,yf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,vf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,bf=`#if defined( USE_POINTS_UV )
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
#endif`,Sf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Mf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ef=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Tf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,wf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Af=`#ifdef USE_MORPHTARGETS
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
#endif`,Rf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,If=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Pf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Df=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Uf=`#ifdef USE_NORMALMAP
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
#endif`,Nf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,kf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ff=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Bf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Of=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,zf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Hf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Gf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Wf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Vf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Xf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,qf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Yf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$f=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,jf=`float getShadowMask() {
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
}`,Jf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Kf=`#ifdef USE_SKINNING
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
#endif`,Qf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,tp=`#ifdef USE_SKINNING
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
#endif`,ep=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,np=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ip=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,sp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,rp=`#ifdef USE_TRANSMISSION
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
#endif`,ap=`#ifdef USE_TRANSMISSION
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
#endif`,op=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,up=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dp=`uniform sampler2D t2D;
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
}`,fp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,mp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_p=`#include <common>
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
}`,xp=`#if DEPTH_PACKING == 3200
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
}`,yp=`#define DISTANCE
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
}`,vp=`#define DISTANCE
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
}`,bp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Sp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mp=`uniform float scale;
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
}`,Ep=`uniform vec3 diffuse;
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
}`,Tp=`#include <common>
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
}`,wp=`uniform vec3 diffuse;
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
}`,Ap=`#define LAMBERT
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
}`,Rp=`#define LAMBERT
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
}`,Cp=`#define MATCAP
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
}`,Ip=`#define MATCAP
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
}`,Pp=`#define NORMAL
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
}`,Lp=`#define NORMAL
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
}`,Dp=`#define PHONG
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
}`,Up=`#define PHONG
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
}`,Np=`#define STANDARD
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
}`,kp=`#define STANDARD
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
}`,Fp=`#define TOON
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
}`,Bp=`#define TOON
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
}`,Op=`uniform float size;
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
}`,zp=`uniform vec3 diffuse;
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
}`,Hp=`#include <common>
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
}`,Gp=`uniform vec3 color;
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
}`,Wp=`uniform float rotation;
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
}`,Vp=`uniform vec3 diffuse;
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
}`,Qt={alphahash_fragment:ud,alphahash_pars_fragment:dd,alphamap_fragment:fd,alphamap_pars_fragment:pd,alphatest_fragment:md,alphatest_pars_fragment:gd,aomap_fragment:_d,aomap_pars_fragment:xd,batching_pars_vertex:yd,batching_vertex:vd,begin_vertex:bd,beginnormal_vertex:Sd,bsdfs:Md,iridescence_fragment:Ed,bumpmap_pars_fragment:Td,clipping_planes_fragment:wd,clipping_planes_pars_fragment:Ad,clipping_planes_pars_vertex:Rd,clipping_planes_vertex:Cd,color_fragment:Id,color_pars_fragment:Pd,color_pars_vertex:Ld,color_vertex:Dd,common:Ud,cube_uv_reflection_fragment:Nd,defaultnormal_vertex:kd,displacementmap_pars_vertex:Fd,displacementmap_vertex:Bd,emissivemap_fragment:Od,emissivemap_pars_fragment:zd,colorspace_fragment:Hd,colorspace_pars_fragment:Gd,envmap_fragment:Wd,envmap_common_pars_fragment:Vd,envmap_pars_fragment:Xd,envmap_pars_vertex:qd,envmap_physical_pars_fragment:sf,envmap_vertex:Yd,fog_vertex:Zd,fog_pars_vertex:$d,fog_fragment:jd,fog_pars_fragment:Jd,gradientmap_pars_fragment:Kd,lightmap_pars_fragment:Qd,lights_lambert_fragment:tf,lights_lambert_pars_fragment:ef,lights_pars_begin:nf,lights_toon_fragment:rf,lights_toon_pars_fragment:af,lights_phong_fragment:of,lights_phong_pars_fragment:lf,lights_physical_fragment:cf,lights_physical_pars_fragment:hf,lights_fragment_begin:uf,lights_fragment_maps:df,lights_fragment_end:ff,logdepthbuf_fragment:pf,logdepthbuf_pars_fragment:mf,logdepthbuf_pars_vertex:gf,logdepthbuf_vertex:_f,map_fragment:xf,map_pars_fragment:yf,map_particle_fragment:vf,map_particle_pars_fragment:bf,metalnessmap_fragment:Sf,metalnessmap_pars_fragment:Mf,morphinstance_vertex:Ef,morphcolor_vertex:Tf,morphnormal_vertex:wf,morphtarget_pars_vertex:Af,morphtarget_vertex:Rf,normal_fragment_begin:Cf,normal_fragment_maps:If,normal_pars_fragment:Pf,normal_pars_vertex:Lf,normal_vertex:Df,normalmap_pars_fragment:Uf,clearcoat_normal_fragment_begin:Nf,clearcoat_normal_fragment_maps:kf,clearcoat_pars_fragment:Ff,iridescence_pars_fragment:Bf,opaque_fragment:Of,packing:zf,premultiplied_alpha_fragment:Hf,project_vertex:Gf,dithering_fragment:Wf,dithering_pars_fragment:Vf,roughnessmap_fragment:Xf,roughnessmap_pars_fragment:qf,shadowmap_pars_fragment:Yf,shadowmap_pars_vertex:Zf,shadowmap_vertex:$f,shadowmask_pars_fragment:jf,skinbase_vertex:Jf,skinning_pars_vertex:Kf,skinning_vertex:Qf,skinnormal_vertex:tp,specularmap_fragment:ep,specularmap_pars_fragment:np,tonemapping_fragment:ip,tonemapping_pars_fragment:sp,transmission_fragment:rp,transmission_pars_fragment:ap,uv_pars_fragment:op,uv_pars_vertex:lp,uv_vertex:cp,worldpos_vertex:hp,background_vert:up,background_frag:dp,backgroundCube_vert:fp,backgroundCube_frag:pp,cube_vert:mp,cube_frag:gp,depth_vert:_p,depth_frag:xp,distanceRGBA_vert:yp,distanceRGBA_frag:vp,equirect_vert:bp,equirect_frag:Sp,linedashed_vert:Mp,linedashed_frag:Ep,meshbasic_vert:Tp,meshbasic_frag:wp,meshlambert_vert:Ap,meshlambert_frag:Rp,meshmatcap_vert:Cp,meshmatcap_frag:Ip,meshnormal_vert:Pp,meshnormal_frag:Lp,meshphong_vert:Dp,meshphong_frag:Up,meshphysical_vert:Np,meshphysical_frag:kp,meshtoon_vert:Fp,meshtoon_frag:Bp,points_vert:Op,points_frag:zp,shadow_vert:Hp,shadow_frag:Gp,sprite_vert:Wp,sprite_frag:Vp},yt={common:{diffuse:{value:new he(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ee}},envmap:{envMap:{value:null},envMapRotation:{value:new ee},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ee},normalScale:{value:new ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new he(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new he(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0},uvTransform:{value:new ee}},sprite:{diffuse:{value:new he(16777215)},opacity:{value:1},center:{value:new ie(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}}},ni={basic:{uniforms:bn([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:bn([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new he(0)}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:bn([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new he(0)},specular:{value:new he(1118481)},shininess:{value:30}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:bn([yt.common,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.roughnessmap,yt.metalnessmap,yt.fog,yt.lights,{emissive:{value:new he(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:bn([yt.common,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.gradientmap,yt.fog,yt.lights,{emissive:{value:new he(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:bn([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:bn([yt.points,yt.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:bn([yt.common,yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:bn([yt.common,yt.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:bn([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:bn([yt.sprite,yt.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ee}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distanceRGBA:{uniforms:bn([yt.common,yt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:Qt.distanceRGBA_vert,fragmentShader:Qt.distanceRGBA_frag},shadow:{uniforms:bn([yt.lights,yt.fog,{color:{value:new he(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};ni.physical={uniforms:bn([ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ee},clearcoatNormalScale:{value:new ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ee},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ee},sheen:{value:0},sheenColor:{value:new he(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ee},transmissionSamplerSize:{value:new ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ee},attenuationDistance:{value:0},attenuationColor:{value:new he(0)},specularColor:{value:new he(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ee},anisotropyVector:{value:new ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ee}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};var ta={r:0,b:0,g:0},es=new Mn,Xp=new ne;function qp(t,e,n,i,s,r,o){let a=new he(0),c=r===!0?0:1,l,h,u=null,d=0,f=null;function _(v){let y=v.isScene===!0?v.background:null;if(y&&y.isTexture)y=(v.backgroundBlurriness>0?n:e).get(y);return y}function x(v){let y=!1,w=_(v);if(w===null)m(a,c);else if(w&&w.isColor)m(w,1),y=!0;let R=t.xr.getEnvironmentBlendMode();if(R==="additive")i.buffers.color.setClear(0,0,0,1,o);else if(R==="alpha-blend")i.buffers.color.setClear(0,0,0,0,o);if(t.autoClear||y)i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil)}function p(v,y){let w=_(y);if(w&&(w.isCubeTexture||w.mapping===306)){if(h===void 0)h=new Pe(new vi(1,1,1),new Un({name:"BackgroundCubeMaterial",uniforms:Bs(ni.backgroundCube.uniforms),vertexShader:ni.backgroundCube.vertexShader,fragmentShader:ni.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,E,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h);if(es.copy(y.backgroundRotation),es.x*=-1,es.y*=-1,es.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1)es.y*=-1,es.z*=-1;if(h.material.uniforms.envMap.value=w,h.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Xp.makeRotationFromEuler(es)),h.material.toneMapped=me.getTransfer(w.colorSpace)!=="srgb",u!==w||d!==w.version||f!==t.toneMapping)h.material.needsUpdate=!0,u=w,d=w.version,f=t.toneMapping;h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)}else if(w&&w.isTexture){if(l===void 0)l=new Pe(new si(2,2),new Un({name:"BackgroundMaterial",uniforms:Bs(ni.background.uniforms),vertexShader:ni.background.vertexShader,fragmentShader:ni.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l);if(l.material.uniforms.t2D.value=w,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=me.getTransfer(w.colorSpace)!=="srgb",w.matrixAutoUpdate===!0)w.updateMatrix();if(l.material.uniforms.uvTransform.value.copy(w.matrix),u!==w||d!==w.version||f!==t.toneMapping)l.material.needsUpdate=!0,u=w,d=w.version,f=t.toneMapping;l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null)}}function m(v,y){v.getRGB(ta,jc(t)),i.buffers.color.setClear(ta.r,ta.g,ta.b,y,o)}return{getClearColor:function(){return a},setClearColor:function(v,y=1){a.set(v),c=y,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,m(a,c)},render:x,addToRenderList:p}}function Yp(t,e){let n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(S,C,G,z,H){let q=!1,V=u(z,G,C);if(r!==V)r=V,l(r.object);if(q=f(S,z,G,H),q)_(S,z,G,H);if(H!==null)e.update(H,t.ELEMENT_ARRAY_BUFFER);if(q||o){if(o=!1,w(S,C,G,z),H!==null)t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(H).buffer)}}function c(){return t.createVertexArray()}function l(S){return t.bindVertexArray(S)}function h(S){return t.deleteVertexArray(S)}function u(S,C,G){let z=G.wireframe===!0,H=i[S.id];if(H===void 0)H={},i[S.id]=H;let q=H[C.id];if(q===void 0)q={},H[C.id]=q;let V=q[z];if(V===void 0)V=d(c()),q[z]=V;return V}function d(S){let C=[],G=[],z=[];for(let H=0;H<n;H++)C[H]=0,G[H]=0,z[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:G,attributeDivisors:z,object:S,attributes:{},index:null}}function f(S,C,G,z){let H=r.attributes,q=C.attributes,V=0,Z=G.getAttributes();for(let B in Z)if(Z[B].location>=0){let et=H[B],pt=q[B];if(pt===void 0){if(B==="instanceMatrix"&&S.instanceMatrix)pt=S.instanceMatrix;if(B==="instanceColor"&&S.instanceColor)pt=S.instanceColor}if(et===void 0)return!0;if(et.attribute!==pt)return!0;if(pt&&et.data!==pt.data)return!0;V++}if(r.attributesNum!==V)return!0;if(r.index!==z)return!0;return!1}function _(S,C,G,z){let H={},q=C.attributes,V=0,Z=G.getAttributes();for(let B in Z)if(Z[B].location>=0){let et=q[B];if(et===void 0){if(B==="instanceMatrix"&&S.instanceMatrix)et=S.instanceMatrix;if(B==="instanceColor"&&S.instanceColor)et=S.instanceColor}let pt={};if(pt.attribute=et,et&&et.data)pt.data=et.data;H[B]=pt,V++}r.attributes=H,r.attributesNum=V,r.index=z}function x(){let S=r.newAttributes;for(let C=0,G=S.length;C<G;C++)S[C]=0}function p(S){m(S,0)}function m(S,C){let G=r.newAttributes,z=r.enabledAttributes,H=r.attributeDivisors;if(G[S]=1,z[S]===0)t.enableVertexAttribArray(S),z[S]=1;if(H[S]!==C)t.vertexAttribDivisor(S,C),H[S]=C}function v(){let S=r.newAttributes,C=r.enabledAttributes;for(let G=0,z=C.length;G<z;G++)if(C[G]!==S[G])t.disableVertexAttribArray(G),C[G]=0}function y(S,C,G,z,H,q,V){if(V===!0)t.vertexAttribIPointer(S,C,G,H,q);else t.vertexAttribPointer(S,C,G,z,H,q)}function w(S,C,G,z){x();let H=z.attributes,q=G.getAttributes(),V=C.defaultAttributeValues;for(let Z in q){let B=q[Z];if(B.location>=0){let rt=H[Z];if(rt===void 0){if(Z==="instanceMatrix"&&S.instanceMatrix)rt=S.instanceMatrix;if(Z==="instanceColor"&&S.instanceColor)rt=S.instanceColor}if(rt!==void 0){let et=rt.normalized,pt=rt.itemSize,bt=e.get(rt);if(bt===void 0)continue;let{buffer:j,type:W,bytesPerElement:Mt}=bt,mt=W===t.INT||W===t.UNSIGNED_INT||rt.gpuType===1013;if(rt.isInterleavedBufferAttribute){let at=rt.data,_t=at.stride,Zt=rt.offset;if(at.isInstancedInterleavedBuffer){for(let kt=0;kt<B.locationSize;kt++)m(B.location+kt,at.meshPerAttribute);if(S.isInstancedMesh!==!0&&z._maxInstanceCount===void 0)z._maxInstanceCount=at.meshPerAttribute*at.count}else for(let kt=0;kt<B.locationSize;kt++)p(B.location+kt);t.bindBuffer(t.ARRAY_BUFFER,j);for(let kt=0;kt<B.locationSize;kt++)y(B.location+kt,pt/B.locationSize,W,et,_t*Mt,(Zt+pt/B.locationSize*kt)*Mt,mt)}else{if(rt.isInstancedBufferAttribute){for(let at=0;at<B.locationSize;at++)m(B.location+at,rt.meshPerAttribute);if(S.isInstancedMesh!==!0&&z._maxInstanceCount===void 0)z._maxInstanceCount=rt.meshPerAttribute*rt.count}else for(let at=0;at<B.locationSize;at++)p(B.location+at);t.bindBuffer(t.ARRAY_BUFFER,j);for(let at=0;at<B.locationSize;at++)y(B.location+at,pt/B.locationSize,W,et,pt*Mt,pt/B.locationSize*at*Mt,mt)}}else if(V!==void 0){let et=V[Z];if(et!==void 0)switch(et.length){case 2:t.vertexAttrib2fv(B.location,et);break;case 3:t.vertexAttrib3fv(B.location,et);break;case 4:t.vertexAttrib4fv(B.location,et);break;default:t.vertexAttrib1fv(B.location,et)}}}}v()}function R(){L();for(let S in i){let C=i[S];for(let G in C){let z=C[G];for(let H in z)h(z[H].object),delete z[H];delete C[G]}delete i[S]}}function E(S){if(i[S.id]===void 0)return;let C=i[S.id];for(let G in C){let z=C[G];for(let H in z)h(z[H].object),delete z[H];delete C[G]}delete i[S.id]}function T(S){for(let C in i){let G=i[C];if(G[S.id]===void 0)continue;let z=G[S.id];for(let H in z)h(z[H].object),delete z[H];delete G[S.id]}}function L(){if(b(),o=!0,r===s)return;r=s,l(r.object)}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:b,dispose:R,releaseStatesOfGeometry:E,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:p,disableUnusedAttributes:v}}function Zp(t,e,n){let i;function s(l){i=l}function r(l,h){t.drawArrays(i,l,h),n.update(h,i,1)}function o(l,h,u){if(u===0)return;t.drawArraysInstanced(i,l,h,u),n.update(h,i,u)}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let f=0;for(let _=0;_<u;_++)f+=h[_];n.update(f,i,1)}function c(l,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let _=0;_<l.length;_++)o(l[_],h[_],d[_]);else{f.multiDrawArraysInstancedWEBGL(i,l,0,h,0,d,0,u);let _=0;for(let x=0;x<u;x++)_+=h[x]*d[x];n.update(_,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function $p(t,e,n,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");s=t.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(T){if(T!==1023&&i.convert(T)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function a(T){let L=T===1016&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));if(T!==1009&&i.convert(T)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==1015&&!L)return!1;return!0}function c(T){if(T==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";T="mediump"}if(T==="mediump"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let l=n.precision!==void 0?n.precision:"highp",h=c(l);if(h!==l)console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h;let u=n.logarithmicDepthBuffer===!0,d=n.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),_=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=t.getParameter(t.MAX_TEXTURE_SIZE),p=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),m=t.getParameter(t.MAX_VERTEX_ATTRIBS),v=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),y=t.getParameter(t.MAX_VARYING_VECTORS),w=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),R=_>0,E=t.getParameter(t.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:_,maxTextureSize:x,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:w,vertexTextures:R,maxSamples:E}}function jp(t){let e=this,n=null,i=0,s=!1,r=!1,o=new Ui,a=new ee,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){n=h(u,d,0)},this.setState=function(u,d,f){let{clippingPlanes:_,clipIntersection:x,clipShadows:p}=u,m=t.get(u);if(!s||_===null||_.length===0||r&&!p)if(r)h(null);else l();else{let v=r?0:i,y=v*4,w=m.clippingState||null;c.value=w,w=h(_,d,y,f);for(let R=0;R!==y;++R)w[R]=n[R];m.clippingState=w,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){if(c.value!==n)c.value=n,c.needsUpdate=i>0;e.numPlanes=i,e.numIntersection=0}function h(u,d,f,_){let x=u!==null?u.length:0,p=null;if(x!==0){if(p=c.value,_!==!0||p===null){let m=f+x*4,v=d.matrixWorldInverse;if(a.getNormalMatrix(v),p===null||p.length<m)p=new Float32Array(m);for(let y=0,w=f;y!==x;++y,w+=4)o.copy(u[y]).applyMatrix4(v,a),o.normal.toArray(p,w),p[w+3]=o.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}function Jp(t){let e=new WeakMap;function n(o,a){if(a===303)o.mapping=301;else if(a===304)o.mapping=302;return o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===303||a===304)if(e.has(o)){let c=e.get(o).texture;return n(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Kc(c.height);return l.fromEquirectangularTexture(t,o),e.set(o,l),o.addEventListener("dispose",s),n(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);if(c!==void 0)e.delete(a),c.dispose()}function r(){e=new WeakMap}return{get:i,dispose:r}}class fr extends Ho{constructor(t=-1,e=1,n=1,i=-1,s=0.1,r=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,r){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-t,r=n+t,o=i+e,a=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,r=s+c*this.view.width,o-=l*this.view.offsetY,a=o-l*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,a,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);if(e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null)e.object.view=Object.assign({},this.view);return e}}var ks=4,cc=[0.125,0.215,0.35,0.446,0.526,0.582],ss=20,mo=new fr,hc=new he,go=null,_o=0,xo=0,yo=!1,is=(1+Math.sqrt(5))/2,Ns=1/is,uc=[new F(-is,Ns,0),new F(is,Ns,0),new F(-Ns,0,is),new F(Ns,0,is),new F(0,is,-Ns),new F(0,is,Ns),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)];class ur{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=0.1,i=100){go=this._renderer.getRenderTarget(),_o=this._renderer.getActiveCubeFace(),xo=this._renderer.getActiveMipmapLevel(),yo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();if(s.depthBuffer=!0,this._sceneToCubeUV(t,n,i,s),e>0)this._blur(s,0,0,e);return this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=pc(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=fc(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._dispose(),this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._pingPongRenderTarget!==null)this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(go,_o,xo),this._renderer.xr.enabled=yo,t.scissorTest=!1,ea(t,0,0,t.width,t.height)}_fromTexture(t,e){if(t.mapping===301||t.mapping===302)this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width);else this._setSize(t.image.width/4);go=this._renderer.getRenderTarget(),_o=this._renderer.getActiveCubeFace(),xo=this._renderer.getActiveMipmapLevel(),yo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:1006,minFilter:1006,generateMipmaps:!1,type:1016,format:1023,colorSpace:"srgb-linear",depthBuffer:!1},i=dc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){if(this._pingPongRenderTarget!==null)this._dispose();this._pingPongRenderTarget=dc(t,e,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Kp(s)),this._blurMaterial=Qp(s,t,e)}return i}_compileMaterial(t){let e=new Pe(this._lodPlanes[0],t);this._renderer.compile(e,mo)}_sceneToCubeUV(t,e,n,i){let o=new Sn(90,1,e,n),a=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],l=this._renderer,{autoClear:h,toneMapping:u}=l;l.getClearColor(hc),l.toneMapping=0,l.autoClear=!1;let d=new Qn({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),f=new Pe(new vi,d),_=!1,x=t.background;if(x){if(x.isColor)d.color.copy(x),t.background=null,_=!0}else d.color.copy(hc),_=!0;for(let p=0;p<6;p++){let m=p%3;if(m===0)o.up.set(0,a[p],0),o.lookAt(c[p],0,0);else if(m===1)o.up.set(0,0,a[p]),o.lookAt(0,c[p],0);else o.up.set(0,a[p],0),o.lookAt(0,0,c[p]);let v=this._cubeSize;if(ea(i,m*v,p>2?v:0,v,v),l.setRenderTarget(i),_)l.render(f,o);l.render(t,o)}f.geometry.dispose(),f.material.dispose(),l.toneMapping=u,l.autoClear=h,t.background=x}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===301||t.mapping===302;if(i){if(this._cubemapMaterial===null)this._cubemapMaterial=pc();this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1}else if(this._equirectMaterial===null)this._equirectMaterial=fc();let s=i?this._cubemapMaterial:this._equirectMaterial,r=new Pe(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=t;let a=this._cubeSize;ea(e,0,0,3*a,2*a),n.setRenderTarget(e),n.render(r,mo)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=uc[(i-s-1)%uc.length];this._blur(t,s-1,s,r,o)}e.autoClear=n}_blur(t,e,n,i,s){let r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,i,"latitudinal",s),this._halfBlur(r,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,r,o){let a=this._renderer,c=this._blurMaterial;if(r!=="latitudinal"&&r!=="longitudinal")console.error("blur direction must be either latitudinal or longitudinal!");let l=3,h=new Pe(this._lodPlanes[i],c),u=c.uniforms,d=this._sizeLods[n]-1,f=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*ss-1),_=s/f,x=isFinite(s)?1+Math.floor(l*_):ss;if(x>ss)console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${ss}`);let p=[],m=0;for(let E=0;E<ss;++E){let T=E/_,L=Math.exp(-T*T/2);if(p.push(L),E===0)m+=L;else if(E<x)m+=2*L}for(let E=0;E<p.length;E++)p[E]=p[E]/m;if(u.envMap.value=t.texture,u.samples.value=x,u.weights.value=p,u.latitudinal.value=r==="latitudinal",o)u.poleAxis.value=o;let{_lodMax:v}=this;u.dTheta.value=f,u.mipInt.value=v-n;let y=this._sizeLods[i],w=3*y*(i>v-ks?i-v+ks:0),R=4*(this._cubeSize-y);ea(e,w,R,3*y,2*y),a.setRenderTarget(e),a.render(h,mo)}}function Kp(t){let e=[],n=[],i=[],s=t,r=t-ks+1+cc.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);n.push(a);let c=1/a;if(o>t-ks)c=cc[o-t+ks-1];else if(o===0)c=0;i.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,_=6,x=3,p=2,m=1,v=new Float32Array(x*_*f),y=new Float32Array(p*_*f),w=new Float32Array(m*_*f);for(let E=0;E<f;E++){let T=E%3*2/3-1,L=E>2?0:-1,b=[T,L,0,T+0.6666666666666666,L,0,T+0.6666666666666666,L+1,0,T,L,0,T+0.6666666666666666,L+1,0,T,L+1,0];v.set(b,x*_*E),y.set(d,p*_*E);let S=[E,E,E,E,E,E];w.set(S,m*_*E)}let R=new hn;if(R.setAttribute("position",new sn(v,x)),R.setAttribute("uv",new sn(y,p)),R.setAttribute("faceIndex",new sn(w,m)),e.push(R),s>ks)s--}return{lodPlanes:e,sizeLods:n,sigmas:i}}function dc(t,e,n){let i=new ii(t,e,n);return i.texture.mapping=306,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ea(t,e,n,i,s){t.viewport.set(e,n,i,s),t.scissor.set(e,n,i,s)}function Qp(t,e,n){let i=new Float32Array(ss),s=new F(0,1,0);return new Un({name:"SphericalGaussianBlur",defines:{n:ss,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Wo(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function fc(){return new Un({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Wo(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function pc(){return new Un({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Wo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Wo(){return`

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
	`}function tm(t){let e=new WeakMap,n=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===303||c===304,h=c===301||c===302;if(l||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d){if(n===null)n=new ur(t);return u=l?n.fromEquirectangular(a,u):n.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture}else if(u!==void 0)return u.texture;else{let f=a.image;if(l&&f&&f.height>0||h&&f&&s(f)){if(n===null)n=new ur(t);return u=l?n.fromEquirectangular(a):n.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture}else return null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)if(a[h]!==void 0)c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);if(l!==void 0)e.delete(c),l.dispose()}function o(){if(e=new WeakMap,n!==null)n.dispose(),n=null}return{get:i,dispose:o}}function em(t){let e={};function n(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=t.getExtension("WEBGL_depth_texture")||t.getExtension("MOZ_WEBGL_depth_texture")||t.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=t.getExtension("EXT_texture_filter_anisotropic")||t.getExtension("MOZ_EXT_texture_filter_anisotropic")||t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=t.getExtension("WEBGL_compressed_texture_s3tc")||t.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=t.getExtension("WEBGL_compressed_texture_pvrtc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=t.getExtension(i)}return e[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);if(s===null)lr("THREE.WebGLRenderer: "+i+" extension not supported.");return s}}}function nm(t,e,n,i){let s={},r=new WeakMap;function o(u){let d=u.target;if(d.index!==null)e.remove(d.index);for(let _ in d.attributes)e.remove(d.attributes[_]);for(let _ in d.morphAttributes){let x=d.morphAttributes[_];for(let p=0,m=x.length;p<m;p++)e.remove(x[p])}d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);if(f)e.remove(f),r.delete(d);if(i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0)delete d._maxInstanceCount;n.memory.geometries--}function a(u,d){if(s[d.id]===!0)return d;return d.addEventListener("dispose",o),s[d.id]=!0,n.memory.geometries++,d}function c(u){let d=u.attributes;for(let _ in d)e.update(d[_],t.ARRAY_BUFFER);let f=u.morphAttributes;for(let _ in f){let x=f[_];for(let p=0,m=x.length;p<m;p++)e.update(x[p],t.ARRAY_BUFFER)}}function l(u){let d=[],f=u.index,_=u.attributes.position,x=0;if(f!==null){let v=f.array;x=f.version;for(let y=0,w=v.length;y<w;y+=3){let R=v[y+0],E=v[y+1],T=v[y+2];d.push(R,E,E,T,T,R)}}else if(_!==void 0){let v=_.array;x=_.version;for(let y=0,w=v.length/3-1;y<w;y+=3){let R=y+0,E=y+1,T=y+2;d.push(R,E,E,T,T,R)}}else return;let p=new((Xc(d))?zo:Oo)(d,1);p.version=x;let m=r.get(u);if(m)e.remove(m);r.set(u,p)}function h(u){let d=r.get(u);if(d){let f=u.index;if(f!==null){if(d.version<f.version)l(u)}}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function im(t,e,n){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){t.drawElements(i,f,r,d*o),n.update(f,i,1)}function l(d,f,_){if(_===0)return;t.drawElementsInstanced(i,f,r,d*o,_),n.update(f,i,_)}function h(d,f,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,_);let p=0;for(let m=0;m<_;m++)p+=f[m];n.update(p,i,1)}function u(d,f,_,x){if(_===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<d.length;m++)l(d[m]/o,f[m],x[m]);else{p.multiDrawElementsInstancedWEBGL(i,f,0,r,d,0,x,0,_);let m=0;for(let v=0;v<_;v++)m+=f[v]*x[v];n.update(m,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function sm(t){let e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(n.calls++,o){case t.TRIANGLES:n.triangles+=a*(r/3);break;case t.LINES:n.lines+=a*(r/2);break;case t.LINE_STRIP:n.lines+=a*(r-1);break;case t.LINE_LOOP:n.lines+=a*r;break;case t.POINTS:n.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:s,update:i}}function rm(t,e,n){let i=new WeakMap,s=new Me;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==u){let b=function(){T.dispose(),i.delete(a),a.removeEventListener("dispose",b)};if(d!==void 0)d.texture.dispose();let f=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],y=0;if(f===!0)y=1;if(_===!0)y=2;if(x===!0)y=3;let w=a.attributes.position.count*y,R=1;if(w>e.maxTextureSize)R=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize;let E=new Float32Array(w*R*4*u),T=new Fo(E,w,R,u);T.type=1015,T.needsUpdate=!0;let L=y*4;for(let S=0;S<u;S++){let C=p[S],G=m[S],z=v[S],H=w*R*4*S;for(let q=0;q<C.count;q++){let V=q*L;if(f===!0)s.fromBufferAttribute(C,q),E[H+V+0]=s.x,E[H+V+1]=s.y,E[H+V+2]=s.z,E[H+V+3]=0;if(_===!0)s.fromBufferAttribute(G,q),E[H+V+4]=s.x,E[H+V+5]=s.y,E[H+V+6]=s.z,E[H+V+7]=0;if(x===!0)s.fromBufferAttribute(z,q),E[H+V+8]=s.x,E[H+V+9]=s.y,E[H+V+10]=s.z,E[H+V+11]=z.itemSize===4?s.w:1}}d={count:u,texture:T,size:new ie(w,R)},i.set(a,d),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(t,"morphTexture",o.morphTexture,n);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];let _=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(t,"morphTargetBaseInfluence",_),c.getUniforms().setValue(t,"morphTargetInfluences",l)}c.getUniforms().setValue(t,"morphTargetsTexture",d.texture,n),c.getUniforms().setValue(t,"morphTargetsTextureSize",d.size)}return{update:r}}function am(t,e,n,i){let s=new WeakMap;function r(c){let l=i.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l)e.update(u),s.set(u,l);if(c.isInstancedMesh){if(c.hasEventListener("dispose",a)===!1)c.addEventListener("dispose",a);if(s.get(c)!==l){if(n.update(c.instanceMatrix,t.ARRAY_BUFFER),c.instanceColor!==null)n.update(c.instanceColor,t.ARRAY_BUFFER);s.set(c,l)}}if(c.isSkinnedMesh){let d=c.skeleton;if(s.get(d)!==l)d.update(),s.set(d,l)}return u}function o(){s=new WeakMap}function a(c){let l=c.target;if(l.removeEventListener("dispose",a),n.remove(l.instanceMatrix),l.instanceColor!==null)n.remove(l.instanceColor)}return{update:r,dispose:o}}class zs extends gn{constructor(t,e,n,i,s,r,o,a,c,l=1026){if(l!==1026&&l!==1027)throw Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");if(n===void 0&&l===1026)n=1014;if(n===void 0&&l===1027)n=1020;super(null,i,s,r,o,a,l,n,c);this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:1003,this.minFilter=a!==void 0?a:1003,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);if(this.compareFunction!==null)e.compareFunction=this.compareFunction;return e}}var th=new gn,mc=new zs(1,1),eh=new Fo,nh=new Zc,ih=new Go,gc=[],_c=[],xc=new Float32Array(16),yc=new Float32Array(9),vc=new Float32Array(4);function Hs(t,e,n){let i=t[0];if(i<=0||i>0)return t;let s=e*n,r=gc[s];if(r===void 0)r=new Float32Array(s),gc[s]=r;if(e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=n,t[o].toArray(r,a)}return r}function Je(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function Ke(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function ha(t,e){let n=_c[e];if(n===void 0)n=new Int32Array(e),_c[e]=n;for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function om(t,e){let n=this.cache;if(n[0]===e)return;t.uniform1f(this.addr,e),n[0]=e}function lm(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y)t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y}else{if(Je(n,e))return;t.uniform2fv(this.addr,e),Ke(n,e)}}function cm(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z}else if(e.r!==void 0){if(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b}else{if(Je(n,e))return;t.uniform3fv(this.addr,e),Ke(n,e)}}function hm(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w}else{if(Je(n,e))return;t.uniform4fv(this.addr,e),Ke(n,e)}}function um(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(Je(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),Ke(n,e)}else{if(Je(n,i))return;vc.set(i),t.uniformMatrix2fv(this.addr,!1,vc),Ke(n,i)}}function dm(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(Je(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),Ke(n,e)}else{if(Je(n,i))return;yc.set(i),t.uniformMatrix3fv(this.addr,!1,yc),Ke(n,i)}}function fm(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(Je(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),Ke(n,e)}else{if(Je(n,i))return;xc.set(i),t.uniformMatrix4fv(this.addr,!1,xc),Ke(n,i)}}function pm(t,e){let n=this.cache;if(n[0]===e)return;t.uniform1i(this.addr,e),n[0]=e}function mm(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y)t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y}else{if(Je(n,e))return;t.uniform2iv(this.addr,e),Ke(n,e)}}function gm(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z}else{if(Je(n,e))return;t.uniform3iv(this.addr,e),Ke(n,e)}}function _m(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w}else{if(Je(n,e))return;t.uniform4iv(this.addr,e),Ke(n,e)}}function xm(t,e){let n=this.cache;if(n[0]===e)return;t.uniform1ui(this.addr,e),n[0]=e}function ym(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y)t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y}else{if(Je(n,e))return;t.uniform2uiv(this.addr,e),Ke(n,e)}}function vm(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z}else{if(Je(n,e))return;t.uniform3uiv(this.addr,e),Ke(n,e)}}function bm(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w}else{if(Je(n,e))return;t.uniform4uiv(this.addr,e),Ke(n,e)}}function Sm(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===t.SAMPLER_2D_SHADOW)mc.compareFunction=515,r=mc;else r=th;n.setTexture2D(e||r,s)}function Mm(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;n.setTexture3D(e||nh,s)}function Em(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;n.setTextureCube(e||ih,s)}function Tm(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;n.setTexture2DArray(e||eh,s)}function wm(t){switch(t){case 5126:return om;case 35664:return lm;case 35665:return cm;case 35666:return hm;case 35674:return um;case 35675:return dm;case 35676:return fm;case 5124:case 35670:return pm;case 35667:case 35671:return mm;case 35668:case 35672:return gm;case 35669:case 35673:return _m;case 5125:return xm;case 36294:return ym;case 36295:return vm;case 36296:return bm;case 35678:case 36198:case 36298:case 36306:case 35682:return Sm;case 35679:case 36299:case 36307:return Mm;case 35680:case 36300:case 36308:case 36293:return Em;case 36289:case 36303:case 36311:case 36292:return Tm}}function Am(t,e){t.uniform1fv(this.addr,e)}function Rm(t,e){let n=Hs(e,this.size,2);t.uniform2fv(this.addr,n)}function Cm(t,e){let n=Hs(e,this.size,3);t.uniform3fv(this.addr,n)}function Im(t,e){let n=Hs(e,this.size,4);t.uniform4fv(this.addr,n)}function Pm(t,e){let n=Hs(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function Lm(t,e){let n=Hs(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function Dm(t,e){let n=Hs(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function Um(t,e){t.uniform1iv(this.addr,e)}function Nm(t,e){t.uniform2iv(this.addr,e)}function km(t,e){t.uniform3iv(this.addr,e)}function Fm(t,e){t.uniform4iv(this.addr,e)}function Bm(t,e){t.uniform1uiv(this.addr,e)}function Om(t,e){t.uniform2uiv(this.addr,e)}function zm(t,e){t.uniform3uiv(this.addr,e)}function Hm(t,e){t.uniform4uiv(this.addr,e)}function Gm(t,e,n){let i=this.cache,s=e.length,r=ha(n,s);if(!Je(i,r))t.uniform1iv(this.addr,r),Ke(i,r);for(let o=0;o!==s;++o)n.setTexture2D(e[o]||th,r[o])}function Wm(t,e,n){let i=this.cache,s=e.length,r=ha(n,s);if(!Je(i,r))t.uniform1iv(this.addr,r),Ke(i,r);for(let o=0;o!==s;++o)n.setTexture3D(e[o]||nh,r[o])}function Vm(t,e,n){let i=this.cache,s=e.length,r=ha(n,s);if(!Je(i,r))t.uniform1iv(this.addr,r),Ke(i,r);for(let o=0;o!==s;++o)n.setTextureCube(e[o]||ih,r[o])}function Xm(t,e,n){let i=this.cache,s=e.length,r=ha(n,s);if(!Je(i,r))t.uniform1iv(this.addr,r),Ke(i,r);for(let o=0;o!==s;++o)n.setTexture2DArray(e[o]||eh,r[o])}function qm(t){switch(t){case 5126:return Am;case 35664:return Rm;case 35665:return Cm;case 35666:return Im;case 35674:return Pm;case 35675:return Lm;case 35676:return Dm;case 5124:case 35670:return Um;case 35667:case 35671:return Nm;case 35668:case 35672:return km;case 35669:case 35673:return Fm;case 5125:return Bm;case 36294:return Om;case 36295:return zm;case 36296:return Hm;case 35678:case 36198:case 36298:case 36306:case 35682:return Gm;case 35679:case 36299:case 36307:return Wm;case 35680:case 36300:case 36308:case 36293:return Vm;case 36289:case 36303:case 36311:case 36292:return Xm}}class sh{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=wm(e.type)}}class rh{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=qm(e.type)}}class ah{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let o=i[s];o.setValue(t,e[o.id],n)}}}var vo=/(\w+)(\])?(\[|\.)?/g;function bc(t,e){t.seq.push(e),t.map[e.id]=e}function Ym(t,e,n){let i=t.name,s=i.length;vo.lastIndex=0;while(!0){let r=vo.exec(i),o=vo.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c)a=a|0;if(l===void 0||l==="["&&o+2===s){bc(n,l===void 0?new sh(a,t,e):new rh(a,t,e));break}else{let u=n.map[a];if(u===void 0)u=new ah(a),bc(n,u);n=u}}}class hr{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=t.getActiveUniform(e,i),r=t.getUniformLocation(e,s.name);Ym(s,r,this)}}setValue(t,e,n,i){let s=this.map[e];if(s!==void 0)s.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];if(i!==void 0)this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,r=e.length;s!==r;++s){let o=e[s],a=n[o.id];if(a.needsUpdate!==!1)o.setValue(t,a.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,s=t.length;i!==s;++i){let r=t[i];if(r.id in e)n.push(r)}return n}}function Sc(t,e,n){let i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}var Zm=37297,$m=0;function jm(t,e){let n=t.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,n.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${n[o]}`)}return i.join(`
`)}var Mc=new ee;function Jm(t){me._getMatrix(Mc,me.workingColorSpace,t);let e=`mat3( ${Mc.elements.map((n)=>n.toFixed(4))} )`;switch(me.getTransfer(t)){case"linear":return[e,"LinearTransferOETF"];case"srgb":return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function Ec(t,e,n){let i=t.getShaderParameter(e,t.COMPILE_STATUS),s=t.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return n.toUpperCase()+`

`+s+`

`+jm(t.getShaderSource(e),o)}else return s}function Km(t,e){let n=Jm(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function Qm(t,e){let n;switch(e){case 1:n="Linear";break;case 2:n="Reinhard";break;case 3:n="Cineon";break;case 4:n="ACESFilmic";break;case 6:n="AgX";break;case 7:n="Neutral";break;case 5:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),n="Linear"}return"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var na=new F;function t0(){me.getLuminanceCoefficients(na);let t=na.x.toFixed(4),e=na.y.toFixed(4),n=na.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function e0(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(cr).join(`
`)}function n0(t){let e=[];for(let n in t){let i=t[n];if(i===!1)continue;e.push("#define "+n+" "+i)}return e.join(`
`)}function i0(t,e){let n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=t.getActiveAttrib(e,s),o=r.name,a=1;if(r.type===t.FLOAT_MAT2)a=2;if(r.type===t.FLOAT_MAT3)a=3;if(r.type===t.FLOAT_MAT4)a=4;n[o]={type:r.type,location:t.getAttribLocation(e,o),locationSize:a}}return n}function cr(t){return t!==""}function Tc(t,e){let n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function wc(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var s0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ao(t){return t.replace(s0,a0)}var r0=new Map;function a0(t,e){let n=Qt[e];if(n===void 0){let i=r0.get(e);if(i!==void 0)n=Qt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw Error("Can not resolve #include <"+e+">")}return Ao(n)}var o0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ac(t){return t.replace(o0,l0)}function l0(t,e,n,i){let s="";for(let r=parseInt(e);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Rc(t){let e=`precision ${t.precision} float;
	precision ${t.precision} int;
	precision ${t.precision} sampler2D;
	precision ${t.precision} samplerCube;
	precision ${t.precision} sampler3D;
	precision ${t.precision} sampler2DArray;
	precision ${t.precision} sampler2DShadow;
	precision ${t.precision} samplerCubeShadow;
	precision ${t.precision} sampler2DArrayShadow;
	precision ${t.precision} isampler2D;
	precision ${t.precision} isampler3D;
	precision ${t.precision} isamplerCube;
	precision ${t.precision} isampler2DArray;
	precision ${t.precision} usampler2D;
	precision ${t.precision} usampler3D;
	precision ${t.precision} usamplerCube;
	precision ${t.precision} usampler2DArray;
	`;if(t.precision==="highp")e+=`
#define HIGH_PRECISION`;else if(t.precision==="mediump")e+=`
#define MEDIUM_PRECISION`;else if(t.precision==="lowp")e+=`
#define LOW_PRECISION`;return e}function c0(t){let e="SHADOWMAP_TYPE_BASIC";if(t.shadowMapType===1)e="SHADOWMAP_TYPE_PCF";else if(t.shadowMapType===2)e="SHADOWMAP_TYPE_PCF_SOFT";else if(t.shadowMapType===3)e="SHADOWMAP_TYPE_VSM";return e}function h0(t){let e="ENVMAP_TYPE_CUBE";if(t.envMap)switch(t.envMapMode){case 301:case 302:e="ENVMAP_TYPE_CUBE";break;case 306:e="ENVMAP_TYPE_CUBE_UV";break}return e}function u0(t){let e="ENVMAP_MODE_REFLECTION";if(t.envMap)switch(t.envMapMode){case 302:e="ENVMAP_MODE_REFRACTION";break}return e}function d0(t){let e="ENVMAP_BLENDING_NONE";if(t.envMap)switch(t.combine){case 0:e="ENVMAP_BLENDING_MULTIPLY";break;case 1:e="ENVMAP_BLENDING_MIX";break;case 2:e="ENVMAP_BLENDING_ADD";break}return e}function f0(t){let e=t.envMapCubeUVHeight;if(e===null)return null;let n=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function p0(t,e,n,i){let s=t.getContext(),{defines:r,vertexShader:o,fragmentShader:a}=n,c=c0(n),l=h0(n),h=u0(n),u=d0(n),d=f0(n),f=e0(n),_=n0(r),x=s.createProgram(),p,m,v=n.glslVersion?"#version "+n.glslVersion+`
`:"";if(n.isRawShaderMaterial){if(p=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_].filter(cr).join(`
`),p.length>0)p+=`
`;if(m=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_].filter(cr).join(`
`),m.length>0)m+=`
`}else p=[Rc(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+c:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(cr).join(`
`),m=[Rc(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+l:"",n.envMap?"#define "+h:"",n.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+c:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==0?"#define TONE_MAPPING":"",n.toneMapping!==0?Qt.tonemapping_pars_fragment:"",n.toneMapping!==0?Qm("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,Km("linearToOutputTexel",n.outputColorSpace),t0(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(cr).join(`
`);if(o=Ao(o),o=Tc(o,n),o=wc(o,n),a=Ao(a),a=Tc(a,n),a=wc(a,n),o=Ac(o),a=Ac(a),n.isRawShaderMaterial!==!0)v=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",n.glslVersion==="300 es"?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion==="300 es"?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m;let y=v+p+o,w=v+m+a,R=Sc(s,s.VERTEX_SHADER,y),E=Sc(s,s.FRAGMENT_SHADER,w);if(s.attachShader(x,R),s.attachShader(x,E),n.index0AttributeName!==void 0)s.bindAttribLocation(x,0,n.index0AttributeName);else if(n.morphTargets===!0)s.bindAttribLocation(x,0,"position");s.linkProgram(x);function T(C){if(t.debug.checkShaderErrors){let G=s.getProgramInfoLog(x).trim(),z=s.getShaderInfoLog(R).trim(),H=s.getShaderInfoLog(E).trim(),q=!0,V=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(q=!1,typeof t.debug.onShaderError==="function")t.debug.onShaderError(s,x,R,E);else{let Z=Ec(s,R,"vertex"),B=Ec(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+G+`
`+Z+`
`+B)}else if(G!=="")console.warn("THREE.WebGLProgram: Program Info Log:",G);else if(z===""||H==="")V=!1;if(V)C.diagnostics={runnable:q,programLog:G,vertexShader:{log:z,prefix:p},fragmentShader:{log:H,prefix:m}}}s.deleteShader(R),s.deleteShader(E),L=new hr(s,x),b=i0(s,x)}let L;this.getUniforms=function(){if(L===void 0)T(this);return L};let b;this.getAttributes=function(){if(b===void 0)T(this);return b};let S=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(S===!1)S=s.getProgramParameter(x,Zm);return S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=$m++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=R,this.fragmentShader=E,this}var m0=0;class oh{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let{vertexShader:e,fragmentShader:n}=t,i=this._getShaderStage(e),s=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);if(r.has(i)===!1)r.add(i),i.usedTimes++;if(r.has(s)===!1)r.add(s),s.usedTimes++;return this}remove(t){let e=this.materialCache.get(t);for(let n of e)if(n.usedTimes--,n.usedTimes===0)this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);if(n===void 0)n=new Set,e.set(t,n);return n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);if(n===void 0)n=new lh(t),e.set(t,n);return n}}class lh{constructor(t){this.id=m0++,this.code=t,this.usedTimes=0}}function g0(t,e,n,i,s,r,o){let a=new la,c=new oh,l=new Set,h=[],{logarithmicDepthBuffer:u,vertexTextures:d,precision:f}=s,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){if(l.add(b),b===0)return"uv";return`uv${b}`}function p(b,S,C,G,z){let H=G.fog,q=z.geometry,V=b.isMeshStandardMaterial?G.environment:null,Z=(b.isMeshStandardMaterial?n:e).get(b.envMap||V),B=!!Z&&Z.mapping===306?Z.image.height:null,rt=_[b.type];if(b.precision!==null){if(f=s.getMaxPrecision(b.precision),f!==b.precision)console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead.")}let et=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,pt=et!==void 0?et.length:0,bt=0;if(q.morphAttributes.position!==void 0)bt=1;if(q.morphAttributes.normal!==void 0)bt=2;if(q.morphAttributes.color!==void 0)bt=3;let j,W,Mt,mt;if(rt){let Ct=ni[rt];j=Ct.vertexShader,W=Ct.fragmentShader}else j=b.vertexShader,W=b.fragmentShader,c.update(b),Mt=c.getVertexShaderID(b),mt=c.getFragmentShaderID(b);let at=t.getRenderTarget(),_t=t.state.buffers.depth.getReversed(),Zt=z.isInstancedMesh===!0,kt=z.isBatchedMesh===!0,Ft=!!b.map,Gt=!!b.matcap,k=!!Z,re=!!b.aoMap,Kt=!!b.lightMap,oe=!!b.bumpMap,At=!!b.normalMap,Ue=!!b.displacementMap,Nt=!!b.emissiveMap,$t=!!b.metalnessMap,I=!!b.roughnessMap,M=b.anisotropy>0,X=b.clearcoat>0,ot=b.dispersion>0,ht=b.iridescence>0,Q=b.sheen>0,Pt=b.transmission>0,gt=M&&!!b.anisotropyMap,Tt=X&&!!b.clearcoatMap,qt=X&&!!b.clearcoatNormalMap,ft=X&&!!b.clearcoatRoughnessMap,wt=ht&&!!b.iridescenceMap,ae=ht&&!!b.iridescenceThicknessMap,Bt=Q&&!!b.sheenColorMap,vt=Q&&!!b.sheenRoughnessMap,Yt=!!b.specularMap,Ht=!!b.specularColorMap,Re=!!b.specularIntensityMap,O=Pt&&!!b.transmissionMap,ut=Pt&&!!b.thicknessMap,nt=!!b.gradientMap,it=!!b.alphaMap,St=b.alphaTest>0,xt=!!b.alphaHash,jt=!!b.extensions,Ne=0;if(b.toneMapped){if(at===null||at.isXRRenderTarget===!0)Ne=t.toneMapping}let Jt={shaderID:rt,shaderType:b.type,shaderName:b.name,vertexShader:j,fragmentShader:W,defines:b.defines,customVertexShaderID:Mt,customFragmentShaderID:mt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:kt,batchingColor:kt&&z._colorsTexture!==null,instancing:Zt,instancingColor:Zt&&z.instanceColor!==null,instancingMorph:Zt&&z.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:at===null?t.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:"srgb-linear",alphaToCoverage:!!b.alphaToCoverage,map:Ft,matcap:Gt,envMap:k,envMapMode:k&&Z.mapping,envMapCubeUVHeight:B,aoMap:re,lightMap:Kt,bumpMap:oe,normalMap:At,displacementMap:d&&Ue,emissiveMap:Nt,normalMapObjectSpace:At&&b.normalMapType===1,normalMapTangentSpace:At&&b.normalMapType===0,metalnessMap:$t,roughnessMap:I,anisotropy:M,anisotropyMap:gt,clearcoat:X,clearcoatMap:Tt,clearcoatNormalMap:qt,clearcoatRoughnessMap:ft,dispersion:ot,iridescence:ht,iridescenceMap:wt,iridescenceThicknessMap:ae,sheen:Q,sheenColorMap:Bt,sheenRoughnessMap:vt,specularMap:Yt,specularColorMap:Ht,specularIntensityMap:Re,transmission:Pt,transmissionMap:O,thicknessMap:ut,gradientMap:nt,opaque:b.transparent===!1&&b.blending===1&&b.alphaToCoverage===!1,alphaMap:it,alphaTest:St,alphaHash:xt,combine:b.combine,mapUv:Ft&&x(b.map.channel),aoMapUv:re&&x(b.aoMap.channel),lightMapUv:Kt&&x(b.lightMap.channel),bumpMapUv:oe&&x(b.bumpMap.channel),normalMapUv:At&&x(b.normalMap.channel),displacementMapUv:Ue&&x(b.displacementMap.channel),emissiveMapUv:Nt&&x(b.emissiveMap.channel),metalnessMapUv:$t&&x(b.metalnessMap.channel),roughnessMapUv:I&&x(b.roughnessMap.channel),anisotropyMapUv:gt&&x(b.anisotropyMap.channel),clearcoatMapUv:Tt&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:qt&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ft&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:wt&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:ae&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:Bt&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:vt&&x(b.sheenRoughnessMap.channel),specularMapUv:Yt&&x(b.specularMap.channel),specularColorMapUv:Ht&&x(b.specularColorMap.channel),specularIntensityMapUv:Re&&x(b.specularIntensityMap.channel),transmissionMapUv:O&&x(b.transmissionMap.channel),thicknessMapUv:ut&&x(b.thicknessMap.channel),alphaMapUv:it&&x(b.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(At||M),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!q.attributes.uv&&(Ft||it),fog:!!H,useFog:b.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:_t,skinning:z.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:pt,morphTextureStride:bt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:t.shadowMap.enabled&&C.length>0,shadowMapType:t.shadowMap.type,toneMapping:Ne,decodeVideoTexture:Ft&&b.map.isVideoTexture===!0&&me.getTransfer(b.map.colorSpace)==="srgb",decodeVideoTextureEmissive:Nt&&b.emissiveMap.isVideoTexture===!0&&me.getTransfer(b.emissiveMap.colorSpace)==="srgb",premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===2,flipSided:b.side===1,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:jt&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(jt&&b.extensions.multiDraw===!0||kt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Jt.vertexUv1s=l.has(1),Jt.vertexUv2s=l.has(2),Jt.vertexUv3s=l.has(3),l.clear(),Jt}function m(b){let S=[];if(b.shaderID)S.push(b.shaderID);else S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID);if(b.defines!==void 0)for(let C in b.defines)S.push(C),S.push(b.defines[C]);if(b.isRawShaderMaterial===!1)v(S,b),y(S,b),S.push(t.outputColorSpace);return S.push(b.customProgramCacheKey),S.join()}function v(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapCubeUVHeight),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.morphAttributeCount),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function y(b,S){if(a.disableAll(),S.supportsVertexTextures)a.enable(0);if(S.instancing)a.enable(1);if(S.instancingColor)a.enable(2);if(S.instancingMorph)a.enable(3);if(S.matcap)a.enable(4);if(S.envMap)a.enable(5);if(S.normalMapObjectSpace)a.enable(6);if(S.normalMapTangentSpace)a.enable(7);if(S.clearcoat)a.enable(8);if(S.iridescence)a.enable(9);if(S.alphaTest)a.enable(10);if(S.vertexColors)a.enable(11);if(S.vertexAlphas)a.enable(12);if(S.vertexUv1s)a.enable(13);if(S.vertexUv2s)a.enable(14);if(S.vertexUv3s)a.enable(15);if(S.vertexTangents)a.enable(16);if(S.anisotropy)a.enable(17);if(S.alphaHash)a.enable(18);if(S.batching)a.enable(19);if(S.dispersion)a.enable(20);if(S.batchingColor)a.enable(21);if(b.push(a.mask),a.disableAll(),S.fog)a.enable(0);if(S.useFog)a.enable(1);if(S.flatShading)a.enable(2);if(S.logarithmicDepthBuffer)a.enable(3);if(S.reverseDepthBuffer)a.enable(4);if(S.skinning)a.enable(5);if(S.morphTargets)a.enable(6);if(S.morphNormals)a.enable(7);if(S.morphColors)a.enable(8);if(S.premultipliedAlpha)a.enable(9);if(S.shadowMapEnabled)a.enable(10);if(S.doubleSided)a.enable(11);if(S.flipSided)a.enable(12);if(S.useDepthPacking)a.enable(13);if(S.dithering)a.enable(14);if(S.transmission)a.enable(15);if(S.sheen)a.enable(16);if(S.opaque)a.enable(17);if(S.pointsUvs)a.enable(18);if(S.decodeVideoTexture)a.enable(19);if(S.decodeVideoTextureEmissive)a.enable(20);if(S.alphaToCoverage)a.enable(21);b.push(a.mask)}function w(b){let S=_[b.type],C;if(S){let G=ni[S];C=rd.clone(G.uniforms)}else C=b.uniforms;return C}function R(b,S){let C;for(let G=0,z=h.length;G<z;G++){let H=h[G];if(H.cacheKey===S){C=H,++C.usedTimes;break}}if(C===void 0)C=new p0(t,S,b,r),h.push(C);return C}function E(b){if(--b.usedTimes===0){let S=h.indexOf(b);h[S]=h[h.length-1],h.pop(),b.destroy()}}function T(b){c.remove(b)}function L(){c.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:w,acquireProgram:R,releaseProgram:E,releaseShaderCache:T,programs:h,dispose:L}}function _0(){let t=new WeakMap;function e(o){return t.has(o)}function n(o){let a=t.get(o);if(a===void 0)a={},t.set(o,a);return a}function i(o){t.delete(o)}function s(o,a,c){t.get(o)[a]=c}function r(){t=new WeakMap}return{has:e,get:n,remove:i,update:s,dispose:r}}function x0(t,e){if(t.groupOrder!==e.groupOrder)return t.groupOrder-e.groupOrder;else if(t.renderOrder!==e.renderOrder)return t.renderOrder-e.renderOrder;else if(t.material.id!==e.material.id)return t.material.id-e.material.id;else if(t.z!==e.z)return t.z-e.z;else return t.id-e.id}function Cc(t,e){if(t.groupOrder!==e.groupOrder)return t.groupOrder-e.groupOrder;else if(t.renderOrder!==e.renderOrder)return t.renderOrder-e.renderOrder;else if(t.z!==e.z)return e.z-t.z;else return t.id-e.id}function Ic(){let t=[],e=0,n=[],i=[],s=[];function r(){e=0,n.length=0,i.length=0,s.length=0}function o(u,d,f,_,x,p){let m=t[e];if(m===void 0)m={id:u.id,object:u,geometry:d,material:f,groupOrder:_,renderOrder:u.renderOrder,z:x,group:p},t[e]=m;else m.id=u.id,m.object=u,m.geometry=d,m.material=f,m.groupOrder=_,m.renderOrder=u.renderOrder,m.z=x,m.group=p;return e++,m}function a(u,d,f,_,x,p){let m=o(u,d,f,_,x,p);if(f.transmission>0)i.push(m);else if(f.transparent===!0)s.push(m);else n.push(m)}function c(u,d,f,_,x,p){let m=o(u,d,f,_,x,p);if(f.transmission>0)i.unshift(m);else if(f.transparent===!0)s.unshift(m);else n.unshift(m)}function l(u,d){if(n.length>1)n.sort(u||x0);if(i.length>1)i.sort(d||Cc);if(s.length>1)s.sort(d||Cc)}function h(){for(let u=e,d=t.length;u<d;u++){let f=t[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function y0(){let t=new WeakMap;function e(i,s){let r=t.get(i),o;if(r===void 0)o=new Ic,t.set(i,[o]);else if(s>=r.length)o=new Ic,r.push(o);else o=r[s];return o}function n(){t=new WeakMap}return{get:e,dispose:n}}function v0(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={direction:new F,color:new he};break;case"SpotLight":n={position:new F,direction:new F,color:new he,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new F,color:new he,distance:0,decay:0};break;case"HemisphereLight":n={direction:new F,skyColor:new he,groundColor:new he};break;case"RectAreaLight":n={color:new he,position:new F,halfWidth:new F,halfHeight:new F};break}return t[e.id]=n,n}}}function b0(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie,shadowCameraNear:1,shadowCameraFar:1000};break}return t[e.id]=n,n}}}var S0=0;function M0(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function E0(t){let e=new v0,n=b0(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new F);let s=new F,r=new ne,o=new ne;function a(l){let h=0,u=0,d=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let f=0,_=0,x=0,p=0,m=0,v=0,y=0,w=0,R=0,E=0,T=0;l.sort(M0);for(let b=0,S=l.length;b<S;b++){let C=l[b],{color:G,intensity:z,distance:H}=C,q=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=G.r*z,u+=G.g*z,d+=G.b*z;else if(C.isLightProbe){for(let V=0;V<9;V++)i.probe[V].addScaledVector(C.sh.coefficients[V],z);T++}else if(C.isDirectionalLight){let V=e.get(C);if(V.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let Z=C.shadow,B=n.get(C);B.shadowIntensity=Z.intensity,B.shadowBias=Z.bias,B.shadowNormalBias=Z.normalBias,B.shadowRadius=Z.radius,B.shadowMapSize=Z.mapSize,i.directionalShadow[f]=B,i.directionalShadowMap[f]=q,i.directionalShadowMatrix[f]=C.shadow.matrix,v++}i.directional[f]=V,f++}else if(C.isSpotLight){let V=e.get(C);V.position.setFromMatrixPosition(C.matrixWorld),V.color.copy(G).multiplyScalar(z),V.distance=H,V.coneCos=Math.cos(C.angle),V.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),V.decay=C.decay,i.spot[x]=V;let Z=C.shadow;if(C.map){if(i.spotLightMap[R]=C.map,R++,Z.updateMatrices(C),C.castShadow)E++}if(i.spotLightMatrix[x]=Z.matrix,C.castShadow){let B=n.get(C);B.shadowIntensity=Z.intensity,B.shadowBias=Z.bias,B.shadowNormalBias=Z.normalBias,B.shadowRadius=Z.radius,B.shadowMapSize=Z.mapSize,i.spotShadow[x]=B,i.spotShadowMap[x]=q,w++}x++}else if(C.isRectAreaLight){let V=e.get(C);V.color.copy(G).multiplyScalar(z),V.halfWidth.set(C.width*0.5,0,0),V.halfHeight.set(0,C.height*0.5,0),i.rectArea[p]=V,p++}else if(C.isPointLight){let V=e.get(C);if(V.color.copy(C.color).multiplyScalar(C.intensity),V.distance=C.distance,V.decay=C.decay,C.castShadow){let Z=C.shadow,B=n.get(C);B.shadowIntensity=Z.intensity,B.shadowBias=Z.bias,B.shadowNormalBias=Z.normalBias,B.shadowRadius=Z.radius,B.shadowMapSize=Z.mapSize,B.shadowCameraNear=Z.camera.near,B.shadowCameraFar=Z.camera.far,i.pointShadow[_]=B,i.pointShadowMap[_]=q,i.pointShadowMatrix[_]=C.shadow.matrix,y++}i.point[_]=V,_++}else if(C.isHemisphereLight){let V=e.get(C);V.skyColor.copy(C.color).multiplyScalar(z),V.groundColor.copy(C.groundColor).multiplyScalar(z),i.hemi[m]=V,m++}}if(p>0)if(t.has("OES_texture_float_linear")===!0)i.rectAreaLTC1=yt.LTC_FLOAT_1,i.rectAreaLTC2=yt.LTC_FLOAT_2;else i.rectAreaLTC1=yt.LTC_HALF_1,i.rectAreaLTC2=yt.LTC_HALF_2;i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let L=i.hash;if(L.directionalLength!==f||L.pointLength!==_||L.spotLength!==x||L.rectAreaLength!==p||L.hemiLength!==m||L.numDirectionalShadows!==v||L.numPointShadows!==y||L.numSpotShadows!==w||L.numSpotMaps!==R||L.numLightProbes!==T)i.directional.length=f,i.spot.length=x,i.rectArea.length=p,i.point.length=_,i.hemi.length=m,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=w,i.spotShadowMap.length=w,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=w+R-E,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=T,L.directionalLength=f,L.pointLength=_,L.spotLength=x,L.rectAreaLength=p,L.hemiLength=m,L.numDirectionalShadows=v,L.numPointShadows=y,L.numSpotShadows=w,L.numSpotMaps=R,L.numLightProbes=T,i.version=S0++}function c(l,h){let u=0,d=0,f=0,_=0,x=0,p=h.matrixWorldInverse;for(let m=0,v=l.length;m<v;m++){let y=l[m];if(y.isDirectionalLight){let w=i.directional[u];w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),u++}else if(y.isSpotLight){let w=i.spot[f];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(p),w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),f++}else if(y.isRectAreaLight){let w=i.rectArea[_];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(p),o.identity(),r.copy(y.matrixWorld),r.premultiply(p),o.extractRotation(r),w.halfWidth.set(y.width*0.5,0,0),w.halfHeight.set(0,y.height*0.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),_++}else if(y.isPointLight){let w=i.point[d];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(p),d++}else if(y.isHemisphereLight){let w=i.hemi[x];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(p),x++}}}return{setup:a,setupView:c,state:i}}function Pc(t){let e=new E0(t),n=[],i=[];function s(h){l.camera=h,n.length=0,i.length=0}function r(h){n.push(h)}function o(h){i.push(h)}function a(){e.setup(n)}function c(h){e.setupView(n,h)}let l={lightsArray:n,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function T0(t){let e=new WeakMap;function n(s,r=0){let o=e.get(s),a;if(o===void 0)a=new Pc(t),e.set(s,[a]);else if(r>=o.length)a=new Pc(t),o.push(a);else a=o[r];return a}function i(){e=new WeakMap}return{get:n,dispose:i}}class ch extends as{static get type(){return"MeshDepthMaterial"}constructor(t){super();this.isMeshDepthMaterial=!0,this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class hh extends as{static get type(){return"MeshDistanceMaterial"}constructor(t){super();this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}var w0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,A0=`uniform sampler2D shadow_pass;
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
}`;function R0(t,e,n){let i=new ca,s=new ie,r=new ie,o=new Me,a=new ch({depthPacking:3201}),c=new hh,l={},h=n.maxTextureSize,u={[0]:1,[1]:0,[2]:2},d=new Un({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ie},radius:{value:4}},vertexShader:w0,fragmentShader:A0}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let _=new hn;_.setAttribute("position",new sn(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let x=new Pe(_,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let m=this.type;this.render=function(E,T,L){if(p.enabled===!1)return;if(p.autoUpdate===!1&&p.needsUpdate===!1)return;if(E.length===0)return;let b=t.getRenderTarget(),S=t.getActiveCubeFace(),C=t.getActiveMipmapLevel(),G=t.state;G.setBlending(0),G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let z=m!==3&&this.type===3,H=m===3&&this.type!==3;for(let q=0,V=E.length;q<V;q++){let Z=E[q],B=Z.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let rt=B.getFrameExtents();if(s.multiply(rt),r.copy(B.mapSize),s.x>h||s.y>h){if(s.x>h)r.x=Math.floor(h/rt.x),s.x=r.x*rt.x,B.mapSize.x=r.x;if(s.y>h)r.y=Math.floor(h/rt.y),s.y=r.y*rt.y,B.mapSize.y=r.y}if(B.map===null||z===!0||H===!0){let pt=this.type!==3?{minFilter:1003,magFilter:1003}:{};if(B.map!==null)B.map.dispose();B.map=new ii(s.x,s.y,pt),B.map.texture.name=Z.name+".shadowMap",B.camera.updateProjectionMatrix()}t.setRenderTarget(B.map),t.clear();let et=B.getViewportCount();for(let pt=0;pt<et;pt++){let bt=B.getViewport(pt);o.set(r.x*bt.x,r.y*bt.y,r.x*bt.z,r.y*bt.w),G.viewport(o),B.updateMatrices(Z,pt),i=B.getFrustum(),w(T,L,B.camera,Z,this.type)}if(B.isPointLightShadow!==!0&&this.type===3)v(B,L);B.needsUpdate=!1}m=this.type,p.needsUpdate=!1,t.setRenderTarget(b,S,C)};function v(E,T){let L=e.update(x);if(d.defines.VSM_SAMPLES!==E.blurSamples)d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0;if(E.mapPass===null)E.mapPass=new ii(s.x,s.y);d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,t.setRenderTarget(E.mapPass),t.clear(),t.renderBufferDirect(T,null,L,d,x,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,t.setRenderTarget(E.map),t.clear(),t.renderBufferDirect(T,null,L,f,x,null)}function y(E,T,L,b){let S=null,C=L.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(C!==void 0)S=C;else if(S=L.isPointLight===!0?c:a,t.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let G=S.uuid,z=T.uuid,H=l[G];if(H===void 0)H={},l[G]=H;let q=H[z];if(q===void 0)q=S.clone(),H[z]=q,T.addEventListener("dispose",R);S=q}if(S.visible=T.visible,S.wireframe=T.wireframe,b===3)S.side=T.shadowSide!==null?T.shadowSide:T.side;else S.side=T.shadowSide!==null?T.shadowSide:u[T.side];if(S.alphaMap=T.alphaMap,S.alphaTest=T.alphaTest,S.map=T.map,S.clipShadows=T.clipShadows,S.clippingPlanes=T.clippingPlanes,S.clipIntersection=T.clipIntersection,S.displacementMap=T.displacementMap,S.displacementScale=T.displacementScale,S.displacementBias=T.displacementBias,S.wireframeLinewidth=T.wireframeLinewidth,S.linewidth=T.linewidth,L.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let G=t.properties.get(S);G.light=L}return S}function w(E,T,L,b,S){if(E.visible===!1)return;if(E.layers.test(T.layers)&&(E.isMesh||E.isLine||E.isPoints)){if((E.castShadow||E.receiveShadow&&S===3)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,E.matrixWorld);let z=e.update(E),H=E.material;if(Array.isArray(H)){let q=z.groups;for(let V=0,Z=q.length;V<Z;V++){let B=q[V],rt=H[B.materialIndex];if(rt&&rt.visible){let et=y(E,rt,b,S);E.onBeforeShadow(t,E,T,L,z,et,B),t.renderBufferDirect(L,null,z,et,E,B),E.onAfterShadow(t,E,T,L,z,et,B)}}}else if(H.visible){let q=y(E,H,b,S);E.onBeforeShadow(t,E,T,L,z,q,null),t.renderBufferDirect(L,null,z,q,E,null),E.onAfterShadow(t,E,T,L,z,q,null)}}}let G=E.children;for(let z=0,H=G.length;z<H;z++)w(G[z],T,L,b,S)}function R(E){E.target.removeEventListener("dispose",R);for(let L in l){let b=l[L],S=E.target.uuid;if(S in b)b[S].dispose(),delete b[S]}}}var C0={[0]:1,[2]:6,[4]:7,[3]:5,[1]:0,[6]:2,[7]:4,[5]:3};function I0(t,e){function n(){let O=!1,ut=new Me,nt=null,it=new Me(0,0,0,0);return{setMask:function(St){if(nt!==St&&!O)t.colorMask(St,St,St,St),nt=St},setLocked:function(St){O=St},setClear:function(St,xt,jt,Ne,Jt){if(Jt===!0)St*=Ne,xt*=Ne,jt*=Ne;if(ut.set(St,xt,jt,Ne),it.equals(ut)===!1)t.clearColor(St,xt,jt,Ne),it.copy(ut)},reset:function(){O=!1,nt=null,it.set(-1,0,0,0)}}}function i(){let O=!1,ut=!1,nt=null,it=null,St=null;return{setReversed:function(xt){if(ut!==xt){let jt=e.get("EXT_clip_control");if(ut)jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.ZERO_TO_ONE_EXT);else jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.NEGATIVE_ONE_TO_ONE_EXT);let Ne=St;St=null,this.setClear(Ne)}ut=xt},getReversed:function(){return ut},setTest:function(xt){if(xt)at(t.DEPTH_TEST);else _t(t.DEPTH_TEST)},setMask:function(xt){if(nt!==xt&&!O)t.depthMask(xt),nt=xt},setFunc:function(xt){if(ut)xt=C0[xt];if(it!==xt){switch(xt){case 0:t.depthFunc(t.NEVER);break;case 1:t.depthFunc(t.ALWAYS);break;case 2:t.depthFunc(t.LESS);break;case 3:t.depthFunc(t.LEQUAL);break;case 4:t.depthFunc(t.EQUAL);break;case 5:t.depthFunc(t.GEQUAL);break;case 6:t.depthFunc(t.GREATER);break;case 7:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}it=xt}},setLocked:function(xt){O=xt},setClear:function(xt){if(St!==xt){if(ut)xt=1-xt;t.clearDepth(xt),St=xt}},reset:function(){O=!1,nt=null,it=null,St=null,ut=!1}}}function s(){let O=!1,ut=null,nt=null,it=null,St=null,xt=null,jt=null,Ne=null,Jt=null;return{setTest:function(Ct){if(!O)if(Ct)at(t.STENCIL_TEST);else _t(t.STENCIL_TEST)},setMask:function(Ct){if(ut!==Ct&&!O)t.stencilMask(Ct),ut=Ct},setFunc:function(Ct,ze,un){if(nt!==Ct||it!==ze||St!==un)t.stencilFunc(Ct,ze,un),nt=Ct,it=ze,St=un},setOp:function(Ct,ze,un){if(xt!==Ct||jt!==ze||Ne!==un)t.stencilOp(Ct,ze,un),xt=Ct,jt=ze,Ne=un},setLocked:function(Ct){O=Ct},setClear:function(Ct){if(Jt!==Ct)t.clearStencil(Ct),Jt=Ct},reset:function(){O=!1,ut=null,nt=null,it=null,St=null,xt=null,jt=null,Ne=null,Jt=null}}}let r=new n,o=new i,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,f=[],_=null,x=!1,p=null,m=null,v=null,y=null,w=null,R=null,E=null,T=new he(0,0,0),L=0,b=!1,S=null,C=null,G=null,z=null,H=null,q=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,Z=0,B=t.getParameter(t.VERSION);if(B.indexOf("WebGL")!==-1)Z=parseFloat(/^WebGL (\d)/.exec(B)[1]),V=Z>=1;else if(B.indexOf("OpenGL ES")!==-1)Z=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),V=Z>=2;let rt=null,et={},pt=t.getParameter(t.SCISSOR_BOX),bt=t.getParameter(t.VIEWPORT),j=new Me().fromArray(pt),W=new Me().fromArray(bt);function Mt(O,ut,nt,it){let St=new Uint8Array(4),xt=t.createTexture();t.bindTexture(O,xt),t.texParameteri(O,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(O,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let jt=0;jt<nt;jt++)if(O===t.TEXTURE_3D||O===t.TEXTURE_2D_ARRAY)t.texImage3D(ut,0,t.RGBA,1,1,it,0,t.RGBA,t.UNSIGNED_BYTE,St);else t.texImage2D(ut+jt,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,St);return xt}let mt={};mt[t.TEXTURE_2D]=Mt(t.TEXTURE_2D,t.TEXTURE_2D,1),mt[t.TEXTURE_CUBE_MAP]=Mt(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),mt[t.TEXTURE_2D_ARRAY]=Mt(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),mt[t.TEXTURE_3D]=Mt(t.TEXTURE_3D,t.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),at(t.DEPTH_TEST),o.setFunc(3),oe(!1),At(1),at(t.CULL_FACE),re(0);function at(O){if(h[O]!==!0)t.enable(O),h[O]=!0}function _t(O){if(h[O]!==!1)t.disable(O),h[O]=!1}function Zt(O,ut){if(u[O]!==ut){if(t.bindFramebuffer(O,ut),u[O]=ut,O===t.DRAW_FRAMEBUFFER)u[t.FRAMEBUFFER]=ut;if(O===t.FRAMEBUFFER)u[t.DRAW_FRAMEBUFFER]=ut;return!0}return!1}function kt(O,ut){let nt=f,it=!1;if(O){if(nt=d.get(ut),nt===void 0)nt=[],d.set(ut,nt);let St=O.textures;if(nt.length!==St.length||nt[0]!==t.COLOR_ATTACHMENT0){for(let xt=0,jt=St.length;xt<jt;xt++)nt[xt]=t.COLOR_ATTACHMENT0+xt;nt.length=St.length,it=!0}}else if(nt[0]!==t.BACK)nt[0]=t.BACK,it=!0;if(it)t.drawBuffers(nt)}function Ft(O){if(_!==O)return t.useProgram(O),_=O,!0;return!1}let Gt={[100]:t.FUNC_ADD,[101]:t.FUNC_SUBTRACT,[102]:t.FUNC_REVERSE_SUBTRACT};Gt[103]=t.MIN,Gt[104]=t.MAX;let k={[200]:t.ZERO,[201]:t.ONE,[202]:t.SRC_COLOR,[204]:t.SRC_ALPHA,[210]:t.SRC_ALPHA_SATURATE,[208]:t.DST_COLOR,[206]:t.DST_ALPHA,[203]:t.ONE_MINUS_SRC_COLOR,[205]:t.ONE_MINUS_SRC_ALPHA,[209]:t.ONE_MINUS_DST_COLOR,[207]:t.ONE_MINUS_DST_ALPHA,[211]:t.CONSTANT_COLOR,[212]:t.ONE_MINUS_CONSTANT_COLOR,[213]:t.CONSTANT_ALPHA,[214]:t.ONE_MINUS_CONSTANT_ALPHA};function re(O,ut,nt,it,St,xt,jt,Ne,Jt,Ct){if(O===0){if(x===!0)_t(t.BLEND),x=!1;return}if(x===!1)at(t.BLEND),x=!0;if(O!==5){if(O!==p||Ct!==b){if(m!==100||w!==100)t.blendEquation(t.FUNC_ADD),m=100,w=100;if(Ct)switch(O){case 1:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case 2:t.blendFunc(t.ONE,t.ONE);break;case 3:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case 4:t.blendFuncSeparate(t.ZERO,t.SRC_COLOR,t.ZERO,t.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case 1:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case 2:t.blendFunc(t.SRC_ALPHA,t.ONE);break;case 3:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case 4:t.blendFunc(t.ZERO,t.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}v=null,y=null,R=null,E=null,T.set(0,0,0),L=0,p=O,b=Ct}return}if(St=St||ut,xt=xt||nt,jt=jt||it,ut!==m||St!==w)t.blendEquationSeparate(Gt[ut],Gt[St]),m=ut,w=St;if(nt!==v||it!==y||xt!==R||jt!==E)t.blendFuncSeparate(k[nt],k[it],k[xt],k[jt]),v=nt,y=it,R=xt,E=jt;if(Ne.equals(T)===!1||Jt!==L)t.blendColor(Ne.r,Ne.g,Ne.b,Jt),T.copy(Ne),L=Jt;p=O,b=!1}function Kt(O,ut){O.side===2?_t(t.CULL_FACE):at(t.CULL_FACE);let nt=O.side===1;if(ut)nt=!nt;oe(nt),O.blending===1&&O.transparent===!1?re(0):re(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let it=O.stencilWrite;if(a.setTest(it),it)a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass);Nt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?at(t.SAMPLE_ALPHA_TO_COVERAGE):_t(t.SAMPLE_ALPHA_TO_COVERAGE)}function oe(O){if(S!==O){if(O)t.frontFace(t.CW);else t.frontFace(t.CCW);S=O}}function At(O){if(O!==0){if(at(t.CULL_FACE),O!==C)if(O===1)t.cullFace(t.BACK);else if(O===2)t.cullFace(t.FRONT);else t.cullFace(t.FRONT_AND_BACK)}else _t(t.CULL_FACE);C=O}function Ue(O){if(O!==G){if(V)t.lineWidth(O);G=O}}function Nt(O,ut,nt){if(O){if(at(t.POLYGON_OFFSET_FILL),z!==ut||H!==nt)t.polygonOffset(ut,nt),z=ut,H=nt}else _t(t.POLYGON_OFFSET_FILL)}function $t(O){if(O)at(t.SCISSOR_TEST);else _t(t.SCISSOR_TEST)}function I(O){if(O===void 0)O=t.TEXTURE0+q-1;if(rt!==O)t.activeTexture(O),rt=O}function M(O,ut,nt){if(nt===void 0)if(rt===null)nt=t.TEXTURE0+q-1;else nt=rt;let it=et[nt];if(it===void 0)it={type:void 0,texture:void 0},et[nt]=it;if(it.type!==O||it.texture!==ut){if(rt!==nt)t.activeTexture(nt),rt=nt;t.bindTexture(O,ut||mt[O]),it.type=O,it.texture=ut}}function X(){let O=et[rt];if(O!==void 0&&O.type!==void 0)t.bindTexture(O.type,null),O.type=void 0,O.texture=void 0}function ot(){try{t.compressedTexImage2D.apply(t,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ht(){try{t.compressedTexImage3D.apply(t,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Q(){try{t.texSubImage2D.apply(t,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Pt(){try{t.texSubImage3D.apply(t,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function gt(){try{t.compressedTexSubImage2D.apply(t,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Tt(){try{t.compressedTexSubImage3D.apply(t,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function qt(){try{t.texStorage2D.apply(t,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ft(){try{t.texStorage3D.apply(t,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function wt(){try{t.texImage2D.apply(t,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ae(){try{t.texImage3D.apply(t,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Bt(O){if(j.equals(O)===!1)t.scissor(O.x,O.y,O.z,O.w),j.copy(O)}function vt(O){if(W.equals(O)===!1)t.viewport(O.x,O.y,O.z,O.w),W.copy(O)}function Yt(O,ut){let nt=l.get(ut);if(nt===void 0)nt=new WeakMap,l.set(ut,nt);let it=nt.get(O);if(it===void 0)it=t.getUniformBlockIndex(ut,O.name),nt.set(O,it)}function Ht(O,ut){let it=l.get(ut).get(O);if(c.get(ut)!==it)t.uniformBlockBinding(ut,it,O.__bindingPointIndex),c.set(ut,it)}function Re(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),o.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),h={},rt=null,et={},u={},d=new WeakMap,f=[],_=null,x=!1,p=null,m=null,v=null,y=null,w=null,R=null,E=null,T=new he(0,0,0),L=0,b=!1,S=null,C=null,G=null,z=null,H=null,j.set(0,0,t.canvas.width,t.canvas.height),W.set(0,0,t.canvas.width,t.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:at,disable:_t,bindFramebuffer:Zt,drawBuffers:kt,useProgram:Ft,setBlending:re,setMaterial:Kt,setFlipSided:oe,setCullFace:At,setLineWidth:Ue,setPolygonOffset:Nt,setScissorTest:$t,activeTexture:I,bindTexture:M,unbindTexture:X,compressedTexImage2D:ot,compressedTexImage3D:ht,texImage2D:wt,texImage3D:ae,updateUBOMapping:Yt,uniformBlockBinding:Ht,texStorage2D:qt,texStorage3D:ft,texSubImage2D:Q,texSubImage3D:Pt,compressedTexSubImage2D:gt,compressedTexSubImage3D:Tt,scissor:Bt,viewport:vt,reset:Re}}function Lc(t,e,n,i){let s=P0(i);switch(n){case 1021:return t*e;case 1024:return t*e;case 1025:return t*e*2;case 1028:return t*e/s.components*s.byteLength;case 1029:return t*e/s.components*s.byteLength;case 1030:return t*e*2/s.components*s.byteLength;case 1031:return t*e*2/s.components*s.byteLength;case 1022:return t*e*3/s.components*s.byteLength;case 1023:return t*e*4/s.components*s.byteLength;case 1033:return t*e*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(t,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(t,8)*Math.max(e,8)/2;case 36196:case 37492:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case 37496:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case 37808:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case 37809:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(t/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(t/4)*Math.ceil(e/4)*8;case 36285:case 36286:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function P0(t){switch(t){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:return{byteLength:4,components:3}}throw Error(`Unknown texture type ${t}.`)}function L0(t,e,n,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ie,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(I){}function _(I,M){return f?new OffscreenCanvas(I,M):aa("canvas")}function x(I,M,X){let ot=1,ht=$t(I);if(ht.width>X||ht.height>X)ot=X/Math.max(ht.width,ht.height);if(ot<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let Q=Math.floor(ot*ht.width),Pt=Math.floor(ot*ht.height);if(u===void 0)u=_(Q,Pt);let gt=M?_(Q,Pt):u;return gt.width=Q,gt.height=Pt,gt.getContext("2d").drawImage(I,0,0,Q,Pt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ht.width+"x"+ht.height+") to ("+Q+"x"+Pt+")."),gt}else{if("data"in I)console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ht.width+"x"+ht.height+").");return I}return I}function p(I){return I.generateMipmaps}function m(I){t.generateMipmap(I)}function v(I){if(I.isWebGLCubeRenderTarget)return t.TEXTURE_CUBE_MAP;if(I.isWebGL3DRenderTarget)return t.TEXTURE_3D;if(I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture)return t.TEXTURE_2D_ARRAY;return t.TEXTURE_2D}function y(I,M,X,ot,ht=!1){if(I!==null){if(t[I]!==void 0)return t[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Q=M;if(M===t.RED){if(X===t.FLOAT)Q=t.R32F;if(X===t.HALF_FLOAT)Q=t.R16F;if(X===t.UNSIGNED_BYTE)Q=t.R8}if(M===t.RED_INTEGER){if(X===t.UNSIGNED_BYTE)Q=t.R8UI;if(X===t.UNSIGNED_SHORT)Q=t.R16UI;if(X===t.UNSIGNED_INT)Q=t.R32UI;if(X===t.BYTE)Q=t.R8I;if(X===t.SHORT)Q=t.R16I;if(X===t.INT)Q=t.R32I}if(M===t.RG){if(X===t.FLOAT)Q=t.RG32F;if(X===t.HALF_FLOAT)Q=t.RG16F;if(X===t.UNSIGNED_BYTE)Q=t.RG8}if(M===t.RG_INTEGER){if(X===t.UNSIGNED_BYTE)Q=t.RG8UI;if(X===t.UNSIGNED_SHORT)Q=t.RG16UI;if(X===t.UNSIGNED_INT)Q=t.RG32UI;if(X===t.BYTE)Q=t.RG8I;if(X===t.SHORT)Q=t.RG16I;if(X===t.INT)Q=t.RG32I}if(M===t.RGB_INTEGER){if(X===t.UNSIGNED_BYTE)Q=t.RGB8UI;if(X===t.UNSIGNED_SHORT)Q=t.RGB16UI;if(X===t.UNSIGNED_INT)Q=t.RGB32UI;if(X===t.BYTE)Q=t.RGB8I;if(X===t.SHORT)Q=t.RGB16I;if(X===t.INT)Q=t.RGB32I}if(M===t.RGBA_INTEGER){if(X===t.UNSIGNED_BYTE)Q=t.RGBA8UI;if(X===t.UNSIGNED_SHORT)Q=t.RGBA16UI;if(X===t.UNSIGNED_INT)Q=t.RGBA32UI;if(X===t.BYTE)Q=t.RGBA8I;if(X===t.SHORT)Q=t.RGBA16I;if(X===t.INT)Q=t.RGBA32I}if(M===t.RGB){if(X===t.UNSIGNED_INT_5_9_9_9_REV)Q=t.RGB9_E5}if(M===t.RGBA){let Pt=ht?"linear":me.getTransfer(ot);if(X===t.FLOAT)Q=t.RGBA32F;if(X===t.HALF_FLOAT)Q=t.RGBA16F;if(X===t.UNSIGNED_BYTE)Q=Pt==="srgb"?t.SRGB8_ALPHA8:t.RGBA8;if(X===t.UNSIGNED_SHORT_4_4_4_4)Q=t.RGBA4;if(X===t.UNSIGNED_SHORT_5_5_5_1)Q=t.RGB5_A1}if(Q===t.R16F||Q===t.R32F||Q===t.RG16F||Q===t.RG32F||Q===t.RGBA16F||Q===t.RGBA32F)e.get("EXT_color_buffer_float");return Q}function w(I,M){let X;if(I){if(M===null||M===1014||M===1020)X=t.DEPTH24_STENCIL8;else if(M===1015)X=t.DEPTH32F_STENCIL8;else if(M===1012)X=t.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(M===null||M===1014||M===1020)X=t.DEPTH_COMPONENT24;else if(M===1015)X=t.DEPTH_COMPONENT32F;else if(M===1012)X=t.DEPTH_COMPONENT16;return X}function R(I,M){if(p(I)===!0||I.isFramebufferTexture&&I.minFilter!==1003&&I.minFilter!==1006)return Math.log2(Math.max(M.width,M.height))+1;else if(I.mipmaps!==void 0&&I.mipmaps.length>0)return I.mipmaps.length;else if(I.isCompressedTexture&&Array.isArray(I.image))return M.mipmaps.length;else return 1}function E(I){let M=I.target;if(M.removeEventListener("dispose",E),L(M),M.isVideoTexture)h.delete(M)}function T(I){let M=I.target;M.removeEventListener("dispose",T),S(M)}function L(I){let M=i.get(I);if(M.__webglInit===void 0)return;let X=I.source,ot=d.get(X);if(ot){let ht=ot[M.__cacheKey];if(ht.usedTimes--,ht.usedTimes===0)b(I);if(Object.keys(ot).length===0)d.delete(X)}i.remove(I)}function b(I){let M=i.get(I);t.deleteTexture(M.__webglTexture);let X=I.source,ot=d.get(X);delete ot[M.__cacheKey],o.memory.textures--}function S(I){let M=i.get(I);if(I.depthTexture)I.depthTexture.dispose(),i.remove(I.depthTexture);if(I.isWebGLCubeRenderTarget)for(let ot=0;ot<6;ot++){if(Array.isArray(M.__webglFramebuffer[ot]))for(let ht=0;ht<M.__webglFramebuffer[ot].length;ht++)t.deleteFramebuffer(M.__webglFramebuffer[ot][ht]);else t.deleteFramebuffer(M.__webglFramebuffer[ot]);if(M.__webglDepthbuffer)t.deleteRenderbuffer(M.__webglDepthbuffer[ot])}else{if(Array.isArray(M.__webglFramebuffer))for(let ot=0;ot<M.__webglFramebuffer.length;ot++)t.deleteFramebuffer(M.__webglFramebuffer[ot]);else t.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer)t.deleteRenderbuffer(M.__webglDepthbuffer);if(M.__webglMultisampledFramebuffer)t.deleteFramebuffer(M.__webglMultisampledFramebuffer);if(M.__webglColorRenderbuffer){for(let ot=0;ot<M.__webglColorRenderbuffer.length;ot++)if(M.__webglColorRenderbuffer[ot])t.deleteRenderbuffer(M.__webglColorRenderbuffer[ot])}if(M.__webglDepthRenderbuffer)t.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let X=I.textures;for(let ot=0,ht=X.length;ot<ht;ot++){let Q=i.get(X[ot]);if(Q.__webglTexture)t.deleteTexture(Q.__webglTexture),o.memory.textures--;i.remove(X[ot])}i.remove(I)}let C=0;function G(){C=0}function z(){let I=C;if(I>=s.maxTextures)console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures);return C+=1,I}function H(I){let M=[];return M.push(I.wrapS),M.push(I.wrapT),M.push(I.wrapR||0),M.push(I.magFilter),M.push(I.minFilter),M.push(I.anisotropy),M.push(I.internalFormat),M.push(I.format),M.push(I.type),M.push(I.generateMipmaps),M.push(I.premultiplyAlpha),M.push(I.flipY),M.push(I.unpackAlignment),M.push(I.colorSpace),M.join()}function q(I,M){let X=i.get(I);if(I.isVideoTexture)Ue(I);if(I.isRenderTargetTexture===!1&&I.version>0&&X.__version!==I.version){let ot=I.image;if(ot===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{W(X,I,M);return}}n.bindTexture(t.TEXTURE_2D,X.__webglTexture,t.TEXTURE0+M)}function V(I,M){let X=i.get(I);if(I.version>0&&X.__version!==I.version){W(X,I,M);return}n.bindTexture(t.TEXTURE_2D_ARRAY,X.__webglTexture,t.TEXTURE0+M)}function Z(I,M){let X=i.get(I);if(I.version>0&&X.__version!==I.version){W(X,I,M);return}n.bindTexture(t.TEXTURE_3D,X.__webglTexture,t.TEXTURE0+M)}function B(I,M){let X=i.get(I);if(I.version>0&&X.__version!==I.version){Mt(X,I,M);return}n.bindTexture(t.TEXTURE_CUBE_MAP,X.__webglTexture,t.TEXTURE0+M)}let rt={[1000]:t.REPEAT,[1001]:t.CLAMP_TO_EDGE,[1002]:t.MIRRORED_REPEAT},et={[1003]:t.NEAREST,[1004]:t.NEAREST_MIPMAP_NEAREST,[1005]:t.NEAREST_MIPMAP_LINEAR,[1006]:t.LINEAR,[1007]:t.LINEAR_MIPMAP_NEAREST,[1008]:t.LINEAR_MIPMAP_LINEAR},pt={[512]:t.NEVER,[519]:t.ALWAYS,[513]:t.LESS,[515]:t.LEQUAL,[514]:t.EQUAL,[518]:t.GEQUAL,[516]:t.GREATER,[517]:t.NOTEQUAL};function bt(I,M){if(M.type===1015&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===1006||M.magFilter===1007||M.magFilter===1005||M.magFilter===1008||M.minFilter===1006||M.minFilter===1007||M.minFilter===1005||M.minFilter===1008))console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(t.texParameteri(I,t.TEXTURE_WRAP_S,rt[M.wrapS]),t.texParameteri(I,t.TEXTURE_WRAP_T,rt[M.wrapT]),I===t.TEXTURE_3D||I===t.TEXTURE_2D_ARRAY)t.texParameteri(I,t.TEXTURE_WRAP_R,rt[M.wrapR]);if(t.texParameteri(I,t.TEXTURE_MAG_FILTER,et[M.magFilter]),t.texParameteri(I,t.TEXTURE_MIN_FILTER,et[M.minFilter]),M.compareFunction)t.texParameteri(I,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(I,t.TEXTURE_COMPARE_FUNC,pt[M.compareFunction]);if(e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===1003)return;if(M.minFilter!==1005&&M.minFilter!==1008)return;if(M.type===1015&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let X=e.get("EXT_texture_filter_anisotropic");t.texParameterf(I,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function j(I,M){let X=!1;if(I.__webglInit===void 0)I.__webglInit=!0,M.addEventListener("dispose",E);let ot=M.source,ht=d.get(ot);if(ht===void 0)ht={},d.set(ot,ht);let Q=H(M);if(Q!==I.__cacheKey){if(ht[Q]===void 0)ht[Q]={texture:t.createTexture(),usedTimes:0},o.memory.textures++,X=!0;ht[Q].usedTimes++;let Pt=ht[I.__cacheKey];if(Pt!==void 0){if(ht[I.__cacheKey].usedTimes--,Pt.usedTimes===0)b(M)}I.__cacheKey=Q,I.__webglTexture=ht[Q].texture}return X}function W(I,M,X){let ot=t.TEXTURE_2D;if(M.isDataArrayTexture||M.isCompressedArrayTexture)ot=t.TEXTURE_2D_ARRAY;if(M.isData3DTexture)ot=t.TEXTURE_3D;let ht=j(I,M),Q=M.source;n.bindTexture(ot,I.__webglTexture,t.TEXTURE0+X);let Pt=i.get(Q);if(Q.version!==Pt.__version||ht===!0){n.activeTexture(t.TEXTURE0+X);let gt=me.getPrimaries(me.workingColorSpace),Tt=M.colorSpace===""?null:me.getPrimaries(M.colorSpace),qt=M.colorSpace===""||gt===Tt?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt);let ft=x(M.image,!1,s.maxTextureSize);ft=Nt(M,ft);let wt=r.convert(M.format,M.colorSpace),ae=r.convert(M.type),Bt=y(M.internalFormat,wt,ae,M.colorSpace,M.isVideoTexture);bt(ot,M);let vt,Yt=M.mipmaps,Ht=M.isVideoTexture!==!0,Re=Pt.__version===void 0||ht===!0,O=Q.dataReady,ut=R(M,ft);if(M.isDepthTexture){if(Bt=w(M.format===1027,M.type),Re)if(Ht)n.texStorage2D(t.TEXTURE_2D,1,Bt,ft.width,ft.height);else n.texImage2D(t.TEXTURE_2D,0,Bt,ft.width,ft.height,0,wt,ae,null)}else if(M.isDataTexture)if(Yt.length>0){if(Ht&&Re)n.texStorage2D(t.TEXTURE_2D,ut,Bt,Yt[0].width,Yt[0].height);for(let nt=0,it=Yt.length;nt<it;nt++)if(vt=Yt[nt],Ht){if(O)n.texSubImage2D(t.TEXTURE_2D,nt,0,0,vt.width,vt.height,wt,ae,vt.data)}else n.texImage2D(t.TEXTURE_2D,nt,Bt,vt.width,vt.height,0,wt,ae,vt.data);M.generateMipmaps=!1}else if(Ht){if(Re)n.texStorage2D(t.TEXTURE_2D,ut,Bt,ft.width,ft.height);if(O)n.texSubImage2D(t.TEXTURE_2D,0,0,0,ft.width,ft.height,wt,ae,ft.data)}else n.texImage2D(t.TEXTURE_2D,0,Bt,ft.width,ft.height,0,wt,ae,ft.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){if(Ht&&Re)n.texStorage3D(t.TEXTURE_2D_ARRAY,ut,Bt,Yt[0].width,Yt[0].height,ft.depth);for(let nt=0,it=Yt.length;nt<it;nt++)if(vt=Yt[nt],M.format!==1023)if(wt!==null)if(Ht){if(O)if(M.layerUpdates.size>0){let St=Lc(vt.width,vt.height,M.format,M.type);for(let xt of M.layerUpdates){let jt=vt.data.subarray(xt*St/vt.data.BYTES_PER_ELEMENT,(xt+1)*St/vt.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,nt,0,0,xt,vt.width,vt.height,1,wt,jt)}M.clearLayerUpdates()}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,nt,0,0,0,vt.width,vt.height,ft.depth,wt,vt.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,nt,Bt,vt.width,vt.height,ft.depth,0,vt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(Ht){if(O)n.texSubImage3D(t.TEXTURE_2D_ARRAY,nt,0,0,0,vt.width,vt.height,ft.depth,wt,ae,vt.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,nt,Bt,vt.width,vt.height,ft.depth,0,wt,ae,vt.data)}else{if(Ht&&Re)n.texStorage2D(t.TEXTURE_2D,ut,Bt,Yt[0].width,Yt[0].height);for(let nt=0,it=Yt.length;nt<it;nt++)if(vt=Yt[nt],M.format!==1023)if(wt!==null)if(Ht){if(O)n.compressedTexSubImage2D(t.TEXTURE_2D,nt,0,0,vt.width,vt.height,wt,vt.data)}else n.compressedTexImage2D(t.TEXTURE_2D,nt,Bt,vt.width,vt.height,0,vt.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(Ht){if(O)n.texSubImage2D(t.TEXTURE_2D,nt,0,0,vt.width,vt.height,wt,ae,vt.data)}else n.texImage2D(t.TEXTURE_2D,nt,Bt,vt.width,vt.height,0,wt,ae,vt.data)}else if(M.isDataArrayTexture)if(Ht){if(Re)n.texStorage3D(t.TEXTURE_2D_ARRAY,ut,Bt,ft.width,ft.height,ft.depth);if(O)if(M.layerUpdates.size>0){let nt=Lc(ft.width,ft.height,M.format,M.type);for(let it of M.layerUpdates){let St=ft.data.subarray(it*nt/ft.data.BYTES_PER_ELEMENT,(it+1)*nt/ft.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,it,ft.width,ft.height,1,wt,ae,St)}M.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,ft.width,ft.height,ft.depth,wt,ae,ft.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,Bt,ft.width,ft.height,ft.depth,0,wt,ae,ft.data);else if(M.isData3DTexture)if(Ht){if(Re)n.texStorage3D(t.TEXTURE_3D,ut,Bt,ft.width,ft.height,ft.depth);if(O)n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,ft.width,ft.height,ft.depth,wt,ae,ft.data)}else n.texImage3D(t.TEXTURE_3D,0,Bt,ft.width,ft.height,ft.depth,0,wt,ae,ft.data);else if(M.isFramebufferTexture){if(Re)if(Ht)n.texStorage2D(t.TEXTURE_2D,ut,Bt,ft.width,ft.height);else{let nt=ft.width,it=ft.height;for(let St=0;St<ut;St++)n.texImage2D(t.TEXTURE_2D,St,Bt,nt,it,0,wt,ae,null),nt>>=1,it>>=1}}else if(Yt.length>0){if(Ht&&Re){let nt=$t(Yt[0]);n.texStorage2D(t.TEXTURE_2D,ut,Bt,nt.width,nt.height)}for(let nt=0,it=Yt.length;nt<it;nt++)if(vt=Yt[nt],Ht){if(O)n.texSubImage2D(t.TEXTURE_2D,nt,0,0,wt,ae,vt)}else n.texImage2D(t.TEXTURE_2D,nt,Bt,wt,ae,vt);M.generateMipmaps=!1}else if(Ht){if(Re){let nt=$t(ft);n.texStorage2D(t.TEXTURE_2D,ut,Bt,nt.width,nt.height)}if(O)n.texSubImage2D(t.TEXTURE_2D,0,0,0,wt,ae,ft)}else n.texImage2D(t.TEXTURE_2D,0,Bt,wt,ae,ft);if(p(M))m(ot);if(Pt.__version=Q.version,M.onUpdate)M.onUpdate(M)}I.__version=M.version}function Mt(I,M,X){if(M.image.length!==6)return;let ot=j(I,M),ht=M.source;n.bindTexture(t.TEXTURE_CUBE_MAP,I.__webglTexture,t.TEXTURE0+X);let Q=i.get(ht);if(ht.version!==Q.__version||ot===!0){n.activeTexture(t.TEXTURE0+X);let Pt=me.getPrimaries(me.workingColorSpace),gt=M.colorSpace===""?null:me.getPrimaries(M.colorSpace),Tt=M.colorSpace===""||Pt===gt?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt);let qt=M.isCompressedTexture||M.image[0].isCompressedTexture,ft=M.image[0]&&M.image[0].isDataTexture,wt=[];for(let it=0;it<6;it++){if(!qt&&!ft)wt[it]=x(M.image[it],!0,s.maxCubemapSize);else wt[it]=ft?M.image[it].image:M.image[it];wt[it]=Nt(M,wt[it])}let ae=wt[0],Bt=r.convert(M.format,M.colorSpace),vt=r.convert(M.type),Yt=y(M.internalFormat,Bt,vt,M.colorSpace),Ht=M.isVideoTexture!==!0,Re=Q.__version===void 0||ot===!0,O=ht.dataReady,ut=R(M,ae);bt(t.TEXTURE_CUBE_MAP,M);let nt;if(qt){if(Ht&&Re)n.texStorage2D(t.TEXTURE_CUBE_MAP,ut,Yt,ae.width,ae.height);for(let it=0;it<6;it++){nt=wt[it].mipmaps;for(let St=0;St<nt.length;St++){let xt=nt[St];if(M.format!==1023)if(Bt!==null)if(Ht){if(O)n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+it,St,0,0,xt.width,xt.height,Bt,xt.data)}else n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+it,St,Yt,xt.width,xt.height,0,xt.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(Ht){if(O)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+it,St,0,0,xt.width,xt.height,Bt,vt,xt.data)}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+it,St,Yt,xt.width,xt.height,0,Bt,vt,xt.data)}}}else{if(nt=M.mipmaps,Ht&&Re){if(nt.length>0)ut++;let it=$t(wt[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,ut,Yt,it.width,it.height)}for(let it=0;it<6;it++)if(ft){if(Ht){if(O)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,wt[it].width,wt[it].height,Bt,vt,wt[it].data)}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,Yt,wt[it].width,wt[it].height,0,Bt,vt,wt[it].data);for(let St=0;St<nt.length;St++){let jt=nt[St].image[it].image;if(Ht){if(O)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+it,St+1,0,0,jt.width,jt.height,Bt,vt,jt.data)}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+it,St+1,Yt,jt.width,jt.height,0,Bt,vt,jt.data)}}else{if(Ht){if(O)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,Bt,vt,wt[it])}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,Yt,Bt,vt,wt[it]);for(let St=0;St<nt.length;St++){let xt=nt[St];if(Ht){if(O)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+it,St+1,0,0,Bt,vt,xt.image[it])}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+it,St+1,Yt,Bt,vt,xt.image[it])}}}if(p(M))m(t.TEXTURE_CUBE_MAP);if(Q.__version=ht.version,M.onUpdate)M.onUpdate(M)}I.__version=M.version}function mt(I,M,X,ot,ht,Q){let Pt=r.convert(X.format,X.colorSpace),gt=r.convert(X.type),Tt=y(X.internalFormat,Pt,gt,X.colorSpace),qt=i.get(M),ft=i.get(X);if(ft.__renderTarget=M,!qt.__hasExternalTextures){let wt=Math.max(1,M.width>>Q),ae=Math.max(1,M.height>>Q);if(ht===t.TEXTURE_3D||ht===t.TEXTURE_2D_ARRAY)n.texImage3D(ht,Q,Tt,wt,ae,M.depth,0,Pt,gt,null);else n.texImage2D(ht,Q,Tt,wt,ae,0,Pt,gt,null)}if(n.bindFramebuffer(t.FRAMEBUFFER,I),At(M))a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ot,ht,ft.__webglTexture,0,oe(M));else if(ht===t.TEXTURE_2D||ht>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&ht<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)t.framebufferTexture2D(t.FRAMEBUFFER,ot,ht,ft.__webglTexture,Q);n.bindFramebuffer(t.FRAMEBUFFER,null)}function at(I,M,X){if(t.bindRenderbuffer(t.RENDERBUFFER,I),M.depthBuffer){let ot=M.depthTexture,ht=ot&&ot.isDepthTexture?ot.type:null,Q=w(M.stencilBuffer,ht),Pt=M.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,gt=oe(M);if(At(M))a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,gt,Q,M.width,M.height);else if(X)t.renderbufferStorageMultisample(t.RENDERBUFFER,gt,Q,M.width,M.height);else t.renderbufferStorage(t.RENDERBUFFER,Q,M.width,M.height);t.framebufferRenderbuffer(t.FRAMEBUFFER,Pt,t.RENDERBUFFER,I)}else{let ot=M.textures;for(let ht=0;ht<ot.length;ht++){let Q=ot[ht],Pt=r.convert(Q.format,Q.colorSpace),gt=r.convert(Q.type),Tt=y(Q.internalFormat,Pt,gt,Q.colorSpace),qt=oe(M);if(X&&At(M)===!1)t.renderbufferStorageMultisample(t.RENDERBUFFER,qt,Tt,M.width,M.height);else if(At(M))a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,qt,Tt,M.width,M.height);else t.renderbufferStorage(t.RENDERBUFFER,Tt,M.width,M.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function _t(I,M){if(M&&M.isWebGLCubeRenderTarget)throw Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(t.FRAMEBUFFER,I),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ot=i.get(M.depthTexture);if(ot.__renderTarget=M,!ot.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0;q(M.depthTexture,0);let ht=ot.__webglTexture,Q=oe(M);if(M.depthTexture.format===1026)if(At(M))a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,ht,0,Q);else t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,ht,0);else if(M.depthTexture.format===1027)if(At(M))a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,ht,0,Q);else t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,ht,0);else throw Error("Unknown depthTexture format")}function Zt(I){let M=i.get(I),X=I.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==I.depthTexture){let ot=I.depthTexture;if(M.__depthDisposeCallback)M.__depthDisposeCallback();if(ot){let ht=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,ot.removeEventListener("dispose",ht)};ot.addEventListener("dispose",ht),M.__depthDisposeCallback=ht}M.__boundDepthTexture=ot}if(I.depthTexture&&!M.__autoAllocateDepthBuffer){if(X)throw Error("target.depthTexture not supported in Cube render targets");_t(M.__webglFramebuffer,I)}else if(X){M.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)if(n.bindFramebuffer(t.FRAMEBUFFER,M.__webglFramebuffer[ot]),M.__webglDepthbuffer[ot]===void 0)M.__webglDepthbuffer[ot]=t.createRenderbuffer(),at(M.__webglDepthbuffer[ot],I,!1);else{let ht=I.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Q=M.__webglDepthbuffer[ot];t.bindRenderbuffer(t.RENDERBUFFER,Q),t.framebufferRenderbuffer(t.FRAMEBUFFER,ht,t.RENDERBUFFER,Q)}}else if(n.bindFramebuffer(t.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=t.createRenderbuffer(),at(M.__webglDepthbuffer,I,!1);else{let ot=I.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ht=M.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,ht),t.framebufferRenderbuffer(t.FRAMEBUFFER,ot,t.RENDERBUFFER,ht)}n.bindFramebuffer(t.FRAMEBUFFER,null)}function kt(I,M,X){let ot=i.get(I);if(M!==void 0)mt(ot.__webglFramebuffer,I,I.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0);if(X!==void 0)Zt(I)}function Ft(I){let M=I.texture,X=i.get(I),ot=i.get(M);I.addEventListener("dispose",T);let ht=I.textures,Q=I.isWebGLCubeRenderTarget===!0,Pt=ht.length>1;if(!Pt){if(ot.__webglTexture===void 0)ot.__webglTexture=t.createTexture();ot.__version=M.version,o.memory.textures++}if(Q){X.__webglFramebuffer=[];for(let gt=0;gt<6;gt++)if(M.mipmaps&&M.mipmaps.length>0){X.__webglFramebuffer[gt]=[];for(let Tt=0;Tt<M.mipmaps.length;Tt++)X.__webglFramebuffer[gt][Tt]=t.createFramebuffer()}else X.__webglFramebuffer[gt]=t.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){X.__webglFramebuffer=[];for(let gt=0;gt<M.mipmaps.length;gt++)X.__webglFramebuffer[gt]=t.createFramebuffer()}else X.__webglFramebuffer=t.createFramebuffer();if(Pt)for(let gt=0,Tt=ht.length;gt<Tt;gt++){let qt=i.get(ht[gt]);if(qt.__webglTexture===void 0)qt.__webglTexture=t.createTexture(),o.memory.textures++}if(I.samples>0&&At(I)===!1){X.__webglMultisampledFramebuffer=t.createFramebuffer(),X.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let gt=0;gt<ht.length;gt++){let Tt=ht[gt];X.__webglColorRenderbuffer[gt]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,X.__webglColorRenderbuffer[gt]);let qt=r.convert(Tt.format,Tt.colorSpace),ft=r.convert(Tt.type),wt=y(Tt.internalFormat,qt,ft,Tt.colorSpace,I.isXRRenderTarget===!0),ae=oe(I);t.renderbufferStorageMultisample(t.RENDERBUFFER,ae,wt,I.width,I.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+gt,t.RENDERBUFFER,X.__webglColorRenderbuffer[gt])}if(t.bindRenderbuffer(t.RENDERBUFFER,null),I.depthBuffer)X.__webglDepthRenderbuffer=t.createRenderbuffer(),at(X.__webglDepthRenderbuffer,I,!0);n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(Q){n.bindTexture(t.TEXTURE_CUBE_MAP,ot.__webglTexture),bt(t.TEXTURE_CUBE_MAP,M);for(let gt=0;gt<6;gt++)if(M.mipmaps&&M.mipmaps.length>0)for(let Tt=0;Tt<M.mipmaps.length;Tt++)mt(X.__webglFramebuffer[gt][Tt],I,M,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Tt);else mt(X.__webglFramebuffer[gt],I,M,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0);if(p(M))m(t.TEXTURE_CUBE_MAP);n.unbindTexture()}else if(Pt){for(let gt=0,Tt=ht.length;gt<Tt;gt++){let qt=ht[gt],ft=i.get(qt);if(n.bindTexture(t.TEXTURE_2D,ft.__webglTexture),bt(t.TEXTURE_2D,qt),mt(X.__webglFramebuffer,I,qt,t.COLOR_ATTACHMENT0+gt,t.TEXTURE_2D,0),p(qt))m(t.TEXTURE_2D)}n.unbindTexture()}else{let gt=t.TEXTURE_2D;if(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)gt=I.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY;if(n.bindTexture(gt,ot.__webglTexture),bt(gt,M),M.mipmaps&&M.mipmaps.length>0)for(let Tt=0;Tt<M.mipmaps.length;Tt++)mt(X.__webglFramebuffer[Tt],I,M,t.COLOR_ATTACHMENT0,gt,Tt);else mt(X.__webglFramebuffer,I,M,t.COLOR_ATTACHMENT0,gt,0);if(p(M))m(gt);n.unbindTexture()}if(I.depthBuffer)Zt(I)}function Gt(I){let M=I.textures;for(let X=0,ot=M.length;X<ot;X++){let ht=M[X];if(p(ht)){let Q=v(I),Pt=i.get(ht).__webglTexture;n.bindTexture(Q,Pt),m(Q),n.unbindTexture()}}}let k=[],re=[];function Kt(I){if(I.samples>0){if(At(I)===!1){let{textures:M,width:X,height:ot}=I,ht=t.COLOR_BUFFER_BIT,Q=I.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Pt=i.get(I),gt=M.length>1;if(gt)for(let Tt=0;Tt<M.length;Tt++)n.bindFramebuffer(t.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Tt,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,Pt.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Tt,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let Tt=0;Tt<M.length;Tt++){if(I.resolveDepthBuffer){if(I.depthBuffer)ht|=t.DEPTH_BUFFER_BIT;if(I.stencilBuffer&&I.resolveStencilBuffer)ht|=t.STENCIL_BUFFER_BIT}if(gt){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,Pt.__webglColorRenderbuffer[Tt]);let qt=i.get(M[Tt]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,qt,0)}if(t.blitFramebuffer(0,0,X,ot,0,0,X,ot,ht,t.NEAREST),c===!0){if(k.length=0,re.length=0,k.push(t.COLOR_ATTACHMENT0+Tt),I.depthBuffer&&I.resolveDepthBuffer===!1)k.push(Q),re.push(Q),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,re);t.invalidateFramebuffer(t.READ_FRAMEBUFFER,k)}}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),gt)for(let Tt=0;Tt<M.length;Tt++){n.bindFramebuffer(t.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Tt,t.RENDERBUFFER,Pt.__webglColorRenderbuffer[Tt]);let qt=i.get(M[Tt]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,Pt.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Tt,t.TEXTURE_2D,qt,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){let M=I.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[M])}}}function oe(I){return Math.min(s.maxSamples,I.samples)}function At(I){let M=i.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Ue(I){let M=o.render.frame;if(h.get(I)!==M)h.set(I,M),I.update()}function Nt(I,M){let{colorSpace:X,format:ot,type:ht}=I;if(I.isCompressedTexture===!0||I.isVideoTexture===!0)return M;if(X!=="srgb-linear"&&X!=="")if(me.getTransfer(X)==="srgb"){if(ot!==1023||ht!==1009)console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else console.error("THREE.WebGLTextures: Unsupported texture color space:",X);return M}function $t(I){if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement)l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height;else if(typeof VideoFrame<"u"&&I instanceof VideoFrame)l.width=I.displayWidth,l.height=I.displayHeight;else l.width=I.width,l.height=I.height;return l}this.allocateTextureUnit=z,this.resetTextureUnits=G,this.setTexture2D=q,this.setTexture2DArray=V,this.setTexture3D=Z,this.setTextureCube=B,this.rebindTextures=kt,this.setupRenderTarget=Ft,this.updateRenderTargetMipmap=Gt,this.updateMultisampleRenderTarget=Kt,this.setupDepthRenderbuffer=Zt,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=At}function D0(t,e){function n(i,s=""){let r,o=me.getTransfer(s);if(i===1009)return t.UNSIGNED_BYTE;if(i===1017)return t.UNSIGNED_SHORT_4_4_4_4;if(i===1018)return t.UNSIGNED_SHORT_5_5_5_1;if(i===35902)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===1010)return t.BYTE;if(i===1011)return t.SHORT;if(i===1012)return t.UNSIGNED_SHORT;if(i===1013)return t.INT;if(i===1014)return t.UNSIGNED_INT;if(i===1015)return t.FLOAT;if(i===1016)return t.HALF_FLOAT;if(i===1021)return t.ALPHA;if(i===1022)return t.RGB;if(i===1023)return t.RGBA;if(i===1024)return t.LUMINANCE;if(i===1025)return t.LUMINANCE_ALPHA;if(i===1026)return t.DEPTH_COMPONENT;if(i===1027)return t.DEPTH_STENCIL;if(i===1028)return t.RED;if(i===1029)return t.RED_INTEGER;if(i===1030)return t.RG;if(i===1031)return t.RG_INTEGER;if(i===1033)return t.RGBA_INTEGER;if(i===33776||i===33777||i===33778||i===33779)if(o==="srgb")if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===33776)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===33777)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===33778)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===33779)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===33776)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===33777)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===33778)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===33779)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===35840||i===35841||i===35842||i===35843)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===35840)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===35841)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===35842)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===35843)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===36196||i===37492||i===37496)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===36196||i===37492)return o==="srgb"?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===37496)return o==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===37808||i===37809||i===37810||i===37811||i===37812||i===37813||i===37814||i===37815||i===37816||i===37817||i===37818||i===37819||i===37820||i===37821)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===37808)return o==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===37809)return o==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===37810)return o==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===37811)return o==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===37812)return o==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===37813)return o==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===37814)return o==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===37815)return o==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===37816)return o==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===37817)return o==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===37818)return o==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===37819)return o==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===37820)return o==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===37821)return o==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===36492||i===36494||i===36495)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===36492)return o==="srgb"?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===36494)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===36495)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===36283||i===36284||i===36285||i===36286)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===36492)return r.COMPRESSED_RED_RGTC1_EXT;if(i===36284)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===36285)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===36286)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(i===1020)return t.UNSIGNED_INT_24_8;return t[i]!==void 0?t[i]:null}return{convert:n}}class uh extends Sn{constructor(t=[]){super();this.isArrayCamera=!0,this.cameras=t}}class nn extends cn{constructor(){super();this.isGroup=!0,this.type="Group"}}var U0={type:"move"};class ra{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new nn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new nn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new nn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F;return this._grip}dispatchEvent(t){if(this._targetRay!==null)this._targetRay.dispatchEvent(t);if(this._grip!==null)this._grip.dispatchEvent(t);if(this._hand!==null)this._hand.dispatchEvent(t);return this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){if(this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(t,e,n){let i=null,s=null,r=null,o=this._targetRay,a=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(let _ of t.hand.values()){let x=e.getJointPose(_,n),p=this._getHandJoint(c,_);if(x!==null)p.matrix.fromArray(x.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=x.radius;p.visible=x!==null}let l=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],u=l.position.distanceTo(h.position),d=0.02,f=0.005;if(c.inputState.pinching&&u>d+f)c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this});else if(!c.inputState.pinching&&u<=d-f)c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this})}else if(a!==null&&t.gripSpace){if(s=e.getPose(t.gripSpace,n),s!==null){if(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity)a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity);else a.hasLinearVelocity=!1;if(s.angularVelocity)a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity);else a.hasAngularVelocity=!1}}if(o!==null){if(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null)i=s;if(i!==null){if(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity)o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity);else o.hasLinearVelocity=!1;if(i.angularVelocity)o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity);else o.hasAngularVelocity=!1;this.dispatchEvent(U0)}}}if(o!==null)o.visible=i!==null;if(a!==null)a.visible=s!==null;if(c!==null)c.visible=r!==null;return this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new nn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}var N0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,k0=`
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

}`;class dh{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let i=new gn,s=t.properties.get(i);if(s.__webglTexture=e.texture,e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)this.depthNear=e.depthNear,this.depthFar=e.depthFar;this.texture=i}}getMesh(t){if(this.texture!==null){if(this.mesh===null){let e=t.cameras[0].viewport,n=new Un({vertexShader:N0,fragmentShader:k0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Pe(new si(20,20),n)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class fh extends rs{constructor(t,e){super();let n=this,i=null,s=1,r=null,o="local-floor",a=1,c=null,l=null,h=null,u=null,d=null,f=null,_=new dh,x=e.getContextAttributes(),p=null,m=null,v=[],y=[],w=new ie,R=null,E=new Sn;E.viewport=new Me;let T=new Sn;T.viewport=new Me;let L=[E,T],b=new uh,S=null,C=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let W=v[j];if(W===void 0)W=new ra,v[j]=W;return W.getTargetRaySpace()},this.getControllerGrip=function(j){let W=v[j];if(W===void 0)W=new ra,v[j]=W;return W.getGripSpace()},this.getHand=function(j){let W=v[j];if(W===void 0)W=new ra,v[j]=W;return W.getHandSpace()};function G(j){let W=y.indexOf(j.inputSource);if(W===-1)return;let Mt=v[W];if(Mt!==void 0)Mt.update(j.inputSource,j.frame,c||r),Mt.dispatchEvent({type:j.type,data:j.inputSource})}function z(){i.removeEventListener("select",G),i.removeEventListener("selectstart",G),i.removeEventListener("selectend",G),i.removeEventListener("squeeze",G),i.removeEventListener("squeezestart",G),i.removeEventListener("squeezeend",G),i.removeEventListener("end",z),i.removeEventListener("inputsourceschange",H);for(let j=0;j<v.length;j++){let W=y[j];if(W===null)continue;y[j]=null,v[j].disconnect(W)}S=null,C=null,_.reset(),t.setRenderTarget(p),d=null,u=null,h=null,i=null,m=null,bt.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){if(s=j,n.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){if(o=j,n.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return h},this.getFrame=function(){return f},this.getSession=function(){return i},this.setSession=async function(j){if(i=j,i!==null){if(p=t.getRenderTarget(),i.addEventListener("select",G),i.addEventListener("selectstart",G),i.addEventListener("selectend",G),i.addEventListener("squeeze",G),i.addEventListener("squeezestart",G),i.addEventListener("squeezeend",G),i.addEventListener("end",z),i.addEventListener("inputsourceschange",H),x.xrCompatible!==!0)await e.makeXRCompatible();if(R=t.getPixelRatio(),t.getSize(w),i.renderState.layers===void 0){let W={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(i,e,W),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),m=new ii(d.framebufferWidth,d.framebufferHeight,{format:1023,type:1009,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil})}else{let W=null,Mt=null,mt=null;if(x.depth)mt=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,W=x.stencil?1027:1026,Mt=x.stencil?1020:1014;let at={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:s};h=new XRWebGLBinding(i,e),u=h.createProjectionLayer(at),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),m=new ii(u.textureWidth,u.textureHeight,{format:1023,type:1009,depthTexture:new zs(u.textureWidth,u.textureHeight,Mt,void 0,void 0,void 0,void 0,void 0,void 0,W),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}m.isXRRenderTarget=!0,this.setFoveation(a),c=null,r=await i.requestReferenceSpace(o),bt.setContext(i),bt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function H(j){for(let W=0;W<j.removed.length;W++){let Mt=j.removed[W],mt=y.indexOf(Mt);if(mt>=0)y[mt]=null,v[mt].disconnect(Mt)}for(let W=0;W<j.added.length;W++){let Mt=j.added[W],mt=y.indexOf(Mt);if(mt===-1){for(let _t=0;_t<v.length;_t++)if(_t>=y.length){y.push(Mt),mt=_t;break}else if(y[_t]===null){y[_t]=Mt,mt=_t;break}if(mt===-1)break}let at=v[mt];if(at)at.connect(Mt)}}let q=new F,V=new F;function Z(j,W,Mt){q.setFromMatrixPosition(W.matrixWorld),V.setFromMatrixPosition(Mt.matrixWorld);let mt=q.distanceTo(V),at=W.projectionMatrix.elements,_t=Mt.projectionMatrix.elements,Zt=at[14]/(at[10]-1),kt=at[14]/(at[10]+1),Ft=(at[9]+1)/at[5],Gt=(at[9]-1)/at[5],k=(at[8]-1)/at[0],re=(_t[8]+1)/_t[0],Kt=Zt*k,oe=Zt*re,At=mt/(-k+re),Ue=At*-k;if(W.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(Ue),j.translateZ(At),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),at[10]===-1)j.projectionMatrix.copy(W.projectionMatrix),j.projectionMatrixInverse.copy(W.projectionMatrixInverse);else{let Nt=Zt+At,$t=kt+At,I=Kt-Ue,M=oe+(mt-Ue),X=Ft*kt/$t*Nt,ot=Gt*kt/$t*Nt;j.projectionMatrix.makePerspective(I,M,X,ot,Nt,$t),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function B(j,W){if(W===null)j.matrixWorld.copy(j.matrix);else j.matrixWorld.multiplyMatrices(W.matrixWorld,j.matrix);j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(i===null)return;let{near:W,far:Mt}=j;if(_.texture!==null){if(_.depthNear>0)W=_.depthNear;if(_.depthFar>0)Mt=_.depthFar}if(b.near=T.near=E.near=W,b.far=T.far=E.far=Mt,S!==b.near||C!==b.far)i.updateRenderState({depthNear:b.near,depthFar:b.far}),S=b.near,C=b.far;E.layers.mask=j.layers.mask|2,T.layers.mask=j.layers.mask|4,b.layers.mask=E.layers.mask|T.layers.mask;let mt=j.parent,at=b.cameras;B(b,mt);for(let _t=0;_t<at.length;_t++)B(at[_t],mt);if(at.length===2)Z(b,E,T);else b.projectionMatrix.copy(E.projectionMatrix);rt(j,b,mt)};function rt(j,W,Mt){if(Mt===null)j.matrix.copy(W.matrixWorld);else j.matrix.copy(Mt.matrixWorld),j.matrix.invert(),j.matrix.multiply(W.matrixWorld);if(j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(W.projectionMatrix),j.projectionMatrixInverse.copy(W.projectionMatrixInverse),j.isPerspectiveCamera)j.fov=wo*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1}this.getCamera=function(){return b},this.getFoveation=function(){if(u===null&&d===null)return;return a},this.setFoveation=function(j){if(a=j,u!==null)u.fixedFoveation=j;if(d!==null&&d.fixedFoveation!==void 0)d.fixedFoveation=j},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(b)};let et=null;function pt(j,W){if(l=W.getViewerPose(c||r),f=W,l!==null){let Mt=l.views;if(d!==null)t.setRenderTargetFramebuffer(m,d.framebuffer),t.setRenderTarget(m);let mt=!1;if(Mt.length!==b.cameras.length)b.cameras.length=0,mt=!0;for(let _t=0;_t<Mt.length;_t++){let Zt=Mt[_t],kt=null;if(d!==null)kt=d.getViewport(Zt);else{let Gt=h.getViewSubImage(u,Zt);if(kt=Gt.viewport,_t===0)t.setRenderTargetTextures(m,Gt.colorTexture,u.ignoreDepthValues?void 0:Gt.depthStencilTexture),t.setRenderTarget(m)}let Ft=L[_t];if(Ft===void 0)Ft=new Sn,Ft.layers.enable(_t),Ft.viewport=new Me,L[_t]=Ft;if(Ft.matrix.fromArray(Zt.transform.matrix),Ft.matrix.decompose(Ft.position,Ft.quaternion,Ft.scale),Ft.projectionMatrix.fromArray(Zt.projectionMatrix),Ft.projectionMatrixInverse.copy(Ft.projectionMatrix).invert(),Ft.viewport.set(kt.x,kt.y,kt.width,kt.height),_t===0)b.matrix.copy(Ft.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale);if(mt===!0)b.cameras.push(Ft)}let at=i.enabledFeatures;if(at&&at.includes("depth-sensing")){let _t=h.getDepthInformation(Mt[0]);if(_t&&_t.isValid&&_t.texture)_.init(t,_t,i.renderState)}}for(let Mt=0;Mt<v.length;Mt++){let mt=y[Mt],at=v[Mt];if(mt!==null&&at!==void 0)at.update(mt,W,c||r)}if(et)et(j,W);if(W.detectedPlanes)n.dispatchEvent({type:"planesdetected",data:W});f=null}let bt=new Qc;bt.setAnimationLoop(pt),this.setAnimationLoop=function(j){et=j},this.dispose=function(){}}}var ns=new Mn,F0=new ne;function B0(t,e){function n(p,m){if(p.matrixAutoUpdate===!0)p.updateMatrix();m.value.copy(p.matrix)}function i(p,m){if(m.color.getRGB(p.fogColor.value,jc(t)),m.isFog)p.fogNear.value=m.near,p.fogFar.value=m.far;else if(m.isFogExp2)p.fogDensity.value=m.density}function s(p,m,v,y,w){if(m.isMeshBasicMaterial)r(p,m);else if(m.isMeshLambertMaterial)r(p,m);else if(m.isMeshToonMaterial)r(p,m),u(p,m);else if(m.isMeshPhongMaterial)r(p,m),h(p,m);else if(m.isMeshStandardMaterial){if(r(p,m),d(p,m),m.isMeshPhysicalMaterial)f(p,m,w)}else if(m.isMeshMatcapMaterial)r(p,m),_(p,m);else if(m.isMeshDepthMaterial)r(p,m);else if(m.isMeshDistanceMaterial)r(p,m),x(p,m);else if(m.isMeshNormalMaterial)r(p,m);else if(m.isLineBasicMaterial){if(o(p,m),m.isLineDashedMaterial)a(p,m)}else if(m.isPointsMaterial)c(p,m,v,y);else if(m.isSpriteMaterial)l(p,m);else if(m.isShadowMaterial)p.color.value.copy(m.color),p.opacity.value=m.opacity;else if(m.isShaderMaterial)m.uniformsNeedUpdate=!1}function r(p,m){if(p.opacity.value=m.opacity,m.color)p.diffuse.value.copy(m.color);if(m.emissive)p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity);if(m.map)p.map.value=m.map,n(m.map,p.mapTransform);if(m.alphaMap)p.alphaMap.value=m.alphaMap,n(m.alphaMap,p.alphaMapTransform);if(m.bumpMap){if(p.bumpMap.value=m.bumpMap,n(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===1)p.bumpScale.value*=-1}if(m.normalMap){if(p.normalMap.value=m.normalMap,n(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===1)p.normalScale.value.negate()}if(m.displacementMap)p.displacementMap.value=m.displacementMap,n(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias;if(m.emissiveMap)p.emissiveMap.value=m.emissiveMap,n(m.emissiveMap,p.emissiveMapTransform);if(m.specularMap)p.specularMap.value=m.specularMap,n(m.specularMap,p.specularMapTransform);if(m.alphaTest>0)p.alphaTest.value=m.alphaTest;let v=e.get(m),{envMap:y,envMapRotation:w}=v;if(y){if(p.envMap.value=y,ns.copy(w),ns.x*=-1,ns.y*=-1,ns.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1)ns.y*=-1,ns.z*=-1;p.envMapRotation.value.setFromMatrix4(F0.makeRotationFromEuler(ns)),p.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio}if(m.lightMap)p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,n(m.lightMap,p.lightMapTransform);if(m.aoMap)p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,n(m.aoMap,p.aoMapTransform)}function o(p,m){if(p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map)p.map.value=m.map,n(m.map,p.mapTransform)}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,v,y){if(p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*v,p.scale.value=y*0.5,m.map)p.map.value=m.map,n(m.map,p.uvTransform);if(m.alphaMap)p.alphaMap.value=m.alphaMap,n(m.alphaMap,p.alphaMapTransform);if(m.alphaTest>0)p.alphaTest.value=m.alphaTest}function l(p,m){if(p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map)p.map.value=m.map,n(m.map,p.mapTransform);if(m.alphaMap)p.alphaMap.value=m.alphaMap,n(m.alphaMap,p.alphaMapTransform);if(m.alphaTest>0)p.alphaTest.value=m.alphaTest}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,0.0001)}function u(p,m){if(m.gradientMap)p.gradientMap.value=m.gradientMap}function d(p,m){if(p.metalness.value=m.metalness,m.metalnessMap)p.metalnessMap.value=m.metalnessMap,n(m.metalnessMap,p.metalnessMapTransform);if(p.roughness.value=m.roughness,m.roughnessMap)p.roughnessMap.value=m.roughnessMap,n(m.roughnessMap,p.roughnessMapTransform);if(m.envMap)p.envMapIntensity.value=m.envMapIntensity}function f(p,m,v){if(p.ior.value=m.ior,m.sheen>0){if(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap)p.sheenColorMap.value=m.sheenColorMap,n(m.sheenColorMap,p.sheenColorMapTransform);if(m.sheenRoughnessMap)p.sheenRoughnessMap.value=m.sheenRoughnessMap,n(m.sheenRoughnessMap,p.sheenRoughnessMapTransform)}if(m.clearcoat>0){if(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap)p.clearcoatMap.value=m.clearcoatMap,n(m.clearcoatMap,p.clearcoatMapTransform);if(m.clearcoatRoughnessMap)p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,n(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform);if(m.clearcoatNormalMap){if(p.clearcoatNormalMap.value=m.clearcoatNormalMap,n(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===1)p.clearcoatNormalScale.value.negate()}}if(m.dispersion>0)p.dispersion.value=m.dispersion;if(m.iridescence>0){if(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap)p.iridescenceMap.value=m.iridescenceMap,n(m.iridescenceMap,p.iridescenceMapTransform);if(m.iridescenceThicknessMap)p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,n(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform)}if(m.transmission>0){if(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap)p.transmissionMap.value=m.transmissionMap,n(m.transmissionMap,p.transmissionMapTransform);if(p.thickness.value=m.thickness,m.thicknessMap)p.thicknessMap.value=m.thicknessMap,n(m.thicknessMap,p.thicknessMapTransform);p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)}if(m.anisotropy>0){if(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap)p.anisotropyMap.value=m.anisotropyMap,n(m.anisotropyMap,p.anisotropyMapTransform)}if(p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap)p.specularColorMap.value=m.specularColorMap,n(m.specularColorMap,p.specularColorMapTransform);if(m.specularIntensityMap)p.specularIntensityMap.value=m.specularIntensityMap,n(m.specularIntensityMap,p.specularIntensityMapTransform)}function _(p,m){if(m.matcap)p.matcap.value=m.matcap}function x(p,m){let v=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function O0(t,e,n,i){let s={},r={},o=[],a=t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,y){let w=y.program;i.uniformBlockBinding(v,w)}function l(v,y){let w=s[v.id];if(w===void 0)_(v),w=h(v),s[v.id]=w,v.addEventListener("dispose",p);let R=y.program;i.updateUBOMapping(v,R);let E=e.render.frame;if(r[v.id]!==E)d(v),r[v.id]=E}function h(v){let y=u();v.__bindingPointIndex=y;let w=t.createBuffer(),{__size:R,usage:E}=v;return t.bindBuffer(t.UNIFORM_BUFFER,w),t.bufferData(t.UNIFORM_BUFFER,R,E),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,y,w),w}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){let y=s[v.id],{uniforms:w,__cache:R}=v;t.bindBuffer(t.UNIFORM_BUFFER,y);for(let E=0,T=w.length;E<T;E++){let L=Array.isArray(w[E])?w[E]:[w[E]];for(let b=0,S=L.length;b<S;b++){let C=L[b];if(f(C,E,b,R)===!0){let G=C.__offset,z=Array.isArray(C.value)?C.value:[C.value],H=0;for(let q=0;q<z.length;q++){let V=z[q],Z=x(V);if(typeof V==="number"||typeof V==="boolean")C.__data[0]=V,t.bufferSubData(t.UNIFORM_BUFFER,G+H,C.__data);else if(V.isMatrix3)C.__data[0]=V.elements[0],C.__data[1]=V.elements[1],C.__data[2]=V.elements[2],C.__data[3]=0,C.__data[4]=V.elements[3],C.__data[5]=V.elements[4],C.__data[6]=V.elements[5],C.__data[7]=0,C.__data[8]=V.elements[6],C.__data[9]=V.elements[7],C.__data[10]=V.elements[8],C.__data[11]=0;else V.toArray(C.__data,H),H+=Z.storage/Float32Array.BYTES_PER_ELEMENT}t.bufferSubData(t.UNIFORM_BUFFER,G,C.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)}function f(v,y,w,R){let E=v.value,T=y+"_"+w;if(R[T]===void 0){if(typeof E==="number"||typeof E==="boolean")R[T]=E;else R[T]=E.clone();return!0}else{let L=R[T];if(typeof E==="number"||typeof E==="boolean"){if(L!==E)return R[T]=E,!0}else if(L.equals(E)===!1)return L.copy(E),!0}return!1}function _(v){let y=v.uniforms,w=0,R=16;for(let T=0,L=y.length;T<L;T++){let b=Array.isArray(y[T])?y[T]:[y[T]];for(let S=0,C=b.length;S<C;S++){let G=b[S],z=Array.isArray(G.value)?G.value:[G.value];for(let H=0,q=z.length;H<q;H++){let V=z[H],Z=x(V),B=w%R,rt=B%Z.boundary,et=B+rt;if(w+=rt,et!==0&&R-et<Z.storage)w+=R-et;G.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=w,w+=Z.storage}}}let E=w%R;if(E>0)w+=R-E;return v.__size=w,v.__cache={},this}function x(v){let y={boundary:0,storage:0};if(typeof v==="number"||typeof v==="boolean")y.boundary=4,y.storage=4;else if(v.isVector2)y.boundary=8,y.storage=8;else if(v.isVector3||v.isColor)y.boundary=16,y.storage=12;else if(v.isVector4)y.boundary=16,y.storage=16;else if(v.isMatrix3)y.boundary=48,y.storage=48;else if(v.isMatrix4)y.boundary=64,y.storage=64;else if(v.isTexture)console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.");else console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v);return y}function p(v){let y=v.target;y.removeEventListener("dispose",p);let w=o.indexOf(y.__bindingPointIndex);o.splice(w,1),t.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function m(){for(let v in s)t.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:c,update:l,dispose:m}}class Vo{constructor(t={}){let{canvas:e=Gu(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:c=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=r;let f=new Uint32Array(4),_=new Int32Array(4),x=null,p=null,m=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace="srgb",this.toneMapping=0,this.toneMappingExposure=1;let y=this,w=!1,R=0,E=0,T=null,L=-1,b=null,S=new Me,C=new Me,G=null,z=new he(0),H=0,{width:q,height:V}=e,Z=1,B=null,rt=null,et=new Me(0,0,q,V),pt=new Me(0,0,q,V),bt=!1,j=new ca,W=!1,Mt=!1,mt=new ne,at=new ne,_t=new F,Zt=new Me,kt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ft=!1;function Gt(){return T===null?Z:1}let k=n;function re(g,A){return e.getContext(g,A)}try{let g={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:a,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:h};if("setAttribute"in e)e.setAttribute("data-engine","three.js r170");if(e.addEventListener("webglcontextlost",nt,!1),e.addEventListener("webglcontextrestored",it,!1),e.addEventListener("webglcontextcreationerror",St,!1),k===null){if(k=re("webgl2",g),k===null)if(re("webgl2"))throw Error("Error creating WebGL context with your selected attributes.");else throw Error("Error creating WebGL context.")}}catch(g){throw console.error("THREE.WebGLRenderer: "+g.message),g}let Kt,oe,At,Ue,Nt,$t,I,M,X,ot,ht,Q,Pt,gt,Tt,qt,ft,wt,ae,Bt,vt,Yt,Ht,Re;function O(){if(Kt=new em(k),Kt.init(),Yt=new D0(k,Kt),oe=new $p(k,Kt,t,Yt),At=new I0(k,Kt),oe.reverseDepthBuffer&&u)At.buffers.depth.setReversed(!0);Ue=new sm(k),Nt=new _0,$t=new L0(k,Kt,At,Nt,oe,Yt,Ue),I=new Jp(y),M=new tm(y),X=new hd(k),Ht=new Yp(k,X),ot=new nm(k,X,Ue,Ht),ht=new am(k,ot,X,Ue),ae=new rm(k,oe,$t),qt=new jp(Nt),Q=new g0(y,I,M,Kt,oe,Ht,qt),Pt=new B0(y,Nt),gt=new y0,Tt=new T0(Kt),wt=new qp(y,I,M,At,ht,d,a),ft=new R0(y,ht,oe),Re=new O0(k,Ue,oe,At),Bt=new Zp(k,Kt,Ue),vt=new im(k,Kt,Ue),Ue.programs=Q.programs,y.capabilities=oe,y.extensions=Kt,y.properties=Nt,y.renderLists=gt,y.shadowMap=ft,y.state=At,y.info=Ue}O();let ut=new fh(y,k);this.xr=ut,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let g=Kt.get("WEBGL_lose_context");if(g)g.loseContext()},this.forceContextRestore=function(){let g=Kt.get("WEBGL_lose_context");if(g)g.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(g){if(g===void 0)return;Z=g,this.setSize(q,V,!1)},this.getSize=function(g){return g.set(q,V)},this.setSize=function(g,A,N=!0){if(ut.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}if(q=g,V=A,e.width=Math.floor(g*Z),e.height=Math.floor(A*Z),N===!0)e.style.width=g+"px",e.style.height=A+"px";this.setViewport(0,0,g,A)},this.getDrawingBufferSize=function(g){return g.set(q*Z,V*Z).floor()},this.setDrawingBufferSize=function(g,A,N){q=g,V=A,Z=N,e.width=Math.floor(g*N),e.height=Math.floor(A*N),this.setViewport(0,0,g,A)},this.getCurrentViewport=function(g){return g.copy(S)},this.getViewport=function(g){return g.copy(et)},this.setViewport=function(g,A,N,U){if(g.isVector4)et.set(g.x,g.y,g.z,g.w);else et.set(g,A,N,U);At.viewport(S.copy(et).multiplyScalar(Z).round())},this.getScissor=function(g){return g.copy(pt)},this.setScissor=function(g,A,N,U){if(g.isVector4)pt.set(g.x,g.y,g.z,g.w);else pt.set(g,A,N,U);At.scissor(C.copy(pt).multiplyScalar(Z).round())},this.getScissorTest=function(){return bt},this.setScissorTest=function(g){At.setScissorTest(bt=g)},this.setOpaqueSort=function(g){B=g},this.setTransparentSort=function(g){rt=g},this.getClearColor=function(g){return g.copy(wt.getClearColor())},this.setClearColor=function(){wt.setClearColor.apply(wt,arguments)},this.getClearAlpha=function(){return wt.getClearAlpha()},this.setClearAlpha=function(){wt.setClearAlpha.apply(wt,arguments)},this.clear=function(g=!0,A=!0,N=!0){let U=0;if(g){let D=!1;if(T!==null){let tt=T.texture.format;D=tt===1033||tt===1031||tt===1029}if(D){let tt=T.texture.type,st=tt===1009||tt===1014||tt===1012||tt===1020||tt===1017||tt===1018,Et=wt.getClearColor(),It=wt.getClearAlpha(),{r:Wt,g:zt,b:Rt}=Et;if(st)f[0]=Wt,f[1]=zt,f[2]=Rt,f[3]=It,k.clearBufferuiv(k.COLOR,0,f);else _[0]=Wt,_[1]=zt,_[2]=Rt,_[3]=It,k.clearBufferiv(k.COLOR,0,_)}else U|=k.COLOR_BUFFER_BIT}if(A)U|=k.DEPTH_BUFFER_BIT;if(N)U|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);k.clear(U)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",nt,!1),e.removeEventListener("webglcontextrestored",it,!1),e.removeEventListener("webglcontextcreationerror",St,!1),gt.dispose(),Tt.dispose(),Nt.dispose(),I.dispose(),M.dispose(),ht.dispose(),Ht.dispose(),Re.dispose(),Q.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",un),ut.removeEventListener("sessionend",ei),Ai.stop()};function nt(g){g.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function it(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let g=Ue.autoReset,A=ft.enabled,N=ft.autoUpdate,U=ft.needsUpdate,D=ft.type;O(),Ue.autoReset=g,ft.enabled=A,ft.autoUpdate=N,ft.needsUpdate=U,ft.type=D}function St(g){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",g.statusMessage)}function xt(g){let A=g.target;A.removeEventListener("dispose",xt),jt(A)}function jt(g){Ne(g),Nt.remove(g)}function Ne(g){let A=Nt.get(g).programs;if(A!==void 0){if(A.forEach(function(N){Q.releaseProgram(N)}),g.isShaderMaterial)Q.releaseShaderCache(g)}}this.renderBufferDirect=function(g,A,N,U,D,tt){if(A===null)A=kt;let st=D.isMesh&&D.matrixWorld.determinant()<0,Et=Va(g,A,N,U,D);At.setMaterial(U,st);let It=N.index,Wt=1;if(U.wireframe===!0){if(It=ot.getWireframeAttribute(N),It===void 0)return;Wt=2}let zt=N.drawRange,Rt=N.attributes.position,pe=zt.start*Wt,Se=(zt.start+zt.count)*Wt;if(tt!==null)pe=Math.max(pe,tt.start*Wt),Se=Math.min(Se,(tt.start+tt.count)*Wt);if(It!==null)pe=Math.max(pe,0),Se=Math.min(Se,It.count);else if(Rt!==void 0&&Rt!==null)pe=Math.max(pe,0),Se=Math.min(Se,Rt.count);let Ce=Se-pe;if(Ce<0||Ce===1/0)return;Ht.setup(D,U,Et,N,It);let qe,_e=Bt;if(It!==null)qe=X.get(It),_e=vt,_e.setIndex(qe);if(D.isMesh)if(U.wireframe===!0)At.setLineWidth(U.wireframeLinewidth*Gt()),_e.setMode(k.LINES);else _e.setMode(k.TRIANGLES);else if(D.isLine){let Lt=U.linewidth;if(Lt===void 0)Lt=1;if(At.setLineWidth(Lt*Gt()),D.isLineSegments)_e.setMode(k.LINES);else if(D.isLineLoop)_e.setMode(k.LINE_LOOP);else _e.setMode(k.LINE_STRIP)}else if(D.isPoints)_e.setMode(k.POINTS);else if(D.isSprite)_e.setMode(k.TRIANGLES);if(D.isBatchedMesh)if(D._multiDrawInstances!==null)_e.renderMultiDrawInstances(D._multiDrawStarts,D._multiDrawCounts,D._multiDrawCount,D._multiDrawInstances);else if(!Kt.get("WEBGL_multi_draw")){let{_multiDrawStarts:Lt,_multiDrawCounts:Zn,_multiDrawCount:xe}=D,Pn=It?X.get(It).bytesPerElement:1,di=Nt.get(U).currentProgram.getUniforms();for(let dn=0;dn<xe;dn++)di.setValue(k,"_gl_DrawID",dn),_e.render(Lt[dn]/Pn,Zn[dn])}else _e.renderMultiDraw(D._multiDrawStarts,D._multiDrawCounts,D._multiDrawCount);else if(D.isInstancedMesh)_e.renderInstances(pe,Ce,D.count);else if(N.isInstancedBufferGeometry){let Lt=N._maxInstanceCount!==void 0?N._maxInstanceCount:1/0,Zn=Math.min(N.instanceCount,Lt);_e.renderInstances(pe,Ce,Zn)}else _e.render(pe,Ce)};function Jt(g,A,N){if(g.transparent===!0&&g.side===2&&g.forceSinglePass===!1)g.side=1,g.needsUpdate=!0,Zi(g,A,N),g.side=0,g.needsUpdate=!0,Zi(g,A,N),g.side=2;else Zi(g,A,N)}this.compile=function(g,A,N=null){if(N===null)N=g;if(p=Tt.get(N),p.init(A),v.push(p),N.traverseVisible(function(D){if(D.isLight&&D.layers.test(A.layers)){if(p.pushLight(D),D.castShadow)p.pushShadow(D)}}),g!==N)g.traverseVisible(function(D){if(D.isLight&&D.layers.test(A.layers)){if(p.pushLight(D),D.castShadow)p.pushShadow(D)}});p.setupLights();let U=new Set;return g.traverse(function(D){if(!(D.isMesh||D.isPoints||D.isLine||D.isSprite))return;let tt=D.material;if(tt)if(Array.isArray(tt))for(let st=0;st<tt.length;st++){let Et=tt[st];Jt(Et,N,D),U.add(Et)}else Jt(tt,N,D),U.add(tt)}),v.pop(),p=null,U},this.compileAsync=function(g,A,N=null){let U=this.compile(g,A,N);return new Promise((D)=>{function tt(){if(U.forEach(function(st){if(Nt.get(st).currentProgram.isReady())U.delete(st)}),U.size===0){D(g);return}setTimeout(tt,10)}if(Kt.get("KHR_parallel_shader_compile")!==null)tt();else setTimeout(tt,10)})};let Ct=null;function ze(g){if(Ct)Ct(g)}function un(){Ai.stop()}function ei(){Ai.start()}let Ai=new Qc;if(Ai.setAnimationLoop(ze),typeof self<"u")Ai.setContext(self);this.setAnimationLoop=function(g){Ct=g,ut.setAnimationLoop(g),g===null?Ai.stop():Ai.start()},ut.addEventListener("sessionstart",un),ut.addEventListener("sessionend",ei),this.render=function(g,A){if(A!==void 0&&A.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(g.matrixWorldAutoUpdate===!0)g.updateMatrixWorld();if(A.parent===null&&A.matrixWorldAutoUpdate===!0)A.updateMatrixWorld();if(ut.enabled===!0&&ut.isPresenting===!0){if(ut.cameraAutoUpdate===!0)ut.updateCamera(A);A=ut.getCamera()}if(g.isScene===!0)g.onBeforeRender(y,g,A,T);if(p=Tt.get(g,v.length),p.init(A),v.push(p),at.multiplyMatrices(A.projectionMatrix,A.matrixWorldInverse),j.setFromProjectionMatrix(at),Mt=this.localClippingEnabled,W=qt.init(this.clippingPlanes,Mt),x=gt.get(g,m.length),x.init(),m.push(x),ut.enabled===!0&&ut.isPresenting===!0){let tt=y.xr.getDepthSensingMesh();if(tt!==null)er(tt,A,-1/0,y.sortObjects)}if(er(g,A,0,y.sortObjects),x.finish(),y.sortObjects===!0)x.sort(B,rt);if(Ft=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,Ft)wt.addToRenderList(x,g);if(this.info.render.frame++,W===!0)qt.beginShadows();let N=p.state.shadowsArray;if(ft.render(N,g,A),W===!0)qt.endShadows();if(this.info.autoReset===!0)this.info.reset();let U=x.opaque,D=x.transmissive;if(p.setupLights(),A.isArrayCamera){let tt=A.cameras;if(D.length>0)for(let st=0,Et=tt.length;st<Et;st++){let It=tt[st];Ur(U,D,g,It)}if(Ft)wt.render(g);for(let st=0,Et=tt.length;st<Et;st++){let It=tt[st];vs(x,g,It,It.viewport)}}else{if(D.length>0)Ur(U,D,g,A);if(Ft)wt.render(g);vs(x,g,A)}if(T!==null)$t.updateMultisampleRenderTarget(T),$t.updateRenderTargetMipmap(T);if(g.isScene===!0)g.onAfterRender(y,g,A);if(Ht.resetDefaultState(),L=-1,b=null,v.pop(),v.length>0){if(p=v[v.length-1],W===!0)qt.setGlobalState(y.clippingPlanes,p.state.camera)}else p=null;if(m.pop(),m.length>0)x=m[m.length-1];else x=null};function er(g,A,N,U){if(g.visible===!1)return;if(g.layers.test(A.layers)){if(g.isGroup)N=g.renderOrder;else if(g.isLOD){if(g.autoUpdate===!0)g.update(A)}else if(g.isLight){if(p.pushLight(g),g.castShadow)p.pushShadow(g)}else if(g.isSprite){if(!g.frustumCulled||j.intersectsSprite(g)){if(U)Zt.setFromMatrixPosition(g.matrixWorld).applyMatrix4(at);let st=ht.update(g),Et=g.material;if(Et.visible)x.push(g,st,Et,N,Zt.z,null)}}else if(g.isMesh||g.isLine||g.isPoints){if(!g.frustumCulled||j.intersectsObject(g)){let st=ht.update(g),Et=g.material;if(U){if(g.boundingSphere!==void 0){if(g.boundingSphere===null)g.computeBoundingSphere();Zt.copy(g.boundingSphere.center)}else{if(st.boundingSphere===null)st.computeBoundingSphere();Zt.copy(st.boundingSphere.center)}Zt.applyMatrix4(g.matrixWorld).applyMatrix4(at)}if(Array.isArray(Et)){let It=st.groups;for(let Wt=0,zt=It.length;Wt<zt;Wt++){let Rt=It[Wt],pe=Et[Rt.materialIndex];if(pe&&pe.visible)x.push(g,st,pe,N,Zt.z,Rt)}}else if(Et.visible)x.push(g,st,Et,N,Zt.z,null)}}}let tt=g.children;for(let st=0,Et=tt.length;st<Et;st++)er(tt[st],A,N,U)}function vs(g,A,N,U){let{opaque:D,transmissive:tt,transparent:st}=g;if(p.setupLightsView(N),W===!0)qt.setGlobalState(y.clippingPlanes,N);if(U)At.viewport(S.copy(U));if(D.length>0)bs(D,A,N);if(tt.length>0)bs(tt,A,N);if(st.length>0)bs(st,A,N);At.buffers.depth.setTest(!0),At.buffers.depth.setMask(!0),At.buffers.color.setMask(!0),At.setPolygonOffset(!1)}function Ur(g,A,N,U){if((N.isScene===!0?N.overrideMaterial:null)!==null)return;if(p.state.transmissionRenderTarget[U.id]===void 0)p.state.transmissionRenderTarget[U.id]=new ii(1,1,{generateMipmaps:!0,type:Kt.has("EXT_color_buffer_half_float")||Kt.has("EXT_color_buffer_float")?1016:1009,minFilter:1008,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:me.workingColorSpace});let tt=p.state.transmissionRenderTarget[U.id],st=U.viewport||S;tt.setSize(st.z,st.w);let Et=y.getRenderTarget();if(y.setRenderTarget(tt),y.getClearColor(z),H=y.getClearAlpha(),H<1)y.setClearColor(16777215,0.5);if(y.clear(),Ft)wt.render(N);let It=y.toneMapping;y.toneMapping=0;let Wt=U.viewport;if(U.viewport!==void 0)U.viewport=void 0;if(p.setupLightsView(U),W===!0)qt.setGlobalState(y.clippingPlanes,U);if(bs(g,N,U),$t.updateMultisampleRenderTarget(tt),$t.updateRenderTargetMipmap(tt),Kt.has("WEBGL_multisampled_render_to_texture")===!1){let zt=!1;for(let Rt=0,pe=A.length;Rt<pe;Rt++){let Se=A[Rt],{object:Ce,geometry:qe,material:_e,group:Lt}=Se;if(_e.side===2&&Ce.layers.test(U.layers)){let Zn=_e.side;_e.side=1,_e.needsUpdate=!0,Nr(Ce,N,U,qe,_e,Lt),_e.side=Zn,_e.needsUpdate=!0,zt=!0}}if(zt===!0)$t.updateMultisampleRenderTarget(tt),$t.updateRenderTargetMipmap(tt)}if(y.setRenderTarget(Et),y.setClearColor(z,H),Wt!==void 0)U.viewport=Wt;y.toneMapping=It}function bs(g,A,N){let U=A.isScene===!0?A.overrideMaterial:null;for(let D=0,tt=g.length;D<tt;D++){let st=g[D],{object:Et,geometry:It}=st,Wt=U===null?st.material:U,zt=st.group;if(Et.layers.test(N.layers))Nr(Et,A,N,It,Wt,zt)}}function Nr(g,A,N,U,D,tt){if(g.onBeforeRender(y,A,N,U,D,tt),g.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,g.matrixWorld),g.normalMatrix.getNormalMatrix(g.modelViewMatrix),D.onBeforeRender(y,A,N,U,g,tt),D.transparent===!0&&D.side===2&&D.forceSinglePass===!1)D.side=1,D.needsUpdate=!0,y.renderBufferDirect(N,A,U,D,g,tt),D.side=0,D.needsUpdate=!0,y.renderBufferDirect(N,A,U,D,g,tt),D.side=2;else y.renderBufferDirect(N,A,U,D,g,tt);g.onAfterRender(y,A,N,U,D,tt)}function Zi(g,A,N){if(A.isScene!==!0)A=kt;let U=Nt.get(g),D=p.state.lights,tt=p.state.shadowsArray,st=D.state.version,Et=Q.getParameters(g,D.state,tt,A,N),It=Q.getProgramCacheKey(Et),Wt=U.programs;if(U.environment=g.isMeshStandardMaterial?A.environment:null,U.fog=A.fog,U.envMap=(g.isMeshStandardMaterial?M:I).get(g.envMap||U.environment),U.envMapRotation=U.environment!==null&&g.envMap===null?A.environmentRotation:g.envMapRotation,Wt===void 0)g.addEventListener("dispose",xt),Wt=new Map,U.programs=Wt;let zt=Wt.get(It);if(zt!==void 0){if(U.currentProgram===zt&&U.lightsStateVersion===st)return kr(g,Et),zt}else Et.uniforms=Q.getUniforms(g),g.onBeforeCompile(Et,y),zt=Q.acquireProgram(Et,It),Wt.set(It,zt),U.uniforms=Et.uniforms;let Rt=U.uniforms;if(!g.isShaderMaterial&&!g.isRawShaderMaterial||g.clipping===!0)Rt.clippingPlanes=qt.uniform;if(kr(g,Et),U.needsLights=J(g),U.lightsStateVersion=st,U.needsLights)Rt.ambientLightColor.value=D.state.ambient,Rt.lightProbe.value=D.state.probe,Rt.directionalLights.value=D.state.directional,Rt.directionalLightShadows.value=D.state.directionalShadow,Rt.spotLights.value=D.state.spot,Rt.spotLightShadows.value=D.state.spotShadow,Rt.rectAreaLights.value=D.state.rectArea,Rt.ltc_1.value=D.state.rectAreaLTC1,Rt.ltc_2.value=D.state.rectAreaLTC2,Rt.pointLights.value=D.state.point,Rt.pointLightShadows.value=D.state.pointShadow,Rt.hemisphereLights.value=D.state.hemi,Rt.directionalShadowMap.value=D.state.directionalShadowMap,Rt.directionalShadowMatrix.value=D.state.directionalShadowMatrix,Rt.spotShadowMap.value=D.state.spotShadowMap,Rt.spotLightMatrix.value=D.state.spotLightMatrix,Rt.spotLightMap.value=D.state.spotLightMap,Rt.pointShadowMap.value=D.state.pointShadowMap,Rt.pointShadowMatrix.value=D.state.pointShadowMatrix;return U.currentProgram=zt,U.uniformsList=null,zt}function Ss(g){if(g.uniformsList===null){let A=g.currentProgram.getUniforms();g.uniformsList=hr.seqWithValue(A.seq,g.uniforms)}return g.uniformsList}function kr(g,A){let N=Nt.get(g);N.outputColorSpace=A.outputColorSpace,N.batching=A.batching,N.batchingColor=A.batchingColor,N.instancing=A.instancing,N.instancingColor=A.instancingColor,N.instancingMorph=A.instancingMorph,N.skinning=A.skinning,N.morphTargets=A.morphTargets,N.morphNormals=A.morphNormals,N.morphColors=A.morphColors,N.morphTargetsCount=A.morphTargetsCount,N.numClippingPlanes=A.numClippingPlanes,N.numIntersection=A.numClipIntersection,N.vertexAlphas=A.vertexAlphas,N.vertexTangents=A.vertexTangents,N.toneMapping=A.toneMapping}function Va(g,A,N,U,D){if(A.isScene!==!0)A=kt;$t.resetTextureUnits();let tt=A.fog,st=U.isMeshStandardMaterial?A.environment:null,Et=T===null?y.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:"srgb-linear",It=(U.isMeshStandardMaterial?M:I).get(U.envMap||st),Wt=U.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,zt=!!N.attributes.tangent&&(!!U.normalMap||U.anisotropy>0),Rt=!!N.morphAttributes.position,pe=!!N.morphAttributes.normal,Se=!!N.morphAttributes.color,Ce=0;if(U.toneMapped){if(T===null||T.isXRRenderTarget===!0)Ce=y.toneMapping}let qe=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,_e=qe!==void 0?qe.length:0,Lt=Nt.get(U),Zn=p.state.lights;if(W===!0){if(Mt===!0||g!==b){let ce=g===b&&U.id===L;qt.setState(U,g,ce)}}let xe=!1;if(U.version===Lt.__version){if(Lt.needsLights&&Lt.lightsStateVersion!==Zn.state.version)xe=!0;else if(Lt.outputColorSpace!==Et)xe=!0;else if(D.isBatchedMesh&&Lt.batching===!1)xe=!0;else if(!D.isBatchedMesh&&Lt.batching===!0)xe=!0;else if(D.isBatchedMesh&&Lt.batchingColor===!0&&D.colorTexture===null)xe=!0;else if(D.isBatchedMesh&&Lt.batchingColor===!1&&D.colorTexture!==null)xe=!0;else if(D.isInstancedMesh&&Lt.instancing===!1)xe=!0;else if(!D.isInstancedMesh&&Lt.instancing===!0)xe=!0;else if(D.isSkinnedMesh&&Lt.skinning===!1)xe=!0;else if(!D.isSkinnedMesh&&Lt.skinning===!0)xe=!0;else if(D.isInstancedMesh&&Lt.instancingColor===!0&&D.instanceColor===null)xe=!0;else if(D.isInstancedMesh&&Lt.instancingColor===!1&&D.instanceColor!==null)xe=!0;else if(D.isInstancedMesh&&Lt.instancingMorph===!0&&D.morphTexture===null)xe=!0;else if(D.isInstancedMesh&&Lt.instancingMorph===!1&&D.morphTexture!==null)xe=!0;else if(Lt.envMap!==It)xe=!0;else if(U.fog===!0&&Lt.fog!==tt)xe=!0;else if(Lt.numClippingPlanes!==void 0&&(Lt.numClippingPlanes!==qt.numPlanes||Lt.numIntersection!==qt.numIntersection))xe=!0;else if(Lt.vertexAlphas!==Wt)xe=!0;else if(Lt.vertexTangents!==zt)xe=!0;else if(Lt.morphTargets!==Rt)xe=!0;else if(Lt.morphNormals!==pe)xe=!0;else if(Lt.morphColors!==Se)xe=!0;else if(Lt.toneMapping!==Ce)xe=!0;else if(Lt.morphTargetsCount!==_e)xe=!0}else xe=!0,Lt.__version=U.version;let Pn=Lt.currentProgram;if(xe===!0)Pn=Zi(U,A,D);let di=!1,dn=!1,fi=!1,Te=Pn.getUniforms(),Y=Lt.uniforms;if(At.useProgram(Pn.program))di=!0,dn=!0,fi=!0;if(U.id!==L)L=U.id,dn=!0;if(di||b!==g){if(At.buffers.depth.getReversed())mt.copy(g.projectionMatrix),Vu(mt),Xu(mt),Te.setValue(k,"projectionMatrix",mt);else Te.setValue(k,"projectionMatrix",g.projectionMatrix);Te.setValue(k,"viewMatrix",g.matrixWorldInverse);let je=Te.map.cameraPosition;if(je!==void 0)je.setValue(k,_t.setFromMatrixPosition(g.matrixWorld));if(oe.logarithmicDepthBuffer)Te.setValue(k,"logDepthBufFC",2/(Math.log(g.far+1)/Math.LN2));if(U.isMeshPhongMaterial||U.isMeshToonMaterial||U.isMeshLambertMaterial||U.isMeshBasicMaterial||U.isMeshStandardMaterial||U.isShaderMaterial)Te.setValue(k,"isOrthographic",g.isOrthographicCamera===!0);if(b!==g)b=g,dn=!0,fi=!0}if(D.isSkinnedMesh){Te.setOptional(k,D,"bindMatrix"),Te.setOptional(k,D,"bindMatrixInverse");let ce=D.skeleton;if(ce){if(ce.boneTexture===null)ce.computeBoneTexture();Te.setValue(k,"boneTexture",ce.boneTexture,$t)}}if(D.isBatchedMesh){if(Te.setOptional(k,D,"batchingTexture"),Te.setValue(k,"batchingTexture",D._matricesTexture,$t),Te.setOptional(k,D,"batchingIdTexture"),Te.setValue(k,"batchingIdTexture",D._indirectTexture,$t),Te.setOptional(k,D,"batchingColorTexture"),D._colorsTexture!==null)Te.setValue(k,"batchingColorTexture",D._colorsTexture,$t)}let le=N.morphAttributes;if(le.position!==void 0||le.normal!==void 0||le.color!==void 0)ae.update(D,N,Pn);if(dn||Lt.receiveShadow!==D.receiveShadow)Lt.receiveShadow=D.receiveShadow,Te.setValue(k,"receiveShadow",D.receiveShadow);if(U.isMeshGouraudMaterial&&U.envMap!==null)Y.envMap.value=It,Y.flipEnvMap.value=It.isCubeTexture&&It.isRenderTargetTexture===!1?-1:1;if(U.isMeshStandardMaterial&&U.envMap===null&&A.environment!==null)Y.envMapIntensity.value=A.environmentIntensity;if(dn){if(Te.setValue(k,"toneMappingExposure",y.toneMappingExposure),Lt.needsLights)Xa(Y,fi);if(tt&&U.fog===!0)Pt.refreshFogUniforms(Y,tt);Pt.refreshMaterialUniforms(Y,U,Z,V,p.state.transmissionRenderTarget[g.id]),hr.upload(k,Ss(Lt),Y,$t)}if(U.isShaderMaterial&&U.uniformsNeedUpdate===!0)hr.upload(k,Ss(Lt),Y,$t),U.uniformsNeedUpdate=!1;if(U.isSpriteMaterial)Te.setValue(k,"center",D.center);if(Te.setValue(k,"modelViewMatrix",D.modelViewMatrix),Te.setValue(k,"normalMatrix",D.normalMatrix),Te.setValue(k,"modelMatrix",D.matrixWorld),U.isShaderMaterial||U.isRawShaderMaterial){let ce=U.uniformsGroups;for(let je=0,Ie=ce.length;je<Ie;je++){let Ot=ce[je];Re.update(Ot,Pn),Re.bind(Ot,Pn)}}return Pn}function Xa(g,A){g.ambientLightColor.needsUpdate=A,g.lightProbe.needsUpdate=A,g.directionalLights.needsUpdate=A,g.directionalLightShadows.needsUpdate=A,g.pointLights.needsUpdate=A,g.pointLightShadows.needsUpdate=A,g.spotLights.needsUpdate=A,g.spotLightShadows.needsUpdate=A,g.rectAreaLights.needsUpdate=A,g.hemisphereLights.needsUpdate=A}function J(g){return g.isMeshLambertMaterial||g.isMeshToonMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isShadowMaterial||g.isShaderMaterial&&g.lights===!0}if(this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(g,A,N){Nt.get(g.texture).__webglTexture=A,Nt.get(g.depthTexture).__webglTexture=N;let U=Nt.get(g);if(U.__hasExternalTextures=!0,U.__autoAllocateDepthBuffer=N===void 0,!U.__autoAllocateDepthBuffer){if(Kt.has("WEBGL_multisampled_render_to_texture")===!0)console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),U.__useRenderToTexture=!1}},this.setRenderTargetFramebuffer=function(g,A){let N=Nt.get(g);N.__webglFramebuffer=A,N.__useDefaultFramebuffer=A===void 0},this.setRenderTarget=function(g,A=0,N=0){T=g,R=A,E=N;let U=!0,D=null,tt=!1,st=!1;if(g){let It=Nt.get(g);if(It.__useDefaultFramebuffer!==void 0)At.bindFramebuffer(k.FRAMEBUFFER,null),U=!1;else if(It.__webglFramebuffer===void 0)$t.setupRenderTarget(g);else if(It.__hasExternalTextures)$t.rebindTextures(g,Nt.get(g.texture).__webglTexture,Nt.get(g.depthTexture).__webglTexture);else if(g.depthBuffer){let Rt=g.depthTexture;if(It.__boundDepthTexture!==Rt){if(Rt!==null&&Nt.has(Rt)&&(g.width!==Rt.image.width||g.height!==Rt.image.height))throw Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");$t.setupDepthRenderbuffer(g)}}let Wt=g.texture;if(Wt.isData3DTexture||Wt.isDataArrayTexture||Wt.isCompressedArrayTexture)st=!0;let zt=Nt.get(g).__webglFramebuffer;if(g.isWebGLCubeRenderTarget){if(Array.isArray(zt[A]))D=zt[A][N];else D=zt[A];tt=!0}else if(g.samples>0&&$t.useMultisampledRTT(g)===!1)D=Nt.get(g).__webglMultisampledFramebuffer;else if(Array.isArray(zt))D=zt[N];else D=zt;S.copy(g.viewport),C.copy(g.scissor),G=g.scissorTest}else S.copy(et).multiplyScalar(Z).floor(),C.copy(pt).multiplyScalar(Z).floor(),G=bt;if(At.bindFramebuffer(k.FRAMEBUFFER,D)&&U)At.drawBuffers(g,D);if(At.viewport(S),At.scissor(C),At.setScissorTest(G),tt){let It=Nt.get(g.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+A,It.__webglTexture,N)}else if(st){let It=Nt.get(g.texture),Wt=A||0;k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,It.__webglTexture,N||0,Wt)}L=-1},this.readRenderTargetPixels=function(g,A,N,U,D,tt,st){if(!(g&&g.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=Nt.get(g).__webglFramebuffer;if(g.isWebGLCubeRenderTarget&&st!==void 0)Et=Et[st];if(Et){At.bindFramebuffer(k.FRAMEBUFFER,Et);try{let It=g.texture,{format:Wt,type:zt}=It;if(!oe.textureFormatReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!oe.textureTypeReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(A>=0&&A<=g.width-U&&(N>=0&&N<=g.height-D))k.readPixels(A,N,U,D,Yt.convert(Wt),Yt.convert(zt),tt)}finally{let It=T!==null?Nt.get(T).__webglFramebuffer:null;At.bindFramebuffer(k.FRAMEBUFFER,It)}}},this.readRenderTargetPixelsAsync=async function(g,A,N,U,D,tt,st){if(!(g&&g.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=Nt.get(g).__webglFramebuffer;if(g.isWebGLCubeRenderTarget&&st!==void 0)Et=Et[st];if(Et){let It=g.texture,{format:Wt,type:zt}=It;if(!oe.textureFormatReadable(Wt))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!oe.textureTypeReadable(zt))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(A>=0&&A<=g.width-U&&(N>=0&&N<=g.height-D)){At.bindFramebuffer(k.FRAMEBUFFER,Et);let Rt=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Rt),k.bufferData(k.PIXEL_PACK_BUFFER,tt.byteLength,k.STREAM_READ),k.readPixels(A,N,U,D,Yt.convert(Wt),Yt.convert(zt),0);let pe=T!==null?Nt.get(T).__webglFramebuffer:null;At.bindFramebuffer(k.FRAMEBUFFER,pe);let Se=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Wu(k,Se,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Rt),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,tt),k.deleteBuffer(Rt),k.deleteSync(Se),tt}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(g,A=null,N=0){if(g.isTexture!==!0)lr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),A=arguments[0]||null,g=arguments[1];let U=Math.pow(2,-N),D=Math.floor(g.image.width*U),tt=Math.floor(g.image.height*U),st=A!==null?A.x:0,Et=A!==null?A.y:0;$t.setTexture2D(g,0),k.copyTexSubImage2D(k.TEXTURE_2D,N,0,0,st,Et,D,tt),At.unbindTexture()},this.copyTextureToTexture=function(g,A,N=null,U=null,D=0){if(g.isTexture!==!0)lr("WebGLRenderer: copyTextureToTexture function signature has changed."),U=arguments[0]||null,g=arguments[1],A=arguments[2],D=arguments[3]||0,N=null;let tt,st,Et,It,Wt,zt,Rt,pe,Se,Ce=g.isCompressedTexture?g.mipmaps[D]:g.image;if(N!==null)tt=N.max.x-N.min.x,st=N.max.y-N.min.y,Et=N.isBox3?N.max.z-N.min.z:1,It=N.min.x,Wt=N.min.y,zt=N.isBox3?N.min.z:0;else tt=Ce.width,st=Ce.height,Et=Ce.depth||1,It=0,Wt=0,zt=0;if(U!==null)Rt=U.x,pe=U.y,Se=U.z;else Rt=0,pe=0,Se=0;let qe=Yt.convert(A.format),_e=Yt.convert(A.type),Lt;if(A.isData3DTexture)$t.setTexture3D(A,0),Lt=k.TEXTURE_3D;else if(A.isDataArrayTexture||A.isCompressedArrayTexture)$t.setTexture2DArray(A,0),Lt=k.TEXTURE_2D_ARRAY;else $t.setTexture2D(A,0),Lt=k.TEXTURE_2D;k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,A.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,A.unpackAlignment);let Zn=k.getParameter(k.UNPACK_ROW_LENGTH),xe=k.getParameter(k.UNPACK_IMAGE_HEIGHT),Pn=k.getParameter(k.UNPACK_SKIP_PIXELS),di=k.getParameter(k.UNPACK_SKIP_ROWS),dn=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,Ce.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Ce.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,It),k.pixelStorei(k.UNPACK_SKIP_ROWS,Wt),k.pixelStorei(k.UNPACK_SKIP_IMAGES,zt);let fi=g.isDataArrayTexture||g.isData3DTexture,Te=A.isDataArrayTexture||A.isData3DTexture;if(g.isRenderTargetTexture||g.isDepthTexture){let Y=Nt.get(g),le=Nt.get(A),ce=Nt.get(Y.__renderTarget),je=Nt.get(le.__renderTarget);At.bindFramebuffer(k.READ_FRAMEBUFFER,ce.__webglFramebuffer),At.bindFramebuffer(k.DRAW_FRAMEBUFFER,je.__webglFramebuffer);for(let Ie=0;Ie<Et;Ie++){if(fi)k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Nt.get(g).__webglTexture,D,zt+Ie);if(g.isDepthTexture){if(Te)k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Nt.get(A).__webglTexture,D,Se+Ie);k.blitFramebuffer(It,Wt,tt,st,Rt,pe,tt,st,k.DEPTH_BUFFER_BIT,k.NEAREST)}else if(Te)k.copyTexSubImage3D(Lt,D,Rt,pe,Se+Ie,It,Wt,tt,st);else k.copyTexSubImage2D(Lt,D,Rt,pe,Se+Ie,It,Wt,tt,st)}At.bindFramebuffer(k.READ_FRAMEBUFFER,null),At.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(Te)if(g.isDataTexture||g.isData3DTexture)k.texSubImage3D(Lt,D,Rt,pe,Se,tt,st,Et,qe,_e,Ce.data);else if(A.isCompressedArrayTexture)k.compressedTexSubImage3D(Lt,D,Rt,pe,Se,tt,st,Et,qe,Ce.data);else k.texSubImage3D(Lt,D,Rt,pe,Se,tt,st,Et,qe,_e,Ce);else if(g.isDataTexture)k.texSubImage2D(k.TEXTURE_2D,D,Rt,pe,tt,st,qe,_e,Ce.data);else if(g.isCompressedTexture)k.compressedTexSubImage2D(k.TEXTURE_2D,D,Rt,pe,Ce.width,Ce.height,qe,Ce.data);else k.texSubImage2D(k.TEXTURE_2D,D,Rt,pe,tt,st,qe,_e,Ce);if(k.pixelStorei(k.UNPACK_ROW_LENGTH,Zn),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,xe),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Pn),k.pixelStorei(k.UNPACK_SKIP_ROWS,di),k.pixelStorei(k.UNPACK_SKIP_IMAGES,dn),D===0&&A.generateMipmaps)k.generateMipmap(Lt);At.unbindTexture()},this.copyTextureToTexture3D=function(g,A,N=null,U=null,D=0){if(g.isTexture!==!0)lr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),N=arguments[0]||null,U=arguments[1]||null,g=arguments[2],A=arguments[3],D=arguments[4]||0;return lr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(g,A,N,U,D)},this.initRenderTarget=function(g){if(Nt.get(g).__webglFramebuffer===void 0)$t.setupRenderTarget(g)},this.initTexture=function(g){if(g.isCubeTexture)$t.setTextureCube(g,0);else if(g.isData3DTexture)$t.setTexture3D(g,0);else if(g.isDataArrayTexture||g.isCompressedArrayTexture)$t.setTexture2DArray(g,0);else $t.setTexture2D(g,0);At.unbindTexture()},this.resetState=function(){R=0,E=0,T=null,At.reset(),Ht.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return 2000}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=me._getDrawingBufferColorSpace(t),e.unpackColorSpace=me._getUnpackColorSpace()}}class pr extends cn{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mn,this.environmentIntensity=1,this.environmentRotation=new Mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){if(super.copy(t,e),t.background!==null)this.background=t.background.clone();if(t.environment!==null)this.environment=t.environment.clone();if(t.fog!==null)this.fog=t.fog.clone();if(this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null)this.overrideMaterial=t.overrideMaterial.clone();return this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);if(this.fog!==null)e.object.fog=this.fog.toJSON();if(this.backgroundBlurriness>0)e.object.backgroundBlurriness=this.backgroundBlurriness;if(this.backgroundIntensity!==1)e.object.backgroundIntensity=this.backgroundIntensity;if(e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1)e.object.environmentIntensity=this.environmentIntensity;return e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Xo extends gn{constructor(t,e){super({width:t,height:e});this.isFramebufferTexture=!0,this.magFilter=1003,this.minFilter=1003,this.generateMipmaps=!1,this.needsUpdate=!0}}class ua extends gn{constructor(t,e,n,i,s,r,o,a,c){super(t,e,n,i,s,r,o,a,c);this.isCanvasTexture=!0,this.needsUpdate=!0}}class ph{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),s=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),i=0,s=n.length,r;if(e)r=e;else r=t*n[s-1];let o=0,a=s-1,c;while(o<=a)if(i=Math.floor(o+(a-o)/2),c=n[i]-r,c<0)o=i+1;else if(c>0)a=i-1;else{a=i;break}if(i=a,n[i]===r)return i/(s-1);let l=n[i],u=n[i+1]-l,d=(r-l)/u;return(i+d)/(s-1)}getTangent(t,e){let i=t-0.0001,s=t+0.0001;if(i<0)i=0;if(s>1)s=1;let r=this.getPoint(i),o=this.getPoint(s),a=e||(r.isVector2?new ie:new F);return a.copy(o).sub(r).normalize(),a}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new F,i=[],s=[],r=[],o=new F,a=new ne;for(let d=0;d<=t;d++){let f=d/t;i[d]=this.getTangentAt(f,new F)}s[0]=new F,r[0]=new F;let c=Number.MAX_VALUE,l=Math.abs(i[0].x),h=Math.abs(i[0].y),u=Math.abs(i[0].z);if(l<=c)c=l,n.set(1,0,0);if(h<=c)c=h,n.set(0,1,0);if(u<=c)n.set(0,0,1);o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),r[0].crossVectors(i[0],s[0]);for(let d=1;d<=t;d++){if(s[d]=s[d-1].clone(),r[d]=r[d-1].clone(),o.crossVectors(i[d-1],i[d]),o.length()>Number.EPSILON){o.normalize();let f=Math.acos(mn(i[d-1].dot(i[d]),-1,1));s[d].applyMatrix4(a.makeRotationAxis(o,f))}r[d].crossVectors(i[d],s[d])}if(e===!0){let d=Math.acos(mn(s[0].dot(s[t]),-1,1));if(d/=t,i[0].dot(o.crossVectors(s[0],s[t]))>0)d=-d;for(let f=1;f<=t;f++)s[f].applyMatrix4(a.makeRotationAxis(i[f],d*f)),r[f].crossVectors(i[f],s[f])}return{tangents:i,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}function qo(){let t=0,e=0,n=0,i=0;function s(r,o,a,c){t=r,e=a,n=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return t+e*r+n*o+i*a}}}var ia=new F,bo=new qo,So=new qo,Mo=new qo;class mr extends ph{constructor(t=[],e=!1,n="centripetal",i=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new F){let n=e,i=this.points,s=i.length,r=(s-(this.closed?0:1))*t,o=Math.floor(r),a=r-o;if(this.closed)o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s;else if(a===0&&o===s-1)o=s-2,a=1;let c,l;if(this.closed||o>0)c=i[(o-1)%s];else ia.subVectors(i[0],i[1]).add(i[0]),c=ia;let h=i[o%s],u=i[(o+1)%s];if(this.closed||o+2<s)l=i[(o+2)%s];else ia.subVectors(i[s-1],i[s-2]).add(i[s-1]),l=ia;if(this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?0.5:0.25,f=Math.pow(c.distanceToSquared(h),d),_=Math.pow(h.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(l),d);if(_<0.0001)_=1;if(f<0.0001)f=_;if(x<0.0001)x=_;bo.initNonuniformCatmullRom(c.x,h.x,u.x,l.x,f,_,x),So.initNonuniformCatmullRom(c.y,h.y,u.y,l.y,f,_,x),Mo.initNonuniformCatmullRom(c.z,h.z,u.z,l.z,f,_,x)}else if(this.curveType==="catmullrom")bo.initCatmullRom(c.x,h.x,u.x,l.x,this.tension),So.initCatmullRom(c.y,h.y,u.y,l.y,this.tension),Mo.initCatmullRom(c.z,h.z,u.z,l.z,this.tension);return n.set(bo.calc(a),So.calc(a),Mo.calc(a)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new F().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}class Gs extends hn{constructor(t=1,e=1,n=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a};let c=this;i=Math.floor(i),s=Math.floor(s);let l=[],h=[],u=[],d=[],f=0,_=[],x=n/2,p=0;if(m(),r===!1){if(t>0)v(!0);if(e>0)v(!1)}this.setIndex(l),this.setAttribute("position",new ve(h,3)),this.setAttribute("normal",new ve(u,3)),this.setAttribute("uv",new ve(d,2));function m(){let y=new F,w=new F,R=0,E=(e-t)/n;for(let T=0;T<=s;T++){let L=[],b=T/s,S=b*(e-t)+t;for(let C=0;C<=i;C++){let G=C/i,z=G*a+o,H=Math.sin(z),q=Math.cos(z);w.x=S*H,w.y=-b*n+x,w.z=S*q,h.push(w.x,w.y,w.z),y.set(H,E,q).normalize(),u.push(y.x,y.y,y.z),d.push(G,1-b),L.push(f++)}_.push(L)}for(let T=0;T<i;T++)for(let L=0;L<s;L++){let b=_[L][T],S=_[L+1][T],C=_[L+1][T+1],G=_[L][T+1];if(t>0||L!==0)l.push(b,S,G),R+=3;if(e>0||L!==s-1)l.push(S,C,G),R+=3}c.addGroup(p,R,0),p+=R}function v(y){let w=f,R=new ie,E=new F,T=0,L=y===!0?t:e,b=y===!0?1:-1;for(let C=1;C<=i;C++)h.push(0,x*b,0),u.push(0,b,0),d.push(0.5,0.5),f++;let S=f;for(let C=0;C<=i;C++){let z=C/i*a+o,H=Math.cos(z),q=Math.sin(z);E.x=L*q,E.y=x*b,E.z=L*H,h.push(E.x,E.y,E.z),u.push(0,b,0),R.x=H*0.5+0.5,R.y=q*0.5*b+0.5,d.push(R.x,R.y),f++}for(let C=0;C<i;C++){let G=w+C,z=S+C;if(y===!0)l.push(z,z+1,G);else l.push(z+1,z,G);T+=3}c.addGroup(p,T,y===!0?1:2),p+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Gs(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class da extends Gs{constructor(t=1,e=1,n=32,i=1,s=!1,r=0,o=Math.PI*2){super(0,t,e,n,i,s,r,o);this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:r,thetaLength:o}}static fromJSON(t){return new da(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Yo extends hn{constructor(t=[],e=[],n=1,i=0){super();this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let s=[],r=[];if(o(i),c(n),l(),this.setAttribute("position",new ve(s,3)),this.setAttribute("normal",new ve(s.slice(),3)),this.setAttribute("uv",new ve(r,2)),i===0)this.computeVertexNormals();else this.normalizeNormals();function o(m){let v=new F,y=new F,w=new F;for(let R=0;R<e.length;R+=3)d(e[R+0],v),d(e[R+1],y),d(e[R+2],w),a(v,y,w,m)}function a(m,v,y,w){let R=w+1,E=[];for(let T=0;T<=R;T++){E[T]=[];let L=m.clone().lerp(y,T/R),b=v.clone().lerp(y,T/R),S=R-T;for(let C=0;C<=S;C++)if(C===0&&T===R)E[T][C]=L;else E[T][C]=L.clone().lerp(b,C/S)}for(let T=0;T<R;T++)for(let L=0;L<2*(R-T)-1;L++){let b=Math.floor(L/2);if(L%2===0)u(E[T][b+1]),u(E[T+1][b]),u(E[T][b]);else u(E[T][b+1]),u(E[T+1][b+1]),u(E[T+1][b])}}function c(m){let v=new F;for(let y=0;y<s.length;y+=3)v.x=s[y+0],v.y=s[y+1],v.z=s[y+2],v.normalize().multiplyScalar(m),s[y+0]=v.x,s[y+1]=v.y,s[y+2]=v.z}function l(){let m=new F;for(let v=0;v<s.length;v+=3){m.x=s[v+0],m.y=s[v+1],m.z=s[v+2];let y=x(m)/2/Math.PI+0.5,w=p(m)/Math.PI+0.5;r.push(y,1-w)}f(),h()}function h(){for(let m=0;m<r.length;m+=6){let v=r[m+0],y=r[m+2],w=r[m+4],R=Math.max(v,y,w),E=Math.min(v,y,w);if(R>0.9&&E<0.1){if(v<0.2)r[m+0]+=1;if(y<0.2)r[m+2]+=1;if(w<0.2)r[m+4]+=1}}}function u(m){s.push(m.x,m.y,m.z)}function d(m,v){let y=m*3;v.x=t[y+0],v.y=t[y+1],v.z=t[y+2]}function f(){let m=new F,v=new F,y=new F,w=new F,R=new ie,E=new ie,T=new ie;for(let L=0,b=0;L<s.length;L+=9,b+=6){m.set(s[L+0],s[L+1],s[L+2]),v.set(s[L+3],s[L+4],s[L+5]),y.set(s[L+6],s[L+7],s[L+8]),R.set(r[b+0],r[b+1]),E.set(r[b+2],r[b+3]),T.set(r[b+4],r[b+5]),w.copy(m).add(v).add(y).divideScalar(3);let S=x(w);_(R,b+0,m,S),_(E,b+2,v,S),_(T,b+4,y,S)}}function _(m,v,y,w){if(w<0&&m.x===1)r[v]=m.x-1;if(y.x===0&&y.z===0)r[v]=w/2/Math.PI+0.5}function x(m){return Math.atan2(m.z,-m.x)}function p(m){return Math.atan2(-m.y,Math.sqrt(m.x*m.x+m.z*m.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Yo(t.vertices,t.indices,t.radius,t.details)}}class fa extends Yo{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,t,e);this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new fa(t.radius,t.detail)}}class rn extends hn{constructor(t=1,e=0.4,n=12,i=48,s=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);let r=[],o=[],a=[],c=[],l=new F,h=new F,u=new F;for(let d=0;d<=n;d++)for(let f=0;f<=i;f++){let _=f/i*s,x=d/n*Math.PI*2;h.x=(t+e*Math.cos(x))*Math.cos(_),h.y=(t+e*Math.cos(x))*Math.sin(_),h.z=e*Math.sin(x),o.push(h.x,h.y,h.z),l.x=t*Math.cos(_),l.y=t*Math.sin(_),u.subVectors(h,l).normalize(),a.push(u.x,u.y,u.z),c.push(f/i),c.push(d/n)}for(let d=1;d<=n;d++)for(let f=1;f<=i;f++){let _=(i+1)*d+f-1,x=(i+1)*(d-1)+f-1,p=(i+1)*(d-1)+f,m=(i+1)*d+f;r.push(_,x,m),r.push(x,p,m)}this.setIndex(r),this.setAttribute("position",new ve(o,3)),this.setAttribute("normal",new ve(a,3)),this.setAttribute("uv",new ve(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new rn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class wn extends as{static get type(){return"MeshStandardMaterial"}constructor(t){super();this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new he(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new he(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Zo extends as{static get type(){return"MeshLambertMaterial"}constructor(t){super();this.isMeshLambertMaterial=!0,this.color=new he(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new he(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}function sa(t,e,n){if(!t||!n&&t.constructor===e)return t;if(typeof e.BYTES_PER_ELEMENT==="number")return new e(t);return Array.prototype.slice.call(t)}function z0(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}class gr{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let r;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=e[++n],t<i)break t}r=e.length;break e}if(!(t>=s)){let o=e[1];if(t<o)n=2,s=o;for(let a=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(i=s,s=e[--n-1],t>=s)break t}r=n,n=0;break e}break n}while(n<r){let o=n+r>>>1;if(t<e[o])r=o;else n=o+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let r=0;r!==i;++r)e[r]=n[s+r];return e}interpolate_(){throw Error("call to abstract method")}intervalChanged_(){}}class mh extends gr{constructor(t,e,n,i){super(t,e,n,i);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,r=t+1,o=i[s],a=i[r];if(o===void 0)switch(this.getSettings_().endingStart){case 2401:s=t,o=2*e-n;break;case 2402:s=i.length-2,o=e+i[s]-i[s+1];break;default:s=t,o=n}if(a===void 0)switch(this.getSettings_().endingEnd){case 2401:r=t,a=2*n-e;break;case 2402:r=1,a=n+i[1]-i[0];break;default:r=t-1,a=e}let c=(n-e)*0.5,l=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(a-n),this._offsetPrev=s*l,this._offsetNext=r*l}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=t*o,c=a-o,l=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,d=this._weightNext,f=(n-e)/(i-e),_=f*f,x=_*f,p=-u*x+2*u*_-u*f,m=(1+u)*x+(-1.5-2*u)*_+(-0.5+u)*f+1,v=(-1-d)*x+(1.5+d)*_+0.5*f,y=d*x-d*_;for(let w=0;w!==o;++w)s[w]=p*r[l+w]+m*r[c+w]+v*r[a+w]+y*r[h+w];return s}}class gh extends gr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=t*o,c=a-o,l=(n-e)/(i-e),h=1-l;for(let u=0;u!==o;++u)s[u]=r[c+u]*h+r[a+u]*l;return s}}class _h extends gr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}}class ri{constructor(t,e,n,i){if(t===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=sa(e,this.TimeBufferType),this.values=sa(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:sa(t.times,Array),values:sa(t.values,Array)};let i=t.getInterpolation();if(i!==t.DefaultInterpolation)n.interpolation=i}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new _h(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new gh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new mh(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case 2300:e=this.InterpolantFactoryMethodDiscrete;break;case 2301:e=this.InterpolantFactoryMethodLinear;break;case 2302:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,s=0,r=i-1;while(s!==i&&n[s]<t)++s;while(r!==-1&&n[r]>e)--r;if(++r,s!==0||r!==i){if(s>=r)r=Math.max(r,1),s=r-1;let o=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*o,r*o)}return this}validate(){let t=!0,e=this.getValueSize();if(e-Math.floor(e)!==0)console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1;let n=this.times,i=this.values,s=n.length;if(s===0)console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1;let r=null;for(let o=0;o!==s;o++){let a=n[o];if(typeof a==="number"&&isNaN(a)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,a),t=!1;break}if(r!==null&&r>a){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,a,r),t=!1;break}r=a}if(i!==void 0){if(z0(i))for(let o=0,a=i.length;o!==a;++o){let c=i[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,s=t.length-1,r=1;for(let o=1;o<s;++o){let a=!1,c=t[o],l=t[o+1];if(c!==l&&(o!==1||c!==t[0]))if(!i){let h=o*n,u=h-n,d=h+n;for(let f=0;f!==n;++f){let _=e[h+f];if(_!==e[u+f]||_!==e[d+f]){a=!0;break}}}else a=!0;if(a){if(o!==r){t[r]=t[o];let h=o*n,u=r*n;for(let d=0;d!==n;++d)e[u+d]=e[h+d]}++r}}if(s>0){t[r]=t[s];for(let o=s*n,a=r*n,c=0;c!==n;++c)e[a+c]=e[o+c];++r}if(r!==t.length)this.times=t.slice(0,r),this.values=e.slice(0,r*n);else this.times=t,this.values=e;return this}clone(){let t=this.times.slice(),e=this.values.slice(),i=new this.constructor(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}}ri.prototype.TimeBufferType=Float32Array;ri.prototype.ValueBufferType=Float32Array;ri.prototype.DefaultInterpolation=2301;class Ws extends ri{constructor(t,e,n){super(t,e,n)}}Ws.prototype.ValueTypeName="bool";Ws.prototype.ValueBufferType=Array;Ws.prototype.DefaultInterpolation=2300;Ws.prototype.InterpolantFactoryMethodLinear=void 0;Ws.prototype.InterpolantFactoryMethodSmooth=void 0;class xh extends ri{}xh.prototype.ValueTypeName="color";class yh extends ri{}yh.prototype.ValueTypeName="number";class vh extends gr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=(n-e)/(i-e),c=t*o;for(let l=c+o;c!==l;c+=4)Nn.slerpFlat(s,0,r,c-o,r,c,a);return s}}class $o extends ri{InterpolantFactoryMethodLinear(t){return new vh(this.times,this.values,this.getValueSize(),t)}}$o.prototype.ValueTypeName="quaternion";$o.prototype.InterpolantFactoryMethodSmooth=void 0;class Vs extends ri{constructor(t,e,n){super(t,e,n)}}Vs.prototype.ValueTypeName="string";Vs.prototype.ValueBufferType=Array;Vs.prototype.DefaultInterpolation=2300;Vs.prototype.InterpolantFactoryMethodLinear=void 0;Vs.prototype.InterpolantFactoryMethodSmooth=void 0;class bh extends ri{}bh.prototype.ValueTypeName="vector";class Sh{constructor(t,e,n){let i=this,s=!1,r=0,o=0,a=void 0,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(l){if(o++,s===!1){if(i.onStart!==void 0)i.onStart(l,r,o)}s=!0},this.itemEnd=function(l){if(r++,i.onProgress!==void 0)i.onProgress(l,r,o);if(r===o){if(s=!1,i.onLoad!==void 0)i.onLoad()}},this.itemError=function(l){if(i.onError!==void 0)i.onError(l)},this.resolveURL=function(l){if(a)return a(l);return l},this.setURLModifier=function(l){return a=l,this},this.addHandler=function(l,h){return c.push(l,h),this},this.removeHandler=function(l){let h=c.indexOf(l);if(h!==-1)c.splice(h,2);return this},this.getHandler=function(l){for(let h=0,u=c.length;h<u;h+=2){let d=c[h],f=c[h+1];if(d.global)d.lastIndex=0;if(d.test(l))return f}return null}}}var H0=new Sh;class Mh{constructor(t){this.manager=t!==void 0?t:H0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}Mh.DEFAULT_MATERIAL_NAME="__DEFAULT";class pa extends cn{constructor(t,e=1){super();this.isLight=!0,this.type="Light",this.color=new he(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);if(e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0)e.object.groundColor=this.groundColor.getHex();if(this.distance!==void 0)e.object.distance=this.distance;if(this.angle!==void 0)e.object.angle=this.angle;if(this.decay!==void 0)e.object.decay=this.decay;if(this.penumbra!==void 0)e.object.penumbra=this.penumbra;if(this.shadow!==void 0)e.object.shadow=this.shadow.toJSON();if(this.target!==void 0)e.object.target=this.target.uuid;return e}}class ma extends pa{constructor(t,e,n){super(t,n);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(cn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new he(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}var Eo=new ne,Dc=new F,Uc=new F;class jo{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ie(512,512),this.map=null,this.mapPass=null,this.matrix=new ne,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ca,this._frameExtents=new ie(1,1),this._viewportCount=1,this._viewports=[new Me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Dc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Dc),Uc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Uc),e.updateMatrixWorld(),Eo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Eo),n.set(0.5,0,0,0.5,0,0.5,0,0.5,0,0,0.5,0.5,0,0,0,1),n.multiply(Eo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};if(this.intensity!==1)t.intensity=this.intensity;if(this.bias!==0)t.bias=this.bias;if(this.normalBias!==0)t.normalBias=this.normalBias;if(this.radius!==1)t.radius=this.radius;if(this.mapSize.x!==512||this.mapSize.y!==512)t.mapSize=this.mapSize.toArray();return t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}var Nc=new ne,or=new F,To=new F;class Eh extends jo{constructor(){super(new Sn(90,1,0.5,500));this.isPointLightShadow=!0,this._frameExtents=new ie(4,2),this._viewportCount=6,this._viewports=[new Me(2,1,1,1),new Me(0,1,1,1),new Me(3,1,1,1),new Me(1,1,1,1),new Me(3,0,1,1),new Me(1,0,1,1)],this._cubeDirections=[new F(1,0,0),new F(-1,0,0),new F(0,0,1),new F(0,0,-1),new F(0,1,0),new F(0,-1,0)],this._cubeUps=[new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,0,1),new F(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,i=this.matrix,s=t.distance||n.far;if(s!==n.far)n.far=s,n.updateProjectionMatrix();or.setFromMatrixPosition(t.matrixWorld),n.position.copy(or),To.copy(n.position),To.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(To),n.updateMatrixWorld(),i.makeTranslation(-or.x,-or.y,-or.z),Nc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Nc)}}class Jo extends pa{constructor(t,e,n=0,i=2){super(t,e);this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Eh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Th extends jo{constructor(){super(new fr(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class ga extends pa{constructor(t,e){super(t,e);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(cn.DEFAULT_UP),this.updateMatrix(),this.target=new cn,this.shadow=new Th}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}var Ko="\\[\\]\\.:\\/",G0=new RegExp("["+Ko+"]","g"),Qo="[^"+Ko+"]",W0="[^"+Ko.replace("\\.","")+"]",V0=/((?:WC+[\/:])*)/.source.replace("WC",Qo),X0=/(WCOD+)?/.source.replace("WCOD",W0),q0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Qo),Y0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Qo),Z0=new RegExp("^"+V0+X0+q0+Y0+"$"),$0=["material","materials","bones","map"];class wh{constructor(t,e,n){let i=n||we.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];if(i!==void 0)i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class we{constructor(t,e,n){this.path=e,this.parsedPath=n||we.parseTrackName(e),this.node=we.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){if(!(t&&t.isAnimationObjectGroup))return new we(t,e,n);else return new we.Composite(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(G0,"")}static parseTrackName(t){let e=Z0.exec(t);if(e===null)throw Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);if($0.indexOf(s)!==-1)n.nodeName=n.nodeName.substring(0,i),n.objectName=s}if(n.propertyName===null||n.propertyName.length===0)throw Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let r=0;r<s.length;r++){let o=s[r];if(o.name===e||o.uuid===e)return o;let a=n(o.children);if(a)return a}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,{objectName:n,propertyName:i,propertyIndex:s}=e;if(!t)t=we.findNode(this.rootNode,e.nodeName),this.node=t;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let l=0;l<t.length;l++)if(t[l].name===c){c=l;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let r=t[i];if(r===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;if(this.targetObject=t,t.needsUpdate!==void 0)o=this.Versioning.NeedsUpdate;else if(t.matrixWorldNeedsUpdate!==void 0)o=this.Versioning.MatrixWorldNeedsUpdate;let a=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(t.morphTargetDictionary[s]!==void 0)s=t.morphTargetDictionary[s]}a=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else if(r.fromArray!==void 0&&r.toArray!==void 0)a=this.BindingType.HasFromToArray,this.resolvedProperty=r;else if(Array.isArray(r))a=this.BindingType.EntireArray,this.resolvedProperty=r;else this.propertyName=i;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}we.Composite=wh;we.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};we.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};we.prototype.GetterByBindingType=[we.prototype._getValue_direct,we.prototype._getValue_array,we.prototype._getValue_arrayElement,we.prototype._getValue_toArray];we.prototype.SetterByBindingTypeAndVersioning=[[we.prototype._setValue_direct,we.prototype._setValue_direct_setNeedsUpdate,we.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[we.prototype._setValue_array,we.prototype._setValue_array_setNeedsUpdate,we.prototype._setValue_array_setMatrixWorldNeedsUpdate],[we.prototype._setValue_arrayElement,we.prototype._setValue_arrayElement_setNeedsUpdate,we.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[we.prototype._setValue_fromArray,we.prototype._setValue_fromArray_setNeedsUpdate,we.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var t_=new Float32Array(1);var kc=new ne;class tl{constructor(t,e,n=0,i=1/0){this.ray=new Bo(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new la,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){if(e.isPerspectiveCamera)this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,0.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e;else if(e.isOrthographicCamera)this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e;else console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return kc.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(kc),this}intersectObject(t,e=!0,n=[]){return Ro(t,this,n,e),n.sort(Fc),n}intersectObjects(t,e=!0,n=[]){for(let i=0,s=t.length;i<s;i++)Ro(t[i],this,n,e);return n.sort(Fc),n}}function Fc(t,e){return t.distance-e.distance}function Ro(t,e,n,i){let s=!0;if(t.layers.test(e.layers)){if(t.raycast(e,n)===!1)s=!1}if(s===!0&&i===!0){let r=t.children;for(let o=0,a=r.length;o<a;o++)Ro(r[o],e,n,!0)}}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));if(typeof window<"u")if(window.__THREE__)console.warn("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="170";function Rh(t,e=!1){let n=t[0].index!==null,i=new Set(Object.keys(t[0].attributes)),s=new Set(Object.keys(t[0].morphAttributes)),r={},o={},a=t[0].morphTargetsRelative,c=new hn,l=0;for(let h=0;h<t.length;++h){let u=t[h],d=0;if(n!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;if(r[f]===void 0)r[f]=[];r[f].push(u.attributes[f]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(o[f]===void 0)o[f]=[];o[f].push(u.morphAttributes[f])}if(e){let f;if(n)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(n){let h=0,u=[];for(let d=0;d<t.length;++d){let f=t[d].index;for(let _=0;_<f.count;++_)u.push(f.getX(_)+h);h+=t[d].attributes.position.count}c.setIndex(u)}for(let h in r){let u=Ah(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<o[h].length;++x)f.push(o[h][x][d]);let _=Ah(f);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(_)}}return c}function Ah(t){let e,n,i,s=-1,r=0;for(let l=0;l<t.length;++l){let h=t[l];if(e===void 0)e=h.array.constructor;if(e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(n===void 0)n=h.itemSize;if(n!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0)i=h.normalized;if(i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1)s=h.gpuType;if(s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*n}let o=new e(r),a=new sn(o,n,i),c=0;for(let l=0;l<t.length;++l){let h=t[l];if(h.isInterleavedBufferAttribute){let u=c/n;for(let d=0,f=h.count;d<f;d++)for(let _=0;_<n;_++){let x=h.getComponent(d,_);a.setComponent(d+u,_,x)}}else o.set(h.array,c);c+=h.count*n}if(s!==void 0)a.gpuType=s;return a}var _r=new F;function Wn(t,e,n,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;_r.copy(e),_r[i]=0,_r.normalize();let l=0.5*o/(o+a),h=1-_r.angleTo(t)/c;if(Math.sign(_r[n])===1)return h*l;else return a/(o+a)+l+l*(1-h)}class el extends vi{constructor(t=1,e=1,n=1,i=2,s=0.1){i=i*2+1,s=Math.min(t/2,e/2,n/2,s);super(1,1,1,i,i,i);if(i===1)return;let r=this.toNonIndexed();this.index=null,this.attributes.position=r.attributes.position,this.attributes.normal=r.attributes.normal,this.attributes.uv=r.attributes.uv;let o=new F,a=new F,c=new F(t,e,n).divideScalar(2).subScalar(s),l=this.attributes.position.array,h=this.attributes.normal.array,u=this.attributes.uv.array,d=l.length/6,f=new F,_=0.5/i;for(let x=0,p=0;x<l.length;x+=3,p+=2)switch(o.fromArray(l,x),a.copy(o),a.x-=Math.sign(a.x)*_,a.y-=Math.sign(a.y)*_,a.z-=Math.sign(a.z)*_,a.normalize(),l[x+0]=c.x*Math.sign(o.x)+a.x*s,l[x+1]=c.y*Math.sign(o.y)+a.y*s,l[x+2]=c.z*Math.sign(o.z)+a.z*s,h[x+0]=a.x,h[x+1]=a.y,h[x+2]=a.z,Math.floor(x/d)){case 0:f.set(1,0,0),u[p+0]=Wn(f,a,"z","y",s,n),u[p+1]=1-Wn(f,a,"y","z",s,e);break;case 1:f.set(-1,0,0),u[p+0]=1-Wn(f,a,"z","y",s,n),u[p+1]=1-Wn(f,a,"y","z",s,e);break;case 2:f.set(0,1,0),u[p+0]=1-Wn(f,a,"x","z",s,t),u[p+1]=Wn(f,a,"z","x",s,n);break;case 3:f.set(0,-1,0),u[p+0]=1-Wn(f,a,"x","z",s,t),u[p+1]=1-Wn(f,a,"z","x",s,n);break;case 4:f.set(0,0,1),u[p+0]=1-Wn(f,a,"x","y",s,t),u[p+1]=1-Wn(f,a,"y","x",s,e);break;case 5:f.set(0,0,-1),u[p+0]=Wn(f,a,"x","y",s,t),u[p+1]=1-Wn(f,a,"y","x",s,e);break}}}var hs="#241726",{sin:lt,cos:Xt,abs:de,min:fe,max:be,floor:Be,PI:dt,sqrt:ms,exp:xn,sign:qh,hypot:Gi,round:gs,ceil:Wi}=Math,Ee=dt*2,De=(t,e=0,n=1)=>fe(n,be(e,t)),Vt=(t,e,n)=>t+(e-t)*n,Le=(t,e,n)=>{let i=De((n-t)/(e-t));return i*i*(3-2*i)},La=(t,e,n,i)=>t+(e-t)*(1-xn(-n*i)),Yn=(t)=>new he(t),K=(t=0,e=0,n=0)=>new F(t,e,n);function In(t){let e=t>>>0,n=()=>{e=e+1831565813|0;let i=Math.imul(e^e>>>15,1|e);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296};return n.antara=(i,s)=>i+(s-i)*n(),n.pilih=(i)=>i[Be(n()*i.length)],n}var ui=(t,e)=>qh(t)*de(t)**e;function yn(t,e,n,{putar:i=!1,warna:s}={}){let r=[],o=[],a=[],c=[],l=K();for(let d=0;d<=e;d++)for(let f=0;f<=t;f++)if(n(f/t,d/e,l),r.push(l.x,l.y,l.z),o.push(f/t,1-d/e),s){let _=s(f/t,d/e,l);c.push(_.r,_.g,_.b)}let h=t+1;for(let d=0;d<e;d++)for(let f=0;f<t;f++){let _=d*h+f;a.push(_,_+h,_+1,_+1,_+h,_+h+1)}let u=new hn;if(u.setAttribute("position",new ve(r,3)),u.setAttribute("uv",new ve(o,2)),s)u.setAttribute("color",new ve(c,3));if(u.setIndex(a),u.computeVertexNormals(),i){let d=u.attributes.normal,f=K(),_=K();for(let x=0;x<=e;x++){let p=x*h,m=p+t;f.fromBufferAttribute(d,p).add(_.fromBufferAttribute(d,m)).normalize(),d.setXYZ(p,f.x,f.y,f.z),d.setXYZ(m,f.x,f.y,f.z)}}return u}function ke(t,{n:e=28,e:n=2.2,warna:i}={}){let s=t[0],r=t[t.length-1],o=[[s[0],0.0005,0.0005,s[3]],...t,[r[0],0.0005,0.0005,r[3]]],a=o.length-1,c=2/n;return yn(e,a,(l,h,u)=>{let[d,f,_,x=0]=o[gs(h*a)],p=l*Ee;u.set(f*ui(lt(p),c),d,_*ui(Xt(p),c)+x)},{putar:!0,warna:i})}function an(t,e=12,n=18,i){let s=new mr(t.map(([a,c,l])=>K(a,c,l))),r=s.computeFrenetFrames(n,!1),o=K();return yn(e,n,(a,c,l)=>{let h=gs(c*n);s.getPoint(c,o);let u=c*(t.length-1),d=fe(t.length-2,Be(u)),f=Vt(t[d][3],t[d+1][3],u-d),_=-a*Ee;l.copy(o).addScaledVector(r.normals[h],Xt(_)*f).addScaledVector(r.binormals[h],lt(_)*f)},{putar:!0,warna:i})}var J0=(t,e,n,i=16)=>ke([[t*0.9,t*0.5,t*0.5],[t*0.45,t*0.9,t*0.9],[0,t,t],[-n,e,e],[-n-e*0.5,e*0.86,e*0.86],[-n-e*0.9,e*0.4,e*0.4]],{n:i,e:2}),We=(t,e,n,i=24,s=16,r)=>yn(i,s,(o,a,c)=>{let l=dt/2-a*dt,h=o*Ee;c.set(t*Xt(l)*lt(h),e*lt(l),n*Xt(l)*Xt(h))},{putar:!0,warna:r}),ye=(t,e,n)=>new vi(t,e,n),Sr=(t,e,n,i=0.05,s=2)=>new el(t,e,n,s,i),Yh=(t,e,n,i=12,s=!1)=>new Gs(t,e,n,i,1,s);var _l=(t,e=1)=>new fa(t,e);function vn(t){let e=new ne,n=new Nn,i=new Mn;return Rh(t.map(({g:s,c:r="#ffffff",p:o=[0,0,0],r:a=[0,0,0],s:c=1})=>{let l=s.index?s.toNonIndexed():s.clone(),h=l.attributes.position.count;for(let d of Object.keys(l.attributes))if(!["position","normal","uv","color"].includes(d))l.deleteAttribute(d);let u=Yn(r);if(l.attributes.color){let d=l.attributes.color;for(let f=0;f<h;f++)d.setXYZ(f,d.getX(f)*u.r,d.getY(f)*u.g,d.getZ(f)*u.b)}else{let d=new Float32Array(h*3);for(let f=0;f<h;f++)d[f*3]=u.r,d[f*3+1]=u.g,d[f*3+2]=u.b;l.setAttribute("color",new sn(d,3))}if(!l.attributes.uv)l.setAttribute("uv",new sn(new Float32Array(h*2),2));return l.morphAttributes={},l.clearGroups(),l.applyMatrix4(e.compose(K(...o),n.setFromEuler(i.set(...a)),Array.isArray(c)?K(...c):K(c,c,c))),l}),!1)}function ci(t,e=0.04,n=0.14,i=0){return t.onBeforeCompile=(s)=>{s.fragmentShader=s.fragmentShader.replace("#include <lights_physical_pars_fragment>",Qt.lights_physical_pars_fragment.replace("float dotNL = saturate( dot( geometryNormal, directLight.direction ) );",`float dotNL = saturate( ( dot( geometryNormal, directLight.direction ) + ${i.toFixed(3)} ) / ${(1+i).toFixed(3)} ); dotNL = smoothstep(${e.toFixed(3)},${n.toFixed(3)},dotNL)*(.78+.22*dotNL);`).replace("reflectedLight.directSpecular += irradiance *","reflectedLight.directSpecular += step( .02, dot( geometryNormal, directLight.direction ) ) * irradiance *"))},t.customProgramCacheKey=()=>"toon"+e+"_"+n+"_"+i,t}var nl=new Map,Zh={value:1};function K0(t){if(nl.has(t))return nl.get(t);let e=new Qn({color:hs,side:Oc});return e.onBeforeCompile=(n)=>{n.uniforms.uTipis=Zh,n.vertexShader=`uniform float uTipis;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      float jr = length((modelViewMatrix*vec4(position,1.)).xyz);
      transformed += normalize(normal)*${t.toFixed(4)}*clamp(.35+jr*.13,.45,2.6)*uTipis;`)},e.customProgramCacheKey=()=>"tinta"+t,nl.set(t,e),e}function on(t,e,n=0.012,i=!0){let s=new Pe(t,e);if(s.castShadow=s.receiveShadow=i,n){let r=new Pe(t,K0(n));r.userData.tinta=!0,s.add(r)}return s}var Pr=(t,e=t)=>{let n=document.createElement("canvas");return n.width=t,n.height=e,n},Q0={},Al=8;function fs(t,{ulang:e,srgb:n=!0,nama:i}={}){let s=new ua(t);if(s.wrapS=s.wrapT=Gc,s.anisotropy=Al,e)s.repeat.set(...e);if(s.colorSpace=n?No:Vc,i)s.name=i,Q0[i]=t;return s}function tg(t,e=2){let{width:n,height:i}=t,s=t.getContext("2d").getImageData(0,0,n,i).data,r=Pr(n,i),o=r.getContext("2d"),a=o.createImageData(n,i),c=(l,h)=>s[((h+i)%i*n+(l+n)%n)*4]/255;for(let l=0;l<i;l++)for(let h=0;h<n;h++){let u=(c(h-1,l)-c(h+1,l))*e,d=(c(h,l+1)-c(h,l-1))*e,f=1/ms(u*u+d*d+1),_=(l*n+h)*4;a.data[_]=(u*f*0.5+0.5)*255,a.data[_+1]=(d*f*0.5+0.5)*255,a.data[_+2]=(f*0.5+0.5)*255,a.data[_+3]=255}return o.putImageData(a,0,0),r}function qs(t,e,n,i,{warna:s,kasar:r,tinggi:o}){let a=(u,d,f)=>{let _=Pr(e),x=_.getContext("2d");return x.fillStyle=d,x.fillRect(0,0,e,e),u(x,e,In(f)),_},c=a(s[1],s[0],11),l=a(r[1],r[0],11),h=a(o[1],o[0],11);return{map:fs(c,{ulang:n,nama:t+"_warna"}),roughnessMap:fs(l,{ulang:n,srgb:!1,nama:t+"_kasar"}),normalMap:fs(tg(h,i),{ulang:n,srgb:!1,nama:t+"_normal"})}}var $h=(t,e,n,i,s)=>{for(let r of e<i?[0,t]:e>t-i?[0,-t]:[0])for(let o of n<i?[0,t]:n>t-i?[0,-t]:[0])s(e+r,n+o)},eg=(t,e,n,i,s,r,o)=>{for(let a=0;a<i;a++){let c=n()*e,l=n()*e,h=n.antara(s,r);t.fillStyle=typeof o==="function"?o(n):o,$h(e,c,l,h,(u,d)=>{t.beginPath(),t.arc(u,d,h,0,7),t.fill()})}},xr=(t,e,n,i,s,r,o,a)=>{for(let c=0;c<i;c++){let l=n()*e,h=n()*e,u=n.antara(s,r);$h(e,l,h,u,(d,f)=>{let _=t.createRadialGradient(d,f,0,d,f,u);_.addColorStop(0,`rgba(${o},${a})`),_.addColorStop(1,`rgba(${o},0)`),t.fillStyle=_,t.fillRect(d-u,f-u,u*2,u*2)})}};function ng(t,e){let n=In(t),i=Array.from({length:e*e},()=>n());return(s,r)=>{let o=Be(s),a=Be(r),c=s-o,l=r-a,h=c*c*(3-2*c),u=l*l*(3-2*l),d=(f,_)=>i[(_%e+e)%e*e+(f%e+e)%e];return Vt(Vt(d(o,a),d(o+1,a),h),Vt(d(o,a+1),d(o+1,a+1),h),u)}}var Rl;var xl=(t,e={})=>new wn({...Rl[t],...e});class Vn{constructor(t=0,e=2.4,n=0.6){this.x=t,this.v=0,this.f=e,this.z=n}ke(t,e){let n=be(1,Wi(e*120)),i=e/n,s=Ee*this.f;for(let r=0;r<n;r++)this.v+=((t-this.x)*s*s-2*this.z*s*this.v)*i,this.x+=this.v*i;return this.x}diam(t){return this.x=t,this.v=0,t}}class li{constructor(t=2.4,e=0.4){this.p=K(),this.v=K(),this.f=t,this.z=e,this.baru=!0}ke(t,e,n){if(this.baru||e<=0)return this.p.copy(t),this.v.set(0,0,0),this.baru=!1,this.p;let i=be(1,Wi(e*120)),s=e/i,r=Ee*this.f,o=r*r,a=2*this.z*r,c=this.p,l=this.v;for(let h=0;h<i;h++)l.x+=((t.x-c.x)*o-a*l.x+(n?n.x:0))*s,l.y+=((t.y-c.y)*o-a*l.y+(n?n.y:0))*s,l.z+=((t.z-c.z)*o-a*l.z+(n?n.z:0))*s,c.x+=l.x*s,c.y+=l.y*s,c.z+=l.z*s;return c}}var il=(()=>{let t=ng(77,32);return(e,n=0)=>t(e,n)*2-1})();class zi{constructor(t,{n:e=12,ruas:n=16,tebal:i=0.01,warna:s,tutup:r=[1,1],bayang:o=!0}={}){let a=this.R=[];if(this.n=e,r[0])a.push([0,-r[0],0.02],[0,-0.8*r[0],0.6],[0,-0.42*r[0],0.9]);for(let p=0;p<=n;p++)a.push([p/n,0,1]);if(r[1])a.push([1,0.42*r[1],0.9],[1,0.8*r[1],0.6],[1,r[1],0.02]);let c=e+1,l=a.length,h=this.P=new Float32Array(c*l*3),u=this.N=new Float32Array(c*l*3),d=[],f=[],_=[];for(let p=0;p<l;p++)for(let m=0;m<=e;m++){d.push(m/e,a[p][0]);let v=s?s(a[p][0],m/e*Ee):null;_.push(...v?[v.r,v.g,v.b]:[1,1,1])}for(let p=0;p<l-1;p++)for(let m=0;m<e;m++){let v=p*c+m;f.push(v,v+1,v+c,v+1,v+c+1,v+c)}let x=this.g=new hn;x.setAttribute("position",new sn(h,3)),x.setAttribute("normal",new sn(u,3)),x.setAttribute("uv",new ve(d,2)),x.setAttribute("color",new ve(_,3)),x.setIndex(f),this.mesh=on(x,t,i,o),this.mesh.frustumCulled=!1,this.mesh.children.forEach((p)=>{p.frustumCulled=!1}),this.c=Array.from({length:l},()=>K()),this.t=Array.from({length:l},()=>K())}atur(t,e,n){let{R:i,n:s,P:r,N:o,c:a,t:c}=this,l=s+1,h=i.length,u=t.length-1,d=jh,f=Jh,_=Kh,x=(v,y)=>{let w=fe(v,0.99999)*u,R=Be(w),E=w-R,T=t[R],L=t[R+1],b=R?t[R-1]:_.copy(T).multiplyScalar(2).sub(L),S=E*E,C=S*E,G=R+2<=u?t[R+2]:null;for(let z of["x","y","z"]){let H=G?G[z]:2*L[z]-T[z];y[z]=0.5*(2*T[z]+(L[z]-b[z])*E+(2*b[z]-5*T[z]+4*L[z]-H)*S+(3*T[z]-b[z]-3*L[z]+H)*C)}return y};for(let v=0;v<h;v++){x(i[v][0],a[v]);let y=0.004;x(be(0,i[v][0]-y),d),x(fe(1,i[v][0]+y),f),c[v].subVectors(f,d).normalize()}let p=Qh.copy(n||us),m=tu;for(let v=0;v<h;v++){if(p.addScaledVector(c[v],-p.dot(c[v])),p.lengthSq()<0.00000001)p.set(c[v].y,c[v].z,c[v].x).addScaledVector(c[v],-(c[v].y*c[v].x+c[v].z*c[v].y+c[v].x*c[v].z));p.normalize(),m.crossVectors(c[v],p);let[y,w,R]=i[v],E=e(y,0);for(let T=0;T<=s;T++){let L=T%s/s*Ee,b=Xt(L),S=lt(L),C=e(y,L)*R,G=(v*l+T)*3;for(let[z,H]of[[0,"x"],[1,"y"],[2,"z"]])r[G+z]=a[v][H]+c[v][H]*w*E+(p[H]*b+m[H]*S)*C}}for(let v=0;v<h;v++)for(let y=0;y<=s;y++){let w=(y-1+s)%s,R=(y+1)%s,E=be(0,v-1),T=fe(h-1,v+1),L=(v*l+y)*3,b=(v*l+w)*3,S=(v*l+R)*3,C=(E*l+y)*3,G=(T*l+y)*3,z=r[S]-r[b],H=r[S+1]-r[b+1],q=r[S+2]-r[b+2],V=r[G]-r[C],Z=r[G+1]-r[C+1],B=r[G+2]-r[C+2],rt=H*B-q*Z,et=q*V-z*B,pt=z*Z-H*V,bt=Gi(rt,et,pt);if(bt<0.000000000001){let j=v<h/2?-1:1;rt=c[v].x*j,et=c[v].y*j,pt=c[v].z*j,bt=1}o[L]=rt/bt,o[L+1]=et/bt,o[L+2]=pt/bt}this.g.attributes.position.needsUpdate=this.g.attributes.normal.needsUpdate=!0}}var jh=K(),Jh=K(),Kh=K(),Qh=K(),tu=K(),us=K(1,0,0);class Da{constructor(t){this.m=t;let e=t.geometry;this.p0=e.attributes.position.array.slice(),this.n0=e.attributes.normal.array.slice(),t.frustumCulled=!1,t.children.forEach((n)=>{n.frustumCulled=!1})}ubah(t){let{p0:e,n0:n}=this,i=this.m.geometry,s=i.attributes.position.array,r=i.attributes.normal.array,o=jh,a=Jh,c=Kh,l=Qh,h=tu,u=ig;for(let f=0;f<e.length;f+=3)if(l.set(n[f],n[f+1],n[f+2]),h.set(de(l.y)<0.9?0:1,de(l.y)<0.9?1:0,0).cross(l).normalize(),u.crossVectors(l,h),t(o.set(e[f],e[f+1],e[f+2])),t(a.set(e[f]+h.x*0.006,e[f+1]+h.y*0.006,e[f+2]+h.z*0.006)),t(c.set(e[f]+u.x*0.006,e[f+1]+u.y*0.006,e[f+2]+u.z*0.006)),s[f]=o.x,s[f+1]=o.y,s[f+2]=o.z,a.sub(o),c.sub(o),a.cross(c).normalize(),a.lengthSq()>0.5)r[f]=a.x,r[f+1]=a.y,r[f+2]=a.z;i.attributes.position.needsUpdate=i.attributes.normal.needsUpdate=!0}}var ig=K(),Cl=(t,e,n)=>{let i=be(n-de(t-e),0)/n;return fe(t,e)-i*i*n*0.25};function eu(t,e){let n=9;for(let i=0;i<e.length-1;i++){let s=e[i],r=e[i+1],o=r.p.x-s.p.x,a=r.p.y-s.p.y,c=r.p.z-s.p.z,l=t.x-s.p.x,h=t.y-s.p.y,u=t.z-s.p.z,d=De((l*o+h*a+u*c)/(o*o+a*a+c*c));n=fe(n,Gi(l-o*d,h-a*d,u-c*d)-Vt(s.r,r.r,d))}return n}function nu(t,e,n,i){let s=Wi((n.x-e.x)/i)+1,r=Wi((n.y-e.y)/i)+1,o=Wi((n.z-e.z)/i)+1,a=new Float32Array(s*r*o),c=K(),l=new Int32Array(s*r*o).fill(-1),h=[],u=[],d=(R,E,T)=>(T*r+E)*s+R;for(let R=0;R<o;R++)for(let E=0;E<r;E++)for(let T=0;T<s;T++)a[d(T,E,R)]=t(c.set(e.x+T*i,e.y+E*i,e.z+R*i));let f=[[0,0,0],[1,0,0],[0,1,0],[1,1,0],[0,0,1],[1,0,1],[0,1,1],[1,1,1]],_=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]];for(let R=0;R<o-1;R++)for(let E=0;E<r-1;E++)for(let T=0;T<s-1;T++){let L=f.map(([H,q,V])=>a[d(T+H,E+q,R+V)]),b=0;for(let H=0;H<8;H++)if(L[H]<0)b++;if(!b||b===8)continue;let S=0,C=0,G=0,z=0;for(let[H,q]of _)if(L[H]<0!==L[q]<0){let V=L[H]/(L[H]-L[q]);S+=Vt(f[H][0],f[q][0],V),C+=Vt(f[H][1],f[q][1],V),G+=Vt(f[H][2],f[q][2],V),z++}l[d(T,E,R)]=h.length/3,h.push(e.x+(T+S/z)*i,e.y+(E+C/z)*i,e.z+(R+G/z)*i)}let x=(R,E,T,L,b)=>b?u.push(R,T,E,E,T,L):u.push(R,E,T,E,L,T);for(let R=1;R<o-1;R++)for(let E=1;E<r-1;E++)for(let T=1;T<s-1;T++){let L=a[d(T,E,R)]<0;if(L!==a[d(T+1,E,R)]<0)x(l[d(T,E-1,R-1)],l[d(T,E,R-1)],l[d(T,E-1,R)],l[d(T,E,R)],!L);if(L!==a[d(T,E+1,R)]<0)x(l[d(T-1,E,R-1)],l[d(T-1,E,R)],l[d(T,E,R-1)],l[d(T,E,R)],!L);if(L!==a[d(T,E,R+1)]<0)x(l[d(T-1,E-1,R)],l[d(T,E-1,R)],l[d(T-1,E,R)],l[d(T,E,R)],!L)}let p=[],m=i*0.35,v=K(),y=(R)=>{let{x:E,y:T,z:L}=R;return v.x=t(R.set(E+m,T,L))-t(R.set(E-m,T,L)),v.y=t(R.set(E,T+m,L))-t(R.set(E,T-m,L)),v.z=t(R.set(E,T,L+m))-t(R.set(E,T,L-m)),R.set(E,T,L),v.normalize()};for(let R=0;R<h.length;R+=3){c.set(h[R],h[R+1],h[R+2]);for(let E=0;E<3;E++){let T=t(c);c.addScaledVector(y(c),-T)}y(c),h[R]=c.x,h[R+1]=c.y,h[R+2]=c.z,p.push(v.x,v.y,v.z)}let w=new hn;return w.setAttribute("position",new ve(h,3)),w.setAttribute("normal",new ve(p,3)),w.setAttribute("uv",new ve(new Float32Array(h.length/3*2),2)),w.setAttribute("color",new ve(new Float32Array(h.length).fill(1),3)),w.setIndex(u),w}var sg={topi:()=>{let t=[],e=(n,i,s,...r)=>t.push({t:r,lebar:i,tebal:s,zona:n});for(let[n,i]of[-2.78,-2.3,-1.86,1.86,2.3,2.78,3.14].entries()){let s=n%2?1:-1;e(3,0.108,0.05,[i,0.5,1.04],[i+0.05*s,0.12,1.15],[i-0.04*s,-0.3,1.17],[i+0.06*s,-0.58,1.12],[i+0.17*s,-0.74,1.2])}for(let[n,i]of[-2.55,-2.08,2.08,2.55,-3,3].entries()){let s=n%2?-1:1;e(3,0.088,0.046,[i,0.48,1.08],[i+0.04*s,0.16,1.2],[i-0.06*s,-0.16,1.21],[i+0.08*s,-0.38,1.25])}for(let n of[-1,1]){let i=n>0?1:2;e(i,0.088,0.044,[n*1.66,0.46,1.06],[n*1.7,0.22,1.2],[n*1.78,-0.02,1.25],[n*1.92,-0.24,1.27]),e(i,0.074,0.04,[n*1.4,0.46,1.06],[n*1.42,0.24,1.17],[n*1.36,0.02,1.17],[n*1.24,-0.16,1.13]),e(i,0.064,0.036,[n*1.18,0.48,1.05],[n*1.24,0.3,1.14],[n*1.2,0.1,1.13],[n*1.08,-0.05,1.08])}for(let n=0;n<8;n++){let i=Vt(-1.02,1.02,n/7),s=i<-0.32?-1:1;e(0,0.056,0.026,[i,0.66,0.98],[i+0.02*s,0.48,1.03],[i+0.06*s,0.34,1.06],[i+0.13*s,0.23,1.04])}for(let n=0;n<11;n++){let i=Vt(-1.14,1.14,n/10),s=i<-0.32?-1:1,r=[0.13,0.22,0.16,0.2][n%4],o=[0,0.03,-0.02][n%3];e(0,0.05+0.009*(n%2),0.031,[i,0.66,0.99],[i+0.02*s,0.5,1.05],[i+(0.06+o)*s,0.36,1.1+0.018*(n%2)],[i+(0.15+o)*s,Vt(r,0.36,0.42),1.1],[i+(0.27+o)*s,r,1.055])}return t},pendek:()=>_a({belakang:-0.32,samping:-0.02,depan:0.36,sapu:0.34,k:1.17}),jabrik:()=>_a({belakang:-0.42,samping:-0.12,depan:0.26,sapu:-0.22,k:1.22}),panjang:()=>[..._a({belakang:-0.8,samping:-0.62,depan:0.34,sapu:0.42,k:1.19}),...[-2.9,-2.4,-1.9,1.9,2.4,2.9].map((t,e)=>({t:[[t,0.3,1.12],[t,-0.35,1.24],[t*0.99,-0.95,1.32],[t*1.01,-1.18,1.62]],lebar:0.125,tebal:0.055,zona:3}))],cepol:()=>_a({belakang:-0.2,samping:-0.12,depan:0.3,sapu:-0.3,k:1.13}),hijab:()=>[{t:[[0,1.5,0.9],[0,1.4,0.9],[0,1.3,0.9]],lebar:0.01,tebal:0.01,zona:0}]};function _a({belakang:t,samping:e,depan:n,sapu:i,k:s}){let r=[];for(let[o,a,c]of[[0,17,0],[1,14,0.2]])for(let l=0;l<a;l++){let h=l/a*Ee+c;if(h>dt)h-=Ee;let u=de(h),d=u<1.05,f=(d?n+0.1*(l*7%3)/2:Vt(e,t,Le(1.2,2.3,u)))+o*(d?0.1:0.26),_=d?i:0.06*(l%2?1:-1),x=s-o*-0.035;r.push({t:[[h-_*0.5,1.42,1.05],[h-_*0.1,1.02,x],[h+_*0.4,Vt(0.95,f,0.55),x+0.015],[h+_,f,d?1.09:x]],lebar:d?0.092:0.118,tebal:0.05,zona:d?0:u>2.1?3:h>0?1:2})}return r}function rg(t,e,{warna:n="#3a2420",gelap:i="#1c1016",kilau:s="#8a5638",n:r=22,ruas:o=26}={}){let a=[],c=[],l=[],h=[],u=[],d=[],f=K(),_=K(),x=K(),p=K(),m=K(0,-0.02,0),v=Yn(n),y=Yn(i),w=Yn(s),R=Yn("#fff");t.forEach((C,G)=>{let z=new mr(C.t.map(([V,Z,B])=>e(V,Z,B,K())),!1,"centripetal"),H=a.length/3,q=G*7%5/5;for(let V=0;V<=o;V++){let Z=V/o;z.getPoint(Z,f),z.getTangent(fe(0.999,Z),_),x.copy(f).sub(m),x.y*=0.7,x.addScaledVector(_,-x.dot(_)).normalize(),p.crossVectors(_,x).normalize();let B=C.lebar*(0.72+0.28*Le(0,0.3,Z))*(1-Le(0.3,1,Z)**1.35*0.97),rt=C.tebal*(0.8+0.3*lt(dt*fe(1,Z*1.25)))*(1-Le(0.5,1,Z)**1.7*0.94);for(let et=0;et<r;et++){let pt=et/r*Ee,bt=Xt(pt),j=lt(pt),W=j>0,Mt=W?0.5+0.5*Xt((bt*2.1+0.5*lt(Z*3+G))*dt):0,mt=Le(0.5,1,de(bt)),at=W?rt*j**0.8*(1-0.15*Mt*(1-mt)):rt*0.42*j;a.push(f.x+p.x*B*bt+x.x*at,f.y+p.y*B*bt+x.y*at,f.z+p.z*B*bt+x.z*at),l.push(et/r,Z),u.push(Le(0.12,1,Z)**1.4),d.push(C.zona);let _t=W?xn(-(((Z-0.5-0.05*lt(bt*5+G))/0.13)**2))*(1-0.8*mt)*(1-Mt*0.75):0;R.copy(v).lerp(y,De(0.75*(1-Le(0,0.3,Z))+Mt*0.5*(1-mt)+(W?0:0.7)+q*0.16)).lerp(w,_t*0.78),c.push(R.r,R.g,R.b)}if(V<o)for(let et=0;et<r;et++){let pt=H+V*r+et,bt=H+V*r+(et+1)%r;h.push(pt,pt+r,bt,bt,pt+r,bt+r)}}});let E=new hn;E.setAttribute("position",new ve(a,3)),E.setAttribute("color",new ve(c,3)),E.setAttribute("uv",new ve(l,2)),E.setIndex(h),E.computeVertexNormals(),E.userData={};{let C=E.index.array,G=0;for(let z=0;z<C.length;z+=3){let[H,q,V]=[C[z]*3,C[z+1]*3,C[z+2]*3];G+=a[H]*(a[q+1]*a[V+2]-a[q+2]*a[V+1])+a[H+1]*(a[q+2]*a[V]-a[q]*a[V+2])+a[H+2]*(a[q]*a[V+1]-a[q+1]*a[V])}if(G<0){for(let z=0;z<C.length;z+=3){let H=C[z];C[z]=C[z+1],C[z+1]=H}E.computeVertexNormals()}}let T=new Float32Array(a),L=new Float32Array(u),b=new Uint8Array(d);return{g:E,ayun:(C,G,z)=>{let H=E.attributes.position.array;for(let q=0;q<L.length;q++){let V=L[q],Z=C[b[q]],B=q*3,rt=z*V*0.011*lt(G*8+T[B]*9+T[B+1]*6+b[q]);H[B]=T[B]+Z.x*V+rt,H[B+1]=T[B+1]+Z.y*V+rt*0.5,H[B+2]=T[B+2]+Z.z*V}E.attributes.position.needsUpdate=!0}}}function ai(t,e=[0,0,0]){let n=new nn;return n.position.set(...e),n.lo=new nn,n.hi=new nn,n.add(n.lo,n.hi),t.add(n),n}var ag=K(0,-1,0),cs=K(),f_=K(),Ch=K();function sl(t,e,n){t.position.copy(e),t.quaternion.setFromUnitVectors(ag,cs.subVectors(n,e).normalize())}function Ih(t,e,n,i,s,r){cs.subVectors(e,t);let o=De(cs.length(),0.001,n+i-0.002);cs.normalize();let a=(n*n-i*i+o*o)/(2*o),c=ms(be(0,n*n-a*a));return Ch.copy(s).addScaledVector(cs,-s.dot(cs)).normalize(),r.copy(t).addScaledVector(cs,a).addScaledVector(Ch,c)}var _n=(t,e,n,i,s=[0,0,0],r=[0,0,0])=>({g:ye(t,e,n),c:i,p:s,r});function ki(t,e){let n=new Pe(vn(e),iu);return n.castShadow=!0,t.lo.add(n),n}var iu,Aa={tengok:0,angguk:0,miring:0,condong:0,putar:0,naik:0,barang:"minum",kiri:"seimbang",kanan:"santai",goyang:0,kelopak:0.42,bawah:0,girang:0,gx:0,gy:0,pupil:1,alis:0,alisM:0,alisBeda:0,mulut:"sedot",hisap:1};function su(t,e,n){let i=ci(new wn({vertexColors:!0,roughness:e,emissive:"#ffffff",emissiveIntensity:t}),0.02,0.2,0.3),s=i.onBeforeCompile;return i.onBeforeCompile=(r)=>{s(r),r.fragmentShader=r.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 totalEmissiveRadiance *= vColor.rgb;`)},i.customProgramCacheKey=()=>"pendar_"+n,i}var rl={sedot:{w:21,k:0,b:40,o:1,l:0,g:0},datar:{w:40,k:2,b:0,o:0,l:0,g:0},senyum:{w:58,k:24,b:0,o:0,l:0,g:0},tawa:{w:70,k:26,b:66,o:0,l:1,g:1},kaget:{w:34,k:-4,b:78,o:0,l:0.6,g:0},cemberut:{w:44,k:-20,b:0,o:0,l:0,g:0},bicara:{w:42,k:6,b:34,o:0,l:0.6,g:0.6},geram:{w:62,k:-14,b:40,o:0,l:0,g:1}},Ph={santai:[[0.26,0.34,0.42,0.5],0.3,0.25],buka:[[0.05,0.02,0.04,0.08],1,0],rapat:[[0.04,0.04,0.04,0.06],0.12,0.2],kepal:[[1,1,1,1],0,1],tunjuk:[[0.02,0.96,1,1],0,0.95],cakar:[[0.42,0.4,0.42,0.46],1,0.15],jempol:[[1,1,1,1],0,-0.35],cubit:[[0.5,0.25,0.2,0.18],0.5,0.62]},yl={seimbang:{p:[0.72,0.16,0.12],j:[0.72,-0.62,0.3],t:[-0.2,-0.75,-0.5],jari:"santai"},turun:{p:[0.5,-0.08,0.1],j:[0.12,-1,0.12],t:[-1,-0.1,0],jari:"santai"},lambai:{p:[0.62,0.62,0.34],j:[0.12,1,0.08],t:[-0.05,-0.05,1],jari:"buka"},bahu:{p:[0.66,0.3,0.4],j:[0.75,0.25,0.55],t:[-0.2,1,0.25],jari:"buka"},tunjuk:{p:[0.42,0.22,0.56],j:[-0.12,-1,0.32],t:[-0.35,-0.2,-1],jari:"tunjuk"},stop:{p:[0.34,0.42,0.62],j:[0,1,0.12],t:[0,-0.1,1],jari:"buka"},dorong:{p:[0.24,0.42,0.7],j:[0,0.9,0.3],t:[0,-0.3,1],jari:"cakar"},kepalTinggi:{p:[0.46,0.98,0.22],j:[0,1,0.1],t:[-0.3,0,1],jari:"kepal"},ketik:{p:[0.17,0.2,0.53],j:[-0.1,-0.2,1],t:[0,-1,-0.2],jari:"santai"},meja:{p:[0.2,0.19,0.46],j:[-0.75,-0.1,0.7],t:[0,-1,-0.1],jari:"santai"},dagu:{p:[0.17,0.44,0.54],j:[-0.35,0.9,-0.2],t:[0,0.2,-1],jari:"cubit"},jempol:{p:[0.4,0.36,0.58],j:[-0.75,0.1,0.6],t:[-0.6,0,-0.8],jari:"jempol"}},og=1.07;function Bi(t,e,n,i){let s=e>0?2.05:2.45,r=de(Xt(e))**(2/s),o=e>0?1:1-0.05*lt(-e);return i.set(0.43*n*o*r*ui(lt(t),0.9090909090909091),0.375*n*ui(lt(e),2/s),0.39*n*r*ui(Xt(t),0.9090909090909091))}var al=new Map,Oi=(t)=>{if(!al.has(t))al.set(t,Yn(t));return al.get(t)};function lg(t){let i=Pr(512,373.5),s=i.getContext("2d"),r=new ua(i);s.scale(0.5,0.5),r.colorSpace=No,r.anisotropy=Al;let o=(u)=>512+u/0.98*1024/2,a=(u)=>(0.42-u)/1.42*747,{kulit2:c,kulit3:l}=t,h={...rl.sedot};return r.gambar=(u,d=0.03333333333333333)=>{let f=rl[u.mulut]||rl.datar,_=1-xn(-16*d);for(let b in h)h[b]=Vt(h[b],f[b],_);s.clearRect(0,0,1024,747),s.lineCap=s.lineJoin="round";let x=118*(t.mataY||1),p=110*(t.mataX||1),m=a(-0.165);for(let b of[-1,1]){let S=o(b*(t.mataJ||0.375)),C=De(u.kelopak),G=De(u.girang);if(s.fillStyle="rgba(226,88,62,.30)",s.beginPath(),s.ellipse(o(b*0.69),a(-0.53)-6*G,66+8*G,34,0,0,7),s.fill(),G<0.55&&C<0.93){s.save(),s.beginPath(),s.ellipse(S,m,p,x,0,0,7),s.fillStyle="#fffdf8",s.fill(),s.clip();let B=S+u.gx*50,rt=m+8+u.gy*54,et=56*u.pupil*(t.iris||1);s.fillStyle=hs,s.beginPath(),s.arc(B,rt,et+8,0,7),s.fill();let pt=s.createLinearGradient(0,rt-et,0,rt+et);pt.addColorStop(0,t.iris1||"#42200f"),pt.addColorStop(1,t.iris2||"#c4722f"),s.fillStyle=pt,s.beginPath(),s.arc(B,rt,et,0,7),s.fill(),s.strokeStyle=t.iris3||"rgba(255,178,92,.5)",s.lineWidth=3.4;for(let W=0;W<18;W++){let Mt=W/18*Ee+0.1;s.beginPath(),s.moveTo(B+Xt(Mt)*et*0.6,rt+lt(Mt)*et*0.6),s.lineTo(B+Xt(Mt)*et*0.92,rt+lt(Mt)*et*0.92),s.stroke()}s.fillStyle="#170b0d",s.beginPath(),s.arc(B,rt,et*0.5,0,7),s.fill(),s.fillStyle="#fff",s.beginPath(),s.arc(B-et*0.36,rt-et*0.42,et*0.3,0,7),s.arc(B+et*0.4,rt+et*0.4,et*0.13,0,7),s.fill(),s.fillStyle="rgba(60,40,70,.16)",s.fillRect(S-p,m-x,p*2,34+x*2*C);let bt=m-x+x*2*C,j=16*(1-C)+4;if(s.fillStyle=c,s.beginPath(),s.moveTo(S-p-6,m-x-8),s.lineTo(S+p+6,m-x-8),s.lineTo(S+p+6,bt+j*0.5),s.quadraticCurveTo(S,bt-j,S-p-6,bt+j*0.5),s.fill(),s.strokeStyle=hs,s.lineWidth=19,s.beginPath(),s.moveTo(S-p-6,bt+j*0.5),s.quadraticCurveTo(S,bt-j,S+p+6,bt+j*0.5),s.stroke(),u.bawah>0.02){let W=m+x-x*1.15*u.bawah;s.fillStyle=t.kulit,s.beginPath(),s.moveTo(S-p-6,m+x+8),s.lineTo(S+p+6,m+x+8),s.lineTo(S+p+6,W+14),s.quadraticCurveTo(S,W-26,S-p-6,W+14),s.fill(),s.lineWidth=11,s.beginPath(),s.moveTo(S-p,W+14),s.quadraticCurveTo(S,W-26,S+p,W+14),s.stroke()}s.restore(),s.strokeStyle=hs,s.lineWidth=13,s.beginPath(),s.ellipse(S,m,p,x,0,0,7),s.stroke(),s.strokeStyle=l,s.lineWidth=8,s.beginPath(),s.ellipse(S,m-6,p+7,x+19,0,dt*1.2,dt*1.8),s.stroke()}else{let B=G>=0.55;if(s.fillStyle=c,!B)s.globalAlpha=0.55,s.beginPath(),s.ellipse(S,m+2,p,x*0.8,0,dt,Ee),s.fill(),s.globalAlpha=1;s.strokeStyle=hs,s.lineWidth=21;let rt=m+(B?26:10),et=B?-86:58;if(s.beginPath(),s.moveTo(S-p*0.86,rt),s.quadraticCurveTo(S,rt+et,S+p*0.86,rt),s.stroke(),!B)for(let pt of[-0.62,0,0.62])s.lineWidth=9,s.beginPath(),s.moveTo(S+pt*p,rt+26-de(pt)*16),s.lineTo(S+pt*p*1.13,rt+46-de(pt)*14),s.stroke()}let z=u.alis+b*u.alisBeda*0.5,H=u.alisM,q=m-x-46-z*36,V=S-b*70,Z=S+b*84;s.strokeStyle=t.rambut,s.lineWidth=t.alisTebal||27,s.beginPath(),s.moveTo(V,q+12+H*32),s.quadraticCurveTo(S+b*4,q-24-z*6+H*6,Z,q+8-H*16),s.stroke()}s.strokeStyle=l,s.lineWidth=11,s.beginPath(),s.arc(512,a(-0.37),17,0.3,2.8),s.stroke();let v=512,y=a(-0.62),w=h.w*1.33,R=h.k*1.33,E=h.b*1.33,T=De(u.hisap)*h.o;if(h.o>0.05){s.globalAlpha=h.o,s.fillStyle=c,s.beginPath(),s.ellipse(v,y,50,53,0,0,7),s.fill(),s.strokeStyle=l,s.lineWidth=7,s.stroke(),s.globalAlpha=h.o*(0.45+0.55*T),s.lineWidth=11;for(let b of[-1,1]){let S=128-16*T;s.beginPath(),s.moveTo(v+b*(S+30),y-74),s.quadraticCurveTo(v+b*(S-22*T),y-8,v+b*(S+22),y+56),s.stroke()}s.globalAlpha=h.o*0.5,s.lineWidth=7;for(let b of[-1,1])s.beginPath(),s.arc(v,y,68,b>0?-0.55:dt-0.55,b>0?0.55:dt+0.55),s.stroke();s.globalAlpha=1}s.strokeStyle=hs;let L=14;if(s.lineWidth=L,s.beginPath(),s.moveTo(v-w,y-R*0.6),E<5){if(s.quadraticCurveTo(v,y+R*1.1,v+w,y-R*0.6),s.stroke(),R>8){s.lineWidth=9;for(let b of[-1,1])s.beginPath(),s.arc(v+b*(w+3),y-R*0.6-2,13,b>0?-1.2:dt-1.3,b>0?1.3:dt+1.2),s.stroke()}}else{if(s.bezierCurveTo(v-w*0.62,y-R*0.6-E*(R>10?0.06:0.68),v+w*0.62,y-R*0.6-E*(R>10?0.06:0.68),v+w,y-R*0.6),s.bezierCurveTo(v+w*0.78,y+E*(R>10?1.02:0.68),v-w*0.78,y+E*(R>10?1.02:0.68),v-w,y-R*0.6),s.fillStyle="#5e1522",s.fill(),s.save(),s.clip(),h.l>0.05)s.fillStyle="#e8606a",s.beginPath(),s.ellipse(v,y+E*0.72,w*0.62,E*0.42*h.l,0,0,7),s.fill();if(h.g>0.05)s.fillStyle="#fffdf6",s.fillRect(v-w,y-E,w*2,E*0.72*h.g+E*0.25);s.restore(),s.stroke()}r.needsUpdate=!0},r.gambar({...Aa}),r}var xa=[0.148,0.164,0.152,0.122],ru=[0.076,0.026,-0.025,-0.074],ol=[0.0325,0.0335,0.0325,0.0295],au=(t)=>[[[-0.006,0.05,0],[0.088,0.05,0.043]],[[0,-0.025,0.002],[0.084,0.075,0.046]],[[-t*0.045,-0.045,0.016],[0.05,0.062,0.042]],[[0,-0.095,0],[0.052,0.06,0.042]]].map(([e,n])=>({c:K(...e),r:K(...n)}));function ou(t,e){let n=9;for(let{c:i,r:s}of e){let r=(t.x-i.x)/s.x,o=(t.y-i.y)/s.y,a=(t.z-i.z)/s.z,c=Gi(r,o,a),l=Gi(r/s.x,o/s.y,a/s.z)||0.000001;n=Cl(n,c*(c-1)/l,0.05)}return n}var cg=(t)=>({a:K(-t*0.05,-0.052,0.012),d:K(-t*0.74,0.64,0.16).normalize(),l:K(t*0.3,0.72,0.72).normalize(),p:[0.082,0.068],r:0.0355}),hg=()=>[-0.036,0.002,0.04].map((t)=>({g:an([[t,0.052,-0.043,0.0015],[t,0.03,-0.0475,0.0046],[t,0,-0.0475,0.0046],[t,-0.018,-0.046,0.0015]],6,10),c:hs}));function ug(t){return on(vn([{g:new rn(0.0555,0.021,14,34),p:[0,-0.137,0],r:[dt/2,0,0],s:[1,1,1]}]),t,0.011)}function dg(t,e){let n=new nn,i=au(t),s=cg(t),r=K(-0.26,-0.2,-0.075),o=K(0.26,0.3,0.11),c=[],l=[0.16,0.045,-0.075,-0.2].map((T)=>-t*T),h=(T)=>{let L=-t*ru[T],b=K(lt(l[T]),Xt(l[T]),0),S=K(L*0.94,0.07,-0.002);return{a:S,d:b,L:[{p:K(L*0.7,0.015,0),r:0.034},{p:S,r:ol[T]},{p:S.clone().addScaledVector(b,xa[T]*0.55),r:ol[T]*0.98},{p:S.clone().addScaledVector(b,xa[T]),r:ol[T]*0.9}]}};for(let T=0;T<5;T++){let L=T<4?h(T):{a:s.a,d:s.d,L:[{p:s.a,r:0.038},{p:s.a.clone().addScaledVector(s.d,s.p[0]),r:s.r},{p:s.a.clone().addScaledVector(s.d,s.p[0]+s.p[1]),r:s.r*0.88}]},b=(Z)=>Cl(ou(Z,i),eu(Z,L.L),0.034),S=on(nu(b,r,o,0.0135),e,0.011);S.frustumCulled=S.children[0].frustumCulled=!1,n.add(S);let C=S.geometry.attributes.position.array.slice(),G=S.geometry.attributes.normal.array.slice(),z=C.length/3,H=new Float32Array(z*3),q=T<4?[0,xa[T]*0.4,xa[T]*0.72]:[0,s.p[0]],V=K();for(let Z=0;Z<z;Z++){V.set(C[Z*3],C[Z*3+1],C[Z*3+2]).sub(L.a);let B=V.dot(L.d),rt=V.addScaledVector(L.d,-B).length(),et=Le(0.082,0.046,rt);H[Z*3]=Le(-0.034,0.03,B)*et;for(let pt=1;pt<q.length;pt++)H[Z*3+pt]=Le(q[pt]-0.026,q[pt]+0.026,B)*et}c.push({m:S,P0:C,N0:G,B:H,q:L,sd:q})}let u=Array.from({length:5},(T,L)=>new Vn(0.3,4-L*0.32,0.66)),d=new Vn(0.3,3.4,0.66),f=[new ne,new ne,new ne],_=new ne,x=new ne,p=K(),m=K(),v=K(),y=K(),w=K(),R=(T,L,b,S,C)=>{if(_.makeRotationAxis(S,C),x.makeTranslation(-b.x,-b.y,-b.z),T.makeTranslation(b.x,b.y,b.z).multiply(_).multiply(x),L)T.premultiply(L);return T};function E(T,L,b=0){let[S,C,G]=Ph[T]||Ph.santai,z=d.ke(C,L);c.forEach(({m:H,P0:q,N0:V,B:Z,q:B,sd:rt},et)=>{if(et<4){let W=u[et].ke(S[et]+0.03*lt(b*1.7+et*0.8),L),Mt=l[et]*(z*1.25-1);p.set(Xt(l[et]),-lt(l[et]),0),R(f[0],null,B.a,fg,-Mt),x.copy(f[0]);let mt=pg.copy(f[0]);R(f[0],mt,B.a,p,W*1.42),m.copy(B.a).addScaledVector(B.d,rt[1]),R(f[1],f[0],m,p,W*1.62),m.copy(B.a).addScaledVector(B.d,rt[2]),R(f[2],f[1],m,p,W*1.05)}else{let W=u[4].ke(G,L);p.crossVectors(B.d,s.l).normalize(),R(f[0],null,B.a,p,W*1.05),m.copy(B.a).addScaledVector(B.d,rt[1]),R(f[1],f[0],m,p,be(-0.25,W*0.95))}let pt=H.geometry.attributes.position.array,bt=H.geometry.attributes.normal.array,j=rt.length;for(let W=0;W<q.length;W+=3){let Mt=Z[W];if(Mt<0.001){pt[W]=q[W],pt[W+1]=q[W+1],pt[W+2]=q[W+2],bt[W]=V[W],bt[W+1]=V[W+1],bt[W+2]=V[W+2];continue}v.set(0,0,0),w.set(0,0,0);let mt=1;for(let at=0;at<=j;at++){let _t=at===0?1-Mt:Z[W+at-1]-(at<j?Z[W+at]:0);if(de(_t)<0.0001)continue;if(y.set(q[W],q[W+1],q[W+2]),at)y.applyMatrix4(f[at-1]);if(v.addScaledVector(y,_t),y.set(V[W],V[W+1],V[W+2]),at)y.transformDirection(f[at-1]);w.addScaledVector(y,_t)}w.normalize(),pt[W]=v.x,pt[W+1]=v.y,pt[W+2]=v.z,bt[W]=w.x,bt[W+1]=w.y,bt[W+2]=w.z}H.geometry.attributes.position.needsUpdate=H.geometry.attributes.normal.needsUpdate=!0})}return{g:n,pose:E}}var fg=K(0,0,1),pg=new ne;function mg(t,e,n,i){let s=new nn,r=au(t),o=K(-0.2,-0.2,-0.1),a=K(0.2,0.34,0.3),c=new Ni;return n.forEach((l,h)=>{let u=new mr(l,!1,"centripetal"),d=Array.from({length:22},(_,x)=>({p:u.getPoint(x/21),r:i[h]*Vt(1.04,0.92,x/21)}));c.setFromPoints(d.map((_)=>_.p)).expandByScalar(0.07).expandByPoint(o.set(-0.11,-0.18,-0.07)).expandByPoint(a.set(0.11,0.12,0.07));let f=on(nu((_)=>Cl(ou(_,r),eu(_,d),0.036),c.min,c.max,0.0078),e,0.0115);s.add(f)}),s.add(on(vn(hg()),e,0)),s.add(ug(e)),{g:s}}var ds=[[0.05,0.07,0.05],[0.02,0.045,0.038],[0,0.03,0.03],[-0.03,0.034,0.034],[-0.06,0.055,0.05],[-0.1,0.105,0.078],[-0.15,0.15,0.1],[-0.21,0.175,0.118],[-0.29,0.186,0.13],[-0.38,0.194,0.138],[-0.47,0.192,0.138],[-0.53,0.172,0.126],[-0.57,0.13,0.1],[-0.585,0.06,0.05]];function gg(t){let e=0;while(e<ds.length-2&&t<ds[e+1][0])e++;let n=ds[e],i=ds[e+1],s=Le(0,1,De((t-n[0])/(i[0]-n[0])));return[Vt(n[1],i[1],s),Vt(n[2],i[2],s)]}function ll(t,e,n,i=0){let[s,r]=gg(t);return n.set((s+i)*ui(lt(e),0.8333333333333334),t,(r+i)*ui(Xt(e),0.8333333333333334))}function _g(){let n=Pr(512,512),i=n.getContext("2d"),s=In(5),r=i.createLinearGradient(0,0,0,512);r.addColorStop(0,"#fff3dc"),r.addColorStop(0.2,"#ffe2b0"),r.addColorStop(0.225,"#ffd08a"),r.addColorStop(0.25,"#f08a1c"),r.addColorStop(0.6,"#d9620f"),r.addColorStop(1,"#a23a08"),i.fillStyle=r,i.fillRect(0,0,512,512);for(let o=0;o<26;o++){i.save(),i.translate(s()*512,s.antara(120,330)),i.scale(0.62,1),i.rotate(s()*3);let a=s.antara(24,34);i.fillStyle="rgba(255,238,205,.5)",i.fillRect(-a,-a,a*2,a*2),i.fillStyle="rgba(255,255,255,.35)",i.fillRect(-a,-a,a*2,a*0.6),i.strokeStyle="rgba(255,250,238,.95)",i.lineWidth=5,i.strokeRect(-a,-a,a*2,a*2),i.restore()}i.strokeStyle="rgba(255,255,255,.55)",i.lineWidth=4;for(let o=0;o<22;o++){let a=o/22*512+s.antara(-6,6);i.beginPath(),i.moveTo(a,0),i.quadraticCurveTo(a+s.antara(-10,10),40,a+s.antara(-16,16),s.antara(60,130)),i.stroke()}i.fillStyle="rgba(255,255,255,.72)";for(let[o,a]of[[0.1,15],[0.36,9],[0.62,13],[0.88,9]])i.beginPath(),i.roundRect(o*512,110,a,s.antara(190,280),a/2),i.fill();for(let o=0;o<46;o++){let a=s()*512,c=s.antara(130,480),l=s.antara(3,7);i.fillStyle="rgba(255,255,255,.75)",i.beginPath(),i.moveTo(a,c-l*2),i.quadraticCurveTo(a+l*1.4,c+l,a,c+l*1.2),i.quadraticCurveTo(a-l*1.4,c+l,a,c-l*2),i.fill()}return fs(n,{nama:"es_teh"})}function xg(t,e,n,i){let s=new nn,r=ci(new wn({map:_g(),roughness:0.16}),-0.1,0.3),o=0.5,a=K(-0.222,-0.268,-0.012),c=K(lt(0.5),0,Xt(0.5)),l=K(Xt(0.5),0,-lt(0.5)),h=K().crossVectors(c,l),u=new ne().makeBasis(h,c,l).setPosition(a),d=u.clone().invert(),f=[-0.176,-0.24,-0.304,-0.364],_=[0.232,0.262,0.25,0.205],x=0.033,p=(mt,at)=>{let _t=K(),Zt=K(),kt=[K(ru[mt]*0.8,0.02,0.004).applyMatrix4(u)],Ft=-1.02,Gt=_[mt]*(1+0.05*at),k=f[mt],re=[];ll(k,Ft,Zt,0.01716),kt.push(Zt.clone());let Kt=0;while(Kt<Gt&&Ft<1.2)Ft+=0.03,k=f[mt]-0.012*lt(De(Kt/Gt)*dt),ll(k,Ft,_t,0.033*Vt(0.52,0.3,Kt/Gt)),Kt+=_t.distanceTo(Zt),Zt.copy(_t),re.push(Zt.clone());for(let oe of[0.3,0.55,0.78,1])kt.push(re[fe(re.length-1,gs(oe*(re.length-1)))]);return kt},m=()=>[K(0.04,-0.045,0.012).applyMatrix4(u),K(-0.222,-0.182,0.02),K(-0.196,-0.122,0.066),K(-0.14,-0.078,0.092)],v=[0,1,2,3].map((mt)=>p(mt,0)),y=m(),w=[...v.flatMap((mt)=>mt.slice(1)),...y.slice(1)],R=[];for(let mt of[...v,y])for(let at=1;at<mt.length-1;at++)for(let _t=0;_t<4;_t++)R.push(K().lerpVectors(mt[at],mt[at+1],_t/4));R.push(...w);let E=mg(t,e,[...v,y].map((mt)=>mt.map((at)=>at.clone().applyMatrix4(d))),[0.033,0.03366,0.033,0.0297,0.0365]);E.g.matrixAutoUpdate=!1,E.g.matrix.copy(u),E.g.name="tangan_genggam",s.add(E.g);let T=K(),L=yn(96,84,(mt,at,_t)=>{let Zt=Vt(ds[0][0],ds[ds.length-1][0],at),kt=mt*Ee;ll(Zt,kt,_t);let Ft=Le(-0.2,-0.05,Zt);_t.x*=1+0.05*Ft*lt(kt*9),_t.z*=1+0.05*Ft*lt(kt*9+1);let Gt=9;for(let oe of R)Gt=fe(Gt,oe.distanceTo(_t));let k=0.024*xn(-((Gt/0.032)**2)),re=0.008*xn(-(((Gt-0.06)/0.03)**2));T.set(_t.x,0,_t.z);let Kt=T.length()||1;_t.addScaledVector(T,(re-k)/Kt)},{putar:!0}),b=on(L,r,0.0095);s.add(b);let S=new Da(b),C=on(vn([{g:new rn(0.036,0.0125,8,20),c:"#e8353b",p:[0,-0.012,0],r:[dt/2,0,0]},{g:new rn(0.037,0.0115,8,20),c:"#c21f2a",p:[0,-0.032,0],r:[dt/2+0.12,0,0]}]),n,0.006);s.add(C);let G=(mt)=>(at)=>Oi(Be(at*mt)%2?"#e8353b":"#ffffff"),z=su(0.34,0.45,"sedotan"),H=new zi(z,{n:16,ruas:110,tebal:0.007,warna:G(9),tutup:[0,0.15]}),q=new zi(z,{n:12,ruas:90,tebal:0.009,warna:G(27),tutup:[0,0.15]});s.add(H.mesh,q.mesh);let V=new li(2.7,0.2),Z=K(0,-0.55,0),B=K(),rt=new ne,et=Array.from({length:5},()=>K());function pt(mt,at,_t,Zt,kt){rt.copy(mt).invert(),B.copy(Z).applyMatrix4(mt);let Ft=V.ke(B,Zt);B.copy(Ft).applyMatrix4(rt).sub(Z),B.clampLength(0,0.16),S.ubah((re)=>{let Kt=Le(-0.3,-0.6,re.y);re.x+=B.x*Kt*0.8,re.z+=B.z*Kt*0.8,re.y+=B.y*Kt*0.45;let oe=1+0.02*lt(_t.t*5+re.y*14)*Kt;return re.x*=oe,re}),b.updateMatrix();let Gt=et[3].set(0.035+B.x*-0.2,0.3,-0.06+B.z*-0.2),k=pt.m=De(pt.m+((at?1:0)-pt.m)*(1-xn(-18*Zt)));if(at)bt.copy(at).applyMatrix4(rt);Gt.lerp(bt,k),et[0].set(0.004,-0.12,0),et[1].set(0.004,0,0.004),et[2].set(Vt(0.012,Gt.x*0.35,k),Vt(0.17,Gt.y*0.6,k),Vt(0.012,Gt.z*0.25+0.03,k)),H.atur(et.slice(0,4),(re)=>0.0165*(1+(re>0.6&&re<0.76?0.16*lt((re-0.6)*235):0)),us)}pt.m=1;let bt=K(),j=0,W=Array.from({length:6},()=>K());function Mt(mt,at,_t,Zt){if(j=La(j,_t,4.5,at),q.mesh.visible=j>0.02,!q.mesh.visible)return;s.updateWorldMatrix(!0,!1),rt.copy(s.matrixWorld).invert();let kt=W[5].copy(mt).applyMatrix4(rt),Ft=j;W[0].set(-0.01,-0.12,0.006),W[1].set(-0.012,0.03,0.006),W[2].set(-0.1,0.26,0.05),W[3].set(Vt(-0.1,kt.x,0.3)-0.62,0.74+kt.y*0.12,Vt(0.05,kt.z,0.22)),W[4].set(Vt(-0.1,kt.x,0.72)-0.5,Vt(0.55,kt.y,0.72)+0.46,Vt(0.05,kt.z,0.68));for(let Gt=2;Gt<6;Gt++)W[Gt].x=Vt(-0.02,W[Gt].x,Ft),W[Gt].y=Vt(0.05+Gt*0.03,W[Gt].y,Ft),W[Gt].z=Vt(0.01,W[Gt].z,Ft);q.atur(W,(Gt)=>Vt(0.0175,0.03,Gt),us)}return{g:s,gerak:pt,panjang:Mt,pangkal:K(0,-0.15,0).applyMatrix4(u),arah:c.clone().negate(),plastik:b,ikat:C,sedot1:H,sedot2:q,tangan:E}}function yg({nama:t="orang",warna:e={},gayaRambut:n="topi",tas:i=!1,papan:s=!1,barang:r=null,topi:o=!1,berhijab:a=!1,pelengkap:c=null}={}){let l={kulit:"#e8ad7c",kulit2:"#d3935f",kulit3:"#a8643a",atasan:"#ffc21f",atasan2:"#f09a12",lipatan:"#a65c06",celana:"#2b417c",celana2:"#1c2c58",rambut:"#4a2c22",rambut2:"#22121a",rambut3:"#a8683c",sepatu:"#e8353b",tas:"#12a59b",tas2:"#0d7f7a",sarung:"#fbfaf5",topi:"#12a59b",topi2:"#0b7d78",...e},h=new nn;h.name=t,iu||=new Zo({vertexColors:!0,flatShading:!0});let u=ci(xl("kain",{vertexColors:!0,roughness:0.92,normalScale:new ie(0.1,0.1)}),0.02,0.2),d=ci(new wn({vertexColors:!0,roughness:0.55}),0.04,0.16,0.35),f=ci(new wn({vertexColors:!0,roughness:0.6}),0.04,0.16,0.55),_=ci(new wn({vertexColors:!0,color:l.sarung,roughness:0.7}),0.02,0.16,0.1),x=ci(new wn({vertexColors:!0,roughness:0.5}),0.1,0.22),p=ci(xl("karat",{vertexColors:!0,roughness:0.7,metalness:0.05}),0.02,0.2),m=lg(l),v=ci(new wn({map:m,transparent:!0,roughness:0.5,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),0.04,0.16,0.55),y=(J,g,A,N=0.012)=>{let U=on(vn(A),g,N);return J.hi.add(U),U},w=ai(h,[0,0.13,0]);if(s){ki(w,[_n(0.5,0.07,1.7,"#2f9e94"),_n(0.5,0.12,0.16,"#333",[0,-0.08,0.5]),_n(0.5,0.12,0.16,"#333",[0,-0.08,-0.5])]);let J=(g,A)=>yn(10,24,(N,U,D)=>{let tt=(U-0.5)*1.84,st=de(tt)/0.92,Et=0.27*A*(1-ui(be(0,st-0.62)/0.38,2.4)*0.9);D.set((N-0.5)*2*Et*(g>0?1:-1),g+(st>0.66?(st-0.66)*0.5:0),tt)});y(w,p,[{g:J(0.05,1),c:"#20242e"},{g:J(-0.005,1),c:"#e8353b"},{g:J(0.022,1.04),c:"#f4c98e"},{g:J(0.018,1.04),c:"#f4c98e",s:[-1,1,1]},...[-1,1].map((g)=>({g:Sr(0.34,0.05,0.09,0.02),c:"#aab1bb",p:[0,-0.045,g*0.52]}))],0.01)}let R=s?[-1,1].flatMap((J)=>[-1,1].map((g)=>{let A=on(vn([{g:Yh(0.075,0.075,0.08,18),c:"#fff3d6",r:[0,0,dt/2]},...[0,1,2].map((N)=>({g:ye(0.084,0.02,0.11),c:"#e8353b",r:[N*dt/3,0,0]}))]),p,0.008);return A.position.set(g*0.19,-0.055,J*0.52),w.hi.add(A),A})):[],E=new nn;h.add(E);let T=ai(E);ki(T,[_n(0.7,0.74,0.5,l.atasan,[0,0.2,0]),_n(0.5,0.5,0.24,l.tas,[0,0.24,-0.36])]);let L=[[0.64,0.1,0.09],[0.6,0.19,0.16],[0.5,0.285,0.225],[0.34,0.34,0.275],[0.12,0.372,0.305],[-0.06,0.4,0.335],[-0.2,0.425,0.358],[-0.3,0.432,0.366]],b=(J)=>{let g=0;while(g<L.length-2&&J<L[g+1][0])g++;let A=L[g],N=L[g+1],U=De((J-A[0])/(N[0]-A[0]));return[Vt(A[1],N[1],U),Vt(A[2],N[2],U)]},S=(J,g,A,N=K())=>{let[U,D]=b(g);return N.set((U+A)*ui(lt(J),0.9090909090909091),g,(D+A)*ui(Xt(J),0.9090909090909091))},C=[[0.95,0.46,0.62,0.34],[1.02,0.4,0.78,0.27],[-0.95,0.46,-0.62,0.34],[-1.02,0.4,-0.78,0.27],[1.25,-0.02,0.95,-0.12],[-1.25,-0.02,-0.95,-0.1],[0.5,-0.15,0.62,-0.02],[-0.42,-0.16,-0.55,-0.05],[2.2,0.3,2.6,0.18],[-2.2,0.3,-2.6,0.18]].map(([J,g,A,N])=>({g:an([0,0.33,0.66,1].map((U)=>{let D=S(Vt(J,A,U),Vt(g,N,U)-0.02*lt(U*dt),0.001);return[D.x,D.y,D.z,0.0008+0.0052*lt(U*dt)**0.8]}),6,10),c:l.lipatan})),G=(J,g,A,N)=>Array.from({length:A},(U,D)=>{let tt=D/A*Ee,st=S(tt,J,g);return{g:ye(0.026,0.006,0.006),c:N,p:[st.x,st.y,st.z],r:[0,tt,0]}}),z=[];for(let J=0;J<=26;J++){let g=Vt(0.64,-0.22,J/26);z.push([g,...b(g)])}let H=yn(20,10,(J,g,A)=>{let N=(J-0.5)*(1.05+g*0.42);S(N,0.1-g*0.25,0.012,A)}),q=y(T,u,[{g:ke(z,{n:48}),c:l.atasan},{g:ke([[-0.2,0.418,0.352],[-0.215,0.44,0.373],[-0.25,0.446,0.379],[-0.29,0.44,0.373],[-0.305,0.41,0.345]],{n:48}),c:l.atasan2},...Array.from({length:34},(J,g)=>{let A=g/34*Ee,N=S(A,-0.255,0.013);return{g:ye(0.006,0.062,0.006),c:l.lipatan,p:[N.x,N.y,N.z],r:[0,A,0]}}),{g:H,c:l.atasan2},...[-1,1].map((J)=>({g:an([0,0.5,1].map((g)=>{let A=S(J*Vt(0.525,0.735,g),0.1-g*0.25,0.016);return[A.x,A.y,A.z,0.006]}),6,8),c:l.lipatan})),...C,...G(-0.185,0.004,40,l.lipatan)]),V=y(T,u,[{g:new rn(0.235,0.088,12,34),c:l.atasan2,p:[0,0.6,-0.03],r:[dt/2-0.22,0,0],s:[1,1,0.9]},{g:new rn(0.262,0.06,10,34),c:l.atasan,p:[0,0.545,-0.05],r:[dt/2-0.3,0,0],s:[1.04,1,0.9]},{g:We(0.27,0.21,0.15,22,14),c:l.atasan,p:[0,0.46,-0.28]},{g:an([[-0.2,0.5,-0.38,0.002],[-0.08,0.42,-0.43,0.006],[0.08,0.42,-0.43,0.006],[0.2,0.5,-0.38,0.002]],6,12),c:l.lipatan}]),Z=i?y(T,p,[{g:Sr(0.52,0.58,0.25,0.1,4),c:l.tas,p:[0,0.2,-0.44]},{g:Sr(0.4,0.25,0.11,0.05,3),c:l.tas2,p:[0,0.08,-0.575]},{g:Sr(0.12,0.05,0.04,0.015),c:"#ffe9b8",p:[0,0.1,-0.635]},{g:an([[0,0.5,-0.4,0.02],[0,0.58,-0.48,0.022],[0,0.5,-0.56,0.02]],8,8),c:l.tas2}],0.01):null,B=i?y(T,p,[-1,1].map((J)=>({g:an([[J*0.2,0.5,-0.3,0.034],[J*0.25,0.62,-0.08,0.037],[J*0.235,0.47,0.22,0.037],[J*0.29,0.2,0.272,0.035],[J*0.37,0.05,0.1,0.033],[J*0.36,0.02,-0.12,0.03]],8,26),c:l.tas2})),0.009):null,rt=new Da(q),et=B?new Da(B):null,pt=new li(2.3,0.24),bt=new li(3,0.3),j=(a?[]:[-1,1]).map((J)=>{let g=new zi(u,{n:9,ruas:18,tebal:0.007,warna:(A)=>Oi(A>0.84?l.sepatu:"#ffffff")});return E.add(g.mesh),T.hi.add(g.mesh),{s:J,L:g,a:new li(3.1,0.16),b:new li(2.2,0.13),Q:[K(),K(),K(),K()]}}),W=ai(E,[0,0.99,0.02]);W.scale.setScalar(og),ki(W,[_n(0.74,0.66,0.66,l.kulit),_n(0.8,0.26,0.72,l.rambut,[0,0.26,-0.02]),_n(0.1,0.13,0.02,"#111",[-0.17,-0.04,0.335]),_n(0.1,0.13,0.02,"#111",[0.17,-0.04,0.335]),_n(0.14,0.05,0.02,"#7c1f2c",[0,-0.21,0.335])]);let Mt=y(W,f,[{g:yn(44,28,(J,g,A)=>Bi(J*Ee,dt/2-g*dt,1,A),{putar:!0}),c:l.kulit},...(a?[]:[-1,1]).flatMap((J)=>[{g:We(0.05,0.085,0.06,14,10),c:l.kulit,p:[J*0.43,-0.06,0]},{g:We(0.012,0.045,0.03,10,8),c:l.kulit2,p:[J*0.476,-0.06,0.01]}])],0.013);Mt.receiveShadow=!1;let mt=(J)=>{let g=de(J);return g<1?0.55:Vt(0.55,0.12,Le(1,1.3,g))+Vt(0,-0.62,Le(1.66,2,g))};y(W,x,[{g:yn(120,24,(J,g,A)=>{let N=J*Ee;if(N>dt)N-=Ee;let U=n==="hijab"?1.2:mt(N),D=fe(1,g*24/21),tt=g*24>21?(g*24-21)/3:0;return Bi(N,dt/2+(U-dt/2)*D,1.045-0.06*tt,A)},{putar:!0}),c:l.rambut2}],0);let at=rg(sg[n](),Bi,{n:14,ruas:14,warna:l.rambut,gelap:l.rambut2,kilau:l.rambut3}),_t=on(at.g,x,0.0085);_t.frustumCulled=_t.children[0].frustumCulled=!1,W.hi.add(_t);let Zt=[[0,0.1,0.46],[0.5,0,0],[-0.5,0,0],[0,-0.2,-0.48]].map(([J,g,A],N)=>({a:K(J,g,A),ps:new li(2.7+N*0.17,0.24),d:K()})),kt=Zt.map((J)=>J.d),Ft=new nn;if(o)W.hi.add(Ft);let Gt=(J)=>0.58-0.18*Le(0.5,2.2,de(J)),k=(J,g,A,N)=>(Bi(J,g,1.125*A,N),N.y=N.y*1.1+0.035*lt(be(0,g))-0.012,N),re=(J)=>{let g=J*Ee;return g>dt?g-Ee:g};Ft.add(on(vn([{g:yn(96,34,(J,g,A)=>{let N=re(J),U=fe(1,g*34/31),D=g*34>31?(g*34-31)/3:0;return k(N,dt/2+(Gt(N)-dt/2)*U,1-0.1*D,A)},{putar:!0,warna:(J)=>Oi(de(re(J))<0.52?"#ffffff":l.topi)})},{g:We(0.034,0.02,0.034,16,10),c:l.topi2,p:[0,k(0,dt/2,1,K()).y+0.008,0]},...[-2.62,-1.57,1.57,2.62,-0.53,0.53].map((J)=>({g:an([0.03,0.3,0.6,0.9].map((g)=>{let A=k(J,dt/2+(Gt(J)-dt/2)*g,1.004,K());return[A.x,A.y,A.z,0.0042]}),6,16),c:l.topi2}))]),u,0.0135));let Kt=(J)=>yn(44,18,(g,A,N)=>{let U=(g-0.5)*2,D=U*0.92,tt=1-de(U)**2.6;k(D,0.55,0.985,N);let st=0.3*tt**0.62*A;return N.z+=st,N.x*=1+0.08*A*(1-de(U)),N.y+=0.006+0.03*A*tt-0.05*U*U*(0.3+A*0.7)+(J?0.0125:-0.0125)*(1-A**8),N}),oe=Kt(!1);{let J=oe.index.array;for(let g=0;g<J.length;g+=3){let A=J[g];J[g]=J[g+1],J[g+1]=A}oe.computeVertexNormals()}Ft.add(on(vn([{g:Kt(!0),c:l.topi}]),u,0.0125),on(vn([{g:oe,c:l.topi2}]),su(0.42,0.9,"lidah"),0.0125));let At=[new Vn(0,3.2,0.3),new Vn(0,2.8,0.3)],Ue=new Pe(yn(34,26,(J,g,A)=>Bi((J*2-1)*0.98,0.42-1.42*g,1.008,A)),v);W.hi.add(Ue),c?.({kepala:W.hi,badan:T.hi,kain:u,helaiB:x,licin:p,W0:l});let Nt=Bi(0,-0.62,1,K()),$t=[-1,1].map((J)=>{let g=ai(h),A=ai(h),N=ai(h),U=ai(h);ki(g,[_n(0.2,0.36,0.2,l.celana,[0,-0.18,0])]),ki(A,[_n(0.15,0.34,0.15,l.kulit,[0,-0.17,0])]),ki(N,[_n(0.22,0.16,0.4,l.sepatu,[0,-0.03,0.08])]);let D=new zi(d,{n:16,ruas:26,tebal:0.011,tutup:[0,0],warna:(st)=>Oi(st>0.8?"#ffffff":l.kulit)}),tt=new zi(u,{n:26,ruas:22,tebal:0.012,tutup:[0,0.12],warna:(st)=>Oi(st>0.86?l.celana2:l.celana)});return U.hi.add(D.mesh,tt.mesh),y(N,p,[{g:ke([[0.1,0.078,0.088,-0.03],[0.075,0.102,0.127,-0.01],[0.02,0.122,0.2,0.05],[-0.05,0.127,0.22,0.07]],{n:26}),c:l.sepatu},{g:ke([[-0.04,0.137,0.234,0.07],[-0.075,0.143,0.243,0.07],[-0.115,0.132,0.23,0.07]],{n:26}),c:"#ffffff"},{g:We(0.112,0.072,0.1,16,10),c:"#ffffff",p:[0,-0.015,0.2]},...[0,1,2].map((st)=>({g:J0(0.013,0.013,0.12,6),c:"#ffffff",p:[0.06,0.078-st*0.022,0.02+st*0.05],r:[0,0,-dt/2]})),...[-1,1].map((st)=>({g:an([[0,0.085,0.02,0.009],[st*0.05,0.11,0.03,0.01],[st*0.075,0.08,0.05,0.009],[st*0.02,0.08,0.035,0.008]],6,12),c:"#ffffff"}))],0.011),{s:J,a:g,b:A,t:N,kl:D,cl:tt,akar:K(),ujung:K(),l:K(),hem:new li(2.8,0.2),Q:[K(),K(),K(),K(),K()],C:[K(),K(),K(),K()]}}),I=0.34,M=0.33,X=[-1,1].map((J)=>{let g=ai(E),A=ai(E);ki(g,[_n(0.17,0.55,0.17,l.atasan,[0,-0.26,0])]);let N=new zi(u,{n:20,ruas:40,tebal:0.012,tutup:[0.4,0.1],warna:(tt)=>Oi(tt>0.885?l.atasan2:tt>0.872?l.lipatan:l.atasan)}),U=new zi(d,{n:14,ruas:5,tebal:0.009,tutup:[0,0],warna:()=>Oi(l.kulit)}),D=J<0&&r==="es_teh"?null:dg(J,_);return A.hi.add(N.mesh,U.mesh),{s:J,a:g,n:A,bj:N,pg:U,tg:D,akar:K(J*0.285,0.455,0),ujung:K(),l:K(),arah:K(0,1,0),px:new li(2.5,0.62),q:new Nn,qt:new Nn,siku:new Vn(0,3,0.5),Q:[K(),K(),K(),K(),K()]}}),[ot,ht]=X,Q=r==="es_teh"?xg(-1,_,p,u):null,Pt=ai(E);if(Q)ki(Pt,[_n(0.3,0.42,0.16,"#d9731c",[0,-0.32,0]),_n(0.04,0.3,0.04,"#ff5a5a",[0,0.1,0])]),Pt.hi.add(Q.g);else ot.n.hi.add(ot.tg.g);ht.n.hi.add(ht.tg.g);let gt={};for(let[J,g,A]of[["tengok",2.5,0.55],["angguk",2.4,0.5],["miring",2,0.5],["condong",1.9,0.52],["putar",1.9,0.55],["naik",2.4,0.42],["kelopak",7,0.8],["bawah",5,0.8],["girang",7,0.9],["gx",6,0.72],["gy",6,0.72],["pupil",5,0.55],["alis",4.2,0.5],["alisM",4.2,0.55],["alisBeda",4,0.6],["hisap",5,0.8],["goyang",3,0.9]])gt[J]=new Vn(Aa[J],g,A);let Tt=new li(2.2,0.56),qt=[new Vn(0,2,0.5),new Vn(0,2,0.5),new Vn(0,2,0.5)],ft=new Vn(0,4.4,0.24),wt=new Vn(0,1.8,0.5),ae={minum:null,turun:[[-0.06,0.3,0.5],[0.1,0.3,0.1]],sodor:[[-0.62,1.02,0.02],[-0.25,0.5,0.22]],angkat:[[-0.42,0.92,0.4],[-0.05,0.35,0.16]],tengah:[[-0.02,0.42,0.56],[0.02,0.1,0.02]]},Bt=2.2,vt=-1,Yt=3.4,Ht=0,Re=0,O=null,ut=K(),nt=In(77),it=K(),St=new ne,xt=new ne,jt=new Nn,Ne=new Mn,Jt=K(),Ct=K(),ze=K(),un=K(),ei=new ne,Ai=K(1,1,1),er=new ne,vs=K(),Ur=(J)=>J.s,bs=(J)=>({...Aa,tengok:J.lirik*0.4,gx:J.lirik,gy:-0.3*J.genting-0.7*J.dongak,alis:be(J.genting*0.6,J.dongak*0.7),kelopak:J.raut==="kaget"?0.08:J.bagi?0.3:0.42,mulut:J.raut==="senyum"?"tawa":J.raut,barang:J.bagi?"sodor":"minum",girang:0});function Nr(J,g){O=J;let A=J.hk=(J.hk||0)+1,N=A<40||J.jalan>0.04||J.duduk>0&&J.duduk<1,U=J.t,D=J.akt?{...Aa,...J.akt}:bs(J),tt=De(J.v/10,0,1.5),st={};for(let Y in gt)st[Y]=gt[Y].ke(D[Y],g);if(Ht=La(Ht,J.vx*-0.055,8,g),Re=La(Re,J.vx*-0.07,7,g),J.hentak)ft.v+=J.hentak*1.5;let Et=ft.ke(0,g),It=tt*(0.004*lt(U*31)+0.003*lt(U*47.3));h.rotation.y=Re,h.rotation.z=-Ht*0.7,w.rotation.z=Ht*-0.7,w.position.y=0.13+be(0,Et*0.5)+It,w.rotation.x=Et*0.12;for(let Y of R)Y.rotation.x+=J.v*g/0.075;let Wt=!J.akt||J.akt.dorong;if(vt<0){if(Yt-=g*(J.v>1?1:0),Yt<0&&Wt&&D.barang!=="sodor")vt=0,Yt=4.2}else if(vt+=g/0.95,vt>=1)vt=-1;let zt=vt<0?0:lt(vt*dt),Rt=lt(U*2.3),pe=0.045+0.05*zt+0.02*tt-st.naik*0.06-Et*0.5+de(st.condong)*0.1;E.position.set(-Ht*0.25,0.93-0.225*(J.duduk||0)-pe+0.005*Rt+It*0.5,-0.02-0.05*zt-st.condong*0.22),E.rotation.set(0.05+tt*0.05+zt*0.14+st.condong,st.putar-zt*0.2,Ht*0.5+0.012*lt(U*1.1)),E.updateMatrix(),W.position.set(0,0.99+0.004*Rt-Et*0.12,0.02),W.rotation.set(-0.05+st.angguk-st.condong*0.55+Et*0.5,-st.putar*0.8+st.tengok+zt*0.16,st.miring+0.025*lt(U*0.9)-Ht*0.4),W.updateMatrix(),xt.multiplyMatrices(E.matrix,W.matrix);for(let Y of $t){if(J.beku)continue;Y.akar.set(Y.s*0.165,-0.14,0).applyMatrix4(E.matrix);let le=w.position.y-0.13;if(!s){let Ot=J.duduk||0,tn=J.jalan||0,Ve=(J.fase||0)+(Y.s>0?dt:0);Y.ujung.set(Y.s*Vt(0.17,0.2,Ot),0.135+tn*0.13*be(0,Xt(Ve)),0.02*Y.s*(1-tn)+0.44*Ot+tn*0.3*lt(Ve)),Y.t.rotation.set(tn*-0.35*lt(Ve),Y.s*0.16,0)}else if(Y.s>0)Y.ujung.set(0.03,0.315+le,0.46),Y.t.rotation.set(0,0.28,0);else if(vt<0)Y.ujung.set(-0.02,0.315+le,-0.44),Y.t.rotation.set(0,-0.85,0);else{let Ot=vt,tn=Le(0,0.22,Ot)*(1-Le(0.74,1,Ot)),Ve=Ot<0.22?Vt(-0.44,0.34,Le(0,0.22,Ot)):Ot<0.62?Vt(0.34,-0.62,(Ot-0.22)/0.4):Vt(-0.62,-0.44,Le(0.62,1,Ot));Y.ujung.set(-0.02-0.32*tn,0.315-0.185*tn+(Ot>0.62?0.16*lt((Ot-0.62)/0.38*dt):0),Ve),Y.t.rotation.set(Ot>0.5&&Ot<0.85?0.5*lt((Ot-0.5)/0.35*dt):0,-0.85*(1-tn),0)}ut.set(Y.s*0.4,0.1+0.9*(J.duduk||0),1),Ih(Y.akar,Y.ujung,0.36,0.34,ut,Y.l),sl(Y.a,Y.akar,Y.l),sl(Y.b,Y.l,Y.ujung),Y.t.position.copy(Y.ujung).y-=0.02;let ce=Y.Q;ce[0].copy(Y.akar),ce[1].lerpVectors(Y.akar,Y.l,0.55),ce[2].copy(Y.l),ce[3].lerpVectors(Y.l,Y.ujung,0.5),ce[4].copy(Y.ujung).y+=0.01,Y.kl.atur(ce,(Ot)=>0.079-0.021*Ot+0.007*xn(-(((Ot-0.5)/0.06)**2))+(Ot>0.8?0.014+0.003*lt(Ot*160):0),us),Jt.lerpVectors(Y.akar,Y.l,1.02);let je=Y.hem.ke(Jt,g,un.set(0,0,-6*tt)),Ie=Y.C;Ct.subVectors(je,Jt).clampLength(0,0.07),Ie[0].copy(Y.akar),Ie[0].y+=0.07,Ie[1].lerpVectors(Y.akar,Y.l,0.3).addScaledVector(Ct,0.15),Ie[2].lerpVectors(Y.akar,Y.l,0.68).addScaledVector(Ct,0.5),Ie[3].copy(Jt).add(Ct),Y.cl.atur(Ie,(Ot,tn)=>{let Ve=Le(0.35,1,Ot);return 0.148+0.034*Ot+Ve*(0.011*lt(tn*3+U*9+Y.s)*(0.35+tt*0.65)+0.006*lt(tn*7-U*6))+0.006*lt(Ot*26+tn*2)*(1-Ot)+(Ot>0.86?0.006:0)},us)}let Se=null;if(Q){it.copy(Nt).applyMatrix4(W.matrix);let Y=D.barang==="minum",le=ae[D.barang];if(Y)Jt.set(it.x*0.55-0.045,it.y-0.285+0.012*st.hisap*lt(U*2.9),it.z+0.125),Ct.set(0.16,0.22,0.02);else Jt.set(...le[0]),Ct.set(...le[1]),Jt.y+=0.012*lt(U*2.1);let ce=Tt.ke(Jt,g),je=qt[0].ke(Ct.x,g),Ie=qt[1].ke(Ct.y,g),Ot=qt[2].ke(Ct.z,g);jt.setFromEuler(Ne.set(je+0.02*lt(U*2.3),Ie,Ot+0.025*lt(U*1.7)+Ht*0.5)),Pt.position.copy(ce),Pt.quaternion.copy(jt),Pt.updateMatrix(),St.multiplyMatrices(E.matrix,Pt.matrix),Se=Y&&ze.subVectors(ce,Jt).length()<0.16?ze.set(Nt.x,Nt.y-0.004,Nt.z-0.012).applyMatrix4(xt):null,Q.gerak(St,Se,J,g,st.hisap*(0.5+0.5*lt(U*5.8))+de(Et)*6),ot.ujung.copy(Q.pangkal).applyMatrix4(Pt.matrix),ot.arah.copy(Q.arah).applyQuaternion(jt)}for(let Y of X){if(!(Q&&Y===ot)){let Ot=Y===ht?D.kiri:D.kanan,tn=Ot==="ketik"?0.03*be(0,lt(U*15+Ur(Y)*1.7))*(D.cepat??1):0,Ve=yl[Ot]||yl.seimbang,$i=Y.s,ji=st.goyang*lt(U*9.4)*0.5,zu=tt*0.05;if(Jt.set($i*Ve.p[0]+$i*ji*0.1,Ve.p[1]+tn+(Ot==="seimbang"?0.03*lt(U*1.7)+zu+0.2*zt+Et*-1.2:0.008*lt(U*2.4)),Ve.p[2]+(Ot==="seimbang"?0.04*lt(U*1.3)+0.2*zt:0)),Y.ujung.copy(Y.px.ke(Jt,g)),Ct.set($i*Ve.j[0]+$i*ji*0.55,Ve.j[1],Ve.j[2]).normalize(),ze.set($i*Ve.t[0],Ve.t[1],Ve.t[2]),ze.addScaledVector(Ct,-ze.dot(Ct)).normalize(),vs.crossVectors(Ct,ze),Y.qt.setFromRotationMatrix(er.makeBasis(vs,Ct,ze)),Y.q.slerp(Y.qt,1-xn(-9.5*g)),Y.arah.set(0,-1,0).applyQuaternion(Y.q),Y.tg.g.quaternion.copy(Y.q),Y.tg.g.position.copy(Y.ujung).addScaledVector(Y.arah,-0.15),N||(A+(Y.s>0?2:0))%4===0)Y.tg.pose(Ve.jari,N?g:g*4,U)}ut.set(Y.s*0.85,-0.55,-0.35),Ih(Y.akar,Y.ujung,I,M,ut,Y.l),sl(Y.a,Y.akar,Y.l);let le=Y.Q;le[0].copy(Y.akar).x-=Y.s*0.05,le[1].lerpVectors(Y.akar,Y.l,0.6),le[2].copy(Y.l),Jt.copy(Y.ujung).addScaledVector(Y.arah,0.05),le[3].lerpVectors(Y.l,Jt,0.56),le[4].copy(Jt),Ct.subVectors(Y.l,Y.akar).normalize(),ze.subVectors(Y.ujung,Y.l).normalize();let ce=De(1-Ct.dot(ze));vs.addVectors(Ct,ze).normalize();let je=Ct.sub(ze).normalize();Y.bj.atur(le,(Ot,tn)=>{if(Ot>0.885)return Ot>0.985?0.092:0.1;let Ve=0.5-0.5*Xt(tn),$i=xn(-(((Ot-0.52)/0.15)**2)),ji=Vt(0.13,0.103,Le(0,0.62,Ot));return ji+=ce*$i*(Ve*(0.011*lt(Ot*62)-0.008)+0.007*(1-Ve)),ji+=0.004*lt(Ot*17+tn*2+Y.s)*Le(0.05,0.2,Ot)*(1-Le(0.6,0.8,Ot)),ji+=0.017*xn(-(((Ot-0.815)/0.05)**2))+0.006*xn(-(((Ot-0.7)/0.035)**2)),ji+tt*0.002*lt(U*11+Ot*12+tn*2)},je);let Ie=[Jt,Ct.copy(Y.ujung).addScaledVector(Y.arah,0.01),ze.copy(Y.ujung).addScaledVector(Y.arah,-0.03)].map((Ot)=>Ot.clone());Ie[0].addScaledVector(Y.arah,0.03),Y.pg.atur(Ie,()=>0.05,us)}Jt.set(0,-0.3,0).applyMatrix4(E.matrix);let Ce=pt.ke(Jt,g,un.set(0,0,-9*tt));ei.copy(E.matrix).invert();let qe=Ct.copy(Ce).applyMatrix4(ei);qe.y+=0.3,qe.clampLength(0,0.11);let{x:_e,y:Lt,z:Zn}=qe,xe=st.condong,Pn=Rt,di=(Y)=>{let le=De((0.3-Y.y)/0.6)**1.5,ce=Math.atan2(Y.x,Y.z),je=0.5-0.5*Xt(ce),Ie=1+le*tt*(0.014*lt(ce*4+Y.y*10-U*10.5)+0.02*je*lt(Y.y*13+U*14))+0.012*Pn*xn(-(((Y.y-0.3)/0.2)**2))+0.012*lt(Y.y*40+ce*2)*De(de(xe)*2+0.25)*xn(-(((Y.y-0.02)/0.12)**2));return Y.x=Y.x*Ie+_e*le,Y.z=Y.z*Ie+Zn*le,Y.y+=Lt*le*0.5+0.008*le*lt(ce*3+U*5)*tt,Y};if(A<3)rt.ubah(di),et?.ubah(di);if(Z){Jt.set(0,0.2,-0.44).applyMatrix4(E.matrix);let Y=bt.ke(Jt,g);Jt.copy(Y).applyMatrix4(ei).sub(kr),Z.position.copy(Jt.clampLength(0,0.05)),Z.rotation.x=Jt.y*1.6}for(let Y of j){let le=Y.Q;le[0].set(Y.s*0.085,0.535,0.235),le[1].set(Y.s*0.09,0.5,0.285),Jt.set(Y.s*0.095,0.4,0.315).applyMatrix4(E.matrix),Ct.set(Y.s*0.1,0.27,0.335).applyMatrix4(E.matrix),Y.a.ke(Jt,g,un.set(0,0,-3*tt)),Y.b.ke(Ct,g,un.set(1.6*il(U*2,Y.s),0,-4.5*tt)),le[2].copy(Y.a.p).applyMatrix4(ei),le[3].copy(Y.b.p).applyMatrix4(ei);for(let ce of[le[2],le[3]]){let[je,Ie]=b(De(ce.y,-0.2,0.6));if((ce.x/je)**2+(ce.z/Ie)**2<1.12)ce.z=Ie*ms(be(0.1,1.12-(ce.x/je)**2))}Y.L.atur(le,(ce)=>ce>0.84?0.0165:0.0125,us)}if(ei.copy(xt).invert(),Zt.forEach((Y,le)=>{if(Jt.copy(Y.a).applyMatrix4(xt),Y.ps.ke(Jt,g,un.set((2+4*tt)*il(U*2+le,4+le),1.2*tt,-1.6*tt)),Ct.copy(Y.ps.p).applyMatrix4(ei).sub(Y.a).clampLength(0,0.07),le===0)Ct.z=be(-0.01,Ct.z);if(le===1)Ct.x=be(-0.015,Ct.x);if(le===2)Ct.x=fe(0.015,Ct.x);Y.d.copy(Ct)}),N||A%4===0)at.ayun(kt,U,0.25+tt);if(Ft.rotation.set(At[0].ke(-Et*0.5-gt.angguk.v*0.012,g),At[1].ke(-gt.tengok.v*0.012,g),0),Bt-=g,Bt<-0.15)Bt=1.7+nt()*2.4;let dn=Bt<0?lt(De(-Bt/0.15)*dt)**0.6:0,fi={...st,mulut:D.mulut==="sedot"&&!Se?"datar":D.mulut,kelopak:be(st.kelopak,dn>0.1?dn:0),gx:st.gx+0.02*il(U*3),hisap:st.hisap*(0.55+0.45*lt(U*5.8))},Te=["kelopak","bawah","girang","gx","gy","alis","alisM","alisBeda","pupil"].map((Y)=>gs((fi[Y]||0)*24)).join()+fi.mulut;if(Te!==Zi)Zi=Te,Ss=7;if(Ss>0)Ss--,m.gambar(fi,g)}let Zi="",Ss=0,kr=K(0,0.2,-0.44);function Va(J,g,A){if(Q&&A?.mulut)Q.panjang(A.mulut(),g,J.bagi?1:0)}function Xa(J){let g=J>=2;h.traverse((A)=>{if(A.lo)A.lo.visible=!g,A.hi.visible=g})}return{grup:h,gerak:Nr,akhir:Va,tingkat:Xa,wajahT:m,ekspor:{nama:t,pecah:{...Q?{es_teh_plastik:Q.g}:{},...s?{papan_luncur:w.hi}:{}}}}}var Ge={manajer:{nama:"Direktur",kerja:"Membagi tugas dan melapor",warna:"#33424f",x:0.45,z:-2.3,arah:0.04,toleh:1,tugas:"Menerima perintah Anda, membagi tugas ke tim, lalu melapor."},data:{nama:"Analis",kerja:"Riset dan report",warna:"#2f7f8c",x:-0.35,z:-1.55,arah:1.42,toleh:-1,tugas:"Membaca catatan bisnis, memilih foto, dan membaca angka iklan."},naskah:{nama:"Naskah",kerja:"Script, hook, caption",warna:"#b0702a",x:0.86,z:-2.35,arah:-1.75,toleh:1,berdiri:"papan",tugas:"Mencari pembuka, menulis naskah, dan menyusun urutan adegan."},kode:{nama:"Pemeriksa",kerja:"Cek klaim dan aturan",warna:"#2f8f63",x:0.36,z:-1.93,arah:-2.55,toleh:1,tugas:"Memeriksa klaim, kata terlarang, dan aturan iklan sebelum materi sampai ke Anda."},narator:{nama:"Audio",kerja:"Suara dan musik",warna:"#c65a4e",x:-0.7,z:-2.2,arah:0.3,toleh:1,bicara:!0,tugas:"Memasang narasi, efek suara, dan musik."},desain:{nama:"Visual",kerja:"Gambar dan desain",warna:"#e2a21f",x:0.5,z:-1.6,arah:-1.5,toleh:1,tugas:"Membuat carousel, story, feed, dan gambar iklan."},kamera:{nama:"Video & animasi",kerja:"Ruang rekam",warna:"#6f8240",x:0.98,z:-1.4,arah:-1.72,toleh:1,berdiri:"kamera",tugas:"Merender animasi gambar demi gambar."},video:{nama:"Video & animasi",kerja:"Ruang edit",warna:"#c8532c",x:0.8,z:-1.93,arah:-2.25,toleh:1,tugas:"Memimpin tugas video, menyusun cuplikan, dan menggabungkan gambar dengan suara."},iklan:{nama:"Sosmed & Ads",kerja:"Ruang iklan",warna:"#2d6d9e",x:0.72,z:-1.6,arah:-1.5,toleh:1,tugas:"Menyusun rencana iklan dan menilai iklan mana yang lanjut."},sosmed:{nama:"Sosmed & Ads",kerja:"Ruang posting",warna:"#3d8a66",x:-0.2,z:-1.8,arah:-0.62,toleh:1,berdiri:"siaran",tugas:"Mengatur kalender, caption, dan izin tayang."}},Hi=0.7,kn=4.4,Fe=3.2,En=2.85,Fn=0.36,Ga=En+Fn,Bn=innerWidth<700,Ra=Bn?2:4,lu=["manajer","data","naskah","kode","narator","desain","kamera","video","iklan","sosmed"],qi={};lu.forEach((t,e)=>{let n=Bn?e:e<2?e:e+2,i=Be(n/Ra);qi[t]={x:(n%Ra-(Ra-1)/2)*kn,y:((Bn?4:2)-i)*Ga}});var hi=(Bn?5:3)*Ga,He=Ra*kn/2;Rl={kain:qs("kain",256,[2,2],2.2,{warna:["#f6f4ef",(t,e)=>{t.fillStyle="rgba(120,96,70,.12)";for(let n=0;n<e;n+=8)t.fillRect(0,n,e,3),t.fillRect(n,0,3,e)}],kasar:["#ececec",()=>{}],tinggi:["#707070",(t,e)=>{for(let n=0;n<e;n+=8)t.fillStyle="rgba(230,230,230,.6)",t.fillRect(0,n,e,4),t.fillStyle="rgba(20,20,20,.45)",t.fillRect(n,0,3,e)}]}),karat:qs("polos",128,null,0.4,{warna:["#f4f4f2",()=>{}],kasar:["#8a8a8a",(t,e,n)=>xr(t,e,n,8,10,40,"130,130,130",0.4)],tinggi:["#808080",()=>{}]}),lantai:(()=>{let e=(i,s,r,o)=>{for(let a=0;a<8;a++){let c=-r()*700;while(c<s){let l=r.antara(420,820);o(a*128,c,128,l,r),c+=l}}},n=(i,s,r,o,a,c,l,h)=>{i.save(),i.beginPath(),i.rect(s,r,o,a),i.clip();for(let u=0;u<h;u++){let d=s+c()*o,f=c.antara(-5,5);i.strokeStyle=c.pilih(l),i.lineWidth=c.antara(0.6,2.4),i.beginPath(),i.moveTo(d,r),i.bezierCurveTo(d+f,r+a*0.3,d-f,r+a*0.7,d+f*0.4,r+a),i.stroke()}i.restore()};return qs("lantai",1024,null,2.2,{warna:["#dcc3a0",(i,s,r)=>e(i,s,r,(o,a,c,l,h)=>{i.fillStyle=h.pilih(["#e2cba9","#dbc09b","#e7d3b4","#d5b88f","#dfc6a2","#ead8bc"]),i.fillRect(o,a,c,l),n(i,o,a,c,l,h,["rgba(150,108,66,.18)","rgba(160,118,74,.13)","rgba(240,210,170,.16)"],34),i.fillStyle="rgba(128,92,58,.6)",i.fillRect(o,a,1.6,l),i.fillRect(o,a,c,1.8)})],kasar:["#8c8c8c",(i,s,r)=>{xr(i,s,r,30,30,140,"120,120,120",0.5)}],tinggi:["#909090",(i,s,r)=>e(i,s,r,(o,a,c,l,h)=>{let u=Be(h.antara(134,152));i.fillStyle=`rgb(${u},${u},${u})`,i.fillRect(o,a,c,l),h(),n(i,o,a,c,l,h,["rgba(90,90,90,.25)","rgba(180,180,180,.2)"],34),i.fillStyle="#202020",i.fillRect(o,a,2.2,l),i.fillRect(o,a,c,2.4)})]})})(),kayu:qs("kayu",512,null,1.4,{warna:["#d9b98f",(t,e,n)=>{xr(t,e,n,10,60,180,"150,104,60",0.16);for(let i=0;i<170;i++){let s=n()*e,r=n.antara(-7,7);t.strokeStyle=n.pilih(["rgba(120,78,40,.22)","rgba(140,96,54,.16)","rgba(255,236,206,.2)"]),t.lineWidth=n.antara(0.6,2.6),t.beginPath(),t.moveTo(0,s),t.bezierCurveTo(e*0.3,s+r,e*0.7,s-r,e,s),t.stroke()}}],kasar:["#8e8e8e",(t,e,n)=>xr(t,e,n,14,30,100,"110,110,110",0.5)],tinggi:["#8a8a8a",(t,e,n)=>{for(let i=0;i<120;i++)t.fillStyle=n.pilih(["rgba(60,60,60,.3)","rgba(200,200,200,.2)"]),t.fillRect(0,n()*e,e,n.antara(0.6,1.8))}]}),plester:qs("plester",512,null,0.7,{warna:["#ffffff",(t,e,n)=>xr(t,e,n,14,60,200,"190,176,156",0.13)],kasar:["#e4e4e4",()=>{}],tinggi:["#808080",(t,e,n)=>{eg(t,e,n,5200,0.8,2.6,(i)=>i.pilih(["#747474","#8e8e8e","#868686"]))}]})};var Xs=(t)=>new wn({vertexColors:!0,...t}),Mr=(t,e)=>xl(t,{vertexColors:!0,...e}),Er=(t)=>new ie(t,t),Il={lantai:Mr("lantai",{roughness:0.62,normalScale:Er(0.5)}),kayu:Mr("kayu",{roughness:0.75,normalScale:Er(0.45)}),dinding:Mr("plester",{normalScale:Er(0.35)}),kain:Mr("kain",{normalScale:Er(0.5)}),cat:Xs({roughness:0.55}),plastik:Xs({roughness:0.32}),logam:Xs({roughness:0.34,metalness:0.85}),keramik:Xs({roughness:0.16}),daun:Xs({roughness:0.48,side:Co}),nyala:new Qn({vertexColors:!0,toneMapped:!1}),kertas:Xs({roughness:0.9})},vl={lantai:0.42,kayu:0.55,dinding:0.4,kain:1.6},qn={};function P(t,e,n="#ffffff",i=[0,0,0],s=[0,0,0],r=1,o){if(o){let a=o.k||1,[c,l,h]=i.map((_)=>_*a),u=o.a||0;if(a!==1)r=Array.isArray(r)?r.map((_)=>_*a):r*a;let d=new ne().makeRotationY(u).multiply(new ne().compose(K(c,l,h),new Nn().setFromEuler(new Mn(...s)),Array.isArray(r)?K(...r):K(r,r,r))).setPosition(o.x+c*Xt(u)+h*lt(u),l+(o.y||0),o.z-c*lt(u)+h*Xt(u)),f=e.clone().applyMatrix4(d);(qn[t]||=[]).push({g:f,c:n});return}(qn[t]||=[]).push({g:e,c:n,p:i,r:s,s:r})}function vg(t,e){let n=t.attributes.position,i=t.attributes.normal,s=t.attributes.uv;for(let r=0;r<n.count;r++){let o=de(i.getX(r)),a=de(i.getY(r)),c=de(i.getZ(r));a>=o&&a>=c?s.setXY(r,n.getX(r)*e,n.getZ(r)*e):o>c?s.setXY(r,n.getZ(r)*e,n.getY(r)*e):s.setXY(r,n.getX(r)*e,n.getY(r)*e)}}var ue="#26272a";var ya="#c9a25c",ct=(t,e,n,i=0.03)=>Sr(t,e,n,fe(i,t/2.1,e/2.1,n/2.1),3),Ut=(t,e,n,i=28)=>Yh(t,e,n,i);function cu(t,e,n,i,s,r,o,a=1){let c=In(o);for(let l=0;l<r;l++){let h=l*2.399+c()*0.5,u=s*c.antara(0.55,1),d=c.antara(0.16,0.5)*a*s,f=K(e+lt(h)*d,n+u,i+Xt(h)*d),_=c.antara(0.17,0.27)*s*a;P("daun",an([[e,n,i,0.014],[e+lt(h)*d*0.3,n+u*0.6,i+Xt(h)*d*0.3,0.011],[f.x,f.y,f.z,0.007]],6,10),"#4c7a45");let x=yn(10,12,(p,m,v)=>{let y=lt(dt*fe(1,m*1.02)**0.72)*(1-0.22*de(lt(m*15)))*_*0.72,w=(p-0.5)*2;v.set(w*y,-de(w)*y*-0.24-m*m*_*0.9,m*_*1.9)});P("daun",x,c.pilih(["#3f7a47","#4f8f52","#356a3f","#5d9a58"]),[f.x,f.y,f.z],[c.antara(-0.25,0.3),h,c.antara(-0.25,0.25)])}}function oi(t,e,n=1,i=3,s="#e9e3d6",r=0){P("keramik",ke([[0.42*n,0.235*n,0.235*n],[0.4*n,0.25*n,0.25*n],[0.36*n,0.24*n,0.24*n],[0.04*n,0.17*n,0.17*n],[0,0.15*n,0.15*n]],{n:40,e:2}),s,[t,r,e]),P("kertas",Ut(0.215*n,0.215*n,0.02),"#4a3527",[t,r+0.425*n,e]),cu(null,t,r+0.4*n,e,0.95*n,13,i)}function va(t,e=0,n=0.84){P("logam",ct(0.52,0.018,0.36,0.008),"#c7c9cd",[e,0.752,n],[0,0,0],1,t),P("plastik",ct(0.46,0.004,0.2,0.002),ue,[e,0.763,n-0.04],[0,0,0],1,t),P("logam",ct(0.52,0.34,0.014,0.006),"#c7c9cd",[e,0.925,n+0.225],[0.24,0,0],1,t),P("cat",Ut(0.026,0.026,0.004),"#eceff1",[e,0.932,n+0.236],[dt/2+0.24,0,0],1,t)}var ba=(t,e,n,i)=>{P("keramik",ke([[0.1,0.046,0.046],[0.098,0.05,0.05],[0.01,0.042,0.042],[0,0.036,0.036]],{n:28,e:2}),i,[e,0.745,n],[0,0,0],1,t),P("keramik",new rn(0.03,0.008,10,20),i,[e+0.055,0.795,n],[0,0,0],1,t),P("kertas",Ut(0.04,0.04,0.004),"#5b3a22",[e,0.838,n],[0,0,0],1,t)},Lh=(t,e,n,i,s,...r)=>r.forEach((o,a)=>{P("kertas",ct(0.25-a*0.015,0.032,0.18,0.004),o,[e,n+0.017+a*0.034,i],[0,s+a*0.25,0],1,t)});var Pl={},Cr=0.62,bl=null;function Si(t,e,n,i,s,r,o=ue,a=0.035){(Pl[t]||={tempat:[]}).tempat.push({x:e+bl.x,y:n+bl.y,z:i,a:s,w:r});let c={x:e,z:i,a:s};P("plastik",ct(r+a*2,r*Cr+a*2,0.05,0.02),o,[0,n,-0.03],[0,0,0],1,c)}var Ua=[];function bg(t,e,n,i,s=[0,0,0],r=!1){let o=new Pe(new si(1,1),new wn({transparent:!0,depthWrite:!1,roughness:0.8,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));return o.position.set(...i),o.rotation.set(...s),Ua.push({m:o,teks:t,h:e,warna:n,kiri:r}),o}function Sg(){for(let{m:t,teks:e,h:n,warna:i,kiri:s}of Ua){let r=document.createElement("canvas"),a=r.getContext("2d");a.font="800 120px Jakarta, system-ui, sans-serif";let c=Wi(a.measureText(e).width)+12;r.width=c,r.height=150,a=r.getContext("2d"),a.font="800 120px Jakarta, system-ui, sans-serif",a.fillStyle=i,a.fillText(e,6,114);let l=n*1.25*c/150;if(t.scale.set(l,n*1.25,1),s)t.position.x+=l/2;t.material.map=fs(r),t.material.needsUpdate=!0}}var hu=(t,e,n,i,s,r=[0,0,0])=>P("nyala",ct(e,n,0.012,0.004),i,s,r,1,t);function Tr(t,e,n=0.4){for(let i=0;i<3;i++){let s=i/3*Ee+0.4;P("logam",an([[0,e,0,0.02],[lt(s)*n*0.5,e*0.52,Xt(s)*n*0.5,0.016],[lt(s)*n,0.02,Xt(s)*n,0.013]],8,6),ue,[0,0,0],[0,0,0],1,t)}}function Mg(t,e,n){let i={x:t,z:e,a:n};Tr(i,0.6,0.34),P("logam",Ut(0.018,0.018,1.6),ue,[0,1.15,0],[0,0,0],1,i),P("kain",ke([[0,0.16,0.16],[0.02,0.2,0.2],[0.3,0.44,0.44]].reverse(),{n:40,e:5}),ue,[0,2,0.02],[dt/2+0.3,0,0],1,i),hu(i,0.74,0.74,"#fff4de",[0,1.92,0.32],[0.3,0,0])}function Eg(t,e,n=1,i=1,s=["#6f9a5b","#5f8c50","#82ab68","#56814a"]){let r=In(i);P("kayu",an([[t,-0.42,e,0.15*n],[t+0.06*n,-0.42+1.1*n,e,0.11*n],[t,-0.42+2.1*n,e+0.05*n,0.08*n]],10,8),"#8a6242");for(let a=0;a<9;a++){let c=a*2.4,l=a?r.antara(0.35,0.8)*n:0,h=r.antara(0.55,0.85)*n;P("kertas",We(h,h*0.86,h,14,10),r.pilih(s),[t+lt(c)*l,-0.42+(2.3+r.antara(0,1.1))*n,e+Xt(c)*l])}}function Tg(t,e,n=1,i=1,s=-0.42,r=["#6c9658","#7da766","#5c8649"]){let o=In(i);for(let a=0;a<6;a++){let c=o.antara(0.2,0.34)*n;P("kertas",We(c,c*0.9,c,12,8),o.pilih(r),[t+o.antara(-0.4,0.4)*n,s+c*0.75+o.antara(0,0.16)*n,e+o.antara(-0.28,0.28)*n])}}function Sa(t,e,n,i){let s={x:t,z:e,a:n},r=(o,a,c,l,h)=>P(o,a,c,[l[0],l[1]-0.42,l[2]],h||[0,0,0],1,s);for(let o of[-0.58,0.58])r("kertas",new rn(0.24,0.07,10,24),"#202225",[0,0.3,o],[0,dt/2,0]),r("logam",Ut(0.12,0.12,0.07,16),"#b9bdc2",[0,0.3,o],[0,0,dt/2]);r("plastik",ct(0.3,0.34,0.8,0.1),i,[0,0.52,-0.24]),r("plastik",ct(0.3,0.1,0.72,0.04),ue,[0,0.75,-0.24]),r("plastik",ct(0.32,0.5,0.12,0.05),i,[0,0.6,0.42],[-0.25,0,0]),r("plastik",ct(0.26,0.06,0.4,0.02),"#3a3c40",[0,0.36,0.16]),r("logam",Ut(0.018,0.018,0.62,10),ue,[0,0.98,0.36],[0,0,dt/2]),r("nyala",We(0.07,0.07,0.04,14,10),"#fff6df",[0,0.84,0.5])}Rl.ubin=qs("ubin",512,null,1.2,{warna:["#ffffff",(t,e,n)=>{for(let i=0;i<4;i++)for(let s=0;s<4;s++)t.fillStyle=n.pilih(["#ffffff","#f3f1ec","#ece9e2","#f8f6f2"]),t.fillRect(i*e/4,s*e/4,e/4,e/4);t.fillStyle="rgba(110,100,84,.4)";for(let i=0;i<4;i++)t.fillRect(i*e/4,0,3,e),t.fillRect(0,i*e/4,e,3)}],kasar:["#e0e0e0",()=>{}],tinggi:["#909090",(t,e)=>{t.fillStyle="#404040";for(let n=0;n<4;n++)t.fillRect(n*e/4,0,4,e),t.fillRect(0,n*e/4,e,4)}]});Il.ubin=Mr("ubin",{normalScale:Er(0.4)});Il.kaca=new wn({vertexColors:!0,transparent:!0,opacity:0.2,roughness:0.06,depthWrite:!1});vl.ubin=0.3;var Xe="#f7f3ea",ge="#ffffff",cl="#a97c56";function Fi(t,e=1.8,n=1,i=["cat",Xe]){P(i[0],ct(e,0.05,0.84,0.025),i[1],[0,0.715,0.86],[0,0,0],1,t),P("kayu",ct(e-0.16,0.06,0.66,0.01),ge,[0,0.665,0.86],[0,0,0],1,t);for(let s of[-1,1])for(let r of[0.52,1.2])P("kayu",Ut(0.032,0.022,0.66,14),ge,[s*(e/2-0.1),0.33,r],[0,0,0],1,t);if(n){let s=n*(e/2-0.36);P("cat",ct(0.4,0.52,0.58,0.03),Xe,[s,0.31,0.88],[0,0,0],1,t);for(let r of[-1,1])for(let o of[0.45,0.29,0.13])P("cat",ct(0.36,0.14,0.016,0.006),"#fffdf7",[s,o,0.88+r*0.29],[0,0,0],1,t),P("kayu",We(0.02,0.02,0.02,10,8),ge,[s,o,0.88+r*0.31],[0,0,0],1,t)}}var Ma=(t,e,n=0,i=0.8,s=0.95)=>P("kain",ct(s,0.012,0.42,0.006),e,[n,0.746,i],[0,0,0],1,t);function hl(t,e,n,i,s,r=0){let o=t.k||1,a={x:t.x+(e*Xt(t.a)+n*lt(t.a))*o,z:t.z+(n*Xt(t.a)-e*lt(t.a))*o,a:t.a+r,k:o};P("plastik",ct(0.48,0.03,0.19,0.012),i,[0,0.768,0],[0,0,0],1,a);for(let c=0;c<4;c++)for(let l=0;l<9;l++)P("plastik",ct(0.042,0.018,0.034,0.006),c===3&&l>1&&l<7?s:(c*5+l)%11===3?s:"#fbf8f0",[-0.2+l*0.05,0.79,0.065-c*0.043],[0,0,0],1,a)}var Dh=(t,e,n)=>P("plastik",We(0.035,0.022,0.055,16,10),"#fbf8f0",[e,0.765,n],[0,0,0],1,t);function ul(t,e,n,i,s,r,o=1.3,a=Xe){let c=e.k||1,l=e.x+(n*Xt(e.a)+i*lt(e.a))*c,h=e.z+(i*Xt(e.a)-n*lt(e.a))*c,u={x:l,z:h,a:s,k:c},d=r*Cr;Si(t,l,o*c,h,s,r*c,a,0.028*c),P("logam",ct(0.07,o-0.74,0.04,0.012),"#d9d6ce",[0,0.74+(o-0.74)/2,-0.09],[0,0,0],1,u),P("logam",ct(0.36,0.018,0.24,0.008),"#d9d6ce",[0,0.755,-0.06],[0,0,0],1,u),P("plastik",ct(r*0.55,0.03,0.05,0.012),ue,[0,o+d/2+0.05,0.02],[0,0,0],1,u),P("nyala",ct(r*0.5,0.008,0.02,0.003),"#fff1cf",[0,o+d/2+0.033,0.035],[0,0,0],1,u)}function os(t,e,n,i="#f0a55a",s=0.74){P("plastik",ke([[0.2,0.025,0.025],[0.02,0.05,0.05],[0,0.075,0.075]],{n:26,e:2}),i,[e,s,n],[0,0,0],1,t),P("nyala",ke([[0.12,0.03,0.03],[0.09,0.085,0.085],[0.02,0.13,0.13],[0,0.125,0.125]],{n:30,e:2}),"#ffd9a0",[e,s+0.19,n],[0,0,0],1,t)}function yr(t,e,n=2.12,i=0.21){P("nyala",We(i,i*0.82,i,28,18),"#ffecc8",[t,n,e]);for(let s=-3;s<=3;s++)P("kertas",new rn(i*ms(1-(s/4.2)**2)*1.005,0.004,6,40),"#e2c795",[t,n+s/4.2*i*0.82,e],[dt/2,0,0]);P("logam",Ut(0.007,0.007,En-n-i*0.8,6),ue,[t,(En+n+i*0.8)/2,e])}var Uh=(t,e,n,i)=>P("kain",yn(30,2,(s,r,o)=>o.set((s-0.5)*e,Vt(i,n,r),0.035*lt(s*e*26))),"#fffaf0",[t,0,-3.02]);function wg(t,e,n,i,s=1){let r=In(s);P("nyala",ye(n,i,0.01),"#cfe3ea",[t,e,-3.18]),P("nyala",ye(n,i*0.32,0.012),"#e3ece6",[t,e-i*0.34,-3.18]);for(let a=0;a<n*4;a++){let c=r.antara(0.16,0.3),l=r.antara(0.2,0.55)*i;P("nyala",ye(c,l,0.012),r.pilih(["#b9ccd0","#c7d6d4","#a9c0c4","#d6ddd4"]),[t-n/2+c/2+r()*(n-c),e-i/2+l/2,-3.176+a*0.0004])}for(let a of[-1,1])P("kayu",ct(0.06,i+0.1,0.1,0.012),ge,[t+a*n/2,e,-3.14]),P("kayu",ct(n+0.12,0.06,0.12,0.012),ge,[t,e+a*i/2,-3.14]);P("kayu",ct(0.04,i,0.06,0.01),ge,[t,e,-3.14])}function Ea(t,e,n,i=1,s=-3.06){let r=In(i);P("kayu",ct(n,0.035,0.22,0.01),ge,[t,e,s]);let o=t-n/2+0.08;while(o<t+n/2-0.1){let a=r(),c=r.pilih(["#c8532c","#e2a21f","#3d8a66","#2d6d9e","#f1e8d6","#33424f","#d9a79a"]);if(a<0.55){let l=r.antara(0.16,0.24),h=r.antara(0.03,0.05);P("kertas",ct(h,l,0.15,0.005),c,[o,e+0.018+l/2,s]),o+=h+0.006}else if(a<0.75)P("keramik",ke([[0.12,0.03,0.03],[0.08,0.055,0.055],[0,0.04,0.04]],{n:20,e:2}),c,[o+0.05,e+0.018,s]),o+=0.15;else P("keramik",Ut(0.05,0.04,0.08,18),Xe,[o+0.06,e+0.058,s]),cu(null,o+0.06,e+0.09,s,0.17,6,i*7+Be(o*10),1.1),o+=0.19}}function Ag(t,e,n,i,s=Xe){P("cat",ct(n,i,0.025,0.012),s,[t,e,-3.17]);for(let r=1;r<n/0.12;r++)for(let o=1;o<i/0.12;o++)P("kertas",Ut(0.011,0.011,0.004,8),"#b8ae9c",[t-n/2+r*0.12,e-i/2+o*0.12,-3.156],[dt/2,0,0])}function dl(t,e,n,i,s,r=-2.95){let o=In(i),a=gs(n/0.42),c=(n-0.06)/a;P("cat",ct(e,n,0.02,0.008),Xe,[t,n/2,r-0.17]);for(let l of[-1,1])P("kayu",ct(0.035,n,0.38,0.008),ge,[t+l*(e/2-0.017),n/2,r]);for(let l=0;l<=a;l++)P("kayu",ct(e,0.035,0.38,0.008),ge,[t,0.02+l*c,r]);for(let l=0;l<a;l++){let h=t-e/2+0.06;while(h<t+e/2-0.12)if(o()<0.72){let d=o.antara(0.05,0.085),f=c*o.antara(0.62,0.84);P("kertas",ct(d,f,0.27,0.006),o.pilih(s),[h+d/2,0.04+l*c+f/2,r+0.02]),P("kertas",ct(d*0.6,0.06,0.004,0.001),"#fffdf7",[h+d/2,0.04+l*c+f*0.7,r+0.157]),h+=d+0.005}else{let d=fe(0.24,t+e/2-0.05-h);P("kertas",ct(d,c*0.5,0.28,0.012),o.pilih(["#d8bd94","#f1e8d6"]),[h+d/2,0.04+l*c+c*0.25,r+0.02]),h+=d+0.02}}}var bi=(t,e,n,i,s,r=!0)=>P("kain",r?Ut(1,1,0.02,60):ct(n*2,0.02,i*2,0.01),s,[t,0.012,e],[0,0,0],r?[n,1,i]:1,{x:0,z:0,a:0});function ls(t,e,n=0.5){for(let i=0;i<5;i++){let s=i/5*Ee+0.3;P("plastik",ct(0.045,0.035,0.3,0.015),"#e9e5db",[lt(s)*0.15,0.085,-0.02+Xt(s)*0.15],[0,s,0],1,t),P("plastik",We(0.033,0.033,0.033,10,8),ue,[lt(s)*0.29,0.034,-0.02+Xt(s)*0.29],[0,0,0],1,t)}P("logam",Ut(0.03,0.03,0.28,14),"#c9c6be",[0,0.22,-0.02],[0,0,0],1,t),P("kain",ct(0.66,0.11,0.62,0.05),e,[0,0.4,0],[0,0,0],1,t),P("kain",ct(0.58,n,0.09,0.045),e,[0,0.52+n/2,-0.4],[-0.1,0,0],1,t),P("plastik",ct(0.07,0.4,0.03,0.012),"#e9e5db",[0,0.5,-0.455],[-0.1,0,0],1,t)}var uu=[],Rg={manajer:{dinding:"#ece4d4",isi(t){for(let e=0;e<13;e++)P("kayu",ct(0.05,2.8,0.05,0.01),cl,[-2.06+e*0.085,1.42,-3.16]);wg(0.42,1.52,1.9,1.3,4),Uh(-0.66,0.42,0.55,2.3),Uh(1.5,0.42,0.55,2.3),bi(0.3,-1.35,1.65,1,"#c9d1cd"),ls(t,"#7b5238",0.82),Fi(t,2.7,0,["kayu",cl]),P("kayu",ct(2.5,0.5,0.03,0.01),cl,[0,0.45,1.2],[0,0,0],1,t),va(t,0.02,0.82),os(t,1.08,0.9,"#c8532c"),Lh(t,-0.98,0.744,0.78,0.2,"#c8532c","#f1e8d6","#33424f"),ba(t,0.46,1.02,"#33424f"),P("kayu",ct(0.42,0.1,0.07,0.01),"#7a5236",[-0.18,0.79,1.18],[-0.25,0,0],1,t),P("logam",ct(0.32,0.045,0.004,0.002),ya,[-0.18,0.795,1.218],[-0.25,0,0],1,t),Si("manajer",-1.42,1.36,-1.5,0.42,1.12,Xe);{let e={x:-1.42,z:-1.5,a:0.42};for(let n of[-1,1])P("kayu",ct(0.04,1.75,0.04,0.01),ge,[n*0.56,0.88,-0.05],[0,0,0],1,e),P("kayu",ct(0.05,0.04,0.46,0.01),ge,[n*0.56,0.04,-0.03],[0,0,0],1,e)}dl(1.84,0.5,1.1,12,["#33424f","#c8532c","#f1e8d6","#8fa39b"]),P("logam",ke([[0.34,0.1,0.1],[0.2,0.09,0.09],[0.12,0.03,0.03],[0.05,0.03,0.03],[0.04,0.09,0.09],[0,0.09,0.09]],{n:26,e:2}),"#d9a93c",[1.84,1.12,-2.92]),oi(1.5,-0.62,0.75,5),yr(-0.62,-1.25,2.2)}},data:{dinding:"#d8e6e6",isi(t){dl(-1.5,1.2,2.1,21,["#2f7f8c","#8fb4b5","#f1ece0","#e2a21f","#5b9aa3","#33424f"]),bi(0.3,-1.3,1.5,0.95,"#b4d0d2"),ls(t,"#f1ece0"),yr(-0.15,-1.2,2.34,0.16),Fi(t,2.2,0),Ma(t,"#9fc3c4",0,0.78),va(t,0.22,0.84),hl(t,-0.35,0.72,"#8fb4b5","#e2a21f",0.1),P("kertas",ct(0.26,0.1,0.36,0.01),"#fffdf7",[-0.62,0.79,1],[0,0.15,0],1,t),P("kertas",ct(0.26,0.012,0.36,0.004),"#2f7f8c",[-0.62,0.846,1],[0,0.2,0],1,t),os(t,0.72,1.08,"#2f7f8c"),Si("data",1.05,1.62,-3.14,0,1.75,Xe);for(let e=0;e<2;e++){let n=1.5-e*0.56;P("cat",ct(0.52,0.62,0.44,0.03),e?"#f1ece0":"#2f7f8c",[n,0.33,-2.9]);for(let i of[0.18,0.46])P("logam",ct(0.14,0.02,0.03,0.006),ya,[n,i,-2.665])}oi(0.42,-2.88,0.55,31,"#c8785a"),oi(1.52,-0.5,0.66,33,"#e9e3d6");{let e={x:1.24,z:-2.86,a:0.4};P("keramik",We(0.13,0.13,0.13,22,16),"#6fa9b5",[0,0.86,0],[0,0,0],1,e),P("logam",new rn(0.155,0.008,8,34,dt*1.3),ya,[0,0.86,0],[0,0,1.2],1,e),P("logam",Ut(0.07,0.08,0.04,18),ya,[0,0.67,0],[0,0,0],1,e)}}},naskah:{dinding:"#f3e2bd",isi(t){Si("naskah",-0.74,1.5,-3.14,0,2.2,Xe,0.05),bi(-0.45,-1.25,1.5,0.95,"#ead2a2"),P("kayu",Ut(0.72,0.72,0.05,48),ge,[-0.55,0.45,-1.25]);for(let n=0;n<3;n++){let i=n/3*Ee+0.4;P("kayu",Ut(0.03,0.022,0.44,12),ge,[-0.55+lt(i)*0.5,0.22,-1.25+Xt(i)*0.5],[Xt(i)*0.12,0,-lt(i)*0.12])}let e=In(77);for(let n=0;n<7;n++)P("kertas",ct(0.23,0.006,0.31,0.002),n===3?"#f6d95e":"#fffdf7",[-0.55+e.antara(-0.45,0.42),0.48+n*0.004,-1.25+e.antara(-0.36,0.3)],[0,e.antara(-0.8,0.8),0]);{let n={x:-0.42,z:-1.08,a:0.2};P("cat",Ut(0.009,0.009,0.2,8),"#c8532c",[0,0.52,0],[dt/2,0,0.4],1,n)}P("keramik",ke([[0.1,0.046,0.046],[0.01,0.042,0.042],[0,0.036,0.036]],{n:24,e:2}),"#c8532c",[-1,0.475,-1.1]);for(let[n,i,s]of[[-1.62,-0.95,"#d9803f"],[0.38,-0.72,"#8fa36b"]])P("kain",ke([[0.42,0.16,0.16],[0.36,0.3,0.3],[0.16,0.4,0.4],[0,0.34,0.34]],{n:34,e:2.2}),s,[n,0,i]);P("logam",ke([[0.42,0.19,0.19],[0.4,0.185,0.185],[0,0.14,0.14]],{n:28,e:2}),"#e9e5db",[1.75,0,-0.75]);for(let n=0;n<11;n++)P("kertas",_l(e.antara(0.055,0.085),0),"#fffdf7",n<4?[1.75+e.antara(-0.09,0.09),0.42+e()*0.06,-0.75+e.antara(-0.09,0.09)]:[1.35+e.antara(-0.55,0.5),0.06,-0.5+e.antara(-0.3,0.3)],[e()*3,e()*3,0]);for(let n=0;n<8;n++)P("kertas",ct(0.17,0.17,0.008,0.002),["#f6d95e","#f3a27c","#a9d6b5","#9fc6e0"][n*3%4],[1.42+n%3*0.24,1.95-Be(n/3)*0.25,-3.17],[0,0,e.antara(-0.12,0.12)]);dl(1.78,0.6,0.62,14,["#b0702a","#e2a21f","#f1e8d6","#c8532c"]),os({x:0,z:0,a:0},1.78,-2.9,"#c8532c",0.62)}},kode:{dinding:"#33504a",isi(){let t={x:0.05,z:-2.05,a:dt,k:Hi};Fi(t,4.6,1),P("nyala",ye(4,0.025,0.01),"#7be3b4",[0.05,0.58,-3.17]),P("nyala",ye(4,0.02,0.01),"#7be3b4",[0.05,2.5,-3.17]),Ma(t,"#26302f",0,0.74,1.3),hl(t,-0.1,0.72,"#3fae7c","#ffc861"),Dh(t,-0.62,0.74),ul("kode",t,0.95,1.04,0.1,2,1.56,ue),ul("kode",t,-1.2,1.02,-0.24,1.4,1.4,ue),Ea(-1.3,1.98,1.3,52),Ea(0.85,1.98,1.4,57),ba(t,1.7,0.62,"#3fae7c"),P("plastik",ct(0.09,0.26,0.16,0.02),ue,[2.06,0.88,0.95],[0,0,0],1,t),ls({x:Ge.kode.x,z:Ge.kode.z,a:Ge.kode.arah,k:Hi},"#2f3438",0.62),bi(0.1,-1,1.5,0.8,"#54736b");{let e={x:1.72,z:-0.8,a:-0.12};P("plastik",ct(0.56,1,0.5,0.025),"#23272b",[0,0.5,0],[0,0,0],1,e);for(let n=0;n<5;n++){P("plastik",ct(0.47,0.14,0.02,0.006),"#3b4248",[0,0.15+n*0.17,0.25],[0,0,0],1,e);for(let i=0;i<5;i++)P("nyala",Ut(0.011,0.011,0.008,10),(n*3+i*5)%7<4?"#7be3b4":(n+i)%3?"#ffc861":"#7fb8ff",[-0.18+i*0.055,0.15+n*0.17,0.263],[dt/2,0,0],1,e)}oi(1.7,-0.8,0.42,43,"#f1ece0",1)}oi(-1.55,-0.7,0.74,17,"#f1ece0")}},narator:{dinding:"#dba899",isi(t){for(let e=0;e<5;e++)for(let n=0;n<5;n++){let i=-1.92+e*0.4,s=0.62+n*0.4;for(let r=0;r<3;r++)(e+n)%2?P("kertas",ye(0.36,0.075,0.075),"#b8705f",[i,s-0.12+r*0.12,-3.16],[dt/4,0,0]):P("kertas",ye(0.075,0.36,0.075),"#c57f6d",[i-0.12+r*0.12,s,-3.16],[0,dt/4,0])}bi(-0.55,-1.3,1.45,0.95,"#ebcfc5"),ls(t,"#f1ece0"),Fi(t,2.4,0),P("kayu",ct(2.2,0.34,0.025,0.01),ge,[0,0.52,1.22],[0,0,0],1,t),P("logam",an([[0.84,0.75,1.05,0.016],[0.9,1.2,1.05,0.016],[0.72,1.62,0.95,0.014],[0.42,1.4,0.8,0.012]],10,26),ue,[0,0,0],[0,0,0],1,t),P("plastik",ke([[0.17,0.03,0.03],[0.15,0.065,0.065],[0,0.07,0.07],[-0.14,0.055,0.055],[-0.16,0.03,0.03]],{n:26,e:2}),"#3a3c40",[0.36,1.27,0.78],[0.2,0,0.5],1,t),P("logam",new rn(0.12,0.009,8,34),"#c8532c",[0.24,1.32,0.66],[0,-0.7,0],1,t),P("plastik",ct(0.78,0.06,0.4,0.015),"#2f3438",[-0.36,0.775,0.88],[0.06,0,0],1,t);for(let e=0;e<8;e++)P("cat",ct(0.035,0.025,0.055,0.006),["#fbf8f0","#c8532c","#e2a21f"][e%3],[-0.66+e*0.086,0.815,0.8+e*7%5*0.035],[0,0,0],1,t),P("nyala",Ut(0.011,0.011,0.006,10),e%4?"#7be3b4":"#ff8a5c",[-0.66+e*0.086,0.812,0.72],[0,0,0],1,t);Si("narator",1.16,1.5,-3.14,0,1.5,Xe),P("plastik",ct(0.78,0.24,0.06,0.03),ue,[1.16,2.18,-3.15]),P("nyala",ct(0.71,0.17,0.01,0.004),"#e2442f",[1.16,2.18,-3.115]),bg("ON AIR",0.14,"#fff6ea",[1.16,2.175,-3.1]);for(let[e,n]of[[0.62,-2.8],[1.75,-2.8]])P("kayu",ct(0.36,0.62,0.32,0.02),ge,[e,0.33,n]),P("kertas",Ut(0.12,0.12,0.02,28),ue,[e,0.24,n+0.165],[dt/2,0,0]),P("kertas",Ut(0.06,0.06,0.02,24),ue,[e,0.49,n+0.165],[dt/2,0,0]);{let e={x:1,z:-1.35,a:-0.5};Tr(e,0.55,0.28),P("logam",Ut(0.012,0.012,0.6,10),ue,[0,0.8,0],[0,0,0],1,e),P("logam",ct(0.46,0.34,0.015,0.006),ue,[0,1.14,0],[-0.35,0,0],1,e),P("kertas",ct(0.36,0.28,0.008,0.002),"#fffdf7",[0,1.155,0.014],[-0.35,0,0],1,e)}oi(1.5,-0.6,0.72,19)}},desain:{dinding:"#f7f0e2",isi(t){P("cat",Ut(1,1,0.02,64),"#efc765",[1.05,1.5,-3.18],[dt/2,0,0]),Si("desain",-1.05,1.62,-3.14,0,1.75,"#d9b98f",0.04),bi(-0.1,-1.3,1.6,0.95,"#f0deb0"),ls(t,"#efc765"),yr(0.12,-1.3,2.36,0.16),Fi(t,2.1,0);{let e={x:t.x,z:t.z,a:t.a};P("plastik",ct(0.86,0.03,0.56,0.015),ue,[0,0.86,0.86],[-0.34,0,0],1,e),P("cat",ct(0.78,0.006,0.48,0.003),"#fffdf7",[0,0.878,0.855],[-0.34,0,0],1,e),P("cat",Ut(0.11,0.11,0.004,30),"#c8532c",[0.14,0.9,0.9],[-0.34,0,0],1,e),P("cat",ct(0.26,0.004,0.12,0.001),"#33424f",[-0.18,0.872,0.8],[-0.34,0,0],1,e)}P("keramik",Ut(0.055,0.05,0.14,20),Xe,[-0.76,0.81,0.72],[0,0,0],1,t),["#c8532c","#2d6d9e","#e2a21f","#33424f","#3d8a66"].forEach((e,n)=>P("cat",Ut(0.008,0.008,0.24,8),e,[-0.76+(n-2)*0.018,0.94,0.72],[0.1*(n-2),0,0.1*(n-1.5)],1,t)),["#c8532c","#e2a21f","#3d8a66","#2d6d9e","#33424f"].forEach((e,n)=>P("kertas",ct(0.07,0.004,0.3,0.001),e,[0.7+n*0.012,0.748+n*0.004,0.8],[0,0.6-n*0.24,0],1,t)),os(t,0.76,1.1,"#e2a21f"),["#c8532c","#e2a21f","#3d8a66","#2d6d9e","#33424f","#d9a79a"].forEach((e,n)=>{P("kertas",ct(0.24,0.3,0.012,0.003),"#fffdf7",[1.42+n%2*0.3,2-Be(n/2)*0.36,-3.15]),P("kertas",ct(0.2,0.19,0.012,0.002),e,[1.42+n%2*0.3,2.035-Be(n/2)*0.36,-3.14])});{let e={x:1.62,z:-1,a:-0.35};for(let n of[-0.28,0.28])P("kayu",ct(0.035,1.5,0.035,0.008),ge,[n,0.75,0.02],[-0.1,0,n*-0.24],1,e);P("kayu",ct(0.035,1.3,0.035,0.008),ge,[0,0.64,-0.26],[0.26,0,0],1,e),P("kayu",ct(0.64,0.045,0.1,0.01),ge,[0,0.58,0.1],[0,0,0],1,e),P("cat",ct(0.58,0.72,0.03,0.004),"#fffdf7",[0,0.97,0.07],[-0.1,0,0],1,e),P("cat",Ut(0.15,0.15,0.006,40),"#c8532c",[-0.06,1.07,0.08],[dt/2-0.1,0,0],1,e),P("cat",ct(0.28,0.17,0.006,0.002),"#33424f",[0.08,0.82,0.105],[-0.1,0,0],1,e)}for(let e=0;e<5;e++)P("kertas",Ut(0.045,0.045,0.85,16),["#fffdf7","#d9a79a","#efc765","#a9c9b8","#fffdf7"][e],[-1.78+e%3*0.1,0.5,-2.85+Be(e/3)*0.1],[0.06*(e-2),0,0.05*(e-2)]);P("kayu",ke([[0.4,0.23,0.2],[0,0.2,0.17]],{n:24,e:4}),ge,[-1.7,0,-2.8])}},kamera:{dinding:"#dedbd2",lantai:"#cfcac0",isi(){let t={x:-1.28,z:-2.55,a:0.42};P("kertas",yn(16,26,(i,s,r)=>{let o=s*3.3,a=o<1.75?2.12-o:o<2.35?0.37-0.355*lt((o-1.75)/0.6*dt/2):0.018,c=o<1.75?0:o<2.35?0.36*(1-Xt((o-1.75)/0.6*dt/2)):0.36+(o-2.35);r.set((i-0.5)*1.75,a,c)}),"#f0a987",[0,0,0],[0,0,0],1,t),P("kayu",Ut(0.03,0.03,1.95,14),ge,[0,2.13,0],[0,0,dt/2],1,t);for(let i of[-0.93,0.93])P("kayu",Ut(0.022,0.022,2.13,12),ge,[i,1.06,-0.02],[0,0,0],1,t);let e={x:-0.98,z:-1.85,a:0.3,k:0.85};P("cat",Ut(0.42,0.42,0.3,48),Xe,[0,0.17,0],[0,0,0],1,e),P("cat",Ut(0.28,0.28,0.22,48),"#e2a21f",[0,0.43,0],[0,0,0],1,e),P("plastik",ke([[0.82,0.06,0.06],[0.75,0.065,0.065],[0.7,0.08,0.08],[0.57,0.17,0.17],[0.05,0.18,0.18],[0,0.16,0.16]],{n:36,e:2.4}),"#c99468",[0,0.54,0],[0,0,0],1,e),P("plastik",Ut(0.085,0.085,0.12,24),"#2f6b4f",[0,1.38,0],[0,0,0],1,e),P("kertas",Ut(0.183,0.183,0.26,36),"#fffdf7",[0,0.8,0],[0,0,0],1,e),P("kertas",Ut(0.185,0.185,0.045,36),"#2f6b4f",[0,0.93,0],[0,0,0],1,e),P("keramik",Ut(0.09,0.07,0.22,24),"#dfe7e4",[0.34,0.43,0.12],[0,0,0],1,e),Mg(-1.85,-1,1.9);{let i={x:1.85,z:-2.75,a:-1.15};Tr(i,0.5,0.28),P("logam",Ut(0.016,0.016,1.4,10),ue,[0,1,0],[0,0,0],1,i),P("kain",ke([[0,0.1,0.1],[0.02,0.13,0.13],[0.2,0.29,0.29]].reverse(),{n:36,e:5}),ue,[0,1.72,0.02],[dt/2+0.25,0,0],1,i),hu(i,0.48,0.48,"#fff4de",[0,1.67,0.22],[0.25,0,0])}let n={x:0.39,z:-1.52,a:-1.78,k:Hi};Tr(n,0.98,0.34),P("plastik",ct(0.24,0.22,0.36,0.03),ue,[0,1.12,0],[0,0,0],1,n),P("plastik",Ut(0.085,0.085,0.24,26),"#1b1c1e",[0,1.13,0.28],[dt/2,0,0],1,n),P("logam",Ut(0.09,0.09,0.02,26),"#c8532c",[0,1.13,0.36],[dt/2,0,0],1,n),P("plastik",ct(0.05,0.07,0.22,0.015),"#1b1c1e",[0,1.27,0.02],[0,0,0],1,n),P("nyala",Ut(0.014,0.014,0.01,10),"#ff4a36",[0.09,1.2,-0.185],[dt/2,0,0],1,n),Si("kamera",0.2,1.62,-3.14,0,1.2);{let i={x:0.35,z:-0.55,a:-0.3};P("plastik",ct(0.4,0.28,0.02,0.006),ue,[0,0.17,0],[-0.3,0,0],1,i);for(let s=0;s<5;s++)P("cat",ct(0.055,0.06,0.024,0.003),s%2?ue:"#fffdf7",[-0.15+s*0.075,0.33,-0.045],[-0.3,0,0.35],1,i)}for(let i=0;i<2;i++)P("plastik",ct(0.56-i*0.1,0.26,0.36,0.03),["#3a3c40","#e2a21f"][i],[1.72,0.14+i*0.27,-2.72],[0,0.1*i,0])}},video:{dinding:"#d08a66",isi(){let t={x:-0.1,z:-2.05,a:dt,k:Hi};Fi(t,4.6,1),Ma(t,"#8c4a30",0.35,0.74,1.5),ul("video",t,0.86,1.04,0.08,2.4,1.66,ue),Ea(-1.3,1.97,1.2,63),Ea(0.2,1.97,1.1,66),hl(t,0.2,0.72,"#3a3c40","#c8532c"),Dh(t,-0.2,0.74);for(let e of[2.28,-0.58]){P("kayu",ct(0.2,0.34,0.2,0.015),ge,[e,0.92,1.06],[0,0,0],1,t);for(let[n,i]of[[0.86,0.065],[1,0.035]])P("kertas",Ut(i,i,0.012,24),ue,[e,n,0.955],[dt/2,0,0],1,t)}P("plastik",ct(0.44,0.05,0.28,0.012),ue,[1.1,0.77,0.74],[0,0,0],1,t);for(let e=0;e<15;e++)P("nyala",ct(0.055,0.012,0.055,0.006),["#ff8a5c","#ffc861","#7be3b4","#7fb8ff","#fff4de"][e*3%5],[0.93+e%5*0.082,0.8,0.66+Be(e/5)*0.082],[0,0,0],1,t);os(t,-1.42,0.84,"#f1ece0"),ls({x:Ge.video.x,z:Ge.video.z,a:Ge.video.arah,k:Hi},"#f1ece0",0.58),bi(0.2,-1,1.6,0.8,"#eac6b0"),Ag(1.45,1.75,1,0.85);{let e={x:1.2,z:-3.08,a:0};P("plastik",ct(0.26,0.18,0.1,0.02),ue,[0,1.96,0],[0,0,0],1,e),P("plastik",Ut(0.065,0.07,0.1,22),"#1b1c1e",[0,1.95,0.08],[dt/2,0,0],1,e);for(let n=0;n<2;n++)P("logam",new rn(0.11,0.03,10,30),["#c7c9cd","#e2a21f"][n],[0.36+n*0.1,1.93-n*0.32,0],[0,0,0],1,e),P("logam",Ut(0.035,0.035,0.03,16),ue,[0.36+n*0.1,1.93-n*0.32,0],[dt/2,0,0],1,e);P("plastik",ct(0.16,0.22,0.05,0.02),"#c8532c",[0.02,1.6,0],[0,0,0],1,e)}oi(-1.55,-0.65,0.7,23,"#f1ece0"),P("kain",ke([[0.42,0.2,0.2],[0.36,0.3,0.3],[0.16,0.38,0.38],[0,0.32,0.32]],{n:34,e:2.2}),"#f1ece0",[-0.75,0,-0.62])}},iklan:{dinding:"#bcd3e0",isi(t){Si("iklan",-0.95,1.6,-3.14,0,1.85),bi(0.1,-1.3,1.6,0.95,"#d7e4ea"),ls(t,"#4c86b0"),yr(0.56,-1.3,2.36,0.16),Fi(t,2.2,0),Ma(t,"#7fa8c2",0,0.78),va(t,0.05,0.84),ba(t,-0.62,0.74,"#e2a21f"),P("plastik",ct(0.12,0.012,0.24,0.005),ue,[0.55,0.752,0.74],[0,0.2,0],1,t),P("nyala",ct(0.1,0.004,0.21,0.002),"#ffc861",[0.55,0.76,0.74],[0,0.2,0],1,t),os(t,0.76,1.1,"#2d6d9e"),Lh(t,-0.7,0.744,1.05,0.2,"#33424f","#e2a21f");for(let[n,i]of[[0.36,"#c8532c"],[0.27,"#fffdf7"],[0.18,"#c8532c"],[0.09,"#fffdf7"]])P("cat",Ut(n,n,0.03,44),i,[1.5,1.85,-3.17+(0.36-n)*0.06],[dt/2,0,0]);{let n={x:1.54,z:-3,a:0.4};P("kayu",Ut(0.01,0.01,0.34,8),ge,[0,1.87,0.1],[dt/2,0,0],1,n),P("kertas",new da(0.045,0.1,4),"#e2a21f",[0,1.87,0.28],[-dt/2,0,0],1,n)}{let n={x:1.58,z:-2.55,a:-0.75};P("cat",ct(0.62,0.6,0.5,0.03),Xe,[1.6,0.31,-2.75]),P("cat",ke([[0.3,0.24,0.24],[0.285,0.235,0.235],[0.06,0.08,0.08],[-0.12,0.06,0.06]],{n:36,e:2}),"#c8532c",[0,0.86,0],[dt/2-0.2,0,0],1,n),P("plastik",ct(0.05,0.17,0.05,0.02),ue,[0,0.7,-0.02],[0.2,0,0],1,n)}let e=(n,i,s,r,o,a,c)=>{let l={x:n,z:s,a:c};P("kertas",ct(r,o,a,0.008),"#d1a672",[0,i+o/2,0],[0,0,0],1,l),P("kertas",ct(0.07,o+0.004,a+0.004,0.002),"#efdcb8",[0,i+o/2,0],[0,0,0],1,l),P("kertas",ct(0.13,0.09,0.004,0.001),"#fffdf7",[r*0.26,i+o*0.55,a/2+0.002],[0,0,0],1,l)};e(-1.72,0,-0.75,0.56,0.38,0.44,0.15),e(-1.75,0.38,-0.75,0.42,0.3,0.36,-0.12),e(-1.18,0,-0.55,0.38,0.28,0.34,-0.2),oi(1.52,-0.62,0.7,27,"#fffdf7")}},sosmed:{dinding:"#d5e4d2",isi(){P("cat",ye(1.5,1.35,0.02),"#eab9a8",[-0.55,0.68,-3.18]),P("cat",new Gs(0.75,0.75,0.02,48,1,!1,-dt/2,dt),"#eab9a8",[-0.55,1.35,-3.18],[dt/2,dt,0]),bi(-0.3,-1.55,1.3,0.85,"#f3efe4");{let e={x:-1.42,z:-1.1,a:0.95,k:0.85};Tr(e,0.5,0.32),P("logam",Ut(0.014,0.014,1,10),ue,[0,0.9,0],[0,0,0],1,e),P("plastik",new rn(0.32,0.05,16,60),Xe,[0,1.52,0],[0,0,0],1,e),P("nyala",new rn(0.32,0.038,12,60),"#fff3dc",[0,1.52,0.024],[0,0,0],1,e),P("plastik",ct(0.17,0.34,0.018,0.012),ue,[0,1.52,0.02],[0,0,0],1,e),P("nyala",ct(0.15,0.31,0.004,0.002),"#f3b9a6",[0,1.52,0.031],[0,0,0],1,e)}Si("sosmed",1.2,1.62,-3.14,0,1.55,Xe);let t={x:1.2,z:-3.5,a:0};Fi(t,1.6,1),va({x:1.12,z:-1.82,a:dt},0,0.84),ba(t,0.45,0.98,"#3d8a66"),os(t,0.66,0.84,"#3d8a66"),yr(0.12,-1.5,2.36,0.16),P("kain",Ut(0.24,0.24,0.1,30),"#8fb79f",[1.15,0.5,-1.75]);for(let e=0;e<3;e++){let n=e/3*Ee;P("kayu",Ut(0.024,0.018,0.46,10),ge,[1.15+lt(n)*0.15,0.23,-1.75+Xt(n)*0.15])}{let e={x:-0.62,z:-0.62,a:0.2};P("kayu",Ut(0.36,0.36,0.04,40),ge,[0,0.42,0],[0,0,0],1,e),P("kayu",Ut(0.05,0.12,0.4,20),ge,[0,0.21,0],[0,0,0],1,e),P("plastik",ke([[0.34,0.035,0.035],[0.28,0.04,0.04],[0.22,0.085,0.085],[0,0.085,0.085]],{n:26,e:2.4}),"#c99468",[-0.08,0.44,0],[0,0,0],1,e),P("kertas",ct(0.18,0.13,0.15,0.006),"#eab9a8",[0.15,0.505,0.05],[0,0.3,0],1,e)}oi(1.5,-0.7,0.76,29,"#eab9a8")}}},Ze=-1.22,Mi=null;function Cg(t){let e=(o,a,c,l,h,u,d)=>P(o,ye(a,0.06,c),l,[h,d-0.03,u]);e("kertas",160,60,"#c9d3bd",0,-34,Ze-0.02),e("ubin",160,3.6,"#ece6da",0,-0.2,Ze),e("kertas",160,9,"#8d9296",0,6.2,Ze-0.1),P("cat",ye(160,0.14,0.16),"#d8d2c5",[0,Ze-0.06,1.66]);for(let o=-16;o<16;o++)e("kertas",1.4,0.1,"#f4f1ea",o*2.8,3.3,Ze-0.08);P("nyala",yn(1,90,(o,a,c)=>c.set((o-0.5)*200,60-a*90,0),{warna:(o,a)=>Yn("#5fb0dd").lerp(Yn("#f1ead8"),De((a-0.57)*9))}),"#ffffff",[0,0,-46]);let n=In(8);for(let o=0;o<15;o++){let a=n.antara(3,5.6),c=n.antara(5,12.5),l=-31+o*4.4+n.antara(-0.6,0.6),h=-15-o%3*5,u=n.pilih(["#dfe0d8","#e8dccb","#d3dcdc","#e9d5c4","#d9e0d3"]);P("kertas",ye(a,c,4),u,[l,Ze+c/2,h]),P("kertas",ye(a+0.2,0.2,4.2),"#f1ece1",[l,Ze+c,h]);let d=Be(a/1.1),f=Be(c/1.25);for(let _=0;_<d;_++)for(let x=0;x<f;x++)P("kertas",ye(0.5,0.66,0.05),(_*3+x*5+o)%7?"#a9b9bd":"#f7dfa8",[l-a/2+(_+0.5)*a/d,Ze+0.95+x*1.2,h+2])}for(let o=0;o<9;o++)Tg(-He-4.6+o*1.15+(o>3?He*2+0.6:0),-2.2,1.5,30+o,Ze);if(!Bn)for(let[o,a,c,l]of[[-He-2.3,-3,1.35,3],[He+2.7,-3,1.5,6],[He+5.2,-3.8,1.2,9],[-He-4.9,-3.6,1.2,12]])Eg(o,a,c,l);P("dinding",ye(He*2+0.2,-Fn-Ze,Fe+0.1),"#d3ccbd",[0,(Ze-Fn)/2,-Fe/2-0.05]);for(let[o,a]of Bn?[[-2.6,2.6]]:[[-6.9,2.8],[0.2,2.8],[6.2,2.2]]){P("kayu",ct(a,0.32,0.42,0.03),ge,[o,Ze+0.16,0.82]);for(let c=0;c<a*7;c++){let l=o+n.antara(-0.5,0.5)*(a-0.3),h=0.82+n.antara(-0.1,0.1);if(P("kertas",We(0.12,0.1,0.12,10,8),n.pilih(["#6c9658","#7da766","#5c8649"]),[l,Ze+0.36,h]),c%2)P("kertas",_l(0.05,1),n.pilih(["#e2a21f","#c8532c","#fffdf7","#e58fa0"]),[l,Ze+0.47+n()*0.06,h+0.05])}}if(((o,a)=>{let c=qn;qn={},o();for(let l in qn)for(let h of qn[l])(c[l]||=[]).push({...h,p:[h.p?.[0]||0,(h.p?.[1]||0)+a,h.p?.[2]||0]});qn=c})(()=>{if(Bn)Sa(2.2,0.85,dt/2+0.1,"#c8532c");else Sa(-3.6,0.9,dt/2+0.1,"#c8532c"),Sa(-2.2,0.95,dt/2+0.05,"#f1ece0"),Sa(3.2,0.9,-dt/2+0.1,"#3f7f8f")},Ze+0.42),!Bn){let o={x:He+0.75,z:-0.6,a:0};P("plastik",ct(0.78,1.7,0.6,0.04),"#d8543a",[0,Ze+0.86,0],[0,0,0],1,o),P("nyala",ct(0.6,0.82,0.02,0.01),"#fff1d2",[0,Ze+1.18,0.3],[0,0,0],1,o);for(let a=0;a<12;a++)P("plastik",Ut(0.045,0.045,0.17,14),["#c8532c","#2d6d9e","#3d8a66","#e2a21f"][a%4],[-0.21+a%4*0.14,Ze+0.92+Be(a/4)*0.26,0.32],[0,0,0],1,o);P("plastik",ct(0.5,0.16,0.02,0.01),ue,[0,Ze+0.35,0.3],[0,0,0],1,o)}let s=hi-Fn,r=(o,a,c)=>{P("cat",ye(a-o+0.12,Fn,Fe+0.3),Xe,[(o+a)/2,c+Fn/2,-Fe/2-0.07])};if(Bn)r(-He,He,s);else{r(-He,0,s);let o=2*Ga;P("ubin",ye(He,0.02,Fe),"#8fb59b",[He/2,o+0.005,-Fe/2]),P("dinding",ye(He+0.1,0.62,0.14),Xe,[He/2,o+0.31,-Fe-0.02]),P("dinding",ye(0.14,0.62,Fe+0.1),Xe,[He,o+0.31,-Fe/2]),P("dinding",ye(0.14,En+Fn,Fe+0.24),Xe,[0.02,o+En/2+Fn/2,-Fe/2-0.1]);for(let a=0;a<6;a++)P("kayu",ct(2.3,0.06,0.22,0.01),ge,[2.35,o+0.36,-2.25+a*0.24]);for(let[a,c]of[[-1,-1],[1,-1],[-1,1],[1,1]])P("kayu",ct(0.08,0.34,0.08,0.01),ge,[2.35+a*1.05,o+0.17,-1.65+c*0.55]);P("kain",ct(0.5,0.14,0.5,0.06),"#c8532c",[1.65,o+0.46,-1.75],[0,0.2,0]),P("kain",ct(0.5,0.14,0.5,0.06),"#e2a21f",[2.95,o+0.46,-1.7],[0,-0.3,0]),P("kayu",Ut(0.28,0.28,0.04,34),ge,[2.3,o+0.55,-1.6]),P("kayu",Ut(0.03,0.08,0.14,14),ge,[2.3,o+0.47,-1.6]),P("keramik",Ut(0.05,0.04,0.09,18),"#2f7f8c",[2.22,o+0.61,-1.55]),P("keramik",Ut(0.05,0.04,0.09,18),"#fffdf7",[2.4,o+0.61,-1.65]);for(let[a,c,l,h,u]of[[0.6,-2.6,1.05,61,"#c8785a"],[4.1,-2.7,0.9,63,"#fffdf7"],[4.75,-2.6,1.15,65,"#c8785a"],[8.3,-2.6,1.1,67,"#fffdf7"],[7.65,-2.75,0.8,69,"#33424f"],[0.55,-0.6,0.6,71,"#fffdf7"]])oi(a,c,l,h,u,o);P("kayu",ct(1.7,0.4,0.5,0.03),ge,[6.2,o+0.2,-2.6]);for(let a=0;a<16;a++){let c=5.5+n()*1.4,l=-2.6+n.antara(-0.12,0.12);if(P("kertas",We(0.14,0.13,0.14,10,8),n.pilih(["#6c9658","#7da766","#5c8649"]),[c,o+0.46,l]),a%2)P("kertas",_l(0.05,1),n.pilih(["#c8532c","#e2a21f"]),[c,o+0.58,l+0.08])}for(let a of[0.95,4.6,8.25])P("kayu",Ut(0.03,0.035,2.2,12),ge,[a,o+1.1,-2.9]);for(let a=0;a<2;a++){let c=0.95+a*3.65,l=(h)=>[c+h*3.65,o+2.15-0.34*lt(h*dt),-2.9];P("logam",an(Array.from({length:9},(h,u)=>[...l(u/8),0.008]),6,26),ue);for(let h=1;h<9;h++){let[u,d,f]=l(h/9);P("nyala",We(0.055,0.065,0.055,14,10),"#ffe2a3",[u,d-0.08,f])}}}for(let[o,a]of[[-He+1.2,0.9],[-He+2.4,0.9]])P("cat",ct(a,0.62,0.42,0.04),"#efece4",[o,hi+0.31,-2.2]),P("kertas",Ut(0.22,0.22,0.02,30),"#8a8f95",[o-0.14,hi+0.31,-1.985],[dt/2,0,0]);P("plastik",ke([[1,0.3,0.3],[0.95,0.5,0.5],[0.05,0.52,0.52],[0,0.48,0.48]],{n:40,e:2}),"#4f93b8",[-He+3.75,hi,-2.2]);{let o=Bn?2.1:-1.55,a=hi+0.5;for(let c of[-1,1])P("logam",ct(0.05,0.5,0.05,0.01),ue,[o+c*0.9,hi+0.22,-0.5]);Mi={x:o,y:a+0.28,z:-0.44,lebar:2.7},P("cat",ct(2.95,0.72,0.08,0.03),"#1f6b4f",[o,a+0.28,-0.5])}}function du(t){let e=Mi.m,n=document.createElement("canvas"),s=n.getContext("2d");s.font="800 120px Jakarta, system-ui, sans-serif",n.width=Wi(s.measureText(t).width)+12,n.height=150,s=n.getContext("2d"),s.font="800 120px Jakarta, system-ui, sans-serif",s.fillStyle="#fbf7ee",s.fillText(t,6,114);let r=fe(0.56,Mi.lebar*150/n.width);e.scale.set(r*n.width/150,r,1),e.material.map?.dispose(),e.material.map=fs(n),e.material.needsUpdate=!0}function Ig(){let t=new nn,e={},n=(s,r)=>{for(let o in qn)for(let a of qn[o])(e[o]||=[]).push({...a,p:[(a.p?.[0]||0)+r.x,(a.p?.[1]||0)+r.y,a.p?.[2]||0]});qn={}};for(let s of lu){let r=qi[s],o=Rg[s],a=Ge[s];bl=r,qn={};let c=Ua.length;P("cat",ye(kn+0.12,Fn,Fe+0.3),Xe,[0,-Fn/2,-Fe/2-0.07]),P(o.lantai?"ubin":"lantai",ye(kn-0.1,0.02,Fe),o.lantai||"#ffffff",[0,-0.005,-Fe/2]),P("dinding",ye(kn,En,0.12),o.dinding,[0,En/2,-Fe-0.05]),P("dinding",ye(0.03,En,Fe),o.dinding,[-kn/2+0.065,En/2,-Fe/2]);for(let l of[-1,1])P("cat",ye(0.12,En,Fe+0.22),Xe,[l*kn/2,En/2,-Fe/2-0.02]);P("cat",ct(kn-0.1,0.09,0.025,0.008),"#fffdf7",[0,0.045,-Fe+0.02]),P("cat",ct(0.025,0.09,Fe,0.008),"#fffdf7",[-kn/2+0.09,0.045,-Fe/2]),o.isi({x:a.x,z:a.z,a:a.arah,k:Hi}),uu.push([r.x,r.y+2.15,-1.2,s==="kode"?"#ffe9cf":"#ffe6c2"]);for(let l of Ua.slice(c))l.m.position.x+=r.x,l.m.position.y+=r.y,t.add(l.m);n(s,r),a.x+=r.x,a.y=r.y}qn={},Cg(t),n("",{x:0,y:0});{let s=new Pe(new si(1,1),new wn({transparent:!0,depthWrite:!1,roughness:0.8}));s.position.set(Mi.x,Mi.y,Mi.z),Mi.m=s,t.add(s)}for(let[s,r]of Object.entries(e)){let o=vn(r);if(vl[s])vg(o,vl[s]);let a=new Pe(o,Il[s]);a.castShadow=s!=="nyala",a.receiveShadow=s!=="nyala",t.add(a)}let i=new Qn({colorWrite:!1,depthWrite:!1});for(let s of Object.values(Ge)){let r=s.berdiri?0.28:0,o=new Pe(vn([{g:We(0.4,0.36,0.34),p:[0,0.95+r*0.4,0]},{g:We(0.46,0.42,0.42),p:[0,1.62+r*0.6,0.02]},...s.berdiri?[{g:ye(0.44,0.7,0.26),p:[0,0.36,0]}]:[{g:ye(0.5,0.16,0.5),p:[0,0.5,0.22]},{g:ye(0.34,0.4,0.16),p:[0,0.24,0.42]}]]),i);o.position.set(s.x,s.y,s.z),o.scale.setScalar(Hi),o.rotation.y=s.arah,o.castShadow=!0,t.add(o)}return t}Object.assign(yl,{papan:{p:[0.3,0.74,0.6],j:[-0.1,0.75,0.7],t:[-0.3,-0.6,0.3],jari:"tunjuk"},pegang:{p:[0.2,0.4,0.6],j:[-0.25,0.5,0.8],t:[-0.4,-0.5,0.2],jari:"cakar"}});var Nh=({kepala:t,licin:e})=>{t.add(on(vn([...[-1,1].map((s)=>({g:new rn(0.132,0.014,10,34),c:"#22242a",p:[s*0.162,-0.062,0.387],r:[0,s*0.3,0],s:[1,1.02,1]})),{g:an([[-0.045,-0.03,0.41700000000000004,0.011],[0,-0.015,0.42500000000000004,0.011],[0.045,-0.03,0.41700000000000004,0.011]],8,8),c:"#22242a"},...[-1,1].map((s)=>({g:an([[s*0.29,-0.03,0.335,0.011],[s*0.42,-0.02,0.16,0.011],[s*0.45,-0.02,-0.02,0.011]],8,10),c:"#22242a"}))]),e,0.004))},kh=({kepala:t,helaiB:e,W0:n})=>{let i=[];for(let s=0;s<7;s++){let r=s/7*Ee;i.push({g:We(0.085,0.12,0.075,16,12),c:s%2?n.rambut:n.rambut3,p:[Xt(r)*0.075,0.47+lt(r)*0.02,-0.12+lt(r)*0.075],r:[lt(r)*0.5,0,-Xt(r)*0.5]})}i.push({g:We(0.12,0.115,0.12,20,14),c:n.rambut,p:[0,0.5,-0.12]},{g:new rn(0.095,0.022,10,26),c:"#c8532c",p:[0,0.4,-0.11],r:[dt/2-0.1,0,0]}),t.add(on(vn(i),e,0.0085))},Pg=({kepala:t,badan:e,kain:n,W0:i})=>{let{kerudung:s,kerudung2:r}=i,o=(f)=>de(f),a=(f,_)=>(f/0.96)**2+((_+0.13)/0.8)**2,c=yn(72,44,(f,_,x)=>{let p=f*Ee-dt,m=dt/2-_*(dt/2+1.12),v=a(p,m);if(v<1){let w=1/ms(be(v,0.02));if(p*=fe(w,30),m=-0.13+(m+0.13)*fe(w,30),de(p)>1.05)p=qh(p)*0.96}let y=1+0.012*lt(p*7+m*3)*Le(0.9,1.6,de(p));Bi(p,De(m,-1.15,dt/2),(v<1.05?1.03:1.15)*y,x),x.y=x.y*1.04+0.008}),l=c.index.array,h=c.attributes.position,u=[];for(let f=0;f<l.length;f+=3){let _=[l[f],l[f+1],l[f+2]].map((x)=>{let m=x%73/72,v=Be(x/73)/44,y=m*Ee-dt,w=dt/2-v*(dt/2+1.12);return a(y,w)});if(be(..._)>=1)u.push(l[f],l[f+1],l[f+2])}c.setIndex(u),c.computeVertexNormals();let d=on(vn([{g:c,c:s},{g:an(Array.from({length:25},(f,_)=>{let x=_/24*Ee,p=Bi(lt(x)*0.96,-0.13+Xt(x)*0.8,1.05,K());return[p.x,p.y,p.z,0.026]}),8,72),c:r}]),n.clone(),0.012);d.material.side=Co,ci(d.material,0.02,0.2),t.add(d),e.add(on(vn([{g:ke([[0.8,0.22,0.22,0],[0.7,0.33,0.3,0],[0.56,0.42,0.35,0],[0.42,0.46,0.375,0.02],[0.31,0.44,0.37,0.05],[0.25,0.4,0.345,0.07]],{n:44,warna:(f,_)=>Oi(_>0.82?r:"#ffffff")}),c:s},...[-0.5,-0.1,0.35].map((f,_)=>({g:an([[f*0.5,0.74,0.27,0.002],[f*0.8,0.58,0.37-de(f)*0.1,0.007],[f,0.4,0.4-de(f)*0.2,0.003]],6,12),c:r}))]),n,0.012))},Fh=(t)=>({kepala:e,licin:n})=>{e.add(on(vn([{g:an([[-0.57,-0.04,0,0.03],[-0.55,0.28,-0.02,0.032],[-0.3,0.56,-0.03,0.034],[0,0.64,-0.03,0.035],[0.3,0.56,-0.03,0.034],[0.55,0.28,-0.02,0.032],[0.57,-0.04,0,0.03]],10,40),c:"#26272a"},...[-1,1].flatMap((s)=>[{g:We(0.075,0.15,0.14,20,14),c:t,p:[s*0.57,-0.07,0.01]},{g:We(0.055,0.12,0.11,18,12),c:"#26272a",p:[s*0.53,-0.07,0.01]}])]),n,0.008))},Lg=(...t)=>(e)=>t.forEach((n)=>n(e)),Dg={data:{gayaRambut:"panjang",pelengkap:Nh,warna:{atasan:"#3a97a3",atasan2:"#2b7a86",lipatan:"#17505a",kulit:"#e9b48a",kulit2:"#d1976b",kulit3:"#a06840",celana:"#3a4148",celana2:"#262c32",sepatu:"#f1ece1",rambut:"#1f1a1f",rambut2:"#0f0c10",rambut3:"#5a4a5c",mataY:1.04,alisTebal:20}},naskah:{gayaRambut:"pendek",warna:{atasan:"#c98a3c",atasan2:"#a96f28",lipatan:"#6d4312",kulit:"#d59a6c",kulit2:"#ba7f52",kulit3:"#8a5633",celana:"#46525c",celana2:"#303a42",sepatu:"#c8532c",rambut:"#4a2f22",rambut2:"#291812",rambut3:"#99653f"}},kode:{gayaRambut:"pendek",pelengkap:Fh("#3fae7c"),warna:{atasan:"#39434a",atasan2:"#2a3238",lipatan:"#14191c",kulit:"#e6ae82",kulit2:"#cd9265",kulit3:"#9b633c",celana:"#5d6b76",celana2:"#434e57",sepatu:"#3fae7c",rambut:"#231c20",rambut2:"#110d10",rambut3:"#5c4b55"}},narator:{gayaRambut:"cepol",pelengkap:Lg(kh,Fh("#f1ece1")),warna:{atasan:"#cf6659",atasan2:"#b04e42",lipatan:"#75291f",kulit:"#f2c39a",kulit2:"#dca87c",kulit3:"#b27650",celana:"#3a3f4a",celana2:"#272b34",sepatu:"#f1ece1",rambut:"#33211f",rambut2:"#1a0f0f",rambut3:"#7d5044",mataY:1.06,alisTebal:19}},kamera:{gayaRambut:"topi",topi:!0,warna:{atasan:"#7d9148",atasan2:"#647637",lipatan:"#3c491c",topi:"#c8532c",topi2:"#9c3c1c",kulit:"#b97b50",kulit2:"#9d633b",kulit3:"#6f4225",celana:"#c9b997",celana2:"#ab9b7a",sepatu:"#33424f",rambut:"#1d1517",rambut2:"#0d090a",rambut3:"#4d3a3c"}},video:{gayaRambut:"topi",topi:!0,warna:{atasan:"#d4572c",atasan2:"#b04220",lipatan:"#7d2a10",topi:"#33424f",topi2:"#232e38",kulit:"#d99a69",kulit2:"#bf7f4f",kulit3:"#8f5733",celana:"#39424d",celana2:"#252c35",sepatu:"#f1ece1",rambut:"#2c1c18",rambut2:"#160d0e",rambut3:"#6b4430"}},desain:{gayaRambut:"cepol",pelengkap:kh,warna:{atasan:"#f0b32c",atasan2:"#d8931a",lipatan:"#96600a",kulit:"#f0bd92",kulit2:"#dba274",kulit3:"#b06f48",celana:"#6d4a3a",celana2:"#4e3428",sepatu:"#c8532c",rambut:"#5a3022",rambut2:"#2c1514",rambut3:"#b06a42",mataY:1.06,iris1:"#2f3d20",iris2:"#8a9a48",alisTebal:20}},iklan:{gayaRambut:"pendek",pelengkap:Nh,warna:{atasan:"#3678ab",atasan2:"#275d88",lipatan:"#163a58",kulit:"#c98a5c",kulit2:"#ae7145",kulit3:"#7f4b2a",celana:"#d1c3a7",celana2:"#b3a386",sepatu:"#33424f",rambut:"#241a1c",rambut2:"#120c10",rambut3:"#5b4650",mataX:0.92}},sosmed:{gayaRambut:"hijab",berhijab:!0,pelengkap:Pg,warna:{atasan:"#f3ead9",atasan2:"#ddd0b8",lipatan:"#a5937a",kerudung:"#479a74",kerudung2:"#36805e",kulit:"#eab385",kulit2:"#d3976a",kulit3:"#a56740",celana:"#4a5a52",celana2:"#36443d",sepatu:"#e2a21f",rambut:"#2c1c18",rambut2:"#36805e",mataY:1.08,alisTebal:19}},manajer:{gayaRambut:"panjang",warna:{atasan:"#3e5163",atasan2:"#2c3b49",lipatan:"#182029",kulit:"#e3a678",kulit2:"#c98a5c",kulit3:"#985f3a",celana:"#2a2f36",celana2:"#1c2025",sepatu:"#c8532c",rambut:"#3a221c",rambut2:"#1b0f10",rambut3:"#8a5238",mataY:1.05,alisTebal:21}}},Ta={mulut:"senyum",kelopak:0.06,kiri:"meja",kanan:"meja",hisap:0,bawah:0.05};class fu{constructor(t){let e=Ge[t],n=Dg[t];this.id=t,this.t=e,this.o=yg({nama:e.nama,papan:!1,...n,warna:{iris:1.22,...n.warna,sarung:n.warna.kulit}}),this.o.tingkat(2),this.g=new nn,this.g.add(this.o.grup),this.g.position.set(e.x,e.y,e.z),this.g.scale.setScalar(Hi),this.g.rotation.y=e.arah,this.berdiri=e.berdiri,this.S={t:t.length*3.7,v:0,vx:0,z:0,duduk:e.berdiri?0:1,jalan:0,fase:0,beku:!1,akt:{}},this.sibuk=!1,this.senang=0,this.lama=0,this.gaya=null}langkah(t){let e=this.S,n=e.t+=t,i=this.id.length*2.1,s,r=this.t.toleh;if(this.senang>0)this.senang-=t,s={...Ta,mulut:"tawa",girang:1,kiri:"jempol",angguk:-0.06,naik:0.4,tengok:0.45*r};else if(this.berdiri){let o=lt(n*(this.sibuk?0.5:0.21)+i),a=this.sibuk;if(s={...Ta,kelopak:a?0.14:0.06,gx:0.3*o},this.berdiri==="kamera")Object.assign(s,{kiri:"pegang",kanan:a||o>-0.3?"pegang":"dagu",tengok:a?0.1*r:(0.3+0.25*o)*r,angguk:a?0.16:0.04,condong:a?0.1:0.02});else if(this.berdiri==="papan")Object.assign(s,{kanan:a?"papan":"dagu",kiri:a&&o>0.4?"bahu":"turun",tengok:a?(o>0.2?0.55:0.05)*r:(0.35+0.25*o)*r,angguk:a?-0.08:0.02,mulut:a&&o>0.2?"bicara":"senyum"});else Object.assign(s,{kiri:a?o>0?"lambai":"bahu":"turun",kanan:a&&o<-0.3?"jempol":"turun",tengok:0.2*o,miring:0.06*o,mulut:a&&lt(n*11)>-0.2?"bicara":"senyum",angguk:a?0.04+0.04*lt(n*4):0})}else if(this.sibuk&&this.t.bicara)s={...Ta,mulut:lt(n*12)>-0.1&&lt(n*0.9)>-0.7?"bicara":"senyum",kanan:lt(n*0.7)>0.2?"bahu":"meja",kiri:"ketik",cepat:0.3,angguk:0.06+0.05*lt(n*4.4),tengok:0.1*lt(n*0.8),alis:0.25};else if(this.sibuk){let o=lt(n*0.37+i)>0.78;s={mulut:lt(n*0.23+i)>0.5?"datar":"senyum",kelopak:0.12,hisap:0,kiri:"ketik",kanan:"ketik",cepat:o?0.2:1,angguk:o?-0.02:0.08+0.02*lt(n*2),tengok:o?0.5*r:0.05*lt(n*0.8),gy:0.2,gx:0.1*lt(n*1.3),condong:0.05,alis:0.1}}else{let o=lt(n*0.21+i),a=lt(n*0.13+i*2),c=fe(1,de(this.t.arah)/1.4);s={...Ta,tengok:c*r*(0.42+0.18*o)+(1-c)*0.4*o,gx:0.4*o,angguk:0.02+0.03*lt(n*0.5),miring:0.06*a,kiri:a>0.55?"dagu":"meja",putar:0.05*o}}e.akt=s,this.lama=e.duduk===1||this.berdiri?this.lama+1:0,e.beku=this.lama>45,this.o.gerak(e,t)}}var _s=document.querySelector("#panggung"),Na=matchMedia("(prefers-reduced-motion: reduce)").matches,Cn=document.createElement("canvas");_s.append(Cn);var te=new Vo({canvas:Cn,antialias:!0,alpha:!0,powerPreference:"high-performance"});te.setClearColor("#000000",0);te.shadowMap.enabled=!0;te.shadowMap.type=Bc;te.toneMapping=Hc;te.toneMappingExposure=1.02;te.autoClear=!1;te.shadowMap.autoUpdate=!1;Al=fe(8,te.capabilities.getMaxAnisotropy());var pu=(()=>{let t=new pr,e=(s,r,o,a,c,l,h,u)=>{let d=new Pe(ye(o,a,c),new Qn({color:Yn(s).multiplyScalar(r)}));d.position.set(l,h,u),t.add(d)};t.background=Yn("#cfd6da"),e("#ffffff",5,6,0.2,6,5,9,5),e("#fff1da",3.4,0.2,5,8,-10,4,0),e("#d9c3a5",0.8,40,0.2,40,0,-6,0),e("#ffffff",2.2,9,3,0.2,0,4,11);let n=new ur(te),i=n.fromScene(t,0.04).texture;return n.dispose(),i})(),Yi=new pr,On=new pr,ln=new Sn(11,1,14,260),Ca=K(-0.5,0.62,0.8).normalize(),Ir=K(0,hi/2-0.2,-1.4),Sl=38,Ll=Gi(He,hi/2)+1.6;function Dl(t,e,n,i){let s=new ga(t,e);return s.castShadow=!0,Object.assign(s.shadow.camera,{left:-i,right:i,top:i,bottom:-i,near:1,far:90}),s.shadow.mapSize.set(n,n),s.shadow.bias=-0.0006,s.shadow.normalBias=0.02,s.target.position.copy(Ir),s}var Ml=Dl("#ffe9c8",3,2048,Ll),ka=Dl("#ffffff",2.5,1024,Ll);Yi.environment=pu;Yi.environmentIntensity=0.42;Yi.add(Ml,Ml.target,ka,ka.target,new ma("#eef3f7","#d8bfa0",0.42));var Ug=Ig();Yi.add(Ug);for(let[t,e,n,i]of uu){let s=new Jo(i,5.2,4.2,1.7);s.position.set(t,e,n),Yi.add(s)}var mu=72,Bh=In(2026),Fa=(t)=>new ii(4,4,{type:Wc,minFilter:Do,magFilter:Do,...t}),Rr=Fa(),Ul=()=>({warna:Fa({depthBuffer:!1}),dalam:Fa({minFilter:Os,magFilter:Os,depthTexture:new zs(4,4,Uo)}),n:0,mau:1,v:{s:1,x:0,y:0}}),Ei=Ul(),Ti=Ul(),js=Ul(),Xn=null,Lr=0,Ia=new fr(-1,1,1,-1,0,1),Nl=new si(2,2),kl="varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }",Ng=new Un({uniforms:{t:{value:Rr.texture}},vertexShader:kl,fragmentShader:"uniform sampler2D t; varying vec2 vUv; void main(){ gl_FragColor=min(texture2D(t,vUv),vec4(8.)); }",blending:zc,blendSrc:Po,blendDst:Po,depthTest:!1,depthWrite:!1,toneMapped:!1}),Oh=()=>new Me(1,0,0,1),Fl=new Un({uniforms:{tA:{value:null},dA:{value:null},nA:{value:1},tB:{value:null},dB:{value:null},nB:{value:1},v:{value:Oh()},vB:{value:Oh()},kB:{value:0}},vertexShader:kl,blending:Io,depthFunc:Lo,fragmentShader:`uniform sampler2D tA,dA,tB,dB; uniform float nA,nB,kB; uniform vec4 v,vB; varying vec2 vUv;
    float dalam(vec2 u){ vec2 a=step(vec2(0.),u)*step(u,vec2(1.)); return a.x*a.y; }
    void main(){ vec2 b=(vUv*2.-1.-v.yz)/v.x, uA=b*.5+.5, uB=(b*vB.x+vB.yz)*.5+.5; float iA=dalam(uA), iB=dalam(uB);
      vec4 c=texture2D(tA,uA)/nA*iA; float d=mix(1.,texture2D(dA,uA).r,iA); if(kB>0.&&iB>0.){ c=mix(c,texture2D(tB,uB)/nB,kB); d=texture2D(dB,uB).r; }
      float a=clamp(c.a,0.,1.); gl_FragColor=vec4(c.rgb/max(a,1e-3),1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      gl_FragColor=vec4(gl_FragColor.rgb*a,a); gl_FragDepth=d; }`}),gu=new Pe(Nl,Ng),El=new Pe(Nl,Fl);gu.frustumCulled=El.frustumCulled=!1;var kg=K(lt(0.13)*Xt(0.17),lt(0.17),Xt(0.13)*Xt(0.17)),p_=K(),Zs={x:0,y:0},xs={s:1,x:0,y:0},Ae={...xs},se={...xs},Vi=2,Js=2,Ba=0;function Hn(t=Ae,e=0,n=0){ln.updateProjectionMatrix();let i=ln.projectionMatrix.elements;i[8]+=Zs.x,i[9]+=Zs.y,i[0]*=t.s,i[8]=i[8]*t.s-t.x+e,i[5]*=t.s,i[9]=i[9]*t.s-t.y+n,ln.projectionMatrixInverse.copy(ln.projectionMatrix).invert()}function Fg(){let t=Vi=be(2,_s.clientWidth),e=Js=be(2,_s.clientHeight),n=fe(devicePixelRatio||1,t<700?2:1.5);te.setPixelRatio(n),te.setSize(t,e,!1);let i=Be(t*n),s=Be(e*n);Yg(i,s);for(let h of[Rr,...[Ei,Ti,js].flatMap((u)=>[u.warna,u.dalam])])h.setSize(i,s);ln.aspect=t/e,Zs.x=Zs.y=0;let r=[];for(let h of[-He-0.1,He+0.1])r.push(K(h,Ze-0.12,1.2),K(h,h<0||Bn?hi:hi-Ga,0));r.push(K(Mi.x,Mi.y+0.42,0)),ln.rotation.set(0,0,0);let o=(h)=>(ln.position.copy(Ir).addScaledVector(kg,h),ln.updateMatrixWorld(),Hn(xs),_u(r)),a=20,c=190;for(let h=0;h<24;h++){let u=(a+c)/2,d=o(u);d[1]-d[0]>1.93||d[3]-d[2]>1.95?a=u:c=u}let l=o(c);if(Zs.x=(l[0]+l[1])/2,Zs.y=(l[2]+l[3])/2,Lr=0,Bl(Ei,xs,mu),Qe)Tu(Qe,!0)}var vr=K();function _u(t){let e=[9,-9,9,-9];for(let n of t)vr.copy(n).project(ln),e[0]=fe(e[0],vr.x),e[1]=be(e[1],vr.x),e[2]=fe(e[2],vr.y),e[3]=be(e[3],vr.y);return e}function Bl(t,e,n){Xn=t,t.n=0,t.mau=n,t.v={...e},te.setRenderTarget(t.warna),te.clear(),Hn(t.v),te.setRenderTarget(t.dalam),te.clear(),te.render(Yi,ln),te.setRenderTarget(null),Hn()}var zh=[Yn("#fff6ea"),Yn("#dfeaf6")],wa=K(),fl=K(),Hh=K();function Bg(){let t=Xn,e=t.n,n=e*0.7548776662%1,i=e*0.569840291%1,s=Ee*i;fl.set(0,1,0).cross(Ca).normalize(),Hh.crossVectors(Ca,fl);let r=0.075*ms(n);Ml.position.copy(Ir).addScaledVector(wa.copy(Ca).addScaledVector(fl,r*Xt(s)).addScaledVector(Hh,r*lt(s)).normalize(),Sl);let o=(e*0.8191725134+0.3)%1,a=Ee*((e*0.6710436067+0.1)%1),c=Vt(0.1,1,o**0.8),l=ms(be(0,1-c*c));wa.set(Xt(a)*l,c,lt(a)*l),ka.position.copy(Ir).addScaledVector(wa,Sl),ka.color.copy(zh[0]).lerp(zh[1],0.5-0.5*wa.x),Hn(t.v,(Bh()-0.5)*2.2/Rr.width,(Bh()-0.5)*2.2/Rr.height),te.setRenderTarget(Rr),te.clear(),te.shadowMap.needsUpdate=!0;let h=te.toneMapping;if(te.render(Yi,ln),te.setRenderTarget(t.warna),te.render(gu,Ia),te.setRenderTarget(null),te.toneMapping=h,t.n++,Hn(),t.n>=t.mau){if(Xn=null,t===js)js=Ti,Ti=t,Lr=1,Fl.uniforms.kB.value=0}}var Ks=(t,e)=>de(t.s-e.s)<0.002*e.s&&de(t.x-e.x)<0.003&&de(t.y-e.y)<0.003;function Og(){let t=Ks(Ae,se)&&!wi.size;if(Xn===js&&!(t&&Ks(js.v,Ae)))Xn=null;if(!Xn&&t&&Ae.s>1.04&&!(Lr&&Ks(Ti.v,Ae)))Bl(js,Ae,44);if(Xn&&(t||Xn===Ei))for(let e=0;e<3&&Xn;e++)Bg()}var Oa=Dl("#ffe9c8",2.1,Bn?1024:2048,Ll);Oa.position.copy(Ir).addScaledVector(Ca,Sl);Oa.shadow.radius=3;var xu=new ga("#f4f7ff",0.75);xu.position.set(8,7,10);On.environment=pu;On.environmentIntensity=0.42;On.add(Oa,Oa.target,xu,new ma("#f6f1ea","#d8b48e",1.1));var Oe={};for(let t in Ge)Oe[t]=new fu(t),Oe[t].nomor=Object.keys(Oe).length,On.add(Oe[t].g);On.traverse((t)=>{if(t.isMesh&&t.userData.tinta)t.castShadow=!1});var za=new nn;On.add(za);for(let t of Object.values(Pl)){let e=fe(760,gs(be(...t.tempat.map((s)=>s.w))*400)),n=Pr(e,gs(e*Cr));t.c=n,t.g=n.getContext("2d"),t.t=fs(n);let i=new Qn({map:t.t,toneMapped:!1});for(let s of t.tempat){let r=new Pe(new si(s.w,s.w*Cr),i);za.add(r),r.position.set(s.x,s.y,s.z),r.rotation.y=s.a}}for(let t in Ge){let e=new Pe(new si(kn-0.1,En),new Qn({color:"#1b2530",transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1}));e.position.set(qi[t].x,qi[t].y+En/2,0.1),e.renderOrder=9,e.visible=!1,On.add(e),Oe[t].redup=e}var An=(t,e=700)=>`${e} ${t}px Jakarta, system-ui, sans-serif`,Tl=new Map;function pl(t,e){let n=Tl.get(t);if(n){if(n.ok)return n.i;return null}return n={i:new Image,ok:!1},Tl.set(t,n),n.i.onload=()=>{n.ok=!0,e()},n.i.src=t,null}var $s=(t,e,n,i)=>{let s=String(e);t.font.length;while(s.length>2&&t.measureText(s).width>i)s=s.slice(0,-2).trimEnd()+"…";t.fillText(s,n[0],n[1])};function zg(t,e,n,i,s,r){let o=be(s/e.width,r/e.height),a=s/o,c=r/o;t.drawImage(e,(e.width-a)/2,(e.height-c)/2,a,c,n,i,s,r)}var Rn=!0,Wa=null,Pa="Kantor AI",Xi={},Ha={},Hg=(t,e,n,i,s,r,o)=>{let a="",c=0,l=String(e).split(/\s+/);for(let h=0;h<l.length;h++){let u=a?a+" "+l[h]:l[h];if(t.measureText(u).width>s&&a){if(++c>=o){$s(t,a+" "+l[h],[n,i],s);return}t.fillText(a,n,i),i+=r,a=l[h]}else a=u}$s(t,a,[n,i],s)},Gg={manajer:"Tugas hari ini",data:"Bahan",naskah:"Papan cerita",kode:"Periksa klaim",narator:"Suara",kamera:"Kamera 1",video:"Timeline",desain:"Desain",iklan:"Iklan",sosmed:"Jadwal posting"},Wg=new Set(["kode","narator","kamera","video","iklan"]),Vg={manajer(t,e,n,i,s){[["naskah"],["desain"],["kamera","video"],["narator"],["kode"],["iklan","sosmed"],["data"]].forEach((g,a)=>{let c=142+a*54,l=g.map((k)=>Oe[k]).find((k)=>k.sibuk),h=zn.some((u)=>g.includes(u.orang));t.fillStyle=l?Ge[g[0]].warna:h?"#3d8a66":"#d5cfc2",t.fillRect(40,c-26,28,28),t.fillStyle=n,t.font=An(30,700),t.fillText(Ge[g[0]].nama,90,c),t.fillStyle=i,t.font=An(28,550),$s(t,l?l.teks||"Bekerja":h?"Selesai":"Menunggu",[370,c],390)})},data(t,e,n,i,s){[[s.bahan.foto,"foto asli"],[s.bahan.klip,"klip"],[s.bahan.catatan,"catatan bisnis"],[s.bahan.laporan,"laporan iklan"]].forEach(([r,o],a)=>{let c=40+a%2*370,l=116+Be(a/2)*196;t.fillStyle="#e4eceb",t.fillRect(c,l,350,176),t.fillStyle=n,t.font=An(86,750),t.fillText(String(r),c+24,l+96),t.fillStyle=i,t.font=An(30,600),t.fillText(o,c+24,l+146)})},naskah(t,e,n,i,s){let r=s.naskah?.bagian||[],o=r.length>6?4:3,a=Wi(fe(r.length,12)/o)||1,c=(720-(o-1)*14)/o,l=(e-142-(a-1)*14)/a;r.slice(0,12).forEach((h,u)=>{let d=40+u%o*(c+14),f=104+Be(u/o)*(l+14);t.fillStyle=["#f6d95e","#f3b08c","#a9d6b5","#9fc6e0"][u%4],t.fillRect(d,f,c,l),t.fillStyle="#2a2620",t.font=An(24,750),$s(t,`${u+1} ${h.jenis}`,[d+14,f+36],c-28),t.font=An(24,550),Hg(t,h.teks,d+14,f+72,c-28,29,be(1,Be((l-60)/29)))})},kode(t,e,n,i,s){(s.naskah?.kode||[]).forEach((o,a)=>{let c=128+a*38;t.font="500 25px ui-monospace, Menlo, Consolas, monospace",t.fillStyle="#5d6b70",t.fillText(String(a+1),40,c);let l=84;for(let h of o.matchAll(/("(?:[^"\\]|\\.)*"?)(\s*:)?|([\d.]+)|([^"\d]+)/g)){if(l>750)break;t.fillStyle=h[2]?"#8fd0ff":h[1]?"#a8e0b8":h[3]?"#ffc48a":"#aeb8bb",t.fillText(h[0],l,c),l+=t.measureText(h[0]).width}t.fillStyle="#1d2226",t.fillRect(770,c-30,30,38)})},narator(t,e,n,i,s){let r=s.naskah?.bagian||[],o=r.reduce((d,f)=>d+f.durasi,0)||1,a=In(5),c=0,l=r.map((d)=>{let f=c;return c+=d.durasi,f/o}),h=90,u=e/2+30;for(let d=0;d<h;d++){let f=d/h,_=fe(1,...l.map((p)=>f>=p?(f-p)*9:1)),x=(0.16+0.84*xn(-_*3))*a.antara(0.45,1)*130;t.fillStyle=Oe.narator.sibuk?"#ff8d7a":"#8a6660",t.fillRect(40+d*8,u-x,5,x*2)}t.fillStyle=i,t.font=An(28,600),t.fillText(s.naskah?.suara?"Narasi terpasang":"Efek suara otomatis, narasi belum ada",40,e-30)},kamera(t,e,n,i,s,r){let o=r?.gambar?Ha.kamera?.i:null,a=!o&&s.hasil.find((u)=>u.orang==="video"&&u.gambar),c=o||a&&pl(a.gambar,()=>{Xi.kamera="",Qs()}),h=e-92-(r?78:36);if(t.fillStyle="#0f1214",t.fillRect(40,92,720,h),c){let u=fe(720/c.width,h/c.height);t.drawImage(c,400-c.width*u/2,92+h/2-c.height*u/2,c.width*u,c.height*u)}t.strokeStyle="#ffffffb0",t.lineWidth=4;for(let[u,d,f,_]of[[60,110,1,1],[740,110,-1,1],[60,92+h-18,1,-1],[740,92+h-18,-1,-1]])t.beginPath(),t.moveTo(u+f*34,d),t.lineTo(u,d),t.lineTo(u,d+_*34),t.stroke();if(r)t.fillStyle="#2b3237",t.fillRect(40,e-52,720,20),t.fillStyle="#e0553f",t.fillRect(40,e-52,720*r.persen/100,20)},video(t,e,n,i,s,r){let o=s.naskah?.jenis==="video"?s.naskah.bagian:[],a=o.reduce((f,_)=>f+_.durasi,0)||1,c=s.hasil.find((f)=>f.orang==="video"&&f.gambar),l=c&&pl(c.gambar,()=>{Xi.video="",Qs()}),h=e-158;if(t.fillStyle="#0f1214",t.fillRect(40,92,720,h-112),l){let f=fe(720/l.width,(h-112)/l.height);t.drawImage(l,400-l.width*f/2,92+(h-112)/2-l.height*f/2,l.width*f,l.height*f)}let u=40;o.forEach((f,_)=>{let x=720*f.durasi/a;t.fillStyle=["#c8532c","#e2a21f","#5f8f7b","#4c7ea3"][_%4],t.fillRect(u,h,x-5,54),t.fillStyle="#14181b",t.font=An(22,700),$s(t,f.jenis,[u+10,h+35],x-22),u+=x}),t.fillStyle="#3a6a57",t.fillRect(40,h+64,715,28),t.fillStyle="#6d5a8a00";let d=s.proses.find((f)=>f.kunci==="video");if(d)t.fillStyle="#fff",t.fillRect(40+720*d.persen/100-2,h-12,5,122);t.fillStyle=i,t.font=An(24,600),t.fillText(`${String(a.toFixed(1)).replace(".",",")} detik, ${o.length} adegan`,40,e-26)},desain(t,e,n,i,s,r){let a=e-96-(r?76:36),c=r?.gambar&&Ha.desain?.i;if(r){if(t.fillStyle="#ece6d9",t.fillRect(40,96,720,a),c){let h=fe(720/c.width,a/c.height);t.drawImage(c,400-c.width*h/2,96+a/2-c.height*h/2,c.width*h,c.height*h)}t.fillStyle="#ddd5c5",t.fillRect(40,e-52,720,20),t.fillStyle=Ge.desain.warna,t.fillRect(40,e-52,720*r.persen/100,20);return}let l=s.hasil.filter((h)=>h.orang==="desain").map((h)=>h.gambar&&pl(h.gambar,()=>{Xi.desain="",Qs()})).filter(Boolean).slice(0,3);if(l.length){let h=(720-18*(l.length-1))/l.length;l.forEach((u,d)=>zg(t,u,40+d*(h+18),96,h,a))}else["#c8532c","#e2a21f","#33424f"].forEach((h,u)=>{let f=40+u*246;if(t.fillStyle=h,t.fillRect(f,96,228,a),t.fillStyle="#fbf8f1",!u)t.beginPath(),t.arc(f+114,96+a*0.42,63.84,0,7),t.fill();else if(u===1)t.fillRect(f+28,130,136.79999999999998,26),t.fillRect(f+28,170,91.2,26);else t.beginPath(),t.moveTo(f,96+a),t.lineTo(f+114,96+a*0.4),t.lineTo(f+228,96+a),t.fill()})},iklan(t,e){let n=e-50;t.strokeStyle="#394148",t.lineWidth=3;for(let i=0;i<4;i++)t.beginPath(),t.moveTo(40,n-i*110),t.lineTo(760,n-i*110),t.stroke();[0.3,0.46,0.38,0.62,0.55,0.8,0.92].forEach((i,s)=>{t.fillStyle=s===6?"#e2a21f":"#4c86b0",t.fillRect(40+s*102.85714285714286+12,n-i*(e-170),78.85714285714286,i*(e-170))}),t.fillStyle="#aeb8bb",t.font=An(28,600),t.fillText("Hiasan, bukan data iklan",330,72)},sosmed(t,e,n,i,s){let r=s.pos.slice(0,6),o={tunggu:"#e2a21f",disetujui:"#3d8a66",terjadwal:"#3d8a66",tayang:"#33424f"};if(r.length)r.forEach((a,c)=>{let l=146+c*64;t.fillStyle=o[a.status]||"#b9b2a4",t.fillRect(40,l-26,28,28),t.fillStyle=i,t.font=An(29,600),t.fillText(a.tanggal.slice(8)+"/"+a.tanggal.slice(5,7),88,l),t.fillStyle=n,t.font=An(29,650),$s(t,a.judul,[186,l],574)});else for(let a=0;a<4;a++)for(let c=0;c<7;c++)t.fillStyle=["#ece6d9","#ece6d9","#ece6d9","#a9cbb8","#ece6d9","#f0cf86","#ece6d9","#ece6d9","#a9cbb8"][(c*5+a*3)%9],t.fillRect(40+c*104,108+a*98,94,86)}};function Qs(){let t=Wa;if(!t)return;for(let[e,n]of Object.entries(Pl)){let i=t.proses.find((d)=>d.orang===e),s=Oe[e].sibuk;if(i?.gambar&&Ha[e]?.url!==i.gambar){let d=new Image,f=i.gambar;d.onload=()=>{Ha[e]={url:f,i:d},Xi[e]="",Qs()},d.src=f}let r=JSON.stringify([i?.persen,s,e==="sosmed"?t.pos:0,e==="manajer"?Object.values(Oe).map((d)=>[d.sibuk,d.teks]):0,e==="data"?t.bahan:0,["naskah","kode","narator","video"].includes(e)?t.naskah:0,e==="video"?t.proses.map((d)=>d.persen):0,["video","desain","kamera"].includes(e)?t.hasil.map((d)=>[d.gambar,Tl.get(d.gambar)?.ok]):0]);if(Xi[e]===r)continue;Xi[e]=r;let o=n.g,a=n.c.width/800,c=800*Cr,l=Wg.has(e),h=l?"#f4f1ea":"#23262a",u=l?"#9aa3aa":"#77736a";o.setTransform(a,0,0,a,0,0),o.fillStyle=l?"#1d2226":"#fbf8f1",o.fillRect(0,0,800,c),o.textBaseline="alphabetic",o.textAlign="left",o.fillStyle=h,o.font=An(40,750),o.fillText(Gg[e],40,66),o.textAlign="right",o.fillStyle=e==="kamera"&&i?"#ff7a63":l?"#8fd3b3":"#1f6b4f",o.font=An(28,700),o.fillText(i?(e==="kamera"?"REC ":"")+i.persen+"%":s?"dikerjakan":"",760,64),o.textAlign="left",Vg[e](o,c,h,u,t,i),n.t.needsUpdate=!0,Rn=!0}}var Dt=(t,e,n)=>{let i=document.createElement(t);if(e!=null)i.textContent=e;if(n)i.className=n;return i};for(let[t,e]of Object.entries(Ge)){let n=Dt("div",null,"label"),i=Dt("small");n.append(Dt("b",e.nama),Dt("span",e.kerja),i),_s.append(n),Object.assign(Oe[t],{label:n,tugas:i,teks:""})}var br=K(),ml=K(),Gh="";function Xg(){let t=[Ae.s,Ae.x,Ae.y,Vi,Js].join();if(t===Gh)return;Gh=t;for(let[e,n]of Object.entries(Oe)){let i=qi[e];br.set(i.x-kn/2+0.1,i.y-0.03,0.09).project(ln),ml.set(i.x+kn/2-0.1,i.y-Fn+0.03,0.09).project(ln);let s=(br.x+1)/2*Vi,r=(ml.x-br.x)/2*Vi,o=(1-br.y)/2*Js,a=(br.y-ml.y)/2*Js;n.label.style.cssText=`transform:translate(${s.toFixed(1)}px,${o.toFixed(1)}px);width:${r.toFixed(1)}px;height:${a.toFixed(1)}px;font-size:${De(a*0.58,11,17).toFixed(1)}px`}}var gl=0,wl=0,wr={ms:0,gambar:0,putaran:0},Ys=null,Wh=0,Ol=Fa({minFilter:Os,magFilter:Os,depthTexture:new zs(4,4,Uo)}),qg=new Qn({colorWrite:!1}),yu=new Un({uniforms:{t:{value:null},d:{value:Ol.depthTexture}},vertexShader:kl,blending:Io,depthFunc:Lo,fragmentShader:"uniform sampler2D t,d; varying vec2 vUv; void main(){ gl_FragColor=texture2D(t,vUv); gl_FragDepth=texture2D(d,vUv).r; }"}),vu=new Pe(Nl,yu);vu.frustumCulled=!1;function Yg(t,e){Ys?.dispose(),Ys=new Xo(t,e),Ys.minFilter=Ys.magFilter=Os,yu.uniforms.t.value=Ys,Ol.setSize(t,e),Rn=!0}function bu(t){let e=Object.entries(Oe),n=e.some(([,h])=>h.sibuk),i=wl<24,s=e.filter(([,h])=>h.nyala>0).length,r=0;for(let[h,u]of e){let d=u.sibuk||u.senang>0,f=!i&&(u.sibuk&&u.teks||u.senang>0||h===Qe);if(!f&&!i&&!Na){if(u.nyala>0){if(u.nyala-=t,u.nyala<=0)u.jeda=5+9*Math.random(),Wh=1.4}else if((u.jeda=(u.jeda??u.nomor*0.7)-t)<=0&&!s&&(Wh-=t)<=0)u.nyala=1.9,u.S.t+=3+3*Math.random(),s++}else u.nyala=0;let _=!!(f||u.nyala>0);if(_!==u.hidup)u.hidup=_,Rn=!0;if(_)r++;if(_||i)u.langkah(i?0.03333333333333333:fe(0.1,t));let x=u.redup,p=Qe?h===Qe?0:0.42:n&&!d?0.15:0;if(x.material.opacity!==p)x.material.opacity=Na||de(x.material.opacity-p)<0.01?p:La(x.material.opacity,p,9,t),Rn=!0}let o=Fl.uniforms,a=(h,u)=>h.value.set(u.s,u.x,u.y,0),c=Lr&&Ae.s>1.02?fe(1,o.kB.value+t*5):0;if(c!==o.kB.value||i||Xn===Ei)Rn=!0;if(o.kB.value=c,wl++,!Rn&&!r)return!1;Xg(),Zh.value=Ae.s**-0.6,te.setRenderTarget(null),te.clear();let l=(h)=>{for(let[,u]of e){let d=h(u);u.g.visible=d,u.redup.visible=d&&u.redup.material.opacity>0.01}};if(Rn){if(o.tA.value=Ei.warna.texture,o.dA.value=Ei.dalam.depthTexture,o.nA.value=be(1,Ei.n),o.tB.value=Ti.warna.texture,o.dB.value=Ti.dalam.depthTexture,o.nB.value=be(1,Ti.n),a(o.v,Ae),a(o.vB,Ti.v),l((h)=>!h.hidup),za.visible=!0,te.shadowMap.needsUpdate=!0,te.render(El,Ia),te.render(On,ln),r){te.copyFramebufferToTexture(Ys);for(let[,h]of e)h.redup.visible=!1;On.overrideMaterial=qg,te.setRenderTarget(Ol),te.clear(),te.render(El,Ia),te.render(On,ln),te.setRenderTarget(null),On.overrideMaterial=null}Rn=!1}else te.render(vu,Ia);if(r)l((h)=>h.hidup),za.visible=!1,te.shadowMap.needsUpdate=!0,te.render(On,ln);return te.shadowMap.needsUpdate=!1,!0}function Su(t){if(requestAnimationFrame(Su),!Mu||t-gl<(Object.values(Oe).some((i)=>i.sibuk)||Xn||wi.size||wl<24||!Ks(Ae,se)?31:46))return;let e=fe(0.12,(t-gl)/1000),n=performance.now();if(gl=t,!Ks(Ae,se)){let i=Na?1:1-xn(-7.5*e);if(Ae.s=Ae.s*(se.s/Ae.s)**i,Ae.x+=(se.x-Ae.x)*i,Ae.y+=(se.y-Ae.y)*i,Ks(Ae,se))Object.assign(Ae,se);Hn(),Rn=!0}Og(),wr.gambar+=bu(e),wr.putaran++,wr.ms=wr.ms*0.95+(performance.now()-n)*0.05}var Mu=!0;new IntersectionObserver((t)=>{Mu=t.at(-1).isIntersecting}).observe(_s);var zl=7,wi=new Map,Qe=null,ti=null,tr=(t)=>{t.s=De(t.s,1,zl);let e=t.s-1;if(t.x=De(t.x,-e-(Qe?Ba:0),e),t.y=De(t.y,-e,e),t.s<1.001)t.x=t.y=0;return Cn.style.touchAction=t.s>1.01?"none":"pan-y",Cn.style.cursor=t.s>1.01?"grab":"",Lu(),t},Hl=(t)=>{let e=Cn.getBoundingClientRect();return[(t.clientX-e.left)/e.width*2-1,1-(t.clientY-e.top)/e.height*2]};function Dr(t,e=0,n=0,i=!1){let s=se.s,r=De(s*t,1,zl),o=r/s;if(se.x=e-(e-se.x)*o,se.y=n-(n-se.y)*o,se.s=r,tr(se),i)Object.assign(Ae,se),Hn();Rn=!0}function Eu(){Object.assign(se,xs),tr(se),Rn=!0}function Tu(t,e){let n=qi[t],i=[];for(let o of[-2.2,2.2])for(let a of[-Fn-0.05,En+0.05])for(let c of[0,-0.2])i.push(K(n.x+o,n.y+a,c));Hn(xs);let s=_u(i),r=2-Ba;if(Hn(),se.s=fe(1.9*r/2/(s[1]-s[0]),1.86/(s[3]-s[2]),6),se.x=-Ba/2-(s[0]+s[1])/2*se.s,se.y=-(s[2]+s[3])/2*se.s,tr(se),e)Object.assign(Ae,se),Hn();Rn=!0}var Vh=new tl;function wu(t){let[e,n]=Hl(t);Hn(),Vh.setFromCamera({x:e,y:n},ln);let{origin:i,direction:s}=Vh.ray,r=-i.z/s.z,o=i.x+s.x*r,a=i.y+s.y*r;for(let[c,l]of Object.entries(qi))if(de(o-l.x)<kn/2&&a>l.y-Fn&&a<l.y+En)return c;return null}addEventListener("wheel",(t)=>{if(t.target!==Cn)return;let e=t.deltaY<0;if(!t.ctrlKey&&se.s<=1.001&&(!e||scrollY>0))return;t.preventDefault();let[n,i]=Hl(t);Dr(xn(De(-t.deltaY*(t.deltaMode?24:1),-240,240)*(t.ctrlKey?0.009:0.0022)),n,i)},{passive:!1});Cn.addEventListener("pointerdown",(t)=>{if(t.button)return;wi.set(t.pointerId,[t.clientX,t.clientY]),Cn.setPointerCapture(t.pointerId),ti=wi.size>1?null:{x:t.clientX,y:t.clientY,geser:!1}});Cn.addEventListener("pointermove",(t)=>{let e=wi.get(t.pointerId);if(!e){if(t.pointerType==="mouse"){let n=wu(t);Cn.style.cursor=n?"pointer":se.s>1.01?"grab":"";for(let i in Oe)Oe[i].label.classList.toggle("sorot",i===n)}return}if(wi.size===2){let n=[...wi].find(([a])=>a!==t.pointerId)[1],i=Gi(e[0]-n[0],e[1]-n[1]),s=Gi(t.clientX-n[0],t.clientY-n[1]),[r,o]=Hl({clientX:(t.clientX+n[0])/2,clientY:(t.clientY+n[1])/2});if(i>8)Dr(s/i,r,o,!0);se.x+=(t.clientX-e[0])/Vi,se.y-=(t.clientY-e[1])/Js,tr(se),Object.assign(Ae,se),Hn(),ti=null}else if(ti){if(!ti.geser&&Gi(t.clientX-ti.x,t.clientY-ti.y)>6)ti.geser=!0;if(ti.geser&&se.s>1.01)Cn.style.cursor="grabbing",se.x+=(t.clientX-e[0])/Vi*2,se.y-=(t.clientY-e[1])/Js*2,tr(se),Object.assign(Ae,se),Hn(),Rn=!0}wi.set(t.pointerId,[t.clientX,t.clientY])});var Au=(t,e)=>{if(!wi.delete(t.pointerId))return;if(e&&ti&&!ti.geser){let n=wu(t);if(n)ys(n);else if(Qe)ys(null)}ti=null};Cn.addEventListener("pointerup",(t)=>Au(t,!0));Cn.addEventListener("pointercancel",(t)=>Au(t,!1));Cn.addEventListener("pointerleave",()=>{for(let t in Oe)Oe[t].label.classList.remove("sorot")});var Gl=(t,e,n)=>{let i=Dt("button",t);return i.type="button",i.title=e,i.setAttribute("aria-label",e),i.onclick=n,i},Ru=Dt("div",null,"zoom"),Cu=Gl("+","Perbesar",()=>Dr(1.5)),Iu=Gl("−","Perkecil",()=>Dr(0.6666666666666666)),Pu=Gl("Seluruh kantor","Lihat seluruh kantor",()=>{ys(null),Eu()});Ru.append(Cu,Iu,Pu);_s.append(Ru);function Lu(){Iu.disabled=se.s<=1.001,Cu.disabled=se.s>=zl-0.01,Pu.hidden=se.s<=1.001&&!Qe}function ys(t){Qe=t===Qe?null:t;for(let n in Oe)document.querySelector("#k-"+n)?.setAttribute("aria-pressed",String(Qe===n));let e=document.querySelector("#rinci");if(e.hidden=!Qe,Ba=Qe&&getComputedStyle(e).position==="absolute"?2*(e.offsetWidth+20)/Vi:0,Qe)ku(),e.scrollTop=0,Tu(Qe);else Eu();Lu()}addEventListener("keydown",(t)=>{if(t.key==="Escape"&&Qe)ys(null)});tr(se);document.fonts.load(An(40,800)).finally(()=>{Sg(),du(Pa);for(let t in Xi)Xi[t]="";Qs(),new ResizeObserver(Fg).observe(_s),requestAnimationFrame(Su)});addEventListener("resize",()=>{if(innerWidth<700!==Bn)location.reload()});window.kantor={sceneT:On,sceneR:Yi,kam:ln,gambar:bu,pilih:ys,orang:Oe,KAMAR:qi,beban:wr,besarkan:Dr,R:te,get keadaan(){return{utama:Ei.n,rinci:Lr&&Ti.n,kerja:!!Xn,...Ae,dipilih:Qe}}};var Ar=(t)=>new Date(t).toLocaleTimeString("id-ID",{hour:"2-digit",minute:"2-digit"}).replace(".",":"),$e=(t)=>document.querySelector(t),ps=(t)=>t?t[0].toUpperCase()+t.slice(1):"",Xh=(t,e,n)=>$e(t).replaceChildren(...e.length?e:[Dt("p",n,"redup")]),Du={ide:"Ide",draf:"Draf",tunggu:"Menunggu izin Anda",disetujui:"Disetujui",terjadwal:"Terjadwal",tayang:"Tayang"},Zg=(t)=>{let e=Dt("i",null,"warna");return e.style.background=Ge[t].warna,e};$e("#orang").append(...Object.entries(Ge).map(([t,e])=>{let n=Dt("button");n.type="button",n.id="k-"+t,n.title="Lihat "+e.nama+" bekerja",n.onclick=()=>{if(ys(t),Qe)$e("#ruang").scrollIntoView({behavior:Na?"auto":"smooth",block:"start"})},n.setAttribute("aria-pressed","false");let i=Dt("b",e.nama);return i.prepend(Zg(t)),n.append(i,Dt("span",e.kerja),Dt("span","Menunggu","kini")),n}));$e("#contoh").append(...["Buatkan animasi lapisan kulit versi baru untuk klinik","Buatkan 3 gambar iklan partner klinik","Baca hasil iklan minggu ini, mana yang sebaiknya dihentikan?","Susun kalender konten minggu depan, 6 postingan","Tulis 5 pembuka reels tentang izin edar"].map((t)=>{let e=Dt("li"),n=Dt("button","Salin");return n.type="button",n.setAttribute("aria-label","Salin: "+t),n.onclick=async()=>{try{await navigator.clipboard.writeText(t),n.textContent="Tersalin"}catch{n.textContent="Gagal"}setTimeout(()=>{n.textContent="Salin"},1600)},e.append(Dt("span",t),n),e}));var zn=[],Uu=null;function $g(t){let e=t.findLastIndex((i)=>i.orang==="manajer"&&i.aksi==="mulai");if(e<0)e=be(0,t.length-30);zn=t.slice(e);let n=zn.at(-1);Uu=n&&n.aksi!=="selesai"&&Date.now()-n.t<600000?n:null}var Nu=()=>zn.length&&zn.at(-1).orang!=="semua"&&Date.now()-zn.at(-1).t<600000,jg=()=>zn.findLast((t)=>t.aksi==="mulai"&&t.orang!=="manajer")?.orang,Jg=(t,e)=>{let n=Dt("li",null,e?"aktif":"");return n.append(Dt("time",Ar(t.t)),Dt("span",ps(t.teks))),n};function ku(){let t=Wa,e=Qe,n=$e("#rinci");if(!t||!e)return;let i=Ge[e],s=Oe[e],r=t.proses.find((d)=>d.orang===e),o=t.naskah,a=zn.filter((d)=>d.orang===e),c=a.filter((d,f)=>d.teks!==a[f-1]?.teks).slice(-7).reverse(),l=t.hasil.filter((d)=>d.orang===e).slice(0,3),h=JSON.stringify([e,s.sibuk,r?1:s.teks,c,l,o,t.bahan,e==="sosmed"&&t.pos,e==="manajer"&&Object.values(Oe).map((d)=>d.sibuk)]);if(n.dataset.kunci!==h){n.dataset.kunci=h;let d=Dt("header"),f=Dt("button","Tutup"),_=Dt("div");f.type="button",f.onclick=()=>ys(null),_.append(Dt("h2",i.nama),Dt("p",i.kerja,"redup")),d.append(_,f);let x=Dt("div",null,"siar");x.hidden=!0,x.append(Dt("img"),Dt("progress"),Dt("p","","redup")),x.firstChild.alt="Gambar yang sedang dikerjakan",x.children[1].max=100;let p=(v,...y)=>{let w=Dt("section");return w.append(Dt("h3",v),...y),w},m=(v)=>{let y=Dt("ul");for(let[w,R,E]of v){let T=Dt("li");T.append(Dt("b",w),Dt("span",R,E)),y.append(T)}return y};if(n.replaceChildren(d,Dt("p",s.sibuk?ps(s.teks)||"Memantau tugasnya":"Sedang menunggu tugas",s.sibuk?"kini kerja":"kini"),x,Dt("p",i.tugas,"redup jelas")),c.length){let v=Dt("ol");c.forEach((y,w)=>v.append(Jg(y,s.sibuk&&!w))),n.append(p(Nu()?"Langkah kerja":"Tugas terakhir",v))}if(e==="manajer")n.append(p("Tim",m(Object.entries(Oe).filter(([v])=>v!=="manajer").map(([v,y])=>[Ge[v].nama,y.sibuk?ps(y.teks)||"Bekerja":Ge[v].kerja,y.sibuk?"kerja":"redup"]))));if(e==="data")n.append(p("Bahan yang ada",m([["Foto",`${t.bahan.foto} di folder aset`],["Klip",`${t.bahan.klip} di folder aset`],["Catatan",`${t.bahan.catatan} file bisnis`],["Iklan",`${t.bahan.laporan} laporan`]])));if(o&&["naskah","video","kamera","narator"].includes(e))n.append(p(`Naskah ${o.nama}${o.contoh?" (contoh)":""}`,m(o.bagian.map((v,y)=>[String(y+1),`${v.teks||ps(v.jenis)}${o.jenis==="video"?`, ${String(v.durasi).replace(".",",")} detik`:""}`]))));if(o&&e==="kode")n.append(p("Pemeriksaan naskah iklan",Dt("pre",o.kode.join(`
`))));if(e==="sosmed"&&t.pos.length)n.append(p("Kalender",m(t.pos.slice(0,6).map((v)=>[v.tanggal.slice(8)+"/"+v.tanggal.slice(5,7),`${v.judul}, ${(Du[v.status]||v.status).toLowerCase()}`,v.status==="tunggu"?"tunggu":""]))));if(l.length){let v=Dt("div",null,l.some((y)=>y.gambar)?"karya":"karya polos");v.append(...l.map(Fu)),n.append(p("Hasil",v))}}let u=n.querySelector(".siar");if(u.hidden=!r,r){if(r.gambar&&u.firstChild.getAttribute("src")!==r.gambar)u.firstChild.src=r.gambar;u.firstChild.hidden=!r.gambar,u.children[1].value=r.persen,u.lastChild.textContent=`${r.teks}, ${r.persen}%`}}function Fu(t){let e=Dt("a");if(e.href=t.jalan,e.target="_blank",t.gambar){let n=Dt("img");n.src=t.gambar,n.alt="",n.loading="lazy",e.append(n)}else e.append(Dt("div",t.nama.replaceAll("-"," "),"tanpa"));return e.append(Dt("span",t.nama)),e}function Kg(t){Wa=t,$g(t.log);let e=jg(),n=Nu();if(Pa!==t.bisnis){if(Pa=t.bisnis,du(Pa),Vi>2)Bl(Ei,xs,mu)}$e("#bisnis").textContent=t.bisnis,document.title=t.bisnis;let i=0;for(let[u,d]of Object.entries(Oe)){let f=t.proses.find((w)=>w.orang===u),_=zn.findLast((w)=>w.orang===u&&w.aksi!=="selesai"),x=_&&Date.now()-_.t<8000,p=Uu?.orang===u;d.sibuk=!!(f||t.aktif?.includes(u)||x||p||n&&(e===u||u==="manajer")),i+=d.sibuk;let m=f?`${f.teks} ${f.persen}%`:x||p?ps(_?.teks):"";if(d.sudahKerja&&!n&&t.log.at(-1)?.aksi==="selesai"&&(u===e||u==="manajer"))d.senang=3.2;if(d.sudahKerja=d.sibuk,d.teks=m,d.tugas.textContent!==m)d.tugas.textContent=m;let v=$e("#k-"+u),y=zn.findLast((w)=>w.orang===u);v.className=d.sibuk?"sibuk":y?"beres":"",v.querySelector(".kini").textContent=m||(d.sibuk?"Memantau tugasnya":y?`Selesai ${Ar(y.t)}`:"Menunggu")}let s=new Date().toDateString(),r=t.pos.filter((u)=>u.status==="tunggu").length,o=zn.find((u)=>u.aksi==="mulai"&&u.orang!=="manajer");$e("#ringkas").textContent=t.contoh?"Profil bisnis masih contoh.":`${i?i+" ruang sedang bekerja":"Semua menunggu tugas"}${r?`, ${r} postingan menunggu izin Anda`:""}`,$e("#tugas").textContent=!zn.length?"Belum ada tugas hari ini":`${n?"Sedang berjalan":"Tugas terakhir"}: ${o?`${Ge[o.orang]?.nama||"kantor"}, mulai ${Ar(o.t)}`:`mulai ${Ar(zn[0].t)}`}`,$e("#angka").replaceChildren(...[[t.log.filter((u)=>u.orang==="manajer"&&u.aksi==="mulai"&&new Date(u.t).toDateString()===s).length,"tugas hari ini"],[t.jumlah,"hasil dibuat"],[r,"menunggu izin Anda"],[t.bahan.foto,"foto asli"]].map(([u,d])=>{let f=Dt("div");return f.append(Dt("b",String(u)),Dt("span",d)),f})),Xh("#log",t.log.slice(-9).reverse().map((u)=>{let d=Dt("li"),f=Dt("div");return f.append(Dt("b",Ge[u.orang]?.nama||"Kantor"),` ${u.teks||""}`),d.append(Dt("time",Ar(u.t)),f),d}),"Belum ada kegiatan. Kirim tugas pertama lewat Telegram atau terminal.");let a=t.naskah,c=JSON.stringify(a);if(a&&$e("#naskah").dataset.kunci!==c)$e("#naskah").dataset.kunci=c,$e("#judulN").textContent=`Papan cerita: ${a.nama}${a.contoh?" (contoh)":""}`,$e("#naskah").replaceChildren(...a.bagian.map((u,d)=>{let f=Dt("li");if(f.append(Dt("span",`${d+1}. ${ps(u.jenis)}`,"redup"),Dt("b",u.teks||ps(u.jenis))),a.jenis==="video")f.append(Dt("span",`${String(u.durasi).replace(".",",")} detik`,"redup"));return f}));let l=JSON.stringify(t.hasil.slice(0,8));if($e("#hasil").dataset.kunci!==l)$e("#hasil").dataset.kunci=l,Xh("#hasil",t.hasil.slice(0,8).map(Fu),"Desain, video, dan rencana iklan akan muncul di sini.");let h=JSON.stringify([t.pos,s]);if($e("#pekan").dataset.kunci!==h){$e("#pekan").dataset.kunci=h;let u=t.pos.length&&t.pos[0].tanggal>Qg(6)?new Date(t.pos[0].tanggal+"T00:00"):new Date;$e("#pekan").replaceChildren(...Array.from({length:7},(d,f)=>{let _=new Date(u);_.setDate(_.getDate()+f);let x=Bu(_),p=Dt("li"),m=t.pos.filter((v)=>v.tanggal===x);p.append(Dt("span",_.toLocaleDateString("id-ID",{weekday:"short"}),"redup"),Dt("b",String(_.getDate())));for(let v of m){let y=Dt("p",v.judul);y.append(Dt("span",`${v.jam||""} ${Du[v.status]||v.status}`,v.status==="tunggu"?"tunggu":"redup")),p.append(y)}return p}))}Qs(),ku(),Rn=!0}var Bu=(t)=>`${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,"0")}-${String(t.getDate()).padStart(2,"0")}`,Qg=(t)=>{let e=new Date;return e.setDate(e.getDate()+t),Bu(e)};async function Ou(){try{Kg(await(await fetch("/api/keadaan")).json())}catch(t){console.error(t),$e("#ringkas").textContent="Kantor terputus. Jalankan mulai.sh lagi."}setTimeout(Ou,document.hidden?1e4:Wa?.proses.length?800:2000)}Ou();
