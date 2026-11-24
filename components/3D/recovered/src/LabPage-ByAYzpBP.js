import {
  c as x,j as e,u as ge,a as B,L as ke,A as ce,f as fe,g as Ne,h as we,P as Ce,i as Se
}
from"./index-DbRby0u2.js";
import {
  b as a,h as ze,L as Y
}
from"./react-core-Dpr9Zc_A.js";
import {
  m as Le,e as oe,p as le,L as Me
}
from"./lab-workspace-Cy8SAFjC.js";
import"./SceneBoundary-6Tko3Ds7.js";
import"./three-core-Bg346pBp.js";
const re=x("BookOpen",[["path", {
  d:"M12 7v14",key:"1akyts"
}
],["path", {
  d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",key:"ruj8y"
}
]]);
const Ee=x("Camera",[["path", {
  d:"M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z",key:"1tc9qg"
}
],["circle", {
  cx:"12",cy:"13",r:"3",key:"1vg3eu"
}
]]);
const Re=x("ChevronDown",[["path", {
  d:"m6 9 6 6 6-6",key:"qrunsl"
}
]]);
const Fe=x("ChevronUp",[["path", {
  d:"m18 15-6-6-6 6",key:"153udz"
}
]]);
const Pe=x("Download",[["path", {
  d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"
}
],["polyline", {
  points:"7 10 12 15 17 10",key:"2ggqvy"
}
],["line", {
  x1:"12",x2:"12",y1:"15",y2:"3",key:"1vk2je"
}
]]);
const Te=x("Maximize",[["path", {
  d:"M8 3H5a2 2 0 0 0-2 2v3",key:"1dcmit"
}
],["path", {
  d:"M21 8V5a2 2 0 0 0-2-2h-3",key:"1e4gt3"
}
],["path", {
  d:"M3 16v3a2 2 0 0 0 2 2h3",key:"wsl5sc"
}
],["path", {
  d:"M16 21h3a2 2 0 0 0 2-2v-3",key:"18trek"
}
]]);
const Ie=x("Minimize",[["path", {
  d:"M8 3v3a2 2 0 0 1-2 2H3",key:"hohbtr"
}
],["path", {
  d:"M21 8h-3a2 2 0 0 1-2-2V3",key:"5jw1f3"
}
],["path", {
  d:"M3 16h3a2 2 0 0 1 2 2v3",key:"198tvr"
}
],["path", {
  d:"M16 21v-3a2 2 0 0 1 2-2h3",key:"ph8mxp"
}
]]);
const Ve=x("MousePointer2",[["path", {
  d:"M4.037 4.688a.495.495 0 0 1 .651-.651l16 6.5a.5.5 0 0 1-.063.947l-6.124 1.58a2 2 0 0 0-1.438 1.435l-1.579 6.126a.5.5 0 0 1-.947.063z",key:"edeuup"
}
]]);
const q=x("Pause",[["rect", {
  x:"14",y:"4",width:"4",height:"16",rx:"1",key:"zuxfzm"
}
],["rect", {
  x:"6",y:"4",width:"4",height:"16",rx:"1",key:"1okwgv"
}
]]);
const X=x("Play",[["polygon", {
  points:"6 3 20 12 6 21 6 3",key:"1oa8hb"
}
]]);
const Ue=x("RotateCcw",[["path", {
  d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"
}
],["path", {
  d:"M3 3v5h5",key:"1xhq8a"
}
]]);
const De=x("Share2",[["circle", {
  cx:"18",cy:"5",r:"3",key:"gq8acd"
}
],["circle", {
  cx:"6",cy:"12",r:"3",key:"w7nqdw"
}
],["circle", {
  cx:"18",cy:"19",r:"3",key:"1xt0gg"
}
],["line", {
  x1:"8.59",x2:"15.42",y1:"13.51",y2:"17.49",key:"47mynk"
}
],["line", {
  x1:"15.41",x2:"8.59",y1:"6.51",y2:"10.49",key:"1n3mei"
}
]]);
const qe=x("Trash2",[["path", {
  d:"M3 6h18",key:"d0wm0j"
}
],["path", {
  d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",key:"4alrt4"
}
],["path", {
  d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",key:"v07s0e"
}
],["line", {
  x1:"10",x2:"10",y1:"11",y2:"17",key:"1uufr5"
}
],["line", {
  x1:"14",x2:"14",y1:"11",y2:"17",key:"xtxkd"
}
]]);
function Be( {
  p:l
}) {
  const t=a.useRef(null);
  return a.useEffect(()=> {
    const c=Le(l);
    t.current?.getContext("2d")?.drawImage(c.image,0,0,192,192),c.dispose()
  },[l.object,l.focal,l.screen]),e.jsx("canvas", {
    ref:t,width:192,height:192,"aria-label":"光屏成像示意"
  })
}
function $e(l) {
  const t=a.useRef(crypto.randomUUID()),c=a.useRef(null),g=a.useRef(0),[r,d]=a.useState("");
  return a.useEffect(()=> {
    if(!l)return;
    let j=!1,n,p=document.visibilityState==="visible";
    const m=(P=p)=> {
      c.current&&B("/visits/"+c.current, {
        type:"heartbeat",active:P
      }).catch(()=>d("使用记录暂时未同步，实验操作不受影响。"))
    },k=()=> {
      m(p),p=document.visibilityState==="visible"
    },M=()=> {
      c.current&&fetch("/api/visits/"+c.current, {
        method:"POST",credentials:"same-origin",headers: {
          "Content-Type":"application/json"
        },body:JSON.stringify( {
          type:"heartbeat",active:p
        }),keepalive:!0
      }).catch(()=> {})
    };
    return Promise.resolve().then(async()=> {
      if(!j)try {
        const P=await B("/visits", {
          experimentId:l,visitorId:Se(),eventId:t.current
        });
        if(j)return;
        c.current=P.visitId,n=setInterval(()=>m(document.visibilityState==="visible"),15e3)
      }
      catch {
        j||d("使用记录暂时未同步，实验操作不受影响。")
      }
    }),document.addEventListener("visibilitychange",k),window.addEventListener("pagehide",M),()=> {
      j=!0,clearInterval(n),M(),c.current=null,document.removeEventListener("visibilitychange",k),window.removeEventListener("pagehide",M)
    }
  },[l]), {
    interact:a.useCallback(()=> {
      !c.current||Date.now()-g.current<500||(g.current=Date.now(),B("/visits/"+c.current, {
        type:"interaction",active:document.visibilityState==="visible"
      }).catch(()=>d("使用记录暂时未同步，实验操作不受影响。")))
    },[]),notice:r
  }
}
function We() {
  const {
    id:l
  }
  =ze(), {
    user:t,ready:c,openLogin:g
  }
  =ge(),[r,d]=a.useState(null),[w,j]=a.useState(null),[n,p]=a.useState(!0);
  return a.useEffect(()=> {
    if(!c)return;
    let m=!0;
    return p(!0),d(null),j(null),B("/experiments/"+l).then(k=> {
      m&&d(k.experiment)
    }).catch(k=> {
      m&&j(k)
    }).finally(()=> {
      m&&p(!1)
    }),()=> {
      m=!1
    }
  },[l,t?.id,c]),n?e.jsx(ke, {}):w||!r?e.jsxs("div", {
    className:"lab-access",children:[e.jsxs(Y, {
      className:"back-link",to:"/experiments",children:[e.jsx(ce, {
        size:18
      }),"返回实验广场"]
    }),e.jsxs("div", {
      className:"empty-state",children:[e.jsx(fe, {
        size:35
      }),e.jsx("h1", {
        children:w?.status===401?"登录，继续这次探索":"实验暂不可用"
      }),e.jsx("p", {
        children:w?.message||"没有找到这个实验。"
      }),w?.status===401?e.jsxs(e.Fragment, {
        children:[e.jsx("p", {
          children:"所有实验免费，登录后即可体验。"
        }),e.jsxs("button", {
          className:"button primary",onClick:()=>g("/experiment/"+l),children:["邮箱登录",e.jsx(Ne, {
            size:18
          })]
        })]
      }):e.jsx(Y, {
        className:"button outline",to:"/experiments",children:"查看其他实验"
      })]
    })]
  }):oe[r.scene||""]?e.jsx(He, {
    experiment:r
  },r.id):e.jsx("div", {
    className:"empty-state",children:"实验模块尚未接入"
  })
}
function He( {
  experiment:l
}) {
  const t=oe[l.scene],[c,g]=a.useState( {
    ...t.defaults
  }),[r,d]=a.useState(!1),[w,j]=a.useState(0),[n,p]=a.useState(0),[m,k]=a.useState(t.guideInitiallyExpanded??!0),[M,P]=a.useState(!1),[E,Z]=a.useState([]),[V,T]=a.useState(""),[$,de]=a.useState(!0),[H,_]=a.useState(0),[O,A]=a.useState(!1),[b,ee]=a.useState(null),[C,se]=a.useState(null),te=a.useRef(null),S=a.useRef(0), {
    interact:y,notice:ae
  }
  =$e(l.id),f=t.id==="pendulum",ue=t.id==="lens",o=t.simulation,R=t.demonstration,N=t.parameterRun,U=C?.animation.sample(n),u=U? {
    ...c,...U.parameters
  }
  :c,z=C?.kind==="configured",K=N?.positionField,ne=z&&K? {
    [K]:u[K]
  }
  :void 0,G=z? {
    ...c,...ne
  }
  :u,J=U?.caption||(n>0||r?o?.caption?.(n):void 0),W=o?o.result(u,n):t.result(u);
  a.useEffect(()=> {
    const s=()=>P(!!document.fullscreenElement);
    return document.addEventListener("fullscreenchange",s),()=>document.removeEventListener("fullscreenchange",s)
  },[]),a.useEffect(()=> {
    if(!V)return;
    const s=setTimeout(()=>T(""),3500);
    return()=>clearTimeout(s)
  },[V]);
  const F=()=> {
    S.current=0,p(0),d(!1),A(!1),ee(null),se(null)
  },D=(s,i,v)=> {
    g(L=>( {
      ...L,...N?ne:U?.parameters,...v,[s]:i
    })),F(),y()
  },ie=s=> {
    g(i=>( {
      ...N?i:t.defaults,...s
    })),F(),y()
  },h=C?.animation.duration??(O?10*le(u.length,u.gravity):o?o.duration(u):1/0),he=()=> {
    d(!1),A(!1),ee(S.current),J||T(f?"10 次全振动计时完成，可以记录数据":"本次实验完成，可以记录数据")
  },Q=s=> {
    if(C?.kind===s&&S.current<h)d(!r);
    else {
      const i=s==="configured"?N?.create(c):R;
      if(!i)return;
      F(),se( {
        kind:s,animation:i
      }),d(!0)
    }
    y()
  },me=()=> {
    if(R) {
      Q("example");
      return
    }
    r?d(!1):(S.current>=h&&F(),d(!0)),y()
  },xe=r?"暂停":n>0&&n<h?"继续":n>=h&&(R||o?.caption)?"重播演示":R?"自动演示":o?.label,pe=z?r?"暂停本次实验":n>=h?"重跑当前参数":"继续本次实验":"按当前参数运行",je=C?.kind!=="example"?"示范案例":r?"暂停示范":n>=h?"重播示范":"继续示范",be=z?n>=h?"实验观察完成":r?"按当前参数运行中":"实验已暂停":n>=h?"演示完成":r?N?"示范案例 · 预设参数":"自动演示":"演示已暂停",ye=()=> {
    Z(s=>[...s, {
      values:o?o.record(u,n):t.record(u,b)
    }
    ]),y()
  },ve=()=> {
    const s=I=>'"'+I.replaceAll('"','""')+'"',i="\uFEFF"+[t.headers,...E.map(I=>I.values)].map(I=>I.map(s).join(",")).join(`\r
`),v=URL.createObjectURL(new Blob([i], {
      type:"text/csv;charset=utf-8"
    })),L=document.createElement("a");
    L.href=v,L.download=l.title+"-实验记录.csv",L.click(),setTimeout(()=>URL.revokeObjectURL(v),1e3),y()
  };
  return e.jsxs("div", {
    className:"lab-page teaching-lab",ref:te,children:[e.jsxs("header", {
      className:"lab-header",children:[e.jsxs(Y, {
        className:"back-link",to:"/experiments?"+new URLSearchParams( {
          subject:l.subject,stage:l.stage
        }).toString(),children:[e.jsx(ce, {
          size:18
        }),"实验广场"]
      }),e.jsx("h1", {
        children:l.title
      }),e.jsxs("div", {
        className:"lab-header-tools",children:[e.jsx(we, {
          experiment:l
        }),e.jsx("button", {
          className:"icon-button","aria-label":"复制实验链接",onClick:async()=> {
            try {
              await navigator.clipboard.writeText(location.href),T("实验链接已复制")
            }
            catch {
              T("可以复制浏览器地址栏中的链接")
            }
          },children:e.jsx(De, {
            size:17
          })
        }),e.jsx("button", {
          className:"icon-button","aria-label":M?"退出全屏":"全屏",onClick:async()=> {
            try {
              document.fullscreenElement?await document.exitFullscreen():await te.current?.requestFullscreen()
            }
            catch {
              T("当前浏览器无法进入全屏")
            }
          },children:M?e.jsx(Ie, {
            size:18
          }):e.jsx(Te, {
            size:18
          })
        })]
      })]
    }),e.jsxs("main", {
      className:"lab-layout",children:[e.jsxs("section", {
        className:"lab-viewport","aria-label":"3D 实验场景",children:[e.jsx(Me, {
          module:t,p:u,time:S,running:r,duration:h,cameraKey:w,guides:$,change:D,release:()=> {
            (f||o)&&(S.current>=h&&(S.current=0,p(0)),d(!0),y())
          },onTime:p,onComplete:he
        }),e.jsxs("div", {
          className:"experiment-ident",children:[e.jsxs("span", {
            children:[ {
              primary:"小学",junior:"初中",high:"高中",university:"大学"
            }
            [l.stage], {
              physics:"物理",chemistry:"化学",biology:"生物",geography:"地理"
            }
            [l.subject]," / ",l.topic]
          }),e.jsx("strong", {
            children:t.model
          })]
        }),e.jsxs("section", {
          className:`experiment-guide ${m?"is-expanded":"is-collapsed"}`,"aria-label":"原理与步骤",children:[e.jsxs("button", {
          className:"guide-toggle","aria-expanded":m,"aria-controls":"experiment-guide-content",onClick:()=>k(s=>!s),children:[e.jsx(re, {
            size:17
          }),e.jsx("span", {
            children:"原理与步骤"
          }),e.jsx("small", {
            children:m?"收起":"展开"
          }),m?e.jsx(Fe, {
            size:15
          }):e.jsx(Re, {
            size:15
          })]
        }),m&&e.jsxs("div", {
          className:"guide-content",id:"experiment-guide-content",children:[e.jsx("h2", {
            children:"实验原理"
          }),e.jsx("p", {
            className:"guide-principle",children:t.principle
          }),e.jsxs("div", {
            className:"guide-steps-heading",children:[e.jsx("h2", {
              children:"操作步骤"
            }),e.jsxs("span", {
              children:[H+1," / ",t.steps.length]
            })]
          }),e.jsx("ol", {
            className:"guide-steps",children:t.steps.map((s,i)=>e.jsx("li", {
              children:e.jsxs("button", {
                className:H===i?"active":"","aria-current":H===i?"step":void 0,"aria-label":`操作步骤 ${i+1}：${s}`,onClick:()=>_(i),children:[e.jsx("span", {
              className:"guide-step-number",children:i+1
            }),e.jsx("span", {
              children:s
            })]
          })
        },s))
      }),e.jsxs("details", {
        className:"guide-model-note",children:[e.jsx("summary", {
          children:"模型说明"
        }),e.jsx("p", {
          children:t.limitation
        })]
      })]
    })]
  }),(f||o&&!o.caption)&&e.jsxs("div", {
    className:"simulation-clock",children:[e.jsx("span", {
      children:O?"正在计时 10 次全振动":o?.clockLabel||"仿真时钟"
    }),e.jsxs("strong", {
      children:[n.toFixed(2)," ",e.jsx("small", {
        children:"s"
      })]
    }),e.jsx("span", {
      children:f?`${Math.floor((n+1e-8)/le(u.length,u.gravity))} 次全振动${b!==null?" · 已完成计时":""}`:n>=h?o?.endLabel||"运动结束":r?o?.runningLabel||"运动中":"等待 / 暂停"
})]
}),ue&&e.jsxs("div", {
  className:"lens-screen-inset","aria-label":"光屏正视图",children:[e.jsxs("span", {
    children:["光屏正视 · ",u.screen," cm"]
  }),e.jsx(Be, {
    p:u
  }),e.jsx("small", {
    children:"与场景共用成像模型"
  })]
}),J&&e.jsxs("div", {
  className:"geo-demo-strip",children:[e.jsxs("div", {
    children:[e.jsx("span", {
      children:be
    }),e.jsxs("time", {
      children:[n.toFixed(1)," / ",h," s"]
    })]
  }),e.jsx("p", {
    "aria-live":"polite",children:J
  }),e.jsx("progress", {
    "aria-label":z?"本次实验播放进度":"演示进度",max:h,value:n
  })]
}),e.jsxs("div", {
  className:N?"viewport-toolbar has-parameter-run":"viewport-toolbar",children:[N?e.jsxs(e.Fragment, {
    children:[e.jsxs("button", {
      className:"play-button",onClick:()=>Q("configured"),children:[z&&r?e.jsx(q, {
        size:18
      }):e.jsx(X, {
        size:18
      }),e.jsx("span", {
        children:pe
      })]
    }),R&&e.jsxs("button", {
      onClick:()=>Q("example"),children:[C?.kind==="example"&&r?e.jsx(q, {
        size:17
      }):e.jsx(re, {
        size:17
      }),e.jsx("span", {
        children:je
      })]
    })]
  }):(R||o)&&e.jsxs("button", {
    className:"play-button",onClick:me,children:[r?e.jsx(q, {
      size:18
    }):e.jsx(X, {
      size:18
    }),e.jsx("span", {
      children:xe
    })]
  }),f&&e.jsxs("button", {
    className:"play-button",disabled:u.angle===0,onClick:()=> {
      b!==null?(F(),d(!0)):d(s=>!s),y()
    },children:[r?e.jsx(q, {
      size:18
    }):e.jsx(X, {
      size:18
    }),e.jsx("span", {
      children:r?"暂停":n>0&&b===null?"继续":"释放摆球"
    })]
  }),e.jsxs("button", {
    onClick:()=> {
      ie(t.defaults),_(0)
    },children:[e.jsx(Ue, {
      size:17
    }),"重置器材"]
  }),e.jsxs("button", {
    onClick:()=>j(s=>s+1),children:[e.jsx(Ee, {
      size:17
    }),"恢复视角"]
  }),e.jsx("button", {
    "aria-pressed":$,onClick:()=>de(s=>!s),children:$?"隐藏辅助线":"显示辅助线"
  })]
}),e.jsxs("div", {
  className:"viewport-hint",children:[e.jsx(Ve, {
    size:14
  }),"空白处拖动旋转 · 滚轮缩放 · 右键平移"]
})]
}),e.jsxs("aside", {
  className:"lab-panel",children:[e.jsxs("section", {
    className:"panel-section",children:[e.jsxs("div", {
      className:"panel-title",children:[e.jsx("h2", {
        children:"探索任务"
      }),e.jsx("span", {
        children:"交互实验"
      })]
    }),e.jsx("p", {
      className:"lab-goal",children:t.goal
    }),N&&e.jsx("p", {
      className:"parameter-run-note",children:C?.kind==="example"?"正在查看预设案例。点击「按当前参数运行」可回到你自己的设置。":z?"本次按下方设定运行，记录取当前画面的读数。":"调整下方参数，再点击「按当前参数运行」观察结果。"
    }),e.jsx("div", {
      className:"experiment-presets",children:t.presets.map(s=>e.jsx("button", {
        onClick:()=>ie(s.values),children:s.label
      },s.label))
    }),t.fields.map(s=>s.options?e.jsxs("fieldset", {
      className:"lab-choice",children:[e.jsx("legend", {
        children:s.label
      }),e.jsx("div", {
        children:s.options.map(i=>e.jsx("button", {
          "aria-pressed":G[s.key]===i.value,onClick:()=>D(s.key,i.value),children:i.label
        },i.value))
      })]
    },s.key):e.jsxs("label", {
      className:"lab-field",children:[e.jsxs("span", {
        children:[s.label,e.jsxs("span", {
          className:"numeric-value",children:[e.jsx("input", {
            type:"number","aria-label":s.label+"数值",min:s.min,max:s.max,step:s.step,value:Number(G[s.key].toFixed(3)),onChange:i=> {
              const v=Number(i.target.value);
              Number.isFinite(v)&&D(s.key,Math.max(s.min,Math.min(s.max,Math.round(v/s.step)*s.step)))
            }
          }),e.jsx("small", {
            children:s.unit
          })]
        })]
      }),e.jsx("input", {
        type:"range","aria-label":s.label,min:s.min,max:s.max,step:s.step,value:G[s.key],onChange:i=>D(s.key,Number(i.target.value))
      })]
    },s.key)),e.jsxs("div", {
      className:"lab-result",children:[e.jsx("span", {
        children:W.title
      }),e.jsx("strong", {
        "data-testid":"experiment-result",children:W.value
      }),W.details.map(s=>e.jsx("p", {
        children:s
      },s))]
    }),f&&e.jsxs(e.Fragment, {
      children:[e.jsx("button", {
        className:"button outline full measure-button",disabled:u.angle===0||O,onClick:()=> {
          F(),A(!0),d(!0),y()
        },children:"计时 10 次全振动"
      }),e.jsx("p", {
        className:"record-note",children:u.angle===0?"摆角为 0°，请先拉开摆球":b===null?"计时期间可暂停；改变参数后需重新计时":`仿真计时 ${b.toFixed(3)} s，周期 ${(b/10).toFixed(3)} s`
  })]
})]
}),e.jsxs("section", {
  className:"panel-section observations",children:[e.jsxs("div", {
    className:"panel-title",children:[e.jsx("h2", {
      children:"实验记录"
    }),e.jsxs("span", {
      children:[E.length," 组"]
    })]
  }),e.jsxs("button", {
    className:"button outline full record-button",onClick:ye,disabled:E.length>=100||f&&b===null||!!(o&&n<h),children:[e.jsx(Ce, {
      size:17
    }),f&&b===null?"完成 10 次计时后记录":o&&n<h?o.recordPendingLabel||"运动完成后记录":"记录当前数据"]
  }),e.jsx("div", {
    className:"records-table",children:e.jsxs("table", {
      children:[e.jsx("thead", {
        children:e.jsx("tr", {
          children:t.headers.map(s=>e.jsx("th", {
            children:s
          },s))
        })
      }),e.jsx("tbody", {
        children:E.length?E.map((s,i)=>e.jsx("tr", {
          children:s.values.map((v,L)=>e.jsx("td", {
            children:v
          },L))
        },i)):e.jsx("tr", {
          children:e.jsx("td", {
            colSpan:t.headers.length,className:"no-records",children:"调整条件，记录你的第一组观察"
          })
        })
      })]
    })
  }),E.length>0&&e.jsxs("div", {
    className:"record-actions",children:[e.jsxs("button", {
      onClick:ve,children:[e.jsx(Pe, {
        size:14
      }),"导出 CSV"]
    }),e.jsxs("button", {
      onClick:()=>Z([]),children:[e.jsx(qe, {
        size:14
      }),"清空"]
    })]
  }),e.jsx("p", {
    className:"record-note",children:"记录保留在本次页面中。数据来自理想模型，刷新前可导出保存。"
  })]
})]
})]
}),(V||ae)&&e.jsx("div", {
  role:"status",className:"toast",children:V||ae
})]
})
}
export {
  We as default
};


