import {
  j as s
}
from"./index-DbRby0u2.js";
import {
  S as m,C as p
}
from"./SceneBoundary-6Tko3Ds7.js";
import {
  e as g,a as l,G as f,I as d,L as u,b,i as w,c as v,g as x,d as y,r as j
}
from"./lab-workspace-Cy8SAFjC.js";
import {
  h as k,b as o
}
from"./react-core-Dpr9Zc_A.js";
import"./three-core-Bg346pBp.js";
const h= {
  "resistance-motion": {
    coefficient:.05
  },"maxwell-wheel": {},"galileo-incline": {},"inertia-card": {},"inertia-cart": {
    speed:70,brake:100,coefficient:.1,strapped:0
  },"pulley-work": {
    pulleyMass:200,resistance:.6
  },"friction-measure": {
    mass:1e3,distance:25
  },"friction-board": {
    distance:30
  },"friction-stack": {
    distance:20
  },"rolling-friction": {
    distance:30
  },"action-reaction": {
    rangeB:20
  },"prism-pressure": {},"stacked-pressure": {},"equal-force-cut": {
    cut:40
  },"equal-pressure-cut": {
    cut:40
  },"liquid-pressure-demo": {},"shaped-vessels": {
    flare:60
  }
};
function S(e,a) {
  switch(e) {
    case"resistance-motion":return .65*j(a.speed/100,a.coefficient,a.mass/1e3).duration;
    case"maxwell-wheel":return .8*y(a.mass/1e3,a.radius/100,a.axle/1e3,a.drop/100).downTime;
    case"galileo-incline": {
      const i=x(a.height/100,a.angle);
      return i.rightStraightTime+.45*i.straightTime
    }
    case"inertia-card": {
      const i=v(a.speed,a.coefficient,a.mass/1e3,a.height/100);
      return i.releaseTime+.65*(i.landingTime-i.releaseTime)
    }
    case"inertia-cart": {
      const i=w(a.speed/100,a.brake/1e3,a.coefficient,a.mass/1e3,a.strapped===1),t=i.brakeStart+a.brake/1e3;
      return t+.6*(i.duration-t)
    }
    default:return 0
  }
}
function M(e) {
  if(e.environment==="physics-lab") {
    const t=e.camera.map((n,r)=>e.target[r]+(n-e.target[r])*.87);
    return {
      module: {
        ...e,camera:t
      },p:e.defaults,time:0
    }
  }
  if(e.environment==="geography") {
    const t=e.camera.map((r,c)=>e.target[c]+(r-e.target[c])*.88);
    return {
      module:b.has(e.id)? {
        ...e,camera:t
      }
      :e,p:e.defaults,time:e.id==="geo-erosion"?8:0
    }
  }
  if(e.environment==="biological") {
    const t= {
      "bio-mitosis": {
        stage:1
      },"bio-meiosis": {
        stage:0
      },"bio-dna-replication": {
        stage:2
      },"bio-protein": {
        stage:2,codon:2
      },"bio-plasmolysis": {
        stage:1
      },"bio-pigments": {
        stage:2
      },"bio-pcr": {
        stage:2
      },"bio-red-cell": {
        tonicity:1
      },"bio-heart": {
        part:3
      }
    };
    return {
      module: {
        ...e,camera:e.camera.map((n,r)=>e.target[r]+(n-e.target[r])*.88)
      },p: {
        ...e.defaults,...t[e.id]
      },time:0
    }
  }
  if(e.id.startsWith("bio-"))return {
    module:e,p:e.id==="bio-breathing"? {
      ...e.defaults,pull:65
    }
    :e.defaults,time:e.id==="bio-leaf-starch"?10:0
  };
  if(e.id.startsWith("chem-")) {
    const t= {
      "chem-oxygen":6,"chem-iron-burn":5,"chem-electrolysis":8,"chem-dust":4.8,"chem-reduction":7,"chem-golden-rain":9,"chem-elements":0,"chem-snake":9,"chem-air-oxygen":10,"chem-fountain":7,"chem-water-smoke":5,"chem-co2":7,"chem-copper-mass":10,"chem-extinguisher":8,"chem-atomic-structure":0,"chem-equation-balance":0,"chem-wax-melting":8,"chem-lime-aging":7,"chem-iodine-sublimation":8,"chem-peroxide-co2":8,"chem-co2-fountain":8,"chem-carbon-sulfuric":8,"chem-barium-neutralization":8,"chem-hcl-fountain":8,"chem-zinc-fountain":8,"chem-naoh-aging":8,"chem-sulfate-test":8,"chem-ammonia-preparation":8,"chem-alcohol-flame":6,"chem-sulfuric-dilution":8,"chem-charcoal-burning":6,"chem-gold-foil":5,"chem-airtightness":8,"chem-co2-funnel":8,"chem-hydrogen-water":8,"chem-chlorate-oxygen":8,"chem-candle-observation":6,"chem-acid-base-salt":8,"chem-metal-activity":8,"chem-sulfur-burning":6,"chem-hydrogen-peroxide":8,"chem-oxygen-support":6,"chem-water-hardness":8,"chem-simple-distillation":8,"chem-distillation-apparatus":8
    };
    return {
      module:e,p:e.id==="chem-equation-balance"? {
        ...e.defaults,b:2,d:2
      }
      :e.defaults,time:t[e.id]??0
    }
  }
  if(Object.hasOwn(h,e.id)) {
    const t= {
      ...e.defaults,...h[e.id]
    };
    return {
      module:e.id==="liquid-pressure-demo"? {
        ...e,camera:e.camera.map((r,c)=>e.target[c]+(r-e.target[c])*1.08)
      }
      :e,p:t,time:S(e.id,t)
    }
  }
  const a= {
    ...e,target:[.5,e.target[1],0],camera:[.5+(e.camera[0]-e.target[0])*.82,e.target[1]+(e.camera[1]-e.target[1])*.82,e.camera[2]*.82]
  },i=e.id==="ammeter"? {
    ...e.defaults,closed:1
  }
  :e.id==="balance"? {
    ...e.defaults,weights:135,rider:2
  }
  :e.id==="prism"? {
    ...e.defaults,glass:1
  }
  :e.id==="circuit"? {
    ...e.defaults,wires:3,closed:1
  }
  :e.id==="lamp-power"? {
    ...e.defaults,voltage:2.5,rheostat:0,closed:1
  }
  :e.defaults;
  return {
    module:a,p:i,time:e.id==="piston-pump"?e.defaults.period/4:0
  }
}
function T( {
  module:e,standalone:a
}) {
  const i=o.useMemo(()=>M(e),[e]),t=o.useRef(i.time),n=e.environment==="physics-lab"?["high-phys-projectile","high-phys-momentum","high-phys-interference"].includes(e.id):e.environment!=="geography";
  return s.jsx("div", {
    className:(a?"standalone-preview":"scene-preview")+" actual-experiment-preview","aria-label":e.model,children:s.jsx(u, {
      module:i.module,p:i.p,running:!1,time:t,duration:1/0,cameraKey:0,guides:n,change:()=> {},release:()=> {},onTime:()=> {},onComplete:()=> {}
    })
  })
}
function E( {
  kind:e,standalone:a=!1
}) {
  const i=k(),t=e||i.kind||"pendulum",n=t==="pendulum"?1.7:1.2,r=g[t.replace(/-v\d+$/,"")];
  return r?s.jsx(T, {
    module:r,standalone:a
  },r.id):s.jsx("div", {
    className:a?"standalone-preview":"scene-preview",children:s.jsx(m, {
      children:s.jsxs(p, {
        shadows:!0,frameloop:"demand",dpr:1.5,gl: {
          preserveDrawingBuffer:!0
        },camera: {
          position:[4,3.3,7.8],fov:34
        },onCreated:( {
          camera:c
        })=>c.lookAt(0,n,0),children:[s.jsx("color", {
          attach:"background",args:["#101115"]
        }),s.jsx("fog", {
          attach:"fog",args:["#101115",10,28]
        }),s.jsx(l, {}),s.jsx(f, {}),s.jsx(d, {
          kind:t
        })]
      })
    })
  })
}
export {
  E as default,M as getExperimentPreview
};


