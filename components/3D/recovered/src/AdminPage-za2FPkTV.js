import {
  c as A,a as V,j as e,S as _,L as D,D as H,s as $,b as L,E as K,F as X,C as Y,u as ee,d as se,A as te,V as ae,e as B
}
from"./index-DbRby0u2.js";
import {
  b as i,L as I
}
from"./react-core-Dpr9Zc_A.js";
const ie=A("ChartNoAxesCombined",[["path", {
  d:"M12 16v5",key:"zza2cw"
}
],["path", {
  d:"M16 14v7",key:"1g90b9"
}
],["path", {
  d:"M20 10v11",key:"1iqoj0"
}
],["path", {
  d:"m22 3-8.646 8.646a.5.5 0 0 1-.708 0L9.354 8.354a.5.5 0 0 0-.707 0L2 15",key:"1fw8x9"
}
],["path", {
  d:"M4 18v3",key:"1yp0dc"
}
],["path", {
  d:"M8 14v7",key:"n3cwzv"
}
]]);
const ne=A("Check",[["path", {
  d:"M20 6 9 17l-5-5",key:"1gmf2c"
}
]]);
const T=A("ExternalLink",[["path", {
  d:"M15 3h6v6",key:"1q9fwt"
}
],["path", {
  d:"M10 14 21 3",key:"gplh6r"
}
],["path", {
  d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",key:"a6xqqp"
}
]]);
const le=A("Inbox",[["polyline", {
  points:"22 12 16 12 14 15 10 15 8 12 2 12",key:"o97t9d"
}
],["path", {
  d:"M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z",key:"oot6mr"
}
]]);
const ce=A("Lightbulb",[["path", {
  d:"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5",key:"1gvzjb"
}
],["path", {
  d:"M9 18h6",key:"x1upvd"
}
],["path", {
  d:"M10 22h4",key:"ceow96"
}
]]);
const Q=A("RefreshCw",[["path", {
  d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",key:"v9h5vc"
}
],["path", {
  d:"M21 3v5h-5",key:"1q7to0"
}
],["path", {
  d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",key:"3uifl3"
}
],["path", {
  d:"M8 16H3v5",key:"1cv678"
}
]]);
const re=A("SlidersHorizontal",[["line", {
  x1:"21",x2:"14",y1:"4",y2:"4",key:"obuewd"
}
],["line", {
  x1:"10",x2:"3",y1:"4",y2:"4",key:"1q6298"
}
],["line", {
  x1:"21",x2:"12",y1:"12",y2:"12",key:"1iu8h1"
}
],["line", {
  x1:"8",x2:"3",y1:"12",y2:"12",key:"ntss68"
}
],["line", {
  x1:"21",x2:"16",y1:"20",y2:"20",key:"14d8ph"
}
],["line", {
  x1:"12",x2:"3",y1:"20",y2:"20",key:"m0wm8r"
}
],["line", {
  x1:"14",x2:"14",y1:"2",y2:"6",key:"14e1ph"
}
],["line", {
  x1:"8",x2:"8",y1:"10",y2:"14",key:"1i6ji0"
}
],["line", {
  x1:"16",x2:"16",y1:"18",y2:"22",key:"1lctlv"
}
]]);
const W=A("Users",[["path", {
  d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"
}
],["circle", {
  cx:"9",cy:"7",r:"4",key:"nufk8"
}
],["path", {
  d:"M22 21v-2a4 4 0 0 0-3-3.87",key:"kshegd"
}
],["path", {
  d:"M16 3.13a4 4 0 0 1 0 7.75",key:"1da9ce"
}
]]),P=t=>t?new Date(t).toLocaleString("zh-CN", {
  hour12:!1
}):"尚无记录";
function U(t) {
  const u=Math.max(0,Math.floor(t));
  return u>=3600?`${Math.floor(u/3600)} 小时 ${Math.floor(u%3600/60)} 分 ${u%60} 秒`:u>=60?`${Math.floor(u/60)} 分 ${u%60} 秒`:`${u} 秒`
}
function de() {
  const[t,u]=i.useState(""),[m,h]=i.useState(""),[r,j]=i.useState("activeSeconds"),[p,b]=i.useState(1),[n,c]=i.useState(0),[x,g]=i.useState( {
    users:[],total:0
  }),[v,S]=i.useState(!0),[y,f]=i.useState(""),[N,d]=i.useState(null);
  return i.useEffect(()=> {
    let a=!0;
    return S(!0),f(""),V("/admin/users?"+new URLSearchParams( {
      q:m,sort:r,page:String(p)
    })).then(k=> {
      a&&g(k)
    }).catch(k=> {
      a&&f(k.message)
    }).finally(()=> {
      a&&S(!1)
    }),()=> {
      a=!1
    }
  },[m,r,p,n]),e.jsxs("section", {
    children:[e.jsxs("form", {
      className:"admin-filters",onSubmit:a=> {
        a.preventDefault(),h(t.trim()),b(1)
      },children:[e.jsxs("label", {
        className:"admin-search",children:[e.jsx(_, {
          size:17
        }),e.jsx("input", {
          "aria-label":"搜索用户邮箱",placeholder:"输入注册邮箱",maxLength:254,value:t,onChange:a=>u(a.target.value)
        })]
      }),e.jsx("button", {
        className:"button outline small",type:"submit",children:"搜索"
      }),e.jsxs("select", {
        "aria-label":"用户排序",value:r,onChange:a=> {
          j(a.target.value),b(1)
        },children:[e.jsx("option", {
          value:"activeSeconds",children:"使用时长最多"
        }),e.jsx("option", {
          value:"visits",children:"使用次数最多"
        }),e.jsx("option", {
          value:"createdAt",children:"最近注册"
        }),e.jsx("option", {
          value:"lastLoginAt",children:"最近登录"
        })]
      }),e.jsx("button", {
        className:"icon-button",type:"button","aria-label":"刷新用户列表",onClick:()=>c(a=>a+1),children:e.jsx(Q, {
          size:17
        })
      }),e.jsxs("span", {
        className:"admin-total",children:[x.total," 位注册用户"]
      })]
    }),e.jsx("p", {
      className:"user-metrics-note",children:"使用次数按实验页面访问记录累计；时长为页面处于前台时上报的活跃时长，可能受休眠或断网影响。游客记录不归入注册用户。"
    }),y?e.jsxs("p", {
      role:"alert",className:"form-error",children:[y,e.jsx("button", {
        onClick:()=>c(a=>a+1),children:"重新加载"
      })]
    }):v?e.jsx(D, {}):e.jsx("div", {
      className:"admin-table-wrap",children:e.jsxs("table", {
        className:"admin-table user-table",children:[e.jsx("thead", {
          children:e.jsxs("tr", {
            children:[e.jsx("th", {
              children:"邮箱"
            }),e.jsx("th", {
              children:"注册时间"
            }),e.jsx("th", {
              children:"最近登录"
            }),e.jsx("th", {
              children:"体验实验"
            }),e.jsx("th", {
              children:"使用次数"
            }),e.jsx("th", {
              children:"累计时长"
            }),e.jsx("th", {
              children:"操作"
            })]
          })
        }),e.jsxs("tbody", {
          children:[x.users.map(a=>e.jsxs("tr", {
            children:[e.jsxs("td", {
              children:[e.jsx("strong", {
                children:a.email
              }),e.jsx("small", {
                children:a.emailVerified?"邮箱已验证":"邮箱待验证"
              })]
            }),e.jsx("td", {
              children:P(a.createdAt)
            }),e.jsx("td", {
              children:P(a.lastLoginAt)
            }),e.jsxs("td", {
              children:[a.experiments," 个"]
            }),e.jsxs("td", {
              children:[a.visits," 次"]
            }),e.jsx("td", {
              children:U(a.activeSeconds)
            }),e.jsx("td", {
              children:e.jsx("button", {
                className:"admin-detail-link",onClick:()=>d(a),children:"查看实验记录"
              })
            })]
          },a.id)),!x.users.length&&e.jsx("tr", {
            children:e.jsx("td", {
              colSpan:7,className:"admin-table-empty",children:m?"没有找到匹配的注册邮箱":"暂无注册用户"
            })
          })]
        })]
      })
    }),e.jsxs("div", {
      className:"admin-pagination",children:[e.jsx("button", {
        disabled:p<=1||v,onClick:()=>b(a=>a-1),children:"上一页"
      }),e.jsxs("span", {
        children:[p," / ",Math.max(1,Math.ceil(x.total/30))]
      }),e.jsx("button", {
        disabled:p*30>=x.total||v,onClick:()=>b(a=>a+1),children:"下一页"
      })]
    }),N&&e.jsx(he, {
      user:N,onClose:()=>d(null)
    })]
  })
}
function he( {
  user:t,onClose:u
}) {
  const[m,h]=i.useState(null),[r,j]=i.useState(""),[p,b]=i.useState(0);
  i.useEffect(()=> {
    let c=!0;
    return j(""),h(null),V("/admin/users/"+encodeURIComponent(t.id)+"/activity").then(x=> {
      c&&h(x.activity)
    }).catch(x=> {
      c&&j(x.message)
    }),()=> {
      c=!1
    }
  },[t.id,p]);
  const n=m?.reduce((c,x)=>( {
    visits:c.visits+x.visits,seconds:c.seconds+x.activeSeconds
  }), {
    visits:0,seconds:0
  });
  return e.jsxs(H, {
    title:"用户实验记录",className:"user-activity-dialog",onClose:u,children:[e.jsxs("div", {
      className:"user-detail-header",children:[e.jsx("strong", {
        children:t.email
      }),e.jsxs("p", {
        children:["注册：",P(t.createdAt),"　·　最近登录：",P(t.lastLoginAt)]
      }),n&&e.jsxs("p", {
        children:[m?.length," 个实验 · ",n.visits," 次访问 · 累计 ",U(n.seconds)]
      })]
    }),r?e.jsxs("p", {
      role:"alert",className:"form-error",children:[r,e.jsx("button", {
        onClick:()=>b(c=>c+1),children:"重试"
      })]
    }):m===null?e.jsx(D, {}):e.jsx("div", {
      className:"admin-table-wrap",children:e.jsxs("table", {
        className:"admin-table",children:[e.jsx("thead", {
          children:e.jsxs("tr", {
            children:[e.jsx("th", {
              children:"实验 / 分类"
            }),e.jsx("th", {
              children:"使用次数"
            }),e.jsx("th", {
              children:"累计时长"
            }),e.jsx("th", {
              children:"操作次数"
            }),e.jsx("th", {
              children:"最近访问"
            })]
          })
        }),e.jsxs("tbody", {
          children:[m.map(c=>e.jsxs("tr", {
            children:[e.jsxs("td", {
              children:[e.jsxs(I, {
                to:"/experiment/"+c.experimentId,target:"_blank",rel:"noreferrer",children:[c.title," ↗"]
              }),e.jsxs("small", {
                children:[c.stage&&$[c.stage]," ",c.subject&&L[c.subject]]
              })]
            }),e.jsxs("td", {
              children:[c.visits," 次"]
            }),e.jsx("td", {
              children:U(c.activeSeconds)
            }),e.jsx("td", {
              children:c.interactions
            }),e.jsx("td", {
              children:P(c.lastVisit)
            })]
          },c.experimentId)),!m.length&&e.jsx("tr", {
            children:e.jsx("td", {
              colSpan:5,className:"admin-table-empty",children:"这位用户还没有登录后的实验记录。"
            })
          })]
        })]
      })
    }),e.jsx("p", {
      className:"user-metrics-note",children:"按累计时长排序；这是产品使用记录，不代表学习效果或真实实验测量时间。"
    })]
  })
}
const O=()=>new Date(Date.now()+8*36e5).toISOString().slice(0,10),R=t=>( {
  start:new Date(Date.parse(O()+"T00:00:00Z")-(t-1)*864e5).toISOString().slice(0,10),end:O()
}),M=t=>t.toLocaleString("zh-CN");
function oe() {
  const[t,u]=i.useState(()=>R(7)),[m,h]=i.useState(()=>R(7)),[r,j]=i.useState("all"),[p,b]=i.useState(0),[n,c]=i.useState(null),[x,g]=i.useState(!0),[v,S]=i.useState(""),[y,f]=i.useState(""),[N,d]=i.useState("visits");
  i.useEffect(()=> {
    let s=!0;
    return g(!0),S(""),V("/admin/analytics?"+new URLSearchParams( {
      ...t,audience:r
    })).then(o=> {
      s&&c(o)
    }).catch(o=> {
      s&&S(o.message)
    }).finally(()=> {
      s&&g(!1)
    }),()=> {
      s=!1
    }
  },[t,r,p]);
  const a=s=> {
    const o=R(s);
    h(o),u(o)
  },k=n?.ranking.filter(s=>!y||s.subject===y).sort((s,o)=>o[N]-s[N]||o.visits-s.visits).slice(0,20)||[],C=Object.entries(L).map(([s,o])=>( {
    id:s,name:o,count:n?.ranking.filter(w=>w.subject===s).reduce((w,E)=>w+E.visits,0)||0
  })).sort((s,o)=>o.count-s.count);
  return e.jsxs("section", {
    className:"analytics-dashboard",children:[e.jsxs("div", {
      className:"analytics-controls",children:[e.jsx("div", {
        className:"analytics-presets",children:[1,7,30,90].map(s=>e.jsx("button", {
          "aria-pressed":t.start===R(s).start&&t.end===O(),onClick:()=>a(s),children:s===1?"今天":`近 ${s} 天`
      },s))
    }),e.jsxs("form", {
      onSubmit:s=> {
        s.preventDefault(),u( {
          ...m
        })
      },children:[e.jsx("input", {
        type:"date","aria-label":"统计开始日期",required:!0,value:m.start,onChange:s=>h(o=>( {
          ...o,start:s.target.value
        }))
      }),e.jsx("span", {
        children:"至"
      }),e.jsx("input", {
        type:"date","aria-label":"统计结束日期",required:!0,value:m.end,max:O(),onChange:s=>h(o=>( {
          ...o,end:s.target.value
        }))
      }),e.jsx("button", {
        type:"submit",children:"查询"
      })]
    }),e.jsxs("select", {
      "aria-label":"访问身份筛选",value:r,onChange:s=>j(s.target.value),children:[e.jsx("option", {
        value:"all",children:"全部访问"
      }),e.jsx("option", {
        value:"guest",children:"游客访问"
      }),e.jsx("option", {
        value:"member",children:"登录访问"
      })]
    }),e.jsx("button", {
      className:"icon-button","aria-label":"刷新访问统计",onClick:()=>b(s=>s+1),children:e.jsx(Q, {
        size:17
      })
    })]
  }),v?e.jsxs("p", {
    className:"form-error",role:"alert",children:[v,e.jsx("button", {
      onClick:()=>b(s=>s+1),children:"重新加载"
    })]
  }):x?e.jsx(D, {}):n&&e.jsxs(e.Fragment, {
    children:[e.jsx("div", {
      className:"analytics-kpis",children:[ {
        label:"访客数 UV",value:M(n.totals.visitors),note:"所选期间按浏览器去重",Icon:W
      }, {
        label:"页面浏览量 PV",value:M(n.totals.pageViews),note:"首页、目录和实验等页面",Icon:K
      }, {
        label:"实验访问次数",value:M(n.totals.experimentVisits),note:"成功打开的实验，含重复访问",Icon:X
      }, {
        label:"实验累计时长",value:U(n.totals.experimentSeconds),note:"实验页面前台活跃时长",Icon:Y
      }
      ].map(s=>e.jsxs("div", {
        children:[e.jsxs("div", {
          children:[e.jsx("span", {
            children:s.label
          }),e.jsx(s.Icon, {
            size:18
          })]
        }),e.jsx("strong", {
          children:s.value
        }),e.jsx("small", {
          children:s.note
        })]
      },s.label))
    }),e.jsxs("section", {
      className:"analytics-panel analytics-trend",children:[e.jsxs("div", {
        className:"analytics-panel-heading",children:[e.jsxs("div", {
          children:[e.jsx("h2", {
            children:"访问趋势"
          }),e.jsxs("p", {
            children:[n.start," — ",n.end," · 按北京时间分日"]
          })]
        }),e.jsxs("div", {
          className:"analytics-legend",children:[e.jsxs("span", {
            children:[e.jsx("i", {}),"浏览量 PV"]
          }),e.jsxs("span", {
            children:[e.jsx("i", {}),"访客数 UV"]
          })]
        })]
      }),e.jsx(xe, {
        days:n.trend
      },`${n.start}/${n.end}/${r}`)]
}),e.jsxs("div", {
  className:"analytics-split",children:[e.jsxs("section", {
    className:"analytics-panel",children:[e.jsxs("div", {
      className:"analytics-panel-heading",children:[e.jsx("h2", {
        children:"访问身份"
      }),e.jsx("small", {
        children:"按浏览页面时的登录状态"
      })]
    }),e.jsxs("div", {
      className:"analytics-audience",children:[e.jsxs("div", {
        children:[e.jsx("span", {
          children:"游客浏览"
        }),e.jsxs("strong", {
          children:[M(n.totals.guestPageViews),e.jsx("small", {
            children:" 次"
          })]
        })]
      }),e.jsxs("div", {
        children:[e.jsx("span", {
          children:"登录浏览"
        }),e.jsxs("strong", {
          children:[M(n.totals.memberPageViews),e.jsx("small", {
            children:" 次"
          })]
        })]
      })]
    }),e.jsxs("div", {
      className:"analytics-stacked","aria-label":"游客和登录页面浏览量占比",children:[e.jsx("span", {
        style: {
          width:(n.totals.pageViews?n.totals.guestPageViews/n.totals.pageViews*100:0)+"%"
        }
      }),e.jsx("span", {
        style: {
          width:(n.totals.pageViews?n.totals.memberPageViews/n.totals.pageViews*100:0)+"%"
        }
      })]
    }),e.jsx("p", {
      className:"analytics-small",children:"同一浏览器登录前后仍计为一个访客，身份分类不影响整体去重。"
    })]
  }),e.jsxs("section", {
    className:"analytics-panel",children:[e.jsxs("div", {
      className:"analytics-panel-heading",children:[e.jsx("h2", {
        children:"学科热度"
      }),e.jsx("small", {
        children:"按实验访问次数"
      })]
    }),e.jsx("div", {
      className:"analytics-subjects",children:C.map(s=>e.jsxs("div", {
        children:[e.jsx("span", {
          children:s.name
        }),e.jsx("div", {
          children:e.jsx("i", {
            style: {
              width:(C[0].count?s.count/C[0].count*100:0)+"%"
            }
          })
        }),e.jsx("strong", {
          children:M(s.count)
        })]
      },s.id))
    })]
  })]
}),e.jsxs("section", {
  className:"analytics-panel analytics-ranking",children:[e.jsxs("div", {
    className:"analytics-panel-heading",children:[e.jsxs("div", {
      children:[e.jsx("h2", {
        children:"热门实验"
      }),e.jsx("p", {
        children:"展示所选期间排名前 20 的实验"
      })]
    }),e.jsxs("div", {
      className:"analytics-ranking-filters",children:[e.jsxs("select", {
        "aria-label":"热门实验学科",value:y,onChange:s=>f(s.target.value),children:[e.jsx("option", {
          value:"",children:"全部学科"
        }),Object.entries(L).map(([s,o])=>e.jsx("option", {
          value:s,children:o
        },s))]
      }),e.jsxs("select", {
        "aria-label":"热门实验排序",value:N,onChange:s=>d(s.target.value),children:[e.jsx("option", {
          value:"visits",children:"访问次数最多"
        }),e.jsx("option", {
          value:"visitors",children:"访客数最多"
        }),e.jsx("option", {
          value:"activeSeconds",children:"使用时长最多"
        })]
      })]
    })]
  }),e.jsx("div", {
    className:"admin-table-wrap",children:e.jsxs("table", {
      className:"admin-table",children:[e.jsx("thead", {
        children:e.jsxs("tr", {
          children:[e.jsx("th", {
            children:"排名"
          }),e.jsx("th", {
            children:"实验"
          }),e.jsx("th", {
            children:"学段 / 学科"
          }),e.jsx("th", {
            children:"访问次数"
          }),e.jsx("th", {
            children:"已识别访客"
          }),e.jsx("th", {
            children:"累计时长"
          })]
        })
      }),e.jsxs("tbody", {
        children:[k.map((s,o)=>e.jsxs("tr", {
          children:[e.jsx("td", {
            children:e.jsx("span", {
              className:"analytics-rank",children:String(o+1).padStart(2,"0")
            })
          }),e.jsx("td", {
            children:e.jsxs(I, {
              to:"/experiment/"+s.experimentId,target:"_blank",rel:"noreferrer",children:[s.title," ↗"]
            })
          }),e.jsxs("td", {
            children:[s.stage&&$[s.stage]," · ",s.subject&&L[s.subject]]
          }),e.jsx("td", {
            children:M(s.visits)
          }),e.jsxs("td", {
            children:[M(s.visitors),s.unidentifiedVisits>0&&e.jsxs("small", {
              children:[s.unidentifiedVisits," 次历史访问无标识"]
            })]
          }),e.jsx("td", {
            children:U(s.activeSeconds)
          })]
        },s.experimentId)),!k.length&&e.jsx("tr", {
          children:e.jsx("td", {
            colSpan:6,className:"admin-table-empty",children:"所选期间暂无实验访问记录"
          })
        })]
      })]
    })
  })]
}),e.jsxs("details", {
  className:"analytics-method",children:[e.jsx("summary", {
    children:"统计口径与历史数据"
  }),e.jsxs("p", {
    children:["匿名访客及全站浏览量从 ",new Date(n.startedAt).toLocaleString("zh-CN", {
      timeZone:"Asia/Shanghai",hour12:!1
    })," 开始采集，不回填历史人数。所选期间另有 ",n.totals.unidentifiedExperimentVisits," 次实验访问没有匿名标识，它们保留在次数与时长中，不计入已识别访客数。"]
  }),e.jsx("p", {
    children:"UV 按同一浏览器的随机匿名标识去重，并非精确的自然人数；更换设备、清除存储或 90 天标识到期后可能重复计数。各日 UV 相加不等于整个期间 UV，各实验的访客数也不能直接相加。"
  }),e.jsx("p", {
    children:"PV 包含访问实验登录提示页，实验访问次数仅计成功进入的场景；目录筛选、账号刷新、后台管理页面不增加 PV。时长按访问开始日期归入该次记录，可能受断网、休眠影响。仅管理员可查看统计，没有第三方追踪脚本。"
  })]
})]
})]
})
}
function xe( {
  days:t
}) {
  const[u,m]=i.useState(t.length-1),h=t[u]||t[t.length-1],r=1e3,j=220,p=42,b=16,n=18,c=30,x=r-p-b,g=j-n-c,v=Math.max(1,...t.map(d=>d.pageViews),...t.map(d=>d.visitors)),S=x/t.length,y=d=>p+S*(d+.5),f=d=>n+g*(1-d/v),N=t.map((d,a)=>`${y(a)},${f(d.visitors)}`).join(" ");
return e.jsxs("div", {
  children:[e.jsxs("div", {
    className:"analytics-chart-readout","aria-live":"polite",children:[e.jsx("span", {
      children:h?.day
    }),e.jsxs("strong", {
      children:[h?.pageViews||0,e.jsx("small", {
        children:" 浏览量"
      })]
    }),e.jsxs("strong", {
      children:[h?.visitors||0,e.jsx("small", {
        children:" 访客"
      })]
    })]
  }),e.jsxs("svg", {
    className:"analytics-chart",viewBox:`0 0 ${r} ${j}`,role:"img","aria-label":"每日浏览量和访客数趋势，可悬停或聚焦各日查看数字",children:[[0,.5,1].map(d=>e.jsxs("g", {
  children:[e.jsx("line", {
    x1:p,x2:r-b,y1:f(d*v),y2:f(d*v),stroke:"#2c3b43",strokeDasharray:"3 5"
  }),e.jsx("text", {
    x:p-10,y:f(d*v)+4,textAnchor:"end",fill:"#7c939f",fontSize:"11",children:Math.round(d*v)
  })]
},d)),t.map((d,a)=>e.jsx("rect", {
  x:y(a)-Math.min(40,S*.6)/2,y:f(d.pageViews),width:Math.min(40,S*.6),height:Math.max(0,n+g-f(d.pageViews)),fill:a===u?"#537584":"#354e5a",rx:"2"
},d.day)),e.jsx("polyline", {
  points:N,fill:"none",stroke:"#8bc9bd",strokeWidth:"2.5"
}),t.map((d,a)=>e.jsxs("g", {
  tabIndex:0,role:"img","aria-label":`${d.day}，浏览量 ${d.pageViews}，访客 ${d.visitors}`,onMouseEnter:()=>m(a),onFocus:()=>m(a),children:[e.jsxs("title", {
  children:[d.day,"：PV ",d.pageViews,"，UV ",d.visitors]
}),e.jsx("rect", {
  x:p+a*S,y:n,width:S,height:g,fill:"transparent"
}),e.jsx("circle", {
  cx:y(a),cy:f(d.visitors),r:a===u?4:2,fill:"#8bc9bd"
}),(a===0||a===t.length-1||a%Math.ceil(t.length/6)===0)&&e.jsx("text", {
  x:y(a),y:j-8,textAnchor:"middle",fill:"#8da5b1",fontSize:"11",children:d.day.slice(5)
})]
},d.day))]
})]
})
}
const F= {
  new:"待处理",reviewing:"评估中",done:"已处理",closed:"已归档"
};
function Z( {
  subject:t,stage:u,onSubject:m,onStage:h
}) {
  return e.jsxs(e.Fragment, {
    children:[e.jsxs("select", {
      "aria-label":"筛选学科",value:t,onChange:r=>m(r.target.value),children:[e.jsx("option", {
        value:"",children:"全部学科"
      }),Object.entries(L).map(([r,j])=>e.jsx("option", {
        value:r,children:j
      },r))]
    }),e.jsxs("select", {
      "aria-label":"筛选学段",value:u,onChange:r=>h(r.target.value),children:[e.jsx("option", {
        value:"",children:"全部学段"
      }),Object.entries($).map(([r,j])=>e.jsx("option", {
        value:r,children:j
      },r))]
    })]
  })
}
function ge() {
  const {
    user:t,ready:u,openLogin:m
  }
  =ee(),[h,r]=i.useState("analytics"),[j,p]=i.useState(null),[b,n]=i.useState(""),c=i.useCallback(()=> {
    V("/admin/overview").then(p).catch(x=>n(x.message))
  },[]);
  return i.useEffect(()=> {
    t?.isAdmin&&c()
  },[t?.isAdmin,c]),e.jsxs("div", {
    className:"admin-page",children:[e.jsxs("header", {
      className:"admin-header",children:[e.jsx(se, {}),e.jsx("span", {
        className:"admin-wordmark",children:"管理后台"
      }),e.jsxs("nav", {
        children:[e.jsxs(I, {
          to:"/experiments",children:[e.jsx(te, {
            size:16
          }),"实验广场"]
        }),e.jsx(I, {
          to:"/account",children:t?.email||"我的账号"
        })]
      })]
    }),u?t?t.isAdmin?e.jsxs("div", {
      className:"admin-layout",children:[e.jsxs("aside", {
        className:"admin-sidebar",children:[e.jsx("span", {
          children:"内容与反馈"
        }),[ {
          id:"analytics",name:"访问统计",Icon:ie
        }, {
          id:"experiments",name:"实验管理",Icon:re
        }, {
          id:"users",name:"用户管理",Icon:W
        }, {
          id:"feedback",name:"实验反馈",Icon:le
        }, {
          id:"request",name:"新实验建议",Icon:ce
        }
        ].map(( {
          id:x,name:g,Icon:v
        })=>e.jsxs("button", {
          className:h===x?"active":"",onClick:()=>r(x),children:[e.jsx(v, {
            size:18
          }),g]
        },x)),e.jsxs("p", {
          children:["所有实验保持免费。",e.jsx("br", {}),"“登录后可看”只要求登录，不涉及收费。"]
        })]
      }),e.jsxs("main", {
        className:"admin-main",children:[e.jsxs("div", {
          className:"admin-page-title",children:[e.jsxs("div", {
            children:[e.jsx("span", {
              className:"admin-eyebrow",children:"知了实验室 / 运营管理"
            }),e.jsx("h1", {
              children:h==="analytics"?"访问统计":h==="users"?"用户管理":h==="experiments"?"实验管理":h==="feedback"?"实验反馈":"新实验建议"
            })]
          }),e.jsx("p", {
            children:h==="analytics"?"看见每一次探索，了解大家最感兴趣的实验。":h==="users"?"了解谁在探索，以及他们关注哪些实验。":h==="experiments"?"按学科和学段，决定实验如何开放。":h==="feedback"?"从真实使用中，找到值得改进的细节。":"把大家期待的实验，变成下一次探索。"
          })]
        }),j&&h!=="analytics"&&e.jsxs("div", {
          className:"admin-stats",children:[e.jsxs("div", {
            children:[e.jsx("span", {
              children:"目录实验"
            }),e.jsx("strong", {
              children:j.experiments
            })]
          }),e.jsxs("div", {
            children:[e.jsx("span", {
              children:"注册用户"
            }),e.jsx("strong", {
              children:j.users
            })]
          }),e.jsxs("div", {
            children:[e.jsx("span", {
              children:"累计实验访问"
            }),e.jsx("strong", {
              children:j.visits
            })]
          }),e.jsxs("div", {
            children:[e.jsx("span", {
              children:"待处理建议"
            }),e.jsx("strong", {
              children:j.pending
            })]
          })]
        }),b&&e.jsx("p", {
          role:"alert",className:"form-error",children:b
        }),h==="analytics"?e.jsx(oe, {}):h==="users"?e.jsx(de, {}):h==="experiments"?e.jsx(je, {}):e.jsx(ue, {
          kind:h,onSaved:c
        },h)]
      })]
    }):e.jsxs("main", {
      className:"admin-denied",children:[e.jsx("h1", {
        children:"需要管理员权限"
      }),e.jsxs("p", {
        children:["当前账号：",t.email]
      }),e.jsx(ae, {}),t.emailVerified&&e.jsx("p", {
        children:"此账号未被设为管理员，请使用管理员邮箱登录。"
      }),e.jsx(I, {
        className:"button outline",to:"/account",children:"前往我的账号"
      })]
    }):e.jsxs("main", {
      className:"empty-state",children:[e.jsx("h1", {
        children:"登录管理后台"
      }),e.jsx("p", {
        children:"仅管理员可管理实验开放方式和查看用户建议。"
      }),e.jsx("button", {
        className:"button primary",onClick:()=>m("/admin"),children:"邮箱登录"
      })]
    }):e.jsx(D, {})]
  })
}
function je() {
  const[t,u]=i.useState([]),[m,h]=i.useState(!0),[r,j]=i.useState(""),[p,b]=i.useState(""),[n,c]=i.useState(!1),[x,g]=i.useState(""),[v,S]=i.useState(""),[y,f]=i.useState(""),[N,d]=i.useState(""),[a,k]=i.useState(new Set),[C,s]=i.useState(null),o=i.useCallback(async()=> {
    j(""),h(!0);
    try {
      u((await V("/admin/experiments")).experiments)
    }
    catch(l) {
      j(l.message)
    }
    finally {
      h(!1)
    }
  },[]);
  i.useEffect(()=> {
    o()
  },[o]);
  const w=t.filter(l=>(!x||l.subject===x)&&(!v||l.stage===v)&&(!y||l.access===y)&&(!N||[l.title,l.topic,...l.searchAliases||[]].join(" ").toLowerCase().includes(N.trim().toLowerCase()))),E=(l,z)=> {
    l(z),k(new Set)
  };
  function G(l) {
    k(z=> {
      const q=new Set(z);
      return q.has(l)?q.delete(l):q.add(l),q
    })
  }
  async function J() {
    if(C) {
      c(!0),j("");
      try {
        await V("/admin/experiments/access",C),b(`已更新 ${C.ids.length} 个实验的访问方式。`),k(new Set),s(null),await o()
    }
    catch(l) {
      j(l.message)
    }
    finally {
      c(!1)
    }
  }
}
return e.jsxs("section", {
  children:[e.jsxs("div", {
    className:"admin-filters",children:[e.jsxs("label", {
      className:"admin-search",children:[e.jsx(_, {
        size:17
      }),e.jsx("input", {
        "aria-label":"搜索管理实验",placeholder:"搜索实验、主题或别名",value:N,onChange:l=>E(d,l.target.value)
      })]
    }),e.jsx(Z, {
      subject:x,stage:v,onSubject:l=>E(g,l),onStage:l=>E(S,l)
    }),e.jsxs("select", {
      "aria-label":"筛选访问方式",value:y,onChange:l=>E(f,l.target.value),children:[e.jsx("option", {
        value:"",children:"全部访问方式"
      }),e.jsx("option", {
        value:"guest",children:"游客可看"
      }),e.jsx("option", {
        value:"member",children:"登录后可看"
      })]
    })]
  }),e.jsxs("div", {
    className:"admin-batch",children:[e.jsx("span", {
      children:a.size?`已选择 ${a.size} 项`:`共 ${w.length} 个实验`
}),e.jsx("button", {
  disabled:!a.size,onClick:()=>s( {
    ids:[...a],access:"guest"
  }),children:"批量设为游客可看"
}),e.jsx("button", {
  disabled:!a.size,onClick:()=>s( {
    ids:[...a],access:"member"
  }),children:"批量设为登录后可看"
})]
}),p&&e.jsxs("p", {
  role:"status",className:"admin-notice",children:[e.jsx(ne, {
    size:16
  }),p]
}),r&&e.jsxs("p", {
  role:"alert",className:"form-error",children:[r,e.jsx("button", {
    onClick:()=> {
      o()
    },children:"重新加载"
  })]
}),m?e.jsx(D, {}):e.jsx("div", {
  className:"admin-table-wrap",children:e.jsxs("table", {
    className:"admin-table",children:[e.jsx("thead", {
      children:e.jsxs("tr", {
        children:[e.jsx("th", {
          children:e.jsx("input", {
            "aria-label":"选择当前筛选全部实验",type:"checkbox",checked:!!w.length&&w.every(l=>a.has(l.id)),onChange:l=>k(new Set(l.target.checked?w.map(z=>z.id):[]))
          })
        }),e.jsx("th", {
          children:"实验名称 / 教学主题"
        }),e.jsx("th", {
          children:"分类"
        }),e.jsx("th", {
          children:"状态"
        }),e.jsx("th", {
          children:"访问次数"
        }),e.jsx("th", {
          children:"访问方式"
        })]
      })
    }),e.jsxs("tbody", {
      children:[w.map(l=>e.jsxs("tr", {
        children:[e.jsx("td", {
          children:e.jsx("input", {
            "aria-label":"选择"+l.title,type:"checkbox",checked:a.has(l.id),onChange:()=>G(l.id)
          })
        }),e.jsxs("td", {
          children:[e.jsxs(I, {
            to:"/experiment/"+l.id,target:"_blank",rel:"noreferrer",children:[l.title,e.jsx(T, {
              size:12
            })]
          }),e.jsx("small", {
            children:l.topic
          })]
        }),e.jsxs("td", {
          children:[$[l.stage]," · ",L[l.subject]]
        }),e.jsx("td", {
          children:e.jsx("span", {
            className:"admin-status",children:l.status==="planned"?"正在准备":"已完成"
          })
        }),e.jsx("td", {
          children:l.visits
        }),e.jsx("td", {
          children:e.jsxs("select", {
            "aria-label":l.title+"访问方式",value:l.access,onChange:z=>s( {
              ids:[l.id],access:z.target.value
            }),children:[e.jsx("option", {
              value:"guest",children:"游客可看"
            }),e.jsx("option", {
              value:"member",children:"登录后可看"
            })]
          })
        })]
      },l.id)),!w.length&&e.jsx("tr", {
        children:e.jsx("td", {
          colSpan:6,className:"admin-table-empty",children:"没有符合筛选条件的实验"
        })
      })]
    })]
  })
}),C&&e.jsx(H, {
  title:"确认调整访问方式",onClose:()=> {
    n||s(null)
  },children:e.jsxs("div", {
    className:"admin-confirm",children:[e.jsxs("p", {
      children:["将以下 ",C.ids.length," 个实验设为",e.jsx("strong", {
        children:C.access==="member"?"登录后可看":"游客可看"
      }),"。"]
    }),e.jsx("ul", {
      children:t.filter(l=>C.ids.includes(l.id)).map(l=>e.jsx("li", {
        children:l.title
      },l.id))
    }),e.jsx("p", {
      children:"保存后对后续打开实验的访问生效。正在准备的实验仍不会开放。"
    }),r&&e.jsx("p", {
      role:"alert",className:"form-error",children:r
    }),e.jsx("button", {
      className:"button primary full",disabled:n,onClick:()=> {
        J()
      },children:n?"保存中…":"确认保存"
    })]
  })
})]
})
}
function ue( {
  kind:t,onSaved:u
}) {
  const[m,h]=i.useState(""),[r,j]=i.useState(""),[p,b]=i.useState(""),[n,c]=i.useState(1),[x,g]=i.useState(0),[v,S]=i.useState( {
    submissions:[],total:0
  }),[y,f]=i.useState(!0),[N,d]=i.useState(""),[a,k]=i.useState(null);
  i.useEffect(()=> {
    let s=!0;
    f(!0),d("");
    const o=new URLSearchParams( {
      kind:t,page:String(n)
    });
    return m&&o.set("subject",m),r&&o.set("stage",r),p&&o.set("status",p),V("/admin/submissions?"+o).then(w=> {
      s&&S(w)
    }).catch(w=> {
      s&&d(w.message)
    }).finally(()=> {
      s&&f(!1)
    }),()=> {
      s=!1
    }
  },[t,n,m,r,p,x]);
  const C=(s,o)=> {
    s(o),c(1)
  };
  return e.jsxs("section", {
    children:[e.jsxs("div", {
      className:"admin-filters",children:[e.jsx(Z, {
        subject:m,stage:r,onSubject:s=>C(h,s),onStage:s=>C(j,s)
      }),e.jsxs("select", {
        "aria-label":"筛选处理状态",value:p,onChange:s=>C(b,s.target.value),children:[e.jsx("option", {
          value:"",children:"全部处理状态"
        }),Object.entries(F).map(([s,o])=>e.jsx("option", {
          value:s,children:o
        },s))]
      }),e.jsxs("span", {
        className:"admin-total",children:["共 ",v.total," 条"]
      })]
    }),N?e.jsxs("p", {
      role:"alert",className:"form-error",children:[N,e.jsx("button", {
        onClick:()=>g(s=>s+1),children:"重试"
      })]
    }):y?e.jsx(D, {}):e.jsx("div", {
      className:"admin-table-wrap",children:e.jsxs("table", {
        className:"admin-table",children:[e.jsx("thead", {
          children:e.jsxs("tr", {
            children:[e.jsx("th", {
              children:t==="feedback"?"实验 / 问题":"建议的实验"
            }),e.jsx("th", {
              children:"分类"
            }),e.jsx("th", {
              children:"提交人"
            }),e.jsx("th", {
              children:"提交时间"
            }),e.jsx("th", {
              children:"处理状态"
            }),e.jsx("th", {
              children:"操作"
            })]
          })
        }),e.jsxs("tbody", {
          children:[v.submissions.map(s=>e.jsxs("tr", {
            children:[e.jsxs("td", {
              children:[e.jsx("strong", {
                children:s.title
              }),e.jsxs("small", {
                children:[B[s.category],s.hasImage?" · 附有图片":""]
              })]
            }),e.jsxs("td", {
              children:[$[s.stage]," · ",L[s.subject]]
            }),e.jsx("td", {
              children:s.userEmail||s.contact||"历史游客"
            }),e.jsx("td", {
              children:new Date(s.createdAt).toLocaleString("zh-CN")
            }),e.jsx("td", {
              children:e.jsx("span", {
                className:"admin-status "+s.status,children:F[s.status]
              })
            }),e.jsx("td", {
              children:e.jsx("button", {
                className:"admin-detail-link",onClick:()=>k(s),children:"查看与处理"
              })
            })]
          },s.id)),!v.submissions.length&&e.jsx("tr", {
            children:e.jsx("td", {
              colSpan:6,className:"admin-table-empty",children:p?"暂无符合条件的记录":"这里会收到大家的建议"
            })
          })]
        })]
      })
    }),e.jsxs("div", {
      className:"admin-pagination",children:[e.jsx("button", {
        disabled:n<=1||y,onClick:()=>c(s=>s-1),children:"上一页"
      }),e.jsxs("span", {
        children:[n," / ",Math.max(1,Math.ceil(v.total/30))]
      }),e.jsx("button", {
        disabled:n*30>=v.total||y,onClick:()=>c(s=>s+1),children:"下一页"
      })]
    }),a&&e.jsx(me, {
      item:a,onClose:()=>k(null),onSaved:()=> {
        k(null),g(s=>s+1),u()
      }
    })]
  })
}
function me( {
  item:t,onClose:u,onSaved:m
}) {
  const[h,r]=i.useState(t.status),[j,p]=i.useState(t.note),[b,n]=i.useState(""),[c,x]=i.useState(!1);
  return e.jsx(H, {
    title:t.title,onClose:()=> {
      c||u()
    },children:e.jsxs("form", {
      className:"submission-form",onSubmit:async g=> {
        g.preventDefault(),n(""),x(!0);
        try {
          await V("/admin/submissions/"+t.id, {
            status:h,note:j
          }),m()
        }
        catch(v) {
          n(v.message)
        }
        finally {
          x(!1)
        }
      },children:[e.jsxs("p", {
        className:"submission-context",children:[$[t.stage]," · ",L[t.subject]," · ",B[t.category]]
      }),e.jsx("p", {
        className:"submission-description",children:t.description
      }),t.hasImage&&e.jsxs("a", {
        className:"admin-attachment",href:"/api/admin/submissions/"+t.id+"/image",target:"_blank",rel:"noreferrer",children:[e.jsx("img", {
          src:"/api/admin/submissions/"+t.id+"/image",alt:"用户提交的参考图片"
        }),e.jsxs("span", {
          children:["打开原图 ",e.jsx(T, {
            size:12
          })]
        })]
      }),e.jsxs("p", {
        className:"submission-context",children:["提交账号：",t.userEmail||"历史游客",e.jsx("br", {}),t.contact&&e.jsxs(e.Fragment, {
          children:["历史填写邮箱：",t.contact,e.jsx("br", {})]
        }),new Date(t.createdAt).toLocaleString("zh-CN")]
      }),t.experimentId&&e.jsx(I, {
        className:"admin-detail-link",target:"_blank",to:"/experiment/"+t.experimentId,children:"打开相关实验 ↗"
      }),e.jsxs("label", {
        children:["处理状态",e.jsx("select", {
          value:h,onChange:g=>r(g.target.value),children:Object.entries(F).map(([g,v])=>e.jsx("option", {
            value:g,children:v
          },g))
        })]
      }),e.jsxs("label", {
        children:["内部处理备注",e.jsx("textarea", {
          rows:4,maxLength:2e3,value:j,onChange:g=>p(g.target.value),placeholder:"记录复现结果、处理计划或已完成的改动"
        })]
      }),e.jsx("p", {
        className:"submission-privacy",children:"备注仅在后台保存，不会自动发送邮件。"
      }),b&&e.jsx("p", {
        role:"alert",className:"form-error",children:b
      }),e.jsx("button", {
        className:"button primary full",disabled:c,children:c?"保存中…":"保存处理结果"
      })]
    })
  })
}
export {
  ge as default
};


