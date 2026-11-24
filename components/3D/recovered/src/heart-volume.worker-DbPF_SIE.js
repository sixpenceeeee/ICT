(function() {
  "use strict";
  const Z="srgb",Fe="srgb-linear",Ce="linear",te="srgb";
  class ee {
    addEventListener(t,e) {
      this._listeners===void 0&&(this._listeners= {});
      const i=this._listeners;
      i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)
    }
    hasEventListener(t,e) {
      const i=this._listeners;
      return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1
    }
    removeEventListener(t,e) {
      const i=this._listeners;
      if(i===void 0)return;
      const s=i[t];
      if(s!==void 0) {
        const n=s.indexOf(e);
        n!==-1&&s.splice(n,1)
      }
    }
    dispatchEvent(t) {
      const e=this._listeners;
      if(e===void 0)return;
      const i=e[t.type];
      if(i!==void 0) {
        t.target=this;
        const s=i.slice(0);
        for(let n=0,a=s.length;
        n<a;
        n++)s[n].call(this,t);
        t.target=null
      }
    }
  }
  const W=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];
  function Ot() {
    const c=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;
    return(W[c&255]+W[c>>8&255]+W[c>>16&255]+W[c>>24&255]+"-"+W[t&255]+W[t>>8&255]+"-"+W[t>>16&15|64]+W[t>>24&255]+"-"+W[e&63|128]+W[e>>8&255]+"-"+W[e>>16&255]+W[e>>24&255]+W[i&255]+W[i>>8&255]+W[i>>16&255]+W[i>>24&255]).toLowerCase()
  }
  function F(c,t,e) {
    return Math.max(t,Math.min(e,c))
  }
  function ri(c,t) {
    return(c%t+t)%t
  }
  function ie(c,t,e) {
    return(1-e)*c+e*t
  }
  function Et(c,t) {
    switch(t.constructor) {
      case Float32Array:return c;
      case Uint32Array:return c/4294967295;
      case Uint16Array:return c/65535;
      case Uint8Array:return c/255;
      case Int32Array:return Math.max(c/2147483647,-1);
      case Int16Array:return Math.max(c/32767,-1);
      case Int8Array:return Math.max(c/127,-1);
      default:throw new Error("Invalid component type.")
    }
  }
  function V(c,t) {
    switch(t.constructor) {
      case Float32Array:return c;
      case Uint32Array:return Math.round(c*4294967295);
      case Uint16Array:return Math.round(c*65535);
      case Uint8Array:return Math.round(c*255);
      case Int32Array:return Math.round(c*2147483647);
      case Int16Array:return Math.round(c*32767);
      case Int8Array:return Math.round(c*127);
      default:throw new Error("Invalid component type.")
    }
  }
  class K {
    constructor(t=0,e=0) {
      K.prototype.isVector2=!0,this.x=t,this.y=e
    }
    get width() {
      return this.x
    }
    set width(t) {
      this.x=t
    }
    get height() {
      return this.y
    }
    set height(t) {
      this.y=t
    }
    set(t,e) {
      return this.x=t,this.y=e,this
    }
    setScalar(t) {
      return this.x=t,this.y=t,this
    }
    setX(t) {
      return this.x=t,this
    }
    setY(t) {
      return this.y=t,this
    }
    setComponent(t,e) {
      switch(t) {
        case 0:this.x=e;
        break;
        case 1:this.y=e;
        break;
        default:throw new Error("index is out of range: "+t)
      }
      return this
    }
    getComponent(t) {
      switch(t) {
        case 0:return this.x;
        case 1:return this.y;
        default:throw new Error("index is out of range: "+t)
      }
    }
    clone() {
      return new this.constructor(this.x,this.y)
    }
    copy(t) {
      return this.x=t.x,this.y=t.y,this
    }
    add(t) {
      return this.x+=t.x,this.y+=t.y,this
    }
    addScalar(t) {
      return this.x+=t,this.y+=t,this
    }
    addVectors(t,e) {
      return this.x=t.x+e.x,this.y=t.y+e.y,this
    }
    addScaledVector(t,e) {
      return this.x+=t.x*e,this.y+=t.y*e,this
    }
    sub(t) {
      return this.x-=t.x,this.y-=t.y,this
    }
    subScalar(t) {
      return this.x-=t,this.y-=t,this
    }
    subVectors(t,e) {
      return this.x=t.x-e.x,this.y=t.y-e.y,this
    }
    multiply(t) {
      return this.x*=t.x,this.y*=t.y,this
    }
    multiplyScalar(t) {
      return this.x*=t,this.y*=t,this
    }
    divide(t) {
      return this.x/=t.x,this.y/=t.y,this
    }
    divideScalar(t) {
      return this.multiplyScalar(1/t)
    }
    applyMatrix3(t) {
      const e=this.x,i=this.y,s=t.elements;
      return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this
    }
    min(t) {
      return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this
    }
    max(t) {
      return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this
    }
    clamp(t,e) {
      return this.x=F(this.x,t.x,e.x),this.y=F(this.y,t.y,e.y),this
    }
    clampScalar(t,e) {
      return this.x=F(this.x,t,e),this.y=F(this.y,t,e),this
    }
    clampLength(t,e) {
      const i=this.length();
      return this.divideScalar(i||1).multiplyScalar(F(i,t,e))
    }
    floor() {
      return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this
    }
    ceil() {
      return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this
    }
    round() {
      return this.x=Math.round(this.x),this.y=Math.round(this.y),this
    }
    roundToZero() {
      return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this
    }
    negate() {
      return this.x=-this.x,this.y=-this.y,this
    }
    dot(t) {
      return this.x*t.x+this.y*t.y
    }
    cross(t) {
      return this.x*t.y-this.y*t.x
    }
    lengthSq() {
      return this.x*this.x+this.y*this.y
    }
    length() {
      return Math.sqrt(this.x*this.x+this.y*this.y)
    }
    manhattanLength() {
      return Math.abs(this.x)+Math.abs(this.y)
    }
    normalize() {
      return this.divideScalar(this.length()||1)
    }
    angle() {
      return Math.atan2(-this.y,-this.x)+Math.PI
    }
    angleTo(t) {
      const e=Math.sqrt(this.lengthSq()*t.lengthSq());
      if(e===0)return Math.PI/2;
      const i=this.dot(t)/e;
      return Math.acos(F(i,-1,1))
    }
    distanceTo(t) {
      return Math.sqrt(this.distanceToSquared(t))
    }
    distanceToSquared(t) {
      const e=this.x-t.x,i=this.y-t.y;
      return e*e+i*i
    }
    manhattanDistanceTo(t) {
      return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)
    }
    setLength(t) {
      return this.normalize().multiplyScalar(t)
    }
    lerp(t,e) {
      return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this
    }
    lerpVectors(t,e,i) {
      return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this
    }
    equals(t) {
      return t.x===this.x&&t.y===this.y
    }
    fromArray(t,e=0) {
      return this.x=t[e],this.y=t[e+1],this
    }
    toArray(t=[],e=0) {
      return t[e]=this.x,t[e+1]=this.y,t
    }
    fromBufferAttribute(t,e) {
      return this.x=t.getX(e),this.y=t.getY(e),this
    }
    rotateAround(t,e) {
      const i=Math.cos(e),s=Math.sin(e),n=this.x-t.x,a=this.y-t.y;
      return this.x=n*i-a*s+t.x,this.y=n*s+a*i+t.y,this
    }
    random() {
      return this.x=Math.random(),this.y=Math.random(),this
    }
    *[Symbol.iterator]() {
      yield this.x,yield this.y
    }
  }
  class Tt {
    constructor(t=0,e=0,i=0,s=1) {
      this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s
    }
    static slerpFlat(t,e,i,s,n,a,r) {
      let o=i[s+0],h=i[s+1],u=i[s+2],d=i[s+3];
      const x=n[a+0],l=n[a+1],m=n[a+2],p=n[a+3];
      if(r===0) {
        t[e+0]=o,t[e+1]=h,t[e+2]=u,t[e+3]=d;
        return
      }
      if(r===1) {
        t[e+0]=x,t[e+1]=l,t[e+2]=m,t[e+3]=p;
        return
      }
      if(d!==p||o!==x||h!==l||u!==m) {
        let y=1-r;
        const g=o*x+h*l+u*m+d*p,_=g>=0?1:-1,A=1-g*g;
        if(A>Number.EPSILON) {
          const M=Math.sqrt(A),S=Math.atan2(M,g*_);
          y=Math.sin(y*S)/M,r=Math.sin(r*S)/M
        }
        const C=r*_;
        if(o=o*y+x*C,h=h*y+l*C,u=u*y+m*C,d=d*y+p*C,y===1-r) {
          const M=1/Math.sqrt(o*o+h*h+u*u+d*d);
          o*=M,h*=M,u*=M,d*=M
        }
      }
      t[e]=o,t[e+1]=h,t[e+2]=u,t[e+3]=d
    }
    static multiplyQuaternionsFlat(t,e,i,s,n,a) {
      const r=i[s],o=i[s+1],h=i[s+2],u=i[s+3],d=n[a],x=n[a+1],l=n[a+2],m=n[a+3];
      return t[e]=r*m+u*d+o*l-h*x,t[e+1]=o*m+u*x+h*d-r*l,t[e+2]=h*m+u*l+r*x-o*d,t[e+3]=u*m-r*d-o*x-h*l,t
    }
    get x() {
      return this._x
    }
    set x(t) {
      this._x=t,this._onChangeCallback()
    }
    get y() {
      return this._y
    }
    set y(t) {
      this._y=t,this._onChangeCallback()
    }
    get z() {
      return this._z
    }
    set z(t) {
      this._z=t,this._onChangeCallback()
    }
    get w() {
      return this._w
    }
    set w(t) {
      this._w=t,this._onChangeCallback()
    }
    set(t,e,i,s) {
      return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this
    }
    clone() {
      return new this.constructor(this._x,this._y,this._z,this._w)
    }
    copy(t) {
      return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this
    }
    setFromEuler(t,e=!0) {
      const i=t._x,s=t._y,n=t._z,a=t._order,r=Math.cos,o=Math.sin,h=r(i/2),u=r(s/2),d=r(n/2),x=o(i/2),l=o(s/2),m=o(n/2);
      switch(a) {
        case"XYZ":this._x=x*u*d+h*l*m,this._y=h*l*d-x*u*m,this._z=h*u*m+x*l*d,this._w=h*u*d-x*l*m;
        break;
        case"YXZ":this._x=x*u*d+h*l*m,this._y=h*l*d-x*u*m,this._z=h*u*m-x*l*d,this._w=h*u*d+x*l*m;
        break;
        case"ZXY":this._x=x*u*d-h*l*m,this._y=h*l*d+x*u*m,this._z=h*u*m+x*l*d,this._w=h*u*d-x*l*m;
        break;
        case"ZYX":this._x=x*u*d-h*l*m,this._y=h*l*d+x*u*m,this._z=h*u*m-x*l*d,this._w=h*u*d+x*l*m;
        break;
        case"YZX":this._x=x*u*d+h*l*m,this._y=h*l*d+x*u*m,this._z=h*u*m-x*l*d,this._w=h*u*d-x*l*m;
        break;
        case"XZY":this._x=x*u*d-h*l*m,this._y=h*l*d-x*u*m,this._z=h*u*m+x*l*d,this._w=h*u*d+x*l*m;
        break;
        default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)
      }
      return e===!0&&this._onChangeCallback(),this
    }
    setFromAxisAngle(t,e) {
      const i=e/2,s=Math.sin(i);
      return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this
    }
    setFromRotationMatrix(t) {
      const e=t.elements,i=e[0],s=e[4],n=e[8],a=e[1],r=e[5],o=e[9],h=e[2],u=e[6],d=e[10],x=i+r+d;
      if(x>0) {
        const l=.5/Math.sqrt(x+1);
        this._w=.25/l,this._x=(u-o)*l,this._y=(n-h)*l,this._z=(a-s)*l
      }
      else if(i>r&&i>d) {
        const l=2*Math.sqrt(1+i-r-d);
        this._w=(u-o)/l,this._x=.25*l,this._y=(s+a)/l,this._z=(n+h)/l
      }
      else if(r>d) {
        const l=2*Math.sqrt(1+r-i-d);
        this._w=(n-h)/l,this._x=(s+a)/l,this._y=.25*l,this._z=(o+u)/l
      }
      else {
        const l=2*Math.sqrt(1+d-i-r);
        this._w=(a-s)/l,this._x=(n+h)/l,this._y=(o+u)/l,this._z=.25*l
      }
      return this._onChangeCallback(),this
    }
    setFromUnitVectors(t,e) {
      let i=t.dot(e)+1;
      return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()
    }
    angleTo(t) {
      return 2*Math.acos(Math.abs(F(this.dot(t),-1,1)))
    }
    rotateTowards(t,e) {
      const i=this.angleTo(t);
      if(i===0)return this;
      const s=Math.min(1,e/i);
      return this.slerp(t,s),this
    }
    identity() {
      return this.set(0,0,0,1)
    }
    invert() {
      return this.conjugate()
    }
    conjugate() {
      return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this
    }
    dot(t) {
      return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w
    }
    lengthSq() {
      return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w
    }
    length() {
      return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)
    }
    normalize() {
      let t=this.length();
      return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this
    }
    multiply(t) {
      return this.multiplyQuaternions(this,t)
    }
    premultiply(t) {
      return this.multiplyQuaternions(t,this)
    }
    multiplyQuaternions(t,e) {
      const i=t._x,s=t._y,n=t._z,a=t._w,r=e._x,o=e._y,h=e._z,u=e._w;
      return this._x=i*u+a*r+s*h-n*o,this._y=s*u+a*o+n*r-i*h,this._z=n*u+a*h+i*o-s*r,this._w=a*u-i*r-s*o-n*h,this._onChangeCallback(),this
    }
    slerp(t,e) {
      if(e===0)return this;
      if(e===1)return this.copy(t);
      const i=this._x,s=this._y,n=this._z,a=this._w;
      let r=a*t._w+i*t._x+s*t._y+n*t._z;
      if(r<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,r=-r):this.copy(t),r>=1)return this._w=a,this._x=i,this._y=s,this._z=n,this;
      const o=1-r*r;
      if(o<=Number.EPSILON) {
        const l=1-e;
        return this._w=l*a+e*this._w,this._x=l*i+e*this._x,this._y=l*s+e*this._y,this._z=l*n+e*this._z,this.normalize(),this
      }
      const h=Math.sqrt(o),u=Math.atan2(h,r),d=Math.sin((1-e)*u)/h,x=Math.sin(e*u)/h;
      return this._w=a*d+this._w*x,this._x=i*d+this._x*x,this._y=s*d+this._y*x,this._z=n*d+this._z*x,this._onChangeCallback(),this
    }
    slerpQuaternions(t,e,i) {
      return this.copy(t).slerp(e,i)
    }
    random() {
      const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),n=Math.sqrt(i);
      return this.set(s*Math.sin(t),s*Math.cos(t),n*Math.sin(e),n*Math.cos(e))
    }
    equals(t) {
      return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w
    }
    fromArray(t,e=0) {
      return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this
    }
    toArray(t=[],e=0) {
      return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t
    }
    fromBufferAttribute(t,e) {
      return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this
    }
    toJSON() {
      return this.toArray()
    }
    _onChange(t) {
      return this._onChangeCallback=t,this
    }
    _onChangeCallback() {}
    *[Symbol.iterator]() {
      yield this._x,yield this._y,yield this._z,yield this._w
    }
  }
  class f {
    constructor(t=0,e=0,i=0) {
      f.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i
    }
    set(t,e,i) {
      return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this
    }
    setScalar(t) {
      return this.x=t,this.y=t,this.z=t,this
    }
    setX(t) {
      return this.x=t,this
    }
    setY(t) {
      return this.y=t,this
    }
    setZ(t) {
      return this.z=t,this
    }
    setComponent(t,e) {
      switch(t) {
        case 0:this.x=e;
        break;
        case 1:this.y=e;
        break;
        case 2:this.z=e;
        break;
        default:throw new Error("index is out of range: "+t)
      }
      return this
    }
    getComponent(t) {
      switch(t) {
        case 0:return this.x;
        case 1:return this.y;
        case 2:return this.z;
        default:throw new Error("index is out of range: "+t)
      }
    }
    clone() {
      return new this.constructor(this.x,this.y,this.z)
    }
    copy(t) {
      return this.x=t.x,this.y=t.y,this.z=t.z,this
    }
    add(t) {
      return this.x+=t.x,this.y+=t.y,this.z+=t.z,this
    }
    addScalar(t) {
      return this.x+=t,this.y+=t,this.z+=t,this
    }
    addVectors(t,e) {
      return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this
    }
    addScaledVector(t,e) {
      return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this
    }
    sub(t) {
      return this.x-=t.x,this.y-=t.y,this.z-=t.z,this
    }
    subScalar(t) {
      return this.x-=t,this.y-=t,this.z-=t,this
    }
    subVectors(t,e) {
      return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this
    }
    multiply(t) {
      return this.x*=t.x,this.y*=t.y,this.z*=t.z,this
    }
    multiplyScalar(t) {
      return this.x*=t,this.y*=t,this.z*=t,this
    }
    multiplyVectors(t,e) {
      return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this
    }
    applyEuler(t) {
      return this.applyQuaternion(Be.setFromEuler(t))
    }
    applyAxisAngle(t,e) {
      return this.applyQuaternion(Be.setFromAxisAngle(t,e))
    }
    applyMatrix3(t) {
      const e=this.x,i=this.y,s=this.z,n=t.elements;
      return this.x=n[0]*e+n[3]*i+n[6]*s,this.y=n[1]*e+n[4]*i+n[7]*s,this.z=n[2]*e+n[5]*i+n[8]*s,this
    }
    applyNormalMatrix(t) {
      return this.applyMatrix3(t).normalize()
    }
    applyMatrix4(t) {
      const e=this.x,i=this.y,s=this.z,n=t.elements,a=1/(n[3]*e+n[7]*i+n[11]*s+n[15]);
      return this.x=(n[0]*e+n[4]*i+n[8]*s+n[12])*a,this.y=(n[1]*e+n[5]*i+n[9]*s+n[13])*a,this.z=(n[2]*e+n[6]*i+n[10]*s+n[14])*a,this
    }
    applyQuaternion(t) {
      const e=this.x,i=this.y,s=this.z,n=t.x,a=t.y,r=t.z,o=t.w,h=2*(a*s-r*i),u=2*(r*e-n*s),d=2*(n*i-a*e);
      return this.x=e+o*h+a*d-r*u,this.y=i+o*u+r*h-n*d,this.z=s+o*d+n*u-a*h,this
    }
    project(t) {
      return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)
    }
    unproject(t) {
      return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)
    }
    transformDirection(t) {
      const e=this.x,i=this.y,s=this.z,n=t.elements;
      return this.x=n[0]*e+n[4]*i+n[8]*s,this.y=n[1]*e+n[5]*i+n[9]*s,this.z=n[2]*e+n[6]*i+n[10]*s,this.normalize()
    }
    divide(t) {
      return this.x/=t.x,this.y/=t.y,this.z/=t.z,this
    }
    divideScalar(t) {
      return this.multiplyScalar(1/t)
    }
    min(t) {
      return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this
    }
    max(t) {
      return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this
    }
    clamp(t,e) {
      return this.x=F(this.x,t.x,e.x),this.y=F(this.y,t.y,e.y),this.z=F(this.z,t.z,e.z),this
    }
    clampScalar(t,e) {
      return this.x=F(this.x,t,e),this.y=F(this.y,t,e),this.z=F(this.z,t,e),this
    }
    clampLength(t,e) {
      const i=this.length();
      return this.divideScalar(i||1).multiplyScalar(F(i,t,e))
    }
    floor() {
      return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this
    }
    ceil() {
      return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this
    }
    round() {
      return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this
    }
    roundToZero() {
      return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this
    }
    negate() {
      return this.x=-this.x,this.y=-this.y,this.z=-this.z,this
    }
    dot(t) {
      return this.x*t.x+this.y*t.y+this.z*t.z
    }
    lengthSq() {
      return this.x*this.x+this.y*this.y+this.z*this.z
    }
    length() {
      return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)
    }
    manhattanLength() {
      return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)
    }
    normalize() {
      return this.divideScalar(this.length()||1)
    }
    setLength(t) {
      return this.normalize().multiplyScalar(t)
    }
    lerp(t,e) {
      return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this
    }
    lerpVectors(t,e,i) {
      return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this
    }
    cross(t) {
      return this.crossVectors(this,t)
    }
    crossVectors(t,e) {
      const i=t.x,s=t.y,n=t.z,a=e.x,r=e.y,o=e.z;
      return this.x=s*o-n*r,this.y=n*a-i*o,this.z=i*r-s*a,this
    }
    projectOnVector(t) {
      const e=t.lengthSq();
      if(e===0)return this.set(0,0,0);
      const i=t.dot(this)/e;
      return this.copy(t).multiplyScalar(i)
    }
    projectOnPlane(t) {
      return se.copy(this).projectOnVector(t),this.sub(se)
    }
    reflect(t) {
      return this.sub(se.copy(t).multiplyScalar(2*this.dot(t)))
    }
    angleTo(t) {
      const e=Math.sqrt(this.lengthSq()*t.lengthSq());
      if(e===0)return Math.PI/2;
      const i=this.dot(t)/e;
      return Math.acos(F(i,-1,1))
    }
    distanceTo(t) {
      return Math.sqrt(this.distanceToSquared(t))
    }
    distanceToSquared(t) {
      const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;
      return e*e+i*i+s*s
    }
    manhattanDistanceTo(t) {
      return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)
    }
    setFromSpherical(t) {
      return this.setFromSphericalCoords(t.radius,t.phi,t.theta)
    }
    setFromSphericalCoords(t,e,i) {
      const s=Math.sin(e)*t;
      return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this
    }
    setFromCylindrical(t) {
      return this.setFromCylindricalCoords(t.radius,t.theta,t.y)
    }
    setFromCylindricalCoords(t,e,i) {
      return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this
    }
    setFromMatrixPosition(t) {
      const e=t.elements;
      return this.x=e[12],this.y=e[13],this.z=e[14],this
    }
    setFromMatrixScale(t) {
      const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();
      return this.x=e,this.y=i,this.z=s,this
    }
    setFromMatrixColumn(t,e) {
      return this.fromArray(t.elements,e*4)
    }
    setFromMatrix3Column(t,e) {
      return this.fromArray(t.elements,e*3)
    }
    setFromEuler(t) {
      return this.x=t._x,this.y=t._y,this.z=t._z,this
    }
    setFromColor(t) {
      return this.x=t.r,this.y=t.g,this.z=t.b,this
    }
    equals(t) {
      return t.x===this.x&&t.y===this.y&&t.z===this.z
    }
    fromArray(t,e=0) {
      return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this
    }
    toArray(t=[],e=0) {
      return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t
    }
    fromBufferAttribute(t,e) {
      return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this
    }
    random() {
      return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this
    }
    randomDirection() {
      const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);
      return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this
    }
    *[Symbol.iterator]() {
      yield this.x,yield this.y,yield this.z
    }
  }
  const se=new f,Be=new Tt;
  class at {
    constructor(t,e,i,s,n,a,r,o,h) {
      at.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,n,a,r,o,h)
    }
    set(t,e,i,s,n,a,r,o,h) {
      const u=this.elements;
      return u[0]=t,u[1]=s,u[2]=r,u[3]=e,u[4]=n,u[5]=o,u[6]=i,u[7]=a,u[8]=h,this
    }
    identity() {
      return this.set(1,0,0,0,1,0,0,0,1),this
    }
    copy(t) {
      const e=this.elements,i=t.elements;
      return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this
    }
    extractBasis(t,e,i) {
      return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this
    }
    setFromMatrix4(t) {
      const e=t.elements;
      return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this
    }
    multiply(t) {
      return this.multiplyMatrices(this,t)
    }
    premultiply(t) {
      return this.multiplyMatrices(t,this)
    }
    multiplyMatrices(t,e) {
      const i=t.elements,s=e.elements,n=this.elements,a=i[0],r=i[3],o=i[6],h=i[1],u=i[4],d=i[7],x=i[2],l=i[5],m=i[8],p=s[0],y=s[3],g=s[6],_=s[1],A=s[4],C=s[7],M=s[2],S=s[5],w=s[8];
      return n[0]=a*p+r*_+o*M,n[3]=a*y+r*A+o*S,n[6]=a*g+r*C+o*w,n[1]=h*p+u*_+d*M,n[4]=h*y+u*A+d*S,n[7]=h*g+u*C+d*w,n[2]=x*p+l*_+m*M,n[5]=x*y+l*A+m*S,n[8]=x*g+l*C+m*w,this
    }
    multiplyScalar(t) {
      const e=this.elements;
      return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this
    }
    determinant() {
      const t=this.elements,e=t[0],i=t[1],s=t[2],n=t[3],a=t[4],r=t[5],o=t[6],h=t[7],u=t[8];
      return e*a*u-e*r*h-i*n*u+i*r*o+s*n*h-s*a*o
    }
    invert() {
      const t=this.elements,e=t[0],i=t[1],s=t[2],n=t[3],a=t[4],r=t[5],o=t[6],h=t[7],u=t[8],d=u*a-r*h,x=r*o-u*n,l=h*n-a*o,m=e*d+i*x+s*l;
      if(m===0)return this.set(0,0,0,0,0,0,0,0,0);
      const p=1/m;
      return t[0]=d*p,t[1]=(s*h-u*i)*p,t[2]=(r*i-s*a)*p,t[3]=x*p,t[4]=(u*e-s*o)*p,t[5]=(s*n-r*e)*p,t[6]=l*p,t[7]=(i*o-h*e)*p,t[8]=(a*e-i*n)*p,this
    }
    transpose() {
      let t;
      const e=this.elements;
      return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this
    }
    getNormalMatrix(t) {
      return this.setFromMatrix4(t).invert().transpose()
    }
    transposeIntoArray(t) {
      const e=this.elements;
      return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this
    }
    setUvTransform(t,e,i,s,n,a,r) {
      const o=Math.cos(n),h=Math.sin(n);
      return this.set(i*o,i*h,-i*(o*a+h*r)+a+t,-s*h,s*o,-s*(-h*a+o*r)+r+e,0,0,1),this
    }
    scale(t,e) {
      return this.premultiply(ne.makeScale(t,e)),this
    }
    rotate(t) {
      return this.premultiply(ne.makeRotation(-t)),this
    }
    translate(t,e) {
      return this.premultiply(ne.makeTranslation(t,e)),this
    }
    makeTranslation(t,e) {
      return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this
    }
    makeRotation(t) {
      const e=Math.cos(t),i=Math.sin(t);
      return this.set(e,-i,0,i,e,0,0,0,1),this
    }
    makeScale(t,e) {
      return this.set(t,0,0,0,e,0,0,0,1),this
    }
    equals(t) {
      const e=this.elements,i=t.elements;
      for(let s=0;
      s<9;
      s++)if(e[s]!==i[s])return!1;
      return!0
    }
    fromArray(t,e=0) {
      for(let i=0;
      i<9;
      i++)this.elements[i]=t[i+e];
      return this
    }
    toArray(t=[],e=0) {
      const i=this.elements;
      return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t
    }
    clone() {
      return new this.constructor().fromArray(this.elements)
    }
  }
  const ne=new at;
  function ai(c) {
    for(let t=c.length-1;
    t>=0;
    --t)if(c[t]>=65535)return!0;
    return!1
  }
  function Ee(c) {
    return document.createElementNS("http://www.w3.org/1999/xhtml",c)
  }
  const Te= {};
  function ke(c) {
    c in Te||(Te[c]=!0,console.warn(c))
  }
  const Re=new at().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),De=new at().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);
  function hi() {
    const c= {
      enabled:!0,workingColorSpace:Fe,spaces: {},convert:function(s,n,a) {
        return this.enabled===!1||n===a||!n||!a||(this.spaces[n].transfer===te&&(s.r=st(s.r),s.g=st(s.g),s.b=st(s.b)),this.spaces[n].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[n].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===te&&(s.r=gt(s.r),s.g=gt(s.g),s.b=gt(s.b))),s
      },workingToColorSpace:function(s,n) {
        return this.convert(s,this.workingColorSpace,n)
      },colorSpaceToWorking:function(s,n) {
        return this.convert(s,n,this.workingColorSpace)
      },getPrimaries:function(s) {
        return this.spaces[s].primaries
      },getTransfer:function(s) {
        return s===""?Ce:this.spaces[s].transfer
      },getToneMappingMode:function(s) {
        return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"
      },getLuminanceCoefficients:function(s,n=this.workingColorSpace) {
        return s.fromArray(this.spaces[n].luminanceCoefficients)
      },define:function(s) {
        Object.assign(this.spaces,s)
      },_getMatrix:function(s,n,a) {
        return s.copy(this.spaces[n].toXYZ).multiply(this.spaces[a].fromXYZ)
      },_getDrawingBufferColorSpace:function(s) {
        return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace
      },_getUnpackColorSpace:function(s=this.workingColorSpace) {
        return this.spaces[s].workingColorSpaceConfig.unpackColorSpace
      },fromWorkingColorSpace:function(s,n) {
        return ke("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),c.workingToColorSpace(s,n)
      },toWorkingColorSpace:function(s,n) {
        return ke("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),c.colorSpaceToWorking(s,n)
      }
    },t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];
    return c.define( {
      [Fe]: {
        primaries:t,whitePoint:i,transfer:Ce,toXYZ:Re,fromXYZ:De,luminanceCoefficients:e,workingColorSpaceConfig: {
          unpackColorSpace:Z
        },outputColorSpaceConfig: {
          drawingBufferColorSpace:Z
        }
      },[Z]: {
        primaries:t,whitePoint:i,transfer:te,toXYZ:Re,fromXYZ:De,luminanceCoefficients:e,outputColorSpaceConfig: {
          drawingBufferColorSpace:Z
        }
      }
    }),c
  }
  const G=hi();
  function st(c) {
    return c<.04045?c*.0773993808:Math.pow(c*.9478672986+.0521327014,2.4)
  }
  function gt(c) {
    return c<.0031308?c*12.92:1.055*Math.pow(c,.41666)-.055
  }
  let bt;
  class oi {
    static getDataURL(t,e="image/png") {
      if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;
      let i;
      if(t instanceof HTMLCanvasElement)i=t;
      else {
        bt===void 0&&(bt=Ee("canvas")),bt.width=t.width,bt.height=t.height;
        const s=bt.getContext("2d");
        t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=bt
      }
      return i.toDataURL(e)
    }
    static sRGBToLinear(t) {
      if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap) {
        const e=Ee("canvas");
        e.width=t.width,e.height=t.height;
        const i=e.getContext("2d");
        i.drawImage(t,0,0,t.width,t.height);
        const s=i.getImageData(0,0,t.width,t.height),n=s.data;
        for(let a=0;
        a<n.length;
        a++)n[a]=st(n[a]/255)*255;
        return i.putImageData(s,0,0),e
      }
      else if(t.data) {
        const e=t.data.slice(0);
        for(let i=0;
        i<e.length;
        i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(st(e[i]/255)*255):e[i]=st(e[i]);
        return {
          data:e,width:t.width,height:t.height
        }
      }
      else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t
    }
  }
  let ui=0;
  class li {
    constructor(t=null) {
      this.isSource=!0,Object.defineProperty(this,"id", {
        value:ui++
      }),this.uuid=Ot(),this.data=t,this.dataReady=!0,this.version=0
    }
    getSize(t) {
      const e=this.data;
      return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t
    }
    set needsUpdate(t) {
      t===!0&&this.version++
    }
    toJSON(t) {
      const e=t===void 0||typeof t=="string";
      if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];
      const i= {
        uuid:this.uuid,url:""
      },s=this.data;
      if(s!==null) {
        let n;
        if(Array.isArray(s)) {
          n=[];
          for(let a=0,r=s.length;
          a<r;
          a++)s[a].isDataTexture?n.push(re(s[a].image)):n.push(re(s[a]))
        }
        else n=re(s);
        i.url=n
      }
      return e||(t.images[this.uuid]=i),i
    }
  }
  function re(c) {
    return typeof HTMLImageElement<"u"&&c instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&c instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&c instanceof ImageBitmap?oi.getDataURL(c):c.data? {
      data:Array.from(c.data),width:c.width,height:c.height,type:c.data.constructor.name
    }
    :(console.warn("THREE.Texture: Unable to serialize Texture."), {})
  }
  let ci=0;
  const ae=new f;
  class dt extends ee {
    constructor(t=dt.DEFAULT_IMAGE,e=dt.DEFAULT_MAPPING,i=1001,s=1001,n=1006,a=1008,r=1023,o=1009,h=dt.DEFAULT_ANISOTROPY,u="") {
      super(),this.isTexture=!0,Object.defineProperty(this,"id", {
        value:ci++
      }),this.uuid=Ot(),this.name="",this.source=new li(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=n,this.minFilter=a,this.anisotropy=h,this.format=r,this.internalFormat=null,this.type=o,this.offset=new K(0,0),this.repeat=new K(1,1),this.center=new K(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new at,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData= {},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0
    }
    get width() {
      return this.source.getSize(ae).x
    }
    get height() {
      return this.source.getSize(ae).y
    }
    get depth() {
      return this.source.getSize(ae).z
    }
    get image() {
      return this.source.data
    }
    set image(t=null) {
      this.source.data=t
    }
    updateMatrix() {
      this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)
    }
    addUpdateRange(t,e) {
      this.updateRanges.push( {
        start:t,count:e
      })
    }
    clearUpdateRanges() {
      this.updateRanges.length=0
    }
    clone() {
      return new this.constructor().copy(this)
    }
    copy(t) {
      return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this
    }
    setValues(t) {
      for(const e in t) {
        const i=t[e];
        if(i===void 0) {
          console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);
        continue
      }
      const s=this[e];
      if(s===void 0) {
        console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);
      continue
    }
    s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i
  }
}
toJSON(t) {
  const e=t===void 0||typeof t=="string";
  if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];
  const i= {
    metadata: {
      version:4.7,type:"Texture",generator:"Texture.toJSON"
    },uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment
  };
  return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i
}
dispose() {
  this.dispatchEvent( {
    type:"dispose"
  })
}
transformUv(t) {
  if(this.mapping!==300)return t;
  if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS) {
    case 1e3:t.x=t.x-Math.floor(t.x);
    break;
    case 1001:t.x=t.x<0?0:1;
    break;
    case 1002:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);
    break
  }
  if(t.y<0||t.y>1)switch(this.wrapT) {
    case 1e3:t.y=t.y-Math.floor(t.y);
    break;
    case 1001:t.y=t.y<0?0:1;
    break;
    case 1002:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);
    break
  }
  return this.flipY&&(t.y=1-t.y),t
}
set needsUpdate(t) {
  t===!0&&(this.version++,this.source.needsUpdate=!0)
}
set needsPMREMUpdate(t) {
  t===!0&&this.pmremVersion++
}
}
dt.DEFAULT_IMAGE=null,dt.DEFAULT_MAPPING=300,dt.DEFAULT_ANISOTROPY=1;
class kt {
  constructor(t=new f(1/0,1/0,1/0),e=new f(-1/0,-1/0,-1/0)) {
    this.isBox3=!0,this.min=t,this.max=e
  }
  set(t,e) {
    return this.min.copy(t),this.max.copy(e),this
  }
  setFromArray(t) {
    this.makeEmpty();
    for(let e=0,i=t.length;
    e<i;
    e+=3)this.expandByPoint(J.fromArray(t,e));
    return this
  }
  setFromBufferAttribute(t) {
    this.makeEmpty();
    for(let e=0,i=t.count;
    e<i;
    e++)this.expandByPoint(J.fromBufferAttribute(t,e));
    return this
  }
  setFromPoints(t) {
    this.makeEmpty();
    for(let e=0,i=t.length;
    e<i;
    e++)this.expandByPoint(t[e]);
    return this
  }
  setFromCenterAndSize(t,e) {
    const i=J.copy(e).multiplyScalar(.5);
    return this.min.copy(t).sub(i),this.max.copy(t).add(i),this
  }
  setFromObject(t,e=!1) {
    return this.makeEmpty(),this.expandByObject(t,e)
  }
  clone() {
    return new this.constructor().copy(this)
  }
  copy(t) {
    return this.min.copy(t.min),this.max.copy(t.max),this
  }
  makeEmpty() {
    return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this
  }
  isEmpty() {
    return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z
  }
  getCenter(t) {
    return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)
  }
  getSize(t) {
    return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)
  }
  expandByPoint(t) {
    return this.min.min(t),this.max.max(t),this
  }
  expandByVector(t) {
    return this.min.sub(t),this.max.add(t),this
  }
  expandByScalar(t) {
    return this.min.addScalar(-t),this.max.addScalar(t),this
  }
  expandByObject(t,e=!1) {
    t.updateWorldMatrix(!1,!1);
    const i=t.geometry;
    if(i!==void 0) {
      const n=i.getAttribute("position");
      if(e===!0&&n!==void 0&&t.isInstancedMesh!==!0)for(let a=0,r=n.count;
      a<r;
      a++)t.isMesh===!0?t.getVertexPosition(a,J):J.fromBufferAttribute(n,a),J.applyMatrix4(t.matrixWorld),this.expandByPoint(J);
      else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Pt.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Pt.copy(i.boundingBox)),Pt.applyMatrix4(t.matrixWorld),this.union(Pt)
    }
    const s=t.children;
    for(let n=0,a=s.length;
    n<a;
    n++)this.expandByObject(s[n],e);
    return this
  }
  containsPoint(t) {
    return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z
  }
  containsBox(t) {
    return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z
  }
  getParameter(t,e) {
    return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))
  }
  intersectsBox(t) {
    return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z
  }
  intersectsSphere(t) {
    return this.clampPoint(t.center,J),J.distanceToSquared(t.center)<=t.radius*t.radius
  }
  intersectsPlane(t) {
    let e,i;
    return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant
  }
  intersectsTriangle(t) {
    if(this.isEmpty())return!1;
    this.getCenter(Rt),Wt.subVectors(this.max,Rt),Mt.subVectors(t.a,Rt),_t.subVectors(t.b,Rt),wt.subVectors(t.c,Rt),ht.subVectors(_t,Mt),ot.subVectors(wt,_t),xt.subVectors(Mt,wt);
    let e=[0,-ht.z,ht.y,0,-ot.z,ot.y,0,-xt.z,xt.y,ht.z,0,-ht.x,ot.z,0,-ot.x,xt.z,0,-xt.x,-ht.y,ht.x,0,-ot.y,ot.x,0,-xt.y,xt.x,0];
    return!he(e,Mt,_t,wt,Wt)||(e=[1,0,0,0,1,0,0,0,1],!he(e,Mt,_t,wt,Wt))?!1:(qt.crossVectors(ht,ot),e=[qt.x,qt.y,qt.z],he(e,Mt,_t,wt,Wt))
  }
  clampPoint(t,e) {
    return e.copy(t).clamp(this.min,this.max)
  }
  distanceToPoint(t) {
    return this.clampPoint(t,J).distanceTo(t)
  }
  getBoundingSphere(t) {
    return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(J).length()*.5),t
  }
  intersect(t) {
    return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this
  }
  union(t) {
    return this.min.min(t.min),this.max.max(t.max),this
  }
  applyMatrix4(t) {
    return this.isEmpty()?this:(nt[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),nt[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),nt[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),nt[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),nt[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),nt[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),nt[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),nt[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(nt),this)
  }
  translate(t) {
    return this.min.add(t),this.max.add(t),this
  }
  equals(t) {
    return t.min.equals(this.min)&&t.max.equals(this.max)
  }
  toJSON() {
    return {
      min:this.min.toArray(),max:this.max.toArray()
    }
  }
  fromJSON(t) {
    return this.min.fromArray(t.min),this.max.fromArray(t.max),this
  }
}
const nt=[new f,new f,new f,new f,new f,new f,new f,new f],J=new f,Pt=new kt,Mt=new f,_t=new f,wt=new f,ht=new f,ot=new f,xt=new f,Rt=new f,Wt=new f,qt=new f,mt=new f;
function he(c,t,e,i,s) {
  for(let n=0,a=c.length-3;
  n<=a;
  n+=3) {
    mt.fromArray(c,n);
    const r=s.x*Math.abs(mt.x)+s.y*Math.abs(mt.y)+s.z*Math.abs(mt.z),o=t.dot(mt),h=e.dot(mt),u=i.dot(mt);
    if(Math.max(-Math.max(o,h,u),Math.min(o,h,u))>r)return!1
  }
  return!0
}
const di=new kt,Dt=new f,oe=new f;
class xi {
  constructor(t=new f,e=-1) {
    this.isSphere=!0,this.center=t,this.radius=e
  }
  set(t,e) {
    return this.center.copy(t),this.radius=e,this
  }
  setFromPoints(t,e) {
    const i=this.center;
    e!==void 0?i.copy(e):di.setFromPoints(t).getCenter(i);
    let s=0;
    for(let n=0,a=t.length;
    n<a;
    n++)s=Math.max(s,i.distanceToSquared(t[n]));
    return this.radius=Math.sqrt(s),this
  }
  copy(t) {
    return this.center.copy(t.center),this.radius=t.radius,this
  }
  isEmpty() {
    return this.radius<0
  }
  makeEmpty() {
    return this.center.set(0,0,0),this.radius=-1,this
  }
  containsPoint(t) {
    return t.distanceToSquared(this.center)<=this.radius*this.radius
  }
  distanceToPoint(t) {
    return t.distanceTo(this.center)-this.radius
  }
  intersectsSphere(t) {
    const e=this.radius+t.radius;
    return t.center.distanceToSquared(this.center)<=e*e
  }
  intersectsBox(t) {
    return t.intersectsSphere(this)
  }
  intersectsPlane(t) {
    return Math.abs(t.distanceToPoint(this.center))<=this.radius
  }
  clampPoint(t,e) {
    const i=this.center.distanceToSquared(t);
    return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e
  }
  getBoundingBox(t) {
    return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)
  }
  applyMatrix4(t) {
    return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this
  }
  translate(t) {
    return this.center.add(t),this
  }
  expandByPoint(t) {
    if(this.isEmpty())return this.center.copy(t),this.radius=0,this;
    Dt.subVectors(t,this.center);
    const e=Dt.lengthSq();
    if(e>this.radius*this.radius) {
      const i=Math.sqrt(e),s=(i-this.radius)*.5;
      this.center.addScaledVector(Dt,s/i),this.radius+=s
    }
    return this
  }
  union(t) {
    return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(oe.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Dt.copy(t.center).add(oe)),this.expandByPoint(Dt.copy(t.center).sub(oe))),this)
  }
  equals(t) {
    return t.center.equals(this.center)&&t.radius===this.radius
  }
  clone() {
    return new this.constructor().copy(this)
  }
  toJSON() {
    return {
      radius:this.radius,center:this.center.toArray()
    }
  }
  fromJSON(t) {
    return this.radius=t.radius,this.center.fromArray(t.center),this
  }
}
class $ {
  constructor(t,e,i,s,n,a,r,o,h,u,d,x,l,m,p,y) {
    $.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,n,a,r,o,h,u,d,x,l,m,p,y)
  }
  set(t,e,i,s,n,a,r,o,h,u,d,x,l,m,p,y) {
    const g=this.elements;
    return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=n,g[5]=a,g[9]=r,g[13]=o,g[2]=h,g[6]=u,g[10]=d,g[14]=x,g[3]=l,g[7]=m,g[11]=p,g[15]=y,this
  }
  identity() {
    return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this
  }
  clone() {
    return new $().fromArray(this.elements)
  }
  copy(t) {
    const e=this.elements,i=t.elements;
    return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this
  }
  copyPosition(t) {
    const e=this.elements,i=t.elements;
    return e[12]=i[12],e[13]=i[13],e[14]=i[14],this
  }
  setFromMatrix3(t) {
    const e=t.elements;
    return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this
  }
  extractBasis(t,e,i) {
    return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this
  }
  makeBasis(t,e,i) {
    return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this
  }
  extractRotation(t) {
    const e=this.elements,i=t.elements,s=1/At.setFromMatrixColumn(t,0).length(),n=1/At.setFromMatrixColumn(t,1).length(),a=1/At.setFromMatrixColumn(t,2).length();
    return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*n,e[5]=i[5]*n,e[6]=i[6]*n,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this
  }
  makeRotationFromEuler(t) {
    const e=this.elements,i=t.x,s=t.y,n=t.z,a=Math.cos(i),r=Math.sin(i),o=Math.cos(s),h=Math.sin(s),u=Math.cos(n),d=Math.sin(n);
    if(t.order==="XYZ") {
      const x=a*u,l=a*d,m=r*u,p=r*d;
      e[0]=o*u,e[4]=-o*d,e[8]=h,e[1]=l+m*h,e[5]=x-p*h,e[9]=-r*o,e[2]=p-x*h,e[6]=m+l*h,e[10]=a*o
    }
    else if(t.order==="YXZ") {
      const x=o*u,l=o*d,m=h*u,p=h*d;
      e[0]=x+p*r,e[4]=m*r-l,e[8]=a*h,e[1]=a*d,e[5]=a*u,e[9]=-r,e[2]=l*r-m,e[6]=p+x*r,e[10]=a*o
    }
    else if(t.order==="ZXY") {
      const x=o*u,l=o*d,m=h*u,p=h*d;
      e[0]=x-p*r,e[4]=-a*d,e[8]=m+l*r,e[1]=l+m*r,e[5]=a*u,e[9]=p-x*r,e[2]=-a*h,e[6]=r,e[10]=a*o
    }
    else if(t.order==="ZYX") {
      const x=a*u,l=a*d,m=r*u,p=r*d;
      e[0]=o*u,e[4]=m*h-l,e[8]=x*h+p,e[1]=o*d,e[5]=p*h+x,e[9]=l*h-m,e[2]=-h,e[6]=r*o,e[10]=a*o
    }
    else if(t.order==="YZX") {
      const x=a*o,l=a*h,m=r*o,p=r*h;
      e[0]=o*u,e[4]=p-x*d,e[8]=m*d+l,e[1]=d,e[5]=a*u,e[9]=-r*u,e[2]=-h*u,e[6]=l*d+m,e[10]=x-p*d
    }
    else if(t.order==="XZY") {
      const x=a*o,l=a*h,m=r*o,p=r*h;
      e[0]=o*u,e[4]=-d,e[8]=h*u,e[1]=x*d+p,e[5]=a*u,e[9]=l*d-m,e[2]=m*d-l,e[6]=r*u,e[10]=p*d+x
    }
    return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this
  }
  makeRotationFromQuaternion(t) {
    return this.compose(mi,t,pi)
  }
  lookAt(t,e,i) {
    const s=this.elements;
    return X.subVectors(t,e),X.lengthSq()===0&&(X.z=1),X.normalize(),ut.crossVectors(i,X),ut.lengthSq()===0&&(Math.abs(i.z)===1?X.x+=1e-4:X.z+=1e-4,X.normalize(),ut.crossVectors(i,X)),ut.normalize(),Vt.crossVectors(X,ut),s[0]=ut.x,s[4]=Vt.x,s[8]=X.x,s[1]=ut.y,s[5]=Vt.y,s[9]=X.y,s[2]=ut.z,s[6]=Vt.z,s[10]=X.z,this
  }
  multiply(t) {
    return this.multiplyMatrices(this,t)
  }
  premultiply(t) {
    return this.multiplyMatrices(t,this)
  }
  multiplyMatrices(t,e) {
    const i=t.elements,s=e.elements,n=this.elements,a=i[0],r=i[4],o=i[8],h=i[12],u=i[1],d=i[5],x=i[9],l=i[13],m=i[2],p=i[6],y=i[10],g=i[14],_=i[3],A=i[7],C=i[11],M=i[15],S=s[0],w=s[4],b=s[8],R=s[12],T=s[1],z=s[5],I=s[9],B=s[13],k=s[2],P=s[6],it=s[10],E=s[14],N=s[3],U=s[7],O=s[11],Q=s[15];
    return n[0]=a*S+r*T+o*k+h*N,n[4]=a*w+r*z+o*P+h*U,n[8]=a*b+r*I+o*it+h*O,n[12]=a*R+r*B+o*E+h*Q,n[1]=u*S+d*T+x*k+l*N,n[5]=u*w+d*z+x*P+l*U,n[9]=u*b+d*I+x*it+l*O,n[13]=u*R+d*B+x*E+l*Q,n[2]=m*S+p*T+y*k+g*N,n[6]=m*w+p*z+y*P+g*U,n[10]=m*b+p*I+y*it+g*O,n[14]=m*R+p*B+y*E+g*Q,n[3]=_*S+A*T+C*k+M*N,n[7]=_*w+A*z+C*P+M*U,n[11]=_*b+A*I+C*it+M*O,n[15]=_*R+A*B+C*E+M*Q,this
  }
  multiplyScalar(t) {
    const e=this.elements;
    return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this
  }
  determinant() {
    const t=this.elements,e=t[0],i=t[4],s=t[8],n=t[12],a=t[1],r=t[5],o=t[9],h=t[13],u=t[2],d=t[6],x=t[10],l=t[14],m=t[3],p=t[7],y=t[11],g=t[15];
    return m*(+n*o*d-s*h*d-n*r*x+i*h*x+s*r*l-i*o*l)+p*(+e*o*l-e*h*x+n*a*x-s*a*l+s*h*u-n*o*u)+y*(+e*h*d-e*r*l-n*a*d+i*a*l+n*r*u-i*h*u)+g*(-s*r*u-e*o*d+e*r*x+s*a*d-i*a*x+i*o*u)
  }
  transpose() {
    const t=this.elements;
    let e;
    return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this
  }
  setPosition(t,e,i) {
    const s=this.elements;
    return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this
  }
  invert() {
    const t=this.elements,e=t[0],i=t[1],s=t[2],n=t[3],a=t[4],r=t[5],o=t[6],h=t[7],u=t[8],d=t[9],x=t[10],l=t[11],m=t[12],p=t[13],y=t[14],g=t[15],_=d*y*h-p*x*h+p*o*l-r*y*l-d*o*g+r*x*g,A=m*x*h-u*y*h-m*o*l+a*y*l+u*o*g-a*x*g,C=u*p*h-m*d*h+m*r*l-a*p*l-u*r*g+a*d*g,M=m*d*o-u*p*o-m*r*x+a*p*x+u*r*y-a*d*y,S=e*_+i*A+s*C+n*M;
    if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);
    const w=1/S;
    return t[0]=_*w,t[1]=(p*x*n-d*y*n-p*s*l+i*y*l+d*s*g-i*x*g)*w,t[2]=(r*y*n-p*o*n+p*s*h-i*y*h-r*s*g+i*o*g)*w,t[3]=(d*o*n-r*x*n-d*s*h+i*x*h+r*s*l-i*o*l)*w,t[4]=A*w,t[5]=(u*y*n-m*x*n+m*s*l-e*y*l-u*s*g+e*x*g)*w,t[6]=(m*o*n-a*y*n-m*s*h+e*y*h+a*s*g-e*o*g)*w,t[7]=(a*x*n-u*o*n+u*s*h-e*x*h-a*s*l+e*o*l)*w,t[8]=C*w,t[9]=(m*d*n-u*p*n-m*i*l+e*p*l+u*i*g-e*d*g)*w,t[10]=(a*p*n-m*r*n+m*i*h-e*p*h-a*i*g+e*r*g)*w,t[11]=(u*r*n-a*d*n-u*i*h+e*d*h+a*i*l-e*r*l)*w,t[12]=M*w,t[13]=(u*p*s-m*d*s+m*i*x-e*p*x-u*i*y+e*d*y)*w,t[14]=(m*r*s-a*p*s-m*i*o+e*p*o+a*i*y-e*r*y)*w,t[15]=(a*d*s-u*r*s+u*i*o-e*d*o-a*i*x+e*r*x)*w,this
  }
  scale(t) {
    const e=this.elements,i=t.x,s=t.y,n=t.z;
    return e[0]*=i,e[4]*=s,e[8]*=n,e[1]*=i,e[5]*=s,e[9]*=n,e[2]*=i,e[6]*=s,e[10]*=n,e[3]*=i,e[7]*=s,e[11]*=n,this
  }
  getMaxScaleOnAxis() {
    const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];
    return Math.sqrt(Math.max(e,i,s))
  }
  makeTranslation(t,e,i) {
    return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this
  }
  makeRotationX(t) {
    const e=Math.cos(t),i=Math.sin(t);
    return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this
  }
  makeRotationY(t) {
    const e=Math.cos(t),i=Math.sin(t);
    return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this
  }
  makeRotationZ(t) {
    const e=Math.cos(t),i=Math.sin(t);
    return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this
  }
  makeRotationAxis(t,e) {
    const i=Math.cos(e),s=Math.sin(e),n=1-i,a=t.x,r=t.y,o=t.z,h=n*a,u=n*r;
    return this.set(h*a+i,h*r-s*o,h*o+s*r,0,h*r+s*o,u*r+i,u*o-s*a,0,h*o-s*r,u*o+s*a,n*o*o+i,0,0,0,0,1),this
  }
  makeScale(t,e,i) {
    return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this
  }
  makeShear(t,e,i,s,n,a) {
    return this.set(1,i,n,0,t,1,a,0,e,s,1,0,0,0,0,1),this
  }
  compose(t,e,i) {
    const s=this.elements,n=e._x,a=e._y,r=e._z,o=e._w,h=n+n,u=a+a,d=r+r,x=n*h,l=n*u,m=n*d,p=a*u,y=a*d,g=r*d,_=o*h,A=o*u,C=o*d,M=i.x,S=i.y,w=i.z;
    return s[0]=(1-(p+g))*M,s[1]=(l+C)*M,s[2]=(m-A)*M,s[3]=0,s[4]=(l-C)*S,s[5]=(1-(x+g))*S,s[6]=(y+_)*S,s[7]=0,s[8]=(m+A)*w,s[9]=(y-_)*w,s[10]=(1-(x+p))*w,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this
  }
  decompose(t,e,i) {
    const s=this.elements;
    let n=At.set(s[0],s[1],s[2]).length();
    const a=At.set(s[4],s[5],s[6]).length(),r=At.set(s[8],s[9],s[10]).length();
    this.determinant()<0&&(n=-n),t.x=s[12],t.y=s[13],t.z=s[14],j.copy(this);
    const h=1/n,u=1/a,d=1/r;
    return j.elements[0]*=h,j.elements[1]*=h,j.elements[2]*=h,j.elements[4]*=u,j.elements[5]*=u,j.elements[6]*=u,j.elements[8]*=d,j.elements[9]*=d,j.elements[10]*=d,e.setFromRotationMatrix(j),i.x=n,i.y=a,i.z=r,this
  }
  makePerspective(t,e,i,s,n,a,r=2e3,o=!1) {
    const h=this.elements,u=2*n/(e-t),d=2*n/(i-s),x=(e+t)/(e-t),l=(i+s)/(i-s);
    let m,p;
    if(o)m=n/(a-n),p=a*n/(a-n);
    else if(r===2e3)m=-(a+n)/(a-n),p=-2*a*n/(a-n);
    else if(r===2001)m=-a/(a-n),p=-a*n/(a-n);
    else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+r);
    return h[0]=u,h[4]=0,h[8]=x,h[12]=0,h[1]=0,h[5]=d,h[9]=l,h[13]=0,h[2]=0,h[6]=0,h[10]=m,h[14]=p,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this
  }
  makeOrthographic(t,e,i,s,n,a,r=2e3,o=!1) {
    const h=this.elements,u=2/(e-t),d=2/(i-s),x=-(e+t)/(e-t),l=-(i+s)/(i-s);
    let m,p;
    if(o)m=1/(a-n),p=a/(a-n);
    else if(r===2e3)m=-2/(a-n),p=-(a+n)/(a-n);
    else if(r===2001)m=-1/(a-n),p=-n/(a-n);
    else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+r);
    return h[0]=u,h[4]=0,h[8]=0,h[12]=x,h[1]=0,h[5]=d,h[9]=0,h[13]=l,h[2]=0,h[6]=0,h[10]=m,h[14]=p,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this
  }
  equals(t) {
    const e=this.elements,i=t.elements;
    for(let s=0;
    s<16;
    s++)if(e[s]!==i[s])return!1;
    return!0
  }
  fromArray(t,e=0) {
    for(let i=0;
    i<16;
    i++)this.elements[i]=t[i+e];
    return this
  }
  toArray(t=[],e=0) {
    const i=this.elements;
    return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t
  }
}
const At=new f,j=new $,mi=new f(0,0,0),pi=new f(1,1,1),ut=new f,Vt=new f,X=new f,Ie=new $,Le=new Tt;
class Xt {
  constructor(t=0,e=0,i=0,s=Xt.DEFAULT_ORDER) {
    this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s
  }
  get x() {
    return this._x
  }
  set x(t) {
    this._x=t,this._onChangeCallback()
  }
  get y() {
    return this._y
  }
  set y(t) {
    this._y=t,this._onChangeCallback()
  }
  get z() {
    return this._z
  }
  set z(t) {
    this._z=t,this._onChangeCallback()
  }
  get order() {
    return this._order
  }
  set order(t) {
    this._order=t,this._onChangeCallback()
  }
  set(t,e,i,s=this._order) {
    return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this
  }
  clone() {
    return new this.constructor(this._x,this._y,this._z,this._order)
  }
  copy(t) {
    return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this
  }
  setFromRotationMatrix(t,e=this._order,i=!0) {
    const s=t.elements,n=s[0],a=s[4],r=s[8],o=s[1],h=s[5],u=s[9],d=s[2],x=s[6],l=s[10];
    switch(e) {
      case"XYZ":this._y=Math.asin(F(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(-u,l),this._z=Math.atan2(-a,n)):(this._x=Math.atan2(x,h),this._z=0);
      break;
      case"YXZ":this._x=Math.asin(-F(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(r,l),this._z=Math.atan2(o,h)):(this._y=Math.atan2(-d,n),this._z=0);
      break;
      case"ZXY":this._x=Math.asin(F(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(-d,l),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(o,n));
      break;
      case"ZYX":this._y=Math.asin(-F(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(x,l),this._z=Math.atan2(o,n)):(this._x=0,this._z=Math.atan2(-a,h));
      break;
      case"YZX":this._z=Math.asin(F(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,h),this._y=Math.atan2(-d,n)):(this._x=0,this._y=Math.atan2(r,l));
      break;
      case"XZY":this._z=Math.asin(-F(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(x,h),this._y=Math.atan2(r,n)):(this._x=Math.atan2(-u,l),this._y=0);
      break;
      default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)
    }
    return this._order=e,i===!0&&this._onChangeCallback(),this
  }
  setFromQuaternion(t,e,i) {
    return Ie.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ie,e,i)
  }
  setFromVector3(t,e=this._order) {
    return this.set(t.x,t.y,t.z,e)
  }
  reorder(t) {
    return Le.setFromEuler(this),this.setFromQuaternion(Le,t)
  }
  equals(t) {
    return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order
  }
  fromArray(t) {
    return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this
  }
  toArray(t=[],e=0) {
    return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t
  }
  _onChange(t) {
    return this._onChangeCallback=t,this
  }
  _onChangeCallback() {}
  *[Symbol.iterator]() {
    yield this._x,yield this._y,yield this._z,yield this._order
  }
}
Xt.DEFAULT_ORDER="XYZ";
class fi {
  constructor() {
    this.mask=1
  }
  set(t) {
    this.mask=(1<<t|0)>>>0
  }
  enable(t) {
    this.mask|=1<<t|0
  }
  enableAll() {
    this.mask=-1
  }
  toggle(t) {
    this.mask^=1<<t|0
  }
  disable(t) {
    this.mask&=~(1<<t|0)
  }
  disableAll() {
    this.mask=0
  }
  test(t) {
    return(this.mask&t.mask)!==0
  }
  isEnabled(t) {
    return(this.mask&(1<<t|0))!==0
  }
}
let yi=0;
const Ue=new f,zt=new Tt,rt=new $,Yt=new f,It=new f,gi=new f,bi=new Tt,ve=new f(1,0,0),Ne=new f(0,1,0),Oe=new f(0,0,1),Pe= {
  type:"added"
},Mi= {
  type:"removed"
},St= {
  type:"childadded",child:null
},ue= {
  type:"childremoved",child:null
};
class lt extends ee {
  constructor() {
    super(),this.isObject3D=!0,Object.defineProperty(this,"id", {
      value:yi++
    }),this.uuid=Ot(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=lt.DEFAULT_UP.clone();
    const t=new f,e=new Xt,i=new Tt,s=new f(1,1,1);
    function n() {
      i.setFromEuler(e,!1)
    }
    function a() {
      e.setFromQuaternion(i,void 0,!1)
    }
    e._onChange(n),i._onChange(a),Object.defineProperties(this, {
      position: {
        configurable:!0,enumerable:!0,value:t
      },rotation: {
        configurable:!0,enumerable:!0,value:e
      },quaternion: {
        configurable:!0,enumerable:!0,value:i
      },scale: {
        configurable:!0,enumerable:!0,value:s
      },modelViewMatrix: {
        value:new $
      },normalMatrix: {
        value:new at
      }
    }),this.matrix=new $,this.matrixWorld=new $,this.matrixAutoUpdate=lt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=lt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fi,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData= {}
  }
  onBeforeShadow() {}
  onAfterShadow() {}
  onBeforeRender() {}
  onAfterRender() {}
  applyMatrix4(t) {
    this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)
  }
  applyQuaternion(t) {
    return this.quaternion.premultiply(t),this
  }
  setRotationFromAxisAngle(t,e) {
    this.quaternion.setFromAxisAngle(t,e)
  }
  setRotationFromEuler(t) {
    this.quaternion.setFromEuler(t,!0)
  }
  setRotationFromMatrix(t) {
    this.quaternion.setFromRotationMatrix(t)
  }
  setRotationFromQuaternion(t) {
    this.quaternion.copy(t)
  }
  rotateOnAxis(t,e) {
    return zt.setFromAxisAngle(t,e),this.quaternion.multiply(zt),this
  }
  rotateOnWorldAxis(t,e) {
    return zt.setFromAxisAngle(t,e),this.quaternion.premultiply(zt),this
  }
  rotateX(t) {
    return this.rotateOnAxis(ve,t)
  }
  rotateY(t) {
    return this.rotateOnAxis(Ne,t)
  }
  rotateZ(t) {
    return this.rotateOnAxis(Oe,t)
  }
  translateOnAxis(t,e) {
    return Ue.copy(t).applyQuaternion(this.quaternion),this.position.add(Ue.multiplyScalar(e)),this
  }
  translateX(t) {
    return this.translateOnAxis(ve,t)
  }
  translateY(t) {
    return this.translateOnAxis(Ne,t)
  }
  translateZ(t) {
    return this.translateOnAxis(Oe,t)
  }
  localToWorld(t) {
    return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)
  }
  worldToLocal(t) {
    return this.updateWorldMatrix(!0,!1),t.applyMatrix4(rt.copy(this.matrixWorld).invert())
  }
  lookAt(t,e,i) {
    t.isVector3?Yt.copy(t):Yt.set(t,e,i);
    const s=this.parent;
    this.updateWorldMatrix(!0,!1),It.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?rt.lookAt(It,Yt,this.up):rt.lookAt(Yt,It,this.up),this.quaternion.setFromRotationMatrix(rt),s&&(rt.extractRotation(s.matrixWorld),zt.setFromRotationMatrix(rt),this.quaternion.premultiply(zt.invert()))
  }
  add(t) {
    if(arguments.length>1) {
      for(let e=0;
      e<arguments.length;
      e++)this.add(arguments[e]);
      return this
    }
    return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Pe),St.child=t,this.dispatchEvent(St),St.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)
  }
  remove(t) {
    if(arguments.length>1) {
      for(let i=0;
      i<arguments.length;
      i++)this.remove(arguments[i]);
      return this
    }
    const e=this.children.indexOf(t);
    return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Mi),ue.child=t,this.dispatchEvent(ue),ue.child=null),this
  }
  removeFromParent() {
    const t=this.parent;
    return t!==null&&t.remove(this),this
  }
  clear() {
    return this.remove(...this.children)
  }
  attach(t) {
    return this.updateWorldMatrix(!0,!1),rt.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),rt.multiply(t.parent.matrixWorld)),t.applyMatrix4(rt),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Pe),St.child=t,this.dispatchEvent(St),St.child=null,this
  }
  getObjectById(t) {
    return this.getObjectByProperty("id",t)
  }
  getObjectByName(t) {
    return this.getObjectByProperty("name",t)
  }
  getObjectByProperty(t,e) {
    if(this[t]===e)return this;
    for(let i=0,s=this.children.length;
    i<s;
    i++) {
      const a=this.children[i].getObjectByProperty(t,e);
      if(a!==void 0)return a
    }
  }
  getObjectsByProperty(t,e,i=[]) {
    this[t]===e&&i.push(this);
    const s=this.children;
    for(let n=0,a=s.length;
    n<a;
    n++)s[n].getObjectsByProperty(t,e,i);
    return i
  }
  getWorldPosition(t) {
    return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)
  }
  getWorldQuaternion(t) {
    return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(It,t,gi),t
  }
  getWorldScale(t) {
    return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(It,bi,t),t
  }
  getWorldDirection(t) {
    this.updateWorldMatrix(!0,!1);
    const e=this.matrixWorld.elements;
    return t.set(e[8],e[9],e[10]).normalize()
  }
  raycast() {}
  traverse(t) {
    t(this);
    const e=this.children;
    for(let i=0,s=e.length;
    i<s;
    i++)e[i].traverse(t)
  }
  traverseVisible(t) {
    if(this.visible===!1)return;
    t(this);
    const e=this.children;
    for(let i=0,s=e.length;
    i<s;
    i++)e[i].traverseVisible(t)
  }
  traverseAncestors(t) {
    const e=this.parent;
    e!==null&&(t(e),e.traverseAncestors(t))
  }
  updateMatrix() {
    this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0
  }
  updateMatrixWorld(t) {
    this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);
    const e=this.children;
    for(let i=0,s=e.length;
    i<s;
    i++)e[i].updateMatrixWorld(t)
  }
  updateWorldMatrix(t,e) {
    const i=this.parent;
    if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0) {
      const s=this.children;
      for(let n=0,a=s.length;
      n<a;
      n++)s[n].updateWorldMatrix(!1,!0)
    }
  }
  toJSON(t) {
    const e=t===void 0||typeof t=="string",i= {};
    e&&(t= {
      geometries: {},materials: {},textures: {},images: {},shapes: {},skeletons: {},animations: {},nodes: {}
    },i.metadata= {
      version:4.7,type:"Object",generator:"Object3D.toJSON"
    });
    const s= {};
    s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(r=>( {
      ...r,boundingBox:r.boundingBox?r.boundingBox.toJSON():void 0,boundingSphere:r.boundingSphere?r.boundingSphere.toJSON():void 0
    })),s.instanceInfo=this._instanceInfo.map(r=>( {
      ...r
    })),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));
    function n(r,o) {
      return r[o.uuid]===void 0&&(r[o.uuid]=o.toJSON(t)),o.uuid
    }
    if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);
    else if(this.isMesh||this.isLine||this.isPoints) {
      s.geometry=n(t.geometries,this.geometry);
      const r=this.geometry.parameters;
      if(r!==void 0&&r.shapes!==void 0) {
        const o=r.shapes;
        if(Array.isArray(o))for(let h=0,u=o.length;
        h<u;
        h++) {
          const d=o[h];
          n(t.shapes,d)
        }
        else n(t.shapes,o)
      }
    }
    if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(n(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)) {
      const r=[];
      for(let o=0,h=this.material.length;
      o<h;
      o++)r.push(n(t.materials,this.material[o]));
      s.material=r
    }
    else s.material=n(t.materials,this.material);
    if(this.children.length>0) {
      s.children=[];
      for(let r=0;
      r<this.children.length;
      r++)s.children.push(this.children[r].toJSON(t).object)
    }
    if(this.animations.length>0) {
      s.animations=[];
      for(let r=0;
      r<this.animations.length;
      r++) {
        const o=this.animations[r];
        s.animations.push(n(t.animations,o))
      }
    }
    if(e) {
      const r=a(t.geometries),o=a(t.materials),h=a(t.textures),u=a(t.images),d=a(t.shapes),x=a(t.skeletons),l=a(t.animations),m=a(t.nodes);
      r.length>0&&(i.geometries=r),o.length>0&&(i.materials=o),h.length>0&&(i.textures=h),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),x.length>0&&(i.skeletons=x),l.length>0&&(i.animations=l),m.length>0&&(i.nodes=m)
    }
    return i.object=s,i;
    function a(r) {
      const o=[];
      for(const h in r) {
        const u=r[h];
        delete u.metadata,o.push(u)
      }
      return o
    }
  }
  clone(t) {
    return new this.constructor().copy(this,t)
  }
  copy(t,e=!0) {
    if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;
    i<t.children.length;
    i++) {
      const s=t.children[i];
      this.add(s.clone())
    }
    return this
  }
}
lt.DEFAULT_UP=new f(0,1,0),lt.DEFAULT_MATRIX_AUTO_UPDATE=!0,lt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;
const We= {
  aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074
},ct= {
  h:0,s:0,l:0
},Ht= {
  h:0,s:0,l:0
};
function le(c,t,e) {
  return e<0&&(e+=1),e>1&&(e-=1),e<1/6?c+(t-c)*6*e:e<1/2?t:e<2/3?c+(t-c)*6*(2/3-e):c
}
class tt {
  constructor(t,e,i) {
    return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)
  }
  set(t,e,i) {
    if(e===void 0&&i===void 0) {
      const s=t;
      s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)
    }
    else this.setRGB(t,e,i);
    return this
  }
  setScalar(t) {
    return this.r=t,this.g=t,this.b=t,this
  }
  setHex(t,e=Z) {
    return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,G.colorSpaceToWorking(this,e),this
  }
  setRGB(t,e,i,s=G.workingColorSpace) {
    return this.r=t,this.g=e,this.b=i,G.colorSpaceToWorking(this,s),this
  }
  setHSL(t,e,i,s=G.workingColorSpace) {
    if(t=ri(t,1),e=F(e,0,1),i=F(i,0,1),e===0)this.r=this.g=this.b=i;
    else {
      const n=i<=.5?i*(1+e):i+e-i*e,a=2*i-n;
      this.r=le(a,n,t+1/3),this.g=le(a,n,t),this.b=le(a,n,t-1/3)
    }
    return G.colorSpaceToWorking(this,s),this
  }
  setStyle(t,e=Z) {
    function i(n) {
      n!==void 0&&parseFloat(n)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")
    }
    let s;
    if(s=/^(\w+)\(([^\)]*)\)/.exec(t)) {
      let n;
      const a=s[1],r=s[2];
      switch(a) {
        case"rgb":case"rgba":if(n=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return i(n[4]),this.setRGB(Math.min(255,parseInt(n[1],10))/255,Math.min(255,parseInt(n[2],10))/255,Math.min(255,parseInt(n[3],10))/255,e);
        if(n=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return i(n[4]),this.setRGB(Math.min(100,parseInt(n[1],10))/100,Math.min(100,parseInt(n[2],10))/100,Math.min(100,parseInt(n[3],10))/100,e);
        break;
        case"hsl":case"hsla":if(n=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return i(n[4]),this.setHSL(parseFloat(n[1])/360,parseFloat(n[2])/100,parseFloat(n[3])/100,e);
        break;
        default:console.warn("THREE.Color: Unknown color model "+t)
      }
    }
    else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)) {
      const n=s[1],a=n.length;
      if(a===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,e);
      if(a===6)return this.setHex(parseInt(n,16),e);
      console.warn("THREE.Color: Invalid hex color "+t)
    }
    else if(t&&t.length>0)return this.setColorName(t,e);
    return this
  }
  setColorName(t,e=Z) {
    const i=We[t.toLowerCase()];
    return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this
  }
  clone() {
    return new this.constructor(this.r,this.g,this.b)
  }
  copy(t) {
    return this.r=t.r,this.g=t.g,this.b=t.b,this
  }
  copySRGBToLinear(t) {
    return this.r=st(t.r),this.g=st(t.g),this.b=st(t.b),this
  }
  copyLinearToSRGB(t) {
    return this.r=gt(t.r),this.g=gt(t.g),this.b=gt(t.b),this
  }
  convertSRGBToLinear() {
    return this.copySRGBToLinear(this),this
  }
  convertLinearToSRGB() {
    return this.copyLinearToSRGB(this),this
  }
  getHex(t=Z) {
    return G.workingToColorSpace(q.copy(this),t),Math.round(F(q.r*255,0,255))*65536+Math.round(F(q.g*255,0,255))*256+Math.round(F(q.b*255,0,255))
  }
  getHexString(t=Z) {
    return("000000"+this.getHex(t).toString(16)).slice(-6)
  }
  getHSL(t,e=G.workingColorSpace) {
    G.workingToColorSpace(q.copy(this),e);
    const i=q.r,s=q.g,n=q.b,a=Math.max(i,s,n),r=Math.min(i,s,n);
    let o,h;
    const u=(r+a)/2;
    if(r===a)o=0,h=0;
    else {
      const d=a-r;
      switch(h=u<=.5?d/(a+r):d/(2-a-r),a) {
        case i:o=(s-n)/d+(s<n?6:0);
        break;
        case s:o=(n-i)/d+2;
        break;
        case n:o=(i-s)/d+4;
        break
      }
      o/=6
    }
    return t.h=o,t.s=h,t.l=u,t
  }
  getRGB(t,e=G.workingColorSpace) {
    return G.workingToColorSpace(q.copy(this),e),t.r=q.r,t.g=q.g,t.b=q.b,t
  }
  getStyle(t=Z) {
    G.workingToColorSpace(q.copy(this),t);
    const e=q.r,i=q.g,s=q.b;
    return t!==Z?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`
}
offsetHSL(t,e,i) {
  return this.getHSL(ct),this.setHSL(ct.h+t,ct.s+e,ct.l+i)
}
add(t) {
  return this.r+=t.r,this.g+=t.g,this.b+=t.b,this
}
addColors(t,e) {
  return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this
}
addScalar(t) {
  return this.r+=t,this.g+=t,this.b+=t,this
}
sub(t) {
  return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this
}
multiply(t) {
  return this.r*=t.r,this.g*=t.g,this.b*=t.b,this
}
multiplyScalar(t) {
  return this.r*=t,this.g*=t,this.b*=t,this
}
lerp(t,e) {
  return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this
}
lerpColors(t,e,i) {
  return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this
}
lerpHSL(t,e) {
  this.getHSL(ct),t.getHSL(Ht);
  const i=ie(ct.h,Ht.h,e),s=ie(ct.s,Ht.s,e),n=ie(ct.l,Ht.l,e);
  return this.setHSL(i,s,n),this
}
setFromVector3(t) {
  return this.r=t.x,this.g=t.y,this.b=t.z,this
}
applyMatrix3(t) {
  const e=this.r,i=this.g,s=this.b,n=t.elements;
  return this.r=n[0]*e+n[3]*i+n[6]*s,this.g=n[1]*e+n[4]*i+n[7]*s,this.b=n[2]*e+n[5]*i+n[8]*s,this
}
equals(t) {
  return t.r===this.r&&t.g===this.g&&t.b===this.b
}
fromArray(t,e=0) {
  return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this
}
toArray(t=[],e=0) {
  return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t
}
fromBufferAttribute(t,e) {
  return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this
}
toJSON() {
  return this.getHex()
}
*[Symbol.iterator]() {
  yield this.r,yield this.g,yield this.b
}
}
const q=new tt;
tt.NAMES=We;
const D=new f,Zt=new K;
let _i=0;
class Ft {
  constructor(t,e,i=!1) {
    if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");
    this.isBufferAttribute=!0,Object.defineProperty(this,"id", {
      value:_i++
    }),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0
  }
  onUploadCallback() {}
  set needsUpdate(t) {
    t===!0&&this.version++
  }
  setUsage(t) {
    return this.usage=t,this
  }
  addUpdateRange(t,e) {
    this.updateRanges.push( {
      start:t,count:e
    })
  }
  clearUpdateRanges() {
    this.updateRanges.length=0
  }
  copy(t) {
    return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this
  }
  copyAt(t,e,i) {
    t*=this.itemSize,i*=e.itemSize;
    for(let s=0,n=this.itemSize;
    s<n;
    s++)this.array[t+s]=e.array[i+s];
    return this
  }
  copyArray(t) {
    return this.array.set(t),this
  }
  applyMatrix3(t) {
    if(this.itemSize===2)for(let e=0,i=this.count;
    e<i;
    e++)Zt.fromBufferAttribute(this,e),Zt.applyMatrix3(t),this.setXY(e,Zt.x,Zt.y);
    else if(this.itemSize===3)for(let e=0,i=this.count;
    e<i;
    e++)D.fromBufferAttribute(this,e),D.applyMatrix3(t),this.setXYZ(e,D.x,D.y,D.z);
    return this
  }
  applyMatrix4(t) {
    for(let e=0,i=this.count;
    e<i;
    e++)D.fromBufferAttribute(this,e),D.applyMatrix4(t),this.setXYZ(e,D.x,D.y,D.z);
    return this
  }
  applyNormalMatrix(t) {
    for(let e=0,i=this.count;
    e<i;
    e++)D.fromBufferAttribute(this,e),D.applyNormalMatrix(t),this.setXYZ(e,D.x,D.y,D.z);
    return this
  }
  transformDirection(t) {
    for(let e=0,i=this.count;
    e<i;
    e++)D.fromBufferAttribute(this,e),D.transformDirection(t),this.setXYZ(e,D.x,D.y,D.z);
    return this
  }
  set(t,e=0) {
    return this.array.set(t,e),this
  }
  getComponent(t,e) {
    let i=this.array[t*this.itemSize+e];
    return this.normalized&&(i=Et(i,this.array)),i
  }
  setComponent(t,e,i) {
    return this.normalized&&(i=V(i,this.array)),this.array[t*this.itemSize+e]=i,this
  }
  getX(t) {
    let e=this.array[t*this.itemSize];
    return this.normalized&&(e=Et(e,this.array)),e
  }
  setX(t,e) {
    return this.normalized&&(e=V(e,this.array)),this.array[t*this.itemSize]=e,this
  }
  getY(t) {
    let e=this.array[t*this.itemSize+1];
    return this.normalized&&(e=Et(e,this.array)),e
  }
  setY(t,e) {
    return this.normalized&&(e=V(e,this.array)),this.array[t*this.itemSize+1]=e,this
  }
  getZ(t) {
    let e=this.array[t*this.itemSize+2];
    return this.normalized&&(e=Et(e,this.array)),e
  }
  setZ(t,e) {
    return this.normalized&&(e=V(e,this.array)),this.array[t*this.itemSize+2]=e,this
  }
  getW(t) {
    let e=this.array[t*this.itemSize+3];
    return this.normalized&&(e=Et(e,this.array)),e
  }
  setW(t,e) {
    return this.normalized&&(e=V(e,this.array)),this.array[t*this.itemSize+3]=e,this
  }
  setXY(t,e,i) {
    return t*=this.itemSize,this.normalized&&(e=V(e,this.array),i=V(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this
  }
  setXYZ(t,e,i,s) {
    return t*=this.itemSize,this.normalized&&(e=V(e,this.array),i=V(i,this.array),s=V(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this
  }
  setXYZW(t,e,i,s,n) {
    return t*=this.itemSize,this.normalized&&(e=V(e,this.array),i=V(i,this.array),s=V(s,this.array),n=V(n,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=n,this
  }
  onUpload(t) {
    return this.onUploadCallback=t,this
  }
  clone() {
    return new this.constructor(this.array,this.itemSize).copy(this)
  }
  toJSON() {
    const t= {
      itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized
    };
    return this.name!==""&&(t.name=this.name),this.usage!==35044&&(t.usage=this.usage),t
  }
}
class wi extends Ft {
  constructor(t,e,i) {
    super(new Uint16Array(t),e,i)
  }
}
class Ai extends Ft {
  constructor(t,e,i) {
    super(new Uint32Array(t),e,i)
  }
}
class Lt extends Ft {
  constructor(t,e,i) {
    super(new Float32Array(t),e,i)
  }
}
let zi=0;
const H=new $,ce=new lt,Ct=new f,Y=new kt,Ut=new kt,v=new f;
class de extends ee {
  constructor() {
    super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id", {
      value:zi++
    }),this.uuid=Ot(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes= {},this.morphAttributes= {},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange= {
      start:0,count:1/0
    },this.userData= {}
  }
  getIndex() {
    return this.index
  }
  setIndex(t) {
    return Array.isArray(t)?this.index=new(ai(t)?Ai:wi)(t,1):this.index=t,this
  }
  setIndirect(t) {
    return this.indirect=t,this
  }
  getIndirect() {
    return this.indirect
  }
  getAttribute(t) {
    return this.attributes[t]
  }
  setAttribute(t,e) {
    return this.attributes[t]=e,this
  }
  deleteAttribute(t) {
    return delete this.attributes[t],this
  }
  hasAttribute(t) {
    return this.attributes[t]!==void 0
  }
  addGroup(t,e,i=0) {
    this.groups.push( {
      start:t,count:e,materialIndex:i
    })
  }
  clearGroups() {
    this.groups=[]
  }
  setDrawRange(t,e) {
    this.drawRange.start=t,this.drawRange.count=e
  }
  applyMatrix4(t) {
    const e=this.attributes.position;
    e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);
    const i=this.attributes.normal;
    if(i!==void 0) {
      const n=new at().getNormalMatrix(t);
      i.applyNormalMatrix(n),i.needsUpdate=!0
    }
    const s=this.attributes.tangent;
    return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this
  }
  applyQuaternion(t) {
    return H.makeRotationFromQuaternion(t),this.applyMatrix4(H),this
  }
  rotateX(t) {
    return H.makeRotationX(t),this.applyMatrix4(H),this
  }
  rotateY(t) {
    return H.makeRotationY(t),this.applyMatrix4(H),this
  }
  rotateZ(t) {
    return H.makeRotationZ(t),this.applyMatrix4(H),this
  }
  translate(t,e,i) {
    return H.makeTranslation(t,e,i),this.applyMatrix4(H),this
  }
  scale(t,e,i) {
    return H.makeScale(t,e,i),this.applyMatrix4(H),this
  }
  lookAt(t) {
    return ce.lookAt(t),ce.updateMatrix(),this.applyMatrix4(ce.matrix),this
  }
  center() {
    return this.computeBoundingBox(),this.boundingBox.getCenter(Ct).negate(),this.translate(Ct.x,Ct.y,Ct.z),this
  }
  setFromPoints(t) {
    const e=this.getAttribute("position");
    if(e===void 0) {
      const i=[];
      for(let s=0,n=t.length;
      s<n;
      s++) {
        const a=t[s];
        i.push(a.x,a.y,a.z||0)
      }
      this.setAttribute("position",new Lt(i,3))
    }
    else {
      const i=Math.min(t.length,e.count);
      for(let s=0;
      s<i;
      s++) {
        const n=t[s];
        e.setXYZ(s,n.x,n.y,n.z||0)
      }
      t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0
    }
    return this
  }
  computeBoundingBox() {
    this.boundingBox===null&&(this.boundingBox=new kt);
    const t=this.attributes.position,e=this.morphAttributes.position;
    if(t&&t.isGLBufferAttribute) {
      console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new f(-1/0,-1/0,-1/0),new f(1/0,1/0,1/0));
      return
    }
    if(t!==void 0) {
      if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;
      i<s;
      i++) {
        const n=e[i];
        Y.setFromBufferAttribute(n),this.morphTargetsRelative?(v.addVectors(this.boundingBox.min,Y.min),this.boundingBox.expandByPoint(v),v.addVectors(this.boundingBox.max,Y.max),this.boundingBox.expandByPoint(v)):(this.boundingBox.expandByPoint(Y.min),this.boundingBox.expandByPoint(Y.max))
      }
    }
    else this.boundingBox.makeEmpty();
    (isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)
  }
  computeBoundingSphere() {
    this.boundingSphere===null&&(this.boundingSphere=new xi);
    const t=this.attributes.position,e=this.morphAttributes.position;
    if(t&&t.isGLBufferAttribute) {
      console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new f,1/0);
      return
    }
    if(t) {
      const i=this.boundingSphere.center;
      if(Y.setFromBufferAttribute(t),e)for(let n=0,a=e.length;
      n<a;
      n++) {
        const r=e[n];
        Ut.setFromBufferAttribute(r),this.morphTargetsRelative?(v.addVectors(Y.min,Ut.min),Y.expandByPoint(v),v.addVectors(Y.max,Ut.max),Y.expandByPoint(v)):(Y.expandByPoint(Ut.min),Y.expandByPoint(Ut.max))
      }
      Y.getCenter(i);
      let s=0;
      for(let n=0,a=t.count;
      n<a;
      n++)v.fromBufferAttribute(t,n),s=Math.max(s,i.distanceToSquared(v));
      if(e)for(let n=0,a=e.length;
      n<a;
      n++) {
        const r=e[n],o=this.morphTargetsRelative;
        for(let h=0,u=r.count;
        h<u;
        h++)v.fromBufferAttribute(r,h),o&&(Ct.fromBufferAttribute(t,h),v.add(Ct)),s=Math.max(s,i.distanceToSquared(v))
      }
      this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)
    }
  }
  computeTangents() {
    const t=this.index,e=this.attributes;
    if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0) {
      console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");
      return
    }
    const i=e.position,s=e.normal,n=e.uv;
    this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ft(new Float32Array(4*i.count),4));
    const a=this.getAttribute("tangent"),r=[],o=[];
    for(let b=0;
    b<i.count;
    b++)r[b]=new f,o[b]=new f;
    const h=new f,u=new f,d=new f,x=new K,l=new K,m=new K,p=new f,y=new f;
    function g(b,R,T) {
      h.fromBufferAttribute(i,b),u.fromBufferAttribute(i,R),d.fromBufferAttribute(i,T),x.fromBufferAttribute(n,b),l.fromBufferAttribute(n,R),m.fromBufferAttribute(n,T),u.sub(h),d.sub(h),l.sub(x),m.sub(x);
      const z=1/(l.x*m.y-m.x*l.y);
      isFinite(z)&&(p.copy(u).multiplyScalar(m.y).addScaledVector(d,-l.y).multiplyScalar(z),y.copy(d).multiplyScalar(l.x).addScaledVector(u,-m.x).multiplyScalar(z),r[b].add(p),r[R].add(p),r[T].add(p),o[b].add(y),o[R].add(y),o[T].add(y))
    }
    let _=this.groups;
    _.length===0&&(_=[ {
      start:0,count:t.count
    }
    ]);
    for(let b=0,R=_.length;
    b<R;
    ++b) {
      const T=_[b],z=T.start,I=T.count;
      for(let B=z,k=z+I;
      B<k;
      B+=3)g(t.getX(B+0),t.getX(B+1),t.getX(B+2))
    }
    const A=new f,C=new f,M=new f,S=new f;
    function w(b) {
      M.fromBufferAttribute(s,b),S.copy(M);
      const R=r[b];
      A.copy(R),A.sub(M.multiplyScalar(M.dot(R))).normalize(),C.crossVectors(S,R);
      const z=C.dot(o[b])<0?-1:1;
      a.setXYZW(b,A.x,A.y,A.z,z)
    }
    for(let b=0,R=_.length;
    b<R;
    ++b) {
      const T=_[b],z=T.start,I=T.count;
      for(let B=z,k=z+I;
      B<k;
      B+=3)w(t.getX(B+0)),w(t.getX(B+1)),w(t.getX(B+2))
    }
  }
  computeVertexNormals() {
    const t=this.index,e=this.getAttribute("position");
    if(e!==void 0) {
      let i=this.getAttribute("normal");
      if(i===void 0)i=new Ft(new Float32Array(e.count*3),3),this.setAttribute("normal",i);
      else for(let x=0,l=i.count;
      x<l;
      x++)i.setXYZ(x,0,0,0);
      const s=new f,n=new f,a=new f,r=new f,o=new f,h=new f,u=new f,d=new f;
      if(t)for(let x=0,l=t.count;
      x<l;
      x+=3) {
        const m=t.getX(x+0),p=t.getX(x+1),y=t.getX(x+2);
        s.fromBufferAttribute(e,m),n.fromBufferAttribute(e,p),a.fromBufferAttribute(e,y),u.subVectors(a,n),d.subVectors(s,n),u.cross(d),r.fromBufferAttribute(i,m),o.fromBufferAttribute(i,p),h.fromBufferAttribute(i,y),r.add(u),o.add(u),h.add(u),i.setXYZ(m,r.x,r.y,r.z),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(y,h.x,h.y,h.z)
      }
      else for(let x=0,l=e.count;
      x<l;
      x+=3)s.fromBufferAttribute(e,x+0),n.fromBufferAttribute(e,x+1),a.fromBufferAttribute(e,x+2),u.subVectors(a,n),d.subVectors(s,n),u.cross(d),i.setXYZ(x+0,u.x,u.y,u.z),i.setXYZ(x+1,u.x,u.y,u.z),i.setXYZ(x+2,u.x,u.y,u.z);
      this.normalizeNormals(),i.needsUpdate=!0
    }
  }
  normalizeNormals() {
    const t=this.attributes.normal;
    for(let e=0,i=t.count;
    e<i;
    e++)v.fromBufferAttribute(t,e),v.normalize(),t.setXYZ(e,v.x,v.y,v.z)
  }
  toNonIndexed() {
    function t(r,o) {
      const h=r.array,u=r.itemSize,d=r.normalized,x=new h.constructor(o.length*u);
      let l=0,m=0;
      for(let p=0,y=o.length;
      p<y;
      p++) {
        r.isInterleavedBufferAttribute?l=o[p]*r.data.stride+r.offset:l=o[p]*u;
        for(let g=0;
        g<u;
        g++)x[m++]=h[l++]
      }
      return new Ft(x,u,d)
    }
    if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;
    const e=new de,i=this.index.array,s=this.attributes;
    for(const r in s) {
      const o=s[r],h=t(o,i);
      e.setAttribute(r,h)
    }
    const n=this.morphAttributes;
    for(const r in n) {
      const o=[],h=n[r];
      for(let u=0,d=h.length;
      u<d;
      u++) {
        const x=h[u],l=t(x,i);
        o.push(l)
      }
      e.morphAttributes[r]=o
    }
    e.morphTargetsRelative=this.morphTargetsRelative;
    const a=this.groups;
    for(let r=0,o=a.length;
    r<o;
    r++) {
      const h=a[r];
      e.addGroup(h.start,h.count,h.materialIndex)
    }
    return e
  }
  toJSON() {
    const t= {
      metadata: {
        version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"
      }
    };
    if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0) {
      const o=this.parameters;
      for(const h in o)o[h]!==void 0&&(t[h]=o[h]);
      return t
    }
    t.data= {
      attributes: {}
    };
    const e=this.index;
    e!==null&&(t.data.index= {
      type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)
    });
    const i=this.attributes;
    for(const o in i) {
      const h=i[o];
      t.data.attributes[o]=h.toJSON(t.data)
    }
    const s= {};
    let n=!1;
    for(const o in this.morphAttributes) {
      const h=this.morphAttributes[o],u=[];
      for(let d=0,x=h.length;
      d<x;
      d++) {
        const l=h[d];
        u.push(l.toJSON(t.data))
      }
      u.length>0&&(s[o]=u,n=!0)
    }
    n&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);
    const a=this.groups;
    a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));
    const r=this.boundingSphere;
    return r!==null&&(t.data.boundingSphere=r.toJSON()),t
  }
  clone() {
    return new this.constructor().copy(this)
  }
  copy(t) {
    this.index=null,this.attributes= {},this.morphAttributes= {},this.groups=[],this.boundingBox=null,this.boundingSphere=null;
    const e= {};
    this.name=t.name;
    const i=t.index;
    i!==null&&this.setIndex(i.clone());
    const s=t.attributes;
    for(const h in s) {
      const u=s[h];
      this.setAttribute(h,u.clone(e))
    }
    const n=t.morphAttributes;
    for(const h in n) {
      const u=[],d=n[h];
      for(let x=0,l=d.length;
      x<l;
      x++)u.push(d[x].clone(e));
      this.morphAttributes[h]=u
    }
    this.morphTargetsRelative=t.morphTargetsRelative;
    const a=t.groups;
    for(let h=0,u=a.length;
    h<u;
    h++) {
      const d=a[h];
      this.addGroup(d.start,d.count,d.materialIndex)
    }
    const r=t.boundingBox;
    r!==null&&(this.boundingBox=r.clone());
    const o=t.boundingSphere;
    return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this
  }
  dispose() {
    this.dispatchEvent( {
      type:"dispose"
    })
  }
}
class Si {
  constructor() {
    this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null
  }
  getPoint() {
    console.warn("THREE.Curve: .getPoint() not implemented.")
  }
  getPointAt(t,e) {
    const i=this.getUtoTmapping(t);
    return this.getPoint(i,e)
  }
  getPoints(t=5) {
    const e=[];
    for(let i=0;
    i<=t;
    i++)e.push(this.getPoint(i/t));
    return e
  }
  getSpacedPoints(t=5) {
    const e=[];
    for(let i=0;
    i<=t;
    i++)e.push(this.getPointAt(i/t));
    return e
  }
  getLength() {
    const t=this.getLengths();
    return t[t.length-1]
  }
  getLengths(t=this.arcLengthDivisions) {
    if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;
    this.needsUpdate=!1;
    const e=[];
    let i,s=this.getPoint(0),n=0;
    e.push(0);
    for(let a=1;
    a<=t;
    a++)i=this.getPoint(a/t),n+=i.distanceTo(s),e.push(n),s=i;
    return this.cacheArcLengths=e,e
  }
  updateArcLengths() {
    this.needsUpdate=!0,this.getLengths()
  }
  getUtoTmapping(t,e=null) {
    const i=this.getLengths();
    let s=0;
    const n=i.length;
    let a;
    e?a=e:a=t*i[n-1];
    let r=0,o=n-1,h;
    for(;
    r<=o;
    )if(s=Math.floor(r+(o-r)/2),h=i[s]-a,h<0)r=s+1;
    else if(h>0)o=s-1;
    else {
      o=s;
      break
    }
    if(s=o,i[s]===a)return s/(n-1);
    const u=i[s],x=i[s+1]-u,l=(a-u)/x;
    return(s+l)/(n-1)
  }
  getTangent(t,e) {
    let s=t-1e-4,n=t+1e-4;
    s<0&&(s=0),n>1&&(n=1);
    const a=this.getPoint(s),r=this.getPoint(n),o=e||(a.isVector2?new K:new f);
    return o.copy(r).sub(a).normalize(),o
  }
  getTangentAt(t,e) {
    const i=this.getUtoTmapping(t);
    return this.getTangent(i,e)
  }
  computeFrenetFrames(t,e=!1) {
    const i=new f,s=[],n=[],a=[],r=new f,o=new $;
    for(let l=0;
    l<=t;
    l++) {
      const m=l/t;
      s[l]=this.getTangentAt(m,new f)
    }
    n[0]=new f,a[0]=new f;
    let h=Number.MAX_VALUE;
    const u=Math.abs(s[0].x),d=Math.abs(s[0].y),x=Math.abs(s[0].z);
    u<=h&&(h=u,i.set(1,0,0)),d<=h&&(h=d,i.set(0,1,0)),x<=h&&i.set(0,0,1),r.crossVectors(s[0],i).normalize(),n[0].crossVectors(s[0],r),a[0].crossVectors(s[0],n[0]);
    for(let l=1;
    l<=t;
    l++) {
      if(n[l]=n[l-1].clone(),a[l]=a[l-1].clone(),r.crossVectors(s[l-1],s[l]),r.length()>Number.EPSILON) {
        r.normalize();
        const m=Math.acos(F(s[l-1].dot(s[l]),-1,1));
        n[l].applyMatrix4(o.makeRotationAxis(r,m))
      }
      a[l].crossVectors(s[l],n[l])
    }
    if(e===!0) {
      let l=Math.acos(F(n[0].dot(n[t]),-1,1));
      l/=t,s[0].dot(r.crossVectors(n[0],n[t]))>0&&(l=-l);
      for(let m=1;
      m<=t;
      m++)n[m].applyMatrix4(o.makeRotationAxis(s[m],l*m)),a[m].crossVectors(s[m],n[m])
    }
    return {
      tangents:s,normals:n,binormals:a
    }
  }
  clone() {
    return new this.constructor().copy(this)
  }
  copy(t) {
    return this.arcLengthDivisions=t.arcLengthDivisions,this
  }
  toJSON() {
    const t= {
      metadata: {
        version:4.7,type:"Curve",generator:"Curve.toJSON"
      }
    };
    return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t
  }
  fromJSON(t) {
    return this.arcLengthDivisions=t.arcLengthDivisions,this
  }
}
function xe() {
  let c=0,t=0,e=0,i=0;
  function s(n,a,r,o) {
    c=n,t=r,e=-3*n+3*a-2*r-o,i=2*n-2*a+r+o
  }
  return {
    initCatmullRom:function(n,a,r,o,h) {
      s(a,r,h*(r-n),h*(o-a))
    },initNonuniformCatmullRom:function(n,a,r,o,h,u,d) {
      let x=(a-n)/h-(r-n)/(h+u)+(r-a)/u,l=(r-a)/u-(o-a)/(u+d)+(o-r)/d;
      x*=u,l*=u,s(a,r,x,l)
    },calc:function(n) {
      const a=n*n,r=a*n;
      return c+t*n+e*a+i*r
    }
  }
}
const Gt=new f,me=new xe,pe=new xe,fe=new xe;
class Fi extends Si {
  constructor(t=[],e=!1,i="centripetal",s=.5) {
    super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s
  }
  getPoint(t,e=new f) {
    const i=e,s=this.points,n=s.length,a=(n-(this.closed?0:1))*t;
    let r=Math.floor(a),o=a-r;
    this.closed?r+=r>0?0:(Math.floor(Math.abs(r)/n)+1)*n:o===0&&r===n-1&&(r=n-2,o=1);
    let h,u;
    this.closed||r>0?h=s[(r-1)%n]:(Gt.subVectors(s[0],s[1]).add(s[0]),h=Gt);
    const d=s[r%n],x=s[(r+1)%n];
    if(this.closed||r+2<n?u=s[(r+2)%n]:(Gt.subVectors(s[n-1],s[n-2]).add(s[n-1]),u=Gt),this.curveType==="centripetal"||this.curveType==="chordal") {
      const l=this.curveType==="chordal"?.5:.25;
      let m=Math.pow(h.distanceToSquared(d),l),p=Math.pow(d.distanceToSquared(x),l),y=Math.pow(x.distanceToSquared(u),l);
      p<1e-4&&(p=1),m<1e-4&&(m=p),y<1e-4&&(y=p),me.initNonuniformCatmullRom(h.x,d.x,x.x,u.x,m,p,y),pe.initNonuniformCatmullRom(h.y,d.y,x.y,u.y,m,p,y),fe.initNonuniformCatmullRom(h.z,d.z,x.z,u.z,m,p,y)
    }
    else this.curveType==="catmullrom"&&(me.initCatmullRom(h.x,d.x,x.x,u.x,this.tension),pe.initCatmullRom(h.y,d.y,x.y,u.y,this.tension),fe.initCatmullRom(h.z,d.z,x.z,u.z,this.tension));
    return i.set(me.calc(o),pe.calc(o),fe.calc(o)),i
  }
  copy(t) {
    super.copy(t),this.points=[];
    for(let e=0,i=t.points.length;
    e<i;
    e++) {
      const s=t.points[e];
      this.points.push(s.clone())
    }
    return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this
  }
  toJSON() {
    const t=super.toJSON();
    t.points=[];
    for(let e=0,i=this.points.length;
    e<i;
    e++) {
      const s=this.points[e];
      t.points.push(s.toArray())
    }
    return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t
  }
  fromJSON(t) {
    super.fromJSON(t),this.points=[];
    for(let e=0,i=t.points.length;
    e<i;
    e++) {
      const s=t.points[e];
      this.points.push(new f().fromArray(s))
    }
    return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this
  }
}
typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register", {
  detail: {
    revision:"180"
  }
})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");
const Ci=new Int32Array([0,265,515,778,1030,1295,1541,1804,2060,2309,2575,2822,3082,3331,3593,3840,400,153,915,666,1430,1183,1941,1692,2460,2197,2975,2710,3482,3219,3993,3728,560,825,51,314,1590,1855,1077,1340,2620,2869,2111,2358,3642,3891,3129,3376,928,681,419,170,1958,1711,1445,1196,2988,2725,2479,2214,4010,3747,3497,3232,1120,1385,1635,1898,102,367,613,876,3180,3429,3695,3942,2154,2403,2665,2912,1520,1273,2035,1786,502,255,1013,764,3580,3317,4095,3830,2554,2291,3065,2800,1616,1881,1107,1370,598,863,85,348,3676,3925,3167,3414,2650,2899,2137,2384,1984,1737,1475,1226,966,719,453,204,4044,3781,3535,3270,3018,2755,2505,2240,2240,2505,2755,3018,3270,3535,3781,4044,204,453,719,966,1226,1475,1737,1984,2384,2137,2899,2650,3414,3167,3925,3676,348,85,863,598,1370,1107,1881,1616,2800,3065,2291,2554,3830,4095,3317,3580,764,1013,255,502,1786,2035,1273,1520,2912,2665,2403,2154,3942,3695,3429,3180,876,613,367,102,1898,1635,1385,1120,3232,3497,3747,4010,2214,2479,2725,2988,1196,1445,1711,1958,170,419,681,928,3376,3129,3891,3642,2358,2111,2869,2620,1340,1077,1855,1590,314,51,825,560,3728,3993,3219,3482,2710,2975,2197,2460,1692,1941,1183,1430,666,915,153,400,3840,3593,3331,3082,2822,2575,2309,2060,1804,1541,1295,1030,778,515,265,0]),Bi=new Int32Array([-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,1,9,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,8,3,9,8,1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,2,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,3,1,2,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,2,10,0,2,9,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,8,3,2,10,8,10,9,8,-1,-1,-1,-1,-1,-1,-1,3,11,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,11,2,8,11,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,9,0,2,3,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,11,2,1,9,11,9,8,11,-1,-1,-1,-1,-1,-1,-1,3,10,1,11,10,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,10,1,0,8,10,8,11,10,-1,-1,-1,-1,-1,-1,-1,3,9,0,3,11,9,11,10,9,-1,-1,-1,-1,-1,-1,-1,9,8,10,10,8,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,7,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,3,0,7,3,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,1,9,8,4,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,1,9,4,7,1,7,3,1,-1,-1,-1,-1,-1,-1,-1,1,2,10,8,4,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,4,7,3,0,4,1,2,10,-1,-1,-1,-1,-1,-1,-1,9,2,10,9,0,2,8,4,7,-1,-1,-1,-1,-1,-1,-1,2,10,9,2,9,7,2,7,3,7,9,4,-1,-1,-1,-1,8,4,7,3,11,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,11,4,7,11,2,4,2,0,4,-1,-1,-1,-1,-1,-1,-1,9,0,1,8,4,7,2,3,11,-1,-1,-1,-1,-1,-1,-1,4,7,11,9,4,11,9,11,2,9,2,1,-1,-1,-1,-1,3,10,1,3,11,10,7,8,4,-1,-1,-1,-1,-1,-1,-1,1,11,10,1,4,11,1,0,4,7,11,4,-1,-1,-1,-1,4,7,8,9,0,11,9,11,10,11,0,3,-1,-1,-1,-1,4,7,11,4,11,9,9,11,10,-1,-1,-1,-1,-1,-1,-1,9,5,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,5,4,0,8,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,5,4,1,5,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,5,4,8,3,5,3,1,5,-1,-1,-1,-1,-1,-1,-1,1,2,10,9,5,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,0,8,1,2,10,4,9,5,-1,-1,-1,-1,-1,-1,-1,5,2,10,5,4,2,4,0,2,-1,-1,-1,-1,-1,-1,-1,2,10,5,3,2,5,3,5,4,3,4,8,-1,-1,-1,-1,9,5,4,2,3,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,11,2,0,8,11,4,9,5,-1,-1,-1,-1,-1,-1,-1,0,5,4,0,1,5,2,3,11,-1,-1,-1,-1,-1,-1,-1,2,1,5,2,5,8,2,8,11,4,8,5,-1,-1,-1,-1,10,3,11,10,1,3,9,5,4,-1,-1,-1,-1,-1,-1,-1,4,9,5,0,8,1,8,10,1,8,11,10,-1,-1,-1,-1,5,4,0,5,0,11,5,11,10,11,0,3,-1,-1,-1,-1,5,4,8,5,8,10,10,8,11,-1,-1,-1,-1,-1,-1,-1,9,7,8,5,7,9,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,3,0,9,5,3,5,7,3,-1,-1,-1,-1,-1,-1,-1,0,7,8,0,1,7,1,5,7,-1,-1,-1,-1,-1,-1,-1,1,5,3,3,5,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,7,8,9,5,7,10,1,2,-1,-1,-1,-1,-1,-1,-1,10,1,2,9,5,0,5,3,0,5,7,3,-1,-1,-1,-1,8,0,2,8,2,5,8,5,7,10,5,2,-1,-1,-1,-1,2,10,5,2,5,3,3,5,7,-1,-1,-1,-1,-1,-1,-1,7,9,5,7,8,9,3,11,2,-1,-1,-1,-1,-1,-1,-1,9,5,7,9,7,2,9,2,0,2,7,11,-1,-1,-1,-1,2,3,11,0,1,8,1,7,8,1,5,7,-1,-1,-1,-1,11,2,1,11,1,7,7,1,5,-1,-1,-1,-1,-1,-1,-1,9,5,8,8,5,7,10,1,3,10,3,11,-1,-1,-1,-1,5,7,0,5,0,9,7,11,0,1,0,10,11,10,0,-1,11,10,0,11,0,3,10,5,0,8,0,7,5,7,0,-1,11,10,5,7,11,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,10,6,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,3,5,10,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,0,1,5,10,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,8,3,1,9,8,5,10,6,-1,-1,-1,-1,-1,-1,-1,1,6,5,2,6,1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,6,5,1,2,6,3,0,8,-1,-1,-1,-1,-1,-1,-1,9,6,5,9,0,6,0,2,6,-1,-1,-1,-1,-1,-1,-1,5,9,8,5,8,2,5,2,6,3,2,8,-1,-1,-1,-1,2,3,11,10,6,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,11,0,8,11,2,0,10,6,5,-1,-1,-1,-1,-1,-1,-1,0,1,9,2,3,11,5,10,6,-1,-1,-1,-1,-1,-1,-1,5,10,6,1,9,2,9,11,2,9,8,11,-1,-1,-1,-1,6,3,11,6,5,3,5,1,3,-1,-1,-1,-1,-1,-1,-1,0,8,11,0,11,5,0,5,1,5,11,6,-1,-1,-1,-1,3,11,6,0,3,6,0,6,5,0,5,9,-1,-1,-1,-1,6,5,9,6,9,11,11,9,8,-1,-1,-1,-1,-1,-1,-1,5,10,6,4,7,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,3,0,4,7,3,6,5,10,-1,-1,-1,-1,-1,-1,-1,1,9,0,5,10,6,8,4,7,-1,-1,-1,-1,-1,-1,-1,10,6,5,1,9,7,1,7,3,7,9,4,-1,-1,-1,-1,6,1,2,6,5,1,4,7,8,-1,-1,-1,-1,-1,-1,-1,1,2,5,5,2,6,3,0,4,3,4,7,-1,-1,-1,-1,8,4,7,9,0,5,0,6,5,0,2,6,-1,-1,-1,-1,7,3,9,7,9,4,3,2,9,5,9,6,2,6,9,-1,3,11,2,7,8,4,10,6,5,-1,-1,-1,-1,-1,-1,-1,5,10,6,4,7,2,4,2,0,2,7,11,-1,-1,-1,-1,0,1,9,4,7,8,2,3,11,5,10,6,-1,-1,-1,-1,9,2,1,9,11,2,9,4,11,7,11,4,5,10,6,-1,8,4,7,3,11,5,3,5,1,5,11,6,-1,-1,-1,-1,5,1,11,5,11,6,1,0,11,7,11,4,0,4,11,-1,0,5,9,0,6,5,0,3,6,11,6,3,8,4,7,-1,6,5,9,6,9,11,4,7,9,7,11,9,-1,-1,-1,-1,10,4,9,6,4,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,10,6,4,9,10,0,8,3,-1,-1,-1,-1,-1,-1,-1,10,0,1,10,6,0,6,4,0,-1,-1,-1,-1,-1,-1,-1,8,3,1,8,1,6,8,6,4,6,1,10,-1,-1,-1,-1,1,4,9,1,2,4,2,6,4,-1,-1,-1,-1,-1,-1,-1,3,0,8,1,2,9,2,4,9,2,6,4,-1,-1,-1,-1,0,2,4,4,2,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,3,2,8,2,4,4,2,6,-1,-1,-1,-1,-1,-1,-1,10,4,9,10,6,4,11,2,3,-1,-1,-1,-1,-1,-1,-1,0,8,2,2,8,11,4,9,10,4,10,6,-1,-1,-1,-1,3,11,2,0,1,6,0,6,4,6,1,10,-1,-1,-1,-1,6,4,1,6,1,10,4,8,1,2,1,11,8,11,1,-1,9,6,4,9,3,6,9,1,3,11,6,3,-1,-1,-1,-1,8,11,1,8,1,0,11,6,1,9,1,4,6,4,1,-1,3,11,6,3,6,0,0,6,4,-1,-1,-1,-1,-1,-1,-1,6,4,8,11,6,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,10,6,7,8,10,8,9,10,-1,-1,-1,-1,-1,-1,-1,0,7,3,0,10,7,0,9,10,6,7,10,-1,-1,-1,-1,10,6,7,1,10,7,1,7,8,1,8,0,-1,-1,-1,-1,10,6,7,10,7,1,1,7,3,-1,-1,-1,-1,-1,-1,-1,1,2,6,1,6,8,1,8,9,8,6,7,-1,-1,-1,-1,2,6,9,2,9,1,6,7,9,0,9,3,7,3,9,-1,7,8,0,7,0,6,6,0,2,-1,-1,-1,-1,-1,-1,-1,7,3,2,6,7,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,3,11,10,6,8,10,8,9,8,6,7,-1,-1,-1,-1,2,0,7,2,7,11,0,9,7,6,7,10,9,10,7,-1,1,8,0,1,7,8,1,10,7,6,7,10,2,3,11,-1,11,2,1,11,1,7,10,6,1,6,7,1,-1,-1,-1,-1,8,9,6,8,6,7,9,1,6,11,6,3,1,3,6,-1,0,9,1,11,6,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,8,0,7,0,6,3,11,0,11,6,0,-1,-1,-1,-1,7,11,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,6,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,0,8,11,7,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,1,9,11,7,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,1,9,8,3,1,11,7,6,-1,-1,-1,-1,-1,-1,-1,10,1,2,6,11,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,2,10,3,0,8,6,11,7,-1,-1,-1,-1,-1,-1,-1,2,9,0,2,10,9,6,11,7,-1,-1,-1,-1,-1,-1,-1,6,11,7,2,10,3,10,8,3,10,9,8,-1,-1,-1,-1,7,2,3,6,2,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,0,8,7,6,0,6,2,0,-1,-1,-1,-1,-1,-1,-1,2,7,6,2,3,7,0,1,9,-1,-1,-1,-1,-1,-1,-1,1,6,2,1,8,6,1,9,8,8,7,6,-1,-1,-1,-1,10,7,6,10,1,7,1,3,7,-1,-1,-1,-1,-1,-1,-1,10,7,6,1,7,10,1,8,7,1,0,8,-1,-1,-1,-1,0,3,7,0,7,10,0,10,9,6,10,7,-1,-1,-1,-1,7,6,10,7,10,8,8,10,9,-1,-1,-1,-1,-1,-1,-1,6,8,4,11,8,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,6,11,3,0,6,0,4,6,-1,-1,-1,-1,-1,-1,-1,8,6,11,8,4,6,9,0,1,-1,-1,-1,-1,-1,-1,-1,9,4,6,9,6,3,9,3,1,11,3,6,-1,-1,-1,-1,6,8,4,6,11,8,2,10,1,-1,-1,-1,-1,-1,-1,-1,1,2,10,3,0,11,0,6,11,0,4,6,-1,-1,-1,-1,4,11,8,4,6,11,0,2,9,2,10,9,-1,-1,-1,-1,10,9,3,10,3,2,9,4,3,11,3,6,4,6,3,-1,8,2,3,8,4,2,4,6,2,-1,-1,-1,-1,-1,-1,-1,0,4,2,4,6,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,9,0,2,3,4,2,4,6,4,3,8,-1,-1,-1,-1,1,9,4,1,4,2,2,4,6,-1,-1,-1,-1,-1,-1,-1,8,1,3,8,6,1,8,4,6,6,10,1,-1,-1,-1,-1,10,1,0,10,0,6,6,0,4,-1,-1,-1,-1,-1,-1,-1,4,6,3,4,3,8,6,10,3,0,3,9,10,9,3,-1,10,9,4,6,10,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,9,5,7,6,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,3,4,9,5,11,7,6,-1,-1,-1,-1,-1,-1,-1,5,0,1,5,4,0,7,6,11,-1,-1,-1,-1,-1,-1,-1,11,7,6,8,3,4,3,5,4,3,1,5,-1,-1,-1,-1,9,5,4,10,1,2,7,6,11,-1,-1,-1,-1,-1,-1,-1,6,11,7,1,2,10,0,8,3,4,9,5,-1,-1,-1,-1,7,6,11,5,4,10,4,2,10,4,0,2,-1,-1,-1,-1,3,4,8,3,5,4,3,2,5,10,5,2,11,7,6,-1,7,2,3,7,6,2,5,4,9,-1,-1,-1,-1,-1,-1,-1,9,5,4,0,8,6,0,6,2,6,8,7,-1,-1,-1,-1,3,6,2,3,7,6,1,5,0,5,4,0,-1,-1,-1,-1,6,2,8,6,8,7,2,1,8,4,8,5,1,5,8,-1,9,5,4,10,1,6,1,7,6,1,3,7,-1,-1,-1,-1,1,6,10,1,7,6,1,0,7,8,7,0,9,5,4,-1,4,0,10,4,10,5,0,3,10,6,10,7,3,7,10,-1,7,6,10,7,10,8,5,4,10,4,8,10,-1,-1,-1,-1,6,9,5,6,11,9,11,8,9,-1,-1,-1,-1,-1,-1,-1,3,6,11,0,6,3,0,5,6,0,9,5,-1,-1,-1,-1,0,11,8,0,5,11,0,1,5,5,6,11,-1,-1,-1,-1,6,11,3,6,3,5,5,3,1,-1,-1,-1,-1,-1,-1,-1,1,2,10,9,5,11,9,11,8,11,5,6,-1,-1,-1,-1,0,11,3,0,6,11,0,9,6,5,6,9,1,2,10,-1,11,8,5,11,5,6,8,0,5,10,5,2,0,2,5,-1,6,11,3,6,3,5,2,10,3,10,5,3,-1,-1,-1,-1,5,8,9,5,2,8,5,6,2,3,8,2,-1,-1,-1,-1,9,5,6,9,6,0,0,6,2,-1,-1,-1,-1,-1,-1,-1,1,5,8,1,8,0,5,6,8,3,8,2,6,2,8,-1,1,5,6,2,1,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,3,6,1,6,10,3,8,6,5,6,9,8,9,6,-1,10,1,0,10,0,6,9,5,0,5,6,0,-1,-1,-1,-1,0,3,8,5,6,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,10,5,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,11,5,10,7,5,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,11,5,10,11,7,5,8,3,0,-1,-1,-1,-1,-1,-1,-1,5,11,7,5,10,11,1,9,0,-1,-1,-1,-1,-1,-1,-1,10,7,5,10,11,7,9,8,1,8,3,1,-1,-1,-1,-1,11,1,2,11,7,1,7,5,1,-1,-1,-1,-1,-1,-1,-1,0,8,3,1,2,7,1,7,5,7,2,11,-1,-1,-1,-1,9,7,5,9,2,7,9,0,2,2,11,7,-1,-1,-1,-1,7,5,2,7,2,11,5,9,2,3,2,8,9,8,2,-1,2,5,10,2,3,5,3,7,5,-1,-1,-1,-1,-1,-1,-1,8,2,0,8,5,2,8,7,5,10,2,5,-1,-1,-1,-1,9,0,1,5,10,3,5,3,7,3,10,2,-1,-1,-1,-1,9,8,2,9,2,1,8,7,2,10,2,5,7,5,2,-1,1,3,5,3,7,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,7,0,7,1,1,7,5,-1,-1,-1,-1,-1,-1,-1,9,0,3,9,3,5,5,3,7,-1,-1,-1,-1,-1,-1,-1,9,8,7,5,9,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,5,8,4,5,10,8,10,11,8,-1,-1,-1,-1,-1,-1,-1,5,0,4,5,11,0,5,10,11,11,3,0,-1,-1,-1,-1,0,1,9,8,4,10,8,10,11,10,4,5,-1,-1,-1,-1,10,11,4,10,4,5,11,3,4,9,4,1,3,1,4,-1,2,5,1,2,8,5,2,11,8,4,5,8,-1,-1,-1,-1,0,4,11,0,11,3,4,5,11,2,11,1,5,1,11,-1,0,2,5,0,5,9,2,11,5,4,5,8,11,8,5,-1,9,4,5,2,11,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,5,10,3,5,2,3,4,5,3,8,4,-1,-1,-1,-1,5,10,2,5,2,4,4,2,0,-1,-1,-1,-1,-1,-1,-1,3,10,2,3,5,10,3,8,5,4,5,8,0,1,9,-1,5,10,2,5,2,4,1,9,2,9,4,2,-1,-1,-1,-1,8,4,5,8,5,3,3,5,1,-1,-1,-1,-1,-1,-1,-1,0,4,5,1,0,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,4,5,8,5,3,9,0,5,0,3,5,-1,-1,-1,-1,9,4,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,11,7,4,9,11,9,10,11,-1,-1,-1,-1,-1,-1,-1,0,8,3,4,9,7,9,11,7,9,10,11,-1,-1,-1,-1,1,10,11,1,11,4,1,4,0,7,4,11,-1,-1,-1,-1,3,1,4,3,4,8,1,10,4,7,4,11,10,11,4,-1,4,11,7,9,11,4,9,2,11,9,1,2,-1,-1,-1,-1,9,7,4,9,11,7,9,1,11,2,11,1,0,8,3,-1,11,7,4,11,4,2,2,4,0,-1,-1,-1,-1,-1,-1,-1,11,7,4,11,4,2,8,3,4,3,2,4,-1,-1,-1,-1,2,9,10,2,7,9,2,3,7,7,4,9,-1,-1,-1,-1,9,10,7,9,7,4,10,2,7,8,7,0,2,0,7,-1,3,7,10,3,10,2,7,4,10,1,10,0,4,0,10,-1,1,10,2,8,7,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,9,1,4,1,7,7,1,3,-1,-1,-1,-1,-1,-1,-1,4,9,1,4,1,7,0,8,1,8,7,1,-1,-1,-1,-1,4,0,3,7,4,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,8,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,10,8,10,11,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,0,9,3,9,11,11,9,10,-1,-1,-1,-1,-1,-1,-1,0,1,10,0,10,8,8,10,11,-1,-1,-1,-1,-1,-1,-1,3,1,10,11,3,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,2,11,1,11,9,9,11,8,-1,-1,-1,-1,-1,-1,-1,3,0,9,3,9,11,1,2,9,2,11,9,-1,-1,-1,-1,0,2,11,8,0,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,2,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,3,8,2,8,10,10,8,9,-1,-1,-1,-1,-1,-1,-1,9,10,2,0,9,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,3,8,2,8,10,0,1,8,1,10,8,-1,-1,-1,-1,1,10,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,3,8,9,1,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,9,1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,3,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1]),Jt=(c,t=0,e=1)=>Math.min(e,Math.max(t,c)),vt=(c,t,e)=> {
  const i=Jt((e-c)/(t-c));
  return i*i*(3-2*i)
},L=(c,t,e)=> {
  const i=Math.max(e-Math.abs(c-t),0)/e;
  return Math.min(c,t)-i*i*e*.25
};
function Bt(c,t,e,i,s,n) {
  const a=c/i,r=t/s,o=e/n;
  return(Math.sqrt(a*a+r*r+o*o)-1)*Math.min(i,s,n)
}
function ye(c,t,e,i) {
  const s=Jt((t+.43)/1.65,-1,1),n=c-(.65-.57*s),a=e-(-.3-.43*s),r=.94+.13*s;
  return Bt(n,t+(i?.35:.45),a,(i?.65:1.06)*r,i?1.23:1.72,(i?.64:1.01)*r)
}
function qe(c,t,e,i) {
  const s=Jt((t+.26)/1.43,-1,1),n=c-(-.41-.42*s),a=e-(.57-.13*s),r=.88+.21*s;
  return Bt(n,t+(i?.2:.29),a,(i?1:1.24)*r,i?1.12:1.43,(i?.58:.81)*r)
}
const Ve=(c,t,e,i)=>Bt(c+1.03,t-1.06,e-.18,i?.52:.71,i?.59:.76,i?.54:.72),Xe=(c,t,e,i)=>Bt(c-.46,t-1.04,e+.83,i?.66:.84,i?.49:.68,i?.54:.71),Ei=c=>.52+.12*c;
function Ye(c,t,e) {
  const i=.23-.38*t+.032*t*t,s=(c-i)/.115,n=(t-Ei(c))/.105;
  return Math.max(Math.exp(-s*s)*vt(-.18,.68,e)*vt(.78,.42,t),Math.exp(-n*n)*.66*vt(.36,1.12,Math.abs(c)))
}
function Ti(c,t,e) {
  let i=L(ye(c,t,e,!1),qe(c,t,e,!1),.37);
  return i=L(i,Ve(c,t,e,!1),.23),i=L(i,Xe(c,t,e,!1),.23),i=L(i,Bt(c+.66,t-1.33+.22*(c+.66),e-.6,.39,.26,.35),.16),i=L(i,Bt(c-1.07,t-1.27-.33*(c-1.07),e+.2,.43,.24,.3),.15),i+.026*Ye(c,t,e)+.006*(Math.sin(c*11+t*7+e*3)+.52*Math.sin(e*17-c*9+t*5))
}
function ge(c,t,e) {
  const i=(t+.5)/1.1,s=(c+.55)/.8,n=(o,h,u,d)=>Math.exp(-(((c-o)/u)**2+((t-h)/d)**2)),a=-.23-.47*c+.22*Math.exp(-(((t+.52)/.95)**2))+.31*Math.exp(-s*s-i*i)+1.64*vt(1.31,1.99,t)+.97*n(-.26,1.2,.29,.6)+.29*n(.22,.99,.2,.54)+.15*n(-.94,.55,.42,.43),r=vt(-.89,-1.7,t);
  return e-(a*(1-r)+1.05*r)
}
const He=[[-1.03,1.04,.25,.31],[-.91,.56,.43,.34],[-.72,.14,.59,.32],[-.53,-.52,.73,.3]],Ze=[[.45,1.01,-.83,.3],[.65,.48,-.61,.34],[.77,0,-.4,.32],[.91,-.67,-.15,.31]],Ge=[[-1.16,1.12,.06,.31],[-1.35,1.68,-.04,.29],[-1.39,2.11,-.11,.27],[-1.43,2.59,-.14,.25]],ki=[[-1.22,.8,-.07,.32],[-1.38,.42,-.4,.3],[-1.44,-.02,-.57,.29],[-1.48,-.45,-.66,.28]],Je=[[-.57,-.42,.68,.3],[-.52,.25,.83,.3],[-.38,.74,.94,.27],[-.24,1.16,.92,.28],[-.05,1.64,.76,.3],[.03,2.03,.53,.29],[.08,2.11,.43,.265]],$e=[[.05,2.04,.37,.25],[.65,2.09,.19,.23],[1.24,1.98,-.02,.21],[1.81,1.83,-.18,.185]],Ri=[[.08,2.11,.43,.235],[.49,2.04,.29,.23],[.67,1.92,-.18,.23],[.52,1.92,-.66,.23],[.21,1.96,-.95,.23],[-.58,1.98,-.96,.22],[-1.25,1.94,-.92,.2],[-1.91,1.9,-.79,.185]],je=[[.71,-.28,-.25,.28],[.48,.4,-.18,.28],[.22,.96,.02,.265],[-.06,1.6,-.1,.29],[.08,2.25,-.28,.3],[.43,2.68,-.55,.31],[.96,2.65,-.91,.29],[1.28,2.27,-1.2,.27],[1.35,1.73,-1.31,.245]],Di=[[[.09,2.3,-.32,.16],[-.1,2.67,-.35,.145],[-.37,3.09,-.31,.13]],[[.44,2.64,-.56,.125],[.41,2.92,-.61,.105],[.36,3.21,-.63,.095]],[[.82,2.64,-.78,.135],[.86,2.91,-.9,.12],[.95,3.11,-.97,.1]]],Qe=[[[.65,1.2,-.88,.23],[1.2,1.39,-1.11,.205],[1.79,1.47,-1.25,.168]],[[.7,.9,-.94,.22],[1.28,.89,-1.24,.18],[1.77,.85,-1.34,.15]],[[.21,1.21,-1,.22],[-.49,1.46,-1.39,.195],[-1.22,1.56,-1.54,.16]],[[.22,.88,-1.04,.2],[-.49,.88,-1.43,.174],[-1.21,.79,-1.55,.15]]];
function Ii(c) {
  return new Fi(c.map(([t,e,i])=>new f(t,e,i)),!1,"centripetal")
}
function et(c,t,e=!0) {
  const i=Ii(c),s=Math.max(8,Math.ceil(i.getLength()*9)),n=[];
  for(let x=0;
  x<=s;
  x++) {
    const l=x/s,m=l*(c.length-1),p=Math.min(c.length-2,Math.floor(m)),y=i.getPoint(l);
    n.push([y.x,y.y,y.z,c[p][3]+(c[p+1][3]-c[p][3])*(m-p)])
  }
  const a=(x,l)=>x.slice(1).map((m,p)=> {
    const y=x[p],g=m[0]-y[0],_=m[1]-y[1],A=m[2]-y[2];
    return[y[0],y[1],y[2],g,_,A,1/(g*g+_*_+A*A),y[3]-l,m[3]-y[3]]
  }),r=n.at(-1),o=i.getTangent(1),h=o.clone().multiplyScalar(r[3]+.09),u=[...n,[r[0]+h.x,r[1]+h.y,r[2]+h.z,r[3]]],d=[0,1,2].flatMap(x=>[Math.min(...u.map(l=>l[x]-l[3]))-.24,Math.max(...u.map(l=>l[x]+l[3]))+.24]);
  return {
    outer:a(n,0),inner:a(e?u:n,t),bounds:d,end:r,axis:o,opening:e
  }
}
const be=[et(je,.065),...Di.map(c=>et(c,.052)),...Qe.map(c=>et(c,.054))],Me=[et(Ge,.055),et(ki,.055),et(Je,.059,!1),et($e,.054),et(Ri,.054)],Ke=[et(He,.015,!1),et(Ze,.015,!1)];
[...be.map((c,t)=>( {
  name:["降主动脉","头臂干","左颈总动脉","左锁骨下动脉","左上肺静脉","左下肺静脉","右上肺静脉","右下肺静脉"][t],side:"left",duct:c
})),...[0,1,3,4].map((c,t)=>( {
  name:["上腔静脉","下腔静脉","左肺动脉","右肺动脉"][t],side:"right",duct:Me[c]
}))].map(( {
  name:c,side:t,duct:e
})=>( {
  name:c,side:t,center:e.end.slice(0,3),axis:e.axis.toArray()
}));
function _e(c,t,e,i,s) {
  const n=c.bounds;
  if(t<n[0]||t>n[1]||e<n[2]||e>n[3]||i<n[4]||i>n[5])return .5;
  let a=1/0;
  for(const r of s?c.inner:c.outer) {
    const o=t-r[0],h=e-r[1],u=i-r[2],d=Jt((o*r[3]+h*r[4]+u*r[5])*r[6]),x=o-r[3]*d,l=h-r[4]*d,m=u-r[5]*d;
    a=Math.min(a,Math.sqrt(x*x+l*l+m*m)-r[7]-r[8]*d)
  }
  if(!s&&c.opening) {
    const r=(t-c.end[0])*c.axis.x+(e-c.end[1])*c.axis.y+(i-c.end[2])*c.axis.z;
    return-L(-a,-r,.024)
  }
  return a
}
function $t(c,t,e,i,s) {
  let n=.5;
  for(const a of c)n=L(n,_e(a,t,e,i,s),.065);
  return n
}
function Li(c,t,e) {
  const i=.49+.14*(c-.65)-.12*(e+.61),s=.56+.17*(c+.91)-.12*(e-.43),n=.011*Math.sin(c*17+t*8+e*5)*Math.sin(e*13-t*7)+.007*Math.sin(c*29-e*23+t*9),a=-L(-ye(c,t,e,!0)-n,i-.028-t,.077),r=-L(-Math.max(qe(c,t,e,!0)+n*1.45,-(ye(c,t,e,!0)-.145)),s-.026-t,.075);
  return {
    lv:a,rv:r,ra:-L(-Ve(c,t,e,!0),t-s-.024,.068),la:-L(-Xe(c,t,e,!0),t-i-.024,.068)
  }
}
function Ui(c,t,e) {
  const {
    lv:i,rv:s,ra:n,la:a
  }
  =Li(c,t,e),r=L(L(a,i,.08),_e(Ke[1],c,t,e,!0),.09),o=L(L(n,s,.07),_e(Ke[0],c,t,e,!0),.09);
  return {
    left:L(r,$t(be,c,t,e,!0),.087),right:L(o,$t(Me,c,t,e,!0),.085)
  }
}
function we(c,t,e) {
  const i=Ti(c,t,e),s=L($t(be,c,t,e,!1),$t(Me,c,t,e,!1),.035),n=L(i,s,.125), {
    left:a,right:r
  }
  =Ui(c,t,e),o=Math.min(a,r);
  return {
    solid:Math.max(n,-o),exterior:n,body:i,vessel:s,lumen:o,left:a,right:r
  }
}
const pt=c=>c.map(([t,e,i])=>[t,e,i]);
[...pt(Ge).reverse(),...pt(He)],[...pt(Je).slice(0,-1),...pt($e)],[...pt(Qe[0]).reverse(),...pt(Ze)],pt(je);
const vi=Ci,jt=Bi,Nt=c=>Math.max(0,Math.min(1,c)),Ae=(c,t)=> {
  const e=Math.max(.045-Math.abs(c-t),0)/.045;
  return Math.max(c,t)+e*e*.01125
},ti=[[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]],ft= {
  muscle:new tt("#9b463d"),base:new tt("#84332f"),fat:new tt("#c38b65"),section:new tt("#bd6a58"),inner:new tt("#8d3f39"),vein:new tt("#906060"),artery:new tt("#aa5248")
};
function Ni(c,t) {
  const e=Int32Array.from( {
    length:t
  },(r,o)=>o),i=new Int32Array(t),s=r=> {
    for(;
    r!==e[r];
    )e[r]=e[e[r]],r=e[r];
    return r
  };
  for(let r=0;
  r<c.length;
  r+=3) {
    const o=s(c[r]);
    e[s(c[r+1])]=o,e[s(c[r+2])]=o
  }
  let n=0;
  for(let r=0;
  r<t;
  r++) {
    const o=s(r);
    ++i[o]>i[n]&&(n=o)
  }
  const a=[];
  for(let r=0;
  r<c.length;
  r+=3)s(c[r])===n&&a.push(c[r],c[r+1],c[r+2]);
  return a
}
function Oi(c=.036) {
  const t=[-2.25,-2.35,-1.94],e=[2.22,3.44,1.65],[i,s,n]=e.map((x,l)=>Math.ceil((x-t[l])/c)+1),a=i*s,r=i*s*n,o=new Float32Array(r),h=new Float32Array(r),u=new Float32Array(r);
  for(let x=0,l=0;
  x<n;
  x++)for(let m=0;
  m<s;
  m++)for(let p=0;
  p<i;
  p++,l++) {
    const y=t[0]+p*c,g=t[1]+m*c,_=t[2]+x*c,A=we(y,g,_).solid,C=ge(y,g,_)*.79;
    o[l]=A,h[l]=Ae(A,C),u[l]=Ae(A,-C)
  }
  const d=(x,l)=> {
    const m=[],p=[],y=[],g=[],_=[],A=new Map,C=z=>[t[0]+z%i*c,t[1]+Math.floor(z/i)%s*c,t[2]+Math.floor(z/a)*c],M=(z,I,B)=> {
      const k=we(z,I,B).solid;
      return l?Ae(k,l*ge(z,I,B)*.79):k
    },S=new tt,w=(z,I)=> {
      const B=Math.min(z,I)*r+Math.max(z,I),k=A.get(B);
      if(k!==void 0)return k;
      const P=C(z),it=C(I),E=Nt(x[z]/(x[z]-x[I])),N=P[0]+E*(it[0]-P[0]),U=P[1]+E*(it[1]-P[1]),O=P[2]+E*(it[2]-P[2]),Q=.005,ei=M(N+Q,U,O)-M(N-Q,U,O),ii=M(N,U+Q,O)-M(N,U-Q,O),si=M(N,U,O+Q)-M(N,U,O-Q),ze=Math.hypot(ei,ii,si)||1,ni=m.length/3;
      m.push(N,U,O),p.push(ei/ze,ii/ze,si/ze);
      const yt=we(N,U,O),Qt=l?Nt(.5+(l*ge(N,U,O)*.79-yt.solid)/.044):0,Se=Nt(.5+(-yt.lumen-yt.exterior)/.05),Kt=Nt(.5+(yt.body-yt.vessel)/.22),Pi=yt.right<yt.left;
      return S.copy(ft.muscle).lerp(ft.base,Nt((U+.6)*.22+.14*Math.sin(O*2+N*3))),S.lerp(ft.fat,Ye(N,U,O)*.44*(1-Se)*(1-Kt)),S.lerp(Pi?ft.vein:ft.artery,Kt*.94),S.lerp(ft.inner,Se*(.82-Kt*.26)),S.lerp(ft.section,Qt),S.multiplyScalar(.96+.063*Math.sin(N*4+U*6+O*5)*Math.sin(U*7-O*4)+.024*Math.cos(U*16+N*11)),y.push(S.r,S.g,S.b),g.push(Qt,Se*(1-Qt),Kt*(1-Qt)),A.set(B,ni),ni
    },b=new Int32Array(8),R=new Int32Array(12);
    for(let z=1;
    z<n-2;
    z++)for(let I=1;
    I<s-2;
    I++)for(let B=1;
    B<i-2;
    B++) {
      const k=B+I*i+z*a;
      b[0]=k,b[1]=k+1,b[2]=k+1+i,b[3]=k+i,b[4]=k+a,b[5]=k+a+1,b[6]=k+a+i+1,b[7]=k+a+i;
      let P=0;
      for(let E=0;
      E<8;
      E++)x[b[E]]<0&&(P|=1<<E);
      if(P===0||P===255)continue;
      const it=vi[P];
      for(let E=0;
      E<12;
      E++)it&1<<E&&(R[E]=w(b[ti[E][0]],b[ti[E][1]]));
      for(let E=P*16;
      jt[E]!==-1;
      E+=3)_.push(R[jt[E]],R[jt[E+2]],R[jt[E+1]])
    }
    const T=new de;
    return T.setAttribute("position",new Lt(m,3)),T.setAttribute("normal",new Lt(p,3)),T.setAttribute("color",new Lt(y,3)),T.setAttribute("heartTissue",new Lt(g,3)),T.setIndex(l===-1?Ni(_,m.length/3):_),T.computeBoundingSphere(),T
  };
  return {
    intact:d(o,0),cut:d(h,1),lid:d(u,-1)
  }
}
new f(0,1,0);
try {
  const c=Oi(),t=[],e=Object.fromEntries(Object.entries(c).map(([i,s])=> {
    const n=r=>s.getAttribute(r).array,a= {
      position:n("position"),normal:n("normal"),color:n("color"),tissue:n("heartTissue"),index:s.getIndex().array
    };
    return t.push(...Object.values(a).map(r=>r.buffer)),s.dispose(),[i,a]
  }));
  self.postMessage( {
    data:e
  },t)
}
catch(c) {
  self.postMessage( {
    error:c instanceof Error?c.message:String(c)
  })
}
})();


